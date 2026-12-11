/* =====================================================================
   PEDIDOS (compra fake)
   Cria o pedido a partir do carrinho, guarda no navegador e simula o
   andamento: pagamento -> separação -> envio -> entrega.
   Nenhum valor é cobrado e nenhum dado sai do seu computador.
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.pedidos = (function () {
    const CHAVE = "pedidos";

    /* tempo (em minutos depois do pagamento) para cada etapa: acelerado para a demonstração */
    const MINUTOS = { separacao: 1, enviado: 3, entregue: 6 };

    function todos() {
        return Loja.armazenamento.ler(CHAVE, []);
    }

    function salvarTodos(lista) {
        Loja.armazenamento.salvar(CHAVE, lista);
    }

    function novoNumero() {
        const agora = new Date();
        const data = agora.toISOString().slice(2, 10).replace(/-/g, "");
        const sorte = Math.floor(Math.random() * 9000 + 1000);
        return `IH${data}-${sorte}`;
    }

    /* "copia e cola" de mentira para o Pix */
    function codigoPix(numero, total) {
        const valor = total.toFixed(2).replace(".", "");
        return `00020126580014BR.GOV.BCB.PIX0136infinityhero-demo-${numero.toLowerCase()}520400005303986540${valor}5802BR5913INFINITY HERO6009SAO PAULO62070503***6304DEMO`;
    }

    /* linha digitável de mentira para o boleto */
    function linhaBoleto() {
        let s = "";
        for (let i = 0; i < 47; i++) s += Math.floor(Math.random() * 10);
        return `${s.slice(0, 5)}.${s.slice(5, 10)} ${s.slice(10, 15)}.${s.slice(15, 21)} ${s.slice(21, 26)}.${s.slice(26, 32)} ${s[32]} ${s.slice(33)}`;
    }

    /* pedidos feitos sem conta (visitante) neste navegador */
    const CHAVE_VISITANTE = "pedidosVisitante";

    /*
      dados = {
        cliente: { nome, email, cpf, telefone }   (só para visitante; logado usa a conta)
        endereco: {...}, entrega: { id, nome, prazo, valor },
        pagamento: { metodo: "cartao"|"pix"|"boleto", parcelas, bandeira, final, titular }
      }
    */
    function criar(dados) {
        const usuario = Loja.auth.usuarioAtual();
        const itens = Loja.carrinho.detalhado();
        if (!usuario && !dados.cliente) throw new Error("Informe seus dados para finalizar.");
        if (!itens.length) throw new Error("Seu carrinho está vazio.");

        /* alguém pode ter comprado o último item em outra aba */
        const falta = Loja.estoque.faltando(itens.map((i) => ({ id: i.produto.id, qtd: i.qtd })));
        if (falta.length) {
            const nomes = falta.map((f) => (Loja.buscarProduto(f.id) || { nome: f.id }).nome).join(", ");
            throw new Error(`Sem estoque suficiente para: ${nomes}. Ajuste o carrinho.`);
        }

        const totais = Loja.carrinho.totais(dados.entrega.valor, dados.pagamento.metodo);
        const numero = novoNumero();
        const agora = new Date().toISOString();
        const cliente = usuario
            ? { nome: usuario.nome, email: usuario.email, cpf: usuario.cpf, telefone: usuario.telefone }
            : { ...dados.cliente, email: String(dados.cliente.email).trim().toLowerCase() };

        const pedido = {
            id: numero,
            usuarioId: usuario ? usuario.id : null,
            visitante: !usuario,
            cliente,
            criadoEm: agora,
            itens: itens.map((i) => ({
                id: i.produto.id,
                nome: i.produto.nome,
                variante: i.variante,
                qtd: i.qtd,
                preco: i.produto.preco
            })),
            endereco: dados.endereco,
            entrega: dados.entrega,
            pagamento: { ...dados.pagamento },
            totais,
            /* cartão: aprovado na hora. Pix e boleto: esperam o pagamento (que você simula na tela do pedido) */
            pagoEm: dados.pagamento.metodo === "cartao" ? agora : null,
            canceladoEm: null
        };

        if (pedido.pagamento.metodo === "pix") pedido.pagamento.codigo = codigoPix(numero, totais.total);
        if (pedido.pagamento.metodo === "boleto") {
            pedido.pagamento.linha = linhaBoleto();
            const venc = new Date();
            venc.setDate(venc.getDate() + 3);
            pedido.pagamento.vencimento = venc.toISOString();
        }

        const lista = todos();
        lista.unshift(pedido);
        salvarTodos(lista);
        Loja.estoque.baixar(pedido.itens);
        if (!usuario) {
            const meus = Loja.armazenamento.ler(CHAVE_VISITANTE, []);
            meus.push(numero);
            Loja.armazenamento.salvar(CHAVE_VISITANTE, meus);
        }
        Loja.carrinho.limpar();
        return pedido;
    }

    function buscar(id) {
        return todos().find((p) => p.id === id) || null;
    }

    /* a pessoa pode ver este pedido? (dona da conta, ou visitante que fez neste navegador) */
    function podeVer(pedido) {
        if (!pedido) return false;
        const usuario = Loja.auth.usuarioAtual();
        if (usuario && pedido.usuarioId === usuario.id) return true;
        return Loja.armazenamento.ler(CHAVE_VISITANTE, []).includes(pedido.id);
    }

    /* "Acompanhar pedido": número + e-mail usados na compra */
    function rastrear(numero, email) {
        const pedido = buscar(String(numero || "").trim().toUpperCase());
        if (!pedido || pedido.cliente.email !== String(email || "").trim().toLowerCase()) return null;
        /* libera a visualização neste navegador */
        const meus = Loja.armazenamento.ler(CHAVE_VISITANTE, []);
        if (!meus.includes(pedido.id)) { meus.push(pedido.id); Loja.armazenamento.salvar(CHAVE_VISITANTE, meus); }
        return pedido;
    }

    /* coloca de novo no carrinho os itens de um pedido; devolve quantos entraram */
    function comprarNovamente(pedido) {
        let adicionados = 0;
        pedido.itens.forEach((i) => {
            if (Loja.carrinho.adicionar(i.id, i.variante, i.qtd).ok) adicionados++;
        });
        return { adicionados, total: pedido.itens.length };
    }

    function doUsuario(usuarioId) {
        return todos().filter((p) => p.usuarioId === usuarioId);
    }

    function atualizar(id, mudar) {
        const lista = todos();
        const pedido = lista.find((p) => p.id === id);
        if (!pedido) return null;
        mudar(pedido);
        salvarTodos(lista);
        return pedido;
    }

    function simularPagamento(id) {
        return atualizar(id, (p) => { if (!p.pagoEm && !p.canceladoEm) p.pagoEm = new Date().toISOString(); });
    }

    /* cancelar devolve os itens ao estoque */
    function cancelar(id) {
        return atualizar(id, (p) => {
            if (p.canceladoEm) return;
            p.canceladoEm = new Date().toISOString();
            Loja.estoque.devolver(p.itens);
        });
    }

    function somarMinutos(iso, minutos) {
        return new Date(new Date(iso).getTime() + minutos * 60000);
    }

    /* calcula em que etapa o pedido está agora */
    function situacao(pedido) {
        const retirada = pedido.entrega.id === "retirada";
        const etapas = [
            { nome: "Pedido recebido", data: new Date(pedido.criadoEm) },
            { nome: "Pagamento aprovado", data: pedido.pagoEm ? new Date(pedido.pagoEm) : null },
            { nome: "Em separação", data: pedido.pagoEm ? somarMinutos(pedido.pagoEm, MINUTOS.separacao) : null },
            { nome: retirada ? "Pronto para retirada" : "Enviado", data: pedido.pagoEm ? somarMinutos(pedido.pagoEm, MINUTOS.enviado) : null },
            { nome: retirada ? "Retirado" : "Entregue", data: pedido.pagoEm ? somarMinutos(pedido.pagoEm, MINUTOS.entregue) : null }
        ];

        if (pedido.canceladoEm) {
            return { rotulo: "Cancelado", classe: "cancelado", indice: -1, etapas, cancelado: true };
        }

        const agora = new Date();
        let indice = 0;
        etapas.forEach((e, i) => { if (e.data && e.data <= agora) indice = i; });

        const rotulos = ["Aguardando pagamento", "Pagamento aprovado", "Em separação", etapas[3].nome, etapas[4].nome];
        const classe = indice === 0 ? "aguardando" : indice === 4 ? "entregue" : "";
        return { rotulo: rotulos[indice], classe, indice, etapas, cancelado: false };
    }

    function podeCancelar(pedido) {
        return !pedido.canceladoEm && situacao(pedido).indice < 3;
    }

    return { criar, buscar, podeVer, rastrear, comprarNovamente, doUsuario, simularPagamento, cancelar, situacao, podeCancelar };
})();

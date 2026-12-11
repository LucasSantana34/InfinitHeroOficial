/* =====================================================================
   CARRINHO — itens, cupons e frete
   Cada item guarda só { id, variante, qtd }; nome, preço e foto vêm sempre
   do catálogo (dados/produtos.js), assim um preço trocado lá já vale aqui.
   Toda mudança dispara o evento "carrinho:mudou" para a tela se atualizar.
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.FRETE_GRATIS_A_PARTIR = 200;
Loja.DESCONTO_PIX = 5; /* % de desconto pagando com Pix */

Loja.CUPONS = {
    HERO10: { descricao: "10% de desconto nos produtos", tipo: "porcentagem", valor: 10 },
    VINGADORES: { descricao: "R$ 25 de desconto em compras acima de R$ 150", tipo: "valor", valor: 25, minimo: 150 },
    FRETEGRATIS: { descricao: "Frete PAC grátis", tipo: "frete" }
};

Loja.carrinho = (function () {
    const CHAVE = "carrinho";
    const CHAVE_CUPOM = "cupom";
    const CHAVE_CEP = "cep";
    const MAX_POR_ITEM = 10;

    function avisar() {
        window.dispatchEvent(new CustomEvent("carrinho:mudou"));
    }

    function itens() {
        return Loja.armazenamento.ler(CHAVE, []);
    }

    function salvar(lista) {
        Loja.armazenamento.salvar(CHAVE, lista);
        avisar();
    }

    /* produto + variante formam a "chave" do item (Groot Vinho ≠ Groot Gelo) */
    function chaveDe(id, variante) {
        return variante ? `${id}::${variante}` : id;
    }

    function limiteDe(produto) {
        return Math.min(MAX_POR_ITEM, produto.estoque);
    }

    /* devolve { ok, mensagem } para a tela mostrar */
    function adicionar(id, variante, qtd) {
        const produto = Loja.buscarProduto(id);
        if (!produto) return { ok: false, mensagem: "Produto não encontrado." };
        if (produto.estoque <= 0) return { ok: false, mensagem: "Produto esgotado." };

        const lista = itens();
        const chave = chaveDe(id, variante);
        const existente = lista.find((i) => chaveDe(i.id, i.variante) === chave);
        const atual = existente ? existente.qtd : 0;
        const nova = Math.min(atual + (qtd || 1), limiteDe(produto));

        if (nova === atual) return { ok: false, mensagem: `Limite de ${limiteDe(produto)} unidades para este produto.` };

        if (existente) existente.qtd = nova;
        else lista.push({ id, variante: variante || null, qtd: nova });

        salvar(lista);
        return { ok: true, mensagem: "Adicionado ao carrinho." };
    }

    function alterarQtd(chave, qtd) {
        const lista = itens();
        const item = lista.find((i) => chaveDe(i.id, i.variante) === chave);
        if (!item) return;
        const produto = Loja.buscarProduto(item.id);
        if (qtd <= 0) return remover(chave);
        item.qtd = Math.min(qtd, produto ? limiteDe(produto) : MAX_POR_ITEM);
        salvar(lista);
    }

    function remover(chave) {
        salvar(itens().filter((i) => chaveDe(i.id, i.variante) !== chave));
    }

    function limpar() {
        Loja.armazenamento.remover(CHAVE_CUPOM);
        salvar([]);
    }

    /* itens com os dados completos do produto (ignora produtos que saíram do catálogo) */
    function detalhado() {
        return itens()
            .map((i) => {
                const produto = Loja.buscarProduto(i.id);
                if (!produto) return null;
                return {
                    chave: chaveDe(i.id, i.variante),
                    produto,
                    variante: i.variante,
                    qtd: i.qtd,
                    limite: limiteDe(produto),
                    total: produto.preco * i.qtd
                };
            })
            .filter(Boolean);
    }

    function quantidadeTotal() {
        return itens().reduce((soma, i) => soma + i.qtd, 0);
    }

    function subtotal() {
        return detalhado().reduce((soma, i) => soma + i.total, 0);
    }

    /* ---------- cupom ---------- */
    function cupom() {
        return Loja.armazenamento.ler(CHAVE_CUPOM, null);
    }

    function aplicarCupom(codigo) {
        const limpo = String(codigo || "").trim().toUpperCase();
        const regra = Loja.CUPONS[limpo];
        if (!regra) return { ok: false, mensagem: "Cupom inválido." };
        if (regra.minimo && subtotal() < regra.minimo) {
            return { ok: false, mensagem: `Este cupom vale a partir de ${Loja.util.preco(regra.minimo)}.` };
        }
        Loja.armazenamento.salvar(CHAVE_CUPOM, limpo);
        avisar();
        return { ok: true, mensagem: `Cupom ${limpo} aplicado: ${regra.descricao}.` };
    }

    function removerCupom() {
        Loja.armazenamento.remover(CHAVE_CUPOM);
        avisar();
    }

    /* ---------- CEP salvo (para não pedir de novo em cada página) ---------- */
    function cep() { return Loja.armazenamento.ler(CHAVE_CEP, ""); }
    function salvarCep(valor) { Loja.armazenamento.salvar(CHAVE_CEP, valor); }

    /* ---------- totais ---------- */
    /* freteValor: valor da opção de entrega escolhida (ou null se ainda não escolheu)
       metodo: forma de pagamento ("pix" ganha 5% de desconto nos produtos) */
    function totais(freteValor, metodo) {
        const sub = subtotal();
        const codigo = cupom();
        const regra = codigo ? Loja.CUPONS[codigo] : null;
        let desconto = 0;

        if (regra && regra.tipo === "porcentagem") desconto = sub * (regra.valor / 100);
        if (regra && regra.tipo === "valor" && sub >= (regra.minimo || 0)) desconto = Math.min(regra.valor, sub);

        const descontoPix = metodo === "pix" ? (sub - desconto) * (Loja.DESCONTO_PIX / 100) : 0;
        const arred = (v) => Math.round(v * 100) / 100;
        const frete = freteValor == null ? null : freteValor;
        const total = Math.max(0, sub - desconto - descontoPix + (frete || 0));
        return { subtotal: arred(sub), desconto: arred(desconto), descontoPix: arred(descontoPix), cupom: codigo, frete, total: arred(total) };
    }

    /* se outra aba mexer no carrinho, esta aba também se atualiza */
    Loja.armazenamento.aoMudarEmOutraAba(CHAVE, avisar);

    return {
        itens, adicionar, alterarQtd, remover, limpar, detalhado, quantidadeTotal, subtotal,
        cupom, aplicarCupom, removerCupom, cep, salvarCep, totais, chaveDe
    };
})();

/* =====================================================================
   FRETE (simulado)
   O valor depende da região do CEP (primeiro dígito) e do total da compra.
   ===================================================================== */
Loja.frete = (function () {
    /* primeiro dígito do CEP -> [valor PAC, valor SEDEX, dias PAC, dias SEDEX] */
    const REGIOES = {
        0: [14.9, 24.9, 3, 1], 1: [16.9, 27.9, 4, 2],   /* SP */
        2: [19.9, 32.9, 5, 2], 3: [19.9, 32.9, 5, 2],   /* RJ, ES, MG */
        4: [24.9, 39.9, 7, 3], 5: [26.9, 42.9, 8, 3],   /* BA, SE, PE, AL, PB, RN */
        6: [29.9, 49.9, 10, 4],                          /* CE, PI, MA, PA, AM, AC, AP, RR */
        7: [22.9, 37.9, 6, 3],                           /* DF, GO, TO, MT, MS, RO */
        8: [19.9, 34.9, 5, 2], 9: [21.9, 36.9, 6, 3]    /* PR, SC, RS */
    };

    function prazo(dias) {
        return dias === 1 ? "1 dia útil" : `${dias} dias úteis`;
    }

    /* devolve a lista de opções ou null se o CEP estiver incompleto */
    function calcular(cep, subtotal) {
        const digitos = Loja.util.somenteDigitos(cep);
        if (digitos.length !== 8) return null;
        const [pac, sedex, diasPac, diasSedex] = REGIOES[digitos[0]];
        const cupom = Loja.carrinho.cupom();
        const pacGratis = subtotal >= Loja.FRETE_GRATIS_A_PARTIR || cupom === "FRETEGRATIS";

        return [
            { id: "pac", nome: "PAC", prazo: prazo(diasPac), valor: pacGratis ? 0 : pac },
            { id: "sedex", nome: "SEDEX", prazo: prazo(diasSedex), valor: sedex },
            { id: "retirada", nome: "Retirar na loja", prazo: "Pronto em 2 horas", valor: 0 }
        ];
    }

    return { calcular };
})();

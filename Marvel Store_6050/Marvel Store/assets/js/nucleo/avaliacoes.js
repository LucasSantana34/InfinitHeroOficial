/* =====================================================================
   AVALIAÇÕES DE CLIENTES
   Cada produto já vem com nota e quantidade de avaliações (produtos.js)
   e 3 comentários de exemplo. As avaliações que as pessoas escrevem no
   site ficam salvas no navegador e entram na média.
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.avaliacoes = (function () {
    const CHAVE = "avaliacoes";

    /* ---------- comentários de exemplo (demonstração) ---------- */
    const NOMES = ["Ana S.", "Bruno M.", "Carla R.", "Diego F.", "Eduarda L.", "Felipe A.", "Gabi T.", "Henrique P.", "Isabela C.", "João V.", "Larissa N.", "Marcos D."];
    const TEXTOS = {
        brinquedos: [
            ["Acabamento impecável", 5, "Veio muito bem embalado e a pintura é caprichada. Ficou lindo na estante."],
            ["Meu filho amou", 5, "Presente de aniversário, foi sucesso total. Chegou antes do prazo."],
            ["Bom, mas pequeno", 4, "Gostei bastante, só achei um pouco menor do que imaginava pelas fotos."],
            ["Vale cada centavo", 5, "Qualidade muito acima do que eu esperava para o preço."]
        ],
        hq: [
            ["Edição linda", 5, "Papel de ótima qualidade, cores vivas e capa bem resistente."],
            ["História obrigatória", 5, "Um clássico. Recomendo para quem está começando a ler Marvel."],
            ["Chegou com a quina amassada", 4, "A história é ótima, mas a embalagem podia proteger melhor."],
            ["Releitura perfeita", 5, "Já tinha lido em edição antiga, essa versão ficou muito melhor."]
        ],
        games: [
            ["Jogo incrível", 5, "Gráficos lindos e a história prende do começo ao fim."],
            ["Chegou certinho", 5, "Código/entrega sem problemas, já estou jogando."],
            ["Bom, mas curto", 4, "Diversão garantida, só achei que poderia ter mais conteúdo."],
            ["Melhor compra do ano", 5, "Valeu muito a pena, especialmente com o desconto no Pix."]
        ]
    };

    /* número "aleatório" fixo a partir do id (o mesmo produto mostra sempre os mesmos exemplos) */
    function semente(texto) {
        let s = 0;
        for (const c of texto) s = (s * 31 + c.charCodeAt(0)) >>> 0;
        return s;
    }

    function exemplos(produto) {
        /* produto sem avaliações no catálogo (ex.: Funko Pop) não ganha comentários de exemplo */
        if (!produto.avaliacoes) return [];
        const pool = TEXTOS[produto.categoria] || TEXTOS.brinquedos;
        const s = semente(produto.id);
        return [0, 1, 2].map((i) => {
            const [titulo, nota, texto] = pool[(s + i) % pool.length];
            const dias = 4 + ((s >> (i * 3)) % 60) + i * 9;
            return {
                id: `ex-${produto.id}-${i}`,
                nome: NOMES[(s + i * 5) % NOMES.length],
                nota, titulo, texto,
                data: new Date(Date.now() - dias * 86400000).toISOString(),
                compraVerificada: true,
                exemplo: true
            };
        });
    }

    /* distribuição aproximada das notas "antigas" a partir da média do catálogo */
    function distribuicaoBase(produto) {
        const n = produto.avaliacoes;
        const f5 = Math.max(0, Math.min(1, produto.nota - 4));
        const resto = 1 - f5;
        const fracoes = { 5: f5, 4: resto * 0.8, 3: resto * 0.13, 2: resto * 0.04, 1: resto * 0.03 };
        const d = {};
        Object.keys(fracoes).forEach((k) => { d[k] = Math.round(fracoes[k] * n); });
        return d;
    }

    function todas() {
        return Loja.armazenamento.ler(CHAVE, []);
    }

    function doProduto(id) {
        return todas().filter((a) => a.produtoId === id);
    }

    /* lista para mostrar: as escritas no site primeiro, depois os exemplos */
    function lista(produto) {
        const escritas = doProduto(produto.id).sort((a, b) => b.data.localeCompare(a.data));
        return escritas.concat(exemplos(produto));
    }

    /* média, total e quantas de cada nota (base do catálogo + escritas no site) */
    function resumo(produto) {
        const escritas = doProduto(produto.id);
        const soma = produto.nota * produto.avaliacoes + escritas.reduce((t, a) => t + a.nota, 0);
        const total = produto.avaliacoes + escritas.length;
        const distribuicao = distribuicaoBase(produto);
        escritas.forEach((a) => { distribuicao[a.nota] = (distribuicao[a.nota] || 0) + 1; });
        return { nota: total ? Math.round((soma / total) * 10) / 10 : 0, total, distribuicao };
    }

    function comprou(usuario, produtoId) {
        return Loja.pedidos.doUsuario(usuario.id).some((p) => !p.canceladoEm && p.itens.some((i) => i.id === produtoId));
    }

    function minha(produtoId) {
        const u = Loja.auth.usuarioAtual();
        return u ? doProduto(produtoId).find((a) => a.usuarioId === u.id) || null : null;
    }

    /* salva (ou troca) a avaliação de quem está logado */
    function salvar(produtoId, nota, titulo, texto) {
        const u = Loja.auth.usuarioAtual();
        if (!u) return { ok: false, mensagem: "Entre na sua conta para avaliar." };
        const lista = todas().filter((a) => !(a.produtoId === produtoId && a.usuarioId === u.id));
        lista.push({
            id: "av-" + Date.now().toString(36),
            produtoId,
            usuarioId: u.id,
            nome: Loja.util.primeiroNome(u.nome) + " " + (u.nome.trim().split(/\s+/).pop()[0] || "") + ".",
            nota, titulo: titulo.trim(), texto: texto.trim(),
            data: new Date().toISOString(),
            compraVerificada: comprou(u, produtoId)
        });
        Loja.armazenamento.salvar(CHAVE, lista);
        return { ok: true, mensagem: "Obrigado pela avaliação!" };
    }

    return { lista, resumo, minha, salvar };
})();

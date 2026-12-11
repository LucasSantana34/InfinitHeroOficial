/* =====================================================================
   ESTOQUE
   O estoque inicial vem do catálogo (produtos.js). As vendas ficam
   registradas no navegador: comprar baixa o estoque e cancelar devolve.
   Ao carregar a página, o estoque de cada produto já vem atualizado.
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.estoque = (function () {
    const CHAVE = "vendidos"; /* { idDoProduto: quantidadeVendida } */

    function vendidos() {
        return Loja.armazenamento.ler(CHAVE, {});
    }

    /* recalcula produto.estoque = estoque inicial - vendidos */
    function aplicar() {
        const v = vendidos();
        Loja.produtos.forEach((p) => {
            if (p.estoqueInicial == null) p.estoqueInicial = p.estoque;
            p.estoque = Math.max(0, p.estoqueInicial - (v[p.id] || 0));
        });
    }

    function mover(itens, sinal) {
        const v = vendidos();
        itens.forEach((i) => { v[i.id] = Math.max(0, (v[i.id] || 0) + sinal * i.qtd); });
        Loja.armazenamento.salvar(CHAVE, v);
        aplicar();
    }

    /* itens: [{ id, qtd }] */
    function baixar(itens) { mover(itens, 1); }
    function devolver(itens) { mover(itens, -1); }

    /* confere se todos os itens ainda têm estoque; devolve a lista do que faltou */
    function faltando(itens) {
        return itens.filter((i) => {
            const p = Loja.buscarProduto(i.id);
            return !p || p.estoque < i.qtd;
        });
    }

    aplicar();
    Loja.armazenamento.aoMudarEmOutraAba(CHAVE, aplicar);

    return { baixar, devolver, faltando, aplicar };
})();

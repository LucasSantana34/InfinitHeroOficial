/* =====================================================================
   PÁGINA INICIAL — preenche os carrosséis e o botão de copiar cupom
   ===================================================================== */

(function () {
    /* cada <div class="carrossel" data-lista="..."> recebe os produtos com aquele destaque */
    document.querySelectorAll(".carrossel[data-lista]").forEach((caixa) => {
        const tipo = caixa.dataset.lista;
        let lista = Loja.produtos.filter((p) => p.destaque === tipo);
        /* completa com outros produtos para o carrossel não ficar curto */
        if (lista.length < 8) {
            const extras = Loja.produtos
                .filter((p) => !lista.includes(p) && p.estoque > 0)
                .sort((a, b) => b.avaliacoes - a.avaliacoes);
            lista = lista.concat(extras.slice(0, 8 - lista.length));
        }
        Loja.carrossel.montar(caixa, lista, { automatico: true });
    });

    /* vistos recentemente */
    const vistos = Loja.vistos.produtos();
    if (vistos.length) {
        document.getElementById("bloco-vistos").hidden = false;
        Loja.carrossel.montar(document.getElementById("carrossel-vistos"), vistos, { automatico: false });
    }

    /* copiar o cupom ao clicar */
    document.querySelectorAll("[data-copiar]").forEach((botao) => {
        botao.addEventListener("click", async () => {
            const texto = botao.dataset.copiar;
            try {
                await navigator.clipboard.writeText(texto);
                Loja.toast(`Cupom ${texto} copiado! Use no carrinho.`);
            } catch (e) {
                Loja.toast(`Use o cupom ${texto} no carrinho.`);
            }
        });
    });
})();

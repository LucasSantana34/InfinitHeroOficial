/* =====================================================================
   CARROSSEL DE PRODUTOS
   Loja.carrossel.montar(elemento, listaDeProdutos, { automatico: true })
   Gira sozinho, para quando o mouse está em cima e tem setas dos lados.
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.carrossel = (function () {
    const TEMPO = 3500; /* velocidade do giro automático, em milissegundos */

    function montar(caixa, produtos, opcoes) {
        const { icone } = Loja.util;
        caixa.innerHTML = `
            <button class="carrossel-seta carrossel-seta-esq" type="button" aria-label="Anteriores">${icone("esquerda")}</button>
            <div class="carrossel-faixa">${produtos.map(Loja.ui.card).join("")}</div>
            <button class="carrossel-seta carrossel-seta-dir" type="button" aria-label="Próximos">${icone("direita")}</button>`;

        const faixa = caixa.querySelector(".carrossel-faixa");

        function passo() {
            const janela = faixa.querySelector(".produto");
            return janela ? janela.offsetWidth + parseFloat(getComputedStyle(faixa).columnGap || 0) : 300;
        }

        function avancar() {
            const noFim = faixa.scrollLeft + faixa.clientWidth >= faixa.scrollWidth - 5;
            faixa.scrollTo({ left: noFim ? 0 : faixa.scrollLeft + passo(), behavior: "smooth" });
        }

        function voltar() {
            faixa.scrollBy({ left: -passo(), behavior: "smooth" });
        }

        let giro = null;
        const parar = () => { clearInterval(giro); giro = null; };
        const continuar = () => {
            parar();
            if (opcoes && opcoes.automatico && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                giro = setInterval(avancar, TEMPO);
            }
        };

        caixa.querySelector(".carrossel-seta-dir").addEventListener("click", () => { avancar(); continuar(); });
        caixa.querySelector(".carrossel-seta-esq").addEventListener("click", () => { voltar(); continuar(); });
        caixa.addEventListener("mouseenter", parar);
        caixa.addEventListener("mouseleave", continuar);
        caixa.addEventListener("focusin", parar);
        faixa.addEventListener("touchstart", parar, { passive: true });

        continuar();
    }

    return { montar };
})();

/* =====================================================================
   CENTRAL DE AJUDA — preenche os dados da loja e marca o assunto aberto
   ===================================================================== */

(function () {
    const valores = {
        ...Loja.config,
        freteGratis: Loja.util.preco(Loja.FRETE_GRATIS_A_PARTIR),
        descontoPix: Loja.DESCONTO_PIX
    };
    document.querySelectorAll("[data-config]").forEach((el) => {
        el.textContent = valores[el.dataset.config] ?? "";
    });

    /* destaca no menu o assunto que está na tela */
    const links = [...document.querySelectorAll(".ajuda-menu a")];
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((e) => {
            if (!e.isIntersecting) return;
            links.forEach((a) => a.setAttribute("aria-current", a.getAttribute("href") === "#" + e.target.id ? "true" : "false"));
        });
    }, { rootMargin: "-30% 0px -60% 0px" });
    document.querySelectorAll(".ajuda-textos section").forEach((s) => observador.observe(s));

    document.getElementById("rever-cookies").addEventListener("click", () => {
        Loja.armazenamento.remover("cookies");
        location.reload();
    });

    document.getElementById("apagar-dados").addEventListener("click", () => {
        if (!confirm("Apagar carrinho, contas, pedidos, favoritos e avaliações salvos neste navegador? Não dá para desfazer.")) return;
        try {
            Object.keys(localStorage).filter((k) => k.startsWith("marvelstore:")).forEach((k) => localStorage.removeItem(k));
        } catch (e) { /* sem localStorage: nada a apagar */ }
        location.href = "index.html";
    });
})();

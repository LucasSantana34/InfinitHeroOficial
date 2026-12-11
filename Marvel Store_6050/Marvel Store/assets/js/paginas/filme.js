/* =====================================================================
   PÁGINA DO FILME/SÉRIE — filme.html?id=vingadores-ultimato
   Mostra a história, a ficha e os produtos ligados (dados/historias.js)
   ===================================================================== */

(function () {
    const { esc, icone, param } = Loja.util;
    const H = Loja.historias;
    const raiz = document.getElementById("filme-pagina");
    const h = H.find((x) => x.id === param("id"));

    if (!h) {
        raiz.innerHTML = `
            <div class="vazio">
                ${icone("alerta")}
                <h2>Título não encontrado</h2>
                <p>O link pode estar errado.</p>
                <a class="botao botao-escuro" href="filmes.html">Ver filmes e séries</a>
            </div>`;
        return;
    }

    const tipo = h.tipo === "serie" ? "Série" : "Filme";
    /* cada tipo tem a sua página e a sua sequência */
    const serie = h.tipo === "serie", pagina = serie ? "series.html" : "filmes.html";
    const D = H.filter((x) => x.tipo === h.tipo);
    const i = D.indexOf(h), ant = D[(i - 1 + D.length) % D.length], prox = D[(i + 1) % D.length];
    const produtos = (h.produtos || []).map(Loja.buscarProduto).filter(Loja.aVenda);
    const parecidos = D.filter((x) => x !== h)
        .sort((a, b) => (b.fase === h.fase) - (a.fase === h.fase) || Math.abs(a.ano - h.ano) - Math.abs(b.ano - h.ano))
        .slice(0, 4);
    const ficha = [["Tipo", tipo], ["Ano", String(h.ano)], ["Fase", Loja.FASES[h.fase]], ["Personagens", h.personagens.join(", ")]];

    /* acende a aba certa no menu */
    document.querySelectorAll('.header a[href="filmes.html"], .header a[href="series.html"], .painel a[href="filmes.html"], .painel a[href="series.html"]').forEach((a) => a.classList.toggle("ativo", a.getAttribute("href") === pagina));

    document.title = `${h.titulo} | Infinity Hero`;

    raiz.innerHTML = `
        <nav aria-label="Você está em">
            <ol class="trilha">
                <li><a href="index.html">Início</a></li>
                <li><a href="${pagina}">${serie ? "Séries" : "Filmes"}</a></li>
                <li aria-current="page">${esc(h.titulo)}</li>
            </ol>
        </nav>

        <div class="produto-detalhe filme-detalhe">
            <div class="galeria">
                <div class="galeria-principal ${h.poster && h.poster.includes("/banners/") ? "larga" : ""}" id="filme-poster">
                    ${h.poster ? `<img src="${esc(h.poster)}" alt="${esc(h.titulo)}">`
                        : Loja.ui.capa({ nome: h.titulo, capa: { c1: h.cor[0], c2: h.cor[1], simbolo: String(h.ano), sub: tipo } })}
                </div>
            </div>
            <div class="info">
                <div>
                    <a class="info-cat" href="${pagina}">${tipo} · ${h.ano}</a>
                    <h1>${esc(h.titulo)}</h1>
                    <p class="filme-frase">${esc(h.frase)}</p>
                </div>
                <p class="filme-sinopse">${esc(h.sinopse)}</p>
                <div>
                    <h2>Personagens</h2>
                    <div class="filme-chips">${h.personagens.map((p) => `<span>${esc(p)}</span>`).join("")}</div>
                </div>
                <div class="comprar-linha">
                    ${produtos.length ? `<a class="botao botao-principal" href="#produtos">Ver produtos</a>` : ""}
                    <a class="botao botao-contorno" href="${pagina}#arquivo">${serie ? "Todas as séries" : "Todos os filmes"}</a>
                </div>
            </div>
        </div>

        <section class="cartao filme-bloco surge">
            <h2>A história em ${h.capitulos.length} capítulos</h2>
            <ol class="filme-capitulos">${h.capitulos.map(([t, x]) => `<li><strong>${esc(t)}</strong><p>${esc(x)}</p></li>`).join("")}</ol>
        </section>

        <div class="filme-duplo filme-bloco surge">
            <section class="cartao ${h.momento ? "" : "so"}">
                <h2>Ficha</h2>
                <table class="ficha"><tbody>${ficha.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${esc(b)}</td></tr>`).join("")}</tbody></table>
            </section>
            ${h.momento ? `<section class="cartao filme-momento"><small>O momento que ninguém esquece</small><p>${esc(h.momento)}</p></section>` : ""}
        </div>

        ${produtos.length ? `
        <section class="filme-secao surge" id="produtos">
            <h2>Produtos desta história</h2>
            <div class="grade-produtos">${produtos.map(Loja.ui.card).join("")}</div>
        </section>` : ""}

        <section class="filme-secao surge">
            <h2>Você também pode gostar</h2>
            <div class="grade-produtos">${parecidos.map(Loja.ui.cardHistoria).join("")}</div>
        </section>

        <nav class="filme-nav" aria-label="Outros títulos">
            <a class="botao botao-contorno" href="${Loja.linkHistoria(ant)}">‹ ${esc(ant.titulo)}</a>
            <a class="botao botao-escuro" href="${Loja.linkHistoria(prox)}">${esc(prox.titulo)} ›</a>
        </nav>`;

    /* blocos que surgem com a rolagem */
    const observar = new IntersectionObserver((itens) => itens.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visivel"); observar.unobserve(e.target); }
    }), { rootMargin: "0px 0px -60px" });
    raiz.querySelectorAll(".surge").forEach((el) => observar.observe(el));

    /* o pôster inclina de leve com o mouse */
    const poster = document.getElementById("filme-poster");
    if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
        poster.addEventListener("animationend", () => { poster.style.animation = "none"; }, { once: true });
        poster.addEventListener("mousemove", (e) => {
            const r = poster.getBoundingClientRect();
            poster.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 8 + "deg");
            poster.style.setProperty("--rx", (0.5 - (e.clientY - r.top) / r.height) * 8 + "deg");
        });
        poster.addEventListener("mouseleave", () => { poster.style.setProperty("--rx", "0deg"); poster.style.setProperty("--ry", "0deg"); });
    }
})();

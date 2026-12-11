/* =====================================================================
   PERSONAGENS — banner, destaque, números, lista por grupo e ficha
   Dados em assets/js/dados/personagens.js. Os filmes e séries de cada
   personagem vêm sozinhos de historias.js (lista "personagens" de cada história).
   ===================================================================== */

(function () {
    const { esc } = Loja.util;
    const $ = (id) => document.getElementById(id);
    const P = Loja.personagens, H = Loja.historias, G = Loja.gruposPersonagens;
    const historia = (id) => H.find((h) => h.id === id);
    const grupoDe = (p) => G.find((g) => g.id === p.grupo) || { nome: "", cor: "#e62429" };
    const semAcento = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

    /* em quais filmes e séries cada personagem aparece (do mais antigo ao mais novo) */
    P.forEach((p) => {
        p.aparece = H.filter((h) => (h.personagens || []).some((n) => p.nomes.includes(n))).sort((a, b) => a.ano - b.ano);
        /* foto própria do personagem; sem ela, o pôster do filme/série */
        p.foto = p.foto || historia(p.imagem)?.poster || p.aparece.find((h) => h.poster)?.poster || "";
        p.estreia = p.aparece[0]?.ano || 9999;
    });
    /* com quem cada personagem mais divide a tela */
    function contracena(p) {
        return P.filter((o) => o !== p)
            .map((o) => ({ o, n: o.aparece.filter((h) => p.aparece.includes(h)).length }))
            .filter((x) => x.n > 0).sort((a, b) => b.n - a.n || a.o.nome.localeCompare(b.o.nome)).slice(0, 6);
    }

    /* ===================== BANNER: faixas de pôsteres ===================== */
    const posters = H.filter((h) => h.poster);
    const metade = Math.ceil(posters.length / 2);
    const faixa = (lista, sentido) => `<div class="p-faixa p-faixa-${sentido}">${[...lista, ...lista].map((h) => `<img src="${esc(h.poster)}" alt="">`).join("")}</div>`;
    /* (só monta o mural se o banner não tiver vídeo) */
    if (!$("p-mural").querySelector("video")) $("p-mural").insertAdjacentHTML("afterbegin", `<div class="p-mural-faixas" aria-hidden="true">${faixa(posters.slice(0, metade), "esq")}${faixa(posters.slice(metade), "dir")}</div>`);

    /* ===================== DESTAQUE ===================== */
    const DESTAQUES = ["tony-stark", "thor", "wanda-maximoff", "tchalla", "rocket", "loki", "deadpool", "thanos", "peter-parker", "carol-danvers"]
        .map((id) => P.find((p) => p.id === id)).filter(Boolean);
    let dAtual = 0, dTimer = null;
    $("p-pontos").innerHTML = DESTAQUES.map((p, i) => `<button type="button" data-d="${i}" aria-label="${esc(p.codinome || p.nome)}"></button>`).join("");

    function mostrarDestaque(i) {
        dAtual = (i + DESTAQUES.length) % DESTAQUES.length;
        const p = DESTAQUES[dAtual], g = grupoDe(p);
        const sec = $("p-destaque");
        sec.style.setProperty("--cor", g.cor);
        /* caminho completo: dentro do CSS um caminho relativo seria lido a partir da pasta do CSS */
        sec.style.setProperty("--fundo-img", p.foto ? `url("${new URL(p.foto, location.href).href}")` : "none");
        $("p-destaque-texto").innerHTML = `
            <span class="p-eyebrow">Personagem em destaque · ${esc(g.nome)}</span>
            <h2>${esc(p.codinome || p.nome)}</h2>
            ${p.codinome ? `<p class="p-destaque-civil">${esc(p.nome)}</p>` : ""}
            <p class="p-destaque-resumo">${esc(p.resumo)}</p>
            <ul class="p-destaque-dados">
                <li><b>${p.aparece.length}</b><span>${p.aparece.length === 1 ? "história" : "histórias"}</span></li>
                <li><b>${p.aparece[0]?.ano || "-"}</b><span>estreia</span></li>
                <li><b>${contracena(p).length ? esc(contracena(p)[0].o.nome.split(" ")[0]) : "-"}</b><span>parceria mais frequente</span></li>
            </ul>
            <button type="button" class="botao botao-principal" data-ficha="${p.id}">Ver ficha completa</button>`;
        /* leque com até 3 pôsteres das aparições + o desenho do herói, se tiver */
        const leque = [...new Set([p.foto, ...p.aparece.map((h) => h.poster)].filter(Boolean))].slice(0, 3);
        $("p-destaque-posteres").innerHTML = leque.map((src, k) => `<img class="p-leque p-leque-${k}" src="${esc(src)}" alt="">`).join("")
            + (p.chibi ? `<img class="p-destaque-chibi" src="assets/img/herois/${esc(p.chibi)}.webp" alt="">` : "");
        sec.classList.remove("trocou"); void sec.offsetWidth; sec.classList.add("trocou");
        [...$("p-pontos").children].forEach((b, k) => b.setAttribute("aria-pressed", k === dAtual));
    }
    function rodarDestaque() { clearInterval(dTimer); dTimer = setInterval(() => mostrarDestaque(dAtual + 1), 7000); }
    $("p-pontos").addEventListener("click", (e) => { const b = e.target.closest("[data-d]"); if (b) { mostrarDestaque(+b.dataset.d); rodarDestaque(); } });
    $("p-dest-ant").addEventListener("click", () => { mostrarDestaque(dAtual - 1); rodarDestaque(); });
    $("p-dest-prox").addEventListener("click", () => { mostrarDestaque(dAtual + 1); rodarDestaque(); });
    /* pausa enquanto o mouse está em cima */
    $("p-destaque").addEventListener("mouseenter", () => clearInterval(dTimer));
    $("p-destaque").addEventListener("mouseleave", rodarDestaque);
    mostrarDestaque(Math.floor(Math.random() * DESTAQUES.length));
    rodarDestaque();

    /* ===================== NÚMEROS (contam ao aparecer) ===================== */
    const campeao = [...P].sort((a, b) => b.aparece.length - a.aparece.length)[0];
    const NUM = [
        [P.length, "personagens"],
        [G.length, "grupos"],
        [new Set(P.flatMap((p) => p.aparece)).size, "filmes e séries"],
        [campeao.aparece.length, `aparições de ${campeao.codinome || campeao.nome}, o recordista`]
    ];
    $("p-numeros").innerHTML = NUM.map(([n, t]) => `<div class="p-numero"><b data-ate="${n}">0</b><span>${esc(t)}</span></div>`).join("");
    const contar = (el) => {
        const ate = +el.dataset.ate, t0 = performance.now();
        const passo = (agora) => { const k = Math.min(1, (agora - t0) / 1200); el.textContent = Math.round(ate * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(passo); };
        requestAnimationFrame(passo);
    };
    new IntersectionObserver((itens, obs) => itens.forEach((it) => { if (it.isIntersecting) { it.target.querySelectorAll("[data-ate]").forEach(contar); obs.disconnect(); } }), { threshold: 0.4 }).observe($("p-numeros"));

    /* ===================== FILTROS ===================== */
    let grupo = Loja.util.param("grupo") || "";
    function botoesGrupo() {
        $("p-grupos").innerHTML = [{ id: "", nome: "Todos", cor: "#1d1d1f" }, ...G]
            .map((g) => `<button type="button" class="chip p-chip" style="--cor:${g.cor}" data-grupo="${g.id}" aria-pressed="${g.id === grupo}">${esc(g.nome)}<small>${g.id ? P.filter((p) => p.grupo === g.id).length : P.length}</small></button>`).join("");
    }
    $("p-grupos").addEventListener("click", (e) => {
        const b = e.target.closest("[data-grupo]");
        if (!b) return;
        grupo = b.dataset.grupo;
        botoesGrupo(); desenhar();
    });
    $("p-busca").addEventListener("input", desenhar);
    $("p-ordem").addEventListener("change", desenhar);
    $("p-filtros").addEventListener("submit", (e) => e.preventDefault());

    /* ===================== CARTÕES ===================== */
    /* no título grande vai o nome de herói; apelidos como "Deus do Trovão" ficam embaixo do nome */
    const heroico = (p) => p.codinome && !/^(Deus|Deusa|O |Mago|Rei |Rainha|Vespa original)/.test(p.codinome);
    function cartao(p, i) {
        const g = grupoDe(p);
        return `
        <article class="p-cartao" style="--cor:${g.cor};--i:${i % 12}">
            <button type="button" class="p-cartao-botao" data-ficha="${p.id}" aria-label="Ver ficha de ${esc(p.nome)}">
                ${p.foto ? `<img class="p-cartao-foto" src="${esc(p.foto)}" alt="" loading="lazy">` : ""}
                ${p.chibi ? `<img class="p-chibi" src="assets/img/herois/${esc(p.chibi)}.webp" alt="" loading="lazy">` : ""}
                <span class="p-qtd" title="Filmes e séries">${p.aparece.length} ${p.aparece.length === 1 ? "história" : "histórias"}</span>
                <div class="p-info">
                    <h3>${esc(heroico(p) ? p.codinome.split(" · ")[0] : p.nome)}</h3>
                    <p>${esc(heroico(p) ? p.nome : p.codinome || g.nome)}</p>
                    <div class="p-revela"><div>
                        <p class="p-resumo">${esc(p.resumo)}</p>
                        <span class="p-mais">Ver ficha</span>
                    </div></div>
                </div>
            </button>
        </article>`;
    }
    const grade = (lista, ini = 0) => `<div class="p-grade">${lista.map((p, i) => cartao(p, i + ini)).join("")}</div>`;

    let listaAtual = P;
    function desenhar() {
        const termo = semAcento($("p-busca").value.trim()), ordem = $("p-ordem").value;
        let lista = P.filter((p) => (!grupo || p.grupo === grupo) &&
            (!termo || semAcento([p.nome, p.codinome || "", ...p.nomes, ...p.aparece.map((h) => h.titulo)].join(" ")).includes(termo)));
        if (ordem === "az") lista = [...lista].sort((a, b) => a.nome.localeCompare(b.nome));
        if (ordem === "aparicoes") lista = [...lista].sort((a, b) => b.aparece.length - a.aparece.length || a.nome.localeCompare(b.nome));
        if (ordem === "estreia") lista = [...lista].sort((a, b) => a.estreia - b.estreia || a.nome.localeCompare(b.nome));
        listaAtual = lista;
        $("p-achados").textContent = plural(lista.length, "personagem", "personagens");

        if (!lista.length) {
            $("p-resultado").innerHTML = `<div class="p-vazio"><img src="assets/img/herois/deadpool.webp" alt=""><p>Ninguém com esse nome por aqui. Nem no multiverso.</p></div>`;
            return;
        }
        /* "por grupo": os personagens ficam juntos pelo grupo, numa grade só (sem títulos) */
        if (ordem === "grupos") lista = G.flatMap((g) => lista.filter((p) => p.grupo === g.id));
        listaAtual = lista;
        $("p-resultado").innerHTML = grade(lista);
    }

    /* cartões inclinam levemente seguindo o mouse */
    if (matchMedia("(hover: hover)").matches) {
        $("p-resultado").addEventListener("pointermove", (e) => {
            const c = e.target.closest(".p-cartao");
            if (!c) return;
            const r = c.getBoundingClientRect();
            c.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -8}deg`);
            c.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
        });
        $("p-resultado").addEventListener("pointerout", (e) => {
            const c = e.target.closest(".p-cartao");
            if (c && !c.contains(e.relatedTarget)) { c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); }
        });
    }

    /* ===================== FICHA ===================== */
    const ficha = $("p-ficha");
    function abrirFicha(id) {
        const p = P.find((x) => x.id === id);
        if (!p) return;
        const g = grupoDe(p), juntos = contracena(p);
        const lista = listaAtual.includes(p) ? listaAtual : P;
        const k = lista.indexOf(p), ant = lista[(k - 1 + lista.length) % lista.length], prox = lista[(k + 1) % lista.length];
        ficha.style.setProperty("--cor", g.cor);
        $("p-ficha-caixa").innerHTML = `
            <button type="button" class="p-ficha-fechar" data-fechar aria-label="Fechar">×</button>
            <div class="p-ficha-foto">
                ${p.foto ? `<img src="${esc(p.foto)}" alt="">` : ""}
                ${p.chibi ? `<img class="p-ficha-chibi" src="assets/img/herois/${esc(p.chibi)}.webp" alt="">` : ""}
            </div>
            <div class="p-ficha-info">
                <span class="p-grupo">${esc(g.nome)}</span>
                <h2 id="p-ficha-nome">${esc(p.nome)}</h2>
                ${p.codinome ? `<p class="p-ficha-codinome">${esc(p.codinome)}</p>` : ""}
                <p class="p-ficha-resumo">${esc(p.resumo)}</p>
                <ul class="p-ficha-dados">
                    <li><b>${p.aparece.length}</b> ${p.aparece.length === 1 ? "história" : "histórias"}</li>
                    <li>Estreia em <b>${p.aparece[0]?.ano || "-"}</b></li>
                    ${p.aparece.length > 1 ? `<li>Até <b>${p.aparece[p.aparece.length - 1].ano}</b></li>` : ""}
                </ul>
                <h3>Linha do tempo</h3>
                <div class="p-linha">
                    ${p.aparece.map((h) => `
                    <a class="p-linha-item" href="filme.html?id=${encodeURIComponent(h.id)}">
                        ${h.poster ? `<img src="${esc(h.poster)}" alt="" loading="lazy">` : `<span class="p-linha-sem"></span>`}
                        <b>${esc(h.titulo)}</b><small>${h.ano} · ${h.tipo === "serie" ? "Série" : "Filme"}</small>
                    </a>`).join("")}
                </div>
                ${juntos.length ? `
                <h3>Mais divide a tela com</h3>
                <div class="p-juntos">
                    ${juntos.map(({ o, n }) => `<button type="button" data-ficha="${o.id}" style="--cor:${grupoDe(o).cor}"><img src="${esc(o.foto)}" alt=""><span>${esc(o.nome)}<small>${plural(n, "história", "histórias")} juntos</small></span></button>`).join("")}
                </div>` : ""}
                <div class="p-ficha-nav">
                    <button type="button" class="botao" data-ficha="${ant.id}">‹ ${esc(ant.nome)}</button>
                    <button type="button" class="botao" data-ficha="${prox.id}">${esc(prox.nome)} ›</button>
                </div>
            </div>`;
        if (!ficha.open) ficha.showModal();
        $("p-ficha-caixa").scrollTop = 0;
        ficha.querySelector(".p-ficha-info").scrollTop = 0;
        history.replaceState(null, "", "#" + p.id);
    }
    function fecharFicha() { if (ficha.open) ficha.close(); }
    ficha.addEventListener("close", () => history.replaceState(null, "", location.pathname + location.search));
    ficha.addEventListener("click", (e) => { if (e.target === ficha || e.target.closest("[data-fechar]")) fecharFicha(); });
    document.addEventListener("click", (e) => { const b = e.target.closest("[data-ficha]"); if (b) abrirFicha(b.dataset.ficha); });
    document.addEventListener("keydown", (e) => {
        if (!ficha.open || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
        ficha.querySelector(`.p-ficha-nav [data-ficha]:${e.key === "ArrowLeft" ? "first" : "last"}-child`)?.click();
    });

    botoesGrupo();
    desenhar();
    /* personagens.html#thor abre direto a ficha */
    if (location.hash.length > 1) abrirFicha(decodeURIComponent(location.hash.slice(1)));
})();

/* =====================================================================
   HISTÓRIAS — monta a página e cuida das animações
   1. Abertura: pôsteres voando em 3D + título que aparece letra a letra
   2. Escolha: arcos de cada filme/série com filtros e arrastar para o lado
   3. Saga: lista de atos que acende conforme a rolagem, com imagem fixa
   4. Frase que escurece palavra por palavra
   5. Pílula com a palavra que troca sozinha
   Leitor: a história completa abre "crescendo" a partir do pôster clicado.
   ===================================================================== */

(function () {
    const { esc, preco } = Loja.util;
    const H = Loja.historias;
    const porId = (id) => H.find((h) => h.id === id);
    const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const limitar = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

    /* ---------- pôster em arco (foto, se houver; senão capa gerada) ---------- */
    function poster(h) {
        const foto = h.poster;
        return `
            <div class="h-poster ${foto ? "com-foto" : ""}" style="--c1:${h.cor[0]};--c2:${h.cor[1]}">
                ${foto ? `<img src="${esc(foto)}" alt="" loading="lazy">` : `<span class="h-poster-selo">MARVEL</span>`}
                <span class="h-poster-ano">${h.ano}</span>
                <span class="h-poster-nome">${esc(h.titulo)}</span>
                ${h.tipo === "serie" ? `<span class="h-tipo-serie">Série</span>` : ""}
            </div>`;
    }

    function rotulo(h) {
        return `${h.tipo === "serie" ? "Série" : "Filme"} · ${h.ano} · Fase ${h.fase}`;
    }

    /* quebra um texto em <span class="letra"> (mantém os espaços) */
    function emLetras(el) {
        const partes = [];
        el.childNodes.forEach((no) => {
            const texto = no.textContent;
            const letras = [...texto].map((c) => (c === " " ? " " : `<span class="letra">${esc(c)}</span>`)).join("");
            partes.push(no.nodeType === 1 ? `<${no.tagName.toLowerCase()}>${letras}</${no.tagName.toLowerCase()}>` : letras);
        });
        el.innerHTML = partes.join("");
        return [...el.querySelectorAll(".letra")];
    }

    /* ===================== 1. ABERTURA ===================== */
    const intro = document.getElementById("h-intro");
    const voo = document.getElementById("h-voo");
    const palco = intro.querySelector(".h-palco");
    const letrasTitulo = emLetras(document.getElementById("h-titulo"));

    const QTD = window.innerWidth < 700 ? 12 : 22;
    const PROFUNDIDADE = 4200;
    const voadores = [];
    for (let i = 0; i < QTD; i++) {
        const h = H[(i * 7) % H.length];
        const el = document.createElement("div");
        el.className = "h-voa";
        el.innerHTML = poster(h);
        voo.appendChild(el);
        /* posição espalhada, longe do centro (onde fica o título) */
        const angulo = (i / QTD) * Math.PI * 2 + (i % 3) * 0.4;
        const raio = 0.32 + ((i * 37) % 100) / 100 * 0.42;
        voadores.push({
            el,
            x: Math.cos(angulo) * raio,
            y: Math.sin(angulo) * raio * 0.9,
            z0: (i / QTD) * PROFUNDIDADE,
            giro: ((i * 53) % 30) - 15
        });
    }

    let progressoIntro = 0;
    function atualizarIntro() {
        const r = intro.getBoundingClientRect();
        const curso = intro.offsetHeight - palco.offsetHeight;
        progressoIntro = limitar(-r.top / curso);
        const p = progressoIntro;

        palco.style.setProperty("--arco-cheio", limitar(p / 0.18).toFixed(3));
        palco.style.setProperty("--depois", limitar((p - 0.55) / 0.15).toFixed(3));

        /* cada letra aparece um pouquinho depois da anterior */
        letrasTitulo.forEach((l, i) => {
            l.style.setProperty("--l", limitar((p - 0.16 - i * 0.011) / 0.07).toFixed(3));
        });
    }

    /* os pôsteres voam na direção da tela: andam com a rolagem e um pouco sozinhos */
    let inicio = performance.now();
    function animarVoo(agora) {
        const w = window.innerWidth, h = palco.offsetHeight;
        const tempo = (agora - inicio) / 1000;
        /* quando o título aparece, os pôsteres se afastam para as bordas e ficam mais suaves */
        const titulo = limitar((progressoIntro - 0.12) / 0.35);
        const apagar = (1 - titulo * 0.55) * (1 - limitar((progressoIntro - 0.75) / 0.2));
        const espalhar = 0.62 + titulo * 0.55;
        voadores.forEach((v) => {
            const z = ((v.z0 + progressoIntro * 5200 + tempo * 60) % PROFUNDIDADE) - PROFUNDIDADE + 700;
            const opacidade = limitar((z + PROFUNDIDADE - 700) / 900) * limitar((420 - z) / 380) * apagar;
            v.el.style.transform = `translate3d(${v.x * w * espalhar}px, ${v.y * h * espalhar}px, ${z}px) rotate(${v.giro}deg)`;
            v.el.style.opacity = opacidade.toFixed(3);
        });
        if (visivelIntro) requestAnimationFrame(animarVoo);
    }

    let visivelIntro = false;
    if (!semMovimento) {
        new IntersectionObserver(([e]) => {
            const estava = visivelIntro;
            visivelIntro = e.isIntersecting;
            if (visivelIntro && !estava) requestAnimationFrame(animarVoo);
        }).observe(intro);
    }

    /* ===================== 2. ESCOLHA ===================== */
    const trilho = document.getElementById("h-trilho");
    const filtro = { tipo: "", fase: 0, termo: "" };

    document.getElementById("h-fases").innerHTML =
        `<button type="button" data-fase="0" aria-pressed="true">Todas as fases</button>` +
        Object.keys(Loja.FASES).map((f) => `<button type="button" data-fase="${f}" aria-pressed="false">Fase ${f}</button>`).join("");

    function normalizar(t) { return Loja.busca.normalizar(t); }

    const observarCards = new IntersectionObserver((itens) => {
        itens.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visivel"); observarCards.unobserve(e.target); } });
    }, { threshold: 0.15 });

    function renderTrilho() {
        const termos = normalizar(filtro.termo).split(/\s+/).filter(Boolean);
        const lista = H.filter((h) =>
            (!filtro.tipo || h.tipo === filtro.tipo) &&
            (!filtro.fase || h.fase === filtro.fase) &&
            termos.every((t) => normalizar(`${h.titulo} ${h.personagens.join(" ")} ${h.ano}`).includes(t)));

        trilho.innerHTML = lista.map((h, i) => `
            <button type="button" class="h-card ${semMovimento ? "visivel" : ""}" data-historia="${h.id}" style="transition-delay:${Math.min(i, 6) * 70}ms">
                ${poster(h)}
                <h3>${esc(h.titulo)}</h3>
                <p class="h-meta">${rotulo(h)}</p>
                <p class="h-frase">${esc(h.frase)}</p>
            </button>`).join("");
        trilho.scrollLeft = 0;
        trilho.querySelectorAll(".h-card").forEach((c) => observarCards.observe(c));
        document.getElementById("h-vazio").hidden = lista.length > 0;
    }

    document.querySelector(".h-abas").addEventListener("click", (e) => {
        const b = e.target.closest("[data-tipo]");
        if (!b) return;
        filtro.tipo = b.dataset.tipo;
        document.querySelectorAll(".h-abas button").forEach((x) => x.setAttribute("aria-selected", x === b));
        renderTrilho();
    });

    document.getElementById("h-fases").addEventListener("click", (e) => {
        const b = e.target.closest("[data-fase]");
        if (!b) return;
        filtro.fase = Number(b.dataset.fase);
        document.querySelectorAll("#h-fases button").forEach((x) => x.setAttribute("aria-pressed", x === b));
        renderTrilho();
    });

    document.getElementById("h-limpar").addEventListener("click", () => {
        filtro.termo = ""; document.getElementById("h-busca-campo").value = ""; renderTrilho();
    });

    document.getElementById("h-busca").addEventListener("submit", (e) => {
        e.preventDefault();
        filtro.termo = document.getElementById("h-busca-campo").value.trim();
        renderTrilho();
        document.getElementById("historias").scrollIntoView({ behavior: semMovimento ? "auto" : "smooth" });
    });

    document.querySelector(".h-seta.dir").addEventListener("click", () => trilho.scrollBy({ left: 600, behavior: "smooth" }));
    document.querySelector(".h-seta.esq").addEventListener("click", () => trilho.scrollBy({ left: -600, behavior: "smooth" }));

    /* arrastar com o mouse para o lado (no celular o dedo já faz isso) */
    let arraste = null;
    trilho.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "mouse") return;
        arraste = { x: e.clientX, scroll: trilho.scrollLeft, moveu: false };
    });
    window.addEventListener("pointermove", (e) => {
        if (!arraste) return;
        const dx = e.clientX - arraste.x;
        if (Math.abs(dx) > 6) { arraste.moveu = true; trilho.classList.add("arrastando"); }
        trilho.scrollLeft = arraste.scroll - dx;
    });
    window.addEventListener("pointerup", () => {
        if (!arraste) return;
        const moveu = arraste.moveu;
        arraste = null;
        trilho.classList.remove("arrastando");
        if (moveu) trilho.addEventListener("click", (e) => e.stopPropagation(), { capture: true, once: true });
    });

    /* títulos que entram letra por letra quando aparecem na tela */
    document.querySelectorAll(".h-letras").forEach((el) => {
        emLetras(el).forEach((l, i) => { l.style.transitionDelay = `${i * 22}ms`; });
        new IntersectionObserver(([e], o) => { if (e.isIntersecting) { el.classList.add("visivel"); o.disconnect(); } }, { threshold: 0.4 }).observe(el);
    });

    /* ===================== 3. A SAGA ===================== */
    const ATOS = [
        {
            nome: "Os heróis despertam", anos: "2008 — 2011", grande: "2008", fundo: "linear-gradient(140deg, #b71c1c, #ff8f00)",
            texto: "Um gênio numa caverna, um cientista em fuga, um deus banido e um soldado congelado. Cada um ganha sua origem — e Nick Fury observa tudo de longe.",
            filmes: ["homem-de-ferro", "o-incrivel-hulk", "homem-de-ferro-2", "thor", "capitao-america-primeiro-vingador"]
        },
        {
            nome: "Juntos pela primeira vez", anos: "2012 — 2015", grande: "2012", fundo: "linear-gradient(140deg, #311b92, #e62429)",
            texto: "Os Vingadores se reúnem para salvar Nova York. Depois, cada herói carrega as cicatrizes: a S.H.I.E.L.D. cai, os Guardiões surgem e Ultron nasce de um erro.",
            filmes: ["os-vingadores", "homem-de-ferro-3", "thor-mundo-sombrio", "capitao-america-soldado-invernal", "guardioes-da-galaxia", "vingadores-era-de-ultron", "homem-formiga"]
        },
        {
            nome: "A equipe se parte", anos: "2016 — 2018", grande: "2016", fundo: "linear-gradient(140deg, #0d47a1, #4a148c)",
            texto: "Os Acordos de Sokóvia colocam amigos em lados opostos. Enquanto isso, novos heróis aparecem: um mago, um garoto-aranha e o rei de Wakanda.",
            filmes: ["capitao-america-guerra-civil", "doutor-estranho", "guardioes-da-galaxia-vol-2", "homem-aranha-de-volta-ao-lar", "thor-ragnarok", "pantera-negra"]
        },
        {
            nome: "O estalo e a volta", anos: "2018 — 2019", grande: "2019", fundo: "linear-gradient(140deg, #4a148c, #f2b705)",
            texto: "Thanos reúne as Joias do Infinito e metade do universo desaparece. Cinco anos depois, os heróis que restaram arriscam tudo numa última missão.",
            filmes: ["vingadores-guerra-infinita", "homem-formiga-e-a-vespa", "vingadores-ultimato", "homem-aranha-longe-de-casa"]
        }
    ];

    const romanos = ["I", "II", "III", "IV"];
    document.getElementById("h-atos").innerHTML = ATOS.map((a, i) => `
        <li data-ato="${i}" class="${i === 0 ? "ativo" : ""}">
            <span class="h-ato-num">Ato ${romanos[i]} · ${a.anos}</span>
            <h3>${esc(a.nome)}</h3>
            <p>${esc(a.texto)}</p>
            <div class="h-ato-filmes">${a.filmes.map((id) => `<button type="button" data-historia="${id}">${esc(porId(id).titulo)}</button>`).join("")}</div>
        </li>`).join("");

    document.getElementById("h-saga-visual").innerHTML = ATOS.map((a, i) => `
        <div class="h-cena ${i === 0 ? "ativo" : ""}" data-cena="${i}" style="--cena-fundo:${a.fundo}">
            <span class="h-cena-anos">${a.anos}</span>
            <span class="h-cena-grande" aria-hidden="true">${a.grande}</span>
            <div class="h-cena-posteres">${a.filmes.slice(0, 3).map((id) => poster(porId(id))).join("")}</div>
        </div>`).join("");

    const atosLi = [...document.querySelectorAll("#h-atos li")];
    const cenas = [...document.querySelectorAll(".h-cena")];
    /* o ato mais perto do meio da tela "acende", e a imagem fixa troca junto */
    let atoAtivo = 0;
    function atualizarSaga() {
        const meio = window.innerHeight / 2;
        let melhor = 0, distancia = Infinity;
        atosLi.forEach((li, i) => {
            const r = li.getBoundingClientRect();
            const d = Math.abs(r.top + r.height / 2 - meio);
            if (d < distancia) { distancia = d; melhor = i; }
        });
        if (melhor === atoAtivo) return;
        atoAtivo = melhor;
        atosLi.forEach((li, j) => li.classList.toggle("ativo", melhor === j));
        cenas.forEach((c, j) => c.classList.toggle("ativo", melhor === j));
    }

    /* ===================== 4. FRASE QUE ESCURECE ===================== */
    const revela = document.getElementById("h-revela-texto");
    revela.innerHTML = revela.textContent.split(/\s+/).map((p) => `<span class="palavra">${esc(p)}</span>`).join(" ");
    const palavras = [...revela.querySelectorAll(".palavra")];
    function atualizarRevela() {
        const r = revela.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = semMovimento ? 1 : limitar((vh * 0.85 - r.top) / (r.height + vh * 0.35));
        const acesas = Math.round(p * palavras.length);
        palavras.forEach((w, i) => w.classList.toggle("acesa", i < acesas));
    }

    /* ===================== 5. PÍLULA ===================== */
    const pilula = document.getElementById("h-pilula");
    const TROCAS = [["Ultimato", "#c9b8ff"], ["Wakanda", "#b8f0c8"], ["o Multiverso", "#ffd59b"], ["X-Men '97", "#9bb5ff"], ["Guardiões", "#ffc2d6"], ["Deadpool & Wolverine", "#ffe58a"]];
    let troca = 0;
    function trocarPilula() {
        troca = (troca + 1) % TROCAS.length;
        const [texto, cor] = TROCAS[troca];
        const antigo = pilula.querySelector("span");
        antigo.classList.add("saindo");
        setTimeout(() => {
            pilula.innerHTML = `<span>${esc(texto)}</span>`;
            pilula.style.setProperty("--pilula", cor);
        }, 300);
    }
    pilula.style.setProperty("--pilula", TROCAS[0][1]);
    if (!semMovimento) setInterval(trocarPilula, 2400);

    /* ===================== LEITOR ===================== */
    const leitor = document.getElementById("leitor");
    const conteudo = document.getElementById("leitor-conteudo");
    let atual = null, origem = null, focoAntes = null;

    function htmlLeitor(h) {
        const i = H.indexOf(h);
        const ant = H[(i - 1 + H.length) % H.length], prox = H[(i + 1) % H.length];
        const produtos = (h.produtos || []).map(Loja.buscarProduto).filter(Loja.aVenda);
        let n = 0;
        const sinopse = esc(h.sinopse).split(" ").map((p) => `<span class="palavra" style="--p:${n++}">${p}</span>`).join(" ");
        return `
            <div class="leitor-topo">
                <button type="button" data-leitor="fechar">← Todas as histórias</button>
                <div class="leitor-navega">
                    <button type="button" data-historia="${ant.id}" aria-label="Anterior: ${esc(ant.titulo)}">‹ Anterior</button>
                    <button type="button" data-historia="${prox.id}" aria-label="Próxima: ${esc(prox.titulo)}">Próxima ›</button>
                </div>
            </div>
            <div class="leitor-poster">${poster(h)}</div>
            <article class="leitor-texto">
                <div class="leitor-meta" style="--i:0"><span>${h.tipo === "serie" ? "Série" : "Filme"}</span><span>${h.ano}</span><span>${esc(Loja.FASES[h.fase])}</span></div>
                <h2 id="leitor-titulo" style="--i:1">${esc(h.titulo)}</h2>
                <p class="leitor-frase" style="--i:2">${esc(h.frase)}</p>
                <p class="leitor-sinopse" style="--i:3">${sinopse}</p>
                <section style="--i:4">
                    <h3>A história em 3 capítulos</h3>
                    <ol class="capitulos">${h.capitulos.map(([t, txt]) => `<li><strong>${esc(t)}</strong><p>${esc(txt)}</p></li>`).join("")}</ol>
                </section>
                ${h.momento ? `<blockquote class="leitor-momento" style="--i:5"><small>O momento que ninguém esquece</small>${esc(h.momento)}</blockquote>` : ""}
                <section style="--i:6">
                    <h3>Personagens</h3>
                    <div class="leitor-personagens">${h.personagens.map((p) => `<span>${esc(p)}</span>`).join("")}</div>
                </section>
                ${produtos.length ? `
                <section style="--i:7">
                    <h3>Leve esta história para casa</h3>
                    <div class="leitor-produtos">${produtos.map((p) => `
                        <a class="leitor-produto" href="${Loja.ui.link(p)}">
                            ${Loja.ui.miniatura(p)}
                            <span>${esc(p.nome)}<strong>${preco(p.preco)}</strong></span>
                        </a>`).join("")}</div>
                </section>` : ""}
            </article>`;
    }

    function abrir(id, el) {
        const h = porId(id);
        if (!h) return;
        const jaAberto = !leitor.hidden;
        atual = h;
        conteudo.innerHTML = htmlLeitor(h);
        history.replaceState(null, "", `#historia=${h.id}`);
        document.title = `${h.titulo} | Histórias | Infinity Hero`;

        if (jaAberto) { leitor.scrollTop = 0; conteudo.querySelector("[data-leitor=fechar]").focus(); return; }

        focoAntes = document.activeElement;
        origem = el ? el.getBoundingClientRect() : null;
        definirRecorte(origem);
        leitor.hidden = false;
        leitor.scrollTop = 0;
        document.body.classList.add("leitor-aberto");
        void leitor.offsetWidth; /* força o navegador a aplicar o recorte antes de animar */
        leitor.classList.add("aberto");
        conteudo.querySelector("[data-leitor=fechar]").focus({ preventScroll: true });
    }

    /* o leitor começa recortado no formato e posição do pôster clicado */
    function definirRecorte(r) {
        const w = window.innerWidth, h = window.innerHeight;
        const caixa = r || { top: h * 0.3, left: w * 0.35, right: w * 0.65, bottom: h * 0.7 };
        leitor.style.setProperty("--de-cima", `${Math.max(0, caixa.top)}px`);
        leitor.style.setProperty("--da-esq", `${Math.max(0, caixa.left)}px`);
        leitor.style.setProperty("--da-dir", `${Math.max(0, w - caixa.right)}px`);
        leitor.style.setProperty("--de-baixo", `${Math.max(0, h - caixa.bottom)}px`);
    }

    function fechar() {
        if (leitor.hidden) return;
        const card = atual && document.querySelector(`.h-card[data-historia="${atual.id}"] .h-poster`);
        definirRecorte(card ? card.getBoundingClientRect() : origem);
        leitor.classList.remove("aberto");
        const terminar = () => {
            leitor.hidden = true;
            document.body.classList.remove("leitor-aberto");
            document.title = "Histórias | Infinity Hero";
            history.replaceState(null, "", location.pathname + location.search);
            if (focoAntes) focoAntes.focus({ preventScroll: true });
        };
        if (semMovimento) terminar(); else setTimeout(terminar, 650);
    }

    /* qualquer elemento com data-historia abre o leitor */
    document.addEventListener("click", (e) => {
        const alvo = e.target.closest("[data-historia]");
        if (alvo) { e.preventDefault(); abrir(alvo.dataset.historia, alvo.querySelector(".h-poster") || alvo); return; }
        if (e.target.closest("[data-leitor=fechar]")) fechar();
    });

    document.addEventListener("keydown", (e) => {
        if (leitor.hidden) return;
        if (e.key === "Escape") fechar();
        if (e.key === "ArrowRight" && atual) abrir(H[(H.indexOf(atual) + 1) % H.length].id);
        if (e.key === "ArrowLeft" && atual) abrir(H[(H.indexOf(atual) - 1 + H.length) % H.length].id);
    });

    /* ===================== ROLAGEM ===================== */
    let pedido = false;
    function aoRolar() {
        if (pedido) return;
        pedido = true;
        requestAnimationFrame(() => { atualizarIntro(); atualizarSaga(); atualizarRevela(); pedido = false; });
    }
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar);

    renderTrilho();
    atualizarIntro();
    atualizarRevela();

    /* link direto: historias.html#historia=vingadores-ultimato */
    const doLink = location.hash.match(/historia=([\w-]+)/);
    if (doLink) abrir(doLink[1]);
    else if (location.hash === "#h-saga") {
        /* espera as imagens e fontes para a altura da página estar certa */
        const irParaSaga = () => setTimeout(() => document.getElementById("h-saga").scrollIntoView({ behavior: "instant" }), 150);
        if (document.readyState === "complete") irParaSaga(); else window.addEventListener("load", irParaSaga);
    }
    window.addEventListener("hashchange", () => {
        const nova = location.hash.match(/historia=([\w-]+)/);
        if (nova && (!atual || leitor.hidden || atual.id !== nova[1])) abrir(nova[1]);
    });
})();

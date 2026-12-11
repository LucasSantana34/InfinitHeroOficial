/* =====================================================================
   FILMES (filmes.html) e SÉRIES (series.html): o mesmo script;
   o data-tipo do <body> diz quais títulos aparecem.
   Um palco fixo com cenas comandadas pela rolagem (ver ROLAGEM, no fim):
   abertura, grade, textos e joias, números, cilindro de cartas, fases, final.
   Depois vem a lista com busca e "estalo". Cada título: filme.html?id=<id>
   ===================================================================== */

(function () {
    const { esc, param } = Loja.util;
    const SERIE = document.body.dataset.tipo === "serie";
    /* filmes.html: só abertura e carrossel; as fases ficam paradas, abaixo do palco */
    const SIMPLES = document.body.dataset.cenas === "simples";
    /* filmes.html: sem a grade, o carrossel vem logo depois do banner */
    const SEM_GRADE = SIMPLES && document.body.dataset.grade === "nao";
    const H = Loja.historias.filter((h) => (h.tipo === "serie") === SERIE);
    const porId = (id) => Loja.historias.find((h) => h.id === id);
    const $ = (id) => document.getElementById(id);
    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const tipo = (h) => (h.tipo === "serie" ? "Série" : "Filme");
    const linkDe = Loja.linkHistoria;

    /* links antigos: filmes.html#historia=<id> */
    const antigo = location.hash.match(/^#historia=([\w-]+)/);
    if (antigo && porId(antigo[1])) { location.replace(linkDe(porId(antigo[1]))); return; }
    /* links antigos de séries que apontavam para a página de filmes */
    if (!SERIE && (param("tipo") === "serie" || location.hash === "#series")) { location.replace("series.html" + (param("tipo") ? "#arquivo" : "")); return; }

    function imagem(h) {
        return h.poster
            ? `<img src="${esc(h.poster)}" alt="${esc(h.titulo)}" loading="lazy" draggable="false">`
            : `<div class="f-capa" style="--c1:${h.cor[0]};--c2:${h.cor[1]}"><b>${esc(h.titulo)}</b></div>`;
    }

    /* ---------- texto que se "decifra" ---------- */
    function embaralhar(el) {
        if (parado) return;
        const final = el.dataset.texto || (el.dataset.texto = el.textContent);
        const letras = "ABCDEFGHKLMNRSTXZ0123456789/#";
        const inicio = performance.now(), duracao = Math.min(1400, 350 + final.length * 14);
        (function passo(t) {
            const n = Math.floor(limitar((t - inicio) / duracao) * final.length);
            const ruido = [...final.slice(n, n + 5)].map((c) => (c === " " ? " " : letras[Math.floor(Math.random() * letras.length)])).join("");
            el.textContent = final.slice(0, n) + ruido;
            if (n < final.length) requestAnimationFrame(passo);
        })(inicio);
    }
    function embaralharDepois() {
        document.body.classList.add("f-entrou");
        document.querySelectorAll("[data-embaralhar]").forEach(embaralhar);
    }

    /* ---------- carregamento (uma vez por visita) ---------- */
    (function carregar() {
        const caixa = $("f-carrega");
        if (!caixa) { embaralharDepois(); return; } /* filmes.html não tem tela de carregamento */
        const chaveVisita = SERIE ? "series-aberto" : "filmes-aberto";
        let visto = false;
        try { visto = sessionStorage.getItem(chaveVisita); sessionStorage.setItem(chaveVisita, "1"); } catch (e) { /* sem armazenamento */ }
        if (parado || visto || location.hash) { caixa.remove(); embaralharDepois(); return; }
        const inicio = performance.now();
        (function passo(t) {
            const p = limitar((t - inicio) / 1100);
            $("f-carrega-num").textContent = Math.round(p * 100) + "%";
            caixa.style.setProperty("--p", p);
            if (p < 1) return requestAnimationFrame(passo);
            caixa.classList.add("pronto");
            embaralharDepois();
            setTimeout(() => caixa.remove(), 900);
        })(inicio);
    })();

    /* ===================== 2. NÚMEROS ===================== */
    const anosTodos = H.map((h) => h.ano), fasesUsadas = Object.keys(Loja.FASES).filter((n) => H.some((h) => h.fase === Number(n)));
    if (!SIMPLES) $("f-numeros").innerHTML = [[H.length, SERIE ? "Séries" : "Filmes"], [fasesUsadas.length, "Fases"], [Math.max(...anosTodos) - Math.min(...anosTodos) + 1, "Anos de história"]]
        .map(([n, t]) => `<div><dt>${t}</dt><dd>${n}</dd></div>`).join("");
    if (!SIMPLES) $("f-total").textContent = H.length;

    /* ===================== 3. COLEÇÃO (cilindro de cartas) ===================== */
    const leque = $("f-leque"), N = H.length;
    /* mistura com preto para o texto branco continuar legível sobre qualquer cor */
    const escura = (c) => `color-mix(in srgb, ${c} 45%, #0e1a14)`;
    leque.innerHTML = H.map((h, i) => `<a class="f-carta" href="${linkDe(h)}" data-i="${i}" tabindex="-1" aria-label="${esc(h.titulo)}" draggable="false">${imagem(h)}</a>`).join("");
    const cartas = [...leque.children];
    const inicial = Math.max(0, H.findIndex((h) => h.id === (SERIE ? "loki" : "vingadores-ultimato")));
    let desvio = 0, desvioAlvo = 0, pos = inicial, atual = -1;

    function desenharLeque(base, aberto, vira, carta, W) {
        pos = inicial + base + desvio;
        const passo = 13.5, raio = Math.min(W * 0.46, carta.h * 2.1) * mix(0.16, 1, aberto);
        cartas.forEach((c, i) => {
            /* distância circular: o anel não tem começo nem fim */
            const d = ((((i - pos) % N) + N * 1.5) % N) - N / 2, g = d * passo, a = (g * Math.PI) / 180;
            c.hidden = Math.abs(g) > 92 || (vira > 0 && Math.abs(d) > 0.5);
            if (c.hidden) return;
            c.style.transform = `translate3d(${Math.sin(a) * raio}px,0,${(Math.cos(a) - 1) * raio * 1.1}px) rotateY(${g * 0.45 + vira * 90}deg)`;
            c.style.zIndex = 100 - Math.round(Math.abs(d) * 8);
            c.style.opacity = limitar((92 - Math.abs(g)) / 14);
            c.style.filter = `brightness(${Math.max(0.45, 1 - Math.abs(d) * 0.07)})`;
        });
        const novo = ((Math.round(pos) % N) + N) % N;
        if (novo === atual) return;
        atual = novo;
        const h = H[atual];
        palco.style.setProperty("--fundo-a", escura(h.cor[0]));
        $("f-leque-atual").innerHTML = `<span>${tipo(h)} · ${h.ano}</span><strong>${esc(h.titulo)}</strong><a class="botao botao-vidro botao-pequeno" href="${linkDe(h)}">Conhecer a história</a>`;
    }
    /* leva a carta d casas para o lado e alinha no centro */
    function andar(d) { desvioAlvo += Math.round(pos + d) - pos + (desvio - desvioAlvo); acordar(); }
    $("f-ant").onclick = () => andar(-1);
    $("f-prox").onclick = () => andar(1);
    leque.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); andar(e.key === "ArrowRight" ? 1 : -1); }
        if (e.key === "Enter" && e.target === leque) location.href = linkDe(H[atual]);
    });
    let arraste = null, moveu = false;
    leque.addEventListener("pointerdown", (e) => { if (e.button === 0) { arraste = { x: e.clientX, d: desvioAlvo }; moveu = false; } });
    addEventListener("pointermove", (e) => {
        if (!arraste) return;
        const dx = e.clientX - arraste.x;
        if (!moveu && Math.abs(dx) < 7) return;
        moveu = true;
        desvioAlvo = arraste.d - dx / 100;
        acordar();
    });
    const soltar = () => { arraste = null; };
    addEventListener("pointerup", soltar);
    addEventListener("pointercancel", soltar);
    leque.addEventListener("dragstart", (e) => e.preventDefault());
    leque.addEventListener("click", (e) => {
        const c = e.target.closest(".f-carta");
        if (moveu) { e.preventDefault(); moveu = false; return; }
        if (!c) return;
        let d = (Number(c.dataset.i) - Math.round(pos)) % N;
        if (d > N / 2) d -= N;
        if (d < -N / 2) d += N;
        if (d) { e.preventDefault(); andar(d); }
    });

    /* ===================== 4. FASES ===================== */
    const quadros = Object.entries(Loja.FASES)
        .map(([n, nome]) => ({ titulo: "Fase " + n, sub: nome.split(" · ")[1] || "", lista: H.filter((h) => h.fase === Number(n)) }))
        .filter((q) => q.lista.length);
    /* personagens no fundo branco das fases: ordem sorteada a cada visita, sem repetir em fases vizinhas */
    const HEROIS = ["rocket", "homem-de-ferro", "homem-aranha", "homem-formiga", "deadpool", "doutor-estranho"]
        .map((n) => [Math.random(), n]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
    let proximoHeroi = 0;
    /* dois por fase, em cantos opostos que se alternam:
       fase 1: alto à direita + embaixo à esquerda; fase 2: alto à esquerda + embaixo à direita; ... */
    function heroisDaFase(i) {
        const cantos = i % 2 ? ["cima-esq", "baixo-dir"] : ["cima-dir", "baixo-esq"];
        return cantos.map((canto) => {
            const nome = HEROIS[proximoHeroi++ % HEROIS.length];
            const giro = (Math.random() * 12 - 6).toFixed(1);
            return `<img class="f-heroi f-heroi-${canto}" src="assets/img/herois/${nome}.webp" alt="" aria-hidden="true" loading="lazy" style="--giro:${giro}deg">`;
        }).join("");
    }

    if (SIMPLES) $("fases").innerHTML = quadros.map(({ titulo, sub, lista }, i) => {
        const capa = lista.find((h) => h.titulo.startsWith("Vingadores") || h.titulo === "Os Vingadores") || lista.find((h) => h.poster) || lista[0];
        const comPoster = capa.poster ? capa : lista.find((h) => h.poster);
        const anos = lista.map((h) => h.ano);
        return `
            <section class="f-fase f-fase-fixa" aria-label="${titulo}" style="--c1:${capa.cor[0]};--c2:${capa.cor[1]};--par:1">
                ${heroisDaFase(i)}
                <div class="f-fase-conteudo">
                    <div class="f-fase-nome"><h2>${titulo}</h2><p>${esc(sub)}<br>${Math.min(...anos)} a ${Math.max(...anos)} · ${lista.length} títulos</p></div>
                    <div class="f-fase-posteres">${lista.map((h) => `<a href="${linkDe(h)}" aria-label="${esc(h.titulo)}">${imagem(h)}</a>`).join("")}</div>
                </div>
            </section>`;
    }).join("");
    else $("f-fases").innerHTML = quadros.map(({ titulo, sub, lista }) => {
        const capa = lista.find((h) => h.titulo.startsWith("Vingadores") || h.titulo === "Os Vingadores") || lista.find((h) => h.poster) || lista[0];
        const comPoster = capa.poster ? capa : lista.find((h) => h.poster);
        const anos = lista.map((h) => h.ano);
        return `
            <section class="f-plano f-fase" aria-label="${titulo}" style="--c1:${capa.cor[0]};--c2:${capa.cor[1]};--cor-tinta:${capa.cor[0]}">
                <div class="f-fase-dentro">
                    ${comPoster ? `<div class="f-fase-fundo" style="background-image:url('${esc(comPoster.poster)}')"></div>` : ""}
                    <div class="f-fase-conteudo">
                        <div class="f-fase-nome"><h2>${titulo}</h2><p data-linhas="${esc(sub)}|${Math.min(...anos)} a ${Math.max(...anos)} · ${lista.length} títulos"></p></div>
                        <div class="f-fase-posteres">${lista.map((h, i) => `<a style="--i:${i}" href="${linkDe(h)}" aria-label="${esc(h.titulo)}">${imagem(h)}</a>`).join("")}</div>
                    </div>
                </div><i></i>
            </section>`;
    }).join("");
    const fases = [...document.querySelectorAll(".f-fase")];

    /* ===================== 5. ARQUIVO ===================== */
    const grade = $("f-grade");
    const filtro = { fase: 0 };
    const botoes = (lista, chave) => lista.map(([v, t]) => `<button type="button" class="chip" data-${chave}="${v}" aria-pressed="${String(filtro[chave]) === String(v)}">${t}</button>`).join("");

    function desenharGrade() {
        $("f-fases-filtro").innerHTML = botoes([[0, "Todas as fases"], ...fasesUsadas.map((f) => [f, "Fase " + f])], "fase");
        const termo = $("f-busca").value.trim();
        const lista = (termo ? Loja.busca.procurarHistorias(termo) : H)
            .filter((h) => H.includes(h) && (!filtro.fase || h.fase === filtro.fase));
        $("f-achados").textContent = lista.length ? `${lista.length} ${lista.length === 1 ? "título encontrado" : "títulos encontrados"}` : "Nenhum título encontrado. Tente outra palavra ou fase.";
        grade.innerHTML = lista.map(Loja.ui.cardHistoria).join("");
    }
    $("f-filtros").addEventListener("submit", (e) => e.preventDefault());
    $("f-busca").addEventListener("input", desenharGrade);
    $("f-filtros").addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        filtro.fase = Number(b.dataset.fase);
        desenharGrade();
        document.querySelector(`#f-filtros [data-fase="${filtro.fase}"]`).focus();
    });

    /* segurar o botão: metade dos títulos vira pó; soltar traz de volta */
    const estalo = $("f-estalo"), rotulo = estalo.querySelector("span");
    let relogio = null;
    function segurar() {
        if (estalo.classList.contains("segurando")) return;
        estalo.classList.add("segurando");
        relogio = setTimeout(() => {
            rotulo.textContent = "Solte para trazer de volta";
            [...grade.children].map((el) => [Math.random(), el]).sort((a, b) => a[0] - b[0]).map((x) => x[1]).slice(0, Math.floor(grade.children.length / 2)).forEach((el) => {
                el.style.setProperty("--atraso", (Math.random() * 0.7).toFixed(2) + "s");
                el.classList.add("po");
            });
        }, 1100);
    }
    function largar() {
        clearTimeout(relogio);
        estalo.classList.remove("segurando");
        rotulo.textContent = "Segure para estalar";
        grade.querySelectorAll(".po").forEach((el) => el.classList.remove("po"));
    }
    estalo.addEventListener("pointerdown", (e) => { estalo.setPointerCapture(e.pointerId); segurar(); });
    ["pointerup", "pointercancel", "blur"].forEach((ev) => estalo.addEventListener(ev, largar));
    estalo.addEventListener("contextmenu", (e) => e.preventDefault());
    estalo.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); segurar(); } });
    estalo.addEventListener("keyup", largar);

    /* ===================== ROLAGEM =====================
       O palco fica parado na tela e "t" diz em que momento do filme estamos.
       t segue a rolagem com atraso suave (inércia). Cada cena tem início e fim em t. */
    const POR_T = 0.75;             /* telas de rolagem por unidade de t */
    const T = SEM_GRADE ? { fase: 0, fim: 0.8 } : SIMPLES ? { fase: 0, fim: 1.5 } /* carrossel: abre e gira só um pouco antes de a página seguir */ : { numeros: 6.1, colecao: 8.7, fase: 11.9, f2: 14.2, passo: 2 };
    const nFases = fases.length;
    const inicioFase = (i) => (i ? T.f2 + (i - 1) * T.passo : T.fase);
    if (!SIMPLES) { T.final = inicioFase(nFases - 1) + 2.2; T.fim = T.final + 2; }
    const cenas = $("cenas"), palco = $("f-palco"), cor = $("f-cor");

    const fx = (v, a, b) => limitar((v - a) / (b - a));
    const suave = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const freio = (x) => 1 - Math.pow(1 - x, 3);
    const mix = (a, b, k) => a + (b - a) * k;
    const entre = (a, b, k) => ({ x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), w: mix(a.w, b.w, k), h: mix(a.h, b.h, k) });

    /* frases: cada linha vira uma máscara */
    document.querySelectorAll("[data-linhas]").forEach((el) => {
        el.innerHTML = el.dataset.linhas.split("|").map((l) => `<span class="f-linha"><span>${esc(l)}</span></span>`).join("");
    });
    function linhas(raiz, entra, sai = 0) {
        const l = raiz.querySelectorAll(".f-linha > span");
        l.forEach((s, i) => {
            const k = freio(limitar(entra * (1 + l.length * 0.35) - i * 0.35)), f = limitar(sai * (1 + l.length * 0.2) - i * 0.2);
            s.style.setProperty("--o", k * (1 - f));
            s.style.setProperty("--y", (1 - k) * 100 - f * 100 + "%");
        });
    }
    const ver = (el, sim) => { el.style.visibility = sim ? "visible" : "hidden"; };

    /* posiciona um plano: retângulo em pixels + rotação 3D */
    const mouse = { x: 0, y: 0, ax: 0, ay: 0 };
    function plano(el, r, o = {}) {
        if (!r) { ver(el, false); return; }
        const m = o.mouse ?? 1;
        ver(el, true);
        el.style.width = r.w + "px";
        el.style.height = r.h + "px";
        el.style.transform = `translate3d(${r.x}px,${r.y}px,${o.z || 0}px) rotateX(${(o.rx || 0) - mouse.y * 2.5 * m}deg) rotateY(${(o.ry || 0) + mouse.x * 4 * m}deg) rotate(${o.rz || 0}deg) skewX(${o.sk || 0}deg)`;
        el.style.borderRadius = (o.raio ?? 18) + "px";
        el.style.opacity = o.op ?? 1;
        el.style.setProperty("--z", o.zoom || 1);
        el.style.setProperty("--t", o.tinta || 0);
        el.style.setProperty("--escuro", o.escuro || 0);
    }

    if (!SIMPLES) $("p-lado1").innerHTML = $("p-lado2").innerHTML = "";
    if (!SIMPLES) quadros[0].lista.filter((h) => h.poster).slice(0, 2).forEach((h, i) => { $("p-lado" + (i + 1)).innerHTML = `<img src="${esc(h.poster)}" alt="">`; });

    /* seis joias, uma por fase */
    if (!SIMPLES) $("c-joias").innerHTML = ["#7b2ff7", "#1e7bff", "#e62429", "#ff8a00", "#17c900", "#ffd400"].map((c) => [0, 1, 2].map(() => `<span class="f-joia" style="--c:${c}"></span>`).join("")).join("");
    const joias = SIMPLES ? [] : [...$("c-joias").children];
    const elFases = fases.map((s) => ({ s, dentro: s.querySelector(".f-fase-dentro") }));

    function desenhar(t) {
        const W = palco.clientWidth, V = palco.clientHeight, cel = W < 800;
        const topo = cel ? 64 : 84, mg = cel ? 16 : Math.min(70, Math.max(24, W * 0.05));
        const cheio = { x: 0, y: 0, w: W, h: V };
        const R = (x, y, w, h) => ({ x: x * W, y: y * V, w: w * W, h: h * V });

        /* ----- 1. abertura: tela cheia -> janela na grade ----- */
        ver($("c-abertura"), t < 1);
        $("c-abertura").style.opacity = 1 - fx(t, 0.2, 0.6);
        $("c-abertura").style.transform = `translateY(${-t * 60}px)`;
        $("c-abertura").style.pointerEvents = t > 0.4 ? "none" : "";
        $("c-abertura").classList.toggle("f-off", t > 0.4);

        const casa = cel ? R(0.05, 0.56, 0.5, 0.24) : { x: W * 0.4, y: V * 0.56, w: W * 0.225, h: V * 0.36 };
        const k1 = suave(fx(t, 0.05, 1.15)), k2 = suave(fx(t, 1.55, 2.4)), sai = fx(t, 5.5, 6.6);
        if (t < 6.7) {
            let r = entre(cheio, casa, k1), o = {};
            const meio = Math.sin(Math.PI * k1);
            if (k2 > 0) r = entre(casa, cheio, k2);
            const meio2 = Math.sin(Math.PI * k2), q = suave(sai);
            if (q > 0) r = { x: mix(0, W * 0.3, q), y: -q * V * 1.25, w: mix(W, W * 0.42, q), h: mix(V, V * 0.95, q) };
            o = {
                rx: meio * -7, ry: meio * 20 - meio2 * 24 - q * 26, rz: meio * 1.5 + meio2 * 2 + q * 4, sk: -q * 5,
                raio: Math.max(k1 * (1 - k2), Math.min(1, q * 4)) * 30, tinta: meio * 0.75,
                zoom: mix(1.35, 1, k1) + k2 * 0.12 + fx(t, 2.4, 5.5) * 0.12, escuro: mix(0.3, 0, k1) + k2 * 0.5 + fx(t, 4.1, 4.8) * 0.2,
                mouse: k1 * (1 - k2) + 0.15
            };
            plano($("p-hero"), r, o);
            $("p-hero-2").style.opacity = fx(t, 1.7, 2.2);
        } else plano($("p-hero"));

        /* grade: título, imagem alta e imagem pequena */
        const naGrade = t > 0.5 && t < 2.5, sobe = suave(fx(t, 1.5, 2.3));
        ver($("c-grade"), naGrade);
        if (naGrade) {
            linhas($("c-grade").querySelector("h2"), fx(t, 0.75, 1.15), 0);
            linhas($("f-grade-texto"), fx(t, 1.05, 1.4), fx(t, 1.5, 1.7));
            $("c-grade").style.transform = `translateY(${-sobe * V * 0.5}px)`;
            $("c-grade").style.opacity = 1 - fx(t, 1.75, 2.15);
            const e = freio(fx(t, 0.6, 1.25)), e2 = freio(fx(t, 0.9, 1.35));
            const alto = cel ? R(0.6, 0.38, 0.35, 0.42) : { x: W * 0.665, y: topo + 30, w: W * 0.27, h: V - topo - 70 };
            alto.x -= (1 - e) * W * 0.1; alto.y += (1 - e) * V * 0.12 - sobe * V * 1.1;
            plano($("p-alto"), alto, { ry: (1 - e) * 88 + sobe * -30, rz: sobe * -5, op: e > 0.01 ? 1 : 0, zoom: 1.25 - e * 0.2 });
            const peq = cel ? R(0.05, 0.36, 0.4, 0.16) : { x: mg, y: Math.max(V * 0.34, topo + 66 + $("c-grade").querySelector("h2").offsetHeight), w: W * 0.17, h: V * 0.15 };
            peq.y += (1 - e2) * V * 0.1 - sobe * V * 0.9;
            plano($("p-peq"), peq, { ry: (1 - e2) * -60, op: e2, zoom: 1.3 - e2 * 0.25 });
        } else { plano($("p-alto")); plano($("p-peq")); }

        /* ----- 2. textos linha por linha e joias ----- */
        ver($("c-texto1"), t > 2.2 && t < 3.7);
        linhas($("c-texto1"), fx(t, 2.3, 2.75), fx(t, 3.1, 3.5));
        $("c-texto1").style.transform = `translateY(${-fx(t, 2.3, 3.6) * V * 0.12}px)`;
        ver($("c-texto2"), t > 3.2 && t < 4.8);
        linhas($("c-texto2"), fx(t, 3.3, 3.9), fx(t, 4.3, 4.65));
        $("c-texto2").style.transform = `translateY(${-fx(t, 3.3, 4.7) * V * 0.16}px)`;

        ver($("c-joias"), t > 4.15 && t < 6.6);
        if (t > 4.15 && t < 6.6) {
            const raio = Math.min(W, V) * 0.2;
            joias.forEach((j, i) => {
                const g = Math.floor(i / 3), n = i % 3, a = (g / 6) * Math.PI * 2 - Math.PI / 2;
                const k = suave(fx(t, 4.25 + n * 0.08 + (g % 3) * 0.04, 5.15)), dist = raio * (n === 0 ? 1 : n === 1 ? 0.55 : 1.45);
                const x0 = ((i % 6) - 2.5) * W * 0.18, y0 = (Math.floor(i / 6) - 1) * V * 0.38;
                const giro = fx(t, 5, 6) * 0.5;
                const x = mix(x0, Math.cos(a + giro) * dist, k) + sai * W * 0.02, y = mix(y0, Math.sin(a + giro) * dist, k) - suave(sai) * V * 1.2;
                const apar = fx(t, 4.2 + i * 0.012, 4.4 + i * 0.012);
                j.style.transform = `translate(${x}px,${y}px) rotate(${(1 - k) * (n * 120 + 180)}deg) scale(${apar * (n === 0 ? 1.25 : 0.6)},${apar * mix(n === 0 ? 3 : 0.9, n === 0 ? 1.25 : 0.6, k)})`;
            });
        }

        /* ----- 3. números e retrato ----- */
        ver($("c-numeros"), t > 5.6 && t < 8.1);
        const nOut = fx(t, 7.3, 7.7);
        $("c-numeros").style.opacity = 1 - nOut;
        $("f-total").style.setProperty("--v", (1 - freio(fx(t, 5.9, 6.6))) * -100 + "%");
        $("f-numeros").style.setProperty("--o", fx(t, 6.2, 6.6));
        $("f-numeros").style.setProperty("--y", (1 - freio(fx(t, 6.1, 6.7))) * 80 + "px");
        const ret = cel ? R(0.3, 0.34, 0.64, 0.36) : { x: W * 0.28, y: V * 0.2, w: W * 0.4, h: V * 0.64 };
        const carta = { h: Math.min(V * (cel ? 0.38 : 0.44), cel ? 300 : 400) };
        carta.w = carta.h * 2 / 3; carta.x = W / 2 - carta.w / 2; carta.y = V * 0.48 - carta.h / 2;
        if (t > 5.7 && t < 8.2) {
            const e = freio(fx(t, 5.8, 6.7)), k = suave(fx(t, 7.35, 8.1)), r = entre(ret, carta, k);
            r.y += (1 - e) * V;
            plano($("p-retrato"), r, { ry: (1 - e) * -40, rz: (1 - e) * -6, op: 1 - fx(t, 8.02, 8.18), zoom: 1.4 - e * 0.35, raio: 26 });
        } else plano($("p-retrato"));
        if (t > 6 && t < 7.8) {
            const e = freio(fx(t, 6.2, 6.9)), r = cel ? R(0.5, 0.74, 0.44, 0.18) : { x: W - mg - W * 0.22, y: V * 0.58, w: W * 0.22, h: V * 0.34 };
            r.y += (1 - e) * V * 0.3;
            plano($("p-olho"), r, { ry: (1 - e) * 80, op: e * (1 - nOut), zoom: 1.9 });
        } else plano($("p-olho"));

        /* a cor abre do centro para os lados e fica até o final */
        const abre = suave(fx(t, 7.3, 7.85)), temCor = t < inicioFase(0) + 1.7;
        cor.style.clipPath = temCor ? `inset(0 ${50 - abre * 50}%)` : "inset(0 50%)";

        /* ----- 4. coleção: cilindro que abre, gira e fecha ----- */
        const naCol = t > 7.95 && t < 12;
        ver($("c-colecao"), naCol);
        if (!naCol) ver($("c-colecao").querySelector(".f-leque-pe"), false);
        if (naCol) {
            const abreL = freio(fx(t, 8.02, 8.8)), fecha = suave(fx(t, 11, 11.6)), vira = fx(t, 11.5, 11.95);
            linhas($("c-colecao").querySelector("h2"), fx(t, 8.15, 8.5), 0);
            $("c-colecao").querySelector("h2").style.transform = `translateY(${-suave(fx(t, 11.1, 11.7)) * V * 0.4}px)`;
            const pe = $("c-colecao").querySelector(".f-leque-pe");
            const oPe = fx(t, 8.5, 8.8) * (1 - fx(t, 10.8, 11.1));
            pe.style.setProperty("--o", oPe); ver(pe, oPe > 0.05);
            leque.style.transform = `translateY(${vira * vira * V * 0.2}px)`;
            desenharLeque((t - 8) * 3.2, abreL * (1 - fecha), vira, carta, W);
        }

        /* ----- 5. fases ----- */
        elFases.forEach(({ s, dentro }, i) => {
            const a = inicioFase(i), dur = i ? 1.1 : 1.6, b = a + (i ? 2 : 2.3);
            if (t <= a || t >= b + 1.1) { plano(s); return; }
            const u = fx(t, a, a + dur), v = fx(t, b, b + 1.05), lado = i % 2 ? 1 : -1;
            let r, o;
            if (v > 0) {
                const q = freio(fx(v, 0, 0.55));
                r = { x: mix(0, W * 0.07, q), y: -v * V * 1.25, w: mix(W, W * 0.86, q), h: V };
                o = { rz: q * 2.4 * lado * -1, rx: q * -9, ry: q * 7 * lado, sk: q * 2 * lado, raio: Math.min(1, q * 3) * 40, tinta: q * 0.85 };
            } else if (i === 0) {
                const k = suave(fx(u, 0.12, 1)), pq = freio(fx(u, 0, 0.35));
                const peq = { x: W * 0.4, y: V * 0.6, w: W * 0.2, h: V * 0.42 };
                r = entre(peq, cheio, k);
                r.y += (1 - pq) * V * 0.2;
                o = { ry: (1 - freio(fx(u, 0, 0.6))) * 89, rz: (1 - k) * -2, raio: (1 - fx(u, 0.85, 1)) * 36, tinta: 0 };
            } else {
                const q = suave(fx(u, 0.35, 1));
                r = { x: mix(W * 0.07, 0, q), y: (1 - u) * V * 1.3, w: mix(W * 0.86, W, q), h: V };
                o = { rz: (1 - q) * 2.8 * lado, rx: (1 - q) * 9, ry: (1 - q) * -8 * lado, sk: (1 - q) * -2 * lado, raio: (1 - fx(q, 0.8, 1)) * 40, tinta: (1 - q) * 0.85 };
            }
            o.mouse = 0.12 * (1 - u) + 0.04 * v;
            plano(s, r, o);
            s.style.pointerEvents = u >= 1 && v <= 0 ? "auto" : "none";
            dentro.style.setProperty("--par", fx(t, a + dur * 0.5, a + dur + 0.5));
            linhas(s, fx(t, a + dur * 0.8, a + dur + 0.35), fx(t, b - 0.1, b + 0.4));
        });
        const ul = fx(t, T.fase + 0.25, T.fase + 1.5);
        [$("p-lado1"), $("p-lado2")].forEach((el, i) => {
            if (ul <= 0 || ul >= 1) { plano(el); return; }
            const s = i ? 1 : -1, e = freio(fx(ul, 0, 0.4)), f = suave(fx(ul, 0.35, 1));
            plano(el, { x: W * (i ? 0.66 : 0.18) + s * f * W * 0.55, y: V * (i ? 0.9 : 0.62) - e * V * 0.16 - f * V * 0.25, w: W * 0.12 * (1 + f), h: W * 0.18 * (1 + f) }, { ry: (1 - e) * 88 * s, rz: (1 - e) * 4 * s, zoom: 1.2 });
        });

        /* ----- 6. final: planos giram até o lugar e saem girando ----- */
        const z = t - T.final, noFim = z > 0;
        ver($("c-final"), noFim);
        if (noFim) {
            const pal = $("c-final").querySelector(".f-palavra");
            pal.style.setProperty("--o", fx(z, 0, 0.3));
            pal.style.setProperty("--y", (1 - freio(fx(z, 0, 0.7))) * 90 + "px");
            linhas($("c-final"), fx(z, 0.8, 1.2), 0);
            const bt = $("c-final").querySelector(".botao");
            bt.style.opacity = fx(z, 1, 1.3);
            $("c-final").classList.toggle("f-off", z < 1.1);
        }
        const lugares = cel ? [R(0.06, 0.28, 0.56, 0.28), R(0.12, 0.58, 0.5, 0.14), R(0.65, 0.34, 0.29, 0.3)]
            : [R(0.31, 0.27, 0.29, 0.4), R(0.37, 0.69, 0.23, 0.23), R(0.61, 0.36, 0.13, 0.4)];
        [$("p-fim1"), $("p-fim2"), $("p-fim3")].forEach((el, i) => {
            const u = freio(fx(z, 0.3 + i * 0.12, 1.1 + i * 0.12)), v = suave(fx(z, 1.95 + i * 0.1, 2.75 + i * 0.1));
            if (u <= 0 || v >= 1) { plano(el); return; }
            const r = lugares[i];
            r.y += (1 - u) * V * 0.45 - v * V * 0.35;
            plano(el, r, { ry: (1 - u) * 110 + v * -92, rz: (1 - u) * 3 - v * 6, zoom: 1.3 - u * 0.25, mouse: 1.3 });
        });
    }

    /* filmes.html: a página já abre na grade (a entrada toca sozinha, "entrada" vai de 0 a 1);
       ao rolar, tudo sobe e o carrossel aparece */
    let entrada = parado ? 1 : 0, inicioEntrada = null;
    function desenharSimples(t) {
        const W = palco.clientWidth, V = palco.clientHeight, cel = W < 800;
        if (SEM_GRADE) {
            /* o carrossel abre sozinho quando aparece ("entrada") e gira um pouco com a rolagem */
            const k = 0.7 + entrada * 0.55;
            cor.style.clipPath = "none";
            cor.style.opacity = 1;
            const pe = $("c-colecao").querySelector(".f-leque-pe");
            ver($("c-colecao"), true);
            linhas($("c-colecao").querySelector("h2"), fx(k, 0.75, 1.05), 0);
            const oPe = fx(k, 1, 1.25);
            pe.style.setProperty("--o", oPe); ver(pe, oPe > 0.05);
            desenharLeque((k - 0.7 + t) * 3.2, freio(fx(k, 0.7, 1.25)), 0, { h: Math.min(V * (cel ? 0.38 : 0.44), cel ? 300 : 400) }, W);
            return;
        }
        const topo = cel ? 64 : 84, mg = cel ? 16 : Math.min(70, Math.max(24, W * 0.05));
        const R = (x, y, w, h) => ({ x: x * W, y: y * V, w: w * W, h: h * V });
        const g = 0.05 + entrada * 1.35;          /* tempo da entrada na escala antiga da cena */
        const sobe = suave(fx(t, 0.1, 0.9));

        /* ----- grade ----- */
        const casa = cel ? R(0.05, 0.56, 0.5, 0.24) : { x: W * 0.4, y: V * 0.56, w: W * 0.225, h: V * 0.36 };
        if (sobe < 1) {
            const e0 = freio(fx(g, 0.3, 1.1)), r = { ...casa };
            r.y += (1 - e0) * V * 0.15 - sobe * V * 1.1;
            plano($("p-hero"), r, { ry: (1 - e0) * 30 - sobe * 30, rz: -sobe * 5, raio: 30, op: e0, zoom: 1.15 - e0 * 0.15, mouse: 1.15 });
        } else plano($("p-hero"));

        const naGrade = sobe < 1;
        ver($("c-grade"), naGrade);
        if (naGrade) {
            linhas($("c-grade").querySelector("h1"), fx(g, 0.75, 1.15), 0);
            linhas($("f-grade-texto"), fx(g, 1.05, 1.4), fx(t, 0.05, 0.25));
            $("c-grade").style.transform = `translateY(${-sobe * V * 0.5}px)`;
            $("c-grade").style.opacity = 1 - fx(t, 0.25, 0.65);
            const e = freio(fx(g, 0.6, 1.25)), e2 = freio(fx(g, 0.9, 1.35));
            const alto = cel ? R(0.6, 0.38, 0.35, 0.42) : { x: W * 0.665, y: topo + 30, w: W * 0.27, h: V - topo - 70 };
            alto.x -= (1 - e) * W * 0.1; alto.y += (1 - e) * V * 0.12 - sobe * V * 1.1;
            plano($("p-alto"), alto, { ry: (1 - e) * 88 + sobe * -30, rz: sobe * -5, op: e > 0.01 ? 1 : 0, zoom: 1.25 - e * 0.2 });
            const peq = cel ? R(0.05, 0.36, 0.4, 0.16) : { x: mg, y: Math.max(V * 0.34, topo + 66 + $("c-grade").querySelector("h1").offsetHeight), w: W * 0.17, h: V * 0.15 };
            peq.y += (1 - e2) * V * 0.1 - sobe * V * 0.9;
            plano($("p-peq"), peq, { ry: (1 - e2) * -60, op: e2, zoom: 1.3 - e2 * 0.25 });
        } else { plano($("p-alto")); plano($("p-peq")); }

        /* o fundo escurece para a cor do filme enquanto a grade sobe */
        cor.style.clipPath = "none";
        cor.style.opacity = suave(fx(t, 0.2, 0.8));

        /* ----- carrossel ----- */
        const carta = { h: Math.min(V * (cel ? 0.38 : 0.44), cel ? 300 : 400) };
        const naCol = t > 0.6;
        ver($("c-colecao"), naCol);
        const pe = $("c-colecao").querySelector(".f-leque-pe");
        if (!naCol) { ver(pe, false); return; }
        linhas($("c-colecao").querySelector("h2"), fx(t, 0.75, 1.05), 0);
        const oPe = fx(t, 1, 1.25);
        pe.style.setProperty("--o", oPe); ver(pe, oPe > 0.05);
        desenharLeque((t - 0.7) * 3.2, freio(fx(t, 0.7, 1.25)), 0, carta, W);
    }
    const pintar = SIMPLES ? desenharSimples : desenhar;

    let alvoT = 0, tAtual = null, ultimo = 0, rodando = false;
    function medir() {
        const r = cenas.getBoundingClientRect();
        alvoT = limitar(-r.top / (innerHeight * POR_T), 0, T.fim + 1.4);
    }
    function quadro(agora) {
        const dt = Math.min(50, agora - ultimo || 16);
        ultimo = agora;
        medir();
        if (tAtual === null) tAtual = alvoT;
        /* saltos longos (âncoras) não passam por todas as cenas */
        if (Math.abs(alvoT - tAtual) > 4) tAtual = alvoT;
        tAtual += (alvoT - tAtual) * (1 - Math.exp(-dt / 130));
        mouse.x += (mouse.ax - mouse.x) * 0.08;
        mouse.y += (mouse.ay - mouse.y) * 0.08;
        desvio += (desvioAlvo - desvio) * (1 - Math.exp(-dt / 110));
        /* a entrada só começa quando a grade aparece na tela (o banner vem antes) */
        if (SIMPLES && entrada < 1) {
            if (inicioEntrada === null && cenas.getBoundingClientRect().top < innerHeight * 0.55) inicioEntrada = agora;
            if (inicioEntrada !== null) entrada = limitar((agora - inicioEntrada) / 1300);
        }
        pintar(tAtual);
        const quieto = Math.abs(alvoT - tAtual) < 0.0005 && Math.abs(mouse.ax - mouse.x) + Math.abs(mouse.ay - mouse.y) < 0.002 && Math.abs(desvioAlvo - desvio) < 0.002 && (!SIMPLES || entrada >= 1 || inicioEntrada === null);
        if (quieto) rodando = false; else requestAnimationFrame(quadro);
    }
    function acordar() { if (!rodando) { rodando = true; ultimo = 0; requestAnimationFrame(quadro); } }

    /* as cenas seguem a rolagem mesmo com "menos animações" ligado no sistema
       (muitos Windows vêm assim); nesse caso só os efeitos automáticos ficam de fora */
    cenas.style.height = `calc(${T.fim * POR_T * 100}vh + 100vh)`;
    (SEM_GRADE ? [["colecao-secao", 0]] : SIMPLES ? [["colecao-secao", 1.6]] : [["universo", 6.9], ["colecao-secao", 8.9], ["fases", T.fase + 1.75]]).forEach(([id, v]) => { $(id).style.top = v * POR_T * 100 + "vh"; });
    if (["#universo", "#colecao-secao", "#fases", "#arquivo"].includes(location.hash)) requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: "instant" }));
    addEventListener("scroll", acordar, { passive: true });
    addEventListener("resize", acordar);
    if (!parado && matchMedia("(hover: hover)").matches) addEventListener("pointermove", (e) => {
        mouse.ax = e.clientX / innerWidth - 0.5; mouse.ay = e.clientY / innerHeight - 0.5;
        if (cenas.getBoundingClientRect().bottom > 0) acordar();
    }, { passive: true });
    acordar();

    desenharGrade();
    if (param("tipo") && !location.hash) requestAnimationFrame(() => $("arquivo").scrollIntoView({ behavior: "instant" }));
})();

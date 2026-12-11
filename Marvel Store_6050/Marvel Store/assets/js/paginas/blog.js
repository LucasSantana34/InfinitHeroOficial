/* =====================================================================
   BLOG — destaque, lista com filtros, estreias, lançamentos e a matéria aberta
   Matérias em assets/js/dados/blog.js
   ===================================================================== */

(function () {
    const { esc, param } = Loja.util;
    const $ = (id) => document.getElementById(id);
    const CATS = Loja.categoriasBlog;
    const POSTS = [...Loja.blog].sort((a, b) => b.data.localeCompare(a.data));
    const cat = (p) => CATS.find((c) => c.id === p.categoria) || { nome: "", cor: "#e62429" };
    const produto = (id) => Loja.produtos.find((p) => p.id === id);
    const historia = (id) => Loja.historias.find((h) => h.id === id);
    const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
    const dataCurta = (d) => { const [a, m, dia] = d.split("-"); return `${+dia} ${MESES[m - 1]} ${a}`; };
    const semAcento = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    const etiqueta = (p) => `<span class="b-cat" style="--cor:${cat(p).cor}">${esc(cat(p).nome)}</span>`;
    const meta = (p) => `<span class="b-meta">${dataCurta(p.data)} · ${p.tempo} min de leitura</span>`;
    const link = (p) => `blog.html?post=${encodeURIComponent(p.id)}`;
    const img = (p, classe = "") => `<img class="${classe}" src="${esc(p.imagem)}" alt="" loading="lazy" style="object-position:${esc(p.posicao || "50% 50%")}">`;

    /* ===================== MATÉRIA ABERTA =====================
       segue o modelo da página de filme/série (filme.html): mesmas peças e animações */
    const aberto = POSTS.find((p) => p.id === param("post"));
    if (aberto) {
        $("b-lista").hidden = true;
        document.querySelector(".b-banner").hidden = true;
        document.body.classList.add("topo-solido");   /* sem banner: menu escuro desde o início, como na página de filme */
        const m = $("b-materia");
        m.hidden = false;
        m.classList.add("conteudo");
        m.style.setProperty("--cor", cat(aberto).cor);
        document.title = `${aberto.titulo} | Blog Infinity Hero`;

        /* texto: blocos (os tipos estão explicados em dados/blog.js) */
        const titulos = [], frases = [];
        let nTit = 0;
        const miniProduto = (pr) => `
            <div class="b-produto">
                <a class="b-produto-img" href="${Loja.ui.link(pr)}">${Loja.ui.temFoto(pr) ? `<img src="${esc(pr.imagens[0])}" alt="" loading="lazy">` : Loja.ui.capa(pr)}</a>
                <div class="b-produto-info">
                    <span>${esc(Loja.ui.nomeCategoria(pr))}${pr.tag ? ` · ${esc(pr.tag)}` : ""}</span>
                    <a href="${Loja.ui.link(pr)}"><b>${esc(pr.nome)}</b></a>
                    <strong>${Loja.util.preco(pr.preco)}</strong>
                </div>
                ${pr.variantes || pr.estoque <= 0
                    ? `<a class="botao botao-contorno botao-pequeno" href="${Loja.ui.link(pr)}">Ver produto</a>`
                    : `<button class="botao botao-escuro botao-pequeno" data-adicionar="${esc(pr.id)}">Adicionar</button>`}
            </div>`;
        aberto.corpo.forEach((b) => { if (Array.isArray(b) && b[0] === "frase") frases.push(b[1]); });
        const frasePrincipal = frases[0];
        const blocos = aberto.corpo.map((b) => {
            if (typeof b === "string") return `<p>${esc(b)}</p>`;
            const [tipo, a, c, d] = b;
            if (tipo === "t") { nTit++; titulos.push(a); return `<h3 id="secao-${nTit}">${esc(a)}</h3>`; }
            if (tipo === "lista") return `<ol class="b-itens">${a.map((i) => `<li>${esc(i)}</li>`).join("")}</ol>`;
            if (tipo === "frase") return a === frasePrincipal ? "" : `<p class="b-frase">${esc(a)}</p>`;
            if (tipo === "img") return `<figure class="b-figura ${d === "lado" ? "b-figura-lado" : ""}"><img src="${esc(a)}" alt="${esc(c || "")}" loading="lazy">${c ? `<figcaption>${esc(c)}</figcaption>` : ""}</figure>`;
            if (tipo === "produto") { const pr = produto(a); return pr ? miniProduto(pr) : ""; }
            if (tipo === "posteres") return `<div class="b-posteres">${a.map(historia).filter(Boolean).map((h) => `<a href="${Loja.linkHistoria(h)}">${h.poster ? `<img src="${esc(h.poster)}" alt="" loading="lazy">` : ""}<b>${esc(h.titulo)}</b><small>${h.tipo === "serie" ? "Série" : "Filme"} · ${h.ano}</small></a>`).join("")}</div>`;
            if (tipo === "cupom") return `<div class="b-cupom"><div><small>Cupom de primeira compra</small><b>${esc(a)}</b></div><button type="button" class="botao botao-principal botao-pequeno" data-copiar-cupom="${esc(a)}">Copiar cupom</button></div>`;
            return "";
        }).join("");

        const hs = (aberto.historias || []).map(historia).filter(Boolean);
        const ps = (aberto.produtos || []).map(produto).filter(Boolean);
        const parecidas = POSTS.filter((p) => p !== aberto).sort((a, b) => (b.categoria === aberto.categoria) - (a.categoria === aberto.categoria)).slice(0, 4);
        const k = POSTS.indexOf(aberto), ant = POSTS[(k + 1) % POSTS.length], prox = POSTS[(k - 1 + POSTS.length) % POSTS.length];
        const larga = !/\/(historias|personagens)\//.test(aberto.imagem) && !/hq\//.test(aberto.imagem);
        const ficha = [
            ["Categoria", cat(aberto).nome],
            ["Publicado em", dataCurta(aberto.data)],
            ["Leitura", `${aberto.tempo} minutos`],
            ["Por", "Redação Infinity Hero"],
            ...(hs.length ? [["Citados", hs.map((h) => h.titulo).join(", ")]] : [])
        ];

        m.innerHTML = `
            <nav aria-label="Você está em">
                <ol class="trilha">
                    <li><a href="index.html">Início</a></li>
                    <li><a href="blog.html">Blog</a></li>
                    <li aria-current="page">${esc(aberto.titulo)}</li>
                </ol>
            </nav>

            <div class="produto-detalhe filme-detalhe b-detalhe">
                <div class="galeria">
                    <div class="galeria-principal ${larga ? "larga" : ""}" id="b-capa">${img(aberto)}</div>
                </div>
                <div class="info">
                    <div>
                        <a class="info-cat" href="blog.html?categoria=${aberto.categoria}">${esc(cat(aberto).nome)} · ${dataCurta(aberto.data)}</a>
                        <h1>${esc(aberto.titulo)}</h1>
                        <p class="filme-frase">${esc(aberto.resumo)}</p>
                    </div>
                    <p class="b-por">Por <b>Redação Infinity Hero</b> · ${aberto.tempo} min de leitura</p>
                    ${hs.length ? `
                    <div>
                        <h2>Nesta matéria</h2>
                        <div class="filme-chips">${hs.map((h) => `<a href="${Loja.linkHistoria(h)}">${esc(h.titulo)}</a>`).join("")}</div>
                    </div>` : ""}
                    <div class="comprar-linha">
                        <a class="botao botao-principal" href="#texto">Ler matéria</a>
                        ${ps.length ? `<a class="botao botao-contorno" href="#produtos">Ver produtos</a>` : `<a class="botao botao-contorno" href="blog.html">Todas as matérias</a>`}
                    </div>
                </div>
            </div>

            ${titulos.length > 1 ? `
            <section class="cartao filme-bloco surge">
                <h2>A matéria em ${titulos.length} partes</h2>
                <ol class="filme-capitulos b-partes" style="--n:${Math.min(titulos.length, 5)}">${titulos.map((t, i) => `<li><a href="#secao-${i + 1}"><strong>${esc(t)}</strong></a></li>`).join("")}</ol>
            </section>` : ""}

            <section class="cartao filme-bloco b-texto surge" id="texto">
                <div class="b-texto-col">${blocos}</div>
            </section>

            <div class="filme-duplo filme-bloco surge">
                <section class="cartao ${frasePrincipal ? "" : "so"}">
                    <h2>Ficha</h2>
                    <table class="ficha"><tbody>${ficha.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${esc(b)}</td></tr>`).join("")}</tbody></table>
                </section>
                ${frasePrincipal ? `<section class="cartao filme-momento"><small>Em uma frase</small><p>${esc(frasePrincipal)}</p></section>` : ""}
            </div>

            ${ps.length ? `
            <section class="filme-secao surge" id="produtos">
                <h2>Produtos desta matéria</h2>
                <div class="grade-produtos">${ps.map(Loja.ui.card).join("")}</div>
            </section>` : ""}

            <section class="filme-secao surge">
                <h2>Você também pode gostar</h2>
                <div class="grade-produtos">${parecidas.map(cardMateria).join("")}</div>
            </section>

            <nav class="filme-nav" aria-label="Outras matérias">
                <a class="botao botao-contorno" href="${link(ant)}">‹ ${esc(ant.titulo)}</a>
                <a class="botao botao-escuro" href="${link(prox)}">${esc(prox.titulo)} ›</a>
            </nav>`;

        m.addEventListener("click", async (e) => {
            const b = e.target.closest("[data-copiar-cupom]");
            if (!b) return;
            try { await navigator.clipboard.writeText(b.dataset.copiarCupom); } catch (err) { /* sem permissão: só avisa */ }
            Loja.toast(`Cupom ${b.dataset.copiarCupom} copiado! Use no carrinho.`);
        });
        Loja.ui.ligarBotoesAdicionar(m);

        /* blocos que surgem com a rolagem (igual à página de filme) */
        const observar = new IntersectionObserver((itens) => itens.forEach((e) => {
            if (e.isIntersecting) { e.target.classList.add("visivel"); observar.unobserve(e.target); }
        }), { rootMargin: "0px 0px -60px" });
        m.querySelectorAll(".surge").forEach((el) => observar.observe(el));

        /* a capa inclina de leve com o mouse */
        const capaEl = $("b-capa");
        if (matchMedia("(hover: hover)").matches) {
            capaEl.addEventListener("animationend", () => { capaEl.style.animation = "none"; }, { once: true });
            capaEl.addEventListener("mousemove", (e) => {
                const r = capaEl.getBoundingClientRect();
                capaEl.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 8 + "deg");
                capaEl.style.setProperty("--rx", (0.5 - (e.clientY - r.top) / r.height) * 8 + "deg");
            });
            capaEl.addEventListener("mouseleave", () => { capaEl.style.setProperty("--rx", "0deg"); capaEl.style.setProperty("--ry", "0deg"); });
        }
        return;
    }

    /* cartão de matéria no mesmo formato dos cartões de filme ("Você também pode gostar") */
    function cardMateria(p) {
        return `
            <article class="produto produto-historia b-card-materia" style="--cor:${cat(p).cor}">
                <a class="produto-link" href="${link(p)}">
                    <div class="produto-img">${img(p, "img-1")}</div>
                    <p class="produto-cat">${esc(cat(p).nome)} · ${dataCurta(p.data)}</p>
                    <h3 class="produto-nome">${esc(p.titulo)}</h3>
                    <p class="produto-frase">${esc(p.resumo)}</p>
                    <span class="produto-saiba">Ler matéria →</span>
                </a>
            </article>`;
    }

    /* ===================== LISTA ===================== */
    /* mosaico: cada cartão ganha um tamanho e um jeito, seguindo esta sequência
       grande = 2x2 com foto de fundo · alta = 1x2 com foto de fundo · larga = 2x1 foto + texto
       cor = só a cor da categoria, sem foto · normal = foto em cima e texto embaixo */
    const MOSAICO = ["grande", "alta", "cor", "cor", "larga", "larga", "alta", "normal", "larga", "larga"];
    function cartao(p, i = 0) {
        const jeito = MOSAICO[i % MOSAICO.length];
        return `
        <article class="b-cartao b-${jeito}" style="--cor:${cat(p).cor};--i:${i % 9}">
            <a href="${link(p)}">
                ${jeito === "cor" ? `<span class="b-cor-simbolo" aria-hidden="true">${esc(cat(p).nome[0])}</span>` : `<div class="b-cartao-img">${img(p)}</div>`}
                <div class="b-cartao-corpo">
                    ${etiqueta(p)}
                    ${meta(p)}
                    <h3>${esc(p.titulo)}</h3>
                    <p>${esc(p.resumo)}</p>
                    <span class="b-ler">Ler matéria <i aria-hidden="true">→</i></span>
                </div>
            </a>
        </article>`;
    }

    /* (o antigo "Em destaque" grande foi retirado: todas as matérias ficam juntas no mosaico) */

    /* filtros */
    let filtro = param("categoria") || "";
    function botoes() {
        $("b-categorias").innerHTML = [{ id: "", nome: "Todas", cor: "#1d1d1f" }, ...CATS.filter((c) => POSTS.some((p) => p.categoria === c.id))]
            .map((c) => `<button type="button" class="chip b-chip" style="--cor:${c.cor}" data-cat="${c.id}" aria-pressed="${c.id === filtro}">${esc(c.nome)}</button>`).join("");
    }
    function desenhar() {
        const termo = semAcento($("b-busca").value.trim());
        const lista = POSTS.filter((p) => (!filtro || p.categoria === filtro) && (!termo || semAcento([p.titulo, p.resumo, ...p.corpo.flat(2)].join(" ")).includes(termo)));
        $("b-grade").innerHTML = lista.length ? lista.map(cartao).join("") : `<p class="texto-apoio b-vazio">Nenhuma matéria encontrada.</p>`;
        $("b-achados").textContent = `${lista.length} ${lista.length === 1 ? "matéria" : "matérias"}`;
    }
    $("b-categorias").addEventListener("click", (e) => {
        const b = e.target.closest("[data-cat]");
        if (!b) return;
        filtro = b.dataset.cat; botoes(); desenhar();
    });
    $("b-busca").addEventListener("input", desenhar);
    $("b-filtros").addEventListener("submit", (e) => e.preventDefault());
    botoes();
    desenhar();

    /* ===================== GALERIA (abas + carrossel + janela ampliada) ===================== */
    const ABAS = (Loja.galeria || []).map((a) => {
        let itens = a.itens;
        if (itens === "historias") itens = Loja.historias.filter((h) => h.poster).map((h) => [h.poster, h.titulo]);
        if (itens === "personagens") itens = (Loja.personagens || []).filter((p) => p.foto).map((p) => [p.foto, p.codinome ? `${p.codinome.split(" · ")[0]} · ${p.nome}` : p.nome]);
        return { ...a, itens };
    }).filter((a) => a.itens.length);
    let aba = 0;
    const trilho = $("b-midia-trilho");

    function desenharGaleria() {
        const A = ABAS[aba];
        $("b-midia-abas").innerHTML = ABAS.map((a, i) => `<button type="button" role="tab" aria-selected="${i === aba}" data-aba="${i}">${esc(a.nome)}<small>${a.itens.length}</small></button>`).join("");
        trilho.className = `b-midia-trilho b-midia-${A.formato}`;
        trilho.innerHTML = A.itens.map(([src, titulo, capa], i) => `
            <button type="button" class="b-midia-item" data-item="${i}" style="--i:${i % 8}" aria-label="${esc(titulo)}">
                <img src="${esc(A.formato === "video" ? capa : src)}" alt="" loading="lazy">
                ${A.formato === "video" ? `<span class="b-midia-play" aria-hidden="true"></span>` : ""}
                <span class="b-midia-legenda"><b>${esc(titulo)}</b><small>${A.formato === "video" ? "Assistir" : "Ampliar"}</small></span>
            </button>`).join("");
        trilho.scrollLeft = 0;
        contar();
    }
    function contar() {
        const A = ABAS[aba], max = trilho.scrollWidth - trilho.clientWidth;
        const k = max > 0 ? trilho.scrollLeft / max : 1;
        const visiveis = Math.max(1, Math.round(trilho.clientWidth / (trilho.firstElementChild?.offsetWidth || 1)));
        const atual = Math.min(A.itens.length, Math.round(k * (A.itens.length - visiveis)) + visiveis);
        $("b-midia-contador").innerHTML = `<b>${String(atual).padStart(2, "0")}</b> / ${String(A.itens.length).padStart(2, "0")}`;
        $("b-midia-barra").style.transform = `scaleX(${max > 0 ? Math.max(0.08, k) : 1})`;
    }
    $("b-midia-abas").addEventListener("click", (e) => { const b = e.target.closest("[data-aba]"); if (b) { aba = +b.dataset.aba; desenharGaleria(); } });
    const passo = (dir) => trilho.scrollBy({ left: dir * trilho.clientWidth * 0.85, behavior: "smooth" });
    $("b-midia-ant").addEventListener("click", () => passo(-1));
    $("b-midia-prox").addEventListener("click", () => passo(1));
    trilho.addEventListener("scroll", contar, { passive: true });
    trilho.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") passo(1); if (e.key === "ArrowLeft") passo(-1); });
    addEventListener("resize", contar);

    /* janela ampliada: imagem grande com botão de baixar, ou o vídeo tocando */
    const lupa = $("b-lupa");
    let lupaItem = 0;
    function abrirLupa(i) {
        const A = ABAS[aba], n = A.itens.length;
        lupaItem = (i + n) % n;
        const [src, titulo, capa] = A.itens[lupaItem];
        $("b-lupa-midia").innerHTML = A.formato === "video"
            ? `<video src="${esc(src)}" poster="${esc(capa)}" controls autoplay loop playsinline></video>`
            : `<img src="${esc(src)}" alt="${esc(titulo)}">`;
        $("b-lupa-titulo").textContent = `${titulo}  ·  ${lupaItem + 1} de ${n}`;
        $("b-lupa-baixar").href = src;
        $("b-lupa-baixar").textContent = A.formato === "video" ? "Baixar vídeo" : "Baixar imagem";
        lupa.classList.toggle("e-poster", A.formato === "poster" || A.formato === "retrato");
        if (!lupa.open) lupa.showModal();
        /* o vídeo começa sozinho; se o navegador não deixar com som, começa sem som */
        const v = $("b-lupa-midia").querySelector("video");
        if (v) v.play()?.catch(() => { v.muted = true; v.play()?.catch(() => {}); });
    }
    trilho.addEventListener("click", (e) => { const b = e.target.closest("[data-item]"); if (b) abrirLupa(+b.dataset.item); });
    $("b-lupa-ant").addEventListener("click", () => abrirLupa(lupaItem - 1));
    $("b-lupa-prox").addEventListener("click", () => abrirLupa(lupaItem + 1));
    lupa.addEventListener("click", (e) => { if (e.target === lupa || e.target.closest("[data-fechar]")) lupa.close(); });
    lupa.addEventListener("close", () => { $("b-lupa-midia").innerHTML = ""; });
    document.addEventListener("keydown", (e) => {
        if (!lupa.open) return;
        if (e.key === "ArrowRight") abrirLupa(lupaItem + 1);
        if (e.key === "ArrowLeft") abrirLupa(lupaItem - 1);
    });
    if (ABAS.length) desenharGaleria(); else $("galeria").hidden = true;

    /* ===================== REVISTAS (capas espalhadas; clicar abre a aba) ===================== */
    const mesa = $("b-revistas");
    const comRevista = ABAS.map((a, i) => ({ a, i })).filter(({ a }) => a.revista);
    if (mesa && comRevista.length) {
        const wall = ABAS.find((a) => a.formato === "largo");
        /* gibi aberto ao fundo, com quadrinhos feitos dos wallpapers */
        const quadros = wall ? wall.itens.slice(0, 6).map(([src]) => `<i style="background-image:url('${esc(src)}')"></i>`) : [];
        mesa.innerHTML = (quadros.length >= 6 ? `
            <div class="b-gibi" aria-hidden="true">
                <div class="b-gibi-pag">${quadros.slice(0, 3).join("")}</div>
                <div class="b-gibi-pag">${quadros.slice(3, 6).join("")}</div>
            </div>` : "") + comRevista.map(({ a, i }, n) => {
            const r = a.revista, video = a.formato === "video";
            const capa = r.capa || (video ? a.itens[0][2] : a.itens[0][0]);
            const nomes = a.itens.slice(0, 3).map((it) => it[1].split(" · ")[0]);
            return `
            <button type="button" class="b-revista b-revista-${n + 1}" data-revista="${i}" style="--tinta:${r.cor || "#e62429"}" aria-label="Abrir ${esc(a.nome)}">
                <span class="b-rev-capa">${video
                    ? `<video src="${esc(a.itens[0][0])}" poster="${esc(capa)}" muted loop playsinline preload="none"></video>`
                    : `<img src="${esc(capa)}" alt="" loading="lazy">`}</span>
                <span class="b-rev-selo">Infinity<br>Hero</span>
                <span class="b-rev-vol">Vol<b>${n + 1}</b></span>
                <strong class="b-rev-titulo" style="--n:${r.titulo.length}">${esc(r.titulo)}</strong>
                <span class="b-rev-nomes">${nomes.map(esc).join("<br>")}</span>
                <span class="b-rev-qtd">${a.itens.length} ${video ? "vídeos" : "itens"}</span>
                <span class="b-rev-brilho"></span>
            </button>`;
        }).join("");

        mesa.addEventListener("click", (e) => {
            const b = e.target.closest("[data-revista]");
            if (!b) return;
            aba = +b.dataset.revista;
            desenharGaleria();
            $("b-midia-palco").scrollIntoView({ behavior: "smooth", block: "center" });
        });
        /* a capa inclina seguindo o mouse e o brilho acompanha; o vídeo toca enquanto o mouse está em cima */
        mesa.querySelectorAll(".b-revista").forEach((rv) => {
            const v = rv.querySelector("video");
            rv.addEventListener("mouseenter", () => { if (v) v.play()?.catch(() => {}); });
            rv.addEventListener("mousemove", (e) => {
                const q = rv.getBoundingClientRect();
                const x = (e.clientX - q.left) / q.width, y = (e.clientY - q.top) / q.height;
                rv.style.setProperty("--ry", (x - 0.5) * 14 + "deg");
                rv.style.setProperty("--rx", (0.5 - y) * 10 + "deg");
                rv.style.setProperty("--mx", x * 100 + "%");
                rv.style.setProperty("--my", y * 100 + "%");
            });
            rv.addEventListener("mouseleave", () => {
                rv.style.setProperty("--rx", "0deg"); rv.style.setProperty("--ry", "0deg");
                if (v) v.pause();
            });
        });
    } else if (mesa) mesa.hidden = true;

    /* próximas estreias: filmes e séries mais recentes do site */
    const estreias = [...Loja.historias].filter((h) => h.ano >= 2025).sort((a, b) => b.ano - a.ano).slice(0, 8);
    $("b-estreias").innerHTML = estreias.map((h) => `
        <a class="b-estreia" href="${Loja.linkHistoria(h)}">
            ${h.poster ? `<img src="${esc(h.poster)}" alt="" loading="lazy">` : ""}
            <span class="b-estreia-ano">${h.ano}</span>
            <b>${esc(h.titulo)}</b>
            <small>${h.tipo === "serie" ? "Série" : "Filme"} · ${esc(h.frase)}</small>
        </a>`).join("");

    /* lançamentos da loja: novidades e pré-vendas */
    const lancamentos = Loja.produtos.filter((p) => p.destaque === "lancamento" || p.tag === "Pré-venda" || p.tag === "Novo")
        .sort((a, b) => (b.tag === "Pré-venda") - (a.tag === "Pré-venda") || (b.destaque === "lancamento") - (a.destaque === "lancamento")).slice(0, 8);
    $("b-lancamentos").innerHTML = lancamentos.map(Loja.ui.card).join("");
    Loja.ui.ligarBotoesAdicionar($("b-lancamentos"));
})();

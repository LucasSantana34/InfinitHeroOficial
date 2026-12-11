/* =====================================================================
   CATÁLOGO — lê os filtros da URL, filtra, ordena e mostra os produtos
   Exemplos: catalogo.html?categoria=games   catalogo.html?busca=aranha&ordem=menor-preco
   ===================================================================== */

(function () {
    const { esc, icone } = Loja.util;
    const form = document.getElementById("form-filtros");
    const grade = document.getElementById("grade");
    const ordem = document.getElementById("ordem");
    const chips = document.getElementById("chips-categoria");
    const filtrosPainel = document.getElementById("filtros");

    /* estado inicial a partir da URL */
    const url = new URLSearchParams(location.search);
    const estado = {
        categoria: url.get("categoria") || "",
        tipo: url.get("tipo") || "",
        busca: url.get("busca") || "",
        preco: url.get("preco") || "",
        promocao: url.get("promocao") === "1",
        disponivel: url.get("disponivel") === "1",
        ordem: url.get("ordem") || "relevancia"
    };

    /* tipos da categoria escolhida (ex.: brinquedos: boneco, funko...; filmes: filme, serie) */
    function tiposDaCategoria() {
        return Loja.buscarCategoria(estado.categoria)?.tipos || [];
    }
    function tipoAtual() {
        return tiposDaCategoria().find((t) => t.id === estado.tipo) || null;
    }
    if (!tipoAtual()) estado.tipo = "";

    /* filmes e séries têm página própria (links antigos e o botão da categoria caem lá) */
    function irParaPagina(id) {
        const pagina = Loja.buscarCategoria(id)?.pagina;
        if (pagina) location.replace(id === "filmes" && new URLSearchParams(location.search).get("tipo") === "serie" ? "series.html" : pagina);
        return Boolean(pagina);
    }
    if (irParaPagina(estado.categoria)) return;

    /* tira acentos e deixa minúsculo, para "homem aranha" achar "Homem-Aranha" */
    function normalizar(texto) {
        return String(texto).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[-–—]/g, " ");
    }

    function filtrar() {
        const termos = normalizar(estado.busca).split(/\s+/).filter(Boolean);
        const [min, max] = estado.preco ? estado.preco.split("-").map((v) => (v === "" ? null : Number(v))) : [null, null];

        return Loja.produtos.filter((p) => {
            if (estado.categoria && p.categoria !== estado.categoria) return false;
            if (estado.tipo && p.tipo !== estado.tipo) return false;
            if (termos.length) {
                const texto = normalizar(`${p.nome} ${p.descricao} ${p.tag || ""} ${Loja.ui.nomeCategoria(p)}`);
                if (!termos.every((t) => texto.includes(t))) return false;
            }
            if (min != null && p.preco < min) return false;
            if (max != null && p.preco > max) return false;
            if (estado.promocao && !p.precoAntigo) return false;
            if (estado.disponivel && p.estoque <= 0) return false;
            return true;
        });
    }

    /* filmes e séries: só na própria categoria ou numa busca geral */
    function soHistorias() {
        return Boolean(Loja.buscarCategoria(estado.categoria)?.informativa);
    }
    function filtrarHistorias() {
        const semFiltros = !estado.preco && !estado.promocao && !estado.disponivel;
        if (!soHistorias() && !(estado.busca && !estado.categoria && semFiltros)) return [];
        const base = estado.busca ? Loja.busca.procurarHistorias(estado.busca) : Loja.historias;
        const lista = base.filter((h) => !estado.tipo || h.tipo === estado.tipo);
        if (estado.ordem === "novidades") lista.sort((a, b) => b.ano - a.ano);
        if (estado.ordem === "nome") lista.sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));
        return lista;
    }

    const ORDENS_HISTORIAS = ["relevancia", "novidades", "nome"];
    const ORDENS = {
        relevancia: (a, b) => (b.estoque > 0) - (a.estoque > 0) || b.avaliacoes - a.avaliacoes,
        novidades: (a, b) => (b.destaque === "lancamento") - (a.destaque === "lancamento") || (b.tag ? 1 : 0) - (a.tag ? 1 : 0),
        "menor-preco": (a, b) => a.preco - b.preco,
        "maior-preco": (a, b) => b.preco - a.preco,
        avaliacao: (a, b) => b.nota - a.nota || b.avaliacoes - a.avaliacoes,
        nome: (a, b) => a.nome.localeCompare(b.nome, "pt-BR")
    };

    function atualizarTopo() {
        const cat = Loja.buscarCategoria(estado.categoria);
        const topo = document.getElementById("catalogo-topo");
        const titulo = document.getElementById("catalogo-titulo");
        const descricao = document.getElementById("catalogo-descricao");

        if (estado.busca && !cat) {
            titulo.textContent = `Busca: “${estado.busca}”`;
            descricao.textContent = "Resultados em todas as categorias.";
        } else if (cat) {
            titulo.textContent = tipoAtual() ? tipoAtual().nome : cat.titulo;
            descricao.textContent = cat.descricao;
        } else {
            titulo.textContent = "Todos os produtos";
            descricao.textContent = "HQs, games e brinquedos.";
        }
        /* foto da categoria, sem escurecer e sem texto por cima */
        /* (Bonecos, Funko Pop etc. podem ter foto própria; sem ela, usa a da categoria) */
        const fotoTopo = (tipoAtual() && tipoAtual().foto) || (cat && cat.foto);
        topo.style.backgroundImage = fotoTopo ? `url("${new URL(fotoTopo, location.href).href}")` : "";
        /* vídeo no lugar da foto do topo (toca sozinho, sem som, em repetição):
           Games, HQ, Brinquedos (todos) e Brinquedos > LEGO, Bonecos, Funko Pop e Acessórios */
        const VIDEOS_TOPO = { games: "games-topo", hq: "hq-topo", "brinquedos/lego": "lego-topo", "brinquedos/boneco": "bonecos-topo", "brinquedos/funko": "funko-topo", "brinquedos/acessorios": "acessorios-topo", brinquedos: "acessorios-topo" };
        const nomeVideo = VIDEOS_TOPO[`${estado.categoria}/${estado.tipo}`] || VIDEOS_TOPO[estado.categoria];
        let video = topo.querySelector(".topo-video");
        if (video && video.dataset.nome !== nomeVideo) { video.remove(); video = null; }
        if (nomeVideo && !video) {
            topo.insertAdjacentHTML("afterbegin", `<video class="topo-video" data-nome="${nomeVideo}" src="assets/video/${nomeVideo}.mp4" poster="assets/video/${nomeVideo}.webp"
                autoplay muted loop playsinline preload="auto" disablepictureinpicture disableremoteplayback aria-hidden="true" tabindex="-1"></video>`);
            video = topo.querySelector(".topo-video");
            video.muted = true;
            video.play()?.catch(() => {}); /* se o navegador bloquear, fica a primeira imagem do vídeo */
        }
        if (nomeVideo) topo.style.backgroundImage = "";
        topo.classList.toggle("com-video", Boolean(topo.querySelector(".topo-video")));
        /* com foto ou vídeo, o título e a descrição somem da frente do banner
           (continuam no código para leitores de tela e buscadores); sem banner, eles aparecem */
        topo.classList.toggle("so-banner", Boolean(nomeVideo || (cat && cat.foto)));
        document.title = `${titulo.textContent} | Infinity Hero`;
        document.body.dataset.pagina = estado.categoria || "catalogo";
        /* marca o link ativo no menu */
        document.querySelectorAll(".menu a, .menu-celular a").forEach((a) => {
            const href = a.getAttribute("href");
            const base = `catalogo.html?categoria=${estado.categoria}`;
            const ativo = estado.categoria && (href === base || (estado.tipo && href === `${base}&tipo=${estado.tipo}`));
            a.classList.toggle("ativo", Boolean(ativo));
        });
    }

    function renderChips() {
        const opcoes = [{ id: "", nome: "Todas" }].concat(Loja.categorias);
        chips.innerHTML = opcoes.map((c) => `
            <button type="button" class="chip" data-categoria="${c.id}" aria-pressed="${c.id === estado.categoria}">${esc(c.nome)}</button>`).join("");

        const tipos = tiposDaCategoria();
        document.getElementById("filtro-tipo").hidden = !tipos.length;
        document.getElementById("chips-tipo").innerHTML = [{ id: "", nome: "Todos" }].concat(tipos).map((t) => `
            <button type="button" class="chip" data-tipo="${t.id}" aria-pressed="${t.id === estado.tipo}">${esc(t.nome)}</button>`).join("");
    }

    function salvarNaUrl() {
        const p = new URLSearchParams();
        if (estado.categoria) p.set("categoria", estado.categoria);
        if (estado.tipo) p.set("tipo", estado.tipo);
        if (estado.busca) p.set("busca", estado.busca);
        if (estado.preco) p.set("preco", estado.preco);
        if (estado.promocao) p.set("promocao", "1");
        if (estado.disponivel) p.set("disponivel", "1");
        if (estado.ordem !== "relevancia") p.set("ordem", estado.ordem);
        const qs = p.toString();
        history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
    }

    function render() {
        const informativa = soHistorias();
        if (informativa) {
            /* preço, promoção, estoque e nota não valem para filmes e séries */
            Object.assign(estado, { preco: "", promocao: false, disponivel: false });
            if (!ORDENS_HISTORIAS.includes(estado.ordem)) estado.ordem = "relevancia";
            form.querySelector('[name="preco"][value=""]').checked = true;
            form.promocao.checked = form.disponivel.checked = false;
            ordem.value = estado.ordem;
        }
        form.querySelectorAll("[data-so-produtos]").forEach((f) => { f.hidden = informativa; });
        [...ordem.options].forEach((o) => { o.hidden = informativa && !ORDENS_HISTORIAS.includes(o.value); });

        const historias = filtrarHistorias();
        const lista = filtrar().sort(ORDENS[estado.ordem] || ORDENS.relevancia);
        const contar = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
        const partes = [];
        if (!informativa) partes.push(contar(lista.length, "produto", "produtos"));
        if (historias.length || informativa) partes.push(contar(historias.length, "filme ou série", "filmes e séries"));
        document.getElementById("total-resultados").textContent = partes.join(" · ");

        grade.innerHTML = lista.length || historias.length
            ? lista.map(Loja.ui.card).join("") + historias.map(Loja.ui.cardHistoria).join("")
            : `<div class="vazio" style="grid-column:1/-1">
                   ${icone("busca")}
                   <h2>Nada encontrado</h2>
                   <p>Tente outra palavra ou limpe os filtros.</p>
                   <button class="botao botao-escuro" type="button" data-limpar>Limpar filtros</button>
               </div>`;

        colocarVitrines();
        atualizarTopo();
        renderChips();
        salvarNaUrl();
    }

    /* ---------- vitrine vertical: 4 vídeos/fotos em pé a cada 3 linhas de produtos ----------
       (Games, HQ, Bonecos e LEGO — itens em assets/js/dados/vitrine.js) */
    const VITRINES = { games: "games", hq: "hq", "brinquedos/boneco": "bonecos", "brinquedos/lego": "lego", "brinquedos/funko": "misturado", "brinquedos/acessorios": "misturado" };

    /* Funko Pop e Acessórios: 4 sorteados entre os de Bonecos e LEGO (muda a cada visita),
       sempre intercalando vídeo e foto */
    function sortearMisturado() {
        const todos = [...(Loja.vitrine?.bonecos || []), ...(Loja.vitrine?.lego || [])];
        const embaralhar = (l) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
        const videos = embaralhar(todos.filter((i) => i.video)), fotos = embaralhar(todos.filter((i) => !i.video));
        const lista = [];
        while (videos.length || fotos.length) { if (videos.length) lista.push(videos.shift()); if (fotos.length) lista.push(fotos.shift()); }
        return lista;
    }
    let misturado = null;
    const LINHAS_ENTRE_VITRINES = 3;
    let colunasVitrine = 0;

    function htmlVitrine(itens) {
        return `<section class="vitrine-vertical" aria-label="Vídeos e fotos">${itens.map((item) => {
            const midia = item.video
                ? `<video data-src="${esc(item.video)}"${item.capa ? ` poster="${esc(item.capa)}"` : ""} muted loop playsinline preload="none" disablepictureinpicture aria-hidden="true" tabindex="-1"></video>`
                : `<img src="${esc(item.foto)}" alt="${esc(item.titulo || "")}" loading="lazy">`;
            const legenda = item.titulo ? `<span class="vitrine-titulo">${esc(item.titulo)}</span>` : "";
            return item.link
                ? `<a class="vitrine-item" href="${esc(item.link)}">${midia}${legenda}</a>`
                : `<div class="vitrine-item">${midia}${legenda}</div>`;
        }).join("")}</section>`;
    }

    /* os vídeos da vitrine só baixam quando chegam perto da tela, e pausam quando saem
       (a página abre bem mais rápido; antes todos baixavam juntos) */
    const observarVideo = new IntersectionObserver((entradas) => {
        entradas.forEach(({ target: v, isIntersecting }) => {
            if (isIntersecting) {
                if (!v.src && v.dataset.src) v.src = v.dataset.src;
                v.play()?.catch(() => {});
            } else v.pause();
        });
    }, { rootMargin: "200px 0px" });

    function colocarVitrines() {
        grade.querySelectorAll(".vitrine-vertical").forEach((v) => { v.querySelectorAll("video").forEach((x) => observarVideo.unobserve(x)); v.remove(); });
        const chave = VITRINES[`${estado.categoria}/${estado.tipo}`] || (estado.tipo ? null : VITRINES[estado.categoria]);
        if (chave === "misturado" && !misturado) misturado = sortearMisturado();
        const itens = chave === "misturado" ? misturado : (Loja.vitrine && Loja.vitrine[chave]) || [];
        const cards = [...grade.children].filter((c) => !c.classList.contains("vazio"));
        if (!itens.length || !cards.length) { colunasVitrine = 0; return; }

        colunasVitrine = getComputedStyle(grade).gridTemplateColumns.split(" ").length || 1;
        const aCada = colunasVitrine * LINHAS_ENTRE_VITRINES;
        let usados = 0;
        const proximos4 = () => Array.from({ length: Math.min(4, itens.length) }, () => itens[usados++ % itens.length]);
        /* depois da 3ª linha, da 6ª, da 9ª... (só se ainda tiver produto depois) */
        for (let i = aCada; i < cards.length; i += aCada) cards[i - 1].insertAdjacentHTML("afterend", htmlVitrine(proximos4()));
        /* poucos produtos (menos de 3 linhas): a faixa vai no fim */
        if (!usados) cards[cards.length - 1].insertAdjacentHTML("afterend", htmlVitrine(proximos4()));
        grade.querySelectorAll(".vitrine-vertical video").forEach((v) => { v.muted = true; observarVideo.observe(v); });
    }

    /* se a tela mudar de largura e o número de colunas mudar, reposiciona as faixas */
    let esperaVitrine;
    window.addEventListener("resize", () => {
        clearTimeout(esperaVitrine);
        esperaVitrine = setTimeout(() => {
            if (!colunasVitrine) return;
            const tmp = [...grade.querySelectorAll(".vitrine-vertical")];
            tmp.forEach((v) => { v.hidden = true; });
            const colunas = getComputedStyle(grade).gridTemplateColumns.split(" ").length;
            tmp.forEach((v) => { v.hidden = false; });
            if (colunas !== colunasVitrine) colocarVitrines();
        }, 200);
    });

    /* preenche o formulário com o estado da URL */
    form.busca.value = estado.busca;
    form.querySelector(`[name="preco"][value="${CSS.escape(estado.preco)}"]`)?.click();
    form.promocao.checked = estado.promocao;
    form.disponivel.checked = estado.disponivel;
    ordem.value = ORDENS[estado.ordem] ? estado.ordem : "relevancia";

    /* ---------- eventos ---------- */
    let espera;
    form.addEventListener("input", (e) => {
        if (e.target.name === "busca") {
            clearTimeout(espera);
            espera = setTimeout(() => { estado.busca = form.busca.value.trim(); render(); }, 250);
            return;
        }
        estado.preco = form.querySelector('[name="preco"]:checked').value;
        estado.promocao = form.promocao.checked;
        estado.disponivel = form.disponivel.checked;
        render();
    });
    form.addEventListener("submit", (e) => e.preventDefault());

    chips.addEventListener("click", (e) => {
        const chip = e.target.closest("[data-categoria]");
        if (!chip) return;
        const pagina = Loja.buscarCategoria(chip.dataset.categoria)?.pagina;
        if (pagina) { location.href = pagina; return; }
        estado.categoria = chip.dataset.categoria;
        estado.tipo = "";
        render();
    });

    document.getElementById("chips-tipo").addEventListener("click", (e) => {
        const chip = e.target.closest("[data-tipo]");
        if (!chip) return;
        estado.tipo = chip.dataset.tipo;
        render();
    });

    ordem.addEventListener("change", () => { estado.ordem = ordem.value; render(); });

    function limpar() {
        Object.assign(estado, { categoria: "", tipo: "", busca: "", preco: "", promocao: false, disponivel: false });
        form.reset();
        render();
    }
    document.getElementById("limpar-filtros").addEventListener("click", limpar);
    grade.addEventListener("click", (e) => { if (e.target.closest("[data-limpar]")) limpar(); });

    /* filtros no celular */
    document.getElementById("abrir-filtros").addEventListener("click", () => {
        filtrosPainel.classList.add("aberto");
        document.body.classList.add("painel-aberto");
    });
    document.addEventListener("click", (e) => {
        if (e.target.closest("[data-fechar]")) filtrosPainel.classList.remove("aberto");
    });

    render();
})();

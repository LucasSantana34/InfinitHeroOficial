/* =====================================================================
   LAYOUT — monta o topo, o rodapé, o menu do celular e o mini-carrinho
   Cada página só precisa ter <div id="topo"></div> e <div id="rodape"></div>.
   Assim o menu é escrito UMA vez e vale para o site inteiro.

   Configuração pelo <body>:
     data-pagina="hq"      marca o link ativo no menu (hq, filmes, series, games, brinquedos, contato)
     class="topo-solido"   topo com fundo escuro desde o início (páginas sem foto grande)
   ===================================================================== */

window.Loja = window.Loja || {};

/* ---------- avisos rápidos (toast) ---------- */
Loja.toast = function (mensagem, tipo) {
    let caixa = document.querySelector(".toasts");
    if (!caixa) {
        caixa = document.createElement("div");
        caixa.className = "toasts";
        caixa.setAttribute("role", "status");
        caixa.setAttribute("aria-live", "polite");
        document.body.appendChild(caixa);
    }
    const toast = document.createElement("div");
    toast.className = `toast ${tipo || "ok"}`;
    toast.innerHTML = `${Loja.util.icone(tipo === "erro" ? "alerta" : "ok")}<span>${Loja.util.esc(mensagem)}</span>`;
    caixa.appendChild(toast);
    setTimeout(() => {
        toast.classList.add("saindo");
        toast.addEventListener("animationend", () => toast.remove());
    }, 3200);
};

Loja.layout = (function () {
    const { icone, esc, preco, primeiroNome } = Loja.util;

    const LINKS = [
        { id: "hq", texto: "HQ", href: "catalogo.html?categoria=hq" },
        /* filmes e séries: um item só, com submenu */
        { id: "filmes-series", texto: "Filmes e Séries", href: "filmes.html", paginas: ["filmes", "series", "personagens"],
          sub: [{ id: "filmes", nome: "Filmes", href: "filmes.html" }, { id: "series", nome: "Séries", href: "series.html" }, { id: "personagens", nome: "Personagens", href: "personagens.html" }] },
        { id: "games", texto: "Games", href: "catalogo.html?categoria=games" },
        { id: "brinquedos", texto: "Brinquedos", href: "catalogo.html?categoria=brinquedos" },
        { id: "blog", texto: "Blog", href: "blog.html" },
        { id: "contato", texto: "Contato", href: "contato.html" }
    ];

    function paginaAtual() {
        return document.body.dataset.pagina || "";
    }

    function linksMenu() {
        const atual = paginaAtual();
        return LINKS.map((l) => {
            const ativo = l.id === atual || (l.paginas || []).includes(atual);
            const link = `<a href="${l.href}" class="${ativo ? "ativo" : ""}" ${ativo ? 'aria-current="page"' : ""}>${l.texto}</a>`;
            /* submenu: os itens fixos (filmes e séries) ou os "tipos" da categoria em produtos.js (brinquedos) */
            const sub = l.sub || (Loja.buscarCategoria(l.id)?.tipos || []).map((t) => ({ id: t.id, nome: t.nome, href: `${l.href}${l.href.includes("?") ? "&amp;" : "?"}tipo=${t.id}` }));
            if (!sub.length) return link;
            return `
                <div class="menu-item">
                    ${link}
                    <div class="submenu">
                        <div class="submenu-caixa">${sub.map((s) => `<a href="${s.href}"${s.id === atual ? ' class="ativo"' : ""}>${esc(s.nome)}</a>`).join("")}</div>
                    </div>
                </div>`;
        }).join("");
    }

    function htmlTopo() {
        const busca = esc(Loja.util.param("busca") || "");
        return `
        <header class="header">
            <div class="header-conteudo">
                <button class="botao-icone botao-menu-celular" data-abrir="menu-celular" aria-label="Abrir menu">${icone("menu")}</button>
                <a href="index.html" class="logo"><img src="assets/img/marca/logo-infinity-hero.svg" alt="Infinity Hero — página inicial"></a>
                <nav class="menu" aria-label="Principal">${linksMenu()}</nav>
                <div class="acoes-topo">
                    <form class="busca-topo" action="catalogo.html" role="search">
                        <label class="sr-only" for="busca-topo">Buscar produtos</label>
                        <input id="busca-topo" name="busca" type="search" placeholder="Buscar produtos" value="${busca}">
                        <button class="botao-icone" type="submit" aria-label="Buscar">${icone("busca")}</button>
                    </form>
                    <a class="botao-icone" id="link-conta" href="entrar.html">${icone("usuario")}<span class="conta-nome">Entrar</span></a>
                    <a class="botao-icone link-favoritos" href="favoritos.html" aria-label="Favoritos">
                        <svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.4C1.5 7.8 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.5 3.3 4.3 6.6-1.8 4.8-9.3 9.4-9.3 9.4z"/></svg>
                        <span class="contador-carrinho contador-favoritos" data-qtd="0">0</span>
                    </a>
                    <button class="botao-icone" data-abrir="mini-carrinho" aria-label="Abrir carrinho">
                        ${icone("carrinho")}
                        <span class="contador-carrinho" data-qtd="0">0</span>
                    </button>
                </div>
            </div>
        </header>

        <div class="fundo-escuro" data-fechar></div>

        <aside class="painel painel-esquerda" id="menu-celular" aria-label="Menu" aria-hidden="true">
            <div class="painel-topo">
                <img src="assets/img/marca/logo-infinity-hero.svg" alt="Infinity Hero" style="height:28px">
                <button class="fechar" data-fechar aria-label="Fechar menu">${icone("fechar")}</button>
            </div>
            <div class="painel-corpo menu-celular">
                <form action="catalogo.html" role="search">
                    <input name="busca" type="search" placeholder="Buscar produtos" aria-label="Buscar produtos">
                    <button class="botao botao-escuro botao-pequeno" type="submit">Buscar</button>
                </form>
                <a href="index.html">Início</a>
                ${linksMenu()}
                <a href="catalogo.html">Todos os produtos</a>
                <a href="carrinho.html">Carrinho</a>
                <a href="favoritos.html">Favoritos</a>
                <a href="pedido.html">Acompanhar pedido</a>
                <a href="ajuda.html">Central de ajuda</a>
                <a href="entrar.html" id="link-conta-celular">Entrar ou cadastrar</a>
            </div>
        </aside>

        <aside class="painel painel-direita" id="mini-carrinho" aria-label="Carrinho" aria-hidden="true">
            <div class="painel-topo">
                <h2>Seu carrinho</h2>
                <button class="fechar" data-fechar aria-label="Fechar carrinho">${icone("fechar")}</button>
            </div>
            <div class="painel-corpo" id="mini-carrinho-itens"></div>
            <div class="painel-rodape" id="mini-carrinho-rodape"></div>
        </aside>`;
    }

    /* ícones das redes sociais (desenhos em SVG, sem arquivo de imagem) */
    const ICONES_REDES = {
        instagram: ["Instagram", `<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/>`],
        facebook: ["Facebook", `<path fill="currentColor" d="M24 12.07C24 5.44 18.63.07 12 .07S0 5.44 0 12.07c0 5.99 4.39 10.95 10.13 11.85v-8.38H7.08v-3.47h3.05V9.43c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.69.24 2.69.24v2.95h-1.51c-1.49 0-1.96.93-1.96 1.87v2.25h3.33l-.53 3.47h-2.8v8.38C19.61 23.03 24 18.06 24 12.07z"/>`],
        tiktok: ["TikTok", `<path fill="currentColor" d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>`],
        twitter: ["X (Twitter)", `<path fill="currentColor" d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41z"/>`]
    };
    function htmlRedes(redes) {
        const itens = Object.entries(ICONES_REDES).filter(([id]) => redes[id]);
        if (!itens.length) return "";
        return `<div class="conteudo redes-sociais" aria-label="Redes sociais">
                ${itens.map(([id, [nome, svg]]) => `<a class="rede rede-${id}" href="${esc(redes[id])}" target="_blank" rel="noopener" aria-label="${nome}" title="${nome}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">${svg}</svg></a>`).join("")}
            </div>`;
    }

    function htmlRodape() {
        const ano = new Date().getFullYear();
        const cfg = Loja.config;
        return `
        <footer class="footer">
            <div class="conteudo">
                <form class="newsletter" id="form-newsletter" novalidate>
                    <div>
                        <p class="newsletter-titulo">Novidades e cupons no seu e-mail</p>
                        <p>Lançamentos, pré-vendas e promoções antes de todo mundo.</p>
                    </div>
                    <div class="newsletter-campos">
                        <label class="sr-only" for="newsletter-email">Seu e-mail</label>
                        <input id="newsletter-email" name="email" type="email" placeholder="seu@email.com" autocomplete="email">
                        <button class="botao botao-principal" type="submit">Quero receber</button>
                    </div>
                </form>
            </div>
            <div class="conteudo footer-conteudo">
                <div class="footer-marca">
                    <a href="index.html"><img src="assets/img/marca/logo-infinity-hero.svg" alt="Infinity Hero"></a>
                    <p>HQs, games e brinquedos dos seus heróis favoritos. Frete grátis a partir de ${preco(Loja.FRETE_GRATIS_A_PARTIR)}.</p>
                    <div class="pagamentos" aria-label="Formas de pagamento">
                        <span>PIX</span><span>VISA</span><span>MASTER</span><span>ELO</span><span>BOLETO</span>
                    </div>
                </div>
                <div>
                    <h4>Loja</h4>
                    <ul>
                        ${Loja.categorias.map((c) => `<li><a href="${c.pagina || `catalogo.html?categoria=${c.id}`}">${esc(c.nome)}</a></li>`).join("")}
                        <li><a href="catalogo.html">Todos os produtos</a></li>
                    </ul>
                </div>
                <div>
                    <h4>Ajuda</h4>
                    <ul>
                        <li><a href="pedido.html">Acompanhar pedido</a></li>
                        <li><a href="ajuda.html#entrega">Entrega e frete</a></li>
                        <li><a href="ajuda.html#trocas">Trocas e devoluções</a></li>
                        <li><a href="ajuda.html#privacidade">Privacidade</a></li>
                        <li><a href="ajuda.html#termos">Termos de uso</a></li>
                    </ul>
                </div>
                <div>
                    <h4>Minha conta</h4>
                    <ul>
                        <li><a href="conta.html">Meus dados</a></li>
                        <li><a href="conta.html#pedidos">Meus pedidos</a></li>
                        <li><a href="favoritos.html">Favoritos</a></li>
                        <li><a href="carrinho.html">Carrinho</a></li>
                    </ul>
                </div>
                <div>
                    <h4>Atendimento</h4>
                    <ul>
                        <li><a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a></li>
                        <li>${esc(cfg.telefone)}</li>
                        <li>${esc(cfg.horario)}</li>
                        <li><a href="contato.html">Fale conosco</a></li>
                    </ul>
                </div>
            </div>
            ${htmlRedes(cfg.redes || {})}
            <p class="copyright">© ${ano} ${esc(cfg.nome)} · CNPJ ${esc(cfg.cnpj)} · ${esc(cfg.endereco)}<br>Projeto educacional · Loja de demonstração: nenhuma compra é cobrada</p>
        </footer>`;
    }

    /* ---------- painéis (menu do celular e mini-carrinho) ---------- */
    let ultimoFoco = null;

    function abrir(id) {
        const painel = document.getElementById(id);
        if (!painel) return;
        fecharTodos();
        ultimoFoco = document.activeElement;
        painel.classList.add("aberto");
        painel.setAttribute("aria-hidden", "false");
        document.body.classList.add("painel-aberto");
        const focavel = painel.querySelector("button, a, input");
        if (focavel) setTimeout(() => focavel.focus(), 50);
    }

    function fecharTodos() {
        document.querySelectorAll(".painel.aberto").forEach((p) => {
            p.classList.remove("aberto");
            p.setAttribute("aria-hidden", "true");
        });
        document.body.classList.remove("painel-aberto");
        if (ultimoFoco) { ultimoFoco.focus(); ultimoFoco = null; }
    }

    function abrirCarrinho() {
        /* na própria página do carrinho não precisa abrir o painel */
        if (paginaAtual() === "carrinho" || paginaAtual() === "checkout") {
            Loja.toast("Adicionado ao carrinho.");
            return;
        }
        abrir("mini-carrinho");
    }

    /* ---------- mini-carrinho ---------- */
    function renderMiniCarrinho() {
        const corpo = document.getElementById("mini-carrinho-itens");
        const rodape = document.getElementById("mini-carrinho-rodape");
        if (!corpo) return;
        const itens = Loja.carrinho.detalhado();

        if (!itens.length) {
            corpo.innerHTML = `
                <div class="vazio">
                    ${icone("sacola")}
                    <h2>Carrinho vazio</h2>
                    <p>Que tal começar pelos lançamentos?</p>
                    <a class="botao botao-escuro" href="catalogo.html">Ver produtos</a>
                </div>`;
            rodape.innerHTML = "";
            rodape.hidden = true;
            return;
        }

        corpo.innerHTML = itens.map((i) => `
            <div class="mini-item">
                <a href="${Loja.ui.link(i.produto)}">${Loja.ui.miniatura(i.produto)}</a>
                <div>
                    <h3><a href="${Loja.ui.link(i.produto)}">${esc(i.produto.nome)}</a></h3>
                    ${i.variante ? `<p class="variante">${esc(i.produto.variantes.rotulo)}: ${esc(i.variante)}</p>` : ""}
                    <div class="linha-qtd">
                        ${Loja.ui.quantidade(i.qtd, i.limite, i.chave, true)}
                        <button class="botao-texto" data-remover="${esc(i.chave)}">Remover</button>
                    </div>
                </div>
                <span class="preco">${preco(i.total)}</span>
            </div>`).join("");

        const sub = Loja.carrinho.subtotal();
        const falta = Loja.FRETE_GRATIS_A_PARTIR - sub;
        const progresso = Math.min(100, (sub / Loja.FRETE_GRATIS_A_PARTIR) * 100);
        rodape.hidden = false;
        rodape.innerHTML = `
            <div class="barra-frete">
                ${falta > 0 ? `Faltam <strong>${preco(falta)}</strong> para o frete grátis` : "Você ganhou <strong>frete grátis</strong> (PAC)!"}
                <div class="trilho"><span style="width:${progresso}%"></span></div>
            </div>
            <div class="subtotal-linha"><span>Subtotal</span><strong>${preco(sub)}</strong></div>
            <a class="botao botao-principal botao-largo" href="checkout.html">Finalizar compra</a>
            <a class="botao botao-contorno botao-largo" href="carrinho.html">Ver carrinho</a>`;
    }

    /* ---------- contador e conta no topo ---------- */
    function atualizarContador(animar) {
        const qtd = Loja.carrinho.quantidadeTotal();
        document.querySelectorAll(".contador-carrinho:not(.contador-favoritos)").forEach((c) => {
            c.textContent = qtd > 99 ? "99+" : qtd;
            c.dataset.qtd = qtd;
            if (animar) { c.classList.remove("pulo"); void c.offsetWidth; c.classList.add("pulo"); }
        });
    }

    function atualizarFavoritos() {
        const qtd = Loja.favoritos.lista().length;
        document.querySelectorAll(".contador-favoritos").forEach((c) => {
            c.textContent = qtd;
            c.dataset.qtd = qtd;
        });
    }

    function atualizarConta() {
        const usuario = Loja.auth.usuarioAtual();
        const link = document.getElementById("link-conta");
        const linkCel = document.getElementById("link-conta-celular");
        if (!link) return;
        if (usuario) {
            link.href = "conta.html";
            link.querySelector(".conta-nome").textContent = "Olá, " + primeiroNome(usuario.nome);
            link.setAttribute("aria-label", "Minha conta");
            linkCel.href = "conta.html";
            linkCel.textContent = "Minha conta";
        } else {
            link.href = "entrar.html";
            link.querySelector(".conta-nome").textContent = "Entrar";
            link.setAttribute("aria-label", "Entrar ou cadastrar");
            linkCel.href = "entrar.html";
            linkCel.textContent = "Entrar ou cadastrar";
        }
    }

    /* ---------- topo fica escuro depois de rolar ---------- */
    function ligarRolagem() {
        const header = document.querySelector(".header");
        const verificar = () => header.classList.toggle("solido", window.scrollY > 40);
        window.addEventListener("scroll", verificar, { passive: true });
        verificar();
    }

    function ligarEventos() {
        document.addEventListener("click", (e) => {
            const abrirBotao = e.target.closest("[data-abrir]");
            if (abrirBotao) { abrir(abrirBotao.dataset.abrir); return; }
            if (e.target.closest("[data-fechar]")) { fecharTodos(); return; }

            /* botões – + e Remover dentro do mini-carrinho */
            const mini = e.target.closest("#mini-carrinho");
            if (!mini) return;
            const remover = e.target.closest("[data-remover]");
            if (remover) { Loja.carrinho.remover(remover.dataset.remover); return; }
            const botaoQtd = e.target.closest(".quantidade [data-qtd]");
            if (botaoQtd) {
                const caixa = botaoQtd.closest(".quantidade");
                const atual = Number(caixa.querySelector("output").textContent);
                Loja.carrinho.alterarQtd(caixa.dataset.chave, atual + Number(botaoQtd.dataset.qtd));
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") { fecharTodos(); return; }
            /* com um painel aberto, o Tab fica "preso" dentro dele (acessibilidade) */
            const painel = document.querySelector(".painel.aberto");
            if (e.key !== "Tab" || !painel) return;
            const focaveis = [...painel.querySelectorAll("a[href], button:not([disabled]), input, select")].filter((el) => el.offsetParent);
            if (!focaveis.length) return;
            const primeiro = focaveis[0], ultimo = focaveis[focaveis.length - 1];
            if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
            else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
        });

        window.addEventListener("carrinho:mudou", () => { renderMiniCarrinho(); atualizarContador(true); });
        window.addEventListener("auth:mudou", atualizarConta);
        window.addEventListener("favoritos:mudou", atualizarFavoritos);
    }

    function iniciar() {
        const topo = document.getElementById("topo");
        const rodape = document.getElementById("rodape");
        if (topo) topo.outerHTML = htmlTopo();
        if (rodape) rodape.outerHTML = htmlRodape();
        ligarEventos();
        ligarRolagem();
        renderMiniCarrinho();
        atualizarContador(false);
        atualizarConta();
        atualizarFavoritos();
        Loja.util.aplicarMascaras();
        Loja.ui.ligarBotoesAdicionar();
        Loja.busca.ligar(document.getElementById("busca-topo"));
        /* elementos com data-config="email" (etc.) recebem os dados de config.js */
        document.querySelectorAll("[data-config]").forEach((el) => { if (el.dataset.config in Loja.config) el.textContent = Loja.config[el.dataset.config]; });
        Loja.extras.iniciar();
    }

    return { iniciar, abrir, abrirCarrinho, fecharTodos };
})();

Loja.layout.iniciar();

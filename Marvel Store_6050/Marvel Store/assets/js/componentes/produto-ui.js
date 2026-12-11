/* =====================================================================
   PEÇAS VISUAIS DE PRODUTO
   Gera o HTML da janela de produto, da capa (para produtos sem foto),
   da miniatura, das estrelas e do seletor de quantidade.
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.ui = (function () {
    const { esc, preco, textoParcelas, icone } = Loja.util;

    function link(produto) {
        return `produto.html?id=${encodeURIComponent(produto.id)}`;
    }

    function nomeCategoria(produto) {
        const cat = Loja.buscarCategoria(produto.categoria);
        return cat ? cat.nome : "";
    }

    /* capa desenhada com CSS (cores em produto.capa) */
    function capa(produto) {
        const c = produto.capa || {};
        return `
            <div class="capa" style="--c1:${esc(c.c1 || "#e62429")};--c2:${esc(c.c2 || "#4a0d10")}" role="img" aria-label="${esc(produto.nome)}">
                <span class="capa-selo">Marvel</span>
                <span class="capa-simbolo" aria-hidden="true">${esc(c.simbolo || produto.nome[0])}</span>
                <span class="capa-titulo">${esc(produto.nome)}</span>
                ${c.sub ? `<span class="capa-sub">${esc(c.sub)}</span>` : ""}
            </div>`;
    }

    function temFoto(produto) {
        return Array.isArray(produto.imagens) && produto.imagens.length > 0;
    }

    /* se a foto de um produto não existir na pasta, mostra a capa desenhada no lugar
       (vale para janelas de produto, miniaturas e a página do produto) */
    document.addEventListener("error", (e) => {
        const img = e.target;
        if (!(img instanceof HTMLImageElement) || img.dataset.trocada) return;
        const caixa = img.closest(".produto-img, .miniatura, .b-produto-img");
        const link = img.closest(".produto")?.querySelector(".produto-link") || img.closest("a[href*='produto.html?id=']");
        const id = link ? new URL(link.href, location.href).searchParams.get("id") : null;
        const produto = id && Loja.buscarProduto ? Loja.buscarProduto(id) : (id ? (Loja.produtos || []).find((p) => p.id === id) : null);
        if (!caixa || !produto) return;
        img.dataset.trocada = "1";
        caixa.innerHTML = capa(produto);
    }, true);

    function miniatura(produto, classe) {
        const conteudo = temFoto(produto)
            ? `<img src="${esc(produto.imagens[0])}" alt="" loading="lazy">`
            : capa(produto);
        return `<div class="miniatura ${classe || ""}">${conteudo}</div>`;
    }

    function percentualDesconto(produto) {
        if (!produto.precoAntigo || produto.precoAntigo <= produto.preco) return 0;
        return Math.round((1 - produto.preco / produto.precoAntigo) * 100);
    }

    /* etiquetas no canto de cima (Novo, Pré-venda, -15%...) */
    function etiquetas(produto) {
        let html = "";
        if (produto.estoque <= 0) html += `<span class="etiqueta esgotado">Esgotado</span>`;
        else if (produto.tag) html += `<span class="etiqueta ${produto.tag === "Pré-venda" ? "pre-venda" : ""}">${esc(produto.tag)}</span>`;
        const desc = percentualDesconto(produto);
        if (desc) html += `<span class="etiqueta desconto">-${desc}%</span>`;
        return html ? `<div class="etiquetas">${html}</div>` : "";
    }

    function estrelas(produto, compacta) {
        const r = Loja.avaliacoes.resumo(produto);
        if (!r.total) {
            return `<span class="estrelas"><span class="estrelas-barra" style="--nota:0" aria-hidden="true"></span><span>${compacta ? "Novo" : "Seja o primeiro a avaliar"}</span></span>`;
        }
        const nota = r.nota.toFixed(1).replace(".", ",");
        return `
            <span class="estrelas" title="Nota ${nota} de 5, ${r.total} avaliações">
                <span class="estrelas-barra" style="--nota:${r.nota}" aria-hidden="true"></span>
                <span>${compacta ? `(${r.total})` : `${nota} (${r.total} avaliações)`}</span>
            </span>`;
    }

    /* botão de coração */
    function botaoFavorito(produto, classe) {
        const ativo = Loja.favoritos.tem(produto.id);
        return `
            <button type="button" class="favoritar ${classe || ""}" data-favoritar="${esc(produto.id)}"
                aria-pressed="${ativo}" aria-label="${ativo ? "Tirar dos favoritos" : "Salvar nos favoritos"}" title="${ativo ? "Tirar dos favoritos" : "Salvar nos favoritos"}">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.4C1.5 7.8 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.5 3.3 4.3 6.6-1.8 4.8-9.3 9.4-9.3 9.4z"/></svg>
            </button>`;
    }

    /* janela de produto usada nas grades e carrosséis */
    function card(produto) {
        const fotos = temFoto(produto)
            ? `<img class="img-1" src="${esc(produto.imagens[0])}" alt="${esc(produto.nome)}" loading="lazy">
               ${produto.imagens[1] ? `<img class="img-2" src="${esc(produto.imagens[1])}" alt="" loading="lazy">` : ""}`
            : capa(produto);

        const cores = produto.variantes && produto.variantes.opcoes.some((o) => o.hex)
            ? produto.variantes.opcoes.map((o) => `<span style="background:${esc(o.hex)}" title="${esc(o.nome)}"></span>`).join("")
            : "";

        /* com variantes, o botão leva para a página do produto para escolher */
        const precisaEscolher = Boolean(produto.variantes);
        const esgotado = produto.estoque <= 0;
        const botao = esgotado
            ? `<a class="botao botao-contorno botao-pequeno produto-comprar" href="${link(produto)}#avise-me">Avise-me</a>`
            : precisaEscolher
                ? `<a class="botao botao-contorno botao-pequeno produto-comprar" href="${link(produto)}">Escolher opção</a>`
                : `<button class="botao botao-escuro botao-pequeno produto-comprar" data-adicionar="${esc(produto.id)}">${icone("carrinho")} Adicionar</button>`;

        return `
            <article class="produto">
                ${etiquetas(produto)}
                ${botaoFavorito(produto)}
                <a class="produto-link" href="${link(produto)}">
                    <div class="produto-img ${produto.imagens && produto.imagens[1] ? "tem-2" : ""}">${fotos}</div>
                    ${cores ? `<div class="produto-cores">${cores}</div>` : ""}
                    <p class="produto-cat">${esc(nomeCategoria(produto))}</p>
                    <h3 class="produto-nome">${esc(produto.nome)}</h3>
                    ${estrelas(produto, true)}
                    <div class="produto-precos">
                        ${produto.preco === 0 ? `<div class="preco preco-gratis">Gratuito</div>
                        <div class="produto-parcela">Jogo grátis para baixar</div>` : `
                        ${produto.precoAntigo ? `<span class="preco-antigo">${preco(produto.precoAntigo)}</span>` : ""}
                        <div class="preco">${preco(produto.preco)}</div>
                        <div class="produto-parcela">${textoParcelas(produto.preco)}</div>`}
                    </div>
                </a>
                ${botao}
            </article>`;
    }

    /* filme/série: sem preço nem compra, o clique abre a história */
    function comoCapa(h) {
        return {
            nome: h.titulo,
            imagens: h.poster ? [h.poster] : [],
            capa: { c1: h.cor[0], c2: h.cor[1], simbolo: String(h.ano), sub: h.tipo === "serie" ? "Série" : "Filme" }
        };
    }

    function cardHistoria(h) {
        return `
            <article class="produto produto-historia">
                <a class="produto-link" href="${Loja.linkHistoria(h)}">
                    <div class="produto-img">${h.poster ? `<img class="img-1" src="${esc(h.poster)}" alt="${esc(h.titulo)}" loading="lazy">` : capa(comoCapa(h))}</div>
                    <p class="produto-cat">${h.tipo === "serie" ? "Série" : "Filme"} · ${h.ano}</p>
                    <h3 class="produto-nome">${esc(h.titulo)}</h3>
                    <p class="produto-frase">${esc(h.frase)}</p>
                    <span class="produto-saiba">Conhecer a história →</span>
                </a>
            </article>`;
    }

    function miniaturaHistoria(h) {
        return miniatura(comoCapa(h));
    }

    /* seletor – 1 + */
    function quantidade(valor, maximo, chave, pequena) {
        return `
            <div class="quantidade ${pequena ? "pequena" : ""}" data-chave="${esc(chave || "")}">
                <button type="button" data-qtd="-1" aria-label="Diminuir quantidade" ${valor <= 1 ? "disabled" : ""}>−</button>
                <output aria-live="polite">${valor}</output>
                <button type="button" data-qtd="1" aria-label="Aumentar quantidade" ${valor >= maximo ? "disabled" : ""}>+</button>
            </div>`;
    }

    /* liga o clique em "Adicionar" de qualquer janela de produto da página */
    function ligarBotoesAdicionar(raiz) {
        (raiz || document).addEventListener("click", (evento) => {
            const botao = evento.target.closest("[data-adicionar]");
            if (!botao) return;
            evento.preventDefault();
            const resultado = Loja.carrinho.adicionar(botao.dataset.adicionar, null, 1);
            if (resultado.ok) Loja.layout.abrirCarrinho();
            else Loja.toast(resultado.mensagem, "erro");
        });

        /* coração de favoritos (em qualquer lugar da página) */
        (raiz || document).addEventListener("click", (evento) => {
            const botao = evento.target.closest("[data-favoritar]");
            if (!botao) return;
            evento.preventDefault();
            const ficou = Loja.favoritos.alternar(botao.dataset.favoritar);
            Loja.toast(ficou ? "Salvo nos favoritos." : "Removido dos favoritos.");
        });

        /* mantém todos os corações da página iguais */
        window.addEventListener("favoritos:mudou", () => {
            document.querySelectorAll("[data-favoritar]").forEach((b) => {
                const ativo = Loja.favoritos.tem(b.dataset.favoritar);
                b.setAttribute("aria-pressed", ativo);
                b.setAttribute("aria-label", ativo ? "Tirar dos favoritos" : "Salvar nos favoritos");
                b.title = b.getAttribute("aria-label");
            });
        });
    }

    return { link, capa, miniatura, card, cardHistoria, miniaturaHistoria, estrelas, botaoFavorito, quantidade, etiquetas, temFoto, percentualDesconto, nomeCategoria, ligarBotoesAdicionar };
})();

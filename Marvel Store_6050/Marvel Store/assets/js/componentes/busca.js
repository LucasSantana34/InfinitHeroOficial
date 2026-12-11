/* =====================================================================
   BUSCA COM SUGESTÕES
   Enquanto a pessoa digita no campo de busca do topo, aparece uma lista
   com os produtos que combinam. Setas ↑ ↓ escolhem, Enter abre, Esc fecha.
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.busca = (function () {
    const { esc, preco } = Loja.util;
    const POPULARES = ["Homem-Aranha", "Wolverine", "X-Men", "Kit", "Pré-venda"];

    /* tira acentos e hífens: "homem aranha" acha "Homem-Aranha" */
    function normalizar(texto) {
        return String(texto).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[-–—']/g, " ");
    }

    /* produtos que têm todas as palavras digitadas (nome pesa mais que descrição) */
    function procurar(termo, limite) {
        const palavras = normalizar(termo).split(/\s+/).filter(Boolean);
        if (!palavras.length) return [];
        return Loja.produtos
            .map((p) => {
                const nome = normalizar(p.nome);
                const resto = normalizar(`${p.descricao} ${p.tag || ""} ${Loja.ui.nomeCategoria(p)}`);
                if (!palavras.every((w) => nome.includes(w) || resto.includes(w))) return null;
                const pontos = palavras.reduce((t, w) => t + (nome.includes(w) ? 3 : 1), 0) + (p.estoque > 0 ? 1 : 0);
                return { p, pontos };
            })
            .filter(Boolean)
            .sort((a, b) => b.pontos - a.pontos || b.p.avaliacoes - a.p.avaliacoes)
            .slice(0, limite || 99)
            .map((r) => r.p);
    }

    /* filmes e séries pelo título, personagens ou ano */
    function procurarHistorias(termo, limite) {
        const palavras = normalizar(termo).split(/\s+/).filter(Boolean);
        if (!palavras.length) return [];
        const noTitulo = (h) => palavras.every((w) => normalizar(h.titulo).includes(w));
        return Loja.historias
            .filter((h) => {
                const texto = normalizar(`${h.titulo} ${h.personagens.join(" ")} ${h.tipo === "serie" ? "séries" : "filmes"} ${h.ano}`);
                return palavras.every((w) => texto.includes(w));
            })
            .sort((a, b) => noTitulo(b) - noTitulo(a))
            .slice(0, limite || 99);
    }

    /* deixa a parte digitada em negrito */
    function destacar(nome, termo) {
        const palavras = normalizar(termo).split(/\s+/).filter((w) => w.length > 1);
        let html = esc(nome);
        palavras.forEach((w) => {
            const i = normalizar(nome).indexOf(w);
            if (i >= 0) {
                const trecho = nome.slice(i, i + w.length);
                html = html.replace(esc(trecho), `<mark>${esc(trecho)}</mark>`);
            }
        });
        return html;
    }

    function ligar(input) {
        const form = input.closest("form");
        const caixa = document.createElement("div");
        caixa.className = "sugestoes";
        caixa.id = input.id + "-sugestoes";
        caixa.setAttribute("role", "listbox");
        caixa.hidden = true;
        form.appendChild(caixa);
        input.setAttribute("autocomplete", "off");
        input.setAttribute("aria-controls", caixa.id);
        input.setAttribute("aria-expanded", "false");
        let ativo = -1;

        function opcoes() { return [...caixa.querySelectorAll("[role=option]")]; }

        function marcar(i) {
            const lista = opcoes();
            ativo = lista.length ? (i + lista.length) % lista.length : -1;
            lista.forEach((o, j) => o.setAttribute("aria-selected", j === ativo));
            if (ativo >= 0) input.setAttribute("aria-activedescendant", lista[ativo].id);
        }

        function mostrar() {
            const termo = input.value.trim();
            ativo = -1;
            input.removeAttribute("aria-activedescendant");

            if (!termo) {
                const vistos = Loja.vistos.produtos().slice(0, 3);
                caixa.innerHTML = `
                    <p class="sugestoes-titulo">Buscas populares</p>
                    <div class="sugestoes-chips">${POPULARES.map((t) => `<a href="catalogo.html?busca=${encodeURIComponent(t)}">${esc(t)}</a>`).join("")}</div>
                    ${vistos.length ? `<p class="sugestoes-titulo">Vistos recentemente</p>${vistos.map(itemHtml).join("")}` : ""}`;
            } else {
                const achados = procurar(termo, 5);
                const historias = procurarHistorias(termo, 3);
                caixa.innerHTML = achados.length || historias.length
                    ? achados.map((p) => itemHtml(p, termo)).join("") +
                      historias.map((h) => itemHistoria(h, termo)).join("") +
                      `<a class="sugestoes-todos" role="option" id="${caixa.id}-todos" href="catalogo.html?busca=${encodeURIComponent(termo)}">Ver todos os resultados para “${esc(termo)}”</a>`
                    : `<p class="sugestoes-vazio">Nada encontrado para “${esc(termo)}”.</p>`;
            }
            caixa.hidden = false;
            input.setAttribute("aria-expanded", "true");
        }

        function itemHtml(p, termo) {
            return `
                <a class="sugestao" role="option" id="${caixa.id}-${esc(p.id)}" href="${Loja.ui.link(p)}">
                    ${Loja.ui.miniatura(p)}
                    <span>${termo ? destacar(p.nome, termo) : esc(p.nome)}<small>${esc(Loja.ui.nomeCategoria(p))}</small></span>
                    <strong>${preco(p.preco)}</strong>
                </a>`;
        }

        function itemHistoria(h, termo) {
            return `
                <a class="sugestao" role="option" id="${caixa.id}-historia-${esc(h.id)}" href="${Loja.linkHistoria(h)}">
                    ${Loja.ui.miniaturaHistoria(h)}
                    <span>${destacar(h.titulo, termo)}<small>${h.tipo === "serie" ? "Série" : "Filme"} · ${h.ano}</small></span>
                </a>`;
        }

        function fechar() {
            caixa.hidden = true;
            input.setAttribute("aria-expanded", "false");
        }

        let espera;
        input.addEventListener("input", () => { clearTimeout(espera); espera = setTimeout(mostrar, 120); });
        input.addEventListener("focus", mostrar);
        input.addEventListener("keydown", (e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); if (caixa.hidden) mostrar(); marcar(ativo + 1); }
            else if (e.key === "ArrowUp") { e.preventDefault(); marcar(ativo - 1); }
            else if (e.key === "Escape") { fechar(); }
            else if (e.key === "Enter" && ativo >= 0) { e.preventDefault(); location.href = opcoes()[ativo].href; }
        });
        document.addEventListener("click", (e) => { if (!form.contains(e.target)) fechar(); });
        form.addEventListener("submit", (e) => { if (!input.value.trim()) e.preventDefault(); });
    }

    return { procurar, procurarHistorias, normalizar, ligar };
})();

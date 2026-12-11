/* =====================================================================
   FAVORITOS — produtos salvos com o coração
   ===================================================================== */

(function () {
    const { icone, preco } = Loja.util;
    const raiz = document.getElementById("favoritos-conteudo");

    function render() {
        const produtos = Loja.favoritos.lista().map(Loja.buscarProduto);
        const usuario = Loja.auth.usuarioAtual();

        if (!produtos.length) {
            raiz.innerHTML = `
                <div class="cartao vazio">
                    <svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.4C1.5 7.8 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.5 3.3 4.3 6.6-1.8 4.8-9.3 9.4-9.3 9.4z"/></svg>
                    <h2>Nenhum favorito ainda</h2>
                    <p>Toque no coração dos produtos para guardar aqui e comprar depois.</p>
                    <a class="botao botao-principal" href="catalogo.html">Ver produtos</a>
                </div>`;
            return;
        }

        const disponiveis = produtos.filter((p) => p.estoque > 0 && !p.variantes);
        const total = produtos.reduce((t, p) => t + p.preco, 0);
        raiz.innerHTML = `
            <div class="barra-favoritos">
                <p class="texto-apoio">${produtos.length} ${produtos.length === 1 ? "produto salvo" : "produtos salvos"} · ${preco(total)} no total
                ${usuario ? "" : ` · <a href="entrar.html?voltar=favoritos.html">Entre</a> para guardar na sua conta`}</p>
                ${disponiveis.length ? `<button class="botao botao-escuro botao-pequeno" type="button" id="todos-carrinho">${icone("carrinho")} Pôr os disponíveis no carrinho</button>` : ""}
            </div>
            <div class="grade-produtos">${produtos.map(Loja.ui.card).join("")}</div>`;

        const botao = document.getElementById("todos-carrinho");
        if (botao) botao.addEventListener("click", () => {
            let n = 0;
            disponiveis.forEach((p) => { if (Loja.carrinho.adicionar(p.id, null, 1).ok) n++; });
            Loja.toast(`${n} ${n === 1 ? "produto adicionado" : "produtos adicionados"} ao carrinho.`);
            if (n) Loja.layout.abrirCarrinho();
        });
    }

    window.addEventListener("favoritos:mudou", render);
    render();
})();

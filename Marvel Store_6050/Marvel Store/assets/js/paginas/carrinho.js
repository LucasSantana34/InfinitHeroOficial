/* =====================================================================
   PÁGINA DO CARRINHO — itens, quantidade, cupom, frete e total
   ===================================================================== */

(function () {
    const { esc, preco, icone } = Loja.util;
    const raiz = document.getElementById("carrinho-conteudo");
    let freteEscolhido = null; /* id da opção de frete marcada */

    function opcoesFrete() {
        return Loja.frete.calcular(Loja.carrinho.cep(), Loja.carrinho.subtotal());
    }

    function htmlFrete() {
        const opcoes = opcoesFrete();
        const cep = Loja.carrinho.cep();
        return `
            <form class="bloco-resumo" id="form-frete">
                <h3>${icone("caminhao")} Entrega</h3>
                <div class="linha-form">
                    <label class="sr-only" for="cep">CEP</label>
                    <input id="cep" data-mascara="cep" inputmode="numeric" placeholder="Digite seu CEP" value="${esc(cep)}">
                    <button class="botao botao-contorno botao-pequeno" type="submit">Calcular</button>
                </div>
                ${opcoes ? `<div class="lista-fretes">${opcoes.map((o) => `
                    <label class="opcao-frete">
                        <input type="radio" name="frete" value="${o.id}" ${o.id === freteEscolhido ? "checked" : ""}>
                        <span class="nome">${esc(o.nome)}<small>${esc(o.prazo)}</small></span>
                        <span class="${o.valor === 0 ? "gratis" : ""}">${o.valor === 0 ? "Grátis" : preco(o.valor)}</span>
                    </label>`).join("")}</div>` : ""}
            </form>`;
    }

    function render() {
        const itens = Loja.carrinho.detalhado();

        if (!itens.length) {
            raiz.innerHTML = `
                <div class="cartao vazio">
                    ${icone("sacola")}
                    <h2>Seu carrinho está vazio</h2>
                    <p>Explore as categorias e encontre seus heróis favoritos.</p>
                    <a class="botao botao-principal" href="catalogo.html">Ver produtos</a>
                </div>`;
            return;
        }

        const opcoes = opcoesFrete();
        if (opcoes && !opcoes.some((o) => o.id === freteEscolhido)) freteEscolhido = opcoes[0].id;
        if (!opcoes) freteEscolhido = null;
        const frete = opcoes ? opcoes.find((o) => o.id === freteEscolhido) : null;
        const totais = Loja.carrinho.totais(frete ? frete.valor : null);

        raiz.innerHTML = `
            <div class="carrinho-grade">
                <section class="cartao lista-itens" aria-label="Itens do carrinho">
                    ${itens.map((i) => `
                        <article class="item-carrinho">
                            <a href="${Loja.ui.link(i.produto)}">${Loja.ui.miniatura(i.produto)}</a>
                            <div class="item-info">
                                <h2><a href="${Loja.ui.link(i.produto)}">${esc(i.produto.nome)}</a></h2>
                                ${i.variante ? `<p class="variante">${esc(i.produto.variantes.rotulo)}: ${esc(i.variante)}</p>` : ""}
                                <p class="unitario">${preco(i.produto.preco)} cada</p>
                                <div class="item-acoes">
                                    ${Loja.ui.quantidade(i.qtd, i.limite, i.chave)}
                                    <button class="botao-texto" type="button" data-remover="${esc(i.chave)}">Remover</button>
                                </div>
                            </div>
                            <div class="item-total"><span class="preco">${preco(i.total)}</span></div>
                        </article>`).join("")}
                    <div class="lista-rodape">
                        <a class="botao-texto" href="catalogo.html">← Continuar comprando</a>
                        <button class="botao-texto" type="button" data-esvaziar>Esvaziar carrinho</button>
                    </div>
                </section>

                <aside class="cartao resumo" aria-label="Resumo">
                    <h2>Resumo do pedido</h2>
                    ${Loja.resumo.blocoCupom()}
                    ${htmlFrete()}
                    ${Loja.resumo.linhas(totais, "Informe o CEP")}
                    <a class="botao botao-principal botao-largo" href="checkout.html">Finalizar compra</a>
                    <p class="texto-apoio" style="text-align:center">${icone("escudo")} Ambiente de demonstração: nada é cobrado.</p>
                </aside>
            </div>`;

        Loja.util.aplicarMascaras(raiz);
    }

    /* ---------- eventos (ligados uma vez na raiz) ---------- */
    raiz.addEventListener("click", (e) => {
        const remover = e.target.closest("[data-remover]");
        if (remover) {
            Loja.carrinho.remover(remover.dataset.remover);
            Loja.toast("Item removido do carrinho.");
            return;
        }
        if (e.target.closest("[data-esvaziar]")) {
            if (confirm("Tirar todos os itens do carrinho?")) Loja.carrinho.limpar();
            return;
        }
        const botaoQtd = e.target.closest(".quantidade [data-qtd]");
        if (botaoQtd) {
            const caixa = botaoQtd.closest(".quantidade");
            const atual = Number(caixa.querySelector("output").textContent);
            Loja.carrinho.alterarQtd(caixa.dataset.chave, atual + Number(botaoQtd.dataset.qtd));
        }
    });

    raiz.addEventListener("submit", (e) => {
        if (e.target.id !== "form-frete") return;
        e.preventDefault();
        const cep = document.getElementById("cep").value;
        if (Loja.util.somenteDigitos(cep).length !== 8) {
            Loja.toast("Digite um CEP com 8 números.", "erro");
            return;
        }
        Loja.carrinho.salvarCep(cep);
        render();
    });

    raiz.addEventListener("change", (e) => {
        if (e.target.name === "frete") { freteEscolhido = e.target.value; render(); }
    });

    Loja.resumo.ligarCupom(raiz);
    window.addEventListener("carrinho:mudou", render);
    render();
})();

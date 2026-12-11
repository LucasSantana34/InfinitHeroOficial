/* =====================================================================
   RESUMO DO PEDIDO — caixa com subtotal, descontos, frete e total
   Usado no carrinho e no checkout. Também traz o bloco de cupom.
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.resumo = (function () {
    const { esc, preco, textoParcelas, icone } = Loja.util;

    /* linhas de valores. totais vem de Loja.carrinho.totais(...) */
    function linhas(totais, textoFrete) {
        const regra = totais.cupom ? Loja.CUPONS[totais.cupom] : null;
        let freteHtml;
        if (totais.frete == null) freteHtml = `<span class="texto-apoio">${esc(textoFrete || "Calcule abaixo")}</span>`;
        else if (totais.frete === 0) freteHtml = `<span class="verde">Grátis</span>`;
        else freteHtml = `<span>${preco(totais.frete)}</span>`;

        return `
            <div class="resumo-linhas">
                <div><span>Subtotal</span><span>${preco(totais.subtotal)}</span></div>
                ${totais.desconto ? `<div class="verde"><span>Cupom ${esc(totais.cupom)}</span><span>− ${preco(totais.desconto)}</span></div>` : ""}
                ${regra && regra.tipo === "frete" ? `<div class="verde"><span>Cupom ${esc(totais.cupom)}</span><span>PAC grátis</span></div>` : ""}
                ${totais.descontoPix ? `<div class="verde"><span>Desconto Pix (${Loja.DESCONTO_PIX}%)</span><span>− ${preco(totais.descontoPix)}</span></div>` : ""}
                <div><span>Frete</span>${freteHtml}</div>
            </div>
            <div class="resumo-total">
                <span>Total</span>
                <div><strong>${preco(totais.total)}</strong><small>${textoParcelas(totais.total)}</small></div>
            </div>`;
    }

    function blocoCupom() {
        const ativo = Loja.carrinho.cupom();
        if (ativo) {
            return `
                <div class="bloco-resumo">
                    <h3>${icone("porcentagem")} Cupom de desconto</h3>
                    <div class="cupom-ativo">
                        <span><strong>${esc(ativo)}</strong> · ${esc(Loja.CUPONS[ativo].descricao)}</span>
                        <button class="botao-texto" type="button" data-remover-cupom>Remover</button>
                    </div>
                </div>`;
        }
        /* é uma <div> (e não <form>) porque no checkout ela fica dentro do formulário do pedido */
        return `
            <div class="bloco-resumo" data-bloco-cupom>
                <h3>${icone("porcentagem")} Cupom de desconto</h3>
                <div class="linha-form">
                    <label class="sr-only" for="cupom">Código do cupom</label>
                    <input id="cupom" name="cupom" placeholder="Digite o cupom" autocomplete="off">
                    <button class="botao botao-contorno botao-pequeno" type="button" data-aplicar-cupom>Aplicar</button>
                </div>
                <p class="mensagem" aria-live="polite"></p>
            </div>`;
    }

    function aplicar(bloco) {
        const resultado = Loja.carrinho.aplicarCupom(bloco.querySelector("#cupom").value);
        if (resultado.ok) {
            Loja.toast(resultado.mensagem); /* o carrinho avisa a mudança e a tela se redesenha */
        } else {
            const msg = bloco.querySelector(".mensagem");
            msg.className = "mensagem erro";
            msg.textContent = resultado.mensagem;
        }
    }

    /* liga os eventos do cupom dentro de "raiz" (só uma vez) */
    function ligarCupom(raiz) {
        if (raiz.dataset.cupomLigado) return;
        raiz.dataset.cupomLigado = "1";

        raiz.addEventListener("click", (e) => {
            const botao = e.target.closest("[data-aplicar-cupom]");
            if (botao) { aplicar(botao.closest("[data-bloco-cupom]")); return; }
            if (e.target.closest("[data-remover-cupom]")) {
                Loja.carrinho.removerCupom();
                Loja.toast("Cupom removido.");
            }
        });

        /* Enter no campo do cupom aplica o cupom (e não envia outro formulário) */
        raiz.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && e.target.id === "cupom") {
                e.preventDefault();
                aplicar(e.target.closest("[data-bloco-cupom]"));
            }
        });
    }

    /* lista compacta de itens (checkout) */
    function itensCompactos() {
        return `
            <div class="resumo-itens">
                ${Loja.carrinho.detalhado().map((i) => `
                    <div class="resumo-item">
                        <div class="miniatura">${Loja.ui.miniatura(i.produto)}<span class="qtd-bolinha">${i.qtd}</span></div>
                        <p>${esc(i.produto.nome)}${i.variante ? `<br><small>${esc(i.variante)}</small>` : ""}</p>
                        <span>${preco(i.total)}</span>
                    </div>`).join("")}
            </div>`;
    }

    return { linhas, blocoCupom, ligarCupom, itensCompactos };
})();

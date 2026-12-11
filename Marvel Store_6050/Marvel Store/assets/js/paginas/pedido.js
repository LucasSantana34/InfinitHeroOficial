/* =====================================================================
   CONFIRMAÇÃO / ACOMPANHAMENTO DO PEDIDO
   Mostra o status (que avança sozinho com o tempo), os itens, a entrega
   e, para Pix e boleto, o "pagamento" que pode ser simulado com um clique.
   ===================================================================== */

(function () {
    const { esc, preco, icone, dataHora, data, param } = Loja.util;
    const raiz = document.getElementById("pedido-conteudo");
    const usuario = Loja.auth.usuarioAtual();
    const novo = param("novo") === "1";

    /* sem número na URL: formulário "Acompanhar pedido" (número + e-mail) */
    if (!param("id")) {
        document.title = "Acompanhar pedido | Infinity Hero";
        raiz.innerHTML = `
            <form class="cartao rastrear" id="form-rastrear" novalidate>
                <span class="selo-rastrear">${icone("pacote")}</span>
                <h1>Acompanhar pedido</h1>
                <p class="texto-apoio">Digite o número do pedido e o e-mail usado na compra.</p>
                <label class="campo"><span>Número do pedido</span><input name="numero" placeholder="IH000000-0000" autocomplete="off"></label>
                <label class="campo"><span>E-mail</span><input name="email" type="email" autocomplete="email" value="${esc(usuario ? usuario.email : "")}"></label>
                <p class="caixa-aviso erro" id="erro-rastrear" hidden></p>
                <button class="botao botao-principal botao-largo" type="submit">Acompanhar</button>
                ${usuario ? `<a class="botao-texto" href="conta.html#pedidos">Ver todos os meus pedidos</a>` : `<a class="botao-texto" href="entrar.html?voltar=conta.html">Tem conta? Entre para ver todos os pedidos</a>`}
            </form>`;
        const form = document.getElementById("form-rastrear");
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const pedido = Loja.pedidos.rastrear(form.numero.value, form.email.value);
            const erro = document.getElementById("erro-rastrear");
            if (!pedido) { erro.textContent = "Não encontramos um pedido com esse número e e-mail."; erro.hidden = false; return; }
            location.href = `pedido.html?id=${encodeURIComponent(pedido.id)}`;
        });
        return;
    }

    /* QR Code de mentira: um desenho quadriculado gerado a partir do número do pedido */
    function qrFake(texto) {
        const n = 25;
        let semente = 0;
        for (const c of texto) semente = (semente * 31 + c.charCodeAt(0)) >>> 0;
        const aleatorio = () => ((semente = (semente * 1103515245 + 12345) >>> 0) / 4294967296);
        const olho = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
        let quadrados = "";
        for (let y = 0; y < n; y++) {
            for (let x = 0; x < n; x++) {
                if (olho(x, y)) continue;
                if (aleatorio() > 0.52) quadrados += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
            }
        }
        const desenharOlho = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
        return `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" aria-label="QR Code de demonstração">${quadrados}${desenharOlho(0, 0)}${desenharOlho(n - 7, 0)}${desenharOlho(0, n - 7)}</svg>`;
    }

    function textoPagamento(p) {
        const pg = p.pagamento;
        if (pg.metodo === "cartao") return `${esc(pg.bandeira)} final ${esc(pg.final)} · ${pg.parcelas}x de ${preco(p.totais.total / pg.parcelas)}`;
        if (pg.metodo === "pix") return "Pix";
        return `Boleto · vence em ${data(pg.vencimento)}`;
    }

    function blocoPagarAgora(p) {
        if (p.pagoEm || p.canceladoEm) return "";
        const pg = p.pagamento;
        if (pg.metodo === "pix") {
            return `
                <section class="cartao">
                    <h2>Pague com Pix para liberar o pedido</h2>
                    <div class="pagar-agora">
                        <div class="qr-fake">${qrFake(p.id)}</div>
                        <div>
                            <p>Abra o app do seu banco, escolha <strong>Pix › Ler QR Code</strong> ou use o código abaixo.
                            Valor: <strong>${preco(p.totais.total)}</strong>.</p>
                            <div class="codigo-copia" id="codigo-pix">${esc(pg.codigo)}</div>
                            <div class="botoes">
                                <button class="botao botao-contorno botao-pequeno" type="button" data-copiar="${esc(pg.codigo)}">${icone("copiar")} Copiar código</button>
                                <button class="botao botao-principal botao-pequeno" type="button" data-simular>Simular pagamento</button>
                            </div>
                            <p class="texto-apoio" style="margin-top:8px">Demonstração: o código não funciona em bancos de verdade.</p>
                        </div>
                    </div>
                </section>`;
        }
        return `
            <section class="cartao">
                <h2>Pague o boleto até ${data(pg.vencimento)}</h2>
                <p class="boleto-linha">${esc(pg.linha)}</p>
                <div class="pagar-agora" style="grid-template-columns:1fr;margin-top:14px">
                    <div class="botoes">
                        <button class="botao botao-contorno botao-pequeno" type="button" data-copiar="${esc(pg.linha.replace(/\D/g, ""))}">${icone("copiar")} Copiar linha digitável</button>
                        <button class="botao botao-principal botao-pequeno" type="button" data-simular>Simular pagamento</button>
                    </div>
                </div>
                <p class="texto-apoio" style="margin-top:8px">Demonstração: este boleto não é válido.</p>
            </section>`;
    }

    function render() {
        const pedido = Loja.pedidos.buscar(param("id"));

        if (!Loja.pedidos.podeVer(pedido)) {
            raiz.innerHTML = `
                <div class="cartao vazio">
                    ${icone("alerta")}
                    <h2>Pedido não encontrado</h2>
                    <p>Confira o link, entre na sua conta ou acompanhe com o número e o e-mail da compra.</p>
                    <a class="botao botao-escuro" href="pedido.html">Acompanhar pedido</a>
                </div>`;
            return;
        }
        const cliente = pedido.cliente;
        const entregue = Loja.pedidos.situacao(pedido).indice === 4;

        document.title = `Pedido ${pedido.id} | Infinity Hero`;
        const s = Loja.pedidos.situacao(pedido);
        const aguardando = !pedido.pagoEm && !pedido.canceladoEm;

        let titulo, subtitulo;
        if (pedido.canceladoEm) { titulo = "Pedido cancelado"; subtitulo = `Cancelado em ${dataHora(pedido.canceladoEm)}.`; }
        else if (novo && aguardando) { titulo = "Pedido criado! Falta só pagar"; subtitulo = "Assim que o pagamento for confirmado, começamos a separar seus produtos."; }
        else if (novo) { titulo = "Compra confirmada!"; subtitulo = `Obrigado, ${esc(Loja.util.primeiroNome(cliente.nome))}! Enviamos os detalhes para ${esc(cliente.email)} (de mentirinha).`; }
        else { titulo = `Pedido ${esc(pedido.id)}`; subtitulo = `Feito em ${dataHora(pedido.criadoEm)}.`; }

        const t = pedido.totais;
        const qtd = pedido.itens.reduce((soma, i) => soma + i.qtd, 0);

        raiz.innerHTML = `
            ${novo ? `
            <ol class="etapas" aria-label="Etapas da compra">
                <li class="feita">Carrinho</li><li class="feita">Entrega e pagamento</li><li class="${aguardando ? "atual" : "feita"}" aria-current="step">Confirmação</li>
            </ol>` : `<nav aria-label="Você está em" class="nao-imprimir"><ol class="trilha"><li><a href="${usuario ? "conta.html#pedidos" : "pedido.html"}">${usuario ? "Meus pedidos" : "Acompanhar pedido"}</a></li><li aria-current="page">${esc(pedido.id)}</li></ol></nav>`}
            ${pedido.visitante && novo ? `<p class="caixa-aviso info nao-imprimir" style="margin-bottom:20px">Você comprou como visitante. Guarde o número <strong>${esc(pedido.id)}</strong>: com ele e o seu e-mail dá para acompanhar o pedido em “Acompanhar pedido”.</p>` : ""}
            <p class="so-impressao">Infinity Hero · Pedido ${esc(pedido.id)} · ${dataHora(pedido.criadoEm)} · ${esc(cliente.nome)} (${esc(cliente.email)})</p>

            <div class="pedido-sucesso ${aguardando || pedido.canceladoEm ? "aguardando" : ""}">
                <span class="selo">${icone(pedido.canceladoEm ? "fechar" : aguardando ? "relogio" : "ok")}</span>
                <h1>${titulo}</h1>
                <p class="texto-apoio">${subtitulo}</p>
                ${novo ? `<p>Número do pedido: <strong>${esc(pedido.id)}</strong></p>` : ""}
            </div>

            <div class="pedido-grade">
                <div>
                    ${blocoPagarAgora(pedido)}

                    <section class="cartao">
                        <h2>Acompanhe seu pedido <span class="status ${s.classe}" style="margin-left:8px">${esc(s.rotulo)}</span></h2>
                        ${s.cancelado ? `<p class="texto-apoio">Este pedido foi cancelado e nenhum valor foi cobrado.</p>` : `
                        <ol class="linha-tempo">
                            ${s.etapas.map((e, i) => `
                                <li class="${i <= s.indice ? "feito" : ""} ${i === s.indice ? "agora" : ""}">
                                    <div><strong>${esc(e.nome)}</strong>
                                    <small>${i <= s.indice && e.data ? dataHora(e.data) : i === 1 && aguardando ? "Aguardando pagamento" : "Previsto"}</small></div>
                                </li>`).join("")}
                        </ol>
                        <p class="texto-apoio" style="margin-top:14px">Demonstração: o status avança sozinho em poucos minutos.</p>`}
                    </section>

                    <section class="cartao">
                        <h2>Itens (${qtd})</h2>
                        <div class="resumo-itens" style="max-height:none">
                            ${pedido.itens.map((i) => {
                                const produto = Loja.buscarProduto(i.id);
                                return `
                                <div class="resumo-item">
                                    <div class="miniatura">${produto ? Loja.ui.miniatura(produto) : ""}<span class="qtd-bolinha">${i.qtd}</span></div>
                                    <p>${produto ? `<a href="${Loja.ui.link(produto)}">${esc(i.nome)}</a>` : esc(i.nome)}${i.variante ? `<br><small>${esc(i.variante)}</small>` : ""}<br><small>${preco(i.preco)} cada</small>
                                    ${entregue && produto && usuario ? `<br><a class="link-avaliar nao-imprimir" href="${Loja.ui.link(produto)}#avaliar">★ Avaliar produto</a>` : ""}</p>
                                    <span>${preco(i.preco * i.qtd)}</span>
                                </div>`;
                            }).join("")}
                        </div>
                    </section>
                </div>

                <div>
                    <aside class="cartao resumo">
                        <h2>Resumo</h2>
                        <div class="resumo-linhas">
                            <div><span>Subtotal</span><span>${preco(t.subtotal)}</span></div>
                            ${t.desconto ? `<div class="verde"><span>Cupom ${esc(t.cupom)}</span><span>− ${preco(t.desconto)}</span></div>` : ""}
                            ${t.descontoPix ? `<div class="verde"><span>Desconto Pix</span><span>− ${preco(t.descontoPix)}</span></div>` : ""}
                            <div><span>Frete (${esc(pedido.entrega.nome)})</span><span>${t.frete ? preco(t.frete) : "Grátis"}</span></div>
                        </div>
                        <div class="resumo-total"><span>Total</span><strong>${preco(t.total)}</strong></div>
                    </aside>

                    <section class="cartao dados-entrega">
                        <h2>Entrega</h2>
                        <p><strong>${esc(pedido.entrega.nome)}</strong> · ${esc(pedido.entrega.prazo)}</p>
                        <p class="texto-apoio">${pedido.entrega.id === "retirada" ? `Retirada na loja: ${esc(Loja.config.endereco)}` : esc(Loja.endereco.texto(pedido.endereco))}</p>
                        <h2 style="margin-top:22px">Pagamento</h2>
                        <p>${textoPagamento(pedido)}</p>
                    </section>

                    <div class="acoes-pedido nao-imprimir">
                        <button class="botao botao-escuro botao-largo" type="button" data-comprar-novamente>${icone("carrinho")} Comprar novamente</button>
                        <button class="botao botao-contorno botao-largo" type="button" data-imprimir>Imprimir pedido</button>
                        ${usuario ? `<a class="botao botao-contorno botao-largo" href="conta.html#pedidos">Ver meus pedidos</a>` : ""}
                        <a class="botao-texto" href="contato.html?pedido=${encodeURIComponent(pedido.id)}">Preciso de ajuda com este pedido</a>
                        ${Loja.pedidos.podeCancelar(pedido) ? `<button class="botao-texto" type="button" data-cancelar>Cancelar pedido</button>` : ""}
                    </div>
                </div>
            </div>`;
    }

    raiz.addEventListener("click", async (e) => {
        const id = param("id");
        if (e.target.closest("[data-simular]")) {
            Loja.pedidos.simularPagamento(id);
            Loja.toast("Pagamento aprovado!");
            render();
        }
        if (e.target.closest("[data-cancelar]") && confirm("Cancelar este pedido? Os produtos voltam para o estoque.")) {
            Loja.pedidos.cancelar(id);
            Loja.toast("Pedido cancelado.");
            render();
        }
        if (e.target.closest("[data-imprimir]")) window.print();
        if (e.target.closest("[data-comprar-novamente]")) {
            const r = Loja.pedidos.comprarNovamente(Loja.pedidos.buscar(id));
            if (!r.adicionados) { Loja.toast("Os produtos deste pedido estão sem estoque.", "erro"); return; }
            Loja.toast(r.adicionados === r.total ? "Itens colocados no carrinho." : `${r.adicionados} de ${r.total} itens entraram (os outros estão sem estoque).`);
            Loja.layout.abrirCarrinho();
        }
        const copiar = e.target.closest("[data-copiar]");
        if (copiar) {
            try { await navigator.clipboard.writeText(copiar.dataset.copiar); Loja.toast("Copiado!"); }
            catch (erro) { Loja.toast("Selecione e copie o código manualmente.", "erro"); }
        }
    });

    render();
    /* atualiza o status a cada 20 segundos (ele avança com o tempo) */
    setInterval(render, 20000);
})();

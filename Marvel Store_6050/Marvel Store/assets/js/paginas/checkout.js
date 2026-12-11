/* =====================================================================
   CHECKOUT (compra fake)
   1. Cliente (precisa estar logado)  2. Endereço  3. Entrega  4. Pagamento
   Ao confirmar: simula o processamento, cria o pedido no navegador,
   esvazia o carrinho e abre a página de confirmação.
   ===================================================================== */

(function () {
    /* sem login: vai para "Entrar", que oferece continuar como visitante (?visitante=1) */
    const ehVisitante = !Loja.auth.usuarioAtual();
    if (ehVisitante && Loja.util.param("visitante") !== "1") {
        location.replace("entrar.html?voltar=checkout.html");
        return;
    }

    const { esc, preco, icone, erroCampo, somenteDigitos, cartaoValido, validadeValida, bandeira, maxParcelas, esperar, emailValido, cpfValido } = Loja.util;
    const raiz = document.getElementById("checkout-conteudo");

    if (!Loja.carrinho.detalhado().length) {
        raiz.innerHTML = `
            <div class="cartao vazio">
                ${icone("sacola")}
                <h2>Seu carrinho está vazio</h2>
                <p>Adicione produtos para finalizar uma compra.</p>
                <a class="botao botao-principal" href="catalogo.html">Ver produtos</a>
            </div>`;
        return;
    }

    let usuario = Loja.auth.usuarioAtual();
    const principal = usuario ? Loja.auth.enderecoPrincipal(usuario) : null;
    const estado = {
        enderecoId: principal ? principal.id : "novo", /* id de um endereço salvo ou "novo" */
        frete: null,     /* id da opção escolhida */
        metodo: "cartao" /* cartao | pix | boleto */
    };

    /* bloco 1: dados da conta, ou formulário para o visitante */
    const htmlCliente = usuario ? `
        <div class="cliente-linha">
            <p><strong>${esc(usuario.nome)}</strong><br>
            <span class="texto-apoio">${esc(usuario.email)} · CPF ${esc(usuario.cpf)} · ${esc(usuario.telefone)}</span></p>
            <button class="botao-texto" type="button" id="trocar-conta">Não é você? Sair</button>
        </div>` : `
        <p class="texto-apoio" style="margin:-8px 0 16px">Comprando como visitante. Já tem conta? <a href="entrar.html?voltar=checkout.html">Entrar</a></p>
        <div class="grade-campos">
            <label class="campo c-6"><span>Nome completo</span><input name="clienteNome" autocomplete="name"></label>
            <label class="campo c-6"><span>E-mail (para receber o pedido)</span><input name="clienteEmail" type="email" autocomplete="email"></label>
            <label class="campo c-3"><span>CPF</span><input name="clienteCpf" data-mascara="cpf" inputmode="numeric" placeholder="000.000.000-00"></label>
            <label class="campo c-3"><span>Celular</span><input name="clienteTelefone" data-mascara="telefone" inputmode="tel" autocomplete="tel" placeholder="(00) 00000-0000"></label>
        </div>`;

    /* ---------- estrutura (montada uma vez) ---------- */
    raiz.innerHTML = `
        <form class="checkout-grade" id="form-checkout" novalidate>
            <div class="checkout-blocos">
                <section class="cartao bloco">
                    <h2><span class="numero">1</span> Seus dados</h2>
                    ${htmlCliente}
                </section>

                <section class="cartao bloco">
                    <h2><span class="numero">2</span> Endereço de entrega</h2>
                    <div id="bloco-endereco"></div>
                </section>

                <section class="cartao bloco">
                    <h2><span class="numero">3</span> Forma de entrega</h2>
                    <div id="bloco-entrega"></div>
                </section>

                <section class="cartao bloco">
                    <h2><span class="numero">4</span> Pagamento</h2>
                    <div class="opcoes-grandes tres" role="radiogroup" aria-label="Forma de pagamento">
                        <label class="opcao-grande">
                            <input type="radio" name="metodo" value="cartao" checked>
                            ${icone("cartao")}<span class="nome">Cartão de crédito<small>até 3x sem juros</small></span>
                        </label>
                        <label class="opcao-grande">
                            <input type="radio" name="metodo" value="pix">
                            ${icone("pix")}<span class="nome">Pix<small>${Loja.DESCONTO_PIX}% de desconto</small></span>
                        </label>
                        <label class="opcao-grande">
                            <input type="radio" name="metodo" value="boleto">
                            ${icone("boleto")}<span class="nome">Boleto<small>vence em 3 dias</small></span>
                        </label>
                    </div>
                    <div class="painel-pagamento" id="painel-pagamento"></div>
                </section>
            </div>

            <aside class="cartao resumo" id="resumo-checkout" aria-label="Resumo do pedido"></aside>
        </form>`;

    const form = document.getElementById("form-checkout");

    /* ===================== ENDEREÇO ===================== */
    function enderecosSalvos() {
        return usuario ? usuario.enderecos || [] : [];
    }

    function enderecoEscolhido() {
        return enderecosSalvos().find((e) => e.id === estado.enderecoId) || null;
    }

    function renderEndereco() {
        const caixa = document.getElementById("bloco-endereco");
        const salvos = enderecosSalvos();
        const listaSalvos = salvos.length ? `
            <div class="opcoes-grandes lista-enderecos">
                ${salvos.map((e) => `
                    <label class="opcao-grande">
                        <input type="radio" name="enderecoId" value="${esc(e.id)}" ${e.id === estado.enderecoId ? "checked" : ""}>
                        <span class="nome">${esc(e.apelido || "Endereço")}${e.principal ? ' <em class="selo-principal">principal</em>' : ""}
                            <small>${esc(Loja.endereco.texto(e))}</small></span>
                    </label>`).join("")}
                <label class="opcao-grande">
                    <input type="radio" name="enderecoId" value="novo" ${estado.enderecoId === "novo" ? "checked" : ""}>
                    <span class="nome">+ Entregar em outro endereço</span>
                </label>
            </div>` : "";

        const escolhido = enderecoEscolhido();
        if (escolhido) {
            caixa.innerHTML = listaSalvos;
            Loja.carrinho.salvarCep(escolhido.cep);
        } else {
            const inicial = { cep: Loja.carrinho.cep() };
            caixa.innerHTML = `
                ${listaSalvos}
                <div class="grade-campos ${salvos.length ? "novo-endereco" : ""}" id="campos-endereco">${Loja.endereco.campos(inicial)}</div>
                ${usuario ? `
                <div class="grade-campos salvar-endereco">
                    <label class="opcao-check c-3"><input type="checkbox" name="salvarEndereco" checked><span>Salvar na minha conta</span></label>
                    <label class="campo c-3"><span>Apelido</span><input name="apelido" placeholder="Casa, Trabalho..." value="${salvos.length ? "" : "Casa"}"></label>
                </div>` : ""}`;
            Loja.util.aplicarMascaras(caixa);
            Loja.endereco.ligarCep(form);
            form.cep.addEventListener("input", () => {
                if (somenteDigitos(form.cep.value).length === 8) {
                    Loja.carrinho.salvarCep(form.cep.value);
                    renderEntrega();
                }
            });
        }
        renderEntrega();
    }

    raiz.addEventListener("click", (e) => {
        if (e.target.id === "trocar-conta") { Loja.auth.sair(); location.href = "entrar.html?voltar=checkout.html"; }
    });

    raiz.addEventListener("change", (e) => {
        if (e.target.name === "enderecoId") { estado.enderecoId = e.target.value; renderEndereco(); }
    });

    /* ===================== ENTREGA ===================== */
    function opcoesEntrega() {
        return Loja.frete.calcular(Loja.carrinho.cep(), Loja.carrinho.subtotal());
    }

    function freteAtual() {
        const opcoes = opcoesEntrega();
        return opcoes ? opcoes.find((o) => o.id === estado.frete) || null : null;
    }

    function renderEntrega() {
        const caixa = document.getElementById("bloco-entrega");
        const opcoes = opcoesEntrega();
        if (!opcoes) {
            estado.frete = null;
            caixa.innerHTML = `<p class="texto-apoio">Informe o CEP do endereço para ver as opções de entrega.</p>`;
        } else {
            if (!opcoes.some((o) => o.id === estado.frete)) estado.frete = opcoes[0].id;
            caixa.innerHTML = `
                <div class="opcoes-grandes">
                    ${opcoes.map((o) => `
                        <label class="opcao-grande">
                            <input type="radio" name="frete" value="${o.id}" ${o.id === estado.frete ? "checked" : ""}>
                            <span class="nome">${esc(o.nome)}<small>${esc(o.prazo)}${o.id === "retirada" ? " · " + esc(Loja.config.endereco) : ""}</small></span>
                            <span class="${o.valor === 0 ? "gratis" : ""}">${o.valor === 0 ? "Grátis" : preco(o.valor)}</span>
                        </label>`).join("")}
                </div>`;
        }
        renderResumo();
    }

    /* ===================== PAGAMENTO ===================== */
    function renderPagamento() {
        const caixa = document.getElementById("painel-pagamento");
        if (estado.metodo === "cartao") {
            caixa.innerHTML = `
                <div class="cartao-visual" aria-hidden="true">
                    <div class="topo-cartao"><span class="chip-cartao"></span><span id="cv-bandeira">Cartão</span></div>
                    <div class="numero-cartao" id="cv-numero">•••• •••• •••• ••••</div>
                    <div class="rodape-cartao">
                        <span><small>Nome</small><span id="cv-nome">SEU NOME</span></span>
                        <span><small>Validade</small><span id="cv-validade">MM/AA</span></span>
                    </div>
                </div>
                <div class="grade-campos">
                    <label class="campo c-6"><span>Número do cartão</span>
                        <input name="numeroCartao" data-mascara="cartao" inputmode="numeric" autocomplete="off" placeholder="0000 0000 0000 0000">
                    </label>
                    <label class="campo c-6"><span>Nome impresso no cartão</span>
                        <input name="nomeCartao" autocomplete="off" placeholder="Como está no cartão">
                    </label>
                    <label class="campo c-2"><span>Validade</span>
                        <input name="validade" data-mascara="validade" inputmode="numeric" autocomplete="off" placeholder="MM/AA">
                    </label>
                    <label class="campo c-2"><span>CVV</span>
                        <input name="cvv" data-mascara="cvv" inputmode="numeric" autocomplete="off" placeholder="123">
                    </label>
                    <label class="campo c-2"><span>Parcelas</span>
                        <select name="parcelas" id="parcelas"></select>
                    </label>
                </div>`;
            Loja.util.aplicarMascaras(caixa);
            ligarCartaoVisual();
        } else if (estado.metodo === "pix") {
            caixa.innerHTML = `
                <div class="info-pagamento">${icone("pix")}
                    <p><strong>Pague com Pix e ganhe ${Loja.DESCONTO_PIX}% de desconto.</strong><br>
                    O QR Code e o código "copia e cola" aparecem depois que você confirmar o pedido.
                    Na demonstração, você pode simular o pagamento com um clique.</p>
                </div>`;
        } else {
            caixa.innerHTML = `
                <div class="info-pagamento">${icone("boleto")}
                    <p><strong>Boleto bancário com vencimento em 3 dias.</strong><br>
                    A linha digitável aparece depois que você confirmar. O pedido é separado
                    quando o pagamento for compensado (na demonstração, é só simular).</p>
                </div>`;
        }
        renderResumo();
    }

    function ligarCartaoVisual() {
        const atualizar = () => {
            const n = form.numeroCartao.value;
            document.getElementById("cv-numero").textContent = (n + " •••• •••• •••• ••••".slice(n.length)).slice(0, 19) || "•••• •••• •••• ••••";
            document.getElementById("cv-bandeira").textContent = n ? bandeira(n) : "Cartão";
            document.getElementById("cv-nome").textContent = form.nomeCartao.value.toUpperCase() || "SEU NOME";
            document.getElementById("cv-validade").textContent = form.validade.value || "MM/AA";
        };
        ["numeroCartao", "nomeCartao", "validade"].forEach((n) => form[n].addEventListener("input", atualizar));
    }

    function atualizarParcelas(total) {
        const select = document.getElementById("parcelas");
        if (!select) return;
        const escolhida = Number(select.value) || 1;
        const max = maxParcelas(total);
        select.innerHTML = Array.from({ length: max }, (_, i) => {
            const n = i + 1;
            return `<option value="${n}" ${n === Math.min(escolhida, max) ? "selected" : ""}>${n}x de ${preco(total / n)}${n > 1 ? " sem juros" : ""}</option>`;
        }).join("");
    }

    form.addEventListener("change", (e) => {
        if (e.target.name === "metodo") { estado.metodo = e.target.value; renderPagamento(); }
        if (e.target.name === "frete") { estado.frete = e.target.value; renderResumo(); }
    });

    /* ===================== RESUMO ===================== */
    function renderResumo() {
        const frete = freteAtual();
        const totais = Loja.carrinho.totais(frete ? frete.valor : null, estado.metodo);
        const resumo = document.getElementById("resumo-checkout");
        resumo.innerHTML = `
            <h2>Resumo do pedido</h2>
            ${Loja.resumo.itensCompactos()}
            ${Loja.resumo.blocoCupom()}
            ${Loja.resumo.linhas(totais, "Informe o CEP")}
            <button class="botao botao-principal botao-largo" type="submit" id="confirmar">Confirmar pedido</button>
            <p class="termos-compra">Ao confirmar você concorda com os <a href="ajuda.html#termos" target="_blank">termos de uso</a> e a <a href="ajuda.html#privacidade" target="_blank">política de privacidade</a>. Esta é uma compra de demonstração: nada será cobrado.</p>`;
        atualizarParcelas(totais.total);
    }

    Loja.resumo.ligarCupom(document.getElementById("resumo-checkout"));

    /* ===================== VALIDAR E CONFIRMAR ===================== */
    function validarCartao() {
        const erros = {
            numeroCartao: !cartaoValido(form.numeroCartao.value) ? "Número de cartão inválido." : "",
            nomeCartao: form.nomeCartao.value.trim().length < 3 ? "Digite o nome do cartão." : "",
            validade: !validadeValida(form.validade.value) ? "Validade inválida." : "",
            cvv: somenteDigitos(form.cvv.value).length < 3 ? "CVV inválido." : ""
        };
        let primeiro = null;
        Object.entries(erros).forEach(([nome, msg]) => {
            erroCampo(form[nome], msg);
            if (msg && !primeiro) primeiro = form[nome];
        });
        if (primeiro) primeiro.focus();
        return !primeiro;
    }

    function mostrarProcessando(texto) {
        const tela = document.getElementById("processando");
        document.getElementById("processando-texto").textContent = texto;
        tela.hidden = false;
    }

    function esconderProcessando() {
        document.getElementById("processando").hidden = true;
    }

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        /* 0. dados do visitante */
        let cliente = null;
        if (!usuario) {
            cliente = {
                nome: form.clienteNome.value.trim(),
                email: form.clienteEmail.value.trim(),
                cpf: form.clienteCpf.value,
                telefone: form.clienteTelefone.value
            };
            const erros = {
                clienteNome: cliente.nome.split(/\s+/).length < 2 ? "Digite nome e sobrenome." : "",
                clienteEmail: !emailValido(cliente.email) ? "Digite um e-mail válido." : "",
                clienteCpf: !cpfValido(cliente.cpf) ? "CPF inválido." : "",
                clienteTelefone: somenteDigitos(cliente.telefone).length < 10 ? "Digite o celular com DDD." : ""
            };
            let primeiro = null;
            Object.entries(erros).forEach(([nome, msg]) => { erroCampo(form[nome], msg); if (msg && !primeiro) primeiro = form[nome]; });
            if (primeiro) { primeiro.focus(); Loja.toast("Confira seus dados.", "erro"); return; }
        }

        /* 1. endereço */
        let endereco = enderecoEscolhido();
        const enderecoNovo = !endereco;
        if (enderecoNovo) {
            endereco = Loja.endereco.ler(form);
            if (!endereco) { Loja.toast("Confira o endereço de entrega.", "erro"); return; }
        }
        /* o pedido guarda só o endereço (sem id/apelido da conta) */
        const { id: _id, apelido: _apelido, principal: _principal, ...enderecoPedido } = endereco;

        /* 2. entrega */
        const frete = freteAtual();
        if (!frete) { Loja.toast("Escolha a forma de entrega.", "erro"); return; }

        /* 3. pagamento */
        let pagamento = { metodo: estado.metodo };
        if (estado.metodo === "cartao") {
            if (!validarCartao()) { Loja.toast("Confira os dados do cartão.", "erro"); return; }
            const numero = somenteDigitos(form.numeroCartao.value);
            pagamento = {
                metodo: "cartao",
                bandeira: bandeira(numero),
                final: numero.slice(-4),
                titular: form.nomeCartao.value.trim().toUpperCase(),
                parcelas: Number(form.parcelas.value) || 1
            };
            /* o número do cartão NÃO é guardado: só a bandeira e os 4 últimos dígitos */
        }

        /* 4. "processa" */
        const botao = document.getElementById("confirmar");
        botao.disabled = true;
        mostrarProcessando(estado.metodo === "cartao" ? "Processando pagamento..." : "Gerando seu pedido...");
        await esperar(1400);

        if (estado.metodo === "cartao" && pagamento.final === "0002") {
            esconderProcessando();
            botao.disabled = false;
            erroCampo(form.numeroCartao, "Pagamento recusado pela operadora (cartão de teste de recusa).");
            form.numeroCartao.focus();
            Loja.toast("Pagamento recusado. Tente outro cartão.", "erro");
            return;
        }

        mostrarProcessando("Confirmando pedido...");
        await esperar(700);

        try {
            if (usuario && enderecoNovo && form.salvarEndereco && form.salvarEndereco.checked) {
                Loja.auth.salvarEndereco({ ...endereco, apelido: form.apelido.value.trim() || "Endereço" });
            }
            const pedido = Loja.pedidos.criar({
                cliente,
                endereco: enderecoPedido,
                entrega: { id: frete.id, nome: frete.nome, prazo: frete.prazo, valor: frete.valor },
                pagamento
            });
            location.replace(`pedido.html?id=${encodeURIComponent(pedido.id)}&novo=1`);
        } catch (erro) {
            esconderProcessando();
            botao.disabled = false;
            Loja.toast(erro.message, "erro");
        }
    });

    /* carrinho mudou (cupom, outra aba...): atualiza entrega e resumo */
    window.addEventListener("carrinho:mudou", () => {
        if (!Loja.carrinho.detalhado().length) { location.reload(); return; }
        renderEntrega();
    });

    renderEndereco();
    renderPagamento();
})();

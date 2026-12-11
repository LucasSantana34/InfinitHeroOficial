/* =====================================================================
   MINHA CONTA — pedidos, dados pessoais, endereço e senha
   ===================================================================== */

(function () {
    if (!Loja.auth.exigirLogin()) return;

    const { esc, preco, icone, erroCampo, somenteDigitos, primeiroNome, data } = Loja.util;
    let usuario = Loja.auth.usuarioAtual();

    /* ---------- cabeçalho ---------- */
    function cabecalho() {
        usuario = Loja.auth.usuarioAtual();
        document.getElementById("conta-ola").textContent = `Olá, ${primeiroNome(usuario.nome)}`;
        document.getElementById("conta-desde").textContent = `${usuario.email} · cliente desde ${data(usuario.criadoEm)}`;
        const iniciais = usuario.nome.trim().split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
        document.getElementById("avatar").textContent = iniciais;
    }

    document.getElementById("sair").addEventListener("click", () => {
        Loja.auth.sair();
        location.href = "index.html";
    });

    /* ---------- navegação entre seções (#pedidos, #dados...) ---------- */
    const SECOES = ["pedidos", "dados", "endereco", "senha"];
    function mostrarSecao() {
        const atual = SECOES.includes(location.hash.slice(1)) ? location.hash.slice(1) : "pedidos";
        SECOES.forEach((s) => { document.getElementById(`secao-${s}`).hidden = s !== atual; });
        document.querySelectorAll("[data-secao]").forEach((a) => {
            a.setAttribute("aria-current", a.dataset.secao === atual ? "page" : "false");
        });
    }
    window.addEventListener("hashchange", mostrarSecao);

    /* ---------- pedidos ---------- */
    function renderPedidos() {
        const lista = Loja.pedidos.doUsuario(usuario.id);
        const caixa = document.getElementById("lista-pedidos");
        if (!lista.length) {
            caixa.innerHTML = `
                <div class="vazio">
                    ${icone("pacote")}
                    <h2>Nenhum pedido ainda</h2>
                    <p>Quando você fizer uma compra, ela aparece aqui.</p>
                    <a class="botao botao-principal" href="catalogo.html">Ir às compras</a>
                </div>`;
            return;
        }
        caixa.innerHTML = lista.map((p) => {
            const s = Loja.pedidos.situacao(p);
            const qtd = p.itens.reduce((t, i) => t + i.qtd, 0);
            const miniaturas = p.itens.slice(0, 4).map((i) => {
                const produto = Loja.buscarProduto(i.id);
                return produto ? Loja.ui.miniatura(produto) : "";
            }).join("");
            return `
                <a class="pedido-linha" href="pedido.html?id=${encodeURIComponent(p.id)}">
                    <div class="pedido-miniaturas">${miniaturas}</div>
                    <div>
                        <p class="pedido-numero">Pedido ${esc(p.id)}</p>
                        <p class="texto-apoio">${Loja.util.dataHora(p.criadoEm)} · ${qtd} ${qtd === 1 ? "item" : "itens"}</p>
                    </div>
                    <span class="status ${s.classe}">${esc(s.rotulo)}</span>
                    <strong class="preco">${preco(p.totais.total)}</strong>
                </a>`;
        }).join("");
    }

    /* ---------- dados ---------- */
    const formDados = document.getElementById("form-dados");
    function preencherDados() {
        formDados.nome.value = usuario.nome;
        formDados.email.value = usuario.email;
        formDados.cpf.value = usuario.cpf;
        formDados.telefone.value = usuario.telefone;
    }
    formDados.addEventListener("submit", (e) => {
        e.preventDefault();
        const nomeErro = formDados.nome.value.trim().split(/\s+/).length < 2 ? "Digite nome e sobrenome." : "";
        const telErro = somenteDigitos(formDados.telefone.value).length < 10 ? "Digite o celular com DDD." : "";
        erroCampo(formDados.nome, nomeErro);
        erroCampo(formDados.telefone, telErro);
        if (nomeErro || telErro) return;
        Loja.auth.atualizar({ nome: formDados.nome.value.trim(), telefone: formDados.telefone.value });
        cabecalho();
        Loja.toast("Dados salvos.");
    });

    /* ---------- endereços (vários) ---------- */
    const listaEnderecos = document.getElementById("lista-enderecos");
    const formEndereco = document.getElementById("form-endereco");
    let editando = null; /* id do endereço em edição, ou null para novo */

    function renderEnderecos() {
        usuario = Loja.auth.usuarioAtual();
        const enderecos = usuario.enderecos || [];
        listaEnderecos.innerHTML = enderecos.length
            ? enderecos.map((e) => `
                <div class="endereco-cartao ${e.principal ? "principal" : ""}">
                    <p><strong>${esc(e.apelido || "Endereço")}</strong>${e.principal ? ' <span class="status entregue">Principal</span>' : ""}</p>
                    <p class="texto-apoio">${esc(Loja.endereco.texto(e))}</p>
                    <div class="endereco-acoes">
                        <button class="botao-texto" type="button" data-editar="${esc(e.id)}">Editar</button>
                        ${e.principal ? "" : `<button class="botao-texto" type="button" data-principal="${esc(e.id)}">Tornar principal</button>`}
                        <button class="botao-texto" type="button" data-excluir="${esc(e.id)}">Excluir</button>
                    </div>
                </div>`).join("")
            : `<p class="texto-apoio">Nenhum endereço salvo ainda.</p>`;
    }

    function abrirFormulario(endereco) {
        editando = endereco ? endereco.id : null;
        formEndereco.hidden = false;
        formEndereco.innerHTML = `
            <h3 class="c-6">${endereco ? "Editar endereço" : "Novo endereço"}</h3>
            <label class="campo c-3"><span>Apelido</span><input name="apelido" placeholder="Casa, Trabalho..." value="${esc(endereco ? endereco.apelido : "")}"></label>
            <label class="opcao-check c-3" style="align-self:end;padding-bottom:12px"><input type="checkbox" name="principal" ${endereco && endereco.principal ? "checked" : ""}><span>Usar como principal</span></label>
            ${Loja.endereco.campos(endereco)}
            <div class="c-6 botoes-endereco">
                <button class="botao botao-escuro" type="submit">Salvar endereço</button>
                <button class="botao botao-contorno" type="button" id="cancelar-endereco">Cancelar</button>
            </div>`;
        Loja.util.aplicarMascaras(formEndereco);
        Loja.endereco.ligarCep(formEndereco);
        document.getElementById("novo-endereco").hidden = true;
        formEndereco.apelido.focus();
    }

    function fecharFormulario() {
        formEndereco.hidden = true;
        formEndereco.innerHTML = "";
        document.getElementById("novo-endereco").hidden = false;
    }

    document.getElementById("novo-endereco").addEventListener("click", () => abrirFormulario(null));

    listaEnderecos.addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.editar) abrirFormulario(usuario.enderecos.find((x) => x.id === b.dataset.editar));
        if (b.dataset.principal) { Loja.auth.definirPrincipal(b.dataset.principal); Loja.toast("Endereço principal alterado."); renderEnderecos(); }
        if (b.dataset.excluir && confirm("Excluir este endereço?")) { Loja.auth.removerEndereco(b.dataset.excluir); Loja.toast("Endereço excluído."); renderEnderecos(); }
    });

    formEndereco.addEventListener("click", (e) => { if (e.target.id === "cancelar-endereco") fecharFormulario(); });
    formEndereco.addEventListener("submit", (e) => {
        e.preventDefault();
        const endereco = Loja.endereco.ler(formEndereco);
        if (!endereco) return;
        Loja.auth.salvarEndereco({
            ...endereco,
            id: editando || undefined,
            apelido: formEndereco.apelido.value.trim() || "Endereço",
            principal: formEndereco.principal.checked || undefined
        });
        Loja.toast("Endereço salvo.");
        fecharFormulario();
        renderEnderecos();
    });

    /* ---------- senha ---------- */
    const formSenha = document.getElementById("form-senha");
    formSenha.addEventListener("submit", async (e) => {
        e.preventDefault();
        const erroNova = formSenha.nova.value.length < 6 ? "Mínimo de 6 caracteres." : "";
        const erroConf = formSenha.confirmar.value !== formSenha.nova.value ? "As senhas não são iguais." : "";
        erroCampo(formSenha.nova, erroNova);
        erroCampo(formSenha.confirmar, erroConf);
        if (erroNova || erroConf) return;
        const resultado = await Loja.auth.trocarSenha(formSenha.atual.value, formSenha.nova.value);
        erroCampo(formSenha.atual, resultado.ok ? "" : resultado.mensagem);
        if (resultado.ok) { formSenha.reset(); Loja.toast(resultado.mensagem); }
    });

    /* se sair em outra aba, sai daqui também */
    window.addEventListener("auth:mudou", () => { if (!Loja.auth.usuarioAtual()) location.href = "entrar.html"; });

    cabecalho();
    preencherDados();
    renderPedidos();
    renderEnderecos();
    mostrarSecao();
})();

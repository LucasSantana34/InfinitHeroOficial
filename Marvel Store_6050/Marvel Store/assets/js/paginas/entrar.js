/* =====================================================================
   ENTRAR / CRIAR CONTA
   Depois de entrar, volta para a página de onde a pessoa veio (?voltar=...).
   ===================================================================== */

(function () {
    const { erroCampo, emailValido, cpfValido, somenteDigitos } = Loja.util;

    /* só aceita voltar para páginas do próprio site */
    function destino() {
        const voltar = Loja.util.param("voltar") || "";
        return /^[a-z-]+\.html(\?.*)?$/i.test(voltar) ? voltar : "conta.html";
    }

    /* já está logado? vai direto */
    if (Loja.auth.usuarioAtual()) {
        location.replace(destino());
        return;
    }

    /* ---------- abas ---------- */
    const abas = { entrar: document.getElementById("aba-entrar"), cadastro: document.getElementById("aba-cadastro") };
    const paineis = { entrar: document.getElementById("painel-entrar"), cadastro: document.getElementById("painel-cadastro") };

    function mostrar(qual) {
        Object.keys(abas).forEach((k) => {
            abas[k].setAttribute("aria-selected", k === qual);
            paineis[k].hidden = k !== qual;
        });
        history.replaceState(null, "", qual === "cadastro" ? "#cadastro" : location.pathname + location.search);
    }

    const painelRecuperar = document.getElementById("painel-recuperar");
    abas.entrar.addEventListener("click", () => { painelRecuperar.hidden = true; mostrar("entrar"); });
    abas.cadastro.addEventListener("click", () => { painelRecuperar.hidden = true; mostrar("cadastro"); });
    if (location.hash === "#cadastro") mostrar("cadastro");

    /* vindo do checkout: pode comprar sem conta */
    if (Loja.util.param("voltar") === "checkout.html") {
        paineis.entrar.querySelector(".texto-apoio").textContent = "Entre, crie uma conta ou continue como visitante.";
        const visitante = document.getElementById("continuar-visitante");
        visitante.href = "checkout.html?visitante=1";
        visitante.hidden = false;
    }

    /* ---------- esqueci minha senha ---------- */
    const formCodigo = document.getElementById("form-codigo");
    const formNova = document.getElementById("form-nova-senha");

    document.getElementById("esqueci").addEventListener("click", () => {
        paineis.entrar.hidden = true;
        paineis.cadastro.hidden = true;
        painelRecuperar.hidden = false;
        formCodigo.email.value = document.getElementById("form-entrar").email.value;
        formCodigo.email.focus();
    });

    document.getElementById("voltar-login").addEventListener("click", () => {
        painelRecuperar.hidden = true;
        formNova.hidden = true;
        formCodigo.hidden = false;
        mostrar("entrar");
    });

    formCodigo.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!emailValido(formCodigo.email.value)) { erroCampo(formCodigo.email, "Digite um e-mail válido."); return; }
        erroCampo(formCodigo.email, "");
        const botao = formCodigo.querySelector("[type=submit]");
        carregando(botao, true, "Enviando...");
        await Loja.util.esperar(700);
        carregando(botao, false);
        const r = Loja.auth.pedirCodigo(formCodigo.email.value);
        /* num site real o código vai só por e-mail; aqui mostramos na tela para testar */
        document.getElementById("codigo-demo").innerHTML = r.codigo
            ? `Se o e-mail tiver conta, o código chega em instantes.<br><strong>Demonstração:</strong> seu código é <code>${r.codigo}</code> (vale 15 min).`
            : "Se o e-mail tiver conta, o código chega em instantes. (Demonstração: não há conta com este e-mail.)";
        formCodigo.hidden = true;
        formNova.hidden = false;
        formNova.codigo.focus();
    });

    formNova.addEventListener("submit", async (e) => {
        e.preventDefault();
        const erroSenha = formNova.senha.value.length < 6 ? "Mínimo de 6 caracteres." : "";
        const erroConf = formNova.confirmar.value !== formNova.senha.value ? "As senhas não são iguais." : "";
        erroCampo(formNova.senha, erroSenha);
        erroCampo(formNova.confirmar, erroConf);
        if (erroSenha || erroConf) return;
        const r = await Loja.auth.redefinirSenha(formCodigo.email.value, formNova.codigo.value, formNova.senha.value);
        if (!r.ok) { erroCampo(formNova.codigo, r.mensagem); return; }
        Loja.toast("Senha alterada! Você já entrou na conta.");
        setTimeout(() => location.replace(destino()), 500);
    });

    /* ---------- botão de carregamento ---------- */
    function carregando(botao, sim, texto) {
        botao.disabled = sim;
        if (sim) { botao.dataset.texto = botao.textContent; botao.innerHTML = `<span class="giro"></span> ${texto}`; }
        else botao.textContent = botao.dataset.texto;
    }

    /* ---------- login ---------- */
    const formEntrar = document.getElementById("form-entrar");
    const erroEntrar = document.getElementById("erro-entrar");

    formEntrar.addEventListener("submit", async (e) => {
        e.preventDefault();
        erroEntrar.hidden = true;
        const email = formEntrar.email.value.trim();
        const senha = formEntrar.senha.value;

        let ok = true;
        if (!emailValido(email)) { erroCampo(formEntrar.email, "Digite um e-mail válido."); ok = false; } else erroCampo(formEntrar.email, "");
        if (!senha) { erroCampo(formEntrar.senha, "Digite sua senha."); ok = false; } else erroCampo(formEntrar.senha, "");
        if (!ok) return;

        const botao = formEntrar.querySelector("[type=submit]");
        carregando(botao, true, "Entrando...");
        await Loja.util.esperar(500); /* simula o tempo de resposta do servidor */
        const resultado = await Loja.auth.entrar(email, senha);
        if (!resultado.ok) {
            carregando(botao, false);
            erroEntrar.textContent = resultado.mensagem;
            erroEntrar.hidden = false;
            return;
        }
        Loja.toast(`Olá, ${Loja.util.primeiroNome(resultado.usuario.nome)}!`);
        setTimeout(() => location.replace(destino()), 400);
    });

    /* (o aviso com a conta de demonstração foi retirado da tela; se voltar, este botão volta a funcionar) */
    document.getElementById("usar-demo")?.addEventListener("click", () => {
        formEntrar.email.value = Loja.auth.CONTA_DEMO.email;
        formEntrar.senha.value = Loja.auth.CONTA_DEMO.senha;
        formEntrar.querySelector("[type=submit]").focus();
    });

    /* ---------- cadastro ---------- */
    const formCadastro = document.getElementById("form-cadastro");
    const barraForca = formCadastro.querySelector(".forca-senha span");

    function forcaSenha(senha) {
        let pontos = 0;
        if (senha.length >= 6) pontos++;
        if (senha.length >= 10) pontos++;
        if (/[A-Z]/.test(senha) && /[a-z]/.test(senha)) pontos++;
        if (/\d/.test(senha)) pontos++;
        if (/[^A-Za-z0-9]/.test(senha)) pontos++;
        return pontos; /* 0 a 5 */
    }

    formCadastro.senha.addEventListener("input", () => {
        const p = forcaSenha(formCadastro.senha.value);
        const cores = ["#c0262d", "#c0262d", "#f5a623", "#f5a623", "#138a36", "#138a36"];
        barraForca.style.width = `${(p / 5) * 100}%`;
        barraForca.style.background = cores[p];
    });

    const regras = {
        nome: (v) => (v.trim().split(/\s+/).length < 2 ? "Digite nome e sobrenome." : ""),
        email: (v) => (!emailValido(v) ? "Digite um e-mail válido." : ""),
        cpf: (v) => (!cpfValido(v) ? "CPF inválido." : ""),
        telefone: (v) => (somenteDigitos(v).length < 10 ? "Digite o celular com DDD." : ""),
        senha: (v) => (v.length < 6 ? "A senha precisa ter pelo menos 6 caracteres." : ""),
        confirmar: (v) => (v !== formCadastro.senha.value ? "As senhas não são iguais." : "")
    };

    /* valida o campo quando a pessoa sai dele */
    Object.keys(regras).forEach((nome) => {
        formCadastro[nome].addEventListener("blur", () => {
            if (formCadastro[nome].value) erroCampo(formCadastro[nome], regras[nome](formCadastro[nome].value));
        });
    });

    formCadastro.addEventListener("submit", async (e) => {
        e.preventDefault();
        let primeiroErro = null;
        Object.keys(regras).forEach((nome) => {
            const msg = regras[nome](formCadastro[nome].value);
            erroCampo(formCadastro[nome], msg);
            if (msg && !primeiroErro) primeiroErro = formCadastro[nome];
        });
        if (!formCadastro.termos.checked) {
            Loja.toast("Aceite os termos para continuar.", "erro");
            if (!primeiroErro) primeiroErro = formCadastro.termos;
        }
        if (primeiroErro) { primeiroErro.focus(); return; }

        const botao = formCadastro.querySelector("[type=submit]");
        carregando(botao, true, "Criando conta...");
        await Loja.util.esperar(700);
        const resultado = await Loja.auth.cadastrar({
            nome: formCadastro.nome.value,
            email: formCadastro.email.value,
            cpf: formCadastro.cpf.value,
            telefone: formCadastro.telefone.value,
            senha: formCadastro.senha.value,
            novidades: formCadastro.novidades.checked
        });
        if (!resultado.ok) {
            carregando(botao, false);
            erroCampo(formCadastro[resultado.campo], resultado.mensagem);
            formCadastro[resultado.campo].focus();
            return;
        }
        Loja.toast("Conta criada! Bem-vindo à Infinity Hero.");
        setTimeout(() => location.replace(destino()), 500);
    });
})();

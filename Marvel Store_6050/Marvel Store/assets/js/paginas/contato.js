/* =====================================================================
   CONTATO — valida o formulário e "envia" (guarda no navegador)
   ===================================================================== */

(function () {
    const { erroCampo, emailValido, esperar } = Loja.util;
    const form = document.getElementById("form-contato");

    /* se a pessoa estiver logada, já preenche nome e e-mail */
    const usuario = Loja.auth.usuarioAtual();
    if (usuario) {
        form.nome.value = usuario.nome;
        form.email.value = usuario.email;
    }
    const pedido = Loja.util.param("pedido");
    if (pedido) { form.pedido.value = pedido; form.assunto.value = "Meu pedido"; }

    /* ===== herói atendente: troca conforme o assunto ===== */
    const atendente = document.getElementById("atendente");
    const fala = document.getElementById("atendente-fala");
    const foto = document.getElementById("atendente-img");
    const HEROIS = {
        "": ["homem-aranha", "Oi! Em que posso ajudar?"],
        "Dúvida sobre produto": ["doutor-estranho", "Vi 14 milhões de respostas. Pode perguntar!"],
        "Meu pedido": ["homem-de-ferro", "Deixa comigo: vou rastrear seu pedido."],
        "Troca ou devolução": ["homem-formiga", "Trocar? Tamanho é só um detalhe."],
        "Outro assunto": ["deadpool", "Pode falar, eu leio até as entrelinhas."],
        enviado: ["rocket", "Mensagem entregue! Respondemos em até 2 dias úteis."]
    };
    function chamarHeroi(chave) {
        const [heroi, texto] = HEROIS[chave] || HEROIS[""];
        atendente.classList.remove("voando", "trocando");
        foto.src = `assets/img/herois/${heroi}.webp`;
        fala.textContent = texto;
        void atendente.offsetWidth;            /* reinicia a animação de entrada */
        atendente.classList.add("trocando");
    }
    /* deixa as imagens prontas para a troca ser instantânea */
    Object.values(HEROIS).forEach(([h]) => { new Image().src = `assets/img/herois/${h}.webp`; });
    /* terminado o pulo, volta a flutuar */
    atendente.addEventListener("animationend", (e) => { if (e.animationName === "atendente-pula") atendente.classList.remove("trocando"); });
    form.assunto.addEventListener("change", () => chamarHeroi(form.assunto.value));
    if (form.assunto.value) chamarHeroi(form.assunto.value);

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const erros = {
            nome: form.nome.value.trim().length < 2 ? "Digite seu nome." : "",
            email: !emailValido(form.email.value) ? "Digite um e-mail válido." : "",
            assunto: !form.assunto.value ? "Escolha um assunto." : "",
            mensagem: form.mensagem.value.trim().length < 10 ? "Escreva pelo menos 10 caracteres." : ""
        };
        let primeiro = null;
        Object.entries(erros).forEach(([nome, msg]) => {
            erroCampo(form[nome], msg);
            if (msg && !primeiro) primeiro = form[nome];
        });
        if (primeiro) { primeiro.focus(); return; }

        const botao = form.querySelector("[type=submit]");
        botao.disabled = true;
        botao.innerHTML = `<span class="giro"></span> Enviando...`;
        /* o herói sai voando com a mensagem */
        atendente.classList.remove("trocando");
        atendente.classList.add("voando");
        await esperar(900);

        const mensagens = Loja.armazenamento.ler("mensagens", []);
        mensagens.push({
            nome: form.nome.value.trim(),
            email: form.email.value.trim(),
            assunto: form.assunto.value,
            pedido: form.pedido.value.trim(),
            mensagem: form.mensagem.value.trim(),
            enviadaEm: new Date().toISOString()
        });
        Loja.armazenamento.salvar("mensagens", mensagens);

        form.mensagem.value = "";
        form.assunto.value = "";
        form.pedido.value = "";
        botao.disabled = false;
        botao.textContent = "Enviar mensagem";
        Loja.toast("Mensagem enviada! Responderemos em até 2 dias úteis.");
        /* o Rocket aparece confirmando; depois de um tempo volta o atendente inicial */
        chamarHeroi("enviado");
        setTimeout(() => { if (!form.assunto.value) chamarHeroi(""); }, 6000);
    });
})();

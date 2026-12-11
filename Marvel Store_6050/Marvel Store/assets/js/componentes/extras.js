/* =====================================================================
   EXTRAS QUE APARECEM EM TODAS AS PÁGINAS
   - aviso de cookies (LGPD)
   - inscrição na newsletter (rodapé)
   - chat de atendimento (botão flutuante)
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.extras = (function () {
    const { esc, icone, emailValido } = Loja.util;
    const cfg = Loja.config;

    /* ===================== COOKIES (LGPD) ===================== */
    function avisoCookies() {
        if (Loja.armazenamento.ler("cookies", null)) return;
        const barra = document.createElement("div");
        barra.className = "aviso-cookies";
        barra.setAttribute("role", "dialog");
        barra.setAttribute("aria-label", "Aviso de cookies");
        barra.innerHTML = `
            <p>Usamos cookies essenciais para o carrinho e a sua conta funcionarem e, se você permitir,
            cookies de análise para melhorar a loja. Saiba mais na <a href="ajuda.html#privacidade">Política de Privacidade</a>.</p>
            <div>
                <button class="botao botao-contorno botao-pequeno" type="button" data-cookies="essenciais">Só essenciais</button>
                <button class="botao botao-escuro botao-pequeno" type="button" data-cookies="todos">Aceitar todos</button>
            </div>`;
        document.body.appendChild(barra);
        barra.addEventListener("click", (e) => {
            const escolha = e.target.closest("[data-cookies]");
            if (!escolha) return;
            Loja.armazenamento.salvar("cookies", { escolha: escolha.dataset.cookies, em: new Date().toISOString() });
            barra.remove();
        });
    }

    /* ===================== NEWSLETTER ===================== */
    function newsletter() {
        const form = document.getElementById("form-newsletter");
        if (!form) return;
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = form.email.value.trim().toLowerCase();
            if (!emailValido(email)) { Loja.toast("Digite um e-mail válido.", "erro"); form.email.focus(); return; }
            const lista = Loja.armazenamento.ler("newsletter", []);
            if (lista.includes(email)) { Loja.toast("Este e-mail já recebe nossas novidades."); return; }
            lista.push(email);
            Loja.armazenamento.salvar("newsletter", lista);
            form.reset();
            Loja.toast("Inscrição feita! Use o cupom HERO10 na primeira compra.");
        });
    }

    /* ===================== CHAT DE ATENDIMENTO ===================== */
    const RESPOSTAS = {
        prazo: () => `O prazo depende do CEP. SEDEX chega em 1 a 4 dias úteis e PAC em 3 a 10. Você pode calcular na página do produto ou no carrinho. Frete grátis (PAC) a partir de ${Loja.util.preco(Loja.FRETE_GRATIS_A_PARTIR)}!`,
        troca: () => `Você pode trocar ou devolver em até ${cfg.diasParaTroca} dias depois de receber, com a embalagem original. Veja o passo a passo em <a href="ajuda.html#trocas">Trocas e devoluções</a>.`,
        pagamento: () => `Aceitamos cartão de crédito em até 3x sem juros, Pix com ${Loja.DESCONTO_PIX}% de desconto e boleto (vence em 3 dias).`,
        pedido: () => `Para acompanhar, entre em <a href="conta.html#pedidos">Meus pedidos</a> ou use <a href="pedido.html">Acompanhar pedido</a> com o número e o e-mail da compra.`,
        atendente: () => cfg.whatsapp
            ? `Nossa equipe atende ${cfg.horario.toLowerCase()}. <a href="https://wa.me/${esc(cfg.whatsapp)}" target="_blank" rel="noopener">Abrir conversa no WhatsApp</a>.`
            : `Nossa equipe atende ${cfg.horario.toLowerCase()}. Mande sua mensagem pelo <a href="contato.html">formulário de contato</a> ou ligue ${esc(cfg.telefone)}.`,
        cupom: () => `Para a primeira compra, use o cupom <strong>HERO10</strong> (10% de desconto). Basta digitar no carrinho.`
    };

    const OPCOES = [
        ["prazo", "Prazo de entrega"],
        ["pedido", "Acompanhar pedido"],
        ["troca", "Trocas e devoluções"],
        ["pagamento", "Formas de pagamento"],
        ["cupom", "Tem cupom?"],
        ["atendente", "Falar com atendente"]
    ];

    /* entende a pergunta digitada por palavras-chave */
    function entender(texto) {
        const t = Loja.busca.normalizar(texto);
        if (/prazo|entreg|frete|chega|demora|cep/.test(t)) return "prazo";
        if (/troc|devolv|defeito|arrepend/.test(t)) return "troca";
        if (/pag|pix|boleto|cartao|parcel/.test(t)) return "pagamento";
        if (/pedido|rastre|acompanh|status|onde esta/.test(t)) return "pedido";
        if (/cupom|desconto|promoc/.test(t)) return "cupom";
        if (/atendente|humano|pessoa|telefone|whats|falar/.test(t)) return "atendente";
        return null;
    }

    function chat() {
        const botao = document.createElement("button");
        botao.className = "chat-botao";
        botao.type = "button";
        botao.setAttribute("aria-label", "Abrir atendimento");
        botao.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/></svg>`;

        const janela = document.createElement("section");
        janela.className = "chat-janela";
        janela.hidden = true;
        janela.setAttribute("aria-label", "Atendimento");
        janela.innerHTML = `
            <header class="chat-topo">
                <div><strong>Atendimento ${esc(cfg.nome)}</strong><small><span class="online"></span> Respondemos na hora</small></div>
                <button class="fechar" type="button" aria-label="Fechar atendimento">${icone("fechar")}</button>
            </header>
            <div class="chat-mensagens" aria-live="polite"></div>
            <div class="chat-opcoes">${OPCOES.map(([id, texto]) => `<button type="button" data-chat="${id}">${texto}</button>`).join("")}</div>
            <form class="chat-form">
                <label class="sr-only" for="chat-texto">Sua mensagem</label>
                <input id="chat-texto" placeholder="Digite sua dúvida..." autocomplete="off">
                <button class="botao botao-escuro botao-pequeno" type="submit">Enviar</button>
            </form>`;

        document.body.append(botao, janela);
        const mensagens = janela.querySelector(".chat-mensagens");

        function falar(html, quem) {
            const m = document.createElement("p");
            m.className = `chat-msg ${quem}`;
            m.innerHTML = html;
            mensagens.appendChild(m);
            mensagens.scrollTop = mensagens.scrollHeight;
        }

        function responder(id) {
            const digitando = document.createElement("p");
            digitando.className = "chat-msg loja digitando";
            digitando.innerHTML = "<span></span><span></span><span></span>";
            mensagens.appendChild(digitando);
            mensagens.scrollTop = mensagens.scrollHeight;
            setTimeout(() => {
                digitando.remove();
                falar(id ? RESPOSTAS[id]() : "Não entendi muito bem 😅. Escolha uma das opções abaixo ou fale com um atendente.", "loja");
            }, 650);
        }

        function abrir() {
            janela.hidden = false;
            botao.hidden = true;
            if (!mensagens.children.length) {
                const u = Loja.auth.usuarioAtual();
                falar(`Olá${u ? ", " + esc(Loja.util.primeiroNome(u.nome)) : ""}! 👋 Como posso ajudar?`, "loja");
            }
            janela.querySelector("input").focus();
        }

        function fechar() { janela.hidden = true; botao.hidden = false; botao.focus(); }

        botao.addEventListener("click", abrir);
        janela.querySelector(".fechar").addEventListener("click", fechar);
        janela.addEventListener("keydown", (e) => { if (e.key === "Escape") fechar(); });
        janela.addEventListener("click", (e) => {
            const op = e.target.closest("[data-chat]");
            if (!op) return;
            falar(esc(op.textContent), "cliente");
            responder(op.dataset.chat);
        });
        janela.querySelector(".chat-form").addEventListener("submit", (e) => {
            e.preventDefault();
            const campo = janela.querySelector("input");
            const texto = campo.value.trim();
            if (!texto) return;
            falar(esc(texto), "cliente");
            campo.value = "";
            responder(entender(texto));
        });
    }

    function iniciar() {
        avisoCookies();
        newsletter();
        /* no checkout o chat atrapalharia o botão de confirmar no celular */
        if (document.body.dataset.pagina !== "checkout") chat();
    }

    return { iniciar };
})();

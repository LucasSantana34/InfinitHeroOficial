/* =====================================================================
   UTILITÁRIOS — funções pequenas usadas no site todo
   formatar preço, ler a URL, máscaras de campos, validações e ícones.
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.util = (function () {
    const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

    /* 69.9 -> "R$ 69,90" */
    function preco(valor) {
        return moeda.format(valor || 0);
    }

    /* parcelamento em até 3x sem juros, com parcela mínima de R$ 20 */
    const MAX_PARCELAS = 3;
    const PARCELA_MINIMA = 20;
    function maxParcelas(valor) {
        return Math.max(1, Math.min(MAX_PARCELAS, Math.floor(valor / PARCELA_MINIMA)));
    }
    function textoParcelas(valor) {
        const n = maxParcelas(valor);
        return n > 1 ? `ou ${n}x de ${preco(valor / n)} sem juros` : "à vista";
    }

    /* protege textos digitados pela pessoa antes de colocar no HTML */
    function esc(texto) {
        return String(texto ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    /* lê um parâmetro da URL: produto.html?id=abc -> param("id") = "abc" */
    function param(nome) {
        return new URLSearchParams(location.search).get(nome);
    }

    /* nome de uma opção de variante (pode ser texto ou { nome, hex }) */
    function nomeOpcao(opcao) {
        return typeof opcao === "string" ? opcao : opcao.nome;
    }

    function somenteDigitos(texto) {
        return String(texto || "").replace(/\D/g, "");
    }

    /* ---------- máscaras: formatam enquanto a pessoa digita ---------- */
    const mascaras = {
        cpf: (v) => somenteDigitos(v).slice(0, 11)
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d{1,2})$/, "$1-$2"),
        telefone: (v) => {
            const d = somenteDigitos(v).slice(0, 11);
            if (d.length <= 10) return d.replace(/(\d{2})(\d)/, "($1) $2").replace(/(\d{4})(\d)/, "$1-$2");
            return d.replace(/(\d{2})(\d)/, "($1) $2").replace(/(\d{5})(\d)/, "$1-$2");
        },
        cep: (v) => somenteDigitos(v).slice(0, 8).replace(/(\d{5})(\d)/, "$1-$2"),
        cartao: (v) => somenteDigitos(v).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 "),
        validade: (v) => somenteDigitos(v).slice(0, 4).replace(/(\d{2})(\d)/, "$1/$2"),
        cvv: (v) => somenteDigitos(v).slice(0, 4)
    };

    /* liga as máscaras em todo campo que tiver data-mascara="cpf" (etc.) */
    function aplicarMascaras(raiz) {
        (raiz || document).querySelectorAll("[data-mascara]").forEach((campo) => {
            const fn = mascaras[campo.dataset.mascara];
            if (!fn || campo.dataset.mascaraLigada) return;
            campo.dataset.mascaraLigada = "1";
            campo.addEventListener("input", () => { campo.value = fn(campo.value); });
        });
    }

    /* ---------- validações ---------- */
    function emailValido(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email).trim());
    }

    function cpfValido(cpf) {
        const d = somenteDigitos(cpf);
        if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false;
        for (let t = 9; t < 11; t++) {
            let soma = 0;
            for (let i = 0; i < t; i++) soma += Number(d[i]) * (t + 1 - i);
            const digito = ((soma * 10) % 11) % 10;
            if (digito !== Number(d[t])) return false;
        }
        return true;
    }

    /* algoritmo de Luhn: confere se o número do cartão "faz sentido" */
    function cartaoValido(numero) {
        const d = somenteDigitos(numero);
        if (d.length < 13) return false;
        let soma = 0;
        for (let i = 0; i < d.length; i++) {
            let n = Number(d[d.length - 1 - i]);
            if (i % 2 === 1) { n *= 2; if (n > 9) n -= 9; }
            soma += n;
        }
        return soma % 10 === 0;
    }

    function bandeira(numero) {
        const d = somenteDigitos(numero);
        if (/^4/.test(d)) return "Visa";
        if (/^(5[1-5]|2[2-7])/.test(d)) return "Mastercard";
        if (/^3[47]/.test(d)) return "Amex";
        if (/^(4011|4312|4389|4514|4576|5041|5066|5067|509|6277|6362|6363|650|6516|6550)/.test(d)) return "Elo";
        return "Cartão";
    }

    function validadeValida(texto) {
        const [mm, aa] = String(texto).split("/").map(Number);
        if (!mm || !aa || mm < 1 || mm > 12) return false;
        const agora = new Date();
        const fimDoMes = new Date(2000 + aa, mm, 0, 23, 59, 59);
        return fimDoMes >= agora;
    }

    /* marca/desmarca um campo como inválido, mostrando a mensagem embaixo */
    function erroCampo(input, mensagem) {
        const campo = input.closest(".campo");
        if (!campo) return;
        let aviso = campo.querySelector(".erro-campo");
        if (!aviso) {
            aviso = document.createElement("small");
            aviso.className = "erro-campo";
            campo.appendChild(aviso);
        }
        campo.classList.toggle("invalido", Boolean(mensagem));
        aviso.textContent = mensagem || "";
        input.setAttribute("aria-invalid", mensagem ? "true" : "false");
    }

    function dataHora(iso) {
        return new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
    }

    function data(iso) {
        return new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
    }

    /* "Ana Souza" -> "Ana" */
    function primeiroNome(nome) {
        return String(nome || "").trim().split(/\s+/)[0];
    }

    function esperar(ms) {
        return new Promise((resolver) => setTimeout(resolver, ms));
    }

    /* ---------- ícones (SVG em linha, herdam a cor do texto) ---------- */
    const ICONES = {
        carrinho: '<path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20.5" r="1.3"/><circle cx="17" cy="20.5" r="1.3"/>',
        usuario: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
        busca: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
        menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
        fechar: '<path d="M6 6l12 12M18 6 6 18"/>',
        lixo: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
        ok: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
        alerta: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17.5v.01"/>',
        info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
        caminhao: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
        carteira: '<path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l13-3v3M16 13.5h2"/>',
        escudo: '<path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6zM8.5 12l2.5 2.5 4.5-5"/>',
        porcentagem: '<path d="M19 5L5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
        esquerda: '<path d="m15 5-7 7 7 7"/>',
        direita: '<path d="m9 5 7 7-7 7"/>',
        sacola: '<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
        pacote: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
        cartao: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
        pix: '<path d="m12 3 4 4-4 4-4-4zM12 13l4 4-4 4-4-4zM3 12l4-4 4 4-4 4zM13 12l4-4 4 4-4 4z"/>',
        boleto: '<path d="M4 5v14M7 5v14M10 5v14M12 5v14M15 5v14M17 5v14M20 5v14"/>',
        sair: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
        loja: '<path d="M4 9h16l-1-5H5zM5 9v11h14V9M9 20v-6h6v6"/>',
        mapa: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
        relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        copiar: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'
    };

    function icone(nome, classe) {
        return `<svg class="icone ${classe || ""}" viewBox="0 0 24 24" aria-hidden="true">${ICONES[nome] || ""}</svg>`;
    }

    return {
        preco, maxParcelas, textoParcelas, esc, param, nomeOpcao, somenteDigitos,
        mascaras, aplicarMascaras, emailValido, cpfValido, cartaoValido, bandeira, validadeValida,
        erroCampo, dataHora, data, primeiroNome, esperar, icone
    };
})();

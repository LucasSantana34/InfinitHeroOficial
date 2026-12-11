/* =====================================================================
   CONFIGURAÇÃO DA LOJA
   Dados de contato e regras gerais. Troque aqui e muda no site todo
   (rodapé, contato, chat, páginas de ajuda).
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.config = {
    nome: "Infinity Hero",
    email: "atendimento@infinityhero.test",      /* e-mail fictício (.test não existe) */
    telefone: "0800 000 0000",                  /* SAC fictício */
    whatsapp: "",                               /* ex.: "5511999999999". Vazio = o chat não mostra o botão do WhatsApp */
    horario: "Segunda a sexta, 9h às 18h",
    endereco: "Av. dos Heróis, 1000 · Centro · São Paulo/SP",
    cnpj: "00.000.000/0001-00 (fictício)",
    diasParaTroca: 7,
    /* redes sociais do rodapé (troque pelos endereços da loja; vazio = o ícone não aparece) */
    redes: {
        instagram: "https://www.instagram.com/marvel/",
        facebook: "https://www.facebook.com/Marvel",
        tiktok: "https://www.tiktok.com/@marvel",
        twitter: "https://x.com/Marvel"
    }
};

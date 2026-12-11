/* =====================================================================
   ARMAZENAMENTO — guarda dados no navegador (localStorage)
   Carrinho, contas, sessão e pedidos ficam salvos aqui, então continuam
   lá mesmo depois de fechar a página. É uma "base de dados" de mentirinha,
   só deste navegador: perfeita para demonstração, nunca para dados reais.
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.armazenamento = (function () {
    const PREFIXO = "marvelstore:";
    const memoria = {}; /* plano B se o navegador bloquear o localStorage (aba anônima, por exemplo) */

    function ler(chave, padrao) {
        try {
            const bruto = localStorage.getItem(PREFIXO + chave);
            return bruto === null ? padrao : JSON.parse(bruto);
        } catch (e) {
            return chave in memoria ? memoria[chave] : padrao;
        }
    }

    function salvar(chave, valor) {
        memoria[chave] = valor;
        try {
            localStorage.setItem(PREFIXO + chave, JSON.stringify(valor));
        } catch (e) {
            /* sem localStorage: fica só na memória enquanto a página estiver aberta */
        }
    }

    function remover(chave) {
        delete memoria[chave];
        try { localStorage.removeItem(PREFIXO + chave); } catch (e) { /* ignora */ }
    }

    /* avisa quando outra aba mudou alguma coisa (ex.: carrinho aberto em duas abas) */
    function aoMudarEmOutraAba(chave, funcao) {
        window.addEventListener("storage", (evento) => {
            if (evento.key === PREFIXO + chave) funcao();
        });
    }

    return { ler, salvar, remover, aoMudarEmOutraAba };
})();

/* =====================================================================
   FAVORITOS e VISTOS RECENTEMENTE
   Favoritos ficam separados por conta (ou "visitante" sem login).
   Toda mudança nos favoritos dispara o evento "favoritos:mudou".
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.favoritos = (function () {
    function chave() {
        const u = Loja.auth.usuarioAtual();
        return "favoritos:" + (u ? u.id : "visitante");
    }

    function lista() {
        /* só ids de produtos que ainda existem no catálogo */
        return Loja.armazenamento.ler(chave(), []).filter((id) => Loja.buscarProduto(id));
    }

    function tem(id) {
        return lista().includes(id);
    }

    /* liga/desliga; devolve true se ficou favoritado */
    function alternar(id) {
        const atual = lista();
        const ficou = !atual.includes(id);
        Loja.armazenamento.salvar(chave(), ficou ? [id, ...atual] : atual.filter((x) => x !== id));
        window.dispatchEvent(new CustomEvent("favoritos:mudou", { detail: { id, ficou } }));
        return ficou;
    }

    /* ao entrar na conta, junta os favoritos de visitante com os da conta */
    window.addEventListener("auth:mudou", () => {
        const u = Loja.auth.usuarioAtual();
        if (u) {
            const visitante = Loja.armazenamento.ler("favoritos:visitante", []);
            if (visitante.length) {
                const juntos = Array.from(new Set([...visitante, ...Loja.armazenamento.ler(chave(), [])]));
                Loja.armazenamento.salvar(chave(), juntos);
                Loja.armazenamento.remover("favoritos:visitante");
            }
        }
        window.dispatchEvent(new CustomEvent("favoritos:mudou"));
    });

    return { lista, tem, alternar };
})();

Loja.vistos = (function () {
    const CHAVE = "vistos";
    const MAXIMO = 12;

    function registrar(id) {
        const atual = Loja.armazenamento.ler(CHAVE, []).filter((x) => x !== id);
        Loja.armazenamento.salvar(CHAVE, [id, ...atual].slice(0, MAXIMO));
    }

    /* produtos vistos, do mais recente para o mais antigo (menos o "exceto") */
    function produtos(exceto) {
        return Loja.armazenamento.ler(CHAVE, [])
            .filter((id) => id !== exceto)
            .map(Loja.buscarProduto)
            .filter(Boolean);
    }

    return { registrar, produtos };
})();

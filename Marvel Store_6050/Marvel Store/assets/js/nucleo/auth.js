/* =====================================================================
   CONTAS — cadastro, login, sessão e dados do cliente
   ATENÇÃO: é uma simulação feita só no navegador (localStorage).
   A senha é guardada como "hash" para não ficar legível, mas isto NÃO é
   seguro de verdade: um site real faz cadastro e login no servidor.
   Toda mudança dispara o evento "auth:mudou".
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.auth = (function () {
    const CHAVE_USUARIOS = "usuarios";
    const CHAVE_SESSAO = "sessao";

    /* conta pronta para testar sem precisar se cadastrar */
    const CONTA_DEMO = {
        nome: "Peter Parker",
        email: "demo@infinityhero.test",
        senha: "hero123",
        cpf: "529.982.247-25",
        telefone: "(11) 98765-4321"
    };

    function avisar() {
        window.dispatchEvent(new CustomEvent("auth:mudou"));
    }

    /* transforma a senha num código (SHA-256). Sem crypto.subtle, usa um código simples. */
    async function hash(texto) {
        const entrada = "marvel-store::" + texto;
        if (window.crypto && crypto.subtle && window.TextEncoder) {
            const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(entrada));
            return Array.from(new Uint8Array(bytes)).map((b) => b.toString(16).padStart(2, "0")).join("");
        }
        let h = 5381;
        for (let i = 0; i < entrada.length; i++) h = ((h << 5) + h + entrada.charCodeAt(i)) | 0;
        return "simples-" + (h >>> 0).toString(16);
    }

    function novoId(prefixo) {
        return prefixo + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    }

    /* contas antigas tinham um "endereco" só; agora é uma lista "enderecos" */
    function migrar(u) {
        if (!u.enderecos) {
            u.enderecos = u.endereco ? [{ ...u.endereco, id: novoId("e-"), apelido: "Casa", principal: true }] : [];
            delete u.endereco;
        }
        return u;
    }

    function usuarios() {
        return Loja.armazenamento.ler(CHAVE_USUARIOS, []).map(migrar);
    }

    function salvarUsuarios(lista) {
        Loja.armazenamento.salvar(CHAVE_USUARIOS, lista);
    }

    function normalizarEmail(email) {
        return String(email || "").trim().toLowerCase();
    }

    /* tira a senha antes de entregar os dados para a tela */
    function semSenha(u) {
        if (!u) return null;
        const { senhaHash, ...resto } = u;
        return resto;
    }

    function usuarioAtual() {
        const sessao = Loja.armazenamento.ler(CHAVE_SESSAO, null);
        if (!sessao) return null;
        return semSenha(usuarios().find((u) => u.id === sessao.usuarioId));
    }

    async function garantirContaDemo() {
        const lista = usuarios();
        if (lista.some((u) => u.email === CONTA_DEMO.email)) return;
        lista.push({
            id: "u-demo",
            nome: CONTA_DEMO.nome,
            email: CONTA_DEMO.email,
            cpf: CONTA_DEMO.cpf,
            telefone: CONTA_DEMO.telefone,
            senhaHash: await hash(CONTA_DEMO.senha),
            enderecos: [{
                id: "e-demo", apelido: "Casa", principal: true,
                cep: "01310-100", rua: "Avenida Paulista", numero: "1000", complemento: "Apto 20",
                bairro: "Bela Vista", cidade: "São Paulo", uf: "SP"
            }],
            criadoEm: new Date().toISOString()
        });
        salvarUsuarios(lista);
    }

    /* dados: { nome, email, cpf, telefone, senha } -> { ok, mensagem } */
    async function cadastrar(dados) {
        const email = normalizarEmail(dados.email);
        const lista = usuarios();
        if (lista.some((u) => u.email === email)) {
            return { ok: false, campo: "email", mensagem: "Já existe uma conta com este e-mail." };
        }
        const cpf = Loja.util.somenteDigitos(dados.cpf);
        if (lista.some((u) => Loja.util.somenteDigitos(u.cpf) === cpf)) {
            return { ok: false, campo: "cpf", mensagem: "Este CPF já está cadastrado." };
        }
        const usuario = {
            id: novoId("u-"),
            nome: dados.nome.trim(),
            email,
            cpf: dados.cpf,
            telefone: dados.telefone,
            senhaHash: await hash(dados.senha),
            enderecos: [],
            novidades: Boolean(dados.novidades),
            criadoEm: new Date().toISOString()
        };
        lista.push(usuario);
        salvarUsuarios(lista);
        Loja.armazenamento.salvar(CHAVE_SESSAO, { usuarioId: usuario.id, desde: new Date().toISOString() });
        avisar();
        return { ok: true, usuario: semSenha(usuario) };
    }

    async function entrar(email, senha) {
        await garantirContaDemo();
        const usuario = usuarios().find((u) => u.email === normalizarEmail(email));
        if (!usuario || usuario.senhaHash !== (await hash(senha))) {
            return { ok: false, mensagem: "E-mail ou senha incorretos." };
        }
        Loja.armazenamento.salvar(CHAVE_SESSAO, { usuarioId: usuario.id, desde: new Date().toISOString() });
        avisar();
        return { ok: true, usuario: semSenha(usuario) };
    }

    function sair() {
        Loja.armazenamento.remover(CHAVE_SESSAO);
        avisar();
    }

    /* muda algo na conta de quem está logado: mudar(usuario) altera o objeto */
    function alterarConta(mudar) {
        const atual = usuarioAtual();
        if (!atual) return null;
        const lista = usuarios();
        const usuario = lista.find((u) => u.id === atual.id);
        mudar(usuario);
        salvarUsuarios(lista);
        avisar();
        return semSenha(usuario);
    }

    /* atualiza nome e/ou telefone */
    function atualizar(campos) {
        return alterarConta((u) => {
            ["nome", "telefone"].forEach((c) => { if (c in campos) u[c] = campos[c]; });
        });
    }

    /* ---------- endereços (vários por conta, um é o principal) ---------- */
    function enderecoPrincipal(usuario) {
        const lista = (usuario && usuario.enderecos) || [];
        return lista.find((e) => e.principal) || lista[0] || null;
    }

    /* inclui (sem id) ou altera (com id) um endereço */
    function salvarEndereco(endereco) {
        let salvo = null;
        alterarConta((u) => {
            if (endereco.id) {
                const i = u.enderecos.findIndex((e) => e.id === endereco.id);
                if (i >= 0) u.enderecos[i] = { ...u.enderecos[i], ...endereco };
                salvo = u.enderecos[i];
            } else {
                salvo = { ...endereco, id: novoId("e-"), principal: u.enderecos.length === 0 };
                u.enderecos.push(salvo);
            }
            if (endereco.principal) u.enderecos.forEach((e) => { e.principal = e.id === salvo.id; });
        });
        return salvo;
    }

    function removerEndereco(id) {
        return alterarConta((u) => {
            const eraPrincipal = (u.enderecos.find((e) => e.id === id) || {}).principal;
            u.enderecos = u.enderecos.filter((e) => e.id !== id);
            if (eraPrincipal && u.enderecos[0]) u.enderecos[0].principal = true;
        });
    }

    function definirPrincipal(id) {
        return alterarConta((u) => { u.enderecos.forEach((e) => { e.principal = e.id === id; }); });
    }

    /* ---------- esqueci minha senha (código "enviado por e-mail") ---------- */
    const CHAVE_RECUPERACAO = "recuperacao";

    /* devolve o código só na demonstração (num site real ele iria por e-mail) */
    function pedirCodigo(email) {
        const alvo = normalizarEmail(email);
        const existe = usuarios().some((u) => u.email === alvo);
        if (!existe) return { ok: true, codigo: null };
        const codigo = String(Math.floor(100000 + Math.random() * 900000));
        Loja.armazenamento.salvar(CHAVE_RECUPERACAO, { email: alvo, codigo, expira: Date.now() + 15 * 60000 });
        return { ok: true, codigo };
    }

    async function redefinirSenha(email, codigo, novaSenha) {
        const pedido = Loja.armazenamento.ler(CHAVE_RECUPERACAO, null);
        if (!pedido || pedido.email !== normalizarEmail(email) || pedido.codigo !== String(codigo).trim()) {
            return { ok: false, campo: "codigo", mensagem: "Código incorreto." };
        }
        if (Date.now() > pedido.expira) return { ok: false, campo: "codigo", mensagem: "Código expirado. Peça outro." };
        const lista = usuarios();
        const usuario = lista.find((u) => u.email === pedido.email);
        usuario.senhaHash = await hash(novaSenha);
        salvarUsuarios(lista);
        Loja.armazenamento.remover(CHAVE_RECUPERACAO);
        Loja.armazenamento.salvar(CHAVE_SESSAO, { usuarioId: usuario.id, desde: new Date().toISOString() });
        avisar();
        return { ok: true, usuario: semSenha(usuario) };
    }

    async function trocarSenha(senhaAtual, novaSenha) {
        const atual = usuarioAtual();
        if (!atual) return { ok: false, mensagem: "Entre na sua conta." };
        const lista = usuarios();
        const usuario = lista.find((u) => u.id === atual.id);
        if (usuario.senhaHash !== (await hash(senhaAtual))) return { ok: false, mensagem: "Senha atual incorreta." };
        usuario.senhaHash = await hash(novaSenha);
        salvarUsuarios(lista);
        return { ok: true, mensagem: "Senha alterada." };
    }

    /* manda para o login quem não entrou, e volta para esta página depois */
    function exigirLogin() {
        if (usuarioAtual()) return true;
        const voltar = location.pathname.split("/").pop() + location.search;
        location.replace("entrar.html?voltar=" + encodeURIComponent(voltar));
        return false;
    }

    Loja.armazenamento.aoMudarEmOutraAba(CHAVE_SESSAO, avisar);
    garantirContaDemo();

    return {
        usuarioAtual, cadastrar, entrar, sair, atualizar, trocarSenha, exigirLogin,
        enderecoPrincipal, salvarEndereco, removerEndereco, definirPrincipal,
        pedirCodigo, redefinirSenha, CONTA_DEMO
    };
})();

/* =====================================================================
   PÁGINA DO PRODUTO — galeria, variantes, quantidade, frete e "comprar"
   ===================================================================== */

(function () {
    const { esc, preco, textoParcelas, icone, nomeOpcao, param } = Loja.util;
    const raiz = document.getElementById("produto-pagina");
    const produto = Loja.buscarProduto(param("id"));

    if (!produto) {
        raiz.innerHTML = `
            <div class="vazio">
                ${icone("alerta")}
                <h2>Produto não encontrado</h2>
                <p>O link pode estar errado ou o produto saiu do catálogo.</p>
                <a class="botao botao-escuro" href="catalogo.html">Ver todos os produtos</a>
            </div>`;
        return;
    }

    document.title = `${produto.nome} | Infinity Hero`;
    document.body.dataset.pagina = produto.categoria;
    document.querySelectorAll(".menu a").forEach((a) => {
        a.classList.toggle("ativo", a.getAttribute("href") === `catalogo.html?categoria=${produto.categoria}`);
    });

    const categoria = Loja.buscarCategoria(produto.categoria);
    const esgotado = produto.estoque <= 0;
    const limite = Math.min(10, produto.estoque);
    let qtd = 1;

    /* ---------- HTML ---------- */
    function htmlGaleria() {
        if (!Loja.ui.temFoto(produto)) {
            return `<div class="galeria-principal">${Loja.ui.etiquetas(produto)}${Loja.ui.capa(produto)}</div>`;
        }
        const miniaturas = produto.imagens.length > 1
            ? `<div class="miniaturas">${produto.imagens.map((src, i) => `
                <button type="button" data-foto="${i}" aria-label="Ver foto ${i + 1}" aria-current="${i === 0}">
                    <img src="${esc(src)}" alt="">
                </button>`).join("")}</div>`
            : "";
        return `
            <div class="galeria-principal com-zoom" id="galeria-principal">
                ${Loja.ui.etiquetas(produto)}
                <img id="foto-principal" src="${esc(produto.imagens[0])}" alt="${esc(produto.nome)}" data-indice="0">
                <button type="button" class="botao-ampliar" id="ampliar" aria-label="Ver foto em tela cheia">${icone("busca")} Ampliar</button>
            </div>
            ${miniaturas}`;
    }

    function htmlVariantes() {
        if (!produto.variantes) return "";
        const v = produto.variantes;
        return `
            <fieldset class="variantes" id="variantes">
                <legend>${esc(v.rotulo)}: <span id="variante-escolhida">escolha uma opção</span></legend>
                <div class="variantes-opcoes">
                    ${v.opcoes.map((op) => `
                        <label class="variante-opcao">
                            <input type="radio" name="variante" value="${esc(nomeOpcao(op))}">
                            <span>${op.hex ? `<i style="background:${esc(op.hex)}"></i>` : ""}${esc(nomeOpcao(op))}</span>
                        </label>`).join("")}
                </div>
                <p class="erro-variante" id="erro-variante" hidden>Escolha ${esc(v.rotulo.toLowerCase())} antes de continuar.</p>
            </fieldset>`;
    }

    function htmlEstoque() {
        if (esgotado) return `<p class="estoque zero">Esgotado no momento</p>`;
        if (produto.estoque <= 10) return `<p class="estoque pouco">Restam só ${produto.estoque} unidades</p>`;
        return `<p class="estoque">Em estoque</p>`;
    }

    /* produto esgotado: formulário "avise-me quando chegar" */
    function htmlAviseMe() {
        const u = Loja.auth.usuarioAtual();
        const jaPediu = Loja.armazenamento.ler("aviseMe", []).some((a) => a.produtoId === produto.id && (!u || a.email === u.email));
        return `
            <form class="avise-me cartao" id="avise-me" novalidate>
                <h2>${icone("relogio")} Avise-me quando chegar</h2>
                <p class="texto-apoio">Deixe seu e-mail e avisamos assim que o produto voltar ao estoque.</p>
                <div class="linha-form">
                    <label class="sr-only" for="avise-email">Seu e-mail</label>
                    <input id="avise-email" name="email" type="email" placeholder="seu@email.com" value="${esc(u ? u.email : "")}">
                    <button class="botao botao-escuro botao-pequeno" type="submit">Avise-me</button>
                </div>
                <p class="mensagem ok" ${jaPediu ? "" : "hidden"}>Pronto! Você será avisado por e-mail.</p>
            </form>`;
    }

    const desconto = Loja.ui.percentualDesconto(produto);

    raiz.innerHTML = `
        <nav aria-label="Você está em">
            <ol class="trilha">
                <li><a href="index.html">Início</a></li>
                <li><a href="catalogo.html?categoria=${produto.categoria}">${esc(categoria.nome)}</a></li>
                <li aria-current="page">${esc(produto.nome)}</li>
            </ol>
        </nav>

        <div class="produto-detalhe">
            <div class="galeria">${htmlGaleria()}</div>

            <div class="info">
                <div>
                    <a class="info-cat" href="catalogo.html?categoria=${produto.categoria}">${esc(categoria.nome)}</a>
                    <div class="titulo-linha">
                        <h1>${esc(produto.nome)}</h1>
                        ${Loja.ui.botaoFavorito(produto, "favoritar-grande")}
                    </div>
                    <a href="#avaliacoes" class="link-estrelas">${Loja.ui.estrelas(produto)}</a>
                </div>

                <div class="info-precos">${produto.preco === 0 ? `
                    <div class="preco preco-gratis">Gratuito</div>
                    <p class="texto-apoio">Jogo grátis para baixar — não tem custo.</p>` : `
                    ${produto.precoAntigo ? `<span class="preco-antigo">${preco(produto.precoAntigo)}</span>` : ""}
                    ${desconto ? `<span class="economia">Economize ${preco(produto.precoAntigo - produto.preco)} (${desconto}%)</span>` : ""}
                    <div class="preco">${preco(produto.preco)}</div>
                    <p class="texto-apoio">${textoParcelas(produto.preco)} · ${preco(produto.preco * (1 - Loja.DESCONTO_PIX / 100))} no Pix (${Loja.DESCONTO_PIX}% off)</p>`}
                </div>

                ${htmlEstoque()}
                ${htmlVariantes()}

                ${esgotado ? htmlAviseMe() : `
                <div class="comprar-linha">
                    ${Loja.ui.quantidade(1, limite)}
                    <button class="botao botao-escuro" id="adicionar">${icone("carrinho")} Adicionar ao carrinho</button>
                    <button class="botao botao-principal" id="comprar-agora">Comprar agora</button>
                </div>`}

                <div class="calc-frete">
                    <h2>${icone("caminhao")} Calcular frete e prazo</h2>
                    <form id="form-frete">
                        <label class="sr-only" for="cep-produto">CEP</label>
                        <input id="cep-produto" data-mascara="cep" inputmode="numeric" placeholder="00000-000" value="${esc(Loja.carrinho.cep())}">
                        <button class="botao botao-contorno botao-pequeno" type="submit">Calcular</button>
                    </form>
                    <ul class="opcoes-frete" id="opcoes-frete"></ul>
                </div>

                <ul class="vantagens">
                    <li>${icone("escudo")} Compra segura e dados protegidos</li>
                    <li>${icone("pacote")} Troca grátis em até ${Loja.config.diasParaTroca} dias · <a href="ajuda.html#trocas">como funciona</a></li>
                    <li>${icone("carteira")} Parcele em até 3x sem juros</li>
                </ul>
            </div>
        </div>

        <section class="descricao-produto cartao">
            <div>
                <h2>Sobre o produto</h2>
                <p>${esc(produto.descricao)}</p>
            </div>
            <div>
                <h2>Ficha técnica</h2>
                <table class="ficha">
                    <tbody>${(produto.detalhes || []).map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody>
                </table>
            </div>
        </section>

        <section class="cartao avaliacoes" id="avaliacoes" aria-labelledby="titulo-avaliacoes"></section>`;

    Loja.util.aplicarMascaras(raiz);
    Loja.vistos.registrar(produto.id);

    /* ---------- galeria: trocar foto ---------- */
    function mostrarFoto(i) {
        const foto = document.getElementById("foto-principal");
        foto.src = produto.imagens[i];
        foto.dataset.indice = i;
        raiz.querySelectorAll("[data-foto]").forEach((b) => b.setAttribute("aria-current", Number(b.dataset.foto) === i));
    }
    raiz.addEventListener("click", (e) => {
        const mini = e.target.closest("[data-foto]");
        if (mini) mostrarFoto(Number(mini.dataset.foto));
    });

    /* ---------- zoom: a foto aumenta seguindo o mouse ---------- */
    const galeria = document.getElementById("galeria-principal");
    if (galeria && galeria.classList.contains("com-zoom")) {
        const foto = document.getElementById("foto-principal");
        galeria.addEventListener("mousemove", (e) => {
            const r = galeria.getBoundingClientRect();
            foto.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
            galeria.classList.add("ampliando");
        });
        galeria.addEventListener("mouseleave", () => galeria.classList.remove("ampliando"));
        galeria.addEventListener("click", (e) => { if (!e.target.closest(".etiquetas")) abrirTelaCheia(); });
    }

    /* ---------- tela cheia (lightbox) com setas ---------- */
    function abrirTelaCheia() {
        let i = Number(document.getElementById("foto-principal").dataset.indice) || 0;
        const total = produto.imagens.length;
        const caixa = document.createElement("div");
        caixa.className = "tela-cheia";
        caixa.setAttribute("role", "dialog");
        caixa.setAttribute("aria-modal", "true");
        caixa.setAttribute("aria-label", `Fotos de ${produto.nome}`);
        caixa.innerHTML = `
            <button type="button" class="fechar" data-tc="fechar" aria-label="Fechar">${icone("fechar")}</button>
            ${total > 1 ? `<button type="button" class="tc-seta esq" data-tc="-1" aria-label="Foto anterior">${icone("esquerda")}</button>` : ""}
            <img src="" alt="${esc(produto.nome)}">
            ${total > 1 ? `<button type="button" class="tc-seta dir" data-tc="1" aria-label="Próxima foto">${icone("direita")}</button>` : ""}
            <p class="tc-contador"></p>`;
        const img = caixa.querySelector("img");
        const contador = caixa.querySelector(".tc-contador");
        const mostrar = () => { img.src = produto.imagens[i]; contador.textContent = `${i + 1} / ${total}`; };
        const fechar = () => { caixa.remove(); document.body.classList.remove("painel-aberto"); document.removeEventListener("keydown", teclas); document.getElementById("ampliar").focus(); };
        const mover = (d) => { i = (i + d + total) % total; mostrar(); };
        function teclas(e) {
            if (e.key === "Escape") fechar();
            if (e.key === "ArrowRight") mover(1);
            if (e.key === "ArrowLeft") mover(-1);
        }
        caixa.addEventListener("click", (e) => {
            const b = e.target.closest("[data-tc]");
            if (b) { b.dataset.tc === "fechar" ? fechar() : mover(Number(b.dataset.tc)); return; }
            if (e.target === caixa) fechar();
        });
        document.addEventListener("keydown", teclas);
        document.body.appendChild(caixa);
        document.body.classList.add("painel-aberto");
        mostrar();
        caixa.querySelector(".fechar").focus();
    }

    /* ---------- avise-me ---------- */
    const formAviso = document.getElementById("avise-me");
    if (formAviso) {
        if (location.hash === "#avise-me") setTimeout(() => formAviso.email.focus(), 300);
        formAviso.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = formAviso.email.value.trim().toLowerCase();
            if (!Loja.util.emailValido(email)) { Loja.toast("Digite um e-mail válido.", "erro"); return; }
            const lista = Loja.armazenamento.ler("aviseMe", []).filter((a) => !(a.produtoId === produto.id && a.email === email));
            lista.push({ produtoId: produto.id, email, em: new Date().toISOString() });
            Loja.armazenamento.salvar("aviseMe", lista);
            formAviso.querySelector(".mensagem").hidden = false;
            Loja.toast("Combinado! Avisaremos quando chegar.");
        });
    }

    /* ---------- avaliações ---------- */
    let notaEscolhida = 0;
    function renderAvaliacoes() {
        const r = Loja.avaliacoes.resumo(produto);
        const lista = Loja.avaliacoes.lista(produto);
        const usuario = Loja.auth.usuarioAtual();
        const minha = Loja.avaliacoes.minha(produto.id);
        const maior = Math.max(1, ...Object.values(r.distribuicao));

        const formulario = usuario ? `
            <form class="form-avaliacao" id="form-avaliacao" novalidate>
                <h3>${minha ? "Editar sua avaliação" : "Escreva sua avaliação"}</h3>
                <div class="escolher-nota" role="radiogroup" aria-label="Sua nota">
                    ${[1, 2, 3, 4, 5].map((n) => `<button type="button" role="radio" data-nota="${n}" aria-checked="false" aria-label="${n} estrela${n > 1 ? "s" : ""}">★</button>`).join("")}
                    <span class="texto-apoio" id="nota-texto">Toque nas estrelas</span>
                </div>
                <label class="campo"><span>Título</span><input name="titulo" maxlength="60" value="${esc(minha ? minha.titulo : "")}" placeholder="Resuma em poucas palavras"></label>
                <label class="campo"><span>Comentário</span><textarea name="texto" rows="4" maxlength="600" placeholder="O que você achou do produto?">${esc(minha ? minha.texto : "")}</textarea></label>
                <button class="botao botao-escuro" type="submit">Publicar avaliação</button>
            </form>`
            : `<p class="caixa-aviso info">Para avaliar, <a href="entrar.html?voltar=${encodeURIComponent("produto.html?id=" + produto.id)}">entre na sua conta</a>.</p>`;

        document.getElementById("avaliacoes").innerHTML = `
            <h2 id="titulo-avaliacoes">Avaliações de clientes</h2>
            <div class="avaliacoes-grade">
                <div class="avaliacoes-resumo">
                    <p class="nota-grande">${r.nota.toFixed(1).replace(".", ",")}</p>
                    <span class="estrelas-barra" style="--nota:${r.nota}" aria-hidden="true"></span>
                    <p class="texto-apoio">${r.total} avaliações</p>
                    <ul class="barras-notas">
                        ${[5, 4, 3, 2, 1].map((n) => `
                            <li><span>${n}★</span><span class="barra"><i style="width:${((r.distribuicao[n] || 0) / maior) * 100}%"></i></span><span>${r.distribuicao[n] || 0}</span></li>`).join("")}
                    </ul>
                    ${formulario}
                </div>
                <ul class="lista-avaliacoes">
                    ${lista.map((a) => `
                        <li>
                            <div class="avaliacao-topo">
                                <span class="estrelas-barra" style="--nota:${a.nota}" aria-label="Nota ${a.nota} de 5"></span>
                                <strong>${esc(a.titulo || "Sem título")}</strong>
                            </div>
                            <p>${esc(a.texto)}</p>
                            <p class="texto-apoio">${esc(a.nome)} · ${Loja.util.data(a.data)}${a.compraVerificada ? ` · <span class="verificada">✓ Compra verificada</span>` : ""}</p>
                        </li>`).join("")}
                </ul>
            </div>
            <p class="texto-apoio nota-exemplos">Os comentários que vêm com a loja são exemplos de demonstração; os escritos aqui ficam salvos neste navegador.</p>`;

        notaEscolhida = minha ? minha.nota : 0;
        pintarEstrelas();
    }

    function pintarEstrelas() {
        const textos = ["Toque nas estrelas", "Ruim", "Regular", "Bom", "Muito bom", "Excelente"];
        document.querySelectorAll("[data-nota]").forEach((b) => {
            b.classList.toggle("ativa", Number(b.dataset.nota) <= notaEscolhida);
            b.setAttribute("aria-checked", Number(b.dataset.nota) === notaEscolhida);
        });
        const t = document.getElementById("nota-texto");
        if (t) t.textContent = textos[notaEscolhida];
    }

    const caixaAvaliacoes = document.getElementById("avaliacoes");
    caixaAvaliacoes.addEventListener("click", (e) => {
        const estrela = e.target.closest("[data-nota]");
        if (estrela) { notaEscolhida = Number(estrela.dataset.nota); pintarEstrelas(); }
    });
    caixaAvaliacoes.addEventListener("submit", (e) => {
        e.preventDefault();
        const form = e.target;
        if (!notaEscolhida) { Loja.toast("Escolha de 1 a 5 estrelas.", "erro"); return; }
        if (form.texto.value.trim().length < 10) { Loja.util.erroCampo(form.texto, "Escreva pelo menos 10 caracteres."); return; }
        const r = Loja.avaliacoes.salvar(produto.id, notaEscolhida, form.titulo.value, form.texto.value);
        Loja.toast(r.mensagem, r.ok ? "ok" : "erro");
        if (r.ok) {
            renderAvaliacoes();
            raiz.querySelector(".link-estrelas").innerHTML = Loja.ui.estrelas(produto);
        }
    });
    renderAvaliacoes();
    if (location.hash === "#avaliar") setTimeout(() => caixaAvaliacoes.scrollIntoView({ behavior: "smooth" }), 200);

    /* ---------- variantes ---------- */
    const caixaVariantes = document.getElementById("variantes");
    function varianteEscolhida() {
        const marcada = raiz.querySelector('[name="variante"]:checked');
        return marcada ? marcada.value : null;
    }
    if (caixaVariantes) {
        caixaVariantes.addEventListener("change", () => {
            document.getElementById("variante-escolhida").textContent = varianteEscolhida();
            caixaVariantes.classList.remove("invalido");
            document.getElementById("erro-variante").hidden = true;
        });
        /* se só existe uma opção, já deixa marcada */
        if (produto.variantes.opcoes.length === 1) raiz.querySelector('[name="variante"]').click();
    }

    /* ---------- quantidade ---------- */
    const caixaQtd = raiz.querySelector(".comprar-linha .quantidade");
    if (caixaQtd) {
        caixaQtd.addEventListener("click", (e) => {
            const botao = e.target.closest("[data-qtd]");
            if (!botao) return;
            qtd = Math.max(1, Math.min(limite, qtd + Number(botao.dataset.qtd)));
            caixaQtd.querySelector("output").textContent = qtd;
            caixaQtd.querySelector('[data-qtd="-1"]').disabled = qtd <= 1;
            caixaQtd.querySelector('[data-qtd="1"]').disabled = qtd >= limite;
        });
    }

    /* ---------- adicionar / comprar ---------- */
    function adicionar() {
        const variante = varianteEscolhida();
        if (produto.variantes && !variante) {
            caixaVariantes.classList.add("invalido");
            document.getElementById("erro-variante").hidden = false;
            caixaVariantes.scrollIntoView({ behavior: "smooth", block: "center" });
            return false;
        }
        const resultado = Loja.carrinho.adicionar(produto.id, variante, qtd);
        if (!resultado.ok) Loja.toast(resultado.mensagem, "erro");
        return resultado.ok;
    }

    if (!esgotado) {
        document.getElementById("adicionar").addEventListener("click", () => {
            if (adicionar()) Loja.layout.abrirCarrinho();
        });
        document.getElementById("comprar-agora").addEventListener("click", () => {
            if (adicionar()) location.href = "checkout.html";
        });
    }

    /* ---------- frete ---------- */
    const formFrete = document.getElementById("form-frete");
    function calcularFrete() {
        const cep = document.getElementById("cep-produto").value;
        const lista = document.getElementById("opcoes-frete");
        const opcoes = Loja.frete.calcular(cep, produto.preco * qtd + Loja.carrinho.subtotal());
        if (!opcoes) {
            lista.innerHTML = `<li class="texto-apoio">Digite um CEP com 8 números.</li>`;
            return;
        }
        Loja.carrinho.salvarCep(cep);
        lista.innerHTML = opcoes.map((o) => `
            <li><span><strong>${esc(o.nome)}</strong> · ${esc(o.prazo)}</span>
                <span class="${o.valor === 0 ? "gratis" : ""}">${o.valor === 0 ? "Grátis" : preco(o.valor)}</span></li>`).join("");
    }
    formFrete.addEventListener("submit", (e) => { e.preventDefault(); calcularFrete(); });
    if (Loja.carrinho.cep()) calcularFrete();

    /* ---------- relacionados ---------- */
    const relacionados = Loja.produtos
        .filter((p) => p.id !== produto.id)
        .sort((a, b) => (b.categoria === produto.categoria) - (a.categoria === produto.categoria) || b.avaliacoes - a.avaliacoes)
        .slice(0, 8);
    document.getElementById("relacionados").hidden = false;
    Loja.carrossel.montar(document.getElementById("carrossel-relacionados"), relacionados, { automatico: false });

    /* ---------- vistos recentemente ---------- */
    const vistos = Loja.vistos.produtos(produto.id);
    if (vistos.length) {
        document.getElementById("vistos").hidden = false;
        Loja.carrossel.montar(document.getElementById("carrossel-vistos"), vistos, { automatico: false });
    }
})();

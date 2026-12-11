# Infinity Hero — loja de demonstração

Projeto educacional de e-commerce (HTML, CSS e JavaScript puro). Tem catálogo, página de produto,
carrinho, cupons, frete, cadastro/login, checkout com **compra fake** e acompanhamento do pedido.
Nada é cobrado e nenhum dado sai do navegador: tudo fica salvo no `localStorage`.

## Sobre

Loja fictícia de produtos do universo Marvel (HQs, games, bonecos, Funko Pop, LEGO e acessórios),
com páginas de filmes, séries, personagens e blog. Os preços são referências em reais só para demonstração.

## Como abrir

- **Mais simples:** dê dois cliques em `index.html`.
- **Recomendado:** abra a pasta no VS Code e use o *Live Server* (porta 5500).

Conta pronta para testar: `demo@infinityhero.test` / senha `hero123`
(ou crie a sua em "Entrar → Criar conta").

## Testando a compra fake

| O quê | Como |
|---|---|
| Cartão aprovado | `4111 1111 1111 1111`, qualquer validade futura, CVV `123` |
| Cartão recusado | `4000 0000 0000 0002` |
| Pix / boleto | o pedido fica "Aguardando pagamento"; clique em **Simular pagamento** |
| Cupons | `HERO10` (10%), `VINGADORES` (R$ 25 acima de R$ 150), `FRETEGRATIS` |
| Frete | qualquer CEP com 8 números; grátis (PAC) a partir de R$ 200 |

Depois de pago, o status do pedido avança sozinho (separação → enviado → entregue) em poucos minutos.

## Recursos da loja

- **Compra:** carrinho com mini-carrinho, cupons, frete por CEP, checkout com conta **ou como visitante**,
  cartão / Pix / boleto, estoque que baixa na compra e volta no cancelamento.
- **Conta:** cadastro, login, **esqueci minha senha** (o código aparece na tela na demonstração),
  vários endereços com um principal, troca de senha, lista de pedidos.
- **Pedido:** acompanhamento por etapas, **acompanhar pedido** por número + e-mail (`pedido.html`),
  comprar novamente, imprimir, cancelar, avaliar depois de entregue.
- **Produto:** galeria com **zoom** e tela cheia, **avaliações** (nota, distribuição e comentários),
  **avise-me quando chegar** nos esgotados, **favoritos** (coração) e **vistos recentemente**.
- **Site:** **busca com sugestões** enquanto digita, **central de ajuda** (entrega, pagamentos, trocas,
  privacidade, termos), **aviso de cookies (LGPD)**, **newsletter**, **chat de atendimento** e página **404**.

Dados de contato (e-mail, telefone, WhatsApp, endereço) ficam em `assets/js/dados/config.js`.
Se preencher o `whatsapp`, o chat passa a mostrar o botão para abrir a conversa no WhatsApp.

## Organização

```
Infinity Hero/
├── index.html          página inicial (hero, categorias, carrosséis, banners)
├── catalogo.html       todas as categorias: ?categoria=hq|games|brinquedos, ?busca=...
├── filmes.html         filmes: cenas animadas, fases e lista completa
├── series.html         séries: igual à de filmes (mesmo script, data-tipo="serie")
├── filme.html          história e ficha de um filme/série: ?id=...
├── produto.html        página do produto: ?id=...
├── carrinho.html       carrinho, cupom e cálculo de frete
├── checkout.html       endereço, entrega e pagamento (compra fake)
├── pedido.html         confirmação e acompanhamento do pedido
├── entrar.html         login e cadastro
├── conta.html          meus pedidos, dados, endereço e senha
├── contato.html        formulário de contato e perguntas frequentes
├── favoritos.html      produtos salvos com o coração
├── ajuda.html          central de ajuda: entrega, pagamentos, trocas, privacidade, termos
├── 404.html            página de "não encontrado"
├── assets/
│   ├── css/
│   │   ├── base.css         cores, fontes, botões e campos (comece por aqui)
│   │   ├── layout.css       topo, menu do celular, mini-carrinho, rodapé, avisos
│   │   ├── componentes.css  janela de produto, carrossel, capas, etiquetas...
│   │   └── paginas/         um CSS por página
│   ├── js/
│   │   ├── dados/produtos.js   ← CATÁLOGO: produtos, preços e categorias
│   │   ├── nucleo/             regras da loja (carrinho, contas, pedidos, utilitários)
│   │   ├── componentes/        peças de tela reaproveitadas (layout, carrossel, resumo...)
│   │   └── paginas/            um script por página
│   ├── video/          vídeos dos banners do topo de cada página
│   ├── vitrine/        vídeos e fotos em pé do meio das páginas (lista em dados/vitrine.js)
│   └── img/
│       ├── banners/          imagens de destaque das categorias
│       ├── marca/            logotipos da loja
│       └── produtos/
│           ├── brinquedos/   bonecos e conjuntos LEGO
│           ├── acessorios/   acessórios (fotos dos anúncios do Mercado Livre)
│           ├── colecionaveis/ escudo, manopla e controle
│           ├── hq/           capas de quadrinhos
│           ├── games/        capas de jogos
│           └── (raiz)        fotos dos Funko Pop e dos bonecos Olympus
└── docs/nota-site.pdf
```

### Tarefas comuns

- **Filmes e séries não são produtos:** ficam em `assets/js/dados/historias.js`; o clique no catálogo ou na busca
  abre a história em `filme.html?id=...`.
- **Adicionar/editar produto:** `assets/js/dados/produtos.js` (copie um bloco e troque os dados).
  Sem foto, o produto ganha uma capa gerada com as cores de `capa: { c1, c2 }`.
- **Mudar cores/fontes do site todo:** variáveis no topo de `assets/css/base.css`.
- **Mudar o menu ou o rodapé:** `assets/js/componentes/layout.js` (vale para todas as páginas).
- **Cupons, frete grátis, desconto do Pix:** topo de `assets/js/nucleo/carrinho.js`.
- **Vídeos e fotos do meio das páginas (Games, HQ, Bonecos, LEGO):** `assets/js/dados/vitrine.js`.

### O que mudou em relação à versão anterior

- As páginas `hq.html`, `filmes.html`, `games.html` e `brinquedos.html` viraram uma só
  (`catalogo.html?categoria=...`) com busca, filtros e ordenação.
- Topo e rodapé deixaram de ser copiados em cada página: o `layout.js` monta os dois.
- Os 20 cartões de produto escritos à mão foram trocados pelo catálogo em `produtos.js`.
- A API .NET e o banco SQL Server foram retirados: o site funciona só com HTML, CSS e JavaScript.
- Novas partes: carrinho (com mini-carrinho lateral), cupons, frete por CEP, cadastro/login,
  minha conta, checkout, pedidos, menu para celular.

> Os dados de login ficam só no navegador e a senha é guardada como hash, mas isto **não**
> é seguro como um site real: é só para demonstração. Não use senhas verdadeiras.

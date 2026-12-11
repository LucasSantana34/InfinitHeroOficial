/* =====================================================================
   CATÁLOGO DA LOJA
   Aqui ficam TODOS os produtos e categorias. Para incluir um produto,
   copie um bloco { ... }, troque o id (sem espaços nem acentos) e os dados.

   Campos de cada produto:
     id           identificador único (vai na URL: produto.html?id=...)
     nome         nome que aparece na janela
     categoria    hq | games | brinquedos (filmes e séries não são produtos: ver historias.js)
     tipo         (só brinquedos) boneco | funko | acessorios | lego — define onde aparece no submenu
     preco        preço atual (número, com ponto: 69.9)
     precoAntigo  (opcional) preço "de", aparece riscado e gera o selo de desconto
     tag          (opcional) Novo | Pré-venda | Kit | Exclusivo
     imagens      lista de fotos (a 2ª aparece com o mouse em cima). Vazia = capa gerada
     capa         cores e textos da capa gerada para produtos sem foto
     variantes    (opcional) opções que a pessoa escolhe (cor, plataforma, formato)
     estoque      quantidade disponível (0 = esgotado)
     destaque     lancamento | mais-vendido (aparece nos carrosséis da página inicial)
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.categorias = [
    {
        id: "hq",
        nome: "HQs",
        titulo: "HQ",
        descricao: "Encadernados, omnibus e edições definitivas das maiores sagas.",
        foto: "assets/img/banners/banner-hq.jpeg"
    },
    /* filmes e séries não são vendidos: cada um tem a sua página, com os títulos de historias.js */
    {
        id: "filmes",
        nome: "Filmes",
        titulo: "Filmes",
        descricao: "Conheça a história de cada filme da Marvel.",
        informativa: true,
        pagina: "filmes.html",
        foto: "assets/img/banners/banner-filmes.webp"
    },
    {
        id: "series",
        nome: "Séries",
        titulo: "Séries",
        descricao: "Conheça a história de cada série da Marvel.",
        informativa: true,
        pagina: "series.html",
        foto: "assets/img/banners/serie-loki.jpg"
    },
    {
        id: "games",
        nome: "Games",
        titulo: "Games",
        descricao: "Jogos, pré-vendas e acessórios para jogar com os heróis.",
        foto: "assets/img/banners/banner-games.png"
    },
    {
        id: "brinquedos",
        nome: "Brinquedos",
        titulo: "Brinquedos",
        descricao: "Bonecos, Funko Pop, colecionáveis, réplicas e kits.",
        foto: "assets/img/banners/banner-brinquedos.webp",
        /* submenu que aparece ao passar o mouse em "Brinquedos"
           foto = banner do topo de cada página (pode ser imagem ou GIF) */
        tipos: [
            { id: "boneco", nome: "Bonecos", foto: "assets/img/banners/banner-brinquedos.webp" },
            { id: "funko", nome: "Funko Pop", foto: "assets/img/banners/banner-brinquedos.webp" },
            { id: "acessorios", nome: "Acessórios", foto: "assets/img/banners/banner-brinquedos.webp" },
            { id: "lego", nome: "LEGO" }
        ]
    }
];

/* cores usadas nas bolinhas dos bonecos (não usadas desde 03/12: a opção de cor foi retirada; para voltar, adicione variantes: { rotulo: "Cor da base", opcoes: CORES_BONECO } no produto) */
const CORES_BONECO = [
    { nome: "Vinho", hex: "#7a2e35" },
    { nome: "Grafite", hex: "#2b2f36" },
    { nome: "Areia", hex: "#b9a27c" },
    { nome: "Gelo", hex: "#c8d6e5" }
];

const PLATAFORMAS = ["PlayStation 5", "Xbox Series X|S", "PC (código digital)"];

Loja.produtos = [
    /* ===================== BRINQUEDOS ===================== */
    {
        id: "lego-homem-aranha-grande",
        nome: "LEGO Marvel Figura do Homem-Aranha",
        categoria: "brinquedos",
        tipo: "lego",
        preco: 799.9,
        precoAntigo: 899.9,
        tag: "Novo",
        nota: 4.9,
        avaliacoes: 74,
        estoque: 10,
        destaque: "lancamento",
        imagens: ["assets/img/produtos/brinquedos/lego-homem-aranha-grande.jpg"],
        variantes: { rotulo: "Modelo", opcoes: ["Figura articulada"] },
        descricao: "Figura articulada LEGO Marvel do Homem-Aranha com base, teia e 813 peças.",
        detalhes: [["Peças", "813"], ["Idade", "A partir de 18 anos"], ["Marca", "LEGO Marvel"], ["Garantia", "Suporte oficial LEGO"]]
    },
    {
        id: "lego-groot-venom",
        nome: "LEGO Marvel Super Heroes Groot e Venom",
        categoria: "brinquedos",
        tipo: "lego",
        preco: 649.9,
        precoAntigo: 699.9,
        tag: "Novo",
        nota: 4.8,
        avaliacoes: 61,
        estoque: 12,
        destaque: "mais-vendido",
        imagens: ["assets/img/produtos/brinquedos/lego-groot-venom-76249.webp"],
        descricao: "Kit LEGO Marvel com Groot e Venom em modelo articulado de 630 peças.",
        detalhes: [["Peças", "630"], ["Idade", "A partir de 10 anos"], ["Marca", "LEGO Marvel"], ["Código", "76249"]]
    },
    {
        id: "lego-homem-de-ferro-ultron",
        nome: "LEGO Marvel Homem de Ferro Contra Ultron",
        categoria: "brinquedos",
        tipo: "lego",
        preco: 349.9,
        precoAntigo: 399.9,
        tag: "Novo",
        nota: 4.7,
        avaliacoes: 48,
        estoque: 16,
        imagens: ["assets/img/produtos/brinquedos/lego-homem-de-ferro-contra-ultron.jpg"],
        descricao: "Robô articulado LEGO do Homem de Ferro com armadura de batalha contra Ultron.",
        detalhes: [["Peças", "101"], ["Idade", "A partir de 6 anos"], ["Marca", "LEGO Marvel"], ["Modelo", "Homem de Ferro e Ultron"]]
    },
    {
        id: "lego-homem-aranha-hulk",
        nome: "LEGO Marvel Homem-Aranha Contra o Hulk",
        categoria: "brinquedos",
        tipo: "lego",
        preco: 449.9,
        precoAntigo: 499.9,
        tag: "Novo",
        nota: 4.8,
        avaliacoes: 53,
        estoque: 14,
        destaque: "lancamento",
        imagens: ["assets/img/produtos/brinquedos/lego-homem-aranha-vs-hulk.avif"],
        descricao: "Conjunto LEGO Marvel com Homem-Aranha e Hulk para montar cenas de batalha.",
        detalhes: [["Peças", "Consultar embalagem"], ["Idade", "A partir de 8 anos"], ["Marca", "LEGO Marvel"], ["Personagens", "Homem-Aranha e Hulk"]]
    },
    {
        id: "boneco-groot",
        nome: "Boneco Groot Dançante",
        categoria: "brinquedos",
        tipo: "boneco",
        preco: 69.9,
        precoAntigo: 89.9,
        tag: "Novo",
        nota: 4.8, avaliacoes: 214,
        estoque: 18,
        destaque: "mais-vendido",
        imagens: ["assets/img/produtos/brinquedos/groot-1.jpg", "assets/img/produtos/brinquedos/groot-2.jpg"],
        descricao: "O Groot mais simpático da galáxia, com cabeça que balança e base colecionável. Perfeito para a mesa do escritório ou para a estante de colecionador.",
        detalhes: [["Altura", "15 cm"], ["Material", "Vinil e PVC"], ["Idade", "A partir de 6 anos"], ["Garantia", "90 dias"]]
    },
    {
        id: "boneco-homem-aranha",
        nome: "Boneco Homem-Aranha Articulado",
        categoria: "brinquedos",
        tipo: "boneco",
        preco: 89.9,
        tag: "Novo",
        nota: 4.7, avaliacoes: 168,
        estoque: 25,
        destaque: "lancamento",
        imagens: ["assets/img/produtos/brinquedos/homem-aranha-1.jpg", "assets/img/produtos/brinquedos/homem-aranha-2.jpg"],
        descricao: "Homem-Aranha com 20 pontos de articulação para recriar as poses clássicas. Acompanha mãos extras e efeito de teia.",
        detalhes: [["Altura", "16 cm"], ["Articulações", "20 pontos"], ["Acessórios", "4 mãos e 1 teia"], ["Idade", "A partir de 6 anos"]]
    },
    {
        id: "boneco-homem-de-ferro",
        nome: "Boneco Homem de Ferro Mark LXXXV",
        categoria: "brinquedos",
        tipo: "boneco",
        preco: 99.9,
        tag: "Novo",
        nota: 4.9, avaliacoes: 131,
        estoque: 12,
        destaque: "mais-vendido",
        imagens: ["assets/img/produtos/brinquedos/homem-de-ferro-1.jpg", "assets/img/produtos/brinquedos/homem-de-ferro-2.jpg"],
        descricao: "A armadura definitiva de Tony Stark com acabamento metálico e reator que brilha no escuro.",
        detalhes: [["Altura", "17 cm"], ["Acabamento", "Pintura metálica"], ["Extra", "Reator fosforescente"], ["Idade", "A partir de 8 anos"]]
    },
    {
        id: "kit-vingadores",
        nome: "Kit Vingadores: Groot + Homem-Aranha + Homem de Ferro",
        categoria: "brinquedos",
        tipo: "boneco",
        preco: 219.9,
        precoAntigo: 259.7,
        tag: "Kit",
        nota: 4.9, avaliacoes: 57,
        estoque: 8,
        destaque: "lancamento",
        imagens: ["assets/img/produtos/brinquedos/homem-aranha-1.jpg", "assets/img/produtos/brinquedos/homem-de-ferro-1.jpg", "assets/img/produtos/brinquedos/groot-1.jpg"],
        descricao: "Os três bonecos mais vendidos da loja em uma caixa especial de colecionador. Sai mais barato do que comprar separado!",
        detalhes: [["Itens", "3 bonecos"], ["Embalagem", "Caixa de colecionador"], ["Economia", "R$ 39,80"], ["Idade", "A partir de 8 anos"]]
    },
    {
        id: "escudo-capitao-america",
        nome: "Réplica Escudo do Capitão América",
        categoria: "brinquedos",
        tipo: "acessorios",
        preco: 149.9,
        nota: 4.6, avaliacoes: 92,
        estoque: 15,
        imagens: ["assets/img/produtos/colecionaveis/replica-escudo-capitao-america.jpg"],
        capa: { c1: "#1f4fa8", c2: "#0b1f4d", simbolo: "★", sub: "Réplica 1:2" },
        descricao: "Réplica em escala 1:2 do escudo mais famoso do universo, com alça ajustável e acabamento envelhecido.",
        detalhes: [["Diâmetro", "38 cm"], ["Material", "Plástico ABS"], ["Peso", "780 g"], ["Idade", "A partir de 10 anos"]]
    },
    {
        id: "manopla-do-infinito",
        nome: "Manopla do Infinito com Luz e Som",
        categoria: "brinquedos",
        tipo: "acessorios",
        preco: 199.9,
        tag: "Exclusivo",
        nota: 4.8, avaliacoes: 76,
        estoque: 0,
        imagens: ["assets/img/produtos/colecionaveis/manopla-infinito-thanos-hasbro.jpg"],
        capa: { c1: "#d4a017", c2: "#5a3b00", simbolo: "✋", sub: "Luz e som" },
        descricao: "Manopla eletrônica com as seis Joias do Infinito que acendem e frases sonoras. Funciona com 3 pilhas AAA (inclusas).",
        detalhes: [["Tamanho", "Adulto"], ["Pilhas", "3x AAA inclusas"], ["Efeitos", "6 luzes + 4 sons"], ["Idade", "A partir de 8 anos"]]
    },
    /* acessórios do Mercado Livre (links enviados em 03/12; nome, preço, fotos e
       características conferidos em cada anúncio). Fotos em assets/img/produtos/acessorios/ */
    {
        /* https://meli.la/1i4kpCS */
        id: "martelo-mjolnir", nome: "Martelo Mjolnir do Thor — Marvel Movie Museum Edição 04", categoria: "brinquedos", tipo: "acessorios",
        preco: 197.65, nota: 0, avaliacoes: 0, estoque: 10,
        imagens: ["assets/img/produtos/acessorios/martelo-mjolnir-1.webp", "assets/img/produtos/acessorios/martelo-mjolnir-2.webp", "assets/img/produtos/acessorios/martelo-mjolnir-3.webp"],
        capa: { c1: "#90a4ae", c2: "#1f4fa8", simbolo: "ϟ", sub: "Marvel Movie Museum" },
        descricao: "Réplica do Mjolnir, o martelo de Thor, da coleção Marvel Movie Museum. Modelo em resina pintado à mão, sobre pedestal com o nome do filme de origem. Figura colecionável para exposição.",
        detalhes: [["Coleção", "Marvel Movie Museum — Edição 04"], ["Material", "Poliresina"], ["Altura", "Cerca de 15 a 20 cm, com pedestal"], ["Idade", "A partir de 12 anos"]]
    },
    {
        /* https://meli.la/1PyF3i5 */
        id: "olho-de-agamotto", nome: "Colar Olho de Agamotto do Doutor Estranho — Giratório", categoria: "brinquedos", tipo: "acessorios",
        preco: 52.92, nota: 0, avaliacoes: 0, estoque: 10,
        imagens: ["assets/img/produtos/acessorios/olho-de-agamotto-1.webp", "assets/img/produtos/acessorios/olho-de-agamotto-2.webp", "assets/img/produtos/acessorios/olho-de-agamotto-3.webp"],
        capa: { c1: "#d4a017", c2: "#1b5e20", simbolo: "◉", sub: "Giratório" },
        descricao: "Réplica do Olho de Agamotto, o artefato místico do Doutor Estranho. O pingente é giratório, como no filme, e tem acabamento que imita metal antigo com gravuras.",
        detalhes: [["Material", "Liga metálica"], ["Pingente", "Giratório"], ["Corrente", "Ajustável de 51 a 80 cm"], ["Peso", "Cerca de 40 g"]]
    },
    {
        /* https://meli.la/1mmEmoZ */
        id: "capacete-pantera-negra", nome: "Capacete Eletrônico Pantera Negra — Marvel Legends Hasbro F3453", categoria: "brinquedos", tipo: "acessorios",
        preco: 1086.51, tag: "Exclusivo", nota: 0, avaliacoes: 0, estoque: 4,
        imagens: ["assets/img/produtos/acessorios/capacete-pantera-negra-1.webp", "assets/img/produtos/acessorios/capacete-pantera-negra-2.webp", "assets/img/produtos/acessorios/capacete-pantera-negra-3.webp"],
        capa: { c1: "#4a148c", c2: "#111111", simbolo: "PN", sub: "Marvel Legends" },
        descricao: "Reprodução em escala 1:1 do capacete do Pantera Negra, como visto no filme Pantera Negra da Marvel Studios. Peça premium da linha Marvel Legends, com lentes e efeitos de luz inspirados no filme.",
        detalhes: [["Marca", "Hasbro — Marvel Legends (F3453)"], ["Escala", "1:1"], ["Efeitos", "Luz (funciona com pilhas)"], ["Dimensões", "24 x 26 x 36 cm"], ["Peso", "1,79 kg"], ["Idade", "A partir de 14 anos"]]
    },
    {
        /* https://meli.la/2amc8fw */
        id: "garras-wolverine", nome: "Garras do Wolverine em Plástico Resistente (1 par)", categoria: "brinquedos", tipo: "acessorios",
        preco: 49.26, nota: 0, avaliacoes: 0, estoque: 10,
        imagens: ["assets/img/produtos/acessorios/garras-wolverine-1.webp", "assets/img/produtos/acessorios/garras-wolverine-2.webp", "assets/img/produtos/acessorios/garras-wolverine-3.webp"],
        capa: { c1: "#f2b705", c2: "#1a3d8f", simbolo: "W", sub: "Par de garras" },
        descricao: "Par de garras do Wolverine em plástico rígido prateado, sem arestas vivas, para fantasias, cosplay e brincadeiras de faz de conta.",
        detalhes: [["Itens", "1 par"], ["Material", "Plástico rígido"], ["Comprimento", "26 cm (lâmina de 24 cm)"], ["Idade", "A partir de 5 anos"]]
    },
    {
        /* https://meli.la/2NmQ15B */
        id: "capacete-homem-de-ferro", nome: "Capacete do Homem de Ferro — Vingadores (infantil e adulto)", categoria: "brinquedos", tipo: "acessorios",
        preco: 302.89, nota: 0, avaliacoes: 0, estoque: 10,
        imagens: ["assets/img/produtos/acessorios/capacete-homem-de-ferro-1.webp", "assets/img/produtos/acessorios/capacete-homem-de-ferro-2.webp", "assets/img/produtos/acessorios/capacete-homem-de-ferro-3.webp"],
        capa: { c1: "#b71c1c", c2: "#d4a017", simbolo: "HF", sub: "Cosplay" },
        descricao: "Capacete do Homem de Ferro dos Vingadores, em vermelho e dourado, para cosplay e coleção. Serve em crianças e adultos.",
        detalhes: [["Tamanho", "Infantil e adulto"], ["Uso", "Cosplay e coleção"], ["Garantia", "7 dias (vendedor)"]]
    },
    {
        /* https://meli.la/2TXiqWu */
        id: "tiara-feiticeira-escarlate", nome: "Tiara da Feiticeira Escarlate — WandaVision (cosplay)", categoria: "brinquedos", tipo: "acessorios",
        preco: 175.71, nota: 0, avaliacoes: 0, estoque: 10,
        imagens: ["assets/img/produtos/acessorios/tiara-feiticeira-escarlate-1.webp", "assets/img/produtos/acessorios/tiara-feiticeira-escarlate-2.webp"],
        capa: { c1: "#880e4f", c2: "#2a0a12", simbolo: "W", sub: "Cosplay" },
        descricao: "Tiara (coroa) da Feiticeira Escarlate, como em WandaVision, para completar a fantasia da Wanda em festas e cosplay.",
        detalhes: [["Material", "PU"], ["Tamanho", "15 x 20 cm"], ["Peso", "25 g"], ["Uso", "Cosplay e festas"]]
    },

    /* ===================== HQs ===================== */
    {
        id: "hq-guerras-secretas",
        nome: "Guerras Secretas — Edição Definitiva",
        categoria: "hq",
        preco: 129.9,
        nota: 4.9, avaliacoes: 203,
        estoque: 30,
        destaque: "mais-vendido",
        imagens: ["assets/img/produtos/hq/16-guerras-secretas-1984.png"],
        capa: { c1: "#7b1fa2", c2: "#24063a", simbolo: "GS", sub: "Capa dura · 448 págs." },
        variantes: { rotulo: "Formato", opcoes: ["Capa dura", "Capa cartão"] },
        descricao: "A saga que reuniu heróis e vilões em um planeta criado pelo Beyonder, em edição definitiva com extras e capas alternativas.",
        detalhes: [["Páginas", "448"], ["Acabamento", "Capa dura"], ["Idioma", "Português"], ["Classificação", "12 anos"]]
    },
    {
        id: "hq-dias-de-um-futuro-esquecido",
        nome: "X-Men: Dias de um Futuro Esquecido",
        categoria: "hq",
        preco: 59.9,
        nota: 4.8, avaliacoes: 141,
        estoque: 22,
        imagens: ["assets/img/produtos/hq/15-dias-de-um-futuro-esquecido.jpg"],
        capa: { c1: "#f2b705", c2: "#1a3d8f", simbolo: "X", sub: "Encadernado" },
        descricao: "Um futuro sombrio dominado pelos Sentinelas e a missão desesperada para mudar o passado. Um clássico absoluto dos mutantes.",
        detalhes: [["Páginas", "144"], ["Acabamento", "Capa cartão"], ["Idioma", "Português"], ["Classificação", "12 anos"]]
    },
    {
        id: "hq-wolverine-origem",
        nome: "Wolverine: Origem",
        categoria: "hq",
        preco: 49.9,
        precoAntigo: 64.9,
        nota: 4.7, avaliacoes: 98,
        estoque: 17,
        imagens: ["assets/img/produtos/hq/28-wolverine-origem.webp"],
        capa: { c1: "#f5c400", c2: "#3a2a00", simbolo: "W", sub: "Edição de luxo" },
        descricao: "A história do jovem James Howlett antes de se tornar o Wolverine, contada em uma edição de luxo com arte pintada.",
        detalhes: [["Páginas", "200"], ["Acabamento", "Capa dura"], ["Idioma", "Português"], ["Classificação", "14 anos"]]
    },
    {
        id: "hq-visao",
        nome: "Visão — Volume Único",
        categoria: "hq",
        preco: 79.9,
        tag: "Novo",
        nota: 4.9, avaliacoes: 64,
        estoque: 14,
        destaque: "lancamento",
        imagens: ["assets/img/produtos/hq/29-visao.webp"],
        capa: { c1: "#2e8b57", c2: "#4a0d1a", simbolo: "V", sub: "Volume único" },
        descricao: "O androide Visão tenta construir uma família perfeita nos subúrbios. Uma das HQs mais elogiadas da década.",
        detalhes: [["Páginas", "288"], ["Acabamento", "Capa dura"], ["Idioma", "Português"], ["Classificação", "14 anos"]]
    },
    {
        id: "hq-ultima-cacada-de-kraven",
        nome: "Homem-Aranha: A Última Caçada de Kraven",
        categoria: "hq",
        preco: 54.9,
        nota: 4.8, avaliacoes: 117,
        estoque: 20,
        imagens: ["assets/img/produtos/hq/18-a-ultima-cacada-de-kraven.jpg"],
        capa: { c1: "#c62828", c2: "#1b1b1b", simbolo: "K", sub: "Clássico" },
        descricao: "Kraven enterra o Homem-Aranha e assume seu lugar. Uma história sombria e obrigatória para fãs do Cabeça de Teia.",
        detalhes: [["Páginas", "168"], ["Acabamento", "Capa cartão"], ["Idioma", "Português"], ["Classificação", "14 anos"]]
    },
    {
        id: "hq-vingadores-omnibus",
        nome: "Vingadores: Os Heróis Mais Poderosos — Omnibus",
        categoria: "hq",
        preco: 249.9,
        tag: "Pré-venda",
        nota: 5, avaliacoes: 22,
        estoque: 40,
        imagens: ["assets/img/produtos/hq/30-vingadores-omnibus.webp"],
        capa: { c1: "#455a64", c2: "#0d1418", simbolo: "A", sub: "Omnibus · 1.100 págs." },
        descricao: "As primeiras aventuras da equipe reunidas em um omnibus de mais de mil páginas. Envio previsto para 30 dias após a compra.",
        detalhes: [["Páginas", "1.100"], ["Acabamento", "Capa dura com sobrecapa"], ["Envio", "Pré-venda: 30 dias"], ["Classificação", "Livre"]]
    },

    /* ===================== GAMES ===================== */
    {
        id: "game-tokon",
        nome: "Marvel Tōkon: Fighting Souls",
        categoria: "games",
        preco: 299.9,
        tag: "Pré-venda",
        nota: 4.7, avaliacoes: 36,
        estoque: 60,
        destaque: "lancamento",
        imagens: ["assets/img/produtos/games/21-marvel-tokon.webp"],
        variantes: { rotulo: "Plataforma", opcoes: ["PlayStation 5", "PC (código digital)"] },
        descricao: "Jogo de luta em equipes de quatro com os heróis da Marvel em estilo anime. Pré-venda com bônus de skin exclusiva.",
        detalhes: [["Gênero", "Luta"], ["Jogadores", "1 a 4"], ["Bônus", "Skin exclusiva de pré-venda"], ["Classificação", "12 anos"]]
    },
    {
        id: "game-wolverine",
        nome: "Marvel's Wolverine",
        categoria: "games",
        preco: 349.9,
        tag: "Pré-venda",
        nota: 4.8, avaliacoes: 58,
        estoque: 45,
        destaque: "lancamento",
        imagens: ["assets/img/produtos/games/21-marvel-wolverine.jpg"],
        variantes: { rotulo: "Plataforma", opcoes: PLATAFORMAS },
        descricao: "Aventura de ação com o mutante mais selvagem da Marvel. Garanta a sua cópia na pré-venda.",
        detalhes: [["Gênero", "Ação e aventura"], ["Jogadores", "1"], ["Plataforma", "PlayStation 5"], ["Classificação", "18 anos"]]
    },
    {
        id: "game-spider-man-2",
        nome: "Marvel's Spider-Man 2",
        categoria: "games",
        preco: 249.9,
        precoAntigo: 349.9,
        nota: 4.9, avaliacoes: 412,
        estoque: 27,
        destaque: "mais-vendido",
        imagens: ["assets/img/produtos/games/01-spider-man-2.jpg"],
        capa: { c1: "#d32f2f", c2: "#111", simbolo: "2", sub: "PlayStation 5" },
        descricao: "Peter Parker e Miles Morales contra Venom em uma Nova York ainda maior.",
        detalhes: [["Gênero", "Ação e aventura"], ["Jogadores", "1"], ["Plataforma", "PlayStation 5"], ["Classificação", "14 anos"]]
    },
    {
        id: "game-rivals-pacote",
        nome: "Marvel Rivals — Pacote de Visuais",
        categoria: "games",
        preco: 99.9,
        nota: 4.4, avaliacoes: 73,
        estoque: 999,
        imagens: ["assets/img/produtos/games/02-marvel-rivals.png"],
        capa: { c1: "#00838f", c2: "#0d1b2a", simbolo: "R", sub: "Código digital" },
        variantes: { rotulo: "Plataforma", opcoes: PLATAFORMAS },
        descricao: "Pacote com 5 visuais lendários e 1.000 moedas para usar no jogo. O código chega por e-mail na hora.",
        detalhes: [["Tipo", "Código digital"], ["Entrega", "Imediata por e-mail"], ["Conteúdo", "5 visuais + 1.000 moedas"], ["Classificação", "12 anos"]]
    },
    {
        id: "controle-homem-aranha",
        nome: "Controle sem fio Edição Homem-Aranha",
        categoria: "games",
        preco: 449.9,
        tag: "Exclusivo",
        nota: 4.6, avaliacoes: 49,
        estoque: 9,
        imagens: ["assets/img/produtos/colecionaveis/controle-ps5-homem-aranha.jpg"],
        capa: { c1: "#c62828", c2: "#0d47a1", simbolo: "🎮", sub: "Edição limitada" },
        descricao: "Controle oficial com pintura exclusiva do Homem-Aranha, vibração tátil e gatilhos adaptáveis.",
        detalhes: [["Conexão", "Bluetooth e USB-C"], ["Bateria", "Até 12 horas"], ["Compatível", "PS5 e PC"], ["Garantia", "1 ano"]]
    },

    /* ===================== ITENS INCORPORADOS DA VERSÃO ANTERIOR ===================== */
    {
        id: "hq-marvel-comics-1",
        nome: "Marvel Comics #1 — Edição Histórica",
        categoria: "hq",
        preco: 699.9,
        tag: "Exclusivo",
        nota: 5, avaliacoes: 18,
        estoque: 3,
        imagens: ["assets/img/produtos/hq/01-marvel-comics-1.jpg"],
        descricao: "Capa histórica da revista que deu início ao universo Marvel.",
        detalhes: [["Ano", "1939"], ["Formato", "Reprodução de colecionador"], ["Idioma", "Português"], ["Tipo", "HQ"]]
    },
    {
        id: "hq-fantastic-four-1",
        nome: "Fantastic Four #1",
        categoria: "hq",
        preco: 89.9,
        nota: 4.9, avaliacoes: 64,
        estoque: 12,
        imagens: ["assets/img/produtos/hq/03-fantastic-four-1.jpg"],
        descricao: "A primeira aventura da equipe criada por Stan Lee e Jack Kirby.",
        detalhes: [["Ano", "1961"], ["Formato", "Encadernado"], ["Idioma", "Português"], ["Tipo", "Clássico"]]
    },
    {
        id: "hq-gwen-stacy",
        nome: "Homem-Aranha: A Noite em Que Gwen Stacy Morreu",
        categoria: "hq",
        preco: 74.9,
        nota: 4.9, avaliacoes: 82,
        estoque: 16,
        imagens: ["assets/img/produtos/hq/12-a-noite-em-que-gwen-stacy-morreu.jpg"],
        descricao: "Um dos arcos mais marcantes da história do Homem-Aranha.",
        detalhes: [["Formato", "Capa cartão"], ["Idioma", "Português"], ["Classificação", "14 anos"], ["Tipo", "Edição especial"]]
    },
    {
        id: "hq-imortal-hulk",
        nome: "Imortal Hulk",
        categoria: "hq",
        preco: 119.9,
        tag: "Novo",
        nota: 4.8, avaliacoes: 73,
        estoque: 14,
        imagens: ["assets/img/produtos/hq/27-imortal-hulk.png"],
        descricao: "A aterrorizante nova fase do gigante esmeralda em volume encadernado.",
        detalhes: [["Formato", "Capa dura"], ["Idioma", "Português"], ["Classificação", "16 anos"], ["Tipo", "HQ"]]
    },
    {
        id: "game-marvel-rivals",
        nome: "Marvel Rivals — Edição Digital",
        categoria: "games",
        preco: 0,
        tag: "Digital",
        nota: 4.5, avaliacoes: 96,
        estoque: 999,
        imagens: ["assets/img/produtos/games/02-marvel-rivals.png"],
        descricao: "Jogo competitivo gratuito com heróis e vilões em batalhas em equipe.",
        detalhes: [["Gênero", "Hero shooter"], ["Jogadores", "Multijogador"], ["Entrega", "Digital"], ["Classificação", "12 anos"]]
    },
    {
        id: "game-midnight-suns",
        nome: "Marvel's Midnight Suns",
        categoria: "games",
        preco: 179.9,
        precoAntigo: 249.9,
        nota: 4.7, avaliacoes: 68,
        estoque: 18,
        imagens: ["assets/img/produtos/games/03-midnight-suns.jpg"],
        descricao: "Lute contra Lilith em uma aventura estratégica com heróis sobrenaturais.",
        detalhes: [["Gênero", "Estratégia"], ["Jogadores", "1"], ["Plataforma", "PC"], ["Classificação", "16 anos"]]
    },
    {
        id: "game-guardians-galaxy",
        nome: "Marvel's Guardians of the Galaxy",
        categoria: "games",
        preco: 119.9,
        nota: 4.8, avaliacoes: 144,
        estoque: 20,
        imagens: ["assets/img/produtos/games/04-guardians-of-the-galaxy.jpg"],
        descricao: "Comande o Senhor das Estrelas e a equipe dos Guardiões em uma aventura original.",
        detalhes: [["Gênero", "Ação e aventura"], ["Jogadores", "1"], ["Plataforma", "PS5, Xbox e PC"], ["Classificação", "14 anos"]]
    }
];

/* Produtos incorporados a partir dos assets da versão anterior.
   Os valores são referências médias de varejo no Brasil e podem variar por edição. */
const ACERVO = {
    hq: [
        ["01-marvel-comics-1.jpg", "Marvel Comics #1", 699.9],
        ["02-captain-america-comics-1.jpg", "Captain America Comics #1", 599.9],
        ["03-fantastic-four-1.jpg", "Fantastic Four #1", 89.9],
        ["04-incredible-hulk-1.jpg", "O Incrível Hulk #1", 79.9],
        ["05-journey-into-mystery-83.jpg", "Journey into Mystery #83", 79.9],
        ["06-amazing-fantasy-15.jpg", "Amazing Fantasy #15", 99.9],
        ["07-tales-of-suspense-39.jpg", "Tales of Suspense #39", 89.9],
        ["08-avengers-1.jpg", "Os Vingadores #1", 89.9],
        ["09-x-men-1.png", "X-Men #1", 89.9],
        ["10-daredevil-1.jpg", "Demolidor #1", 69.9],
        ["11-trilogia-de-galactus.jpg", "Trilogia de Galactus", 119.9],
        ["12-a-noite-em-que-gwen-stacy-morreu.jpg", "A Noite em Que Gwen Stacy Morreu", 74.9],
        ["13-giant-size-x-men-1.jpg", "Giant-Size X-Men #1", 99.9],
        ["14-saga-da-fenix-negra.jpg", "Saga da Fênix Negra", 139.9],
        ["15-dias-de-um-futuro-esquecido.jpg", "Dias de um Futuro Esquecido", 59.9],
        ["16-guerras-secretas-1984.png", "Guerras Secretas — 1984", 149.9],
        ["17-a-queda-de-murdock.jpg", "A Queda de Murdock", 79.9],
        ["18-a-ultima-cacada-de-kraven.jpg", "A Última Caçada de Kraven", 54.9],
        ["19-desafio-infinito.jpg", "Desafio Infinito", 109.9],
        ["20-marvels.jpg", "Marvels", 89.9],
        ["21-era-de-apocalipse.jpg", "Era de Apocalipse", 129.9],
        ["22-guerra-civil.jpg", "Guerra Civil", 99.9],
        ["23-velho-logan.png", "Velho Logan", 119.9],
        ["24-invasao-secreta.jpg", "Invasão Secreta", 89.9],
        ["25-ms-marvel-2014.jpg", "Ms. Marvel — 2014", 69.9],
        ["26-guerras-secretas-2015.jpg", "Guerras Secretas — 2015", 119.9],
        ["27-imortal-hulk.png", "Imortal Hulk", 119.9],
        ["demolidor-um-dia-frio-no-inferno.jpg", "Demolidor: Um Dia Frio no Inferno", 79.9],
        ["destino-2099-vol-02.jpg", "Destino 2099 — Volume 2", 69.9],
        ["kid-venom-origens.jpg", "Kid Venom: Origens", 59.9],
        ["mago-sup-1.jpg", "O Mago Supremo", 64.9],
        ["meia-noite-x-men-n-1.jpg", "Meia-Noite — X-Men nº 1", 69.9],
        ["o-espetacular-homem-aranha-n-1000.jpg", "O Espetacular Homem-Aranha nº 1000", 89.9],
        ["surfista-prateado-escuridao.jpg", "Surfista Prateado: Escuridão", 79.9],
        ["venom-1.jpg", "Venom nº 1", 79.9],
        ["vingadores-armagedom-1.jpg", "Vingadores: Armagedom", 89.9]
    ],
    games: [
        ["01-spider-man-2.jpg", "Marvel's Spider-Man 2", 249.9],
        ["02-marvel-rivals.png", "Marvel Rivals", 0],
        ["03-midnight-suns.jpg", "Marvel's Midnight Suns", 179.9],
        ["04-guardians-of-the-galaxy.jpg", "Marvel's Guardians of the Galaxy", 119.9],
        ["05-miles-morales.jpg", "Marvel's Spider-Man: Miles Morales", 149.9],
        ["06-marvels-avengers.png", "Marvel's Avengers", 99.9],
        ["07-marvels-spider-man.png", "Marvel's Spider-Man", 149.9],
        ["08-ultimate-alliance-3.jpg", "Marvel Ultimate Alliance 3", 199.9],
        ["09-lego-marvel-2.png", "LEGO Marvel Super Heroes 2", 89.9],
        ["10-marvel-cosmic-invasion.png", "Marvel Cosmic Invasion", 299.9],
        ["11-ultimate-alliance.png", "Marvel Ultimate Alliance", 79.9],
        ["12-spider-man-2-2004.jpg", "Spider-Man 2 — 2004", 69.9],
        ["13-wolverine-origins.jpg", "X-Men Origins: Wolverine", 69.9],
        ["14-marvel-vs-capcom-2.jpg", "Marvel vs. Capcom 2", 79.9],
        ["15-marvel-vs-capcom-3.jpg", "Marvel vs. Capcom 3", 89.9],
        ["16-lego-marvel.jpg", "LEGO Marvel Super Heroes", 89.9],
        ["17-shattered-dimensions.jpg", "Spider-Man: Shattered Dimensions", 79.9],
        ["18-marvel-snap.png", "MARVEL SNAP", 0],
        ["19-x-men-legends.png", "X-Men Legends", 79.9],
        ["20-ultimate-spider-man.jpg", "Ultimate Spider-Man", 79.9],
        ["22-marvel-maximum-collection.jpg", "Marvel Maximum Collection", 199.9],
        ["23-marvel-vs-capcom-fighting-collection.jpg", "Marvel vs. Capcom Fighting Collection", 179.9],
        ["24-marvel-vs-capcom-infinite.jpg", "Marvel vs. Capcom Infinite", 89.9]
    ]
};

/* ajustes de alguns jogos do acervo (vindos da versão do Francisco):
   imagem = outra foto no lugar do nome do arquivo da lista acima */
const AJUSTES_JOGOS = {
    "10-marvel-cosmic-invasion.png": { imagem: "21-marvel-cosmic-invasion.jpg", avaliacoes: 87, tag: "Pré-venda", precoAntigo: null, variantes: { rotulo: "Plataforma", opcoes: PLATAFORMAS } },
    "22-marvel-maximum-collection.jpg": { nome: "MARVEL MaXimum Collection", preco: 86.51, avaliacoes: 110, tag: null, precoAntigo: null, variantes: { rotulo: "Plataforma", opcoes: PLATAFORMAS } },
    "23-marvel-vs-capcom-fighting-collection.jpg": { nome: "MARVEL vs. CAPCOM Fighting Collection: Arcade Classics", preco: 219.9, avaliacoes: 133, tag: null, precoAntigo: null, variantes: { rotulo: "Plataforma", opcoes: PLATAFORMAS } },
    "24-marvel-vs-capcom-infinite.jpg": { nome: "Marvel vs. Capcom: Infinite", preco: 169.9, avaliacoes: 156, tag: null, precoAntigo: null, variantes: { rotulo: "Plataforma", opcoes: PLATAFORMAS } }
};

/* textos das HQs e games do acervo (d = descrição; ano; genero) — chave = nome do arquivo da lista acima */
const TEXTOS_ACERVO = {
    /* ---------- HQs ---------- */
    "01-marvel-comics-1.jpg": { ano: "1939", d: "A revista que deu início a tudo: estreia do Tocha Humana original e de Namor, o Príncipe Submarino. Um marco da história dos quadrinhos." },
    "02-captain-america-comics-1.jpg": { ano: "1941", d: "A primeira aparição do Capitão América, criado por Joe Simon e Jack Kirby, com a capa histórica em que o herói enfrenta Hitler." },
    "03-fantastic-four-1.jpg": { ano: "1961", d: "Reed, Sue, Johnny e Ben ganham poderes após uma viagem ao espaço e formam o Quarteto Fantástico. A HQ que inaugurou a Era Marvel." },
    "04-incredible-hulk-1.jpg": { ano: "1962", d: "A origem do Hulk: o cientista Bruce Banner é atingido pela explosão de uma bomba gama e passa a se transformar no gigante. De Stan Lee e Jack Kirby." },
    "05-journey-into-mystery-83.jpg": { ano: "1962", d: "A primeira aparição de Thor: o médico Donald Blake encontra um velho cajado que se transforma no martelo Mjolnir." },
    "06-amazing-fantasy-15.jpg": { ano: "1962", d: "A estreia do Homem-Aranha. Peter Parker é picado por uma aranha radioativa e aprende que com grandes poderes vêm grandes responsabilidades." },
    "07-tales-of-suspense-39.jpg": { ano: "1963", d: "A primeira aparição do Homem de Ferro: Tony Stark constrói uma armadura para escapar de seus captores e salvar a própria vida." },
    "08-avengers-1.jpg": { ano: "1963", d: "Thor, Homem de Ferro, Hulk, Homem-Formiga e Vespa se unem pela primeira vez para enfrentar Loki. O nascimento dos Vingadores." },
    "09-x-men-1.png": { ano: "1963", d: "O Professor Xavier reúne seus primeiros alunos mutantes, Ciclope, Garota Marvel, Fera, Anjo e Homem de Gelo, contra Magneto." },
    "10-daredevil-1.jpg": { ano: "1964", d: "A origem do Demolidor: o advogado cego Matt Murdock usa seus sentidos aguçados para combater o crime em Hell's Kitchen." },
    "11-trilogia-de-galactus.jpg": { ano: "1966", d: "O Quarteto Fantástico enfrenta Galactus, o devorador de mundos, e conhece o Surfista Prateado. Um clássico de Stan Lee e Jack Kirby." },
    "12-a-noite-em-que-gwen-stacy-morreu.jpg": { ano: "1973", d: "O confronto com o Duende Verde que mudou para sempre a vida de Peter Parker. Uma das histórias mais marcantes do Homem-Aranha." },
    "13-giant-size-x-men-1.jpg": { ano: "1975", d: "A nova formação dos X-Men, com Wolverine, Tempestade, Noturno e Colossus, se une para resgatar a equipe original na ilha de Krakoa." },
    "14-saga-da-fenix-negra.jpg": { ano: "1980", d: "Jean Grey é corrompida pelo poder da Força Fênix. A saga de Chris Claremont e John Byrne é uma das mais famosas dos X-Men." },
    "15-dias-de-um-futuro-esquecido.jpg": { ano: "1981", d: "Em um futuro sombrio dominado por Sentinelas, Kitty Pryde volta ao passado para impedir o evento que condenou os mutantes." },
    "16-guerras-secretas-1984.png": { ano: "1984", d: "O misterioso Beyonder leva heróis e vilões para um planeta distante e os obriga a lutar. A primeira grande saga com todos os heróis Marvel." },
    "17-a-queda-de-murdock.jpg": { ano: "1986", d: "O Rei do Crime descobre a identidade secreta do Demolidor e destrói a vida de Matt Murdock. Obra-prima de Frank Miller e David Mazzucchelli." },
    "18-a-ultima-cacada-de-kraven.jpg": { ano: "1987", d: "Kraven, o Caçador, derrota o Homem-Aranha e assume o seu lugar em uma das histórias mais sombrias do herói." },
    "19-desafio-infinito.jpg": { ano: "1991", d: "Thanos reúne as Joias do Infinito na Manopla e elimina metade da vida do universo. Os heróis que restaram tentam detê-lo." },
    "20-marvels.jpg": { ano: "1994", d: "A história da Marvel vista pelos olhos de um fotógrafo comum, com as pinturas realistas de Alex Ross e roteiro de Kurt Busiek." },
    "21-era-de-apocalipse.jpg": { ano: "1995", d: "Uma realidade em que Charles Xavier morreu jovem e Apocalipse dominou o mundo. Os X-Men, liderados por Magneto, lutam para consertar a história." },
    "22-guerra-civil.jpg": { ano: "2006", d: "Uma lei de registro de super-heróis divide a Marvel: Homem de Ferro de um lado e Capitão América do outro." },
    "23-velho-logan.png": { ano: "2008", d: "Num futuro em que os vilões venceram, um Wolverine idoso e pacifista atravessa os Estados Unidos ao lado do Gavião Arqueiro cego." },
    "24-invasao-secreta.jpg": { ano: "2008", d: "Os Skrulls, alienígenas que mudam de forma, se infiltraram entre os heróis da Terra. Em quem ainda dá para confiar?" },
    "25-ms-marvel-2014.jpg": { ano: "2014", d: "Kamala Khan, uma adolescente de Jersey City, ganha poderes e assume o nome de Ms. Marvel. Uma heroína nova, divertida e cheia de coração." },
    "26-guerras-secretas-2015.jpg": { ano: "2015", d: "O multiverso Marvel chega ao fim e os fragmentos que restam formam o Mundo Bélico, governado pelo Deus Destino." },
    "27-imortal-hulk.png": { ano: "2018", d: "Bruce Banner não consegue morrer, e o Hulk que volta toda noite é mais sombrio do que nunca. Terror e super-heróis na premiada fase de Al Ewing." },
    "demolidor-um-dia-frio-no-inferno.jpg": { d: "Num futuro gelado, um Matt Murdock mais velho e sem seus sentidos aguçados volta a Hell's Kitchen. Roteiro de Charles Soule e arte de Steve McNiven." },
    "destino-2099-vol-02.jpg": { d: "Victor Von Doom desperta no ano de 2099 e decide retomar o trono da Latvéria em um futuro dominado por corporações." },
    "kid-venom-origens.jpg": { d: "A origem de Kid Venom: um garoto que se une a um simbionte, em uma história com visual inspirado nos mangás." },
    "mago-sup-1.jpg": { d: "Uma aventura mística na disputa pelo título de Mago Supremo, com magia, humor e personagens excêntricos." },
    "meia-noite-x-men-n-1.jpg": { d: "Os X-Men em uma história sombria e cheia de suspense, com Tempestade e Noturno enfrentando a ameaça dos vampiros." },
    "o-espetacular-homem-aranha-n-1000.jpg": { ano: "2022", d: "Edição comemorativa do número 1000 do Espetacular Homem-Aranha, com várias histórias e grandes artistas homenageando o herói." },
    "surfista-prateado-escuridao.jpg": { ano: "2019", d: "Lançado no passado distante, o Surfista Prateado enfrenta Knull, o deus dos simbiontes. De Donny Cates e Tradd Moore." },
    "venom-1.jpg": { d: "Eddie Brock e o simbionte Venom voltam em uma nova fase cheia de ação e terror, com ameaças ainda maiores do que as de antes." },
    "vingadores-armagedom-1.jpg": { d: "Os Vingadores se reúnem para enfrentar uma ameaça capaz de acabar com o mundo. Roteiro de Chip Zdarsky." },
    /* ---------- games ---------- */
    "05-miles-morales.jpg": { ano: "2020", genero: "Ação e aventura", d: "Miles Morales assume o papel de Homem-Aranha em Nova York durante o inverno, com poderes de bioeletricidade e camuflagem." },
    "06-marvels-avengers.png": { ano: "2020", genero: "Ação", d: "Kamala Khan reúne os Vingadores para salvar o mundo. Jogue com Capitão América, Homem de Ferro, Hulk, Thor e Viúva Negra." },
    "07-marvels-spider-man.png": { ano: "2018", genero: "Ação e aventura", d: "Um Peter Parker experiente balança por uma Nova York aberta e enfrenta o Senhor Negativo e o Sexteto Sinistro." },
    "08-ultimate-alliance-3.jpg": { ano: "2019", genero: "RPG de ação", d: "Monte sua equipe com dezenas de heróis Marvel e enfrente a Ordem Negra de Thanos na corrida pelas Joias do Infinito." },
    "09-lego-marvel-2.png": { ano: "2017", genero: "Aventura LEGO", d: "Heróis de várias épocas se unem contra Kang, o Conquistador, na cidade de Chronopolis. Diversão para jogar em família." },
    "10-marvel-cosmic-invasion.png": { genero: "Beat 'em up", d: "Pancadaria em estilo retrô com visual pixelado: escolha seu herói e enfrente Annihilus e a Onda de Aniquilação, sozinho ou com amigos." },
    "11-ultimate-alliance.png": { ano: "2006", genero: "RPG de ação", d: "Junte heróis da Marvel em equipes de quatro para impedir os Mestres do Mal do Doutor Destino." },
    "12-spider-man-2-2004.jpg": { ano: "2004", genero: "Ação e aventura", d: "O jogo do filme de 2004: balance livremente por Manhattan e enfrente o Doutor Octopus. Um clássico dos jogos do Aranha." },
    "13-wolverine-origins.jpg": { ano: "2009", genero: "Ação", d: "Inspirado no filme, mostra a fúria de Wolverine com combate brutal e as garras de adamantium em ação." },
    "14-marvel-vs-capcom-2.jpg": { ano: "2000", genero: "Luta", d: "Lutas em equipes de três com dezenas de personagens da Marvel e da Capcom. Um dos jogos de luta mais amados dos fliperamas." },
    "15-marvel-vs-capcom-3.jpg": { ano: "2011", genero: "Luta", d: "Heróis Marvel e personagens da Capcom se enfrentam em lutas rápidas de 3 contra 3, com visual de quadrinhos." },
    "16-lego-marvel.jpg": { ano: "2013", genero: "Aventura LEGO", d: "Explore Nova York com mais de cem personagens Marvel em LEGO para impedir Loki e o Doutor Destino." },
    "17-shattered-dimensions.jpg": { ano: "2010", genero: "Ação", d: "Quatro Homens-Aranha de dimensões diferentes, cada um com seu estilo, se unem para recuperar os pedaços de uma tábua mística." },
    "18-marvel-snap.png": { ano: "2022", genero: "Cartas", d: "Jogo de cartas rápido e gratuito: monte seu baralho com heróis e vilões Marvel e dispute partidas de poucos minutos." },
    "19-x-men-legends.png": { ano: "2004", genero: "RPG de ação", d: "Comande os X-Men, evolua os poderes de cada mutante e enfrente a Irmandade de Magneto." },
    "20-ultimate-spider-man.jpg": { ano: "2005", genero: "Ação", d: "Jogue como Homem-Aranha e como Venom em uma Nova York com visual de história em quadrinhos." },
    "22-marvel-maximum-collection.jpg": { genero: "Coletânea", d: "Coletânea de jogos clássicos da Marvel dos fliperamas e consoles antigos, reunidos em um só lugar." },
    "23-marvel-vs-capcom-fighting-collection.jpg": { ano: "2024", genero: "Luta (coletânea)", d: "Coletânea com os clássicos de luta da Marvel e da Capcom dos fliperamas, incluindo Marvel vs. Capcom 2." },
    "24-marvel-vs-capcom-infinite.jpg": { ano: "2017", genero: "Luta", d: "Lutas em duplas com heróis Marvel e personagens da Capcom, usando as Joias do Infinito para mudar o rumo da partida." }
};

function adicionarAcervo(categoria, diretorio, produtos) {
    produtos.forEach(([arquivo, nome, preco], indice) => {
        const ajustes = diretorio === "games" ? AJUSTES_JOGOS[arquivo] || {} : {};
        const imagem = `assets/img/produtos/${diretorio}/${ajustes.imagem || arquivo}`;
        if (Loja.produtos.some((produto) => produto.imagens?.includes(imagem))) return;
        const tem = (chave) => Object.prototype.hasOwnProperty.call(ajustes, chave);
        preco = ajustes.preco ?? preco;

        Loja.produtos.push({
            id: `acervo-${categoria}-${arquivo.replace(/\.[^.]+$/, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`,
            nome: ajustes.nome || nome,
            categoria,
            preco,
            precoAntigo: tem("precoAntigo") ? ajustes.precoAntigo || undefined : preco > 0 && indice % 5 === 2 ? Number((preco * 1.18).toFixed(2)) : undefined,
            tag: tem("tag") ? ajustes.tag || undefined : preco === 0 ? "Gratuito" : (categoria === "games" && preco >= 249.9) ? "Pré-venda" : indice % 7 === 0 ? "Novo" : undefined,
            variantes: ajustes.variantes,
            nota: Number((4.4 + ((indice * 7) % 6) / 10).toFixed(1)),
            avaliacoes: ajustes.avaliacoes ?? 18 + ((indice * 23) % 180),
            estoque: preco === 0 ? 999 : 8 + ((indice * 5) % 28),
            destaque: indice % 11 === 0 ? "lancamento" : indice % 9 === 0 ? "mais-vendido" : undefined,
            imagens: [imagem],
            descricao: (TEXTOS_ACERVO[arquivo] || {}).d || `${nome}, edição da Marvel disponível na loja.`,
            detalhes: categoria === "hq"
                ? [["Formato", "Edição encadernada"], ["Idioma", "Português"], ["Editora original", "Marvel Comics"]]
                    .concat(TEXTOS_ACERVO[arquivo]?.ano ? [["Publicação original", TEXTOS_ACERVO[arquivo].ano]] : [])
                : [["Tipo", preco === 0 ? "Jogo gratuito" : "Jogo"]]
                    .concat(TEXTOS_ACERVO[arquivo]?.genero ? [["Gênero", TEXTOS_ACERVO[arquivo].genero]] : [])
                    .concat(TEXTOS_ACERVO[arquivo]?.ano ? [["Lançamento", TEXTOS_ACERVO[arquivo].ano]] : [])
                    .concat([["Entrega", preco === 0 ? "Download gratuito" : "Digital ou física"]])
                    .concat(ajustes.variantes ? [["Plataforma", "Escolha acima, antes de comprar"]] : [])
        });
    });
}

adicionarAcervo("hq", "hq", ACERVO.hq);
adicionarAcervo("games", "games", ACERVO.games);

/* =====================================================================
   FUNKO POP — ficam dentro da categoria "brinquedos"
   Sem avaliações de exemplo: as notas aparecem quando os clientes avaliarem.
   ===================================================================== */
const FOTOS_FUNKO = {
    "funko-capitao-america-martelo-573": [
        "assets/img/produtos/funko-capitao-america-martelo-573-1.webp",
        "assets/img/produtos/funko-capitao-america-martelo-573-2.webp"
    ],
    "funko-dogpool-1401": [
        "assets/img/produtos/funko-dogpool-1401-1.webp",
        "assets/img/produtos/funko-dogpool-1401-2.webp",
        "assets/img/produtos/funko-dogpool-1401-3.webp"
    ],
    "funko-doutor-destino-mech-strike-990": [
        "assets/img/produtos/funko-doutor-destino-mech-strike-990-1.webp",
        "assets/img/produtos/funko-doutor-destino-mech-strike-990-2.webp"
    ],
    "funko-feiticeira-escarlate-1575": [
        "assets/img/produtos/funko-feiticeira-escarlate-1575-1.webp",
        "assets/img/produtos/funko-feiticeira-escarlate-1575-2.webp"
    ],
    "funko-fera-x-men-97-1611": [
        "assets/img/produtos/funko-fera-x-men-97-1611-1.webp",
        "assets/img/produtos/funko-fera-x-men-97-1611-2.webp"
    ],
    "funko-groot-capitao-america-1392": [
        "assets/img/produtos/funko-groot-capitao-america-1392-1.webp",
        "assets/img/produtos/funko-groot-capitao-america-1392-2.webp"
    ],
    "funko-groot-holiday-399": [
        "assets/img/produtos/funko-groot-holiday-399-1.webp",
        "assets/img/produtos/funko-groot-holiday-399-2.webp"
    ],
    "funko-hulk-assemble-deluxe-585": [
        "assets/img/produtos/funko-hulk-assemble-deluxe-585-1.webp",
        "assets/img/produtos/funko-hulk-assemble-deluxe-585-2.webp"
    ],
    "funko-mulher-hulk-gala-1127": [
        "assets/img/produtos/funko-mulher-hulk-gala-1127-1.webp",
        "assets/img/produtos/funko-mulher-hulk-gala-1127-2.webp"
    ],
    "funko-spider-man-deluxe-1462": [
        "assets/img/produtos/funko-spider-man-deluxe-1462-1.webp",
        "assets/img/produtos/funko-spider-man-deluxe-1462-2.webp"
    ],
    "funko-thor-amor-e-trovao-1040": [
        "assets/img/produtos/funko-thor-amor-e-trovao-1040-1.webp",
        "assets/img/produtos/funko-thor-amor-e-trovao-1040-2.webp"
    ],
    "funko-tony-stark-1354": [
        "assets/img/produtos/funko-tony-stark-1354-1.webp",
        "assets/img/produtos/funko-tony-stark-1354-2.webp",
        "assets/img/produtos/funko-tony-stark-1354-3.webp"
    ]
};

function funkoPop(p) {
    return {
        categoria: "brinquedos",
        tipo: "funko",
        nota: 0, avaliacoes: 0,
        estoque: 10,
        imagens: FOTOS_FUNKO[p.id] || [],
        capa: { c1: p.cor || "#6a1b9a", c2: "#111", simbolo: `#${p.numero}`, sub: "Funko Pop!" },
        descricao: `${p.chamada} Colecionável Funko Pop! de vinil, número ${p.numero} da coleção Marvel. Vem na caixa com visor, ideal para colecionar e decorar a estante.`,
        detalhes: [["Código", p.sku], ["Número", String(p.numero)], ["Marca", "Funko"], ["Material", "Vinil"]],
        ...p
    };
}

const FUNKO_POPS = [
    funkoPop({ id: "funko-tony-stark-1354", sku: "MVFPMIMTS1354", numero: 1354, nome: "Funko Pop! Marvel Iron Man Tony Stark #1354", preco: 809.91, cor: "#b71c1c", chamada: "Tony Stark, o gênio por trás da armadura do Homem de Ferro." }),
    funkoPop({ id: "funko-thor-amor-e-trovao-1040", sku: "MVFPMTAET1040", numero: 1040, nome: "Funko Pop! Marvel Thor: Amor e Trovão #1040", preco: 149.63, cor: "#1f4fa8", chamada: "Thor no visual do filme Thor: Amor e Trovão." }),
    funkoPop({ id: "funko-capitao-america-martelo-573", sku: "MVFPCAMTAE573", numero: 573, nome: "Funko Pop! Capitão América com Martelo do Thor — Vingadores: Ultimato #573", preco: 150.35, cor: "#1565c0", chamada: "A cena épica de Vingadores: Ultimato em que o Capitão América ergue o Mjolnir." }),
    funkoPop({ id: "funko-groot-capitao-america-1392", sku: "MVFPMWAGGACA1392", numero: 1392, nome: "Funko Pop! We Are Groot — Groot como Capitão América #1392", preco: 129.9, cor: "#6b4f2a", chamada: "Da coleção We Are Groot: o Groot vestido de Capitão América." }),
    funkoPop({ id: "funko-groot-holiday-399", sku: "MVFPMHG399", numero: 399, nome: "Funko Pop! Marvel Holiday Groot #399", preco: 159.0, cor: "#2e7d32", chamada: "O Groot em clima de festas de fim de ano." }),
    funkoPop({ id: "funko-spider-man-deluxe-1462", sku: "MVFPDSMC1462", numero: 1462, nome: "Funko Pop! Deluxe Spider-Man #1462", preco: 612.0, cor: "#c62828", chamada: "Edição Deluxe do Homem-Aranha, maior e mais detalhada." }),
    funkoPop({ id: "funko-hulk-assemble-deluxe-585", sku: "MVFPMAHAD585", numero: 585, nome: "Funko Pop! Deluxe Marvel Avengers Hulk Assemble #585", preco: 290.18, cor: "#2e7d32", chamada: "Edição Deluxe da série Avengers Assemble com o Hulk." }),
    funkoPop({ id: "funko-doutor-destino-mech-strike-990", sku: "MVFPMMSMHDD990", numero: 990, nome: "Funko Pop! Marvel Mech Strike Monster Hunters Doutor Destino #990", preco: 145.0, cor: "#1b5e20", chamada: "O Doutor Destino da série Mech Strike: Monster Hunters." }),
    funkoPop({ id: "funko-feiticeira-escarlate-1575", sku: "MVFPMWMSW1575", numero: 1575, nome: "Funko Pop! Marvel Wanda Maximoff Feiticeira Escarlate #1575", preco: 389.9, cor: "#880e4f", chamada: "Wanda Maximoff como a Feiticeira Escarlate." }),
    funkoPop({ id: "funko-mulher-hulk-gala-1127", sku: "MVFPMSHDVDG1127", numero: 1127, nome: "Funko Pop! Marvel Mulher-Hulk de Vestido de Gala #1127", preco: 149.99, cor: "#2e7d32", chamada: "A Mulher-Hulk de vestido de gala, da série Mulher-Hulk: Defensora de Heróis." }),
    funkoPop({ id: "funko-dogpool-1401", sku: "MVFPMDEWD1401", numero: 1401, nome: "Funko Pop! Marvel Deadpool & Wolverine Dogpool #1401", preco: 489.9, cor: "#b71c1c", chamada: "O Dogpool, a versão canina do Deadpool, do filme Deadpool & Wolverine." }),
    funkoPop({ id: "funko-fera-x-men-97-1611", sku: "MVFPMBMXM97FETC1611", numero: 1611, nome: "Funko Pop! Marvel X-Men '97 Fera em Traje Casual #1611", preco: 199.99, cor: "#1a3d8f", chamada: "O Fera em traje casual, da animação X-Men '97." })
];

Loja.produtos.push(...FUNKO_POPS);

/* ===================== BONECOS ARTICULADOS OLYMPUS (Hasbro) =====================
   Recuperados do backup de 25/11 (fotos em assets/img/produtos/olympus-*.webp,
   conferidas uma a uma). Corrigidos: código do Venom e do Thanos (estavam repetidos)
   e altura do Groot (a caixa mostra 23 cm). */
const OLYMPUS_PADRAO = "Movimento: articulações nos braços, pernas e cabeça para criar poses de ação. Material: plástico rígido (ABS/PVC) resistente. Indicado a partir de 4 anos.";

function bonecoOlympus(p) {
    const fotos = p.fotos || 2;
    return {
        categoria: "brinquedos",
        tipo: "boneco",
        nota: 0, avaliacoes: 0,
        estoque: 10,
        imagens: Array.from({ length: fotos }, (_, i) => `assets/img/produtos/${p.id}-${i + 1}.webp`),
        capa: { c1: p.cor || "#e62429", c2: "#14231b", simbolo: p.simbolo || "M", sub: "Linha Olympus" },
        descricao: p.descricao || `${p.chamada} ${OLYMPUS_PADRAO}`,
        detalhes: [["Código", p.sku], ["Linha", "Olympus (articulado)"], ["Material", "Plástico rígido (ABS/PVC)"], ["Idade", "A partir de 4 anos"]],
        ...p
    };
}

const BONECOS_OLYMPUS = [
    bonecoOlympus({
        id: "olympus-groot", sku: "MVBAOG", nome: "Boneco Articulado Olympus Groot", preco: 59.9, cor: "#6b4f2a", simbolo: "G",
        descricao: "Boneco articulado Groot Marvel de 23 cm! Visual: textura realista de casca de árvore em marrom com detalhes em verde musgo. Movimento: vários pontos de articulação na cabeça, braços e pernas para poses dinâmicas. Material: plástico rígido (ABS/PVC) de alta durabilidade. Indicado para crianças e colecionadores a partir de 4 anos.",
        detalhes: [["Código", "MVBAOG"], ["Altura", "23 cm"], ["Material", "Plástico rígido (ABS/PVC)"], ["Idade", "A partir de 4 anos"]]
    }),
    bonecoOlympus({
        id: "olympus-homem-de-ferro", sku: "MVBAOHF", nome: "Boneco Articulado Olympus Homem de Ferro", preco: 69.99, cor: "#b71c1c", simbolo: "HF", fotos: 3,
        descricao: "Visual: armadura vermelha e dourada com acabamento metalizado e o Reator Arc moldado no peito. Movimento: articulações nos braços, pernas e cabeça para simular poses de voo e combate. Material: plástico rígido (ABS/PVC) resistente. Indicado a partir de 4 anos."
    }),
    bonecoOlympus({ id: "olympus-thor", sku: "MVBAOT", nome: "Boneco Articulado Olympus Thor", preco: 54.9, cor: "#1f4fa8", simbolo: "T", chamada: "O Deus do Trovão pronto para a batalha." }),
    bonecoOlympus({ id: "olympus-hulk", sku: "MVBAOH", nome: "Boneco Articulado Olympus Hulk", preco: 96.9, cor: "#2e7d32", simbolo: "H", chamada: "O gigante esmeralda em versão grandona e cheia de força." }),
    bonecoOlympus({ id: "olympus-venom", sku: "MVBAOV", nome: "Boneco Articulado Olympus Venom", preco: 94.91, cor: "#212121", simbolo: "V", chamada: "O simbionte mais famoso, com visual preto e branco marcante." }),
    bonecoOlympus({ id: "olympus-homem-aranha", sku: "MVBAOHA", nome: "Boneco Articulado Olympus Homem-Aranha", preco: 69.9, cor: "#c62828", simbolo: "HA", chamada: "O amigo da vizinhança com o uniforme clássico vermelho e azul." }),
    bonecoOlympus({ id: "olympus-capitao-america", sku: "MVBAOCA", nome: "Boneco Articulado Olympus Capitão América", preco: 85.89, cor: "#1565c0", simbolo: "★", chamada: "O primeiro Vingador com o uniforme patriótico azul, vermelho e branco." }),
    bonecoOlympus({ id: "olympus-capita-marvel", sku: "MVBAOCM", nome: "Boneco Articulado Olympus Capitã Marvel", preco: 49.0, cor: "#283593", simbolo: "CM", chamada: "Carol Danvers, uma das heroínas mais poderosas do universo." }),
    bonecoOlympus({ id: "olympus-miles-morales", sku: "MVBAOMM", nome: "Boneco Articulado Olympus Miles Morales", preco: 77.9, cor: "#111111", simbolo: "MM", chamada: "O Homem-Aranha Miles Morales com o traje preto e vermelho." }),
    bonecoOlympus({ id: "olympus-wolverine", sku: "MVBAOW", nome: "Boneco Articulado Olympus Wolverine", preco: 61.99, cor: "#f2b705", simbolo: "W", chamada: "O mutante mais casca-grossa dos X-Men, com o uniforme amarelo e azul." }),
    bonecoOlympus({
        id: "olympus-pantera-negra", sku: "MVBAOPN", nome: "Boneco Articulado Olympus Pantera Negra", preco: 78.99, cor: "#4a148c", simbolo: "PN",
        descricao: "Visual: traje de Vibranium preto com detalhes e texturas geométricas em relevo e garras moldadas nas mãos. Movimento: articulações nos braços, pernas e pescoço para poses de combate ágeis e felinas. Material: plástico rígido de alta resistência. Indicado a partir de 4 anos."
    }),
    bonecoOlympus({
        id: "olympus-thanos", sku: "MVBAOTN", nome: "Boneco Articulado Olympus Thanos", preco: 118.75, cor: "#6a1b9a", simbolo: "T",
        descricao: "Visual: visual robusto com armadura dourada e azul. Movimento: corpo articulado nos principais pontos para poses de comando e poder. Material: plástico rígido reforçado. Indicado a partir de 4 anos."
    }),
    bonecoOlympus({
        id: "olympus-carnificina", sku: "MVBAOC", nome: "Boneco Articulado Olympus Carnificina", preco: 79.99, cor: "#b71c1c", simbolo: "C",
        descricao: "Visual: simbionte vermelho e preto com texturas de gavinhas caóticas espalhadas pelo corpo. Movimento: membros articulados para recriar as poses agressivas e instáveis do vilão. Material: plástico rígido com detalhes texturizados. Indicado a partir de 4 anos."
    })
];

Loja.produtos.push(...BONECOS_OLYMPUS);

/* procura um produto pelo id */
Loja.buscarProduto = function (id) {
    return Loja.produtos.find((p) => p.id === id) || null;
};

/* o produto existe no catálogo? (o id pode ter saído da loja) */
Loja.aVenda = function (produto) {
    return Boolean(produto);
};

/* procura uma categoria pelo id */
Loja.buscarCategoria = function (id) {
    return Loja.categorias.find((c) => c.id === id) || null;
};


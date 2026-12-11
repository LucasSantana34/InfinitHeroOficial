/* =====================================================================
   BLOG (página blog.html)
   Notícias, guias e lançamentos. Textos escritos para a loja.

   Campos de cada matéria:
     id          identificador (vai na URL: blog.html?post=...)
     titulo      título da matéria
     categoria   filmes | series | games | hq | brinquedos | loja
     data        "AAAA-MM-DD"
     tempo       minutos de leitura
     imagem      foto da capa (qualquer imagem da pasta assets/img)
     posicao     (opcional) qual parte da imagem aparece no cartão, ex.: "50% 20%"
     destaque    true = aparece grande no topo do blog (a mais recente com true)
     resumo      uma ou duas frases
     corpo       o texto, em blocos:
                   "texto"                    parágrafo
                   ["t", "Subtítulo"]         subtítulo
                   ["lista", ["a", "b"]]      lista
                   ["frase", "texto"]         citação em destaque
                   ["img", "caminho", "legenda"]          imagem larga no meio do texto
                   ["img", "caminho", "legenda", "lado"]  imagem em pé, ao lado do texto
                   ["posteres", ["id", "id"]]  fileira de pôsteres de filmes/séries (ids de historias.js)
                   ["produto", "id"]          produto da loja com botão de compra (id de produtos.js)
                   ["cupom", "CODIGO"]        caixa de cupom com botão de copiar
     historias   (opcional) ids de filmes/séries (historias.js) citados
     produtos    (opcional) ids de produtos da loja (produtos.js) citados
   Para publicar uma matéria nova, copie um bloco e troque os textos.
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.categoriasBlog = [
    { id: "filmes", nome: "Filmes", cor: "#e62429" },
    { id: "series", nome: "Séries", cor: "#7b2ff7" },
    { id: "games", nome: "Games", cor: "#1e7bff" },
    { id: "hq", nome: "HQs", cor: "#ff8a00" },
    { id: "brinquedos", nome: "Brinquedos", cor: "#17a34a" },
    { id: "loja", nome: "Novidades da loja", cor: "#14231b" }
];

Loja.blog = [
    {
        id: "vingadores-doomsday-guia", destaque: true,
        titulo: "Vingadores: Doomsday: tudo o que você precisa saber antes da estreia",
        categoria: "filmes", data: "2026-11-28", tempo: 6,
        imagem: "assets/img/banners/hero.avif", posicao: "55% 40%",
        resumo: "Três universos, o Doutor Destino no centro de tudo e o começo do capítulo final da Saga do Multiverso. Preparamos o guia completo para você chegar ao cinema por dentro da história.",
        corpo: [
            "O próximo grande encontro dos heróis chega aos cinemas em dezembro. Vingadores: Doomsday coloca frente a frente personagens de universos diferentes diante de uma ameaça que pode apagar todos eles. E quem está no centro da crise é Victor von Doom, o Doutor Destino.",
            ["t", "Quem é o vilão"],
            ["img", "assets/img/historias/vingadores-doomsday.jpg", "Vingadores: Doomsday reúne heróis de três universos.", "lado"],
            "Gênio da ciência e da magia, Destino é um dos vilões mais importantes dos quadrinhos da Marvel e o maior inimigo do Quarteto Fantástico. No filme, ele é vivido por Robert Downey Jr., que volta à Marvel depois de mais de uma década como Tony Stark.",
            ["frase", "Três universos. Uma ameaça: Destino."],
            ["t", "O que rever antes"],
            "Não é obrigatório ver tudo, mas estes títulos ajudam a entender quem está chegando e por quê:",
            ["posteres", ["vingadores-ultimato", "loki", "thunderbolts", "quarteto-fantastico-primeiros-passos", "capitao-america-admiravel-mundo-novo"]],
            ["lista", [
                "Vingadores: Ultimato: o fim da Saga do Infinito e o ponto de partida de tudo.",
                "Loki: as duas temporadas explicam como o multiverso se abriu.",
                "Thunderbolts*: apresenta a equipe de Yelena que deve ganhar espaço.",
                "Quarteto Fantástico: Primeiros Passos: a família que chega de outro universo.",
                "Capitão América: Admirável Mundo Novo: Sam Wilson como o novo líder."
            ]],
            ["t", "Quem já está confirmado"],
            "A lista de heróis é enorme. Entre os nomes da história estão Thor, Sam Wilson, Yelena Belova, Shang-Chi, Reed Richards e Sue Storm, além de membros dos X-Men. É a primeira vez que Vingadores, Quarteto e mutantes dividem a mesma trama no cinema.",
            ["img", "assets/img/personagens/yelena-belova.webp", "Yelena Belova, líder dos Thunderbolts, é um dos nomes da história."],
            "Na loja, o Funko Pop do Doutor Destino e as HQs de Guerras Secretas são o melhor jeito de entrar no clima.",
            ["produto", "funko-doutor-destino-mech-strike-990"]
        ],
        historias: ["vingadores-doomsday", "vingadores-ultimato", "loki", "thunderbolts", "quarteto-fantastico-primeiros-passos"],
        produtos: ["funko-doutor-destino-mech-strike-990", "hq-guerras-secretas", "acervo-hq-26-guerras-secretas-2015"]
    },
    {
        id: "hqs-antes-de-doomsday",
        titulo: "5 HQs para ler antes de Vingadores: Doomsday",
        categoria: "hq", data: "2026-11-24", tempo: 5,
        imagem: "assets/img/produtos/hq/16-guerras-secretas-1984.png", posicao: "50% 20%",
        resumo: "Multiverso, Destino e o fim de tudo: as histórias em quadrinhos que inspiram o próximo filme dos Vingadores e onde encontrá-las.",
        corpo: [
            "Os filmes da Marvel sempre pegam ideias emprestadas dos quadrinhos. Se você quer chegar ao cinema entendendo as referências, estas cinco histórias são o melhor ponto de partida.",
            ["t", "1. Guerras Secretas (1984)"],
            "A primeira grande saga em que heróis e vilões são levados para um planeta distante para lutar. O Doutor Destino rouba a cena e mostra por que é tão perigoso.",
            ["produto", "hq-guerras-secretas"],
            ["t", "2. Guerras Secretas (2015)"],
            "O multiverso desmorona e o que sobra vira o Mundo Bélico, um planeta governado pelo Deus Destino. É a principal inspiração para a fase final da Saga do Multiverso.",
            ["produto", "acervo-hq-26-guerras-secretas-2015"],
            ["t", "3. Desafio Infinito"],
            "Thanos e a Manopla do Infinito. Um clássico que mostra o que acontece quando alguém tem poder demais nas mãos.",
            ["produto", "acervo-hq-19-desafio-infinito"],
            ["t", "4. Destino 2099"],
            "Uma visão do futuro em que Destino continua sendo o centro do tabuleiro.",
            ["produto", "acervo-hq-destino-2099-vol-02"],
            ["t", "5. Vingadores: Armagedom"],
            "Uma leitura mais recente, com a equipe enfrentando uma ameaça de proporções cósmicas.",
            ["produto", "acervo-hq-vingadores-armagedom-1"],
            ["frase", "Todas estão disponíveis na loja, algumas com edição em pré-venda."]
        ],
        produtos: ["hq-guerras-secretas", "acervo-hq-26-guerras-secretas-2015", "acervo-hq-19-desafio-infinito", "acervo-hq-destino-2099-vol-02", "acervo-hq-vingadores-armagedom-1"]
    },
    {
        id: "homem-aranha-um-novo-dia",
        titulo: "Homem-Aranha: Um Novo Dia: o recomeço de Peter Parker",
        categoria: "filmes", data: "2026-11-18", tempo: 4,
        imagem: "assets/img/personagens/peter-parker.webp", posicao: "50% 20%",
        resumo: "O mundo esqueceu quem é Peter Parker, mas o herói continua. O que esperar do novo capítulo do Homem-Aranha.",
        corpo: [
            "No fim de Sem Volta para Casa, um feitiço apagou Peter Parker da memória de todos, inclusive de MJ e de Ned. Um Novo Dia mostra o herói recomeçando sozinho em Nova York.",
            ["t", "Sozinho na cidade"],
            ["img", "assets/img/historias/homem-aranha-um-novo-dia.jpg", "Homem-Aranha: Um Novo Dia.", "lado"],
            "Sem amigos, sem a ajuda da tecnologia de Tony Stark e sem ninguém que saiba seu segredo, Peter volta ao básico: um rapaz do Queens tentando pagar as contas e proteger o bairro.",
            ["t", "Novos rostos"],
            "Vilões como Escorpião passam a fazer parte da vida do herói, e Frank Castle, o Justiceiro, também cruza o caminho dele.",
            ["frase", "O mundo esqueceu Peter Parker. O herói continua."],
            "Para acompanhar, o boneco articulado e o Funko Deluxe do Homem-Aranha estão entre os mais vendidos da loja.",
            ["produto", "boneco-homem-aranha"],
            ["produto", "funko-spider-man-deluxe-1462"]
        ],
        historias: ["homem-aranha-um-novo-dia", "homem-aranha-sem-volta-para-casa"],
        produtos: ["boneco-homem-aranha", "funko-spider-man-deluxe-1462", "lego-homem-aranha-grande"]
    },
    {
        id: "games-mais-esperados",
        titulo: "Marvel's Wolverine e Marvel Tōkon: os games mais esperados",
        categoria: "games", data: "2026-11-12", tempo: 4,
        imagem: "assets/img/banners/wolverine.jpg", posicao: "50% 30%",
        resumo: "Ação brutal com o mutante das garras de adamantium e luta em equipe no estilo anime. Os dois lançamentos que estão em pré-venda na loja.",
        corpo: [
            "Dois dos jogos mais aguardados do ano são da Marvel, e cada um vai para um lado bem diferente.",
            ["t", "Marvel's Wolverine"],
            "Dos mesmos criadores dos jogos do Homem-Aranha no PlayStation, o game promete uma aventura mais madura e violenta, com Logan no centro da história. Já está em pré-venda.",
            ["produto", "game-wolverine"],
            ["t", "Marvel Tōkon: Fighting Souls"],
            ["img", "assets/img/banners/tokon.jpg", "Marvel Tōkon: Fighting Souls aposta no visual de anime."],
            "Um jogo de luta em equipes, com visual inspirado em anime e heróis clássicos em versões estilizadas. Ideal para jogar com os amigos.",
            ["produto", "game-tokon"],
            ["lista", [
                "Os dois estão em pré-venda com preço especial.",
                "Na compra, o game é enviado assim que for lançado.",
                "O controle de PS5 do Homem-Aranha completa o setup."
            ]]
        ],
        produtos: ["game-wolverine", "game-tokon", "controle-homem-aranha", "acervo-games-10-marvel-cosmic-invasion"]
    },
    {
        id: "series-2026",
        titulo: "Vision Quest e Wonder Man: as séries que marcam 2026",
        categoria: "series", data: "2026-11-05", tempo: 5,
        imagem: "assets/img/banners/vision-quest.jpg", posicao: "50% 35%",
        resumo: "Uma máquina em busca da própria humanidade e um ator tentando esconder seus poderes em Hollywood. Conheça as apostas da Marvel na TV.",
        corpo: [
            ["t", "Vision Quest"],
            ["img", "assets/img/personagens/visao.webp", "O Visão, agora em busca da própria identidade.", "lado"],
            "O Visão volta, agora numa versão branca, sem as memórias que tinha. A série acompanha a jornada dele para descobrir quem é, enquanto fantasmas do passado, como Ultron, voltam a rondar.",
            ["frase", "Ele é a soma das memórias ou das escolhas?"],
            ["t", "Wonder Man"],
            ["img", "assets/img/historias/wonder-man.jpg", "Wonder Man brinca com os bastidores de Hollywood.", "lado"],
            "Simon Williams é um ator tentando decolar em Hollywood. Ao lado de Trevor Slattery, o ator que já fingiu ser o Mandarim, ele corre atrás de um papel que pode mudar sua vida, enquanto esconde superpoderes que podem acabar com a carreira.",
            "As duas séries mostram um lado mais pessoal e menos explosivo do universo Marvel, e por isso estão entre as mais comentadas do ano.",
            ["t", "Para entrar no clima"],
            "Antes de Vision Quest, vale rever onde a história do Visão parou:",
            ["posteres", ["vingadores-era-de-ultron", "vingadores-guerra-infinita", "wandavision"]]
        ],
        historias: ["vision-quest", "wonder-man", "wandavision"],
        produtos: ["hq-visao"]
    },
    {
        id: "lego-marvel-novos",
        titulo: "Chegaram os novos sets LEGO Marvel",
        categoria: "brinquedos", data: "2026-10-30", tempo: 3,
        imagem: "assets/img/produtos/brinquedos/lego-homem-aranha-grande.jpg", posicao: "50% 50%",
        resumo: "Do Homem-Aranha gigante ao duelo contra o Hulk: os lançamentos de LEGO que acabaram de chegar à loja.",
        corpo: [
            "Os sets LEGO Marvel são os presentes mais procurados de fim de ano, e a loja acaba de receber as novidades.",
            ["lista", [
                "Homem-Aranha grande: um modelo para montar e expor, cheio de detalhes.",
                "Homem-Aranha contra Hulk: ação para brincar, com peças que se movem.",
                "Homem de Ferro contra Ultron: a batalha da Era de Ultron em blocos.",
                "Groot e Venom: dois personagens para montar em versão gigante."
            ]],
            ["produto", "lego-homem-aranha-grande"],
            ["produto", "lego-homem-aranha-hulk"],
            ["frase", "Dica: os sets maiores esgotam rápido no fim do ano."],
            "Todos os sets têm frete grátis a partir de R$ 200 e podem ser parcelados em até 3 vezes sem juros."
        ],
        produtos: ["lego-homem-aranha-grande", "lego-homem-aranha-hulk", "lego-homem-de-ferro-ultron", "lego-groot-venom"]
    },
    {
        id: "funko-mais-procurados",
        titulo: "Funko Pop: as figuras mais procuradas do mês",
        categoria: "brinquedos", data: "2026-10-22", tempo: 3,
        imagem: "assets/img/produtos/funko-feiticeira-escarlate-1575-1.webp", posicao: "50% 40%",
        resumo: "Feiticeira Escarlate, Doutor Destino, Dogpool e Fera de X-Men '97 estão entre os Funkos que mais saíram nas últimas semanas.",
        corpo: [
            "Colecionar Funko Pop virou mania, e alguns personagens somem das prateleiras mais rápido que outros. Estes foram os mais procurados do mês:",
            ["lista", [
                "Feiticeira Escarlate: um clássico para quem ama WandaVision.",
                "Doutor Destino Mech Strike: o vilão do momento.",
                "Dogpool: o cachorro mais famoso do multiverso.",
                "Fera de X-Men '97: direto da animação que virou fenômeno."
            ]],
            ["produto", "funko-feiticeira-escarlate-1575"],
            ["produto", "funko-dogpool-1401"],
            ["frase", "Confira o número na caixa: ele organiza a coleção e mostra a raridade da figura."]
        ],
        historias: ["wandavision", "deadpool-e-wolverine", "x-men-97"],
        produtos: ["funko-feiticeira-escarlate-1575", "funko-doutor-destino-mech-strike-990", "funko-dogpool-1401", "funko-fera-x-men-97-1611"]
    },
    {
        id: "x-men-97-fenomeno",
        titulo: "X-Men '97: por que a animação virou fenômeno",
        categoria: "series", data: "2026-10-15", tempo: 4,
        imagem: "assets/img/banners/xmen97.jpg", posicao: "50% 30%",
        resumo: "A continuação do desenho dos anos 90 conquistou fãs antigos e novos. Explicamos o sucesso.",
        corpo: [
            "Quem cresceu nos anos 90 lembra da abertura de X-Men na TV. A Marvel trouxe a animação de volta, continuando a história de onde parou, e o resultado surpreendeu.",
            ["t", "Respeito ao original"],
            ["img", "assets/img/historias/x-men-97.jpg", "X-Men '97 continua a animação dos anos 90.", "lado"],
            "O visual, a música e o jeito de cada personagem foram mantidos. Ao mesmo tempo, a série tem uma animação muito mais caprichada e histórias mais adultas.",
            ["t", "Coragem nas escolhas"],
            "Com o Professor X fora de cena, Magneto assume a escola, e a equipe enfrenta perdas que mudam tudo. Muitos fãs consideram uma das melhores produções da Marvel.",
            ["frase", "Os mutantes nunca estiveram tão em alta."],
            "Para os colecionadores, o Fera de X-Men '97 virou um dos Funkos mais disputados:",
            ["produto", "funko-fera-x-men-97-1611"]
        ],
        historias: ["x-men-97"],
        produtos: ["funko-fera-x-men-97-1611", "hq-dias-de-um-futuro-esquecido", "acervo-hq-09-x-men-1"]
    },
    {
        id: "ordem-saga-multiverso",
        titulo: "Guia: a ordem certa para maratonar a Saga do Multiverso",
        categoria: "filmes", data: "2026-10-08", tempo: 7,
        imagem: "assets/img/historias/loki.jpg", posicao: "50% 20%",
        resumo: "Filmes e séries das fases 4, 5 e 6 em uma lista só, para você não se perder entre universos.",
        corpo: [
            "Desde Ultimato, a Marvel lançou muita coisa entre cinema e streaming. Esta é uma ordem simples, por data de lançamento, para acompanhar a Saga do Multiverso sem pular nada importante.",
            ["t", "O essencial"],
            ["posteres", ["wandavision", "loki", "homem-aranha-sem-volta-para-casa", "doutor-estranho-multiverso-da-loucura", "homem-formiga-quantumania", "deadpool-e-wolverine", "thunderbolts", "quarteto-fantastico-primeiros-passos"]],
            ["t", "Para ir além"],
            "What If...? mostra versões alternativas dos heróis, e Marvel Zombies leva uma dessas realidades ao limite. São ótimas para quem quer entender o tamanho do multiverso.",
            ["posteres", ["what-if", "marvel-zombies"]],
            ["frase", "Na página de Filmes, as histórias estão separadas por fase."]
        ],
        historias: ["wandavision", "loki", "homem-aranha-sem-volta-para-casa", "doutor-estranho-multiverso-da-loucura", "deadpool-e-wolverine", "what-if"]
    },
    {
        id: "cupom-primeira-compra",
        titulo: "Primeira compra? Use o cupom HERO10",
        categoria: "loja", data: "2026-10-01", tempo: 2,
        imagem: "assets/img/banners/banner-brinquedos.webp", posicao: "50% 50%",
        resumo: "10% de desconto em todo o site na primeira compra, frete grátis acima de R$ 200 e parcelamento em 3 vezes sem juros.",
        corpo: [
            "Quer começar a coleção? Na primeira compra, use o cupom HERO10 no carrinho e ganhe 10% de desconto em qualquer produto.",
            ["cupom", "HERO10"],
            ["t", "Mais vantagens"],
            ["lista", [
                "Vale para HQs, games e brinquedos.",
                "Frete grátis a partir de R$ 200.",
                "Parcelamento em até 3 vezes sem juros.",
                "Pix com 5% de desconto."
            ]],
            ["frase", "Lembrete: esta é uma loja de demonstração (projeto educacional) e nenhuma compra é cobrada."]
        ]
    }
];

/* =====================================================================
   GALERIA DO BLOG (faixa "Galeria" no meio de blog.html)
   Cada aba tem uma lista de itens: [arquivo, título]
   vídeos: [arquivo do vídeo, título, imagem de capa]
   ===================================================================== */
Loja.galeria = [
    { id: "wallpapers", nome: "Wallpapers", formato: "largo", revista: { titulo: "Galeria", capa: "assets/img/banners/hero.avif", cor: "#e62429" }, itens: [
        ["assets/img/banners/hero.avif", "Doutor Destino"],
        ["assets/img/banners/tokon.jpg", "Marvel Tōkon: Fighting Souls"],
        ["assets/img/banners/xmen97.jpg", "X-Men '97"],
        ["assets/img/banners/wolverine.jpg", "Marvel's Wolverine"],
        ["assets/img/banners/serie-loki.jpg", "Loki"],
        ["assets/img/banners/serie-wandavision.jpg", "WandaVision"],
        ["assets/img/banners/serie-demolidor.jpg", "Demolidor"],
        ["assets/img/banners/serie-cavaleiro-da-lua.jpg", "Cavaleiro da Lua"],
        ["assets/img/banners/vision-quest.jpg", "Vision Quest"],
        ["assets/img/banners/banner-brinquedos.webp", "Coleção de brinquedos"]
    ] },
    { id: "posteres", nome: "Pôsteres", formato: "poster", revista: { titulo: "Pôsteres", capa: "assets/img/banners/xmen97.jpg", cor: "#f2b705" }, itens: "historias" },     /* todos os pôsteres de historias.js */
    { id: "personagens", nome: "Personagens", formato: "retrato", revista: { titulo: "Heróis", capa: "assets/img/personagens/thor.webp", cor: "#17c900" }, itens: "personagens" }, /* fotos de assets/img/personagens */
    { id: "videos", nome: "Vídeos", formato: "video", revista: { titulo: "Vídeos", cor: "#3d7bff" }, itens: [
        ["assets/video/inicio-topo.mp4", "Doutor Destino e a Feiticeira Escarlate", "assets/video/inicio-topo.webp"],
        ["assets/video/personagens-topo.mp4", "Os símbolos dos heróis", "assets/video/personagens-topo.webp"],
        ["assets/video/series-topo.mp4", "A Árvore do Tempo", "assets/video/series-topo.webp"],
        ["assets/video/games-topo.mp4", "Marvel Rivals", "assets/video/games-topo.webp"],
        ["assets/video/hq-topo.mp4", "Marvel Snap", "assets/video/hq-topo.webp"],
        ["assets/video/lego-topo.mp4", "LEGO Homem-Aranha", "assets/video/lego-topo.webp"],
        ["assets/video/funko-topo.mp4", "Homem-Aranha em ação", "assets/video/funko-topo.webp"]
    ] }
];

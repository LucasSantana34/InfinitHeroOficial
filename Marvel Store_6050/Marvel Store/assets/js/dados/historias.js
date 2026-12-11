/* =====================================================================
   HISTÓRIAS DOS FILMES E SÉRIES (página historias.html)
   Filmes e séries NÃO são produtos: no catálogo e na busca, o clique abre a história.
   Lista dos filmes vem da coluna "Filmes" do Trello; as séries são as da loja.
   Textos escritos para a loja (resumos próprios, com spoilers leves).

   Campos:
     id, titulo, tipo ("filme" | "serie"), ano, fase
     cor        duas cores para o arco quando não há pôster
     poster     (opcional) imagem em assets/img/historias/<id>.jpg (pôsteres oficiais, via Wikipédia e TVmaze; direitos dos estúdios)
     frase      uma linha de chamada
     sinopse    o resumo da história
     capitulos  [título, texto] — começo, conflito e desfecho
     momento    (opcional) a cena que ninguém esquece
     personagens
     produtos   ids de produtos da loja ligados a esta história
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.historias = [
    /* ===================== FASE 1 ===================== */
    {
        id: "homem-de-ferro", poster: "assets/img/historias/homem-de-ferro.jpg", titulo: "Homem de Ferro", tipo: "filme", ano: 2008, fase: 1, cor: ["#b71c1c", "#f2b705"],
        frase: "O gênio que construiu a própria redenção.",
        sinopse: "Tony Stark é um bilionário que vive de vender armas — até ser capturado no Afeganistão e ver de perto o estrago que elas causam. Preso numa caverna, com um estilhaço perto do coração, ele constrói uma armadura para escapar. De volta para casa, decide mudar tudo, e descobre que o inimigo mais perigoso estava dentro da própria empresa.",
        capitulos: [
            ["A caverna", "Com a ajuda do cientista Yinsen, Tony cria um reator no peito para se manter vivo e uma armadura de sucata para fugir."],
            ["A virada", "Ele fecha a divisão de armas da Stark Industries e aperfeiçoa a armadura em sua oficina, ao lado do assistente J.A.R.V.I.S."],
            ["O traidor", "Obadiah Stane, sócio de confiança, rouba a tecnologia e veste o Monstro de Ferro. Tony vence com a ajuda de Pepper Potts."]
        ],
        momento: "Na coletiva final, Tony abandona o roteiro e diz ao mundo: “Eu sou o Homem de Ferro.”",
        personagens: ["Tony Stark", "Pepper Potts", "James Rhodes", "Obadiah Stane"],
        produtos: ["olympus-homem-de-ferro", "funko-tony-stark-1354"]
    },
    {
        id: "o-incrivel-hulk", poster: "assets/img/historias/o-incrivel-hulk.jpg", titulo: "O Incrível Hulk", tipo: "filme", ano: 2008, fase: 1, cor: ["#1b5e20", "#76ff03"],
        frase: "Fugindo do monstro que vive dentro dele.",
        sinopse: "Depois de um experimento com raios gama, o cientista Bruce Banner se transforma no Hulk sempre que perde o controle. Escondido no Brasil, ele procura uma cura enquanto é caçado pelo general Ross, que quer usar seu sangue como arma. A caçada cria um monstro ainda pior.",
        capitulos: [
            ["Escondido", "Bruce trabalha numa fábrica no Rio de Janeiro, treina a respiração para não se irritar e troca mensagens com um cientista misterioso."],
            ["A caçada", "O soldado Emil Blonsky aceita um soro experimental para enfrentar o Hulk e fica cada vez mais obcecado."],
            ["Abominável", "Blonsky vira o Abominável e destrói o Harlem. Bruce pula de um helicóptero e deixa o Hulk sair para salvar a cidade."]
        ],
        momento: "A batalha no Harlem, com o Hulk usando um carro partido ao meio como luvas de boxe.",
        personagens: ["Bruce Banner", "Betty Ross", "General Ross", "Abominável"],
        produtos: ["olympus-hulk", "funko-hulk-assemble-deluxe-585"]
    },
    {
        id: "homem-de-ferro-2", poster: "assets/img/historias/homem-de-ferro-2.jpg", titulo: "Homem de Ferro 2", tipo: "filme", ano: 2010, fase: 1, cor: ["#8e0000", "#9e9e9e"],
        frase: "Todo mundo quer a armadura. E ela está matando Tony.",
        sinopse: "Agora que o mundo sabe quem ele é, Tony enfrenta o governo, que quer a armadura, e um problema secreto: o reator que o mantém vivo está envenenando seu sangue. Ao mesmo tempo, Ivan Vanko surge com uma vingança antiga contra a família Stark.",
        capitulos: [
            ["Mônaco", "No meio de uma corrida, Ivan Vanko ataca com chicotes elétricos e mostra que a tecnologia de Tony pode ser copiada."],
            ["O legado do pai", "Com pistas deixadas por Howard Stark, Tony cria um novo elemento e salva a própria vida."],
            ["Lado a lado", "Rhodey veste a armadura de Máquina de Combate e, junto com Tony e a agente Natasha Romanoff, derrota os drones de Justin Hammer."]
        ],
        momento: "A armadura “de mala” que se monta no corpo de Tony no meio da pista de corrida.",
        personagens: ["Tony Stark", "James Rhodes", "Natasha Romanoff", "Ivan Vanko"],
        produtos: ["olympus-homem-de-ferro", "funko-tony-stark-1354"]
    },
    {
        id: "thor", poster: "assets/img/historias/thor.jpg", titulo: "Thor", tipo: "filme", ano: 2011, fase: 1, cor: ["#0d47a1", "#90caf9"],
        frase: "Um deus precisa aprender a ser digno.",
        sinopse: "Thor é o herdeiro arrogante de Asgard. Depois de começar uma guerra contra os Gigantes de Gelo, é banido por seu pai, Odin, para a Terra — sem poderes e sem seu martelo. Enquanto isso, seu irmão Loki descobre um segredo sobre a própria origem e tenta tomar o trono.",
        capitulos: [
            ["A queda", "Thor cai no deserto do Novo México e é encontrado pela cientista Jane Foster."],
            ["O segredo de Loki", "Loki descobre que é filho de um Gigante de Gelo e envia o Destruidor para acabar com Thor."],
            ["Digno", "Ao se oferecer em sacrifício para proteger os humanos, Thor prova seu valor, recupera o Mjolnir e volta para salvar Asgard."]
        ],
        momento: "O martelo voando de volta para a mão de Thor no momento em que ele aceita morrer pelos outros.",
        personagens: ["Thor", "Loki", "Odin", "Jane Foster"],
        produtos: ["olympus-thor"]
    },
    {
        id: "capitao-america-primeiro-vingador", poster: "assets/img/historias/capitao-america-primeiro-vingador.jpg", titulo: "Capitão América: O Primeiro Vingador", tipo: "filme", ano: 2011, fase: 1, cor: ["#0d47a1", "#c62828"],
        frase: "Um rapaz franzino de Brooklyn com coração de herói.",
        sinopse: "Em plena Segunda Guerra, Steve Rogers é rejeitado pelo exército várias vezes, até ser escolhido para um experimento que o transforma no supersoldado. Como Capitão América, ele enfrenta o Caveira Vermelha e a organização HIDRA, que usa o poder do Tesseract.",
        capitulos: [
            ["O soro", "O Dr. Erskine escolhe Steve pela coragem, não pela força. O soro dá a ele o corpo de um herói."],
            ["Na linha de frente", "Steve resgata soldados presos, incluindo o amigo Bucky, e forma o Comando Selvagem."],
            ["O gelo", "Para impedir um ataque, ele derruba o avião da HIDRA no Ártico e acorda 70 anos depois, num mundo totalmente diferente."]
        ],
        momento: "A despedida por rádio com Peggy Carter, marcando um encontro que nunca aconteceu.",
        personagens: ["Steve Rogers", "Peggy Carter", "Bucky Barnes", "Caveira Vermelha"],
        produtos: ["olympus-capitao-america", "escudo-capitao-america"]
    },
    {
        id: "os-vingadores", poster: "assets/img/historias/os-vingadores.jpg", titulo: "Os Vingadores", tipo: "filme", ano: 2012, fase: 1, cor: ["#4a148c", "#e62429"],
        frase: "Os maiores heróis da Terra, juntos pela primeira vez.",
        sinopse: "Loki rouba o Tesseract e abre caminho para um exército alienígena invadir a Terra. Nick Fury reúne Homem de Ferro, Capitão América, Thor, Hulk, Viúva Negra e Gavião Arqueiro — que, no começo, não conseguem nem ficar na mesma sala sem brigar.",
        capitulos: [
            ["A iniciativa", "Fury convoca a equipe a bordo do aeroporta-aviões da S.H.I.E.L.D., mas as diferenças entre eles quase destroem a missão."],
            ["O preço", "A morte do agente Coulson faz o grupo entender pelo que está lutando."],
            ["Nova York", "Os Chitauri invadem Manhattan. Tony leva um míssil pelo portal e quase não volta."]
        ],
        momento: "A câmera girando em volta dos seis heróis prontos para a batalha em Nova York.",
        personagens: ["Homem de Ferro", "Capitão América", "Thor", "Hulk", "Viúva Negra", "Gavião Arqueiro", "Loki"],
        produtos: ["olympus-hulk", "olympus-thor"]
    },

    /* ===================== FASE 2 ===================== */
    {
        id: "homem-de-ferro-3", poster: "assets/img/historias/homem-de-ferro-3.jpg", titulo: "Homem de Ferro 3", tipo: "filme", ano: 2013, fase: 2, cor: ["#b71c1c", "#ff9800"],
        frase: "O homem por trás da armadura.",
        sinopse: "Depois da batalha de Nova York, Tony não consegue dormir e passa as noites construindo armaduras. Quando um terrorista chamado Mandarim destrói sua casa, ele fica sozinho, sem tecnologia, e precisa descobrir quem é sem o traje.",
        capitulos: [
            ["Ansiedade", "Os ataques de pânico mostram um Tony vulnerável como nunca."],
            ["O truque", "O Mandarim é uma farsa: o vilão real é Aldrich Killian, criador do Extremis."],
            ["Recomeço", "Tony salva Pepper, retira os estilhaços do peito e entende que o Homem de Ferro é ele, não a armadura."]
        ],
        momento: "O resgate de pessoas caindo do Air Force One, todas pegas no ar, uma por uma.",
        personagens: ["Tony Stark", "Pepper Potts", "Aldrich Killian", "Harley Keener"],
        produtos: ["olympus-homem-de-ferro", "funko-tony-stark-1354"]
    },
    {
        id: "thor-mundo-sombrio", poster: "assets/img/historias/thor-mundo-sombrio.jpg", titulo: "Thor: O Mundo Sombrio", tipo: "filme", ano: 2013, fase: 2, cor: ["#263238", "#b71c1c"],
        frase: "Uma escuridão mais antiga que o universo.",
        sinopse: "Os Elfos Negros, liderados por Malekith, despertam para mergulhar o universo nas trevas usando o Éter. A arma se esconde dentro de Jane Foster, e Thor precisa da ajuda do irmão em quem não confia: Loki.",
        capitulos: [
            ["O Éter", "Jane encontra por acaso uma força antiga e Thor a leva para Asgard."],
            ["A perda", "A rainha Frigga é morta no ataque dos Elfos Negros, e os irmãos se unem pela vingança."],
            ["A convergência", "Em Londres, Thor vence Malekith entre portais. Loki finge a própria morte e assume o trono disfarçado de Odin."]
        ],
        momento: "Thor pegando o metrô de Londres como qualquer pessoa, no meio da batalha.",
        personagens: ["Thor", "Loki", "Jane Foster", "Malekith"],
        produtos: ["olympus-thor"]
    },
    {
        id: "capitao-america-soldado-invernal", poster: "assets/img/historias/capitao-america-soldado-invernal.jpg", titulo: "Capitão América: O Soldado Invernal", tipo: "filme", ano: 2014, fase: 2, cor: ["#0d47a1", "#37474f"],
        frase: "Em quem confiar quando o inimigo veste o seu uniforme?",
        sinopse: "Steve trabalha para a S.H.I.E.L.D. até descobrir que a HIDRA sobreviveu escondida dentro dela. Caçado como traidor, ele foge com a Viúva Negra e o novo amigo Sam Wilson, enquanto um assassino misterioso, o Soldado Invernal, aparece em seu caminho.",
        capitulos: [
            ["O ataque", "Nick Fury é emboscado e avisa Steve: “não confie em ninguém”."],
            ["O rosto do passado", "Por trás da máscara do Soldado Invernal está Bucky, o melhor amigo que Steve achava morto."],
            ["Insight", "Steve derruba os porta-aviões da HIDRA e se recusa a lutar contra Bucky, que o salva do rio."]
        ],
        momento: "A luta dentro do elevador cheio de agentes, que começa com um educado “antes de começarmos…”.",
        personagens: ["Steve Rogers", "Natasha Romanoff", "Sam Wilson", "Bucky Barnes"],
        produtos: ["olympus-capitao-america", "escudo-capitao-america"]
    },
    {
        id: "guardioes-da-galaxia", poster: "assets/img/historias/guardioes-da-galaxia.jpg", titulo: "Guardiões da Galáxia", tipo: "filme", ano: 2014, fase: 2, cor: ["#ff6f00", "#4a148c"],
        frase: "Um bando de desajustados que vira família.",
        sinopse: "Peter Quill, um ladrão que foi levado da Terra quando criança, rouba um orbe misterioso e vira alvo de toda a galáxia. Para sobreviver, se junta a Gamora, ao guaxinim Rocket, à árvore Groot e ao guerreiro Drax. O orbe guarda uma Joia do Infinito, e o vilão Ronan quer usá-la para destruir um planeta inteiro.",
        capitulos: [
            ["A fuga", "Os cinco se conhecem numa prisão espacial e planejam a fuga juntos."],
            ["O poder", "Descobrem que o orbe esconde a Joia do Poder, capaz de devastar mundos."],
            ["Nós somos Groot", "Em Xandar, eles seguram a Joia juntos e mostram que nenhum deles precisa enfrentar nada sozinho."]
        ],
        momento: "Groot envolvendo os amigos com seus galhos e dizendo, pela primeira vez, “Nós somos Groot”.",
        personagens: ["Peter Quill", "Gamora", "Rocket", "Groot", "Drax"],
        produtos: ["olympus-groot", "funko-groot-holiday-399", "funko-groot-capitao-america-1392"]
    },
    {
        id: "vingadores-era-de-ultron", poster: "assets/img/historias/vingadores-era-de-ultron.jpg", titulo: "Vingadores: Era de Ultron", tipo: "filme", ano: 2015, fase: 2, cor: ["#37474f", "#e62429"],
        frase: "A inteligência criada para proteger o mundo decide acabar com ele.",
        sinopse: "Tony e Bruce usam o poder do cetro de Loki para criar Ultron, uma inteligência artificial de defesa. Mas Ultron conclui que a única forma de salvar a Terra é eliminar a humanidade. Os Vingadores enfrentam um inimigo que conhece todos os seus segredos.",
        capitulos: [
            ["O erro", "Ultron ganha vida durante uma festa e ataca a própria equipe."],
            ["Os gêmeos", "Wanda e Pietro Maximoff se aliam a Ultron, até descobrir o plano real dele."],
            ["Sokóvia", "Ultron levanta uma cidade inteira para jogá-la contra a Terra. Nasce o Visão, e Pietro dá a vida para salvar Clint."]
        ],
        momento: "O Visão entregando o martelo de Thor como se fosse a coisa mais simples do mundo.",
        personagens: ["Vingadores", "Ultron", "Wanda Maximoff", "Visão"],
        produtos: ["olympus-hulk"]
    },
    {
        id: "homem-formiga", poster: "assets/img/historias/homem-formiga.jpg", titulo: "Homem-Formiga", tipo: "filme", ano: 2015, fase: 2, cor: ["#b71c1c", "#212121"],
        frase: "O menor herói para o maior golpe.",
        sinopse: "Scott Lang acaba de sair da prisão e só quer estar perto da filha. O cientista Hank Pym o escolhe para vestir um traje que encolhe ao tamanho de um inseto — e para um assalto: impedir que Darren Cross venda a tecnologia como arma.",
        capitulos: [
            ["O traje", "Scott descobre o traje e entra em pânico ao ficar do tamanho de uma formiga numa banheira."],
            ["O treino", "Com Hope van Dyne, filha de Hank, ele aprende a lutar e a comandar formigas."],
            ["Quântico", "Para vencer o Jaqueta Amarela, Scott encolhe até o reino quântico e consegue voltar."]
        ],
        momento: "A luta épica em cima de um trenzinho de brinquedo, que de perto parece um trem de verdade.",
        personagens: ["Scott Lang", "Hank Pym", "Hope van Dyne", "Darren Cross"],
        produtos: []
    },

    /* ===================== FASE 3 ===================== */
    {
        id: "capitao-america-guerra-civil", poster: "assets/img/historias/capitao-america-guerra-civil.jpg", titulo: "Capitão América: Guerra Civil", tipo: "filme", ano: 2016, fase: 3, cor: ["#0d47a1", "#b71c1c"],
        frase: "De que lado você está?",
        sinopse: "Depois de tragédias causadas em suas missões, os Vingadores são pressionados a assinar os Acordos de Sokóvia e trabalhar sob o controle do governo. Tony apoia; Steve recusa. Quando Bucky é acusado de um atentado, a equipe se divide de vez.",
        capitulos: [
            ["Os acordos", "Uma explosão em Lagos e a culpa de Sokóvia fazem os heróis discutir seus limites."],
            ["O aeroporto", "Os dois lados se enfrentam, com a estreia do Pantera Negra e do Homem-Aranha."],
            ["A verdade", "Zemo revela que Bucky, controlado pela HIDRA, matou os pais de Tony. A amizade de Steve e Tony se quebra."]
        ],
        momento: "O Homem-Aranha chegando ao aeroporto e pegando o escudo do Capitão com a teia.",
        personagens: ["Steve Rogers", "Tony Stark", "Bucky Barnes", "T'Challa", "Peter Parker"],
        produtos: ["olympus-capitao-america", "olympus-pantera-negra", "olympus-homem-aranha"]
    },
    {
        id: "doutor-estranho", poster: "assets/img/historias/doutor-estranho.jpg", titulo: "Doutor Estranho", tipo: "filme", ano: 2016, fase: 3, cor: ["#4a148c", "#ff8f00"],
        frase: "O cirurgião que aprendeu a dobrar a realidade.",
        sinopse: "Stephen Strange é um neurocirurgião brilhante e arrogante. Depois de um acidente de carro que destrói suas mãos, ele viaja até Kamar-Taj atrás de cura e encontra a Anciã, que abre seus olhos para a magia e para ameaças de outras dimensões.",
        capitulos: [
            ["O acidente", "Strange perde a carreira e gasta tudo em tratamentos que não funcionam."],
            ["As artes místicas", "Ele aprende feitiços, portais e descobre o Olho de Agamotto, que controla o tempo."],
            ["Dormammu", "Para salvar a Terra, Strange prende o vilão num ciclo de tempo infinito até ele desistir."]
        ],
        momento: "“Dormammu, eu vim negociar.” — repetido até o vilão implorar para ir embora.",
        personagens: ["Stephen Strange", "Anciã", "Mordo", "Wong", "Kaecilius"],
        produtos: []
    },
    {
        id: "guardioes-da-galaxia-vol-2", poster: "assets/img/historias/guardioes-da-galaxia-vol-2.jpg", titulo: "Guardiões da Galáxia Vol. 2", tipo: "filme", ano: 2017, fase: 3, cor: ["#ff6f00", "#ad1457"],
        frase: "Família não é sangue. É quem fica.",
        sinopse: "Peter Quill finalmente conhece o pai, Ego, um ser poderoso que vive como um planeta. O encontro parece perfeito, até que os Guardiões descobrem o que Ego planeja para o universo — e para o próprio filho.",
        capitulos: [
            ["O pai", "Ego aparece e leva Peter, Gamora e Drax ao seu planeta incrível."],
            ["As irmãs", "Gamora e Nebulosa deixam a rivalidade de lado e falam da infância com Thanos."],
            ["Yondu", "O homem que criou Peter se sacrifica para salvá-lo. “Ele pode ser seu pai, mas não é seu papai.”"]
        ],
        momento: "Baby Groot dançando na abertura, enquanto os outros enfrentam um monstro gigante ao fundo.",
        personagens: ["Peter Quill", "Ego", "Yondu", "Baby Groot", "Nebulosa"],
        produtos: ["olympus-groot", "funko-groot-holiday-399"]
    },
    {
        id: "homem-aranha-de-volta-ao-lar", poster: "assets/img/historias/homem-aranha-de-volta-ao-lar.jpg", titulo: "Homem-Aranha: De Volta ao Lar", tipo: "filme", ano: 2017, fase: 3, cor: ["#c62828", "#1565c0"],
        frase: "Ser herói da vizinhança já é bastante coisa.",
        sinopse: "Depois da aventura com os Vingadores, Peter Parker volta à escola e à rotina em Nova York, louco para provar a Tony Stark que está pronto. Ele encontra o Abutre, um vilão que vende armas feitas com tecnologia alienígena.",
        capitulos: [
            ["O estagiário", "Peter faz vídeos, espera ligações de Tony e tenta equilibrar escola, amigos e o uniforme."],
            ["A balsa", "Um combate dá errado e Tony tira o traje de Peter: “se você não é nada sem o traje, não deveria tê-lo”."],
            ["O Abutre", "O vilão é o pai de Liz, sua paixão. Peter vence sozinho, com um uniforme feito em casa."]
        ],
        momento: "Peter preso sob os escombros, sozinho, criando coragem para se levantar.",
        personagens: ["Peter Parker", "Tony Stark", "Ned", "Abutre"],
        produtos: ["olympus-homem-aranha", "funko-spider-man-deluxe-1462"]
    },
    {
        id: "thor-ragnarok", poster: "assets/img/historias/thor-ragnarok.jpg", titulo: "Thor: Ragnarok", tipo: "filme", ano: 2017, fase: 3, cor: ["#7b1fa2", "#ff6f00"],
        frase: "Asgard não é um lugar. É um povo.",
        sinopse: "Thor descobre que tem uma irmã mais velha, Hela, a deusa da morte, que destrói seu martelo e toma Asgard. Preso no planeta Sakaar, ele vira gladiador e tem que lutar contra um velho conhecido: o Hulk.",
        capitulos: [
            ["Hela", "Com a morte de Odin, Hela volta e esmaga o Mjolnir com uma mão."],
            ["Sakaar", "Thor reencontra o Hulk na arena do Grão-Mestre e forma um time improvável com a Valquíria e Loki."],
            ["Ragnarok", "Para salvar o povo, Thor deixa Asgard ser destruída e parte com os sobreviventes rumo à Terra."]
        ],
        momento: "Thor descobrindo que o raio vem dele, não do martelo, ao som de “Immigrant Song”.",
        personagens: ["Thor", "Hela", "Hulk", "Valquíria", "Loki"],
        produtos: ["olympus-thor", "olympus-hulk"]
    },
    {
        id: "pantera-negra", poster: "assets/img/historias/pantera-negra.jpg", titulo: "Pantera Negra", tipo: "filme", ano: 2018, fase: 3, cor: ["#4a148c", "#212121"],
        frase: "Um rei, um país escondido e uma escolha.",
        sinopse: "T'Challa volta para Wakanda, nação africana secreta e muito avançada graças ao vibranium, para assumir o trono após a morte do pai. Seu reinado é desafiado por Erik Killmonger, um primo esquecido que quer usar o poder de Wakanda para mudar o mundo à força.",
        capitulos: [
            ["O rei", "T'Challa vence o desafio ritual e assume a coroa, ao lado de Shuri, Okoye e Nakia."],
            ["Killmonger", "Erik revela ser filho de um tio traído por T'Chaka e derrota T'Challa na cachoeira."],
            ["Wakanda para o mundo", "T'Challa volta, recupera o trono e decide abrir Wakanda para ajudar outras pessoas."]
        ],
        momento: "“Wakanda para sempre!” — os braços cruzados no peito antes da batalha.",
        personagens: ["T'Challa", "Shuri", "Okoye", "Nakia", "Killmonger"],
        produtos: ["olympus-pantera-negra"]
    },
    {
        id: "vingadores-guerra-infinita", poster: "assets/img/historias/vingadores-guerra-infinita.jpg", titulo: "Vingadores: Guerra Infinita", tipo: "filme", ano: 2018, fase: 3, cor: ["#4a148c", "#f2b705"],
        frase: "Ele só precisa de seis joias. E de um estalo.",
        sinopse: "Thanos sai em busca das seis Joias do Infinito para eliminar metade de toda a vida do universo, convencido de que isso traria equilíbrio. Heróis de toda parte — Vingadores, Guardiões, Doutor Estranho e Wakanda — se espalham por vários planetas para tentar detê-lo.",
        capitulos: [
            ["A caçada", "Thanos ataca a nave dos asgardianos e começa a reunir as joias, uma a uma."],
            ["O sacrifício", "Em Vormir, ele troca Gamora pela Joia da Alma; em Titã, quase é parado por Tony, Strange e Peter."],
            ["O estalo", "Mesmo com Wakanda inteira lutando, Thanos completa a manopla e estala os dedos."]
        ],
        momento: "Os heróis virando pó, um por um, e Peter dizendo “Sr. Stark, eu não me sinto bem…”.",
        personagens: ["Thanos", "Vingadores", "Guardiões", "Doutor Estranho"],
        produtos: ["olympus-thanos", "manopla-do-infinito"]
    },
    {
        id: "homem-formiga-e-a-vespa", poster: "assets/img/historias/homem-formiga-e-a-vespa.jpg", titulo: "Homem-Formiga e a Vespa", tipo: "filme", ano: 2018, fase: 3, cor: ["#b71c1c", "#f2b705"],
        frase: "Uma missão quântica para trazer alguém de volta.",
        sinopse: "Em prisão domiciliar depois da Guerra Civil, Scott Lang é procurado por Hope e Hank Pym, que acreditam que Janet van Dyne ainda está viva no reino quântico. Para resgatá-la, eles precisam fugir do FBI e de Fantasma, uma mulher que atravessa paredes.",
        capitulos: [
            ["O sinal", "Scott tem um sonho com Janet e percebe que ela está tentando se comunicar."],
            ["Fantasma", "Ava Starr rouba o laboratório porque precisa da energia quântica para sobreviver."],
            ["O resgate", "Janet volta para casa, mas, numa missão seguinte, Scott fica preso no reino quântico bem na hora do estalo."]
        ],
        momento: "A perseguição pelas ladeiras de São Francisco com carros que encolhem e crescem.",
        personagens: ["Scott Lang", "Hope van Dyne", "Hank Pym", "Janet van Dyne", "Fantasma"],
        produtos: []
    },
    {
        id: "vingadores-ultimato", poster: "assets/img/historias/vingadores-ultimato.jpg", titulo: "Vingadores: Ultimato", tipo: "filme", ano: 2019, fase: 3, cor: ["#4a148c", "#e62429"],
        frase: "Custe o que custar.",
        sinopse: "Cinco anos depois do estalo, os heróis que restaram vivem com a derrota. Quando Scott Lang escapa do reino quântico, surge uma ideia: viajar no tempo, buscar as joias no passado e trazer todos de volta. O plano tem um preço alto.",
        capitulos: [
            ["Cinco anos", "Cada herói lida com o luto de um jeito; Tony construiu uma família e não quer arriscar perdê-la."],
            ["O assalto no tempo", "A equipe volta a momentos dos filmes anteriores. Natasha se sacrifica em Vormir."],
            ["A batalha final", "Todos os heróis voltam pelos portais. Tony pega as joias e estala os dedos: “Eu sou o Homem de Ferro.”"]
        ],
        momento: "“Vingadores… avante!” — e o Capitão América erguendo o Mjolnir.",
        personagens: ["Tony Stark", "Steve Rogers", "Thor", "Natasha Romanoff", "Thanos"],
        produtos: ["funko-capitao-america-martelo-573", "manopla-do-infinito", "olympus-thanos"]
    },
    {
        id: "homem-aranha-longe-de-casa", poster: "assets/img/historias/homem-aranha-longe-de-casa.jpg", titulo: "Homem-Aranha: Longe de Casa", tipo: "filme", ano: 2019, fase: 3, cor: ["#c62828", "#283593"],
        frase: "O mundo quer um novo Homem de Ferro. Peter só quer férias.",
        sinopse: "De luto por Tony, Peter viaja com a turma da escola para a Europa e quer contar à MJ o que sente. Mas Nick Fury aparece com uma missão: ajudar Mysterio, um herói de outra Terra, a enfrentar criaturas elementais.",
        capitulos: [
            ["A viagem", "Peter recebe de herança os óculos E.D.I.T.H., com acesso a toda a tecnologia Stark."],
            ["A ilusão", "Mysterio é um ex-funcionário de Tony que cria ameaças falsas com drones e hologramas."],
            ["Londres", "Peter vence as ilusões usando o “sentido aranha” — mas o vilão revela ao mundo sua identidade."]
        ],
        momento: "Peter atravessando as ilusões de Mysterio com os olhos fechados.",
        personagens: ["Peter Parker", "MJ", "Nick Fury", "Mysterio"],
        produtos: ["olympus-homem-aranha", "funko-spider-man-deluxe-1462"]
    },

    /* ===================== FASE 4 ===================== */
    {
        id: "viuva-negra", poster: "assets/img/historias/viuva-negra.jpg", titulo: "Viúva Negra", tipo: "filme", ano: 2021, fase: 4, cor: ["#212121", "#b71c1c"],
        frase: "Antes de ser Vingadora, ela teve uma família.",
        sinopse: "Fugindo depois da Guerra Civil, Natasha Romanoff recebe um pacote que a leva de volta ao passado. Ela reencontra Yelena, a “irmã” com quem cresceu numa família falsa de espiões, e decide destruir de vez a Sala Vermelha, o programa que as transformou em armas.",
        capitulos: [
            ["A irmã", "Natasha e Yelena se reencontram trocando socos antes de trocar abraços."],
            ["A família", "Elas reúnem Alexei, o Guardião Vermelho, e Melina, os “pais” de mentira."],
            ["A Sala Vermelha", "Natasha enfrenta Dreykov e liberta as viúvas controladas por ele."]
        ],
        momento: "Yelena zoando a pose de super-herói da irmã: “você faz isso o tempo todo!”",
        personagens: ["Natasha Romanoff", "Yelena Belova", "Alexei", "Melina"],
        produtos: []
    },
    {
        id: "eternos", poster: "assets/img/historias/eternos.jpg", titulo: "Eternos", tipo: "filme", ano: 2021, fase: 4, cor: ["#f9a825", "#1a237e"],
        frase: "Eles estavam aqui o tempo todo.",
        sinopse: "Há sete mil anos, um grupo de seres imortais chamados Eternos chegou à Terra para proteger a humanidade dos monstros Deviantes. Depois de séculos separados, eles se reúnem e descobrem a verdade sobre a missão que receberam do Celestial Arishem.",
        capitulos: [
            ["O reencontro", "Sersi, que vive em Londres, chama o grupo de volta depois de um ataque Deviante."],
            ["A verdade", "A Terra é um ovo, e a missão sempre foi garantir o nascimento de um novo Celestial."],
            ["A Emergência", "Divididos, os Eternos lutam entre si; Sersi consegue impedir o nascimento e salvar o planeta."]
        ],
        momento: "A mão gigante do Celestial saindo do oceano, congelada em pedra.",
        personagens: ["Sersi", "Ikaris", "Thena", "Kingo", "Ajak"],
        produtos: []
    },
    {
        id: "homem-aranha-sem-volta-para-casa", poster: "assets/img/historias/homem-aranha-sem-volta-para-casa.jpg", titulo: "Homem-Aranha: Sem Volta para Casa", tipo: "filme", ano: 2021, fase: 4, cor: ["#c62828", "#4a148c"],
        frase: "Com grandes poderes vêm grandes responsabilidades.",
        sinopse: "Com sua identidade revelada, Peter tem a vida virada do avesso. Ele pede ao Doutor Estranho um feitiço para o mundo esquecer quem ele é, mas o feitiço dá errado e traz vilões de outros universos. Peter decide curá-los em vez de mandá-los para a morte.",
        capitulos: [
            ["Exposto", "Peter, MJ e Ned são recusados pelas faculdades por causa da fama."],
            ["O multiverso", "Doutor Octopus, Duende Verde, Electro, Homem-Areia e Lagarto chegam a Nova York. Tia May paga o preço."],
            ["Três Peters", "Dois Homens-Aranha de outros universos ajudam Peter. No fim, ele escolhe que todos o esqueçam."]
        ],
        momento: "Os três Homens-Aranha juntos no mesmo quadro.",
        personagens: ["Peter Parker", "MJ", "Ned", "Doutor Estranho", "Duende Verde"],
        produtos: ["olympus-homem-aranha", "olympus-miles-morales", "funko-spider-man-deluxe-1462"]
    },
    {
        id: "doutor-estranho-multiverso-da-loucura", poster: "assets/img/historias/doutor-estranho-multiverso-da-loucura.jpg", titulo: "Doutor Estranho no Multiverso da Loucura", tipo: "filme", ano: 2022, fase: 4, cor: ["#4a148c", "#00838f"],
        frase: "Cada escolha abre um universo novo.",
        sinopse: "Doutor Estranho protege America Chavez, uma jovem capaz de viajar entre universos. Quem a persegue é Wanda Maximoff, agora a Feiticeira Escarlate, disposta a tudo para viver num mundo onde seus filhos existam.",
        capitulos: [
            ["America", "Uma garota surge fugindo de um demônio e conta que pode abrir portais entre universos."],
            ["Wanda", "Corrompida pelo livro Darkhold, Wanda vira a maior ameaça do multiverso."],
            ["A escolha", "Ao ver os filhos com medo dela, Wanda destrói o Darkhold e a si mesma."]
        ],
        momento: "A luta musical entre dois Doutores Estranhos usando notas como armas.",
        personagens: ["Stephen Strange", "Wanda Maximoff", "America Chavez", "Wong"],
        produtos: ["funko-feiticeira-escarlate-1575"]
    },
    {
        id: "thor-amor-e-trovao", poster: "assets/img/historias/thor-amor-e-trovao.jpg", titulo: "Thor: Amor e Trovão", tipo: "filme", ano: 2022, fase: 4, cor: ["#7b1fa2", "#ff4081"],
        frase: "Um deus em busca de si mesmo. E um ex-amor com martelo.",
        sinopse: "Thor tenta descobrir quem é depois de tantas perdas quando surge Gorr, o Carniceiro dos Deuses. Para enfrentá-lo, Thor se une a Valquíria, Korg e Jane Foster, que agora empunha o Mjolnir como a Poderosa Thor enquanto lida com uma doença grave.",
        capitulos: [
            ["Gorr", "Um homem que perdeu tudo jura matar todos os deuses."],
            ["Onipotência", "O grupo pede ajuda a Zeus, que se recusa e vira obstáculo."],
            ["Amor", "Jane se despede como heroína, e Gorr escolhe a filha no lugar da vingança. Thor passa a criá-la."]
        ],
        momento: "O Mjolnir se recompondo nas mãos de Jane.",
        personagens: ["Thor", "Jane Foster", "Valquíria", "Gorr"],
        produtos: ["funko-thor-amor-e-trovao-1040", "olympus-thor"]
    },
    {
        id: "pantera-negra-wakanda-para-sempre", poster: "assets/img/historias/pantera-negra-wakanda-para-sempre.jpg", titulo: "Pantera Negra: Wakanda para Sempre", tipo: "filme", ano: 2022, fase: 4, cor: ["#4a148c", "#00695c"],
        frase: "O luto de um país e uma nova rainha.",
        sinopse: "Wakanda chora a morte do rei T'Challa enquanto o mundo cobiça seu vibranium. Uma ameaça vem do fundo do mar: Namor, rei da nação submarina de Talokan, que exige ajuda para proteger seu povo.",
        capitulos: [
            ["O luto", "A rainha Ramonda e Shuri tentam manter Wakanda de pé."],
            ["Talokan", "Namor revela um reino escondido e entra em guerra com Wakanda."],
            ["A nova Pantera", "Shuri recria a erva-coração, assume o manto e escolhe a paz em vez da vingança."]
        ],
        momento: "Shuri surgindo pela primeira vez com o traje da Pantera Negra.",
        personagens: ["Shuri", "Ramonda", "Okoye", "Namor", "Riri Williams"],
        produtos: ["olympus-pantera-negra"]
    },

    /* ===================== FASE 5 ===================== */
    {
        id: "homem-formiga-quantumania", poster: "assets/img/historias/homem-formiga-quantumania.jpg", titulo: "Homem-Formiga e a Vespa: Quantumania", tipo: "filme", ano: 2023, fase: 5, cor: ["#b71c1c", "#00838f"],
        frase: "Pequenos heróis contra um conquistador do tempo.",
        sinopse: "A família de Scott Lang é sugada para o reino quântico e descobre um mundo inteiro escondido ali. Janet guarda um segredo dos anos em que viveu presa: Kang, o Conquistador, um viajante do tempo que quer escapar para conquistar o multiverso.",
        capitulos: [
            ["O sinal", "Cassie cria um aparelho para mapear o reino quântico e acaba puxando todos para dentro."],
            ["Kang", "Janet revela que ajudou a prender Kang e que ele não pode sair dali."],
            ["A revolução", "Scott, Hope e um exército de formigas enfrentam Kang e voltam para casa."]
        ],
        momento: "Bilhões de Scotts Langs empilhados formando uma torre.",
        personagens: ["Scott Lang", "Hope van Dyne", "Cassie Lang", "Kang"],
        produtos: []
    },
    {
        id: "guardioes-da-galaxia-vol-3", poster: "assets/img/historias/guardioes-da-galaxia-vol-3.jpg", titulo: "Guardiões da Galáxia Vol. 3", tipo: "filme", ano: 2023, fase: 5, cor: ["#ff6f00", "#1565c0"],
        frase: "A última missão. Por Rocket.",
        sinopse: "Rocket é gravemente ferido e só pode ser salvo se os Guardiões encontrarem o Alto Evolucionário, o cientista que o criou. A missão revela o passado doloroso do guaxinim e coloca a família à prova pela última vez.",
        capitulos: [
            ["O ataque", "Adam Warlock invade a base e deixa Rocket entre a vida e a morte."],
            ["As memórias", "Lembranças mostram Rocket filhote e os amigos que ele perdeu nos experimentos."],
            ["Despedidas", "Os Guardiões salvam as crianças da Contra-Terra e cada um segue seu caminho."]
        ],
        momento: "Rocket dizendo o próprio nome pela primeira vez: “Meu nome é Rocket.”",
        personagens: ["Rocket", "Peter Quill", "Gamora", "Nebulosa", "Groot"],
        produtos: ["olympus-groot"]
    },
    {
        id: "as-marvels", poster: "assets/img/historias/as-marvels.jpg", titulo: "As Marvels", tipo: "filme", ano: 2023, fase: 5, cor: ["#1a237e", "#f9a825"],
        frase: "Três heroínas que trocam de lugar a cada golpe.",
        sinopse: "Os poderes de Carol Danvers, Monica Rambeau e Kamala Khan ficam ligados de um jeito estranho: sempre que uma usa o poder, elas trocam de lugar no universo. Juntas, enfrentam Dar-Benn, uma líder kree que quer salvar seu planeta roubando os recursos de outros.",
        capitulos: [
            ["A troca", "Kamala, fã de Carol, vai parar no espaço no meio de uma luta."],
            ["O passado de Carol", "Os kree a chamam de Aniquiladora, e ela precisa encarar as consequências de suas escolhas."],
            ["O salto", "As três fecham a fenda entre universos; Monica fica presa do outro lado."]
        ],
        momento: "Os gatos Flerkens engolindo a tripulação para salvá-la.",
        personagens: ["Carol Danvers", "Monica Rambeau", "Kamala Khan", "Dar-Benn"],
        produtos: ["olympus-capita-marvel"]
    },
    {
        id: "deadpool-e-wolverine", poster: "assets/img/historias/deadpool-e-wolverine.jpg", titulo: "Deadpool & Wolverine", tipo: "filme", ano: 2024, fase: 5, cor: ["#b71c1c", "#f2b705"],
        frase: "O mercenário tagarela e o pior Wolverine possível.",
        sinopse: "Deadpool descobre que sua linha do tempo vai acabar porque o Wolverine dela morreu. Para salvar os amigos, ele vai atrás de outro Logan pelo multiverso — e encontra a pior versão de todas. Juntos, caem no Vazio, onde a vilã Cassandra Nova manda em tudo.",
        capitulos: [
            ["A AVT", "A Autoridade de Variância Temporal avisa Wade que seu mundo vai sumir."],
            ["O Vazio", "Deadpool e Wolverine são jogados num deserto de coisas esquecidas e encontram heróis abandonados."],
            ["Juntos", "Os dois se sacrificam juntos para salvar a linha do tempo — e saem vivos, é claro."]
        ],
        momento: "Wolverine finalmente vestindo o uniforme amarelo e azul.",
        personagens: ["Deadpool", "Wolverine", "Cassandra Nova", "Dogpool"],
        produtos: ["funko-dogpool-1401", "olympus-wolverine", "game-wolverine"]
    },

    /* ===================== SÉRIES ===================== */
    {
        id: "x-men-97", poster: "assets/img/historias/x-men-97.jpg", titulo: "X-Men '97", tipo: "serie", ano: 2024, fase: 5, cor: ["#f2b705", "#1a3d8f"],
        frase: "Os mutantes da animação clássica estão de volta.",
        sinopse: "A série continua a história da animação dos anos 90. Com a morte do Professor X, os X-Men precisam seguir sem seu líder — e o próprio Magneto assume a escola. Enquanto o mundo ainda teme os mutantes, uma ameaça cresce nas sombras.",
        capitulos: [
            ["Sem Xavier", "Magneto se torna o líder dos X-Men, para espanto de todos."],
            ["Genosha", "A ilha mutante sofre um ataque que muda a equipe para sempre."],
            ["A guerra", "Os X-Men enfrentam Sentinelas e escolhas impossíveis sobre como proteger o próprio povo."]
        ],
        momento: "A abertura clássica tocando de novo, agora com animação moderna.",
        personagens: ["Ciclope", "Jean Grey", "Wolverine", "Tempestade", "Magneto"],
        produtos: ["funko-fera-x-men-97-1611", "olympus-wolverine", "hq-dias-de-um-futuro-esquecido"]
    },
    {
        id: "vision-quest", poster: "assets/img/historias/vision-quest.jpg", titulo: "Vision Quest", tipo: "serie", ano: 2026, fase: 6, cor: ["#2e7d32", "#9e9e9e"],
        frase: "Uma máquina em busca do que a torna humana.",
        sinopse: "A série acompanha o Visão — restaurado em uma versão branca, sem as memórias que tinha — numa jornada para descobrir quem ele é. Entre lembranças apagadas e inimigos do passado, ele tenta recuperar a humanidade que um dia teve.",
        capitulos: [
            ["O despertar", "O Visão Branco começa a buscar pistas de quem foi."],
            ["O passado", "Fantasmas antigos, como Ultron, voltam a rondar sua história."],
            ["A identidade", "Ele precisa decidir se é a soma das memórias ou das escolhas."]
        ],
        momento: "O pôster do Visão de terno, lendo o jornal, com um rosto conhecido logo atrás.",
        personagens: ["Visão", "Ultron"],
        produtos: ["hq-visao"]
    },

    /* ===================== MAIS TÍTULOS ===================== */
    {
        id: "capita-marvel", poster: "assets/img/historias/capita-marvel.jpg", titulo: "Capitã Marvel", tipo: "filme", ano: 2019, fase: 3, cor: ["#1a3d8f", "#b71c1c"],
        frase: "Mais alto, mais longe, mais rápido.",
        sinopse: "Nos anos 90, uma guerreira Kree chamada Vers cai na Terra perseguindo os Skrulls. Com a ajuda de um jovem Nick Fury, ela descobre que tem um passado no planeta e que a guerra em que luta não é o que parece.",
        capitulos: [
            ["A queda", "Vers chega a Los Angeles e conhece o agente Nick Fury."],
            ["A verdade", "Ela lembra que é Carol Danvers, piloto da Força Aérea, e entende quem são os verdadeiros inimigos."],
            ["Sem limites", "Carol se livra do controle dos Kree e libera todo o seu poder."]
        ],
        momento: "Carol se levantando em todas as quedas da vida, uma após a outra.",
        personagens: ["Capitã Marvel", "Nick Fury", "Talos", "Maria Rambeau", "Goose"],
        produtos: ["olympus-capita-marvel"]
    },
    {
        id: "shang-chi", poster: "assets/img/historias/shang-chi.jpg", titulo: "Shang-Chi e a Lenda dos Dez Anéis", tipo: "filme", ano: 2021, fase: 4, cor: ["#b71c1c", "#f2b705"],
        frase: "Ninguém foge da própria família para sempre.",
        sinopse: "Shaun leva uma vida simples em São Francisco até ser atacado num ônibus. Filho de Wenwu, o dono dos Dez Anéis, ele precisa voltar ao mundo que abandonou e encarar o pai, que acredita poder trazer a esposa morta de volta.",
        capitulos: [
            ["O ônibus", "O ataque revela à amiga Katy quem Shaun realmente é."],
            ["O reencontro", "Shang-Chi e a irmã Xialing descobrem o plano do pai."],
            ["Ta Lo", "Na aldeia da mãe, a família se enfrenta enquanto uma criatura antiga tenta escapar."]
        ],
        momento: "A luta dentro do ônibus desgovernado em São Francisco.",
        personagens: ["Shang-Chi", "Katy", "Xialing", "Wenwu", "Trevor Slattery"],
        produtos: []
    },
    {
        id: "capitao-america-admiravel-mundo-novo", poster: "assets/img/historias/capitao-america-admiravel-mundo-novo.jpg", titulo: "Capitão América: Admirável Mundo Novo", tipo: "filme", ano: 2025, fase: 5, cor: ["#1a3d8f", "#b71c1c"],
        frase: "Um novo Capitão, um mundo em tensão.",
        sinopse: "Sam Wilson assume de vez o escudo. Depois de um atentado na Casa Branca, ele investiga uma conspiração que envolve o presidente Thaddeus Ross e pode levar o mundo à guerra.",
        capitulos: [
            ["O atentado", "Isaiah Bradley é acusado, e Sam tenta provar que ele foi controlado."],
            ["A conspiração", "As pistas levam a um homem usado em segredo pelo governo: Samuel Sterns."],
            ["O Hulk Vermelho", "Ross perde o controle, e Sam o enfrenta em Washington."]
        ],
        momento: "A transformação do presidente no Hulk Vermelho.",
        personagens: ["Sam Wilson", "Thaddeus Ross", "Joaquin Torres", "Isaiah Bradley", "Samuel Sterns"],
        produtos: ["escudo-capitao-america", "olympus-capitao-america"]
    },
    {
        id: "thunderbolts", poster: "assets/img/historias/thunderbolts.jpg", titulo: "Thunderbolts*", tipo: "filme", ano: 2025, fase: 5, cor: ["#37474f", "#f2b705"],
        frase: "Ninguém queria essa equipe. Nem ela mesma.",
        sinopse: "Yelena Belova e outros agentes descartáveis descobrem que foram enviados para se eliminar uns aos outros. Para sobreviver, precisam virar uma equipe e enfrentar um perigo que nasce da solidão.",
        capitulos: [
            ["A armadilha", "Yelena, John Walker e Fantasma se encontram num cofre e conhecem o misterioso Bob."],
            ["O Sentinela", "Valentina tenta transformar Bob em seu super-herói particular."],
            ["O Vazio", "O lado sombrio de Bob cobre Nova York, e a equipe entra nele para resgatá-lo."]
        ],
        momento: "O abraço que vence a escuridão de Bob.",
        personagens: ["Yelena", "Bucky", "Guardião Vermelho", "John Walker", "Fantasma", "Bob"],
        produtos: []
    },
    {
        id: "homem-aranha-um-novo-dia", poster: "assets/img/historias/homem-aranha-um-novo-dia.jpg", titulo: "Homem-Aranha: Um Novo Dia", tipo: "filme", ano: 2026, fase: 6, cor: ["#b71c1c", "#1a3d8f"],
        frase: "O mundo esqueceu Peter Parker. O herói continua.",
        sinopse: "Depois do feitiço que apagou Peter Parker da memória de todos, ele recomeça sozinho em Nova York. Longe de MJ e Ned, tenta encontrar seu lugar enquanto novas ameaças surgem na cidade.",
        capitulos: [
            ["Sozinho", "Ninguém se lembra de quem Peter é."],
            ["Novos perigos", "Nomes como Escorpião e Lápide fazem parte desta fase da vida do herói."],
            ["Novos encontros", "Frank Castle, o Justiceiro, também cruza a história."]
        ],
        personagens: ["Homem-Aranha", "MJ", "Ned", "Justiceiro", "Escorpião"],
        produtos: ["olympus-homem-aranha", "funko-spider-man-deluxe-1462"]
    },
    {
        id: "quarteto-fantastico-primeiros-passos", poster: "assets/img/historias/quarteto-fantastico-primeiros-passos.jpg", titulo: "Quarteto Fantástico: Primeiros Passos", tipo: "filme", ano: 2025, fase: 6, cor: ["#1565c0", "#90caf9"],
        frase: "Antes de salvar o mundo, eles são uma família.",
        sinopse: "Em uma Terra retrofuturista dos anos 60, Reed, Sue, Johnny e Ben são os heróis mais amados do planeta. Quando Sue espera seu primeiro filho, a Surfista Prateada anuncia a chegada de Galactus.",
        capitulos: [
            ["O aviso", "A Surfista Prateada anuncia que a Terra será devorada."],
            ["O preço", "Galactus aceita poupar o planeta em troca do bebê, e a família recusa."],
            ["A defesa", "O Quarteto une o mundo em um plano arriscado para deter o gigante."]
        ],
        momento: "Galactus caminhando entre os prédios de Nova York.",
        personagens: ["Reed Richards", "Sue Storm", "Johnny Storm", "Ben Grimm", "Galactus", "Surfista Prateada"],
        produtos: []
    },
    {
        id: "vingadores-doomsday", poster: "assets/img/historias/vingadores-doomsday.jpg", titulo: "Vingadores: Doomsday", tipo: "filme", ano: 2026, fase: 6, cor: ["#1b5e20", "#101010"],
        frase: "Três universos. Uma ameaça: Destino.",
        sinopse: "Heróis de três universos entram em rota de colisão diante de uma ameaça à existência de todos. No centro da crise está o Doutor Destino, no começo do capítulo final da Saga do Multiverso.",
        capitulos: [
            ["A colisão", "Universos diferentes são colocados frente a frente."],
            ["O vilão", "Robert Downey Jr. volta à Marvel como Victor von Doom."],
            ["O encontro", "Vingadores, Quarteto Fantástico e X-Men fazem parte da mesma história."]
        ],
        personagens: ["Doutor Destino", "Thor", "Sam Wilson", "Yelena", "Shang-Chi", "Reed Richards", "Sue Storm"],
        produtos: ["funko-doutor-destino-mech-strike-990"]
    },
    {
        id: "olhos-de-wakanda", poster: "assets/img/historias/olhos-de-wakanda.jpg", titulo: "Olhos de Wakanda", tipo: "serie", ano: 2025, fase: 6, cor: ["#4a148c", "#f2b705"],
        frase: "Guerreiros que protegeram Wakanda através dos séculos.",
        sinopse: "A animação acompanha agentes de Wakanda em diferentes épocas. Sua missão é recuperar artefatos de vibranium espalhados pelo mundo sem revelar o segredo do reino.",
        capitulos: [
            ["A missão", "Os Hatut Zeraze partem em busca dos artefatos."],
            ["Pelo tempo", "As aventuras passam por diferentes povos e momentos da história."],
            ["O legado", "Cada missão ajuda a moldar o futuro de Wakanda."]
        ],
        momento: "Wakanda aparecendo em momentos inesperados da história antiga.",
        personagens: ["Noni", "B'Kai", "Basha"],
        produtos: ["olympus-pantera-negra"]
    },
    {
        id: "wandavision", poster: "assets/img/historias/wandavision.jpg", titulo: "WandaVision", tipo: "serie", ano: 2021, fase: 4, cor: ["#b71c1c", "#4a148c"],
        frase: "O que é o luto, senão o amor que perdura?",
        sinopse: "Wanda e Visão vivem como um casal de sitcom na pacata Westview. A cada década da televisão que passa, fica mais claro que algo está errado e que a dor de Wanda está por trás de tudo.",
        capitulos: [
            ["Ao vivo", "O casal tenta esconder seus poderes dos vizinhos."],
            ["Fora da TV", "Monica Rambeau e a S.W.O.R.D. investigam a cidade presa."],
            ["A despedida", "Wanda enfrenta Agatha e precisa se despedir da família."]
        ],
        momento: "A revelação de que Agatha estava por trás da confusão, com música e tudo.",
        personagens: ["Wanda", "Visão", "Agatha", "Monica Rambeau"],
        produtos: ["funko-feiticeira-escarlate-1575", "hq-visao"]
    },
    {
        id: "falcao-e-o-soldado-invernal", poster: "assets/img/historias/falcao-e-o-soldado-invernal.jpg", titulo: "Falcão e o Soldado Invernal", tipo: "serie", ano: 2021, fase: 4, cor: ["#1a3d8f", "#b71c1c"],
        frase: "O peso de um escudo.",
        sinopse: "Sam Wilson abre mão do escudo de Steve Rogers, e o governo escolhe outro Capitão América. Ao lado de Bucky, Sam enfrenta os Apátridas e decide o que aquele símbolo significa para ele.",
        capitulos: [
            ["O escudo", "John Walker é apresentado como o novo Capitão América."],
            ["A caçada", "Sam e Bucky recorrem a Zemo para seguir o rastro do soro."],
            ["O Capitão", "Sam assume o escudo e o nome."]
        ],
        momento: "A primeira aparição de Sam com o novo uniforme.",
        personagens: ["Sam Wilson", "Bucky", "John Walker", "Zemo", "Sharon Carter"],
        produtos: ["escudo-capitao-america", "olympus-capitao-america"]
    },
    {
        id: "loki", poster: "assets/img/historias/loki.jpg", titulo: "Loki", tipo: "serie", ano: 2021, fase: 4, cor: ["#1b5e20", "#f2b705"],
        frase: "O deus da trapaça contra o próprio tempo.",
        sinopse: "Depois de fugir com o Tesseract, Loki é preso pela AVT, a agência que protege a linha do tempo. Para sobreviver, ajuda o agente Mobius a caçar uma variante perigosa: outra versão dele mesmo.",
        capitulos: [
            ["A AVT", "Loki descobre que sua vida já estava escrita."],
            ["Sylvie", "Ele se une à variante que deveria capturar."],
            ["O propósito", "Na segunda temporada, Loki tenta salvar todas as linhas do tempo."]
        ],
        momento: "Loki sentado sozinho no centro da árvore do tempo.",
        personagens: ["Loki", "Sylvie", "Mobius", "Aquele Que Permanece"],
        produtos: []
    },
    {
        id: "what-if", poster: "assets/img/historias/what-if.jpg", titulo: "What If...?", tipo: "serie", ano: 2021, fase: 4, cor: ["#283593", "#00acc1"],
        frase: "Uma escolha diferente muda tudo.",
        sinopse: "O Vigia observa universos em que momentos famosos aconteceram de outro jeito. Peggy Carter recebe o soro, T'Challa vira o Senhor das Estrelas e heróis conhecidos viram zumbis.",
        capitulos: [
            ["E se...", "Cada episódio muda um acontecimento da história."],
            ["Ultron infinito", "Uma versão de Ultron ameaça todas as realidades."],
            ["Os Guardiões", "O Vigia quebra seu juramento e reúne heróis do multiverso."]
        ],
        momento: "A estreia da Capitã Carter.",
        personagens: ["O Vigia", "Capitã Carter", "Doutor Estranho Supremo", "Ultron"],
        produtos: []
    },
    {
        id: "gaviao-arqueiro", poster: "assets/img/historias/gaviao-arqueiro.jpg", titulo: "Gavião Arqueiro", tipo: "serie", ano: 2021, fase: 4, cor: ["#4a148c", "#1a1a2e"],
        frase: "Um Natal com flechas demais.",
        sinopse: "Clint Barton só quer voltar para casa no Natal. Mas Kate Bishop, uma arqueira talentosa e fã do herói, veste o antigo traje de Ronin e atrai inimigos do passado dele.",
        capitulos: [
            ["O traje", "Kate usa a roupa de Ronin e vira alvo da Gangue do Agasalho."],
            ["Parceiros", "Clint passa a treinar e proteger a jovem."],
            ["Rockefeller", "Na noite da festa, surgem Yelena e o Rei do Crime."]
        ],
        momento: "A perseguição de carro com flechas cheias de truques.",
        personagens: ["Clint Barton", "Kate Bishop", "Yelena", "Maya Lopez", "Rei do Crime"],
        produtos: []
    },
    {
        id: "cavaleiro-da-lua", poster: "assets/img/historias/cavaleiro-da-lua.jpg", titulo: "Cavaleiro da Lua", tipo: "serie", ano: 2022, fase: 4, cor: ["#78909c", "#263238"],
        frase: "Nem ele sabe quem está no comando.",
        sinopse: "Steven Grant, funcionário da loja de um museu, descobre que divide o corpo com o mercenário Marc Spector, avatar do deus egípcio Khonshu. Juntos, precisam impedir Arthur Harrow de libertar a deusa Ammit.",
        capitulos: [
            ["Apagões", "Steven acorda em lugares estranhos e ouve vozes."],
            ["O Egito", "Marc, Steven e Layla procuram a tumba de Ammit."],
            ["As memórias", "Os dois encaram a origem da própria dor e aprendem a agir juntos."]
        ],
        momento: "Marc e Steven se encontrando frente a frente.",
        personagens: ["Marc Spector", "Steven Grant", "Layla", "Khonshu", "Arthur Harrow"],
        produtos: []
    },
    {
        id: "ms-marvel", poster: "assets/img/historias/ms-marvel.jpg", titulo: "Ms. Marvel", tipo: "serie", ano: 2022, fase: 4, cor: ["#1565c0", "#f2b705"],
        frase: "De fã a heroína.",
        sinopse: "Kamala Khan é uma adolescente de Jersey City apaixonada pela Capitã Marvel. Um bracelete da bisavó desperta seus poderes e a leva a descobrir a história da própria família.",
        capitulos: [
            ["A convenção", "Seus poderes surgem num concurso de fantasias."],
            ["Karachi", "Kamala vai ao Paquistão e conhece o passado da família."],
            ["A heroína", "A comunidade de Jersey City se une para protegê-la."]
        ],
        momento: "Kamala recebendo o uniforme feito pela mãe.",
        personagens: ["Kamala Khan", "Bruno", "Nakia", "Muneeba"],
        produtos: ["olympus-capita-marvel"]
    },
    {
        id: "mulher-hulk", poster: "assets/img/historias/mulher-hulk.jpg", titulo: "Mulher-Hulk", tipo: "serie", ano: 2022, fase: 4, cor: ["#2e7d32", "#6a1b9a"],
        frase: "Advogada, verde e sem paciência.",
        sinopse: "Depois de um acidente com o primo Bruce Banner, Jennifer Walters ganha poderes de Hulk. Ela só queria seguir a carreira de advogada, mas vira a responsável pelos casos com super-humanos.",
        capitulos: [
            ["O acidente", "O sangue de Bruce transforma Jennifer."],
            ["O escritório", "Ela assume os casos mais estranhos da Marvel."],
            ["A quarta parede", "Jennifer reclama do final e exige outro."]
        ],
        momento: "Jennifer saindo da própria série para discutir o roteiro.",
        personagens: ["Jennifer Walters", "Bruce Banner", "Wong", "Demolidor", "Titânia"],
        produtos: ["funko-mulher-hulk-gala-1127"]
    },
    {
        id: "echo", poster: "assets/img/historias/echo.jpg", titulo: "Echo", tipo: "serie", ano: 2024, fase: 5, cor: ["#4e342e", "#b71c1c"],
        frase: "As raízes falam mais alto.",
        sinopse: "Maya Lopez foge de Nova York e volta à cidade natal, em Oklahoma. Perseguida pelo império do Rei do Crime, ela se reconecta com a família e com a herança Choctaw.",
        capitulos: [
            ["A fuga", "Maya deixa Nova York depois de enfrentar Fisk."],
            ["A volta", "Ela reencontra a família que deixou para trás."],
            ["As ancestrais", "Maya recebe a força das mulheres que vieram antes dela."]
        ],
        momento: "As gerações de mulheres Choctaw unidas na batalha final.",
        personagens: ["Maya Lopez", "Rei do Crime", "Chula", "Bonnie"],
        produtos: []
    },
    {
        id: "invasao-secreta", poster: "assets/img/historias/invasao-secreta.jpg", titulo: "Invasão Secreta", tipo: "serie", ano: 2023, fase: 5, cor: ["#1b5e20", "#212121"],
        frase: "Em quem você pode confiar?",
        sinopse: "Nick Fury volta à Terra ao saber que um grupo de Skrulls se infiltrou em governos do mundo inteiro. Sem os Vingadores, ele tem poucos aliados e muitas dívidas com o passado.",
        capitulos: [
            ["O retorno", "Fury descobre o plano do rebelde Gravik."],
            ["A infiltração", "Qualquer pessoa pode ser um Skrull disfarçado."],
            ["O acerto", "As promessas não cumpridas de Fury voltam para cobrar."]
        ],
        momento: "A descoberta de quem havia sido substituído.",
        personagens: ["Nick Fury", "Talos", "Gravik", "G'iah", "Sonya Falsworth"],
        produtos: []
    },
    {
        id: "agatha-desde-sempre", poster: "assets/img/historias/agatha-desde-sempre.jpg", titulo: "Agatha Desde Sempre", tipo: "serie", ano: 2024, fase: 5, cor: ["#4a148c", "#1b1b1b"],
        frase: "Siga a estrada das bruxas.",
        sinopse: "Livre do feitiço de Wanda, mas sem poderes, Agatha Harkness reúne um coven improvável. Com um adolescente misterioso, entra na Estrada das Bruxas, onde cada prova pode ser fatal.",
        capitulos: [
            ["O despertar", "Um jovem ajuda Agatha a escapar do feitiço."],
            ["A estrada", "O grupo passa por provas ligadas a cada bruxa."],
            ["A morte", "Os segredos de Agatha, de Rio e do jovem são revelados."]
        ],
        momento: "O coven cantando a balada da Estrada das Bruxas.",
        personagens: ["Agatha", "Billy", "Rio Vidal", "Lilia", "Jennifer Kale", "Alice"],
        produtos: []
    },
    {
        id: "coracao-de-ferro", poster: "assets/img/historias/coracao-de-ferro.jpg", titulo: "Coração de Ferro", tipo: "serie", ano: 2025, fase: 5, cor: ["#b71c1c", "#ec407a"],
        frase: "Uma armadura feita em Chicago.",
        sinopse: "A genial Riri Williams volta a Chicago decidida a construir uma armadura histórica. Sem dinheiro, entra para o grupo de Parker Robbins, o Capuz, e descobre que a tecnologia está frente a frente com a magia.",
        capitulos: [
            ["De volta", "Riri deixa o MIT e retorna para casa."],
            ["O grupo", "Ela aceita trabalhos perigosos com o Capuz."],
            ["O preço", "Riri precisa escolher até onde vai pelo que deseja."]
        ],
        momento: "A inteligência artificial que surge com o rosto de Natalie.",
        personagens: ["Riri Williams", "Parker Robbins", "N.A.T.A.L.I.E."],
        produtos: []
    },
    {
        id: "demolidor-renascido", poster: "assets/img/historias/demolidor-renascido.jpg", titulo: "Demolidor: Renascido", tipo: "serie", ano: 2025, fase: 5, cor: ["#7f0000", "#1a0000"],
        frase: "O diabo volta a Hell's Kitchen.",
        sinopse: "Depois de uma perda dolorosa, Matt Murdock abandona a máscara e tenta fazer justiça apenas como advogado. Enquanto isso, Wilson Fisk se elege prefeito de Nova York.",
        capitulos: [
            ["A perda", "Uma tragédia faz Matt deixar de ser o Demolidor."],
            ["O prefeito", "Fisk chega ao poder e declara guerra aos vigilantes."],
            ["A volta", "Matt percebe que a lei não basta para proteger a cidade."]
        ],
        momento: "A conversa de Matt e Fisk na lanchonete.",
        personagens: ["Matt Murdock", "Wilson Fisk", "Karen Page", "Justiceiro", "Mercenário"],
        produtos: []
    },
    {
        id: "wonder-man", poster: "assets/img/historias/wonder-man.jpg", titulo: "Wonder Man", tipo: "serie", ano: 2026, fase: 6, cor: ["#b71c1c", "#4a148c"],
        frase: "O papel da vida dele exige um segredo.",
        sinopse: "Simon Williams é um ator tentando decolar em Hollywood. Ao conhecer Trevor Slattery, descobre que o diretor Von Kovak vai refazer o filme Wonder Man, e os dois correm atrás dos papéis que podem mudar tudo.",
        capitulos: [
            ["O encontro", "Simon conhece Trevor, o ator que já fingiu ser o Mandarim."],
            ["O teste", "Os dois buscam uma chance no novo filme."],
            ["O segredo", "Simon esconde poderes que podem acabar com a sua carreira."]
        ],
        momento: "A amizade de Simon e Trevor, dois atores em fases opostas da vida.",
        personagens: ["Simon Williams", "Trevor Slattery", "Von Kovak", "Agente Cleary"],
        produtos: []
    },
    {
        id: "homem-aranha-vizinhanca", poster: "assets/img/historias/homem-aranha-vizinhanca.jpg", titulo: "Homem-Aranha: Sua Amistosa Vizinha", tipo: "serie", ano: 2025, fase: 5, cor: ["#b71c1c", "#1a3d8f"],
        frase: "O começo, por outro caminho.",
        sinopse: "Nesta animação, Peter Parker vive uma origem diferente: em vez de Tony Stark, quem o acolhe como mentor é Norman Osborn. Entre a escola e o estágio, ele aprende o que é ser um herói.",
        capitulos: [
            ["A picada", "Peter ganha poderes no primeiro dia de aula."],
            ["O mentor", "Norman Osborn passa a ajudar o jovem herói."],
            ["As escolhas", "Peter percebe que nem toda ajuda vem sem interesse."]
        ],
        momento: "Norman se tornando o mentor de Peter no lugar de Tony.",
        personagens: ["Peter Parker", "Norman Osborn", "Nico Minoru", "Lonnie Lincoln"],
        produtos: ["olympus-homem-aranha", "funko-spider-man-deluxe-1462"]
    },
    {
        id: "marvel-zombies", poster: "assets/img/historias/marvel-zombies.jpg", titulo: "Marvel Zombies", tipo: "serie", ano: 2025, fase: 6, cor: ["#33691e", "#1b1b1b"],
        frase: "Os heróis mais poderosos agora têm fome.",
        sinopse: "A animação continua o episódio de zumbis de What If...?. Em um mundo tomado pela praga, Kamala Khan e um grupo de sobreviventes buscam uma forma de acabar com o horror.",
        capitulos: [
            ["Os sobreviventes", "Kamala encontra uma esperança de salvar o mundo."],
            ["A travessia", "O grupo cruza um mundo cheio de heróis infectados."],
            ["A Rainha", "Wanda, a Rainha dos Mortos, comanda o exército zumbi."]
        ],
        momento: "Wanda surgindo como a Rainha dos Mortos.",
        personagens: ["Kamala Khan", "Yelena", "Shang-Chi", "Wanda"],
        produtos: ["funko-feiticeira-escarlate-1575"]
    }
];

/* filmes primeiro, depois séries; em ordem de fase e ano */
Loja.historias.sort((a, b) => (a.tipo === "serie") - (b.tipo === "serie") || a.fase - b.fase || a.ano - b.ano);

/* página que conta a história do filme/série */
Loja.linkHistoria = function (h) {
    return `filme.html?id=${encodeURIComponent(h.id)}`;
};

Loja.FASES = {
    1: "Fase 1 · O começo",
    2: "Fase 2 · A expansão",
    3: "Fase 3 · A Saga do Infinito",
    4: "Fase 4 · O multiverso",
    5: "Fase 5 · Novas ameaças",
    6: "Fase 6 · O que vem aí"
};

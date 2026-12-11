/* =====================================================================
   VITRINE VERTICAL — faixa com 4 vídeos ou fotos em pé (formato celular)
   que aparece a cada 3 linhas de produtos nas páginas:
   Games, HQ, Bonecos e LEGO. (Funko Pop e Acessórios sorteiam 4 entre Bonecos e LEGO.)

   Como trocar: coloque o arquivo na pasta assets/vitrine/ (ou em qualquer
   pasta do site) e troque o caminho abaixo.
     - video: "caminho.mp4"   → toca sozinho, sem som, em repetição
     - foto:  "caminho.jpg"   → imagem parada
     - capa:  imagem que aparece enquanto o vídeo carrega (opcional)
     - titulo: texto que aparece embaixo (opcional)
     - link:   página que abre ao clicar (opcional)
   Melhor formato: em pé, 9 x 16 (ex.: 1080 x 1920). Outros formatos são
   recortados no meio para caber.
   Pode pôr mais de 4 itens: cada faixa mostra os 4 seguintes.
   ===================================================================== */

Loja.vitrine = {
    games: [
        { video: "assets/vitrine/game-1.mp4", capa: "assets/vitrine/game-1.webp" },
        { foto: "assets/vitrine/game-2.webp" },
        { video: "assets/vitrine/game-3.mp4", capa: "assets/vitrine/game-3.webp" },
        /* lugar 4 ainda provisório (troque quando tiver o seu) */
        { foto: "assets/img/produtos/games/21-marvel-wolverine.jpg", titulo: "Marvel's Wolverine", link: "produto.html?id=game-wolverine" }
    ],
    hq: [
        { video: "assets/vitrine/hq-1.mp4", capa: "assets/vitrine/hq-1.webp" },
        { foto: "assets/vitrine/hq-2.webp" },
        { video: "assets/vitrine/hq-3.mp4", capa: "assets/vitrine/hq-3.webp" },
        /* lugar 4 ainda provisório (faltou o arquivo "HQ 4") */
        { foto: "assets/img/produtos/hq/18-a-ultima-cacada-de-kraven.jpg", titulo: "A Última Caçada de Kraven", link: "produto.html?id=hq-ultima-cacada-de-kraven" }
    ],
    bonecos: [
        { video: "assets/vitrine/boneco-3.mp4", capa: "assets/vitrine/boneco-3.webp" },
        { foto: "assets/vitrine/boneco-1.webp" },
        { video: "assets/vitrine/boneco-4.mp4", capa: "assets/vitrine/boneco-4.webp" },
        { foto: "assets/vitrine/boneco-2.webp" }
    ],
    lego: [
        { video: "assets/vitrine/lego-3.mp4", capa: "assets/vitrine/lego-3.webp" },
        { foto: "assets/vitrine/lego-1.webp" },
        { video: "assets/vitrine/lego-4.mp4", capa: "assets/vitrine/lego-4.webp" },
        { foto: "assets/vitrine/lego-2.webp" }
    ]
};

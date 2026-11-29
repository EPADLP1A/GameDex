/* =========================================================
   GameDex — js/data.js
   Lista central de videojogos (responsável: Adreson).
   Todas as páginas lêem os jogos a partir deste array.

   Campos obrigatórios de cada jogo:
   id, name, image, description, genre, platform, releaseYear, rating,
   developer, publisher, modes, highlights, platformsDetail, fullDescription (descrição completa, usada no catálogo)

   Notas:
   - "platform" é um texto com as plataformas separadas por vírgula.
   - "rating" é uma nota de 0 a 10 (valores de demonstração).
   ========================================================= */
const games = [
  {
    "id": 1,
    "name": "Elden Ring",
    "image": "imgs/1.jpg",
    "description": "Explora as Terras Intermédias num RPG de ação de mundo aberto da FromSoftware, com combates exigentes e uma história criada com George R. R. Martin.",
    "genre": "RPG",
    "platform": "PC, PlayStation, Xbox",
    "releaseYear": 2022,
    "rating": 9.6,
    "developer": "FromSoftware",
    "fullDescription": "Elden Ring é um RPG de ação de mundo aberto desenvolvido pela FromSoftware, com o universo criado em conjunto com o escritor George R. R. Martin. Tu és um Maculado que regressa às Terras Intermédias para reunir os fragmentos do Anel Pretor e tornar-te Senhor Pretor. O mundo pode ser explorado livremente a pé ou a cavalo, com masmorras, castelos e chefes colossais escondidos em cada canto. O combate é exigente, mas oferece grande liberdade de construção de personagem, com magias, armas, cinzas de guerra e invocações de espíritos. Ganhou inúmeros prémios de Jogo do Ano em 2022.",
    "publisher": "Bandai Namco Entertainment",
    "modes": [
      "Um jogador",
      "Cooperativo",
      "Multijogador online"
    ],
    "highlights": [
      "Mundo aberto vasto, explorável a pé ou a cavalo",
      "Universo criado em conjunto com George R. R. Martin",
      "Construção de personagem muito livre, com magias, armas e invocações"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox"
    ]
  },
  {
    "id": 2,
    "name": "The Witcher 3: Wild Hunt",
    "image": "imgs/2.jpg",
    "description": "Controla Geralt de Rívia numa aventura épica de mundo aberto, repleta de monstros, escolhas difíceis e missões inesquecíveis.",
    "genre": "RPG",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch",
    "releaseYear": 2015,
    "rating": 9.8,
    "developer": "CD Projekt RED",
    "fullDescription": "The Witcher 3: Wild Hunt é a conclusão da saga do caçador de monstros Geralt de Rívia. Num vasto mundo aberto, Geralt procura Ciri, a sua filha adotiva, perseguida pela Caçada Selvagem. Entre contratos para eliminar monstros, intrigas políticas e missões secundárias com histórias de grande qualidade, as tuas escolhas têm consequências reais. O jogo foi expandido com as aventuras Hearts of Stone e Blood and Wine, e é considerado um dos melhores RPGs de sempre.",
    "publisher": "CD Projekt",
    "modes": [
      "Um jogador"
    ],
    "highlights": [
      "Geralt procura Ciri, perseguida pela Caçada Selvagem",
      "Escolhas e missões secundárias com consequências reais",
      "Expansões Hearts of Stone e Blood and Wine"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch"
    ]
  },
  {
    "id": 3,
    "name": "Red Dead Redemption 2",
    "image": "imgs/3.jpg",
    "description": "Vive a história de Arthur Morgan e do bando de Dutch van der Linde no fim do Oeste selvagem, num mundo aberto cheio de detalhe.",
    "genre": "Aventura",
    "platform": "PC, PlayStation, Xbox",
    "releaseYear": 2018,
    "rating": 9.7,
    "developer": "Rockstar Games",
    "fullDescription": "Red Dead Redemption 2 passa-se em 1899, quando a era dos fora-da-lei chega ao fim. Como Arthur Morgan, membro do bando de Dutch van der Linde, foges da lei por uma América em transformação, entre assaltos, caça, acampamentos e amizades. O mundo aberto é riquíssimo em detalhe, com um ecossistema vivo, um sistema de honra e uma narrativa cinematográfica. Inclui ainda o modo online Red Dead Online.",
    "publisher": "Rockstar Games",
    "modes": [
      "Um jogador",
      "Multijogador online"
    ],
    "highlights": [
      "História de Arthur Morgan no fim do Oeste selvagem",
      "Mundo aberto com ecossistema vivo e sistema de honra",
      "Modo online Red Dead Online"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox"
    ]
  },
  {
    "id": 4,
    "name": "Cyberpunk 2077",
    "image": "imgs/4.jpg",
    "description": "Mergulha em Night City como V, um mercenário numa metrópole futurista dominada por corporações, implantes e decisões que mudam a história.",
    "genre": "RPG",
    "platform": "PC, PlayStation, Xbox",
    "releaseYear": 2020,
    "rating": 8.6,
    "developer": "CD Projekt RED",
    "fullDescription": "Cyberpunk 2077 decorre em Night City, uma metrópole obcecada por poder, glamour e modificações corporais. Jogas como V, um mercenário em busca de um implante único que oferece a imortalidade, ao lado do lendário Johnny Silverhand (Keanu Reeves). Podes construir o teu personagem com hacking, combate corpo a corpo, armas inteligentes ou furtividade. Após várias atualizações e a expansão Phantom Liberty, tornou-se uma experiência muito mais polida.",
    "publisher": "CD Projekt",
    "modes": [
      "Um jogador"
    ],
    "highlights": [
      "Night City, uma metrópole futurista dominada por corporações",
      "Johnny Silverhand interpretado por Keanu Reeves",
      "Expansão Phantom Liberty e muitas atualizações"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox"
    ]
  },
  {
    "id": 5,
    "name": "Hogwarts Legacy",
    "image": "imgs/5.jpg",
    "description": "Vive a vida de estudante em Hogwarts no século XIX, aprende feitiços, explora o castelo e descobre um antigo segredo do mundo mágico.",
    "genre": "RPG",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch",
    "releaseYear": 2023,
    "rating": 8.6,
    "developer": "Avalanche Software",
    "fullDescription": "Hogwarts Legacy é um RPG de ação de mundo aberto passado no mundo mágico de Harry Potter no século XIX. És um estudante com a rara capacidade de dominar a magia antiga, que frequenta aulas, aprende feitiços, prepara poções e cuida de criaturas. Fora do castelo, podes explorar Hogsmeade, a Floresta Proibida e as Terras Altas, enquanto enfrentas uma revolta de duendes e feiticeiros das trevas.",
    "publisher": "Warner Bros. Games",
    "modes": [
      "Um jogador"
    ],
    "highlights": [
      "Vida de estudante em Hogwarts no século XIX",
      "Feitiços, poções e criaturas para cuidar",
      "Exploração de Hogsmeade e da Floresta Proibida"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch"
    ]
  },
  {
    "id": 6,
    "name": "Resident Evil Requiem",
    "image": "imgs/6.jpg",
    "description": "Novo capítulo da saga de terror e sobrevivência da Capcom, com Leon S. Kennedy e Grace Ashcroft, tensão constante e recursos escassos.",
    "genre": "Terror",
    "platform": "PC, PlayStation, Xbox",
    "releaseYear": 2026,
    "rating": 8.8,
    "developer": "Capcom",
    "fullDescription": "Resident Evil Requiem é o novo capítulo da saga de terror e sobrevivência da Capcom. A história junta o veterano Leon S. Kennedy a Grace Ashcroft, numa experiência de tensão constante, ambientes opressivos e escassez de recursos. Cada munição conta, e a exploração cuidadosa é tão importante como o combate. Mantém a identidade da série e aposta em sustos e atmosfera de alta qualidade.",
    "publisher": "Capcom",
    "modes": [
      "Um jogador"
    ],
    "highlights": [
      "Leon S. Kennedy e Grace Ashcroft como protagonistas",
      "Tensão constante e recursos escassos",
      "Fiel à identidade de terror e sobrevivência da série"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox"
    ]
  },
  {
    "id": 7,
    "name": "Grand Theft Auto VI",
    "image": "imgs/7.jpg",
    "description": "Regressa a Vice City, no estado fictício de Leonida, com Lucia Caminos e Jason Duval numa aventura de mundo aberto da Rockstar Games.",
    "genre": "Ação",
    "platform": "PlayStation, Xbox",
    "releaseYear": 2026,
    "rating": 9.5,
    "developer": "Rockstar Games",
    "fullDescription": "Grand Theft Auto VI regressa a Vice City, no estado fictício de Leonida, inspirado na Florida. A história acompanha Lucia Caminos e Jason Duval, uma dupla enredada em crimes e perseguições. É o jogo mais ambicioso da Rockstar Games, com um mundo aberto enorme, cheio de vida, de praias a pântanos, e a característica mistura de sátira, ação e liberdade da série.",
    "publisher": "Rockstar Games",
    "modes": [
      "Um jogador"
    ],
    "highlights": [
      "Regresso a Vice City, no estado fictício de Leonida",
      "Dois protagonistas: Lucia Caminos e Jason Duval",
      "O jogo mais ambicioso da Rockstar Games"
    ],
    "platformsDetail": [
      "PlayStation",
      "Xbox"
    ]
  },
  {
    "id": 8,
    "name": "Minecraft",
    "image": "imgs/8.jpg",
    "description": "Constrói, explora e sobrevive num mundo infinito feito de blocos, sozinho ou com amigos. O único limite é a imaginação.",
    "genre": "Sandbox",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch, Mobile",
    "releaseYear": 2011,
    "rating": 9.3,
    "developer": "Mojang Studios",
    "fullDescription": "Minecraft é um jogo sandbox de blocos em que tudo pode ser construído, minerado ou criado. Podes jogar em Sobrevivência, recolhendo recursos e defendendo-te de monstros à noite, ou em Criativo, com recursos ilimitados para construir o que imaginares. Os mundos são gerados proceduralmente e praticamente infinitos, e o modo multijogador permite construir com amigos. É um dos jogos mais vendidos de sempre.",
    "publisher": "Mojang Studios / Xbox Game Studios",
    "modes": [
      "Um jogador",
      "Cooperativo",
      "Multijogador online"
    ],
    "highlights": [
      "Mundos gerados proceduralmente e praticamente infinitos",
      "Modos Sobrevivência e Criativo",
      "Um dos jogos mais vendidos de sempre"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "Mobile (iOS e Android)"
    ]
  },
  {
    "id": 9,
    "name": "Terraria",
    "image": "imgs/9.jpg",
    "description": "Escava, constrói e combate numa aventura 2D cheia de segredos, bosses e equipamento para descobrir, a solo ou em cooperação.",
    "genre": "Sandbox",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch, Mobile",
    "releaseYear": 2011,
    "rating": 9.0,
    "developer": "Re-Logic",
    "fullDescription": "Terraria é uma aventura 2D de ação e exploração com um mundo totalmente destrutível. Escavas, constróis casas, recolhes minérios e fabricas centenas de armas e armaduras para enfrentar bosses cada vez mais difíceis. Cada mundo é gerado aleatoriamente, e o cooperativo permite explorar e combater com amigos. É conhecido pela enorme quantidade de conteúdo e atualizações.",
    "publisher": "Re-Logic",
    "modes": [
      "Um jogador",
      "Cooperativo",
      "Multijogador online"
    ],
    "highlights": [
      "Mundo 2D totalmente destrutível",
      "Centenas de armas, armaduras e bosses",
      "Cooperativo com amigos"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "Mobile (iOS e Android)"
    ]
  },
  {
    "id": 10,
    "name": "Counter-Strike 2",
    "image": "imgs/10.jpg",
    "description": "Shooter tático competitivo 5 contra 5 da Valve, onde cada ronda depende de pontaria, economia e trabalho de equipa.",
    "genre": "Tiro",
    "platform": "PC",
    "releaseYear": 2023,
    "rating": 8.7,
    "developer": "Valve",
    "fullDescription": "Counter-Strike 2 é a evolução do clássico shooter tático da Valve, construído no motor Source 2. Duas equipas de cinco, terroristas e antiterroristas, defrontam-se em rondas curtas onde cada decisão conta. A economia de armas, o trabalho de equipa e a pontaria definem o vencedor. Inclui novas granadas de fumo volumétricas, mapas renovados e uma cena competitiva de nível mundial.",
    "publisher": "Valve",
    "modes": [
      "Multijogador online"
    ],
    "highlights": [
      "Partidas competitivas 5 contra 5",
      "Granadas de fumo volumétricas no motor Source 2",
      "Cena competitiva de nível mundial"
    ],
    "platformsDetail": [
      "PC (Windows)"
    ]
  },
  {
    "id": 11,
    "name": "Valorant",
    "image": "imgs/11.jpg",
    "description": "Shooter tático 5 contra 5 que combina tiroteio preciso com as habilidades únicas de cada agente.",
    "genre": "Tiro",
    "platform": "PC, PlayStation, Xbox",
    "releaseYear": 2020,
    "rating": 8.4,
    "developer": "Riot Games",
    "fullDescription": "Valorant é um shooter tático 5 contra 5 gratuito, em que a precisão das armas se junta às habilidades únicas de cada agente. Uma equipa planta ou defende o Spike em rondas rápidas, com ênfase na estratégia e na comunicação. A Riot Games oferece servidores de baixa latência e um sistema competitivo com classificações.",
    "publisher": "Riot Games",
    "modes": [
      "Multijogador online"
    ],
    "highlights": [
      "Agentes com habilidades únicas",
      "Rondas rápidas de plantar ou defender o Spike",
      "Gratuito, com servidores de baixa latência"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox"
    ]
  },
  {
    "id": 12,
    "name": "Apex Legends",
    "image": "imgs/12.jpg",
    "description": "Battle royale em equipas de três, com lendas de habilidades próprias, movimento rápido e combates intensos.",
    "genre": "Tiro",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch",
    "releaseYear": 2019,
    "rating": 8.5,
    "developer": "Respawn Entertainment",
    "fullDescription": "Apex Legends é um battle royale gratuito passado no universo de Titanfall. Equipas de três escolhem uma Lenda, cada uma com habilidades próprias, e lutam para ser a última equipa de pé. O movimento fluido, o sistema de pings que facilita a comunicação e o combate intenso fazem dele um dos battle royales mais dinâmicos.",
    "publisher": "Electronic Arts",
    "modes": [
      "Multijogador online"
    ],
    "highlights": [
      "Battle royale em equipas de três",
      "Lendas com habilidades próprias",
      "Sistema de pings que facilita a comunicação"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch"
    ]
  },
  {
    "id": 13,
    "name": "Overwatch 2",
    "image": "imgs/13.jpg",
    "description": "Shooter de heróis por equipas, com combates rápidos 5 contra 5 e um elenco variado de personagens.",
    "genre": "Tiro",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch",
    "releaseYear": 2022,
    "rating": 8.0,
    "developer": "Blizzard Entertainment",
    "fullDescription": "Overwatch 2 é um shooter de heróis por equipas, gratuito, com partidas 5 contra 5. Cada herói tem armas e habilidades distintas, divididas entre Tanque, Dano e Apoio, e a combinação certa de equipa faz a diferença. Os modos incluem Empurrar, Escolta e Controlo, com novos heróis e mapas ao longo das épocas.",
    "publisher": "Blizzard Entertainment",
    "modes": [
      "Multijogador online"
    ],
    "highlights": [
      "Combates 5 contra 5 com heróis Tanque, Dano e Apoio",
      "Modos Empurrar, Escolta e Controlo",
      "Gratuito, com novos heróis e mapas por época"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch"
    ]
  },
  {
    "id": 14,
    "name": "Fortnite",
    "image": "imgs/14.jpg",
    "description": "Battle royale gratuito e em constante mudança, com construção, eventos ao vivo e modos criativos para jogar com amigos.",
    "genre": "Tiro",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch",
    "releaseYear": 2017,
    "rating": 8.2,
    "developer": "Epic Games",
    "fullDescription": "Fortnite é um jogo gratuito e em constante mudança, conhecido pelo battle royale de 100 jogadores com construção de estruturas. Além disso, tem modos como Reload, Zero Build, Criativo e experiências criadas por outros jogadores. Os eventos ao vivo e as colaborações com marcas e personagens famosas renovam o jogo a cada temporada.",
    "publisher": "Epic Games",
    "modes": [
      "Multijogador online",
      "Cooperativo"
    ],
    "highlights": [
      "Battle royale de 100 jogadores com construção",
      "Modos Reload, Zero Build e Criativo",
      "Eventos ao vivo e colaborações a cada temporada"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch"
    ]
  },
  {
    "id": 15,
    "name": "Call of Duty: Warzone",
    "image": "imgs/15.jpg",
    "description": "Battle royale gratuito da série Call of Duty, com grandes mapas, esquadrões e combates de ritmo acelerado.",
    "genre": "Tiro",
    "platform": "PC, PlayStation, Xbox",
    "releaseYear": 2020,
    "rating": 7.9,
    "developer": "Activision",
    "fullDescription": "Call of Duty: Warzone é o battle royale gratuito da série Call of Duty, com grandes mapas e esquadrões em combates de ritmo acelerado. Inclui contratos, sistema de equipamento personalizado e a possibilidade de voltar ao jogo após ser eliminado, através do Gulag. Partilha armas e progressão com os jogos principais da série.",
    "publisher": "Activision",
    "modes": [
      "Multijogador online"
    ],
    "highlights": [
      "Grandes mapas e esquadrões em ritmo acelerado",
      "Gulag para regressar ao jogo após ser eliminado",
      "Partilha de armas e progressão com a série"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox"
    ]
  },
  {
    "id": 16,
    "name": "Far Cry 6",
    "image": "imgs/16.jpg",
    "description": "Junta-te à revolução em Yara, uma ilha tropical sob o regime de Antón Castillo, num shooter de mundo aberto cheio de caos.",
    "genre": "Ação",
    "platform": "PC, PlayStation, Xbox",
    "releaseYear": 2021,
    "rating": 7.7,
    "developer": "Ubisoft Toronto",
    "fullDescription": "Far Cry 6 decorre em Yara, uma ilha tropical inspirada em Cuba congelada no tempo. Jogas como Dani Rojas, que se junta à guerrilha para derrubar o ditador Antón Castillo, interpretado por Giancarlo Esposito. O mundo aberto oferece armas improvisadas, companheiros animais chamados Amigos e muitas formas de criar caos.",
    "publisher": "Ubisoft",
    "modes": [
      "Um jogador",
      "Cooperativo"
    ],
    "highlights": [
      "Revolução contra o ditador Antón Castillo",
      "Companheiros animais chamados Amigos",
      "Armas improvisadas e muito caos"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox"
    ]
  },
  {
    "id": 17,
    "name": "Rocket League",
    "image": "imgs/17.jpg",
    "description": "Futebol com carros movidos a foguetes: golos acrobáticos, partidas curtas e muita competição.",
    "genre": "Desporto",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch",
    "releaseYear": 2015,
    "rating": 8.7,
    "developer": "Psyonix",
    "fullDescription": "Rocket League junta futebol e carros movidos a foguetes numa arena. Partidas curtas de 5 minutos, jogadas aéreas, defesas impossíveis e golos acrobáticos fazem dele um jogo fácil de aprender e difícil de dominar. É gratuito desde 2020 e tem modos competitivos, casuais e variantes como basquetebol e hóquei.",
    "publisher": "Psyonix",
    "modes": [
      "Multijogador online"
    ],
    "highlights": [
      "Futebol com carros movidos a foguetes",
      "Partidas curtas e jogadas acrobáticas",
      "Gratuito desde 2020"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch"
    ]
  },
  {
    "id": 18,
    "name": "EA SPORTS FC 27",
    "image": "imgs/18.jpg",
    "description": "O futebol da EA SPORTS, com equipas, ligas e modos online para viveres a competição ao mais alto nível.",
    "genre": "Desporto",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch",
    "releaseYear": 2026,
    "rating": 7.5,
    "developer": "EA Vancouver e EA Romania",
    "fullDescription": "EA SPORTS FC 27 é a edição mais recente da série de futebol da EA SPORTS. Oferece milhares de jogadores licenciados, centenas de equipas e dezenas de ligas, além de modos como Carreira, Clubes Pro e Ultimate Team. O jogo permite viver a competição ao mais alto nível, tanto offline como online.",
    "publisher": "Electronic Arts",
    "modes": [
      "Um jogador",
      "Multijogador online"
    ],
    "highlights": [
      "Equipas, jogadores e ligas licenciados",
      "Modos Carreira, Clubes Pro e Ultimate Team",
      "Competição online ao mais alto nível"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch"
    ]
  },
  {
    "id": 19,
    "name": "League of Legends",
    "image": "imgs/19.jpg",
    "description": "MOBA 5 contra 5 em que escolhes um campeão e trabalhas em equipa para destruir o nexus inimigo.",
    "genre": "Estratégia",
    "platform": "PC",
    "releaseYear": 2009,
    "rating": 8.3,
    "developer": "Riot Games",
    "fullDescription": "League of Legends é um MOBA 5 contra 5 gratuito em que escolhes entre mais de 160 campeões. Cada equipa tenta destruir o nexus da outra, avançando por três corredores e defendendo torres. Combina estratégia, reflexos e trabalho em equipa, e tem uma das maiores cenas de eSports do mundo.",
    "publisher": "Riot Games",
    "modes": [
      "Multijogador online"
    ],
    "highlights": [
      "Mais de 160 campeões à escolha",
      "Três corredores, torres e destruição do nexus",
      "Uma das maiores cenas de eSports do mundo"
    ],
    "platformsDetail": [
      "PC (Windows)"
    ]
  },
  {
    "id": 20,
    "name": "Dota 2",
    "image": "imgs/20.jpg",
    "description": "MOBA estratégico da Valve, com heróis únicos, um mapa profundo e partidas onde cada decisão conta.",
    "genre": "Estratégia",
    "platform": "PC",
    "releaseYear": 2013,
    "rating": 8.4,
    "developer": "Valve",
    "fullDescription": "Dota 2 é um MOBA estratégico e gratuito da Valve, em que duas equipas de cinco heróis lutam pela destruição do Ancião inimigo. Com mais de cem heróis únicos, um mapa profundo e partidas em que cada decisão conta, é conhecido pela elevada exigência. O torneio The International chegou a ter prémios milionários.",
    "publisher": "Valve",
    "modes": [
      "Multijogador online"
    ],
    "highlights": [
      "Mais de cem heróis únicos",
      "Mapa profundo e partidas muito estratégicas",
      "Torneio The International com prémios milionários"
    ],
    "platformsDetail": [
      "PC (Windows)"
    ]
  },
  {
    "id": 21,
    "name": "Hades",
    "image": "imgs/21.jpg",
    "description": "Foge do submundo grego como Zagreu, príncipe do Hades, num roguelike de ação com combate fluido e uma narrativa que evolui a cada tentativa.",
    "genre": "Ação",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch",
    "releaseYear": 2020,
    "rating": 9.3,
    "developer": "Supergiant Games",
    "fullDescription": "Hades é um roguelike de ação em que jogas como Zagreu, filho de Hades, determinado a fugir do submundo. Cada tentativa é diferente: escolhes bênçãos dos deuses olímpicos, armas lendárias e melhoras o personagem entre tentativas. A narrativa avança com cada morte, com diálogos e personagens memoráveis.",
    "publisher": "Supergiant Games",
    "modes": [
      "Um jogador"
    ],
    "highlights": [
      "Fuga do submundo grego como Zagreu",
      "Bênçãos dos deuses olímpicos e armas lendárias",
      "História que avança a cada tentativa"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch"
    ]
  },
  {
    "id": 22,
    "name": "Stardew Valley",
    "image": "imgs/22.jpg",
    "description": "Herda a quinta do avô e constrói uma nova vida no campo: planta, cria animais, pesca, explora minas e conhece os habitantes da aldeia.",
    "genre": "Simulação",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch, Mobile",
    "releaseYear": 2016,
    "rating": 9.4,
    "developer": "ConcernedApe",
    "fullDescription": "Stardew Valley é um simulador de quinta em que herdas a velha propriedade do teu avô. Plantas culturas, crias animais, pescas, minas minérios e participas em festivais, enquanto crias laços com os habitantes de Pelican Town. Podes até casar e formar família. Jogo criado por uma única pessoa, Eric Barone.",
    "publisher": "ConcernedApe",
    "modes": [
      "Um jogador",
      "Cooperativo"
    ],
    "highlights": [
      "Herança de uma quinta e vida no campo",
      "Pesca, minas, animais e festivais",
      "Criado por uma única pessoa, Eric Barone"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "Mobile (iOS e Android)"
    ]
  },
  {
    "id": 23,
    "name": "Hollow Knight",
    "image": "imgs/23.jpg",
    "description": "Explora o reino subterrâneo de Hallownest num metroidvania desenhado à mão, com combates exigentes, segredos e chefes memoráveis.",
    "genre": "Aventura",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch",
    "releaseYear": 2017,
    "rating": 9.4,
    "developer": "Team Cherry",
    "fullDescription": "Hollow Knight é um metroidvania de ação em 2D, ambientado no reino de insetos Hallownest. Jogas como um pequeno cavaleiro silencioso, descendo às profundezas, combatendo criaturas e chefes, e descobrindo os segredos da praga que consome o reino. A arte desenhada à mão, a banda sonora e o mapa interligado fazem dele uma referência do género.",
    "publisher": "Team Cherry",
    "modes": [
      "Um jogador"
    ],
    "highlights": [
      "Reino subterrâneo de Hallownest desenhado à mão",
      "Combates exigentes e chefes memoráveis",
      "Mapa interligado de metroidvania"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch"
    ]
  },
  {
    "id": 24,
    "name": "Celeste",
    "image": "imgs/24.jpg",
    "description": "Ajuda Madeline a escalar a montanha Celeste num jogo de plataformas preciso e desafiante, com uma história sobre ansiedade e superação.",
    "genre": "Plataformas",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch",
    "releaseYear": 2018,
    "rating": 9.2,
    "developer": "Maddy Makes Games",
    "fullDescription": "Celeste é um jogo de plataformas 2D em que ajudas Madeline a escalar a montanha Celeste. Cada nível exige precisão com saltos, corridas e a mecânica de dash, e inclui modos de assistência para quem precisar. A história aborda a saúde mental e a autoaceitação, com uma banda sonora de Lena Raine.",
    "publisher": "Maddy Makes Games",
    "modes": [
      "Um jogador"
    ],
    "highlights": [
      "Subida da montanha Celeste com mecânica de dash",
      "Modos de assistência para todos os jogadores",
      "Banda sonora de Lena Raine"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch"
    ]
  },
  {
    "id": 25,
    "name": "DOOM Eternal",
    "image": "imgs/25.jpg",
    "description": "Combate os exércitos do Inferno como o Doom Slayer num shooter frenético, onde cada arma e cada morte glorificada mantêm o ritmo.",
    "genre": "Tiro",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch",
    "releaseYear": 2020,
    "rating": 8.9,
    "developer": "id Software",
    "fullDescription": "DOOM Eternal é a sequência de DOOM (2016), em que o Doom Slayer combate as forças do Inferno que invadiram a Terra. O jogo incentiva o combate agressivo: serras elétricas dão munição, as mortes glorificadas recuperam vida e o lança-chamas dá armadura. Tem uma banda sonora de metal intensa e modos multijogador.",
    "publisher": "Bethesda Softworks",
    "modes": [
      "Um jogador",
      "Multijogador online"
    ],
    "highlights": [
      "Combate agressivo contra as forças do Inferno",
      "Mortes glorificadas e serra elétrica para obter recursos",
      "Banda sonora de metal intensa"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch"
    ]
  },
  {
    "id": 26,
    "name": "Baldur's Gate 3",
    "image": "imgs/26.jpg",
    "description": "Reúne um grupo de aventureiros e enfrenta a ameaça dos devoradores de mentes num RPG por turnos baseado em Dungeons & Dragons.",
    "genre": "RPG",
    "platform": "PC, PlayStation, Xbox",
    "releaseYear": 2023,
    "rating": 9.7,
    "developer": "Larian Studios",
    "fullDescription": "Baldur's Gate 3 é um RPG por turnos baseado nas regras de Dungeons & Dragons 5.ª edição. Após seres infetado por um parasita, reúnes um grupo de companheiros para enfrentar uma ameaça que pode destruir Faerûn. As escolhas e os diálogos têm consequências reais, e cada situação tem múltiplas soluções. Pode ser jogado a solo ou em cooperação, e foi eleito Jogo do Ano em 2023.",
    "publisher": "Larian Studios",
    "modes": [
      "Um jogador",
      "Cooperativo"
    ],
    "highlights": [
      "Combate por turnos com regras de Dungeons & Dragons 5.ª edição",
      "Escolhas e diálogos com consequências reais",
      "Jogo do Ano em 2023"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox"
    ]
  },
  {
    "id": 27,
    "name": "Sekiro: Shadows Die Twice",
    "image": "imgs/27.jpg",
    "description": "Assume o papel de um shinobi na era Sengoku, num jogo de ação em que o domínio da espada e da postura decide cada duelo.",
    "genre": "Ação",
    "platform": "PC, PlayStation, Xbox",
    "releaseYear": 2019,
    "rating": 9.1,
    "developer": "FromSoftware",
    "fullDescription": "Sekiro: Shadows Die Twice passa-se num Japão do período Sengoku reimaginado. Jogas como o Lobo, um shinobi que jura vingança pelo senhor que perdeu. O combate baseia-se em deflexões e quebra de postura, complementado por um gancho, furtividade e um braço protético com ferramentas. Ganhou o prémio de Jogo do Ano em 2019.",
    "publisher": "Activision",
    "modes": [
      "Um jogador"
    ],
    "highlights": [
      "Shinobi na era Sengoku",
      "Combate baseado em deflexões e quebra de postura",
      "Jogo do Ano em 2019"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox"
    ]
  },
  {
    "id": 28,
    "name": "Dark Souls III",
    "image": "imgs/28.jpg",
    "description": "Percorre o reino em ruínas de Lothric num RPG de ação sombrio, com combates implacáveis e um mundo interligado.",
    "genre": "RPG",
    "platform": "PC, PlayStation, Xbox",
    "releaseYear": 2016,
    "rating": 8.9,
    "developer": "FromSoftware",
    "fullDescription": "Dark Souls III encerra a trilogia de RPGs de ação da FromSoftware. Como um Inextinguível, percorres o reino em ruínas de Lothric para reacender a Chama, enfrentando Senhores das Cinzas. Combates exigentes, chefes marcantes, um mundo interligado e um sistema online de mensagens e invocações dão-lhe identidade única.",
    "publisher": "Bandai Namco Entertainment",
    "modes": [
      "Um jogador",
      "Multijogador online"
    ],
    "highlights": [
      "Reino em ruínas de Lothric",
      "Chefes marcantes e mundo interligado",
      "Mensagens e invocações online"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox"
    ]
  },
  {
    "id": 29,
    "name": "Portal 2",
    "image": "imgs/29.jpg",
    "description": "Resolve puzzles com a arma de portais nos laboratórios da Aperture Science, sozinho ou em cooperação, entre muito humor negro.",
    "genre": "Puzzle",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch",
    "releaseYear": 2011,
    "rating": 9.5,
    "developer": "Valve",
    "fullDescription": "Portal 2 continua a história do Portal. Com a arma de portais, resolves puzzles nos Laboratórios de Aperture Science, acompanhado por Wheatley e perseguido pela inteligência artificial GLaDOS. Inclui uma campanha cooperativa para dois jogadores com robôs Atlas e P-Body, além de ferramentas para criar níveis personalizados.",
    "publisher": "Valve",
    "modes": [
      "Um jogador",
      "Cooperativo"
    ],
    "highlights": [
      "Puzzles com a arma de portais",
      "Campanha cooperativa com os robôs Atlas e P-Body",
      "Ferramentas para criar níveis personalizados"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch"
    ]
  },
  {
    "id": 30,
    "name": "Left 4 Dead 2",
    "image": "imgs/30.jpg",
    "description": "Sobrevive a hordas de infetados em cooperação para quatro jogadores, numa campanha de ação intensa em cenários pelo sul dos Estados Unidos.",
    "genre": "Tiro",
    "platform": "PC, Xbox",
    "releaseYear": 2009,
    "rating": 9.0,
    "developer": "Valve",
    "fullDescription": "Left 4 Dead 2 é um shooter cooperativo em que quatro sobreviventes atravessam cinco campanhas no sul dos Estados Unidos, durante um apocalipse zombie. O Diretor de IA ajusta o ritmo e os inimigos em cada partida, tornando a experiência diferente de cada vez. Tem modos versus, sobrevivência e realismo.",
    "publisher": "Valve",
    "modes": [
      "Um jogador",
      "Cooperativo",
      "Multijogador online"
    ],
    "highlights": [
      "Quatro sobreviventes contra hordas de infetados",
      "Diretor de IA que adapta cada partida",
      "Modos versus, sobrevivência e realismo"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "Xbox"
    ]
  },
  {
    "id": 31,
    "name": "Stray",
    "image": "imgs/31.jpg",
    "description": "Controla um gato perdido numa cidade cibernética decadente habitada por robôs, num jogo de aventura atmosférico e cheio de charme.",
    "genre": "Aventura",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch",
    "releaseYear": 2022,
    "rating": 8.4,
    "developer": "BlueTwelve Studio",
    "fullDescription": "Stray coloca-te no papel de um gato de rua perdido numa cidade cibernética abandonada pelos humanos e habitada por robôs. Com a ajuda do drone B-12, exploras becos, resolves puzzles e foges de criaturas chamadas Zurks. Podes miar, arranhar e dormir — pequenos detalhes que tornam o jogo encantador.",
    "publisher": "Annapurna Interactive",
    "modes": [
      "Um jogador"
    ],
    "highlights": [
      "Aventura como um gato numa cidade cibernética",
      "Companhia do drone B-12",
      "Pequenos detalhes encantadores, como miar e dormir"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch"
    ]
  },
  {
    "id": 32,
    "name": "Death Stranding",
    "image": "imgs/32.jpg",
    "description": "Reconecta uma América devastada como Sam Porter Bridges, entregando carga por terrenos hostis num jogo de Hideo Kojima.",
    "genre": "Aventura",
    "platform": "PC, PlayStation, Xbox",
    "releaseYear": 2019,
    "rating": 8.2,
    "developer": "Kojima Productions",
    "fullDescription": "Death Stranding é um jogo de ação e aventura de Hideo Kojima, com Norman Reedus como Sam Porter Bridges. Numa América devastada por um evento sobrenatural, entregas carga e reconectas cidades isoladas, atravessando terrenos difíceis. Os jogadores constroem pontes e estradas que ajudam outros online, num jogo único.",
    "publisher": "Sony Interactive Entertainment / 505 Games",
    "modes": [
      "Um jogador",
      "Multijogador online"
    ],
    "highlights": [
      "Jogo de Hideo Kojima com Norman Reedus",
      "Entregas por terrenos hostis",
      "Estruturas partilhadas entre jogadores online"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox"
    ]
  },
  {
    "id": 33,
    "name": "God of War",
    "image": "imgs/33.jpg",
    "description": "Acompanha Kratos e o filho Atreus numa viagem pelo mundo da mitologia nórdica, com combate brutal e uma história emotiva.",
    "genre": "Ação",
    "platform": "PC, PlayStation",
    "releaseYear": 2018,
    "rating": 9.4,
    "developer": "Santa Monica Studio",
    "fullDescription": "God of War (2018) reinventa a série com Kratos já a viver no mundo da mitologia nórdica, acompanhado do filho Atreus. Numa jornada para espalhar as cinzas da esposa no cume da montanha mais alta, enfrentam deuses e monstros. O combate com o Machado Leviatã, a câmara sempre sobre o ombro e a história pessoal marcaram a série.",
    "publisher": "Sony Interactive Entertainment",
    "modes": [
      "Um jogador"
    ],
    "highlights": [
      "Kratos e Atreus na mitologia nórdica",
      "Combate com o Machado Leviatã",
      "Narrativa pessoal e emotiva"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation"
    ]
  },
  {
    "id": 34,
    "name": "Sid Meier's Civilization VI",
    "image": "imgs/34.jpg",
    "description": "Constrói um império que resista ao teste do tempo, da Idade da Pedra à Era da Informação, num clássico de estratégia por turnos.",
    "genre": "Estratégia",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch, Mobile",
    "releaseYear": 2016,
    "rating": 8.8,
    "developer": "Firaxis Games",
    "fullDescription": "Sid Meier's Civilization VI é um jogo de estratégia por turnos em que lideras uma civilização desde a fundação da primeira cidade até à Era da Informação. Cidades espalham-se pelo mapa com distritos, a exploração e a diplomacia ajudam-te a escolher entre vitória científica, cultural, religiosa ou militar. Jogo viciante do tipo \"só mais um turno\".",
    "publisher": "2K",
    "modes": [
      "Um jogador",
      "Multijogador online"
    ],
    "highlights": [
      "Do primeiro povoado à Era da Informação",
      "Distritos e cidades espalhadas pelo mapa",
      "Vitórias científica, cultural, religiosa ou militar"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "Mobile (iOS e Android)"
    ]
  },
  {
    "id": 35,
    "name": "Age of Empires II: Definitive Edition",
    "image": "imgs/35.jpg",
    "description": "Edição remasterizada do clássico de estratégia em tempo real: gere recursos, constrói exércitos e conduz civilizações medievais à vitória.",
    "genre": "Estratégia",
    "platform": "PC, Xbox",
    "releaseYear": 2019,
    "rating": 8.7,
    "developer": "Forgotten Empires",
    "fullDescription": "Age of Empires II: Definitive Edition é uma versão remasterizada do clássico de estratégia em tempo real de 1999. Recolhe recursos, constrói uma cidade, avança de era e comanda exércitos medievais. Inclui gráficos em 4K, novas civilizações, campanhas históricas e multijogador online.",
    "publisher": "Xbox Game Studios",
    "modes": [
      "Um jogador",
      "Multijogador online"
    ],
    "highlights": [
      "Remasterização em 4K do clássico de 1999",
      "Novas civilizações e campanhas históricas",
      "Multijogador online"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "Xbox"
    ]
  },
  {
    "id": 36,
    "name": "Among Us",
    "image": "imgs/36.jpg",
    "description": "Trabalha em equipa para completar tarefas numa nave espacial, mas cuidado: entre a tripulação escondem-se impostores a sabotar tudo.",
    "genre": "Party",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch, Mobile",
    "releaseYear": 2018,
    "rating": 8.0,
    "developer": "Innersloth",
    "fullDescription": "Among Us é um jogo de dedução social para 4 a 15 jogadores. Os tripulantes tentam completar tarefas numa nave, enquanto os impostores sabotam e eliminam colegas sem serem descobertos. Reuniões de emergência levam à discussão e votação. Tornou-se um fenómeno em 2020, graças às sessões em grupo e à transmissão ao vivo.",
    "publisher": "Innersloth",
    "modes": [
      "Multijogador online"
    ],
    "highlights": [
      "Dedução social para 4 a 15 jogadores",
      "Tarefas e sabotagem numa nave espacial",
      "Fenómeno de 2020"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "Mobile (iOS e Android)"
    ]
  },
  {
    "id": 37,
    "name": "Cuphead",
    "image": "imgs/37.jpg",
    "description": "Atravessa mundos ilustrados ao estilo dos desenhos animados dos anos 30, num jogo de corrida e tiro com chefes muito difíceis.",
    "genre": "Plataformas",
    "platform": "PC, Xbox, Nintendo Switch, PlayStation",
    "releaseYear": 2017,
    "rating": 8.8,
    "developer": "Studio MDHR",
    "fullDescription": "Cuphead é um jogo de ação de correr e disparar inspirado nos desenhos animados dos anos 30. Cuphead e Mugman perdem uma aposta com o diabo e têm de cobrar as almas dos seus devedores. Os visuais foram animados à mão com técnicas tradicionais, ao som de uma banda sonora de jazz. Fez sucesso pela alta dificuldade.",
    "publisher": "Studio MDHR",
    "modes": [
      "Um jogador",
      "Cooperativo"
    ],
    "highlights": [
      "Visuais animados à mão ao estilo dos anos 30",
      "Banda sonora de jazz",
      "Chefes de grande dificuldade"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "Xbox",
      "Nintendo Switch",
      "PlayStation"
    ]
  },
  {
    "id": 38,
    "name": "Disco Elysium",
    "image": "imgs/38.jpg",
    "description": "Investiga um homicídio como um detetive amnésico num RPG sem combate, em que as conversas e as perícias moldam a história.",
    "genre": "RPG",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch",
    "releaseYear": 2019,
    "rating": 9.2,
    "developer": "ZA/UM",
    "fullDescription": "Disco Elysium é um RPG de detetive sem combate tradicional, em que acordas amnésico num quarto de hotel e tens de resolver um assassinato. As tuas habilidades, como Lógica, Empatia e Ordem Pública, funcionam como vozes na cabeça do personagem e orientam os diálogos. Com uma escrita profunda, vence prémios pelo texto e pela direção artística.",
    "publisher": "ZA/UM",
    "modes": [
      "Um jogador"
    ],
    "highlights": [
      "RPG de detetive sem combate tradicional",
      "Perícias que funcionam como vozes na cabeça do personagem",
      "Prémios pela escrita e pela direção artística"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch"
    ]
  },
  {
    "id": 39,
    "name": "Resident Evil 4",
    "image": "imgs/39.jpg",
    "description": "Recriação moderna do clássico de terror: Leon S. Kennedy parte para uma aldeia europeia isolada para resgatar a filha do presidente.",
    "genre": "Terror",
    "platform": "PC, PlayStation, Xbox",
    "releaseYear": 2023,
    "rating": 9.3,
    "developer": "Capcom",
    "fullDescription": "Resident Evil 4 é uma recriação moderna do clássico de 2005. Leon S. Kennedy é enviado a uma aldeia rural da Europa para salvar Ashley Graham, filha do presidente dos EUA, e enfrenta aldeões infetados pelos Las Plagas. Combina terror, ação e exploração, com gráficos atualizados e controlos modernizados.",
    "publisher": "Capcom",
    "modes": [
      "Um jogador"
    ],
    "highlights": [
      "Recriação moderna do clássico de 2005",
      "Resgate de Ashley Graham numa aldeia europeia",
      "Controlos e gráficos modernizados"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox"
    ]
  },
  {
    "id": 40,
    "name": "Starfield",
    "image": "imgs/40.jpg",
    "description": "Explora centenas de planetas como membro da Constellation, a primeira aventura espacial da Bethesda em mais de 25 anos.",
    "genre": "RPG",
    "platform": "PC, Xbox",
    "releaseYear": 2023,
    "rating": 7.8,
    "developer": "Bethesda Game Studios",
    "fullDescription": "Starfield é um RPG de ficção científica da Bethesda, passado em 2330. Juntas-te à Constellation, um grupo de exploradores do espaço, para descobrir os mistérios dos artefactos. Podes visitar mais de mil planetas, construir naves e postos avançados, e escolher a tua origem, traços e habilidades.",
    "publisher": "Bethesda Softworks",
    "modes": [
      "Um jogador"
    ],
    "highlights": [
      "Mais de mil planetas para explorar",
      "Construção de naves e postos avançados",
      "A primeira aventura espacial da Bethesda em mais de 25 anos"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "Xbox"
    ]
  },
  {
    "id": 41,
    "name": "Helldivers 2",
    "image": "imgs/41.jpg",
    "description": "Defende a Super Terra num shooter cooperativo de terceira pessoa, com esquadrões de quatro, estratagemas e fogo amigo à solta.",
    "genre": "Tiro",
    "platform": "PC, PlayStation",
    "releaseYear": 2024,
    "rating": 8.2,
    "developer": "Arrowhead Game Studios",
    "fullDescription": "Helldivers 2 é um shooter cooperativo de terceira pessoa em que defendes a Super Terra da Democracia contra alienígenas e robôs. Esquadrões de até quatro jogadores usam estratagemas pedidos por código para chamar armas, bombardeamentos e reforços. O fogo amigo cria momentos caóticos e engraçados, e as vitórias coletivas influenciam a Grande Ordem.",
    "publisher": "Sony Interactive Entertainment",
    "modes": [
      "Cooperativo",
      "Multijogador online"
    ],
    "highlights": [
      "Esquadrões de até quatro jogadores",
      "Estratagemas para chamar armas e reforços",
      "Fogo amigo e momentos caóticos"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation"
    ]
  },
  {
    "id": 42,
    "name": "Palworld",
    "image": "imgs/42.jpg",
    "description": "Captura criaturas chamadas Pals, constrói bases, cultiva, combate e sobrevive num mundo aberto que mistura recolha e sobrevivência.",
    "genre": "Sobrevivência",
    "platform": "PC, Xbox, PlayStation",
    "releaseYear": 2024,
    "rating": 7.9,
    "developer": "Pocketpair",
    "fullDescription": "Palworld mistura captura de criaturas, construção, sobrevivência e combate num mundo aberto. Capturas Pals, que podes usar em combate, para trabalhar na tua base ou como montada. O jogo permite jogar sozinho ou com amigos em servidores e teve um lançamento de enorme sucesso em acesso antecipado.",
    "publisher": "Pocketpair",
    "modes": [
      "Um jogador",
      "Cooperativo",
      "Multijogador online"
    ],
    "highlights": [
      "Captura de criaturas chamadas Pals",
      "Construção de bases e sobrevivência",
      "Pals como montada ou ajudantes de trabalho"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "Xbox",
      "PlayStation"
    ]
  },
  {
    "id": 43,
    "name": "Forza Horizon 5",
    "image": "imgs/43.jpg",
    "description": "Conduz centenas de carros pelos cenários do México num mundo aberto de corridas, com festivais, eventos e muita liberdade.",
    "genre": "Corrida",
    "platform": "PC, Xbox, PlayStation",
    "releaseYear": 2021,
    "rating": 9.0,
    "developer": "Playground Games",
    "fullDescription": "Forza Horizon 5 é um jogo de corridas em mundo aberto passado no México, com vulcões, desertos, selvas e cidades. Tem mais de 500 carros, centenas de eventos e o Festival Horizon como pano de fundo. Corre sozinho ou com amigos, personaliza os teus veículos e explora ao teu ritmo.",
    "publisher": "Xbox Game Studios",
    "modes": [
      "Um jogador",
      "Multijogador online"
    ],
    "highlights": [
      "Mundo aberto no México",
      "Mais de 500 carros",
      "Festival Horizon e centenas de eventos"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "Xbox",
      "PlayStation"
    ]
  },
  {
    "id": 44,
    "name": "Dead Cells",
    "image": "imgs/44.jpg",
    "description": "Percorre um castelo em constante mudança num roguelite de ação inspirado em metroidvanias, com combate rápido e muitas armas.",
    "genre": "Ação",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch, Mobile",
    "releaseYear": 2018,
    "rating": 8.9,
    "developer": "Motion Twin",
    "fullDescription": "Dead Cells é um roguelite de ação inspirado nos metroidvanias. Controlas um prisioneiro num castelo que muda a cada morte, enfrentando inimigos, desbloqueando armas e habilidades. O combate é rápido e preciso, e a exploração oferece atalhos e caminhos secretos. Recebeu várias expansões gratuitas e pagas.",
    "publisher": "Motion Twin / Evil Empire",
    "modes": [
      "Um jogador"
    ],
    "highlights": [
      "Castelo que muda a cada morte",
      "Combate rápido e preciso",
      "Várias expansões gratuitas e pagas"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "Mobile (iOS e Android)"
    ]
  },
  {
    "id": 45,
    "name": "Subnautica",
    "image": "imgs/45.jpg",
    "description": "Naufragas num planeta oceânico alienígena e tens de explorar as profundezas, construir bases e sobreviver ao que nelas habita.",
    "genre": "Sobrevivência",
    "platform": "PC, PlayStation, Xbox, Nintendo Switch, Mobile",
    "releaseYear": 2018,
    "rating": 8.8,
    "developer": "Unknown Worlds Entertainment",
    "fullDescription": "Subnautica é um jogo de sobrevivência e exploração subaquática. Depois de a tua nave se despenhar num planeta oceânico, precisas de recolher recursos, fabricar equipamento, construir bases e submarinos, e descobrir a origem de um sinal misterioso. A beleza e os perigos do oceano alienígena tornam a experiência marcante.",
    "publisher": "Unknown Worlds Entertainment",
    "modes": [
      "Um jogador"
    ],
    "highlights": [
      "Planeta oceânico alienígena",
      "Bases e submarinos construídos pelo jogador",
      "Beleza e perigos das profundezas"
    ],
    "platformsDetail": [
      "PC (Windows)",
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "Mobile (iOS e Android)"
    ]
  }
];

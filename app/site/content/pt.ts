// Portugisisk (Brasil) speiling av nb.ts (master). Terminologi som i appen (lib/l10n/app_pt.arb):
// placar (scoreboard), ranking (rangering), partida (kamp), ELO om selve tallet ("seu ELO",
// "ELO inicial"), K-Factor Lento/Normal/Rápido, simples og duplas, empate, time (lag i doubles),
// jogador convidado, pôster QR, na nuvem, você-form (vocês om gruppa).
// Søkeordene i titlene: "rating ELO" er det innarbeidede navnet på systemet, "sinuca" er
// hverdagsordet for biljard i Brasil, og "pebolim" (appens navn) står i tittelen mens "totó"
// nevnes én gang i ingressen.
// Fanene i listeverktøyet (Partida, Jogadores, Ajustes) er korte med vilje: fanelinja brytes ikke,
// og "Nova partida" og appens "Configurações" ble for brede på en telefon på 360 px.
import type { SiteContent } from './types'

export const pt: SiteContent = {
  common: {
    nav: {
      eloRating: 'Rating ELO',
      sports: 'Esportes',
      support: 'Suporte',
      privacy: 'Privacidade',
      language: 'Idioma',
      home: 'Início',
    },
    sportNames: {
      'table-tennis': 'Tênis de mesa',
      foosball: 'Pebolim',
      darts: 'Dardos',
      pool: 'Sinuca',
    },
    download: {
      heading: 'Baixe o ELO Rankings',
      body: 'Grátis para usar, sem anúncios. Para iPhone e Android.',
      scan: 'Escaneie para baixar',
    },
    learn: {
      heading: 'Saiba mais',
      eloTitle: 'Como funciona o rating ELO',
      eloBody: 'Explicação com gráficos interativos, o K-Factor e uma calculadora que faz a mesma conta do app.',
      sportsHeading: 'ELO Rankings para o seu esporte',
    },
    footer: {
      tagline: 'Quem manda?',
      explore: 'Explorar',
      help: 'Ajuda',
    },
  },

  home: {
    title: 'ELO Rankings: app de ranking para tênis de mesa, sinuca e mais',
    description:
      'Crie um ranking ELO para o clube, o trabalho ou a galera. Registre partidas de tênis de mesa, xadrez, dardos, pebolim e sinuca. Grátis para iPhone e Android.',
    online: 'O placar fica na nuvem. Quando alguém registra uma partida, o ranking é atualizado em tempo real para todos os participantes.',
  },

  elo: {
    meta: {
      title: 'Rating ELO explicado, com calculadora',
      description:
        'O rating ELO mostra o nível de um jogador em relação aos outros. Entenda como os pontos mudam de mãos, o K-Factor e a origem do sistema, e teste a calculadora.',
    },
    headline: { pre: 'Rating ELO', big: 'explicado', post: '' },
    lead: 'O rating ELO, ou simplesmente ELO, é um número que mostra o nível de um jogador em relação aos outros. Ele leva em conta de quem você ganha e para quem você perde, e não só quantas vezes você ganha.',
    toCalculator: 'Ir para a calculadora',
    players: {
      a: 'Emma',
      b: 'Lucas',
      wins: (name) => `${name} vence`,
    },
    tells: {
      h2: 'O que o número diz',
      items: [
        {
          title: 'O seu nível',
          body: 'O ELO mede o nível de jogo de cada um. No topo fica quem se saiu melhor contra os outros do grupo.',
        },
        {
          title: 'Quem é o favorito',
          body: 'A diferença de ELO entre dois jogadores é uma previsão. Com 100 pontos a mais que o adversário, o esperado é que você vença cerca de duas em cada três partidas.',
        },
        {
          title: 'Quem deve se enfrentar',
          body: 'Dois jogadores com ELO parecido fazem uma partida equilibrada. Por isso o ELO também é usado no matchmaking: montar partidas que qualquer um dos dois pode ganhar.',
        },
      ],
      note: 'O número só vale dentro do grupo em que foi calculado. Não dá para comparar 1200 no pingue-pongue do trabalho com 1200 no xadrez.',
    },
    how: {
      h2: 'Como os pontos mudam de mãos',
      body: [
        'Depois de cada partida, o resultado é comparado com a previsão. O vencedor ganha pontos, e o perdedor perde a mesma quantidade. Se o favorito fez o que se esperava, poucos pontos mudam de mãos. Se quem venceu foi o jogador de ELO mais baixo, são muitos.',
        'É assim que o número se corrige sozinho. Se o seu ELO está baixo demais, você vence mais do que o esperado e sobe. Se está alto demais, você perde pontos até ele ficar no lugar certo. Depois de algumas partidas, cada um está mais ou menos onde deveria estar.',
        'Por isso importa de quem você ganha. Uma vitória contra o melhor do grupo rende muitos pontos. Uma vitória contra um iniciante, quase nenhum.',
      ],
    },
    formula: {
      h2: 'A fórmula',
      intro: 'A conta tem duas etapas. Primeiro, o resultado esperado é calculado a partir da diferença de ELO. Depois, o ELO é ajustado de acordo com o que realmente aconteceu.',
      expectedLabel: 'Resultado esperado',
      expected: 'E = 1 / (1 + 10^((ELO do adversário − seu ELO) / 400))',
      newLabel: 'Novo ELO',
      updated: 'novo ELO = ELO antigo + K × (resultado − E)',
      legend: [
        'O resultado vale 1 para vitória, 0,5 para empate e 0 para derrota.',
        'E é um número entre 0 e 1. Se E é 0,64, o esperado é que você fique com 64% dos pontos.',
        'K é o K-Factor. Ele determina quanto uma única partida pode mudar o ELO.',
        '400 é uma escala fixa: com 400 pontos a mais que o adversário, o esperado é que você vença cerca de dez em cada onze partidas.',
      ],
    },
    kFactor: {
      h2: 'O que é o K-Factor?',
      body: [
        'O K-Factor (ou fator K) determina quanto uma única partida pode mudar o ELO. Com K alto, o ELO sobe e desce rápido. Com K baixo, o ranking fica mais estável e precisa de mais partidas para mudar.',
        'O melhor K depende da frequência com que vocês jogam. No xadrez de elite, o K-Factor é 10, por isso o ELO dos melhores muda devagar.',
      ],
      equalLabel: 'Vencer um jogador do mesmo nível rende',
      rows: [
        { name: 'Lento', k: 16, fits: 'Para grupos que jogam muito e querem um ranking estável.' },
        { name: 'Normal', k: 32, fits: 'A escolha mais comum. Serve para a maioria dos grupos.' },
        { name: 'Rápido', k: 64, fits: 'Para grupos que jogam pouco ou querem que cada partida pese.' },
      ],
    },
    calculator: {
      h2: 'Calculadora de ELO',
      intro: 'Digite o ELO de cada jogador, escolha o resultado e o K-Factor e veja o que a partida rende.',
      playerA: 'Jogador A',
      playerB: 'Jogador B',
      rating: 'ELO',
      result: 'Resultado',
      aWins: 'A vence',
      draw: 'Empate',
      bWins: 'B vence',
      kFactor: 'K-Factor',
      kNames: { 16: 'Lento', 32: 'Normal', 64: 'Rápido' },
      winChance: 'Chance de vitória',
      newRating: 'Novo ELO',
      change: 'Variação',
      note: 'A chance de vitória é o resultado esperado da fórmula acima. Em duplas, use a média do ELO de cada time.',
    },
    good: {
      h2: 'Bom saber',
      items: [
        {
          h3: 'ELO inicial',
          body: 'Todos começam com o mesmo número, por exemplo 1000. O número em si não quer dizer nada. O que conta é a distância entre os jogadores. Um jogador novo que joga bem sobe rápido, porque vitórias contra quem tem ELO mais alto rendem muitos pontos.',
        },
        {
          h3: 'Empate',
          body: 'O empate conta como meia vitória para cada um. Se os dois têm o mesmo ELO, nenhum ponto muda de mãos. Se um deles tem ELO mais alto, alguns pontos vão para o outro.',
        },
        {
          h3: 'Duplas',
          body: 'Um jeito comum de calcular duplas é tirar a média do ELO de cada time e colocar as duas médias frente a frente, como se fossem dois jogadores. Os dois jogadores do time recebem a mesma variação, mas cada um continua com seu próprio ELO. Por isso vocês podem trocar de parceiro de uma partida para outra.',
        },
      ],
    },
    history: {
      h2: 'De onde vem o ELO?',
      intro: [
        'ELO não é uma sigla, e sim um sobrenome. Arpad Elo nasceu na Hungria em 1903 e se mudou para os Estados Unidos com os pais quando era criança. Deu aulas de física na Universidade Marquette, em Milwaukee, de 1926 a 1969, e era também um dos enxadristas mais fortes do estado: venceu o campeonato de Wisconsin oito vezes.',
        'A Federação de Xadrez dos Estados Unidos já tinha um sistema de pontos, mas às vezes ele dava números que muita gente considerava enganosos. Elo criou um novo, com base em estatística, em que a diferença entre dois números diz com que frequência se espera que um jogador vença o outro.',
      ],
      duelPhoto: {
        alt: 'Dois enxadristas diante de um tabuleiro, com placas de nome à frente e espectadores ao fundo. Foto em preto e branco de 1960.',
        caption:
          'Bobby Fischer (à esquerda) contra o campeão mundial Mikhail Tal na Olimpíada de Xadrez de Leipzig, em 1960, ano em que a Federação de Xadrez dos Estados Unidos adotou o sistema de Elo.',
      },
      recognized: {
        h3: 'Por que o sistema é tão respeitado?',
        body: [
          'O sistema é simples: uma fórmula só, e dá para calcular uma partida numa calculadora de bolso. Mesmo assim, ele leva em conta quem você enfrenta, diz de antemão como se espera que a partida termine e se corrige sozinho quando um jogador melhora ou piora.',
          'No xadrez, o número virou a própria régua. Os títulos dependem dele: o de Grande Mestre exige, entre outras coisas, um ELO de 2500.',
        ],
      },
      today: {
        h3: 'Muito além do tabuleiro',
        body: [
          'Hoje o mesmo princípio é usado no tênis, no futebol, no basquete, no bilhar, nos jogos de tabuleiro e nos e-sports. O ranking mundial masculino de futebol se baseia no ELO desde 2018, e o feminino faz o mesmo. No tênis de mesa alemão, todos os jogadores ativos têm um número parecido desde 2011.',
          'Na internet, isso virou rotina. Sites de xadrez e muitos jogos online usam variações do sistema no matchmaking: você enfrenta alguém mais ou menos do seu nível.',
        ],
      },
      hallPhoto: {
        alt: 'Um grande salão com longas fileiras de mesas de xadrez e centenas de jogadores.',
        caption: 'Olimpíada de Xadrez de Samarcanda, em 2026. A Federação Internacional de Xadrez usa o sistema de Elo desde 1970.',
      },
      photoBy: 'Foto',
      cropped: 'recortada',
    },
    faq: {
      h2: 'Perguntas frequentes',
      items: [
        {
          q: 'O que é um bom rating ELO?',
          a: 'Depende do grupo. O número só diz alguma coisa em comparação com os outros participantes. Se você está acima do ELO inicial, ganhou mais pontos do que perdeu.',
        },
        {
          q: 'Posso perder pontos mesmo vencendo?',
          a: 'Não. Uma vitória nunca tira pontos. Contra um jogador de ELO muito mais baixo, a vitória pode render só um ponto, ou nenhum quando a variação é arredondada para pontos inteiros.',
        },
        {
          q: 'Todos precisam jogar o mesmo número de partidas?',
          a: 'Não. Os pontos dependem de quem você enfrenta e do resultado, não de quantas partidas você jogou. Por isso o ELO funciona bem em grupos em que uns jogam mais do que outros.',
        },
        {
          q: 'O ELO é igual a uma tabela de classificação comum?',
          a: 'Não. Uma tabela comum conta vitórias. O ELO leva em conta de quem você ganhou, então uma vitória contra o melhor vale muito mais do que uma vitória contra o último do ranking.',
        },
      ],
    },
    app: {
      h2: 'Teste com a sua galera',
      body: 'O app ELO Rankings faz todas essas contas para você. Crie um placar, convide os jogadores com um QR Code e registre partidas em poucos toques. O placar fica na nuvem: quando alguém registra uma partida, o ranking é atualizado em tempo real para todos os participantes.',
      pointsHeading: 'Como o app calcula',
      points: [
        'Todos começam com 1000. Com o Premium, você pode escolher outro número.',
        'Você escolhe o K-Factor de cada placar: Lento, Normal ou Rápido.',
        'A variação é arredondada para pontos inteiros.',
        'Você decide se empates são permitidos.',
        'Duplas são calculadas com a média de cada time.',
        'A calculadora desta página calcula do mesmo jeito.',
      ],
    },
    figures: {
      win: 'Se vencer',
      loss: 'Se perder',
      chance: 'Chance de vitória',
      duel: {
        eyebrow: 'Teste você mesmo',
        prompt: 'Quem vence? Toque em um dos dois.',
        again: 'Toque mais vezes e veja as chances mudarem.',
        kLabel: 'K-Factor 32',
        asExpected: 'Como esperado. Poucos pontos mudam de mãos.',
        upset: 'Deu zebra. Muitos pontos mudam de mãos.',
        even: 'Era uma partida equilibrada. Cerca de metade do K-Factor muda de mãos.',
        reset: 'Recomeçar',
      },
      curve: {
        title: 'Da diferença de ELO à chance de vitória',
        caption: 'A fórmula do resultado esperado em forma de gráfico. Arraste o controle deslizante. Os pontos são calculados com K-Factor 32.',
        slider: 'Diferença de ELO',
        above: 'Você tem {n} pontos a mais que o adversário',
        below: 'Você tem {n} pontos a menos que o adversário',
        equal: 'Vocês têm o mesmo ELO',
      },
      kChart: {
        title: 'As mesmas dez partidas, três valores de K',
        caption:
          'Um jogador começa com 1000 e enfrenta adversários de 1000. Sete vitórias e três derrotas dão três curvas diferentes: quanto maior o K, maiores as oscilações.',
        axis: 'Partida',
        start: 'Início',
      },
      doubles: {
        title: 'Uma partida de duplas na ponta do lápis',
        caption: 'As médias se enfrentam como se fossem dois jogadores. Os dois do time recebem a mesma variação no próprio ELO.',
        teamA: 'Time A',
        teamB: 'Time B',
        average: 'Média',
        aWins: 'Time A vence',
        bWins: 'Time B vence',
      },
      origin: [
        {
          year: '1960',
          text: 'A Federação de Xadrez dos Estados Unidos adota o sistema. Em pouco tempo, ele passa a ser visto como mais justo e mais preciso que o antigo.',
        },
        {
          year: '1970',
          text: 'A Federação Internacional de Xadrez segue o mesmo caminho. Até meados dos anos 1980, é o próprio Elo quem calcula os números.',
        },
        { year: 'Hoje', text: 'O número é usado em esportes e jogos no mundo inteiro, do xadrez e do futebol aos e-sports.' },
      ],
      ladder: {
        title: 'A régua do xadrez',
        caption: 'O ELO exigido para cada título da Federação Internacional de Xadrez e o maior ELO já alcançado.',
        top: 'Maior ELO de todos os tempos: Magnus Carlsen, em 2014 e 2019',
        gm: 'Grande Mestre',
        im: 'Mestre Internacional',
        fm: 'Mestre FIDE',
        cm: 'Candidato a Mestre',
        note: 'Os títulos de Grande Mestre e Mestre Internacional também exigem resultados fortes em torneios.',
      },
    },
  },

  leaderboard: {
    meta: {
      title: 'Criar ranking online com ELO, grátis e sem conta',
      description:
        'Crie um ranking direto no navegador. Adicione jogadores, registre partidas e veja a classificação calculada com ELO. Sem conta, e a lista fica só com você.',
    },
    headline: { pre: 'Crie seu próprio', big: 'ranking', post: '' },
    lead: 'Adicione os jogadores e registre quem venceu. A classificação é calculada com a mesma fórmula ELO do app.',
    navName: 'Criar ranking',
    card: {
      title: 'Crie um ranking no navegador',
      body: 'Sem conta e sem baixar nada. Adicione jogadores, registre partidas e veja a classificação.',
    },
    fromCalculator: 'Quer acompanhar o grupo inteiro? Crie um ranking',
    ui: {
      loading: 'Carregando a lista…',
      unnamed: 'Sem nome',
      emptyTitle: 'Comece uma lista',
      emptyBody: 'Adicione pelo menos dois jogadores para registrar a primeira partida. Todos começam com 1000.',
      editHeading: 'Editar a lista',
      settings: 'Ajustes',
      listName: 'Nome da lista',
      listNamePlaceholder: 'Pingue-pongue do trabalho',
      kFactor: 'K-Factor',
      kNames: { 16: 'Lento', 32: 'Normal', 64: 'Rápido' },
      kHint: 'Vale para as partidas que você registrar a partir de agora. As partidas já registradas mantêm o K-Factor que tinham.',
      allowDraw: 'Permitir empates',
      players: 'Jogadores',
      playerCount: '{count} de {max}',
      addPlaceholder: 'Nome do jogador',
      add: 'Adicionar',
      rename: 'Renomear',
      save: 'Salvar',
      cancel: 'Cancelar',
      remove: 'Remover',
      removeBlocked: 'Tem partidas registradas e não pode ser removido',
      errEmpty: 'Digite um nome.',
      errTooLong: 'O nome pode ter no máximo 30 caracteres.',
      errDuplicate: 'Já existe um jogador com esse nome.',
      errFull: 'A lista comporta até 100 jogadores.',
      newMatch: 'Partida',
      registerMatch: 'Registrar partida',
      playerA: 'Jogador A',
      playerB: 'Jogador B',
      choosePlayer: 'Escolha um jogador',
      result: 'Quem venceu?',
      won: '{name} venceu',
      draw: 'Empate',
      confirmMatch: 'Registrar partida',
      needTwoPlayers: 'Adicione pelo menos dois jogadores para registrar uma partida.',
      pickTwo: 'Escolha dois jogadores e quem venceu para ver a variação antes de confirmar.',
      matchesFull: 'A lista comporta até 2000 partidas.',
      doublesNote: 'Aqui você registra partidas de simples. Para duplas, use o app.',
      standings: 'Classificação',
      colRank: 'Pos.',
      colPlayer: 'Jogador',
      colRating: 'ELO',
      colRecord: 'V-D',
      colRecordDraw: 'V-E-D',
      colLast: 'Última',
      history: 'Histórico de partidas',
      historyShowing: 'Mostrando as últimas {shown} de {total} partidas.',
      beat: '{winner} venceu {loser}',
      drew: '{a} e {b} empataram',
      undo: 'Desfazer última partida',
      noMatches: 'Ainda não há partidas.',
      data: 'Mover ou limpar a lista',
      dataHint: 'A exportação gera um arquivo de dados. Importe o arquivo aqui, no mesmo navegador ou em outro, para ter a lista de volta.',
      exportFile: 'Exportar',
      importFile: 'Importar',
      clear: 'Limpar a lista',
      clearConfirm: 'Excluir todos os jogadores e partidas? Não dá para desfazer.',
      yesClear: 'Sim, limpar a lista',
      importConfirm: 'Substituir a lista atual por “{name}” (jogadores: {players}, partidas: {matches})?',
      yesReplace: 'Sim, substituir',
      importErrors: {
        notJson: 'Não foi possível ler o arquivo. Escolha um arquivo exportado desta página.',
        tooLarge: 'O arquivo é grande demais para ser uma lista desta página.',
        wrongFormat: 'Este arquivo não é uma lista exportada desta página.',
        wrongVersion: 'O arquivo foi criado em outra versão e não pode ser lido aqui.',
        tooMany: 'O arquivo tem mais jogadores ou partidas do que cabem na lista.',
        invalid: 'O arquivo contém dados que não batem e não foi importado.',
      },
    },
    local: {
      h2: 'A lista fica só no seu navegador',
      body: 'Tudo fica salvo neste dispositivo. Nada é enviado para lugar nenhum, e ninguém mais vê a lista. Se você apagar os dados do navegador, ela some. Exporte a lista se quiser guardar uma cópia ou levá-la para outro lugar.',
    },
    app: {
      h2: 'No app, a lista fica na nuvem',
      body: 'Aqui a lista fica presa a um único navegador, e só você registra. No ELO Rankings, o placar fica na nuvem. Cada um tem o placar no próprio celular. Quando alguém registra uma partida, o ranking é atualizado em tempo real para todos.',
      points: [
        'Cada um registra as próprias partidas',
        'Convide os jogadores com um QR Code ou um link',
        'Chat próprio do placar e notificação quando alguém te ultrapassar',
        'Duplas, em que cada jogador tem seu próprio ELO',
        'Você pode entrar em quantos outros placares quiser',
      ],
    },
    faq: {
      h2: 'Perguntas frequentes',
      items: [
        {
          q: 'Onde a lista fica salva?',
          a: 'No seu navegador, no dispositivo que você está usando agora. Ela não é enviada para nós nem para mais ninguém. Por isso você só vê a lista em outro dispositivo depois de exportar e importar.',
        },
        {
          q: 'Posso compartilhar a lista com outras pessoas?',
          a: 'Você pode exportar a lista como arquivo e enviar. Quem recebe importa o arquivo aqui e fica com uma cópia. Depois disso, as cópias ficam independentes. Se várias pessoas vão registrar partidas na mesma lista, o app é a melhor opção.',
        },
        {
          q: 'O cálculo é igual ao do app?',
          a: 'Sim. A mesma fórmula, o mesmo arredondamento e os mesmos três valores de K-Factor. Todos começam com 1000.',
        },
        {
          q: 'Qual é a diferença em relação ao app?',
          a: 'Aqui é uma única lista, apenas de simples, e só você registra. No app, a lista fica na nuvem: cada um tem a lista no próprio celular, e ela é atualizada em tempo real quando alguém registra uma partida. O app também tem convites, chat e duplas.',
        },
      ],
    },
  },

  sports: {
    labels: {
      stepsEyebrow: 'Primeiros passos',
      faqHeading: 'Perguntas frequentes',
      eloLinkTitle: 'Como funciona o rating ELO',
      eloLinkBody: 'Explicação, gráficos e calculadora.',
      otherSports: 'Outros esportes',
      breadcrumbHome: 'Início',
    },
    pages: {
      'table-tennis': {
        meta: {
          title: 'Ranking de tênis de mesa: app para clube e empresa',
          description:
            'Crie um ranking ELO de tênis de mesa para o clube, o trabalho ou a turma do pingue-pongue. Registre partidas em segundos, simples e duplas, e veja quem manda.',
        },
        headline: { pre: 'Ranking de', big: 'tênis de mesa', post: '' },
        lead: 'O ELO Rankings mostra quem é o melhor na mesa. Vocês jogam como sempre e registram o vencedor. O placar fica na nuvem, então o ranking é atualizado em tempo real para todos os participantes.',
        why: {
          h2: 'Por que o ELO combina com o tênis de mesa',
          items: [
            {
              title: 'Muitas partidas curtas',
              body: 'No tênis de mesa, uma noite rende muitos resultados. O ELO aproveita cada um deles, e o ranking logo fica confiável.',
            },
            {
              title: 'Presença irregular não é problema',
              body: 'Uns jogam toda semana, outros uma vez por mês. Os pontos dependem de quem você enfrenta, não de quantas vezes você aparece.',
            },
            {
              title: 'Desafiar compensa',
              body: 'Uma vitória contra alguém acima de você no ranking é a que mais rende. Isso traz mais partidas equilibradas e menos discussão sobre quem é o melhor de verdade.',
            },
          ],
        },
        steps: {
          h2: 'Como começar',
          items: [
            {
              title: 'Crie um placar',
              body: 'Escolha Tênis de mesa e dê um nome ao placar. Você mesmo pode adicionar os jogadores como convidados, sem que eles precisem de conta.',
            },
            {
              title: 'Convide os jogadores',
              body: 'Compartilhe um link ou um QR Code. Você também pode imprimir um pôster QR e pendurar perto da mesa.',
            },
            {
              title: 'Registre as partidas',
              body: 'Escolha os dois jogadores e toque no vencedor. O ranking é atualizado na hora, e todo mundo vê no próprio celular.',
            },
          ],
        },
        sections: [
          {
            h2: 'No clube',
            body: [
              'Com um ranking interno, os treinos ganham um fio condutor. Os jogadores veem quem devem desafiar, e os novos membros logo encontram o seu nível.',
              'Você decide quem pode registrar partidas: todos os membros ou só quem administra o placar. Quando a temporada termina, você anuncia o top 3 no chat e começa de novo.',
            ],
          },
          {
            h2: 'No trabalho',
            body: [
              'Pendure o pôster QR perto da mesa, e os colegas entram sem que ninguém precise cuidar de uma lista. Uma partida no almoço leva cinco minutos, e registrar leva cinco segundos.',
              'Cada placar tem seu próprio chat, e você pode receber uma notificação quando alguém te ultrapassar no ranking.',
            ],
          },
          {
            h2: 'Simples e duplas',
            body: [
              'O app aceita simples e duplas no mesmo placar. Em duplas, as médias de ELO dos dois times se enfrentam, e os dois jogadores de cada time recebem a mesma variação.',
              'Cada jogador tem seu próprio ELO, então vocês podem trocar de parceiro à vontade.',
            ],
          },
        ],
        faq: [
          {
            q: 'O app é pago?',
            a: 'O app é grátis para usar, sem anúncios. Você pode registrar partidas sem limite, ter um placar online próprio e entrar em quantos outros quiser. O Premium é opcional e inclui, entre outras coisas, o gráfico de ELO e estatísticas por adversário.',
          },
          {
            q: 'Todo mundo precisa baixar o app?',
            a: 'Não. Quem administra o placar pode adicionar jogadores como convidados e registrar as partidas por eles. Quem quiser pode assumir o próprio lugar depois e manter o ELO e o histórico.',
          },
          {
            q: 'O app registra sets e pontos?',
            a: 'Não. Vocês registram quem venceu a partida. O ELO só precisa do resultado, e é isso que deixa o registro tão rápido.',
          },
          {
            q: 'Quantos jogadores podem participar?',
            a: 'Em um placar cabe um clube inteiro. A maioria dos grupos tem entre oito e trinta jogadores.',
          },
        ],
      },

      foosball: {
        meta: {
          title: 'Ranking de pebolim: app para o trabalho e o clube',
          description:
            'Crie um ranking ELO de pebolim. Registre partidas em segundos, simples e duplas com troca livre de parceiro, e veja quem é o melhor na mesa.',
        },
        headline: { pre: 'Ranking de', big: 'pebolim', post: '' },
        lead: 'O pebolim (ou totó, dependendo da região) costuma ser jogado dois contra dois, com parceiros diferentes a cada vez. Mesmo assim, o ELO Rankings dá a cada jogador seu próprio ELO. O placar fica na nuvem, então o ranking é atualizado em tempo real para todos os participantes.',
        why: {
          h2: 'Por que o ELO combina com o pebolim',
          items: [
            {
              title: 'Duplas com ELO individual',
              body: 'As médias de ELO dos dois times se enfrentam, e os dois jogadores de cada time recebem a mesma variação. Troquem de parceiro quantas vezes quiserem.',
            },
            {
              title: 'Justo para todos os níveis',
              body: 'Se você vence um time mais forte, ganha muitos pontos. Se vence um mais fraco, ganha poucos. Não compensa escolher partidas fáceis.',
            },
            {
              title: 'Rápido o bastante para o intervalo',
              body: 'Escolha os jogadores e toque no time vencedor. Leva poucos segundos, então ninguém deixa de registrar.',
            },
          ],
        },
        steps: {
          h2: 'Como começar',
          items: [
            { title: 'Crie um placar', body: 'Escolha Pebolim como esporte e ative as duplas. Adicione os jogadores como convidados ou envie convites.' },
            { title: 'Pendure o QR Code', body: 'Imprima o pôster QR e pendure perto da mesa, assim os novos jogadores entram direto.' },
            { title: 'Registre as partidas', body: 'Escolha os quatro jogadores e toque no time que venceu. O ranking é atualizado na hora, e todo mundo vê no próprio celular.' },
          ],
        },
        sections: [
          {
            h2: 'No trabalho',
            body: [
              'Com um ranking, a mesa de pebolim vira mais do que um passatempo. O chat do placar serve para marcar partidas, e você pode receber uma notificação quando alguém te ultrapassar.',
            ],
          },
        ],
        faq: [
          {
            q: 'Dá para jogar simples e duplas?',
            a: 'Sim. Os dois tipos de partida podem ser registrados no mesmo placar, e todas contam para o ELO de cada jogador.',
          },
          {
            q: 'O app registra os gols?',
            a: 'Não. Vocês registram qual time venceu. O ELO só precisa do resultado.',
          },
          {
            q: 'O app é pago?',
            a: 'O app é grátis para usar, sem anúncios. O Premium é opcional e inclui, entre outras coisas, o gráfico de ELO e relatórios.',
          },
        ],
      },

      darts: {
        meta: {
          title: 'Ranking de dardos: app para o clube e a galera',
          description:
            'Crie um ranking ELO de dardos no clube, no bar ou em casa. Registre quem venceu em segundos e acompanhe o ranking ao longo da temporada.',
        },
        headline: { pre: 'Ranking de', big: 'dardos', post: '' },
        lead: 'O ELO Rankings dá à galera dos dardos um ranking compartilhado na nuvem. Vocês jogam como sempre e registram quem venceu, e o ranking é atualizado em tempo real para todos os participantes.',
        why: {
          h2: 'Por que o ELO combina com os dardos',
          items: [
            {
              title: 'O que conta é de quem você ganha',
              body: 'Uma vitória contra o melhor do clube vale mais do que uma vitória contra um iniciante. O ranking mostra o nível de jogo, não só o número de vitórias.',
            },
            {
              title: 'Presença irregular não atrapalha',
              body: 'Nem todo mundo aparece toda noite. O ELO funciona mesmo quando os jogadores têm números diferentes de partidas.',
            },
            {
              title: 'Funciona junto com o contador de pontos',
              body: 'O app não é um contador de pontos de dardos. Usem o que preferirem para a partida em si e registrem só o vencedor no ELO Rankings.',
            },
          ],
        },
        steps: {
          h2: 'Como começar',
          items: [
            { title: 'Crie um placar', body: 'Escolha Dardos e dê um nome ao placar. Adicione os jogadores como convidados ou envie convites.' },
            { title: 'Convide os jogadores', body: 'Compartilhe um link ou um QR Code, ou pendure o pôster QR perto do alvo.' },
            { title: 'Registre as partidas', body: 'Escolha os dois jogadores e toque no vencedor. O ranking é atualizado na hora, e todo mundo vê no próprio celular.' },
          ],
        },
        sections: [
          {
            h2: 'Ao longo da temporada',
            body: [
              'Você pode encerrar a temporada quando quiser, anunciar o top 3 no chat e começar de novo. Com o Premium, você pode salvar um relatório antes, em PDF, texto ou CSV.',
            ],
          },
        ],
        faq: [
          {
            q: 'O app conta os pontos no 501 ou no cricket?',
            a: 'Não. O ELO Rankings registra quem venceu a partida, não os arremessos.',
          },
          {
            q: 'Dá para jogar em duplas?',
            a: 'Sim. As duplas podem ser registradas no mesmo placar, e cada jogador tem seu próprio ELO.',
          },
          {
            q: 'O app é pago?',
            a: 'O app é grátis para usar, sem anúncios. O Premium é opcional.',
          },
        ],
      },

      pool: {
        meta: {
          title: 'Ranking de sinuca e bilhar: app para bar e clube',
          description:
            'Crie um ranking ELO de sinuca no clube, no bar ou no trabalho, para bola 8, bola 9 ou snooker. Registre quem venceu em segundos e veja quem manda na mesa.',
        },
        headline: { pre: 'Ranking de', big: 'sinuca', post: '' },
        lead: 'O ELO Rankings dá à galera da sinuca um ranking compartilhado na nuvem, seja qual for a modalidade: bola 8, bola 9 ou snooker. Quando alguém registra uma partida, o ranking é atualizado em tempo real para todos os participantes.',
        why: {
          h2: 'Por que o ELO combina com a sinuca',
          items: [
            {
              title: 'O que conta é de quem você ganha',
              body: 'Uma vitória contra um jogador de ELO alto rende muitos pontos. Uma vitória contra um de ELO baixo rende poucos.',
            },
            {
              title: 'Serve para qualquer modalidade',
              body: 'O ELO só precisa de um vencedor. Vocês podem ter um placar para cada modalidade ou um só para tudo.',
            },
            {
              title: 'Presença irregular não atrapalha',
              body: 'Uns jogam toda semana, outros quase nunca. Os pontos dependem do adversário, não do número de partidas.',
            },
          ],
        },
        steps: {
          h2: 'Como começar',
          items: [
            { title: 'Crie um placar', body: 'Escolha Sinuca ou Bilhar como esporte e dê um nome ao placar. Adicione os jogadores como convidados ou envie convites.' },
            { title: 'Convide os jogadores', body: 'Compartilhe um link ou um QR Code, ou pendure o pôster QR perto da mesa.' },
            { title: 'Registre as partidas', body: 'Escolha os dois jogadores e toque no vencedor. O ranking é atualizado na hora, e todo mundo vê no próprio celular.' },
          ],
        },
        sections: [
          {
            h2: 'No bar e no clube',
            body: [
              'Cada placar tem seu próprio chat, então fica fácil marcar a próxima partida. Você pode receber uma notificação quando alguém te ultrapassar no ranking.',
            ],
          },
        ],
        faq: [
          {
            q: 'Dá para jogar em duplas?',
            a: 'Sim. As duplas podem ser registradas no mesmo placar, e cada jogador tem seu próprio ELO.',
          },
          {
            q: 'O app registra os pontos de cada partida?',
            a: 'Não. Vocês registram só quem venceu. Se cada registro vale uma partida só ou uma melhor de quantas vocês quiserem, vocês é que decidem.',
          },
          {
            q: 'O app é pago?',
            a: 'O app é grátis para usar, sem anúncios. O Premium é opcional.',
          },
        ],
      },
    },
  },
}

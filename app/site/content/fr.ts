// Fransk speiling av nb.ts (master). Terminologi som i appen (lib/l10n/app_fr.arb) og
// butikkteksten: classement (scoreboard og rangering), match, ELO om selve tallet
// ("ton ELO", "ELO de départ"), facteur K Lent/Normal/Rapide, simple og double,
// match nul, joueur invité, affiche QR, l'app, tu-form (vous om gruppa).
// Søkeordene i titlene: "classement ELO" er det franske navnet på systemet, og
// "ping-pong" er hverdagsordet for tennis de table.
import type { SiteContent } from './types'

// Fransk har mellomrom foran ? ! : ; % og innenfor « ». Her gjøres det om til hardt mellomrom, så
// tegnet aldri havner alene først på en linje. Teksten under skrives med vanlig mellomrom.
const HARD_SPACE = String.fromCharCode(160)

function hardSpaces<T>(value: T): T {
  if (typeof value === 'string') {
    return value
      .replace(/ ([?!:;%»])/g, `${HARD_SPACE}$1`)
      .replace(/« /g, `«${HARD_SPACE}`) as T
  }
  if (typeof value === 'function') {
    const fn = value as unknown as (...args: unknown[]) => unknown
    return ((...args: unknown[]) => hardSpaces(fn(...args))) as unknown as T
  }
  if (Array.isArray(value)) return value.map((v) => hardSpaces(v)) as unknown as T
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, hardSpaces(v)])) as T
  }
  return value
}

const text: SiteContent = {
  common: {
    nav: {
      eloRating: 'Système ELO',
      sports: 'Sports',
      support: 'Support',
      privacy: 'Confidentialité',
      language: 'Langue',
      home: 'Accueil',
    },
    sportNames: {
      'table-tennis': 'Tennis de table',
      foosball: 'Baby-foot',
      darts: 'Fléchettes',
      pool: 'Billard',
    },
    download: {
      heading: 'Télécharger ELO Rankings',
      body: 'Utilisation gratuite, sans pub. Pour iPhone et Android.',
      scan: 'Scanne pour télécharger',
    },
    learn: {
      heading: 'En savoir plus',
      eloTitle: 'Comment fonctionne le classement ELO',
      eloBody: "Une explication avec des graphiques à essayer, le facteur K et un calculateur qui donne les mêmes résultats que l'app.",
      sportsHeading: 'ELO Rankings pour ton sport',
    },
    footer: {
      tagline: 'Règle le débat',
      explore: 'Explorer',
      help: 'Aide',
    },
  },

  home: {
    title: 'ELO Rankings : classement ELO pour ping-pong et fléchettes',
    description:
      'Crée un classement ELO pour ton club, ton bureau ou tes potes. Enregistre les matchs : tennis de table, échecs, fléchettes, baby-foot et billard. Gratuit.',
    online: "Le classement est dans le cloud. Dès que quelqu'un enregistre un match, il se met à jour en direct chez tout le monde.",
  },

  elo: {
    meta: {
      title: 'Classement ELO expliqué, avec calculateur',
      description:
        "Un ELO montre le niveau d'un joueur face aux autres. Découvre comment les points bougent, le rôle du facteur K et l'origine du système. Essaie le calculateur.",
    },
    headline: { pre: 'Le classement ELO', big: 'expliqué', post: '' },
    lead: "Un ELO est un nombre qui montre le niveau d'un joueur par rapport aux autres. Il se calcule d'après les joueurs que tu bats et ceux contre qui tu perds, pas seulement d'après ton nombre de victoires.",
    toCalculator: 'Aller au calculateur',
    players: {
      a: 'Emma',
      b: 'Lucas',
      wins: (name) => `${name} gagne`,
    },
    tells: {
      h2: 'Ce que dit le nombre',
      items: [
        {
          title: 'Ton niveau',
          body: "L'ELO est une mesure de la force de jeu. Tout en haut, on trouve celui qui s'en est le mieux sorti face aux autres joueurs du groupe.",
        },
        {
          title: 'Qui est favori',
          body: "L'écart entre deux ELO est une prévision. Avec 100 points de plus que ton adversaire, tu devrais gagner environ deux matchs sur trois.",
        },
        {
          title: 'Qui devrait jouer contre qui',
          body: "Deux joueurs d'ELO proche donnent un match équilibré. C'est pour ça qu'ELO sert aussi au matchmaking : organiser des matchs qui peuvent basculer d'un côté comme de l'autre.",
        },
      ],
      note: "Le nombre n'a de sens que dans le groupe où il a été calculé. 1200 au ping-pong au bureau et 1200 aux échecs ne se comparent pas.",
    },
    how: {
      h2: 'Comment les points bougent',
      body: [
        "Après chaque match, le résultat est comparé à la prévision. Le gagnant prend des points, et le perdant en perd autant. Si le favori a fait ce qui était attendu, peu de points changent de main. Si c'est le moins bien classé qui gagne, beaucoup de points changent de main.",
        "C'est ainsi que le nombre se corrige tout seul. Si ton ELO est trop bas, tu gagnes plus souvent que prévu et tu grimpes. S'il est trop haut, tu perds des points jusqu'à ce qu'il soit juste. Après quelques matchs, chacun se retrouve à peu près à sa place.",
        "Ce qui compte, c'est donc qui tu bats. Une victoire contre le meilleur du groupe rapporte beaucoup de points, une victoire contre un débutant presque aucun.",
      ],
    },
    formula: {
      h2: 'La formule',
      intro:
        "Le calcul se fait en deux temps. On calcule d'abord le résultat attendu à partir de l'écart d'ELO. Ensuite, l'ELO est ajusté selon ce qui s'est réellement passé.",
      expectedLabel: 'Résultat attendu',
      expected: "E = 1 / (1 + 10^((ELO de l'adversaire − ton ELO) / 400))",
      newLabel: 'Nouvel ELO',
      updated: 'nouvel ELO = ancien ELO + K × (résultat − E)',
      legend: [
        'Le résultat vaut 1 pour une victoire, 0,5 pour un match nul et 0 pour une défaite.',
        'E est un nombre entre 0 et 1. Un E de 0,64 veut dire que tu devrais prendre 64 % des points.',
        "K est le facteur K. Il détermine de combien un seul match peut faire bouger l'ELO.",
        '400 est une échelle fixe : avec 400 points de plus que ton adversaire, tu devrais gagner environ dix matchs sur onze.',
      ],
    },
    kFactor: {
      h2: "Qu'est-ce que le facteur K ?",
      body: [
        "Le facteur K détermine de combien un seul match peut faire bouger l'ELO. Avec un K élevé, ça monte et ça descend vite. Avec un K faible, le classement est plus stable et il faut plus de matchs pour qu'il change.",
        "Le bon K dépend de la fréquence à laquelle vous jouez. Aux échecs de haut niveau, le facteur K est de 10 : l'ELO des meilleurs bouge donc lentement.",
      ],
      equalLabel: 'Une victoire contre un joueur de même niveau rapporte',
      rows: [
        { name: 'Lent', k: 16, fits: 'Pour les groupes qui jouent beaucoup et veulent un classement stable.' },
        { name: 'Normal', k: 32, fits: 'Le choix habituel. Convient à la plupart des groupes.' },
        { name: 'Rapide', k: 64, fits: 'Pour les groupes qui jouent rarement, ou qui veulent que chaque match se fasse sentir.' },
      ],
    },
    calculator: {
      h2: 'Calculateur ELO',
      intro: 'Saisis deux ELO, choisis le résultat et le facteur K, et regarde ce que donne le match.',
      playerA: 'Joueur A',
      playerB: 'Joueur B',
      rating: 'ELO',
      result: 'Résultat',
      aWins: 'A gagne',
      draw: 'Match nul',
      bWins: 'B gagne',
      kFactor: 'Facteur K',
      kNames: { 16: 'Lent', 32: 'Normal', 64: 'Rapide' },
      winChance: 'Chances de victoire',
      newRating: 'Nouvel ELO',
      change: 'Variation',
      note: 'Les chances de victoire correspondent au résultat attendu de la formule ci-dessus. En double, utilise la moyenne des ELO de chaque équipe.',
    },
    good: {
      h2: 'Bon à savoir',
      items: [
        {
          h3: 'ELO de départ',
          body: "Tout le monde commence au même nombre, par exemple 1000. Le nombre en lui-même ne veut rien dire. C'est l'écart entre les joueurs qui compte. Un nouveau joueur qui est fort grimpe vite, car les victoires contre des joueurs mieux classés rapportent beaucoup de points.",
        },
        {
          h3: 'Match nul',
          body: "Un match nul compte comme une demi-victoire pour chacun. Si les deux joueurs ont le même ELO, aucun point ne change de main. Si l'un est mieux classé, quelques points vont à l'autre.",
        },
        {
          h3: 'Double',
          body: "En double, on fait souvent la moyenne des ELO de chaque équipe, et les deux moyennes s'affrontent comme s'il s'agissait de deux joueurs. Les deux joueurs d'une équipe reçoivent la même variation, mais chacun garde son propre ELO. Vous pouvez donc changer de partenaire d'un match à l'autre.",
        },
      ],
    },
    history: {
      h2: "D'où vient ELO ?",
      intro: [
        "ELO n'est pas un sigle, mais un nom de famille. Arpad Elo est né en Hongrie en 1903 et a émigré aux États-Unis avec ses parents quand il était enfant. Il a enseigné la physique à l'université Marquette de Milwaukee de 1926 à 1969, et il était aussi l'un des meilleurs joueurs d'échecs de l'État : il a remporté huit fois le championnat du Wisconsin.",
        "La fédération américaine des échecs avait déjà un système de points, mais il donnait parfois des nombres que beaucoup jugeaient trompeurs. Elo en a construit un nouveau sur des bases statistiques : l'écart entre deux nombres dit à quelle fréquence l'un devrait battre l'autre.",
      ],
      duelPhoto: {
        alt: "Deux joueurs d'échecs devant un échiquier, avec des panneaux à leur nom et des spectateurs derrière eux. Photo en noir et blanc de 1960.",
        caption:
          "Bobby Fischer (à gauche) face au champion du monde Mikhaïl Tal à l'Olympiade d'échecs de Leipzig en 1960, l'année où la fédération américaine des échecs a adopté le système d'Elo.",
      },
      recognized: {
        h3: 'Pourquoi est-il si reconnu ?',
        body: [
          "Le système est simple : une seule formule, et un match se calcule à la calculette. Pourtant, il tient compte de l'adversaire, il annonce à l'avance comment un match devrait se passer, et il se corrige tout seul quand un joueur progresse ou régresse.",
          'Aux échecs, ce nombre est devenu la référence. Les titres en dépendent : le titre de grand maître exige, entre autres, un ELO de 2500.',
        ],
      },
      today: {
        h3: "Bien au-delà de l'échiquier",
        body: [
          "Aujourd'hui, le même principe est utilisé au tennis, au football, au basket, au billard, dans les jeux de société et dans l'e-sport. Le classement mondial masculin de football repose sur ELO depuis 2018, et celui des femmes aussi. En Allemagne, chaque joueur actif de tennis de table a un nombre comparable depuis 2011.",
          "En ligne, c'est devenu le quotidien. Les sites d'échecs et de nombreux jeux en ligne utilisent des variantes du système pour le matchmaking : tu es opposé à quelqu'un d'à peu près ton niveau.",
        ],
      },
      hallPhoto: {
        alt: "Une grande salle avec de longues rangées de tables d'échecs et plusieurs centaines de joueurs.",
        caption:
          "L'Olympiade d'échecs de Samarcande en 2026. La Fédération internationale des échecs utilise le système d'Elo depuis 1970.",
      },
      photoBy: 'Photo',
      cropped: 'recadrée',
    },
    faq: {
      h2: 'Questions fréquentes',
      items: [
        {
          q: "Qu'est-ce qu'un bon ELO ?",
          a: "Ça dépend du groupe. Le nombre n'a de sens que par rapport aux autres joueurs. Si tu es au-dessus de l'ELO de départ, tu as pris plus de points que tu n'en as donné.",
        },
        {
          q: 'Est-ce que je peux perdre des points en gagnant ?',
          a: "Non. Une victoire ne fait jamais perdre de points. Contre un joueur beaucoup moins bien classé, elle peut ne rapporter qu'un point, voire aucun quand la variation est arrondie au point près.",
        },
        {
          q: 'Faut-il que tout le monde joue le même nombre de matchs ?',
          a: "Non. Les points dépendent de l'adversaire et du résultat, pas du nombre de matchs joués. C'est pour ça qu'ELO fonctionne bien dans les groupes où certains jouent plus souvent que d'autres.",
        },
        {
          q: "ELO, est-ce la même chose qu'un classement classique ?",
          a: "Non. Un classement classique compte les victoires. ELO tient compte de l'adversaire battu : une victoire contre le meilleur compte bien plus qu'une victoire contre le moins bien classé.",
        },
      ],
    },
    app: {
      h2: 'Essaie avec ton propre groupe',
      body: "L'app ELO Rankings calcule tout ça pour toi. Crée un classement, invite les joueurs avec un QR code et enregistre les matchs en quelques gestes. Le classement est dans le cloud : dès que quelqu'un enregistre un match, il se met à jour en direct chez tout le monde.",
      pointsHeading: "Comment l'app calcule",
      points: [
        'Tout le monde commence à 1000. Avec Premium, tu peux choisir un autre nombre.',
        'Tu choisis le facteur K pour chaque classement : Lent, Normal ou Rapide.',
        'La variation est arrondie au point près.',
        'Tu décides si les matchs nuls sont autorisés.',
        'En double, on prend la moyenne de chaque équipe.',
        'Le calculateur de cette page calcule de la même façon.',
      ],
    },
    figures: {
      win: 'En cas de victoire',
      loss: 'En cas de défaite',
      chance: 'Chances de victoire',
      duel: {
        eyebrow: 'Essaie toi-même',
        prompt: "Qui gagne ? Appuie sur l'un des deux.",
        again: 'Appuie plusieurs fois et regarde les chances bouger.',
        kLabel: 'Facteur K 32',
        asExpected: 'Résultat attendu. Peu de points changent de main.',
        upset: 'Une surprise. Beaucoup de points changent de main.',
        even: 'Match équilibré au départ. Environ la moitié du facteur K change de main.',
        reset: 'Recommencer',
      },
      curve: {
        title: "De l'écart d'ELO aux chances de victoire",
        caption: 'La formule du résultat attendu, en courbe. Déplace le curseur. Les points sont calculés avec un facteur K de 32.',
        slider: "Écart d'ELO",
        above: 'Tu as {n} points de plus que ton adversaire',
        below: 'Tu as {n} points de moins que ton adversaire',
        equal: 'Vous avez le même ELO',
      },
      kChart: {
        title: 'Les mêmes dix matchs, trois facteurs K',
        caption:
          'Un joueur commence à 1000 et affronte des adversaires à 1000. Sept victoires et trois défaites donnent trois courbes différentes : plus K est élevé, plus les écarts sont grands.',
        axis: 'Match',
        start: 'Départ',
      },
      doubles: {
        title: 'Un match en double, calculé',
        caption:
          "Les moyennes s'affrontent comme s'il s'agissait de deux joueurs. Les deux joueurs d'une équipe reçoivent la même variation sur leur propre ELO.",
        teamA: 'Équipe A',
        teamB: 'Équipe B',
        average: 'Moyenne',
        aWins: "L'équipe A gagne",
        bWins: "L'équipe B gagne",
      },
      origin: [
        {
          year: '1960',
          text: "La fédération américaine des échecs adopte le système. Il est vite considéré comme plus juste et plus précis que l'ancien.",
        },
        {
          year: '1970',
          text: "La Fédération internationale des échecs suit. Jusqu'au milieu des années 1980, Elo calcule lui-même les nombres.",
        },
        {
          year: "Aujourd'hui",
          text: "Le nombre est utilisé dans les sports et les jeux du monde entier, des échecs au football en passant par l'e-sport.",
        },
      ],
      ladder: {
        title: 'La référence aux échecs',
        caption: 'Les ELO exigés pour les titres de la Fédération internationale des échecs, et le plus haut ELO jamais atteint.',
        top: 'Plus haut ELO de tous les temps : Magnus Carlsen, en 2014 et 2019',
        gm: 'Grand maître international',
        im: 'Maître international',
        fm: 'Maître FIDE',
        cm: 'Candidat maître',
        note: 'Les titres de grand maître et de maître international exigent aussi de bons résultats en tournoi.',
      },
    },
  },

  leaderboard: {
    meta: {
      title: 'Créer un classement ELO dans le navigateur',
      description:
        'Crée un classement dans ton navigateur. Ajoute des joueurs, enregistre les matchs et ELO fait le calcul. La liste reste chez toi, avec export et import.',
    },
    headline: { pre: 'Crée ton', big: 'classement', post: '' },
    lead: "Ajoute les joueurs et enregistre qui a gagné. Le classement est calculé avec la même formule ELO que l'app.",
    navName: 'Classement',
    card: {
      title: 'Crée un classement dans ton navigateur',
      body: 'Sans compte et sans téléchargement. Ajoute des joueurs, enregistre les matchs et suis le classement.',
    },
    fromCalculator: 'Tu veux tenir toute une liste ? Crée un classement',
    ui: {
      loading: 'Chargement de la liste…',
      unnamed: 'Sans nom',
      emptyTitle: 'Commencer une liste',
      emptyBody: 'Ajoute au moins deux joueurs, puis enregistre le premier match. Tout le monde commence à 1000.',
      editHeading: 'Modifier la liste',
      settings: 'Paramètres',
      listName: 'Nom de la liste',
      listNamePlaceholder: 'Ping-pong du bureau',
      kFactor: 'Facteur K',
      kNames: { 16: 'Lent', 32: 'Normal', 64: 'Rapide' },
      kHint: "S'applique aux matchs que tu enregistres à partir de maintenant. Les matchs déjà enregistrés gardent leur facteur K.",
      allowDraw: 'Autoriser les matchs nuls',
      players: 'Joueurs',
      playerCount: '{count} sur {max}',
      addPlaceholder: 'Nom du joueur',
      add: 'Ajouter',
      rename: 'Renommer',
      save: 'Enregistrer',
      cancel: 'Annuler',
      remove: 'Retirer',
      removeBlocked: 'Ce joueur a des matchs enregistrés et ne peut pas être retiré.',
      errEmpty: 'Saisis un nom.',
      errTooLong: 'Le nom ne peut pas dépasser 30 caractères.',
      errDuplicate: 'Un joueur porte déjà ce nom.',
      errFull: 'La liste peut contenir 100 joueurs au maximum.',
      newMatch: 'Nouveau match',
      registerMatch: 'Enregistrer un match',
      playerA: 'Joueur A',
      playerB: 'Joueur B',
      choosePlayer: 'Choisir un joueur',
      result: 'Qui a gagné ?',
      won: '{name} a gagné',
      draw: 'Match nul',
      confirmMatch: 'Enregistrer le match',
      needTwoPlayers: 'Ajoute au moins deux joueurs pour enregistrer un match.',
      pickTwo: "Choisis deux joueurs et le gagnant. Tu verras la variation d'ELO avant de confirmer.",
      matchesFull: 'La liste peut contenir 2000 matchs au maximum.',
      doublesNote: "Ici, tu enregistres des matchs en simple. Le double est disponible dans l'app.",
      standings: 'Classement',
      colRank: 'N°',
      colPlayer: 'Joueur',
      colRating: 'ELO',
      colRecord: 'V-D',
      colRecordDraw: 'V-N-D',
      colLast: 'Dernier',
      history: 'Historique des matchs',
      historyShowing: 'Les {shown} derniers matchs sur {total}.',
      beat: '{winner} a battu {loser}',
      drew: '{a} et {b} ont fait match nul',
      undo: 'Annuler le dernier match',
      noMatches: 'Pas encore de matchs.',
      data: 'Déplacer ou vider la liste',
      dataHint: 'L\'export est un fichier de données. Importe-le ici, dans le même navigateur ou dans un autre, pour retrouver la liste.',
      exportFile: 'Exporter',
      importFile: 'Importer',
      clear: 'Vider la liste',
      clearConfirm: 'Supprimer tous les joueurs et tous les matchs ? Cette action est irréversible.',
      yesClear: 'Oui, vider la liste',
      importConfirm: 'Remplacer ta liste actuelle par « {name} » ({players} joueurs, {matches} matchs) ?',
      yesReplace: 'Oui, remplacer',
      importErrors: {
        notJson: "Le fichier n'a pas pu être lu. Choisis un fichier exporté depuis cette page.",
        tooLarge: 'Le fichier est trop gros pour venir de cette page.',
        wrongFormat: "Ce fichier n'est pas une liste exportée depuis cette page.",
        wrongVersion: 'Le fichier vient d\'une autre version et ne peut pas être lu ici.',
        tooMany: 'Le fichier contient plus de joueurs ou de matchs que la liste ne peut en contenir.',
        invalid: "Le fichier contient des données incorrectes et n'a pas été importé.",
      },
    },
    local: {
      h2: "La liste n'existe que dans ton navigateur",
      body: "Tout est enregistré sur cet appareil. Rien n'est envoyé nulle part, et personne d'autre ne voit la liste. Si tu effaces les données du navigateur, elle disparaît. Exporte la liste si tu veux la garder ou la déplacer.",
    },
    app: {
      h2: "Dans l'app, la liste est dans le cloud",
      body: "Ici, la liste est liée à un seul navigateur, et tu es le seul à enregistrer les matchs. Dans ELO Rankings, le classement est dans le cloud. Chacun l'a sur son téléphone, et dès que quelqu'un enregistre un match, il se met à jour en direct chez tout le monde.",
      points: [
        'Chacun enregistre ses matchs',
        'Invite les joueurs avec un QR code ou un lien',
        "Un chat pour la liste, et une notification quand quelqu'un te dépasse",
        'Le double, où chaque joueur a son propre ELO',
        "Tu peux rejoindre autant d'autres classements que tu veux",
      ],
    },
    faq: {
      h2: 'Questions fréquentes',
      items: [
        {
          q: 'Où la liste est-elle enregistrée ?',
          a: "Dans ton navigateur, sur l'appareil que tu utilises maintenant. Elle n'est envoyée ni à nous ni à personne d'autre. C'est pour ça que tu ne la vois pas sur un autre appareil tant que tu ne l'as pas exportée puis importée.",
        },
        {
          q: 'Est-ce que je peux partager la liste ?',
          a: "Tu peux exporter la liste dans un fichier et l'envoyer. La personne qui le reçoit l'importe ici et obtient une copie. Ensuite, les copies sont indépendantes. Si vous êtes plusieurs à tenir la même liste, c'est l'app qu'il vous faut.",
        },
        {
          q: "Le calcul est-il le même que dans l'app ?",
          a: 'Oui. La même formule, le même arrondi et les trois mêmes facteurs K. Tout le monde commence à 1000.',
        },
        {
          q: "Quelle est la différence avec l'app ?",
          a: "Ici, il y a une seule liste, seulement du simple, et tu es le seul à enregistrer les matchs. Dans l'app, la liste est dans le cloud : chacun l'a sur son téléphone, et elle se met à jour en direct quand quelqu'un enregistre un match. L'app a aussi les invitations, le chat et le double.",
        },
      ],
    },
  },

  sports: {
    labels: {
      stepsEyebrow: 'Premiers pas',
      faqHeading: 'Questions fréquentes',
      eloLinkTitle: 'Comment fonctionne le classement ELO',
      eloLinkBody: 'Explication, graphiques et calculateur.',
      otherSports: 'Autres sports',
      breadcrumbHome: 'Accueil',
    },
    pages: {
      'table-tennis': {
        meta: {
          title: 'Classement de ping-pong au club et au bureau',
          description:
            'Crée un classement ELO de tennis de table pour ton club, ton bureau ou tes amis. Enregistre les matchs en quelques secondes, en simple comme en double.',
        },
        headline: { pre: 'Classement de', big: 'tennis de table', post: '' },
        lead: "Avec ELO Rankings, vous savez toujours qui est le meilleur à la table. Vous jouez comme d'habitude et vous enregistrez le gagnant. Le classement est dans le cloud et se met à jour en direct chez tout le monde.",
        why: {
          h2: 'Pourquoi ELO convient au tennis de table',
          items: [
            {
              title: 'Beaucoup de matchs courts',
              body: "Une soirée de tennis de table donne beaucoup de résultats. ELO se sert de chacun d'eux, donc le classement devient vite fiable.",
            },
            {
              title: 'Présence irrégulière, pas de souci',
              body: "Certains jouent chaque semaine, d'autres une fois par mois. Les points dépendent de l'adversaire, pas du nombre de fois où tu viens.",
            },
            {
              title: 'Défier les meilleurs, ça paie',
              body: "Une victoire contre quelqu'un de mieux classé rapporte le plus de points. Résultat : plus de matchs serrés, et moins de discussions pour savoir qui est vraiment le meilleur.",
            },
          ],
        },
        steps: {
          h2: 'Comment démarrer',
          items: [
            {
              title: 'Crée un classement',
              body: "Choisis Tennis de table et donne un nom au classement. Tu peux ajouter les joueurs toi-même comme invités, sans qu'ils aient besoin d'un compte.",
            },
            {
              title: 'Invite les joueurs',
              body: "Partage un lien ou un QR code. Tu peux aussi imprimer une affiche QR et l'accrocher près de la table.",
            },
            {
              title: 'Enregistre les matchs',
              body: 'Choisis les deux joueurs et appuie sur le gagnant. Le classement se met à jour tout de suite, et chacun le voit sur son téléphone.',
            },
          ],
        },
        sections: [
          {
            h2: 'Au club',
            body: [
              "Un classement interne donne un fil conducteur aux soirées d'entraînement. Les joueurs voient qui défier, et les nouveaux membres trouvent vite leur niveau.",
              'Tu décides qui peut enregistrer des matchs : tous les membres, ou seulement ceux qui gèrent le classement. À la fin de la saison, tu annonces le top 3 dans le chat et tu repars de zéro.',
            ],
          },
          {
            h2: 'Au bureau',
            body: [
              "Accroche l'affiche QR près de la table, et les collègues rejoignent le classement sans que personne ait à tenir une liste. Un match de ping-pong à la pause déjeuner prend cinq minutes, et l'enregistrer prend cinq secondes.",
              "Chaque classement a son propre chat, et tu peux recevoir une notification quand quelqu'un te dépasse.",
            ],
          },
          {
            h2: 'Simple et double',
            body: [
              "L'app gère le simple et le double dans le même classement. En double, les moyennes des ELO des deux équipes s'affrontent, et les deux joueurs d'une équipe reçoivent la même variation.",
              'Chaque joueur a son propre ELO, donc vous pouvez changer de partenaire librement.',
            ],
          },
        ],
        faq: [
          {
            q: "Est-ce que c'est payant ?",
            a: "L'app s'utilise gratuitement, sans pub. Tu peux enregistrer autant de matchs que tu veux, avoir un classement en ligne à toi et en rejoindre autant d'autres que tu veux. Premium est facultatif et ajoute entre autres le graphique de ton ELO et les stats contre chaque adversaire.",
          },
          {
            q: "Est-ce que tout le monde doit télécharger l'app ?",
            a: 'Non. La personne qui gère le classement peut ajouter des joueurs comme invités et enregistrer leurs matchs pour eux. Ceux qui le souhaitent peuvent ensuite récupérer leur place et garder leur ELO et leur historique.',
          },
          {
            q: "L'app enregistre-t-elle les sets et les points ?",
            a: "Non. Vous enregistrez qui a gagné le match. ELO n'a besoin que du résultat, et c'est ce qui rend l'enregistrement aussi rapide.",
          },
          {
            q: 'Combien de joueurs peuvent participer ?',
            a: 'Un classement peut accueillir tout un club. La plupart des groupes comptent entre huit et trente joueurs.',
          },
        ],
      },

      foosball: {
        meta: {
          title: 'Classement de baby-foot au bureau et au club',
          description:
            'Crée un classement ELO de baby-foot. Enregistre les matchs en quelques secondes, en simple ou en double, change de partenaire à volonté et vois qui gagne.',
        },
        headline: { pre: 'Classement de', big: 'baby-foot', post: '' },
        lead: 'Le baby-foot se joue surtout à deux contre deux, avec un partenaire différent à chaque fois. ELO Rankings donne quand même à chaque joueur son propre ELO. Le classement est dans le cloud et se met à jour en direct chez tout le monde.',
        why: {
          h2: 'Pourquoi ELO convient au baby-foot',
          items: [
            {
              title: 'Du double avec un ELO par joueur',
              body: "Les moyennes des ELO des deux équipes s'affrontent, et les deux joueurs d'une équipe reçoivent la même variation. Changez de partenaire aussi souvent que vous voulez.",
            },
            {
              title: 'Équitable à tous les niveaux',
              body: 'Si tu bats une équipe plus forte, tu gagnes beaucoup de points. Si tu bats une équipe plus faible, tu en gagnes peu. Ça ne sert à rien de choisir des matchs faciles.',
            },
            {
              title: 'Assez rapide pour la pause',
              body: "Choisis les joueurs et appuie sur l'équipe gagnante. Ça prend quelques secondes, donc on le fait vraiment.",
            },
          ],
        },
        steps: {
          h2: 'Comment démarrer',
          items: [
            { title: 'Crée un classement', body: 'Choisis Baby-foot comme sport et active le double. Ajoute les joueurs comme invités, ou invite-les.' },
            { title: 'Accroche le QR code', body: "Imprime l'affiche QR et accroche-la près du baby-foot, pour que les nouveaux joueurs rejoignent directement le classement." },
            { title: 'Enregistre les matchs', body: "Choisis les quatre joueurs et appuie sur l'équipe qui a gagné. Le classement se met à jour tout de suite, et chacun le voit sur son téléphone." },
          ],
        },
        sections: [
          {
            h2: 'Au bureau',
            body: [
              "Avec un classement, le baby-foot devient plus qu'un passe-temps. Le chat du classement sert à organiser les matchs, et tu peux recevoir une notification quand quelqu'un te dépasse.",
            ],
          },
        ],
        faq: [
          {
            q: 'Peut-on jouer en simple et en double ?',
            a: "Oui. Les deux s'enregistrent dans le même classement, et tous les matchs comptent pour l'ELO de chaque joueur.",
          },
          {
            q: "L'app enregistre-t-elle les buts ?",
            a: "Non. Vous enregistrez quelle équipe a gagné. ELO n'a besoin que du résultat.",
          },
          {
            q: "Est-ce que c'est payant ?",
            a: "L'app s'utilise gratuitement, sans pub. Premium est facultatif et ajoute entre autres le graphique de ton ELO et des rapports.",
          },
        ],
      },

      darts: {
        meta: {
          title: 'Classement de fléchettes entre amis ou en club',
          description:
            'Crée un classement ELO de fléchettes pour ton club, ton bar ou la maison. Enregistre le gagnant en quelques secondes et suis le classement toute la saison.',
        },
        headline: { pre: 'Classement de', big: 'fléchettes', post: '' },
        lead: "Avec ELO Rankings, ton groupe de fléchettes a un classement commun dans le cloud. Vous jouez comme d'habitude, vous enregistrez le gagnant, et le classement se met à jour en direct chez tout le monde.",
        why: {
          h2: 'Pourquoi ELO convient aux fléchettes',
          items: [
            {
              title: "Ce qui compte, c'est qui tu bats",
              body: "Une victoire contre le meilleur du club rapporte plus qu'une victoire contre un débutant. Le classement montre le niveau, pas seulement le nombre de victoires.",
            },
            {
              title: 'Pas besoin que tout le monde soit là',
              body: "Tout le monde ne vient pas chaque soir. ELO fonctionne même si les joueurs n'ont pas joué le même nombre de matchs.",
            },
            {
              title: 'En complément du compteur',
              body: "L'app n'est pas un compteur de fléchettes. Utilisez celui que vous aimez pour la partie, et enregistrez seulement le gagnant dans ELO Rankings.",
            },
          ],
        },
        steps: {
          h2: 'Comment démarrer',
          items: [
            { title: 'Crée un classement', body: 'Choisis Fléchettes et donne un nom au classement. Ajoute les joueurs comme invités, ou invite-les.' },
            { title: 'Invite les joueurs', body: "Partage un lien ou un QR code, ou accroche l'affiche QR près de la cible." },
            { title: 'Enregistre les matchs', body: 'Choisis les deux joueurs et appuie sur le gagnant. Le classement se met à jour tout de suite, et chacun le voit sur son téléphone.' },
          ],
        },
        sections: [
          {
            h2: 'Au fil de la saison',
            body: [
              "Tu peux terminer la saison quand tu veux, annoncer le top 3 dans le chat et repartir de zéro. Avec Premium, tu peux d'abord enregistrer un rapport en PDF, texte ou CSV.",
            ],
          },
        ],
        faq: [
          {
            q: "L'app compte-t-elle les points au 501 ou au cricket ?",
            a: 'Non. ELO Rankings enregistre qui a gagné le match, pas les lancers.',
          },
          {
            q: 'Peut-on jouer en double ?',
            a: "Oui. Le double s'enregistre dans le même classement, et chaque joueur a son propre ELO.",
          },
          {
            q: "Est-ce que c'est payant ?",
            a: "L'app s'utilise gratuitement, sans pub. Premium est facultatif.",
          },
        ],
      },

      pool: {
        meta: {
          title: 'Classement de billard : 8-ball et snooker',
          description:
            'Crée un classement ELO de billard pour ton club, ton bar ou ton bureau. Enregistre le gagnant en quelques secondes et vois qui est le meilleur à la table.',
        },
        headline: { pre: 'Classement de', big: 'billard', post: '' },
        lead: "Avec ELO Rankings, ton groupe de billard a un classement commun dans le cloud, au 8-ball, au 9-ball comme au snooker. Dès que quelqu'un enregistre un match, il se met à jour en direct chez tout le monde.",
        why: {
          h2: 'Pourquoi ELO convient au billard',
          items: [
            {
              title: "Ce qui compte, c'est qui tu bats",
              body: 'Une victoire contre un joueur bien classé rapporte beaucoup de points. Une victoire contre un joueur mal classé en rapporte peu.',
            },
            {
              title: 'Convient à toutes les variantes',
              body: "ELO n'a besoin que d'un gagnant. Vous pouvez avoir un classement par variante, ou un seul pour tout.",
            },
            {
              title: 'Pas besoin que tout le monde soit là',
              body: "Certains jouent chaque semaine, d'autres rarement. Les points dépendent de l'adversaire, pas du nombre de matchs.",
            },
          ],
        },
        steps: {
          h2: 'Comment démarrer',
          items: [
            { title: 'Crée un classement', body: 'Choisis Billard ou Pool comme sport et donne un nom au classement. Ajoute les joueurs comme invités, ou invite-les.' },
            { title: 'Invite les joueurs', body: "Partage un lien ou un QR code, ou accroche l'affiche QR près de la table." },
            { title: 'Enregistre les matchs', body: 'Choisis les deux joueurs et appuie sur le gagnant. Le classement se met à jour tout de suite, et chacun le voit sur son téléphone.' },
          ],
        },
        sections: [
          {
            h2: 'Au bar et au club',
            body: [
              "Chaque classement a son propre chat, donc c'est facile d'organiser le prochain match. Tu peux recevoir une notification quand quelqu'un te dépasse.",
            ],
          },
        ],
        faq: [
          {
            q: 'Peut-on jouer en double ?',
            a: "Oui. Le double s'enregistre dans le même classement, et chaque joueur a son propre ELO.",
          },
          {
            q: "L'app enregistre-t-elle les manches ou les points ?",
            a: "Non. Vous enregistrez qui a gagné le match. Le nombre de manches d'un match, c'est vous qui le décidez.",
          },
          {
            q: "Est-ce que c'est payant ?",
            a: "L'app s'utilise gratuitement, sans pub. Premium est facultatif.",
          },
        ],
      },
    },
  },
}

export const fr: SiteContent = hardSpaces(text)

// Fransk speiling av nb.ts (master). Terminologi som i appen (lib/l10n/app_fr.arb) og
// butikkteksten: classement (scoreboard og rangering), match, ELO om selve tallet
// ("ton ELO", "ELO de départ"), facteur K Lent/Normal/Rapide, simple og double,
// match nul, joueur invité, affiche avec le QR code, l'app, tu-form (vous om gruppa).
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
      eloBody: "Découvre comment se calcule l'ELO, essaie les graphiques toi-même et calcule tes matchs avec le calculateur.",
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
      'Crée un classement ELO pour ton club, ton bureau ou tes potes : tennis de table, échecs, fléchettes, baby-foot et billard. Gratuit sur iPhone et Android.',
    online: "Le classement est dans le cloud. Dès que quelqu'un enregistre un match, il se met à jour en direct pour tout le monde.",
  },

  elo: {
    meta: {
      title: 'Qu\'est-ce que l\'ELO ? Explication et calculateur',
      description:
        "Un ELO montre le niveau d'un joueur face aux autres. Découvre le calcul des points, le rôle du facteur K et l'origine du système. Essaie le calculateur.",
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
          body: "L'écart entre deux ELO permet une prévision. Avec 100 points de plus que ton adversaire, tu devrais gagner environ deux matchs sur trois.",
        },
        {
          title: 'Qui devrait jouer contre qui',
          body: "Entre deux joueurs d'ELO proche, le match est équilibré. C'est pour ça qu'ELO sert aussi au matchmaking : organiser des matchs qui peuvent basculer d'un côté comme de l'autre.",
        },
      ],
      note: "Le nombre n'a de sens que dans le groupe où il a été calculé. 1200 au ping-pong entre collègues et 1200 aux échecs ne se comparent pas.",
    },
    how: {
      h2: 'Comment évolue l\'ELO',
      body: [
        "Après chaque match, le résultat est comparé à la prévision. Le gagnant prend des points, et le perdant en perd autant. Si le favori gagne comme prévu, peu de points changent de main. Si c'est le moins bien classé qui gagne, beaucoup.",
        "C'est ainsi que le nombre se corrige tout seul. Si ton ELO est trop bas, tu gagnes plus souvent que prévu et tu grimpes. S\'il est trop haut, tu perds des points. Plus vous jouez, plus chacun se rapproche de sa vraie place.",
      ],
    },
    formula: {
      h2: 'La formule ELO',
      intro:
        "Le calcul se fait en deux temps. On calcule d'abord le résultat attendu à partir de l'écart d'ELO. Ensuite, l'ELO est ajusté selon le résultat réel du match.",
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
        "Le facteur K détermine de combien un seul match peut faire bouger l'ELO. Avec un K élevé, l\'ELO monte et descend vite. Avec un K faible, le classement est plus stable et il faut plus de matchs pour qu'il change.",
        "Le choix du K dépend de la fréquence à laquelle vous jouez. Aux échecs de haut niveau, le facteur K est de 10 : l'ELO des meilleurs bouge donc lentement.",
      ],
      equalLabel: 'Une victoire contre un joueur de même ELO rapporte',
      rows: [
        { name: 'Lent', k: 16, fits: 'Pour les groupes qui jouent beaucoup et veulent un classement stable.' },
        { name: 'Normal', k: 32, fits: 'Le choix habituel. Convient à la plupart des groupes.' },
        { name: 'Rapide', k: 64, fits: 'Pour les groupes qui jouent rarement, ou qui veulent donner plus de poids à chaque match.' },
      ],
    },
    calculator: {
      h2: 'Calculateur ELO',
      intro: 'Saisis deux ELO, choisis le résultat et le facteur K, et vois comment le match change les ELO.',
      playerA: 'Joueur A',
      playerB: 'Joueur B',
      rating: 'ELO',
      result: 'Résultat',
      aWins: 'A gagne',
      draw: 'Match nul',
      bWins: 'B gagne',
      kFactor: 'Facteur K',
      kNames: { 16: 'Lent', 32: 'Normal', 64: 'Rapide' },
      customK: 'Autre',
      winChance: 'Chances de victoire',
      newRating: 'Nouvel ELO',
      change: 'Variation',
      note: 'Les chances de victoire correspondent au résultat attendu de la formule ci-dessous, un match nul comptant pour une demi-victoire. En double, utilise la moyenne des ELO de chaque équipe.',
    },
    good: {
      h2: 'ELO de départ, match nul et double',
      items: [
        {
          h3: 'ELO de départ',
          body: "Tout le monde part du même nombre, par exemple 1000. Le nombre en lui-même ne veut rien dire. C'est l'écart entre les joueurs qui compte. Un nouveau joueur qui est fort grimpe vite, car les victoires contre des joueurs mieux classés rapportent beaucoup de points.",
        },
        {
          h3: 'Match nul',
          body: "Un match nul compte comme une demi-victoire pour chacun. Si les deux joueurs ont le même ELO, aucun point ne change de main. Si l'un est mieux classé, le moins bien classé gagne quelques points.",
        },
        {
          h3: 'Double',
          body: "En double, on fait souvent la moyenne des ELO de chaque équipe, puis on calcule le match comme si deux joueurs ayant ces ELO s'affrontaient. Les deux joueurs d'une équipe gagnent ou perdent le même nombre de points, mais chacun garde son propre ELO. Vous pouvez donc changer de partenaire d'un match à l'autre.",
        },
      ],
    },
    history: {
      h2: "D'où vient l'ELO ?",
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
          'Aux échecs, ce nombre est devenu la référence. Les titres en dépendent : le titre de grand maître exige, entre autres, un ELO de 2500.',
        ],
      },
      today: {
        h3: "Bien au-delà de l'échiquier",
        body: [
          "Aujourd'hui, le même principe est utilisé au football, au basket, au billard, dans les jeux de société et dans l'e-sport. Le classement mondial masculin de football repose sur ELO depuis 2018, et celui des femmes aussi. En Allemagne, chaque joueur actif de tennis de table a un nombre comparable depuis 2011.",
          "Les sites d'échecs et de nombreux jeux en ligne utilisent des variantes du système pour le matchmaking : tu es opposé à quelqu'un d'à peu près ton niveau.",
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
          a: "Non. Les points dépendent de l'adversaire et du résultat, pas du nombre de matchs joués. C'est pour ça qu'ELO fonctionne bien dans les groupes où certains jouent plus souvent que d\'autres. Mais l\'ELO de quelqu\'un qui a joué peu de matchs est moins sûr.",
        },
        {
          q: "ELO, est-ce la même chose qu'un classement classique ?",
          a: "Non. Dans un classement classique, chaque victoire vaut autant. ELO tient compte de l'adversaire battu : une victoire contre le meilleur compte bien plus qu'une victoire contre le moins bien classé.",
        },
      ],
    },
    app: {
      h2: 'Essaie avec ton propre groupe',
      body: "L'app ELO Rankings calcule tout ça pour toi. Crée un classement, invite les joueurs avec un QR code et enregistre les matchs en quelques gestes. Le classement est dans le cloud : dès que quelqu'un enregistre un match, il se met à jour en direct pour tout le monde.",
      pointsHeading: "Comment l'app calcule",
      points: [
        'Tout le monde commence à 1000. Avec Premium, tu peux choisir un autre nombre.',
        'Tu choisis le facteur K pour chaque classement : Lent, Normal ou Rapide.',
        'La variation est arrondie au point près.',
        'Tu décides si les matchs nuls sont autorisés.',
        'En double, on prend l\'ELO moyen de chaque équipe.',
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
        again: 'Appuie plusieurs fois et regarde les chances évoluer.',
        kLabel: 'Facteur K 32',
        asExpected: 'Résultat attendu. Peu de points changent de main.',
        upset: 'Une surprise. Beaucoup de points changent de main.',
        even: 'Match équilibré au départ. Le gagnant reçoit environ la moitié du facteur K.',
        reset: 'Recommencer',
      },
      curve: {
        title: "De l'écart d'ELO aux chances de victoire",
        caption: 'Déplace le curseur et regarde comment l\'écart d\'ELO change les chances de victoire. Les points sont calculés avec un facteur K de 32.',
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
        title: 'Comment se calcule un match en double',
        caption:
          "Le match est calculé comme si deux joueurs ayant ces moyennes s'affrontaient. Les deux joueurs d'une équipe gagnent ou perdent le même nombre de points.",
        teamA: 'Équipe A',
        teamB: 'Équipe B',
        average: 'Moyenne',
        aWins: "L'équipe A gagne",
        bWins: "L'équipe B gagne",
      },
      origin: [
        {
          year: '1960',
          text: "La fédération américaine des échecs adopte le système. Il remplace l'ancien système de points.",
        },
        {
          year: '1970',
          text: "La Fédération internationale des échecs l'adopte à son tour. Pendant de nombreuses années, Elo calcule lui-même les classements.",
        },
        {
          year: "Aujourd'hui",
          text: "Le système est utilisé dans les sports et les jeux du monde entier, des échecs au football en passant par l'e-sport.",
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
      title: 'Créer un classement ELO gratuit dans le navigateur',
      description:
        'Crée un classement dans ton navigateur. Ajoute des joueurs, enregistre les matchs et ELO fait le calcul. La liste reste sur ton appareil, avec export et import.',
    },
    headline: { pre: 'Crée ton', big: 'classement', post: '' },
    lead: "Ajoute les joueurs et enregistre qui a gagné. Le classement est calculé avec la même formule ELO que l'app.",
    navName: 'Classement',
    card: {
      title: 'Crée un classement dans ton navigateur',
      body: 'Sans compte et sans téléchargement. Ajoute des joueurs, enregistre les matchs et suis le classement.',
    },
    fromCalculator: 'Tu veux suivre tout un groupe ? Crée un classement',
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
      errFull: 'La liste est pleine. Elle peut contenir 100 joueurs.',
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
      matchesFull: 'La liste est pleine. Elle peut contenir 2000 matchs.',
      doublesNote: "Ici, tu enregistres des matchs en simple. Le double est disponible dans l'app.",
      standings: 'Classement',
      colRank: 'N°',
      colPlayer: 'Joueur',
      colRating: 'ELO',
      colRecord: 'V-D',
      colRecordDraw: 'V-N-D',
      colLast: 'Variation',
      history: 'Historique des matchs',
      historyShowing: 'Les {shown} derniers matchs sur {total}.',
      beat: '{winner} a battu {loser}',
      drew: '{a} et {b} ont fait match nul',
      undo: 'Annuler le dernier match',
      noMatches: 'Pas encore de matchs.',
      data: 'Déplacer ou vider la liste',
      dataHint: 'Exporte la liste dans un fichier pour la garder. Importe-le ici, dans le même navigateur ou dans un autre, pour retrouver la liste.',
      exportFile: 'Exporter',
      importFile: 'Importer',
      clear: 'Vider la liste',
      clearConfirm: 'Supprimer tous les joueurs et tous les matchs ? Cette action est irréversible.',
      yesClear: 'Oui, vider la liste',
      importConfirm: 'Remplacer ta liste actuelle par « {name} » ({players} joueurs, {matches} matchs) ?',
      yesReplace: 'Oui, remplacer',
      importErrors: {
        notJson: "Le fichier n'a pas pu être lu. Choisis un fichier exporté depuis cette page.",
        tooLarge: 'Le fichier est trop volumineux pour être importé.',
        wrongFormat: "Ce fichier n'est pas une liste exportée depuis cette page.",
        wrongVersion: 'Le fichier vient d\'une autre version et ne peut pas être lu ici.',
        tooMany: 'Le fichier contient plus de joueurs ou de matchs que la liste ne peut en contenir.',
        invalid: "Le fichier contient des données incorrectes et n'a pas été importé.",
      },
    },
    local: {
      h2: "La liste n'existe que dans ton navigateur",
      body: "Tout est enregistré sur cet appareil. La liste n'est envoyée nulle part, et personne d'autre ne voit la liste. Si tu effaces les données du navigateur, elle disparaît. Exporte la liste si tu veux la garder ou la déplacer.",
    },
    app: {
      h2: "Dans l'app, la liste est dans le cloud",
      body: "Ici, la liste est liée à un seul navigateur, et tu es le seul à enregistrer les matchs. Dans ELO Rankings, le classement est dans le cloud. Chacun l'a sur son téléphone, et dès que quelqu'un enregistre un match, il se met à jour en direct pour tout le monde.",
      points: [
        'Chacun enregistre ses matchs',
        'Invite les joueurs avec un QR code ou un lien',
        "Un chat dédié à la liste, et une notification quand quelqu'un te dépasse",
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
          a: "Tu peux exporter la liste dans un fichier et l'envoyer. La personne qui le reçoit l'importe ici et obtient une copie. Les modifications ne passent pas d\'une copie à l\'autre. Si vous êtes plusieurs à tenir la même liste, c'est l'app qu'il vous faut.",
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
      stepsEyebrow: 'Trois étapes',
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
            'Crée un classement ELO de tennis de table en club, au bureau ou entre amis. Enregistre les matchs en quelques secondes, en simple comme en double.',
        },
        headline: { pre: 'Classement de', big: 'tennis de table', post: '' },
        lead: "Avec ELO Rankings, vous savez toujours qui est le meilleur à la table. Vous jouez comme d'habitude et vous enregistrez le gagnant. Le classement est dans le cloud et se met à jour en direct pour tout le monde.",
        why: {
          h2: 'Pourquoi ELO convient au tennis de table',
          items: [
            {
              title: 'Beaucoup de matchs courts',
              body: "En une soirée de tennis de table, on joue beaucoup de matchs. ELO tient compte de chaque résultat, donc le classement prend vite forme.",
            },
            {
              title: 'Chacun joue à son rythme',
              body: "Certains jouent chaque semaine, d'autres une fois par mois. Les points dépendent de l'adversaire, pas du nombre de fois où tu viens.",
            },
            {
              title: 'Défier les meilleurs, ça paie',
              body: "Une victoire contre quelqu'un de mieux classé rapporte le plus de points, et une défaite contre lui coûte peu.",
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
              body: "Partage un lien ou un QR code. Tu peux aussi imprimer une affiche avec le QR code et l'accrocher près de la table.",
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
              "Avec un classement interne, les joueurs suivent leur propre progression au fil de la saison. Ils voient qui défier, et les nouveaux membres peuvent se situer.",
              'Tu décides qui peut enregistrer des matchs : tous les membres, ou seulement ceux qui gèrent le classement. À la fin de la saison, tu annonces le top 3 dans le chat et tu repars de zéro.',
            ],
          },
          {
            h2: 'Au bureau',
            body: [
              "Accroche l'affiche avec le QR code près de la table, et les collègues rejoignent le classement sans que personne ait à tenir une liste. Un match de ping-pong pendant la pause déjeuner prend cinq minutes, et l'enregistrer prend cinq secondes.",
              "Chaque classement a son propre chat, et tu peux recevoir une notification quand quelqu'un te dépasse.",
            ],
          },
          {
            h2: 'Simple et double',
            body: [
              "L'app gère le simple et le double dans le même classement. En double, le calcul utilise l\'ELO moyen de chaque équipe, et les deux joueurs d\'une équipe gagnent ou perdent le même nombre de points.",
              'Chaque joueur a son propre ELO, donc vous pouvez changer de partenaire librement.',
            ],
          },
        ],
        faq: [
          {
            q: "Est-ce que c'est payant ?",
            a: "L'app s'utilise gratuitement, sans pub. Tu peux enregistrer autant de matchs que tu veux, avoir un classement en ligne à toi et en rejoindre autant d'autres que tu veux. Premium est facultatif et ajoute entre autres le graphique de ton ELO et les statistiques face à chaque adversaire.",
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
        lead: 'Le baby-foot se joue souvent à deux contre deux, en changeant de partenaire d\'un match à l\'autre. ELO Rankings donne quand même à chaque joueur son propre ELO. Le classement est dans le cloud et se met à jour en direct pour tout le monde.',
        why: {
          h2: 'Pourquoi ELO convient au baby-foot',
          items: [
            {
              title: 'Du double avec un ELO par joueur',
              body: "Le calcul utilise l'ELO moyen de chaque équipe, et les deux joueurs d'une équipe gagnent ou perdent le même nombre de points. Changez de partenaire aussi souvent que vous voulez.",
            },
            {
              title: 'Équitable à tous les niveaux',
              body: 'Si tu bats une équipe plus forte, tu gagnes beaucoup de points. Si tu bats une équipe plus faible, tu en gagnes peu. Ça ne sert à rien de choisir des matchs faciles.',
            },
            {
              title: 'Assez rapide pour la pause',
              body: "Choisis les joueurs et appuie sur l'équipe gagnante. Ça prend quelques secondes.",
            },
          ],
        },
        steps: {
          h2: 'Comment démarrer',
          items: [
            { title: 'Crée un classement', body: 'Choisis Baby-foot comme sport et active le double. Ajoute les joueurs comme invités ou envoie-leur une invitation.' },
            { title: 'Accroche le QR code', body: "Imprime l'affiche avec le QR code et accroche-la près du baby-foot, pour que les nouveaux joueurs rejoignent directement le classement." },
            { title: 'Enregistre les matchs', body: "Choisis les quatre joueurs et appuie sur l'équipe qui a gagné. Le classement se met à jour tout de suite, et chacun le voit sur son téléphone." },
          ],
        },
        sections: [
          {
            h2: 'Au bureau',
            body: [
              "Le classement montre qui est en tête, même à ceux qui n'étaient pas là pour le match de midi. Le chat du classement sert à organiser les matchs, et tu peux recevoir une notification quand quelqu'un te dépasse.",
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
            'Crée un classement ELO de fléchettes en club, au bar ou à la maison. Enregistre le gagnant en quelques secondes et suis le classement toute la saison.',
        },
        headline: { pre: 'Classement de', big: 'fléchettes', post: '' },
        lead: "Avec ELO Rankings, ton groupe de fléchettes a un classement commun dans le cloud. Vous jouez comme d'habitude, vous enregistrez le gagnant, et le classement se met à jour en direct pour tout le monde.",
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
              title: 'Gardez votre compteur',
              body: "L'app ne compte pas les points. Pour la partie, utilisez votre compteur habituel, et enregistrez seulement le gagnant dans ELO Rankings.",
            },
          ],
        },
        steps: {
          h2: 'Comment démarrer',
          items: [
            { title: 'Crée un classement', body: 'Choisis Fléchettes et donne un nom au classement. Ajoute les joueurs comme invités ou envoie-leur une invitation.' },
            { title: 'Invite les joueurs', body: "Partage un lien ou un QR code, ou accroche l'affiche avec le QR code près de la cible." },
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
          title: 'Classement de billard : 8-ball, 9-ball et snooker',
          description:
            'Crée un classement ELO de billard en club, au bar ou au bureau. Enregistre le gagnant en quelques secondes et vois qui est le meilleur à la table.',
        },
        headline: { pre: 'Classement de', big: 'billard', post: '' },
        lead: "Avec ELO Rankings, ton groupe de billard a un classement commun dans le cloud, au 8-ball, au 9-ball comme au snooker. Dès que quelqu'un enregistre un match, il se met à jour en direct pour tout le monde.",
        why: {
          h2: 'Pourquoi ELO convient au billard',
          items: [
            {
              title: "Ce qui compte, c'est qui tu bats",
              body: 'Une victoire contre un joueur bien classé rapporte beaucoup de points. Une victoire contre un joueur moins bien classé en rapporte peu.',
            },
            {
              title: 'Convient à toutes les variantes',
              body: "ELO n'a besoin que d'un gagnant. Vous pouvez avoir un classement par variante, ou un seul pour toutes.",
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
            { title: 'Crée un classement', body: 'Choisis Billard ou Pool comme sport et donne un nom au classement. Ajoute les joueurs comme invités ou envoie-leur une invitation.' },
            { title: 'Invite les joueurs', body: "Partage un lien ou un QR code, ou accroche l'affiche avec le QR code près de la table." },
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

// Spansk speiling av nb.ts (master). Terminologi som i appen (lib/l10n/app_es.arb) og
// butikkteksten: clasificación (scoreboard), ranking (rangering og rankingliste), partida
// (kamp), ELO om selve tallet ("tu ELO", "ELO inicial"), K-factor Lento/Normal/Rápido,
// individual og dobles, empate, jugador invitado, póster QR, aviso, tú-form.
// Nøytral spansk for Spania og Latin-Amerika: ingen vosotros- eller ustedes-former (gruppa
// omtales som "tu grupo"), "en tiempo real" for live, "promedio" for snitt, "teléfono".
// Søkeordene i titlene: "ranking", "sistema ELO" og "ping pong" (hverdagsordet for tenis de mesa).
import type { SiteContent } from './types'

export const es: SiteContent = {
  common: {
    nav: {
      eloRating: 'Sistema ELO',
      sports: 'Deportes',
      support: 'Soporte',
      privacy: 'Privacidad',
      language: 'Idioma',
      home: 'Inicio',
    },
    sportNames: {
      'table-tennis': 'Tenis de mesa',
      foosball: 'Fútbol de mesa',
      darts: 'Dardos',
      pool: 'Billar',
    },
    download: {
      heading: 'Descarga ELO Rankings',
      body: 'Gratis y sin anuncios. Para iPhone y Android.',
      scan: 'Escanea para descargar',
    },
    learn: {
      heading: 'Para saber más',
      eloTitle: 'Cómo funciona el sistema ELO',
      eloBody: 'Una explicación con gráficos interactivos, el K-factor y una calculadora que hace las mismas cuentas que la app.',
      sportsHeading: 'ELO Rankings para tu deporte',
    },
    footer: {
      tagline: 'Decide quién manda',
      explore: 'Explorar',
      help: 'Ayuda',
    },
  },

  home: {
    title: 'ELO Rankings: app de ranking para ping pong, dardos y ajedrez',
    description:
      'Un ranking ELO para tu club, tu oficina o tus amigos. Registra partidas de tenis de mesa, ajedrez, dardos, fútbol de mesa y billar. Gratis en iPhone y Android.',
    online: 'La clasificación está en la nube. Cuando alguien registra una partida, se actualiza en tiempo real para todos los que están en ella.',
  },

  elo: {
    meta: {
      title: 'Sistema ELO explicado, con calculadora',
      description:
        'El ELO indica lo bueno que es un jugador frente a los demás. Mira cómo se mueven los puntos, qué hace el K-factor y de dónde viene el sistema. Con calculadora.',
    },
    headline: { pre: 'El sistema ELO', big: 'explicado', post: '' },
    lead: 'La puntuación ELO es un número que indica lo bueno que es un jugador en comparación con los demás. Depende de a quién le ganas y contra quién pierdes, no solo de cuántas veces ganas.',
    toCalculator: 'Ir a la calculadora',
    players: {
      a: 'Emma',
      b: 'Lucas',
      wins: (name) => `Gana ${name}`,
    },
    tells: {
      h2: 'Qué dice el número',
      items: [
        {
          title: 'Lo bueno que eres',
          body: 'El ELO mide el nivel de juego. En lo más alto está quien tiene mejores resultados contra los demás del grupo.',
        },
        {
          title: 'Quién es el favorito',
          body: 'La diferencia de ELO entre dos jugadores es un pronóstico. Con 100 puntos más que tu rival, deberías ganar unas dos de cada tres partidas.',
        },
        {
          title: 'Quiénes deberían enfrentarse',
          body: 'Si dos jugadores tienen un ELO parecido, la partida será equilibrada. Por eso el ELO también se usa para emparejar jugadores (matchmaking): organizar partidas que puede ganar cualquiera de los dos.',
        },
      ],
      note: 'El número solo vale dentro del grupo en el que se calculó. Un 1200 en el ping pong del trabajo y un 1200 en ajedrez no se pueden comparar.',
    },
    how: {
      h2: 'Cómo se mueven los puntos',
      body: [
        'Después de cada partida, el resultado se compara con el pronóstico. El ganador suma puntos y el perdedor pierde los mismos. Si el favorito hace lo que se esperaba, se mueven pocos puntos. Si gana el que tenía menos ELO, se mueven muchos.',
        'Así el número se corrige solo. Si tu ELO es demasiado bajo, ganas más veces de lo esperado y subes. Si es demasiado alto, pierdes puntos hasta que se ajusta. Tras unas cuantas partidas, cada uno queda más o menos donde le corresponde.',
        'Por eso importa a quién le ganas. Una victoria contra el mejor del grupo da muchos puntos; una contra un principiante, casi ninguno.',
      ],
    },
    formula: {
      h2: 'La fórmula del ELO',
      intro: 'El cálculo tiene dos pasos. Primero se obtiene el resultado esperado a partir de la diferencia de ELO. Después, el ELO se ajusta según lo que pasó en realidad.',
      expectedLabel: 'Resultado esperado',
      expected: 'E = 1 / (1 + 10^((ELO del rival − tu ELO) / 400))',
      newLabel: 'Nuevo ELO',
      updated: 'nuevo ELO = ELO anterior + K × (resultado − E)',
      legend: [
        'El resultado vale 1 si ganas, 0,5 si empatas y 0 si pierdes.',
        'E es un número entre 0 y 1. Si E es 0,64, se espera que te lleves el 64 por ciento de los puntos.',
        'K es el K-factor. Decide cuántos puntos puede mover una sola partida.',
        '400 es una escala fija: con 400 puntos más que tu rival, deberías ganar unas diez de cada once partidas.',
      ],
    },
    kFactor: {
      h2: '¿Qué es el K-factor?',
      body: [
        'El K-factor (también llamado factor K) decide cuánto puede cambiar el ELO en una sola partida. Con un K alto, se sube y se baja rápido. Con un K bajo, el ranking es más estable y hacen falta más partidas para que cambie.',
        'Qué K conviene depende de cuánto juegue tu grupo. En el ajedrez de élite el K-factor es 10, así que el ELO de los mejores se mueve despacio.',
      ],
      equalLabel: 'Ganarle a alguien con tu mismo ELO da',
      rows: [
        { name: 'Lento', k: 16, fits: 'Para grupos que juegan mucho y quieren un ranking estable.' },
        { name: 'Normal', k: 32, fits: 'La opción habitual. Va bien para la mayoría.' },
        { name: 'Rápido', k: 64, fits: 'Para grupos que juegan poco, o que quieren que cada partida se note.' },
      ],
    },
    calculator: {
      h2: 'Calculadora ELO',
      intro: 'Escribe el ELO de los dos jugadores, elige el resultado y el K-factor, y mira cómo queda cada uno.',
      playerA: 'Jugador A',
      playerB: 'Jugador B',
      rating: 'ELO',
      result: 'Resultado',
      aWins: 'Gana A',
      draw: 'Empate',
      bWins: 'Gana B',
      kFactor: 'K-factor',
      kNames: { 16: 'Lento', 32: 'Normal', 64: 'Rápido' },
      winChance: 'Probabilidad de ganar',
      newRating: 'Nuevo ELO',
      change: 'Variación',
      note: 'La probabilidad de ganar es el resultado esperado de la fórmula de arriba. En dobles, usa el promedio del ELO de cada equipo.',
    },
    good: {
      h2: 'Conviene saber',
      items: [
        {
          h3: 'ELO inicial',
          body: 'Todos empiezan con el mismo número, por ejemplo 1000. El número en sí no significa nada. Lo que cuenta es la distancia entre los jugadores. Un jugador nuevo que es bueno sube rápido, porque ganarles a quienes tienen más ELO da muchos puntos.',
        },
        {
          h3: 'Empates',
          body: 'Un empate cuenta como media victoria para los dos. Si tienen el mismo ELO, no se mueve ningún punto. Si uno tiene más, unos pocos puntos pasan al otro.',
        },
        {
          h3: 'Dobles',
          body: 'Una forma habitual de calcular los dobles es tomar el promedio del ELO de cada equipo y enfrentar los dos promedios como si fueran dos jugadores. Los dos del equipo suben o bajan lo mismo, pero cada uno conserva su propio ELO. Por eso se puede cambiar de pareja de una partida a otra.',
        },
      ],
    },
    history: {
      h2: '¿De dónde viene el ELO?',
      intro: [
        'ELO no es una sigla, sino un apellido. Arpad Elo nació en Hungría en 1903 y de niño emigró a Estados Unidos con sus padres. Fue profesor de física en la Universidad Marquette, en Milwaukee, de 1926 a 1969, y al mismo tiempo uno de los ajedrecistas más fuertes del estado: ganó ocho veces el campeonato de Wisconsin.',
        'La federación de ajedrez de Estados Unidos ya tenía un sistema de puntos, pero a veces daba números que muchos consideraban engañosos. Elo creó uno nuevo basado en la estadística, en el que la diferencia entre dos números indica con qué frecuencia se espera que un jugador venza al otro.',
      ],
      duelPhoto: {
        alt: 'Dos ajedrecistas ante un tablero, con letreros con sus nombres delante y espectadores detrás. Foto en blanco y negro de 1960.',
        caption:
          'Bobby Fischer (a la izquierda) contra el campeón del mundo Mijaíl Tal en la Olimpiada de Ajedrez de Leipzig, en 1960, el año en que la federación de ajedrez de Estados Unidos adoptó el sistema de Elo.',
      },
      recognized: {
        h3: '¿Por qué tiene tanto prestigio?',
        body: [
          'El sistema es sencillo: una sola fórmula, y una partida se puede calcular con una calculadora de bolsillo. Aun así, tiene en cuenta contra quién juegas, dice de antemano cómo se espera que vaya una partida y se corrige solo cuando un jugador mejora o empeora.',
          'En el ajedrez, el número se ha convertido en la vara de medir. Los títulos dependen de él: el de gran maestro exige, entre otras cosas, un ELO de 2500.',
        ],
      },
      today: {
        h3: 'Mucho más allá del tablero',
        body: [
          'Hoy se usa el mismo principio en tenis, fútbol, baloncesto, billar, juegos de mesa y esports. El ranking mundial de fútbol masculino se basa en el ELO desde 2018, y el femenino también. En el tenis de mesa alemán, todos los jugadores activos tienen un número parecido desde 2011.',
          'En internet, esto es el pan de cada día. Los sitios de ajedrez y muchos juegos en línea usan variantes del sistema para el matchmaking: te emparejan con alguien de un nivel parecido al tuyo.',
        ],
      },
      hallPhoto: {
        alt: 'Una gran sala con largas filas de mesas de ajedrez y varios cientos de jugadores.',
        caption: 'La Olimpiada de Ajedrez de Samarcanda, en 2026. La Federación Internacional de Ajedrez usa el sistema de Elo desde 1970.',
      },
      photoBy: 'Foto',
      cropped: 'recortada',
    },
    faq: {
      h2: 'Preguntas frecuentes',
      items: [
        {
          q: '¿Cuál es un buen ELO?',
          a: 'Depende del grupo. El número solo dice algo en comparación con los demás que juegan. Si estás por encima del ELO inicial, has ganado más puntos de los que has perdido.',
        },
        {
          q: '¿Puedo perder puntos si gano?',
          a: 'No. Una victoria nunca resta. Contra un jugador con mucho menos ELO, la victoria puede dar solo un punto, o ninguno cuando la variación se redondea a puntos enteros.',
        },
        {
          q: '¿Todos tienen que jugar el mismo número de partidas?',
          a: 'No. Los puntos dependen de contra quién juegas y de cómo te va, no de cuántas partidas llevas jugadas. Por eso el ELO funciona bien en grupos donde unos juegan más que otros.',
        },
        {
          q: '¿El ELO es lo mismo que la tabla de una liga?',
          a: 'No. La tabla de una liga cuenta victorias. El ELO tiene en cuenta a quién le ganaste, así que una victoria contra el mejor vale mucho más que una contra el último.',
        },
      ],
    },
    app: {
      h2: 'Pruébalo con tu gente',
      body: 'La app ELO Rankings calcula todo esto por ti. Crea una clasificación, invita a los jugadores con un código QR y registra partidas en pocos toques. La clasificación está en la nube: cuando alguien registra una partida, se actualiza en tiempo real para todos los que están en ella.',
      pointsHeading: 'Así calcula la app',
      points: [
        'Todos empiezan en 1000. Con Premium puedes elegir otro número.',
        'Eliges el K-factor de cada clasificación: Lento, Normal o Rápido.',
        'La variación se redondea a puntos enteros.',
        'Tú decides si se permiten los empates.',
        'Los dobles se calculan con el promedio de cada equipo.',
        'La calculadora de esta página hace las cuentas de la misma manera.',
      ],
    },
    figures: {
      win: 'Si ganas',
      loss: 'Si pierdes',
      chance: 'Probabilidad de ganar',
      duel: {
        eyebrow: 'Haz la prueba',
        prompt: '¿Quién gana? Toca a uno de los dos.',
        again: 'Toca varias veces y mira cómo cambian las probabilidades.',
        kLabel: 'K-factor 32',
        asExpected: 'Lo esperado. Se mueven pocos puntos.',
        upset: 'Una sorpresa. Se mueven muchos puntos.',
        even: 'Pronóstico equilibrado. Se mueve cerca de la mitad del K-factor.',
        reset: 'Reiniciar',
      },
      curve: {
        title: 'De la diferencia de ELO a la probabilidad de ganar',
        caption: 'La fórmula del resultado esperado, en un gráfico. Arrastra el control deslizante. Los puntos están calculados con un K-factor de 32.',
        slider: 'Diferencia de ELO',
        above: 'Tienes {n} puntos más que tu rival',
        below: 'Tienes {n} puntos menos que tu rival',
        equal: 'Tienes el mismo ELO que tu rival',
      },
      kChart: {
        title: 'Las mismas diez partidas con tres K distintos',
        caption:
          'Un jugador empieza en 1000 y juega contra rivales de 1000. Siete victorias y tres derrotas dan tres curvas distintas: cuanto más alto es K, más grandes son los altibajos.',
        axis: 'Partida',
        start: 'Inicio',
      },
      doubles: {
        title: 'Cómo se calcula una partida de dobles',
        caption: 'Los promedios se enfrentan como si fueran dos jugadores. Los dos del equipo suben o bajan lo mismo, cada uno en su propio ELO.',
        teamA: 'Equipo A',
        teamB: 'Equipo B',
        average: 'Promedio',
        aWins: 'Gana el equipo A',
        bWins: 'Gana el equipo B',
      },
      origin: [
        {
          year: '1960',
          text: 'La federación de ajedrez de Estados Unidos adopta el sistema. Pronto se considera más justo y más preciso que el anterior.',
        },
        {
          year: '1970',
          text: 'La Federación Internacional de Ajedrez hace lo mismo. Hasta mediados de los años ochenta, Elo calcula los números él mismo.',
        },
        { year: 'Hoy', text: 'El número se usa en deportes y juegos de todo el mundo, del ajedrez y el fútbol a los esports.' },
      ],
      ladder: {
        title: 'La vara de medir del ajedrez',
        caption: 'El ELO que exige la Federación Internacional de Ajedrez para cada título, y el más alto que se ha alcanzado.',
        top: 'El ELO más alto de la historia: Magnus Carlsen, en 2014 y 2019',
        gm: 'Gran maestro',
        im: 'Maestro internacional',
        fm: 'Maestro FIDE',
        cm: 'Candidato a maestro',
        note: 'Los títulos de gran maestro y maestro internacional exigen además buenos resultados en torneos.',
      },
    },
  },

  leaderboard: {
    meta: {
      title: 'Crear un ranking ELO gratis en el navegador',
      description:
        'Crea un ranking en el navegador. Añade jugadores, registra partidas y mira la clasificación calculada con ELO. Sin cuenta: la lista se queda en tu dispositivo.',
    },
    headline: { pre: 'Crea tu propio', big: 'ranking', post: '' },
    lead: 'Añade a los jugadores y registra quién ganó. La clasificación se calcula con la misma fórmula ELO que usa la app.',
    navName: 'Crear ranking',
    card: {
      title: 'Crea un ranking en el navegador',
      body: 'Sin cuenta y sin descargar nada. Añade jugadores, registra partidas y mira la clasificación.',
    },
    fromCalculator: '¿Quieres llevar una lista completa? Crea un ranking',
    ui: {
      loading: 'Cargando la lista…',
      unnamed: 'Sin nombre',
      emptyTitle: 'Empieza una lista',
      emptyBody: 'Añade al menos dos jugadores y podrás registrar la primera partida. Todos empiezan en 1000.',
      editHeading: 'Editar la lista',
      settings: 'Ajustes',
      listName: 'Nombre de la lista',
      listNamePlaceholder: 'Ping pong en el trabajo',
      kFactor: 'K-factor',
      kNames: { 16: 'Lento', 32: 'Normal', 64: 'Rápido' },
      kHint: 'Se aplica a las partidas que registres a partir de ahora. Las ya registradas conservan su K-factor.',
      allowDraw: 'Permitir empates',
      players: 'Jugadores',
      playerCount: '{count} de {max}',
      addPlaceholder: 'Nombre del jugador',
      add: 'Añadir',
      rename: 'Cambiar nombre',
      save: 'Guardar',
      cancel: 'Cancelar',
      remove: 'Quitar',
      removeBlocked: 'Tiene partidas y no se puede quitar',
      errEmpty: 'Escribe un nombre.',
      errTooLong: 'El nombre puede tener 30 caracteres como máximo.',
      errDuplicate: 'Ya hay un jugador con ese nombre.',
      errFull: 'En la lista caben 100 jugadores.',
      newMatch: 'Nueva partida',
      registerMatch: 'Registrar partida',
      playerA: 'Jugador A',
      playerB: 'Jugador B',
      choosePlayer: 'Elige un jugador',
      result: '¿Quién ganó?',
      won: 'Ganó {name}',
      draw: 'Empate',
      confirmMatch: 'Registrar partida',
      needTwoPlayers: 'Añade al menos dos jugadores para registrar una partida.',
      pickTwo: 'Elige dos jugadores y quién ganó, y verás cuánto sube y baja cada uno antes de confirmar.',
      matchesFull: 'En la lista caben 2000 partidas.',
      doublesNote: 'Aquí registras partidas individuales. Los dobles están en la app.',
      standings: 'Clasificación',
      colRank: 'Pos.',
      colPlayer: 'Jugador',
      colRating: 'ELO',
      colRecord: 'V-D',
      colRecordDraw: 'V-E-D',
      colLast: 'Última',
      history: 'Historial de partidas',
      historyShowing: 'Se muestran las últimas {shown} de {total} partidas.',
      beat: '{winner} venció a {loser}',
      drew: '{a} y {b} empataron',
      undo: 'Deshacer última partida',
      noMatches: 'Aún no hay partidas.',
      data: 'Mover o vaciar la lista',
      dataHint: 'La exportación es un archivo de datos. Impórtalo aquí, en este navegador o en otro, para recuperar la lista.',
      exportFile: 'Exportar',
      importFile: 'Importar',
      clear: 'Vaciar la lista',
      clearConfirm: '¿Eliminar todos los jugadores y partidas? Esto no se puede deshacer.',
      yesClear: 'Sí, vaciar la lista',
      importConfirm: '¿Reemplazar tu lista actual por «{name}» (jugadores: {players}, partidas: {matches})?',
      yesReplace: 'Sí, reemplazar',
      importErrors: {
        notJson: 'No se pudo leer el archivo. Elige un archivo exportado desde aquí.',
        tooLarge: 'El archivo es demasiado grande para ser una lista exportada desde aquí.',
        wrongFormat: 'Este archivo no es una lista exportada desde aquí.',
        wrongVersion: 'El archivo se creó con otra versión y no se puede leer aquí.',
        tooMany: 'El archivo tiene más jugadores o partidas de los que caben en la lista.',
        invalid: 'El archivo contiene datos incorrectos y no se importó.',
      },
    },
    local: {
      h2: 'La lista solo está en tu navegador',
      body: 'Todo se guarda en este dispositivo. No se envía nada a ninguna parte, y nadie más ve la lista. Si borras los datos del navegador, desaparece. Exporta la lista si quieres conservarla o moverla.',
    },
    app: {
      h2: 'En la app, la lista está en la nube',
      body: 'Aquí la lista está atada a un solo navegador, y solo registras tú. En ELO Rankings, la clasificación está en la nube. Cada uno la tiene en su teléfono y, cuando alguien registra una partida, se actualiza en tiempo real para todos.',
      points: [
        'Cada uno registra sus propias partidas',
        'Invita a los jugadores con un código QR o un enlace',
        'Un chat propio para la clasificación, y un aviso cuando alguien te supere',
        'Dobles, donde cada jugador tiene su propio ELO',
        'Puedes unirte a tantas otras clasificaciones como quieras',
      ],
    },
    faq: {
      h2: 'Preguntas frecuentes',
      items: [
        {
          q: '¿Dónde se guarda la lista?',
          a: 'En tu navegador, en el dispositivo que estás usando ahora. No se envía ni a nosotros ni a nadie más. Por eso no la verás en otro dispositivo hasta que la exportes y la importes.',
        },
        {
          q: '¿Puedo compartir la lista con otras personas?',
          a: 'Puedes exportar la lista como archivo y enviarlo. Quien lo reciba lo importa aquí y obtiene una copia. Después, las copias no están conectadas. Si varias personas van a llevar la misma lista, lo que conviene es la app.',
        },
        {
          q: '¿Calcula igual que la app?',
          a: 'Sí. La misma fórmula, el mismo redondeo y las mismas tres opciones de K-factor. Todos empiezan en 1000.',
        },
        {
          q: '¿En qué se diferencia de la app?',
          a: 'Aquí hay una sola lista, solo partidas individuales, y solo registras tú. En la app, la lista está en la nube: cada uno la tiene en su teléfono y se actualiza en tiempo real cuando alguien registra una partida. La app también tiene invitaciones, chat y dobles.',
        },
      ],
    },
  },

  sports: {
    labels: {
      stepsEyebrow: 'Primeros pasos',
      faqHeading: 'Preguntas frecuentes',
      eloLinkTitle: 'Cómo funciona el sistema ELO',
      eloLinkBody: 'Explicación, gráficos y calculadora.',
      otherSports: 'Otros deportes',
      breadcrumbHome: 'Inicio',
    },
    pages: {
      'table-tennis': {
        meta: {
          title: 'Ranking de ping pong: app para clubes y oficinas',
          description:
            'Crea un ranking ELO de tenis de mesa para tu club, tu oficina o tus amigos. Registra partidas en segundos, en individual y dobles, y mira quién es el mejor.',
        },
        headline: { pre: 'Ranking de', big: 'ping pong', post: '' },
        lead: 'ELO Rankings lleva la cuenta de quién es el mejor en la mesa. Juegas como siempre y registras al ganador. La clasificación está en la nube, así que se actualiza en tiempo real para todos los que están en ella.',
        why: {
          h2: 'Por qué el ELO encaja con el tenis de mesa',
          items: [
            {
              title: 'Muchas partidas cortas',
              body: 'En una sola tarde de tenis de mesa salen muchos resultados. El ELO usa cada uno de ellos, así que el ranking se vuelve fiable enseguida.',
            },
            {
              title: 'No todos tienen que jugar lo mismo',
              body: 'Unos juegan cada semana, otros una vez al mes. Los puntos dependen de contra quién juegas, no de cuántas veces vas.',
            },
            {
              title: 'Vale la pena retar a los de arriba',
              body: 'Ganarle a alguien que está más arriba es lo que más puntos da. Así hay más partidas equilibradas y menos discusiones sobre quién es el mejor de verdad.',
            },
          ],
        },
        steps: {
          h2: 'Cómo empezar',
          items: [
            {
              title: 'Crea una clasificación',
              body: 'Elige Tenis de mesa y ponle un nombre. Puedes añadir tú a los jugadores como invitados, sin que necesiten cuenta.',
            },
            {
              title: 'Invita a los jugadores',
              body: 'Comparte un enlace o un código QR. También puedes imprimir un póster QR y colgarlo junto a la mesa.',
            },
            {
              title: 'Registra partidas',
              body: 'Elige a los dos jugadores y toca al ganador. La clasificación se actualiza al momento, y todos la ven en su teléfono.',
            },
          ],
        },
        sections: [
          {
            h2: 'En el club',
            body: [
              'Un ranking interno les da un hilo conductor a los entrenamientos. Los jugadores ven a quién les conviene retar, y los nuevos miembros encuentran pronto su nivel.',
              'Tú decides quién puede registrar partidas: todos los miembros o solo quienes administran la clasificación. Cuando termina la temporada, anuncias el top 3 en el chat y empiezas una nueva.',
            ],
          },
          {
            h2: 'En la oficina',
            body: [
              'Cuelga el póster QR junto a la mesa y tus compañeros entran sin que nadie tenga que administrar una lista. Una partida a la hora del almuerzo dura cinco minutos, y registrarla, cinco segundos.',
              'Cada clasificación tiene su propio chat, y puedes recibir un aviso cuando alguien te supere.',
            ],
          },
          {
            h2: 'Individual y dobles',
            body: [
              'La app admite individual y dobles en la misma clasificación. En dobles se enfrentan los promedios de ELO de cada equipo, y los dos del equipo suben o bajan lo mismo.',
              'Cada jugador tiene su propio ELO, así que puedes cambiar de pareja cuando quieras.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Es gratis?',
            a: 'La app es gratis y sin anuncios. Puedes registrar todas las partidas que quieras, tener una clasificación en línea propia y unirte a tantas otras como quieras. Premium es opcional y añade, entre otras cosas, el gráfico de tu ELO y estadísticas por oponente.',
          },
          {
            q: '¿Todos tienen que descargar la app?',
            a: 'No. Quien administra la clasificación puede añadir jugadores como invitados y registrar las partidas por ellos. Quien quiera puede reclamar su lugar más adelante y conservar su ELO y su historial.',
          },
          {
            q: '¿La app registra los sets y los puntos?',
            a: 'No. Registras quién ganó la partida. El ELO solo necesita el resultado, y por eso registrar es tan rápido.',
          },
          {
            q: '¿Cuántos jugadores pueden participar?',
            a: 'En una clasificación cabe un club entero. La mayoría de los grupos tienen entre ocho y treinta jugadores.',
          },
        ],
      },

      foosball: {
        meta: {
          title: 'Ranking de fútbol de mesa: app para tu oficina',
          description:
            'Crea un ranking ELO de fútbol de mesa (futbolín, metegol o futbolito). Registra partidas en segundos, en individual o dobles, y cambia de pareja cuando quieras.',
        },
        headline: { pre: 'Ranking de', big: 'fútbol de mesa', post: '' },
        lead: 'El fútbol de mesa (futbolín, metegol o futbolito, según el país) se juega sobre todo dos contra dos, y con pareja distinta cada vez. Aun así, ELO Rankings le da a cada jugador su propio ELO. La clasificación está en la nube, así que se actualiza en tiempo real para todos los que están en ella.',
        why: {
          h2: 'Por qué el ELO encaja con el fútbol de mesa',
          items: [
            {
              title: 'Dobles con un ELO por jugador',
              body: 'Se enfrentan los promedios de ELO de cada equipo, y los dos del equipo suben o bajan lo mismo. Cambia de pareja todas las veces que quieras.',
            },
            {
              title: 'Justo para todos los niveles',
              body: 'Si le ganas a un equipo más fuerte, sumas muchos puntos. Si le ganas a uno más débil, sumas pocos. No vale la pena buscar partidas fáciles.',
            },
            {
              title: 'Lo bastante rápido para una pausa',
              body: 'Elige a los jugadores y toca al equipo ganador. Son unos segundos, así que de verdad se hace.',
            },
          ],
        },
        steps: {
          h2: 'Cómo empezar',
          items: [
            { title: 'Crea una clasificación', body: 'Elige Fútbol de mesa como deporte y activa los dobles. Añade a los jugadores como invitados o envíales una invitación.' },
            { title: 'Cuelga el código QR', body: 'Imprime el póster QR y cuélgalo junto a la mesa, para que los nuevos jugadores entren directamente.' },
            { title: 'Registra partidas', body: 'Elige a los cuatro jugadores y toca al equipo que ganó. La clasificación se actualiza al momento, y todos la ven en su teléfono.' },
          ],
        },
        sections: [
          {
            h2: 'En la oficina',
            body: [
              'Con un ranking, la mesa pasa a ser algo más que un pasatiempo. El chat de la clasificación sirve para organizar partidas, y puedes recibir un aviso cuando alguien te supere.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Podemos jugar en individual y en dobles?',
            a: 'Sí. Las dos modalidades se registran en la misma clasificación, y todas las partidas cuentan para el ELO de cada jugador.',
          },
          {
            q: '¿La app registra los goles?',
            a: 'No. Registras qué equipo ganó. Al ELO le basta con el resultado.',
          },
          {
            q: '¿Es gratis?',
            a: 'La app es gratis y sin anuncios. Premium es opcional y añade, entre otras cosas, el gráfico de tu ELO e informes.',
          },
        ],
      },

      darts: {
        meta: {
          title: 'Ranking de dardos: app para tu club y tus amigos',
          description:
            'Crea un ranking ELO de dardos para el club, el bar o tu casa. Registra quién ganó en segundos y sigue el ranking durante toda la temporada.',
        },
        headline: { pre: 'Ranking de', big: 'dardos', post: '' },
        lead: 'ELO Rankings le da a tu grupo de dardos una clasificación compartida en la nube. Juegas como siempre y registras quién ganó, y la clasificación se actualiza en tiempo real para todos los que están en ella.',
        why: {
          h2: 'Por qué el ELO encaja con los dardos',
          items: [
            {
              title: 'Importa a quién le ganas',
              body: 'Una victoria contra el mejor del club da más que una contra un principiante. El ranking refleja el nivel, no solo el número de victorias.',
            },
            {
              title: 'No pasa nada si faltas',
              body: 'No todos van todas las noches. El ELO funciona aunque los jugadores hayan jugado un número distinto de partidas.',
            },
            {
              title: 'Se usa junto a tu marcador',
              body: 'La app no es un marcador de dardos. Usa el que más te guste para la partida y registra solo al ganador en ELO Rankings.',
            },
          ],
        },
        steps: {
          h2: 'Cómo empezar',
          items: [
            { title: 'Crea una clasificación', body: 'Elige Dardos y ponle un nombre. Añade a los jugadores como invitados o envíales una invitación.' },
            { title: 'Invita a los jugadores', body: 'Comparte un enlace o un código QR, o cuelga el póster QR junto a la diana.' },
            { title: 'Registra partidas', body: 'Elige a los dos jugadores y toca al ganador. La clasificación se actualiza al momento, y todos la ven en su teléfono.' },
          ],
        },
        sections: [
          {
            h2: 'A lo largo de la temporada',
            body: [
              'Puedes terminar la temporada cuando quieras, anunciar el top 3 en el chat y empezar una nueva. Con Premium puedes guardar antes un informe en PDF, texto o CSV.',
            ],
          },
        ],
        faq: [
          {
            q: '¿La app lleva la puntuación del 501 o del cricket?',
            a: 'No. ELO Rankings registra quién ganó la partida, no los lanzamientos.',
          },
          {
            q: '¿Podemos jugar en dobles?',
            a: 'Sí. Los dobles se registran en la misma clasificación, y cada jugador tiene su propio ELO.',
          },
          {
            q: '¿Es gratis?',
            a: 'La app es gratis y sin anuncios. Premium es opcional.',
          },
        ],
      },

      pool: {
        meta: {
          title: 'Ranking de billar y pool: bola 8, bola 9 y snooker',
          description:
            'Crea un ranking ELO de billar o pool para el club, el bar o la oficina. Registra quién ganó en segundos y mira quién es el mejor en la mesa.',
        },
        headline: { pre: 'Ranking de', big: 'billar', post: '' },
        lead: 'ELO Rankings le da a tu grupo de billar una clasificación compartida en la nube, para bola 8, bola 9 o snooker. Cuando alguien registra una partida, se actualiza en tiempo real para todos los que están en ella.',
        why: {
          h2: 'Por qué el ELO encaja con el billar',
          items: [
            {
              title: 'Importa a quién le ganas',
              body: 'Una victoria contra un jugador con mucho ELO da muchos puntos. Una contra un jugador con poco ELO da pocos.',
            },
            {
              title: 'Sirve para todas las modalidades',
              body: 'El ELO solo necesita un ganador. Puedes tener una clasificación por modalidad, o una sola para todo.',
            },
            {
              title: 'No pasa nada si faltas',
              body: 'Unos juegan cada semana, otros de vez en cuando. Los puntos dependen del rival, no del número de partidas.',
            },
          ],
        },
        steps: {
          h2: 'Cómo empezar',
          items: [
            { title: 'Crea una clasificación', body: 'Elige Billar o Pool como deporte y ponle un nombre. Añade a los jugadores como invitados o envíales una invitación.' },
            { title: 'Invita a los jugadores', body: 'Comparte un enlace o un código QR, o cuelga el póster QR junto a la mesa.' },
            { title: 'Registra partidas', body: 'Elige a los dos jugadores y toca al ganador. La clasificación se actualiza al momento, y todos la ven en su teléfono.' },
          ],
        },
        sections: [
          {
            h2: 'En el bar y en el club',
            body: [
              'Cada clasificación tiene su propio chat, así que es fácil organizar la próxima partida. Puedes recibir un aviso cuando alguien te supere.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Podemos jugar en dobles?',
            a: 'Sí. Los dobles se registran en la misma clasificación, y cada jugador tiene su propio ELO.',
          },
          {
            q: '¿La app registra las mangas o los puntos?',
            a: 'No. Registras quién ganó la partida. A cuántas mangas se juega cada partida lo decide tu grupo.',
          },
          {
            q: '¿Es gratis?',
            a: 'La app es gratis y sin anuncios. Premium es opcional.',
          },
        ],
      },
    },
  },
}

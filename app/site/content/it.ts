// Italiensk speiling av nb.ts (norsk er master). Terminologi som i appen (lib/l10n/app_it.arb)
// og butikkteksten: classifica (scoreboard og rangering), partita, Fattore K Lento/Normale/Rapido,
// singolo og doppio, pareggio, giocatore ospite, poster QR, tu-form (voi om gruppa).
// Tallet heter "punteggio ELO" i forklaringen og "ELO" der appen bruker det (ELO iniziale, il suo ELO).
// Søkeordene i titlene: "punteggio ELO", "classifica" og hverdagsordene "ping pong" og "calcio balilla".
import type { SiteContent } from './types'

export const it: SiteContent = {
  common: {
    nav: {
      eloRating: 'Punteggio ELO',
      sports: 'Sport',
      support: 'Assistenza',
      privacy: 'Privacy',
      language: 'Lingua',
      home: 'Home',
    },
    sportNames: {
      'table-tennis': 'Ping pong',
      foosball: 'Calcio balilla',
      darts: 'Freccette',
      pool: 'Biliardo',
    },
    download: {
      heading: 'Scarica ELO Rankings',
      body: "L'app è gratuita, senza pubblicità. Per iPhone e Android.",
      scan: 'Scansiona per scaricare',
    },
    learn: {
      heading: 'Scopri di più',
      eloTitle: 'Come funziona il punteggio ELO',
      eloBody: "Una spiegazione con esempi interattivi, il Fattore K e un calcolatore che fa i conti come l'app.",
      sportsHeading: 'ELO Rankings per il tuo sport',
    },
    footer: {
      tagline: 'Chi comanda?',
      explore: 'Esplora',
      help: 'Aiuto',
    },
  },

  home: {
    title: 'ELO Rankings: app per classifiche di ping pong, freccette e altro',
    description:
      'Crea una classifica ELO per club, ufficio o amici. Registra partite di ping pong, scacchi, freccette, calcio balilla e biliardo. Gratis su iPhone e Android.',
    online:
      'La classifica è nel cloud. Quando qualcuno registra una partita, si aggiorna in tempo reale per tutti quelli che ne fanno parte.',
  },

  elo: {
    meta: {
      title: 'Punteggio ELO: come funziona, con calcolatore',
      description:
        'Il punteggio ELO indica quanto è forte un giocatore rispetto agli altri. Come si spostano i punti, il Fattore K, la storia del sistema e un calcolatore.',
    },
    headline: { pre: 'Il punteggio ELO', big: 'spiegato', post: '' },
    lead: 'Il punteggio ELO è un numero che indica quanto è forte un giocatore rispetto agli altri. Si calcola in base a chi batti e contro chi perdi, non solo a quante volte vinci.',
    toCalculator: 'Vai al calcolatore',
    players: {
      a: 'Emma',
      b: 'Luca',
      wins: (name) => `Vince ${name}`,
    },
    tells: {
      h2: 'Cosa ti dice il numero',
      items: [
        {
          title: 'Quanto sei forte',
          body: "Il punteggio misura la forza di gioco. In cima c'è chi ha fatto meglio contro gli altri del gruppo.",
        },
        {
          title: 'Chi è il favorito',
          body: "La differenza tra due punteggi è una previsione. Con 100 punti in più dell'avversario, dovresti vincere circa due partite su tre.",
        },
        {
          title: 'Chi dovrebbe sfidarsi',
          body: "Tra due giocatori con un punteggio simile la partita è equilibrata. Per questo il sistema ELO si usa anche per il matchmaking: organizzare partite dall'esito incerto.",
        },
      ],
      note: "Il numero vale solo all'interno del gruppo in cui è stato calcolato. Un 1200 a ping pong in ufficio e un 1200 a scacchi non si possono confrontare.",
    },
    how: {
      h2: 'Come si spostano i punti',
      body: [
        'Dopo ogni partita il risultato viene confrontato con la previsione. Chi vince guadagna punti, chi perde ne cede altrettanti. Se il favorito ha fatto quello che ci si aspettava, si spostano pochi punti. Se ha vinto chi stava più in basso, se ne spostano molti.',
        'Così il numero si corregge da solo. Se il tuo punteggio è troppo basso, vinci più spesso del previsto e sali. Se è troppo alto, perdi punti finché non torna quello giusto. Dopo qualche partita, ognuno si ritrova più o meno al suo posto.',
        'Per questo conta chi batti. Una vittoria contro il più forte del gruppo vale molti punti, una contro un principiante quasi nessuno.',
      ],
    },
    formula: {
      h2: 'La formula',
      intro: 'Il calcolo si fa in due passaggi. Prima si ricava il risultato atteso dalla differenza di punteggio. Poi il punteggio viene corretto in base a quello che è successo davvero.',
      expectedLabel: 'Risultato atteso',
      expected: "E = 1 / (1 + 10^((punteggio dell'avversario − il tuo punteggio) / 400))",
      newLabel: 'Nuovo punteggio',
      updated: 'nuovo punteggio = vecchio punteggio + K × (risultato − E)',
      legend: [
        'Il risultato vale 1 per una vittoria, 0,5 per un pareggio e 0 per una sconfitta.',
        'E è un numero tra 0 e 1. Se E vale 0,64, dovresti prendere il 64% dei punti.',
        'K è il Fattore K. Decide quanti punti può spostare una singola partita.',
        "400 è una scala fissa: con 400 punti in più dell'avversario, dovresti vincere circa dieci partite su undici.",
      ],
    },
    kFactor: {
      h2: "Cos'è il Fattore K?",
      body: [
        'Il Fattore K decide di quanto una singola partita può spostare il punteggio. Con un K alto si sale e si scende in fretta. Con un K basso la classifica è più stabile, e servono più partite per farla cambiare.',
        'Quale K scegliere dipende da quanto spesso giocate. Negli scacchi di alto livello il Fattore K è 10, quindi il punteggio dei più forti si muove lentamente.',
      ],
      equalLabel: 'Una vittoria contro un giocatore di pari forza vale',
      rows: [
        { name: 'Lento', k: 16, fits: 'Per i gruppi che giocano molto e vogliono una classifica stabile.' },
        { name: 'Normale', k: 32, fits: 'La scelta più comune. Va bene per quasi tutti.' },
        { name: 'Rapido', k: 64, fits: 'Per i gruppi che giocano di rado, o che vogliono che ogni partita si faccia sentire.' },
      ],
    },
    calculator: {
      h2: 'Calcolatore ELO',
      intro: 'Inserisci i due punteggi, scegli il risultato e il Fattore K, e guarda cosa cambia con la partita.',
      playerA: 'Giocatore A',
      playerB: 'Giocatore B',
      rating: 'Punteggio',
      result: 'Risultato',
      aWins: 'Vince A',
      draw: 'Pareggio',
      bWins: 'Vince B',
      kFactor: 'Fattore K',
      kNames: { 16: 'Lento', 32: 'Normale', 64: 'Rapido' },
      winChance: 'Probabilità di vittoria',
      newRating: 'Nuovo punteggio',
      change: 'Variazione',
      note: 'La probabilità di vittoria è il risultato atteso della formula qui sopra. Nel doppio, usa la media dei punteggi di ogni squadra.',
    },
    good: {
      h2: 'Buono a sapersi',
      items: [
        {
          h3: 'ELO iniziale',
          body: 'Tutti partono dallo stesso numero, per esempio 1000. Il numero in sé non significa niente: conta la distanza tra i giocatori. Un nuovo giocatore forte sale in fretta, perché le vittorie contro chi sta più in alto valgono molti punti.',
        },
        {
          h3: 'Pareggio',
          body: "Un pareggio conta come mezza vittoria per entrambi. Se i due giocatori hanno lo stesso punteggio, non si sposta nessun punto. Se uno dei due sta più in alto, qualche punto passa all'altro.",
        },
        {
          h3: 'Doppio',
          body: "Un modo comune di calcolare il doppio è fare la media dei punteggi di ogni squadra e far incontrare le due medie come se fossero due giocatori. I due compagni ricevono la stessa variazione, ma ognuno conserva il proprio punteggio. Così potete cambiare compagno da una partita all'altra.",
        },
      ],
    },
    history: {
      h2: 'Da dove viene il sistema ELO?',
      intro: [
        'ELO non è una sigla, ma un cognome. Arpad Elo nacque in Ungheria nel 1903 e da bambino si trasferì negli Stati Uniti con i genitori. Insegnò fisica alla Marquette University di Milwaukee dal 1926 al 1969 ed era anche uno degli scacchisti più forti dello stato: vinse otto volte il campionato del Wisconsin.',
        "La federazione scacchistica statunitense aveva già un sistema a punti, ma a volte ne uscivano numeri che molti consideravano fuorvianti. Elo ne costruì uno nuovo su basi statistiche, in cui la differenza tra due numeri dice quanto spesso ci si aspetta che uno batta l'altro.",
      ],
      duelPhoto: {
        alt: 'Due scacchisti a una scacchiera, con i cartellini dei nomi davanti e gli spettatori alle spalle. Foto in bianco e nero del 1960.',
        caption:
          "Bobby Fischer (a sinistra) contro il campione del mondo Mikhail Tal alle Olimpiadi degli scacchi di Lipsia nel 1960, l'anno in cui la federazione scacchistica statunitense adottò il sistema di Elo.",
      },
      recognized: {
        h3: 'Perché è così apprezzato?',
        body: [
          'Il sistema è semplice: una sola formula, e una partita si può calcolare con una calcolatrice tascabile. Eppure tiene conto di chi affronti, dice in anticipo come dovrebbe andare una partita e si corregge da solo quando un giocatore migliora o peggiora.',
          'Negli scacchi quel numero è diventato il metro di misura, e i titoli ne dipendono: per quello di Grande Maestro serve, tra le altre cose, un punteggio di 2500.',
        ],
      },
      today: {
        h3: 'Ben oltre la scacchiera',
        body: [
          'Oggi lo stesso principio si usa nel tennis, nel calcio, nel basket, nel biliardo, nei giochi da tavolo e negli e-sport. Il ranking mondiale del calcio maschile si basa sul sistema ELO dal 2018, e quello femminile fa lo stesso. Nel tennistavolo tedesco, dal 2011 ogni giocatore attivo ha un punteggio simile.',
          'Online è ormai la normalità. I siti di scacchi e molti giochi online usano varianti del sistema per il matchmaking: ti fanno giocare contro qualcuno forte più o meno quanto te.',
        ],
      },
      hallPhoto: {
        alt: 'Una grande sala con lunghe file di tavoli da scacchi e diverse centinaia di giocatori.',
        caption:
          'Le Olimpiadi degli scacchi di Samarcanda nel 2026. La Federazione internazionale degli scacchi usa il sistema di Elo dal 1970.',
      },
      photoBy: 'Foto',
      cropped: 'ritagliata',
    },
    faq: {
      h2: 'Domande frequenti',
      items: [
        {
          q: 'Qual è un buon punteggio ELO?',
          a: "Dipende dal gruppo. Il numero ha senso solo in confronto agli altri che ne fanno parte. Se sei sopra l'ELO iniziale, hai preso più punti di quanti ne hai ceduti.",
        },
        {
          q: 'Posso perdere punti quando vinco?',
          a: 'No. Una vittoria non toglie mai punti. Contro un giocatore con un punteggio molto più basso può valere un solo punto, o nessuno, quando la variazione viene arrotondata al punto intero.',
        },
        {
          q: 'Devono giocare tutti lo stesso numero di partite?',
          a: 'No. I punti dipendono da chi affronti e da come va, non da quante partite hai giocato. Per questo il sistema ELO funziona bene nei gruppi in cui qualcuno gioca più spesso degli altri.',
        },
        {
          q: 'Una classifica ELO è come una classifica normale?',
          a: "No. Una classifica normale conta le vittorie. Il sistema ELO tiene conto di chi hai battuto, quindi una vittoria contro il più forte vale molto di più di una contro l'ultimo in classifica.",
        },
      ],
    },
    app: {
      h2: 'Provalo con il tuo gruppo',
      body: "L'app ELO Rankings fa tutti questi calcoli al posto tuo. Crea una classifica, invita i giocatori con un codice QR e registra le partite con pochi tocchi. La classifica è nel cloud: quando qualcuno registra una partita, si aggiorna in tempo reale per tutti quelli che ne fanno parte.",
      pointsHeading: "Come calcola l'app",
      points: [
        'Tutti partono da 1000. Con Premium puoi scegliere un altro numero.',
        'Scegli il Fattore K per ogni classifica: Lento, Normale o Rapido.',
        'La variazione è arrotondata al punto intero.',
        'Decidi tu se i pareggi sono consentiti.',
        'Il doppio si calcola con la media di ogni squadra.',
        'Il calcolatore di questa pagina fa i conti allo stesso modo.',
      ],
    },
    figures: {
      win: 'Se vinci',
      loss: 'Se perdi',
      chance: 'Probabilità di vittoria',
      duel: {
        eyebrow: 'Prova tu',
        prompt: 'Chi vince? Tocca uno dei due.',
        again: 'Tocca più volte e guarda come cambiano le probabilità.',
        kLabel: 'Fattore K 32',
        asExpected: 'Come previsto. Si spostano pochi punti.',
        upset: 'Una sorpresa. Si spostano molti punti.',
        even: 'Alla pari in partenza. Si sposta circa metà del Fattore K.',
        reset: 'Ricomincia',
      },
      curve: {
        title: 'Dalla differenza di punteggio alla probabilità di vittoria',
        caption: 'La formula del risultato atteso, in un grafico. Trascina il cursore. I punti sono calcolati con un Fattore K di 32.',
        slider: 'Differenza di punteggio',
        above: "Hai {n} punti in più dell'avversario",
        below: "Hai {n} punti in meno dell'avversario",
        equal: 'Avete lo stesso punteggio',
      },
      kChart: {
        title: 'Le stesse dieci partite, tre Fattori K',
        caption:
          'Un giocatore parte da 1000 e affronta avversari a 1000. Sette vittorie e tre sconfitte danno tre curve diverse: più alto è K, più ampie sono le oscillazioni.',
        axis: 'Partita',
        start: 'Inizio',
      },
      doubles: {
        title: 'Una partita di doppio, conti alla mano',
        caption: 'Le medie si affrontano come due giocatori. I due compagni ricevono la stessa variazione, ognuno sul proprio punteggio.',
        teamA: 'Squadra A',
        teamB: 'Squadra B',
        average: 'Media',
        aWins: 'Vince squadra A',
        bWins: 'Vince squadra B',
      },
      origin: [
        {
          year: '1960',
          text: 'La federazione scacchistica statunitense adotta il sistema. In poco tempo viene considerato più equo e più preciso di quello vecchio.',
        },
        {
          year: '1970',
          text: 'La Federazione internazionale degli scacchi fa lo stesso. Fino alla metà degli anni Ottanta è Elo in persona a calcolare i numeri.',
        },
        { year: 'Oggi', text: 'Il numero si usa in sport e giochi di tutto il mondo, dagli scacchi al calcio fino agli e-sport.' },
      ],
      ladder: {
        title: 'Il metro di misura negli scacchi',
        caption: 'I punteggi richiesti per i titoli della Federazione internazionale degli scacchi, e il punteggio più alto mai raggiunto.',
        top: 'Punteggio più alto di sempre: Magnus Carlsen, nel 2014 e nel 2019',
        gm: 'Grande Maestro',
        im: 'Maestro Internazionale',
        fm: 'Maestro FIDE',
        cm: 'Candidato Maestro',
        note: 'Per i titoli di Grande Maestro e Maestro Internazionale servono anche ottimi risultati nei tornei.',
      },
    },
  },

  leaderboard: {
    meta: {
      title: 'Crea una classifica ELO gratis nel browser',
      description:
        'Crea una classifica nel browser. Aggiungi i giocatori, registra le partite e il sistema ELO fa i conti. Senza account: resta tutto sul tuo dispositivo.',
    },
    headline: { pre: 'Crea la tua', big: 'classifica', post: '' },
    lead: "Aggiungi i giocatori e registra chi ha vinto. La classifica viene calcolata con la stessa formula ELO dell'app.",
    navName: 'Crea classifica',
    card: {
      title: 'Crea una classifica nel browser',
      body: 'Senza account e senza scaricare nulla. Aggiungi i giocatori, registra le partite e guarda la classifica.',
    },
    fromCalculator: 'Vuoi tenere una classifica intera? Creane una',
    ui: {
      loading: 'Caricamento classifica…',
      unnamed: 'Senza nome',
      emptyTitle: 'Inizia una classifica',
      emptyBody: 'Aggiungi almeno due giocatori e potrai registrare la prima partita. Tutti partono da 1000.',
      editHeading: 'Modifica classifica',
      settings: 'Impostazioni',
      listName: 'Nome della classifica',
      listNamePlaceholder: 'Ping pong in ufficio',
      kFactor: 'Fattore K',
      kNames: { 16: 'Lento', 32: 'Normale', 64: 'Rapido' },
      kHint: 'Vale per le partite che registri da ora in poi. Quelle già registrate mantengono il loro Fattore K.',
      allowDraw: 'Consenti i pareggi',
      players: 'Giocatori',
      playerCount: '{count} su {max}',
      addPlaceholder: 'Nome giocatore',
      add: 'Aggiungi',
      rename: 'Rinomina',
      save: 'Salva',
      cancel: 'Annulla',
      remove: 'Rimuovi',
      removeBlocked: 'Ha partite registrate e non può essere rimosso',
      errEmpty: 'Scrivi un nome.',
      errTooLong: 'Il nome può avere al massimo 30 caratteri.',
      errDuplicate: "C'è già un giocatore con questo nome.",
      errFull: "Nella classifica c'è posto per 100 giocatori.",
      newMatch: 'Partita',
      registerMatch: 'Registra partita',
      playerA: 'Giocatore A',
      playerB: 'Giocatore B',
      choosePlayer: 'Scegli giocatore',
      result: 'Chi ha vinto?',
      won: 'Ha vinto {name}',
      draw: 'Pareggio',
      confirmMatch: 'Registra partita',
      needTwoPlayers: 'Aggiungi almeno due giocatori per registrare una partita.',
      pickTwo: 'Scegli due giocatori e chi ha vinto: vedrai la variazione prima di confermare.',
      matchesFull: "Nella classifica c'è posto per 2000 partite.",
      doublesNote: "Qui registri solo il singolo. Il doppio lo trovi nell'app.",
      standings: 'Classifica',
      colRank: 'Pos.',
      colPlayer: 'Giocatore',
      colRating: 'ELO',
      colRecord: 'V-S',
      colRecordDraw: 'V-P-S',
      colLast: 'Ultima',
      history: 'Cronologia partite',
      historyShowing: 'Le ultime {shown} partite su {total}.',
      beat: '{winner} ha battuto {loser}',
      drew: '{a} e {b} hanno pareggiato',
      undo: "Annulla l'ultima partita",
      noMatches: 'Ancora nessuna partita.',
      data: 'Sposta o svuota la classifica',
      dataHint: "L'esportazione è un file di dati. Importalo qui, nello stesso browser o in un altro, per ritrovare la classifica.",
      exportFile: 'Esporta',
      importFile: 'Importa',
      clear: 'Svuota la classifica',
      clearConfirm: 'Eliminare tutti i giocatori e tutte le partite? Non si può annullare.',
      yesClear: 'Sì, svuota la classifica',
      importConfirm: 'Sostituire la classifica attuale con «{name}» (giocatori: {players}, partite: {matches})?',
      yesReplace: 'Sì, sostituisci',
      importErrors: {
        notJson: 'Non è stato possibile leggere il file. Scegli un file esportato da questa pagina.',
        tooLarge: 'Il file è troppo grande per essere una classifica esportata da qui.',
        wrongFormat: 'Questo file non è una classifica esportata da questa pagina.',
        wrongVersion: "Il file è stato creato con un'altra versione e qui non si può leggere.",
        tooMany: 'Il file contiene più giocatori o più partite di quanti ne possa contenere la classifica.',
        invalid: 'Il file contiene dati non validi e non è stato importato.',
      },
    },
    local: {
      h2: 'La classifica è solo nel tuo browser',
      body: 'Tutto viene salvato su questo dispositivo. Non viene inviato niente da nessuna parte, e nessun altro vede la classifica. Se cancelli i dati del browser, sparisce. Esportala se vuoi conservarla o spostarla.',
    },
    app: {
      h2: "Nell'app la classifica è nel cloud",
      body: "Qui la classifica è legata a un solo browser, e le partite le registri solo tu. In ELO Rankings la classifica è nel cloud. Ognuno ce l'ha sul proprio telefono, e quando qualcuno registra una partita si aggiorna in tempo reale per tutti.",
      points: [
        'Ognuno registra le proprie partite',
        'Invita i giocatori con un codice QR o un link',
        'Una chat per la classifica, e una notifica quando qualcuno ti supera',
        'Il doppio, in cui ogni giocatore ha il suo ELO',
        'Puoi unirti a tutte le altre classifiche che vuoi',
      ],
    },
    faq: {
      h2: 'Domande frequenti',
      items: [
        {
          q: 'Dove viene salvata la classifica?',
          a: 'Nel tuo browser, sul dispositivo che stai usando ora. Non viene inviata né a noi né a nessun altro. Per questo non la vedi su un altro dispositivo finché non la esporti e la importi lì.',
        },
        {
          q: 'Posso condividere la classifica con altri?',
          a: "Puoi esportarla come file e inviarlo. Chi lo riceve importa il file qui e ottiene una copia. Da quel momento le copie non sono più collegate tra loro. Se dovete tenere la stessa classifica in più persone, vi serve l'app.",
        },
        {
          q: "Fa gli stessi calcoli dell'app?",
          a: 'Sì. Stessa formula, stesso arrotondamento e gli stessi tre Fattori K. Tutti partono da 1000.',
        },
        {
          q: "Che differenza c'è con l'app?",
          a: "Qui c'è una sola classifica, solo il singolo, e le partite le registri solo tu. Nell'app la classifica è nel cloud: ognuno ce l'ha sul proprio telefono, e si aggiorna in tempo reale quando qualcuno registra una partita. L'app ha anche gli inviti, la chat e il doppio.",
        },
      ],
    },
  },

  sports: {
    labels: {
      stepsEyebrow: 'In tre passi',
      faqHeading: 'Domande frequenti',
      eloLinkTitle: 'Come funziona il punteggio ELO',
      eloLinkBody: 'Spiegazione, esempi interattivi e calcolatore.',
      otherSports: 'Altri sport',
      breadcrumbHome: 'Home',
    },
    pages: {
      'table-tennis': {
        meta: {
          title: 'Classifica ping pong: app per club e uffici',
          description:
            'Crea una classifica ELO di tennistavolo per club, ufficio o amici. Registra le partite in pochi secondi, in singolo e in doppio, e scopri chi è il più forte.',
        },
        headline: { pre: 'Classifica di', big: 'ping pong', post: '' },
        lead: 'Con ELO Rankings sapete sempre chi è il più forte al tavolo. Giocate come al solito e registrate chi ha vinto. La classifica è nel cloud, quindi si aggiorna in tempo reale per tutti i giocatori.',
        why: {
          h2: 'Perché il sistema ELO è adatto al ping pong',
          items: [
            {
              title: 'Tante partite brevi',
              body: 'In una serata di ping pong si accumulano tanti risultati. Il sistema li usa tutti, quindi la classifica diventa attendibile in fretta.',
            },
            {
              title: 'Non serve esserci sempre',
              body: "C'è chi gioca ogni settimana e chi una volta al mese. I punti dipendono da chi affronti, non da quante volte ci sei.",
            },
            {
              title: 'Sfidare i più forti conviene',
              body: 'La vittoria che vale di più è quella contro chi sta più in alto in classifica. Così ci sono più partite equilibrate e meno discussioni su chi sia davvero il più forte.',
            },
          ],
        },
        steps: {
          h2: 'Come iniziare',
          items: [
            {
              title: 'Crea una classifica',
              body: 'Scegli Ping pong e dai un nome alla classifica. Puoi aggiungere tu i giocatori come ospiti, senza che abbiano bisogno di un account.',
            },
            {
              title: 'Invita i giocatori',
              body: 'Condividi un link o un codice QR. Puoi anche stampare un poster QR e appenderlo vicino al tavolo.',
            },
            {
              title: 'Registra le partite',
              body: 'Scegli i due giocatori e tocca il vincitore. La classifica si aggiorna subito, e tutti la vedono sul proprio telefono.',
            },
          ],
        },
        sections: [
          {
            h2: 'Al club',
            body: [
              'In un club di tennistavolo, una classifica interna dà un filo conduttore alle serate di allenamento. I giocatori vedono chi conviene sfidare, e i nuovi arrivati trovano presto il loro livello.',
              'Decidi tu chi può registrare le partite: tutti i membri, oppure solo chi gestisce la classifica. A fine stagione annunci i primi tre in chat e si riparte da capo.',
            ],
          },
          {
            h2: 'In ufficio',
            body: [
              'Appendi il poster QR vicino al tavolo e i colleghi entrano da soli, senza che nessuno debba gestire un elenco. Una partita in pausa pranzo dura cinque minuti, registrarla cinque secondi.',
              'Ogni classifica ha la sua chat, e puoi ricevere una notifica quando qualcuno ti supera.',
            ],
          },
          {
            h2: 'Singolo e doppio',
            body: [
              "L'app gestisce sia il singolo che il doppio nella stessa classifica. Nel doppio si affrontano le medie ELO delle due squadre, e i due compagni ricevono la stessa variazione.",
              'Ogni giocatore ha il suo ELO, quindi potete cambiare compagno liberamente.',
            ],
          },
        ],
        faq: [
          {
            q: 'Costa qualcosa?',
            a: "L'app è gratuita, senza pubblicità. Puoi registrare tutte le partite che vuoi, avere una tua classifica online e unirti a quante altre vuoi. Premium è facoltativo e aggiunge, tra le altre cose, il grafico del tuo ELO e le statistiche per avversario.",
          },
          {
            q: "Tutti devono scaricare l'app?",
            a: 'No. Chi gestisce la classifica può aggiungere i giocatori come ospiti e registrare le partite per loro. Chi vuole può poi prendere il proprio posto, conservando ELO e cronologia.',
          },
          {
            q: "L'app registra set e punti?",
            a: "No. Registrate solo chi ha vinto la partita. Per l'ELO basta il risultato, ed è per questo che registrare è così veloce.",
          },
          {
            q: 'Quanti giocatori possono partecipare?',
            a: "In una classifica c'è posto per un intero club. La maggior parte dei gruppi ha tra gli otto e i trenta giocatori.",
          },
        ],
      },

      foosball: {
        meta: {
          title: 'Classifica calcio balilla: app per uffici e club',
          description:
            'Crea una classifica ELO di calcio balilla. Registra le partite in pochi secondi, singolo e doppio, cambia compagno quando vuoi e scopri chi è il più forte.',
        },
        headline: { pre: 'Classifica di', big: 'calcio balilla', post: '' },
        lead: 'Il calcio balilla (o biliardino) si gioca soprattutto due contro due, cambiando compagno ogni volta. ELO Rankings dà comunque a ogni giocatore il suo punteggio ELO. La classifica è nel cloud, quindi si aggiorna in tempo reale per tutti i giocatori.',
        why: {
          h2: 'Perché il sistema ELO è adatto al calcio balilla',
          items: [
            {
              title: 'Doppio, con un ELO per ogni giocatore',
              body: 'Si affrontano le medie ELO delle due squadre, e i due compagni ricevono la stessa variazione. Cambiate compagno tutte le volte che volete.',
            },
            {
              title: 'Equo a tutti i livelli',
              body: 'Se batti una squadra più forte, guadagni molti punti. Se ne batti una più debole, pochi. Scegliersi le partite facili non conviene.',
            },
            {
              title: 'Abbastanza veloce per la pausa',
              body: 'Scegli i giocatori e tocca la squadra che ha vinto. Ci vogliono pochi secondi, quindi lo si fa davvero.',
            },
          ],
        },
        steps: {
          h2: 'Come iniziare',
          items: [
            { title: 'Crea una classifica', body: 'Scegli Calcio balilla come sport e attiva il doppio. Aggiungi i giocatori come ospiti, oppure invitali.' },
            { title: 'Appendi il codice QR', body: 'Stampa il poster QR e appendilo vicino al calcio balilla, così i nuovi giocatori entrano direttamente.' },
            { title: 'Registra le partite', body: 'Scegli i quattro giocatori e tocca la squadra che ha vinto. La classifica si aggiorna subito, e tutti la vedono sul proprio telefono.' },
          ],
        },
        sections: [
          {
            h2: 'In ufficio',
            body: [
              'Con una classifica, il calcio balilla diventa qualcosa di più di un passatempo. La chat della classifica serve per organizzare le partite, e puoi ricevere una notifica quando qualcuno ti supera.',
            ],
          },
        ],
        faq: [
          {
            q: 'Possiamo giocare sia in singolo che in doppio?',
            a: "Sì. Potete registrare entrambi nella stessa classifica, e tutte le partite contano per l'ELO di ogni giocatore.",
          },
          {
            q: "L'app registra i gol?",
            a: "No. Registrate quale squadra ha vinto. Per l'ELO basta il risultato.",
          },
          {
            q: 'Costa qualcosa?',
            a: "L'app è gratuita, senza pubblicità. Premium è facoltativo e aggiunge, tra le altre cose, il grafico del tuo ELO e i report.",
          },
        ],
      },

      darts: {
        meta: {
          title: 'Classifica freccette: app per club e amici',
          description:
            'Crea una classifica ELO di freccette al club, al pub o a casa. Registra chi ha vinto in pochi secondi e segui la classifica per tutta la stagione.',
        },
        headline: { pre: 'Classifica di', big: 'freccette', post: '' },
        lead: 'ELO Rankings dà al vostro gruppo di freccette una classifica condivisa nel cloud. Giocate come al solito e registrate chi ha vinto: la classifica si aggiorna in tempo reale per tutti.',
        why: {
          h2: 'Perché il sistema ELO è adatto alle freccette',
          items: [
            {
              title: 'Conta chi batti',
              body: 'Una vittoria contro il più forte del club vale più di una contro un principiante. La classifica mostra la forza, non solo il numero di vittorie.',
            },
            {
              title: 'Regge anche le assenze',
              body: 'Non tutti ci sono ogni sera. Il sistema ELO funziona anche se i giocatori non hanno giocato lo stesso numero di partite.',
            },
            {
              title: 'Si affianca al segnapunti',
              body: "L'app non è un segnapunti per freccette. Per la partita usate quello che preferite, e in ELO Rankings registrate solo il vincitore.",
            },
          ],
        },
        steps: {
          h2: 'Come iniziare',
          items: [
            { title: 'Crea una classifica', body: 'Scegli Freccette e dai un nome alla classifica. Aggiungi i giocatori come ospiti, oppure invitali.' },
            { title: 'Invita i giocatori', body: 'Condividi un link o un codice QR, oppure appendi il poster QR vicino al bersaglio.' },
            { title: 'Registra le partite', body: 'Scegli i due giocatori e tocca il vincitore. La classifica si aggiorna subito, e tutti la vedono sul proprio telefono.' },
          ],
        },
        sections: [
          {
            h2: 'Per tutta la stagione',
            body: [
              'Puoi terminare la stagione quando vuoi, annunciare i primi tre in chat e ripartire da capo. Con Premium puoi salvare prima un report in PDF, testo o CSV.',
            ],
          },
        ],
        faq: [
          {
            q: "L'app conta i punti nel 501 o nel cricket?",
            a: 'No. ELO Rankings registra chi ha vinto la partita, non i lanci.',
          },
          {
            q: 'Possiamo giocare in doppio?',
            a: 'Sì. Il doppio si registra nella stessa classifica, e ogni giocatore ha il suo ELO.',
          },
          {
            q: 'Costa qualcosa?',
            a: "L'app è gratuita, senza pubblicità. Premium è facoltativo.",
          },
        ],
      },

      pool: {
        meta: {
          title: 'Classifica biliardo: palla 8, palla 9 e snooker',
          description:
            'Crea una classifica ELO di biliardo al circolo, al bar o in ufficio. Registra chi ha vinto in pochi secondi e scopri chi è il più forte al tavolo.',
        },
        headline: { pre: 'Classifica di', big: 'biliardo', post: '' },
        lead: 'Palla 8, palla 9 o snooker: ELO Rankings dà al vostro gruppo di biliardo una classifica condivisa nel cloud. Quando qualcuno registra una partita, si aggiorna in tempo reale per tutti.',
        why: {
          h2: 'Perché il sistema ELO è adatto al biliardo',
          items: [
            {
              title: 'Conta chi batti',
              body: 'Una vittoria contro chi sta in alto in classifica vale molti punti. Una contro chi sta in basso ne vale pochi.',
            },
            {
              title: 'Va bene per ogni specialità',
              body: 'Al sistema ELO serve solo un vincitore. Potete avere una classifica per ogni specialità, oppure una sola per tutto.',
            },
            {
              title: 'Regge anche le assenze',
              body: "C'è chi gioca ogni settimana e chi di rado. I punti dipendono dall'avversario, non dal numero di partite.",
            },
          ],
        },
        steps: {
          h2: 'Come iniziare',
          items: [
            { title: 'Crea una classifica', body: 'Scegli Biliardo o Pool come sport e dai un nome alla classifica. Aggiungi i giocatori come ospiti, oppure invitali.' },
            { title: 'Invita i giocatori', body: 'Condividi un link o un codice QR, oppure appendi il poster QR vicino al tavolo.' },
            { title: 'Registra le partite', body: 'Scegli i due giocatori e tocca il vincitore. La classifica si aggiorna subito, e tutti la vedono sul proprio telefono.' },
          ],
        },
        sections: [
          {
            h2: 'Al bar e al circolo',
            body: [
              "Ogni classifica ha la sua chat, quindi è facile mettersi d'accordo per la prossima partita. Puoi ricevere una notifica quando qualcuno ti supera.",
            ],
          },
        ],
        faq: [
          {
            q: 'Possiamo giocare in doppio?',
            a: 'Sì. Il doppio si registra nella stessa classifica, e ogni giocatore ha il suo ELO.',
          },
          {
            q: "L'app registra le manche o i punti?",
            a: 'No. Registrate chi ha vinto la partita. Di quante manche è fatta una partita lo decidete voi.',
          },
          {
            q: 'Costa qualcosa?',
            a: "L'app è gratuita, senza pubblicità. Premium è facoltativo.",
          },
        ],
      },
    },
  },
}

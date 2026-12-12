// NORSK ER MASTER for de nye innholdssidene. Endre her først, speil til en.ts, de.ts og fr.ts.
// Terminologi som i appen: scoreboard, kamp, ELO med store bokstaver, K-faktor Treg/Normal/Rask.
import type { SiteContent } from './types'

export const nb: SiteContent = {
  common: {
    nav: {
      eloRating: 'ELO-rating',
      sports: 'Idretter',
      support: 'Support',
      privacy: 'Personvern',
      language: 'Språk',
      home: 'Forsiden',
    },
    sportNames: {
      'table-tennis': 'Bordtennis',
      foosball: 'Bordfotball',
      darts: 'Dart',
      pool: 'Biljard',
    },
    download: {
      heading: 'Last ned ELO Rankings',
      body: 'Gratis å bruke, uten reklame. For iPhone og Android.',
      scan: 'Skann for å laste ned',
    },
    learn: {
      heading: 'Lær mer',
      eloTitle: 'Slik fungerer ELO-rating',
      eloBody: 'Se hvordan ELO regnes ut, prøv figurene selv og regn ut kamper med kalkulatoren.',
      sportsHeading: 'ELO Rankings for din idrett',
    },
    footer: {
      tagline: 'Avgjør hvem som er best',
      explore: 'Utforsk',
      help: 'Hjelp',
    },
  },

  home: {
    title: 'ELO Rankings: rangering for bordtennis, dart, sjakk og mer',
    description:
      'Lag en ELO-rangering for klubben, kontoret eller gjengen. Registrer kamper i bordtennis, sjakk, dart, bordfotball og biljard. Gratis på iPhone og Android.',
    online: 'Scoreboardet ligger i skyen. Når noen registrerer en kamp, oppdateres rangeringen live hos alle på lista.',
  },

  elo: {
    meta: {
      title: 'Hva er ELO-rating? Forklaring og kalkulator',
      description:
        'En ELO-rating viser hvor god en spiller er i forhold til de andre. Se hvordan poeng flyttes, hva K-faktoren gjør og hvor systemet kommer fra. Prøv kalkulatoren.',
    },
    headline: { pre: 'ELO-rating', big: 'forklart', post: '' },
    lead: 'En ELO-rating er et tall som viser hvor god en spiller er i forhold til de andre. Den regnes ut fra hvem du vinner og taper mot, ikke bare hvor ofte du vinner.',
    toCalculator: 'Gå til kalkulatoren',
    players: {
      a: 'Emma',
      b: 'Lucas',
      wins: (name) => `${name} vinner`,
    },
    tells: {
      h2: 'Hva tallet forteller',
      items: [
        {
          title: 'Hvor god du er',
          body: 'Ratingen er en målestokk for spillestyrke. Øverst står den som har gjort det best mot de andre i gruppa.',
        },
        {
          title: 'Hvem som er favoritt',
          body: 'Forskjellen mellom to ratinger er en spådom. Med 100 poeng mer enn motstanderen er du ventet å vinne rundt to av tre kamper.',
        },
        {
          title: 'Hvem som bør møtes',
          body: 'To spillere med omtrent lik rating gir en jevn kamp. Derfor brukes ELO også til matchmaking: å sette opp kamper som kan gå begge veier.',
        },
      ],
      note: 'Tallet gjelder bare i gruppa det er regnet ut i. 1200 i bordtennis på jobben og 1200 i sjakk kan ikke sammenlignes.',
    },
    how: {
      h2: 'Slik flyttes poengene',
      body: [
        'Etter hver kamp sammenlignes resultatet med spådommen. Vinneren får poeng, og taperen mister like mange. Gjorde favoritten det som var ventet, flyttes få poeng. Vant den lavest rankede, flyttes mange.',
        'Slik retter tallet seg selv. Er ratingen din for lav, vinner du oftere enn ventet og klatrer. Er den for høy, mister du poeng. Jo flere kamper dere spiller, jo nærmere kommer alle der de hører hjemme.',
      ],
    },
    formula: {
      h2: 'ELO-formelen',
      intro: 'Regnestykket har to steg. Først regnes forventet resultat ut fra forskjellen i rating. Så justeres ratingen etter hva som faktisk skjedde.',
      expectedLabel: 'Forventet resultat',
      expected: 'E = 1 / (1 + 10^((motstanderens rating − din rating) / 400))',
      newLabel: 'Ny rating',
      updated: 'ny rating = gammel rating + K × (resultat − E)',
      legend: [
        'Resultat er 1 for seier, 0,5 for uavgjort og 0 for tap.',
        'E er et tall mellom 0 og 1. Er E 0,64, er du ventet å ta 64 prosent av poengene.',
        'K er K-faktoren. Den bestemmer hvor mye ratingen kan endre seg i én kamp.',
        '400 er en fast skala: med 400 poeng mer enn motstanderen er du ventet å vinne rundt ti av elleve kamper.',
      ],
    },
    kFactor: {
      h2: 'Hva er K-faktoren?',
      body: [
        'K-faktoren bestemmer hvor mye én kamp kan flytte ratingen. Med høy K går det fort opp og ned. Med lav K er rangeringen roligere og trenger flere kamper for å endre seg.',
        'Hvilken K som passer, kommer an på hvor ofte dere spiller. I toppsjakk er K-faktoren 10, så ratingen til de beste flytter seg sakte.',
      ],
      equalLabel: 'Seier mot en spiller med lik rating gir',
      rows: [
        { name: 'Treg', k: 16, fits: 'For grupper som spiller mye og vil ha en stabil rangering.' },
        { name: 'Normal', k: 32, fits: 'Det vanlige valget. Passer for de fleste.' },
        { name: 'Rask', k: 64, fits: 'For grupper som spiller sjelden, eller vil at hver kamp skal merkes.' },
      ],
    },
    calculator: {
      h2: 'ELO-kalkulator',
      intro: 'Skriv inn to ratinger, velg resultat og K-faktor, og se hva kampen gir.',
      playerA: 'Spiller A',
      playerB: 'Spiller B',
      rating: 'Rating',
      result: 'Resultat',
      aWins: 'A vinner',
      draw: 'Uavgjort',
      bWins: 'B vinner',
      kFactor: 'K-faktor',
      kNames: { 16: 'Treg', 32: 'Normal', 64: 'Rask' },
      customK: 'Egen',
      winChance: 'Vinnersjanse',
      newRating: 'Ny rating',
      change: 'Endring',
      note: 'Vinnersjansen er forventet resultat fra formelen lenger ned, der uavgjort teller som en halv seier. I doubles bruker du snittet av ratingene på hvert lag.',
    },
    good: {
      h2: 'Startrating, uavgjort og doubles',
      items: [
        {
          h3: 'Startrating',
          body: 'Alle begynner på samme tall, for eksempel 1000. Selve tallet betyr ingenting. Det er avstanden mellom spillerne som teller. En ny spiller som er god, klatrer raskt, fordi seire mot høyere rankede gir mange poeng.',
        },
        {
          h3: 'Uavgjort',
          body: 'Uavgjort teller som en halv seier for begge. Har spillerne lik rating, flyttes ingen poeng. Har den ene høyere rating, får den andre noen poeng.',
        },
        {
          h3: 'Doubles',
          body: 'En vanlig måte å regne doubles (dobbel) på er å ta snittet av ratingene på hvert lag og la de to snittene møtes som om de var to spillere. Begge på laget får samme endring, men hver spiller har fortsatt sin egen rating. Dere kan derfor bytte makker fra kamp til kamp.',
        },
      ],
    },
    history: {
      h2: 'Hvor kommer ELO fra?',
      intro: [
        'ELO er ikke en forkortelse, men et etternavn. Arpad Elo ble født i Ungarn i 1903 og flyttet til USA med foreldrene som barn. Han underviste i fysikk ved Marquette University i Milwaukee fra 1926 til 1969, og var samtidig en av de sterkeste sjakkspillerne i delstaten: han vant mesterskapet i Wisconsin åtte ganger.',
        'Det amerikanske sjakkforbundet hadde allerede et poengsystem, men det ga noen ganger tall som mange mente var misvisende. Elo laget et nytt med statistikk i bunnen, der forskjellen mellom to tall sier hvor ofte den ene er ventet å slå den andre.',
      ],
      duelPhoto: {
        alt: 'To sjakkspillere ved et brett med navneskilt foran seg, og tilskuere bak dem. Svart-hvitt-bilde fra 1960.',
        caption:
          'Bobby Fischer (til venstre) mot verdensmester Mikhail Tal under sjakk-OL i Leipzig i 1960, året da det amerikanske sjakkforbundet tok i bruk systemet til Elo.',
      },
      recognized: {
        h3: 'Hvorfor er det så anerkjent?',
        body: [
          'I sjakk er tallet blitt selve målestokken. Titlene henger på det: stormestertittelen krever blant annet en rating på 2500.',
        ],
      },
      today: {
        h3: 'Langt utenfor sjakkbrettet',
        body: [
          'I dag brukes samme prinsipp i fotball, basketball, biljard, brettspill og e-sport. Verdensrankingen i fotball for herrer har bygd på ELO siden 2018, og kvinnenes ranking gjør det samme. I tysk bordtennis har alle aktive spillere hatt et lignende ratingtall siden 2011.',
          'Sjakksider og mange nettspill bruker varianter av systemet til matchmaking: du settes opp mot noen som er omtrent like god som deg.',
        ],
      },
      hallPhoto: {
        alt: 'En stor hall med lange rader av sjakkbord og flere hundre spillere.',
        caption: 'Sjakk-OL i Samarkand i 2026. Det internasjonale sjakkforbundet har brukt systemet til Elo siden 1970.',
      },
      photoBy: 'Foto',
      cropped: 'beskåret',
    },
    faq: {
      h2: 'Vanlige spørsmål',
      items: [
        {
          q: 'Hva er en god ELO-rating?',
          a: 'Det kommer an på gruppa. Tallet sier bare noe sammenlignet med de andre som er med. Ligger du over startratingen, har du tatt flere poeng enn du har gitt fra deg.',
        },
        {
          q: 'Kan jeg miste poeng når jeg vinner?',
          a: 'Nei. En seier gir aldri minus. Mot en spiller som er ranket mye lavere, kan seieren gi bare ett poeng, eller ingen når endringen rundes til hele poeng.',
        },
        {
          q: 'Må alle spille like mange kamper?',
          a: 'Nei. Poengene kommer an på hvem du møter og hvordan det går, ikke på hvor mange kamper du har spilt. Derfor fungerer ELO godt i grupper der noen spiller oftere enn andre. Men ratingen til en som har spilt få kamper, er mer usikker.',
        },
        {
          q: 'Er ELO det samme som en vanlig tabell?',
          a: 'Nei. I en vanlig tabell gir hver seier like mye. ELO tar hensyn til hvem du vant over, så en seier mot den beste teller mye mer enn en seier mot den lavest rankede.',
        },
      ],
    },
    app: {
      h2: 'Prøv det med din egen gjeng',
      body: 'Appen ELO Rankings regner ut alt dette for deg. Lag et scoreboard, inviter spillerne med en QR-kode, og registrer kamper med noen få trykk. Scoreboardet ligger i skyen: når noen registrerer en kamp, oppdateres rangeringen live hos alle på lista.',
      pointsHeading: 'Slik regner appen',
      points: [
        'Alle starter på 1000. Med Premium kan du velge et annet tall.',
        'Du velger K-faktor per scoreboard: Treg, Normal eller Rask.',
        'Endringen rundes til hele poeng.',
        'Du bestemmer selv om uavgjort er lov.',
        'Doubles regnes med snittet av hvert lag.',
        'Kalkulatoren på denne siden regner på samme måte.',
      ],
    },
    figures: {
      win: 'Seier gir',
      loss: 'Tap gir',
      chance: 'Vinnersjanse',
      duel: {
        eyebrow: 'Prøv selv',
        prompt: 'Hvem vinner? Trykk på en av dem.',
        again: 'Trykk flere ganger og se sjansene endre seg.',
        kLabel: 'K-faktor 32',
        asExpected: 'Som ventet. Få poeng flyttes.',
        upset: 'En overraskelse. Mange poeng flyttes.',
        even: 'Jevnt på forhånd. Vinneren får rundt halve K-faktoren.',
        reset: 'Start på nytt',
      },
      curve: {
        title: 'Fra ratingforskjell til vinnersjanse',
        caption: 'Dra i glidebryteren og se hvordan ratingforskjellen endrer vinnersjansen. Poengene er regnet med K-faktor 32.',
        slider: 'Forskjell i rating',
        above: 'Du har {n} poeng mer enn motstanderen',
        below: 'Du har {n} poeng mindre enn motstanderen',
        equal: 'Dere har lik rating',
      },
      kChart: {
        title: 'Samme ti kamper, tre K-faktorer',
        caption:
          'En spiller starter på 1000 og møter motstandere på 1000. Sju seire og tre tap gir tre ulike kurver: jo høyere K, jo større svingninger.',
        axis: 'Kamp',
        start: 'Start',
      },
      doubles: {
        title: 'Slik regnes en doubleskamp',
        caption: 'Snittene møtes som to spillere. Begge på laget får samme endring på sin egen rating.',
        teamA: 'Lag A',
        teamB: 'Lag B',
        average: 'Snitt',
        aWins: 'Lag A vinner',
        bWins: 'Lag B vinner',
      },
      origin: [
        {
          year: '1960',
          text: 'Det amerikanske sjakkforbundet tar i bruk systemet. Det erstatter det gamle poengsystemet.',
        },
        {
          year: '1970',
          text: 'Det internasjonale sjakkforbundet følger etter. I mange år regner Elo ut tallene selv.',
        },
        { year: 'I dag', text: 'Tallet brukes i idretter og spill over hele verden, fra sjakk og fotball til e-sport.' },
      ],
      ladder: {
        title: 'Målestokken i sjakk',
        caption: 'Ratingkravene til titlene i det internasjonale sjakkforbundet, og den høyeste ratingen noen har hatt.',
        top: 'Høyeste rating noen gang: Magnus Carlsen, i 2014 og 2019',
        gm: 'Stormester',
        im: 'Internasjonal mester',
        fm: 'FIDE-mester',
        cm: 'Kandidatmester',
        note: 'Stormester og internasjonal mester krever også sterke resultater i turneringer.',
      },
    },
  },

  leaderboard: {
    meta: {
      title: 'Lag en gratis rankingliste med ELO i nettleseren',
      description:
        'Lag en rankingliste rett i nettleseren. Legg til spillere, registrer kamper og se tabellen regnet ut med ELO. Uten konto, og lista lagres bare hos deg.',
    },
    headline: { pre: 'Lag din egen', big: 'rankingliste', post: '' },
    lead: 'Legg til spillerne og registrer hvem som vant. Rangeringen regnes ut med samme ELO-formel som appen.',
    navName: 'Rankingliste',
    card: {
      title: 'Lag en rankingliste i nettleseren',
      body: 'Uten konto og uten nedlasting. Legg til spillere, registrer kamper og se tabellen.',
    },
    fromCalculator: 'Vil du føre en hel liste? Lag en rankingliste',
    ui: {
      loading: 'Henter lista …',
      unnamed: 'Uten navn',
      emptyTitle: 'Start en liste',
      emptyBody: 'Legg til minst to spillere, så kan du registrere den første kampen. Alle starter på 1000.',
      editHeading: 'Rediger lista',
      settings: 'Innstillinger',
      listName: 'Navn på lista',
      listNamePlaceholder: 'Bordtennis på jobben',
      kFactor: 'K-faktor',
      kNames: { 16: 'Treg', 32: 'Normal', 64: 'Rask' },
      kHint: 'Gjelder kampene du registrerer fra nå. Kamper som er registrert, beholder sin K-faktor.',
      allowDraw: 'Tillat uavgjort',
      players: 'Spillere',
      playerCount: '{count} av {max}',
      addPlaceholder: 'Navn på spiller',
      add: 'Legg til',
      rename: 'Gi nytt navn',
      save: 'Lagre',
      cancel: 'Avbryt',
      remove: 'Fjern',
      removeBlocked: 'Har kamper og kan ikke fjernes',
      errEmpty: 'Skriv et navn.',
      errTooLong: 'Navnet kan ha høyst 30 tegn.',
      errDuplicate: 'Det finnes allerede en spiller med det navnet.',
      errFull: 'Lista er full. Den har plass til 100 spillere.',
      newMatch: 'Ny kamp',
      registerMatch: 'Registrer kamp',
      playerA: 'Spiller A',
      playerB: 'Spiller B',
      choosePlayer: 'Velg spiller',
      result: 'Hvem vant?',
      won: '{name} vant',
      draw: 'Uavgjort',
      confirmMatch: 'Registrer kamp',
      needTwoPlayers: 'Legg til minst to spillere for å registrere en kamp.',
      pickTwo: 'Velg to spillere og hvem som vant, så ser du endringen før du bekrefter.',
      matchesFull: 'Lista er full. Den har plass til 2000 kamper.',
      doublesNote: 'Her registrerer du singles. Doubles finnes i appen.',
      standings: 'Tabell',
      colRank: 'Nr.',
      colPlayer: 'Spiller',
      colRating: 'Rating',
      colRecord: 'S-T',
      colRecordDraw: 'S-U-T',
      colLast: 'Sist',
      history: 'Kamphistorikk',
      historyShowing: 'Viser de {shown} siste av {total} kamper.',
      beat: '{winner} slo {loser}',
      drew: '{a} og {b} spilte uavgjort',
      undo: 'Angre siste kamp',
      noMatches: 'Ingen kamper ennå.',
      data: 'Flytt eller tøm lista',
      dataHint: 'Eksporter lista til en fil for å ta vare på den. Importer fila her, i samme eller en annen nettleser, for å få lista tilbake.',
      exportFile: 'Eksporter',
      importFile: 'Importer',
      clear: 'Tøm lista',
      clearConfirm: 'Slette alle spillere og kamper? Det kan ikke angres.',
      yesClear: 'Ja, tøm lista',
      importConfirm: 'Erstatte lista du har nå med «{name}» ({players} spillere, {matches} kamper)?',
      yesReplace: 'Ja, erstatt',
      importErrors: {
        notJson: 'Fila kunne ikke leses. Velg en fil som er eksportert herfra.',
        tooLarge: 'Fila er for stor til å importeres.',
        wrongFormat: 'Dette er ikke en liste som er eksportert herfra.',
        wrongVersion: 'Fila er laget med en annen versjon og kan ikke leses her.',
        tooMany: 'Fila har flere spillere eller kamper enn lista har plass til.',
        invalid: 'Fila inneholder ugyldige data og ble ikke importert.',
      },
    },
    local: {
      h2: 'Lista ligger bare i nettleseren din',
      body: 'Alt lagres på denne enheten. Lista sendes ikke noe sted, og ingen andre ser den. Sletter du nettleserdata, forsvinner den. Eksporter lista hvis du vil ta vare på den eller flytte den.',
    },
    app: {
      h2: 'I appen ligger lista i skyen',
      body: 'Her ligger lista i én nettleser, og bare du registrerer. I ELO Rankings ligger scoreboardet i skyen. Alle har det på sin egen telefon, og når noen registrerer en kamp, oppdateres rangeringen live hos alle.',
      points: [
        'Alle registrerer sine egne kamper',
        'Inviter spillerne med en QR-kode eller en lenke',
        'Egen chat for lista, og varsel når noen går forbi deg',
        'Doubles, der hver spiller har sin egen rating',
        'Du kan bli med i så mange andre scoreboards du vil',
      ],
    },
    faq: {
      h2: 'Vanlige spørsmål',
      items: [
        {
          q: 'Hvor lagres lista?',
          a: 'I nettleseren din, på enheten du bruker nå. Den sendes ikke til oss eller til noen andre. Derfor ser du den ikke på en annen enhet før du har eksportert og importert den.',
        },
        {
          q: 'Kan jeg dele lista med andre?',
          a: 'Du kan eksportere lista som en fil og sende den. Mottakeren importerer fila her og får en kopi. Kopiene oppdaterer ikke hverandre. Skal flere føre samme liste, er det appen som passer.',
        },
        {
          q: 'Regner den likt som appen?',
          a: 'Ja. Samme formel, samme avrunding og de samme tre K-faktorene. Alle starter på 1000.',
        },
        {
          q: 'Hva er forskjellen fra appen?',
          a: 'Her er det én liste, bare singles, og bare du som registrerer. I appen ligger lista i skyen: alle har den på sin egen telefon, og den oppdateres live når noen registrerer en kamp. Appen har også invitasjoner, chat og doubles.',
        },
      ],
    },
  },

  sports: {
    labels: {
      stepsEyebrow: 'Kom i gang',
      faqHeading: 'Vanlige spørsmål',
      eloLinkTitle: 'Slik fungerer ELO-rating',
      eloLinkBody: 'Forklaring, figurer og kalkulator.',
      otherSports: 'Andre idretter',
      breadcrumbHome: 'Forsiden',
    },
    pages: {
      'table-tennis': {
        meta: {
          title: 'Rangering for bordtennis: app for klubb og kontor',
          description:
            'Lag en ELO-rangering for bordtennis i klubben, på kontoret eller i kompisgjengen. Registrer singles og doubles på sekunder, og se hvem som er best.',
        },
        headline: { pre: 'Rangering for', big: 'bordtennis', post: '' },
        lead: 'ELO Rankings holder orden på hvem som er best ved bordet. Dere spiller som vanlig og registrerer vinneren. Scoreboardet ligger i skyen, så rangeringen oppdateres live hos alle på lista.',
        why: {
          h2: 'Hvorfor ELO passer for bordtennis',
          items: [
            {
              title: 'Mange korte kamper',
              body: 'Bordtennis gir mange resultater på en kveld. ELO bruker hvert av dem, så rangeringen tar form raskt.',
            },
            {
              title: 'Ujevn deltakelse er greit',
              body: 'Noen spiller hver uke, andre en gang i måneden. Poengene kommer an på hvem du møter, ikke på hvor ofte du er der.',
            },
            {
              title: 'Det lønner seg å utfordre',
              body: 'En seier mot noen høyere på lista gir mest, og et tap mot dem koster lite.',
            },
          ],
        },
        steps: {
          h2: 'Slik starter dere',
          items: [
            {
              title: 'Opprett et scoreboard',
              body: 'Velg bordtennis og gi scoreboardet et navn. Du kan legge inn spillerne selv som gjester, uten at de trenger konto.',
            },
            {
              title: 'Inviter spillerne',
              body: 'Del en lenke eller en QR-kode. Du kan også skrive ut en QR-plakat og henge den ved bordet.',
            },
            {
              title: 'Registrer kamper',
              body: 'Velg de to spillerne og trykk på vinneren. Rangeringen oppdateres med en gang, og alle ser den på telefonen sin.',
            },
          ],
        },
        sections: [
          {
            h2: 'I klubben',
            body: [
              'Med en intern rangering kan spillerne følge sin egen utvikling gjennom sesongen. De ser hvem de bør utfordre, og nye medlemmer finner nivået sitt.',
              'Du bestemmer selv hvem som får registrere kamper: alle medlemmene, eller bare de som styrer scoreboardet. Når sesongen er slutt, kunngjør du de tre beste i chatten og starter på nytt.',
            ],
          },
          {
            h2: 'På kontoret',
            body: [
              'Heng QR-plakaten ved bordet, så kommer kollegene inn uten at noen må administrere en liste. En kamp i lunsjen tar fem minutter, og registreringen tar fem sekunder.',
              'Hvert scoreboard har sin egen chat, og du kan få varsel når noen går forbi deg på lista.',
            ],
          },
          {
            h2: 'Singles og doubles',
            body: [
              'Appen støtter både singles og doubles på samme scoreboard. I doubles møtes snittet av ratingene på hvert lag, og begge på laget får samme endring.',
              'Hver spiller har sin egen rating, så dere kan bytte makker fritt.',
            ],
          },
        ],
        faq: [
          {
            q: 'Koster det noe?',
            a: 'Appen er gratis å bruke, uten reklame. Du kan registrere så mange kamper du vil, ha ett eget online scoreboard og bli med i så mange andre du vil. Premium er valgfritt og gir blant annet ELO-graf og statistikk mot hver motstander.',
          },
          {
            q: 'Må alle laste ned appen?',
            a: 'Nei. Den som styrer scoreboardet, kan legge inn spillere som gjester og registrere kampene for dem. De som vil, kan senere ta over sin egen plass og beholde rating og historikk.',
          },
          {
            q: 'Registrerer appen sett og poeng?',
            a: 'Nei. Dere registrerer hvem som vant kampen. ELO trenger bare resultatet, og det er det som gjør registreringen så rask.',
          },
          {
            q: 'Hvor mange spillere kan være med?',
            a: 'Et scoreboard har plass til en hel klubb. De fleste grupper har mellom åtte og tretti spillere.',
          },
        ],
      },

      foosball: {
        meta: {
          title: 'Bordfotball (foosball): rangering for kontor og klubb',
          description:
            'Lag en ELO-rangering for bordfotball (foosball). Registrer singles og doubles på sekunder, bytt makker fritt og se hvem som er best ved bordet.',
        },
        headline: { pre: 'Rangering for', big: 'bordfotball', post: '' },
        lead: 'Bordfotball (foosball) spilles ofte to mot to, gjerne med nye makkere fra kamp til kamp. ELO Rankings gir likevel hver spiller sin egen rating. Scoreboardet ligger i skyen, så rangeringen oppdateres live hos alle på lista.',
        why: {
          h2: 'Hvorfor ELO passer for bordfotball',
          items: [
            {
              title: 'Doubles med egne ratinger',
              body: 'Snittet av ratingene på hvert lag møtes, og begge på laget får samme endring. Bytt makker så ofte dere vil.',
            },
            {
              title: 'Rettferdig mot alle nivåer',
              body: 'Slår du et sterkere lag, får du mange poeng. Slår du et svakere, får du få. Det lønner seg ikke å velge lette kamper.',
            },
            {
              title: 'Raskt nok for pausen',
              body: 'Velg spillerne og trykk på vinnerlaget. Det tar noen sekunder.',
            },
          ],
        },
        steps: {
          h2: 'Slik starter dere',
          items: [
            { title: 'Opprett et scoreboard', body: 'Velg Foosball som idrett og slå på doubles. Legg inn spillerne som gjester, eller inviter dem.' },
            { title: 'Heng opp QR-koden', body: 'Skriv ut QR-plakaten og heng den ved bordet, så kommer nye spillere rett inn.' },
            { title: 'Registrer kamper', body: 'Velg de fire spillerne og trykk på laget som vant. Rangeringen oppdateres med en gang, og alle ser den på telefonen sin.' },
          ],
        },
        sections: [
          {
            h2: 'På kontoret',
            body: [
              'Lista viser hvem som leder, også for dem som ikke var med i lunsjen. Chatten på scoreboardet brukes til å avtale kamper, og du kan få varsel når noen går forbi deg.',
            ],
          },
        ],
        faq: [
          {
            q: 'Kan vi spille både singles og doubles?',
            a: 'Ja. Begge deler kan registreres på samme scoreboard, og alle kampene teller på spillerens egen rating.',
          },
          {
            q: 'Registrerer appen målene?',
            a: 'Nei. Dere registrerer hvem som vant. ELO trenger bare resultatet.',
          },
          {
            q: 'Koster det noe?',
            a: 'Appen er gratis å bruke, uten reklame. Premium er valgfritt og gir blant annet ELO-graf og rapporter.',
          },
        ],
      },

      darts: {
        meta: {
          title: 'Rangering for dart: app for klubben og gjengen',
          description:
            'Lag en ELO-rangering for dart i klubben, på puben eller hjemme. Det tar sekunder å registrere hvem som vant, og dere følger rangeringen gjennom sesongen.',
        },
        headline: { pre: 'Rangering for', big: 'dart', post: '' },
        lead: 'ELO Rankings gir dartgjengen en felles rangering i skyen. Dere spiller som vanlig og registrerer hvem som vant, og rangeringen oppdateres live hos alle på lista.',
        why: {
          h2: 'Hvorfor ELO passer for dart',
          items: [
            {
              title: 'Teller hvem du slår',
              body: 'En seier mot den beste i klubben gir mer enn en seier mot en nybegynner. Rangeringen viser styrke, ikke bare antall seire.',
            },
            {
              title: 'Tåler ujevnt oppmøte',
              body: 'Ikke alle er der hver kveld. ELO fungerer selv om spillerne har spilt ulikt antall kamper.',
            },
            {
              title: 'Bruk telleren dere har',
              body: 'Appen er ikke en dartteller. Bruk den dere liker til selve kampen, og registrer bare vinneren i ELO Rankings.',
            },
          ],
        },
        steps: {
          h2: 'Slik starter dere',
          items: [
            { title: 'Opprett et scoreboard', body: 'Velg dart og gi scoreboardet et navn. Legg inn spillerne som gjester, eller inviter dem.' },
            { title: 'Inviter spillerne', body: 'Del en lenke eller en QR-kode, eller heng QR-plakaten ved skiva.' },
            { title: 'Registrer kamper', body: 'Velg de to spillerne og trykk på vinneren. Rangeringen oppdateres med en gang, og alle ser den på telefonen sin.' },
          ],
        },
        sections: [
          {
            h2: 'Gjennom sesongen',
            body: [
              'Du kan avslutte sesongen når du vil, kunngjøre de tre beste i chatten og starte på nytt. Med Premium kan du først lagre en rapport som PDF, tekst eller CSV.',
            ],
          },
        ],
        faq: [
          {
            q: 'Teller appen poeng i 501 eller cricket?',
            a: 'Nei. ELO Rankings registrerer hvem som vant kampen, ikke kastene.',
          },
          {
            q: 'Kan vi spille doubles?',
            a: 'Ja. Doubles kan registreres på samme scoreboard, og hver spiller har sin egen rating.',
          },
          {
            q: 'Koster det noe?',
            a: 'Appen er gratis å bruke, uten reklame. Premium er valgfritt.',
          },
        ],
      },

      pool: {
        meta: {
          title: 'Rangering for biljard: 8-ball, 9-ball og snooker',
          description:
            'Lag en ELO-rangering for biljard i klubben, på puben eller på kontoret. Det tar sekunder å registrere hvem som vant, og dere ser hvem som er best ved bordet.',
        },
        headline: { pre: 'Rangering for', big: 'biljard', post: '' },
        lead: 'ELO Rankings gir biljardgjengen en felles rangering i skyen, uansett om dere spiller 8-ball, 9-ball eller snooker. Når noen registrerer en kamp, oppdateres lista live hos alle.',
        why: {
          h2: 'Hvorfor ELO passer for biljard',
          items: [
            {
              title: 'Teller hvem du slår',
              body: 'En seier mot en høyt ranket spiller gir mange poeng. En seier mot en lavt ranket gir få.',
            },
            {
              title: 'Fungerer for alle spillformer',
              body: 'ELO trenger bare en vinner. Dere kan ha ett scoreboard per spillform, eller ett felles for alt.',
            },
            {
              title: 'Tåler ujevnt oppmøte',
              body: 'Noen spiller hver uke, andre sjelden. Poengene kommer an på motstanderen, ikke antall kamper.',
            },
          ],
        },
        steps: {
          h2: 'Slik starter dere',
          items: [
            { title: 'Opprett et scoreboard', body: 'Velg Biljard eller Pool som idrett og gi scoreboardet et navn. Legg inn spillerne som gjester, eller inviter dem.' },
            { title: 'Inviter spillerne', body: 'Del en lenke eller en QR-kode, eller heng QR-plakaten ved bordet.' },
            { title: 'Registrer kamper', body: 'Velg de to spillerne og trykk på vinneren. Rangeringen oppdateres med en gang, og alle ser den på telefonen sin.' },
          ],
        },
        sections: [
          {
            h2: 'På puben og i klubben',
            body: [
              'Hvert scoreboard har sin egen chat, så det er lett å avtale neste kamp. Du kan få varsel når noen går forbi deg på lista.',
            ],
          },
        ],
        faq: [
          {
            q: 'Kan vi spille doubles?',
            a: 'Ja. Doubles kan registreres på samme scoreboard, og hver spiller har sin egen rating.',
          },
          {
            q: 'Registrerer appen partier eller poeng?',
            a: 'Nei. Dere registrerer hvem som vant kampen. Hvor mange partier en kamp går over, bestemmer dere selv.',
          },
          {
            q: 'Koster det noe?',
            a: 'Appen er gratis å bruke, uten reklame. Premium er valgfritt.',
          },
        ],
      },
    },
  },
}

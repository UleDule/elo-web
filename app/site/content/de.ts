// Tysk speiling av nb.ts (master). Terminologi som i appen og butikkteksten:
// Tabelle (scoreboard), Spiel (kamp), Rangliste, K-Faktor Langsam/Normal/Schnell,
// Einzel und Doppel, du-form.
import type { SiteContent } from './types'

export const de: SiteContent = {
  common: {
    nav: {
      eloRating: 'ELO-Zahl',
      sports: 'Sportarten',
      support: 'Support',
      privacy: 'Datenschutz',
      language: 'Sprache',
      home: 'Startseite',
    },
    sportNames: {
      'table-tennis': 'Tischtennis',
      foosball: 'Tischkicker',
      darts: 'Darts',
      pool: 'Billard',
    },
    download: {
      heading: 'ELO Rankings herunterladen',
      body: 'Kostenlos nutzbar, ohne Werbung. Für iPhone und Android.',
      scan: 'Scannen und herunterladen',
    },
    learn: {
      heading: 'Mehr erfahren',
      eloTitle: 'So funktioniert die ELO-Zahl',
      eloBody: 'Erklärung mit Grafiken zum Ausprobieren, K-Faktor und einem Rechner, der wie die App rechnet.',
      sportsHeading: 'ELO Rankings für deinen Sport',
    },
    footer: {
      tagline: 'Klärt, wer gewinnt',
      explore: 'Entdecken',
      help: 'Hilfe',
    },
  },

  home: {
    title: 'ELO Rankings: Ranglisten-App für Tischtennis, Kicker und Darts',
    description:
      'ELO-Rangliste für Verein, Büro oder Freundeskreis. Trage Spiele in Tischtennis, Schach, Darts, Kicker und Billard ein. Kostenlos für iPhone und Android.',
    online: 'Die Tabelle liegt in der Cloud. Trägt jemand ein Spiel ein, aktualisiert sich die Rangliste live bei allen, die dabei sind.',
  },

  elo: {
    meta: {
      title: 'ELO-Zahl erklärt, mit ELO-Rechner',
      description:
        'Die ELO-Zahl zeigt, wie gut ein Spieler im Vergleich zu anderen ist. So wandern die Punkte, das bewirkt der K-Faktor, daher kommt das System. Mit ELO-Rechner.',
    },
    headline: { pre: 'Die ELO-Zahl', big: 'erklärt', post: '' },
    lead: 'Die ELO-Zahl zeigt, wie gut ein Spieler im Vergleich zu den anderen ist. Sie ergibt sich daraus, gegen wen du gewinnst und verlierst, und nicht nur daraus, wie oft du gewinnst.',
    toCalculator: 'Zum ELO-Rechner',
    players: {
      a: 'Emma',
      b: 'Lukas',
      wins: (name) => `${name} gewinnt`,
    },
    tells: {
      h2: 'Was die Zahl verrät',
      items: [
        {
          title: 'Wie gut du bist',
          body: 'Die Wertung ist ein Maßstab für die Spielstärke. Ganz oben steht, wer sich gegen die anderen in der Gruppe am besten geschlagen hat.',
        },
        {
          title: 'Wer Favorit ist',
          body: 'Der Abstand zwischen zwei Wertungen ist eine Vorhersage. Mit 100 Punkten mehr als dein Gegner gewinnst du voraussichtlich etwa zwei von drei Spielen.',
        },
        {
          title: 'Wer gegen wen spielen sollte',
          body: 'Zwei Spieler mit ähnlicher Wertung ergeben ein ausgeglichenes Spiel. Deshalb wird ELO auch für Matchmaking genutzt: Spiele ansetzen, die in beide Richtungen ausgehen können.',
        },
      ],
      note: 'Die Zahl sagt nur innerhalb der Gruppe etwas aus, in der sie berechnet wurde. 1200 im Tischtennis im Büro und 1200 im Schach lassen sich nicht vergleichen.',
    },
    how: {
      h2: 'So wandern die Punkte',
      body: [
        'Nach jedem Spiel wird das Ergebnis mit der Vorhersage verglichen. Der Sieger bekommt Punkte, der Verlierer gibt genauso viele ab. Hat der Favorit das Erwartete getan, wandern wenige Punkte. Gewinnt der Außenseiter, wandern viele.',
        'So korrigiert sich die Zahl selbst. Ist deine Wertung zu niedrig, gewinnst du öfter als erwartet und kletterst. Ist sie zu hoch, verlierst du Punkte, bis sie passt. Nach einigen Spielen stehen alle ungefähr dort, wo sie hingehören.',
        'Deshalb zählt, wen du schlägst. Ein Sieg gegen den Besten der Gruppe bringt viele Punkte, ein Sieg gegen einen Anfänger fast keine.',
      ],
    },
    formula: {
      h2: 'Die Formel',
      intro: 'Die Rechnung hat zwei Schritte. Zuerst wird aus dem Wertungsunterschied das erwartete Ergebnis berechnet. Dann wird die Wertung an das tatsächliche Ergebnis angepasst.',
      expectedLabel: 'Erwartetes Ergebnis',
      expected: 'E = 1 / (1 + 10^((Wertung des Gegners − deine Wertung) / 400))',
      newLabel: 'Neue Wertung',
      updated: 'neue Wertung = alte Wertung + K × (Ergebnis − E)',
      legend: [
        'Das Ergebnis ist 1 für einen Sieg, 0,5 für ein Unentschieden und 0 für eine Niederlage.',
        'E ist eine Zahl zwischen 0 und 1. Ein Wert von 0,64 bedeutet, dass du voraussichtlich 64 Prozent der Punkte holst.',
        'K ist der K-Faktor. Er bestimmt, wie viel ein einzelnes Spiel bewegen kann.',
        '400 ist eine feste Skala: Mit 400 Punkten mehr als dein Gegner gewinnst du voraussichtlich etwa zehn von elf Spielen.',
      ],
    },
    kFactor: {
      h2: 'Was ist der K-Faktor?',
      body: [
        'Der K-Faktor bestimmt, wie stark ein einzelnes Spiel die Wertung verändern kann. Mit hohem K geht es schnell auf und ab. Mit niedrigem K ist die Rangliste ruhiger und braucht mehr Spiele, um sich zu ändern.',
        'Welches K passt, hängt davon ab, wie oft ihr spielt. Im Spitzenschach liegt der K-Faktor bei 10, die Wertung der Besten bewegt sich also langsam.',
      ],
      equalLabel: 'Ein Sieg gegen einen gleich starken Spieler bringt',
      rows: [
        { name: 'Langsam', k: 16, fits: 'Für Gruppen, die viel spielen und eine stabile Rangliste wollen.' },
        { name: 'Normal', k: 32, fits: 'Die übliche Wahl. Passt für die meisten.' },
        { name: 'Schnell', k: 64, fits: 'Für Gruppen, die selten spielen oder jedes Spiel spüren wollen.' },
      ],
    },
    calculator: {
      h2: 'ELO-Rechner',
      intro: 'Gib zwei Wertungen ein, wähle Ergebnis und K-Faktor und sieh, was das Spiel bringt.',
      playerA: 'Spieler A',
      playerB: 'Spieler B',
      rating: 'Wertung',
      result: 'Ergebnis',
      aWins: 'A gewinnt',
      draw: 'Unentschieden',
      bWins: 'B gewinnt',
      kFactor: 'K-Faktor',
      kNames: { 16: 'Langsam', 32: 'Normal', 64: 'Schnell' },
      winChance: 'Siegchance',
      newRating: 'Neue Wertung',
      change: 'Änderung',
      note: 'Die Siegchance ist das erwartete Ergebnis aus der Formel oben. Im Doppel verwendest du den Durchschnitt der Wertungen jedes Teams.',
    },
    good: {
      h2: 'Gut zu wissen',
      items: [
        {
          h3: 'Startwertung',
          body: 'Alle beginnen mit derselben Zahl, zum Beispiel 1000. Die Zahl selbst bedeutet nichts. Aussagekräftig ist der Abstand zwischen den Spielern. Ein starker neuer Spieler klettert schnell, weil Siege gegen höher eingestufte Spieler viele Punkte bringen.',
        },
        {
          h3: 'Unentschieden',
          body: 'Ein Unentschieden zählt für beide als halber Sieg. Sind die Spieler gleich eingestuft, wandern keine Punkte. Ist einer höher eingestuft, gehen ein paar Punkte an den anderen.',
        },
        {
          h3: 'Doppel',
          body: 'Üblich ist, im Doppel für jedes Team den Durchschnitt der Wertungen zu bilden und die beiden Durchschnitte gegeneinander antreten zu lassen, als wären es zwei Spieler. Beide Spieler eines Teams bekommen dieselbe Änderung, aber jeder behält seine eigene Wertung. Ihr könnt also von Spiel zu Spiel den Partner wechseln.',
        },
      ],
    },
    history: {
      h2: 'Woher kommt ELO?',
      intro: [
        'ELO ist keine Abkürzung, sondern ein Nachname. Arpad Elo wurde 1903 in Ungarn geboren und zog als Kind mit seinen Eltern in die USA. Von 1926 bis 1969 unterrichtete er Physik an der Marquette University in Milwaukee und war zugleich einer der stärksten Schachspieler des Bundesstaats: Die Meisterschaft von Wisconsin gewann er achtmal.',
        'Der US-Schachverband hatte bereits ein Punktesystem, das aber manchmal Zahlen lieferte, die viele für irreführend hielten. Elo baute ein neues auf Statistik auf: Der Abstand zwischen zwei Zahlen sagt, wie oft der eine den anderen voraussichtlich schlägt.',
      ],
      duelPhoto: {
        alt: 'Zwei Schachspieler an einem Brett mit Namensschildern, dahinter Zuschauer. Schwarz-Weiß-Foto von 1960.',
        caption:
          'Bobby Fischer (links) gegen Weltmeister Michail Tal bei der Schacholympiade 1960 in Leipzig, dem Jahr, in dem der US-Schachverband das System von Elo einführte.',
      },
      recognized: {
        h3: 'Warum ist es so anerkannt?',
        body: [
          'Das System ist einfach: eine Formel, und ein Spiel lässt sich mit dem Taschenrechner ausrechnen. Trotzdem berücksichtigt es, gegen wen du spielst, es sagt vorher, wie ein Spiel voraussichtlich ausgeht, und es korrigiert sich selbst, wenn ein Spieler besser oder schlechter wird.',
          'Im Schach ist die Zahl zum Maßstab schlechthin geworden. An ihr hängen die Titel: Für den Großmeistertitel braucht man unter anderem eine Wertung von 2500.',
        ],
      },
      today: {
        h3: 'Weit über das Schachbrett hinaus',
        body: [
          'Heute wird dasselbe Prinzip im Tennis, Fußball, Basketball, Billard, bei Brettspielen und im E-Sport verwendet. Die Fußball-Weltrangliste der Männer beruht seit 2018 auf ELO, die der Frauen ebenfalls. Im deutschen Tischtennis hat seit 2011 jeder aktive Spieler mit dem TTR-Wert eine ähnliche Wertungszahl.',
          'Im Netz ist das längst Alltag. Schachseiten und viele Onlinespiele nutzen Varianten des Systems für das Matchmaking: Du bekommst jemanden zugeteilt, der ungefähr so gut ist wie du.',
        ],
      },
      hallPhoto: {
        alt: 'Eine große Halle mit langen Reihen von Schachtischen und mehreren hundert Spielern.',
        caption: 'Die Schacholympiade 2026 in Samarkand. Der Weltschachverband nutzt das System von Elo seit 1970.',
      },
      photoBy: 'Foto',
      cropped: 'zugeschnitten',
    },
    faq: {
      h2: 'Häufige Fragen',
      items: [
        {
          q: 'Was ist eine gute ELO-Zahl?',
          a: 'Das hängt von der Gruppe ab. Die Zahl sagt nur etwas im Vergleich zu den anderen aus, die mitspielen. Liegst du über der Startwertung, hast du mehr Punkte geholt als abgegeben.',
        },
        {
          q: 'Kann ich Punkte verlieren, wenn ich gewinne?',
          a: 'Nein. Ein Sieg kostet nie Punkte. Gegen einen deutlich niedriger eingestuften Spieler kann der Sieg nur einen Punkt bringen, oder keinen, wenn die Änderung auf ganze Punkte gerundet wird.',
        },
        {
          q: 'Müssen alle gleich viele Spiele machen?',
          a: 'Nein. Die Punkte hängen davon ab, gegen wen du spielst und wie es ausgeht, nicht davon, wie viele Spiele du gemacht hast. Deshalb funktioniert ELO gut in Gruppen, in denen manche öfter spielen als andere.',
        },
        {
          q: 'Ist ELO dasselbe wie eine Ligatabelle?',
          a: 'Nein. Eine Ligatabelle zählt Siege. ELO berücksichtigt, gegen wen du gewonnen hast. Ein Sieg gegen den Besten zählt also viel mehr als ein Sieg gegen den am niedrigsten eingestuften Spieler.',
        },
      ],
    },
    app: {
      h2: 'Probier es mit deiner eigenen Gruppe',
      body: 'Die App ELO Rankings rechnet das alles für dich aus. Erstelle eine Tabelle, lade die Spieler per QR-Code ein und trage Spiele mit wenigen Fingertipps ein. Die Tabelle liegt in der Cloud: Trägt jemand ein Spiel ein, aktualisiert sich die Rangliste live bei allen, die dabei sind.',
      pointsHeading: 'So rechnet die App',
      points: [
        'Alle starten bei 1000. Mit Premium kannst du eine andere Zahl wählen.',
        'Du wählst den K-Faktor pro Tabelle: Langsam, Normal oder Schnell.',
        'Die Änderung wird auf ganze Punkte gerundet.',
        'Du entscheidest, ob Unentschieden erlaubt sind.',
        'Im Doppel zählt der Durchschnitt jedes Teams.',
        'Der Rechner auf dieser Seite rechnet genauso.',
      ],
    },
    figures: {
      win: 'Bei Sieg',
      loss: 'Bei Niederlage',
      chance: 'Siegchance',
      duel: {
        eyebrow: 'Probier es aus',
        prompt: 'Wer gewinnt? Tippe auf einen der beiden.',
        again: 'Tippe mehrmals und sieh, wie sich die Chancen verschieben.',
        kLabel: 'K-Faktor 32',
        asExpected: 'Wie erwartet. Wenige Punkte wandern.',
        upset: 'Eine Überraschung. Viele Punkte wandern.',
        even: 'Vorher ausgeglichen. Etwa der halbe K-Faktor wandert.',
        reset: 'Neu starten',
      },
      curve: {
        title: 'Vom Wertungsunterschied zur Siegchance',
        caption: 'Die Formel für das erwartete Ergebnis, gezeichnet. Zieh am Regler. Die Punkte sind mit K-Faktor 32 gerechnet.',
        slider: 'Wertungsunterschied',
        above: 'Du liegst {n} Punkte über deinem Gegner',
        below: 'Du liegst {n} Punkte unter deinem Gegner',
        equal: 'Ihr habt die gleiche Wertung',
      },
      kChart: {
        title: 'Dieselben zehn Spiele, drei K-Faktoren',
        caption:
          'Ein Spieler startet bei 1000 und trifft auf Gegner mit 1000. Sieben Siege und drei Niederlagen ergeben drei verschiedene Kurven: Je höher K, desto größer die Ausschläge.',
        axis: 'Spiel',
        start: 'Start',
      },
      doubles: {
        title: 'Ein Doppel, durchgerechnet',
        caption:
          'Die Durchschnitte treten gegeneinander an, als wären es zwei Spieler. Beide Spieler eines Teams bekommen dieselbe Änderung auf ihre eigene Wertung.',
        teamA: 'Team A',
        teamB: 'Team B',
        average: 'Durchschnitt',
        aWins: 'Team A gewinnt',
        bWins: 'Team B gewinnt',
      },
      origin: [
        {
          year: '1960',
          text: 'Der US-Schachverband führt das System ein. Es gilt bald als fairer und genauer als das alte.',
        },
        {
          year: '1970',
          text: 'Der Weltschachverband folgt. Bis Mitte der 1980er-Jahre rechnet Elo die Zahlen selbst aus.',
        },
        {
          year: 'Heute',
          text: 'Die Zahl wird weltweit in Sportarten und Spielen verwendet, vom Schach über Fußball bis zum E-Sport.',
        },
      ],
      ladder: {
        title: 'Der Maßstab im Schach',
        caption: 'Die Wertungen, die der Weltschachverband für seine Titel verlangt, und die höchste Wertung, die je erreicht wurde.',
        top: 'Höchste Wertung aller Zeiten: Magnus Carlsen, 2014 und 2019',
        gm: 'Großmeister',
        im: 'Internationaler Meister',
        fm: 'FIDE-Meister',
        cm: 'Meisterkandidat',
        note: 'Großmeister und Internationaler Meister verlangen außerdem starke Turnierergebnisse.',
      },
    },
  },

  leaderboard: {
    meta: {
      title: 'Rangliste mit ELO im Browser erstellen',
      description:
        'Erstelle direkt im Browser eine Rangliste mit ELO. Lege Spieler an, trage Spiele ein und sieh die Tabelle. Die Liste bleibt bei dir, mit Export und Import.',
    },
    headline: { pre: 'Erstelle deine eigene', big: 'Rangliste', post: '' },
    lead: 'Lege die Spieler an und trage ein, wer gewonnen hat. Die Rangliste wird mit derselben ELO-Formel berechnet wie in der App.',
    navName: 'Rangliste',
    card: {
      title: 'Erstelle eine Rangliste im Browser',
      body: 'Ohne Konto und ohne Download. Lege Spieler an, trage Spiele ein und sieh dir die Tabelle an.',
    },
    fromCalculator: 'Du willst eine ganze Liste führen? Erstelle eine Rangliste',
    ui: {
      loading: 'Liste wird geladen …',
      unnamed: 'Ohne Namen',
      emptyTitle: 'Liste starten',
      emptyBody: 'Lege mindestens zwei Spieler an, dann kannst du das erste Spiel eintragen. Alle starten bei 1000.',
      editHeading: 'Liste bearbeiten',
      settings: 'Einstellungen',
      listName: 'Name der Liste',
      listNamePlaceholder: 'Tischtennis im Büro',
      kFactor: 'K-Faktor',
      kNames: { 16: 'Langsam', 32: 'Normal', 64: 'Schnell' },
      kHint: 'Gilt für Spiele, die du ab jetzt einträgst. Bereits eingetragene Spiele behalten ihren K-Faktor.',
      allowDraw: 'Unentschieden zulassen',
      players: 'Spieler',
      playerCount: '{count} von {max}',
      addPlaceholder: 'Name des Spielers',
      add: 'Hinzufügen',
      rename: 'Umbenennen',
      save: 'Speichern',
      cancel: 'Abbrechen',
      remove: 'Entfernen',
      removeBlocked: 'Hat eingetragene Spiele und kann nicht entfernt werden',
      errEmpty: 'Gib einen Namen ein.',
      errTooLong: 'Der Name darf höchstens 30 Zeichen haben.',
      errDuplicate: 'Es gibt schon einen Spieler mit diesem Namen.',
      errFull: 'Die Liste hat Platz für 100 Spieler.',
      newMatch: 'Neues Spiel',
      registerMatch: 'Spiel eintragen',
      playerA: 'Spieler A',
      playerB: 'Spieler B',
      choosePlayer: 'Spieler wählen',
      result: 'Wer hat gewonnen?',
      won: '{name} hat gewonnen',
      draw: 'Unentschieden',
      confirmMatch: 'Spiel eintragen',
      needTwoPlayers: 'Lege mindestens zwei Spieler an, um ein Spiel einzutragen.',
      pickTwo: 'Wähle zwei Spieler und den Gewinner. Du siehst die Änderung, bevor du bestätigst.',
      matchesFull: 'Die Liste hat Platz für 2000 Spiele.',
      doublesNote: 'Hier trägst du Einzel ein. Doppel gibt es in der App.',
      standings: 'Tabelle',
      colRank: 'Nr.',
      colPlayer: 'Spieler',
      colRating: 'Wertung',
      colRecord: 'S-N',
      colRecordDraw: 'S-U-N',
      colLast: 'Zuletzt',
      history: 'Spielhistorie',
      historyShowing: 'Die letzten {shown} von {total} Spielen.',
      beat: '{winner} hat {loser} geschlagen',
      drew: '{a} und {b} haben unentschieden gespielt',
      undo: 'Letztes Spiel rückgängig machen',
      noMatches: 'Noch keine Spiele.',
      data: 'Liste mitnehmen oder leeren',
      dataHint: 'Der Export ist eine Datendatei. Importiere sie hier, im selben oder in einem anderen Browser, um die Liste zurückzubekommen.',
      exportFile: 'Exportieren',
      importFile: 'Importieren',
      clear: 'Liste leeren',
      clearConfirm: 'Alle Spieler und Spiele löschen? Das lässt sich nicht rückgängig machen.',
      yesClear: 'Ja, Liste leeren',
      importConfirm: 'Deine jetzige Liste durch „{name}“ ersetzen ({players} Spieler, {matches} Spiele)?',
      yesReplace: 'Ja, ersetzen',
      importErrors: {
        notJson: 'Die Datei konnte nicht gelesen werden. Wähle eine Datei, die hier exportiert wurde.',
        tooLarge: 'Die Datei ist zu groß für eine Liste, die hier exportiert wurde.',
        wrongFormat: 'Das ist keine Liste, die hier exportiert wurde.',
        wrongVersion: 'Die Datei stammt aus einer anderen Version und kann hier nicht gelesen werden.',
        tooMany: 'Die Datei enthält mehr Spieler oder Spiele, als in die Liste passen.',
        invalid: 'Die Datei enthält fehlerhafte Daten und wurde nicht importiert.',
      },
    },
    local: {
      h2: 'Die Liste liegt nur in deinem Browser',
      body: 'Alles wird auf diesem Gerät gespeichert. Nichts wird irgendwohin gesendet, und niemand sonst sieht die Liste. Wenn du die Browserdaten löschst, ist sie weg. Exportiere die Liste, wenn du sie behalten oder mitnehmen willst.',
    },
    app: {
      h2: 'In der App liegt die Liste in der Cloud',
      body: 'Hier ist die Liste an einen Browser gebunden, und nur du trägst Spiele ein. In ELO Rankings liegt die Tabelle in der Cloud. Alle haben sie auf dem eigenen Handy, und trägt jemand ein Spiel ein, aktualisiert sich die Rangliste live bei allen.',
      points: [
        'Alle tragen ihre eigenen Spiele ein',
        'Spieler per QR-Code oder Link einladen',
        'Ein eigener Chat für die Liste und eine Benachrichtigung, wenn dich jemand überholt',
        'Doppel, bei dem jeder Spieler seine eigene Wertung hat',
        'Du kannst beliebig vielen anderen Tabellen beitreten',
      ],
    },
    faq: {
      h2: 'Häufige Fragen',
      items: [
        {
          q: 'Wo wird die Liste gespeichert?',
          a: 'In deinem Browser, auf dem Gerät, das du gerade benutzt. Sie wird weder an uns noch an jemand anderen gesendet. Deshalb siehst du sie auf einem anderen Gerät erst, wenn du sie exportiert und importiert hast.',
        },
        {
          q: 'Kann ich die Liste mit anderen teilen?',
          a: 'Du kannst die Liste als Datei exportieren und verschicken. Der Empfänger importiert die Datei hier und bekommt eine Kopie. Die Kopien sind danach nicht miteinander verbunden. Wenn mehrere dieselbe Liste führen wollen, ist die App das Richtige.',
        },
        {
          q: 'Wird hier genauso gerechnet wie in der App?',
          a: 'Ja. Dieselbe Formel, dieselbe Rundung und dieselben drei K-Faktoren. Alle starten bei 1000.',
        },
        {
          q: 'Was ist der Unterschied zur App?',
          a: 'Hier gibt es genau eine Liste, nur Einzel, und nur du trägst Spiele ein. In der App liegt die Liste in der Cloud: Alle haben sie auf dem eigenen Handy, und sie aktualisiert sich live, wenn jemand ein Spiel einträgt. Die App hat außerdem Einladungen, Chat und Doppel.',
        },
      ],
    },
  },

  sports: {
    labels: {
      stepsEyebrow: 'Erste Schritte',
      faqHeading: 'Häufige Fragen',
      eloLinkTitle: 'So funktioniert die ELO-Zahl',
      eloLinkBody: 'Erklärung, Grafiken und Rechner.',
      otherSports: 'Weitere Sportarten',
      breadcrumbHome: 'Startseite',
    },
    pages: {
      'table-tennis': {
        meta: {
          title: 'Tischtennis-Rangliste: App für Verein und Büro',
          description:
            'Erstelle eine ELO-Rangliste für Tischtennis im Verein, im Büro oder im Freundeskreis. Trage Einzel und Doppel in Sekunden ein und sieh, wer am besten ist.',
        },
        headline: { pre: 'Rangliste für', big: 'Tischtennis', post: '' },
        lead: 'ELO Rankings behält den Überblick darüber, wer an der Platte am besten ist. Ihr spielt wie gewohnt und tragt den Gewinner ein. Die Tabelle liegt in der Cloud, und die Rangliste aktualisiert sich live bei allen, die dabei sind.',
        why: {
          h2: 'Warum ELO zu Tischtennis passt',
          items: [
            {
              title: 'Viele kurze Spiele',
              body: 'Tischtennis liefert an einem Abend viele Ergebnisse. ELO nutzt jedes davon, deshalb wird die Rangliste schnell aussagekräftig.',
            },
            {
              title: 'Unregelmäßige Teilnahme ist kein Problem',
              body: 'Manche spielen jede Woche, andere einmal im Monat. Die Punkte hängen davon ab, gegen wen du spielst, nicht davon, wie oft du da bist.',
            },
            {
              title: 'Herausfordern lohnt sich',
              body: 'Ein Sieg gegen jemanden weiter oben bringt am meisten. Das sorgt für mehr enge Spiele und weniger Diskussionen darüber, wer eigentlich am besten ist.',
            },
          ],
        },
        steps: {
          h2: 'So legt ihr los',
          items: [
            {
              title: 'Tabelle erstellen',
              body: 'Wähle Tischtennis und gib der Tabelle einen Namen. Du kannst die Spieler selbst als Gäste anlegen, sie brauchen dafür kein Konto.',
            },
            {
              title: 'Spieler einladen',
              body: 'Teile einen Link oder einen QR-Code. Du kannst auch ein QR-Poster ausdrucken und neben der Platte aufhängen.',
            },
            {
              title: 'Spiele eintragen',
              body: 'Wähle die beiden Spieler und tippe auf den Gewinner. Die Rangliste aktualisiert sich sofort, und alle sehen sie auf ihrem Handy.',
            },
          ],
        },
        sections: [
          {
            h2: 'Im Verein',
            body: [
              'Eine interne Rangliste gibt den Trainingsabenden einen roten Faden. Die Spieler sehen, wen sie herausfordern sollten, und neue Mitglieder finden schnell ihr Niveau. Das Prinzip kennen viele Vereinsspieler schon vom TTR-Wert, der ebenfalls auf dem ELO-System aufbaut.',
              'Du entscheidest, wer Spiele eintragen darf: alle Mitglieder oder nur, wer die Tabelle verwaltet. Am Ende der Saison gibst du die besten drei im Chat bekannt und startest neu.',
            ],
          },
          {
            h2: 'Im Büro',
            body: [
              'Häng das QR-Poster neben die Platte, dann kommen die Kollegen dazu, ohne dass jemand eine Liste pflegen muss. Ein Spiel in der Mittagspause dauert fünf Minuten, das Eintragen fünf Sekunden.',
              'Jede Tabelle hat ihren eigenen Chat, und du kannst dich benachrichtigen lassen, wenn dich jemand überholt.',
            ],
          },
          {
            h2: 'Einzel und Doppel',
            body: [
              'Die App unterstützt Einzel und Doppel in derselben Tabelle. Im Doppel treten die Durchschnitte der Wertungen beider Teams gegeneinander an, und beide Spieler eines Teams bekommen dieselbe Änderung.',
              'Jeder Spieler hat seine eigene Wertung, ihr könnt die Partner also frei wechseln.',
            ],
          },
        ],
        faq: [
          {
            q: 'Kostet das etwas?',
            a: 'Die App ist kostenlos nutzbar, ohne Werbung. Du kannst so viele Spiele eintragen, wie du willst, eine eigene Online-Tabelle haben und beliebig vielen anderen beitreten. Premium ist optional und bietet unter anderem den ELO-Verlauf als Grafik und Statistik pro Gegner.',
          },
          {
            q: 'Müssen alle die App herunterladen?',
            a: 'Nein. Wer die Tabelle verwaltet, kann Spieler als Gäste anlegen und ihre Spiele für sie eintragen. Wer möchte, kann später seinen eigenen Platz übernehmen und behält Wertung und Spielhistorie.',
          },
          {
            q: 'Erfasst die App Sätze und Punkte?',
            a: 'Nein. Ihr tragt ein, wer das Spiel gewonnen hat. ELO braucht nur das Ergebnis, und genau das macht das Eintragen so schnell.',
          },
          {
            q: 'Wie viele Spieler können mitmachen?',
            a: 'Eine Tabelle hat Platz für einen ganzen Verein. Die meisten Gruppen haben zwischen acht und dreißig Spieler.',
          },
        ],
      },

      foosball: {
        meta: {
          title: 'Tischkicker-Rangliste: App für Büro und Verein',
          description:
            'Erstelle eine ELO-Rangliste für Tischkicker. Trage Einzel und Doppel in Sekunden ein, auch mit wechselnden Partnern, und sieh, wer am Tisch am besten ist.',
        },
        headline: { pre: 'Rangliste für', big: 'Tischkicker', post: '' },
        lead: 'Tischfußball wird meist zwei gegen zwei gespielt, jedes Mal mit neuen Partnern. ELO Rankings gibt trotzdem jedem Spieler seine eigene Wertung. Die Tabelle liegt in der Cloud, und die Rangliste aktualisiert sich live bei allen, die dabei sind.',
        why: {
          h2: 'Warum ELO zu Tischkicker passt',
          items: [
            {
              title: 'Doppel mit eigenen Wertungen',
              body: 'Die Durchschnitte der Wertungen beider Teams treten gegeneinander an, und beide Spieler eines Teams bekommen dieselbe Änderung. Wechselt die Partner, so oft ihr wollt.',
            },
            {
              title: 'Fair für jedes Niveau',
              body: 'Schlägst du ein stärkeres Team, bekommst du viele Punkte. Schlägst du ein schwächeres, bekommst du wenige. Leichte Gegner auszusuchen lohnt sich nicht.',
            },
            {
              title: 'Schnell genug für die Pause',
              body: 'Spieler auswählen, auf das Siegerteam tippen. Das dauert ein paar Sekunden, deshalb wird es auch wirklich gemacht.',
            },
          ],
        },
        steps: {
          h2: 'So legt ihr los',
          items: [
            { title: 'Tabelle erstellen', body: 'Wähle Tischfußball und schalte Doppel ein. Lege die Spieler als Gäste an oder lade sie ein.' },
            { title: 'QR-Code aufhängen', body: 'Drucke das QR-Poster aus und häng es neben den Tisch, dann kommen neue Spieler direkt dazu.' },
            { title: 'Spiele eintragen', body: 'Wähle die vier Spieler und tippe auf das Team, das gewonnen hat. Die Rangliste aktualisiert sich sofort, und alle sehen sie auf ihrem Handy.' },
          ],
        },
        sections: [
          {
            h2: 'Im Büro',
            body: [
              'Eine Rangliste macht den Tisch zu mehr als einem Zeitvertreib. Im Chat der Tabelle werden Spiele verabredet, und du kannst dich benachrichtigen lassen, wenn dich jemand überholt.',
            ],
          },
        ],
        faq: [
          {
            q: 'Können wir Einzel und Doppel spielen?',
            a: 'Ja. Beides lässt sich in derselben Tabelle eintragen, und jedes Spiel zählt für die eigene Wertung des Spielers.',
          },
          {
            q: 'Erfasst die App die Tore?',
            a: 'Nein. Ihr tragt ein, welches Team gewonnen hat. ELO braucht nur das Ergebnis.',
          },
          {
            q: 'Kostet das etwas?',
            a: 'Die App ist kostenlos nutzbar, ohne Werbung. Premium ist optional und bietet unter anderem den ELO-Verlauf als Grafik und Berichte.',
          },
        ],
      },

      darts: {
        meta: {
          title: 'Darts-Rangliste: App für Verein und Freunde',
          description:
            'Erstelle eine ELO-Rangliste für Darts im Verein, in der Kneipe oder zu Hause. Trage in Sekunden den Gewinner ein und verfolge den Stand durch die Saison.',
        },
        headline: { pre: 'Rangliste für', big: 'Darts', post: '' },
        lead: 'ELO Rankings gibt deiner Dartrunde eine gemeinsame Rangliste in der Cloud. Ihr spielt wie gewohnt und tragt ein, wer gewonnen hat, und die Rangliste aktualisiert sich live bei allen, die dabei sind.',
        why: {
          h2: 'Warum ELO zu Darts passt',
          items: [
            {
              title: 'Es zählt, wen du schlägst',
              body: 'Ein Sieg gegen den Besten im Verein bringt mehr als ein Sieg gegen einen Anfänger. Die Rangliste zeigt die Spielstärke, nicht nur die Zahl der Siege.',
            },
            {
              title: 'Kommt mit unregelmäßiger Teilnahme klar',
              body: 'Nicht alle sind jeden Abend da. ELO funktioniert auch, wenn die Spieler unterschiedlich viele Spiele gemacht haben.',
            },
            {
              title: 'Ergänzt euren Dartzähler',
              body: 'Die App ist kein Dartzähler. Nutzt für das Spiel selbst den Zähler, den ihr mögt, und tragt in ELO Rankings nur den Gewinner ein.',
            },
          ],
        },
        steps: {
          h2: 'So legt ihr los',
          items: [
            { title: 'Tabelle erstellen', body: 'Wähle Darts und gib der Tabelle einen Namen. Lege die Spieler als Gäste an oder lade sie ein.' },
            { title: 'Spieler einladen', body: 'Teile einen Link oder einen QR-Code, oder häng das QR-Poster neben die Scheibe.' },
            { title: 'Spiele eintragen', body: 'Wähle die beiden Spieler und tippe auf den Gewinner. Die Rangliste aktualisiert sich sofort, und alle sehen sie auf ihrem Handy.' },
          ],
        },
        sections: [
          {
            h2: 'Durch die Saison',
            body: [
              'Du kannst die Saison jederzeit beenden, die besten drei im Chat bekannt geben und neu starten. Mit Premium kannst du vorher einen Bericht speichern, als PDF, Text oder CSV.',
            ],
          },
        ],
        faq: [
          {
            q: 'Zählt die App die Punkte bei 501 oder Cricket?',
            a: 'Nein. ELO Rankings erfasst, wer das Spiel gewonnen hat, nicht die Würfe.',
          },
          {
            q: 'Können wir Doppel spielen?',
            a: 'Ja. Doppel lassen sich in derselben Tabelle eintragen, und jeder Spieler hat seine eigene Wertung.',
          },
          {
            q: 'Kostet das etwas?',
            a: 'Die App ist kostenlos nutzbar, ohne Werbung. Premium ist optional.',
          },
        ],
      },

      pool: {
        meta: {
          title: 'Billard-Rangliste: 8-Ball, 9-Ball und Snooker',
          description:
            'Erstelle eine ELO-Rangliste für Billard im Verein, in der Kneipe oder im Büro. Trage in Sekunden den Gewinner ein und sieh, wer am Tisch am besten ist.',
        },
        headline: { pre: 'Rangliste für', big: 'Billard', post: '' },
        lead: 'ELO Rankings gibt deiner Billardrunde eine gemeinsame Rangliste in der Cloud, egal ob ihr 8-Ball, 9-Ball oder Snooker spielt. Trägt jemand ein Spiel ein, aktualisiert sie sich live bei allen, die dabei sind.',
        why: {
          h2: 'Warum ELO zu Billard passt',
          items: [
            {
              title: 'Es zählt, wen du schlägst',
              body: 'Ein Sieg gegen einen hoch eingestuften Spieler bringt viele Punkte. Ein Sieg gegen einen niedrig eingestuften bringt wenige.',
            },
            {
              title: 'Funktioniert für jede Spielart',
              body: 'ELO braucht nur einen Gewinner. Ihr könnt eine Tabelle pro Spielart führen oder eine gemeinsame für alles.',
            },
            {
              title: 'Kommt mit unregelmäßiger Teilnahme klar',
              body: 'Manche spielen jede Woche, andere selten. Die Punkte hängen vom Gegner ab, nicht von der Zahl der Spiele.',
            },
          ],
        },
        steps: {
          h2: 'So legt ihr los',
          items: [
            { title: 'Tabelle erstellen', body: 'Wähle Billard oder Pool und gib der Tabelle einen Namen. Lege die Spieler als Gäste an oder lade sie ein.' },
            { title: 'Spieler einladen', body: 'Teile einen Link oder einen QR-Code, oder häng das QR-Poster neben den Tisch.' },
            { title: 'Spiele eintragen', body: 'Wähle die beiden Spieler und tippe auf den Gewinner. Die Rangliste aktualisiert sich sofort, und alle sehen sie auf ihrem Handy.' },
          ],
        },
        sections: [
          {
            h2: 'In der Kneipe und im Verein',
            body: [
              'Jede Tabelle hat ihren eigenen Chat, so lässt sich das nächste Spiel leicht verabreden. Du kannst dich benachrichtigen lassen, wenn dich jemand überholt.',
            ],
          },
        ],
        faq: [
          {
            q: 'Können wir Doppel spielen?',
            a: 'Ja. Doppel lassen sich in derselben Tabelle eintragen, und jeder Spieler hat seine eigene Wertung.',
          },
          {
            q: 'Erfasst die App Frames oder Punkte?',
            a: 'Nein. Ihr tragt ein, wer das Spiel gewonnen hat. Wie viele Frames ein Spiel hat, entscheidet ihr selbst.',
          },
          {
            q: 'Kostet das etwas?',
            a: 'Die App ist kostenlos nutzbar, ohne Werbung. Premium ist optional.',
          },
        ],
      },
    },
  },
}

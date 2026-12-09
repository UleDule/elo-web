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
      eloBody: 'Erklärung mit Rechenbeispiel, K-Faktor und einem Rechner, der wie die App rechnet.',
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
  },

  elo: {
    meta: {
      title: 'ELO-Zahl erklärt, mit ELO-Rechner',
      description:
        'Was die ELO-Zahl ist, wie nach jedem Spiel Punkte wandern und was der K-Faktor bewirkt. Dazu ein ELO-Rechner mit derselben Formel wie die App ELO Rankings.',
    },
    headline: { pre: 'Die ELO-Zahl', big: 'erklärt', post: '' },
    lead: 'ELO ist ein System, das Spieler anhand ihrer Ergebnisse einstuft. Der Sieger bekommt Punkte vom Verlierer, und zwar umso mehr, je höher der Gegner eingestuft ist.',
    toCalculator: 'Zum ELO-Rechner',
    how: {
      h2: 'So funktioniert ELO',
      body: [
        'Jeder Spieler hat eine Zahl, die Wertung. In ELO Rankings starten alle bei 1000. Nach jedem Spiel wandern Punkte vom Verlierer zum Sieger, die Summe in der Gruppe bleibt also gleich.',
        'Wie viele Punkte wandern, hängt davon ab, wie überraschend das Ergebnis war. Schlägt der Favorit einen niedriger eingestuften Spieler, wandern wenige Punkte. Gewinnt der Außenseiter, wandern viele.',
        'Deshalb zählt, wen du schlägst, und nicht nur, wie oft du gewinnst. Wer zehn Spiele gegen Anfänger gewinnt, überholt nicht den, der die Besten schlägt.',
      ],
    },
    example: {
      h2: 'Ein Rechenbeispiel',
      intro:
        'Emma hat eine Wertung von 1100, Lukas von 1000. Sie spielen mit K-Faktor 32. Anhand der Wertungen erwartet ELO, dass Emma etwa zwei von drei Spielen gewinnt.',
      playerA: 'Emma',
      playerB: 'Lukas',
      colPlayer: 'Spieler',
      colBefore: 'Vor dem Spiel',
      colChance: 'Siegchance',
      ifAWins: (a) => `${a} gewinnt`,
      ifBWins: (b) => `${b} gewinnt`,
      ifDraw: 'Unentschieden',
      outro:
        'Die Favoritin bekommt wenig dafür, das Erwartete zu tun. Der Außenseiter bekommt viel für eine Überraschung. Bei einem Unentschieden gehen ein paar Punkte an den niedriger eingestuften Spieler.',
    },
    formula: {
      h2: 'Die Formel',
      intro: 'Zuerst wird aus dem Wertungsunterschied das erwartete Ergebnis berechnet. Dann wird die Wertung an das tatsächliche Ergebnis angepasst.',
      expectedLabel: 'Erwartetes Ergebnis',
      expected: 'E = 1 / (1 + 10^((Wertung des Gegners − deine Wertung) / 400))',
      newLabel: 'Neue Wertung',
      updated: 'neue Wertung = alte Wertung + K × (Ergebnis − E)',
      legend: [
        'Das Ergebnis ist 1 für einen Sieg, 0,5 für ein Unentschieden und 0 für eine Niederlage.',
        'E ist eine Zahl zwischen 0 und 1. Ein Wert von 0,64 bedeutet, dass du voraussichtlich 64 Prozent der Punkte holst.',
        'K ist der K-Faktor. ELO Rankings rundet die Änderung auf ganze Punkte.',
        '400 ist eine feste Skala: Bei 400 Punkten Unterschied gewinnt der Stärkere voraussichtlich etwa zehn von elf Spielen.',
      ],
    },
    kFactor: {
      h2: 'Was ist der K-Faktor?',
      body: [
        'Der K-Faktor bestimmt, wie stark ein einzelnes Spiel die Wertung verändern kann. Mit hohem K geht es schnell auf und ab. Mit niedrigem K ist die Rangliste ruhiger und braucht mehr Spiele, um sich zu ändern.',
        'In ELO Rankings wählst du den K-Faktor pro Tabelle und kannst ihn später ändern.',
      ],
      colName: 'Name in der App',
      colK: 'K',
      colEqual: 'Punkte für einen Sieg gegen einen gleich starken Spieler',
      colFits: 'Passt, wenn',
      rows: [
        { name: 'Langsam', k: 16, fits: 'die Gruppe viel spielt und die Rangliste stabil bleiben soll' },
        { name: 'Normal', k: 32, fits: 'du unsicher bist. Das ist die Voreinstellung' },
        { name: 'Schnell', k: 64, fits: 'ihr selten spielt oder jedes Spiel spürbar sein soll' },
      ],
    },
    more: [
      {
        h2: 'Startwertung',
        body: [
          'Alle neuen Spieler einer Tabelle starten bei 1000. Die Zahl selbst bedeutet nichts. Aussagekräftig ist der Abstand zwischen den Spielern.',
          'Ein starker neuer Spieler klettert schnell, weil Siege gegen höher eingestufte Spieler viele Punkte bringen. Mit Premium kannst du für die Tabelle eine andere Start-ELO wählen, zwischen 100 und 3000.',
        ],
      },
      {
        h2: 'Unentschieden',
        body: [
          'Ein Unentschieden zählt für beide als halber Sieg. Sind die Spieler gleich eingestuft, wandern keine Punkte. Ist einer höher eingestuft, gehen ein paar Punkte an den anderen.',
          'Du entscheidest selbst, ob die Tabelle Unentschieden zulässt. Im Tischtennis und bei Darts ergibt das selten Sinn, bei Schach und Tischkicker kann es passen.',
        ],
      },
      {
        h2: 'Doppel',
        body: [
          'Im Doppel wird für jedes Team der Durchschnitt der Wertungen gebildet, und die beiden Durchschnitte treten gegeneinander an, als wären es zwei Spieler. Beide Spieler eines Teams gewinnen oder verlieren gleich viele Punkte.',
          'Auch im Doppel hat jeder Spieler seine eigene Wertung. Ihr könnt also von Spiel zu Spiel den Partner wechseln und bekommt trotzdem eine Rangliste der einzelnen Spieler.',
        ],
      },
      {
        h2: 'Woher kommt ELO?',
        body: [
          'Das System wurde vom Physikprofessor Arpad Elo für Schach entwickelt. Der US-Schachverband führte es 1960 ein, der Weltschachverband 1970.',
          'Heute wird dasselbe Prinzip in vielen Sportarten und Spielen verwendet, vom Tischtennis bis zum E-Sport. Der Name stammt also von einer Person und ist keine Abkürzung, auch wenn er oft in Großbuchstaben geschrieben wird.',
        ],
      },
    ],
    calculator: {
      h2: 'ELO-Rechner',
      intro: 'Gib zwei Wertungen ein und wähle das Ergebnis. Der Rechner verwendet dieselbe Formel und Rundung wie die App.',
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
    faq: {
      h2: 'Häufige Fragen',
      items: [
        {
          q: 'Was ist eine gute ELO-Zahl?',
          a: 'Das hängt von der Gruppe ab. Die Wertung sagt nur etwas im Vergleich zu den anderen in derselben Tabelle aus. Liegst du über der Startwertung von 1000, hast du mehr gewonnen als erwartet.',
        },
        {
          q: 'Kann ich Punkte verlieren, wenn ich gewinne?',
          a: 'Nein. Ein Sieg kostet nie Punkte. Gegen einen deutlich niedriger eingestuften Spieler kann der Sieg 0 oder 1 Punkt bringen.',
        },
        {
          q: 'Müssen alle gleich viele Spiele machen?',
          a: 'Nein. Die Punkte hängen davon ab, gegen wen du spielst und wie es ausgeht, nicht davon, wie viele Spiele du gemacht hast. Deshalb funktioniert ELO gut in Gruppen, in denen manche öfter spielen als andere.',
        },
        {
          q: 'Welchen K-Faktor soll ich wählen?',
          a: 'Normal (32) passt für die meisten. Wähle Schnell (64), wenn ihr selten spielt, und Langsam (16), wenn ihr viel spielt und eine ruhige Rangliste wollt.',
        },
        {
          q: 'Funktioniert ELO für Doppel und Teams?',
          a: 'Ja. ELO Rankings verwendet den Durchschnitt der Wertungen jedes Teams, und beide Spieler des Teams bekommen dieselbe Änderung.',
        },
        {
          q: 'Ist ELO dasselbe wie eine Ligatabelle?',
          a: 'Nein. Eine Ligatabelle zählt Siege. ELO berücksichtigt, gegen wen du gewonnen hast. Ein Sieg gegen den Besten zählt also mehr als mehrere Siege gegen die am niedrigsten eingestuften Spieler.',
        },
      ],
    },
    cta: {
      h2: 'Probier es mit deiner eigenen Gruppe',
      body: 'ELO Rankings rechnet alles für dich aus. Erstelle eine Tabelle, lade die Spieler per QR-Code ein und trage Spiele mit wenigen Fingertipps ein.',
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
      beats: {
        title: 'Es zählt, wen du schlägst',
        caption:
          'Du hast eine Wertung von 1000 und spielst mit K-Faktor 32. Je höher dein Gegner eingestuft ist, desto mehr bekommst du für einen Sieg und desto weniger verlierst du bei einer Niederlage.',
        axis: 'Wertung des Gegners',
      },
      curve: {
        title: 'Vom Wertungsunterschied zur Siegchance',
        caption: 'Zieh am Regler und sieh, was die Formel ergibt. Die Punkte sind mit K-Faktor 32 gerechnet.',
        slider: 'Wertungsunterschied',
        above: 'Du liegst {n} Punkte über deinem Gegner',
        below: 'Du liegst {n} Punkte unter deinem Gegner',
        equal: 'Ihr habt die gleiche Wertung',
        tableCaption: 'Faustregeln mit K-Faktor 32',
        colDiff: 'Wertungsunterschied',
        colChance: 'Siegchance des Favoriten',
        colFavorite: 'Favorit gewinnt',
        colUnderdog: 'Außenseiter gewinnt',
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
        { year: '1960', text: 'Der US-Schachverband führt das System von Arpad Elo ein.' },
        { year: '1970', text: 'Der Weltschachverband folgt.' },
        { year: 'Heute', text: 'Dasselbe Prinzip wird in Sportarten und Spielen verwendet, vom Tischtennis bis zum E-Sport.' },
      ],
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
      h2: 'Den Rest gibt es in der App',
      body: 'Hier ist die Liste an einen Browser gebunden, und nur du trägst Spiele ein. In ELO Rankings haben alle die Liste auf dem eigenen Handy.',
      points: [
        'Alle tragen ihre eigenen Spiele ein, und die Rangliste aktualisiert sich bei allen',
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
          a: 'Hier gibt es genau eine Liste, nur Einzel, und nur du trägst Spiele ein. Die App hat Einladungen, Chat, Doppel und eine Liste, die alle auf dem eigenen Handy sehen.',
        },
      ],
    },
  },

  sports: {
    labels: {
      stepsEyebrow: 'Erste Schritte',
      faqHeading: 'Häufige Fragen',
      eloLinkTitle: 'So funktioniert die ELO-Zahl',
      eloLinkBody: 'Erklärung, Rechenbeispiel und Rechner.',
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
        lead: 'ELO Rankings behält den Überblick darüber, wer an der Platte am besten ist. Ihr spielt wie gewohnt, tragt den Gewinner ein, und die Rangliste aktualisiert sich sofort.',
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
        lead: 'Tischfußball wird meist zwei gegen zwei gespielt, jedes Mal mit neuen Partnern. ELO Rankings gibt trotzdem jedem Spieler seine eigene Wertung.',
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
            { title: 'Spiele eintragen', body: 'Wähle die vier Spieler und tippe auf das Team, das gewonnen hat. Die Rangliste aktualisiert sich sofort.' },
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
        lead: 'ELO Rankings gibt deiner Dartrunde eine Rangliste, die sich nach jedem Spiel aktualisiert. Ihr spielt wie gewohnt und tragt ein, wer gewonnen hat.',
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
            { title: 'Spiele eintragen', body: 'Wähle die beiden Spieler und tippe auf den Gewinner. Die Rangliste aktualisiert sich sofort.' },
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
        lead: 'ELO Rankings gibt deiner Billardrunde eine Rangliste, die sich nach jedem Spiel aktualisiert, egal ob ihr 8-Ball, 9-Ball oder Snooker spielt.',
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
            { title: 'Spiele eintragen', body: 'Wähle die beiden Spieler und tippe auf den Gewinner. Die Rangliste aktualisiert sich sofort.' },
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

// Polsk speiling av nb.ts (master). Terminologi som i appen (lib/l10n/app_pl.arb):
// tablica (scoreboard), ranking (rangering), ELO om selve tallet ("twoje ELO", "startowe ELO"),
// mecz, zarejestrować mecz, współczynnik K Wolny/Normalny/Szybki, singiel og debel, remis,
// gość, plakat QR, czat, powiadomienie, ty-form (wy om gruppa).
// Søkeordene i titlene: "ranking ELO" er det polske navnet på ELO-rating. Idrettssidene har
// ordet folk søker på først (tenis stołowy, piłkarzyki, dart med rzutki i parentes, bilard).
// Verktøyet i nettleseren heter "ranking", aldri "online": i appen betyr online skyen.
// Forsiden er bygd av butikkteksten, som sier "ranking" om scoreboardet. Derfor gjør
// home.online det også, mens resten av sidene bruker appens ord "tablica".
// Tekster med tall er skrevet uten flertallsbøyning ("pkt", "gracze: {players}"), og tekster
// om "du" uten fortid og kjønnsbøyde ord, så de passer for alle.
import type { SiteContent } from './types'

export const pl: SiteContent = {
  common: {
    nav: {
      eloRating: 'System ELO',
      sports: 'Sporty',
      support: 'Wsparcie',
      privacy: 'Prywatność',
      language: 'Język',
      home: 'Strona główna',
    },
    sportNames: {
      'table-tennis': 'Tenis stołowy',
      foosball: 'Piłkarzyki',
      darts: 'Dart',
      pool: 'Bilard',
    },
    download: {
      heading: 'Pobierz ELO Rankings',
      body: "Za darmo i bez reklam. Na iPhone'a i Androida.",
      scan: 'Zeskanuj, aby pobrać',
    },
    learn: {
      heading: 'Dowiedz się więcej',
      eloTitle: 'Jak działa ranking ELO',
      eloBody: 'Wyjaśnienie z interaktywnymi wykresami, współczynnik K i kalkulator, który liczy tak samo jak aplikacja.',
      sportsHeading: 'ELO Rankings w twojej dyscyplinie',
    },
    footer: {
      tagline: 'Rozstrzygnij, kto lepszy',
      explore: 'Odkrywaj',
      help: 'Pomoc',
    },
  },

  home: {
    title: 'ELO Rankings: ranking ELO dla ping-ponga, szachów i rzutek',
    description:
      "Stwórz ranking ELO dla klubu, biura albo ekipy. Rejestruj mecze w ping-ponga, szachy, rzutki, piłkarzyki i bilard. Za darmo na iPhone'a i Androida.",
    online: 'Ranking jest w chmurze. Gdy ktoś zarejestruje mecz, aktualizuje się na żywo u wszystkich graczy.',
  },

  elo: {
    meta: {
      title: 'Jak działa ranking ELO: wzór i kalkulator',
      description:
        'Ranking ELO pokazuje, jak dobry jest gracz na tle innych. Zobacz, jak wędrują punkty, co robi współczynnik K i skąd wziął się system ELO. Wypróbuj kalkulator.',
    },
    headline: { pre: 'Jak działa', big: 'ranking ELO', post: '' },
    lead: 'ELO to liczba, która pokazuje, jak dobry jest gracz na tle pozostałych. Zależy od tego, z kim wygrywasz i z kim przegrywasz, a nie tylko od tego, jak często wygrywasz.',
    toCalculator: 'Przejdź do kalkulatora',
    players: {
      a: 'Emma',
      b: 'Lucas',
      wins: (name) => `${name} wygrywa`,
    },
    tells: {
      h2: 'Co mówi ta liczba',
      items: [
        {
          title: 'Jak dobrze grasz',
          body: 'ELO to miara siły gry. Na górze jest ten, kto najlepiej radził sobie z pozostałymi w grupie.',
        },
        {
          title: 'Kto jest faworytem',
          body: 'Różnica między ELO dwóch graczy to prognoza. Jeśli masz o 100 punktów więcej niż przeciwnik, według niej wygrasz mniej więcej dwa mecze na trzy.',
        },
        {
          title: 'Kto z kim powinien zagrać',
          body: 'Dwóch graczy o zbliżonym ELO to wyrównany mecz. Dlatego ELO służy też do matchmakingu, czyli dobierania przeciwników tak, żeby wygrać mógł każdy z nich.',
        },
      ],
      note: 'Ta liczba ma znaczenie tylko w grupie, w której ją wyliczono. Nie da się porównać 1200 w ping-pongu w pracy z 1200 w szachach.',
    },
    how: {
      h2: 'Jak wędrują punkty',
      body: [
        'Po każdym meczu wynik porównuje się z prognozą. Zwycięzca dostaje punkty, a przegrany traci dokładnie tyle samo. Jeśli faworyt zrobił swoje, wędruje niewiele punktów. Jeśli wygrał gracz niżej notowany, wędruje ich dużo.',
        'Dzięki temu liczba sama się koryguje. Jeśli twoje ELO jest za niskie, wygrywasz częściej, niż wynika z prognozy, i idziesz w górę. Jeśli jest za wysokie, tracisz punkty, aż zacznie się zgadzać. Po kilku meczach każdy jest mniej więcej tam, gdzie jego miejsce.',
        'Dlatego liczy się to, kogo pokonasz. Wygrana z najlepszym w grupie daje dużo punktów, a wygrana z początkującym prawie nic.',
      ],
    },
    formula: {
      h2: 'Wzór',
      intro: 'Obliczenia mają dwa kroki. Najpierw z różnicy ELO wylicza się oczekiwany wynik. Potem ELO zmienia się zależnie od tego, co naprawdę się wydarzyło.',
      expectedLabel: 'Oczekiwany wynik',
      expected: 'E = 1 / (1 + 10^((ELO przeciwnika − twoje ELO) / 400))',
      newLabel: 'Nowe ELO',
      updated: 'nowe ELO = stare ELO + K × (wynik − E)',
      legend: [
        'Wynik to 1 za wygraną, 0,5 za remis i 0 za porażkę.',
        'E to liczba od 0 do 1. Jeśli E wynosi 0,64, według prognozy zdobędziesz 64 procent punktów.',
        'K to współczynnik K. Określa, ile może zmienić jeden mecz.',
        '400 to stała skala: jeśli masz o 400 punktów więcej niż przeciwnik, według prognozy wygrasz mniej więcej dziesięć meczów na jedenaście.',
      ],
    },
    kFactor: {
      h2: 'Czym jest współczynnik K?',
      body: [
        'Współczynnik K określa, o ile jeden mecz może zmienić ELO. Przy wysokim K szybko idzie się w górę i w dół. Przy niskim K ranking jest spokojniejszy i potrzeba więcej meczów, żeby się zmienił.',
        'Które K wybrać, zależy od tego, jak często gracie. W szachach na najwyższym poziomie współczynnik K wynosi 10, więc ELO najlepszych zmienia się powoli.',
      ],
      equalLabel: 'Wygrana z równie dobrym graczem daje',
      rows: [
        { name: 'Wolny', k: 16, fits: 'Dla grup, które grają dużo i chcą stabilnego rankingu.' },
        { name: 'Normalny', k: 32, fits: 'Najczęstszy wybór. Sprawdza się w większości grup.' },
        { name: 'Szybki', k: 64, fits: 'Dla grup, które grają rzadko albo chcą, żeby każdy mecz było widać w rankingu.' },
      ],
    },
    calculator: {
      h2: 'Kalkulator ELO',
      intro: 'Wpisz ELO dwóch graczy, wybierz wynik oraz współczynnik K i zobacz, co daje mecz.',
      playerA: 'Gracz A',
      playerB: 'Gracz B',
      rating: 'ELO',
      result: 'Wynik',
      aWins: 'Wygrywa A',
      draw: 'Remis',
      bWins: 'Wygrywa B',
      kFactor: 'Współczynnik K',
      kNames: { 16: 'Wolny', 32: 'Normalny', 64: 'Szybki' },
      winChance: 'Szansa na wygraną',
      newRating: 'Nowe ELO',
      change: 'Zmiana',
      note: 'Szansa na wygraną to oczekiwany wynik ze wzoru powyżej. W deblu wpisz średnie ELO każdej drużyny.',
    },
    good: {
      h2: 'Warto wiedzieć',
      items: [
        {
          h3: 'Startowe ELO',
          body: 'Wszyscy zaczynają od tej samej liczby, na przykład 1000. Sama liczba nic nie znaczy. Liczy się różnica między graczami. Nowy gracz, który dobrze gra, szybko idzie w górę, bo wygrane z wyżej notowanymi dają dużo punktów.',
        },
        {
          h3: 'Remis',
          body: 'Remis liczy się obu graczom jak pół wygranej. Jeśli mają takie samo ELO, żadne punkty nie wędrują. Jeśli jeden jest wyżej notowany, kilka punktów trafia do drugiego.',
        },
        {
          h3: 'Debel',
          body: 'Debel liczy się zwykle tak: bierze się średnie ELO każdej drużyny, a dwie średnie grają ze sobą, jakby były dwoma graczami. Obaj gracze z drużyny zyskują albo tracą tyle samo punktów, ale każdy nadal ma własne ELO. Dzięki temu możecie zmieniać partnera z meczu na mecz.',
        },
      ],
    },
    history: {
      h2: 'Skąd się wzięło ELO?',
      intro: [
        'ELO to nie skrót, tylko nazwisko. Arpad Elo urodził się na Węgrzech w 1903 roku i jako dziecko wyjechał z rodzicami do Stanów Zjednoczonych. Od 1926 do 1969 roku wykładał fizykę na Uniwersytecie Marquette w Milwaukee, a przy tym był jednym z najsilniejszych szachistów w stanie: mistrzostwo Wisconsin wygrał osiem razy.',
        'Amerykańska federacja szachowa miała już system punktowy, ale czasem dawał on liczby, które wielu uważało za mylące. Elo stworzył nowy, oparty na statystyce. Różnica między dwiema liczbami mówi w nim, jak często jeden gracz powinien wygrywać z drugim.',
      ],
      duelPhoto: {
        alt: 'Dwóch szachistów przy szachownicy, przed nimi tabliczki z nazwiskami, za nimi widzowie. Czarno-białe zdjęcie z 1960 roku.',
        caption:
          'Bobby Fischer (z lewej) gra z mistrzem świata Michaiłem Talem na olimpiadzie szachowej w Lipsku w 1960 roku. W tym samym roku amerykańska federacja szachowa wprowadziła system Arpada Elo.',
      },
      recognized: {
        h3: 'Dlaczego ten system jest tak ceniony?',
        body: [
          'System jest prosty: jeden wzór, a mecz policzysz na kieszonkowym kalkulatorze. Mimo to uwzględnia, z kim grasz, z góry mówi, jak mecz powinien się potoczyć, i sam się koryguje, kiedy gracz zaczyna grać lepiej albo gorzej.',
          'W szachach ta liczba stała się podstawową miarą siły gry. Zależą od niej tytuły: tytuł arcymistrza wymaga między innymi ELO na poziomie 2500.',
        ],
      },
      today: {
        h3: 'Daleko poza szachownicą',
        body: [
          'Dziś ta sama zasada działa w tenisie, piłce nożnej, koszykówce, bilardzie, grach planszowych i e-sporcie. Światowy ranking piłkarski mężczyzn opiera się na ELO od 2018 roku, a ranking kobiet też z niego korzysta. W niemieckim tenisie stołowym od 2011 roku każdy aktywny zawodnik ma liczbę wyliczaną w podobny sposób.',
          'W sieci to już codzienność. Serwisy szachowe i wiele gier online używają odmian tego systemu do matchmakingu: dostajesz przeciwnika, który gra mniej więcej tak dobrze jak ty.',
        ],
      },
      hallPhoto: {
        alt: 'Duża hala z długimi rzędami stolików szachowych i kilkuset graczami.',
        caption: 'Olimpiada szachowa w Samarkandzie w 2026 roku. Międzynarodowa Federacja Szachowa korzysta z systemu Arpada Elo od 1970 roku.',
      },
      photoBy: 'Zdjęcie',
      cropped: 'przycięte',
    },
    faq: {
      h2: 'Częste pytania',
      items: [
        {
          q: 'Jakie ELO jest dobre?',
          a: 'To zależy od grupy. Liczba mówi coś tylko w porównaniu z pozostałymi graczami. Jeśli jesteś powyżej startowego ELO, masz więcej punktów zdobytych niż oddanych.',
        },
        {
          q: 'Czy mogę stracić punkty, kiedy wygram?',
          a: 'Nie. Wygrana nigdy nie daje minusa. Jeśli przeciwnik jest notowany dużo niżej, możesz dostać tylko jeden punkt albo ani jednego, gdy zmiana jest zaokrąglana do pełnych punktów.',
        },
        {
          q: 'Czy wszyscy muszą rozegrać tyle samo meczów?',
          a: 'Nie. Punkty zależą od tego, z kim grasz i jak ci idzie, a nie od liczby rozegranych meczów. Dlatego ELO dobrze się sprawdza w grupach, w których jedni grają częściej niż inni.',
        },
        {
          q: 'Czy ELO to to samo co zwykła tabela?',
          a: 'Nie. Tabela liczy wygrane. ELO bierze pod uwagę, z kim wygrywasz, więc wygrana z najlepszym liczy się dużo bardziej niż wygrana z najniżej notowanym.',
        },
      ],
    },
    app: {
      h2: 'Wypróbuj to ze swoją ekipą',
      body: 'Aplikacja ELO Rankings liczy to wszystko za ciebie. Utwórz tablicę, zaproś graczy kodem QR i rejestruj mecze kilkoma dotknięciami. Tablica jest w chmurze: gdy ktoś zarejestruje mecz, ranking aktualizuje się na żywo u wszystkich graczy.',
      pointsHeading: 'Tak liczy aplikacja',
      points: [
        'Wszyscy zaczynają od 1000. Z Premium możesz wybrać inną liczbę.',
        'Współczynnik K wybierasz osobno dla każdej tablicy: Wolny, Normalny albo Szybki.',
        'Zmiana jest zaokrąglana do pełnych punktów.',
        'To ty decydujesz, czy remisy są dozwolone.',
        'Debel liczy się ze średniego ELO każdej drużyny.',
        'Kalkulator na tej stronie liczy tak samo.',
      ],
    },
    figures: {
      win: 'Za wygraną',
      loss: 'Za porażkę',
      chance: 'Szansa na wygraną',
      duel: {
        eyebrow: 'Wypróbuj',
        prompt: 'Kto wygra? Wybierz jednego z graczy.',
        again: 'Wybieraj dalej i patrz, jak zmieniają się szanse.',
        kLabel: 'Współczynnik K: 32',
        asExpected: 'Zgodnie z prognozą. Wędruje mało punktów.',
        upset: 'Niespodzianka. Wędruje dużo punktów.',
        even: 'Przed meczem szanse były równe. Wędruje około połowy współczynnika K.',
        reset: 'Zacznij od nowa',
      },
      curve: {
        title: 'Od różnicy ELO do szansy na wygraną',
        caption: 'Wzór na oczekiwany wynik w postaci wykresu. Przesuń suwak. Punkty policzono przy współczynniku K równym 32.',
        slider: 'Różnica ELO',
        above: 'Masz o {n} pkt więcej niż przeciwnik',
        below: 'Masz o {n} pkt mniej niż przeciwnik',
        equal: 'Macie takie samo ELO',
      },
      kChart: {
        title: 'Dziesięć tych samych meczów, trzy współczynniki K',
        caption:
          'Gracz zaczyna od 1000 i gra z przeciwnikami, którzy mają 1000. Siedem wygranych i trzy porażki dają trzy różne krzywe: im wyższe K, tym większe wahania.',
        axis: 'Mecz',
        start: 'Start',
      },
      doubles: {
        title: 'Jak liczy się mecz deblowy',
        caption: 'Średnie grają ze sobą jak dwóch graczy. ELO każdego gracza z drużyny zmienia się o tyle samo.',
        teamA: 'Drużyna A',
        teamB: 'Drużyna B',
        average: 'Średnia',
        aWins: 'Wygrywa drużyna A',
        bWins: 'Wygrywa drużyna B',
      },
      origin: [
        {
          year: '1960',
          text: 'Amerykańska federacja szachowa wprowadza system. Szybko zostaje uznany za sprawiedliwszy i dokładniejszy od starego.',
        },
        {
          year: '1970',
          text: 'W jej ślady idzie Międzynarodowa Federacja Szachowa. Do połowy lat osiemdziesiątych Elo sam prowadzi obliczenia.',
        },
        { year: 'Dziś', text: 'Z tej liczby korzystają sporty i gry na całym świecie, od szachów i piłki nożnej po e-sport.' },
      ],
      ladder: {
        title: 'Miara siły w szachach',
        caption: 'ELO wymagane do tytułów Międzynarodowej Federacji Szachowej (FIDE) i najwyższe ELO, jakie ktokolwiek osiągnął.',
        top: 'Najwyższe ELO w historii: Magnus Carlsen, w 2014 i 2019 roku',
        gm: 'Arcymistrz',
        im: 'Mistrz międzynarodowy',
        fm: 'Mistrz FIDE',
        cm: 'Kandydat na mistrza',
        note: 'Tytuły arcymistrza i mistrza międzynarodowego wymagają też mocnych wyników w turniejach.',
      },
    },
  },

  leaderboard: {
    meta: {
      title: 'Stwórz własny ranking ELO w przeglądarce',
      description:
        'Stwórz ranking prosto w przeglądarce. Dodaj graczy, rejestruj mecze i zobacz tabelę liczoną według ELO. Bez konta, a ranking zapisuje się tylko u ciebie.',
    },
    headline: { pre: 'Stwórz własny', big: 'ranking', post: '' },
    lead: 'Dodaj graczy i rejestruj, kto wygrał. Tabelę wylicza ten sam wzór ELO, którego używa aplikacja.',
    navName: 'Własny ranking',
    card: {
      title: 'Stwórz ranking w przeglądarce',
      body: 'Bez konta i bez pobierania. Dodaj graczy, rejestruj mecze i zobacz tabelę.',
    },
    fromCalculator: 'Chcesz liczyć ELO całej grupy? Stwórz własny ranking',
    ui: {
      loading: 'Wczytywanie rankingu…',
      unnamed: 'Bez nazwy',
      emptyTitle: 'Stwórz ranking',
      emptyBody: 'Dodaj co najmniej dwóch graczy, a zarejestrujesz pierwszy mecz. Wszyscy zaczynają od 1000.',
      editHeading: 'Edytuj ranking',
      settings: 'Ustawienia',
      listName: 'Nazwa rankingu',
      listNamePlaceholder: 'Ping-pong w pracy',
      kFactor: 'Współczynnik K',
      kNames: { 16: 'Wolny', 32: 'Normalny', 64: 'Szybki' },
      kHint: 'Dotyczy meczów, które zarejestrujesz od teraz. Mecze już zarejestrowane zachowują swój współczynnik K.',
      allowDraw: 'Zezwalaj na remisy',
      players: 'Gracze',
      playerCount: '{count} z {max}',
      addPlaceholder: 'Nazwa gracza',
      add: 'Dodaj',
      rename: 'Zmień nazwę',
      save: 'Zapisz',
      cancel: 'Anuluj',
      remove: 'Usuń',
      removeBlocked: 'Gracz ma już mecze, więc nie można go usunąć',
      errEmpty: 'Wpisz nazwę.',
      errTooLong: 'Nazwa może mieć najwyżej 30 znaków.',
      errDuplicate: 'Gracz o tej nazwie już istnieje.',
      errFull: 'W rankingu może być najwyżej 100 graczy.',
      newMatch: 'Nowy mecz',
      registerMatch: 'Zarejestruj mecz',
      playerA: 'Gracz A',
      playerB: 'Gracz B',
      choosePlayer: 'Wybierz gracza',
      result: 'Kto wygrał?',
      won: 'Wygrywa {name}',
      draw: 'Remis',
      confirmMatch: 'Zarejestruj mecz',
      needTwoPlayers: 'Dodaj co najmniej dwóch graczy, aby zarejestrować mecz.',
      pickTwo: 'Wybierz dwóch graczy i zwycięzcę, a zobaczysz zmianę, zanim potwierdzisz.',
      matchesFull: 'W rankingu może być najwyżej 2000 meczów.',
      doublesNote: 'Tutaj rejestrujesz mecze singlowe. Debel znajdziesz w aplikacji.',
      standings: 'Ranking',
      colRank: 'Poz.',
      colPlayer: 'Gracz',
      colRating: 'ELO',
      colRecord: 'W-P',
      colRecordDraw: 'W-R-P',
      colLast: 'Ostatnio',
      history: 'Historia meczów',
      historyShowing: 'Pokazano ostatnie mecze: {shown} z {total}.',
      beat: '{winner} wygrywa, {loser} przegrywa',
      drew: '{a} i {b} remisują',
      undo: 'Cofnij ostatni mecz',
      noMatches: 'Jeszcze żadnych meczów.',
      data: 'Przenieś lub wyczyść ranking',
      dataHint: 'Eksport to plik z danymi. Zaimportuj go tutaj, w tej samej albo innej przeglądarce, żeby odzyskać ranking.',
      exportFile: 'Eksportuj',
      importFile: 'Importuj',
      clear: 'Wyczyść ranking',
      clearConfirm: 'Usunąć wszystkich graczy i wszystkie mecze? Tego nie da się cofnąć.',
      yesClear: 'Tak, wyczyść ranking',
      importConfirm: 'Zastąpić obecny ranking rankingiem „{name}” (gracze: {players}, mecze: {matches})?',
      yesReplace: 'Tak, zastąp',
      importErrors: {
        notJson: 'Nie udało się odczytać pliku. Wybierz plik wyeksportowany z tej strony.',
        tooLarge: 'Plik jest za duży jak na ranking z tej strony.',
        wrongFormat: 'To nie jest ranking wyeksportowany z tej strony.',
        wrongVersion: 'Plik pochodzi z innej wersji i nie da się go tutaj odczytać.',
        tooMany: 'W pliku jest więcej graczy lub meczów, niż może być w rankingu.',
        invalid: 'Plik zawiera błędne dane i nie został zaimportowany.',
      },
    },
    local: {
      h2: 'Ranking jest tylko w twojej przeglądarce',
      body: 'Wszystko zapisuje się na tym urządzeniu. Nic nie jest nigdzie wysyłane i nikt inny nie widzi rankingu. Jeśli usuniesz dane przeglądarki, ranking zniknie. Wyeksportuj go, jeśli chcesz go zachować albo przenieść.',
    },
    app: {
      h2: 'W aplikacji ranking jest w chmurze',
      body: 'Tutaj ranking jest przypisany do jednej przeglądarki i tylko ty rejestrujesz mecze. W ELO Rankings tablica z rankingiem jest w chmurze. Każdy ma ją na swoim telefonie, a gdy ktoś zarejestruje mecz, ranking aktualizuje się na żywo u wszystkich.',
      points: [
        'Każdy rejestruje swoje mecze',
        'Zaproś graczy kodem QR albo linkiem',
        'Własny czat tablicy i powiadomienie, gdy ktoś cię wyprzedzi',
        'Debel, w którym każdy gracz ma własne ELO',
        'Możesz dołączyć do dowolnej liczby innych tablic',
      ],
    },
    faq: {
      h2: 'Częste pytania',
      items: [
        {
          q: 'Gdzie zapisuje się ranking?',
          a: 'W twojej przeglądarce, na urządzeniu, z którego teraz korzystasz. Nie trafia ani do nas, ani do nikogo innego. Dlatego na innym urządzeniu zobaczysz go dopiero po eksporcie i imporcie.',
        },
        {
          q: 'Czy mogę udostępnić ranking innym?',
          a: 'Możesz wyeksportować ranking do pliku i go wysłać. Odbiorca importuje plik tutaj i dostaje kopię. Potem kopie nie są już ze sobą połączone. Jeśli ten sam ranking ma prowadzić kilka osób, lepsza będzie aplikacja.',
        },
        {
          q: 'Czy liczy tak samo jak aplikacja?',
          a: 'Tak. Ten sam wzór, to samo zaokrąglanie i te same trzy współczynniki K. Wszyscy zaczynają od 1000.',
        },
        {
          q: 'Czym to się różni od aplikacji?',
          a: 'Tutaj jest jeden ranking, tylko singiel, i tylko ty rejestrujesz mecze. W aplikacji ranking jest w chmurze: każdy ma go na swoim telefonie, a gdy ktoś zarejestruje mecz, aktualizuje się na żywo. Aplikacja ma też zaproszenia, czat i debel.',
        },
      ],
    },
  },

  sports: {
    labels: {
      stepsEyebrow: 'Pierwsze kroki',
      faqHeading: 'Częste pytania',
      eloLinkTitle: 'Jak działa ranking ELO',
      eloLinkBody: 'Wyjaśnienie, wykresy i kalkulator.',
      otherSports: 'Inne sporty',
      breadcrumbHome: 'Strona główna',
    },
    pages: {
      'table-tennis': {
        meta: {
          title: 'Tenis stołowy: ranking ELO dla klubu i biura',
          description:
            'Stwórz ranking ELO w tenisie stołowym dla klubu, biura albo znajomych. Rejestruj mecze ping-ponga w kilka sekund: singiel i debel. Zobacz, kto jest najlepszy.',
        },
        headline: { pre: '', big: 'tenis stołowy', post: 'z rankingiem ELO' },
        lead: 'ELO Rankings na bieżąco pokazuje, kto jest najlepszy przy stole. Gracie jak zwykle i rejestrujecie zwycięzcę. Tablica jest w chmurze, więc ranking aktualizuje się na żywo u wszystkich graczy.',
        why: {
          h2: 'Dlaczego ELO pasuje do tenisa stołowego',
          items: [
            {
              title: 'Dużo krótkich meczów',
              body: 'W tenisie stołowym jeden wieczór daje wiele wyników. ELO korzysta z każdego z nich, więc ranking szybko staje się trafny.',
            },
            {
              title: 'Nierówna frekwencja to nie problem',
              body: 'Jedni grają co tydzień, inni raz w miesiącu. Punkty zależą od tego, z kim grasz, a nie od tego, jak często przychodzisz.',
            },
            {
              title: 'Opłaca się grać z lepszymi',
              body: 'Najwięcej daje wygrana z kimś, kto jest wyżej w rankingu. Dzięki temu jest więcej wyrównanych meczów i mniej gadania o tym, kto naprawdę jest najlepszy.',
            },
          ],
        },
        steps: {
          h2: 'Jak zacząć',
          items: [
            {
              title: 'Utwórz tablicę',
              body: 'Wybierz tenis stołowy i nadaj tablicy nazwę. Graczy możesz dodać samodzielnie jako gości, nie potrzebują do tego konta.',
            },
            {
              title: 'Zaproś graczy',
              body: 'Udostępnij link lub kod QR. Możesz też wydrukować plakat QR i powiesić go przy stole.',
            },
            {
              title: 'Rejestruj mecze',
              body: 'Wybierz dwóch graczy i dotknij zwycięzcy. Ranking aktualizuje się od razu i każdy widzi go na swoim telefonie.',
            },
          ],
        },
        sections: [
          {
            h2: 'W klubie',
            body: [
              'Klubowy ranking spina kolejne treningi w całość. Gracze widzą, komu warto rzucić wyzwanie, a nowi członkowie szybko znajdują swój poziom.',
              'To ty decydujesz, kto może rejestrować mecze: wszyscy członkowie albo tylko osoby zarządzające tablicą. Na koniec sezonu ogłaszasz top 3 na czacie i zaczynasz od nowa.',
            ],
          },
          {
            h2: 'W biurze',
            body: [
              'Powieś plakat QR przy stole, a ludzie z pracy dołączą sami i nikt nie musi prowadzić listy. Mecz ping-ponga w przerwie na lunch trwa pięć minut, a zarejestrowanie go pięć sekund.',
              'Każda tablica ma własny czat, a gdy ktoś cię wyprzedzi w rankingu, możesz dostać powiadomienie.',
            ],
          },
          {
            h2: 'Singiel i debel',
            body: [
              'Aplikacja obsługuje singla i debla na tej samej tablicy. W deblu liczy się średnie ELO każdej drużyny, a obaj gracze z drużyny zyskują albo tracą tyle samo punktów.',
              'Każdy gracz ma własne ELO, więc możecie dowolnie zmieniać partnerów.',
            ],
          },
        ],
        faq: [
          {
            q: 'Czy to coś kosztuje?',
            a: 'Z aplikacji korzystasz za darmo i bez reklam. Możesz rejestrować tyle meczów, ile chcesz, mieć jedną własną tablicę online i dołączać do dowolnej liczby innych. Premium jest opcjonalne i daje między innymi wykres ELO oraz statystyki meczów z przeciwnikami.',
          },
          {
            q: 'Czy wszyscy muszą pobrać aplikację?',
            a: 'Nie. Osoba zarządzająca tablicą może dodać graczy jako gości i rejestrować za nich mecze. Kto zechce, może później zająć swoje miejsce i zachować ELO oraz historię meczów.',
          },
          {
            q: 'Czy aplikacja zapisuje sety i punkty?',
            a: 'Nie. Rejestrujecie tylko to, kto wygrał mecz. Do ELO to wystarczy i właśnie dlatego rejestracja jest tak szybka.',
          },
          {
            q: 'Ilu graczy może być na tablicy?',
            a: 'Tablica pomieści cały klub. Większość grup ma od ośmiu do trzydziestu graczy.',
          },
        ],
      },

      foosball: {
        meta: {
          title: 'Piłkarzyki: ranking ELO dla biura i klubu',
          description:
            'Stwórz ranking ELO w piłkarzykach. Rejestruj mecze w kilka sekund: singiel i debel z dowolną zmianą partnerów. Zobacz, kto jest najlepszy przy stole.',
        },
        headline: { pre: '', big: 'piłkarzyki', post: 'z rankingiem ELO' },
        lead: 'W piłkarzyki (futbol stołowy) gra się najchętniej dwóch na dwóch, za każdym razem z innym partnerem. Mimo to w ELO Rankings każdy gracz ma własne ELO. Tablica jest w chmurze, więc ranking aktualizuje się na żywo u wszystkich graczy.',
        why: {
          h2: 'Dlaczego ELO pasuje do piłkarzyków',
          items: [
            {
              title: 'Debel, a każdy ma własne ELO',
              body: 'Do obliczeń bierze się średnie ELO każdej drużyny, a obaj gracze z drużyny zyskują albo tracą tyle samo punktów. Zmieniajcie partnerów tak często, jak chcecie.',
            },
            {
              title: 'Sprawiedliwie na każdym poziomie',
              body: 'Za wygraną z mocniejszą drużyną dostajesz dużo punktów. Za wygraną ze słabszą dostajesz mało. Wybieranie łatwych meczów się nie opłaca.',
            },
            {
              title: 'Zdążysz w przerwie',
              body: 'Wybierz graczy i dotknij zwycięskiej drużyny. Zajmuje to kilka sekund, więc mecze faktycznie trafiają na tablicę.',
            },
          ],
        },
        steps: {
          h2: 'Jak zacząć',
          items: [
            { title: 'Utwórz tablicę', body: 'Jako sport wybierz Piłkarzyki i włącz debel. Dodaj graczy jako gości albo ich zaproś.' },
            { title: 'Powieś kod QR', body: 'Wydrukuj plakat QR i powieś go przy stole, a nowi gracze od razu trafią na tablicę.' },
            { title: 'Rejestruj mecze', body: 'Wybierz czterech graczy i dotknij drużyny, która wygrała. Ranking aktualizuje się od razu i każdy widzi go na swoim telefonie.' },
          ],
        },
        sections: [
          {
            h2: 'W biurze',
            body: [
              'Z rankingiem stół to coś więcej niż sposób na zabicie czasu. Na czacie tablicy umówisz się na mecz, a gdy ktoś cię wyprzedzi, możesz dostać powiadomienie.',
            ],
          },
        ],
        faq: [
          {
            q: 'Czy możemy grać i singla, i debla?',
            a: 'Tak. Jedno i drugie rejestruje się na tej samej tablicy, a każdy mecz liczy się do własnego ELO gracza.',
          },
          {
            q: 'Czy aplikacja zapisuje bramki?',
            a: 'Nie. Rejestrujecie tylko to, która drużyna wygrała. Do ELO to wystarczy.',
          },
          {
            q: 'Czy to coś kosztuje?',
            a: 'Z aplikacji korzystasz za darmo i bez reklam. Premium jest opcjonalne i daje między innymi wykres ELO oraz raporty.',
          },
        ],
      },

      darts: {
        meta: {
          title: 'Dart (rzutki): ranking ELO dla klubu i ekipy',
          description:
            'Stwórz ranking ELO w darcie (rzutkach): w klubie, w pubie albo w domu. Zarejestruj zwycięzcę w kilka sekund i śledź ranking przez cały sezon.',
        },
        headline: { pre: '', big: 'dart', post: 'z rankingiem ELO' },
        lead: 'ELO Rankings daje waszej ekipie od rzutek wspólny ranking w chmurze. Gracie jak zwykle i rejestrujecie, kto wygrał, a ranking aktualizuje się na żywo u wszystkich graczy.',
        why: {
          h2: 'Dlaczego ELO pasuje do darta',
          items: [
            {
              title: 'Liczy się, kogo pokonasz',
              body: 'Wygrana z najlepszym w klubie daje więcej niż wygrana z początkującym. Ranking pokazuje siłę gry, a nie tylko liczbę wygranych.',
            },
            {
              title: 'Nierówna frekwencja nie szkodzi',
              body: 'Nie wszyscy przychodzą co wieczór. ELO działa także wtedy, gdy gracze mają na koncie różną liczbę meczów.',
            },
            {
              title: 'Uzupełnia licznik punktów',
              body: 'Aplikacja nie jest licznikiem punktów do darta. W trakcie meczu używajcie takiego, jaki lubicie, a w ELO Rankings rejestrujcie tylko zwycięzcę.',
            },
          ],
        },
        steps: {
          h2: 'Jak zacząć',
          items: [
            { title: 'Utwórz tablicę', body: 'Wybierz dart i nadaj tablicy nazwę. Dodaj graczy jako gości albo ich zaproś.' },
            { title: 'Zaproś graczy', body: 'Udostępnij link lub kod QR albo powieś plakat QR przy tarczy.' },
            { title: 'Rejestruj mecze', body: 'Wybierz dwóch graczy i dotknij zwycięzcy. Ranking aktualizuje się od razu i każdy widzi go na swoim telefonie.' },
          ],
        },
        sections: [
          {
            h2: 'Przez cały sezon',
            body: [
              'Sezon możesz zakończyć, kiedy chcesz, ogłosić top 3 na czacie i zacząć od nowa. Z Premium możesz najpierw zapisać raport jako PDF, tekst lub CSV.',
            ],
          },
        ],
        faq: [
          {
            q: 'Czy aplikacja liczy punkty w 501 albo crickecie?',
            a: 'Nie. ELO Rankings rejestruje, kto wygrał mecz, a nie poszczególne rzuty.',
          },
          {
            q: 'Czy możemy grać debla?',
            a: 'Tak. Debla rejestruje się na tej samej tablicy, a każdy gracz ma własne ELO.',
          },
          {
            q: 'Czy to coś kosztuje?',
            a: 'Z aplikacji korzystasz za darmo i bez reklam. Premium jest opcjonalne.',
          },
        ],
      },

      pool: {
        meta: {
          title: 'Bilard i snooker: ranking ELO dla klubu i pubu',
          description:
            'Stwórz ranking ELO w bilardzie: w klubie, w pubie albo w biurze. Zarejestruj zwycięzcę w kilka sekund i zobacz, kto jest najlepszy przy stole.',
        },
        headline: { pre: '', big: 'bilard', post: 'z rankingiem ELO' },
        lead: 'ELO Rankings daje waszej bilardowej ekipie wspólny ranking w chmurze, niezależnie od tego, czy gracie w ósemkę, dziewiątkę czy snookera. Gdy ktoś zarejestruje mecz, ranking aktualizuje się na żywo u wszystkich graczy.',
        why: {
          h2: 'Dlaczego ELO pasuje do bilarda',
          items: [
            {
              title: 'Liczy się, kogo pokonasz',
              body: 'Wygrana z wysoko notowanym graczem daje dużo punktów. Wygrana z nisko notowanym daje mało.',
            },
            {
              title: 'Działa w każdej odmianie',
              body: 'Do ELO wystarczy wiedzieć, kto wygrał. Możecie mieć osobną tablicę dla każdej odmiany albo jedną wspólną dla wszystkich.',
            },
            {
              title: 'Nierówna frekwencja nie szkodzi',
              body: 'Jedni grają co tydzień, inni rzadko. Punkty zależą od przeciwnika, a nie od liczby meczów.',
            },
          ],
        },
        steps: {
          h2: 'Jak zacząć',
          items: [
            { title: 'Utwórz tablicę', body: 'Jako sport wybierz Bilard albo Pool i nadaj tablicy nazwę. Dodaj graczy jako gości albo ich zaproś.' },
            { title: 'Zaproś graczy', body: 'Udostępnij link lub kod QR albo powieś plakat QR przy stole.' },
            { title: 'Rejestruj mecze', body: 'Wybierz dwóch graczy i dotknij zwycięzcy. Ranking aktualizuje się od razu i każdy widzi go na swoim telefonie.' },
          ],
        },
        sections: [
          {
            h2: 'W pubie i w klubie',
            body: [
              'Każda tablica ma własny czat, więc łatwo umówić się na następny mecz. Gdy ktoś cię wyprzedzi w rankingu, możesz dostać powiadomienie.',
            ],
          },
        ],
        faq: [
          {
            q: 'Czy możemy grać debla?',
            a: 'Tak. Debla rejestruje się na tej samej tablicy, a każdy gracz ma własne ELO.',
          },
          {
            q: 'Czy aplikacja zapisuje partie albo punkty?',
            a: 'Nie. Rejestrujecie tylko to, kto wygrał mecz. O tym, ile partii składa się na mecz, decydujecie wy.',
          },
          {
            q: 'Czy to coś kosztuje?',
            a: 'Z aplikacji korzystasz za darmo i bez reklam. Premium jest opcjonalne.',
          },
        ],
      },
    },
  },
}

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
      eloBody: 'Zobacz, jak liczy się ELO, wypróbuj wykresy i policz swoje mecze w kalkulatorze.',
      sportsHeading: 'ELO Rankings w twojej dyscyplinie',
    },
    footer: {
      tagline: 'Rozstrzygnij, kto lepszy',
      explore: 'Na skróty',
      help: 'Pomoc',
    },
  },

  home: {
    title: 'ELO Rankings: ranking ELO dla ping-ponga, szachów i rzutek',
    description:
      "Stwórz ranking ELO dla klubu, biura lub znajomych. Zapisuj wyniki gier w ping-ponga, szachy, darta, piłkarzyki i bilard. Za darmo na iPhone'a i Androida.",
    online: 'Tablica jest w chmurze. Gdy ktoś zarejestruje mecz, ranking aktualizuje się na żywo u wszystkich graczy.',
  },

  elo: {
    meta: {
      title: 'Jak działa ranking ELO: wzór i kalkulator',
      description:
        'Ranking ELO pokazuje, jak dobry jest gracz na tle innych. Zobacz, jak zmieniają się punkty, jak działa współczynnik K i skąd się wziął. Wypróbuj kalkulator.',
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
          body: 'ELO to miara siły gry. Na czele rankingu jest ten, kto najlepiej radził sobie z pozostałymi w grupie.',
        },
        {
          title: 'Kto jest faworytem',
          body: 'Z różnicy między ELO dwóch graczy wynika prognoza. Jeśli masz o 100 punktów więcej niż przeciwnik, według niej wygrasz mniej więcej dwa mecze na trzy.',
        },
        {
          title: 'Kto z kim powinien zagrać',
          body: 'Dwóch graczy o zbliżonym ELO to wyrównany mecz. Dlatego ELO służy też do matchmakingu, czyli dobierania przeciwników tak, żeby wygrać mógł każdy z nich.',
        },
      ],
      note: 'Ta liczba ma znaczenie tylko w grupie, w której ją wyliczono. Nie da się porównać 1200 w firmowym ping-pongu z 1200 w szachach.',
    },
    how: {
      h2: 'Jak zmienia się liczba punktów',
      body: [
        'Po każdym meczu wynik porównuje się z prognozą. Zwycięzca dostaje punkty, a przegrany traci dokładnie tyle samo. Jeśli wygrał faworyt, przechodzi niewiele punktów. Jeśli wygrał gracz niżej notowany, przechodzi ich dużo.',
        'Dzięki temu liczba sama się koryguje. Jeśli twoje ELO jest za niskie, wygrywasz częściej, niż wynika z prognozy, i idziesz w górę. Jeśli jest za wysokie, tracisz punkty. Im więcej meczów gracie, tym lepiej ranking odzwierciedla poziom graczy.',
      ],
    },
    formula: {
      h2: 'Wzór ELO',
      intro: 'Obliczenia przebiegają w dwóch etapach. Najpierw na podstawie różnicy ELO oblicza się oczekiwany wynik. Następnie aktualizuje się ELO zgodnie z rzeczywistym wynikiem meczu.',
      expectedLabel: 'Oczekiwany wynik',
      expected: 'E = 1 / (1 + 10^((ELO przeciwnika − twoje ELO) / 400))',
      newLabel: 'Nowe ELO',
      updated: 'nowe ELO = stare ELO + K × (wynik − E)',
      legend: [
        'Wynik to 1 za wygraną, 0,5 za remis i 0 za porażkę.',
        'E to liczba od 0 do 1. Jeśli E wynosi 0,64, według prognozy zdobędziesz 64 procent punktów.',
        'K to współczynnik K. Określa, o ile jeden mecz może zmienić ELO.',
        '400 to stała skala: jeśli masz o 400 punktów więcej niż przeciwnik, według prognozy wygrasz mniej więcej dziesięć meczów na jedenaście.',
      ],
    },
    kFactor: {
      h2: 'Czym jest współczynnik K?',
      body: [
        'Współczynnik K określa, o ile jeden mecz może zmienić ELO. Im wyższe K, tym większe zmiany punktów po każdym meczu. Przy niższym K ranking jest stabilniejszy i zmienia się wolniej.',
        'Wybór wartości K zależy od tego, jak często gracie. W szachach na najwyższym poziomie współczynnik K wynosi 10, więc ELO najlepszych graczy zmienia się powoli.',
      ],
      equalLabel: 'Wygrana z graczem o takim samym ELO daje',
      rows: [
        { name: 'Wolny', k: 16, fits: 'Dla grup, które grają dużo i chcą stabilnego rankingu.' },
        { name: 'Normalny', k: 32, fits: 'Najczęstszy wybór. Sprawdza się w większości grup.' },
        { name: 'Szybki', k: 64, fits: 'Dla grup, które grają rzadko albo chcą, żeby każdy mecz mocniej zmieniał ELO.' },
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
      customK: 'Inny',
      winChance: 'Szansa na wygraną',
      newRating: 'Nowe ELO',
      change: 'Zmiana',
      note: 'Szansa na wygraną to oczekiwany wynik ze wzoru poniżej, przy czym remis liczy się jak pół wygranej. W deblu wpisz średnie ELO każdej drużyny.',
    },
    good: {
      h2: 'Startowe ELO, remisy i debel',
      items: [
        {
          h3: 'Startowe ELO',
          body: 'Wszyscy zaczynają od tej samej liczby, na przykład 1000. Sama liczba nic nie znaczy. Liczy się różnica między graczami. Nowy gracz, który dobrze gra, szybko idzie w górę, bo wygrane z wyżej notowanymi dają dużo punktów.',
        },
        {
          h3: 'Remis',
          body: 'Remis liczy się dla obu graczy jak połowa wygranej. Jeśli mają takie samo ELO, liczba punktów się nie zmienia. W przeciwnym razie kilka punktów zyskuje gracz z niższym ELO.',
        },
        {
          h3: 'Debel',
          body: 'W deblu często stosuje się średnie ELO każdej drużyny. Wynik oblicza się tak, jak w meczu dwóch graczy o tych wartościach ELO. Obaj gracze z drużyny zyskują albo tracą tyle samo punktów, ale każdy zachowuje własne ELO. Dzięki temu możecie zmieniać partnera z meczu na mecz.',
        },
      ],
    },
    history: {
      h2: 'Skąd się wzięło ELO?',
      intro: [
        'ELO to nie skrót, tylko nazwisko. Arpad Elo urodził się na Węgrzech w 1903 roku i jako dziecko wyjechał z rodzicami do Stanów Zjednoczonych. Od 1926 do 1969 roku wykładał fizykę na Uniwersytecie Marquette w Milwaukee, a przy tym był jednym z najsilniejszych szachistów w stanie: mistrzostwo Wisconsin wygrał osiem razy.',
        'Amerykańska federacja szachowa miała już system punktowy, ale czasem dawał wyniki, które wielu uważało za mylące. Elo opracował nowy system oparty na statystyce. Różnica punktów pozwala w nim oszacować, jak często jeden gracz powinien wygrywać z drugim.',
      ],
      duelPhoto: {
        alt: 'Dwóch szachistów przy szachownicy, przed nimi tabliczki z nazwiskami, za nimi widzowie. Czarno-białe zdjęcie z 1960 roku.',
        caption:
          'Bobby Fischer (z lewej) gra z mistrzem świata Michaiłem Talem na olimpiadzie szachowej w Lipsku w 1960 roku. W tym samym roku amerykańska federacja szachowa wprowadziła system Arpada Elo.',
      },
      recognized: {
        h3: 'Dlaczego ten system jest tak ceniony?',
        body: [
          'W szachach ta liczba stała się podstawową miarą siły gry. Zależą od niej tytuły: tytuł arcymistrza wymaga między innymi ELO na poziomie 2500.',
        ],
      },
      today: {
        h3: 'Daleko poza szachownicą',
        body: [
          'Dziś ta sama zasada działa w piłce nożnej, koszykówce, bilardzie, grach planszowych i e-sporcie. Światowy ranking piłkarski mężczyzn opiera się na ELO od 2018 roku, a ranking kobiet też z niego korzysta. W niemieckim tenisie stołowym od 2011 roku każdy aktywny zawodnik ma liczbę wyliczaną w podobny sposób.',
          'Serwisy szachowe i wiele gier online wykorzystują odmiany tego systemu do dobierania przeciwników o podobnym poziomie gry.',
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
          a: 'Nie. Za wygraną nie tracisz punktów. Jeśli przeciwnik jest notowany dużo niżej, możesz dostać tylko jeden punkt albo ani jednego, gdy zmiana jest zaokrąglana do pełnych punktów.',
        },
        {
          q: 'Czy wszyscy muszą rozegrać tyle samo meczów?',
          a: 'Nie. Punkty zależą od tego, z kim grasz i jak ci idzie, a nie od liczby rozegranych meczów. Dlatego ELO dobrze się sprawdza w grupach, w których jedni grają częściej niż inni. ELO kogoś, kto rozegrał mało meczów, jest jednak mniej miarodajne.',
        },
        {
          q: 'Czy ELO to to samo co zwykła tabela?',
          a: 'Nie. W zwykłej tabeli każda wygrana jest warta tyle samo. ELO bierze pod uwagę, z kim wygrywasz, więc wygrana z najlepszym liczy się dużo bardziej niż wygrana z najniżej notowanym.',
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
        asExpected: 'Zgodnie z prognozą. Zwycięzca zyskuje niewiele punktów.',
        upset: 'Niespodzianka. Zwycięzca zyskuje dużo punktów.',
        even: 'Przed meczem szanse były równe. Zwycięzca dostaje około połowy współczynnika K.',
        reset: 'Zacznij od nowa',
      },
      curve: {
        title: 'Od różnicy ELO do szansy na wygraną',
        caption: 'Przesuń suwak i zobacz, jak różnica ELO zmienia szansę na wygraną. Punkty policzono przy współczynniku K równym 32.',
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
        caption: 'Średnie ELO drużyn liczy się jak ELO dwóch graczy. Każdy gracz z drużyny zyskuje albo traci tyle samo punktów.',
        teamA: 'Drużyna A',
        teamB: 'Drużyna B',
        average: 'Średnia',
        aWins: 'Wygrywa drużyna A',
        bWins: 'Wygrywa drużyna B',
      },
      origin: [
        {
          year: '1960',
          text: 'Amerykańska federacja szachowa wprowadza system. Zastępuje dawny system punktowy.',
        },
        {
          year: '1970',
          text: 'W jej ślady idzie Międzynarodowa Federacja Szachowa. Przez wiele lat Elo sam prowadzi obliczenia.',
        },
        { year: 'Dziś', text: 'System ELO wykorzystuje się w sportach i grach na całym świecie, od szachów i piłki nożnej po e-sport.' },
      ],
      ladder: {
        title: 'Miara siły w szachach',
        caption: 'ELO wymagane do tytułów Międzynarodowej Federacji Szachowej (FIDE) i najwyższe ELO, jakie ktokolwiek osiągnął.',
        top: 'Najwyższe ELO w historii: Magnus Carlsen, w 2014 i 2019 roku',
        gm: 'Arcymistrz',
        im: 'Mistrz międzynarodowy',
        fm: 'Mistrz FIDE',
        cm: 'Kandydat na mistrza',
        note: 'Do tytułu arcymistrza lub mistrza międzynarodowego potrzebne są również dobre wyniki turniejowe.',
      },
    },
  },

  leaderboard: {
    meta: {
      title: 'Stwórz darmowy ranking ELO w przeglądarce',
      description:
        'Stwórz ranking prosto w przeglądarce. Dodaj graczy, rejestruj mecze i zobacz tabelę liczoną według ELO. Bez konta, a ranking zapisuje się tylko u ciebie.',
    },
    headline: { pre: 'Stwórz własny', big: 'ranking', post: '' },
    lead: 'Dodaj graczy i rejestruj, kto wygrał. Ranking jest obliczany według tego samego wzoru ELO co w aplikacji.',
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
      emptyBody: 'Dodaj co najmniej dwóch graczy, aby zarejestrować pierwszy mecz. Wszyscy zaczynają od 1000.',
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
      removeBlocked: 'Nie można usunąć gracza z zapisanymi meczami',
      errEmpty: 'Wpisz nazwę.',
      errTooLong: 'Nazwa może mieć najwyżej 30 znaków.',
      errDuplicate: 'Gracz o tej nazwie już istnieje.',
      errFull: 'Ranking jest pełny. Mieści najwyżej 100 graczy.',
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
      matchesFull: 'Ranking jest pełny. Mieści najwyżej 2000 meczów.',
      doublesNote: 'Tutaj rejestrujesz mecze singlowe. Debel znajdziesz w aplikacji.',
      standings: 'Ranking',
      colRank: 'Poz.',
      colPlayer: 'Gracz',
      colRating: 'ELO',
      colRecord: 'W-P',
      colRecordDraw: 'W-R-P',
      colLast: 'Zmiana',
      history: 'Historia meczów',
      historyShowing: 'Pokazano ostatnie mecze: {shown} z {total}.',
      beat: '{winner} wygrywa, {loser} przegrywa',
      drew: '{a} i {b} remisują',
      undo: 'Cofnij ostatni mecz',
      noMatches: 'Jeszcze żadnych meczów.',
      data: 'Przenieś lub wyczyść ranking',
      dataHint: 'Wyeksportuj ranking do pliku, aby go zachować. Zaimportuj plik tutaj, w tej samej albo innej przeglądarce, żeby odzyskać ranking.',
      exportFile: 'Eksportuj',
      importFile: 'Importuj',
      clear: 'Wyczyść ranking',
      clearConfirm: 'Usunąć wszystkich graczy i wszystkie mecze? Tego nie da się cofnąć.',
      yesClear: 'Tak, wyczyść ranking',
      importConfirm: 'Wczytać ranking „{name}” (gracze: {players}, mecze: {matches}) zamiast obecnego?',
      yesReplace: 'Tak, zastąp',
      importErrors: {
        notJson: 'Nie udało się odczytać pliku. Wybierz plik wyeksportowany z tej strony.',
        tooLarge: 'Plik jest za duży, aby go zaimportować.',
        wrongFormat: 'To nie jest ranking wyeksportowany z tej strony.',
        wrongVersion: 'Plik pochodzi z innej wersji i nie da się go tutaj odczytać.',
        tooMany: 'W pliku jest więcej graczy lub meczów, niż może być w rankingu.',
        invalid: 'Plik zawiera błędne dane i nie został zaimportowany.',
      },
    },
    local: {
      h2: 'Ranking jest tylko w twojej przeglądarce',
      body: 'Wszystko zapisuje się na tym urządzeniu. Ranking nie jest nigdzie wysyłany i nikt inny go nie widzi. Jeśli usuniesz dane przeglądarki, ranking zniknie. Wyeksportuj go, jeśli chcesz go zachować albo przenieść.',
    },
    app: {
      h2: 'W aplikacji ranking jest w chmurze',
      body: 'Tutaj ranking jest przypisany do jednej przeglądarki i tylko ty rejestrujesz mecze. W ELO Rankings tablica z rankingiem jest w chmurze. Każdy ma ją na swoim telefonie, a gdy ktoś zarejestruje mecz, ranking aktualizuje się na żywo u wszystkich.',
      points: [
        'Każdy rejestruje swoje mecze',
        'Zaproś graczy kodem QR albo linkiem',
        'Czat dla graczy i powiadomienie, gdy ktoś cię wyprzedzi',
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
          a: 'Możesz wyeksportować ranking do pliku i go wysłać. Odbiorca importuje plik tutaj i dostaje kopię. Kopie nie aktualizują się nawzajem. Jeśli ten sam ranking ma prowadzić kilka osób, lepsza będzie aplikacja.',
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
          h2: 'Dlaczego ELO sprawdza się w tenisie stołowym',
          items: [
            {
              title: 'Dużo krótkich meczów',
              body: 'W tenisie stołowym w jeden wieczór można rozegrać wiele meczów. Każdy wynik wpływa na ELO, dzięki czemu ranking szybko nabiera kształtu.',
            },
            {
              title: 'Nie każdy musi grać równie często',
              body: 'Jedni grają co tydzień, inni raz w miesiącu. Punkty zależą od tego, z kim grasz, a nie od tego, jak często przychodzisz.',
            },
            {
              title: 'Opłaca się grać z lepszymi',
              body: 'Najwięcej daje wygrana z kimś, kto jest wyżej w rankingu, a porażka z nim kosztuje niewiele.',
            },
          ],
        },
        steps: {
          h2: 'Jak zacząć',
          items: [
            {
              title: 'Utwórz tablicę',
              body: 'Wybierz Tenis stołowy i nadaj tablicy nazwę. Graczy możesz dodać samodzielnie jako gości. Nie potrzebują do tego konta.',
            },
            {
              title: 'Zaproś graczy',
              body: 'Udostępnij link lub kod QR. Możesz też wydrukować plakat z kodem QR i powiesić go przy stole.',
            },
            {
              title: 'Rejestruj mecze',
              body: 'Wybierz dwóch graczy i wskaż zwycięzcę. Ranking aktualizuje się od razu i każdy widzi go na swoim telefonie.',
            },
          ],
        },
        sections: [
          {
            h2: 'W klubie',
            body: [
              'Dzięki klubowemu rankingowi gracze śledzą swoje postępy przez cały sezon. Widzą, komu warto rzucić wyzwanie, a nowi członkowie znajdują swój poziom.',
              'To ty decydujesz, kto może rejestrować mecze: wszyscy członkowie albo tylko osoby zarządzające tablicą. Na koniec sezonu ogłaszasz top 3 na czacie i zaczynasz od nowa.',
            ],
          },
          {
            h2: 'W biurze',
            body: [
              'Powieś plakat z kodem QR przy stole, a koledzy z pracy dołączą sami i nikt nie musi prowadzić listy. Mecz ping-ponga w przerwie na lunch trwa pięć minut, a zarejestrowanie go pięć sekund.',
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
            a: 'Z aplikacji korzystasz za darmo i bez reklam. Możesz rejestrować tyle meczów, ile chcesz, mieć jedną własną tablicę online i dołączać do dowolnej liczby innych. Premium jest opcjonalne i daje między innymi wykres ELO oraz statystyki bezpośrednich pojedynków.',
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
        lead: 'W piłkarzyki (futbol stołowy) gra się często dwóch na dwóch, nieraz zmieniając partnera z meczu na mecz. Mimo to w ELO Rankings każdy gracz ma własne ELO. Tablica jest w chmurze, więc ranking aktualizuje się na żywo u wszystkich graczy.',
        why: {
          h2: 'Dlaczego ELO sprawdza się w piłkarzykach',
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
              body: 'Wybierz graczy i dotknij zwycięskiej drużyny. Zajmuje to kilka sekund.',
            },
          ],
        },
        steps: {
          h2: 'Jak zacząć',
          items: [
            { title: 'Utwórz tablicę', body: 'Jako sport wybierz Piłkarzyki i włącz debel. Dodaj graczy jako gości albo ich zaproś.' },
            { title: 'Powieś kod QR', body: 'Wydrukuj plakat z kodem QR i powieś go przy stole, a nowi gracze od razu dołączą do tablicy.' },
            { title: 'Rejestruj mecze', body: 'Wybierz czterech graczy i wskaż zwycięską drużynę. Ranking aktualizuje się od razu i każdy widzi go na swoim telefonie.' },
          ],
        },
        sections: [
          {
            h2: 'W biurze',
            body: [
              'Ranking pokazuje, kto prowadzi, także tym, których nie było przy meczu w przerwie na lunch. Na czacie tablicy umówisz się na mecz, a gdy ktoś cię wyprzedzi, możesz dostać powiadomienie.',
            ],
          },
        ],
        faq: [
          {
            q: 'Czy możemy grać i singla, i debla?',
            a: 'Tak. Oba rodzaje meczów rejestruje się na tej samej tablicy. Wynik każdego meczu wpływa na indywidualne ELO gracza.',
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
            'Stwórz ranking ELO dla graczy w darta w klubie, pubie lub domu. Zapisuj wyniki w kilka sekund i śledź ranking przez cały sezon.',
        },
        headline: { pre: '', big: 'dart', post: 'z rankingiem ELO' },
        lead: 'ELO Rankings daje waszej ekipie wspólny ranking darta w chmurze. Gracie jak zwykle i rejestrujecie, kto wygrał, a ranking aktualizuje się na żywo u wszystkich graczy.',
        why: {
          h2: 'Dlaczego ELO sprawdza się w grze w darta',
          items: [
            {
              title: 'Liczy się, kogo pokonasz',
              body: 'Wygrana z najlepszym w klubie daje więcej niż wygrana z początkującym. Ranking pokazuje siłę gry, a nie tylko liczbę wygranych.',
            },
            {
              title: 'Nie każdy musi grać równie często',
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
            { title: 'Utwórz tablicę', body: 'Wybierz Dart i nadaj tablicy nazwę. Dodaj graczy jako gości albo ich zaproś.' },
            { title: 'Zaproś graczy', body: 'Udostępnij link lub kod QR albo powieś plakat z kodem QR przy tarczy.' },
            { title: 'Rejestruj mecze', body: 'Wybierz dwóch graczy i wskaż zwycięzcę. Ranking aktualizuje się od razu i każdy widzi go na swoim telefonie.' },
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
            q: 'Czy aplikacja liczy punkty w 501 albo w grze Cricket?',
            a: 'Nie. ELO Rankings rejestruje, kto wygrał mecz, a nie poszczególne rzuty.',
          },
          {
            q: 'Czy można grać w parach?',
            a: 'Tak. Mecze w parach rejestruje się na tej samej tablicy, a każdy gracz ma własne ELO.',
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
            'Stwórz ranking ELO dla graczy w bilard w klubie, pubie lub biurze. Zapisuj wyniki w kilka sekund i sprawdź, kto prowadzi w rankingu.',
        },
        headline: { pre: '', big: 'bilard', post: 'z rankingiem ELO' },
        lead: 'ELO Rankings daje waszej bilardowej ekipie wspólny ranking w chmurze, niezależnie od tego, czy gracie w ósemkę, dziewiątkę czy snookera. Gdy ktoś zarejestruje mecz, ranking aktualizuje się na żywo u wszystkich graczy.',
        why: {
          h2: 'Dlaczego ELO sprawdza się w bilardzie',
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
              title: 'Nie każdy musi grać równie często',
              body: 'Jedni grają co tydzień, inni rzadko. Punkty zależą od przeciwnika, a nie od liczby meczów.',
            },
          ],
        },
        steps: {
          h2: 'Jak zacząć',
          items: [
            { title: 'Utwórz tablicę', body: 'Jako sport wybierz Bilard albo Pool i nadaj tablicy nazwę. Dodaj graczy jako gości albo ich zaproś.' },
            { title: 'Zaproś graczy', body: 'Udostępnij link lub kod QR albo powieś plakat z kodem QR przy stole.' },
            { title: 'Rejestruj mecze', body: 'Wybierz dwóch graczy i wskaż zwycięzcę. Ranking aktualizuje się od razu i każdy widzi go na swoim telefonie.' },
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
            q: 'Czy można grać w parach?',
            a: 'Tak. Mecze w parach rejestruje się na tej samej tablicy, a każdy gracz ma własne ELO.',
          },
          {
            q: 'Czy aplikacja zapisuje partie albo punkty?',
            a: 'Nie. Rejestrujecie tylko zwycięzcę meczu. Sami ustalacie, z ilu partii składa się mecz.',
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

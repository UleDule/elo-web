// Albansk (shqip) speiling av nb.ts. Norsk er originalen: mening, fakta og tone kommer derfra.
// Terminologi som i appen (lib/l10n/app_sq.arb): tabelë (scoreboard), renditje (rangering),
// ndeshje, vlerësim og ELO fillestar, K-faktor I ngadaltë/Normal/I shpejtë, Singles og Doubles,
// barazim, vizitor (gjest), bisedë (chat), njoftim, në cloud, ti-form (ju om gruppa).
// Idrettsordene er de folk bruker og søker etter: ping pong, futboll tavoline (kalçeto),
// pikado og bilardo. Der teksten viser til idrettsvelgeren i appen, står appens egne navn
// (Ping pong, Kalçetto, Shigjeta, Bilardo, Pool).
import type { SiteContent } from './types'

export const sq: SiteContent = {
  common: {
    nav: {
      eloRating: 'Vlerësimi ELO',
      sports: 'Sportet',
      support: 'Mbështetje',
      privacy: 'Privatësia',
      language: 'Gjuha',
      home: 'Faqja kryesore',
    },
    sportNames: {
      'table-tennis': 'Ping pong',
      foosball: 'Futboll tavoline',
      darts: 'Pikado',
      pool: 'Bilardo',
    },
    download: {
      heading: 'Shkarko ELO Rankings',
      body: 'Përdorimi është falas, pa reklama. Për iPhone dhe Android.',
      scan: 'Skano për ta shkarkuar',
    },
    learn: {
      heading: 'Mëso më shumë',
      eloTitle: 'Si funksionon vlerësimi ELO',
      eloBody: "Shpjegim me figura që mund t'i provosh vetë, K-faktori dhe një kalkulator që llogarit njësoj si aplikacioni.",
      sportsHeading: 'ELO Rankings për sportin tënd',
    },
    footer: {
      tagline: 'Kush është më i miri?',
      explore: 'Zbulo',
      help: 'Ndihmë',
    },
  },

  home: {
    title: 'ELO Rankings: renditje për ping pong, pikado, shah e më shumë',
    description:
      'Krijo një renditje ELO për klubin, zyrën ose shoqërinë. Regjistro ndeshje në ping pong, shah, pikado, futboll tavoline dhe bilardo. Falas në iPhone dhe Android.',
    online: 'Tabela e renditjes është në cloud. Kur dikush regjistron një ndeshje, renditja përditësohet në kohë reale te të gjithë anëtarët.',
  },

  elo: {
    meta: {
      title: 'Sistemi i vlerësimit ELO: shpjegim dhe kalkulator',
      description:
        'Vlerësimi ELO tregon sa i mirë është një lojtar në krahasim me të tjerët. Shiko si lëvizin pikët, çfarë bën K-faktori dhe nga vjen sistemi. Me kalkulator.',
    },
    headline: { pre: 'Vlerësimi ELO', big: 'i shpjeguar', post: '' },
    lead: 'Vlerësimi ELO është një numër që tregon sa i mirë është një lojtar në krahasim me të tjerët. Llogaritet duke parë kë mposht dhe ndaj kujt humb, jo vetëm sa shpesh fiton.',
    toCalculator: 'Shko te kalkulatori',
    players: {
      a: 'Ema',
      b: 'Luka',
      wins: (name) => `${name} fiton`,
    },
    tells: {
      h2: 'Çfarë tregon numri',
      items: [
        {
          title: 'Sa i mirë je',
          body: 'Vlerësimi është një masë e forcës së lojës. Në krye është ai që ia ka dalë më mirë kundër të tjerëve në grup.',
        },
        {
          title: 'Kush është favorit',
          body: 'Diferenca mes dy vlerësimeve është një parashikim. Me 100 pikë më shumë se kundërshtari, pritet të fitosh rreth dy nga tri ndeshje.',
        },
        {
          title: 'Kush duhet të ndeshet me kë',
          body: 'Dy lojtarë me vlerësim pothuajse të njëjtë bëjnë një ndeshje të barabartë. Prandaj ELO përdoret edhe për matchmaking: për të caktuar ndeshje ku mund të fitojë secili.',
        },
      ],
      note: 'Numri vlen vetëm brenda grupit ku është llogaritur. 1200 në ping pong në punë dhe 1200 në shah nuk mund të krahasohen.',
    },
    how: {
      h2: 'Si lëvizin pikët',
      body: [
        'Pas çdo ndeshjeje, rezultati krahasohet me parashikimin. Fituesi merr pikë, dhe humbësi jep po aq. Nëse favoriti bëri atë që pritej, lëvizin pak pikë. Nëse fitoi ai që është më poshtë në renditje, lëvizin shumë.',
        'Kështu numri korrigjohet vetë. Nëse vlerësimi yt është tepër i ulët, fiton më shpesh nga sa pritet dhe ngjitesh. Nëse është tepër i lartë, humb pikë derisa të jetë i saktë. Pas disa ndeshjesh, secili gjendet pak a shumë aty ku i takon.',
        'Prandaj ka rëndësi kë mposht. Një fitore kundër më të mirit të grupit jep shumë pikë, një fitore kundër një fillestari pothuajse asnjë.',
      ],
    },
    formula: {
      h2: 'Formula',
      intro: 'Llogaritja bëhet në dy hapa. Së pari, nga diferenca e vlerësimeve llogaritet rezultati i pritur. Pastaj vlerësimi përshtatet sipas asaj që ndodhi në të vërtetë.',
      expectedLabel: 'Rezultati i pritur',
      expected: 'E = 1 / (1 + 10^((vlerësimi i kundërshtarit − vlerësimi yt) / 400))',
      newLabel: 'Vlerësimi i ri',
      updated: 'vlerësimi i ri = vlerësimi i vjetër + K × (rezultati − E)',
      legend: [
        'Rezultati është 1 për fitore, 0,5 për barazim dhe 0 për humbje.',
        'E është një numër mes 0 dhe 1. Nëse E është 0,64, pritet të marrësh 64 për qind të pikëve.',
        'K është K-faktori. Ai përcakton sa pikë mund të lëvizë një ndeshje e vetme.',
        '400 është një shkallë fikse: me 400 pikë më shumë se kundërshtari, pritet të fitosh rreth dhjetë nga njëmbëdhjetë ndeshje.',
      ],
    },
    kFactor: {
      h2: 'Çfarë është K-faktori?',
      body: [
        'K-faktori përcakton sa mund ta lëvizë vlerësimin një ndeshje e vetme. Me K të lartë, vlerësimi ngjitet dhe bie shpejt. Me K të ulët, renditja është më e qetë dhe duhen më shumë ndeshje që të ndryshojë.',
        'Cili K ju përshtatet varet nga sa shpesh luani. Në shahun e nivelit të lartë K-faktori është 10, prandaj vlerësimi i më të mirëve lëviz ngadalë.',
      ],
      equalLabel: 'Fitorja kundër një lojtari po aq të mirë jep',
      rows: [
        { name: 'I ngadaltë', k: 16, fits: 'Për grupe që luajnë shumë dhe duan një renditje të qëndrueshme.' },
        { name: 'Normal', k: 32, fits: 'Zgjedhja e zakonshme. I përshtatet shumicës.' },
        { name: 'I shpejtë', k: 64, fits: 'Për grupe që luajnë rrallë, ose që duan që çdo ndeshje të ndihet.' },
      ],
    },
    calculator: {
      h2: 'Kalkulatori ELO',
      intro: 'Shkruaj dy vlerësime, zgjidh rezultatin dhe K-faktorin, dhe shiko sa pikë lëviz ndeshja.',
      playerA: 'Lojtari A',
      playerB: 'Lojtari B',
      rating: 'Vlerësimi',
      result: 'Rezultati',
      aWins: 'Fiton A',
      draw: 'Barazim',
      bWins: 'Fiton B',
      kFactor: 'K-faktor',
      kNames: { 16: 'I ngadaltë', 32: 'Normal', 64: 'I shpejtë' },
      winChance: 'Shanset për fitore',
      newRating: 'Vlerësimi i ri',
      change: 'Ndryshimi',
      note: 'Shanset për fitore janë rezultati i pritur nga formula më sipër. Në Doubles, përdor mesataren e vlerësimeve të secilit ekip.',
    },
    good: {
      h2: 'Mirë të dihet',
      items: [
        {
          h3: 'ELO fillestar',
          body: 'Të gjithë fillojnë nga i njëjti numër, për shembull 1000. Vetë numri nuk do të thotë asgjë. Ajo që ka rëndësi është diferenca mes lojtarëve. Një lojtar i ri që është i mirë ngjitet shpejt, sepse fitoret kundër lojtarëve më lart në renditje japin shumë pikë.',
        },
        {
          h3: 'Barazimi',
          body: 'Barazimi vlen sa gjysmë fitoreje për të dy. Nëse lojtarët kanë vlerësim të njëjtë, nuk lëviz asnjë pikë. Nëse njëri është më lart në renditje, pak pikë kalojnë te tjetri.',
        },
        {
          h3: 'Doubles',
          body: 'Një mënyrë e zakonshme për të llogaritur Doubles (çifte) është të merret mesatarja e vlerësimeve të secilit ekip dhe dy mesataret të ndeshen sikur të ishin dy lojtarë. Të dy lojtarët e ekipit marrin të njëjtin ndryshim, por secili vazhdon të ketë vlerësimin e vet. Prandaj mund ta ndërroni partnerin nga ndeshja në ndeshje.',
        },
      ],
    },
    history: {
      h2: 'Nga vjen ELO?',
      intro: [
        'ELO nuk është shkurtim, por mbiemër. Arpad Elo lindi në Hungari në vitin 1903 dhe u shpërngul në SHBA me prindërit kur ishte fëmijë. Ai ishte profesor i fizikës në Universitetin Marquette në Milwaukee nga viti 1926 deri në 1969, dhe njëkohësisht një nga shahistët më të fortë të shtetit Wisconsin: e fitoi kampionatin e shtetit tetë herë.',
        'Federata amerikane e shahut kishte tashmë një sistem pikësh, por ai ndonjëherë nxirrte numra që shumëkujt i dukeshin çorientues. Elo krijoi një të ri, të mbështetur në statistikë, ku diferenca mes dy numrave tregon sa shpesh pritet që njëri ta mposhtë tjetrin.',
      ],
      duelPhoto: {
        alt: 'Dy shahistë para një fushe shahu, me pllakat e emrave përpara tyre dhe me shikues pas. Fotografi bardhë e zi e vitit 1960.',
        caption:
          'Bobby Fischer (majtas) kundër kampionit të botës Mihail Tal në Olimpiadën e Shahut në Lajpcig, në vitin 1960. Po atë vit federata amerikane e shahut filloi ta përdorte sistemin e Elos.',
      },
      recognized: {
        h3: 'Pse i besohet kaq shumë?',
        body: [
          'Sistemi është i thjeshtë: një formulë e vetme, dhe një ndeshje mund ta llogaritësh me një makinë llogaritëse xhepi. Megjithatë, ai merr parasysh me kë luan, tregon paraprakisht si pritet të shkojë një ndeshje dhe korrigjohet vetë kur një lojtar bëhet më i mirë ose më i dobët.',
          'Në shah, ky numër është bërë pika e referimit. Titujt varen prej tij: titulli Mjeshtër i Madh kërkon, ndër të tjera, një vlerësim prej 2500.',
        ],
      },
      today: {
        h3: 'Shumë përtej fushës së shahut',
        body: [
          'Sot i njëjti parim përdoret në tenis, futboll, basketboll, bilardo, lojëra tavoline dhe e-sport. Renditja botërore e futbollit për meshkuj mbështetet në ELO që nga viti 2018, dhe po kështu edhe renditja e femrave. Në Gjermani, të gjithë lojtarët aktivë të tenisit të tavolinës kanë një vlerësim të ngjashëm që nga viti 2011.',
          'Në internet kjo është bërë gjë e përditshme. Faqet e shahut dhe shumë lojëra online përdorin variante të sistemit për matchmaking: të vënë përballë dikujt që është pak a shumë po aq i mirë sa ti.',
        ],
      },
      hallPhoto: {
        alt: 'Një sallë e madhe me radhë të gjata tavolinash shahu dhe me disa qindra lojtarë.',
        caption: 'Olimpiada e Shahut në Samarkand në vitin 2026. Federata ndërkombëtare e shahut e përdor sistemin e Elos që nga viti 1970.',
      },
      photoBy: 'Foto',
      cropped: 'e prerë',
    },
    faq: {
      h2: 'Pyetje të shpeshta',
      items: [
        {
          q: 'Sa është një vlerësim i mirë ELO?',
          a: 'Varet nga grupi. Numri ka kuptim vetëm në krahasim me të tjerët që luajnë. Nëse je mbi ELO-n fillestar, ke marrë më shumë pikë sesa ke dhënë.',
        },
        {
          q: 'A mund të humbas pikë kur fitoj?',
          a: 'Jo. Një fitore nuk të heq kurrë pikë. Kundër një lojtari shumë më poshtë në renditje, fitorja mund të japë vetëm një pikë, ose asnjë kur ndryshimi rrumbullakohet në pikë të plota.',
        },
        {
          q: 'A duhet të luajnë të gjithë të njëjtin numër ndeshjesh?',
          a: 'Jo. Pikët varen nga kundërshtari dhe nga rezultati, jo nga numri i ndeshjeve që ke luajtur. Prandaj ELO funksionon mirë në grupe ku disa luajnë më shpesh se të tjerët.',
        },
        {
          q: 'A është ELO njësoj si tabela e një kampionati?',
          a: 'Jo. Tabela e kampionatit numëron fitoret. ELO merr parasysh kë ke mposhtur, prandaj një fitore kundër më të mirit vlen shumë më tepër se një fitore kundër të fundit në renditje.',
        },
      ],
    },
    app: {
      h2: 'Provoje me shoqërinë tënde',
      body: 'Aplikacioni ELO Rankings i llogarit të gjitha këto për ty. Krijo një tabelë, fto lojtarët me një kod QR dhe regjistro ndeshjet me pak prekje. Tabela është në cloud: kur dikush regjistron një ndeshje, renditja përditësohet në kohë reale te të gjithë anëtarët.',
      pointsHeading: 'Si llogarit aplikacioni',
      points: [
        'Të gjithë fillojnë nga 1000. Me Premium mund të zgjedhësh një numër tjetër.',
        'K-faktorin e zgjedh për çdo tabelë: I ngadaltë, Normal ose I shpejtë.',
        'Ndryshimi rrumbullakohet në pikë të plota.',
        'Ti vendos nëse lejohen barazimet.',
        'Doubles llogariten me mesataren e secilit ekip.',
        'Kalkulatori në këtë faqe llogarit në të njëjtën mënyrë.',
      ],
    },
    figures: {
      win: 'Fitorja jep',
      loss: 'Humbja jep',
      chance: 'Shanset për fitore',
      duel: {
        eyebrow: 'Provoje vetë',
        prompt: 'Kush fiton? Shtyp njërin prej tyre.',
        again: 'Shtyp disa herë dhe shiko si lëvizin shanset.',
        kLabel: 'K-faktor 32',
        asExpected: 'Siç pritej. Lëvizin pak pikë.',
        upset: 'Një surprizë. Lëvizin shumë pikë.',
        even: 'Të barabartë para ndeshjes. Lëviz rreth gjysma e K-faktorit.',
        reset: 'Fillo nga e para',
      },
      curve: {
        title: 'Nga diferenca e vlerësimeve te shanset për fitore',
        caption: 'Formula e rezultatit të pritur, si grafik. Lëviz rrëshqitësin. Pikët janë llogaritur me K-faktor 32.',
        slider: 'Diferenca e vlerësimeve',
        above: 'Ke {n} pikë më shumë se kundërshtari',
        below: 'Ke {n} pikë më pak se kundërshtari',
        equal: 'Keni vlerësim të njëjtë',
      },
      kChart: {
        title: 'Të njëjtat dhjetë ndeshje, tre K-faktorë',
        caption:
          'Një lojtar fillon nga 1000 dhe përballet me kundërshtarë me 1000. Shtatë fitore dhe tri humbje japin tri kurba të ndryshme: sa më i lartë K-faktori, aq më të mëdha luhatjet.',
        axis: 'Ndeshja',
        start: 'Fillimi',
      },
      doubles: {
        title: 'Si llogaritet një ndeshje Doubles',
        caption: 'Mesataret ndeshen si dy lojtarë. Të dy lojtarët e ekipit marrin të njëjtin ndryshim në vlerësimin e vet.',
        teamA: 'Ekipi A',
        teamB: 'Ekipi B',
        average: 'Mesatarja',
        aWins: 'Fiton ekipi A',
        bWins: 'Fiton ekipi B',
      },
      origin: [
        {
          year: '1960',
          text: 'Federata amerikane e shahut fillon ta përdorë sistemin. Shumë shpejt ai shihet si më i drejtë dhe më i saktë se i vjetri.',
        },
        {
          year: '1970',
          text: 'Federata ndërkombëtare e shahut bën të njëjtën gjë. Deri në mesin e viteve 1980, Elo i llogarit numrat vetë.',
        },
        { year: 'Sot', text: 'Numri përdoret në sporte dhe lojëra në mbarë botën, nga shahu dhe futbolli deri tek e-sporti.' },
      ],
      ladder: {
        title: 'Pika e referimit në shah',
        caption: 'Vlerësimet që kërkohen për titujt e federatës ndërkombëtare të shahut, dhe vlerësimi më i lartë që ka pasur ndonjëherë dikush.',
        top: 'Vlerësimi më i lartë i të gjitha kohërave: Magnus Carlsen, në 2014 dhe 2019',
        gm: 'Mjeshtër i Madh',
        im: 'Mjeshtër Ndërkombëtar',
        fm: 'Mjeshtër FIDE',
        cm: 'Kandidat Mjeshtër',
        note: 'Titujt Mjeshtër i Madh dhe Mjeshtër Ndërkombëtar kërkojnë edhe rezultate të forta në turne.',
      },
    },
  },

  leaderboard: {
    meta: {
      title: 'Krijo një listë renditjeje me ELO në shfletues',
      description:
        'Krijo një listë renditjeje direkt në shfletues. Shto lojtarë, regjistro ndeshje dhe shiko tabelën e llogaritur me ELO. Pa llogari, dhe lista ruhet vetëm te ti.',
    },
    headline: { pre: 'Krijo vetë një', big: 'listë renditjeje', post: '' },
    lead: 'Shto lojtarët dhe regjistro kush fitoi. Tabela llogaritet me të njëjtën formulë ELO si në aplikacion.',
    navName: 'Listë renditjeje',
    card: {
      title: 'Krijo një listë renditjeje në shfletues',
      body: 'Pa llogari dhe pa shkarkim. Shto lojtarë, regjistro ndeshje dhe shiko tabelën.',
    },
    fromCalculator: 'Dëshiron të mbash një listë të plotë? Krijo një listë renditjeje',
    ui: {
      loading: 'Po ngarkohet lista…',
      unnamed: 'Pa emër',
      emptyTitle: 'Fillo një listë',
      emptyBody: 'Shto të paktën dy lojtarë, pastaj mund të regjistrosh ndeshjen e parë. Të gjithë fillojnë nga 1000.',
      editHeading: 'Modifiko listën',
      settings: 'Cilësimet',
      listName: 'Emri i listës',
      listNamePlaceholder: 'Ping pong në punë',
      kFactor: 'K-faktor',
      kNames: { 16: 'I ngadaltë', 32: 'Normal', 64: 'I shpejtë' },
      kHint: 'Vlen për ndeshjet që regjistron tani e tutje. Ndeshjet e regjistruara më parë e ruajnë K-faktorin e tyre.',
      allowDraw: 'Lejo barazimet',
      players: 'Lojtarët',
      playerCount: '{count} nga {max}',
      addPlaceholder: 'Emri i lojtarit',
      add: 'Shto',
      rename: 'Riemërto',
      save: 'Ruaj',
      cancel: 'Anulo',
      remove: 'Hiq',
      removeBlocked: 'Ka ndeshje dhe nuk mund të hiqet',
      errEmpty: 'Shkruaj një emër.',
      errTooLong: 'Emri mund të ketë më së shumti 30 karaktere.',
      errDuplicate: 'Ekziston tashmë një lojtar me këtë emër.',
      errFull: 'Lista ka vend për 100 lojtarë.',
      newMatch: 'Ndeshje e re',
      registerMatch: 'Regjistro ndeshje',
      playerA: 'Lojtari A',
      playerB: 'Lojtari B',
      choosePlayer: 'Zgjidh lojtarin',
      result: 'Kush fitoi?',
      won: '{name} fitoi',
      draw: 'Barazim',
      confirmMatch: 'Regjistro ndeshjen',
      needTwoPlayers: 'Shto të paktën dy lojtarë për të regjistruar një ndeshje.',
      pickTwo: 'Zgjidh dy lojtarë dhe shëno kush fitoi. Ndryshimin e sheh para se ta konfirmosh.',
      matchesFull: 'Lista ka vend për 2000 ndeshje.',
      doublesNote: 'Këtu regjistrohen vetëm Singles. Doubles i gjen në aplikacion.',
      standings: 'Tabela',
      colRank: 'Nr.',
      colPlayer: 'Lojtari',
      colRating: 'ELO',
      colRecord: 'F-H',
      colRecordDraw: 'F-B-H',
      colLast: 'Së fundi',
      history: 'Historiku i ndeshjeve',
      historyShowing: 'Ndeshjet e fundit: {shown} nga {total}.',
      beat: '{winner} mposhti {loser}',
      drew: '{a} dhe {b} luajtën barazim',
      undo: 'Zhbëj ndeshjen e fundit',
      noMatches: 'Ende pa ndeshje.',
      data: 'Zhvendos ose zbraz listën',
      dataHint: 'Eksporti është një skedar të dhënash. Importoje këtu, në të njëjtin shfletues ose në një tjetër, për ta rikthyer listën.',
      exportFile: 'Eksporto',
      importFile: 'Importo',
      clear: 'Zbraz listën',
      clearConfirm: 'Të fshihen të gjithë lojtarët dhe ndeshjet? Kjo nuk mund të zhbëhet.',
      yesClear: 'Po, zbraze listën',
      importConfirm: 'Të zëvendësohet lista që ke tani me „{name}“ (lojtarë: {players}, ndeshje: {matches})?',
      yesReplace: 'Po, zëvendësoje',
      importErrors: {
        notJson: 'Skedari nuk u lexua dot. Zgjidh një skedar të eksportuar nga kjo faqe.',
        tooLarge: 'Skedari është tepër i madh për të qenë një listë nga kjo faqe.',
        wrongFormat: 'Kjo nuk është një listë e eksportuar nga kjo faqe.',
        wrongVersion: 'Skedari është krijuar me një version tjetër dhe nuk mund të lexohet këtu.',
        tooMany: 'Skedari ka më shumë lojtarë ose ndeshje sesa nxë lista.',
        invalid: 'Skedari përmban të dhëna të pasakta dhe nuk u importua.',
      },
    },
    local: {
      h2: 'Lista gjendet vetëm në shfletuesin tënd',
      body: 'Gjithçka ruhet në këtë pajisje. Asgjë nuk dërgohet askund, dhe askush tjetër nuk e sheh listën. Nëse i fshin të dhënat e shfletuesit, lista zhduket. Eksportoje listën nëse dëshiron ta ruash ose ta zhvendosësh.',
    },
    app: {
      h2: 'Në aplikacion, lista është në cloud',
      body: 'Këtu lista është e lidhur me një shfletues të vetëm, dhe vetëm ti regjistron. Në ELO Rankings tabela është në cloud. Secili e ka në telefonin e vet, dhe kur dikush regjistron një ndeshje, renditja përditësohet në kohë reale te të gjithë.',
      points: [
        'Secili i regjistron vetë ndeshjet e veta',
        'Fto lojtarët me një kod QR ose me një lidhje',
        'Bisedë e veçantë për listën dhe njoftim kur dikush të kalon',
        'Doubles, ku çdo lojtar ka vlerësimin e vet',
        'Mund të bashkohesh me sa tabela të tjera të duash',
      ],
    },
    faq: {
      h2: 'Pyetje të shpeshta',
      items: [
        {
          q: 'Ku ruhet lista?',
          a: 'Në shfletuesin tënd, në pajisjen që po përdor tani. Nuk na dërgohet as neve, as dikujt tjetër. Prandaj nuk e sheh në një pajisje tjetër pa e eksportuar dhe importuar më parë.',
        },
        {
          q: 'A mund ta ndaj listën me të tjerët?',
          a: 'Mund ta eksportosh listën si skedar dhe ta dërgosh. Marrësi e importon skedarin këtu dhe merr një kopje. Pas kësaj, kopjet nuk janë më të lidhura me njëra-tjetrën. Nëse të njëjtën listë duhet ta mbajnë disa veta, zgjidhja është aplikacioni.',
        },
        {
          q: 'A llogarit njësoj si aplikacioni?',
          a: 'Po. E njëjta formulë, i njëjti rrumbullakim dhe të njëjtët tre K-faktorë. Të gjithë fillojnë nga 1000.',
        },
        {
          q: 'Cili është ndryshimi nga aplikacioni?',
          a: 'Këtu ka vetëm një listë, vetëm Singles, dhe vetëm ti regjistron. Në aplikacion lista është në cloud: secili e ka në telefonin e vet, dhe përditësohet në kohë reale kur dikush regjistron një ndeshje. Aplikacioni ka edhe ftesa, bisedë dhe Doubles.',
        },
      ],
    },
  },

  sports: {
    labels: {
      stepsEyebrow: 'Hapat e parë',
      faqHeading: 'Pyetje të shpeshta',
      eloLinkTitle: 'Si funksionon vlerësimi ELO',
      eloLinkBody: 'Shpjegim, figura dhe kalkulator.',
      otherSports: 'Sporte të tjera',
      breadcrumbHome: 'Faqja kryesore',
    },
    pages: {
      'table-tennis': {
        meta: {
          title: 'Renditje për ping pong: aplikacion për klub e zyrë',
          description:
            'Krijo një renditje ELO për ping pong në klub, në zyrë ose me shoqërinë. Regjistro ndeshje në pak sekonda, Singles dhe Doubles, dhe shiko kush është më i miri.',
        },
        headline: { pre: 'Renditje për', big: 'ping pong', post: '' },
        lead: 'Me ELO Rankings dihet gjithmonë kush është më i miri në tavolinë. Ju luani si zakonisht dhe regjistroni fituesin. Tabela është në cloud, prandaj renditja përditësohet në kohë reale te të gjithë anëtarët.',
        why: {
          h2: 'Pse ELO është i përshtatshëm për ping pong',
          items: [
            {
              title: 'Shumë ndeshje të shkurtra',
              body: 'Në tenisin e tavolinës, një mbrëmje sjell shumë rezultate. ELO i përdor të gjitha, prandaj renditja bëhet shpejt e saktë.',
            },
            {
              title: 'Nuk ka problem nëse disa luajnë më rrallë',
              body: 'Disa luajnë çdo javë, të tjerë një herë në muaj. Pikët varen nga kundërshtari, jo nga sa shpesh vjen.',
            },
            {
              title: 'Ia vlen të sfidosh',
              body: 'Fitorja kundër dikujt më lart në renditje jep më së shumti pikë. Kështu ka më shumë ndeshje të barabarta dhe më pak diskutime se kush është vërtet më i miri.',
            },
          ],
        },
        steps: {
          h2: 'Si të filloni',
          items: [
            {
              title: 'Krijo një tabelë',
              body: "Zgjidh Ping pong dhe vëri një emër tabelës. Lojtarët mund t'i shtosh vetë si vizitorë, pa u dashur të hapin llogari.",
            },
            {
              title: 'Fto lojtarët',
              body: 'Ndaj një lidhje ose një kod QR. Mund të printosh edhe një poster QR dhe ta varësh pranë tavolinës.',
            },
            {
              title: 'Regjistro ndeshjet',
              body: 'Zgjidh dy lojtarët dhe shtyp fituesin. Renditja përditësohet menjëherë, dhe të gjithë e shohin në telefonin e tyre.',
            },
          ],
        },
        sections: [
          {
            h2: 'Në klub',
            body: [
              'Një renditje e brendshme i lidh mbrëmjet e stërvitjes me njëra-tjetrën. Lojtarët shohin kë duhet të sfidojnë, dhe anëtarët e rinj e gjejnë shpejt nivelin e tyre.',
              'Ti vendos kush mund të regjistrojë ndeshje: të gjithë anëtarët, ose vetëm ata që e menaxhojnë tabelën. Kur mbaron sezoni, i shpall tre vendet e para në bisedë dhe e nis nga e para.',
            ],
          },
          {
            h2: 'Në zyrë',
            body: [
              'Var posterin QR pranë tavolinës, dhe kolegët hyjnë vetë, pa pasur nevojë që dikush të administrojë një listë. Një ndeshje në pushimin e drekës zgjat pesë minuta, kurse regjistrimi pesë sekonda.',
              'Çdo tabelë ka bisedën e vet, dhe mund të marrësh njoftim kur dikush të kalon në renditje.',
            ],
          },
          {
            h2: 'Singles dhe Doubles',
            body: [
              'Aplikacioni i mbështet edhe Singles, edhe Doubles në të njëjtën tabelë. Në Doubles ndeshen mesataret e vlerësimeve të secilit ekip, dhe të dy lojtarët e ekipit marrin të njëjtin ndryshim.',
              'Çdo lojtar ka vlerësimin e vet, prandaj mund ta ndërroni partnerin lirisht.',
            ],
          },
        ],
        faq: [
          {
            q: 'A është me pagesë?',
            a: 'Përdorimi i aplikacionit është falas, pa reklama. Mund të regjistrosh sa ndeshje të duash, të kesh një tabelë online tënden dhe të bashkohesh me sa të tjera të duash. Premium është opsional dhe të jep, ndër të tjera, grafikun e ELO-s dhe statistika kundër çdo kundërshtari.',
          },
          {
            q: 'A duhet ta shkarkojnë të gjithë aplikacionin?',
            a: "Jo. Ai që e menaxhon tabelën mund t'i shtojë lojtarët si vizitorë dhe t'i regjistrojë ndeshjet për ta. Kush të dojë, mund ta marrë më vonë vendin e vet dhe ta ruajë vlerësimin dhe historikun.",
          },
          {
            q: 'A i regjistron aplikacioni setet dhe pikët?',
            a: 'Jo. Ju regjistroni kush e fitoi ndeshjen. ELO-s i duhet vetëm rezultati, dhe pikërisht kjo e bën regjistrimin kaq të shpejtë.',
          },
          {
            q: 'Sa lojtarë mund të marrin pjesë?',
            a: 'Një tabelë ka vend për një klub të tërë. Shumica e grupeve kanë nga tetë deri në tridhjetë lojtarë.',
          },
        ],
      },

      foosball: {
        meta: {
          title: 'Renditje ELO për futboll tavoline (kalçeto)',
          description:
            'Krijo një renditje ELO për futboll tavoline (kalçeto). Regjistro ndeshje në pak sekonda, Singles dhe Doubles, dhe ndërro partner sa herë të duash.',
        },
        headline: { pre: 'Renditje për', big: 'futboll tavoline', post: '' },
        lead: 'Futbolli i tavolinës (kalçeto ose bilardino) luhet zakonisht dy kundër dy, çdo herë me partner tjetër. Megjithatë, ELO Rankings i jep çdo lojtari vlerësimin e vet. Tabela është në cloud, prandaj renditja përditësohet në kohë reale te të gjithë anëtarët.',
        why: {
          h2: 'Pse ELO është i përshtatshëm për futboll tavoline',
          items: [
            {
              title: 'Doubles me vlerësime individuale',
              body: 'Ndeshen mesataret e vlerësimeve të secilit ekip, dhe të dy lojtarët e ekipit marrin të njëjtin ndryshim. Ndërroni partnerin sa herë të doni.',
            },
            {
              title: 'I drejtë për çdo nivel',
              body: 'Nëse mposht një ekip më të fortë, merr shumë pikë. Nëse mposht një më të dobët, merr pak. Nuk ia vlen të zgjedhësh ndeshje të lehta.',
            },
            {
              title: 'Mjaft i shpejtë për pushimin',
              body: 'Zgjidh lojtarët dhe shtyp ekipin fitues. Duhen vetëm pak sekonda, prandaj regjistrimi bëhet vërtet.',
            },
          ],
        },
        steps: {
          h2: 'Si të filloni',
          items: [
            { title: 'Krijo një tabelë', body: 'Zgjidh Kalçetto si sport dhe aktivizo Doubles. Shtoji lojtarët si vizitorë, ose ftoji.' },
            { title: 'Var kodin QR', body: 'Printo posterin QR dhe vare pranë tavolinës, që lojtarët e rinj të hyjnë menjëherë.' },
            { title: 'Regjistro ndeshjet', body: 'Zgjidh katër lojtarët dhe shtyp ekipin që fitoi. Renditja përditësohet menjëherë, dhe të gjithë e shohin në telefonin e tyre.' },
          ],
        },
        sections: [
          {
            h2: 'Në zyrë',
            body: [
              'Me një renditje, tavolina bëhet më shumë se një mënyrë për të kaluar kohën. Biseda e tabelës përdoret për të caktuar ndeshje, dhe mund të marrësh njoftim kur dikush të kalon.',
            ],
          },
        ],
        faq: [
          {
            q: 'A mund të luajmë edhe Singles, edhe Doubles?',
            a: 'Po. Të dyja mund të regjistrohen në të njëjtën tabelë, dhe çdo ndeshje llogaritet në vlerësimin e vetë lojtarit.',
          },
          {
            q: 'A i regjistron aplikacioni golat?',
            a: 'Jo. Ju regjistroni cili ekip fitoi. ELO-s i duhet vetëm rezultati.',
          },
          {
            q: 'A është me pagesë?',
            a: 'Përdorimi i aplikacionit është falas, pa reklama. Premium është opsional dhe të jep, ndër të tjera, grafikun e ELO-s dhe raporte.',
          },
        ],
      },

      darts: {
        meta: {
          title: 'Renditje për pikado (darts): klub dhe shoqëri',
          description:
            'Krijo një renditje ELO për pikado (shigjeta) në klub, në lokal ose në shtëpi. Regjistro kush fitoi në pak sekonda dhe ndiq renditjen gjatë gjithë sezonit.',
        },
        headline: { pre: 'Renditje për', big: 'pikado', post: '' },
        lead: 'ELO Rankings i jep shoqërisë që luan pikado (shigjeta) një renditje të përbashkët në cloud. Ju luani si zakonisht dhe regjistroni kush fitoi, dhe renditja përditësohet në kohë reale te të gjithë anëtarët.',
        why: {
          h2: 'Pse ELO është i përshtatshëm për pikado',
          items: [
            {
              title: 'Ka rëndësi kë mposht',
              body: 'Një fitore kundër më të mirit të klubit jep më shumë se një fitore kundër një fillestari. Renditja tregon forcën, jo vetëm numrin e fitoreve.',
            },
            {
              title: 'Funksionon edhe kur disa mungojnë',
              body: 'Jo të gjithë vijnë çdo mbrëmje. ELO funksionon edhe kur lojtarët kanë luajtur numër të ndryshëm ndeshjesh.',
            },
            {
              title: 'Përdoret krahas numëruesit të pikëve',
              body: 'Aplikacioni nuk është numërues pikësh për pikado. Për vetë ndeshjen përdorni atë që ju pëlqen, dhe në ELO Rankings regjistroni vetëm fituesin.',
            },
          ],
        },
        steps: {
          h2: 'Si të filloni',
          items: [
            { title: 'Krijo një tabelë', body: 'Zgjidh Shigjeta si sport dhe vëri një emër tabelës. Shtoji lojtarët si vizitorë, ose ftoji.' },
            { title: 'Fto lojtarët', body: 'Ndaj një lidhje ose një kod QR, ose var posterin QR pranë shënjestrës.' },
            { title: 'Regjistro ndeshjet', body: 'Zgjidh dy lojtarët dhe shtyp fituesin. Renditja përditësohet menjëherë, dhe të gjithë e shohin në telefonin e tyre.' },
          ],
        },
        sections: [
          {
            h2: 'Gjatë gjithë sezonit',
            body: [
              'Mund ta përfundosh sezonin kur të duash, të shpallësh tre vendet e para në bisedë dhe ta nisësh nga e para. Me Premium mund të ruash më parë një raport, në PDF, tekst ose CSV.',
            ],
          },
        ],
        faq: [
          {
            q: 'A i numëron aplikacioni pikët në 501 ose në cricket?',
            a: 'Jo. ELO Rankings regjistron kush e fitoi ndeshjen, jo gjuajtjet.',
          },
          {
            q: 'A mund të luajmë Doubles?',
            a: 'Po. Doubles mund të regjistrohen në të njëjtën tabelë, dhe çdo lojtar ka vlerësimin e vet.',
          },
          {
            q: 'A është me pagesë?',
            a: 'Përdorimi i aplikacionit është falas, pa reklama. Premium është opsional.',
          },
        ],
      },

      pool: {
        meta: {
          title: 'Renditje për bilardo: 8-ball, 9-ball dhe snooker',
          description:
            'Krijo një renditje ELO për bilardo në klub, në lokal ose në zyrë. Regjistro kush fitoi në pak sekonda dhe shiko kush është më i miri në tavolinë.',
        },
        headline: { pre: 'Renditje për', big: 'bilardo', post: '' },
        lead: 'ELO Rankings i jep shoqërisë së bilardos një renditje të përbashkët në cloud, çfarëdo që të luani: 8-ball, 9-ball ose snooker. Kur dikush regjistron një ndeshje, renditja përditësohet në kohë reale te të gjithë anëtarët.',
        why: {
          h2: 'Pse ELO është i përshtatshëm për bilardo',
          items: [
            {
              title: 'Ka rëndësi kë mposht',
              body: 'Një fitore kundër një lojtari lart në renditje jep shumë pikë. Një fitore kundër një lojtari poshtë në renditje jep pak.',
            },
            {
              title: 'Funksionon për çdo lloj loje',
              body: 'ELO-s i duhet vetëm një fitues. Mund të keni një tabelë për çdo lloj loje, ose një të përbashkët për të gjitha.',
            },
            {
              title: 'Funksionon edhe kur disa mungojnë',
              body: 'Disa luajnë çdo javë, të tjerë rrallë. Pikët varen nga kundërshtari, jo nga numri i ndeshjeve.',
            },
          ],
        },
        steps: {
          h2: 'Si të filloni',
          items: [
            { title: 'Krijo një tabelë', body: 'Zgjidh Bilardo ose Pool si sport dhe vëri një emër tabelës. Shtoji lojtarët si vizitorë, ose ftoji.' },
            { title: 'Fto lojtarët', body: 'Ndaj një lidhje ose një kod QR, ose var posterin QR pranë tavolinës.' },
            { title: 'Regjistro ndeshjet', body: 'Zgjidh dy lojtarët dhe shtyp fituesin. Renditja përditësohet menjëherë, dhe të gjithë e shohin në telefonin e tyre.' },
          ],
        },
        sections: [
          {
            h2: 'Në lokal dhe në klub',
            body: [
              'Çdo tabelë ka bisedën e vet, prandaj është e lehtë të caktoni ndeshjen e radhës. Mund të marrësh njoftim kur dikush të kalon në renditje.',
            ],
          },
        ],
        faq: [
          {
            q: 'A mund të luajmë Doubles?',
            a: 'Po. Doubles mund të regjistrohen në të njëjtën tabelë, dhe çdo lojtar ka vlerësimin e vet.',
          },
          {
            q: 'A i regjistron aplikacioni partitë ose pikët?',
            a: 'Jo. Ju regjistroni kush e fitoi ndeshjen. Sa parti ka një ndeshje, e vendosni vetë.',
          },
          {
            q: 'A është me pagesë?',
            a: 'Përdorimi i aplikacionit është falas, pa reklama. Premium është opsional.',
          },
        ],
      },
    },
  },
}

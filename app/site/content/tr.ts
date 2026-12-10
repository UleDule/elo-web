// Tyrkisk speiling av nb.ts (master). Terminologi som i appen (lib/l10n/app_tr.arb) og
// butikkteksten: sıralama (både scoreboard og rangering), maç, «maç kaydet», ELO puanı
// (rating), K faktörü Yavaş/Normal/Hızlı, tekler og çiftler, beraberlik, misafir oyuncu,
// davet, sohbet, bildirim, bulutta, çevrimiçi. Sen-form hele veien, også der norsk har «dere».
// Verktøyet i nettleseren heter «sıralama tablosu» og innholdet «liste», så det skilles
// fra appens «sıralama».
// Søkeordene i titlene: «ELO puanı nedir», «nasıl hesaplanır», «sıralama tablosu oluştur»
// og «masa tenisi / langırt / dart / bilardo sıralaması».
import type { SiteContent } from './types'

export const tr: SiteContent = {
  common: {
    nav: {
      eloRating: 'ELO puanı',
      sports: 'Sporlar',
      support: 'Destek',
      privacy: 'Gizlilik',
      language: 'Dil',
      home: 'Ana sayfa',
    },
    sportNames: {
      'table-tennis': 'Masa tenisi',
      foosball: 'Langırt',
      darts: 'Dart',
      pool: 'Bilardo',
    },
    download: {
      heading: "ELO Rankings'i indir",
      body: 'Kullanımı ücretsiz, reklam yok. iPhone ve Android için.',
      scan: 'İndirmek için tara',
    },
    learn: {
      heading: 'Daha fazlasını öğren',
      eloTitle: 'ELO sistemi nasıl çalışır?',
      eloBody: 'Kendin deneyebileceğin grafiklerle anlatım, K faktörü ve uygulamayla aynı hesabı yapan bir hesaplama aracı.',
      sportsHeading: 'Senin sporun için ELO Rankings',
    },
    footer: {
      tagline: 'Tartışmayı bitir',
      explore: 'Keşfet',
      help: 'Yardım',
    },
  },

  home: {
    title: 'ELO Rankings: masa tenisi, dart ve satranç sıralama uygulaması',
    description:
      "Kulübün, ofisin ya da arkadaşların için ELO sıralaması oluştur. Masa tenisi, satranç, dart, langırt ve bilardo maçlarını kaydet. iPhone ve Android'de ücretsiz.",
    online: 'Sıralama bulutta. Biri maç kaydettiğinde, gruptaki herkesin telefonunda canlı olarak güncellenir.',
  },

  elo: {
    meta: {
      title: 'ELO puanı nedir, nasıl hesaplanır? Hesaplama aracı',
      description:
        'ELO puanı, bir oyuncunun diğerlerine göre ne kadar iyi olduğunu gösterir. Nasıl hesaplandığını, K faktörünü ve sistemin kökenini öğren, hesaplama aracını dene.',
    },
    headline: { pre: 'ELO puanı', big: 'nedir?', post: '' },
    lead: 'ELO puanı, bir oyuncunun diğerlerine göre ne kadar iyi olduğunu gösteren bir sayıdır. Sadece ne sıklıkta kazandığına değil, kimi yendiğine ve kime yenildiğine göre hesaplanır.',
    toCalculator: 'Hesaplama aracına git',
    players: {
      a: 'Emma',
      b: 'Lucas',
      wins: (name) => `${name} kazansın`,
    },
    tells: {
      h2: 'ELO puanı neyi gösterir?',
      items: [
        {
          title: 'Ne kadar iyi olduğunu',
          body: 'ELO puanı, oyun gücünün bir ölçüsüdür. En üstte, gruptaki diğer oyunculara karşı en başarılı olan yer alır.',
        },
        {
          title: 'Kimin favori olduğunu',
          body: 'İki puan arasındaki fark bir tahmindir. Rakibinden 100 puan öndeysen, her üç maçtan yaklaşık ikisini kazanman beklenir.',
        },
        {
          title: 'Kimin kiminle oynaması gerektiğini',
          body: 'Puanları birbirine yakın iki oyuncu, dengeli bir maç demektir. ELO bu yüzden eşleştirmede (matchmaking) de kullanılır: iki tarafın da kazanabileceği maçlar ayarlamak için.',
        },
      ],
      note: 'Bu sayı sadece hesaplandığı grubun içinde bir anlam taşır. İş yerindeki masa tenisinde 1200 ile satrançta 1200 birbiriyle karşılaştırılamaz.',
    },
    how: {
      h2: 'Puanlar nasıl el değiştirir?',
      body: [
        'Her maçtan sonra sonuç, tahminle karşılaştırılır. Kazanan puan alır, kaybeden de aynı miktarda puan kaybeder. Favori bekleneni yaptıysa az puan el değiştirir. Düşük puanlı olan kazandıysa çok puan el değiştirir.',
        'Sayı böylece kendi kendini düzeltir. ELO puanın olması gerekenden düşükse beklenenden sık kazanır ve yükselirsin. Fazla yüksekse, yerine oturana kadar puan kaybedersin. Birkaç maçtan sonra herkes aşağı yukarı ait olduğu yerdedir.',
        'Kimi yendiğin bu yüzden önemlidir. Grubun en iyisini yenmek çok puan getirir, yeni başlayan birini yenmek ise neredeyse hiç getirmez.',
      ],
    },
    formula: {
      h2: 'ELO formülü',
      intro: 'Hesap iki adımdan oluşur. Önce puan farkından beklenen sonuç hesaplanır. Sonra ELO puanı, maçın gerçek sonucuna göre güncellenir.',
      expectedLabel: 'Beklenen sonuç',
      expected: 'E = 1 / (1 + 10^((rakibin puanı − senin puanın) / 400))',
      newLabel: 'Yeni ELO puanı',
      updated: 'yeni puan = eski puan + K × (sonuç − E)',
      legend: [
        'Sonuç, galibiyet için 1, beraberlik için 0,5 ve mağlubiyet için 0 olur.',
        "E, 0 ile 1 arasında bir sayıdır. E 0,64 ise puanların yüzde 64'ünü alman beklenir.",
        'K, K faktörüdür. Tek bir maçın puanı ne kadar değiştirebileceğini belirler.',
        '400 sabit bir ölçektir: rakibinden 400 puan öndeysen, her on bir maçtan yaklaşık onunu kazanman beklenir.',
      ],
    },
    kFactor: {
      h2: 'K faktörü nedir?',
      body: [
        'K faktörü, tek bir maçın ELO puanını ne kadar değiştirebileceğini belirler. K yüksekse puanlar hızla yükselir ve düşer. K düşükse sıralama daha sakindir ve değişmesi için daha çok maç gerekir.',
        "Hangi K değerinin uygun olduğu, grubun ne sıklıkta oynadığına bağlıdır. Üst düzey satrançta K faktörü 10'dur, bu yüzden en iyilerin puanı yavaş değişir.",
      ],
      equalLabel: 'Eşit güçte bir oyuncuyu yenince',
      rows: [
        { name: 'Yavaş', k: 16, fits: 'Çok maç yapan ve istikrarlı bir sıralama isteyen gruplar için.' },
        { name: 'Normal', k: 32, fits: 'En yaygın seçim. Çoğu gruba uyar.' },
        { name: 'Hızlı', k: 64, fits: 'Seyrek oynayan ya da her maçın hissedilmesini isteyen gruplar için.' },
      ],
    },
    calculator: {
      h2: 'ELO hesaplama aracı',
      intro: 'İki ELO puanı gir, sonucu ve K faktörünü seç, maçtan sonra ne değiştiğini gör.',
      playerA: 'Oyuncu A',
      playerB: 'Oyuncu B',
      rating: 'ELO puanı',
      result: 'Sonuç',
      aWins: 'A kazanır',
      draw: 'Beraberlik',
      bWins: 'B kazanır',
      kFactor: 'K faktörü',
      kNames: { 16: 'Yavaş', 32: 'Normal', 64: 'Hızlı' },
      winChance: 'Kazanma şansı',
      newRating: 'Yeni puan',
      change: 'Değişim',
      note: 'Kazanma şansı, yukarıdaki formüldeki beklenen sonuçtur. Çiftlerde her takımın puan ortalamasını kullan.',
    },
    good: {
      h2: 'Bilmekte fayda var',
      items: [
        {
          h3: 'Başlangıç ELO puanı',
          body: "Herkes aynı sayıdan başlar, örneğin 1000'den. Sayının kendisi bir şey ifade etmez. Önemli olan, oyuncular arasındaki farktır. İyi bir yeni oyuncu hızla yükselir, çünkü daha yüksek puanlı oyuncuları yenmek çok puan getirir.",
        },
        {
          h3: 'Beraberlik',
          body: 'Beraberlik, iki oyuncu için de yarım galibiyet sayılır. Oyuncular eşit güçteyse hiç puan el değiştirmez. Birinin puanı daha yüksekse birkaç puan diğerine geçer.',
        },
        {
          h3: 'Çiftler',
          body: 'Çiftleri (ikiye iki maçları) hesaplamanın yaygın bir yolu şudur: her takımdaki puanların ortalaması alınır ve iki ortalama, iki oyuncuymuş gibi karşılaşır. Takımdaki iki oyuncu da aynı değişimi alır, ama herkesin ELO puanı yine kendine aittir. Bu yüzden her maçta başka biriyle takım olabilirsin.',
        },
      ],
    },
    history: {
      h2: 'ELO nereden geliyor?',
      intro: [
        "ELO bir kısaltma değil, bir soyadıdır. Arpad Elo 1903'te Macaristan'da doğdu ve çocukken anne babasıyla ABD'ye göç etti. 1926'dan 1969'a kadar Milwaukee'deki Marquette Üniversitesi'nde fizik dersi verdi. Aynı zamanda eyaletin en güçlü satranç oyuncularından biriydi: Wisconsin şampiyonluğunu sekiz kez kazandı.",
        "ABD Satranç Federasyonu'nun zaten bir puan sistemi vardı, ama bu sistem bazen birçok kişinin yanıltıcı bulduğu sayılar veriyordu. Elo, temeli istatistiğe dayanan yeni bir sistem kurdu. Bu sistemde iki sayı arasındaki fark, bir oyuncunun diğerini ne sıklıkta yenmesinin beklendiğini söyler.",
      ],
      duelPhoto: {
        alt: 'Bir satranç tahtasının başında, önlerinde isimlikler olan iki oyuncu ve arkalarında seyirciler. 1960 tarihli siyah beyaz fotoğraf.',
        caption:
          "Bobby Fischer (solda), 1960'ta Leipzig'deki Satranç Olimpiyatı'nda dünya şampiyonu Mihail Tal'a karşı. ABD Satranç Federasyonu, Elo'nun sistemini aynı yıl kullanmaya başladı.",
      },
      recognized: {
        h3: 'Neden bu kadar kabul görüyor?',
        body: [
          'Sistem basittir: tek bir formül vardır ve bir maçın hesabını cep hesap makinesiyle yapabilirsin. Yine de kiminle oynadığını hesaba katar, bir maçın nasıl gitmesinin beklendiğini önceden söyler ve bir oyuncu geliştiğinde ya da gerilediğinde kendini düzeltir.',
          'Satrançta bu sayı ölçünün ta kendisi oldu. Unvanlar ona bağlıdır: büyükusta unvanı için, başka koşulların yanında, 2500 ELO puanı gerekir.',
        ],
      },
      today: {
        h3: 'Satranç tahtasının çok ötesinde',
        body: [
          "Bugün aynı ilke teniste, futbolda, basketbolda, bilardoda, kutu oyunlarında ve e-sporda kullanılıyor. Futbolda erkekler dünya sıralaması 2018'den beri ELO'ya dayanıyor, kadınlar sıralaması da öyle. Almanya'da masa tenisinde her aktif oyuncunun 2011'den beri benzer bir puanı var.",
          'İnternette bu artık sıradan bir şey. Satranç siteleri ve birçok çevrimiçi oyun, eşleştirme için sistemin farklı türevlerini kullanır: seninle aşağı yukarı aynı seviyedeki biriyle eşleşirsin.',
        ],
      },
      hallPhoto: {
        alt: 'Uzun sıralar hâlinde satranç masalarının ve yüzlerce oyuncunun bulunduğu büyük bir salon.',
        caption: "2026'da Semerkant'taki Satranç Olimpiyatı. Uluslararası Satranç Federasyonu, Elo'nun sistemini 1970'ten beri kullanıyor.",
      },
      photoBy: 'Fotoğraf',
      cropped: 'kırpılmış',
    },
    faq: {
      h2: 'Sık sorulan sorular',
      items: [
        {
          q: 'İyi bir ELO puanı kaçtır?',
          a: 'Gruba göre değişir. Bu sayı sadece gruptaki diğer oyuncularla karşılaştırıldığında bir şey söyler. Başlangıç puanının üzerindeysen, verdiğinden daha fazla puan almışsın demektir.',
        },
        {
          q: 'Kazandığım hâlde puan kaybedebilir miyim?',
          a: 'Hayır. Galibiyet hiçbir zaman puan kaybettirmez. Senden çok daha düşük puanlı bir oyuncuya karşı galibiyet sadece bir puan getirebilir. Değişim tam sayıya yuvarlandığı için hiç puan getirmediği de olur.',
        },
        {
          q: 'Herkesin aynı sayıda maç yapması gerekir mi?',
          a: 'Hayır. Puanlar kaç maç yaptığına değil, kiminle oynadığına ve sonucun ne olduğuna bağlıdır. Bu yüzden ELO, bazılarının diğerlerinden daha sık oynadığı gruplarda iyi çalışır.',
        },
        {
          q: 'ELO, klasik puan tablosuyla aynı şey mi?',
          a: 'Hayır. Puan tablosu galibiyetleri sayar. ELO ise kimi yendiğine bakar: en iyiye karşı bir galibiyet, son sıradakine karşı bir galibiyetten çok daha değerlidir.',
        },
      ],
    },
    app: {
      h2: 'Kendi grubunla dene',
      body: 'ELO Rankings uygulaması bütün bunları senin yerine hesaplar. Bir sıralama oluştur, oyuncuları QR koduyla davet et, maçları birkaç dokunuşla kaydet. Sıralama bulutta: biri maç kaydettiğinde, gruptaki herkesin telefonunda canlı olarak güncellenir.',
      pointsHeading: 'Uygulama böyle hesaplar',
      points: [
        'Herkes 1000 ile başlar. Premium ile başka bir sayı seçebilirsin.',
        'K faktörünü her sıralama için ayrı seçersin: Yavaş, Normal veya Hızlı.',
        'Değişim tam sayıya yuvarlanır.',
        'Beraberliğe izin verilip verilmeyeceğine sen karar verirsin.',
        'Çiftler, her takımın ortalamasıyla hesaplanır.',
        'Bu sayfadaki hesaplama aracı da aynı şekilde hesaplar.',
      ],
    },
    figures: {
      win: 'Kazanırsan',
      loss: 'Kaybedersen',
      chance: 'Kazanma şansı',
      duel: {
        eyebrow: 'Kendin dene',
        prompt: 'Kim kazansın? Birini seç.',
        again: 'Birkaç kez daha dene, şansların nasıl değiştiğini gör.',
        kLabel: 'K faktörü: 32',
        asExpected: 'Beklendiği gibi. Az puan el değiştirir.',
        upset: 'Sürpriz bir sonuç. Çok puan el değiştirir.',
        even: 'Maçtan önce denktiler. K faktörünün yaklaşık yarısı kadar puan el değiştirir.',
        reset: 'Baştan başla',
      },
      curve: {
        title: 'Puan farkından kazanma şansına',
        caption: 'Beklenen sonuç formülünün grafiği. Kaydırıcıyı sürükle. Puanlar, K faktörü 32 alınarak hesaplandı.',
        slider: 'Puan farkı',
        above: 'Rakibinden {n} puan öndesin',
        below: 'Rakibinden {n} puan geridesin',
        equal: 'Rakibinle puanın eşit',
      },
      kChart: {
        title: 'Aynı on maç, üç K faktörü',
        caption:
          'Bir oyuncu 1000 puanla başlıyor ve 1000 puanlı rakiplerle oynuyor. Yedi galibiyet ve üç mağlubiyet, üç farklı eğri çiziyor: K ne kadar yüksekse dalgalanma o kadar büyük.',
        axis: 'Maç',
        start: 'Başlangıç',
      },
      doubles: {
        title: 'Bir çiftler maçının hesabı',
        caption: 'Ortalamalar iki oyuncu gibi karşılaşır. Takımdaki iki oyuncunun da kendi ELO puanı aynı miktarda değişir.',
        teamA: 'Takım A',
        teamB: 'Takım B',
        average: 'Ortalama',
        aWins: 'Takım A kazanır',
        bWins: 'Takım B kazanır',
      },
      origin: [
        {
          year: '1960',
          text: 'ABD Satranç Federasyonu sistemi kullanmaya başlar. Sistem kısa sürede eskisinden hem daha adil hem de daha isabetli sayılır.',
        },
        {
          year: '1970',
          text: "Uluslararası Satranç Federasyonu da aynı yolu izler. 1980'lerin ortasına kadar sayıları Elo kendisi hesaplar.",
        },
        { year: 'Bugün', text: 'Bu sayı, satrançtan futbola ve e-spora kadar dünyanın her yerinde spor ve oyunlarda kullanılıyor.' },
      ],
      ladder: {
        title: 'Satrançtaki ölçü',
        caption: 'Uluslararası Satranç Federasyonu unvanları için gereken ELO puanları ve bugüne kadar ulaşılan en yüksek puan.',
        top: 'Tüm zamanların en yüksek puanı: Magnus Carlsen, 2014 ve 2019',
        gm: 'Büyükusta',
        im: 'Uluslararası Usta',
        fm: 'FIDE Ustası',
        cm: 'Usta Adayı',
        note: 'Büyükusta ve uluslararası usta unvanları için turnuvalarda güçlü sonuçlar da gerekir.',
      },
    },
  },

  leaderboard: {
    meta: {
      title: 'ELO sıralama tablosu oluştur, doğrudan tarayıcıda',
      description:
        'Doğrudan tarayıcıda sıralama tablosu oluştur. Oyuncuları ekle, maçları kaydet, sıralamayı ELO hesaplasın. Hesap gerekmez, liste sadece sende kalır.',
    },
    headline: { pre: 'Kendi', big: 'sıralama tablonu', post: 'oluştur' },
    lead: 'Oyuncuları ekle ve kimin kazandığını kaydet. Sıralama, uygulamadakiyle aynı ELO formülüyle hesaplanır.',
    navName: 'Sıralama tablosu',
    card: {
      title: 'Tarayıcıda sıralama tablosu oluştur',
      body: 'Hesap açmadan, uygulama indirmeden. Oyuncuları ekle, maçları kaydet, sıralamayı gör.',
    },
    fromCalculator: 'Bütün bir liste mi tutmak istiyorsun? Sıralama tablosu oluştur',
    ui: {
      loading: 'Liste yükleniyor…',
      unnamed: 'Adsız',
      emptyTitle: 'Bir liste oluştur',
      emptyBody: 'En az iki oyuncu ekle, sonra ilk maçı kaydedebilirsin. Herkes 1000 ile başlar.',
      editHeading: 'Listeyi düzenle',
      settings: 'Ayarlar',
      listName: 'Liste adı',
      listNamePlaceholder: 'Ofiste masa tenisi',
      kFactor: 'K faktörü',
      kNames: { 16: 'Yavaş', 32: 'Normal', 64: 'Hızlı' },
      kHint: 'Bundan sonra kaydedeceğin maçlar için geçerlidir. Daha önce kaydedilmiş maçlar kendi K faktörünü korur.',
      allowDraw: 'Beraberliğe izin ver',
      players: 'Oyuncular',
      playerCount: '{count} / {max}',
      addPlaceholder: 'Oyuncu adı',
      add: 'Ekle',
      rename: 'Adı değiştir',
      save: 'Kaydet',
      cancel: 'İptal',
      remove: 'Çıkar',
      removeBlocked: 'Maçları olduğu için çıkarılamaz',
      errEmpty: 'Bir ad yaz.',
      errTooLong: 'Ad en fazla 30 karakter olabilir.',
      errDuplicate: 'Bu adla bir oyuncu zaten var.',
      errFull: 'Listeye en fazla 100 oyuncu eklenebilir.',
      newMatch: 'Yeni maç',
      registerMatch: 'Maç kaydet',
      playerA: 'Oyuncu A',
      playerB: 'Oyuncu B',
      choosePlayer: 'Oyuncu seç',
      result: 'Kim kazandı?',
      won: '{name} kazandı',
      draw: 'Beraberlik',
      confirmMatch: 'Maçı kaydet',
      needTwoPlayers: 'Maç kaydetmek için en az iki oyuncu ekle.',
      pickTwo: 'İki oyuncuyu ve kazananı seç. Onaylamadan önce puan değişimini görürsün.',
      matchesFull: 'Listeye en fazla 2000 maç kaydedilebilir.',
      doublesNote: 'Burada tekler maçı kaydedersin. Çiftler uygulamada var.',
      standings: 'Sıralama',
      colRank: 'Sıra',
      colPlayer: 'Oyuncu',
      colRating: 'ELO',
      colRecord: 'G-M',
      colRecordDraw: 'G-B-M',
      colLast: 'Son',
      history: 'Maç geçmişi',
      historyShowing: '{total} maçtan son {shown} tanesi gösteriliyor.',
      beat: '{winner}, {loser} karşısında kazandı',
      drew: '{a} ve {b} berabere kaldı',
      undo: 'Son maçı geri al',
      noMatches: 'Henüz maç yok.',
      data: 'Listeyi taşı veya temizle',
      dataHint: 'Dışa aktarınca bir veri dosyası oluşur. Listeyi geri getirmek için bu dosyayı burada, aynı tarayıcıda ya da başka bir tarayıcıda içe aktar.',
      exportFile: 'Dışa aktar',
      importFile: 'İçe aktar',
      clear: 'Listeyi temizle',
      clearConfirm: 'Tüm oyuncular ve maçlar silinsin mi? Bu işlem geri alınamaz.',
      yesClear: 'Evet, listeyi temizle',
      importConfirm: 'Şu anki listen “{name}” ({players} oyuncu, {matches} maç) ile değiştirilsin mi?',
      yesReplace: 'Evet, değiştir',
      importErrors: {
        notJson: 'Dosya okunamadı. Buradan dışa aktarılmış bir dosya seç.',
        tooLarge: 'Dosya, buradan alınmış bir liste olamayacak kadar büyük.',
        wrongFormat: 'Bu, buradan dışa aktarılmış bir liste değil.',
        wrongVersion: 'Dosya başka bir sürümle oluşturulmuş ve burada okunamıyor.',
        tooMany: 'Dosyada, listenin alabileceğinden fazla oyuncu ya da maç var.',
        invalid: 'Dosyada hatalı veriler var, bu yüzden içe aktarılmadı.',
      },
    },
    local: {
      h2: 'Liste sadece senin tarayıcında',
      body: 'Her şey bu cihazda saklanır. Hiçbir yere bir şey gönderilmez, listeyi senden başka kimse görmez. Tarayıcı verilerini silersen liste de silinir. Saklamak ya da başka bir yere taşımak istiyorsan listeyi dışa aktar.',
    },
    app: {
      h2: 'Uygulamada liste bulutta',
      body: "Burada liste tek bir tarayıcıya bağlıdır ve maçları sadece sen kaydedersin. ELO Rankings'te ise sıralama bulutta. Herkes kendi telefonunda görür, biri maç kaydettiğinde de herkeste canlı olarak güncellenir.",
      points: [
        'Herkes kendi maçını kaydeder',
        'Oyuncuları QR koduyla ya da bağlantıyla davet et',
        'Sıralamaya özel sohbet ve biri seni geçtiğinde bildirim',
        'Çiftler maçları: her oyuncunun kendi ELO puanı olur',
        'Dilediğin kadar başka sıralamaya katılabilirsin',
      ],
    },
    faq: {
      h2: 'Sık sorulan sorular',
      items: [
        {
          q: 'Liste nerede saklanıyor?',
          a: 'Tarayıcında, şu an kullandığın cihazda. Bize ya da başka birine gönderilmez. Bu yüzden dışa aktarıp öbür cihazda içe aktarmadan listeyi başka bir cihazda göremezsin.',
        },
        {
          q: 'Listeyi başkalarıyla paylaşabilir miyim?',
          a: 'Listeyi dosya olarak dışa aktarıp gönderebilirsin. Alan kişi dosyayı burada içe aktarır ve bir kopyasına sahip olur. Kopyalar sonradan birbirine bağlı kalmaz. Aynı listeyi birkaç kişi tutacaksa bunun için uygulama daha uygun.',
        },
        {
          q: 'Uygulamayla aynı şekilde mi hesaplıyor?',
          a: 'Evet. Aynı formül, aynı yuvarlama ve aynı üç K faktörü. Herkes 1000 ile başlar.',
        },
        {
          q: 'Uygulamadan farkı ne?',
          a: 'Burada tek bir liste ve sadece tekler var, maçları da yalnız sen kaydediyorsun. Uygulamada ise liste bulutta: herkes kendi telefonunda görür ve biri maç kaydettiğinde canlı olarak güncellenir. Uygulamada ayrıca davetler, sohbet ve çiftler de var.',
        },
      ],
    },
  },

  sports: {
    labels: {
      stepsEyebrow: 'İlk adımlar',
      faqHeading: 'Sık sorulan sorular',
      eloLinkTitle: 'ELO sistemi nasıl çalışır?',
      eloLinkBody: 'Anlatım, grafikler ve hesaplama aracı.',
      otherSports: 'Diğer sporlar',
      breadcrumbHome: 'Ana sayfa',
    },
    pages: {
      'table-tennis': {
        meta: {
          title: 'Masa tenisi sıralaması: kulüp ve ofis uygulaması',
          description:
            'Kulüpte, ofiste ya da arkadaşlarınla masa tenisi için ELO sıralaması oluştur. Tekler ve çiftler maçlarını saniyeler içinde kaydet, en iyinin kim olduğunu gör.',
        },
        headline: { pre: '', big: 'Masa tenisi', post: 'için ELO sıralaması' },
        lead: 'ELO Rankings, masada kimin en iyi olduğunu takip eder. Her zamanki gibi oynarsın, sadece kazananı kaydedersin. Sıralama bulutta olduğu için gruptaki herkesin telefonunda canlı olarak güncellenir.',
        why: {
          h2: 'ELO masa tenisine neden uygun?',
          items: [
            {
              title: 'Çok sayıda kısa maç',
              body: 'Masa tenisinde bir akşamda pek çok sonuç çıkar. ELO her birini kullanır, bu yüzden sıralama kısa sürede isabetli olur.',
            },
            {
              title: 'Düzensiz katılım sorun değil',
              body: 'Kimi her hafta oynar, kimi ayda bir. Puanlar ne sıklıkta geldiğine değil, kiminle oynadığına bağlıdır.',
            },
            {
              title: 'Meydan okumak kazandırır',
              body: 'En çok puanı, sıralamada senden yukarıdaki birini yenmek getirir. Böylece daha çok dengeli maç oynanır, kimin gerçekten en iyi olduğu da daha az tartışılır.',
            },
          ],
        },
        steps: {
          h2: 'Nasıl başlanır?',
          items: [
            {
              title: 'Sıralama oluştur',
              body: 'Spor olarak Masa tenisi seç ve sıralamaya bir ad ver. Oyuncuları misafir olarak kendin ekleyebilirsin, hesap açmaları gerekmez.',
            },
            {
              title: 'Oyuncuları davet et',
              body: 'Bir bağlantı ya da QR kodu paylaş. İstersen QR posterini yazdırıp masanın yanına da asabilirsin.',
            },
            {
              title: 'Maçları kaydet',
              body: 'İki oyuncuyu seç ve kazanana dokun. Sıralama anında güncellenir ve herkes kendi telefonunda görür.',
            },
          ],
        },
        sections: [
          {
            h2: 'Kulüpte',
            body: [
              'Kulüp içi bir sıralama, antrenman akşamlarını birbirine bağlar. Oyuncular kime meydan okuyacağını görür, yeni üyeler de seviyesini çabucak bulur.',
              'Maçları kimin kaydedebileceğine sen karar verirsin: tüm üyeler ya da sadece sıralamayı yönetenler. Sezon bitince ilk üçü sohbette duyurur ve sıfırdan başlarsın.',
            ],
          },
          {
            h2: 'Ofiste',
            body: [
              'QR posterini masanın yanına as. İş arkadaşların, kimsenin liste tutmasına gerek kalmadan sıralamaya katılır. Öğle arasında bir maç beş dakika sürer, kaydetmesi ise beş saniye.',
              'Her sıralamanın kendi sohbeti var, biri seni sıralamada geçtiğinde de bildirim alabilirsin.',
            ],
          },
          {
            h2: 'Tekler ve çiftler',
            body: [
              'Uygulama, aynı sıralamada hem tekleri hem çiftleri destekler. Çiftlerde iki takımın puan ortalamaları karşılaşır ve takımdaki iki oyuncu da aynı değişimi alır.',
              'Her oyuncunun kendi ELO puanı vardır, bu yüzden takım arkadaşını dilediğin gibi değiştirebilirsin.',
            ],
          },
        ],
        faq: [
          {
            q: 'Uygulama ücretli mi?',
            a: 'Uygulamanın kullanımı ücretsiz, reklam yok. İstediğin kadar maç kaydedebilir, kendine ait bir çevrimiçi sıralama oluşturabilir ve dilediğin kadar başka sıralamaya katılabilirsin. Premium isteğe bağlıdır ve ELO gelişim grafiği, her rakibe karşı istatistik gibi ek özellikler sunar.',
          },
          {
            q: 'Herkesin uygulamayı indirmesi gerekiyor mu?',
            a: 'Hayır. Sıralamayı yöneten kişi oyuncuları misafir olarak ekleyip maçlarını onların yerine kaydedebilir. İsteyen daha sonra kendi yerini sahiplenir, ELO puanı ve maç geçmişi de korunur.',
          },
          {
            q: 'Uygulama setleri ve sayıları kaydediyor mu?',
            a: 'Hayır. Sadece maçı kimin kazandığını kaydedersin. ELO için sonuç yeterlidir, kaydı bu kadar hızlı yapan da budur.',
          },
          {
            q: 'Kaç oyuncu katılabilir?',
            a: 'Bir sıralamada bütün bir kulübe yetecek kadar yer var. Çoğu grupta sekiz ile otuz arasında oyuncu bulunur.',
          },
        ],
      },

      foosball: {
        meta: {
          title: 'Langırt sıralaması: ofis ve kulüp uygulaması',
          description:
            'Langırt için ELO sıralaması oluştur. Tekler ve çiftler maçlarını saniyeler içinde kaydet, takım arkadaşını dilediğin gibi değiştir, masanın en iyisini gör.',
        },
        headline: { pre: '', big: 'Langırt', post: 'için ELO sıralaması' },
        lead: 'Langırt (masa futbolu) en çok ikiye iki oynanır ve takımlar her seferinde değişir. ELO Rankings yine de her oyuncuya kendi ELO puanını verir. Sıralama bulutta olduğu için gruptaki herkesin telefonunda canlı olarak güncellenir.',
        why: {
          h2: 'ELO langırta neden uygun?',
          items: [
            {
              title: 'Çiftlerde herkese ayrı puan',
              body: 'İki takımın puan ortalamaları karşılaşır ve takımdaki iki oyuncu da aynı değişimi alır. Takım arkadaşını istediğin kadar değiştir.',
            },
            {
              title: 'Her seviyeye adil',
              body: 'Daha güçlü bir takımı yenersen çok puan alırsın. Daha zayıf bir takımı yenersen az puan alırsın. Kolay maç seçmek kazandırmaz.',
            },
            {
              title: 'Molaya sığacak kadar hızlı',
              body: 'Oyuncuları seç ve kazanan takıma dokun. Birkaç saniye sürer, o yüzden kimse üşenmez.',
            },
          ],
        },
        steps: {
          h2: 'Nasıl başlanır?',
          items: [
            { title: 'Sıralama oluştur', body: 'Spor olarak Langırt seç ve çiftleri aç. Oyuncuları misafir olarak ekle ya da davet et.' },
            { title: 'QR kodunu as', body: 'QR posterini yazdırıp masanın yanına as. Yeni oyuncular doğrudan sıralamaya girer.' },
            { title: 'Maçları kaydet', body: 'Dört oyuncuyu seç ve kazanan takıma dokun. Sıralama anında güncellenir ve herkes kendi telefonunda görür.' },
          ],
        },
        sections: [
          {
            h2: 'Ofiste',
            body: [
              'Sıralama olunca langırt masası, sadece vakit geçirilen bir yer olmaktan çıkar. Maçları sıralamanın sohbetinde ayarlarsın, biri seni geçtiğinde de bildirim alabilirsin.',
            ],
          },
        ],
        faq: [
          {
            q: 'Hem tekler hem çiftler oynayabilir miyiz?',
            a: 'Evet. İkisi de aynı sıralamaya kaydedilir ve her maç, oyuncunun kendi ELO puanına yansır.',
          },
          {
            q: 'Uygulama golleri kaydediyor mu?',
            a: 'Hayır. Sadece hangi takımın kazandığını kaydedersin. ELO için sonuç yeterlidir.',
          },
          {
            q: 'Uygulama ücretli mi?',
            a: 'Uygulamanın kullanımı ücretsiz, reklam yok. Premium isteğe bağlıdır ve ELO gelişim grafiği, raporlar gibi ek özellikler sunar.',
          },
        ],
      },

      darts: {
        meta: {
          title: 'Dart sıralaması: kulüp ve arkadaşlar için uygulama',
          description:
            'Kulüpte, barda ya da evde dart için ELO sıralaması oluştur. Kimin kazandığını saniyeler içinde kaydet, sıralamayı sezon boyunca takip et.',
        },
        headline: { pre: '', big: 'Dart', post: 'için ELO sıralaması' },
        lead: 'ELO Rankings ile dart grubunun bulutta ortak bir sıralaması olur. Her zamanki gibi oynar, kimin kazandığını kaydedersin. Sıralama, gruptaki herkesin telefonunda canlı olarak güncellenir.',
        why: {
          h2: 'ELO darta neden uygun?',
          items: [
            {
              title: 'Kimi yendiğin önemli',
              body: 'Kulübün en iyisini yenmek, yeni başlayan birini yenmekten daha çok puan getirir. Sıralama sadece galibiyet sayısını değil, gücü gösterir.',
            },
            {
              title: 'Herkes her seferinde gelmese de olur',
              body: 'Herkes her akşam orada olmaz. ELO, oyuncular farklı sayıda maç yapmış olsa da çalışır.',
            },
            {
              title: 'Skor uygulamasıyla yan yana',
              body: "Uygulama dart skoru tutmaz. Maçın kendisi için sevdiğin skor uygulamasını kullan, ELO Rankings'e sadece kazananı kaydet.",
            },
          ],
        },
        steps: {
          h2: 'Nasıl başlanır?',
          items: [
            { title: 'Sıralama oluştur', body: 'Spor olarak Dart seç ve sıralamaya bir ad ver. Oyuncuları misafir olarak ekle ya da davet et.' },
            { title: 'Oyuncuları davet et', body: 'Bir bağlantı ya da QR kodu paylaş veya QR posterini dart tahtasının yanına as.' },
            { title: 'Maçları kaydet', body: 'İki oyuncuyu seç ve kazanana dokun. Sıralama anında güncellenir ve herkes kendi telefonunda görür.' },
          ],
        },
        sections: [
          {
            h2: 'Sezon boyunca',
            body: [
              'Sezonu istediğin zaman bitirebilir, ilk üçü sohbette duyurabilir ve sıfırdan başlayabilirsin. Premium ile önce PDF, metin veya CSV olarak bir rapor kaydedebilirsin.',
            ],
          },
        ],
        faq: [
          {
            q: 'Uygulama 501 ya da cricket skorunu tutuyor mu?',
            a: 'Hayır. ELO Rankings atışları değil, maçı kimin kazandığını kaydeder.',
          },
          {
            q: 'Çiftler oynayabilir miyiz?',
            a: 'Evet. Çiftler maçları aynı sıralamaya kaydedilir ve her oyuncunun kendi ELO puanı vardır.',
          },
          {
            q: 'Uygulama ücretli mi?',
            a: 'Uygulamanın kullanımı ücretsiz, reklam yok. Premium isteğe bağlıdır.',
          },
        ],
      },

      pool: {
        meta: {
          title: 'Bilardo sıralaması: 8 top, 9 top ve snooker',
          description:
            'Kulüpte, barda ya da ofiste bilardo için ELO sıralaması oluştur. Kimin kazandığını saniyeler içinde kaydet, masada en iyinin kim olduğunu gör.',
        },
        headline: { pre: '', big: 'Bilardo', post: 'için ELO sıralaması' },
        lead: 'ELO Rankings ile bilardo grubunun bulutta ortak bir sıralaması olur. 8 top, 9 top ya da snooker oynaman fark etmez. Biri maç kaydettiğinde sıralama, gruptaki herkesin telefonunda canlı olarak güncellenir.',
        why: {
          h2: 'ELO bilardoya neden uygun?',
          items: [
            {
              title: 'Kimi yendiğin önemli',
              body: 'Sıralamada yukarıdaki bir oyuncuyu yenmek çok puan getirir. Aşağıdaki birini yenmek ise az puan getirir.',
            },
            {
              title: 'Her oyun türünde çalışır',
              body: 'ELO için bir kazananın olması yeterli. Her oyun türüne ayrı bir sıralama açabilir ya da hepsi için tek bir ortak sıralama kullanabilirsin.',
            },
            {
              title: 'Herkes her seferinde gelmese de olur',
              body: 'Kimi her hafta oynar, kimi seyrek. Puanlar maç sayısına değil, rakibe bağlıdır.',
            },
          ],
        },
        steps: {
          h2: 'Nasıl başlanır?',
          items: [
            { title: 'Sıralama oluştur', body: 'Spor olarak Bilardo veya Pool bilardo seç ve sıralamaya bir ad ver. Oyuncuları misafir olarak ekle ya da davet et.' },
            { title: 'Oyuncuları davet et', body: 'Bir bağlantı ya da QR kodu paylaş veya QR posterini masanın yanına as.' },
            { title: 'Maçları kaydet', body: 'İki oyuncuyu seç ve kazanana dokun. Sıralama anında güncellenir ve herkes kendi telefonunda görür.' },
          ],
        },
        sections: [
          {
            h2: 'Barda ve kulüpte',
            body: [
              'Her sıralamanın kendi sohbeti var, bu yüzden bir sonraki maçı ayarlamak kolay. Biri seni sıralamada geçtiğinde bildirim alabilirsin.',
            ],
          },
        ],
        faq: [
          {
            q: 'Çiftler oynayabilir miyiz?',
            a: 'Evet. Çiftler maçları aynı sıralamaya kaydedilir ve her oyuncunun kendi ELO puanı vardır.',
          },
          {
            q: 'Uygulama setleri ya da sayıları kaydediyor mu?',
            a: 'Hayır. Sadece maçı kimin kazandığını kaydedersin. Bir maçın kaç set süreceğine sen karar verirsin.',
          },
          {
            q: 'Uygulama ücretli mi?',
            a: 'Uygulamanın kullanımı ücretsiz, reklam yok. Premium isteğe bağlıdır.',
          },
        ],
      },
    },
  },
}

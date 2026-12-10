// Indonesisk speiling av nb.ts (master). Norsk er originalen. Terminologi som i appen
// (lib/l10n/app_id.arb): papan skor (scoreboard), pertandingan (kamp), mencatat (registrere),
// peringkat (rangering), klasemen (tabell, og rankinglista i nettleseren), faktor K
// Lambat/Normal/Cepat, tunggal og ganda, seri, pemain tamu, obrolan, notifikasi, cloud.
// Tallet heter "rating". Tiltale: kamu (kalian om gruppa), som i butikkteksten.
// Søkeordene i titlene: "ranking" og "aplikasi" (i brødteksten brukes appens "peringkat").
import type { SiteContent } from './types'

export const id: SiteContent = {
  common: {
    nav: {
      eloRating: 'Rating ELO',
      sports: 'Olahraga',
      support: 'Dukungan',
      privacy: 'Privasi',
      language: 'Bahasa',
      home: 'Beranda',
    },
    sportNames: {
      'table-tennis': 'Tenis meja',
      foosball: 'Foosball',
      darts: 'Dart',
      pool: 'Biliar',
    },
    download: {
      heading: 'Unduh ELO Rankings',
      body: 'Gratis dipakai, tanpa iklan. Untuk iPhone dan Android.',
      scan: 'Pindai untuk mengunduh',
    },
    learn: {
      heading: 'Pelajari lebih lanjut',
      eloTitle: 'Cara kerja rating ELO',
      eloBody: 'Penjelasan dengan ilustrasi yang bisa kamu coba sendiri, faktor K, dan kalkulator yang hitungannya sama dengan aplikasi.',
      sportsHeading: 'ELO Rankings untuk olahragamu',
    },
    footer: {
      tagline: 'Buktikan siapa jagoannya',
      explore: 'Jelajahi',
      help: 'Bantuan',
    },
  },

  home: {
    title: 'ELO Rankings: aplikasi ranking tenis meja dan bulu tangkis',
    description:
      'Buat ranking ELO untuk klub, kantor, atau gengmu. Catat pertandingan tenis meja, bulu tangkis, catur, dart, foosball, dan biliar. Gratis di iPhone dan Android.',
    online: 'Semuanya tersimpan di cloud. Begitu ada yang mencatat pertandingan, peringkat langsung diperbarui di ponsel semua anggota.',
  },

  elo: {
    meta: {
      title: 'Rating ELO: penjelasan, rumus, dan kalkulator',
      description:
        'Rating ELO menunjukkan seberapa kuat seorang pemain dibanding yang lain. Lihat cara poin berpindah, fungsi faktor K, dan asal-usulnya, lalu coba kalkulatornya.',
    },
    headline: { pre: 'Mengenal', big: 'rating ELO', post: '' },
    lead: 'Rating ELO adalah angka yang menunjukkan seberapa kuat seorang pemain dibanding pemain lain. Angka ini dihitung dari siapa yang kamu kalahkan dan siapa yang mengalahkanmu, bukan hanya dari seberapa sering kamu menang.',
    toCalculator: 'Langsung ke kalkulator',
    players: {
      a: 'Emma',
      b: 'Lucas',
      wins: (name) => `${name} menang`,
    },
    tells: {
      h2: 'Apa yang ditunjukkan angka ini',
      items: [
        {
          title: 'Seberapa jago kamu',
          body: 'Rating adalah ukuran kekuatan bermain. Posisi teratas ditempati pemain yang hasilnya paling bagus melawan pemain lain di grup.',
        },
        {
          title: 'Siapa yang diunggulkan',
          body: 'Selisih dua rating adalah sebuah prediksi. Kalau ratingmu 100 poin di atas lawan, kamu diperkirakan menang sekitar dua dari tiga pertandingan.',
        },
        {
          title: 'Siapa lawan yang sepadan',
          body: 'Dua pemain dengan rating hampir sama akan menghasilkan pertandingan yang seimbang. Karena itu ELO juga dipakai untuk matchmaking: mengatur pertandingan yang hasilnya sulit ditebak.',
        },
      ],
      note: 'Angka ini hanya berlaku di dalam grup tempat angka itu dihitung. Rating 1200 di tenis meja kantor tidak bisa dibandingkan dengan 1200 di catur.',
    },
    how: {
      h2: 'Begini cara poin berpindah',
      body: [
        'Setelah setiap pertandingan, hasilnya dibandingkan dengan prediksi. Pemenang mendapat poin, dan yang kalah kehilangan poin dalam jumlah yang sama. Kalau pemain yang diunggulkan menang sesuai perkiraan, hanya sedikit poin yang berpindah. Kalau yang menang justru pemain dengan rating lebih rendah, poin yang berpindah banyak.',
        'Dengan begitu, angkanya mengoreksi dirinya sendiri. Kalau ratingmu terlalu rendah, kamu akan menang lebih sering dari perkiraan, dan ratingmu naik. Kalau terlalu tinggi, kamu kehilangan poin sampai angkanya pas. Setelah beberapa pertandingan, semua pemain berada kurang lebih di tempat yang semestinya.',
        'Karena itulah siapa yang kamu kalahkan ikut menentukan. Menang melawan pemain terbaik di grup memberi banyak poin, sedangkan menang melawan pemula hampir tidak memberi apa-apa.',
      ],
    },
    formula: {
      h2: 'Rumus ELO',
      intro: 'Perhitungannya terdiri dari dua langkah. Pertama, perkiraan hasil dihitung dari selisih rating. Setelah itu, rating disesuaikan dengan apa yang benar-benar terjadi.',
      expectedLabel: 'Perkiraan hasil',
      expected: 'E = 1 / (1 + 10^((rating lawan − ratingmu) / 400))',
      newLabel: 'Rating baru',
      updated: 'rating baru = rating lama + K × (hasil − E)',
      legend: [
        'Hasil bernilai 1 untuk menang, 0,5 untuk seri, dan 0 untuk kalah.',
        'E adalah angka antara 0 dan 1. Kalau E bernilai 0,64, kamu diperkirakan meraih 64 persen poin.',
        'K adalah faktor K. Nilainya menentukan seberapa besar perubahan dari satu pertandingan.',
        '400 adalah skala tetap: kalau ratingmu 400 poin di atas lawan, kamu diperkirakan menang sekitar sepuluh dari sebelas pertandingan.',
      ],
    },
    kFactor: {
      h2: 'Apa itu faktor K?',
      body: [
        'Faktor K menentukan seberapa besar satu pertandingan bisa mengubah rating. Dengan K tinggi, rating cepat naik dan turun. Dengan K rendah, peringkat lebih stabil dan butuh lebih banyak pertandingan untuk berubah.',
        'K mana yang cocok tergantung seberapa sering kalian bermain. Di catur tingkat atas, faktor K-nya 10, sehingga rating para pemain terbaik bergerak pelan.',
      ],
      equalLabel: 'Menang melawan pemain yang sama kuat memberi',
      rows: [
        { name: 'Lambat', k: 16, fits: 'Untuk grup yang sering bermain dan ingin peringkat yang stabil.' },
        { name: 'Normal', k: 32, fits: 'Pilihan yang umum. Cocok untuk kebanyakan grup.' },
        { name: 'Cepat', k: 64, fits: 'Untuk grup yang jarang bermain, atau yang ingin setiap pertandingan terasa pengaruhnya.' },
      ],
    },
    calculator: {
      h2: 'Kalkulator ELO',
      intro: 'Masukkan dua rating, pilih hasil dan faktor K, lalu lihat perubahan ratingnya.',
      playerA: 'Pemain A',
      playerB: 'Pemain B',
      rating: 'Rating',
      result: 'Hasil',
      aWins: 'A menang',
      draw: 'Seri',
      bWins: 'B menang',
      kFactor: 'Faktor K',
      kNames: { 16: 'Lambat', 32: 'Normal', 64: 'Cepat' },
      winChance: 'Peluang menang',
      newRating: 'Rating baru',
      change: 'Perubahan',
      note: 'Peluang menang adalah perkiraan hasil dari rumus di atas. Untuk ganda, pakai rata-rata rating tiap tim.',
    },
    good: {
      h2: 'Yang perlu kamu tahu',
      items: [
        {
          h3: 'Rating awal',
          body: 'Semua pemain mulai dari angka yang sama, misalnya 1000. Angkanya sendiri tidak berarti apa-apa. Yang penting adalah selisih rating di antara para pemain. Pemain baru yang jago akan cepat naik, karena menang melawan pemain dengan rating lebih tinggi memberi banyak poin.',
        },
        {
          h3: 'Seri',
          body: 'Seri dihitung sebagai setengah kemenangan bagi kedua pemain. Kalau rating keduanya sama, tidak ada poin yang berpindah. Kalau salah satunya punya rating lebih tinggi, beberapa poin berpindah ke lawannya.',
        },
        {
          h3: 'Ganda',
          body: 'Cara yang umum untuk menghitung ganda adalah mengambil rata-rata rating tiap tim, lalu kedua rata-rata itu dipertemukan seperti dua pemain biasa. Kedua pemain dalam satu tim mendapat perubahan yang sama, tetapi masing-masing tetap punya rating sendiri. Jadi kalian bisa berganti pasangan dari satu pertandingan ke pertandingan berikutnya.',
        },
      ],
    },
    history: {
      h2: 'Dari mana ELO berasal?',
      intro: [
        'ELO bukan singkatan, melainkan nama belakang seseorang. Arpad Elo lahir di Hungaria pada 1903 dan pindah ke Amerika Serikat bersama orang tuanya saat masih kecil. Ia mengajar fisika di Universitas Marquette di Milwaukee dari 1926 sampai 1969, dan pada masa yang sama menjadi salah satu pecatur terkuat di negara bagiannya: ia delapan kali menjadi juara Wisconsin.',
        'Federasi catur Amerika Serikat sudah punya sistem poin, tetapi sistem itu kadang menghasilkan angka yang dianggap menyesatkan oleh banyak orang. Elo membuat sistem baru yang berlandaskan statistik: selisih dua angka menunjukkan seberapa sering pemain yang satu diperkirakan mengalahkan yang lain.',
      ],
      duelPhoto: {
        alt: 'Dua pecatur menghadap papan catur, masing-masing dengan papan nama di depannya, dan penonton di belakang mereka. Foto hitam putih dari tahun 1960.',
        caption:
          'Bobby Fischer (kiri) melawan juara dunia Mikhail Tal di Olimpiade Catur Leipzig tahun 1960, tahun ketika federasi catur Amerika Serikat mulai memakai sistem buatan Elo.',
      },
      recognized: {
        h3: 'Kenapa sistem ini begitu diakui?',
        body: [
          'Sistemnya sederhana: cukup satu rumus, dan satu pertandingan bisa kamu hitung dengan kalkulator saku. Meski begitu, sistem ini memperhitungkan siapa lawanmu, sudah memperkirakan hasil pertandingan sebelum dimainkan, dan mengoreksi dirinya sendiri saat seorang pemain membaik atau menurun.',
          'Di catur, angka ini sudah menjadi tolok ukurnya. Gelar pun bergantung padanya: gelar Grandmaster antara lain mensyaratkan rating 2500.',
        ],
      },
      today: {
        h3: 'Jauh melampaui papan catur',
        body: [
          'Sekarang prinsip yang sama dipakai di tenis, sepak bola, basket, biliar, board game, dan esports. Peringkat dunia sepak bola putra didasarkan pada ELO sejak 2018, begitu juga peringkat putri. Di tenis meja Jerman, semua pemain aktif punya angka rating serupa sejak 2011.',
          'Di dunia online, ini sudah jadi hal sehari-hari. Situs catur dan banyak game online memakai variasi sistem ini untuk matchmaking: kamu dipertemukan dengan lawan yang kemampuannya kurang lebih setara denganmu.',
        ],
      },
      hallPhoto: {
        alt: 'Aula besar dengan deretan panjang meja catur dan ratusan pemain.',
        caption: 'Olimpiade Catur di Samarkand tahun 2026. Federasi catur internasional memakai sistem buatan Elo sejak 1970.',
      },
      photoBy: 'Foto',
      cropped: 'dipotong',
    },
    faq: {
      h2: 'Pertanyaan umum',
      items: [
        {
          q: 'Berapa rating ELO yang bagus?',
          a: 'Tergantung grupnya. Angka itu hanya bermakna kalau dibandingkan dengan pemain lain di grup yang sama. Kalau ratingmu di atas rating awal, berarti poin yang kamu ambil lebih banyak daripada yang kamu lepas.',
        },
        {
          q: 'Apakah poin bisa berkurang saat menang?',
          a: 'Tidak. Kemenangan tidak pernah mengurangi poin. Melawan pemain yang ratingnya jauh lebih rendah, kemenangan bisa hanya memberi satu poin, atau nol setelah perubahannya dibulatkan ke angka bulat.',
        },
        {
          q: 'Apakah jumlah pertandingan tiap pemain harus sama?',
          a: 'Tidak. Poin bergantung pada siapa lawanmu dan bagaimana hasilnya, bukan pada berapa banyak pertandingan yang sudah kamu mainkan. Karena itu ELO cocok untuk grup yang sebagian anggotanya lebih sering main daripada yang lain.',
        },
        {
          q: 'Apakah ELO sama dengan klasemen biasa?',
          a: 'Tidak. Klasemen biasa menghitung jumlah kemenangan. ELO memperhitungkan siapa yang kamu kalahkan, jadi menang melawan pemain terbaik nilainya jauh lebih besar daripada menang melawan pemain di posisi terbawah.',
        },
      ],
    },
    app: {
      h2: 'Coba bareng gengmu sendiri',
      body: 'Aplikasi ELO Rankings menghitung semua ini untukmu. Buat papan skor, undang pemain dengan kode QR, dan catat pertandingan dengan beberapa ketukan. Papan skor tersimpan di cloud: begitu ada yang mencatat pertandingan, peringkat langsung diperbarui untuk semua anggota.',
      pointsHeading: 'Cara aplikasi menghitung',
      points: [
        'Semua pemain mulai dari 1000. Dengan Premium, kamu bisa memilih angka lain.',
        'Kamu memilih faktor K untuk tiap papan skor: Lambat, Normal, atau Cepat.',
        'Perubahan dibulatkan ke angka bulat.',
        'Kamu sendiri yang menentukan apakah seri diizinkan.',
        'Ganda dihitung dengan rata-rata rating tiap tim.',
        'Kalkulator di halaman ini menghitung dengan cara yang sama.',
      ],
    },
    figures: {
      win: 'Kalau menang',
      loss: 'Kalau kalah',
      chance: 'Peluang menang',
      duel: {
        eyebrow: 'Coba sendiri',
        prompt: 'Siapa yang menang? Tekan salah satunya.',
        again: 'Tekan beberapa kali lagi dan lihat peluangnya bergeser.',
        kLabel: 'Faktor K 32',
        asExpected: 'Sesuai perkiraan. Hanya sedikit poin yang berpindah.',
        upset: 'Kejutan. Banyak poin yang berpindah.',
        even: 'Dari awal sudah seimbang. Yang berpindah sekitar setengah faktor K.',
        reset: 'Mulai lagi',
      },
      curve: {
        title: 'Dari selisih rating ke peluang menang',
        caption: 'Rumus perkiraan hasil dalam bentuk kurva. Geser tombolnya untuk mencoba. Poin dihitung dengan faktor K 32.',
        slider: 'Selisih rating',
        above: 'Ratingmu {n} poin di atas lawan',
        below: 'Ratingmu {n} poin di bawah lawan',
        equal: 'Rating kalian sama',
      },
      kChart: {
        title: 'Sepuluh pertandingan yang sama, tiga faktor K',
        caption:
          'Seorang pemain mulai dari 1000 dan menghadapi lawan-lawan dengan rating 1000. Tujuh kemenangan dan tiga kekalahan menghasilkan tiga kurva berbeda: makin tinggi K, makin besar naik turunnya.',
        axis: 'Pertandingan',
        start: 'Awal',
      },
      doubles: {
        title: 'Contoh hitungan pertandingan ganda',
        caption: 'Kedua rata-rata dipertemukan seperti dua pemain. Kedua pemain dalam satu tim mendapat perubahan yang sama pada ratingnya masing-masing.',
        teamA: 'Tim A',
        teamB: 'Tim B',
        average: 'Rata-rata',
        aWins: 'Tim A menang',
        bWins: 'Tim B menang',
      },
      origin: [
        {
          year: '1960',
          text: 'Federasi catur Amerika Serikat mulai memakai sistem ini. Tak lama kemudian, sistem ini dianggap lebih adil sekaligus lebih akurat daripada sistem lama.',
        },
        {
          year: '1970',
          text: 'Federasi catur internasional menyusul. Sampai pertengahan 1980-an, Elo sendiri yang menghitung angka-angkanya.',
        },
        { year: 'Sekarang', text: 'Angka ini dipakai di berbagai olahraga dan permainan di seluruh dunia, dari catur dan sepak bola sampai esports.' },
      ],
      ladder: {
        title: 'Tolok ukur di dunia catur',
        caption: 'Syarat rating untuk gelar-gelar federasi catur internasional, dan rating tertinggi yang pernah dicapai.',
        top: 'Rating tertinggi sepanjang masa: Magnus Carlsen, pada 2014 dan 2019',
        gm: 'Grandmaster',
        im: 'Master Internasional',
        fm: 'Master FIDE',
        cm: 'Kandidat Master',
        note: 'Gelar Grandmaster dan Master Internasional juga mensyaratkan hasil yang kuat di turnamen.',
      },
    },
  },

  leaderboard: {
    meta: {
      title: 'Buat klasemen ELO gratis, langsung di browser',
      description:
        'Buat klasemen langsung di browser. Tambah pemain, catat pertandingan, dan ELO menghitung peringkatnya. Tanpa akun, datanya hanya tersimpan di perangkatmu.',
    },
    headline: { pre: 'Buat sendiri', big: 'klasemenmu', post: '' },
    lead: 'Tambahkan pemain dan catat siapa yang menang. Klasemennya dihitung dengan rumus ELO yang sama seperti di aplikasi.',
    navName: 'Buat klasemen',
    card: {
      title: 'Buat klasemen di browser',
      body: 'Tanpa akun dan tanpa perlu mengunduh apa pun. Tambah pemain, catat pertandingan, dan lihat klasemennya.',
    },
    fromCalculator: 'Mau mencatat semua pertandingan grupmu? Buat klasemen',
    ui: {
      loading: 'Memuat klasemen…',
      unnamed: 'Tanpa nama',
      emptyTitle: 'Mulai klasemen baru',
      emptyBody: 'Tambahkan minimal dua pemain, lalu catat pertandingan pertama. Semua pemain mulai dari 1000.',
      editHeading: 'Edit klasemen',
      settings: 'Pengaturan',
      listName: 'Nama klasemen',
      listNamePlaceholder: 'Pingpong kantor',
      kFactor: 'Faktor K',
      kNames: { 16: 'Lambat', 32: 'Normal', 64: 'Cepat' },
      kHint: 'Berlaku untuk pertandingan yang kamu catat mulai sekarang. Pertandingan yang sudah dicatat tetap memakai faktor K yang lama.',
      allowDraw: 'Izinkan seri',
      players: 'Pemain',
      playerCount: '{count} dari {max}',
      addPlaceholder: 'Nama pemain',
      add: 'Tambah',
      rename: 'Ganti nama',
      save: 'Simpan',
      cancel: 'Batal',
      remove: 'Hapus',
      removeBlocked: 'Sudah punya pertandingan, jadi tidak bisa dihapus',
      errEmpty: 'Tulis nama dulu.',
      errTooLong: 'Nama maksimal 30 karakter.',
      errDuplicate: 'Sudah ada pemain dengan nama itu.',
      errFull: 'Klasemen ini hanya muat 100 pemain.',
      newMatch: 'Pertandingan',
      registerMatch: 'Catat pertandingan',
      playerA: 'Pemain A',
      playerB: 'Pemain B',
      choosePlayer: 'Pilih pemain',
      result: 'Siapa yang menang?',
      won: '{name} menang',
      draw: 'Seri',
      confirmMatch: 'Catat pertandingan',
      needTwoPlayers: 'Tambahkan minimal dua pemain untuk mencatat pertandingan.',
      pickTwo: 'Pilih dua pemain dan siapa yang menang. Perubahan ratingnya terlihat sebelum kamu mengonfirmasi.',
      matchesFull: 'Klasemen ini hanya muat 2000 pertandingan.',
      doublesNote: 'Di sini kamu mencatat tunggal. Ganda ada di aplikasi.',
      standings: 'Klasemen',
      colRank: 'No.',
      colPlayer: 'Pemain',
      colRating: 'Rating',
      colRecord: 'M-K',
      colRecordDraw: 'M-S-K',
      colLast: 'Terakhir',
      history: 'Riwayat pertandingan',
      historyShowing: 'Menampilkan {shown} pertandingan terakhir dari total {total}.',
      beat: '{winner} mengalahkan {loser}',
      drew: '{a} dan {b} seri',
      undo: 'Batalkan pertandingan terakhir',
      noMatches: 'Belum ada pertandingan.',
      data: 'Pindahkan atau kosongkan klasemen',
      dataHint: 'Hasil ekspor berupa file data. Impor file itu di sini, di browser yang sama atau browser lain, untuk memunculkan kembali klasemenmu.',
      exportFile: 'Ekspor',
      importFile: 'Impor',
      clear: 'Kosongkan klasemen',
      clearConfirm: 'Hapus semua pemain dan pertandingan? Tindakan ini tidak bisa dibatalkan.',
      yesClear: 'Ya, kosongkan',
      importConfirm: 'Ganti klasemenmu yang sekarang dengan "{name}" ({players} pemain, {matches} pertandingan)?',
      yesReplace: 'Ya, ganti',
      importErrors: {
        notJson: 'File tidak bisa dibaca. Pilih file hasil ekspor dari halaman ini.',
        tooLarge: 'File terlalu besar untuk sebuah klasemen dari halaman ini.',
        wrongFormat: 'Ini bukan klasemen hasil ekspor dari halaman ini.',
        wrongVersion: 'File ini dibuat dengan versi lain dan tidak bisa dibaca di sini.',
        tooMany: 'Jumlah pemain atau pertandingan di file ini melebihi batas klasemen.',
        invalid: 'File berisi data yang tidak valid, jadi tidak diimpor.',
      },
    },
    local: {
      h2: 'Klasemen ini hanya tersimpan di browsermu',
      body: 'Semuanya disimpan di perangkat ini. Tidak ada yang dikirim ke mana pun, dan orang lain tidak bisa melihat klasemenmu. Kalau data browser dihapus, klasemen ini ikut hilang. Ekspor dulu kalau kamu ingin menyimpannya atau memindahkannya.',
    },
    app: {
      h2: 'Di aplikasi, klasemennya ada di cloud',
      body: 'Di sini, klasemen terkunci di satu browser, dan hanya kamu yang mencatat. Di ELO Rankings, papan skor tersimpan di cloud. Semua anggota bisa membukanya di ponsel masing-masing, dan begitu ada yang mencatat pertandingan, peringkat langsung diperbarui untuk semuanya.',
      points: [
        'Setiap pemain mencatat pertandingannya sendiri',
        'Undang pemain dengan kode QR atau tautan',
        'Obrolan sendiri untuk tiap papan skor, dan notifikasi saat ada yang menyalipmu',
        'Ganda, dengan rating sendiri untuk tiap pemain',
        'Kamu bisa bergabung ke papan skor lain sebanyak yang kamu mau',
      ],
    },
    faq: {
      h2: 'Pertanyaan umum',
      items: [
        {
          q: 'Di mana klasemennya disimpan?',
          a: 'Di browsermu, di perangkat yang sedang kamu pakai. Klasemen ini tidak dikirim ke kami atau ke siapa pun. Karena itu, klasemenmu baru muncul di perangkat lain setelah kamu mengekspornya lalu mengimpornya di sana.',
        },
        {
          q: 'Bisakah klasemen ini dibagikan ke orang lain?',
          a: 'Kamu bisa mengekspor klasemen sebagai file lalu mengirimkannya. Penerima mengimpor file itu di sini dan mendapat salinannya. Setelah itu, kedua salinan tidak saling terhubung. Kalau beberapa orang ingin mencatat di klasemen yang sama, aplikasinya lebih cocok.',
        },
        {
          q: 'Apakah hitungannya sama dengan aplikasi?',
          a: 'Ya. Rumusnya sama, pembulatannya sama, dan tiga pilihan faktor K-nya juga sama. Semua pemain mulai dari 1000.',
        },
        {
          q: 'Apa bedanya dengan aplikasi?',
          a: 'Di sini hanya ada satu klasemen, hanya tunggal, dan hanya kamu yang mencatat. Di aplikasi, klasemennya ada di cloud: semua anggota bisa membukanya di ponsel masing-masing, dan peringkat langsung diperbarui begitu ada yang mencatat pertandingan. Aplikasi juga punya undangan, obrolan, dan ganda.',
        },
      ],
    },
  },

  sports: {
    labels: {
      stepsEyebrow: 'Langkah awal',
      faqHeading: 'Pertanyaan umum',
      eloLinkTitle: 'Cara kerja rating ELO',
      eloLinkBody: 'Penjelasan, ilustrasi, dan kalkulator.',
      otherSports: 'Olahraga lainnya',
      breadcrumbHome: 'Beranda',
    },
    pages: {
      'table-tennis': {
        meta: {
          title: 'Aplikasi ranking tenis meja untuk klub dan kantor',
          description:
            'Buat ranking ELO tenis meja untuk klub, kantor, atau teman main. Catat pertandingan tunggal dan ganda dalam hitungan detik, dan lihat siapa yang paling jago.',
        },
        headline: { pre: 'Ranking ELO untuk', big: 'tenis meja', post: '' },
        lead: 'ELO Rankings selalu tahu siapa yang paling jago di meja pingpong. Kalian main seperti biasa dan cukup mencatat pemenangnya. Papan skor tersimpan di cloud, jadi peringkat langsung diperbarui untuk semua anggota.',
        why: {
          h2: 'Kenapa ELO cocok untuk tenis meja',
          items: [
            {
              title: 'Banyak pertandingan singkat',
              body: 'Di tenis meja, sekali main saja sudah menghasilkan banyak pertandingan. ELO memakai semua hasilnya, jadi peringkatnya cepat akurat.',
            },
            {
              title: 'Tidak harus rutin datang',
              body: 'Ada yang main tiap minggu, ada yang sebulan sekali. Poin bergantung pada siapa lawanmu, bukan pada seberapa sering kamu datang.',
            },
            {
              title: 'Berani menantang ada untungnya',
              body: 'Menang melawan pemain yang posisinya di atasmu memberi poin paling banyak. Hasilnya, pertandingan seimbang makin sering dan perdebatan soal siapa yang sebenarnya paling jago makin jarang.',
            },
          ],
        },
        steps: {
          h2: 'Begini cara memulainya',
          items: [
            {
              title: 'Buat papan skor',
              body: 'Pilih Tenis meja, lalu beri nama papan skornya. Kamu bisa menambahkan sendiri para pemain sebagai tamu, tanpa mereka perlu punya akun.',
            },
            {
              title: 'Undang pemain',
              body: 'Bagikan tautan atau kode QR. Kamu juga bisa mencetak poster QR dan menempelnya di dekat meja.',
            },
            {
              title: 'Catat pertandingan',
              body: 'Pilih kedua pemain dan ketuk pemenangnya. Peringkat langsung diperbarui, dan semua orang bisa melihatnya di ponsel masing-masing.',
            },
          ],
        },
        sections: [
          {
            h2: 'Di klub',
            body: [
              'Peringkat internal membuat latihan rutin lebih terarah. Pemain tahu siapa yang sebaiknya ditantang, dan anggota baru cepat menemukan levelnya.',
              'Kamu sendiri yang menentukan siapa yang boleh mencatat pertandingan: semua anggota, atau hanya pengelola papan skor. Saat musim berakhir, umumkan tiga pemain teratas di obrolan dan mulai lagi dari awal.',
            ],
          },
          {
            h2: 'Di kantor',
            body: [
              'Tempel poster QR di dekat meja, dan rekan kerja bisa langsung bergabung tanpa ada yang perlu repot mengurus daftar pemain. Satu pertandingan pingpong di jam makan siang butuh lima menit, dan mencatatnya cukup lima detik.',
              'Setiap papan skor punya obrolan sendiri, dan kamu bisa dapat notifikasi saat ada yang menyalipmu di peringkat.',
            ],
          },
          {
            h2: 'Tunggal dan ganda',
            body: [
              'Aplikasi ini mendukung tunggal dan ganda di papan skor yang sama. Di ganda, rata-rata rating kedua tim dipertemukan, dan kedua pemain dalam satu tim mendapat perubahan yang sama.',
              'Setiap pemain punya rating sendiri, jadi kalian bebas berganti pasangan.',
            ],
          },
        ],
        faq: [
          {
            q: 'Apakah aplikasinya gratis?',
            a: 'Ya. Aplikasinya gratis dipakai, tanpa iklan. Kamu bisa mencatat pertandingan sepuasnya, punya satu papan skor online sendiri, dan bergabung ke papan skor lain sebanyak yang kamu mau. Premium itu opsional dan antara lain memberi grafik ELO serta statistik per lawan.',
          },
          {
            q: 'Apakah semua pemain harus mengunduh aplikasinya?',
            a: 'Tidak. Pengelola papan skor bisa menambahkan pemain sebagai tamu dan mencatat pertandingan untuk mereka. Nanti, siapa pun yang mau bisa mengambil slotnya sendiri, dengan rating dan riwayat yang tetap tersimpan.',
          },
          {
            q: 'Apakah aplikasinya mencatat set dan poin?',
            a: 'Tidak. Kalian hanya mencatat siapa yang menang. ELO hanya butuh hasilnya, dan itulah yang membuat pencatatannya begitu cepat.',
          },
          {
            q: 'Berapa banyak pemain yang bisa ikut?',
            a: 'Satu papan skor bisa menampung seluruh anggota klub. Kebanyakan grup punya delapan sampai tiga puluh pemain.',
          },
        ],
      },

      foosball: {
        meta: {
          title: 'Aplikasi ranking foosball untuk kantor dan klub',
          description:
            'Buat ranking ELO foosball (sepak bola meja). Catat pertandingan tunggal dan ganda dalam hitungan detik, bebas ganti pasangan, dan lihat siapa yang paling jago.',
        },
        headline: { pre: 'Ranking ELO untuk', big: 'foosball', post: '' },
        lead: 'Foosball (sepak bola meja) biasanya dimainkan dua lawan dua, dengan pasangan yang selalu berganti. ELO Rankings tetap memberi setiap pemain rating sendiri. Papan skor tersimpan di cloud, jadi peringkat langsung diperbarui untuk semua anggota.',
        why: {
          h2: 'Kenapa ELO cocok untuk foosball',
          items: [
            {
              title: 'Ganda dengan rating masing-masing',
              body: 'Rata-rata rating kedua tim dipertemukan, dan kedua pemain dalam satu tim mendapat perubahan yang sama. Ganti pasangan sesering yang kalian mau.',
            },
            {
              title: 'Adil untuk semua level',
              body: 'Kalau mengalahkan tim yang lebih kuat, kamu dapat banyak poin. Kalau mengalahkan tim yang lebih lemah, poinnya sedikit. Memilih lawan yang gampang tidak ada untungnya.',
            },
            {
              title: 'Cukup cepat untuk jam istirahat',
              body: 'Pilih pemainnya dan ketuk tim yang menang. Hanya butuh beberapa detik, jadi pertandingannya benar-benar tercatat.',
            },
          ],
        },
        steps: {
          h2: 'Begini cara memulainya',
          items: [
            { title: 'Buat papan skor', body: 'Pilih Foosball sebagai olahraganya dan aktifkan ganda. Tambahkan pemain sebagai tamu, atau undang mereka.' },
            { title: 'Tempel kode QR-nya', body: 'Cetak poster QR dan tempel di dekat meja, supaya pemain baru bisa langsung bergabung.' },
            { title: 'Catat pertandingan', body: 'Pilih keempat pemain dan ketuk tim yang menang. Peringkat langsung diperbarui, dan semua orang bisa melihatnya di ponsel masing-masing.' },
          ],
        },
        sections: [
          {
            h2: 'Di kantor',
            body: [
              'Dengan peringkat, meja foosball jadi lebih dari sekadar pengisi waktu. Obrolan di papan skor dipakai untuk janjian main, dan kamu bisa dapat notifikasi saat ada yang menyalipmu.',
            ],
          },
        ],
        faq: [
          {
            q: 'Apakah bisa main tunggal dan juga ganda?',
            a: 'Bisa. Keduanya bisa dicatat di papan skor yang sama, dan semua pertandingan dihitung ke rating masing-masing pemain.',
          },
          {
            q: 'Apakah aplikasinya mencatat jumlah gol?',
            a: 'Tidak. Kalian hanya mencatat tim mana yang menang. ELO hanya butuh hasilnya.',
          },
          {
            q: 'Apakah aplikasinya gratis?',
            a: 'Ya. Aplikasinya gratis dipakai, tanpa iklan. Premium itu opsional dan antara lain memberi grafik ELO dan laporan.',
          },
        ],
      },

      darts: {
        meta: {
          title: 'Aplikasi ranking dart untuk klub dan gengmu',
          description:
            'Buat ranking ELO untuk dart di klub, di kafe, atau di rumah. Catat siapa yang menang dalam hitungan detik, dan ikuti peringkatnya sepanjang musim.',
        },
        headline: { pre: 'Ranking ELO untuk', big: 'dart', post: '' },
        lead: 'ELO Rankings memberi geng dartmu satu peringkat bersama di cloud. Kalian main seperti biasa dan mencatat siapa yang menang, lalu peringkat langsung diperbarui untuk semua anggota.',
        why: {
          h2: 'Kenapa ELO cocok untuk dart',
          items: [
            {
              title: 'Siapa yang kamu kalahkan ikut dihitung',
              body: 'Menang melawan pemain terbaik di klub nilainya lebih besar daripada menang melawan pemula. Peringkat menunjukkan kekuatan, bukan sekadar jumlah kemenangan.',
            },
            {
              title: 'Jarang hadir pun tidak masalah',
              body: 'Tidak semua orang datang setiap kali main. ELO tetap berfungsi walaupun jumlah pertandingan tiap pemain berbeda.',
            },
            {
              title: 'Cocok dipakai bersama penghitung skor',
              body: 'Aplikasi ini bukan penghitung skor dart. Pakai penghitung yang kalian suka untuk pertandingannya, lalu cukup catat pemenangnya di ELO Rankings.',
            },
          ],
        },
        steps: {
          h2: 'Begini cara memulainya',
          items: [
            { title: 'Buat papan skor', body: 'Pilih Darts, lalu beri nama papan skornya. Tambahkan pemain sebagai tamu, atau undang mereka.' },
            { title: 'Undang pemain', body: 'Bagikan tautan atau kode QR, atau tempel poster QR di dekat papan dart.' },
            { title: 'Catat pertandingan', body: 'Pilih kedua pemain dan ketuk pemenangnya. Peringkat langsung diperbarui, dan semua orang bisa melihatnya di ponsel masing-masing.' },
          ],
        },
        sections: [
          {
            h2: 'Sepanjang musim',
            body: [
              'Kamu bisa mengakhiri musim kapan saja, mengumumkan tiga pemain teratas di obrolan, lalu mulai lagi dari awal. Dengan Premium, kamu bisa menyimpan laporan lebih dulu dalam bentuk PDF, teks, atau CSV.',
            ],
          },
        ],
        faq: [
          {
            q: 'Apakah aplikasinya menghitung skor 501 atau cricket?',
            a: 'Tidak. ELO Rankings mencatat siapa yang menang, bukan lemparannya.',
          },
          {
            q: 'Apakah bisa main ganda?',
            a: 'Bisa. Ganda bisa dicatat di papan skor yang sama, dan setiap pemain punya rating sendiri.',
          },
          {
            q: 'Apakah aplikasinya gratis?',
            a: 'Ya. Aplikasinya gratis dipakai, tanpa iklan. Premium itu opsional.',
          },
        ],
      },

      pool: {
        meta: {
          title: 'Aplikasi ranking biliar: 8-ball, 9-ball, snooker',
          description:
            'Buat ranking ELO untuk biliar di klub, di tempat biliar, atau di kantor. Catat siapa yang menang dalam hitungan detik, dan lihat siapa yang paling jago di meja.',
        },
        headline: { pre: 'Ranking ELO untuk', big: 'biliar', post: '' },
        lead: 'ELO Rankings memberi geng biliarmu satu peringkat bersama di cloud, apa pun permainannya: 8-ball, 9-ball, atau snooker. Begitu ada yang mencatat pertandingan, peringkat langsung diperbarui untuk semua anggota.',
        why: {
          h2: 'Kenapa ELO cocok untuk biliar',
          items: [
            {
              title: 'Siapa yang kamu kalahkan ikut dihitung',
              body: 'Menang melawan pemain berperingkat tinggi memberi banyak poin. Menang melawan pemain berperingkat rendah hanya memberi sedikit.',
            },
            {
              title: 'Cocok untuk semua jenis permainan',
              body: 'ELO hanya butuh seorang pemenang. Kalian bisa punya satu papan skor untuk tiap jenis permainan, atau satu papan skor bersama untuk semuanya.',
            },
            {
              title: 'Jarang hadir pun tidak masalah',
              body: 'Ada yang main tiap minggu, ada yang jarang. Poin bergantung pada lawannya, bukan pada jumlah pertandingan.',
            },
          ],
        },
        steps: {
          h2: 'Begini cara memulainya',
          items: [
            { title: 'Buat papan skor', body: 'Pilih Biliar atau Pool sebagai olahraganya, lalu beri nama papan skornya. Tambahkan pemain sebagai tamu, atau undang mereka.' },
            { title: 'Undang pemain', body: 'Bagikan tautan atau kode QR, atau tempel poster QR di dekat meja.' },
            { title: 'Catat pertandingan', body: 'Pilih kedua pemain dan ketuk pemenangnya. Peringkat langsung diperbarui, dan semua orang bisa melihatnya di ponsel masing-masing.' },
          ],
        },
        sections: [
          {
            h2: 'Di tempat biliar dan di klub',
            body: [
              'Setiap papan skor punya obrolan sendiri, jadi gampang janjian untuk pertandingan berikutnya. Kamu bisa dapat notifikasi saat ada yang menyalipmu di peringkat.',
            ],
          },
        ],
        faq: [
          {
            q: 'Apakah bisa main ganda?',
            a: 'Bisa. Ganda bisa dicatat di papan skor yang sama, dan setiap pemain punya rating sendiri.',
          },
          {
            q: 'Apakah aplikasinya mencatat rack, frame, atau poin?',
            a: 'Tidak. Kalian hanya mencatat siapa yang menang. Berapa rack atau frame dalam satu pertandingan, kalian sendiri yang menentukan.',
          },
          {
            q: 'Apakah aplikasinya gratis?',
            a: 'Ya. Aplikasinya gratis dipakai, tanpa iklan. Premium itu opsional.',
          },
        ],
      },
    },
  },
}

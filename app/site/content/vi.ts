// Vietnamesisk (tiếng Việt). Norsk (nb.ts) er originalen, denne fila speiler den.
// Terminologi som i appen (lib/l10n/app_vi.arb) og butikkteksten: bảng xếp hạng (scoreboard),
// trận (kamp), ghi kết quả (registrer kamp), hệ số K Chậm/Bình thường/Nhanh, 1v1 og 2v2
// (singles og doubles), người chơi khách, cuộc trò chuyện, thông báo, đám mây, poster QR.
// Leseren tiltales med "bạn", gruppa med "các bạn".
// "Điểm ELO" eller bare "ELO" er selve tallet (ratingen), "điểm" er poengene som flyttes.
// Biljard skrives "bida" (ordet folk søker på, og det butikkteksten bruker). Appens
// idrettsvelger heter "Bi-a" og "Bi-a lỗ", og de navnene står der velgeren omtales.
// På bordtennissiden er 1v1 og 2v2 forklart med idrettens egne ord, "đánh đơn" og "đánh đôi".
import type { SiteContent } from './types'

export const vi: SiteContent = {
  common: {
    nav: {
      eloRating: 'Điểm ELO',
      sports: 'Môn thể thao',
      support: 'Hỗ trợ',
      privacy: 'Quyền riêng tư',
      language: 'Ngôn ngữ',
      home: 'Trang chủ',
    },
    sportNames: {
      'table-tennis': 'Bóng bàn',
      foosball: 'Bi lắc',
      darts: 'Phi tiêu',
      pool: 'Bida',
    },
    download: {
      heading: 'Tải ELO Rankings',
      body: 'Sử dụng miễn phí, không quảng cáo. Dành cho iPhone và Android.',
      scan: 'Quét để tải ứng dụng',
    },
    learn: {
      heading: 'Tìm hiểu thêm',
      eloTitle: 'Cách tính điểm ELO',
      eloBody: 'Giải thích kèm hình minh họa bạn có thể tự thử, hệ số K và công cụ tính ELO theo đúng cách ứng dụng tính.',
      sportsHeading: 'ELO Rankings cho môn bạn chơi',
    },
    footer: {
      tagline: 'So tài xem ai hơn',
      explore: 'Khám phá',
      help: 'Trợ giúp',
    },
  },

  home: {
    title: 'ELO Rankings: bảng xếp hạng bóng bàn, bida, cờ vua, phi tiêu',
    description:
      'Tạo bảng xếp hạng ELO cho câu lạc bộ, công ty hay hội bạn. Ghi kết quả các trận bóng bàn, cờ vua, phi tiêu, bi lắc và bida. Miễn phí trên iPhone và Android.',
    online: 'Bảng xếp hạng được lưu trên đám mây. Khi có người ghi kết quả một trận, thứ hạng được cập nhật theo thời gian thực cho mọi người trong bảng.',
  },

  elo: {
    meta: {
      title: 'ELO là gì? Cách tính điểm ELO và công cụ tính',
      description:
        'Điểm ELO cho biết trình độ của một người chơi so với những người khác. Xem điểm được cộng trừ thế nào, hệ số K là gì, ELO ra đời từ đâu, và thử công cụ tính.',
    },
    headline: { pre: 'Điểm', big: 'ELO', post: 'là gì?' },
    lead: 'Điểm ELO (hay hệ số ELO) là một con số cho biết trình độ của một người chơi so với những người khác. Con số này được tính dựa trên việc bạn thắng ai, thua ai, chứ không chỉ là thắng nhiều hay ít.',
    toCalculator: 'Đến công cụ tính ELO',
    players: {
      a: 'Emma',
      b: 'Lucas',
      wins: (name) => `${name} thắng`,
    },
    tells: {
      h2: 'Con số này cho biết điều gì',
      items: [
        {
          title: 'Trình độ của bạn',
          body: 'Điểm ELO là thước đo thực lực. Đứng đầu bảng là người có thành tích tốt nhất khi gặp những người khác trong nhóm.',
        },
        {
          title: 'Ai là cửa trên',
          body: 'Chênh lệch giữa hai điểm ELO là một lời dự đoán. Nếu hơn đối thủ 100 điểm, theo dự đoán bạn sẽ thắng khoảng hai trong ba trận.',
        },
        {
          title: 'Ai nên gặp ai',
          body: 'Hai người chơi có ELO gần bằng nhau sẽ tạo nên một trận đấu cân sức. Vì vậy ELO còn được dùng để ghép trận: xếp những trận đấu mà bên nào cũng có thể thắng.',
        },
      ],
      note: 'Con số này chỉ có ý nghĩa trong nhóm mà nó được tính. Không thể so 1200 điểm bóng bàn ở công ty với 1200 điểm cờ vua.',
    },
    how: {
      h2: 'Điểm được cộng trừ thế nào',
      body: [
        'Sau mỗi trận, kết quả được so với dự đoán. Người thắng được cộng điểm, người thua bị trừ đúng số điểm đó. Nếu cửa trên thắng đúng như dự đoán, số điểm cộng trừ sẽ ít. Nếu cửa dưới thắng, số điểm cộng trừ sẽ nhiều.',
        'Nhờ vậy, con số tự điều chỉnh cho đúng. Nếu ELO của bạn quá thấp, bạn sẽ thắng nhiều hơn dự đoán và tăng hạng. Nếu quá cao, bạn sẽ mất điểm cho đến khi con số đúng với thực lực. Sau vài trận, ai cũng về gần đúng vị trí của mình.',
        'Vì thế, bạn thắng ai mới là điều quan trọng. Thắng người giỏi nhất nhóm được nhiều điểm, còn thắng một người mới chơi thì gần như không được điểm nào.',
      ],
    },
    formula: {
      h2: 'Công thức tính ELO',
      intro: 'Phép tính gồm hai bước. Trước tiên, kết quả dự đoán được tính từ chênh lệch ELO. Sau đó, ELO được điều chỉnh theo kết quả thực tế.',
      expectedLabel: 'Kết quả dự đoán',
      expected: 'E = 1 / (1 + 10^((ELO của đối thủ − ELO của bạn) / 400))',
      newLabel: 'ELO mới',
      updated: 'ELO mới = ELO cũ + K × (kết quả − E)',
      legend: [
        'Kết quả là 1 nếu thắng, 0,5 nếu hòa và 0 nếu thua.',
        'E là một số từ 0 đến 1. Nếu E bằng 0,64, theo dự đoán bạn sẽ giành được 64% số điểm.',
        'K là hệ số K. Hệ số này quyết định một trận có thể làm ELO thay đổi nhiều đến đâu.',
        '400 là một thang đo cố định: nếu hơn đối thủ 400 điểm, theo dự đoán bạn sẽ thắng khoảng mười trong mười một trận.',
      ],
    },
    kFactor: {
      h2: 'Hệ số K là gì?',
      body: [
        'Hệ số K quyết định một trận có thể làm ELO thay đổi bao nhiêu. K cao thì ELO lên xuống nhanh. K thấp thì bảng xếp hạng ổn định hơn và cần nhiều trận hơn mới thay đổi.',
        'Nên chọn K nào còn tùy các bạn chơi thường xuyên đến đâu. Trong cờ vua đỉnh cao, hệ số K là 10, nên ELO của các kỳ thủ hàng đầu thay đổi chậm.',
      ],
      equalLabel: 'Điểm cộng khi thắng một người ngang sức',
      rows: [
        { name: 'Chậm', k: 16, fits: 'Dành cho nhóm chơi nhiều và muốn bảng xếp hạng ổn định.' },
        { name: 'Bình thường', k: 32, fits: 'Lựa chọn thông thường. Phù hợp với hầu hết các nhóm.' },
        { name: 'Nhanh', k: 64, fits: 'Dành cho nhóm ít chơi, hoặc muốn trận nào cũng thấy rõ thay đổi.' },
      ],
    },
    calculator: {
      h2: 'Công cụ tính ELO',
      intro: 'Nhập ELO của hai người chơi, chọn kết quả và hệ số K, rồi xem ELO thay đổi thế nào sau trận.',
      playerA: 'Người chơi A',
      playerB: 'Người chơi B',
      rating: 'ELO',
      result: 'Kết quả',
      aWins: 'A thắng',
      draw: 'Hòa',
      bWins: 'B thắng',
      kFactor: 'Hệ số K',
      kNames: { 16: 'Chậm', 32: 'Bình thường', 64: 'Nhanh' },
      winChance: 'Cơ hội thắng',
      newRating: 'ELO mới',
      change: 'Thay đổi',
      note: 'Cơ hội thắng chính là kết quả dự đoán trong công thức ở trên. Với trận 2v2, hãy dùng ELO trung bình của mỗi đội.',
    },
    good: {
      h2: 'Những điều nên biết',
      items: [
        {
          h3: 'ELO khởi đầu',
          body: 'Mọi người đều bắt đầu từ cùng một con số, ví dụ 1000. Bản thân con số đó không nói lên điều gì. Điều quan trọng là khoảng cách giữa những người chơi. Một người mới mà chơi giỏi sẽ tăng hạng nhanh, vì thắng những người xếp trên được nhiều điểm.',
        },
        {
          h3: 'Trận hòa',
          body: 'Một trận hòa được tính là nửa trận thắng cho cả hai. Nếu hai người ngang ELO, không ai được cộng hay bị trừ điểm. Nếu một người có ELO cao hơn, vài điểm sẽ chuyển sang cho người kia.',
        },
        {
          h3: 'Trận 2v2',
          body: 'Một cách phổ biến để tính trận 2v2 (đánh đôi) là lấy ELO trung bình của mỗi đội, rồi cho hai con số trung bình đó gặp nhau như thể đó là hai người chơi. Hai người cùng đội được cộng hoặc bị trừ số điểm như nhau, nhưng mỗi người vẫn có ELO riêng. Vì vậy, các bạn có thể đổi đồng đội qua từng trận.',
        },
      ],
    },
    history: {
      h2: 'ELO bắt nguồn từ đâu?',
      intro: [
        'ELO không phải là chữ viết tắt mà là họ của một người. Arpad Elo sinh năm 1903 ở Hungary và theo cha mẹ sang Mỹ khi còn nhỏ. Ông dạy vật lý tại Đại học Marquette ở Milwaukee từ năm 1926 đến năm 1969, đồng thời là một trong những kỳ thủ mạnh nhất bang: ông tám lần vô địch bang Wisconsin.',
        'Liên đoàn Cờ vua Mỹ khi đó đã có một hệ thống tính điểm, nhưng đôi khi hệ thống này đưa ra những con số mà nhiều người cho là sai lệch. Elo xây dựng một hệ thống mới dựa trên thống kê: chênh lệch giữa hai con số cho biết khả năng người này thắng người kia cao đến đâu.',
      ],
      duelPhoto: {
        alt: 'Hai kỳ thủ ngồi bên bàn cờ, trước mặt có bảng tên, phía sau là khán giả. Ảnh đen trắng chụp năm 1960.',
        caption:
          'Bobby Fischer (bên trái) đấu với nhà vô địch thế giới Mikhail Tal tại Olympiad cờ vua ở Leipzig năm 1960, cũng là năm Liên đoàn Cờ vua Mỹ bắt đầu dùng hệ thống của Elo.',
      },
      recognized: {
        h3: 'Vì sao ELO được công nhận rộng rãi?',
        body: [
          'Hệ thống này đơn giản: chỉ một công thức, và bạn có thể tính một trận bằng máy tính bỏ túi. Dù vậy, nó vẫn tính đến việc bạn gặp ai, dự đoán trước một trận sẽ diễn ra thế nào, và tự điều chỉnh khi một người chơi tiến bộ hay sa sút.',
          'Trong cờ vua, con số này đã trở thành thước đo chuẩn. Các danh hiệu đều gắn với nó: danh hiệu Đại kiện tướng đòi hỏi ELO 2500, cùng một số điều kiện khác.',
        ],
      },
      today: {
        h3: 'Vượt xa khỏi bàn cờ',
        body: [
          'Ngày nay, nguyên tắc này được dùng trong quần vợt, bóng đá, bóng rổ, bida, board game và thể thao điện tử. Bảng xếp hạng bóng đá nam thế giới được tính dựa trên ELO từ năm 2018, và bảng xếp hạng bóng đá nữ cũng vậy. Ở Đức, mọi vận động viên bóng bàn đang thi đấu đều có một chỉ số tương tự từ năm 2011.',
          'Trên mạng, chuyện này giờ đã quá quen thuộc. Các trang cờ vua và nhiều game online dùng các biến thể của hệ thống này để ghép trận: bạn được xếp gặp một người có trình độ gần bằng mình.',
        ],
      },
      hallPhoto: {
        alt: 'Một hội trường lớn với những dãy bàn cờ dài và hàng trăm kỳ thủ.',
        caption: 'Olympiad cờ vua tại Samarkand năm 2026. Liên đoàn Cờ vua Thế giới dùng hệ thống của Elo từ năm 1970.',
      },
      photoBy: 'Ảnh',
      cropped: 'đã cắt xén',
    },
    faq: {
      h2: 'Câu hỏi thường gặp',
      items: [
        {
          q: 'Điểm ELO bao nhiêu là cao?',
          a: 'Còn tùy vào nhóm. Con số chỉ có ý nghĩa khi so với những người khác trong nhóm. Nếu ELO của bạn cao hơn ELO khởi đầu, nghĩa là bạn đã giành được nhiều điểm hơn số điểm bạn để mất.',
        },
        {
          q: 'Thắng có bị trừ điểm không?',
          a: 'Không. Thắng thì không bao giờ bị trừ điểm. Khi gặp người có ELO thấp hơn nhiều, trận thắng có thể chỉ mang lại một điểm, hoặc không điểm nào khi mức thay đổi được làm tròn thành số nguyên.',
        },
        {
          q: 'Mọi người có cần chơi số trận bằng nhau không?',
          a: 'Không. Điểm phụ thuộc vào việc bạn gặp ai và kết quả ra sao, chứ không phụ thuộc vào số trận bạn đã chơi. Vì vậy ELO rất hợp với những nhóm có người chơi nhiều, người chơi ít.',
        },
        {
          q: 'ELO có giống bảng xếp hạng thông thường không?',
          a: 'Không. Bảng xếp hạng thông thường chỉ đếm số trận thắng. ELO tính cả việc bạn thắng ai, nên thắng người giỏi nhất có giá trị hơn nhiều so với thắng người xếp cuối bảng.',
        },
      ],
    },
    app: {
      h2: 'Thử ngay với hội của bạn',
      body: 'Ứng dụng ELO Rankings sẽ tính tất cả giúp bạn. Tạo bảng xếp hạng, mời người chơi bằng mã QR và ghi kết quả chỉ với vài lần chạm. Bảng xếp hạng được lưu trên đám mây: khi có người ghi kết quả một trận, thứ hạng được cập nhật theo thời gian thực cho mọi người trong bảng.',
      pointsHeading: 'Cách ứng dụng tính ELO',
      points: [
        'Mọi người bắt đầu từ 1000. Với Premium, bạn có thể chọn một con số khác.',
        'Bạn chọn hệ số K cho từng bảng xếp hạng: Chậm, Bình thường hoặc Nhanh.',
        'Mức thay đổi được làm tròn thành số nguyên.',
        'Bạn tự quyết định có cho phép hòa hay không.',
        'Trận 2v2 được tính theo ELO trung bình của mỗi đội.',
        'Công cụ tính trên trang này cũng tính theo cách đó.',
      ],
    },
    figures: {
      win: 'Nếu thắng',
      loss: 'Nếu thua',
      chance: 'Cơ hội thắng',
      duel: {
        eyebrow: 'Tự thử xem',
        prompt: 'Ai thắng? Nhấn vào một trong hai người.',
        again: 'Nhấn thêm vài lần để xem cơ hội thắng thay đổi.',
        kLabel: 'Hệ số K: 32',
        asExpected: 'Đúng như dự đoán. Điểm cộng trừ ít.',
        upset: 'Kết quả bất ngờ. Điểm cộng trừ nhiều.',
        even: 'Trước trận, hai bên ngang nhau. Điểm cộng trừ bằng khoảng nửa hệ số K.',
        reset: 'Bắt đầu lại',
      },
      curve: {
        title: 'Từ chênh lệch ELO đến cơ hội thắng',
        caption: 'Công thức tính kết quả dự đoán, vẽ thành đường cong. Hãy kéo thanh trượt. Điểm được tính với hệ số K bằng 32.',
        slider: 'Chênh lệch ELO',
        above: 'Bạn hơn đối thủ {n} điểm',
        below: 'Bạn kém đối thủ {n} điểm',
        equal: 'Bạn và đối thủ có ELO bằng nhau',
      },
      kChart: {
        title: 'Cùng mười trận, ba hệ số K',
        caption:
          'Một người chơi bắt đầu từ 1000 và gặp các đối thủ có ELO 1000. Bảy trận thắng và ba trận thua cho ra ba đường khác nhau: K càng cao, ELO dao động càng mạnh.',
        axis: 'Trận',
        start: 'Ban đầu',
      },
      doubles: {
        title: 'Tính thử một trận 2v2',
        caption: 'Hai con số trung bình gặp nhau như hai người chơi. Hai người cùng đội được cộng hoặc bị trừ số điểm như nhau vào ELO riêng của mình.',
        teamA: 'Đội A',
        teamB: 'Đội B',
        average: 'Trung bình',
        aWins: 'Đội A thắng',
        bWins: 'Đội B thắng',
      },
      origin: [
        {
          year: '1960',
          text: 'Liên đoàn Cờ vua Mỹ bắt đầu dùng hệ thống này. Hệ thống mới nhanh chóng được xem là công bằng hơn và chính xác hơn hệ thống cũ.',
        },
        {
          year: '1970',
          text: 'Liên đoàn Cờ vua Thế giới làm theo. Cho đến giữa thập niên 1980, Elo vẫn tự tay tính các con số.',
        },
        { year: 'Ngày nay', text: 'Con số này được dùng trong các môn thể thao và trò chơi trên khắp thế giới, từ cờ vua, bóng đá đến thể thao điện tử.' },
      ],
      ladder: {
        title: 'Thước đo trong cờ vua',
        caption: 'Mức ELO cần đạt cho các danh hiệu của Liên đoàn Cờ vua Thế giới (FIDE), và mức ELO cao nhất từng có người đạt được.',
        top: 'ELO cao nhất mọi thời đại: Magnus Carlsen, năm 2014 và 2019',
        gm: 'Đại kiện tướng',
        im: 'Kiện tướng quốc tế',
        fm: 'Kiện tướng FIDE',
        cm: 'Kiện tướng dự bị',
        note: 'Danh hiệu Đại kiện tướng và Kiện tướng quốc tế còn đòi hỏi thành tích tốt tại các giải đấu.',
      },
    },
  },

  leaderboard: {
    meta: {
      title: 'Tạo bảng xếp hạng ELO miễn phí trên trình duyệt',
      description:
        'Tạo bảng xếp hạng ngay trên trình duyệt. Thêm người chơi, ghi kết quả và xem thứ hạng được tính bằng ELO. Không cần tài khoản, dữ liệu chỉ lưu trên máy bạn.',
    },
    headline: { pre: 'Tự tạo', big: 'bảng xếp hạng', post: '' },
    lead: 'Thêm người chơi và ghi lại ai thắng. Bảng xếp hạng được tính bằng đúng công thức ELO của ứng dụng.',
    navName: 'Tạo bảng xếp hạng',
    card: {
      title: 'Tạo bảng xếp hạng trên trình duyệt',
      body: 'Không cần tài khoản, không cần tải về. Thêm người chơi, ghi kết quả và xem bảng xếp hạng.',
    },
    fromCalculator: 'Muốn tính cho cả nhóm? Tạo bảng xếp hạng',
    ui: {
      loading: 'Đang tải bảng xếp hạng…',
      unnamed: 'Chưa đặt tên',
      emptyTitle: 'Bắt đầu bảng xếp hạng của bạn',
      emptyBody: 'Thêm ít nhất hai người chơi là bạn có thể ghi trận đầu tiên. Mọi người bắt đầu từ 1000.',
      editHeading: 'Chỉnh sửa bảng xếp hạng',
      settings: 'Cài đặt',
      listName: 'Tên bảng xếp hạng',
      listNamePlaceholder: 'Bóng bàn ở công ty',
      kFactor: 'Hệ số K',
      kNames: { 16: 'Chậm', 32: 'Bình thường', 64: 'Nhanh' },
      kHint: 'Áp dụng cho các trận bạn ghi từ bây giờ. Những trận đã ghi vẫn giữ hệ số K cũ.',
      allowDraw: 'Cho phép hòa',
      players: 'Người chơi',
      playerCount: '{count}/{max} người chơi',
      addPlaceholder: 'Tên người chơi',
      add: 'Thêm',
      rename: 'Đổi tên',
      save: 'Lưu',
      cancel: 'Hủy',
      remove: 'Xóa',
      removeBlocked: 'Người chơi này đã có trận đấu nên không thể xóa',
      errEmpty: 'Hãy nhập tên.',
      errTooLong: 'Tên chỉ được dài tối đa 30 ký tự.',
      errDuplicate: 'Đã có người chơi mang tên này.',
      errFull: 'Bảng xếp hạng chứa được tối đa 100 người chơi.',
      newMatch: 'Trận mới',
      registerMatch: 'Ghi kết quả',
      playerA: 'Người chơi A',
      playerB: 'Người chơi B',
      choosePlayer: 'Chọn người chơi',
      result: 'Ai thắng?',
      won: '{name} thắng',
      draw: 'Hòa',
      confirmMatch: 'Ghi kết quả',
      needTwoPlayers: 'Thêm ít nhất hai người chơi để ghi kết quả.',
      pickTwo: 'Chọn hai người chơi và người thắng, bạn sẽ thấy ELO thay đổi thế nào trước khi xác nhận.',
      matchesFull: 'Bảng xếp hạng chứa được tối đa 2000 trận.',
      doublesNote: 'Ở đây bạn ghi các trận 1v1. Trận 2v2 có trong ứng dụng.',
      standings: 'Bảng xếp hạng',
      colRank: 'Hạng',
      colPlayer: 'Tên',
      colRating: 'ELO',
      colRecord: 'T-B',
      colRecordDraw: 'T-H-B',
      colLast: 'Gần nhất',
      history: 'Lịch sử trận đấu',
      historyShowing: 'Hiển thị {shown} trận gần nhất trong tổng số {total} trận.',
      beat: '{winner} đã đánh bại {loser}',
      drew: '{a} và {b} hòa nhau',
      undo: 'Hoàn tác trận gần nhất',
      noMatches: 'Chưa có trận nào.',
      data: 'Chuyển hoặc xóa bảng xếp hạng',
      dataHint: 'Tệp xuất ra là một tệp dữ liệu. Hãy nhập tệp đó tại đây, trên cùng trình duyệt hoặc một trình duyệt khác, để lấy lại bảng xếp hạng.',
      exportFile: 'Xuất',
      importFile: 'Nhập',
      clear: 'Xóa toàn bộ',
      clearConfirm: 'Xóa tất cả người chơi và trận đấu? Không thể hoàn tác.',
      yesClear: 'Có, xóa toàn bộ',
      importConfirm: 'Thay bảng xếp hạng hiện tại bằng “{name}” ({players} người chơi, {matches} trận)?',
      yesReplace: 'Có, thay thế',
      importErrors: {
        notJson: 'Không đọc được tệp. Hãy chọn một tệp được xuất từ trang này.',
        tooLarge: 'Tệp quá lớn, không thể là bảng xếp hạng xuất từ trang này.',
        wrongFormat: 'Đây không phải là bảng xếp hạng được xuất từ trang này.',
        wrongVersion: 'Tệp được tạo bằng một phiên bản khác nên không đọc được ở đây.',
        tooMany: 'Tệp có nhiều người chơi hoặc trận đấu hơn mức bảng xếp hạng chứa được.',
        invalid: 'Tệp chứa dữ liệu không hợp lệ nên không nhập được.',
      },
    },
    local: {
      h2: 'Bảng xếp hạng chỉ nằm trong trình duyệt của bạn',
      body: 'Mọi thứ được lưu trên thiết bị này. Không có gì được gửi đi đâu cả, và không ai khác nhìn thấy bảng xếp hạng. Nếu bạn xóa dữ liệu trình duyệt, bảng xếp hạng sẽ biến mất. Hãy xuất ra tệp nếu bạn muốn giữ lại hoặc chuyển sang nơi khác.',
    },
    app: {
      h2: 'Trong ứng dụng, bảng xếp hạng nằm trên đám mây',
      body: 'Ở đây, bảng xếp hạng gắn với một trình duyệt duy nhất, và chỉ mình bạn ghi kết quả. Trong ELO Rankings, bảng xếp hạng được lưu trên đám mây. Ai cũng có bảng trên điện thoại của mình, và khi có người ghi kết quả một trận, thứ hạng được cập nhật theo thời gian thực cho tất cả mọi người.',
      points: [
        'Ai cũng tự ghi kết quả trận của mình',
        'Mời người chơi bằng mã QR hoặc liên kết',
        'Cuộc trò chuyện riêng cho bảng xếp hạng, và thông báo khi có người vượt qua bạn',
        'Trận 2v2, mỗi người chơi vẫn có ELO riêng',
        'Bạn có thể tham gia bao nhiêu bảng xếp hạng khác tùy thích',
      ],
    },
    faq: {
      h2: 'Câu hỏi thường gặp',
      items: [
        {
          q: 'Bảng xếp hạng được lưu ở đâu?',
          a: 'Trong trình duyệt của bạn, trên thiết bị bạn đang dùng. Bảng không được gửi cho chúng tôi hay bất kỳ ai khác. Vì vậy, bạn sẽ không thấy bảng trên thiết bị khác cho đến khi xuất ra rồi nhập vào thiết bị đó.',
        },
        {
          q: 'Tôi có thể chia sẻ bảng xếp hạng với người khác không?',
          a: 'Bạn có thể xuất bảng xếp hạng thành một tệp rồi gửi đi. Người nhận nhập tệp đó tại đây và có một bản sao. Sau đó, các bản sao không đồng bộ với nhau. Nếu nhiều người cần ghi chung một bảng, ứng dụng mới là lựa chọn phù hợp.',
        },
        {
          q: 'Cách tính có giống ứng dụng không?',
          a: 'Có. Cùng công thức, cùng cách làm tròn và cùng ba hệ số K. Mọi người bắt đầu từ 1000.',
        },
        {
          q: 'Trang này khác gì so với ứng dụng?',
          a: 'Ở đây chỉ có một bảng xếp hạng, chỉ có trận 1v1, và chỉ mình bạn ghi kết quả. Trong ứng dụng, bảng xếp hạng nằm trên đám mây: ai cũng có bảng trên điện thoại của mình, và bảng được cập nhật theo thời gian thực khi có người ghi kết quả một trận. Ứng dụng còn có lời mời, trò chuyện và 2v2.',
        },
      ],
    },
  },

  sports: {
    labels: {
      stepsEyebrow: 'Ba bước',
      faqHeading: 'Câu hỏi thường gặp',
      eloLinkTitle: 'Cách tính điểm ELO',
      eloLinkBody: 'Giải thích, hình minh họa và công cụ tính.',
      otherSports: 'Các môn khác',
      breadcrumbHome: 'Trang chủ',
    },
    pages: {
      'table-tennis': {
        meta: {
          title: 'Ứng dụng xếp hạng bóng bàn cho CLB và công ty',
          description:
            'Tạo bảng xếp hạng ELO cho bóng bàn ở câu lạc bộ, công ty hay hội bạn. Ghi kết quả trong vài giây, cả đánh đơn (1v1) và đánh đôi (2v2), và xem ai giỏi nhất.',
        },
        headline: { pre: 'Bảng xếp hạng', big: 'bóng bàn', post: '' },
        lead: 'ELO Rankings giúp các bạn theo dõi ai đang đánh hay nhất bên bàn bóng. Các bạn cứ chơi như bình thường rồi ghi lại người thắng. Bảng xếp hạng được lưu trên đám mây, nên thứ hạng được cập nhật theo thời gian thực cho mọi người trong bảng.',
        why: {
          h2: 'Vì sao ELO hợp với bóng bàn',
          items: [
            {
              title: 'Nhiều trận ngắn',
              body: 'Chỉ một buổi tối chơi bóng bàn đã có rất nhiều kết quả. ELO tính đến từng kết quả đó, nên bảng xếp hạng nhanh chóng phản ánh đúng thực lực.',
            },
            {
              title: 'Chơi không đều cũng không sao',
              body: 'Có người tuần nào cũng chơi, có người mỗi tháng một lần. Điểm phụ thuộc vào việc bạn gặp ai, chứ không phải bạn có mặt nhiều hay ít.',
            },
            {
              title: 'Thách đấu là có lợi',
              body: 'Thắng người xếp trên mình được nhiều điểm nhất. Nhờ vậy có thêm nhiều trận cân sức, và bớt tranh cãi xem ai mới thật sự giỏi nhất.',
            },
          ],
        },
        steps: {
          h2: 'Cách bắt đầu',
          items: [
            {
              title: 'Tạo bảng xếp hạng',
              body: 'Chọn môn Bóng bàn và đặt tên cho bảng. Bạn có thể tự thêm mọi người làm người chơi khách, họ không cần tài khoản.',
            },
            {
              title: 'Mời người chơi',
              body: 'Chia sẻ liên kết hoặc mã QR. Bạn cũng có thể in poster QR rồi dán cạnh bàn bóng.',
            },
            {
              title: 'Ghi kết quả',
              body: 'Chọn hai người chơi rồi chạm vào người thắng. Thứ hạng cập nhật ngay, và ai cũng thấy trên điện thoại của mình.',
            },
          ],
        },
        sections: [
          {
            h2: 'Ở câu lạc bộ',
            body: [
              'Có bảng xếp hạng nội bộ, các buổi tập không còn rời rạc nữa. Người chơi biết mình nên thách đấu ai, còn thành viên mới nhanh chóng tìm được vị trí đúng với trình độ của mình.',
              'Bạn tự quyết định ai được ghi kết quả: tất cả thành viên, hoặc chỉ những người quản lý bảng xếp hạng. Khi mùa giải kết thúc, bạn thông báo top 3 trong chat rồi bắt đầu lại.',
            ],
          },
          {
            h2: 'Ở công ty',
            body: [
              'Dán poster QR cạnh bàn bóng là đồng nghiệp tự vào bảng xếp hạng, không cần ai quản lý danh sách. Một trận trong giờ nghỉ trưa mất năm phút, còn ghi kết quả chỉ mất năm giây.',
              'Mỗi bảng xếp hạng có cuộc trò chuyện riêng, và bạn có thể nhận thông báo khi có người vượt qua bạn.',
            ],
          },
          {
            h2: 'Đánh đơn và đánh đôi',
            body: [
              'Ứng dụng hỗ trợ cả đánh đơn (1v1) và đánh đôi (2v2) trên cùng một bảng xếp hạng. Ở trận 2v2, ứng dụng lấy ELO trung bình của mỗi đội để tính, và hai người cùng đội được cộng hoặc bị trừ số điểm như nhau.',
              'Mỗi người chơi có ELO riêng, nên các bạn có thể thoải mái đổi đồng đội.',
            ],
          },
        ],
        faq: [
          {
            q: 'Có mất phí không?',
            a: 'Ứng dụng sử dụng miễn phí, không quảng cáo. Bạn có thể ghi trận đấu không giới hạn, tạo một bảng xếp hạng trực tuyến của riêng mình và tham gia bao nhiêu bảng khác tùy thích. Premium là tùy chọn, có thêm biểu đồ diễn biến ELO, thống kê theo từng đối thủ và nhiều tính năng khác.',
          },
          {
            q: 'Mọi người có phải tải ứng dụng không?',
            a: 'Không. Người quản lý bảng xếp hạng có thể thêm người chơi khách và ghi kết quả giúp họ. Sau này, ai muốn thì có thể tiếp quản vị trí của mình và giữ nguyên ELO cùng lịch sử trận đấu.',
          },
          {
            q: 'Ứng dụng có ghi số ván và điểm số không?',
            a: 'Không. Các bạn chỉ ghi ai thắng trận. ELO chỉ cần kết quả, và chính nhờ vậy mà việc ghi lại mới nhanh đến thế.',
          },
          {
            q: 'Một bảng xếp hạng có thể có bao nhiêu người chơi?',
            a: 'Một bảng xếp hạng đủ chỗ cho cả một câu lạc bộ. Phần lớn các nhóm có từ tám đến ba mươi người chơi.',
          },
        ],
      },

      foosball: {
        meta: {
          title: 'Ứng dụng xếp hạng bi lắc cho công ty và CLB',
          description:
            'Tạo bảng xếp hạng ELO cho bi lắc (banh bàn). Ghi kết quả trong vài giây, cả 1v1 và 2v2, thoải mái đổi đồng đội, và xem ai chơi hay nhất.',
        },
        headline: { pre: 'Bảng xếp hạng', big: 'bi lắc', post: '' },
        lead: 'Bi lắc (foosball, còn gọi là banh bàn) thường được chơi hai đấu hai, mỗi lần lại đổi đồng đội. Dù vậy, ELO Rankings vẫn cho mỗi người chơi một điểm ELO riêng. Bảng xếp hạng được lưu trên đám mây, nên thứ hạng được cập nhật theo thời gian thực cho mọi người trong bảng.',
        why: {
          h2: 'Vì sao ELO hợp với bi lắc',
          items: [
            {
              title: 'Chơi 2v2, ELO vẫn riêng từng người',
              body: 'Ứng dụng lấy ELO trung bình của mỗi đội để tính, và hai người cùng đội được cộng hoặc bị trừ số điểm như nhau. Các bạn muốn đổi đồng đội bao nhiêu lần cũng được.',
            },
            {
              title: 'Công bằng với mọi trình độ',
              body: 'Thắng đội mạnh hơn, bạn được nhiều điểm. Thắng đội yếu hơn, bạn được ít điểm. Chọn toàn trận dễ thì chẳng lợi gì.',
            },
            {
              title: 'Đủ nhanh cho giờ giải lao',
              body: 'Chọn người chơi rồi chạm vào đội thắng. Chỉ mất vài giây, nên trận nào cũng được ghi lại.',
            },
          ],
        },
        steps: {
          h2: 'Cách bắt đầu',
          items: [
            { title: 'Tạo bảng xếp hạng', body: 'Chọn môn Bi lắc và bật 2v2. Thêm mọi người làm người chơi khách, hoặc mời họ tham gia.' },
            { title: 'Dán mã QR', body: 'In poster QR rồi dán cạnh bàn, người chơi mới quét là vào ngay bảng xếp hạng.' },
            { title: 'Ghi kết quả', body: 'Chọn bốn người chơi rồi chạm vào đội thắng. Thứ hạng cập nhật ngay, và ai cũng thấy trên điện thoại của mình.' },
          ],
        },
        sections: [
          {
            h2: 'Ở công ty',
            body: [
              'Có bảng xếp hạng, bàn bi lắc không còn chỉ là trò giết thời gian. Mọi người dùng cuộc trò chuyện của bảng xếp hạng để hẹn trận, và bạn có thể nhận thông báo khi có người vượt qua bạn.',
            ],
          },
        ],
        faq: [
          {
            q: 'Có chơi được cả 1v1 và 2v2 không?',
            a: 'Có. Cả hai đều ghi được trên cùng một bảng xếp hạng, và mọi trận đều được tính vào ELO riêng của từng người chơi.',
          },
          {
            q: 'Ứng dụng có ghi số bàn thắng không?',
            a: 'Không. Các bạn chỉ ghi đội nào thắng. ELO chỉ cần kết quả.',
          },
          {
            q: 'Có mất phí không?',
            a: 'Ứng dụng sử dụng miễn phí, không quảng cáo. Premium là tùy chọn, có thêm biểu đồ diễn biến ELO, báo cáo và nhiều tính năng khác.',
          },
        ],
      },

      darts: {
        meta: {
          title: 'Ứng dụng xếp hạng phi tiêu cho CLB và hội bạn',
          description:
            'Tạo bảng xếp hạng ELO cho phi tiêu (darts) ở câu lạc bộ, quán bar hay tại nhà. Ghi ai thắng trong vài giây và theo dõi thứ hạng suốt mùa giải.',
        },
        headline: { pre: 'Bảng xếp hạng', big: 'phi tiêu', post: '' },
        lead: 'Với ELO Rankings, hội phi tiêu của bạn có một bảng xếp hạng chung trên đám mây. Các bạn cứ chơi như bình thường rồi ghi lại ai thắng, và thứ hạng được cập nhật theo thời gian thực cho mọi người trong bảng.',
        why: {
          h2: 'Vì sao ELO hợp với phi tiêu',
          items: [
            {
              title: 'Thắng ai mới quan trọng',
              body: 'Thắng người giỏi nhất câu lạc bộ được nhiều điểm hơn thắng một người mới chơi. Bảng xếp hạng cho thấy thực lực, chứ không chỉ là số trận thắng.',
            },
            {
              title: 'Vắng vài buổi cũng không sao',
              body: 'Không phải ai cũng có mặt mỗi tối. ELO vẫn hoạt động tốt dù số trận của mỗi người không giống nhau.',
            },
            {
              title: 'Dùng kèm ứng dụng tính điểm',
              body: 'ELO Rankings không phải là ứng dụng tính điểm phi tiêu. Trong trận, các bạn cứ dùng ứng dụng mình thích, rồi chỉ cần ghi người thắng vào ELO Rankings.',
            },
          ],
        },
        steps: {
          h2: 'Cách bắt đầu',
          items: [
            { title: 'Tạo bảng xếp hạng', body: 'Chọn môn Phi tiêu và đặt tên cho bảng. Thêm mọi người làm người chơi khách, hoặc mời họ tham gia.' },
            { title: 'Mời người chơi', body: 'Chia sẻ liên kết hoặc mã QR, hoặc dán poster QR cạnh bảng phi tiêu.' },
            { title: 'Ghi kết quả', body: 'Chọn hai người chơi rồi chạm vào người thắng. Thứ hạng cập nhật ngay, và ai cũng thấy trên điện thoại của mình.' },
          ],
        },
        sections: [
          {
            h2: 'Suốt mùa giải',
            body: [
              'Bạn có thể kết thúc mùa giải bất cứ lúc nào, thông báo top 3 trong chat rồi bắt đầu lại. Với Premium, bạn có thể lưu báo cáo trước, dưới dạng PDF, văn bản hoặc CSV.',
            ],
          },
        ],
        faq: [
          {
            q: 'Ứng dụng có tính điểm 501 hay Cricket không?',
            a: 'Không. ELO Rankings ghi lại ai thắng trận, chứ không ghi từng lượt ném.',
          },
          {
            q: 'Có chơi 2v2 được không?',
            a: 'Có. Trận 2v2 ghi được trên cùng một bảng xếp hạng, và mỗi người chơi có ELO riêng.',
          },
          {
            q: 'Có mất phí không?',
            a: 'Ứng dụng sử dụng miễn phí, không quảng cáo. Premium là tùy chọn.',
          },
        ],
      },

      pool: {
        meta: {
          title: 'Ứng dụng xếp hạng bida: 8 bi, 9 bi và snooker',
          description:
            'Tạo bảng xếp hạng ELO cho bida (bi-a) ở câu lạc bộ, quán bida hay công ty. Ghi ai thắng trong vài giây và xem ai đánh hay nhất.',
        },
        headline: { pre: 'Bảng xếp hạng', big: 'bida', post: '' },
        lead: 'Với ELO Rankings, hội bida của bạn có một bảng xếp hạng chung trên đám mây, dù các bạn chơi 8 bi, 9 bi hay snooker. Khi có người ghi kết quả một trận, bảng được cập nhật theo thời gian thực cho mọi người.',
        why: {
          h2: 'Vì sao ELO hợp với bida',
          items: [
            {
              title: 'Thắng ai mới quan trọng',
              body: 'Thắng một người xếp hạng cao được nhiều điểm. Thắng một người xếp hạng thấp được ít điểm.',
            },
            {
              title: 'Hợp với mọi thể loại',
              body: 'ELO chỉ cần biết ai thắng. Các bạn có thể tạo mỗi thể loại một bảng xếp hạng, hoặc dùng chung một bảng cho tất cả.',
            },
            {
              title: 'Vắng vài buổi cũng không sao',
              body: 'Có người tuần nào cũng chơi, có người thỉnh thoảng mới chơi. Điểm phụ thuộc vào đối thủ, chứ không phải số trận.',
            },
          ],
        },
        steps: {
          h2: 'Cách bắt đầu',
          items: [
            { title: 'Tạo bảng xếp hạng', body: 'Chọn môn Bi-a hoặc Bi-a lỗ và đặt tên cho bảng. Thêm mọi người làm người chơi khách, hoặc mời họ tham gia.' },
            { title: 'Mời người chơi', body: 'Chia sẻ liên kết hoặc mã QR, hoặc dán poster QR cạnh bàn bida.' },
            { title: 'Ghi kết quả', body: 'Chọn hai người chơi rồi chạm vào người thắng. Thứ hạng cập nhật ngay, và ai cũng thấy trên điện thoại của mình.' },
          ],
        },
        sections: [
          {
            h2: 'Ở quán bida và câu lạc bộ',
            body: [
              'Mỗi bảng xếp hạng có cuộc trò chuyện riêng, nên rất dễ hẹn trận tiếp theo. Bạn có thể nhận thông báo khi có người vượt qua bạn.',
            ],
          },
        ],
        faq: [
          {
            q: 'Có chơi 2v2 được không?',
            a: 'Có. Trận 2v2 ghi được trên cùng một bảng xếp hạng, và mỗi người chơi có ELO riêng.',
          },
          {
            q: 'Ứng dụng có ghi số ván hay điểm không?',
            a: 'Không. Các bạn chỉ ghi ai thắng trận. Một trận đánh bao nhiêu ván là do các bạn tự quyết định.',
          },
          {
            q: 'Có mất phí không?',
            a: 'Ứng dụng sử dụng miễn phí, không quảng cáo. Premium là tùy chọn.',
          },
        ],
      },
    },
  },
}

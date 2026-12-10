// Engelsk speiling av nb.ts (master). Terminologi som i appen: scoreboard, match,
// ELO, K-factor Slow/Normal/Fast, singles and doubles.
import type { SiteContent } from './types'

export const en: SiteContent = {
  common: {
    nav: {
      eloRating: 'ELO rating',
      sports: 'Sports',
      support: 'Support',
      privacy: 'Privacy',
      language: 'Language',
      home: 'Home',
    },
    sportNames: {
      'table-tennis': 'Table tennis',
      foosball: 'Foosball',
      darts: 'Darts',
      pool: 'Pool',
    },
    download: {
      heading: 'Download ELO Rankings',
      body: 'Free to use, with no ads. For iPhone and Android.',
      scan: 'Scan to download',
    },
    learn: {
      heading: 'Learn more',
      eloTitle: 'How ELO rating works',
      eloBody: 'A plain explanation with figures you can try, the K-factor, and a calculator that matches the app.',
      sportsHeading: 'ELO Rankings for your sport',
    },
    footer: {
      tagline: 'Settle the score',
      explore: 'Explore',
      help: 'Help',
    },
  },

  home: {
    title: 'ELO Rankings: Leaderboard App for Table Tennis, Darts and More',
    description:
      'Create an ELO leaderboard for your club, office or friends. Log matches in table tennis, chess, darts, foosball and pool. Free for iPhone and Android.',
    online: 'The scoreboard is in the cloud. When someone logs a match, the ranking updates live for everyone on the list.',
  },

  elo: {
    meta: {
      title: 'ELO Rating Explained, with Calculator',
      description:
        'An ELO rating shows how good a player is compared with others. See how points move, what the K-factor does and where the system comes from. Try the calculator.',
    },
    headline: { pre: 'ELO rating', big: 'explained', post: '' },
    lead: 'An ELO rating is a number that shows how good a player is compared with the others. It is worked out from who you beat and who you lose to, not just how often you win.',
    toCalculator: 'Go to the calculator',
    players: {
      a: 'Emma',
      b: 'Lucas',
      wins: (name) => `${name} wins`,
    },
    tells: {
      h2: 'What the number tells you',
      items: [
        {
          title: 'How good you are',
          body: 'The rating is a yardstick for playing strength. At the top is the player who has done best against the others in the group.',
        },
        {
          title: 'Who the favorite is',
          body: 'The gap between two ratings is a prediction. Rated 100 points above your opponent, you are expected to win about two matches out of three.',
        },
        {
          title: 'Who should play whom',
          body: 'Two players with similar ratings make an even match. That is why ELO is also used for matchmaking: setting up matches that could go either way.',
        },
      ],
      note: 'The number only means something within the group it was calculated in. 1200 in office table tennis and 1200 in chess cannot be compared.',
    },
    how: {
      h2: 'How the points move',
      body: [
        'After each match, the result is compared with the prediction. The winner gains points, and the loser gives up the same number. When the favorite does what was expected, few points move. When the lower-rated player wins, many do.',
        'This is how the number corrects itself. If your rating is too low, you win more often than expected and climb. If it is too high, you lose points until it fits. After a few matches, everyone sits about where they belong.',
        'That is why it matters who you beat. A win against the best player in the group is worth a lot of points, a win against a beginner almost none.',
      ],
    },
    formula: {
      h2: 'The formula',
      intro: 'The calculation has two steps. First the expected result is worked out from the rating difference. Then the rating is adjusted based on what actually happened.',
      expectedLabel: 'Expected result',
      expected: 'E = 1 / (1 + 10^((opponent rating − your rating) / 400))',
      newLabel: 'New rating',
      updated: 'new rating = old rating + K × (result − E)',
      legend: [
        'Result is 1 for a win, 0.5 for a draw and 0 for a loss.',
        'E is a number between 0 and 1. A value of 0.64 means you are expected to take 64 percent of the points.',
        'K is the K-factor. It decides how much a single match can move.',
        '400 is a fixed scale: rated 400 points above your opponent, you are expected to win about ten matches out of eleven.',
      ],
    },
    kFactor: {
      h2: 'What is the K-factor?',
      body: [
        'The K-factor decides how much a single match can move the rating. With a high K, ratings rise and fall quickly. With a low K, the ranking is steadier and takes more matches to change.',
        'Which K fits depends on how often you play. In top-level chess the K-factor is 10, so the ratings of the best players move slowly.',
      ],
      equalLabel: 'Beating an equally rated player gives',
      rows: [
        { name: 'Slow', k: 16, fits: 'For groups that play a lot and want a stable ranking.' },
        { name: 'Normal', k: 32, fits: 'The usual choice. Suits most groups.' },
        { name: 'Fast', k: 64, fits: 'For groups that play rarely, or want every match to be felt.' },
      ],
    },
    calculator: {
      h2: 'ELO calculator',
      intro: 'Enter two ratings, pick a result and a K-factor, and see what the match gives.',
      playerA: 'Player A',
      playerB: 'Player B',
      rating: 'Rating',
      result: 'Result',
      aWins: 'A wins',
      draw: 'Draw',
      bWins: 'B wins',
      kFactor: 'K-factor',
      kNames: { 16: 'Slow', 32: 'Normal', 64: 'Fast' },
      winChance: 'Win chance',
      newRating: 'New rating',
      change: 'Change',
      note: 'The win chance is the expected result from the formula above. For doubles, use the average rating of each team.',
    },
    good: {
      h2: 'Good to know',
      items: [
        {
          h3: 'Starting rating',
          body: 'Everyone starts at the same number, for example 1000. The number itself means nothing. What matters is the gap between players. A strong new player climbs quickly, because wins against higher-rated players are worth a lot of points.',
        },
        {
          h3: 'Draws',
          body: 'A draw counts as half a win for both players. If they are rated the same, no points move. If one is rated higher, a few points go to the other.',
        },
        {
          h3: 'Doubles',
          body: 'A common way to rate doubles is to average the ratings on each team and let the two averages meet as if they were two players. Both players on a team get the same change, but each keeps an individual rating. So you can switch partners from match to match.',
        },
      ],
    },
    history: {
      h2: 'Where does ELO come from?',
      intro: [
        'ELO is not an abbreviation but a surname. Arpad Elo was born in Hungary in 1903 and moved to the United States with his parents as a child. He taught physics at Marquette University in Milwaukee from 1926 to 1969, and was also one of the strongest chess players in the state: he won the Wisconsin championship eight times.',
        'The US Chess Federation already had a points system, but it sometimes produced numbers that many considered misleading. Elo built a new one on statistics, where the gap between two numbers says how often one player is expected to beat the other.',
      ],
      duelPhoto: {
        alt: 'Two chess players at a board with name signs in front of them and spectators behind. Black-and-white photo from 1960.',
        caption:
          "Bobby Fischer (left) against world champion Mikhail Tal at the Chess Olympiad in Leipzig in 1960, the year the US Chess Federation adopted Elo's system.",
      },
      recognized: {
        h3: 'Why is it so widely trusted?',
        body: [
          'The system is simple: one formula, and you can work out a match on a pocket calculator. Yet it takes into account who you play, it says in advance how a match is expected to go, and it corrects itself when a player gets better or worse.',
          'In chess the number has become the yardstick itself. The titles hang on it: the grandmaster title requires, among other things, a rating of 2500.',
        ],
      },
      today: {
        h3: 'Far beyond the chessboard',
        body: [
          "Today the same principle is used in tennis, soccer, basketball, pool, board games and esports. The men's world ranking in soccer has been based on ELO since 2018, and the women's ranking is too. In German table tennis, every active player has had a similar rating number since 2011.",
          'Online, this has become everyday life. Chess sites and many online games use versions of the system for matchmaking: you are paired with someone about as good as you.',
        ],
      },
      hallPhoto: {
        alt: 'A large hall with long rows of chess tables and several hundred players.',
        caption: "The Chess Olympiad in Samarkand in 2026. The international chess federation has used Elo's system since 1970.",
      },
      photoBy: 'Photo',
      cropped: 'cropped',
    },
    faq: {
      h2: 'Frequently asked questions',
      items: [
        {
          q: 'What is a good ELO rating?',
          a: 'It depends on the group. The number only means something compared with the others who play. If you are above the starting rating, you have taken more points than you have given away.',
        },
        {
          q: 'Can I lose points when I win?',
          a: 'No. A win never costs you points. Against a player rated far below you, the win may be worth just one point, or none when the change is rounded to whole points.',
        },
        {
          q: 'Does everyone need to play the same number of matches?',
          a: 'No. Points depend on who you play and how it goes, not on how many matches you have played. That is why ELO works well in groups where some play more often than others.',
        },
        {
          q: 'Is ELO the same as a league table?',
          a: 'No. A league table counts wins. ELO takes into account who you beat, so a win against the best player counts for far more than a win against the lowest rated.',
        },
      ],
    },
    app: {
      h2: 'Try it with your own group',
      body: 'The ELO Rankings app does all of this for you. Create a scoreboard, invite the players with a QR code, and log matches in a few taps. The scoreboard is in the cloud: when someone logs a match, the ranking updates live for everyone on the list.',
      pointsHeading: 'How the app calculates',
      points: [
        'Everyone starts at 1000. With Premium you can pick another number.',
        'You choose the K-factor per scoreboard: Slow, Normal or Fast.',
        'The change is rounded to whole points.',
        'You decide whether draws are allowed.',
        'Doubles use the average rating of each team.',
        'The calculator on this page works the same way.',
      ],
    },
    figures: {
      win: 'If you win',
      loss: 'If you lose',
      chance: 'Win chance',
      duel: {
        eyebrow: 'Try it yourself',
        prompt: 'Who wins? Tap one of them.',
        again: 'Keep tapping and watch the chances shift.',
        kLabel: 'K-factor 32',
        asExpected: 'As expected. Few points move.',
        upset: 'An upset. Many points move.',
        even: 'Evenly matched. About half the K-factor moves.',
        reset: 'Start over',
      },
      curve: {
        title: 'From rating difference to win chance',
        caption: 'The formula for the expected result, drawn. Drag the slider. Points are calculated with a K-factor of 32.',
        slider: 'Rating difference',
        above: 'You are rated {n} points above your opponent',
        below: 'You are rated {n} points below your opponent',
        equal: 'You are rated the same',
      },
      kChart: {
        title: 'The same ten matches, three K-factors',
        caption:
          'A player starts at 1000 and plays opponents rated 1000. Seven wins and three losses give three different curves: the higher the K, the bigger the swings.',
        axis: 'Match',
        start: 'Start',
      },
      doubles: {
        title: 'A doubles match, worked out',
        caption: 'The averages meet as if they were two players. Both players on a team get the same change to their own rating.',
        teamA: 'Team A',
        teamB: 'Team B',
        average: 'Average',
        aWins: 'Team A wins',
        bWins: 'Team B wins',
      },
      origin: [
        {
          year: '1960',
          text: 'The US Chess Federation adopts the system. It is soon seen as both fairer and more accurate than the old one.',
        },
        {
          year: '1970',
          text: 'The international chess federation follows. Until the mid-1980s, Elo works out the numbers himself.',
        },
        { year: 'Today', text: 'The number is used in sports and games all over the world, from chess and soccer to esports.' },
      ],
      ladder: {
        title: 'The yardstick in chess',
        caption: 'The rating requirements for the titles of the international chess federation, and the highest rating anyone has had.',
        top: 'Highest rating ever: Magnus Carlsen, in 2014 and 2019',
        gm: 'Grandmaster',
        im: 'International Master',
        fm: 'FIDE Master',
        cm: 'Candidate Master',
        note: 'Grandmaster and International Master also require strong tournament results.',
      },
    },
  },

  leaderboard: {
    meta: {
      title: 'Free ELO Leaderboard Maker in Your Browser',
      description:
        'Make a leaderboard in your browser. Add players, log matches and see the table calculated with ELO. The list stays on your device, with export and import.',
    },
    headline: { pre: 'Make your own', big: 'leaderboard', post: '' },
    lead: 'Add the players and log who won. The table is calculated with the same ELO formula as the app.',
    navName: 'Leaderboard',
    card: {
      title: 'Make a leaderboard in your browser',
      body: 'No account or download needed. Add players, log matches and see the table.',
    },
    fromCalculator: 'Want to keep a whole list? Make a leaderboard',
    ui: {
      loading: 'Loading the list…',
      unnamed: 'Untitled',
      emptyTitle: 'Start a list',
      emptyBody: 'Add at least two players, then log the first match. Everyone starts at 1000.',
      editHeading: 'Edit the list',
      settings: 'Settings',
      listName: 'List name',
      listNamePlaceholder: 'Table tennis at work',
      kFactor: 'K-factor',
      kNames: { 16: 'Slow', 32: 'Normal', 64: 'Fast' },
      kHint: 'Applies to matches you log from now on. Matches already logged keep their K-factor.',
      allowDraw: 'Allow draws',
      players: 'Players',
      playerCount: '{count} of {max}',
      addPlaceholder: 'Player name',
      add: 'Add',
      rename: 'Rename',
      save: 'Save',
      cancel: 'Cancel',
      remove: 'Remove',
      removeBlocked: 'Has matches and cannot be removed',
      errEmpty: 'Enter a name.',
      errTooLong: 'The name can be at most 30 characters.',
      errDuplicate: 'There is already a player with that name.',
      errFull: 'The list has room for 100 players.',
      newMatch: 'New match',
      registerMatch: 'Register match',
      playerA: 'Player A',
      playerB: 'Player B',
      choosePlayer: 'Choose player',
      result: 'Who won?',
      won: '{name} won',
      draw: 'Draw',
      confirmMatch: 'Register match',
      needTwoPlayers: 'Add at least two players to register a match.',
      pickTwo: 'Choose two players and who won, and you will see the change before you confirm.',
      matchesFull: 'The list has room for 2000 matches.',
      doublesNote: 'This page logs singles. Doubles are in the app.',
      standings: 'Table',
      colRank: 'No.',
      colPlayer: 'Player',
      colRating: 'Rating',
      colRecord: 'W-L',
      colRecordDraw: 'W-D-L',
      colLast: 'Last',
      history: 'Match history',
      historyShowing: 'Showing the latest {shown} of {total} matches.',
      beat: '{winner} beat {loser}',
      drew: '{a} and {b} drew',
      undo: 'Undo last match',
      noMatches: 'No matches yet.',
      data: 'Move or clear the list',
      dataHint: 'The export is a data file. Import it here, in the same or another browser, to get the list back.',
      exportFile: 'Export',
      importFile: 'Import',
      clear: 'Clear the list',
      clearConfirm: 'Delete all players and matches? This cannot be undone.',
      yesClear: 'Yes, clear the list',
      importConfirm: 'Replace your current list with "{name}" ({players} players, {matches} matches)?',
      yesReplace: 'Yes, replace',
      importErrors: {
        notJson: 'The file could not be read. Choose a file that was exported from here.',
        tooLarge: 'The file is too large to be a list from here.',
        wrongFormat: 'This is not a list that was exported from here.',
        wrongVersion: 'The file was made with a different version and cannot be read here.',
        tooMany: 'The file has more players or matches than the list has room for.',
        invalid: 'The file contains data that does not add up, and was not imported.',
      },
    },
    local: {
      h2: 'The list is only in your browser',
      body: 'Everything is stored on this device. Nothing is sent anywhere, and no one else can see the list. If you clear your browser data, it is gone. Export the list if you want to keep it or move it.',
    },
    app: {
      h2: 'In the app, the list is in the cloud',
      body: 'Here, the list is tied to one browser, and only you log matches. In ELO Rankings, the scoreboard is in the cloud. Everyone has it on their own phone, and when someone logs a match, the ranking updates live for all of them.',
      points: [
        'Everyone logs their own matches',
        'Invite players with a QR code or a link',
        'A chat for the list, and a notification when someone overtakes you',
        'Doubles, where each player has their own rating',
        'Join as many other scoreboards as you like',
      ],
    },
    faq: {
      h2: 'Frequently asked questions',
      items: [
        {
          q: 'Where is the list stored?',
          a: 'In your browser, on the device you are using now. It is not sent to us or to anyone else. That is why you will not see it on another device until you have exported and imported it.',
        },
        {
          q: 'Can I share the list with others?',
          a: 'You can export the list as a file and send it. The recipient imports the file here and gets a copy. The copies are not connected afterward. If several people are going to keep the same list, the app is the right tool.',
        },
        {
          q: 'Does it calculate the same way as the app?',
          a: 'Yes. The same formula, the same rounding and the same three K-factors. Everyone starts at 1000.',
        },
        {
          q: 'How is it different from the app?',
          a: 'Here there is one list, singles only, and only you log matches. In the app, the list is in the cloud: everyone has it on their own phone, and it updates live when someone logs a match. The app also has invitations, chat and doubles.',
        },
      ],
    },
  },

  sports: {
    labels: {
      stepsEyebrow: 'Three steps',
      faqHeading: 'Frequently asked questions',
      eloLinkTitle: 'How ELO rating works',
      eloLinkBody: 'Explanation, figures and calculator.',
      otherSports: 'Other sports',
      breadcrumbHome: 'Home',
    },
    pages: {
      'table-tennis': {
        meta: {
          title: 'Table Tennis Ranking App for Clubs and Offices',
          description:
            'Create an ELO ranking for table tennis at the club, at the office or among friends. Log matches in seconds, singles and doubles, and see who is best.',
        },
        headline: { pre: 'Rankings for', big: 'table tennis', post: '' },
        lead: 'ELO Rankings keeps track of who is best at the table. You play as usual and log the winner. The scoreboard is in the cloud, so the ranking updates live for everyone on the list.',
        why: {
          h2: 'Why ELO fits table tennis',
          items: [
            {
              title: 'Lots of short matches',
              body: 'Table tennis produces many results in one evening. ELO uses every one of them, so the ranking becomes accurate quickly.',
            },
            {
              title: 'Uneven attendance is fine',
              body: 'Some play every week, others once a month. Points depend on who you play, not on how often you show up.',
            },
            {
              title: 'It pays to challenge',
              body: 'Beating someone higher on the list is worth the most. That means more close matches and less talk about who is really the best.',
            },
          ],
        },
        steps: {
          h2: 'How to get started',
          items: [
            {
              title: 'Create a scoreboard',
              body: 'Pick table tennis and give the scoreboard a name. You can add the players yourself as guests, so they do not need an account.',
            },
            {
              title: 'Invite the players',
              body: 'Share a link or a QR code. You can also print a QR poster and hang it by the table.',
            },
            {
              title: 'Log matches',
              body: 'Pick the two players and tap the winner. The ranking updates right away, and everyone sees it on their phone.',
            },
          ],
        },
        sections: [
          {
            h2: 'At the club',
            body: [
              'An internal ranking ties club nights together. Players see who they should challenge, and new members quickly find their level.',
              'You decide who can log matches: all members, or only those who run the scoreboard. When the season ends, you announce the top three in the chat and start again.',
            ],
          },
          {
            h2: 'At the office',
            body: [
              'Hang the QR poster by the table, and colleagues join without anyone having to manage a list. A match at lunch takes five minutes, and logging it takes five seconds.',
              'Every scoreboard has its own chat, and you can get notified when someone overtakes you in the rankings.',
            ],
          },
          {
            h2: 'Singles and doubles',
            body: [
              'The app supports both singles and doubles on the same scoreboard. In doubles, it uses the average rating of each team, and both players on a team get the same change.',
              'Each player has an individual rating, so you can switch partners freely.',
            ],
          },
        ],
        faq: [
          {
            q: 'Does it cost anything?',
            a: 'The app is free to use, with no ads. You can log as many matches as you like, have one online scoreboard of your own and join as many others as you want. Premium is optional and adds an ELO graph and head-to-head stats, among other things.',
          },
          {
            q: 'Does everyone have to download the app?',
            a: 'No. Whoever runs the scoreboard can add players as guests and log their matches for them. Anyone who wants to can claim their spot later and keep their rating and history.',
          },
          {
            q: 'Does the app record sets and points?',
            a: 'No. You log who won the match. ELO only needs the result, and that is what makes logging so fast.',
          },
          {
            q: 'How many players can join?',
            a: 'A scoreboard has room for a whole club. Most groups have between eight and thirty players.',
          },
        ],
      },

      foosball: {
        meta: {
          title: 'Foosball Ranking App for Offices and Clubs',
          description:
            'Create an ELO ranking for foosball. Log singles and doubles matches in seconds, switch partners freely, and see who is best at the table.',
        },
        headline: { pre: 'Rankings for', big: 'foosball', post: '' },
        lead: 'Foosball is mostly played two against two, with new partners every time. ELO Rankings still gives every player an individual rating. The scoreboard is in the cloud, so the ranking updates live for everyone on the list.',
        why: {
          h2: 'Why ELO fits foosball',
          items: [
            {
              title: 'Doubles with individual ratings',
              body: 'The app uses the average rating of each team, and both players on a team get the same change. Switch partners as often as you like.',
            },
            {
              title: 'Fair across skill levels',
              body: 'Beat a stronger team and you gain many points. Beat a weaker one and you gain few. Picking easy matches does not pay.',
            },
            {
              title: 'Fast enough for a break',
              body: 'Pick the players and tap the winning team. It takes a few seconds, so it actually gets done.',
            },
          ],
        },
        steps: {
          h2: 'How to get started',
          items: [
            { title: 'Create a scoreboard', body: 'Pick foosball and turn on doubles. Add the players as guests, or invite them.' },
            { title: 'Hang up the QR code', body: 'Print the QR poster and hang it by the table, so new players can join right away.' },
            { title: 'Log matches', body: 'Pick the four players and tap the team that won. The ranking updates right away, and everyone sees it on their phone.' },
          ],
        },
        sections: [
          {
            h2: 'At the office',
            body: [
              'A ranking turns the table into more than a way to pass the time. The scoreboard chat is used to set up matches, and you can get notified when someone overtakes you.',
            ],
          },
        ],
        faq: [
          {
            q: 'Can we play both singles and doubles?',
            a: 'Yes. Both can be logged on the same scoreboard, and every match counts toward each player\'s own rating.',
          },
          {
            q: 'Does the app record goals?',
            a: 'No. You log which team won. ELO only needs the result.',
          },
          {
            q: 'Does it cost anything?',
            a: 'The app is free to use, with no ads. Premium is optional and adds an ELO graph and reports, among other things.',
          },
        ],
      },

      darts: {
        meta: {
          title: 'Darts Ranking App for Clubs and Pubs',
          description:
            'Create an ELO ranking for darts at the club, at the pub or at home. Log who won in seconds, and follow the ranking through the season.',
        },
        headline: { pre: 'Rankings for', big: 'darts', post: '' },
        lead: 'ELO Rankings gives your darts group a shared ranking in the cloud. You play as usual and log who won, and the ranking updates live for everyone on the list.',
        why: {
          h2: 'Why ELO fits darts',
          items: [
            {
              title: 'It matters who you beat',
              body: 'A win against the best player in the club is worth more than a win against a beginner. The ranking shows strength, not just the number of wins.',
            },
            {
              title: 'Handles uneven attendance',
              body: 'Not everyone is there every night. ELO works even when players have played different numbers of matches.',
            },
            {
              title: 'Works alongside your scorer',
              body: 'The app is not a darts scorer. Use the one you like for the match itself, and just log the winner in ELO Rankings.',
            },
          ],
        },
        steps: {
          h2: 'How to get started',
          items: [
            { title: 'Create a scoreboard', body: 'Pick darts and give the scoreboard a name. Add the players as guests, or invite them.' },
            { title: 'Invite the players', body: 'Share a link or a QR code, or hang the QR poster by the board.' },
            { title: 'Log matches', body: 'Pick the two players and tap the winner. The ranking updates right away, and everyone sees it on their phone.' },
          ],
        },
        sections: [
          {
            h2: 'Through the season',
            body: [
              'You can end the season whenever you like, announce the top three in the chat and start again. With Premium you can save a report first, as PDF, text or CSV.',
            ],
          },
        ],
        faq: [
          {
            q: 'Does the app keep score in 501 or cricket?',
            a: 'No. ELO Rankings records who won the match, not the throws.',
          },
          {
            q: 'Can we play doubles?',
            a: 'Yes. Doubles can be logged on the same scoreboard, and every player has an individual rating.',
          },
          {
            q: 'Does it cost anything?',
            a: 'The app is free to use, with no ads. Premium is optional.',
          },
        ],
      },

      pool: {
        meta: {
          title: 'Pool Ranking App: 8-Ball, 9-Ball and Snooker',
          description:
            'Create an ELO ranking for pool at the club, at the pub or at the office. Log who won in seconds, and see who is best at the table.',
        },
        headline: { pre: 'Rankings for', big: 'pool', post: '' },
        lead: 'ELO Rankings gives your pool group a shared ranking in the cloud, whether you play 8-ball, 9-ball or snooker. When someone logs a match, it updates live for everyone on the list.',
        why: {
          h2: 'Why ELO fits pool',
          items: [
            {
              title: 'It matters who you beat',
              body: 'A win against a highly rated player is worth a lot of points. A win against a low-rated one is worth few.',
            },
            {
              title: 'Works for every game type',
              body: 'ELO only needs a winner. You can keep one scoreboard per game type, or one shared scoreboard for everything.',
            },
            {
              title: 'Handles uneven attendance',
              body: 'Some play every week, others rarely. Points depend on the opponent, not on the number of matches.',
            },
          ],
        },
        steps: {
          h2: 'How to get started',
          items: [
            { title: 'Create a scoreboard', body: 'Pick pool or billiards and give the scoreboard a name. Add the players as guests, or invite them.' },
            { title: 'Invite the players', body: 'Share a link or a QR code, or hang the QR poster by the table.' },
            { title: 'Log matches', body: 'Pick the two players and tap the winner. The ranking updates right away, and everyone sees it on their phone.' },
          ],
        },
        sections: [
          {
            h2: 'At the pub and the club',
            body: [
              'Every scoreboard has its own chat, so it is easy to set up the next match. You can get notified when someone overtakes you in the rankings.',
            ],
          },
        ],
        faq: [
          {
            q: 'Can we play doubles?',
            a: 'Yes. Doubles can be logged on the same scoreboard, and every player has an individual rating.',
          },
          {
            q: 'Does the app record frames, racks or points?',
            a: 'No. You log who won the match. How many frames or racks make up a match is up to you.',
          },
          {
            q: 'Does it cost anything?',
            a: 'The app is free to use, with no ads. Premium is optional.',
          },
        ],
      },
    },
  },
}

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
      eloBody: 'A plain explanation with a worked example, the K-factor, and a calculator that matches the app.',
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
  },

  elo: {
    meta: {
      title: 'ELO Rating Explained, with Calculator',
      description:
        'What an ELO rating is, how points move after each match, what the K-factor does, and a calculator that uses the same formula as the ELO Rankings app.',
    },
    headline: { pre: 'ELO rating', big: 'explained', post: '' },
    lead: 'ELO is a system that ranks players by their match results. The winner takes points from the loser, and you gain more points the higher your opponent is rated.',
    toCalculator: 'Go to the calculator',
    how: {
      h2: 'How ELO works',
      body: [
        'Every player has a number, their rating. In ELO Rankings everyone starts at 1000. After each match, points move from the loser to the winner, so the total in the group stays the same.',
        'How many points move depends on how surprising the result was. When the favorite beats a lower-rated player, few points move. When the lower-rated player wins, many do.',
        'That is why it matters who you beat, not just how often you win. Someone who wins ten matches against beginners will not pass the player who beats the best.',
      ],
    },
    example: {
      h2: 'A worked example',
      intro:
        'Emma is rated 1100 and Lucas is rated 1000. They play with a K-factor of 32. From the ratings, ELO expects Emma to win about two matches out of three.',
      playerA: 'Emma',
      playerB: 'Lucas',
      colPlayer: 'Player',
      colBefore: 'Before the match',
      colChance: 'Win chance',
      ifAWins: (a) => `${a} wins`,
      ifBWins: (b) => `${b} wins`,
      ifDraw: 'Draw',
      outro:
        'The favorite gets little for doing what was expected. The underdog gets a lot for an upset. In a draw, a few points go to the lower-rated player.',
    },
    formula: {
      h2: 'The formula',
      intro: 'First the expected result is worked out from the rating difference. Then the rating is adjusted based on what actually happened.',
      expectedLabel: 'Expected result',
      expected: 'E = 1 / (1 + 10^((opponent rating − your rating) / 400))',
      newLabel: 'New rating',
      updated: 'new rating = old rating + K × (result − E)',
      legend: [
        'Result is 1 for a win, 0.5 for a draw and 0 for a loss.',
        'E is a number between 0 and 1. A value of 0.64 means you are expected to take 64 percent of the points.',
        'K is the K-factor. ELO Rankings rounds the change to whole points.',
        '400 is a fixed scale: a 400-point gap means the stronger player is expected to win about ten matches out of eleven.',
      ],
    },
    kFactor: {
      h2: 'What is the K-factor?',
      body: [
        'The K-factor decides how much a single match can move the rating. With a high K, ratings rise and fall quickly. With a low K, the ranking is steadier and takes more matches to change.',
        'In ELO Rankings you choose the K-factor per scoreboard, and you can change it later.',
      ],
      colName: 'Name in the app',
      colK: 'K',
      colEqual: 'Points for beating an equally rated player',
      colFits: 'Use it when',
      rows: [
        { name: 'Slow', k: 16, fits: 'the group plays a lot and the ranking should stay stable' },
        { name: 'Normal', k: 32, fits: 'you are not sure. This is the default' },
        { name: 'Fast', k: 64, fits: 'you play rarely, or want every match to be felt' },
      ],
    },
    more: [
      {
        h2: 'Starting rating',
        body: [
          'Every new player on a scoreboard starts at 1000. The number itself means nothing. What matters is the gap between players.',
          'A strong new player climbs quickly, because wins against higher-rated players are worth a lot of points. With Premium you can choose a different starting rating for the scoreboard, between 100 and 3000.',
        ],
      },
      {
        h2: 'Draws',
        body: [
          'A draw counts as half a win for both players. If they are rated the same, no points move. If one is rated higher, a few points go to the other.',
          'You decide whether the scoreboard allows draws. They rarely make sense in table tennis or darts, but they can in chess and foosball.',
        ],
      },
      {
        h2: 'Doubles',
        body: [
          'In doubles, the ratings on each team are averaged, and the two averages meet as if they were two players. Both players on a team gain or lose the same number of points.',
          'Each player keeps an individual rating in doubles too. You can switch partners from match to match and still get a ranking of individual players.',
        ],
      },
      {
        h2: 'Where does ELO come from?',
        body: [
          'The system was created for chess by the physics professor Arpad Elo. The US Chess Federation adopted it in 1960 and the international chess federation in 1970.',
          'Today the same principle is used in many sports and games, from table tennis to esports. The name comes from a person and is not an abbreviation, although it is often written in capital letters.',
        ],
      },
    ],
    calculator: {
      h2: 'ELO calculator',
      intro: 'Enter two ratings and pick a result. The calculator uses the same formula and rounding as the app.',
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
    faq: {
      h2: 'Frequently asked questions',
      items: [
        {
          q: 'What is a good ELO rating?',
          a: 'It depends on the group. A rating only means something compared with the others on the same scoreboard. If you are above the starting rating of 1000, you have won more than expected.',
        },
        {
          q: 'Can I lose points when I win?',
          a: 'No. A win never costs you points. Against a player rated far below you, the win may be worth 0 or 1 point.',
        },
        {
          q: 'Does everyone need to play the same number of matches?',
          a: 'No. Points depend on who you play and how it goes, not on how many matches you have played. That is why ELO works well in groups where some play more often than others.',
        },
        {
          q: 'Which K-factor should I choose?',
          a: 'Normal (32) suits most groups. Choose Fast (64) if you play rarely, and Slow (16) if you play a lot and want a steady ranking.',
        },
        {
          q: 'Does ELO work for doubles and teams?',
          a: 'Yes. ELO Rankings uses the average rating of each team, and both players on the team get the same change.',
        },
        {
          q: 'Is ELO the same as a league table?',
          a: 'No. A league table counts wins. ELO takes into account who you beat, so one win against the best player counts for more than several wins against the lowest rated.',
        },
      ],
    },
    cta: {
      h2: 'Try it with your own group',
      body: 'ELO Rankings does the math for you. Create a scoreboard, invite the players with a QR code, and log matches in a few taps.',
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
      beats: {
        title: 'It matters who you beat',
        caption:
          'You are rated 1000 and play with a K-factor of 32. The higher your opponent is rated, the more you gain for a win and the less you lose for a loss.',
        axis: "Opponent's rating",
      },
      curve: {
        title: 'From rating difference to win chance',
        caption: 'Drag the slider to see what the formula gives. Points are calculated with a K-factor of 32.',
        slider: 'Rating difference',
        above: 'You are rated {n} points above your opponent',
        below: 'You are rated {n} points below your opponent',
        equal: 'You are rated the same',
        tableCaption: 'Rules of thumb with a K-factor of 32',
        colDiff: 'Rating difference',
        colChance: "Favorite's win chance",
        colFavorite: 'Favorite wins',
        colUnderdog: 'Underdog wins',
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
        { year: '1960', text: 'The US Chess Federation adopts the system created by Arpad Elo.' },
        { year: '1970', text: 'The international chess federation follows.' },
        { year: 'Today', text: 'The same principle is used in sports and games, from table tennis to esports.' },
      ],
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
      h2: 'The app gives you the rest',
      body: 'Here, the list is tied to one browser, and only you log matches. In ELO Rankings, everyone has the list on their own phone.',
      points: [
        'Everyone logs their own matches, and the table updates for all',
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
          a: 'Here there is one list, singles only, and only you log matches. The app has invitations, chat, doubles and a list everyone sees on their own phone.',
        },
      ],
    },
  },

  sports: {
    labels: {
      stepsEyebrow: 'Three steps',
      faqHeading: 'Frequently asked questions',
      eloLinkTitle: 'How ELO rating works',
      eloLinkBody: 'Explanation, worked example and calculator.',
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
        lead: 'ELO Rankings keeps track of who is best at the table. You play as usual, log the winner, and the ranking updates right away.',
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
        lead: 'Foosball is mostly played two against two, with new partners every time. ELO Rankings still gives every player an individual rating.',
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
            { title: 'Log matches', body: 'Pick the four players and tap the team that won. The ranking updates right away.' },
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
        lead: 'ELO Rankings gives your darts group a ranking that updates after every match. You play as usual and log who won.',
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
            { title: 'Log matches', body: 'Pick the two players and tap the winner. The ranking updates right away.' },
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
        lead: 'ELO Rankings gives your pool group a ranking that updates after every match, whether you play 8-ball, 9-ball or snooker.',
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
            { title: 'Log matches', body: 'Pick the two players and tap the winner. The ranking updates right away.' },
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

// LAGET AV scripts/bygg_forsideinnhold.py. Ikke rediger for hånd.
// Tekstene er de godkjente butikktekstene (Butikkoppføringer/v5.0/Beskrivelser) og
// bildeoverskriftene (v3.0/mockup-captions.txt, v4.0/caption-parts.txt).
import type { LangCode } from '@/app/i18n/types'

export type Caption = { pre: string; big: string; post: string }
export type ShotName = 'rangering' | 'registrer' | 'statistikk' | 'chat' | 'oversikt' | 'inviter'
export type HomeContent = {
  subtitle: string
  shortDescription: string
  intro: string
  elo: string
  create: string
  chat: string
  guest: string
  free: string
  premium: string
  worksFor: string
  captions: Record<ShotName, Caption>
}

export const SHOT_ORDER: ShotName[] = ["rangering", "registrer", "statistikk", "chat", "oversikt", "inviter"]

// Bredde og høyde på public/shots/<språk>/<n>.webp
export const SHOT_SIZES: Record<LangCode, Record<ShotName, [number, number]>> = {"en": {"rangering": [720, 1204], "registrer": [720, 1164], "statistikk": [720, 1205], "chat": [720, 1164], "oversikt": [720, 1252], "inviter": [720, 1165]}, "nb": {"rangering": [720, 1201], "registrer": [720, 1169], "statistikk": [720, 1207], "chat": [720, 1164], "oversikt": [720, 1253], "inviter": [720, 1147]}, "de": {"rangering": [720, 1182], "registrer": [720, 1097], "statistikk": [720, 1205], "chat": [720, 1164], "oversikt": [720, 1221], "inviter": [720, 1093]}, "es": {"rangering": [720, 1191], "registrer": [720, 1154], "statistikk": [720, 1209], "chat": [720, 1164], "oversikt": [720, 1204], "inviter": [720, 1165]}, "fr": {"rangering": [720, 1164], "registrer": [720, 1167], "statistikk": [720, 1179], "chat": [720, 1092], "oversikt": [720, 1228], "inviter": [720, 1240]}, "it": {"rangering": [720, 1204], "registrer": [720, 1164], "statistikk": [720, 1227], "chat": [720, 1164], "oversikt": [720, 1224], "inviter": [720, 1165]}, "pt": {"rangering": [720, 1202], "registrer": [720, 1157], "statistikk": [720, 1212], "chat": [720, 1164], "oversikt": [720, 1204], "inviter": [720, 1164]}, "pl": {"rangering": [720, 1194], "registrer": [720, 1235], "statistikk": [720, 1200], "chat": [720, 1153], "oversikt": [720, 1179], "inviter": [720, 1189]}, "sq": {"rangering": [720, 1168], "registrer": [720, 1150], "statistikk": [720, 1220], "chat": [720, 1148], "oversikt": [720, 1276], "inviter": [720, 1189]}, "tr": {"rangering": [720, 1168], "registrer": [720, 1164], "statistikk": [720, 1179], "chat": [720, 1081], "oversikt": [720, 1227], "inviter": [720, 1113]}, "id": {"rangering": [720, 1210], "registrer": [720, 1206], "statistikk": [720, 1204], "chat": [720, 1164], "oversikt": [720, 1268], "inviter": [720, 1218]}, "vi": {"rangering": [720, 1172], "registrer": [720, 1088], "statistikk": [720, 1131], "chat": [720, 1130], "oversikt": [720, 1192], "inviter": [720, 1103]}, "ar": {"rangering": [720, 1247], "registrer": [720, 1175], "statistikk": [720, 1169], "chat": [720, 1080], "oversikt": [720, 1193], "inviter": [720, 1036]}, "ru": {"rangering": [720, 1204], "registrer": [720, 1203], "statistikk": [720, 1234], "chat": [720, 1155], "oversikt": [720, 1211], "inviter": [720, 1140]}, "uk": {"rangering": [720, 1366], "registrer": [720, 1171], "statistikk": [720, 1235], "chat": [720, 1155], "oversikt": [720, 1208], "inviter": [720, 1117]}, "ja": {"rangering": [720, 1205], "registrer": [720, 1179], "statistikk": [720, 1203], "chat": [720, 1168], "oversikt": [720, 1218], "inviter": [720, 1163]}, "ko": {"rangering": [720, 1202], "registrer": [720, 1160], "statistikk": [720, 1199], "chat": [720, 1160], "oversikt": [720, 1199], "inviter": [720, 1161]}}

export const HOME: Record<LangCode, HomeContent> = {
  "en": {
    "subtitle": "Settle the score",
    "shortDescription": "Settle the score. Track matches in table tennis, chess, darts and more.",
    "intro": "Who's best at table tennis at work? Who's the family chess champion? Who rules darts night? ELO Rankings gives you the answer.",
    "elo": "The ELO rating system, widely used in chess, takes your opponent's rating into account. Beat a higher-rated player and you gain more points. Lose to a lower-rated player and you lose more.",
    "create": "Create a scoreboard in seconds and invite players with a QR code or link. Log a match in a few taps: pick the players, tap the winner, done. Singles and doubles.",
    "chat": "Every scoreboard has its own chat, and you can get notified when someone overtakes you in the rankings.",
    "guest": "Get started with guest players, no account needed. Sign in whenever you want to sync across devices and invite others.",
    "free": "Free to use, with no ads. Log as many matches as you like. You can have one online scoreboard of your own and join as many others as you want. Match history shows the latest 25 matches.",
    "premium": "Premium is optional and gives you more: a graph of your ELO over time, head-to-head stats against every opponent, your full match history, private match notes, and reports in PDF, text or CSV. Create as many scoreboards as you like, with a custom banner image and starting ELO. Choose a monthly subscription with a 14-day free trial, or a one-time purchase.",
    "worksFor": "Works for table tennis, chess, darts, tennis, padel, badminton, pool, foosball, board games, and pretty much anything else you compete in.",
    "captions": {
      "rangering": {
        "pre": "Settle the",
        "big": "score",
        "post": ""
      },
      "registrer": {
        "pre": "Log matches in",
        "big": "one tap",
        "post": ""
      },
      "statistikk": {
        "pre": "Detailed",
        "big": "stats",
        "post": ""
      },
      "chat": {
        "pre": "",
        "big": "Chat",
        "post": "with your crew"
      },
      "oversikt": {
        "pre": "Create and share",
        "big": "leaderboards",
        "post": ""
      },
      "inviter": {
        "pre": "Invite in",
        "big": "seconds",
        "post": ""
      }
    }
  },
  "nb": {
    "subtitle": "Avgjør hvem som er best",
    "shortDescription": "Avgjør hvem som er best. Registrer kamper i bordtennis, sjakk, dart og mer.",
    "intro": "Hvem er best i bordtennis på jobben? Hvem er familiens sjakkmester? Hvem vinner dartkvelden i kompisgjengen? ELO Rankings gir deg svaret.",
    "elo": "ELO-systemet brukes offisielt i internasjonal sjakk og rangerer spillere rettferdig over tid. Slår du noen bedre enn deg, klatrer du mer. Taper du mot noen svakere, faller du mer.",
    "create": "Lag et scoreboard på sekunder, og del en QR-kode eller lenke så spillerne kommer rett inn. Registrer en kamp med noen få trykk: velg spillerne, trykk på vinneren, ferdig. Både singles og doubles.",
    "chat": "Hvert scoreboard har sin egen chat, og du kan få varsel når noen går forbi deg på lista.",
    "guest": "Kom i gang uten konto, med gjestespillere. Logg inn når du vil synkronisere på tvers av enheter og invitere andre.",
    "free": "Gratis å bruke, uten reklame. Registrer så mange kamper du vil. Du kan ha ett eget online scoreboard og bli med i så mange andre du vil. Kamphistorikken viser de 25 siste kampene.",
    "premium": "Premium er valgfritt og gir deg mer: ELO-utviklingen din som graf, statistikk mot hver motstander, hele kamphistorikken, private kampnotater og rapporter som PDF, tekst eller CSV. Du kan lage så mange scoreboards du vil, med eget bannerbilde og egen start-ELO. Velg månedsabonnement med 14 dagers gratis prøveperiode, eller et engangskjøp.",
    "worksFor": "Fungerer for bordtennis, sjakk, dart, tennis, padel, badminton, biljard, foosball, brettspill og egentlig alt annet dere konkurrerer i.",
    "captions": {
      "rangering": {
        "pre": "Avgjør hvem som er",
        "big": "best",
        "post": ""
      },
      "registrer": {
        "pre": "Registrer med",
        "big": "ett trykk",
        "post": ""
      },
      "statistikk": {
        "pre": "Detaljert",
        "big": "statistikk",
        "post": ""
      },
      "chat": {
        "pre": "",
        "big": "Chat",
        "post": "med gjengen"
      },
      "oversikt": {
        "pre": "Lag og del",
        "big": "rankinglister",
        "post": ""
      },
      "inviter": {
        "pre": "Inviter på",
        "big": "sekunder",
        "post": ""
      }
    }
  },
  "de": {
    "subtitle": "Klärt, wer gewinnt",
    "shortDescription": "ELO-Ranglisten für Tischtennis, Schach, Darts und mehr. Klärt, wer gewinnt",
    "intro": "Wer ist der Beste im Tischtennis bei der Arbeit? Der Schach-Champion der Familie? Wer gewinnt den Dartabend deiner Crew? ELO Rankings gibt dir die Antwort.",
    "elo": "Das ELO-System wird offiziell im internationalen Schach verwendet und stuft Spieler über die Zeit fair ein. Schlägst du jemanden, der besser ist als du, steigst du stärker. Verlierst du gegen jemanden, der schwächer ist, fällst du stärker.",
    "create": "Erstelle in Sekunden eine Tabelle und teile einen QR-Code oder Link, über den Spieler direkt beitreten. Trage ein Spiel mit wenigen Fingertipps ein: Spieler auswählen, auf den Gewinner tippen, fertig. Einzel und Doppel.",
    "chat": "Jede Tabelle hat ihren eigenen Chat, und du kannst dich benachrichtigen lassen, wenn dich jemand überholt.",
    "guest": "Starte direkt mit Gastspielern, ganz ohne Konto. Melde dich an, wenn du über mehrere Geräte synchronisieren und andere einladen möchtest.",
    "free": "Kostenlos nutzbar, ohne Werbung. Trage so viele Spiele ein, wie du willst. Du kannst eine eigene Online-Tabelle haben und beliebig vielen anderen beitreten. Die Spielhistorie zeigt die letzten 25 Spiele.",
    "premium": "Premium ist optional und bietet dir mehr: deinen ELO-Verlauf als Grafik, Statistik pro Gegner, die komplette Spielhistorie, private Spielnotizen und Berichte als PDF, Text oder CSV. Erstelle so viele Tabellen, wie du willst, jede mit eigenem Bannerbild und Start-ELO. Wähle das Monatsabo mit 14 Tagen kostenloser Testphase oder einen Einmalkauf.",
    "worksFor": "Funktioniert für Tischtennis, Schach, Darts, Tennis, Padel, Badminton, Billard, Kicker, Brettspiele und so ziemlich alles andere, wobei ihr gegeneinander spielt.",
    "captions": {
      "rangering": {
        "pre": "Klärt, wer",
        "big": "gewinnt",
        "post": ""
      },
      "registrer": {
        "pre": "Ergebnisse mit",
        "big": "einem Tipp",
        "post": "eintragen"
      },
      "statistikk": {
        "pre": "Detaillierte",
        "big": "Statistik",
        "post": ""
      },
      "chat": {
        "pre": "",
        "big": "Chatte",
        "post": "mit deiner Crew"
      },
      "oversikt": {
        "pre": "Erstelle und teile",
        "big": "Ranglisten",
        "post": ""
      },
      "inviter": {
        "pre": "In",
        "big": "Sekunden",
        "post": "einladen"
      }
    }
  },
  "es": {
    "subtitle": "Decide quién manda",
    "shortDescription": "Decide quién manda con rankings ELO de tenis de mesa, ajedrez, dardos y más",
    "intro": "¿Quién es el mejor en tenis de mesa en el trabajo? ¿El campeón de ajedrez de la familia? ¿Quién gana la noche de dardos con tus amigos? ELO Rankings te da la respuesta.",
    "elo": "El sistema ELO se usa oficialmente en el ajedrez internacional y clasifica a los jugadores de forma justa con el tiempo. Gánale a alguien mejor que tú y subirás más. Pierde contra alguien más débil y bajarás más.",
    "create": "Crea una clasificación en segundos y comparte un código QR o un enlace para que los jugadores entren directamente. Registra una partida en pocos toques: elige a los jugadores, toca al ganador y listo. En individual y en dobles.",
    "chat": "Cada clasificación tiene su propio chat, y puedes recibir un aviso cuando alguien te supere.",
    "guest": "Empieza con jugadores invitados, sin necesidad de cuenta. Inicia sesión cuando quieras sincronizar entre dispositivos e invitar a otros jugadores.",
    "free": "La app es gratis y sin anuncios. Registra partidas sin límite. Puedes tener una clasificación en línea propia y unirte a tantas otras como quieras. El historial de partidas muestra las últimas 25.",
    "premium": "Premium es opcional y te da más: la evolución de tu ELO en un gráfico, estadísticas por oponente, el historial completo de partidas, notas de partida privadas e informes en PDF, texto o CSV. Crea todas las clasificaciones que quieras y ponles su propio banner y ELO inicial. Elige la suscripción mensual con 14 días de prueba gratis, o un pago único.",
    "worksFor": "Funciona para tenis de mesa, ajedrez, dardos, tenis, pádel, bádminton, billar, fútbol de mesa, juegos de mesa y casi cualquier otra cosa en la que compitas.",
    "captions": {
      "rangering": {
        "pre": "Decide quién",
        "big": "manda",
        "post": ""
      },
      "registrer": {
        "pre": "Registra con",
        "big": "un toque",
        "post": ""
      },
      "statistikk": {
        "pre": "Estadísticas",
        "big": "detalladas",
        "post": ""
      },
      "chat": {
        "pre": "",
        "big": "Chatea",
        "post": "con tu gente"
      },
      "oversikt": {
        "pre": "Crea y comparte",
        "big": "rankings",
        "post": ""
      },
      "inviter": {
        "pre": "Invita en",
        "big": "segundos",
        "post": ""
      }
    }
  },
  "fr": {
    "subtitle": "Règle le débat",
    "shortDescription": "Règle le débat avec des classements ELO pour ping-pong, échecs et fléchettes",
    "intro": "Qui est le meilleur au tennis de table au boulot ? Le champion d'échecs de la famille ? Qui gagne la soirée fléchettes entre potes ? ELO Rankings te donne la réponse.",
    "elo": "Le système ELO est utilisé officiellement dans les compétitions internationales d'échecs et classe les joueurs de façon équitable sur la durée. Tu bats quelqu'un de mieux classé que toi ? Tu montes davantage. Tu perds contre quelqu'un de moins bien classé ? Tu descends davantage.",
    "create": "Crée un classement en quelques secondes, partage un QR code ou un lien, et les joueurs le rejoignent directement. Enregistre un match en quelques gestes : choisis les joueurs, appuie sur le gagnant, c'est fait. En simple comme en double.",
    "chat": "Chaque classement a son propre chat, et tu peux recevoir une notification quand quelqu'un te dépasse.",
    "guest": "Commence avec des joueurs invités, sans créer de compte. Connecte-toi quand tu veux synchroniser tes données entre appareils et inviter d'autres joueurs.",
    "free": "Utilisation gratuite, sans pub. Enregistre des matchs sans limite. Tu peux avoir un classement en ligne à toi et en rejoindre autant d'autres que tu veux. L'historique des matchs affiche les 25 derniers.",
    "premium": "Premium est facultatif et t'offre plus : l'évolution de ton ELO en graphique, les stats contre chaque adversaire, tout l'historique des matchs, des notes de match privées et des rapports en PDF, texte ou CSV. Crée autant de classements que tu veux, chacun avec sa propre bannière et son propre ELO de départ. Choisis l'abonnement mensuel avec 14 jours d'essai gratuit, ou un achat unique.",
    "worksFor": "Fonctionne pour le tennis de table, les échecs, les fléchettes, le tennis, le padel, le badminton, le billard, le baby-foot, les jeux de société et à peu près tout ce dans quoi vous vous affrontez.",
    "captions": {
      "rangering": {
        "pre": "Règle le",
        "big": "débat",
        "post": ""
      },
      "registrer": {
        "pre": "Enregistre en",
        "big": "un appui",
        "post": ""
      },
      "statistikk": {
        "pre": "Statistiques",
        "big": "détaillées",
        "post": ""
      },
      "chat": {
        "pre": "Le",
        "big": "chat",
        "post": "entre potes"
      },
      "oversikt": {
        "pre": "Crée et partage tes",
        "big": "classements",
        "post": ""
      },
      "inviter": {
        "pre": "Invite en",
        "big": "quelques secondes",
        "post": ""
      }
    }
  },
  "it": {
    "subtitle": "Chi comanda?",
    "shortDescription": "Scopri chi comanda con classifiche ELO per ping pong, biliardo e freccette",
    "intro": "Chi è il migliore a ping pong al lavoro? Il campione di scacchi della famiglia? Chi vince la serata di freccette tra amici? ELO Rankings ti dà la risposta.",
    "elo": "Il sistema ELO è usato ufficialmente negli scacchi internazionali e classifica i giocatori in modo equo nel tempo. Batti qualcuno più forte di te e sali di più. Perdi contro qualcuno meno forte e scendi di più.",
    "create": "Crea una classifica in pochi secondi e condividi un codice QR o un link, così i giocatori entrano direttamente. Registra una partita con pochi tocchi: scegli i giocatori, tocca il vincitore, fatto. Sia in singolo che in doppio.",
    "chat": "Ogni classifica ha la sua chat e puoi ricevere una notifica quando qualcuno ti supera.",
    "guest": "Inizia con giocatori ospiti, senza bisogno di un account. Accedi quando vuoi per sincronizzare su più dispositivi e invitare altri giocatori.",
    "free": "L'app è gratuita, senza pubblicità. Registra partite senza limiti. Puoi avere una classifica online tutta tua e unirti a quante altre vuoi. La cronologia delle partite mostra le ultime 25.",
    "premium": "Premium è facoltativo e ti dà di più: l'andamento del tuo ELO in un grafico, statistiche per avversario, la cronologia completa delle partite, note private sulle partite e report in PDF, testo o CSV. Crea classifiche senza limiti e dai a ognuna il suo banner e il suo ELO iniziale. Scegli l'abbonamento mensile con 14 giorni di prova gratuita, oppure un acquisto una tantum.",
    "worksFor": "Funziona per ping pong, scacchi, freccette, tennis, padel, badminton, biliardo, calcio balilla, giochi da tavolo e praticamente qualsiasi altra cosa in cui vi sfidate.",
    "captions": {
      "rangering": {
        "pre": "Chi",
        "big": "comanda",
        "post": "?"
      },
      "registrer": {
        "pre": "Registra con",
        "big": "un tocco",
        "post": ""
      },
      "statistikk": {
        "pre": "Statistiche",
        "big": "dettagliate",
        "post": ""
      },
      "chat": {
        "pre": "",
        "big": "Chatta",
        "post": "con la tua crew"
      },
      "oversikt": {
        "pre": "Crea e condividi",
        "big": "classifiche",
        "post": ""
      },
      "inviter": {
        "pre": "Invita in",
        "big": "secondi",
        "post": ""
      }
    }
  },
  "pt": {
    "subtitle": "Quem manda?",
    "shortDescription": "Crie rankings com ELO para pingue-pongue, xadrez, dardos e mais",
    "intro": "Quem é o melhor no pingue-pongue do trabalho? O campeão de xadrez da família? Quem ganha a noite de dardos com a galera? O ELO Rankings te dá a resposta.",
    "elo": "O sistema ELO é usado oficialmente no xadrez internacional e classifica jogadores de forma justa ao longo do tempo. Ganhe de alguém melhor que você e suba mais. Perca para alguém mais fraco e caia mais.",
    "create": "Crie um ranking em segundos e compartilhe um QR code ou link para os jogadores entrarem direto. Registre uma partida em poucos toques: escolha os jogadores, toque no vencedor, pronto. Vale para simples e duplas.",
    "chat": "Cada ranking tem seu próprio chat, e você pode receber uma notificação quando alguém te ultrapassar.",
    "guest": "Comece com jogadores convidados, sem precisar de conta. Faça login quando quiser sincronizar entre dispositivos e convidar outros jogadores.",
    "free": "Grátis para usar, sem anúncios. Registre partidas sem limite. Você pode ter um ranking online próprio e entrar em quantos outros quiser. O histórico de partidas mostra as últimas 25.",
    "premium": "O Premium é opcional e te dá mais: a evolução do seu ELO em gráfico, estatísticas por adversário, o histórico completo de partidas, notas de partida privadas e relatórios em PDF, texto ou CSV. Crie quantos rankings quiser e dê a cada um sua própria imagem de banner e seu próprio ELO inicial. Escolha a assinatura mensal, com 14 dias de teste grátis, ou uma compra única.",
    "worksFor": "Funciona para tênis de mesa, xadrez, dardos, tênis, padel, badminton, sinuca, pebolim, jogos de tabuleiro e praticamente qualquer outra coisa em que vocês compitam.",
    "captions": {
      "rangering": {
        "pre": "Quem",
        "big": "manda",
        "post": "?"
      },
      "registrer": {
        "pre": "Registre partidas com",
        "big": "um toque",
        "post": ""
      },
      "statistikk": {
        "pre": "Estatísticas",
        "big": "detalhadas",
        "post": ""
      },
      "chat": {
        "pre": "",
        "big": "Chat",
        "post": "com a galera"
      },
      "oversikt": {
        "pre": "Crie e compartilhe",
        "big": "rankings",
        "post": ""
      },
      "inviter": {
        "pre": "Convide em",
        "big": "segundos",
        "post": ""
      }
    }
  },
  "pl": {
    "subtitle": "Rozstrzygnij, kto lepszy",
    "shortDescription": "Ranking ELO dla ping-ponga, szachów i rzutek",
    "intro": "Kto jest najlepszy w ping-pongu w pracy? Rodzinny mistrz szachów? Kto wygrywa w rzutki, gdy spotyka się ekipa? ELO Rankings daje odpowiedź.",
    "elo": "System ELO jest oficjalnie używany w międzynarodowych szachach i z czasem sprawiedliwie ustala ranking graczy. Pokonasz kogoś lepszego od siebie i wskoczysz wyżej. Przegrasz ze słabszym i spadniesz niżej.",
    "create": "Stwórz ranking w kilka sekund i udostępnij kod QR lub link, a gracze od razu do niego trafią. Zarejestruj mecz kilkoma dotknięciami: wybierz graczy, dotknij zwycięzcy, gotowe. Zarówno singiel, jak i debel.",
    "chat": "Każdy ranking ma własny czat, a gdy ktoś cię wyprzedzi, możesz dostać powiadomienie.",
    "guest": "Zacznij z graczami-gośćmi, bez zakładania konta. Zaloguj się, kiedy chcesz synchronizować dane między urządzeniami i zapraszać innych.",
    "free": "Z aplikacji korzystasz za darmo i bez reklam. Rejestruj tyle meczów, ile chcesz. Możesz mieć jeden własny ranking online i dołączać do dowolnej liczby innych. W historii meczów widzisz ostatnie 25.",
    "premium": "Premium jest opcjonalne i daje ci więcej: zmiany twojego ELO na wykresie, statystyki meczów z przeciwnikami, pełną historię meczów, prywatne notatki z meczów i raporty jako PDF, tekst lub CSV. Stwórz tyle rankingów, ile chcesz, i ustaw w każdym własny baner oraz startowe ELO. Wybierz subskrypcję miesięczną z 14-dniowym bezpłatnym okresem próbnym albo jednorazowy zakup.",
    "worksFor": "Sprawdza się przy ping-pongu, szachach, rzutkach, tenisie, padlu, badmintonie, bilardzie, piłkarzykach, grach planszowych i właściwie wszystkim, w czym rywalizujecie.",
    "captions": {
      "rangering": {
        "pre": "Rozstrzygnij, kto",
        "big": "lepszy",
        "post": ""
      },
      "registrer": {
        "pre": "Zapisz wynik",
        "big": "jednym dotknięciem",
        "post": ""
      },
      "statistikk": {
        "pre": "Szczegółowe",
        "big": "statystyki",
        "post": ""
      },
      "chat": {
        "pre": "",
        "big": "Czatuj",
        "post": "z ekipą"
      },
      "oversikt": {
        "pre": "Twórz i udostępniaj",
        "big": "rankingi",
        "post": ""
      },
      "inviter": {
        "pre": "Zaproś w",
        "big": "kilka sekund",
        "post": ""
      }
    }
  },
  "sq": {
    "subtitle": "Kush është më i miri?",
    "shortDescription": "Kush është më i miri? Renditje ELO për ping pong, shah dhe shigjeta",
    "intro": "Kush është më i miri në ping pong në punë? Kampioni i shahut në familje? Kush e fiton mbrëmjen e shigjetave në shoqërinë tënde? ELO Rankings ta jep përgjigjen.",
    "elo": "Sistemi ELO përdoret zyrtarisht në shahun ndërkombëtar dhe i rendit lojtarët në mënyrë të drejtë me kalimin e kohës. Mund dikë më të fortë se ti dhe ngjitesh më shumë. Humb ndaj dikujt më të dobët dhe bie më shumë.",
    "create": "Krijo një renditje në pak sekonda. Ndaj një kod QR ose një link, dhe lojtarët hyjnë direkt në renditje. Regjistro një ndeshje me pak prekje: zgjidh lojtarët, prek fituesin, gati. Edhe Singles, edhe Doubles.",
    "chat": "Çdo renditje ka bisedën e vet, dhe mund të marrësh njoftim kur dikush të parakalon në renditje.",
    "guest": "Fillo me lojtarë mysafirë, pa nevojë për llogari. Hyr në llogari kur të duash të sinkronizosh mes pajisjeve dhe të ftosh lojtarë të tjerë.",
    "free": "Përdorimi është falas, pa reklama. Regjistro sa ndeshje të duash. Mund të krijosh një renditje online dhe të bashkohesh me sa të tjera të duash. Historiku i ndeshjeve tregon 25 të fundit.",
    "premium": "Premium është opsional dhe të jep më shumë: zhvillimin e ELO-s në grafik, statistika kundër çdo kundërshtari, gjithë historikun e ndeshjeve, shënime private për ndeshjet dhe raporte në PDF, tekst ose CSV. Mund të krijosh sa renditje të duash dhe t'i japësh secilës banerin e vet dhe një ELO fillestar sipas dëshirës. Zgjidh abonimin mujor me 14 ditë provë falas, ose një blerje të vetme.",
    "worksFor": "Funksionon për ping pong, shah, shigjeta, tenis, padel, badminton, bilardo, kalçeto, lojëra tavoline dhe pothuajse gjithçka ku garoni.",
    "captions": {
      "rangering": {
        "pre": "Kush është",
        "big": "më i miri",
        "post": "?"
      },
      "registrer": {
        "pre": "Regjistro rezultatin me",
        "big": "një prekje",
        "post": ""
      },
      "statistikk": {
        "pre": "Statistika",
        "big": "të detajuara",
        "post": ""
      },
      "chat": {
        "pre": "",
        "big": "Bisedo",
        "post": "me shoqërinë"
      },
      "oversikt": {
        "pre": "Krijo dhe ndaj",
        "big": "listat e renditjes",
        "post": ""
      },
      "inviter": {
        "pre": "Fto për",
        "big": "disa sekonda",
        "post": ""
      }
    }
  },
  "tr": {
    "subtitle": "Tartışmayı bitir",
    "shortDescription": "Masa tenisi, satranç ve dart için ELO sıralaması oluştur",
    "intro": "İş yerinde masa tenisinde en iyisi kim? Ailenin satranç şampiyonu? Arkadaşlarla dart gecesini kim kazanıyor? ELO Rankings sana cevabı verir.",
    "elo": "ELO sistemi uluslararası satrançta resmi olarak kullanılır ve oyuncuları zaman içinde adil şekilde sıralar. Senden daha iyi birini yenersen daha fazla yükselirsin. Daha zayıf birine kaybedersen daha fazla düşersin.",
    "create": "Saniyeler içinde bir sıralama oluştur. QR kodu veya bağlantıyı paylaş, oyuncular doğrudan sıralamaya girer. Bir maçı birkaç dokunuşla kaydet: oyuncuları seç, kazanana dokun, tamam. Hem tekler hem çiftler.",
    "chat": "Her sıralamanın kendi sohbeti var, biri seni sıralamada geçtiğinde de bildirim alabilirsin.",
    "guest": "Misafir oyuncularla başla, hesap gerekmez. Cihazlar arasında senkronize etmek ve başka oyuncuları davet etmek istediğinde giriş yap.",
    "free": "Kullanımı ücretsiz, reklam yok. İstediğin kadar maç kaydet. Bir çevrimiçi sıralamaya sahip olabilir, dilediğin kadar başka sıralamaya katılabilirsin. Maç geçmişi son 25 maçı gösterir.",
    "premium": "Premium isteğe bağlıdır ve sana daha fazlasını sunar: ELO gelişim grafiğin, her rakibe karşı istatistik, tüm maç geçmişi, sadece senin gördüğün maç notları ve PDF, metin veya CSV raporları. İstediğin kadar sıralama oluşturabilir, her birine kendi banner görselini ekleyebilir ve başlangıç ELO puanını belirleyebilirsin. Aylık aboneliği 14 gün ücretsiz deneyebilir ya da Premium'u tek seferlik ödemeyle satın alabilirsin.",
    "worksFor": "Masa tenisi, satranç, dart, tenis, padel, badminton, bilardo, langırt, kutu oyunları ve rekabet ettiğiniz neredeyse her şey için işe yarar.",
    "captions": {
      "rangering": {
        "pre": "Tartışmayı",
        "big": "bitir",
        "post": ""
      },
      "registrer": {
        "pre": "",
        "big": "Tek dokunuş",
        "post": "ile kaydet"
      },
      "statistikk": {
        "pre": "Detaylı",
        "big": "istatistik",
        "post": ""
      },
      "chat": {
        "pre": "Ekiple",
        "big": "sohbet",
        "post": "et"
      },
      "oversikt": {
        "pre": "",
        "big": "Sıralamalar",
        "post": "oluştur ve paylaş"
      },
      "inviter": {
        "pre": "",
        "big": "Saniyeler",
        "post": "içinde davet et"
      }
    }
  },
  "id": {
    "subtitle": "Buktikan siapa jagoannya",
    "shortDescription": "Ranking ELO untuk tenis meja, bulu tangkis, catur, dart, dan lainnya",
    "intro": "Siapa yang paling jago tenis meja di kantor? Jagoan catur di keluarga? Siapa yang menang kalau main dart bareng geng? ELO Rankings punya jawabannya.",
    "elo": "Sistem ELO digunakan secara resmi dalam catur internasional dan menentukan peringkat pemain secara adil dari waktu ke waktu. Kalahkan seseorang yang lebih kuat dari kamu, kamu naik lebih banyak. Kalah dari yang lebih lemah, kamu turun lebih banyak.",
    "create": "Buat papan peringkat dalam hitungan detik. Bagikan kode QR atau tautan, dan pemain langsung masuk. Catat pertandingan dengan beberapa ketukan: pilih pemain, ketuk pemenangnya, selesai. Tunggal maupun ganda.",
    "chat": "Setiap papan peringkat punya obrolan sendiri, dan kamu bisa dapat notifikasi saat ada yang menyalipmu.",
    "guest": "Langsung mulai dengan pemain tamu, tanpa perlu akun. Masuk kapan pun kamu ingin menyinkronkan data antarperangkat dan mengundang pemain lain.",
    "free": "Gratis dipakai, tanpa iklan. Catat pertandingan sepuasnya. Kamu bisa punya satu papan peringkat online sendiri dan bergabung ke papan peringkat lain sebanyak yang kamu mau. Riwayat pertandingan menampilkan 25 pertandingan terakhir.",
    "premium": "Premium itu opsional dan memberimu lebih banyak: grafik perkembangan ELO-mu, statistik per lawan, seluruh riwayat pertandingan, catatan pertandingan pribadi, dan laporan PDF, teks, atau CSV. Kamu bisa membuat papan peringkat sebanyak yang kamu mau, masing-masing dengan banner dan ELO awal sendiri. Pilih langganan bulanan dengan uji coba gratis 14 hari, atau sekali bayar.",
    "worksFor": "Cocok untuk tenis meja, catur, dart, tenis, padel, bulu tangkis, biliar, sepak bola meja, board game, dan hampir apa pun yang kalian adu.",
    "captions": {
      "rangering": {
        "pre": "Buktikan siapa",
        "big": "jagoannya",
        "post": ""
      },
      "registrer": {
        "pre": "Catat dengan",
        "big": "satu ketukan",
        "post": ""
      },
      "statistikk": {
        "pre": "Statistik",
        "big": "lengkap",
        "post": ""
      },
      "chat": {
        "pre": "",
        "big": "Ngobrol",
        "post": "bareng geng"
      },
      "oversikt": {
        "pre": "Buat dan bagikan",
        "big": "papan peringkat",
        "post": ""
      },
      "inviter": {
        "pre": "Undang dalam",
        "big": "hitungan detik",
        "post": ""
      }
    }
  },
  "vi": {
    "subtitle": "So tài xem ai hơn",
    "shortDescription": "Xếp hạng ELO cho bóng bàn, cầu lông, bida, cờ vua và phi tiêu",
    "intro": "Ai giỏi bóng bàn nhất ở chỗ làm? Nhà vô địch cờ vua của gia đình? Ai thắng đêm phi tiêu cùng hội bạn? ELO Rankings cho bạn câu trả lời.",
    "elo": "Hệ thống ELO được sử dụng chính thức trong cờ vua quốc tế và xếp hạng người chơi một cách công bằng theo thời gian. Thắng người mạnh hơn, bạn tăng hạng nhiều hơn. Thua người yếu hơn, bạn tụt hạng nhiều hơn.",
    "create": "Tạo bảng xếp hạng trong vài giây. Chia sẻ mã QR hoặc liên kết, người chơi vào ngay bảng xếp hạng. Ghi lại một trận chỉ với vài lần chạm: chọn người chơi, chạm vào người thắng, xong. Có cả 1v1 và 2v2.",
    "chat": "Mỗi bảng xếp hạng có cuộc trò chuyện riêng, và bạn có thể nhận thông báo khi có người vượt qua bạn.",
    "guest": "Bắt đầu ngay với người chơi khách, không cần tài khoản. Đăng nhập khi bạn muốn đồng bộ giữa các thiết bị và mời thêm người chơi.",
    "free": "Sử dụng miễn phí, không quảng cáo. Ghi lại trận đấu không giới hạn. Bạn có thể tạo một bảng xếp hạng trực tuyến của riêng mình và tham gia bao nhiêu bảng khác tùy thích. Lịch sử trận đấu hiển thị 25 trận gần nhất.",
    "premium": "Premium là tùy chọn và mang đến cho bạn nhiều hơn: biểu đồ diễn biến ELO, thống kê theo từng đối thủ, toàn bộ lịch sử trận đấu, ghi chú trận đấu riêng tư và báo cáo dạng PDF, văn bản hoặc CSV. Bạn có thể tạo bảng xếp hạng không giới hạn và đặt ảnh bìa riêng cùng ELO khởi đầu tự chọn cho từng bảng. Chọn gói tháng với 14 ngày dùng thử miễn phí, hoặc mua một lần.",
    "worksFor": "Phù hợp cho bóng bàn, cờ vua, phi tiêu, quần vợt, padel, cầu lông, bida, bi lắc, board game và gần như mọi thứ mà các bạn thi đấu.",
    "captions": {
      "rangering": {
        "pre": "So tài xem ai",
        "big": "hơn",
        "post": ""
      },
      "registrer": {
        "pre": "Ghi nhận chỉ với",
        "big": "một chạm",
        "post": ""
      },
      "statistikk": {
        "pre": "Thống kê",
        "big": "chi tiết",
        "post": ""
      },
      "chat": {
        "pre": "",
        "big": "Chat",
        "post": "với cả hội"
      },
      "oversikt": {
        "pre": "Tạo và chia sẻ",
        "big": "bảng xếp hạng",
        "post": ""
      },
      "inviter": {
        "pre": "Mời chơi trong",
        "big": "vài giây",
        "post": ""
      }
    }
  },
  "ar": {
    "subtitle": "احسمها",
    "shortDescription": "احسمها بتصنيفات ELO لتنس الطاولة، الشطرنج، الدارتس وأكثر",
    "intro": "من الأفضل في تنس الطاولة في العمل؟ بطل الشطرنج في العائلة؟ من يفوز في سهرة الدارتس مع أصحابك؟ ELO Rankings يعطيك الجواب.",
    "elo": "يُستخدم نظام ELO رسمياً في الشطرنج الدولي، ويرتّب اللاعبين بعدالة مع مرور الوقت. اهزم شخصاً أقوى منك، وستصعد أكثر. اخسر أمام شخص أضعف، وستهبط أكثر.",
    "create": "أنشئ لوحة ترتيب في ثوانٍ. شارك رمز QR أو رابطاً، وسيفتح اللاعبون لوحة الترتيب مباشرةً. سجّل مباراة ببضع ضغطات: اختر اللاعبين، اضغط على الفائز، وانتهى. سواء كانت المباراة فردية أو زوجية.",
    "chat": "لكل لوحة ترتيب دردشة خاصة، ويمكنك تلقّي إشعار عندما يتجاوزك أحد في الترتيب.",
    "guest": "ابدأ مع لاعبين ضيوف، دون الحاجة إلى حساب. سجّل الدخول متى أردت المزامنة بين الأجهزة ودعوة لاعبين آخرين.",
    "free": "استخدام التطبيق مجاني وبدون إعلانات. سجّل ما تشاء من المباريات. يمكنك إنشاء لوحة ترتيب متصلة واحدة خاصة بك، والانضمام إلى أي عدد من لوحات الآخرين. ويعرض سجل المباريات آخر 25 مباراة.",
    "premium": "أما Premium فهو اختياري ويمنحك المزيد: رسم بياني لتطور ELO، إحصائيات ضد كل خصم، سجل المباريات الكامل، ملاحظات خاصة عن مبارياتك، وتقارير بصيغة PDF أو نص أو CSV. يمكنك إنشاء ما تشاء من لوحات الترتيب، وإضافة لافتة بصورة تختارها وتحديد ELO الابتدائي لكل لوحة. اختر اشتراكاً شهرياً مع تجربة مجانية لمدة 14 يوماً، أو شراءً لمرة واحدة.",
    "worksFor": "يعمل مع تنس الطاولة، الشطرنج، الدارتس، التنس، البادل، الريشة الطائرة، البلياردو، بيبي فوت، الألعاب اللوحية، وأي شيء تقريباً تتنافسون فيه.",
    "captions": {
      "rangering": {
        "pre": "",
        "big": "احسمها",
        "post": ""
      },
      "registrer": {
        "pre": "سجّل",
        "big": "بنقرة واحدة",
        "post": ""
      },
      "statistikk": {
        "pre": "",
        "big": "إحصائيات",
        "post": "مفصّلة"
      },
      "chat": {
        "pre": "",
        "big": "دردش",
        "post": "مع الشلة"
      },
      "oversikt": {
        "pre": "أنشئ وشارك",
        "big": "قوائم الترتيب",
        "post": ""
      },
      "inviter": {
        "pre": "ادعُ في",
        "big": "ثوانٍ",
        "post": ""
      }
    }
  },
  "ru": {
    "subtitle": "Реши спор",
    "shortDescription": "ELO-рейтинг для шахмат, пинг-понга, дартса и других игр",
    "intro": "Кто лучший в настольном теннисе на работе? Семейный чемпион по шахматам? Кто выигрывает в дартс, когда собираются друзья? ELO Rankings даёт ответ.",
    "elo": "Систему ELO официально используют в международных шахматах. Она справедливо выстраивает рейтинг игроков на дистанции. Обыграешь того, кто сильнее тебя, и поднимешься выше. Проиграешь тому, кто слабее, и опустишься ниже.",
    "create": "Создай рейтинг за секунды, поделись QR-кодом или ссылкой, и игроки сразу окажутся в нём. Запиши результат матча в пару нажатий: выбери игроков, нажми на победителя, готово. И одиночные, и парные матчи.",
    "chat": "У каждого рейтинга свой чат, и ты можешь получать уведомления, когда кто-то тебя обходит.",
    "guest": "Начни с гостевыми игроками, аккаунт не нужен. Войди в аккаунт, когда захочешь синхронизировать данные между устройствами и приглашать других.",
    "free": "Пользоваться приложением можно бесплатно и без рекламы. Записывай сколько угодно матчей. У тебя может быть один свой онлайн-рейтинг, а присоединяться к другим можно без ограничений. В истории матчей видны последние 25.",
    "premium": "Premium подключается по желанию и даёт больше: динамику твоего ELO на графике, статистику по соперникам, всю историю матчей, личные заметки к матчам и отчёты (PDF, текст или CSV). Создавай сколько угодно рейтингов, каждый со своим баннером и стартовым ELO. Выбери месячную подписку с бесплатным пробным периодом на 14 дней или разовую покупку.",
    "worksFor": "Подходит для настольного тенниса, шахмат, дартса, тенниса, падела, бадминтона, бильярда, настольного футбола, настольных игр и почти всего, где можно соревноваться.",
    "captions": {
      "rangering": {
        "pre": "Реши",
        "big": "спор",
        "post": ""
      },
      "registrer": {
        "pre": "Записывай в",
        "big": "одно касание",
        "post": ""
      },
      "statistikk": {
        "pre": "Подробная",
        "big": "статистика",
        "post": ""
      },
      "chat": {
        "pre": "",
        "big": "Чат",
        "post": "с друзьями"
      },
      "oversikt": {
        "pre": "Создавай и делись",
        "big": "рейтингами",
        "post": ""
      },
      "inviter": {
        "pre": "Приглашай за",
        "big": "секунды",
        "post": ""
      }
    }
  },
  "uk": {
    "subtitle": "З'ясуй, хто кращий",
    "shortDescription": "ELO-рейтинги для настільного тенісу, шахів, дартсу та інших ігор",
    "intro": "Хто найкращий у настільному тенісі на роботі? Сімейний чемпіон із шахів? Хто виграє в дартс, коли збираються друзі? ELO Rankings дає відповідь.",
    "elo": "Систему ELO офіційно використовують у міжнародних шахах. Вона з часом справедливо визначає рейтинг гравців. Переможеш сильнішого за себе, і піднімешся вище. Програєш слабшому, і опустишся нижче.",
    "create": "Створи рейтинг за секунди, поділись QR-кодом або посиланням, і гравці одразу потрапляють у нього. Запиши результат матчу в кілька натискань: обери гравців, натисни на переможця, готово. Є матчі 1 на 1 і 2 на 2.",
    "chat": "У кожного рейтингу свій чат, і ти можеш отримувати сповіщення, коли хтось тебе обходить.",
    "guest": "Почни з гостьовими гравцями, акаунт не потрібен. Увійди в акаунт, коли захочеш синхронізувати дані між пристроями та запрошувати інших.",
    "free": "Користуватися застосунком можна безкоштовно й без реклами. Записуй скільки завгодно матчів. Можна мати один власний онлайн-рейтинг і без обмежень приєднуватися до інших. В історії матчів видно останні 25.",
    "premium": "Premium підключається за бажанням і дає більше: розвиток твого ELO на графіку, статистику за суперниками, усю історію матчів, приватні нотатки до матчів і звіти (PDF, текст або CSV). Створюй скільки завгодно рейтингів, кожен із власним банером і стартовим ELO. Обери місячну підписку з безкоштовним пробним періодом на 14 днів або одноразову покупку.",
    "worksFor": "Підходить для настільного тенісу, шахів, дартсу, тенісу, паделу, бадмінтону, більярду, настільного футболу, настільних ігор і майже всього, у чому можна змагатися.",
    "captions": {
      "rangering": {
        "pre": "З'ясуй, хто",
        "big": "кращий",
        "post": ""
      },
      "registrer": {
        "pre": "Реєструй у",
        "big": "один дотик",
        "post": ""
      },
      "statistikk": {
        "pre": "Детальна",
        "big": "статистика",
        "post": ""
      },
      "chat": {
        "pre": "",
        "big": "Чат",
        "post": "з друзями"
      },
      "oversikt": {
        "pre": "Створюй та ділись",
        "big": "рейтингами",
        "post": ""
      },
      "inviter": {
        "pre": "Запрошуй за",
        "big": "секунди",
        "post": ""
      }
    }
  },
  "ja": {
    "subtitle": "決着をつけよう",
    "shortDescription": "卓球やダーツの勝負をELOでランキング。誰が一番か決着をつけよう",
    "intro": "職場で卓球が一番強いのは誰？家族のチェス王者は？仲間とダーツをする夜、勝つのは誰？ELO Rankingsが答えを出す。",
    "elo": "ELOは国際チェスでも公式に使われている、プレイヤーを長い目で公平にランク付けする仕組み。自分より強い相手に勝てば、大きく上がる。自分より弱い相手に負ければ、大きく下がる。",
    "create": "数秒でランキングを作成。QRコードやリンクを共有すれば、プレイヤーはそのままランキングに入れる。数タップで試合を記録。プレイヤーを選んで、勝者をタップして完了。シングルスにもダブルスにも対応。",
    "chat": "ランキングごとにチャットがあり、誰かに追い抜かれたときは通知を受け取れる。",
    "guest": "アカウントなしでも、ゲストプレイヤーですぐに始められる。必要になったらログインして、複数の端末で同期したり、他のプレイヤーを招待したりできる。",
    "free": "無料で使えて、広告なし。試合は好きなだけ記録できる。オンラインのランキングを1つ作成でき、他の人のランキングにはいくつでも参加できる。試合履歴には直近25試合が表示される。",
    "premium": "Premiumは使いたい人だけのオプションで、できることが増える。ELOの推移グラフ、対戦相手ごとの統計、すべての試合履歴、非公開の試合メモ、PDF・テキスト・CSVのレポートが使える。ランキングは好きなだけ作成でき、それぞれにバナー画像と初期ELOも設定できる。14日間無料で試せる月額プランか、買い切りから選べる。",
    "worksFor": "卓球、チェス、ダーツ、テニス、パデル、バドミントン、ビリヤード、テーブルサッカー、ボードゲーム、そして競えるものならほぼ何でも使える。",
    "captions": {
      "rangering": {
        "pre": "",
        "big": "決着",
        "post": "をつけよう"
      },
      "registrer": {
        "pre": "",
        "big": "ワンタップ",
        "post": "で記録"
      },
      "statistikk": {
        "pre": "詳しい",
        "big": "統計",
        "post": ""
      },
      "chat": {
        "pre": "仲間と",
        "big": "チャット",
        "post": ""
      },
      "oversikt": {
        "pre": "",
        "big": "ランキング",
        "post": "を作って共有"
      },
      "inviter": {
        "pre": "",
        "big": "数秒で",
        "post": "招待"
      }
    }
  },
  "ko": {
    "subtitle": "승부를 가려 보자",
    "shortDescription": "탁구, 당구, 다트까지. ELO 랭킹으로 누가 최고인지 가려보세요",
    "intro": "회사 탁구 최강자는 누구? 가족 체스 챔피언은? 친구들과 다트 하는 밤, 승자는 누구? ELO Rankings가 답을 알려줘요.",
    "elo": "ELO는 국제 체스에서도 공식적으로 쓰이는 시스템이고, 시간이 지나도 플레이어의 순위를 공정하게 매겨요. 나보다 강한 상대를 이기면 더 많이 올라가고, 나보다 약한 상대에게 지면 더 많이 떨어져요.",
    "create": "몇 초 만에 랭킹을 만들어요. QR 코드나 링크를 공유하면 플레이어가 바로 랭킹에 들어와요. 탭 몇 번으로 경기를 기록해요. 플레이어를 고르고, 승자를 탭하면 끝. 1대1도, 2대2도 기록할 수 있어요.",
    "chat": "랭킹마다 전용 채팅이 있고, 누군가 나를 앞지르면 알림을 받을 수 있어요.",
    "guest": "계정 없이 게스트 플레이어로 바로 시작할 수 있어요. 원할 때 로그인해서 여러 기기에서 동기화하고 다른 플레이어를 초대할 수 있어요.",
    "free": "무료로 쓸 수 있고 광고도 없어요. 경기는 원하는 만큼 기록할 수 있어요. 내 온라인 랭킹을 1개 만들 수 있고, 다른 사람의 랭킹에는 몇 개든 참가할 수 있어요. 경기 기록에는 최근 25경기가 표시돼요.",
    "premium": "Premium은 선택 사항이고, 더 많은 기능을 쓸 수 있어요. 내 ELO 변화 그래프, 상대별 통계, 전체 경기 기록, 비공개 경기 메모, PDF·텍스트·CSV 보고서가 포함돼요. 랭킹을 원하는 만큼 만들고, 랭킹마다 우리만의 배너 이미지와 시작 ELO를 설정할 수 있어요. 14일 무료 체험으로 시작하는 월간 구독이나, 한 번만 결제하는 평생 이용권 중에서 고를 수 있어요.",
    "worksFor": "탁구, 체스, 다트, 테니스, 파델, 배드민턴, 당구, 테이블 축구, 보드게임, 그리고 서로 겨루는 거의 모든 것에 쓸 수 있어요.",
    "captions": {
      "rangering": {
        "pre": "",
        "big": "승부",
        "post": "를 가려 보자"
      },
      "registrer": {
        "pre": "",
        "big": "한 번의 탭",
        "post": "으로 기록"
      },
      "statistikk": {
        "pre": "자세한",
        "big": "통계",
        "post": ""
      },
      "chat": {
        "pre": "친구들과",
        "big": "채팅하기",
        "post": ""
      },
      "oversikt": {
        "pre": "",
        "big": "랭킹",
        "post": "만들고 공유하기"
      },
      "inviter": {
        "pre": "",
        "big": "몇 초",
        "post": "만에 초대"
      }
    }
  }
}

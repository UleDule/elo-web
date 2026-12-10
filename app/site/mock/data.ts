// Det som står i de tegnede app-skjermene: spillerne, ratingene og tekstene.
//
// Tekstene er appens egne (lib/l10n/app_<språk>.arb i app-repoet), så knappene heter
// det samme her som i appen. De hentes av scripts/bygg-appstrenger.mjs og ligger i
// strings.generated.ts. Spillerne er demospillerne fra butikkbildene
// (lib/core/demo_content.dart), med ulik besetning på hver idrettsside.
import type { SportSlug } from '@/app/site/config'
import { APP_TEXT, type AppText } from './strings.generated.ts'

/** Språkene de tegnede skjermene finnes på: dem som har innholdssider */
export type MockLang = keyof typeof APP_TEXT

export type DemoPlayer = { name: string; photo: string; elo: number }

function cast(names: string[], ratings: number[]): DemoPlayer[] {
  return names.map((name, i) => ({ name, photo: `/demo/${name.toLowerCase()}.webp`, elo: ratings[i] }))
}

// De fire øverste ligger tett. Scoreboardet i toppen av siden viser kamper der nummer 4
// slår nummer 3, så nummer 2 og til slutt nummer 1 (se SportBoard.tsx). Ratingene er
// valgt slik at hver seier flytter vinneren nøyaktig én plass opp, og slik at alle står
// på plassen og ratingen de startet med når alle fire har klatret én gang (tolv kamper).
// scripts/klatring-kontroll.mjs regner det etter. Endres ratingene, kjøres den på nytt.
export const SPORT_CAST: Record<SportSlug, DemoPlayer[]> = {
  'table-tennis': cast(
    ['Chen', 'Lucas', 'Emma', 'Oliver', 'Sofia', 'Erik', 'Maria', 'David', 'Lisa'],
    [1252, 1238, 1217, 1204, 1128, 1062, 1010, 968, 921],
  ),
  foosball: cast(
    ['David', 'Maria', 'Frank', 'Lisa', 'James', 'Aaliyah', 'Chen', 'Oliver', 'Emma'],
    [1240, 1224, 1206, 1187, 1110, 1051, 1003, 955, 903],
  ),
  darts: cast(
    ['Erik', 'Aaliyah', 'Oliver', 'Frank', 'Maria', 'Chen', 'Lucas', 'Sofia', 'James'],
    [1294, 1281, 1259, 1243, 1151, 1077, 1024, 980, 934],
  ),
  pool: cast(
    ['Sofia', 'James', 'Lisa', 'David', 'Lucas', 'Emma', 'Frank', 'Aaliyah', 'Erik'],
    [1255, 1237, 1222, 1199, 1119, 1058, 1006, 962, 915],
  ),
}

/** Utsnittet av banneret som vises i toppen av scoreboardet (object-position) */
export const BANNER_FOCUS: Record<SportSlug, string> = {
  'table-tennis': '50% 62%',
  foosball: '50% 52%',
  darts: '50% 44%',
  pool: '50% 58%',
}

/**
 * Forstørring av banneret i telefonen, for idretter der motivet ellers havner bak
 * kamerahullet. origin er punktet i bildet som står i ro (transform-origin).
 */
export const BANNER_ZOOM: Partial<Record<SportSlug, { scale: number; origin: string }>> = {
  'table-tennis': { scale: 1.3, origin: '3% 28%' },
}

export type AppStrings = AppText & {
  /** Navnet på scoreboardet i eksempelet */
  listName: Record<SportSlug, string>
}

// Navnene på eksempel-scoreboardene. De er ikke fra appen: de er funnet på for hvert
// språk, slik en gjeng på jobben eller i klubben kunne kalt lista si.
const LIST_NAMES: Record<MockLang, Record<SportSlug, string>> = {
  nb: { 'table-tennis': 'Lunsjligaen', foosball: 'Kontorcupen', darts: 'Torsdagsdart', pool: 'Biljardgjengen' },
  en: { 'table-tennis': 'Lunch League', foosball: 'Office Cup', darts: 'Thursday Darts', pool: 'Pool Night' },
  de: { 'table-tennis': 'Mittagsliga', foosball: 'Büro-Cup', darts: 'Donnerstags-Darts', pool: 'Billardrunde' },
  fr: { 'table-tennis': 'Ligue du midi', foosball: 'Coupe du bureau', darts: 'Fléchettes du jeudi', pool: 'Soirée billard' },
  es: { 'table-tennis': 'Liga del almuerzo', foosball: 'Copa de la oficina', darts: 'Jueves de dardos', pool: 'Los del billar' },
  pt: { 'table-tennis': 'Liga do Almoço', foosball: 'Copa da Firma', darts: 'Quinta dos Dardos', pool: 'Galera da Sinuca' },
  sq: { 'table-tennis': 'Liga e drekës', foosball: 'Kupa e zyrës', darts: 'Pikado të enjteve', pool: 'Shokët e bilardos' },
  it: { 'table-tennis': 'Lega pausa pranzo', foosball: "Coppa dell'ufficio", darts: 'Giovedì freccette', pool: 'Amici del biliardo' },
  pl: { 'table-tennis': 'Liga lunchowa', foosball: 'Puchar biura', darts: 'Czwartkowy dart', pool: 'Ekipa od bilarda' },
  tr: { 'table-tennis': 'Öğle Arası Ligi', foosball: 'Ofis Kupası', darts: 'Perşembe Dartı', pool: 'Bilardo Tayfası' },
  id: { 'table-tennis': 'Liga Makan Siang', foosball: 'Piala Kantor', darts: 'Dart Kamis Malam', pool: 'Geng Biliar' },
  vi: { 'table-tennis': 'Giải nghỉ trưa', foosball: 'Cúp văn phòng', darts: 'Phi tiêu thứ Năm', pool: 'Hội mê bida' },
  ru: { 'table-tennis': 'Обеденная лига', foosball: 'Кубок офиса', darts: 'Дартс по четвергам', pool: 'Бильярд с друзьями' },
  uk: { 'table-tennis': 'Обідня ліга', foosball: 'Офісний кубок', darts: 'Дартс щочетверга', pool: 'Більярдний клуб' },
  ar: { 'table-tennis': 'دوري الغداء', foosball: 'كأس المكتب', darts: 'دارتس الخميس', pool: 'شلة البلياردو' },
  ja: { 'table-tennis': '昼休みリーグ', foosball: 'オフィスカップ', darts: '木曜ダーツ', pool: 'ビリヤード仲間' },
  ko: { 'table-tennis': '점심 탁구 리그', foosball: '오피스 컵', darts: '목요 다트', pool: '당구 모임' },
}

/** Appens tekster for et språk, med navnet på eksempel-scoreboardet. Ukjente språk får engelsk. */
export function appStrings(lang: string): AppStrings {
  const code = (lang in APP_TEXT ? lang : 'en') as MockLang
  return { ...APP_TEXT[code], listName: LIST_NAMES[code] }
}

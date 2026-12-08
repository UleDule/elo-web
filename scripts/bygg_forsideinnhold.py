"""Lager forsidens tekst og bilder for alle språk fra de GODKJENTE butikkressursene.

Kilder (mappa Butikkoppføringer, utenfor dette repoet):
  v5.0/Beskrivelser/<språk>.txt        godkjente butikktekster (undertittel, kort beskrivelse,
                                        full beskrivelse i åtte avsnitt)
  v3.0/mockup-captions.txt og
  v4.0/caption-parts.txt                godkjente bildeoverskrifter (**ord** settes stort)
  v5.0.2/<språk>/iOS/6.7/0N-*.png       ferdige butikkbilder (overskrift + telefon)

Skriver:
  app/site/content/home.generated.ts   tekstene per språk
  public/shots/<språk>/<n>.webp        telefonen fra hvert butikkbilde, uten overskriften
                                        (overskriften settes som ekte tekst på nettsiden)

Bruk:  python scripts/bygg_forsideinnhold.py "C:/.../Butikkoppføringer" [--bare-tekst] [språk,språk]
Kjør på nytt når butikktekstene eller butikkbildene endres. Ingen tekst skrives her:
alt hentes fra filene over, så nettsiden og butikkene sier det samme.
"""
import json
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image

sys.stdout.reconfigure(encoding="utf-8")
REPO = Path(__file__).resolve().parents[1]
ROT = Path(sys.argv[1])
BARE_TEKST = "--bare-tekst" in sys.argv
VALGTE = [s for a in sys.argv[2:] if not a.startswith("--") for s in a.split(",")]

# Mappenavn i Butikkoppføringer -> språkkode på nettsiden (app/i18n/types.ts)
SPRAK = {"en": "en", "no": "nb", "de": "de", "es": "es", "fr": "fr", "it": "it", "pt": "pt", "pl": "pl",
         "sq": "sq", "tr": "tr", "id": "id", "vi": "vi", "ar": "ar", "ru": "ru", "uk": "uk", "ja": "ja", "ko": "ko"}
# Butikkbildene i rekkefølgen de står i butikken, og hvor overskriften står i bildet
BILDER = [("01-rangering", "rangering", "topp"), ("02-registrer", "registrer", "bunn"),
          ("03-statistikk", "statistikk", "topp"), ("04-chat", "chat", "bunn"),
          ("05-oversikt", "oversikt", "topp"), ("06-inviter", "inviter", "bunn")]
NUMMER = {1: "rangering", 2: "registrer", 3: "inviter", 4: "statistikk", 5: "oversikt"}
AVSNITT = ["intro", "elo", "create", "chat", "guest", "free", "premium", "worksFor"]
BREDDE = 720  # bredden på bildene som lagres


def les_butikktekst(mappe):
    tekst = (ROT / "v5.0" / "Beskrivelser" / f"{mappe}.txt").read_text(encoding="utf-8")
    deler = {}
    for m in re.finditer(r"^### ([^\n(]+?)\s*(?:\([^\n]*\))?\n(.*?)(?=^### |\Z)", tekst, re.S | re.M):
        deler[m.group(1).strip()] = m.group(2).strip()
    avsnitt = [a.strip() for a in re.split(r"\n\s*\n", deler["FULL BESKRIVELSE"]) if a.strip()]
    if len(avsnitt) != len(AVSNITT):
        sys.exit(f"{mappe}: ventet {len(AVSNITT)} avsnitt i full beskrivelse, fant {len(avsnitt)}")
    return {
        "subtitle": deler["UNDERTITTEL"],
        "shortDescription": deler["KORT BESKRIVELSE"],
        **dict(zip(AVSNITT, avsnitt)),
    }


def les_overskrifter():
    t, sprak = {}, None
    for linje in (ROT / "v3.0" / "mockup-captions.txt").read_text(encoding="utf-8").splitlines():
        m = re.match(r"^([a-z]{2}) \W ", linje)
        if m:
            sprak = m.group(1)
            t[sprak] = {}
            continue
        m = re.match(r"^(\d): (.+)$", linje)
        if m and sprak:
            t[sprak][NUMMER[int(m.group(1))]] = m.group(2).strip()
    for linje in (ROT / "v4.0" / "caption-parts.txt").read_text(encoding="utf-8").splitlines():
        d = linje.split("|")
        if len(d) == 5:
            t.setdefault("no" if d[0] == "nb" else d[0], {})["chat"] = f"{d[1]}**{d[2]}**{d[3]}"
    return t


def del_overskrift(tekst):
    m = re.match(r"^(.*?)\*\*(.+?)\*\*(.*)$", tekst)
    if not m:
        return {"pre": "", "big": tekst.strip(), "post": ""}
    return {"pre": m.group(1).strip(), "big": m.group(2).strip(), "post": m.group(3).strip()}


def telefonutsnitt(fil, plass):
    """Butikkbildet uten overskriften. Overskriften står midt i bildet over eller under
    telefonen, med et tomt felt mellom. Feltet finnes ved å telle lyse piksler i den
    midtre halvdelen av hver rad (bakgrunnen er mørk der, lyset ligger langs kantene)."""
    im = Image.open(fil).convert("RGB")
    a = np.asarray(im)
    h, w, _ = a.shape
    midt = a[:, w // 4: 3 * w // 4].max(axis=2)
    lys = (midt > 200).sum(axis=1)  # overskriften: hvite og sterkt fargede bokstaver
    noe = (midt > 90).sum(axis=1)   # telefonen: ramme og skjerm
    TOMT = 90  # tomme rader som skiller overskrift og telefon (linjene i overskriften står tettere)

    def felt(start, steg):
        """Første felt med minst TOMT tomme rader etter at overskriften har begynt.
        Gir (første rad i feltet, første rad etter feltet) i leseretningen."""
        y = start
        while 0 <= y < h and lys[y] == 0:
            y += steg
        if not 0 <= y < h:
            raise SystemExit(f"{fil}: fant ingen overskrift")
        tom = 0
        while 0 <= y < h:
            tom = tom + 1 if lys[y] == 0 else 0
            if tom >= TOMT:
                f0 = y - steg * (TOMT - 1)
                while 0 <= y < h and noe[y] < 40:
                    y += steg
                return f0, y
            y += steg
        raise SystemExit(f"{fil}: fant ikke feltet mellom overskrift og telefon")

    if plass == "topp":
        _, tlf = felt(0, 1)
        y0, y1 = max(0, tlf - 56), h
    else:
        _, tlf = felt(h - 1, -1)
        y0, y1 = 0, min(h, tlf + 56)
    ut = im.crop((0, y0, w, y1))
    return ut.resize((BREDDE, round(ut.height * BREDDE / w)), Image.LANCZOS), (y0, y1)


def main():
    overskrifter = les_overskrifter()
    innhold, mal = {}, {}
    for mappe, kode in SPRAK.items():
        if VALGTE and mappe not in VALGTE:
            continue
        t = les_butikktekst(mappe)
        t["captions"] = {navn: del_overskrift(overskrifter[mappe][navn]) for _, navn, _ in BILDER}
        if not BARE_TEKST:
            ut = REPO / "public" / "shots" / kode
            ut.mkdir(parents=True, exist_ok=True)
            mal[kode] = {}
            for i, (filnavn, navn, plass) in enumerate(BILDER, 1):
                bilde, (y0, y1) = telefonutsnitt(ROT / "v5.0.2" / mappe / "iOS" / "6.7" / f"{filnavn}.png", plass)
                bilde.save(ut / f"{i}.webp", "WEBP", quality=84, method=6)
                mal[kode][navn] = [bilde.width, bilde.height]
                print(f"{mappe} {filnavn}: rad {y0} til {y1} -> {bilde.size}")
        innhold[kode] = t
    if VALGTE:
        print("Bare valgte språk: tekstfila skrives ikke.")
        return
    if BARE_TEKST:
        gammel = (REPO / "app" / "site" / "content" / "home.generated.ts").read_text(encoding="utf-8")
        mal = json.loads(re.search(r"export const SHOT_SIZES[^=]*= (\{.*?\})\n", gammel, re.S).group(1))
    linjer = [
        "// LAGET AV scripts/bygg_forsideinnhold.py. Ikke rediger for hånd.",
        "// Tekstene er de godkjente butikktekstene (Butikkoppføringer/v5.0/Beskrivelser) og",
        "// bildeoverskriftene (v3.0/mockup-captions.txt, v4.0/caption-parts.txt).",
        "import type { LangCode } from '@/app/i18n/types'",
        "",
        "export type Caption = { pre: string; big: string; post: string }",
        "export type ShotName = 'rangering' | 'registrer' | 'statistikk' | 'chat' | 'oversikt' | 'inviter'",
        "export type HomeContent = {",
        "  subtitle: string",
        "  shortDescription: string",
        *[f"  {a}: string" for a in AVSNITT],
        "  captions: Record<ShotName, Caption>",
        "}",
        "",
        "export const SHOT_ORDER: ShotName[] = " + json.dumps([n for _, n, _ in BILDER]),
        "",
        "// Bredde og høyde på public/shots/<språk>/<n>.webp",
        "export const SHOT_SIZES: Record<LangCode, Record<ShotName, [number, number]>> = "
        + json.dumps(mal, ensure_ascii=False),
        "",
        "export const HOME: Record<LangCode, HomeContent> = "
        + json.dumps(innhold, ensure_ascii=False, indent=2),
        "",
    ]
    fil = REPO / "app" / "site" / "content" / "home.generated.ts"
    fil.parent.mkdir(parents=True, exist_ok=True)
    fil.write_text("\n".join(linjer), encoding="utf-8", newline="\n")
    print("Skrev", fil, f"({len(innhold)} språk)")


if __name__ == "__main__":
    main()

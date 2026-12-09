"""Lager forsidens tekst for alle språk fra de GODKJENTE butikkressursene.

Kilder (mappa Butikkoppføringer, utenfor dette repoet):
  v5.0/Beskrivelser/<språk>.txt        godkjente butikktekster (undertittel, kort beskrivelse,
                                        full beskrivelse i åtte avsnitt)
  v3.0/mockup-captions.txt og
  v4.0/caption-parts.txt                godkjente bildeoverskrifter (**ord** settes stort)

Skriver:
  app/site/content/home.generated.ts   tekstene per språk

Bruk:  python scripts/bygg_forsideinnhold.py "C:/.../Butikkoppføringer"
Kjør på nytt når butikktekstene endres. Ingen tekst skrives her: alt hentes fra filene
over, så nettsiden og butikkene sier det samme. Telefonbildene lages av bygg_telefoner.py.
"""
import json
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
REPO = Path(__file__).resolve().parents[1]
ROT = Path(sys.argv[1])

# Mappenavn i Butikkoppføringer -> språkkode på nettsiden (app/i18n/types.ts)
SPRAK = {"en": "en", "no": "nb", "de": "de", "es": "es", "fr": "fr", "it": "it", "pt": "pt", "pl": "pl",
         "sq": "sq", "tr": "tr", "id": "id", "vi": "vi", "ar": "ar", "ru": "ru", "uk": "uk", "ja": "ja", "ko": "ko"}
# Butikkbildene i rekkefølgen de står i butikken
BILDER = ["rangering", "registrer", "statistikk", "chat", "oversikt", "inviter"]
NUMMER = {1: "rangering", 2: "registrer", 3: "inviter", 4: "statistikk", 5: "oversikt"}
AVSNITT = ["intro", "elo", "create", "chat", "guest", "free", "premium", "worksFor"]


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


def main():
    overskrifter = les_overskrifter()
    innhold = {}
    for mappe, kode in SPRAK.items():
        t = les_butikktekst(mappe)
        t["captions"] = {navn: del_overskrift(overskrifter[mappe][navn]) for navn in BILDER}
        innhold[kode] = t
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
        "export const SHOT_ORDER: ShotName[] = " + json.dumps(BILDER),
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

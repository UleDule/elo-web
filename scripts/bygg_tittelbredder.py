"""Leser overskriftsskriftene i public/fonts og skriver hvilke tegn hver av dem har,
og hvor bredt hvert tegn er.

Navnet på et scoreboard er skrevet av brukeren, i hvilken som helst skrift. Invitasjonssiden
og delingsbildet tegner det i overskriftsskriften fra butikkbildene når skriften har alle
tegnene i navnet. Tabellen her er fasiten for det, og bredden brukes til å få navnet til å
passe i delingsbildet.

Skriver:  app/invite/title-widths.generated.ts

Bruk:  python scripts/bygg_tittelbredder.py
Krever fontTools (pip install fonttools).
"""
import sys
from pathlib import Path

from fontTools.ttLib import TTFont

sys.stdout.reconfigure(encoding="utf-8")
REPO = Path(__file__).resolve().parents[1]
UT = REPO / "app" / "invite" / "title-widths.generated.ts"

# Vanlige skilletegn alle tre skriftene har
FELLES = [(0x20, 0x7E), (0x2013, 0x2014), (0x2018, 0x201E), (0x2022, 0x2022), (0x2026, 0x2026)]

# Skrift -> fil og tegnene nettutgaven av skriften leverer (delsettene i app/fonts.ts og
# app/invite/title-fonts.ts). Tegn skriftfila har utenfor dette tas ikke med.
SKRIFTER = {
    # latin og latin-ext
    "bebas": ("BebasNeue-Regular.ttf", FELLES + [(0xA0, 0x17E), (0x218, 0x21B), (0x20AC, 0x20AC), (0x2122, 0x2122)]),
    # latin, latin-ext, kyrillisk og vietnamesisk
    "oswald": ("Oswald-Bold.ttf", FELLES + [(0xA0, 0x17F), (0x1A0, 0x1A1), (0x1AF, 0x1B0), (0x218, 0x21B),
                                           (0x400, 0x45F), (0x48A, 0x4FF), (0x1EA0, 0x1EF9),
                                           (0x20AC, 0x20AC), (0x2116, 0x2116), (0x2122, 0x2122)]),
    # arabisk og latin
    "cairo": ("Cairo-Bold.ttf", FELLES + [(0xA0, 0xFF), (0x600, 0x6FF)]),
}


def tabell(fil: str, tillatt: list[tuple[int, int]]) -> list[tuple[int, list[int]]]:
    """[(første tegn, [bredde, bredde, ...]), ...] for sammenhengende tegn, i tusendeler av skriftstørrelsen."""
    skrift = TTFont(REPO / "public" / "fonts" / fil)
    enheter = skrift["head"].unitsPerEm
    tegnkart = skrift.getBestCmap()
    bredder = skrift["hmtx"]
    funnet: dict[int, int] = {}
    for start, slutt in tillatt:
        for tegn in range(start, slutt + 1):
            if tegn in tegnkart:
                funnet[tegn] = round(bredder[tegnkart[tegn]][0] * 1000 / enheter)
    rader: list[tuple[int, list[int]]] = []
    for tegn in sorted(funnet):
        if rader and rader[-1][0] + len(rader[-1][1]) == tegn:
            rader[-1][1].append(funnet[tegn])
        else:
            rader.append((tegn, [funnet[tegn]]))
    return rader


linjer = [
    "// LAGET AV scripts/bygg_tittelbredder.py. Ikke rediger for hånd.",
    "// Tegnene overskriftsskriftene har (lest fra public/fonts), og bredden på hvert tegn i",
    "// tusendeler av skriftstørrelsen. Hver rad er [første tegn, bredden på tegnene som følger].",
    "",
    "export type WidthRows = readonly (readonly [number, readonly number[]])[]",
    "",
    "export const TITLE_WIDTHS: Record<'bebas' | 'oswald' | 'cairo', WidthRows> = {",
]
for navn, (fil, tillatt) in SKRIFTER.items():
    rader = tabell(fil, tillatt)
    antall = sum(len(b) for _, b in rader)
    linjer.append(f"  // {fil}: {antall} tegn")
    linjer.append(f"  {navn}: [")
    for start, bredder in rader:
        linjer.append(f"    [0x{start:04x}, [{', '.join(str(b) for b in bredder)}]],")
    linjer.append("  ],")
    print(f"{navn}: {antall} tegn i {len(rader)} rader")
linjer.append("}")
linjer.append("")

UT.write_text("\n".join(linjer), encoding="utf-8", newline="\n")
print("Skrev", UT.relative_to(REPO))

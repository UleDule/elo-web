"""Henter det appen selv har til de tegnede app-skjermene på idrettssidene og ELO-siden:
profilbildene til de tolv demospillerne og VS-knappen.

Bruk:  python scripts/bygg_demo.py "<mappa med AI_stockphotos/Utvalgt>" "<appens assets/images>"

Lager public/demo/<navn>.webp (192 px) og public/demo/vs.webp.
Navn og rekkefølge følger lib/core/demo_content.dart i app-repoet.
"""
import sys
from pathlib import Path
from PIL import Image

SPILLERE = ["Frank", "Emma", "James", "Oliver", "Chen", "Sofia", "Aaliyah", "Lucas", "Maria", "David", "Lisa", "Erik"]
UT = Path(__file__).resolve().parents[1] / "public" / "demo"


def main():
    bilder, app = Path(sys.argv[1]), Path(sys.argv[2])
    UT.mkdir(parents=True, exist_ok=True)
    for nr, navn in enumerate(SPILLERE, 1):
        kilde = next(p for p in bilder.iterdir() if p.stem == str(nr))
        im = Image.open(kilde).convert("RGB")
        side = min(im.size)
        x, y = (im.width - side) // 2, (im.height - side) // 2
        im = im.crop((x, y, x + side, y + side)).resize((192, 192), Image.LANCZOS)
        im.save(UT / f"{navn.lower()}.webp", quality=82, method=6)
    vs = Image.open(app / "vs_badge_purple.png").convert("RGBA")
    boks = vs.getbbox()
    vs = vs.crop(boks)
    side = max(vs.size)
    flate = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    flate.paste(vs, ((side - vs.width) // 2, (side - vs.height) // 2))
    flate.resize((224, 224), Image.LANCZOS).save(UT / "vs.webp", quality=88, method=6)
    print(sorted(p.name for p in UT.iterdir()), f"{sum(p.stat().st_size for p in UT.iterdir()) / 1024:.0f} kB")


if __name__ == "__main__":
    main()

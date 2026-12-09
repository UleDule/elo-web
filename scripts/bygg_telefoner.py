"""Lager telefonene til nettsiden UTEN bakgrunn, med samme kilder og samme tegning som
butikkbildene: hele telefonen, ringen i bildets farge, og det som stikker ut av den
(radene i rangeringen, pallen i oversikten, kurven i statistikken).

Tegnes av generatoren til butikkbildene (Butikkoppføringer/v5.0.1/Skjermbilder-utkast/
lag_utkast.py), i kombinasjonen som ligger i butikkene (ENDELIG: størst utstikk, bare
pallen, tykkere graf). Forskjellen er at bakgrunnen er gjennomsiktig, så telefonen kan
stå rett på nettsidens egen bakgrunn uten en firkant rundt seg.

Skriver:
  public/phones/<språk>/<skjerm>.webp     telefonen, gjennomsiktig bakgrunn
  public/phones/<språk>/skjermbilde.jpg   rent skjermbilde av rangeringen (til JSON-LD)
  app/site/content/phones.generated.ts    mål: bildets størrelse og hvor telefonen står i det

Bruk:  python scripts/bygg_telefoner.py "C:/.../Butikkoppføringer" <arbeidsmappe> [språk,språk]
Arbeidsmappa er en tom mappe til mellomfiler (generatoren skriver rensede skjermbilder dit).
Uten språk tegnes alle 17. Med språk byttes bare de bildene, og målene for de andre
språkene beholdes fra fila som finnes.
"""
import io
import json
import re
import sys
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8")
REPO = Path(__file__).resolve().parents[1]
ROT = Path(sys.argv[1])
ARBEID = Path(sys.argv[2])
VALGTE = [s for a in sys.argv[3:] for s in a.split(",")]

sys.path.insert(0, str(ROT / "v5.0.1" / "Skjermbilder-utkast"))
import lag_utkast as lu  # noqa: E402

# Mappenavn i Butikkoppføringer -> språkkode på nettsiden (app/i18n/types.ts)
SPRAK = {"en": "en", "no": "nb", "de": "de", "es": "es", "fr": "fr", "it": "it", "pt": "pt", "pl": "pl",
         "sq": "sq", "tr": "tr", "id": "id", "vi": "vi", "ar": "ar", "ru": "ru", "uk": "uk", "ja": "ja", "ko": "ko"}
REKKE = lu.REKKER[lu.ENDELIG["rekke"]]  # rangering, registrer, statistikk, chat, oversikt, inviter
W = lu.W                      # samme bredde som ett butikkbilde, så utstikkene får samme mål
TLF = lu.MAAL["ios"]["tlf"]   # telefonens skjermbredde i tegningen
LUFT = 170                    # over og under telefonen, til skyggen
K = 0.66                      # tegningen skaleres ned: telefonen blir rundt 685 px bred
UT = REPO / "public" / "phones"
MAAL_FIL = REPO / "app" / "site" / "content" / "phones.generated.ts"


def kant(i):
    """Ringen i bildets farge fra fargeflyten, og en myk skygge under telefonen."""
    return f"box-shadow:0 44px 90px rgba(3,1,12,.55),0 0 0 6px {lu.FLYT_LYS[i]}"


def bygg(kilde, i, skjerm):
    """Én telefon på gjennomsiktig bunn. Gir HTML og telefonrammens plass i tegningen."""
    sprak = kilde.sprak
    sw, sh = kilde[skjerm]
    s = TLF / sw
    h = round(sh * s)
    pad = round(TLF * 0.024)
    H = h + 2 * pad + 2 * LUFT
    x, y = (W - TLF) // 2, LUFT + pad
    valg = lu.ENDELIG
    tykk, _ = lu.GRAF_VAR[valg["graf"]]
    deler = [lu.telefon(kilde, skjerm, x, y, TLF, kant=kant(i),
                        popper=lu.utstikk(kilde, skjerm, valg["utstikk"], s, valg["pall"]), oy=True)]
    if skjerm == "statistikk":
        # Tegnes som bilde 0: kurven og merket regnes ut fra telefonens plass i sitt eget bilde.
        deler.append(lu.graf_ut(kilde, 0, x, y, TLF, H, tykk=tykk))
        deler.append(lu.premium_merke(0, x, y, s, TLF, pad, sprak))
    html = (
        f"<!doctype html><meta charset='utf-8'><style>{lu.CSS}body{{background:transparent}}</style>"
        f'<div id="stripe" style="width:{W}px;height:{H}px;background:transparent">{"".join(deler)}</div>'
    )
    ramme = (x - pad, y - pad, TLF + 2 * pad, h + 2 * pad)
    return html, H, ramme


def tegn(page, kilde, i, skjerm):
    html, H, (rx, ry, rw, rh) = bygg(kilde, i, skjerm)
    fil = ARBEID / f"nett-{kilde.sprak}-{skjerm}.html"
    fil.write_text(html, encoding="utf-8")
    page.set_viewport_size({"width": W, "height": H})
    page.goto(fil.as_uri(), wait_until="load")
    page.evaluate("() => document.fonts.ready")
    im = Image.open(io.BytesIO(page.screenshot(clip={"x": 0, "y": 0, "width": W, "height": H}, omit_background=True)))
    im = im.convert("RGBA")
    fil.unlink()
    # Klipp til det som faktisk er tegnet (skyggen tones ut, så svært svake piksler tas ikke med).
    alfa = im.getchannel("A").point(lambda a: 255 if a > 6 else 0)
    x0, y0, x1, y1 = alfa.getbbox()
    im = im.crop((x0, y0, x1, y1))
    ny = (round(im.width * K), round(im.height * K))
    im = im.resize(ny, Image.LANCZOS)
    maal = {
        "w": ny[0], "h": ny[1],
        # Telefonrammen inne i bildet
        "x": round((rx - x0) * K, 1), "y": round((ry - y0) * K, 1),
        "pw": round(rw * K, 1), "ph": round(rh * K, 1),
    }
    return im, maal


def les_gamle_maal():
    if not MAAL_FIL.exists():
        return {}
    m = re.search(r"export const PHONES[^=]*= (\{.*\})\n", MAAL_FIL.read_text(encoding="utf-8"), re.S)
    return json.loads(m.group(1)) if m else {}


def main():
    if not lu.STATISTIKK.exists():
        sys.exit("Finner ikke statistikkbildet. Lag det med lag_statistikk.py i Skjermbilder-utkast.")
    ARBEID.mkdir(parents=True, exist_ok=True)
    lu.WORK = ARBEID  # generatoren skriver rensede skjermbilder hit, ikke i butikkmappa
    alle = les_gamle_maal() if VALGTE else {}
    lu.forarbeid("no")  # det norske statistikkbildet er reserve for alle språk
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": W, "height": 2600})
        for mappe, kode in SPRAK.items():
            if VALGTE and mappe not in VALGTE:
                continue
            kilde = lu.forarbeid(mappe)
            ut = UT / kode
            ut.mkdir(parents=True, exist_ok=True)
            alle[kode] = {}
            for i, skjerm in enumerate(REKKE):
                im, maal = tegn(page, kilde, i, skjerm)
                im.save(ut / f"{skjerm}.webp", "WEBP", quality=80, alpha_quality=88, method=6)
                alle[kode][skjerm] = maal
                print(f"{mappe} {skjerm}: {im.size}, telefon {maal['pw']} x {maal['ph']} ved ({maal['x']}, {maal['y']})")
            # Rent skjermbilde av rangeringen, slik appen ser ut (statuslinjen er renset bort).
            ren = Image.open(kilde.fil("rangering")).convert("RGB")
            ren.resize((540, round(540 * ren.height / ren.width)), Image.LANCZOS).save(ut / "skjermbilde.jpg", quality=84)
        browser.close()
    mangler = [k for k in SPRAK.values() if k not in alle]
    if mangler:
        sys.exit(f"Mål mangler for {', '.join(mangler)}. Kjør uten språkvalg.")
    linjer = [
        "// LAGET AV scripts/bygg_telefoner.py. Ikke rediger for hånd.",
        "// Telefonene uten bakgrunn (public/phones/<språk>/<skjerm>.webp): bildets størrelse (w, h)",
        "// og hvor telefonrammen står i bildet (x, y, pw, ph). Det som stikker ut av telefonen",
        "// ligger utenfor rammen.",
        "import type { LangCode } from '@/app/i18n/types'",
        "import type { ShotName } from './home.generated'",
        "",
        "export type PhoneBox = { w: number; h: number; x: number; y: number; pw: number; ph: number }",
        "",
        "export const PHONES: Record<LangCode, Record<ShotName, PhoneBox>> = "
        + json.dumps({k: alle[k] for k in SPRAK.values()}, ensure_ascii=False),
        "",
    ]
    MAAL_FIL.write_text("\n".join(linjer), encoding="utf-8", newline="\n")
    print("Skrev", MAAL_FIL)


if __name__ == "__main__":
    main()

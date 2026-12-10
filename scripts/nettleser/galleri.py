"""Bildene til dashbordsiden (dashboard/synlighet/bilder), tatt av det ferdige bygget.
Bruk: python galleri.py <ut-mappe> [bilde,bilde]
Ta bildene av det ferdige bygget (npx next build, så npx next start -p 3457, og ELO_WEB satt til den adressen).
PC: 1440 bred. Telefon: 390 bred med dobbel tetthet (780 px), som de gamle bildene.
Bevegelse er slått av i nettleseren, så scoreboardene står i ro og alt innhold er framme.
Med miljøvariabelen ELO_INVITE (koden til en testliste) blir invitasjonssiden med."""
import os
import sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

ut = Path(sys.argv[1]); ut.mkdir(parents=True, exist_ok=True)
BASE = os.environ.get('ELO_WEB', 'http://localhost:3456')
BARE = set(sys.argv[2].split(",")) if len(sys.argv) > 2 else None

SIDER = [
    ("forside-en", "/", [1440, 390]),
    ("forside-no", "/no", [1440, 390]),
    ("forside-de", "/de", [1440]),
    ("forside-fr", "/fr", [1440]),
    ("forside-ar", "/ar", [390]),
    ("elo-no", "/no/elo-rating", [1440, 390]),
    ("elo-en", "/elo-rating", [1440]),
    ("elo-de", "/de/elo-rating", [390]),
    ("elo-fr", "/fr/elo-rating", [1440, 390]),
    ("bordtennis-no", "/no/table-tennis", [1440, 390]),
    ("bordtennis-en", "/table-tennis", [1440]),
    ("bordtennis-de", "/de/table-tennis", [1440]),
    ("bordtennis-fr", "/fr/table-tennis", [1440]),
    ("bordfotball-no", "/no/foosball", [1440]),
    ("dart-no", "/no/darts", [1440]),
    ("biljard-no", "/no/pool", [1440]),
    ("dart-en", "/darts", [1440]),
    ("stotte-en", "/support", [1440]),
    # Et utvalg av de 13 språkene som kom 10. des: ulike skriftsystemer og lengder
    ("forside-ja", "/ja", [390]),
    ("elo-es", "/es/elo-rating", [1440]),
    ("elo-ar", "/ar/elo-rating", [390]),
    ("elo-ja", "/ja/elo-rating", [390]),
    ("bordtennis-pt", "/pt/table-tennis", [1440]),
    ("bordtennis-ko", "/ko/table-tennis", [390]),
    ("bordtennis-ru", "/ru/table-tennis", [1440, 390]),
    ("bordtennis-ar", "/ar/table-tennis", [1440]),
    ("dart-ru", "/ru/darts", [390]),
]

# Invitasjonssiden trenger en ekte invitasjonskode. Den står ikke i fila: sett
# miljøvariabelen ELO_INVITE til koden til en testliste, så blir bildene med.
INVITASJON = os.environ.get('ELO_INVITE')
if INVITASJON:
    SIDER += [
        ("invitasjon-no", f"/join/{INVITASJON}?lang=nb", [1440, 390]),
        ("invitasjon-ar", f"/join/{INVITASJON}?lang=ar", [390]),
    ]

# Rankinglista med innhold: spillere og kamper lagt inn gjennom siden selv
SPILLERE = ["Emma", "Lucas", "Chen", "Sofia", "Erik", "Maria"]
KAMPER = [
    ("Emma", "Lucas", "a"), ("Chen", "Sofia", "a"), ("Emma", "Chen", "b"), ("Erik", "Maria", "a"),
    ("Lucas", "Sofia", "a"), ("Chen", "Erik", "a"), ("Maria", "Emma", "b"), ("Lucas", "Chen", "a"),
    ("Sofia", "Erik", "b"), ("Emma", "Erik", "a"),
]
LISTENAVN = {"no": "Lunsjligaen", "": "Lunch League"}


def lagre(pg, navn, bredde):
    # Bilder som ellers lastes ved rulling hentes med en gang, og vi venter til de er inne
    pg.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager' })")
    pg.wait_for_function(
        "[...document.images].every(i => i.getClientRects().length === 0 || (i.complete && i.naturalWidth > 0))",
        timeout=20000,
    )
    pg.add_style_tag(content=".rl-edit { position: static !important }")
    pg.evaluate("window.scrollTo(0, 0)")
    pg.wait_for_timeout(400)
    fil = ut / f"{navn}-{bredde}.png"
    pg.screenshot(path=str(fil), full_page=True)
    im = Image.open(fil).convert("RGB")
    im.save(ut / f"{navn}-{bredde}.jpg", quality=80, optimize=True)
    fil.unlink()
    print(f"{navn}-{bredde}.jpg", im.size, "scrollWidth", pg.evaluate("document.documentElement.scrollWidth"))


def ny_side(b, bredde):
    telefon = bredde < 600
    ctx = b.new_context(
        viewport={"width": bredde, "height": 780 if telefon else 900},
        device_scale_factor=2 if telefon else 1,
        reduced_motion="reduce",
    )
    pg = ctx.new_page()
    feil = []
    pg.on("console", lambda m: feil.append(m.text) if m.type == "error" else None)
    pg.on("pageerror", lambda e: feil.append(str(e)))
    return ctx, pg, feil


def fyll_liste(pg, sprak):
    for navn in SPILLERE:
        pg.fill("#list-new-player", navn)
        pg.keyboard.press("Enter")
    pg.click("#list-tab-settings")
    pg.fill("#list-name", LISTENAVN[sprak])
    for a, bb, utfall in KAMPER:
        pg.click("#list-tab-match")
        pg.wait_for_selector('[data-testid="list-match"]')
        pg.select_option("#list-a", label=a)
        pg.select_option("#list-b", label=bb)
        pg.click(f'[data-outcome="{utfall}"]')
        pg.click('[data-testid="list-match"] button[type=submit]')
        pg.wait_for_timeout(60)
    # La skjemaet stå med en kamp valgt, så forhåndsvisningen er med på bildet
    pg.select_option("#list-a", label="Sofia")
    pg.select_option("#list-b", label="Maria")
    pg.click('[data-outcome="a"]')
    pg.wait_for_timeout(500)


with sync_playwright() as p:
    b = p.chromium.launch()
    alle_feil = []
    for bredde in (1440, 390):
        ctx, pg, feil = ny_side(b, bredde)
        for navn, sti, bredder in SIDER:
            if bredde not in bredder or (BARE and f"{navn}-{bredde}" not in BARE):
                continue
            pg.goto(BASE + sti, wait_until="networkidle")
            pg.wait_for_timeout(700)
            lagre(pg, navn, bredde)
        alle_feil += feil
        ctx.close()

    # Rankinglista: tom på telefon, med innhold på PC og telefon (norsk) og PC (engelsk)
    if not BARE or BARE & {"liste-tom-no-390", "liste-no-390"}:
        ctx, pg, feil = ny_side(b, 390)
        pg.goto(BASE + "/no/leaderboard", wait_until="networkidle")
        pg.wait_for_selector('[data-ready="true"]')
        pg.wait_for_timeout(500)
        lagre(pg, "liste-tom-no", 390)
        fyll_liste(pg, "no")
        lagre(pg, "liste-no", 390)
        alle_feil += feil
        ctx.close()

    for sprak, navn in (("no", "liste-no"), ("", "liste-en")):
        if BARE and f"{navn}-1440" not in BARE:
            continue
        ctx, pg, feil = ny_side(b, 1440)
        pg.goto(BASE + (f"/{sprak}" if sprak else "") + "/leaderboard", wait_until="networkidle")
        pg.wait_for_selector('[data-ready="true"]')
        fyll_liste(pg, sprak)
        lagre(pg, navn, 1440)
        alle_feil += feil
        ctx.close()

    b.close()
    print("FEIL I KONSOLLEN:" if alle_feil else "ingen feil i konsollen", *alle_feil[:8])

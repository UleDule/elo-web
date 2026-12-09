"""Tar bilder av nettsidene. Bruk: python sider.py <ut-mappe> <bredde> sti [sti ...]   (for eksempel: ut 390 /no /no/elo-rating)
Hele siden lagres, og deles i biter så de kan leses. Siden rulles gjennom først,
så innhold som kommer inn ved rulling er framme."""
# Krever Python med playwright (og Pillow for bildene). Start siden først:
#   npx next dev -p 3456
# Annen adresse: sett miljøvariabelen ELO_WEB, for eksempel http://localhost:3457.
import os
import sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

ut = Path(sys.argv[1]); ut.mkdir(parents=True, exist_ok=True)
bredde = int(sys.argv[2])
stier = sys.argv[3:]
BASE = os.environ.get('ELO_WEB', 'http://localhost:3456')
hoyde = 900 if bredde > 600 else 780
bit = 1400 if bredde > 600 else 1700
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": bredde, "height": hoyde}, device_scale_factor=1)
    feil = []
    pg.on("console", lambda m: feil.append(m.text) if m.type == "error" else None)
    pg.on("pageerror", lambda e: feil.append(str(e)))
    for sti in stier:
        feil.clear()
        pg.goto(BASE + sti, wait_until="networkidle")
        pg.wait_for_timeout(600)
        total = pg.evaluate("document.documentElement.scrollHeight")
        y = 0
        while y < total:
            pg.evaluate(f"window.scrollTo(0, {y})")
            pg.wait_for_timeout(120)
            y += hoyde // 2
        pg.evaluate("window.scrollTo(0, 0)")
        pg.wait_for_timeout(900)
        navn = sti.strip("/").replace("/", "_") or "root"
        fil = ut / f"{navn}-{bredde}.png"
        pg.screenshot(path=str(fil), full_page=True)
        im = Image.open(fil)
        h = im.height
        for i in range(0, h, bit):
            im.crop((0, i, im.width, min(h, i + bit))).convert("RGB").save(ut / f"{navn}-{bredde}-{i // bit}.jpg", quality=82)
        bredt = pg.evaluate("document.documentElement.scrollWidth")
        print(fil.name, im.size, "scrollWidth", bredt, "FEIL:" if feil else "", *feil[:5])
    b.close()

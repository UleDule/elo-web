"""To påstander om rankinglista, prøvd i nettleser:
1. Ingen forespørsler går andre steder enn til siden selv mens lista brukes.
2. Et spillernavn med kode i vises som vanlig tekst.
Bruk: python liste_nett.py"""
# Krever Python med playwright (og Pillow for bildene). Start siden først:
#   npx next dev -p 3456
# Annen adresse: sett miljøvariabelen ELO_WEB, for eksempel http://localhost:3457.
import os
import sys
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

BASE = os.environ.get('ELO_WEB', 'http://localhost:3456')
vert = urlparse(BASE).netloc

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 1280, "height": 900}, accept_downloads=True)
    pg = ctx.new_page()
    alle = []
    pg.on("request", lambda r: alle.append(r.url))
    varsler = []
    pg.on("dialog", lambda d: (varsler.append(d.message), d.dismiss()))
    pg.goto(BASE + "/no/leaderboard", wait_until="networkidle")
    pg.wait_for_selector('[data-ready="true"]')
    for_bruk = len(alle)

    navn_med_kode = "<b>x</b><img src=x onerror=alert(1)>"[:30]
    for navn in ["Emma", "Lucas", navn_med_kode]:
        pg.fill("#list-new-player", navn)
        pg.keyboard.press("Enter")
    pg.click("#list-tab-match")
    pg.select_option("#list-a", label="Emma")
    pg.select_option("#list-b", label=navn_med_kode)
    pg.click('[data-outcome="b"]')
    pg.click('[data-testid="list-match"] button[type=submit]')
    pg.wait_for_timeout(300)
    pg.click("#list-tab-settings")
    pg.fill("#list-name", "<i>Liga</i>")
    with pg.expect_download() as d:
        pg.click('[data-testid="list-export"]')
    d.value.path()
    pg.wait_for_timeout(800)

    under_bruk = alle[for_bruk:]
    utenfor = [u for u in alle if urlparse(u).netloc not in (vert, "") and not u.startswith(("data:", "blob:"))]
    print("forespørsler ved lasting:", for_bruk, "| mens lista ble brukt:", len(under_bruk), [u for u in under_bruk if not u.startswith("blob:")][:5])
    print("forespørsler til andre steder:", len(utenfor), utenfor[:5])

    rader = pg.eval_on_selector_all('[data-testid="list-table"] tr[data-player]', "r => r.map(x => x.querySelector('.rl-name').textContent)")
    innsatt = pg.evaluate("document.querySelectorAll('.rl b, .rl img[src=x], .rl-board-title i').length")
    print("navn i tabellen:", rader)
    print("tittel:", pg.inner_text(".rl-board-title"))
    print("elementer laget av navnet:", innsatt, "| varsler:", varsler)
    ok = not utenfor and innsatt == 0 and not varsler and navn_med_kode in rader
    print("OK" if ok else "FEIL")
    b.close()

sys.exit(0 if ok else 1)

"""Kontroll med «redusert bevegelse» slått på: ingenting skal stå usynlig eller bevege seg.
Bruk: python rolig.py <ut-mappe> sti [sti ...]"""
# Krever Python med playwright (og Pillow for bildene). Start siden først:
#   npx next dev -p 3456
# Annen adresse: sett miljøvariabelen ELO_WEB, for eksempel http://localhost:3457.
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ut = Path(sys.argv[1]); ut.mkdir(parents=True, exist_ok=True)
stier = sys.argv[2:]
BASE = os.environ.get('ELO_WEB', 'http://localhost:3456')

JS = """
() => {
  const skjult = []
  const beveger = []
  for (const el of document.querySelectorAll('.site *')) {
    const cs = getComputedStyle(el)
    const r = el.getBoundingClientRect()
    if (r.width < 2 || r.height < 2) continue
    if (cs.visibility === 'hidden' || cs.display === 'none') continue
    // Bare elementer med egen tekst teller som «innhold som mangler»
    const egenTekst = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1)
    if (egenTekst) {
      let o = 1
      for (let e = el; e && e !== document.body; e = e.parentElement) o *= parseFloat(getComputedStyle(e).opacity)
      if (o < 0.15) skjult.push((el.className || el.tagName) + ': ' + el.textContent.trim().slice(0, 40))
    }
    if (cs.animationName !== 'none' && cs.animationPlayState === 'running' && parseFloat(cs.animationDuration) > 0)
      beveger.push((el.className || el.tagName) + ' ' + cs.animationName)
  }
  return { skjult: skjult.slice(0, 12), nSkjult: skjult.length, beveger: [...new Set(beveger)].slice(0, 12) }
}
"""

funn = 0
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 1280, "height": 900}, reduced_motion="reduce")
    pg = ctx.new_page()
    for sti in stier:
        pg.goto(BASE + sti, wait_until="networkidle")
        pg.wait_for_timeout(800)
        # Ikke rull: innhold lenger ned må være synlig uten at noe har «kommet inn»
        res = pg.evaluate(JS)
        navn = sti.strip("/").replace("/", "_") or "root"
        pg.screenshot(path=str(ut / f"rolig-{navn}.png"), full_page=True)
        print(sti, "skjult:", res["nSkjult"], res["skjult"], "| beveger:", res["beveger"])
        funn += res["nSkjult"] + len(res["beveger"])
    b.close()

print("OK" if funn == 0 else "FEIL")
sys.exit(0 if funn == 0 else 1)

"""Måler at racketen, ballen og nettbåndet i bordtennisbanneret ikke kommer borti teksten
øverst på bordtennissiden, og at ballen enten synes helt eller ikke i det hele tatt (den
skal ikke kuttes av skjermkanten eller telefonen): i alle språkene og mange bredder, både
når bakgrunnen står i ro og i ytterpunktene av bevegelsen.
Bruk: python banner_avstand.py [språk,språk] [bredde,bredde]"""
# Krever Python med playwright. Start siden først:
#   npx next dev -p 3456
# Annen adresse: sett miljøvariabelen ELO_WEB, for eksempel http://localhost:3457.
#
# Utsnittet av banneret er stilt inn for hånd i app/site/site.css
# (.sport-band[data-sport='table-tennis']). Kjør denne etter endringer der, i bildet
# (scripts/bygg_bannere.py) eller i overskriftene på bordtennissiden.
import math
import os
import sys
from pathlib import Path

sys.dont_write_bytecode = True  # ellers legger importen under igjen scripts/__pycache__
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import bygg_bannere  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

SPRAK = sys.argv[1].split(',') if len(sys.argv) > 1 else [
    'no', 'en', 'de', 'fr', 'es', 'pt', 'it', 'pl', 'sq', 'tr', 'id', 'vi', 'ar', 'ru', 'uk', 'ja', 'ko',
]
BREDDER = [int(b) for b in sys.argv[2].split(',')] if len(sys.argv) > 2 else [
    320, 360, 375, 384, 390, 393, 402, 412, 414, 428, 430, 440, 456, 480, 500, 519, 520, 540, 559, 560, 600, 639,
    640, 680, 720, 767, 768, 800, 834, 899, 900, 1023, 1024, 1100, 1200, 1280, 1440, 1680, 1920, 2200, 2560]
BASE = os.environ.get('ELO_WEB', 'http://localhost:3456')
GRENSE = 3  # så mange piksler luft skal det minst være mellom bokstavene og motivet
BALL_LUFT = 2  # og så mange mellom ballen og kanten den enten er innenfor eller bak

FORMER = {navn: [list(p) for p in punkter] for navn, punkter in bygg_bannere.tt_omriss().items()}

JS = r"""
([former, luft]) => {
  const img = document.querySelector('.sport-band img');
  // Der bildet ligger i ruta si, regnet ut fra object-position (som kan være et regnestykke)
  const W0 = img.offsetWidth, H0 = img.offsetHeight;
  const s0 = Math.max(W0 / 1600, H0 / 800);
  const cs = getComputedStyle(img).objectPosition;
  const kutt = cs.lastIndexOf(' ');
  const tilPx = (uttrykk, d) => Function('return ' + uttrykk
    .replace(/calc\(/g, '(').replace(/min\(/g, 'Math.min(').replace(/max\(/g, 'Math.max(')
    .replace(/(-?[\d.]+)%/g, (m, v) => '(' + (parseFloat(v) / 100 * d) + ')')
    .replace(/(-?[\d.]+)vw/g, (m, v) => '(' + (parseFloat(v) * innerWidth / 100) + ')')
    .replace(/(-?[\d.]+)px/g, '($1)'))();
  const pos = [tilPx(cs.slice(0, kutt), W0 - 1600 * s0), tilPx(cs.slice(kutt + 1), H0 - 800 * s0)];

  // Teksten, linje for linje, krympet til selve bokstavene
  const lerret = document.createElement('canvas').getContext('2d');
  const linjer = (el) => {
    const ut = [];
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) {
      const node = tw.currentNode;
      const eier = node.parentElement;
      if (!node.textContent.trim()) continue;
      // Skjulte menyer teller ikke
      if (!eier.checkVisibility({ opacityProperty: true, visibilityProperty: true, checkOpacity: true, checkVisibilityCSS: true })) continue;
      const stil = getComputedStyle(eier);
      lerret.font = `${stil.fontStyle} ${stil.fontWeight} ${stil.fontSize} ${stil.fontFamily}`;
      const m = lerret.measureText(stil.textTransform === 'uppercase' ? node.textContent.toUpperCase() : node.textContent);
      const rg = document.createRange();
      rg.selectNodeContents(node);
      for (const q of rg.getClientRects()) {
        if (q.width <= 1) continue;
        const grunnlinje = q.top + q.height * m.fontBoundingBoxAscent / (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent);
        ut.push([q.left, grunnlinje - m.actualBoundingBoxAscent, q.right, grunnlinje + m.actualBoundingBoxDescent]);
      }
    }
    return ut;
  };
  const rute = (el) => { const q = el.getBoundingClientRect(); return [q.left, q.top, q.right, q.bottom]; };
  const topp = document.querySelector('body header');
  const hode = document.querySelector('article > header');
  const tekst = {
    meny: [...linjer(topp), ...[...topp.querySelectorAll('svg, img')].filter(e => e.checkVisibility()).map(rute)],
    sti: linjer(hode.querySelector('nav')),
    overskrift: linjer(hode.querySelector('h1')),
    ingress: linjer(hode.querySelector('h1 ~ p')),
    knapper: [...hode.querySelectorAll('h1 ~ div a')].map(rute),
  };

  const iPolygon = (pt, poly) => {
    let inne = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) inne = !inne;
    }
    return inne;
  };
  const anim = img.getAnimations()[0];
  const maal = (tid) => {
    if (anim && tid !== null) { anim.pause(); anim.currentTime = tid; }
    const q = img.getBoundingClientRect();
    const k = q.width / W0;
    const s = s0 * k;
    // Speilvendt banner (arabisk): bildet står speilet om midten av stripa. Rammen
    // nettleseren gir er også speilet, så venstrekanten regnes tilbake først.
    const stripe = img.closest('.sport-band');
    const speil = new DOMMatrix(getComputedStyle(stripe).transform).a < 0;
    const sq = stripe.getBoundingClientRect();
    const sx = (x) => speil ? sq.left + sq.right - x : x;
    const venstre = speil ? sq.left + sq.right - q.right : q.left;
    const ox = venstre + pos[0] * k, oy = q.top + pos[1] * k;
    const ut = {};
    for (const [navn, form] of Object.entries(former)) {
      const poly = form.map(([x, y]) => [sx(ox + s * x), oy + s * y]);
      // Punkter langs kanten og inni formen
      const pkt = [];
      for (let i = 0; i < poly.length; i++) {
        const a = poly[i], c = poly[(i + 1) % poly.length];
        const steg = Math.max(1, Math.ceil(Math.hypot(c[0] - a[0], c[1] - a[1])));
        for (let n = 0; n < steg; n++) pkt.push([a[0] + (c[0] - a[0]) * n / steg, a[1] + (c[1] - a[1]) * n / steg]);
      }
      const xs = poly.map(p => p[0]), ys = poly.map(p => p[1]);
      const boks = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
      for (let x = boks[0]; x <= boks[2]; x += 2) for (let y = boks[1]; y <= boks[3]; y += 2) if (iPolygon([x, y], poly)) pkt.push([x, y]);
      const avstand = {};
      for (const [hva, ruter] of Object.entries(tekst)) {
        let minst = 9999;
        for (const [l, t, r, b] of ruter) for (const [x, y] of pkt) {
          const d = Math.hypot(Math.max(l - x, 0, x - r), Math.max(t - y, 0, y - b));
          if (d < minst) minst = d;
        }
        avstand[hva] = Math.round(minst * 10) / 10;
      }
      ut[navn] = { avstand, synlig: Math.round(Math.max(0, Math.min(boks[2], innerWidth) - Math.max(boks[0], 0))) };
    }
    // Hvor mye av ballen som synes: resten er utenfor skjermen eller bak telefonen.
    // Ballen regnes litt større enn den er, så den heller ikke står helt inntil en kant.
    const ball = former.ball.map(([x, y]) => [sx(ox + s * x), oy + s * y]);
    const mx = ball.reduce((a, p) => a + p[0], 0) / ball.length;
    const my = ball.reduce((a, p) => a + p[1], 0) / ball.length;
    const r = Math.hypot(ball[0][0] - mx, ball[0][1] - my) + luft;
    const bredde = document.documentElement.clientWidth;
    let alle = 0, synlige = 0;
    for (let x = mx - r; x <= mx + r; x += 1.5) for (let y = my - r; y <= my + r; y += 1.5) {
      if (Math.hypot(x - mx, y - my) > r) continue;
      alle++;
      if (x < 0 || x >= bredde || y < 0 || y >= innerHeight) continue;
      if (document.elementsFromPoint(x, y).some(e => e.closest('.mock-phone'))) continue;
      synlige++;
    }
    ut.ballSynlig = synlige / alle;
    return ut;
  };
  const ut = { fra: maal(0), til: maal(anim ? anim.effect.getComputedTiming().duration : 0), ro: null };
  // Stillestående bilde, slik det er for dem som har bedt om mindre bevegelse
  if (anim) anim.cancel();
  ut.ro = maal(null);
  return ut;
}
"""

TILSTANDER = (('ro', 'i ro'), ('fra', 'starten av bevegelsen'), ('til', 'slutten av bevegelsen'))
TEKSTER = ('meny', 'sti', 'overskrift', 'ingress', 'knapper')
MOTIV = ('blad', 'skaft', 'ball')

feil = []
with sync_playwright() as p:
    nettleser = p.chromium.launch()
    print('Minste avstand i piksler mellom bokstavene og motivet. Tre tall: i ro / starten / slutten av bevegelsen.')
    for sprak in SPRAK:
        sti = '' if sprak == 'en' else f'/{sprak}'
        print(f'\n== {sprak} ==')
        print(f"{'bredde':>6}  {'overskrift-racket':>17}  {'ingress-racket':>15}  {'tekst-ball':>12}  {'meny-racket':>12}  {'sti-nettbånd':>12}  {'blad synlig':>11}  ball")
        for bredde in BREDDER:
            ctx = nettleser.new_context(viewport={'width': bredde, 'height': 900})
            pg = ctx.new_page()
            pg.goto(f'{BASE}{sti}/table-tennis', wait_until='networkidle')
            pg.wait_for_timeout(250)
            m = pg.evaluate(JS, [FORMER, BALL_LUFT])
            ctx.close()

            def tre(former, tekster):
                return '/'.join(f"{min(m[t][f]['avstand'][x] for f in former for x in tekster):.0f}" for t, _ in TILSTANDER)

            # Ballen skal synes helt eller ikke i det hele tatt, gjennom hele bevegelsen
            synlig = [m[t]['ballSynlig'] for t, _ in TILSTANDER]
            if all(v == 1 for v in synlig):
                ball = 'synlig'
            elif all(v == 0 for v in synlig):
                ball = 'skjult'
            else:
                ball = 'DELVIS ' + '/'.join(f'{v * 100:.0f}%' for v in synlig)
                feil.append(f'{sprak} {bredde}: ballen er delvis synlig ({ball[7:]} i ro / starten / slutten av bevegelsen)')

            print(f"{bredde:>6}  {tre(('blad', 'skaft'), ('overskrift',)):>17}  {tre(('blad', 'skaft'), ('ingress', 'knapper')):>15}"
                  f"  {tre(('ball',), TEKSTER):>12}  {tre(('blad', 'skaft'), ('meny',)):>12}  {tre(('band',), ('sti',)):>12}  {m['ro']['blad']['synlig']:>11}  {ball}")
            for tilstand, navn in TILSTANDER:
                for form in MOTIV:
                    for tekst in TEKSTER:
                        d = m[tilstand][form]['avstand'][tekst]
                        if d < GRENSE:
                            feil.append(f'{sprak} {bredde}: {form} og {tekst} er {d:.0f} px fra hverandre ({navn})')
                # Under 768 er toningen over bildet jevn, så nettbåndet synes godt og må ikke ligge bak brødsmulestien
                d = m[tilstand]['band']['avstand']['sti']
                if bredde < 768 and d < GRENSE:
                    feil.append(f'{sprak} {bredde}: nettbåndet og brødsmulestien er {d:.0f} px fra hverandre ({navn})')
    nettleser.close()

print()
for linje in feil:
    print('FEIL  ' + linje)
print(f'{len(SPRAK) * len(BREDDER)} sider målt, {len(feil)} feil')
sys.exit(1 if feil else 0)

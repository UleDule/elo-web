"""Prøver figurene på ELO-siden i en nettleser: duellen, kurven, doubles og kalkulatoren.
Bruk: python elo_test.py <ut-mappe> [språk]   (språk: no, en, de, fr, es, ar, ja og så videre)"""
# Krever Python med playwright (og Pillow for bildene). Start siden først:
#   npx next dev -p 3456
# Annen adresse: sett miljøvariabelen ELO_WEB, for eksempel http://localhost:3457.
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ut = Path(sys.argv[1]); ut.mkdir(parents=True, exist_ok=True)
lang = sys.argv[2] if len(sys.argv) > 2 else 'no'
BASE = os.environ.get('ELO_WEB', 'http://localhost:3456')
# Engelsk ligger på roten, de andre språkene under hver sin mappe
STI = '' if lang == 'en' else f'/{lang}'
feil = []
antall = 0


def lik(navn, faktisk, ventet):
    global antall
    antall += 1
    if faktisk != ventet:
        feil.append(navn)
        print('FEIL', navn, ': fikk', repr(faktisk), 'ventet', repr(ventet))


def tall(tekst):
    return ''.join(c for c in tekst if c.isdigit() or c in '+−-')


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1280, 'height': 900}, device_scale_factor=1)
    konsoll = []
    pg.on('console', lambda m: konsoll.append(m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: konsoll.append(str(e)))
    pg.goto(f'{BASE}{STI}/elo-rating', wait_until='networkidle')

    # Duellen: 1100 mot 1000, K 32
    lik('start', [pg.inner_text('[data-testid=duel-rating-a]'), pg.inner_text('[data-testid=duel-rating-b]')], ['1100', '1000'])
    pg.click('[data-testid=duel-a]')
    pg.wait_for_timeout(900)
    lik('favoritten vinner', [pg.inner_text('[data-testid=duel-rating-a]'), pg.inner_text('[data-testid=duel-rating-b]')], ['1112', '988'])
    pg.screenshot(path=str(ut / f'elo-{lang}-duell-1.png'), clip={'x': 640, 'y': 100, 'width': 640, 'height': 560})
    pg.click('[data-testid=duel-b]')
    pg.wait_for_timeout(900)
    # 1112 mot 988: forventet for b er 1/(1+10^(124/400)) = 0,3288, så +21 og -21
    lik('utfordreren vinner', [pg.inner_text('[data-testid=duel-rating-a]'), pg.inner_text('[data-testid=duel-rating-b]')], ['1091', '1009'])
    pg.screenshot(path=str(ut / f'elo-{lang}-duell-2.png'), clip={'x': 640, 'y': 100, 'width': 640, 'height': 560})

    # Kurven: glidebryteren
    pg.locator('#curve-diff').scroll_into_view_if_needed()
    pg.locator('#curve-diff').fill('200')
    lik('kurve 200', tall(pg.inner_text('[data-testid=curve-chance]')), '76')
    pg.locator('#curve-diff').fill('-400')
    lik('kurve -400', tall(pg.inner_text('[data-testid=curve-chance]')), '9')
    pg.locator('#curve-diff').fill('0')
    lik('kurve 0', tall(pg.inner_text('[data-testid=curve-chance]')), '50')

    # Kalkulatoren
    pg.locator('#calc-a').scroll_into_view_if_needed()
    lik('kalkulator start', pg.eval_on_selector_all('[data-testid=calc-new]', 'e => e.map(x => x.textContent)'), ['1112', '988'])
    pg.locator('#calc-a').fill('1500')
    pg.locator('#calc-b').fill('1500')
    lik('kalkulator like', pg.eval_on_selector_all('[data-testid=calc-change]', 'e => e.map(x => x.textContent)'), ['+16', '−16'])
    # Egen K: siste valg i K-raden, 20 er ferdig utfylt
    pg.locator('#calculator fieldset').nth(1).locator('.seg button').last.click()
    lik('egen K 20', pg.eval_on_selector_all('[data-testid=calc-change]', 'e => e.map(x => x.textContent)'), ['+10', '−10'])
    pg.locator('#calc-k').fill('40')
    lik('egen K 40', pg.eval_on_selector_all('[data-testid=calc-change]', 'e => e.map(x => x.textContent)'), ['+20', '−20'])
    pg.wait_for_timeout(200)
    pg.screenshot(path=str(ut / f'elo-{lang}-egen-k.png'), clip={'x': 200, 'y': 0, 'width': 880, 'height': 900})
    pg.locator('#calc-k').fill('0')
    lik('egen K 0 er ugyldig', pg.eval_on_selector_all('[data-testid=calc-change]', 'e => e.map(x => x.textContent)'), ['?', '?'])
    pg.locator('#calculator fieldset').nth(1).locator('.seg button').nth(1).click()
    pg.locator('#calc-a').fill('9999')
    pg.wait_for_timeout(200)
    pg.screenshot(path=str(ut / f'elo-{lang}-kalkulator.png'), clip={'x': 200, 'y': 0, 'width': 880, 'height': 900})

    # Doubles: bytt vinner
    knapper = pg.locator('.dbl-teams ~ .seg button, .fig .seg button')
    lik('to valg i doubles', knapper.count() >= 2, True)
    siste = pg.locator('.fig:has(.dbl-teams) .seg button').nth(1)
    siste.scroll_into_view_if_needed()
    siste.click()
    pg.wait_for_timeout(300)
    tekst = pg.inner_text('.dbl-teams')
    lik('lag B vinner gir 14 poeng', ('+14' in tekst and '−14' in tekst and '1086' in tekst and '1164' in tekst), True)
    pg.locator('.fig:has(.dbl-teams)').screenshot(path=str(ut / f'elo-{lang}-doubles.png'))
    lik('ingen feil i konsollen', konsoll, [])
    b.close()

print(f'{antall} kontroller, {len(feil)} feil')
sys.exit(1 if feil else 0)

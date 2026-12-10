"""Prøver rankinglista i en nettleser: legger til spillere, registrerer kamper, endrer
innstillinger, angrer, eksporterer, tømmer og importerer. Tar bilder underveis.
Bruk: python liste_test.py <ut-mappe> [språk]   (språk: no, en, de, fr, es, ar, ja og så videre)"""
# Krever Python med playwright (og Pillow for bildene). Start siden først:
#   npx next dev -p 3456
# Annen adresse: sett miljøvariabelen ELO_WEB, for eksempel http://localhost:3457.
import json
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


def tabell(pg):
    return pg.eval_on_selector_all(
        '[data-testid="list-table"] tr[data-player]',
        'rows => rows.map(r => [r.dataset.player, r.querySelector("[data-cell=rating]").textContent.trim(),'
        ' r.querySelector("[data-cell=record]").textContent.trim(), r.querySelector("[data-cell=last]").textContent.trim()])',
    )


def fane(pg, navn):
    pg.click(f'#list-tab-{navn}')
    pg.wait_for_selector(f'[data-testid="list-{navn}"]')


def kamp(pg, a, b, utfall):
    fane(pg, 'match')
    pg.select_option('#list-a', label=a)
    pg.select_option('#list-b', label=b)
    pg.click(f'[data-outcome="{utfall}"]')
    pg.click('[data-testid="list-match"] button[type=submit]')
    pg.wait_for_timeout(80)


with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 1280, 'height': 900}, device_scale_factor=1, accept_downloads=True)
    pg = ctx.new_page()
    konsoll = []
    pg.on('console', lambda m: konsoll.append(m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: konsoll.append(str(e)))
    pg.goto(f'{BASE}{STI}/leaderboard', wait_until='networkidle')
    pg.wait_for_selector('[data-ready="true"]')

    # Tom liste: spillerfanen er valgt
    lik('fane ved start', pg.get_attribute('#list-tab-players', 'aria-selected'), 'true')
    lik('ingen rader', tabell(pg), [])

    for navn in ['Emma', 'Lucas']:
        pg.fill('#list-new-player', navn)
        pg.keyboard.press('Enter')
    lik('fanen blir stående på spillere', pg.get_attribute('#list-tab-players', 'aria-selected'), 'true')
    lik('to rader på 1000', tabell(pg), [['Emma', '1000', '0-0', ''], ['Lucas', '1000', '0-0', '']])
    pg.fill('#list-new-player', 'emma')
    pg.keyboard.press('Enter')
    lik('samme navn avvises', pg.locator('[data-testid="list-players"] [role=alert]').count(), 1)
    pg.fill('#list-new-player', '')
    for navn in ['Chen', 'Sofia', 'Maria Fernanda Olsen', 'James']:
        pg.fill('#list-new-player', navn)
        pg.keyboard.press('Enter')
    pg.wait_for_timeout(350); pg.screenshot(path=str(ut / f'liste-{lang}-1-spillere.png'), full_page=False)

    # Knappen under spillerne går til kampfanen
    pg.click('[data-testid="list-to-match"]')
    lik('kampfanen åpnes', pg.get_attribute('#list-tab-match', 'aria-selected'), 'true')
    pg.select_option('#list-a', label='Emma')
    pg.select_option('#list-b', label='Lucas')
    lik('ingen uavgjort før det er slått på', pg.locator('[data-outcome="draw"]').count(), 0)
    pg.click('[data-outcome="a"]')
    lik('forhåndsvisning', pg.eval_on_selector_all('[data-preview=after]', 'e => e.map(x => x.textContent)'), ['1016', '984'])
    pg.wait_for_timeout(350); pg.screenshot(path=str(ut / f'liste-{lang}-2-kamp.png'), full_page=False)
    pg.click('[data-testid="list-match"] button[type=submit]')
    pg.wait_for_timeout(80)
    lik('vinneren øverst og taperen nederst', [tabell(pg)[0][0], tabell(pg)[-1][0]], ['Emma', 'Lucas'])
    rader = {r[0]: r for r in tabell(pg)}
    lik('Emma etter første kamp', rader['Emma'][1:], ['1016', '1-0', '+16'])
    lik('Lucas etter første kamp', rader['Lucas'][1:], ['984', '0-1', '−16'])

    for a, bb, u in [('Chen', 'Sofia', 'a'), ('Emma', 'Chen', 'b'), ('Lucas', 'James', 'a'), ('Maria Fernanda Olsen', 'Emma', 'a'),
                     ('Sofia', 'James', 'b'), ('Chen', 'Maria Fernanda Olsen', 'a'), ('Emma', 'Sofia', 'a')]:
        kamp(pg, a, bb, u)
    lik('åtte kamper i historikken', pg.locator('[data-testid="list-history"] ol li').count(), 8)
    lik('summen av ratingene', sum(int(r[1]) for r in tabell(pg)), 6000)
    for bredde, hoyde, navn in [(1280, 900, 'bred'), (390, 780, 'smal')]:
        pg.set_viewport_size({'width': bredde, 'height': hoyde})
        pg.wait_for_timeout(250)
        pg.wait_for_timeout(350); pg.screenshot(path=str(ut / f'liste-{lang}-3-{navn}.png'), full_page=True)
        lik(f'ingen sidelengs rulling {navn}', pg.evaluate('document.documentElement.scrollWidth'), bredde)
    pg.set_viewport_size({'width': 1280, 'height': 900})

    # Innstillinger: navn, K-faktor og uavgjort
    fane(pg, 'settings')
    pg.fill('#list-name', 'Bordtennis på jobben')
    pg.click('[data-k="64"]')
    pg.check('#list-allow-draw')
    # Teksten slik den ble skrevet: lista viser navnet med store bokstaver (CSS), og på
    # tyrkisk blir stor i til İ, som Python gjør til i med prikk igjen.
    lik('navnet står øverst på lista', pg.text_content('[data-testid="list-table"] h2').strip().lower(), 'bordtennis på jobben')
    pg.wait_for_timeout(350); pg.screenshot(path=str(ut / f'liste-{lang}-4-innstillinger.png'), full_page=False)
    for_ = tabell(pg)
    kamp(pg, 'James', 'Lucas', 'draw')
    lik('uavgjort gir tre tall', all(r[2].count('-') == 2 for r in tabell(pg)), True)
    pg.click('[data-testid="list-undo"]')
    lik('angre gir tabellen fra før (med uavgjort i visningen)', [r[:2] for r in tabell(pg)], [r[:2] for r in for_])

    # Spillere: nytt navn, og fjerning som stoppes
    fane(pg, 'players')
    pg.click('[data-testid="list-player-list"] li:first-child [data-action="remove"]')
    lik('spiller med kamper fjernes ikke', pg.locator('[data-testid="list-player-list"] [role=alert]').count(), 1)
    pg.click('[data-testid="list-player-list"] li:first-child [data-action="rename"]')
    pg.fill('[data-testid="list-player-list"] li:first-child input', 'Emma L')
    pg.keyboard.press('Enter')
    lik('nytt navn i tabellen', 'Emma L' in [r[0] for r in tabell(pg)], True)
    pg.set_viewport_size({'width': 390, 'height': 780})
    pg.wait_for_timeout(200)
    pg.wait_for_timeout(350); pg.screenshot(path=str(ut / f'liste-{lang}-5-smal-spillere.png'), full_page=False)
    fane(pg, 'match')
    pg.wait_for_timeout(350); pg.screenshot(path=str(ut / f'liste-{lang}-6-smal-kamp.png'), full_page=False)
    fane(pg, 'settings')
    pg.wait_for_timeout(350); pg.screenshot(path=str(ut / f'liste-{lang}-7-smal-innstillinger.png'), full_page=False)
    pg.set_viewport_size({'width': 1280, 'height': 900})

    # Eksport, tøm, import
    for_ = tabell(pg)
    with pg.expect_download() as d:
        pg.click('[data-testid="list-export"]')
    fil = ut / 'eksport.json'
    d.value.save_as(str(fil))
    lik('filnavnet', d.value.suggested_filename, 'elo-rankings-list.json')
    data = json.loads(fil.read_text(encoding='utf-8'))
    lik('formatet', [data['format'], data['version'], data['name'], data['k'], data['allowDraw'], len(data['players']), len(data['matches'])],
        ['elo-rankings-list', 1, 'Bordtennis på jobben', 64, True, 6, 8])
    lik('ingen andre felt', sorted(data.keys()), ['allowDraw', 'format', 'k', 'matches', 'name', 'players', 'version'])
    pg.click('[data-testid="list-clear"]')
    pg.wait_for_timeout(350); pg.screenshot(path=str(ut / f'liste-{lang}-8-bekreft.png'), full_page=True)
    pg.click('[data-testid="list-confirm-yes"]')
    lik('tom etter tømming', tabell(pg), [])
    lik('lagringen er tom', pg.evaluate('localStorage.getItem("elo-rankings-list")'), None)
    pg.set_input_files('[data-testid="list-file"]', str(fil))
    pg.wait_for_selector('[data-testid="list-confirm-yes"]', timeout=3000)
    pg.click('[data-testid="list-confirm-yes"]')
    lik('import gir samme tabell', tabell(pg), for_)
    ugyldig = ut / 'ugyldig.json'
    ugyldig.write_text('{"format":"noe-annet"}', encoding='utf-8')
    pg.set_input_files('[data-testid="list-file"]', str(ugyldig))
    try:
        pg.wait_for_selector('[data-testid="list-import-error"]', timeout=3000)
    except Exception:
        pass
    lik('ugyldig fil gir melding', pg.locator('[data-testid="list-import-error"]').count(), 1)
    lik('og lista står', tabell(pg), for_)

    # Lista ligger der etter at siden lastes på nytt
    pg.reload(wait_until='networkidle')
    pg.wait_for_selector('[data-ready="true"]')
    lik('lista er der etter ny lasting', tabell(pg), for_)
    lik('kampfanen er valgt når det er spillere', pg.get_attribute('#list-tab-match', 'aria-selected'), 'true')
    lik('ingen feil i konsollen', konsoll, [])
    b.close()

print(f'{antall} kontroller, {len(feil)} feil')
sys.exit(1 if feil else 0)

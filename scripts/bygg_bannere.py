"""Tegner bannerne til idrettssidene: public/banners/<idrett>.svg

Bruk:  python scripts/bygg_bannere.py

Fire tegnede bilder, ett per idrettsside: en bordtennishall, et bordfotballbord, en
dartskive og et biljardbord. De brukes som banner bak toppen av idrettssidene og i
toppen av scoreboardet i telefonen, med appens lilla toning over, slik et eget
bannerbilde ser ut i appen. Bordtennishallen følger bildet appen selv har på
Premium-siden (_HallScenePainter i premium_illustrations.dart).

Tegnet, ikke foto: ingen lisens å tenke på, og skarpt i alle størrelser.
Lerretet er 1600 x 800. Det som kjennetegner idretten står litt til høyre for midten
og midt i høyden, så det er med både i en bred stripe og i et smalt utsnitt.
"""
import math
import random
from pathlib import Path

W, H = 1600, 800
UT = Path(__file__).resolve().parents[1] / "public" / "banners"


def lerp(a, b, t):
    return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)


def pkt(*punkter):
    return " ".join(f"{x:.1f},{y:.1f}" for x, y in punkter)


def flate(tl, tr, br, bl):
    """Gir en funksjon som finner et punkt på en firkant sett i perspektiv:
    u går fra venstre til høyre, v fra bakkant til forkant."""
    return lambda u, v: lerp(lerp(tl, tr, u), lerp(bl, br, u), v)


FILTRE = "".join(
    f'<filter id="b{n}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="{n}"/></filter>'
    for n in (2, 4, 8, 14, 24, 40)
)


def grad(navn, stopp, x1=0, y1=0, x2=0, y2=1, enhet="objectBoundingBox"):
    s = "".join(f'<stop offset="{o}" stop-color="{c}"{f" stop-opacity={chr(34)}{a}{chr(34)}" if a is not None else ""}/>' for o, c, a in stopp)
    return f'<linearGradient id="{navn}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" gradientUnits="{enhet}">{s}</linearGradient>'


def radial(navn, stopp, cx="50%", cy="50%", r="50%"):
    s = "".join(f'<stop offset="{o}" stop-color="{c}" stop-opacity="{a}"/>' for o, c, a in stopp)
    return f'<radialGradient id="{navn}" cx="{cx}" cy="{cy}" r="{r}">{s}</radialGradient>'


def lyspunkter(rnd, antall, farger, y0, y1, r0=12, r1=40, styrke=(0.10, 0.28)):
    """Uskarpe lyspunkter langt bak, som i et bilde tatt innendørs om kvelden."""
    ut = []
    for i in range(antall):
        r = r0 + rnd.random() * (r1 - r0)
        x = rnd.random() * W
        y = y0 + rnd.random() * (y1 - y0)
        a = styrke[0] + rnd.random() * (styrke[1] - styrke[0])
        ut.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.0f}" fill="{farger[i % len(farger)]}" opacity="{a:.2f}" filter="url(#b8)"/>')
    return "".join(ut)


VIGNETT = radial("vignett", [(0.45, "#000", 0), (1, "#000", 0.5)], r="75%")


def svg(defs, innhold):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" '
        f'preserveAspectRatio="xMidYMid slice"><defs>{FILTRE}{VIGNETT}{defs}</defs>{innhold}'
        f'<rect width="{W}" height="{H}" fill="url(#vignett)"/></svg>'
    )


# ---------------------------------------------------------------------------
# Bordtennis: en hall om kvelden
# ---------------------------------------------------------------------------
def bord(f, tykk, beinbunn, skala=1.0):
    """Et bordtennisbord på flaten f (u langs bordet, v fra bakkant til forkant)."""
    tl, tr, br, bl = f(0, 0), f(1, 0), f(1, 1), f(0, 1)
    ut = []
    # Skygge på gulvet
    mx, my = lerp(bl, br, 0.5)
    ut.append(f'<ellipse cx="{mx:.0f}" cy="{beinbunn - 6 * skala:.0f}" rx="{(br[0] - bl[0]) * 0.52:.0f}" ry="{26 * skala:.0f}" fill="#05070D" opacity="0.5" filter="url(#b14)"/>')
    # Bein: de bakre er kortere, de fremre går til gulvet
    for (x, y), bunn in ((f(0.07, 0.06), beinbunn - 62 * skala), (f(0.93, 0.06), beinbunn - 62 * skala),
                         (f(0.05, 0.97), beinbunn), (f(0.95, 0.97), beinbunn)):
        ut.append(f'<line x1="{x:.1f}" y1="{y:.1f}" x2="{x:.1f}" y2="{bunn:.1f}" stroke="#0B101C" stroke-width="{7 * skala:.1f}" stroke-linecap="round"/>')
    # Forkanten av plata
    ut.append(f'<polygon points="{pkt(bl, br, (br[0], br[1] + tykk), (bl[0], bl[1] + tykk))}" fill="#103650"/>')
    # Plata
    ut.append(f'<polygon points="{pkt(tl, tr, br, bl)}" fill="url(#plate)"/>')
    # Lyset fra taket ligger på plata
    ut.append(f'<polygon points="{pkt(tl, tr, br, bl)}" fill="url(#plateglans)"/>')
    # Hvite linjer: kant og midtlinje
    ut.append(f'<polygon points="{pkt(tl, tr, br, bl)}" fill="none" stroke="#EAF4FA" stroke-width="{3.2 * skala:.1f}" stroke-linejoin="round"/>')
    a, b = f(0, 0.5), f(1, 0.5)
    ut.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#EAF4FA" stroke-width="{1.8 * skala:.1f}" opacity="0.9"/>')
    # Nettet på tvers, midt på
    nb, nf = f(0.5, -0.03), f(0.5, 1.03)
    hb, hf = 20 * skala, 29 * skala
    ut.append(f'<polygon points="{pkt(nb, nf, (nf[0], nf[1] - hf), (nb[0], nb[1] - hb))}" fill="#0A0E18" opacity="0.62"/>')
    ut.append(f'<line x1="{nb[0]:.1f}" y1="{nb[1] - hb:.1f}" x2="{nf[0]:.1f}" y2="{nf[1] - hf:.1f}" stroke="#FFFFFF" stroke-width="{3.4 * skala:.1f}" stroke-linecap="round"/>')
    for (x, y), h in ((nb, hb), (nf, hf)):
        ut.append(f'<line x1="{x:.1f}" y1="{y:.1f}" x2="{x:.1f}" y2="{y - h:.1f}" stroke="#11161F" stroke-width="{4.5 * skala:.1f}" stroke-linecap="round"/>')
    return "".join(ut)


def bordtennis():
    rnd = random.Random(7)
    horisont = 470
    defs = (
        grad("vegg", [(0, "#0E1522", None), (0.62, "#232C3C", None), (1, "#2F3442", None)])
        + grad("gulv", [(0, "#7A3238", None), (0.4, "#58222B", None), (1, "#2A0F17", None)])
        + grad("plate", [(0, "#3391C8", None), (1, "#1A5B86", None)])
        + grad("plateglans", [(0, "#FFFFFF", 0.20), (0.5, "#FFFFFF", 0.0), (1, "#FFFFFF", 0.0)], x1=0.2, y1=0, x2=0.6, y2=1)
        + grad("stripe", [(0, "#FFFFFF", 0), (1, "#FFFFFF", 0.6)], x1=0, y1=0, x2=1, y2=0)
        + grad("sperre", [(0, "#27477A", None), (1, "#172C4E", None)])
    )
    o = [f'<rect width="{W}" height="{horisont}" fill="url(#vegg)"/>']
    o.append(lyspunkter(rnd, 24, ["#FFC46B", "#67E8F9", "#F472B6", "#FFE4A8"], 130, 400))
    # Lys i taket, to rekker: den bakre er mindre
    for rad, (y, bredde, glod, styrke) in enumerate(((112, 54, 44, 0.26), (58, 92, 74, 0.34))):
        antall = 9 if rad == 0 else 7
        for i in range(antall):
            x = W * (0.5 + (i - (antall - 1) / 2) * (0.118 if rad == 0 else 0.158))
            o.append(f'<circle cx="{x:.0f}" cy="{y}" r="{glod}" fill="#FFE6B0" opacity="{styrke}" filter="url(#b24)"/>')
            o.append(f'<rect x="{x - bredde / 2:.0f}" y="{y - bredde * 0.09:.0f}" width="{bredde}" height="{bredde * 0.18:.0f}" rx="{bredde * 0.09:.0f}" fill="#FFF6DC"/>')
    # Lave sperrer langs veggen, som rundt bordene i en hall
    for x in range(-40, W, 196):
        o.append(f'<rect x="{x}" y="{horisont - 50}" width="188" height="52" rx="3" fill="url(#sperre)"/>')
        o.append(f'<rect x="{x}" y="{horisont - 50}" width="188" height="3" fill="#4A72B5" opacity="0.8"/>')
    # Gulv, med gjenskinn fra lysene
    o.append(f'<rect y="{horisont}" width="{W}" height="{H - horisont}" fill="url(#gulv)"/>')
    for i in range(7):
        x = W * (0.5 + (i - 3) * 0.158)
        o.append(f'<ellipse cx="{x:.0f}" cy="{horisont + 70}" rx="46" ry="62" fill="#FFE6B0" opacity="0.13" filter="url(#b24)"/>')
    # Et bord lenger bak til venstre, litt uskarpt
    bak = flate((170, 452), (470, 446), (540, 520), (96, 530))
    o.append(f'<g opacity="0.72" filter="url(#b2)">{bord(bak, 5, 590, 0.5)}</g>')
    # Bordet foran, sett litt fra venstre
    f = flate((770, 424), (1310, 406), (1500, 600), (600, 640))
    o.append(bord(f, 11, 770))
    # Racket på bordet
    rx, ry = f(0.80, 0.66)
    o.append(
        f'<g transform="translate({rx:.0f} {ry:.0f}) rotate(32)">'
        '<ellipse cx="4" cy="9" rx="32" ry="20" fill="#06080F" opacity="0.4" filter="url(#b4)"/>'
        '<rect x="20" y="-6" width="36" height="12" rx="5" fill="#B77A3F"/>'
        '<rect x="20" y="-6" width="36" height="4" rx="2" fill="#D9A265"/>'
        '<ellipse cx="0" cy="0" rx="30" ry="21" fill="#D7263D"/>'
        '<ellipse cx="-7" cy="-6" rx="17" ry="9" fill="#F0566A" opacity="0.6"/>'
        "</g>"
    )
    # Ballen i lufta, med fartsstripe
    bx, by = f(0.60, -0.36)
    sx, sy = f(0.42, 0.05)
    o.append(f'<line x1="{sx:.0f}" y1="{sy:.0f}" x2="{bx:.0f}" y2="{by:.0f}" stroke="url(#stripe)" stroke-width="7" stroke-linecap="round" opacity="0.8"/>')
    o.append(f'<circle cx="{bx:.0f}" cy="{by:.0f}" r="9.5" fill="#FFB05C"/>')
    o.append(f'<circle cx="{bx - 3:.0f}" cy="{by - 3:.0f}" r="4" fill="#FFE2B8"/>')
    return svg(defs, "".join(o))


# ---------------------------------------------------------------------------
# Bordfotball: bordet sett fra langsiden, slik en spiller ser det
# ---------------------------------------------------------------------------
def figur(x, y, s, farge, mork, lys):
    """En spiller på stanga, sett på skrå ovenfra. (x, y) er der stanga går gjennom."""
    return (
        f'<g transform="translate({x:.1f} {y:.1f}) scale({s:.3f})">'
        '<ellipse cx="9" cy="33" rx="17" ry="7" fill="#04140C" opacity="0.42"/>'
        f'<rect x="-10" y="18" width="20" height="13" rx="5" fill="{mork}"/>'
        f'<rect x="-12" y="-7" width="24" height="31" rx="8" fill="{farge}"/>'
        f'<rect x="-12" y="-7" width="9" height="31" rx="4.5" fill="{lys}" opacity="0.5"/>'
        f'<circle cx="0" cy="-13" r="10.5" fill="{farge}"/>'
        f'<circle cx="-3.5" cy="-16.5" r="4.2" fill="{lys}" opacity="0.75"/>'
        "</g>"
    )


def bordfotball():
    rnd = random.Random(11)
    defs = (
        grad("rom", [(0, "#0F1119", None), (0.6, "#1C1A23", None), (1, "#141219", None)])
        + grad("bane", [(0, "#2C9560", None), (1, "#1C6A43", None)])
        + grad("tre", [(0, "#A8713F", None), (1, "#7C4B28", None)])
        + grad("treside", [(0, "#5E3519", None), (1, "#2B160A", None)])
        + grad("innvegg", [(0, "#EFE8D8", None), (1, "#C6BDA9", None)])
        + radial("lampe", [(0, "#FFE9B8", 0.5), (1, "#FFE9B8", 0)])
        + radial("banelys", [(0, "#FFFFFF", 0.24), (1, "#FFFFFF", 0)], cx="50%", cy="40%", r="55%")
    )
    o = [f'<rect width="{W}" height="{H}" fill="url(#rom)"/>']
    o.append(lyspunkter(rnd, 22, ["#FFC46B", "#FFE4A8", "#F9A8D4", "#93C5FD"], 40, 250, styrke=(0.08, 0.24)))
    o.append('<ellipse cx="860" cy="60" rx="560" ry="210" fill="url(#lampe)"/>')

    # Banen. u: langs bordet fra venstre mål til høyre, v: fra bakveggen og mot oss.
    FL, FR, NR, NL = (500, 296), (1220, 296), (1470, 664), (250, 664)
    f = flate(FL, FR, NR, NL)
    hb, hf = 40, 62  # veggenes høyde bak og foran

    def opp(p, h):
        return (p[0], p[1] - h)

    iFL, iFR, iNR, iNL = opp(FL, hb), opp(FR, hb), opp(NR, hf), opp(NL, hf)
    # Trekanten rundt, sett ovenfra: ytterhjørnene
    yFL, yFR = (iFL[0] - 30, iFL[1] - 18), (iFR[0] + 30, iFR[1] - 18)
    yNL, yNR = (iNL[0] - 46, iNL[1] + 26), (iNR[0] + 46, iNR[1] + 26)

    # Innsiden av veggene bak og i endene
    o.append(f'<polygon points="{pkt(iFL, iFR, FR, FL)}" fill="url(#innvegg)"/>')
    o.append(f'<polygon points="{pkt(iFL, FL, NL, iNL)}" fill="#D6CEBB"/>')
    o.append(f'<polygon points="{pkt(iFR, FR, NR, iNR)}" fill="#B2A994"/>')
    # Målene i endeveggene
    for kant, u in ((0, 0), (1, 1)):
        a, b = f(u, 0.34), f(u, 0.66)
        ha, hb_ = hb + (hf - hb) * 0.34, hb + (hf - hb) * 0.66
        o.append(f'<polygon points="{pkt(a, b, opp(b, hb_ * 0.62), opp(a, ha * 0.62))}" fill="#0B0E13"/>')
    # Duken og merkene
    o.append(f'<polygon points="{pkt(FL, FR, NR, NL)}" fill="url(#bane)"/>')
    o.append(f'<polygon points="{pkt(FL, FR, NR, NL)}" fill="url(#banelys)"/>')
    hvit = 'fill="none" stroke="#F2FBF5" stroke-width="4" stroke-linejoin="round" opacity="0.9"'
    o.append(f'<polygon points="{pkt(f(0.03, 0.06), f(0.97, 0.06), f(0.97, 0.94), f(0.03, 0.94))}" {hvit}/>')
    a, b = f(0.5, 0.06), f(0.5, 0.94)
    o.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" {hvit}/>')
    sirkel = [f(0.5 + 0.075 * math.cos(t / 28 * 2 * math.pi), 0.5 + 0.21 * math.sin(t / 28 * 2 * math.pi)) for t in range(28)]
    o.append(f'<polygon points="{pkt(*sirkel)}" {hvit}/>')
    for u0, u1 in ((0.03, 0.15), (0.85, 0.97)):
        o.append(f'<polygon points="{pkt(f(u0, 0.25), f(u1, 0.25), f(u1, 0.75), f(u0, 0.75))}" {hvit}/>')
    # Ballen
    bx, by = f(0.555, 0.56)
    o.append(f'<ellipse cx="{bx + 7:.0f}" cy="{by + 8:.0f}" rx="15" ry="6" fill="#04140C" opacity="0.5"/>')
    o.append(f'<circle cx="{bx:.0f}" cy="{by:.0f}" r="13" fill="#F4F4EE"/>')
    o.append(f'<circle cx="{bx - 4:.0f}" cy="{by - 4:.0f}" r="4.5" fill="#FFFFFF"/>')

    # Stengene går fra oss og innover. Oppstilling 1-2-3-5-5-3-2-1, annenhver farge
    # slik et ekte bord har det. Rødt lag står på vår side og har håndtakene mot oss.
    rod = ("#E5403F", "#9C1E25", "#FFA0A0")
    blaa = ("#3278EA", "#1A418C", "#9CC3FF")
    stenger = [(1, rod), (2, rod), (3, blaa), (5, rod), (5, blaa), (3, rod), (2, blaa), (1, blaa)]
    handtak = []
    for i, (antall, farger) in enumerate(stenger):
        u = (i + 1) / 9
        bak, foran = opp(f(u, 0), 24), opp(f(u, 1), 38)
        bak_ut = lerp(foran, bak, 1.17)  # enden som stikker ut bak bakveggen
        # Skyggen av stanga på duken
        s0, s1 = f(u, 0.02), f(u, 0.98)
        o.append(f'<line x1="{s0[0] + 8:.1f}" y1="{s0[1]:.1f}" x2="{s1[0] + 12:.1f}" y2="{s1[1]:.1f}" stroke="#04140C" stroke-width="7" stroke-linecap="round" opacity="0.2"/>')
        o.append(f'<line x1="{bak_ut[0]:.1f}" y1="{bak_ut[1]:.1f}" x2="{foran[0]:.1f}" y2="{foran[1]:.1f}" stroke="#AEB8C6" stroke-width="8" stroke-linecap="round"/>')
        o.append(f'<line x1="{bak_ut[0] - 2:.1f}" y1="{bak_ut[1]:.1f}" x2="{foran[0] - 2:.1f}" y2="{foran[1]:.1f}" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.85"/>')
        for n in range(antall):
            t = 0.5 if antall == 1 else 0.13 + n * 0.74 / (antall - 1)
            x, y = lerp(bak, foran, t)
            o.append(figur(x, y, 0.82 + 0.5 * t, *farger))
        if farger is blaa:
            g0, g1 = lerp(foran, bak, 1.08), lerp(foran, bak, 1.19)
            o.append(f'<line x1="{g0[0]:.1f}" y1="{g0[1]:.1f}" x2="{g1[0]:.1f}" y2="{g1[1]:.1f}" stroke="#15171D" stroke-width="13" stroke-linecap="round"/>')
        else:
            g0 = lerp(bak, foran, 1.13)
            g1 = lerp(bak, foran, 1.42)
            handtak.append(f'<line x1="{g0[0]:.1f}" y1="{g0[1]:.1f}" x2="{g1[0]:.1f}" y2="{g1[1]:.1f}" stroke="#15171D" stroke-width="26" stroke-linecap="round"/>'
                           f'<line x1="{g0[0] - 6:.1f}" y1="{g0[1]:.1f}" x2="{g1[0] - 6:.1f}" y2="{g1[1]:.1f}" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.16"/>')
            # Stanga fra veggen og ut til håndtaket
            handtak.insert(0, f'<line x1="{foran[0]:.1f}" y1="{foran[1]:.1f}" x2="{g0[0]:.1f}" y2="{g0[1]:.1f}" stroke="#AEB8C6" stroke-width="8"/>')

    # Trekanten øverst på veggene, og siden av kassa mot oss
    o.append(f'<polygon points="{pkt(yFL, yFR, iFR, iFL)}" fill="url(#tre)"/>')
    o.append(f'<polygon points="{pkt(yFL, iFL, iNL, yNL)}" fill="#8F5C32"/>')
    o.append(f'<polygon points="{pkt(yFR, yNR, iNR, iFR)}" fill="#774824"/>')
    o.append(f'<polygon points="{pkt(iNL, iNR, yNR, yNL)}" fill="url(#tre)"/>')
    o.append(f'<line x1="{iNL[0]:.0f}" y1="{iNL[1]:.0f}" x2="{iNR[0]:.0f}" y2="{iNR[1]:.0f}" stroke="#D6A46E" stroke-width="3" opacity="0.6"/>')
    o.append(f'<polygon points="{pkt(yNL, yNR, (yNR[0] - 16, H + 40), (yNL[0] + 16, H + 40))}" fill="url(#treside)"/>')
    o.append("".join(handtak))
    return svg(defs, "".join(o))


# ---------------------------------------------------------------------------
# Dart: skiva på en trevegg, med lys rett på
# ---------------------------------------------------------------------------
def sektor(cx, cy, r0, r1, a0, a1):
    """Et stykke av en ring mellom to vinkler (grader, 0 er rett opp)."""
    def p(r, a):
        t = math.radians(a - 90)
        return cx + r * math.cos(t), cy + r * math.sin(t)
    x0, y0 = p(r1, a0)
    x1, y1 = p(r1, a1)
    x2, y2 = p(r0, a1)
    x3, y3 = p(r0, a0)
    return (f"M{x0:.1f} {y0:.1f}A{r1} {r1} 0 0 1 {x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}"
            f"A{r0} {r0} 0 0 0 {x3:.1f} {y3:.1f}Z")


def pil(x, y, vinkel, farge, lys):
    """En pil som står i skiva, sett litt fra siden. (x, y) er spissen."""
    return (
        f'<g transform="translate({x:.0f} {y:.0f}) rotate({vinkel})">'
        '<line x1="6" y1="14" x2="150" y2="34" stroke="#000" stroke-width="12" stroke-linecap="round" opacity="0.28" filter="url(#b4)"/>'
        '<line x1="0" y1="0" x2="26" y2="0" stroke="#D5DBE4" stroke-width="3.2" stroke-linecap="round"/>'
        '<rect x="24" y="-6.5" width="58" height="13" rx="6" fill="#B9862F"/>'
        '<rect x="24" y="-6.5" width="58" height="5" rx="2.5" fill="#F0C56A"/>'
        '<rect x="34" y="-6.5" width="4" height="13" fill="#7C5518"/><rect x="46" y="-6.5" width="4" height="13" fill="#7C5518"/>'
        '<rect x="58" y="-6.5" width="4" height="13" fill="#7C5518"/>'
        '<line x1="82" y1="0" x2="126" y2="0" stroke="#1A1D24" stroke-width="5" stroke-linecap="round"/>'
        f'<path d="M118 0 L138 -24 L168 -24 L154 0 Z" fill="{farge}"/>'
        f'<path d="M118 0 L138 24 L168 24 L154 0 Z" fill="{lys}"/>'
        "</g>"
    )


def dart():
    rnd = random.Random(23)
    cx, cy = 1040, 392
    defs = (
        grad("trevegg", [(0, "#17100D", None), (0.55, "#2B1C15", None), (1, "#1A110D", None)])
        + radial("spot", [(0, "#FFE2A6", 0.62), (0.55, "#FFCF86", 0.2), (1, "#FFCF86", 0)])
        + radial("skivelys", [(0, "#FFFFFF", 0.22), (0.7, "#FFFFFF", 0.0), (1, "#000000", 0.25)], cx="42%", cy="34%", r="70%")
        + grad("skap", [(0, "#3A2417", None), (1, "#22140C", None)])
    )
    o = [f'<rect width="{W}" height="{H}" fill="url(#trevegg)"/>']
    # Panelet i veggen: loddrette bord
    for i, x in enumerate(range(0, W, 92)):
        o.append(f'<rect x="{x}" y="0" width="90" height="{H}" fill="{"#FFFFFF" if i % 2 else "#000000"}" opacity="{0.022 if i % 2 else 0.05}"/>')
        o.append(f'<line x1="{x}" y1="0" x2="{x}" y2="{H}" stroke="#000" stroke-width="2" opacity="0.32"/>')
    o.append(lyspunkter(rnd, 16, ["#FFC46B", "#FFE4A8", "#F59E0B", "#FCA5A5"], 80, 720, r0=14, r1=44, styrke=(0.05, 0.16)))
    # Lyset som står på skiva
    o.append(f'<ellipse cx="{cx}" cy="{cy - 30}" rx="560" ry="460" fill="url(#spot)"/>')
    # Tavla til venstre, med kritt
    o.append('<g opacity="0.9"><rect x="250" y="250" width="290" height="330" rx="10" fill="#5A3A22"/>'
             '<rect x="266" y="266" width="258" height="298" rx="4" fill="#1C2A27"/>'
             '<g stroke="#E9EFEA" stroke-width="5" stroke-linecap="round" opacity="0.72">'
             '<line x1="395" y1="286" x2="395" y2="546"/><line x1="290" y1="330" x2="500" y2="330"/>'
             '<path d="M304 372 h54 M304 404 h40 M304 436 h58 M304 468 h34 M304 500 h48" />'
             '<path d="M428 372 h46 M428 404 h58 M428 436 h38 M428 468 h52" />'
             "</g></g>")
    # Skapet rundt skiva
    o.append(f'<rect x="{cx - 322}" y="{cy - 322}" width="644" height="644" rx="22" fill="#0B0705" opacity="0.5" filter="url(#b14)" transform="translate(14 20)"/>')
    o.append(f'<rect x="{cx - 322}" y="{cy - 322}" width="644" height="644" rx="22" fill="url(#skap)"/>')
    o.append(f'<rect x="{cx - 300}" y="{cy - 300}" width="600" height="600" rx="12" fill="#161C1A"/>')
    # Skiva
    R = 262
    o.append(f'<circle cx="{cx + 10}" cy="{cy + 16}" r="{R}" fill="#000" opacity="0.55" filter="url(#b14)"/>')
    o.append(f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="#111316"/>')
    felt = 198  # ytterkanten av dobbelringen
    for i in range(20):
        a0, a1 = i * 18 - 9, i * 18 + 9
        mork = i % 2 == 0
        enkel = "#15171C" if mork else "#EADFC2"
        ring = "#D7263D" if mork else "#1E8B4D"
        o.append(f'<path d="{sektor(cx, cy, 18, felt, a0, a1)}" fill="{enkel}"/>')
        o.append(f'<path d="{sektor(cx, cy, felt - 15, felt, a0, a1)}" fill="{ring}"/>')
        o.append(f'<path d="{sektor(cx, cy, 108, 123, a0, a1)}" fill="{ring}"/>')
    # Ståltråden mellom feltene
    for i in range(20):
        t = math.radians(i * 18 + 9 - 90)
        o.append(f'<line x1="{cx + 18 * math.cos(t):.1f}" y1="{cy + 18 * math.sin(t):.1f}" x2="{cx + (felt + 6) * math.cos(t):.1f}" y2="{cy + (felt + 6) * math.sin(t):.1f}" stroke="#C9CFD8" stroke-width="1.6" opacity="0.8"/>')
    for r in (felt, felt - 15, 123, 108, 18, 8):
        o.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="#C9CFD8" stroke-width="1.6" opacity="0.8"/>')
    o.append(f'<circle cx="{cx}" cy="{cy}" r="18" fill="#1E8B4D"/><circle cx="{cx}" cy="{cy}" r="8" fill="#D7263D"/>')
    # Tallene rundt
    tall = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5]
    for i, n in enumerate(tall):
        t = math.radians(i * 18 - 90)
        x, y = cx + 231 * math.cos(t), cy + 231 * math.sin(t)
        o.append(f'<text x="{x:.1f}" y="{y:.1f}" font-family="Arial, Helvetica, sans-serif" font-size="32" font-weight="700" fill="#E3E6EA" text-anchor="middle" dominant-baseline="central">{n}</text>')
    # Lyset ligger på skiva
    o.append(f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="url(#skivelys)"/>')
    # Tre piler: trippel 20, rett ved, og en nær midten
    o.append(pil(cx - 6, cy - 116, -17, "#B85AFF", "#7C3AED"))
    o.append(pil(cx + 17, cy - 131, -8, "#B85AFF", "#7C3AED"))
    o.append(pil(cx + 30, cy - 12, -22, "#FF8A52", "#D9541E"))
    return svg(defs, "".join(o))


# ---------------------------------------------------------------------------
# Biljard: grønn duk, kuler og en kø
# ---------------------------------------------------------------------------
def kule(x, y, r, farge, nummer=None, stripe=False):
    ut = [f'<ellipse cx="{x + r * 0.42:.1f}" cy="{y + r * 0.62:.1f}" rx="{r * 1.02:.1f}" ry="{r * 0.5:.1f}" fill="#02160D" opacity="0.5" filter="url(#b4)"/>']
    if stripe:
        ut.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="#F4F1E8"/>')
        xl, xr, yt, yb = x - r * 0.893, x + r * 0.893, y - r * 0.45, y + r * 0.45
        ut.append(f'<path d="M{xl:.1f} {yt:.1f} Q{x:.1f} {y - r * 0.66:.1f} {xr:.1f} {yt:.1f} A{r:.1f} {r:.1f} 0 0 1 {xr:.1f} {yb:.1f} '
                  f'Q{x:.1f} {y + r * 0.74:.1f} {xl:.1f} {yb:.1f} A{r:.1f} {r:.1f} 0 0 1 {xl:.1f} {yt:.1f} Z" fill="{farge}"/>')
    else:
        ut.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{farge}"/>')
    if nummer is not None:
        ut.append(f'<circle cx="{x + r * 0.1:.1f}" cy="{y + r * 0.06:.1f}" r="{r * 0.4:.1f}" fill="#F7F5EE"/>')
        ut.append(f'<text x="{x + r * 0.1:.1f}" y="{y + r * 0.08:.1f}" font-family="Arial, Helvetica, sans-serif" font-size="{r * 0.56:.0f}" font-weight="700" fill="#15171C" text-anchor="middle" dominant-baseline="central">{nummer}</text>')
    # Skygge nede til høyre og blankt lys oppe til venstre
    ut.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="url(#kuleskygge)"/>')
    ut.append(f'<ellipse cx="{x - r * 0.4:.1f}" cy="{y - r * 0.5:.1f}" rx="{r * 0.25:.1f}" ry="{r * 0.15:.1f}" fill="#FFFFFF" opacity="0.85" transform="rotate(-36 {x - r * 0.4:.1f} {y - r * 0.5:.1f})"/>')
    return "".join(ut)


def biljard():
    rnd = random.Random(5)
    kant = 300  # der duken møter vanten bak
    defs = (
        grad("pub", [(0, "#0F0F16", None), (1, "#1D1614", None)])
        + grad("duk", [(0, "#22895A", None), (1, "#0E5637", None)])
        + radial("duklys", [(0, "#FFF3C8", 0.34), (0.6, "#FFF3C8", 0.08), (1, "#FFF3C8", 0)], cx="60%", cy="38%", r="55%")
        + grad("vant", [(0, "#8A5530", None), (1, "#4E2B14", None)])
        + grad("ko", [(0, "#E9C98F", None), (0.72, "#D2A866", None), (0.73, "#3A2313", None), (1, "#22130A", None)], x1=0, y1=0, x2=1, y2=0)
        + radial("kuleskygge", [(0.35, "#000000", 0), (1, "#000000", 0.42)], cx="36%", cy="30%", r="72%")
        + grad("skjerm", [(0, "#2C8A5B", None), (1, "#17573A", None)])
    )
    o = [f'<rect width="{W}" height="{H}" fill="url(#pub)"/>']
    o.append(lyspunkter(rnd, 18, ["#FFC46B", "#FFE4A8", "#F9A8D4", "#86EFAC"], 30, 210, styrke=(0.08, 0.24)))
    # Lampa over bordet: tre skjermer på en stang
    o.append('<rect x="640" y="0" width="640" height="9" fill="#2A1C12"/>')
    for x in (700, 960, 1220):
        o.append(f'<ellipse cx="{x}" cy="108" rx="150" ry="74" fill="#FFE9B8" opacity="0.34" filter="url(#b24)"/>')
        o.append(f'<line x1="{x}" y1="0" x2="{x}" y2="40" stroke="#2A1C12" stroke-width="5"/>')
        o.append(f'<path d="M{x - 30} 40 L{x + 30} 40 L{x + 92} 104 L{x - 92} 104 Z" fill="url(#skjerm)"/>')
        o.append(f'<ellipse cx="{x}" cy="104" rx="92" ry="9" fill="#FFF3C8"/>')
    # Vanten bak, med lommer og merker
    o.append(f'<rect x="0" y="{kant - 74}" width="{W}" height="60" fill="url(#vant)"/>')
    o.append(f'<rect x="0" y="{kant - 76}" width="{W}" height="4" fill="#C08A55" opacity="0.8"/>')
    for x in range(140, W, 212):
        o.append(f'<path d="M{x} {kant - 52} l9 9 l-9 9 l-9 -9 Z" fill="#F2E6C8" opacity="0.9"/>')
    o.append(f'<rect x="0" y="{kant - 16}" width="{W}" height="20" fill="#0C4A2F"/>')
    # Duken
    o.append(f'<rect x="0" y="{kant}" width="{W}" height="{H - kant}" fill="url(#duk)"/>')
    o.append(f'<rect x="0" y="{kant}" width="{W}" height="{H - kant}" fill="url(#duklys)"/>')
    o.append(f'<rect x="0" y="{kant}" width="{W}" height="26" fill="#000" opacity="0.22" filter="url(#b8)"/>')
    # Lommer i vanten
    for x in (118, 1010):
        o.append(f'<ellipse cx="{x}" cy="{kant - 6}" rx="62" ry="30" fill="#07090C"/>')
        o.append(f'<path d="M{x - 62} {kant - 6} A62 30 0 0 1 {x + 62} {kant - 6}" fill="none" stroke="#C08A55" stroke-width="5" opacity="0.8"/>')
    # Hodepunktet på duken
    o.append('<circle cx="560" cy="520" r="5" fill="#F2FBF5" opacity="0.6"/>')
    # Kulene: trekanten er nettopp sprengt
    r = 37
    kuler = [
        (1012, 474, "#F2C230", 1, False), (1094, 432, "#2456C8", 2, False), (1108, 520, "#D7263D", 3, False),
        (1190, 470, "#15171C", 8, False), (1216, 386, "#F08A24", 13, True), (1232, 572, "#6B3FA0", 4, False),
        (1318, 468, "#1E8B4D", 14, True), (1340, 610, "#7A1F2B", 7, False), (1420, 398, "#F2C230", 9, True),
        (1452, 540, "#2456C8", 10, True), (930, 620, "#D7263D", 11, True), (806, 398, "#F08A24", 5, False),
    ]
    for x, y, farge, nr, stripe in sorted(kuler, key=lambda k: k[1]):
        o.append(kule(x, y, r * (0.78 + (y - 380) / 620), farge, nr, stripe))
    # Den hvite og køen
    hx, hy = 620, 596
    o.append(f'<g transform="translate({hx - 58} {hy + 34}) rotate(159)">'
             '<rect x="0" y="-3" width="900" height="26" rx="10" fill="#02160D" opacity="0.4" filter="url(#b4)" transform="translate(0 18)"/>'
             '<path d="M0 -6 L900 -14 L900 14 L0 6 Z" fill="url(#ko)"/>'
             '<path d="M0 -6 L900 -14 L900 -8 L0 -3 Z" fill="#FFFFFF" opacity="0.28"/>'
             '<rect x="-16" y="-6" width="18" height="12" fill="#F4F1E8"/><rect x="-24" y="-6" width="9" height="12" rx="3" fill="#3B82C4"/>'
             "</g>")
    o.append(kule(hx, hy, r * 1.14, "#F7F5EE"))
    return svg(defs, "".join(o))


BILDER = {"table-tennis": bordtennis, "foosball": bordfotball, "darts": dart, "pool": biljard}


def main():
    UT.mkdir(parents=True, exist_ok=True)
    for navn, tegn in BILDER.items():
        fil = UT / f"{navn}.svg"
        fil.write_text(tegn(), encoding="utf-8", newline="\n")
        print(f"{fil.name}: {fil.stat().st_size / 1024:.1f} kB")


if __name__ == "__main__":
    main()

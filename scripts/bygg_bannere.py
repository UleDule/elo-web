"""Tegner bannerne til idrettssidene: public/banners/<idrett>.svg

Bruk:  python scripts/bygg_bannere.py

Fire tegnede bilder, ett per idrettsside: et bordtennisbord med racket og ball, et
bordfotballbord, en dartskive og et biljardbord. De brukes som banner bak toppen av
idrettssidene, i toppen av scoreboardet i telefonen og i flisene som lenker til
idrettssidene, med appens lilla toning over, slik et eget bannerbilde ser ut i appen.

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
# Bordtennis: tett på nettet, med en racket lent mot det og en ball på plata
# ---------------------------------------------------------------------------
# Kameraet står lavt ved enden av bordet og ser rett mot nettet. Alt regnes ut fra
# ekte mål, så perspektivet stemmer. Mål i meter: x mot høyre, y innover og z opp.
# Bordplata ligger i z = 0.
TT_KAMERA = (0.10, 0.0, 0.33)
TT_BRENNVIDDE = 1500.0       # i piksler
TT_MIDT, TT_HORISONT = 800.0, 80.0
TT_NETT = 1.10               # avstanden fra kameraet til nettet
TT_BAKKANT = TT_NETT + 1.37  # halve bordet er 1,37 m langt
TT_HALV_BREDDE = 0.7625
TT_NETTHOYDE = 0.1525
TT_BANDHOYDE = 0.016         # det hvite båndet øverst på nettet
TT_LYS = (0.14, -0.60)       # så langt flytter skyggen seg per meter høyde: lyset kommer bakfra
# Hvor racketen og ballen står, målt fra midtlinja. Utsnittene på siden er stilt inn
# etter dette (site.css, og BANNER_ZOOM i app/site/mock/data.ts): racketen står mellom
# overskriften og telefonen, og ballen ligger bak telefonen på bred skjerm.
# scripts/nettleser/banner_avstand.py måler at de ikke kommer borti teksten på siden.
TT_RACKET_X = 0.160
TT_BALL_X = 0.260


def tt(x, y, z=0.0):
    """Punktet (x, y, z) i rommet, slik kameraet ser det."""
    d = y - TT_KAMERA[1]
    return (TT_MIDT + TT_BRENNVIDDE * (x - TT_KAMERA[0]) / d, TT_HORISONT + TT_BRENNVIDDE * (TT_KAMERA[2] - z) / d)


class Racket:
    """En racket som står på enden av skaftet og heller bakover. Racketens egne mål:
    u på tvers, v fra enden av skaftet og opp, w ut fra forsiden."""

    def __init__(self, basis, tilt, rull):
        ct, st = math.cos(tilt), math.sin(tilt)
        cr, sr = math.cos(rull), math.sin(rull)
        self.basis = basis
        self.u = (cr, sr * ct, sr * st)
        self.v = (-sr, cr * ct, cr * st)
        self.n = (0.0, -st, ct)

    def rom(self, u, v, w=0.0):
        return tuple(self.basis[i] + u * self.u[i] + v * self.v[i] + w * self.n[i] for i in range(3))

    def bilde(self, punkter, w=0.0):
        return [tt(*self.rom(u, v, w)) for u, v in punkter]

    def skygge(self, punkter):
        """Skyggen punktene kaster på bordplata."""
        ut = []
        for u, v in punkter:
            x, y, z = self.rom(u, v)
            ut.append(tt(x + TT_LYS[0] * z, y + TT_LYS[1] * z))
        return ut


def bue(cu, cv, ru, rv, fra, til, n=48):
    """Punkter på en ellipse. Vinkelen regnes i grader fra toppen og med klokka."""
    vinkler = (math.radians(fra + (til - fra) * i / n) for i in range(n + 1))
    return [(cu + ru * math.sin(a), cv + rv * math.cos(a)) for a in vinkler]


def omriss(punkter):
    """Det konvekse omrisset rundt punktene."""
    p = sorted(set((round(x, 2), round(y, 2)) for x, y in punkter))

    def halvdel(rekke):
        ut = []
        for q in rekke:
            while len(ut) >= 2 and (ut[-1][0] - ut[-2][0]) * (q[1] - ut[-2][1]) - (ut[-1][1] - ut[-2][1]) * (q[0] - ut[-2][0]) <= 0:
                ut.pop()
            ut.append(q)
        return ut

    return halvdel(p)[:-1] + halvdel(p[::-1])[:-1]


def skaft_bredde(v):
    """Halve bredden av skaftet i høyden v: smalest på midten og bredere mot enden."""
    if v < 0.060:
        return 0.0120 + 0.0052 * ((0.060 - v) / 0.060) ** 2
    return 0.0120 + 0.0014 * ((v - 0.060) / 0.037) ** 2


SKAFT_V = (0.004, 0.010, 0.018, 0.028, 0.040, 0.052, 0.064, 0.076, 0.088, 0.097)


def skaft_omriss():
    """Skaftet sett forfra, med en bue opp på bladet."""
    hoyre = [(skaft_bredde(v), v) for v in SKAFT_V]
    topp = [(skaft_bredde(0.097) * math.cos(math.radians(a)), 0.097 + 0.015 * math.sin(math.radians(a))) for a in range(10, 171, 10)]
    venstre = [(-u, v) for u, v in reversed(hoyre)]
    bunn = [(-0.0135, 0.0008), (-0.0070, -0.0006), (0.0070, -0.0006), (0.0135, 0.0008)]
    return hoyre + topp + venstre + bunn


def skaft_stripe(fra, til, topp=0.097):
    """En stripe langs skaftet. fra og til er andeler av bredden: -1 er venstre kant, 1 er høyre."""
    hoyder = [v for v in SKAFT_V if v < topp] + [topp]
    return [(skaft_bredde(v) * fra, v) for v in hoyder] + [(skaft_bredde(v) * til, v) for v in reversed(hoyder)]


def tt_racket():
    """Racketen lener seg mot nettet. Enden av skaftet står på plata 10 cm foran nettet."""
    return Racket((TT_RACKET_X, TT_NETT - 0.10, 0.008), math.atan2(TT_NETTHOYDE, 0.10), math.radians(-7))


# Bladet er en ellipse som går over i halsen ned mot skaftet
TT_BLAD = bue(0, 0.180, 0.0755, 0.080, -161, 161, n=72) + [(0.0150, 0.094), (-0.0150, 0.094)]


def tt_ball():
    """Ballen ligger inntil nettet, til høyre for racketen: midten i bildet, og radien."""
    y, r = TT_NETT - 0.060, 0.020
    cx, cy = tt(TT_BALL_X, y, r)
    return cx, cy, TT_BRENNVIDDE * r / (y - TT_KAMERA[1])


def tt_omriss():
    """Omrisset av bladet, skaftet, ballen og nettbåndet, slik de ligger i bildet.
    scripts/nettleser/banner_avstand.py måler avstanden fra dem til teksten på siden."""
    rk = tt_racket()
    skaft = skaft_omriss()
    cx, cy, r = tt_ball()
    topp = tt(0, TT_NETT, TT_NETTHOYDE)[1]
    bunn = tt(0, TT_NETT, TT_NETTHOYDE - TT_BANDHOYDE)[1]
    return {
        "blad": rk.bilde(TT_BLAD),
        "skaft": omriss(rk.bilde(skaft, -0.0115) + rk.bilde(skaft, 0.0115)),
        "ball": [(cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a))) for a in range(0, 360, 8)],
        "band": [(0, topp), (W, topp), (W, bunn), (0, bunn)],
    }


def bordtennis():
    rnd = random.Random(7)
    y_topp = tt(0, TT_NETT, TT_NETTHOYDE)[1]
    y_band = tt(0, TT_NETT, TT_NETTHOYDE - TT_BANDHOYDE)[1]
    y_fot = tt(0, TT_NETT)[1]
    # Sperrene står 6,5 m unna, og er like høye som bordet
    y_sperre = TT_HORISONT + TT_BRENNVIDDE * TT_KAMERA[2] / 6.5
    y_gulv = TT_HORISONT + TT_BRENNVIDDE * (TT_KAMERA[2] + 0.76) / 6.5

    defs = (
        grad("vegg", [(0, "#0A0F1A", None), (1, "#182033", None)])
        + grad("sperre", [(0, "#23427A", None), (0.5, "#172E5A", None), (1, "#10213F", None)])
        + grad("gulv", [(0, "#4A1F2A", None), (1, "#2E111B", None)])
        + grad("bakplate", [(0, "#4BA3D8", None), (1, "#2F84BC", None)])
        + grad("plate", [(0, "#2E83BD", None), (0.5, "#22699C", None), (1, "#164A72", None)])
        + radial("platelys", [(0, "#FFFFFF", 0.22), (0.5, "#FFFFFF", 0.06), (1, "#FFFFFF", 0)], cx="56%", cy="0%", r="72%")
        + grad("nettband", [(0, "#FFFFFF", None), (0.55, "#F1F5FA", None), (1, "#C4D0DE", None)])
        + '<pattern id="maske" width="14" height="14" patternUnits="userSpaceOnUse">'
          '<path d="M0 0.5H14M0.5 0V14" stroke="#060A12" stroke-width="1.5" opacity="0.34" fill="none"/></pattern>'
        + grad("gummi", [(0, "#F2505F", None), (0.5, "#D82D42", None), (1, "#A21A2C", None)], x1=0.1, y1=0, x2=0.9, y2=1)
        + grad("gummiglans", [(0, "#FFFFFF", 0.30), (0.42, "#FFFFFF", 0.05), (1, "#FFFFFF", 0)], x1=0.05, y1=0, x2=0.7, y2=0.9)
        + grad("tre", [(0, "#EBCB96", None), (1, "#C79C60", None)])
        + grad("skaft", [(0, "#D9A465", None), (0.55, "#C68D4F", None), (1, "#A8733A", None)])
        + radial("ball", [(0, "#FFD596", 1), (0.42, "#FFA23C", 1), (1, "#D56810", 1)], cx="36%", cy="30%", r="74%")
    )

    o = [f'<rect width="{W}" height="{H}" fill="url(#vegg)"/>']
    # Taklys og lyspunkter langt bak, helt uskarpe
    for x, y, r, a in ((150, 52, 130, 0.30), (560, 30, 170, 0.40), (1010, 36, 170, 0.40), (1440, 56, 130, 0.30)):
        o.append(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r * 0.46:.0f}" fill="#FFE6BC" opacity="{a}" filter="url(#b40)"/>')
    o.append(lyspunkter(rnd, 10, ["#FFC46B", "#93C5FD", "#F9A8D4", "#FFE4A8"], 34, y_sperre - 30, r0=16, r1=36, styrke=(0.08, 0.2)))
    # Sperrene bak bordet og gulvet foran dem, uskarpt
    bak = [f'<rect x="-60" y="{y_sperre:.0f}" width="{W + 120}" height="{y_gulv - y_sperre + 4:.0f}" fill="url(#sperre)"/>',
           f'<rect x="-60" y="{y_sperre:.0f}" width="{W + 120}" height="6" fill="#7EA2DC" opacity="0.45"/>']
    for x in range(-130, W + 200, 323):
        bak.append(f'<rect x="{x}" y="{y_sperre:.0f}" width="7" height="{y_gulv - y_sperre:.0f}" fill="#081226" opacity="0.5"/>')
    bak.append(f'<rect x="-60" y="{y_gulv:.0f}" width="{W + 120}" height="{y_fot - y_gulv + 30:.0f}" fill="url(#gulv)"/>')
    o.append(f'<g filter="url(#b8)">{"".join(bak)}</g>')

    # Den andre halvdelen av bordet, bak nettet
    b, n, hb = TT_BAKKANT, TT_NETT, TT_HALV_BREDDE
    annen = [f'<polygon points="{pkt(tt(-hb, b), tt(hb, b), tt(hb, n), tt(-hb, n))}" fill="url(#bakplate)"/>']
    for x0, x1 in ((-hb, -hb + 0.02), (hb - 0.02, hb), (-0.0015, 0.0015)):
        annen.append(f'<polygon points="{pkt(tt(x0, b), tt(x1, b), tt(x1, n), tt(x0, n))}" fill="#F4FAFF" opacity="0.9"/>')
    annen.append(f'<polygon points="{pkt(tt(-hb, b), tt(hb, b), tt(hb, b - 0.02), tt(-hb, b - 0.02))}" fill="#F4FAFF" opacity="0.9"/>')
    o.append(f'<g filter="url(#b2)">{"".join(annen)}</g>')

    # Plata foran nettet, med lys fra taket og midtlinja
    o.append(f'<rect x="0" y="{y_fot:.1f}" width="{W}" height="{H - y_fot:.1f}" fill="url(#plate)"/>')
    o.append(f'<rect x="0" y="{y_fot:.1f}" width="{W}" height="{H - y_fot:.1f}" fill="url(#platelys)"/>')
    naer = TT_KAMERA[1] + TT_BRENNVIDDE * TT_KAMERA[2] / (H + 40 - TT_HORISONT)  # der plata går ut av bildet nederst
    o.append(f'<polygon points="{pkt(tt(-0.0015, n), tt(0.0015, n), tt(0.0015, naer), tt(-0.0015, naer))}" fill="#F4FAFF" opacity="0.9"/>')

    # Nettet: masker, hvitt bånd øverst og skygge på plata
    o.append(f'<rect x="-20" y="{y_fot - 3:.1f}" width="{W + 40}" height="24" fill="#06101C" opacity="0.4" filter="url(#b8)"/>')
    o.append(f'<rect x="0" y="{y_band:.1f}" width="{W}" height="{y_fot - y_band:.1f}" fill="#0A1322" opacity="0.36"/>')
    o.append(f'<rect x="0" y="{y_band:.1f}" width="{W}" height="{y_fot - y_band:.1f}" fill="url(#maske)"/>')
    o.append(f'<rect x="0" y="{y_fot - 3:.1f}" width="{W}" height="3.2" fill="#070B14" opacity="0.75"/>')
    o.append(f'<rect x="0" y="{y_band:.1f}" width="{W}" height="8" fill="#04080F" opacity="0.28"/>')
    o.append(f'<rect x="0" y="{y_topp:.1f}" width="{W}" height="{y_band - y_topp:.1f}" fill="url(#nettband)"/>')

    rk = tt_racket()
    blad = TT_BLAD
    gummi = [(u, v) for u, v in bue(0, 0.180, 0.0745, 0.079, -180, 180, n=120) if v >= 0.1135]
    skaft = skaft_omriss()
    fx, fy = tt(*rk.rom(0, 0, -0.0115))
    o.append(f'<g filter="url(#b8)" opacity="0.5"><polygon points="{pkt(*rk.skygge(blad))}" fill="#030A14"/>'
             f'<polygon points="{pkt(*rk.skygge(skaft))}" fill="#030A14"/></g>')
    o.append(f'<ellipse cx="{fx + 8:.1f}" cy="{fy + 2:.1f}" rx="34" ry="8" fill="#030A14" opacity="0.55" filter="url(#b4)"/>')
    # Kanten av bladet: svart gummi bak og tre i midten
    o.append(f'<polygon points="{pkt(*rk.bilde(blad, -0.0055))}" fill="#15171D"/>')
    o.append(f'<polygon points="{pkt(*rk.bilde(blad))}" fill="url(#tre)"/>')
    # Rød gummi foran, med rett kant nederst der skaftet begynner
    o.append(f'<polygon points="{pkt(*rk.bilde(gummi, 0.002))}" fill="url(#gummi)"/>')
    o.append(f'<polygon points="{pkt(*rk.bilde(gummi, 0.002))}" fill="url(#gummiglans)"/>')
    glans = bue(-0.020, 0.212, 0.034, 0.026, -180, 180, n=40)
    o.append(f'<polygon points="{pkt(*rk.bilde(glans, 0.002))}" fill="#FFFFFF" opacity="0.13" filter="url(#b14)"/>')
    # Skaftet: sidene først, så forsiden med en mørkere stripe i midten
    o.append(f'<polygon points="{pkt(*omriss(rk.bilde(skaft, -0.0115) + rk.bilde(skaft, 0.0115)))}" fill="#4A2A12"/>')
    o.append(f'<polygon points="{pkt(*rk.bilde(skaft, 0.0115))}" fill="url(#skaft)"/>')
    # Lys kant mot lyset, mørk kant på den andre siden, og en mørkere list i midten
    for fra, til, farge, styrke, topp in ((-1, -0.66, "#F6D9A6", 0.6, 0.097), (0.6, 1, "#5E3718", 0.6, 0.097), (-0.27, 0.27, "#8B4A24", 0.92, 0.106)):
        o.append(f'<polygon points="{pkt(*rk.bilde(skaft_stripe(fra, til, topp), 0.0115))}" fill="{farge}" opacity="{styrke}"/>')
    o.append(f'<polygon points="{pkt(*rk.bilde(skaft_stripe(-0.27, -0.17, 0.106), 0.0115))}" fill="#C27A45" opacity="0.8"/>')

    # Ballen ligger inntil nettet
    cx, cy, r = tt_ball()
    o.append(f'<ellipse cx="{cx + r * 0.46:.1f}" cy="{cy + r * 0.92:.1f}" rx="{r * 1.1:.1f}" ry="{r * 0.34:.1f}" fill="#030A14" opacity="0.5" filter="url(#b4)"/>')
    o.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="url(#ball)"/>')
    o.append(f'<ellipse cx="{cx - r * 0.36:.1f}" cy="{cy - r * 0.42:.1f}" rx="{r * 0.24:.1f}" ry="{r * 0.15:.1f}" fill="#FFFFFF" opacity="0.8" transform="rotate(-36 {cx - r * 0.36:.1f} {cy - r * 0.42:.1f})"/>')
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
# Kulene ligger vendt hver sin vei, som på et ekte bord: tallet står i en hvit flekk
# et sted på kula og kan peke mot kameraet, ut til siden eller nesten bort. Alt regnes
# ut som på en kule sett rett forfra: x mot høyre, y opp og z mot kameraet.
KULE_FLEKK = math.asin(0.40)   # fra midten av tallflekken til kanten av den, som vinkel
KULE_STRIPE = math.asin(0.56)  # halve bredden på stripa, som vinkel fra midten av stripa


def kule_vend(lengde, bredde, vri):
    """Retningen tallet peker, og hva som er høyre og opp for tallet. Vinkler i grader:
    (0, 0) peker rett mot kameraet, lengde dreier tallet mot høyre og bredde oppover.
    vri dreier tallet rundt sin egen retning (mot klokka)."""
    lo, br, vr = (math.radians(v) for v in (lengde, bredde, vri))
    n = (math.sin(lo) * math.cos(br), math.sin(br), math.cos(lo) * math.cos(br))
    ost = (math.cos(lo), 0.0, -math.sin(lo))
    nord = (-math.sin(lo) * math.sin(br), math.cos(br), -math.cos(lo) * math.sin(br))
    hoyre = tuple(math.cos(vr) * o + math.sin(vr) * q for o, q in zip(ost, nord))
    opp = tuple(-math.sin(vr) * o + math.cos(vr) * q for o, q in zip(ost, nord))
    return n, hoyre, opp


def kule_felt(x, y, r, n, vinkel, farge):
    """Et rundt felt på kula (tallflekken, eller den hvite enden på en stripet kule) slik
    det ser ut fra kameraet. n peker mot midten av feltet, og vinkel er hvor langt feltet
    når fra midten. Feltet tegnes innenfor kulas omriss (det klippes der), så et felt som
    går rundt kanten kan tegnes for stort utover."""
    sa, ca = math.sin(vinkel), math.cos(vinkel)
    nx, ny, nz = n
    if nz <= -sa + 1e-6:
        return ""  # helt på baksiden
    flat = math.hypot(nx, ny)
    if nz >= sa - 1e-6:
        # Hele feltet er synlig: en ellipse, trykt flat i retningen ut mot kanten
        cx, cy = x + r * ca * nx, y - r * ca * ny
        if flat < 1e-6:
            return f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r * sa:.1f}" fill="{farge}"/>'
        rot = math.degrees(math.atan2(-ny, nx))
        return (f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{r * sa * nz:.1f}" ry="{r * sa:.1f}" '
                f'transform="rotate({rot:.1f} {cx:.1f} {cy:.1f})" fill="{farge}"/>')
    # Feltet går rundt kanten. u ligger langs kanten og v peker mot kameraet, så randen
    # er synlig der sin(t) er over en grense.
    u = (-ny / flat, nx / flat, 0.0)
    v = (-nz * nx / flat, -nz * ny / flat, flat)
    grense = max(-1.0, min(1.0, -ca * nz / (sa * flat)))
    t1 = math.asin(grense)
    t2 = math.pi - t1
    punkter = []
    for i in range(41):
        t = t1 + (t2 - t1) * i / 40
        px = ca * nx + sa * (math.cos(t) * u[0] + math.sin(t) * v[0])
        py = ca * ny + sa * (math.cos(t) * u[1] + math.sin(t) * v[1])
        punkter.append((x + r * px, y - r * py))
    # Tilbake utenom omrisset, forbi punktet på kanten som ligger nærmest midten av feltet
    midt = math.atan2(-ny, nx)

    def fra_midt(punkt):
        d = math.atan2(punkt[1] - y, punkt[0] - x) - midt
        return (d + math.pi) % (2 * math.pi) - math.pi

    d2, d1 = fra_midt(punkter[-1]), fra_midt(punkter[0])
    for i in range(13):
        d = midt + d2 + (d1 - d2) * i / 12
        punkter.append((x + 1.5 * r * math.cos(d), y + 1.5 * r * math.sin(d)))
    return f'<polygon points="{pkt(*punkter)}" fill="{farge}"/>'


def kule_tall(x, y, r, n, hoyre, opp, nummer):
    """Tallet i flekken, lagt på kula: det følger flaten, så det blir smalere mot kanten."""
    if n[2] < 0.22:
        return ""
    m = (hoyre[0], -hoyre[1], -opp[0], opp[1], x + r * n[0], y - r * n[1])
    return (f'<text transform="matrix({m[0]:.3f} {m[1]:.3f} {m[2]:.3f} {m[3]:.3f} {m[4]:.1f} {m[5]:.1f})" y="{r * 0.02:.1f}" '
            f'font-family="Arial, Helvetica, sans-serif" font-size="{r * 0.56:.0f}" font-weight="700" fill="#15171C" '
            f'text-anchor="middle" dominant-baseline="central">{nummer}</text>')


def kule(x, y, r, farge, nummer=None, stripe=False, vend=(0, 0, 0)):
    """En biljardkule. vend er (lengde, bredde, vri) for tallet, se kule_vend. På en
    stripet kule går stripa rundt kula gjennom tallet, og tallet står rett på stripa."""
    n, hoyre, opp = kule_vend(*vend)
    bak = tuple(-k for k in n)
    ut = [f'<ellipse cx="{x + r * 0.42:.1f}" cy="{y + r * 0.62:.1f}" rx="{r * 1.02:.1f}" ry="{r * 0.5:.1f}" fill="#02160D" opacity="0.5" filter="url(#b4)"/>']
    klipp = f"kule{x:.0f}x{y:.0f}"
    ut.append(f'<clipPath id="{klipp}"><circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}"/></clipPath><g clip-path="url(#{klipp})">')
    ut.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{farge}"/>')
    if stripe:
        # Kula er hvit med en farget stripe: de to hvite endene ligger på hver sin side av stripa
        for ende in (opp, tuple(-k for k in opp)):
            ut.append(kule_felt(x, y, r, ende, math.pi / 2 - KULE_STRIPE, "#F4F1E8"))
    if nummer is not None:
        # Tallet står to steder, rett overfor hverandre
        ut.append(kule_felt(x, y, r, n, KULE_FLEKK, "#F7F5EE"))
        ut.append(kule_felt(x, y, r, bak, KULE_FLEKK, "#F7F5EE"))
        ut.append(kule_tall(x, y, r, n, hoyre, opp, nummer))
        ut.append(kule_tall(x, y, r, bak, tuple(-k for k in hoyre), opp, nummer))
    ut.append("</g>")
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
    # Hver kule: plass, farge, tall, stripet eller hel, og hvilken vei tallet vender
    # (lengde, bredde, vri, se kule_vend). Noen viser tallet mot kameraet, andre har det
    # ut mot siden eller oppå, slik kuler blir liggende etter et støt.
    r = 37
    kuler = [
        (1012, 474, "#F2C230", 1, False, (-16, -12, -14)),
        (1094, 432, "#2456C8", 2, False, (54, -6, 24)),
        (1108, 520, "#D7263D", 3, False, (22, 44, -8)),
        (1190, 470, "#15171C", 8, False, (14, 4, -10)),
        (1216, 386, "#F08A24", 13, True, (-46, -16, 40)),
        (1232, 572, "#6B3FA0", 4, False, (-52, -24, -30)),
        (1318, 468, "#1E8B4D", 14, True, (66, -10, 62)),
        (1340, 610, "#7A1F2B", 7, False, (58, 24, 12)),
        (1420, 398, "#F2C230", 9, True, (30, 30, -40)),
        (1452, 540, "#2456C8", 10, True, (40, -30, 75)),
        (930, 620, "#D7263D", 11, True, (20, -12, 16)),
        (806, 398, "#F08A24", 5, False, (38, -14, -22)),
    ]
    for x, y, farge, nr, stripe, vend in sorted(kuler, key=lambda k: k[1]):
        o.append(kule(x, y, r * (0.78 + (y - 380) / 620), farge, nr, stripe, vend))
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

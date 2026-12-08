# Lager ChatGPT-promptene for å oversette ELO-siden og idrettssidene til språkene
# som ennå ikke har dem. Én prompt per sidetype. Kjør på nytt når nb.ts endres.
#
#   python scripts/lag_chatgpt_prompter.py <ut-mappe> <mappe med appens ARB-filer>
#
# Eksempel:
#   python scripts/lag_chatgpt_prompter.py \
#     "C:/Prosjekter/FlutterProsjekter/ELO/elo_rankings/dashboard/synlighet" \
#     "C:/Prosjekter/FlutterProsjekter/ELO/elo_rankings/lib/l10n"
import io
import json
import os
import re
import sys

ROT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UT = sys.argv[1]
ARB = sys.argv[2]

# Språkene som mangler ELO-siden og idrettssidene (alle utenom nb, en, de)
SPRAAK = [
    ("es", "spansk"), ("fr", "fransk"), ("it", "italiensk"), ("pt", "portugisisk (Brasil)"),
    ("pl", "polsk"), ("sq", "albansk"), ("tr", "tyrkisk"), ("id", "indonesisk"),
    ("vi", "vietnamesisk"), ("ar", "arabisk"), ("ru", "russisk"), ("uk", "ukrainsk"),
    ("ja", "japansk"), ("ko", "koreansk"),
]

ARB_NOEKLER = [
    ("createScoreboard", "Lag scoreboard"), ("scoreboards", "Scoreboards"),
    ("registerMatch", "Registrer kamp"), ("matches", "Kamper"),
    ("kFactor", "K-faktor"), ("kFactorSlow", "Treg (16)"), ("kFactorNormal", "Normal (32)"),
    ("kFactorFast", "Rask (64)"), ("matchTypeSingles", "Singles"), ("matchTypeDoubles", "Doubles"),
    ("draw", "Uavgjort"), ("guestPlayer", "Gjestespiller"), ("printQrPoster", "Skriv ut QR-plakat"),
    ("endSeason", "Avslutt sesong"), ("startingElo", "Start-ELO"),
]
IDRETTER = [("table_tennis", "Bordtennis"), ("foosball", "Foosball"), ("darts", "Dart"),
            ("pool", "Pool"), ("billiards", "Biljard"), ("chess", "Sjakk")]


def les(sti):
    return io.open(sti, encoding="utf-8").read()


def del_av(kilde, start, slutt=None):
    """Teksten fra linjen som starter med `start` til linjen før `slutt`."""
    i = kilde.index("\n" + start) + 1
    j = kilde.index("\n" + slutt) + 1 if slutt else kilde.rindex("\n}")
    return kilde[i:j].rstrip() + "\n"


def idrettsnavn(kode):
    kilde = les(os.path.join(ROT, "app", "i18n", "dictionaries", kode + ".ts"))
    ut = {}
    for noekkel, _ in IDRETTER:
        m = re.search(r"\b%s: '((?:[^'\\]|\\.)*)'" % noekkel, kilde) or re.search(r'\b%s: "((?:[^"\\]|\\.)*)"' % noekkel, kilde)
        ut[noekkel] = m.group(1).replace("\\'", "'") if m else "(mangler)"
    return ut


def termtabell():
    linjer = []
    for kode, navn in SPRAAK:
        arb = json.load(io.open(os.path.join(ARB, "app_%s.arb" % kode), encoding="utf-8"))
        idr = idrettsnavn(kode)
        linjer.append("%s (%s)" % (navn.upper(), kode))
        for noekkel, norsk in ARB_NOEKLER:
            linjer.append("  %-22s %s" % (norsk + ":", arb.get(noekkel, "(mangler)")))
        linjer.append("  %-22s %s" % ("Idretter i appen:", ", ".join("%s = %s" % (n, idr[k]) for k, n in IDRETTER)))
        linjer.append("")
    return "\n".join(linjer).rstrip()


FELLES_REGLER = """REGLER FOR TEKSTEN

1. Skriv slik en som har språket som morsmål ville skrevet på en produktside: korte,
   konkrete setninger. Ikke oversett ord for ord. Meningen skal være den samme.
2. Bruk ALDRI tankestrek (verken lang eller kort) som skilletegn. Bruk punktum, komma,
   kolon eller parentes.
3. Ingen typiske AI-fraser og ingen reklamespråk. Ikke ord som "sømløs", "kraftig",
   "revolusjonerende", "ta det til neste nivå", "i dagens verden", "oppdag", "enten du er
   ... eller ...". Ingen utropstegn. Ingen emoji.
4. Legg ikke til påstander som ikke står i den norske teksten. Ikke skriv at appen er
   den første, eneste eller beste. Ikke nevn navn på videospill, brettspill eller andre
   varemerker. Ikke nevn priser.
5. Bruk appens egne ord på språket. De står i TERMER nedenfor. Det brukeren leser på
   nettsiden skal hete det samme som i appen. Står det "Singles" og "Doubles" på engelsk i
   appen på dette språket, bruker du de ordene, gjerne med språkets eget ord i parentes
   første gang.
6. Ikke oversett: ELO Rankings, ELO (alltid store bokstaver), Premium (bruk appens
   skrivemåte fra TERMER hvis den finnes), App Store, Google Play, QR, PDF, CSV.
7. Tallene skal stå som de er: 1000, 100 til 3000, K 16, 32 og 64, 1960 og 1970,
   1100 mot 1000. Bruk språkets desimaltegn i tall som 0,5 og 0,64.
8. Bruk samme tiltaleform som appen bruker på dette språket (uformell der appen er uformell).
9. For språk som skrives fra høyre mot venstre: skriv teksten vanlig. Nettsiden snur
   oppsettet selv.

FORMAT PÅ SVARET (VIKTIG)

- HELE svaret skal stå i ÉN kodeblokk. Ingen tekst før eller etter kodeblokken.
- Først kommer TypeScript-teksten med NØYAKTIG samme oppbygning og de samme nøklene som
  den norske. Bare tekstverdiene oversettes. Behold anførselstegn, komma og klammer slik
  at teksten kan limes rett inn i en fil. Bruk enkle anførselstegn rundt tekst, og skriv
  \\' hvis teksten selv inneholder en apostrof.
- Feltene som er funksjoner (ifAWins, ifBWins) skal fortsatt være funksjoner. Sett navnet
  der det hører hjemme i setningen på språket.
- Overskrifter av typen { pre, big, post } vises som en liten linje og ETT stort ord.
  big er ordet som vises stort: ett ord, høyst to korte. pre står foran og post bak.
  Lest i rekkefølgen pre, big, post skal det bli en naturlig setning eller frase.
  La pre eller post stå tom ('') når den ikke trengs.
- title skal være høyst 45 tegn og begynne med ordene folk faktisk søker etter på
  språket. description skal være høyst 155 tegn. Navnet ELO Rankings legges til i
  tittelen automatisk, så ikke skriv det i title.
- Helt til slutt i samme kodeblokk: en kommentar som begynner med /* BEGRUNNELSER og
  slutter med */. Der skriver du på norsk, i korte punkter:
  a) hvilke søkeord du valgte i title og description, og hvorfor akkurat de,
  b) hvert sted der du valgte et annet ord enn det som står i TERMER, og hvorfor,
  c) hvordan du delte overskriftene i pre, big og post, og hvorfor,
  d) alt du er usikker på, og setninger som bør leses av en som har språket som morsmål.
"""


def prompt(tittel, hva, norsk, engelsk, ekstra):
    return """{tittel}

SLIK BRUKER DU PROMPTEN
Bytt ut [SPRÅK] på linjen under med språket du vil ha, og lim hele teksten inn i ChatGPT.
Kjør den én gang per språk. Gi svaret til Claude sammen med svaret fra den andre
prompten for samme språk. De to delene settes sammen til én fil i elo-web,
app/site/content/<språkkode>.ts, og språket legges til i app/site/content/index.ts.
Da får språket ELO-siden og idrettssidene, med lenker, hreflang og sitemap automatisk.

SPRÅK: [SPRÅK]

OPPGAVEN
Du skal oversette {hva} for nettsiden til appen ELO Rankings fra norsk til språket over.
ELO Rankings er en mobilapp der en klubb, et kontor eller en vennegjeng lager en
rangering med ELO-systemet: man registrerer hvem som vant en kamp, og appen regner ut
ny rating. Norsk er originalen og gjelder hvis noe er uklart. Den engelske versjonen
ligger ved som støtte, ikke som fasit.

{regler}
{ekstra}
TERMER (appens egne ord, per språk)

{termer}

NORSK ORIGINAL (dette skal oversettes)

{norsk}

ENGELSK VERSJON (bare som støtte)

{engelsk}
""".format(tittel=tittel, hva=hva, regler=FELLES_REGLER, ekstra=ekstra, termer=termtabell(), norsk=norsk, engelsk=engelsk)


nb = les(os.path.join(ROT, "app", "site", "content", "nb.ts"))
en = les(os.path.join(ROT, "app", "site", "content", "en.ts"))

EKSTRA_ELO = """SÆRSKILT FOR DENNE SIDEN

- Dette er siden som forklarer ELO-rating og har en kalkulator. Den skal kunne leses av en
  som aldri har hørt om ELO. Første avsnitt (lead) svarer på spørsmålet med en gang.
- Formelen står i to linjer (formula.expected og formula.updated). Behold tegnene
  E, K, 10^, 400, parentesene og regnetegnene. Oversett bare ordene.
- I regneeksempelet heter spillerne Emma og Lucas. Du kan bytte til to vanlige fornavn
  på språket (én kvinne, én mann). Bruk de samme navnene overalt i teksten.
- Delen common gjelder menyen og bunnen av siden: korte ord.
- Delen home er tittel og beskrivelse til forsiden: title høyst 60 tegn og skal begynne
  med ELO Rankings, description høyst 155 tegn.
"""

EKSTRA_IDRETT = """SÆRSKILT FOR DISSE SIDENE

- Dette er fire sider etter samme mal: bordtennis, bordfotball (foosball), dart og
  biljard (pool). Bordtennis er den viktigste og lengste.
- Bruk ordet folk flest bruker om idretten på språket i overskrift, title og
  description. I stegene der brukeren skal velge idrett i appen, bruker du navnet
  idretten har i appen (se "Idretter i appen" i TERMER).
- Nøklene 'table-tennis', foosball, darts og pool er adresser og skal IKKE oversettes.
- Appen teller ikke poeng, sett, mål eller kast i en kamp. Man registrerer bare hvem som
  vant. Ikke skriv noe som antyder noe annet.
"""

os.makedirs(UT, exist_ok=True)

elo_nb = del_av(nb, "  common: {", "  sports: {")
elo_en = del_av(en, "  common: {", "  sports: {")
sport_nb = del_av(nb, "  sports: {")
sport_en = del_av(en, "  sports: {")

filer = {
    "chatgpt-prompt-elo-siden.txt": prompt(
        "PROMPT 1 AV 2: ELO-SIDEN (elorankings.com/elo-rating), MENY OG FORSIDETITTEL",
        "tekstene til ELO-siden, menyen og forsidetittelen",
        elo_nb, elo_en, EKSTRA_ELO),
    "chatgpt-prompt-idrettssidene.txt": prompt(
        "PROMPT 2 AV 2: IDRETTSSIDENE (bordtennis, bordfotball, dart, biljard)",
        "tekstene til de fire idrettssidene",
        sport_nb, sport_en, EKSTRA_IDRETT),
}
for navn, tekst in filer.items():
    assert chr(8212) not in tekst, "tankestrek i " + navn
    sti = os.path.join(UT, navn)
    io.open(sti, "w", encoding="utf-8", newline="\n").write(tekst)
    print(sti, len(tekst), "tegn")

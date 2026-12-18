#!/usr/bin/env python3
"""
Łączy kilka prezentacji-modułów (pliki HTML zbudowane przez obrazki-do-html.py)
w jedną nową prezentację. Moduły zostają nietknięte.

Użycie (z katalogu głównego repo):
  python3 narzedzia/polacz.py --tytul "Warsztat dla XYZ" --wyjscie projekty/xyz/index.html \
      inkubator-kultury-miejskiej/otwarcie/index.html \
      inkubator-kultury-miejskiej/cel-projektu/index.html \
      inkubator-kultury-miejskiej/metoda-smart/index.html

Można też wybrać fragment modułu: sciezka/index.html:5-12  (slajdy 5-12 tego modułu).
--powrot  link „← wróć” (domyślnie ../)
"""
import argparse, json, os, re, sys

TU = os.path.dirname(os.path.abspath(__file__))
WZOR = re.compile(r"<script>window\.POKAZ = (\{.*?\});</script>", re.S)

def wczytaj(arg):
    sciezka, zakres = arg, None
    m = re.match(r"^(.*\.html):(\d+)-(\d+)$", arg)
    if m:
        sciezka, zakres = m.group(1), (int(m.group(2)), int(m.group(3)))
    html = open(sciezka, encoding="utf-8").read()
    m = WZOR.search(html)
    if not m:
        sys.exit(f"{sciezka}: to nie jest prezentacja z wbudowanymi slajdami")
    obrazy = json.loads(m.group(1))["obrazy"]
    if zakres:
        obrazy = obrazy[zakres[0] - 1:zakres[1]]
    return obrazy

def main():
    a = argparse.ArgumentParser()
    a.add_argument("--tytul", required=True)
    a.add_argument("--wyjscie", required=True)
    a.add_argument("--powrot", default="../")
    a.add_argument("--pokaz", default=os.path.join(TU, "..", "wspolne", "pokaz.js"))
    a.add_argument("moduly", nargs="+")
    x = a.parse_args()

    obrazy = []
    for mod in x.moduly:
        obrazy += wczytaj(mod)

    pokaz = open(x.pokaz, encoding="utf-8").read().replace("</", "<\\/")
    dane = {"tytul": x.tytul, "powrot": x.powrot, "obrazy": obrazy}
    html = (
        '<!DOCTYPE html>\n<html lang="pl">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
        "<title>" + x.tytul.replace("<", "&lt;") + "</title>\n</head>\n<body>\n"
        "<script>window.POKAZ = " + json.dumps(dane, ensure_ascii=False) + ";</script>\n"
        "<script>\n" + pokaz + "\n</script>\n</body>\n</html>\n"
    )
    os.makedirs(os.path.dirname(os.path.abspath(x.wyjscie)), exist_ok=True)
    open(x.wyjscie, "w", encoding="utf-8").write(html)
    print(f"{x.wyjscie}: {len(obrazy)} slajdów z {len(x.moduly)} modułów, {os.path.getsize(x.wyjscie)/1e6:.1f} MB")

if __name__ == "__main__":
    main()

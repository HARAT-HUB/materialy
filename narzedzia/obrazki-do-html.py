#!/usr/bin/env python3
"""
Składa prezentację z obrazków (np. eksport ramek z Figmy) w JEDEN plik HTML.
Slajdy są wbudowane (WebP), odtwarzacz z wspolne/pokaz.js jest wklejony do środka,
więc plik działa też offline i bez reszty strony.

Użycie:
  python3 narzedzia/obrazki-do-html.py --tytul "Tytuł" --wyjscie zestaw/nazwa/index.html slajd1.png slajd2.png ...
  python3 narzedzia/obrazki-do-html.py --tytul "Tytuł" --wyjscie ... --lista kolejnosc.txt --folder ~/Downloads/eksport

  --lista   plik z nazwami plików (jedna na linię) w kolejności slajdów
  --jakosc  jakość WebP (domyślnie 72)
  --powrot  link „← wróć” (domyślnie ../)
Wymaga: Pillow (pip install pillow).
"""
import argparse, base64, io, json, os, sys
from PIL import Image

TU = os.path.dirname(os.path.abspath(__file__))

def main():
    a = argparse.ArgumentParser()
    a.add_argument("--tytul", required=True)
    a.add_argument("--wyjscie", required=True)
    a.add_argument("--lista")
    a.add_argument("--folder", default=".")
    a.add_argument("--jakosc", type=int, default=72)
    a.add_argument("--powrot", default="../")
    a.add_argument("--pokaz", default=os.path.join(TU, "..", "wspolne", "pokaz.js"))
    a.add_argument("pliki", nargs="*")
    x = a.parse_args()

    pliki = x.pliki
    if x.lista:
        pliki = [l.strip() for l in open(x.lista, encoding="utf-8") if l.strip()]
    pliki = [p if os.path.isabs(p) else os.path.join(os.path.expanduser(x.folder), p) for p in pliki]
    brak = [p for p in pliki if not os.path.exists(p)]
    if brak:
        sys.exit("Brak plików: " + ", ".join(brak[:5]))

    obrazy = []
    for p in pliki:
        im = Image.open(p)
        if im.mode in ("RGBA", "LA", "P"):
            im = im.convert("RGBA")
            tlo = Image.new("RGB", im.size, (23, 23, 21))
            tlo.paste(im, mask=im.split()[3])
            im = tlo
        else:
            im = im.convert("RGB")
        if im.width > 1920:
            im = im.resize((1920, round(im.height * 1920 / im.width)), Image.LANCZOS)
        b = io.BytesIO()
        im.save(b, "WEBP", quality=x.jakosc, method=6)
        obrazy.append("data:image/webp;base64," + base64.b64encode(b.getvalue()).decode())

    pokaz = open(x.pokaz, encoding="utf-8").read().replace("</", "<\\/")  # nie zamykaj <script> przedwcześnie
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
    print(f"{x.wyjscie}: {len(obrazy)} slajdów, {os.path.getsize(x.wyjscie)/1e6:.1f} MB")

if __name__ == "__main__":
    main()

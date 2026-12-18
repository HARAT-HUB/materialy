#!/usr/bin/env python3
"""
Buduje wszystkie moduły i zestawienia zestawu na podstawie jego pliku moduly.json.

  python3 narzedzia/moduly.py inkubator-kultury-miejskiej --folder ~/Downloads/ikm

moduly.json:
  "moduly":      [{"slug", "tytul", "opis", "ramki": [nazwy ramek z Figmy = nazwy plików .png]}]
  "zestawienia": [{"slug", "tytul", "opis", "moduly": [slugi modułów po kolei; "slug:5-12" = tylko te slajdy]}]
Każdy moduł trafia do <zestaw>/<slug>/index.html, każde zestawienie tak samo.
Po zmianie podziału wystarczy poprawić moduly.json i uruchomić skrypt jeszcze raz.
"""
import argparse, json, os, subprocess, sys, tempfile

TU = os.path.dirname(os.path.abspath(__file__))

def main():
    a = argparse.ArgumentParser()
    a.add_argument("zestaw")
    a.add_argument("--folder", required=True, help="folder z eksportem PNG z Figmy")
    a.add_argument("--nazwa", default="", help="przedrostek tytułów, np. nazwa zestawu")
    x = a.parse_args()

    spec = json.load(open(os.path.join(x.zestaw, "moduly.json"), encoding="utf-8"))
    przed = (x.nazwa + " - ") if x.nazwa else ""
    for m in spec["moduly"]:
        with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False, encoding="utf-8") as t:
            t.write("\n".join(r + ".png" for r in m["ramki"]))
        subprocess.run([sys.executable, os.path.join(TU, "obrazki-do-html.py"),
                        "--tytul", przed + m["tytul"], "--wyjscie", os.path.join(x.zestaw, m["slug"], "index.html"),
                        "--lista", t.name, "--folder", x.folder], check=True)
        os.unlink(t.name)
    for z in spec.get("zestawienia", []):
        subprocess.run([sys.executable, os.path.join(TU, "polacz.py"),
                        "--tytul", przed + z["tytul"], "--wyjscie", os.path.join(x.zestaw, z["slug"], "index.html")] +
                       [os.path.join(x.zestaw, s.split(":")[0], "index.html") + (":" + s.split(":")[1] if ":" in s else "") for s in z["moduly"]], check=True)

if __name__ == "__main__":
    main()

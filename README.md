# harat / materiały

Prezentacje, materiały do druku i małe narzędzia w HTML.
Strona: https://harat-hub.github.io/materialy/

GitHub Pages, bez budowania i bez zależności. Każdy commit na `main` odświeża stronę w ciągu ~minuty.

## Zasady porządku

1. **Wszystko należy do zestawu.** Zestaw = projekt albo cykl (Tkanki Kultury, Inkubator Kultury Miejskiej…). Jeden zestaw = jeden folder w katalogu głównym.
2. **Jeden materiał = jeden folder z `index.html`.** Nazwy folderów: małe litery, bez polskich znaków i spacji, słowa łączone `-`.
3. **Spis jest w jednym miejscu: `materialy.js`.** Strona główna i strony zestawów budują się z niego same. Nie edytujesz list w HTML.
4. **Wspólne rzeczy są w `wspolne/`** (wygląd, skrypt listy, odtwarzacz prezentacji z obrazków). Nie kopiujesz ich do folderów.
5. **Szablon strony zestawu jest w `_szablony/`, a skrypty pomocnicze w `narzedzia/`.**
6. **Bez danych osób trzecich.** Listy uczestników, maile i telefony innych osób nie trafiają do repozytorium. Karty z danymi wypełnia się lokalnie w przeglądarce.

## Struktura

```
index.html                      strona główna
materialy.js                    spis zestawów i materiałów
wspolne/
  styl.css                      wygląd list
  lista.js                      budowanie list z materialy.js
  pokaz.js                      odtwarzacz prezentacji z obrazków (Figma → PNG)
narzedzia/
  obrazki-do-html.py            składa slajdy-obrazki w JEDEN plik HTML
  moduly.py                     buduje moduły i zestawienia zestawu z jego moduly.json
  polacz.py                     łączy moduły w nową prezentację (np. pod konkretny projekt)
_szablony/
  zestaw.html                   strona nowego zestawu
tkanki-kultury/                 zestaw
  index.html                    strona zestawu (z szablonu)
  assets/                       logotypy itp. wspólne dla zestawu
  narzedziownik/index.html      prezentacja HTML
  karta-goscia/index.html       druk A4, edytowalny w przeglądarce
  ...
inkubator-kultury-miejskiej/    zestaw
  moduly.json                   podział na moduły (ramki z Figmy) i zestawienia
  czym-jest-projekt/index.html  moduł - jeden plik, slajdy w środku
  ...                           (13 modułów)
  dzien-1/index.html            zestawienie złożone z modułów
```

## Jak dodać…

**Prezentację HTML:** folder `<zestaw>/<nazwa>/index.html` + wpis w `materialy.js`.

**Prezentację z Figmy:** wyeksportuj ramki jako PNG (Cmd+A → Export → PNG 1x), a potem:

```
python3 narzedzia/obrazki-do-html.py --tytul "Tytuł" --wyjscie <zestaw>/<nazwa>/index.html --folder ~/Downloads/eksport --lista kolejnosc.txt
```

`kolejnosc.txt` = nazwy plików w kolejności slajdów, jedna na linię (bez listy kolejność bierzesz z argumentów). Wychodzi jeden plik HTML ze slajdami w środku (WebP), działa też offline. Dopisz wpis w `materialy.js`. Sterowanie: strzałki, klik, swipe, `F` pełny ekran, `G` siatka slajdów.

Zasada: **jedna prezentacja = jeden plik**, bez folderów z setkami obrazków.

## Moduły i zestawienia

Prezentacje warsztatowe dzielimy na **moduły tematyczne** (jeden temat = jeden plik). Całe warsztaty to **zestawienia** - składane z modułów, nie edytowane ręcznie.

- Zmiana podziału: popraw `<zestaw>/moduly.json` i uruchom
  `python3 narzedzia/moduly.py inkubator-kultury-miejskiej --folder ~/Downloads/ikm --nazwa "Inkubator Kultury Miejskiej"`
- Nowa całość pod konkretny projekt:
  `python3 narzedzia/polacz.py --tytul "Warsztat dla XYZ" --wyjscie <zestaw>/<nazwa>/index.html modul1/index.html modul2/index.html:5-12 ...`
  (`:5-12` = tylko slajdy 5-12 modułu). Potem wpis w `materialy.js` z `typ: "warsztat · całość"`.

**Nowy zestaw:** dopisz go w `ZESTAWY` w `materialy.js`, skopiuj `_szablony/zestaw.html` do `<klucz>/index.html` i zamień `KLUCZ-ZESTAWU` na klucz.

Pole `typ` w `materialy.js` trzymaj w jednym słowniku: `prezentacja`, `druk A4`, `druk A4 · online`, `narzędzie`, `apka`.

## Tkanki Kultury

- `karta-goscia/` - notatnik A5 (2 × A4 poziomo). Dane przykładowe: obiekt `PRZYKLAD` w pliku. Dane wpisane w przeglądarce zostają lokalnie, można je zapisać do `.json`.
- `test-cyfrowych-potrzeb/` - treść w obiekcie `TEST` w pliku. Na ekranie liczy sumy i ranking, drukuje się na 5 stronach A4.

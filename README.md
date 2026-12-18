# harat / materiały

Prezentacje, materiały do druku i małe narzędzia w HTML.
Strona: https://harat-hub.github.io/materialy/

GitHub Pages, bez budowania i bez zależności. Każdy commit na `main` odświeża stronę w ciągu ~minuty.

## Zasady porządku

1. **Wszystko należy do zestawu.** Zestaw = projekt albo cykl (Tkanki Kultury, Inkubator Kultury Miejskiej…). Jeden zestaw = jeden folder w katalogu głównym.
2. **Jeden materiał = jeden folder z `index.html`.** Nazwy folderów: małe litery, bez polskich znaków i spacji, słowa łączone `-`.
3. **Spis jest w jednym miejscu: `materialy.js`.** Strona główna i strony zestawów budują się z niego same. Nie edytujesz list w HTML.
4. **Wspólne rzeczy są w `wspolne/`** (wygląd, skrypt listy, odtwarzacz prezentacji z obrazków). Nie kopiujesz ich do folderów.
5. **Gotowe szablony są w `_szablony/`.** Nowy zestaw albo nową prezentację zaczynasz od kopii szablonu.
6. **Bez danych osób trzecich.** Listy uczestników, maile i telefony innych osób nie trafiają do repozytorium. Karty z danymi wypełnia się lokalnie w przeglądarce.

## Struktura

```
index.html                      strona główna
materialy.js                    spis zestawów i materiałów
wspolne/
  styl.css                      wygląd list
  lista.js                      budowanie list z materialy.js
  pokaz.js                      odtwarzacz prezentacji z obrazków (Figma → JPG)
_szablony/
  zestaw.html                   strona nowego zestawu
  pokaz.html                    prezentacja z obrazków
tkanki-kultury/                 zestaw
  index.html                    strona zestawu (z szablonu)
  assets/                       logotypy itp. wspólne dla zestawu
  narzedziownik/index.html      prezentacja HTML
  karta-goscia/index.html       druk A4, edytowalny w przeglądarce
  ...
inkubator-kultury-miejskiej/    zestaw
  dzien-1/index.html + slajdy/  prezentacja z obrazków
  dzien-2/...
```

## Jak dodać…

**Prezentację HTML:** folder `<zestaw>/<nazwa>/index.html` + wpis w `materialy.js`.

**Prezentację z Figmy (obrazki):** skopiuj `_szablony/pokaz.html` jako `<zestaw>/<nazwa>/index.html`, slajdy wrzuć do `<zestaw>/<nazwa>/slajdy/` jako `001.jpg`, `002.jpg`…, ustaw `slajdy:` na ich liczbę, dopisz wpis w `materialy.js`. Sterowanie: strzałki, klik, swipe, `F` pełny ekran, `G` siatka slajdów.

**Nowy zestaw:** dopisz go w `ZESTAWY` w `materialy.js`, skopiuj `_szablony/zestaw.html` do `<klucz>/index.html` i zamień `KLUCZ-ZESTAWU` na klucz.

Pole `typ` w `materialy.js` trzymaj w jednym słowniku: `prezentacja`, `druk A4`, `druk A4 · online`, `narzędzie`, `apka`.

## Tkanki Kultury

- `karta-goscia/` - notatnik A5 (2 × A4 poziomo). Dane przykładowe: obiekt `PRZYKLAD` w pliku. Dane wpisane w przeglądarce zostają lokalnie, można je zapisać do `.json`.
- `test-cyfrowych-potrzeb/` - treść w obiekcie `TEST` w pliku. Na ekranie liczy sumy i ranking, drukuje się na 5 stronach A4.

# harat / materiały

Prezentacje, materiały do druku i małe narzędzia w HTML. Strona: https://harat-hub.github.io/materialy/

Działa na GitHub Pages, bez budowania i bez zależności. Każdy commit na `main` odświeża stronę w ciągu ~minuty.

## Struktura

```
index.html                 strona główna (lista)
styl.css                   wspólny wygląd listy
materialy.js               spis wszystkiego - jedyny plik do edycji przy dodawaniu
<zestaw>/index.html        strona zestawu (np. tkanki-kultury/)
<zestaw>/<material>/index.html
```

## Dodanie materiału

1. Folder z `index.html` wrzuć do zestawu (np. `tkanki-kultury/nowa-rzecz/`) albo do nowego folderu w katalogu głównym.
2. Dopisz wpis w `materialy.js` (`tytul`, `typ`, `rok`, `opis`, `link`, `zestaw`).
3. Nowy zestaw: dopisz go w `ZESTAWY` i skopiuj `tkanki-kultury/index.html` do nowego folderu, zmieniając w nim `KEY`.

Nazwy folderów: małe litery, bez polskich znaków i spacji.

## Tkanki Kultury

- `narzedziownik/`, `spotkanie/` - prezentacje.
- `karta-goscia/` - notatnik A5 (2 × A4 poziomo, składane). Miasto, datę, harmonogram i listę osób wpisuje się w panelu po lewej; dane zostają w przeglądarce, można je zapisać do pliku `.json`. Dane przykładowe: obiekt `PRZYKLAD` w pliku.
- `test-cyfrowych-potrzeb/` - test A4. Treść w obiekcie `TEST` w pliku. Na ekranie liczy sumy i ranking, drukuje się na 5 stronach A4.

Listy uczestników z prawdziwymi mailami nie trafiają do repozytorium - wpisuje się je lokalnie w karcie.

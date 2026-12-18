# harat / materiały

Prezentacje, wykłady i małe aplikacje w HTML. Strona działa na GitHub Pages, bez budowania i bez zależności.

## Struktura

```
index.html          lista materiałów (wyszukiwarka + filtry)
materialy.js        spis wszystkich wpisów - jedyny plik, który trzeba edytować
prezentacje/<nazwa>/index.html
apki/<nazwa>/index.html
```

## Jak dodać prezentację

1. Wrzuć folder z prezentacją do `prezentacje/` (np. `prezentacje/archiday-2026/`). W środku musi być `index.html`, obrazki i reszta mogą leżeć obok.
2. Dopisz wpis w `materialy.js`:

```js
{
  typ: "prezentacja",
  tytul: "Sąsiedztwo bez przymusu",
  data: "2026-11-23",
  gdzie: "Archiday, Warszawa",
  opis: "Jedno zdanie o czym to jest.",
  tagi: ["mieszkalnictwo", "lab60+"],
  link: "prezentacje/archiday-2026/"
},
```

3. Zapisz zmiany na GitHubie (commit). Po minucie-dwóch strona się odświeży.

Apki (np. quiz dla studentów) tak samo, tylko do folderu `apki/` i z `typ: "apka"`.

Nazwy folderów: małe litery, bez polskich znaków i spacji (`soundscape-katowice`, nie `Soundscape Katowice`) - inaczej linki potrafią się rozjechać.

## Podgląd lokalnie

Wystarczy otworzyć `index.html` w przeglądarce (dwuklik).

// Lista materiałów na stronie.
// Żeby dodać nową prezentację:
//   1. wrzuć jej folder do /prezentacje/<nazwa>/ (w środku musi być index.html)
//   2. dopisz poniżej nowy wpis (najnowsze mogą być na górze, strona i tak sortuje po dacie)
//
// Pola:
//   typ      - "prezentacja" albo "apka"
//   tytul    - tytuł widoczny na liście
//   data     - RRRR-MM-DD (wystarczy też RRRR-MM)
//   gdzie    - wydarzenie / miejsce (opcjonalnie)
//   opis     - jedno zdanie (opcjonalnie)
//   tagi     - lista słów do filtrowania (opcjonalnie)
//   link     - ścieżka do folderu albo pełny adres URL

window.MATERIALY = [
  {
    typ: "prezentacja",
    tytul: "Przykładowa prezentacja",
    data: "2026-12-18",
    gdzie: "Katowice",
    opis: "Szablon do podmiany - pokazuje, jak wygląda wpis i folder prezentacji.",
    tagi: ["szablon"],
    link: "prezentacje/przyklad/"
  }
];

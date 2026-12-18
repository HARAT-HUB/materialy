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
    tytul: "Narzędziownik - cyfrowe zaplecze pracy w kulturze",
    data: "2026",
    gdzie: "Tkanki Kultury",
    opis: "Warsztat: 6 grzechów cyfrowego zaplecza, poziomy dojrzałości cyfrowej, dyfuzja innowacji, zasada 30-60-90 i pakiety narzędzi.",
    tagi: ["tkanki kultury", "narzędzia", "ngo"],
    link: "prezentacje/tkanki-kultury-narzedziownik/"
  },
  {
    typ: "prezentacja",
    tytul: "Tkanki Kultury - otwarty networking",
    data: "2026",
    gdzie: "Tkanki Kultury",
    opis: "Scenariusz spotkania sieciującego osób z kultury i branży kreatywnej.",
    tagi: ["tkanki kultury", "networking", "ngo"],
    link: "prezentacje/tkanki-kultury-spotkanie/"
  }
];

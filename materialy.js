// Spis materiałów na stronie. To jedyny plik, który trzeba edytować przy dodawaniu czegoś nowego.
//
// ZESTAWY - grupy materiałów (np. jeden projekt). Każdy ma swój folder.
// MATERIALY - pojedyncze rzeczy. Pole "zestaw" musi pasować do klucza z ZESTAWY (albo zostaw puste).
//
// Pola materiału:
//   tytul   - tytuł na liście
//   typ     - krótko: "prezentacja", "druk A4", "narzędzie", "apka"...
//   rok     - np. "2026"
//   opis    - jedno zdanie (opcjonalnie)
//   link    - ścieżka do folderu, w którym jest index.html
//   zestaw  - klucz zestawu (opcjonalnie)
//
// Linki są liczone od katalogu głównego strony (bez "/" na początku).

window.ZESTAWY = {
  "tkanki-kultury": {
    nazwa: "Tkanki Kultury",
    opis: "Spotkania sieciujące osób z kultury i branży kreatywnej. Prezentacje i materiały do druku.",
    link: "tkanki-kultury/"
  },
  "inkubator-kultury-miejskiej": {
    nazwa: "Inkubator Kultury Miejskiej",
    opis: "Dwudniowe warsztaty projektowe Fundacji antyRAMA: od pomysłu i celu do promocji działań.",
    link: "inkubator-kultury-miejskiej/"
  }
};

window.MATERIALY = [
  {
    zestaw: "tkanki-kultury",
    tytul: "Narzędziownik - cyfrowe zaplecze pracy",
    typ: "prezentacja",
    rok: "2026",
    opis: "6 grzechów cyfrowego zaplecza, poziomy dojrzałości cyfrowej, dyfuzja innowacji, zasada 30-60-90.",
    link: "tkanki-kultury/narzedziownik/"
  },
  {
    zestaw: "tkanki-kultury",
    tytul: "Test cyfrowych potrzeb organizacji",
    typ: "druk A4 · online",
    rok: "2026",
    opis: "32 stwierdzenia, 8 obszarów. Można wypełnić na ekranie (liczy się samo) albo wydrukować.",
    link: "tkanki-kultury/test-cyfrowych-potrzeb/"
  },
  {
    zestaw: "tkanki-kultury",
    tytul: "Karta gościa / notatnik",
    typ: "druk A4",
    rok: "2026",
    opis: "Miasto, data, harmonogram i lista osób uzupełniane w przeglądarce. Składana do A5.",
    link: "tkanki-kultury/karta-goscia/"
  },
  {
    zestaw: "tkanki-kultury",
    tytul: "Scenariusz spotkania",
    typ: "prezentacja",
    rok: "2026",
    opis: "Harmonogram, zasady, przerwy, speednetworking, podsumowanie.",
    link: "tkanki-kultury/spotkanie/"
  },
  {
    zestaw: "inkubator-kultury-miejskiej",
    tytul: "Dzień 1 - projekt i cel",
    typ: "prezentacja",
    rok: "2026",
    opis: "Czym jest projekt, typy projektów, Marshmallow Challenge, cel główny i szczegółowe, metoda SMART.",
    link: "inkubator-kultury-miejskiej/dzien-1/"
  },
  {
    zestaw: "inkubator-kultury-miejskiej",
    tytul: "Dzień 2 - promocja",
    typ: "prezentacja",
    rok: "2026",
    opis: "Do kogo jest promocja, formy na żywo i w sieci, media społecznościowe, złoty krąg, błędy w promocji.",
    link: "inkubator-kultury-miejskiej/dzien-2/"
  }
];

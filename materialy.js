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
    typ: "warsztat · całość",
    rok: "2026",
    opis: "Całość pierwszego dnia złożona z modułów. 171 slajdów.",
    link: "inkubator-kultury-miejskiej/dzien-1/"
  },
  {
    zestaw: "inkubator-kultury-miejskiej",
    tytul: "Dzień 2 - promocja",
    typ: "warsztat · całość",
    rok: "2026",
    opis: "Całość drugiego dnia złożona z modułów. 112 slajdów.",
    link: "inkubator-kultury-miejskiej/dzien-2/"
  },
  {
    zestaw: "inkubator-kultury-miejskiej",
    tytul: "Otwarcie: tytuł, antyRAMA, finansowanie",
    typ: "moduł",
    rok: "2026",
    opis: "Plansze otwierające każdy dzień warsztatów. 3 slajdy.",
    link: "inkubator-kultury-miejskiej/otwarcie/"
  },
  {
    zestaw: "inkubator-kultury-miejskiej",
    tytul: "Harmonogramy i przerwy",
    typ: "moduł",
    rok: "2026",
    opis: "Harmonogram dnia 1 i dnia 2 oraz plansze przerw. 9 slajdów.",
    link: "inkubator-kultury-miejskiej/harmonogramy/"
  },
  {
    zestaw: "inkubator-kultury-miejskiej",
    tytul: "Czym jest projekt?",
    typ: "moduł",
    rok: "2026",
    opis: "Kreowanie rzeczywistości, proces, potrzeby, cechy projektu, input i output, wskaźniki. 60 slajdów.",
    link: "inkubator-kultury-miejskiej/czym-jest-projekt/"
  },
  {
    zestaw: "inkubator-kultury-miejskiej",
    tytul: "Typy projektów",
    typ: "moduł",
    rok: "2026",
    opis: "7 typów: uczestniczące, informujące, prowokujące, włączające, transformujące, terapeutyczne, dokumentujące. 38 slajdów.",
    link: "inkubator-kultury-miejskiej/typy-projektow/"
  },
  {
    zestaw: "inkubator-kultury-miejskiej",
    tytul: "Marshmallow Challenge",
    typ: "moduł",
    rok: "2026",
    opis: "Ćwiczenie zespołowe i wnioski: testowanie, prototypowanie, współpraca, komunikacja. 10 slajdów.",
    link: "inkubator-kultury-miejskiej/marshmallow-challenge/"
  },
  {
    zestaw: "inkubator-kultury-miejskiej",
    tytul: "Cel projektu",
    typ: "moduł",
    rok: "2026",
    opis: "Po co to robimy, cechy celu, zasady, cel główny i cele szczegółowe, ćwiczenie. 52 slajdy.",
    link: "inkubator-kultury-miejskiej/cel-projektu/"
  },
  {
    zestaw: "inkubator-kultury-miejskiej",
    tytul: "Metoda SMART",
    typ: "moduł",
    rok: "2026",
    opis: "Specific, Measurable, Achievable, Relevant, Time-bound i ćwiczenie. 8 slajdów.",
    link: "inkubator-kultury-miejskiej/metoda-smart/"
  },
  {
    zestaw: "inkubator-kultury-miejskiej",
    tytul: "Do kogo jest promocja?",
    typ: "moduł",
    rok: "2026",
    opis: "Czy warto promować, odbiorcy projektu, każda osoba jest inna. 7 slajdów.",
    link: "inkubator-kultury-miejskiej/odbiorcy/"
  },
  {
    zestaw: "inkubator-kultury-miejskiej",
    tytul: "Promocja na żywo",
    typ: "moduł",
    rok: "2026",
    opis: "Poligrafia, plakaty, afisze, akcje społeczne, działania w przestrzeni, 6 stopni oddalenia, ambient. 43 slajdy.",
    link: "inkubator-kultury-miejskiej/promocja-na-zywo/"
  },
  {
    zestaw: "inkubator-kultury-miejskiej",
    tytul: "Promocja w internecie",
    typ: "moduł",
    rok: "2026",
    opis: "WWW, Facebook, Instagram, TikTok, LinkedIn, WhatsApp, zasady mediów społecznościowych, przykłady. 41 slajdów.",
    link: "inkubator-kultury-miejskiej/promocja-w-internecie/"
  },
  {
    zestaw: "inkubator-kultury-miejskiej",
    tytul: "Złoty krąg",
    typ: "moduł",
    rok: "2026",
    opis: "Why, how, what - metoda Simona Sineka i ćwiczenie. 8 slajdów.",
    link: "inkubator-kultury-miejskiej/zloty-krag/"
  },
  {
    zestaw: "inkubator-kultury-miejskiej",
    tytul: "5 największych błędów w promocji",
    typ: "moduł",
    rok: "2026",
    opis: "Mówimy o sobie, piszemy jak w grancie, zapraszamy za późno… i ćwiczenie: co jest ważne dla odbiorców. 9 slajdów.",
    link: "inkubator-kultury-miejskiej/bledy-w-promocji/"
  },
  {
    zestaw: "inkubator-kultury-miejskiej",
    tytul: "Karta projektu",
    typ: "moduł",
    rok: "2026",
    opis: "Ćwiczenie zamykające: karta projektu. 1 slajd.",
    link: "inkubator-kultury-miejskiej/karta-projektu/"
  }
];

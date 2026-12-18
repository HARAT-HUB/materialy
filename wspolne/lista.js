// Wspólny skrypt list materiałów. Nie trzeba go edytować.
//
// Strona główna:  <div id="list" data-root="./"></div>
// Strona zestawu: <div id="list" data-root="../" data-zestaw="klucz-zestawu"></div>
// data-root = ścieżka od tej strony do katalogu głównego strony.
(function () {
  var el = document.getElementById("list");
  if (!el) return;
  var root = el.getAttribute("data-root") || "./";
  var klucz = el.getAttribute("data-zestaw");
  var Z = window.ZESTAWY || {}, M = window.MATERIALY || [];

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function href(link) { return /^https?:/.test(link) ? link : root + link; }
  function row(i) {
    return '<li><a class="row" href="' + esc(href(i.link)) + '">' +
      '<span class="t">' + esc(i.tytul) + '</span>' +
      '<span class="m">' + esc([i.typ, i.rok].filter(Boolean).join(" · ")) + '</span>' +
      (i.opis ? '<span class="d">' + esc(i.opis) + '</span>' : '') + '</a></li>';
  }

  // strona jednego zestawu
  if (klucz) {
    var z = Z[klucz] || {};
    var opis = document.getElementById("opis");
    if (opis && z.opis) opis.textContent = z.opis;
    var title = document.getElementById("nazwa");
    if (title && z.nazwa) title.textContent = z.nazwa;
    if (z.nazwa) document.title = z.nazwa + " - materiały";
    var items = M.filter(function (i) { return i.zestaw === klucz; });
    el.innerHTML = items.length
      ? '<section class="group"><ul>' + items.map(row).join("") + '</ul></section>'
      : '<p class="muted">Materiały w przygotowaniu.</p>';
    return;
  }

  // strona główna: zestawy w kolejności z ZESTAWY, potem reszta
  var html = "";
  Object.keys(Z).forEach(function (k) {
    var items = M.filter(function (i) { return i.zestaw === k; });
    if (!items.length) return;
    html += '<section class="group"><h2><a href="' + esc(href(Z[k].link)) + '">' + esc(Z[k].nazwa) +
      '</a><span class="count">' + items.length + '</span></h2><ul>' + items.map(row).join("") + '</ul></section>';
  });
  var loose = M.filter(function (i) { return !i.zestaw || !Z[i.zestaw]; });
  if (loose.length) html += '<section class="group"><h2>Inne</h2><ul>' + loose.map(row).join("") + '</ul></section>';
  el.innerHTML = html || '<p class="muted">Nic tu jeszcze nie ma.</p>';
})();

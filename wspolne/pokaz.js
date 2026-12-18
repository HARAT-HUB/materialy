// Wspólny odtwarzacz prezentacji z obrazków (np. eksport z Figmy).
// W folderze prezentacji wystarczy index.html z:
//   <script>window.POKAZ = { tytul: "…", slajdy: 176, folder: "slajdy/", rozszerzenie: "jpg", powrot: "../" };</script>
//   <script src="../../wspolne/pokaz.js"></script>
// i obrazki slajdy/001.jpg, 002.jpg, … (numeracja trzycyfrowa).
// Albo jeden samowystarczalny plik: window.POKAZ.obrazy = ["data:image/webp;base64,…", …]
// (tak są zbudowane prezentacje Inkubatora - patrz narzedzia/obrazki-do-html.py).
// Sterowanie: ← → spacja, klik, swipe, F = pełny ekran, G = siatka slajdów, Home/End.
(function () {
  var P = window.POKAZ || {};
  // Slajdy jako osobne pliki (folder) albo wbudowane w HTML (P.obrazy = lista data-URI).
  var n = P.obrazy ? P.obrazy.length : (P.slajdy || 0), folder = P.folder || "slajdy/", ext = P.rozszerzenie || "jpg";
  var src = function (i) { return P.obrazy ? P.obrazy[i] : folder + String(i + 1).padStart(3, "0") + "." + ext; };
  if (P.tytul) document.title = P.tytul;

  var css = document.createElement("style");
  css.textContent =
    "html,body{margin:0;height:100%;background:#0d0d0d;color:#eee;font:13px/1.4 'Helvetica Neue',Helvetica,Arial,sans-serif;overflow:hidden}" +
    ".stage{position:fixed;inset:0;display:flex;align-items:center;justify-content:center}" +
    ".stage img{max-width:100vw;max-height:100vh;aspect-ratio:16/9;object-fit:contain;user-select:none;-webkit-user-drag:none}" +
    ".ui{position:fixed;left:0;right:0;bottom:0;display:flex;gap:12px;align-items:center;padding:10px 14px;background:linear-gradient(transparent,rgba(0,0,0,.65));opacity:0;transition:opacity .25s}" +
    "body:hover .ui,.ui:focus-within{opacity:1}" +
    ".ui a,.ui button{color:#ddd;background:none;border:0;font:inherit;cursor:pointer;text-decoration:none;padding:4px 6px}" +
    ".ui a:hover,.ui button:hover{color:#fff}.ui .sp{flex:1}" +
    ".grid{position:fixed;inset:0;overflow:auto;background:#0d0d0d;display:none;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;padding:16px;align-content:start;align-items:start}" +
    ".grid.on{display:grid}.grid button{padding:0;border:2px solid transparent;background:#222;cursor:pointer;position:relative}" +
    ".grid button.cur{border-color:#fff}.grid img{width:100%;display:block;aspect-ratio:16/9;object-fit:cover}" +
    ".grid span{position:absolute;left:6px;top:4px;font-size:11px;color:#fff;text-shadow:0 0 3px #000}";
  document.head.appendChild(css);

  document.body.innerHTML =
    '<div class="stage"><img id="s" alt=""></div>' +
    '<div class="ui"><a href="' + (P.powrot || "../") + '">← wróć</a><span class="sp"></span>' +
    '<button id="prev" aria-label="Poprzedni">←</button><span id="num"></span><button id="next" aria-label="Następny">→</button>' +
    '<button id="siatka">siatka</button><button id="fs">pełny ekran</button></div>' +
    '<div class="grid" id="grid"></div>';

  var img = document.getElementById("s"), num = document.getElementById("num"), grid = document.getElementById("grid");
  var cur = Math.min(n - 1, Math.max(0, (parseInt(location.hash.slice(1), 10) || 1) - 1));

  function pre(i) { if (i >= 0 && i < n) { var x = new Image(); x.src = src(i); } }
  function go(i) {
    cur = Math.min(n - 1, Math.max(0, i));
    img.src = src(cur); img.alt = (P.tytul || "Slajd") + " - " + (cur + 1);
    num.textContent = (cur + 1) + " / " + n;
    history.replaceState(null, "", "#" + (cur + 1));
    pre(cur + 1); pre(cur + 2);
  }
  function siatka(on) {
    if (on && !grid.children.length) {
      var h = "";
      for (var i = 0; i < n; i++) h += '<button data-i="' + i + '"><img loading="lazy" src="' + src(i) + '" alt=""><span>' + (i + 1) + "</span></button>";
      grid.innerHTML = h;
    }
    grid.classList.toggle("on", on);
    if (on) { [].forEach.call(grid.children, function (b, i) { b.classList.toggle("cur", i === cur); }); grid.children[cur].scrollIntoView({ block: "center" }); }
  }
  function fs() { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }

  document.getElementById("prev").onclick = function (e) { e.stopPropagation(); go(cur - 1); };
  document.getElementById("next").onclick = function (e) { e.stopPropagation(); go(cur + 1); };
  document.getElementById("fs").onclick = function (e) { e.stopPropagation(); fs(); };
  document.getElementById("siatka").onclick = function (e) { e.stopPropagation(); siatka(true); };
  grid.onclick = function (e) { var b = e.target.closest("button"); if (b) { go(+b.getAttribute("data-i")); siatka(false); } };
  document.querySelector(".stage").onclick = function (e) { go(e.clientX < innerWidth / 3 ? cur - 1 : cur + 1); };
  document.addEventListener("keydown", function (e) {
    var k = e.key;
    if (grid.classList.contains("on")) { if (k === "Escape" || k === "g") siatka(false); return; }
    if (k === "ArrowRight" || k === " " || k === "PageDown") go(cur + 1);
    else if (k === "ArrowLeft" || k === "PageUp") go(cur - 1);
    else if (k === "Home") go(0); else if (k === "End") go(n - 1);
    else if (k === "f") fs(); else if (k === "g") siatka(true);
  });
  var x0 = null;
  document.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  document.addEventListener("touchend", function (e) { if (x0 === null) return; var d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) go(cur + (d < 0 ? 1 : -1)); x0 = null; });
  go(cur);
})();

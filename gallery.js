// Click a screenshot on the home page to open that app's gallery full screen.
// Arrows, keyboard (← → Esc) and swipe move through it. First slide = the card's own screenshot.
(function () {
  var G = {
    "export-fuer-datev": ["datev", 5], "bmd-export": ["bmd", 3], "oss-meldung": ["oss", 4],
    "lucid-verpackungsgesetz-report": ["lucid", 6], "eu-compliance-kit": ["eukit", 5],
    "cutsheetpro": ["cutsheet", 6], "variable-w-c": ["weight", 6], "buchungsstapel": ["buchungsstapel", 2],
    "e-rechnung": ["erechnung", 4], "buchungsstapel-order-export": ["woo", 1],
    "kuendigungsbutton-for-stripe": ["kuendigungsbutton", 3], "priceup": ["priceup", 4], "carryover": ["carryover", 5], "plantally": ["plantally", 3]
  };
  var VIDEOS = [["cutsheetpro", "CutSheetPro"], ["weight", "Variable W&C"], ["datev", "Export für DATEV"], ["bmd", "BMD-Export"],
    ["lucid", "LUCID Report"], ["buchungsstapel", "Buchungsstapel"], ["erechnung", "E-Rechnung"]];

  function slidesFor(li) {
    var img = li.querySelector(".shot__img");
    var name = (li.querySelector("h3") || {}).textContent || "";
    var full = img.getAttribute("data-full");   // sharp full-size version of the card picture, if the card shows a crop
    var s = [{ src: full || img.currentSrc || img.src, alt: img.alt }];
    var g = G[li.id];
    if (g) for (var i = 1; i <= g[1]; i++) {
      var u = "/shots/gallery/" + g[0] + "/" + i + ".jpg";
      if (u !== full) s.push({ src: u, alt: name + ": picture " + (s.length + 1) });
    }
    if (li.id === "listing-videos") VIDEOS.forEach(function (v) { s.push({ src: "/videos/thumbs/" + v[0] + ".jpg", alt: v[1] + " listing video" }); });
    return { name: name.trim(), slides: s };
  }

  var box, imgEl, capEl, countEl, cur, idx = 0, lastFocus;
  function build() {
    box = document.createElement("div");
    box.className = "lb"; box.hidden = true;
    box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Screenshots");
    box.innerHTML = '<button class="lb__close" aria-label="Close">×</button>' +
      '<button class="lb__nav lb__prev" aria-label="Previous picture">‹</button>' +
      '<figure class="lb__fig"><img class="lb__img" alt=""><figcaption class="lb__cap"><b></b><span class="lb__count"></span></figcaption></figure>' +
      '<button class="lb__nav lb__next" aria-label="Next picture">›</button>';
    document.body.appendChild(box);
    imgEl = box.querySelector(".lb__img"); capEl = box.querySelector(".lb__cap b"); countEl = box.querySelector(".lb__count");
    box.querySelector(".lb__close").onclick = close;
    box.querySelector(".lb__prev").onclick = function () { go(-1); };
    box.querySelector(".lb__next").onclick = function () { go(1); };
    box.addEventListener("click", function (e) { if (e.target === box || e.target.classList.contains("lb__fig")) close(); });
    var x0 = null;
    box.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    });
    document.addEventListener("keydown", function (e) {
      if (box.hidden) return;
      if (e.key === "Escape") close(); else if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1);
    });
  }
  function show() {
    var s = cur.slides[idx];
    imgEl.src = s.src; imgEl.alt = s.alt; capEl.textContent = cur.name;
    countEl.textContent = cur.slides.length > 1 ? (idx + 1) + " / " + cur.slides.length : "";
    box.classList.toggle("lb--single", cur.slides.length < 2);
    var n = cur.slides[(idx + 1) % cur.slides.length]; if (n) new Image().src = n.src;   // preload the next one
  }
  function go(d) { idx = (idx + d + cur.slides.length) % cur.slides.length; show(); }
  function open(li) {
    if (!box) build();
    cur = slidesFor(li); idx = 0; lastFocus = document.activeElement;
    box.hidden = false; document.documentElement.classList.add("lb-open"); show();
    box.querySelector(".lb__close").focus();
  }
  function close() { box.hidden = true; document.documentElement.classList.remove("lb-open"); if (lastFocus) lastFocus.focus(); }

  document.querySelectorAll(".app .shot").forEach(function (fig) {
    var li = fig.closest(".app"); if (!li || !fig.querySelector(".shot__img")) return;
    var n = slidesFor(li).slides.length;
    fig.classList.add("shot--zoom");
    fig.tabIndex = 0; fig.setAttribute("role", "button");
    fig.setAttribute("aria-label", "Enlarge screenshots" + (n > 1 ? " (" + n + " pictures)" : ""));
    if (n > 1) { var b = document.createElement("span"); b.className = "shot__more"; b.textContent = n + " pictures"; fig.appendChild(b); }
    fig.addEventListener("click", function () { open(li); });
    fig.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(li); } });
  });
})();

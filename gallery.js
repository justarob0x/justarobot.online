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
  // Listing videos: the card opens the videos themselves (our sample file, then the YouTube ones), not pictures.
  var VIDEOS = [["AwqxXYEMQfY", "CutSheetPro"], ["9mHfcobgUvo", "Variable W&C"], ["sF0olbbhd58", "Export für DATEV"], ["MVgzaT7ezV4", "BMD-Export"],
    ["NbtlJ_2LeM8", "LUCID Report"], ["uDrlO5F5xFI", "Buchungsstapel"], ["wE1pBTlVbDk", "E-Rechnung"]];

  // UI words in the page's language (html lang): en, de, es, it.
  var L = {
    en: { pics: "pictures", vids: "videos", pic: "picture", video: "listing video", close: "Close", prev: "Previous picture", next: "Next picture", shots: "Screenshots", play: "Play the listing videos", enlarge: "Enlarge screenshots" },
    de: { pics: "Bilder", vids: "Videos", pic: "Bild", video: "Listing-Video", close: "Schließen", prev: "Vorheriges Bild", next: "Nächstes Bild", shots: "Screenshots", play: "Listing-Videos abspielen", enlarge: "Screenshots vergrößern" },
    es: { pics: "imágenes", vids: "vídeos", pic: "imagen", video: "vídeo del listado", close: "Cerrar", prev: "Imagen anterior", next: "Imagen siguiente", shots: "Capturas", play: "Reproducir los vídeos", enlarge: "Ampliar capturas" },
    it: { pics: "immagini", vids: "video", pic: "immagine", video: "video della scheda", close: "Chiudi", prev: "Immagine precedente", next: "Immagine successiva", shots: "Screenshot", play: "Riproduci i video", enlarge: "Ingrandisci gli screenshot" }
  };
  var T = L[(document.documentElement.lang || "en").slice(0, 2)] || L.en;

  function slidesFor(li) {
    var img = li.querySelector(".shot__img");
    var name = (li.querySelector("h3") || {}).textContent || "";
    var full = img.getAttribute("data-full");   // sharp full-size version of the card picture, if the card shows a crop
    if (li.id === "listing-videos") {
      var v = [{ file: "/videos/eucompliance.mp4", poster: "/videos/eucompliance-poster.jpg", alt: "EU Compliance Kit " + T.video }];
      VIDEOS.forEach(function (y) { v.push({ yt: y[0], alt: y[1] + " " + T.video }); });
      return { name: name.trim(), slides: v, videos: true };
    }
    var s = [{ src: full || img.currentSrc || img.src, alt: img.alt }];
    var g = G[li.id];
    if (g) for (var i = 1; i <= g[1]; i++) {
      var u = "/shots/gallery/" + g[0] + "/" + i + ".jpg";
      if (u !== full) s.push({ src: u, alt: name + ": " + T.pic + " " + (s.length + 1) });
    }
    return { name: name.trim(), slides: s };
  }

  var box, imgEl, vidEl, capEl, countEl, cur, idx = 0, lastFocus;
  function build() {
    box = document.createElement("div");
    box.className = "lb"; box.hidden = true;
    box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", T.shots);
    box.innerHTML = '<button class="lb__close" aria-label="' + T.close + '">×</button>' +
      '<button class="lb__nav lb__prev" aria-label="' + T.prev + '">‹</button>' +
      '<figure class="lb__fig"><img class="lb__img" alt=""><div class="lb__vid" hidden></div><figcaption class="lb__cap"><b></b><span class="lb__count"></span></figcaption></figure>' +
      '<button class="lb__nav lb__next" aria-label="' + T.next + '">›</button>';
    document.body.appendChild(box);
    imgEl = box.querySelector(".lb__img"); vidEl = box.querySelector(".lb__vid"); capEl = box.querySelector(".lb__cap b"); countEl = box.querySelector(".lb__count");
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
    var isVid = !!(s.file || s.yt);
    vidEl.innerHTML = ""; vidEl.hidden = !isVid; imgEl.hidden = isVid;      // emptying it stops the video that was playing
    if (s.file) {
      var v = document.createElement("video");
      v.src = s.file; v.poster = s.poster; v.controls = true; v.autoplay = true; v.playsInline = true; v.setAttribute("aria-label", s.alt);
      vidEl.appendChild(v);
    } else if (s.yt) {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + s.yt + "?autoplay=1&rel=0"; f.title = s.alt;
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
      vidEl.appendChild(f);
    } else { imgEl.src = s.src; imgEl.alt = s.alt; }
    capEl.textContent = isVid ? s.alt : cur.name;
    countEl.textContent = cur.slides.length > 1 ? (idx + 1) + " / " + cur.slides.length : "";
    box.classList.toggle("lb--single", cur.slides.length < 2);
    var n = cur.slides[(idx + 1) % cur.slides.length]; if (n && n.src) new Image().src = n.src;   // preload the next one
  }
  function go(d) { idx = (idx + d + cur.slides.length) % cur.slides.length; show(); }
  function open(li) {
    if (!box) build();
    cur = slidesFor(li); idx = 0; lastFocus = document.activeElement;
    box.hidden = false; document.documentElement.classList.add("lb-open"); show();
    box.querySelector(".lb__close").focus();
  }
  function close() { vidEl.innerHTML = ""; box.hidden = true; document.documentElement.classList.remove("lb-open"); if (lastFocus) lastFocus.focus(); }

  document.querySelectorAll(".app .shot").forEach(function (fig) {
    var li = fig.closest(".app"); if (!li || !fig.querySelector(".shot__img")) return;
    var sf = slidesFor(li), n = sf.slides.length, unit = " " + (sf.videos ? T.vids : T.pics);
    fig.classList.add("shot--zoom");
    fig.tabIndex = 0; fig.setAttribute("role", "button");
    fig.setAttribute("aria-label", (sf.videos ? T.play : T.enlarge) + (n > 1 ? " (" + n + unit + ")" : ""));
    if (n > 1) { var b = document.createElement("span"); b.className = "shot__more"; b.textContent = (sf.videos ? "▶ " : "") + n + unit; fig.appendChild(b); }
    fig.addEventListener("click", function () { open(li); });
    fig.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(li); } });
  });
})();

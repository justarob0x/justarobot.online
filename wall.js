/* justarobot homepage: the tool wall (three.js, self-hosted in /vendor) and the detail panel.
   Everything it shows is read from the static page: each <li class="app" data-filter data-shot> in the list. */
(function () {
  "use strict";
  var doc = document.documentElement; doc.classList.add("js");
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var wallEl = $(".wall"), panel = $("#panel"), host = $("#wall-gl");
  if (!wallEl || !panel || !host) return;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lis = $$("li.app[data-filter]");
  var APPS = lis.map(function (li) {
    var a = $("h3 a", li), ic = $(".app__icon", li);
    return { id: li.id, li: li, name: a.textContent.trim(), icon: ic ? ic.src : "", filter: li.getAttribute("data-filter").split(" ") };
  });
  var filter = "all", selectId = null;
  function matches(app, f) { return f === "all" || app.filter.indexOf(f) >= 0; }

  function show(id) {
    var app = APPS.filter(function (x) { return x.id === id; })[0];
    lis.forEach(function (li) { li.classList.toggle("is-current", !!app && li.id === id); });
    if (!app) { panel.classList.remove("on"); panel.innerHTML = ""; selectId = null; return; }
    selectId = id; var li = app.li;
    var h = document.createElement("h2"); h.textContent = app.name;
    var tags = document.createElement("p"); tags.className = "panel__tags";
    tags.textContent = $$(".tag", li).map(function (t) { return t.textContent.trim(); }).join(" · ");
    var img = document.createElement("img"); img.className = "panel__shot"; img.src = li.getAttribute("data-shot");
    img.alt = li.getAttribute("data-shot-alt") || ""; img.decoding = "async";
    var io = $(".io", li); io = io ? io.cloneNode(true) : null;
    var sum = $(".sum", li), desc = sum.cloneNode(true);
    if (/(…|\.\.\.)\s*$/.test(sum.textContent)) { var full = $("details.more p", li); if (full) desc = full.cloneNode(true); }
    desc.className = "panel__desc";
    var price = $(".price", li); price = price ? price.cloneNode(true) : null;
    var acts = $(".actions", li).cloneNode(true);
    var btnHrefs = $$(".btn", acts).map(function (b) { return b.href.replace(/\/$/, ""); });
    $$(".more-link", acts).forEach(function (m) { if (btnHrefs.indexOf(m.href.replace(/\/$/, "")) >= 0) m.remove(); });
    var x = document.createElement("button"); x.type = "button"; x.className = "panel__x";
    x.setAttribute("aria-label", wallEl.getAttribute("data-close")); x.innerHTML = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="1.8" fill="none"/></svg>';
    x.onclick = function () { show(null); };
    panel.innerHTML = "";
    [x, h, tags, img, io, desc, price, acts].forEach(function (n) { if (n) panel.appendChild(n); });
    panel.classList.add("on");
    if (innerWidth <= 900) panel.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
  }
  addEventListener("keydown", function (e) { if (e.key === "Escape") show(null); });

  // filters: the list, its sections and the wall follow the same buttons
  $$(".filters button").forEach(function (b) {
    b.addEventListener("click", function () {
      filter = b.getAttribute("data-f");
      $$(".filters button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      lis.forEach(function (li, i) { li.hidden = !matches(APPS[i], filter); });
      $$(".sec").forEach(function (s) {
        var tools = $$("li.app[data-filter]", s);
        s.hidden = filter !== "all" && (tools.length === 0 || tools.every(function (li) { return li.hidden; }));
      });
      if (selectId && !matches(APPS.filter(function (x) { return x.id === selectId; })[0], filter)) show(null);
    });
  });

  var THREE = window.THREE, renderer;
  try { if (!THREE) throw 0; renderer = new THREE.WebGLRenderer({ antialias: true }); } catch (e) { return; }
  doc.classList.add("gl");
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  host.appendChild(renderer.domElement); renderer.domElement.setAttribute("aria-hidden", "true");
  var scene0 = new THREE.Scene(); scene0.background = new THREE.Color("#0D2F26");
  var scene = new THREE.Group(); scene0.add(scene); scene.rotation.set(-0.06, -0.3, 0);
  var cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  scene.add(new THREE.HemisphereLight("#FFF6E0", "#0A241C", 1.1));
  var key = new THREE.DirectionalLight("#FFF1D6", 2.4); key.position.set(-7, 5, 4.5); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 6; key.shadow.bias = -0.0008; scene.add(key);
  var W = 1, H = 1, GX = 1.6, GY = 1.85, r = 0.16, w2 = W / 2, h2 = H / 2;
  var shape = new THREE.Shape();
  shape.moveTo(-w2 + r, -h2); shape.lineTo(w2 - r, -h2); shape.quadraticCurveTo(w2, -h2, w2, -h2 + r); shape.lineTo(w2, h2 - r);
  shape.quadraticCurveTo(w2, h2, w2 - r, h2); shape.lineTo(-w2 + r, h2); shape.quadraticCurveTo(-w2, h2, -w2, h2 - r);
  shape.lineTo(-w2, -h2 + r); shape.quadraticCurveTo(-w2, -h2, -w2 + r, -h2);
  var hole = new THREE.Path(); hole.absarc(0, h2 - 0.12, 0.045, 0, Math.PI * 2, true); shape.holes.push(hole);
  var geo = new THREE.ExtrudeGeometry(shape, { depth: 0.09, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3 });
  var faceGeo = new THREE.PlaneGeometry(W * 0.74, H * 0.74), pegGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.28, 16);
  var pegMat = new THREE.MeshStandardMaterial({ color: "#B8BDB9", metalness: 0.85, roughness: 0.3 });
  var icons = {};
  APPS.forEach(function (a) {
    var c = document.createElement("canvas"); c.width = c.height = 256;
    var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    var im = new Image(); im.onload = function () { c.getContext("2d").drawImage(im, 0, 0, 256, 256); t.needsUpdate = true; }; im.src = a.icon;
    icons[a.id] = t;
  });
  function rr(g, x, y, w, h, rad) { g.beginPath(); g.moveTo(x + rad, y); g.arcTo(x + w, y, x + w, y + h, rad); g.arcTo(x + w, y + h, x, y + h, rad); g.arcTo(x, y + h, x, y, rad); g.arcTo(x, y, x + w, y, rad); g.closePath(); }
  // the most even grid for the number of tools; wider only when the stage is very wide
  function pickCols(n, aspect) {
    var o = [];
    for (var c = 2; c <= n; c++) { var rows = Math.ceil(n / c); o.push({ c: c, empty: rows * c - n, ratio: (c * GX) / (rows * GY) }); }
    o = o.filter(function (x) { return x.empty === 0 || x.empty < x.c / 2; });
    o.sort(function (a, b) { return (a.empty - b.empty) * 4 + Math.abs(Math.log(a.ratio / aspect)) - Math.abs(Math.log(b.ratio / aspect)); });
    return o[0].c;
  }
  var L = null, plates = [], board = null;
  function build(cols) {
    if (board) { scene.remove(board); board.geometry.dispose(); board.material.forEach(function (m) { if (m.map) m.map.dispose(); m.dispose(); }); }
    plates.forEach(function (p) { scene.remove(p); p.userData.body.material.dispose(); p.userData.face.material.dispose(); });
    var rows = Math.ceil(APPS.length / cols), bW = cols * GX + 0.8, bH = rows * GY + 0.6;
    var pos = function (i) { var c = i % cols, rw = Math.floor(i / cols); return [(c - (cols - 1) / 2) * GX, ((rows - 1) / 2 - rw) * GY + 0.12]; };
    var cv = document.createElement("canvas"); cv.width = 2048; cv.height = Math.round(2048 * bH / bW);
    var g = cv.getContext("2d"), px = cv.width / bW;
    var toPx = function (x, y) { return [(x + bW / 2) * px, (bH / 2 - y) * px]; };
    g.fillStyle = "#174A3C"; g.fillRect(0, 0, cv.width, cv.height);
    var gr = g.createLinearGradient(0, 0, cv.width, cv.height); gr.addColorStop(0, "rgba(255,255,255,.04)"); gr.addColorStop(1, "rgba(0,0,0,.12)"); g.fillStyle = gr; g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = "rgba(4,20,15,.75)"; var st = 0.25 * px;
    for (var y = st / 2; y < cv.height; y += st) for (var x = st / 2; x < cv.width; x += st) { g.beginPath(); g.arc(x, y, st * 0.13, 0, 7); g.fill(); }
    APPS.forEach(function (a, i) {
      var p = pos(i), q = toPx(p[0], p[1]), cx = q[0], cy = q[1], w = (W + 0.12) * px, h = (H + 0.12) * px;
      g.fillStyle = "rgba(241,233,210,.10)"; rr(g, cx - w / 2, cy - h / 2, w, h, 0.18 * px); g.fill();
      g.strokeStyle = "#F1E9D2"; g.lineWidth = px * 0.022; g.setLineDash([px * 0.06, px * 0.035]); rr(g, cx - w / 2, cy - h / 2, w, h, 0.18 * px); g.stroke(); g.setLineDash([]);
      g.fillStyle = "#F1E9D2"; g.font = "500 " + Math.round(px * 0.105) + 'px "IBM Plex Mono", monospace'; g.textAlign = "center"; g.textBaseline = "top";
      var l1 = "", l2 = ""; a.name.split(" ").forEach(function (wd) { if ((l1 + " " + wd).trim().length <= 17 && !l2) l1 = (l1 + " " + wd).trim(); else l2 = (l2 + " " + wd).trim(); });
      if (l2.length > 18) l2 = l2.slice(0, 17) + "…";
      g.fillText(l1, cx, cy + h / 2 + px * 0.08); if (l2) g.fillText(l2, cx, cy + h / 2 + px * 0.21);
    });
    var tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    var side = new THREE.MeshStandardMaterial({ color: "#0E3329", roughness: 0.9 });
    board = new THREE.Mesh(new THREE.BoxGeometry(bW, bH, 0.12), [side, side, side, side, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }), side]);
    board.position.z = -0.06; board.receiveShadow = true; scene.add(board);
    var sc = key.shadow.camera; sc.left = -bW / 2 - 1; sc.right = bW / 2 + 1; sc.top = bH / 2 + 1; sc.bottom = -bH / 2 - 1; sc.near = 1; sc.far = 20; sc.updateProjectionMatrix();
    plates = APPS.map(function (a, i) {
      var p = pos(i), grp = new THREE.Group();
      var body = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: "#F7F3E8", roughness: 0.45 })); body.castShadow = body.receiveShadow = true; grp.add(body);
      var face = new THREE.Mesh(faceGeo, new THREE.MeshStandardMaterial({ map: icons[a.id], roughness: 0.5, transparent: true })); face.position.set(0, -0.04, 0.115); grp.add(face);
      var peg = new THREE.Mesh(pegGeo, pegMat); peg.rotation.x = Math.PI / 2; peg.position.set(0, h2 - 0.12, 0.06); peg.castShadow = true; grp.add(peg);
      var pivot = new THREE.Group(); pivot.position.set(p[0], p[1] + h2 - 0.12, 0.02); grp.position.set(0, -(h2 - 0.12), 0); pivot.add(grp); scene.add(pivot);
      pivot.userData = { id: a.id, app: a, body: body, face: face, homeX: p[0], t: { z: 0, rx: 0, ry: 0, s: 1, dim: 0 }, c: { z: 0, rx: 0, ry: 0, s: 1, dim: 0 } };
      body.userData.pivot = face.userData.pivot = pivot; return pivot;
    });
    L = { cols: cols, bW: bW, bH: bH };
  }
  var shift = 0, zoom = 1;
  function base() { var v = Math.tan(cam.fov * Math.PI / 360); return Math.max((L.bH * 0.98) / 2 / v, (L.bW * 0.95) / 2 / v / cam.aspect); }
  function layout() {
    var w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); cam.aspect = w / h;
    var cols = pickCols(APPS.length, cam.aspect); if (!L || cols !== L.cols) build(cols); cam.updateProjectionMatrix();
  }
  layout(); var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(layout, 120); });
  var ray = new THREE.Raycaster(), m = new THREE.Vector2(-9, -9), hover = null, mx = 0, my = 0;
  host.addEventListener("pointermove", function (e) { var b = host.getBoundingClientRect(); m.x = ((e.clientX - b.left) / b.width) * 2 - 1; m.y = -((e.clientY - b.top) / b.height) * 2 + 1; mx = m.x; my = m.y; });
  host.addEventListener("pointerleave", function () { m.set(-9, -9); mx = my = 0; });
  host.addEventListener("click", function () { if (hover && matches(hover.userData.app, filter)) show(hover.userData.id === selectId ? null : hover.userData.id); });
  var clock = new THREE.Clock(), e1 = new THREE.Vector3(), e2 = new THREE.Vector3(), visible = true;
  new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(host);
  function frame() {
    requestAnimationFrame(frame);
    if (!L || !visible) { clock.getDelta(); return; }
    var dt = Math.min(clock.getDelta(), 0.05), k = reduce ? 1 : 1 - Math.pow(0.0009, dt);
    ray.setFromCamera(m, cam);
    var hit = ray.intersectObjects(plates.reduce(function (a, p) { return a.concat([p.userData.body, p.userData.face]); }, []))[0];
    hover = hit ? hit.object.userData.pivot : null;
    host.style.cursor = hover && matches(hover.userData.app, filter) ? "pointer" : "default";
    var wide = innerWidth > 900;
    plates.forEach(function (p) {
      var u = p.userData, on = matches(u.app, filter), t = u.t, c = u.c;
      t.dim = on ? 0 : 1; t.z = 0; t.rx = 0; t.ry = 0; t.s = on ? 1 : 0.9;
      if (p === hover && on && u.id !== selectId) { t.z = 0.18; t.rx = -0.28; t.ry = (u.homeX > 0 ? -1 : 1) * 0.06; }
      if (u.id === selectId) { if (wide) { t.z = 1.1; t.rx = -0.1; t.ry = 0.22; t.s = 1.1; } else { t.z = 0.5; t.rx = -0.15; t.ry = 0; t.s = 1.05; } }
      for (var n in c) c[n] += (t[n] - c[n]) * k;
      p.position.z = 0.02 + c.z; p.rotation.x = c.rx; p.rotation.y = c.ry; p.scale.setScalar(c.s);
      u.body.material.color.setStyle(c.dim > 0.5 ? "#5E7469" : "#F7F3E8"); u.face.material.opacity = 1 - c.dim * 0.75;
    });
    // with the panel open on a wide screen, frame the wall in the space left of the panel
    var open = panel.classList.contains("on") && wide, W_ = host.clientWidth, pw = open ? panel.offsetWidth + 32 : 0;
    e1.set(-L.bW / 2, 0, 0).applyMatrix4(scene.matrixWorld).project(cam); e2.set(L.bW / 2, 0, 0).applyMatrix4(scene.matrixWorld).project(cam);
    var bw = Math.abs(e2.x - e1.x) / 2 * W_ / zoom;
    var zT = open ? Math.min(1, Math.max(0.5, (W_ - pw - 40) / bw)) : 1, sT = open ? pw / (2 * W_) : 0;
    zoom += (zT - zoom) * k; shift += (sT - shift) * k; cam.zoom = zoom;
    cam.filmOffset = shift * cam.getFilmWidth() * cam.aspect * 2 * Math.tan(cam.fov * Math.PI / 360) / zoom;
    cam.updateProjectionMatrix();
    var tx = reduce ? 0 : mx * 0.5, ty = reduce ? 0 : my * 0.35;
    cam.position.x += (tx - cam.position.x) * 0.06; cam.position.y += (ty - 0.15 - cam.position.y) * 0.06; cam.position.z = base(); cam.lookAt(0.35, -0.1, 0);
    renderer.render(scene0, cam);
  }
  frame();
})();

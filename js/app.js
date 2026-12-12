/* PixbinduEdit — editor front-end.
 * Original implementation, MIT licensed. Everything runs locally in the browser.
 */
(function () {
  'use strict';

  var C = window.PSCore;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var byId = function (id) { return document.getElementById(id); };

  var MAX_BACKING = 12e6;

  /* The largest document side the editor will hold. A bigger photo is scaled
     down as a whole; it is never squashed in one direction. */
  var MAX_DOC_SIDE = 4096;
  var AUTOSAVE_KEY = 'pixbinduedit.autosave.v3';
  var RECOVERY_DB = 'pixbinduedit-recovery';
  /* The product has been renamed twice and these storage names went with it.
     A project autosaved under an older name is usually the user's only copy, so
     every earlier name is still read once and carried forward — newest first. */
  var LEGACY_AUTOSAVE_KEYS = ['pixbindu.autosave.v3', 'pixelstudioedit.autosave.v3'];
  var LEGACY_RECOVERY_DBS = ['pixbindu-recovery', 'pixelstudioedit-recovery'];
  var BLEND_MODES = {
    normal: 'source-over', multiply: 'multiply', screen: 'screen',
    overlay: 'overlay', darken: 'darken', lighten: 'lighten', difference: 'difference'
  };
  function safeBlendMode(mode) { return Object.prototype.hasOwnProperty.call(BLEND_MODES, mode) ? mode : 'normal'; }

  var STICKERS = [
    '★', '☆', '✦', '❤', '♥', '●', '■', '▲', '◆', '⬟',
    '✓', '✖', '→', '↺', '☀', '☁', '⚡', '♪', '✈', '⚑',
    '☺', '☹', '✿', '❄', '🍄', '🌸', '⭐', '🔥', '🎮', '👾',
    '🤖', '💎', '🎈', '🍕', '😀', '😎', '🚀', '💡', '🏆', '🎯'
  ];

  /* Brush presets, the five jobs a brush is actually used for. The numbers
     follow the conventions the big editors settled on: ink is hard and dense,
     an airbrush is soft with low flow, a marker sits between the two, and the
     pixel preset is a hard square with wide spacing so dabs stay countable. */
  var BRUSH_PRESETS = {
    ink: { hardness: 95, flow: 100, spacing: 4, smooth: 35, tip: 'round' },
    airbrush: { hardness: 5, flow: 22, spacing: 8, smooth: 20, tip: 'round' },
    marker: { hardness: 70, flow: 65, spacing: 6, smooth: 10, tip: 'round' },
    pixel: { hardness: 100, flow: 100, spacing: 20, smooth: 0, tip: 'square' },
    charcoal: { hardness: 25, flow: 45, spacing: 26, smooth: 5, tip: 'round' }
  };

  var FONTS = [
    { name: 'Arcade', css: "'Press Start 2P', monospace" },
    { name: 'Bungee', css: 'Bungee, Impact, sans-serif' },
    { name: 'Lobster', css: 'Lobster, cursive' },
    { name: 'Pacifico', css: 'Pacifico, cursive' },
    { name: 'Anton', css: 'Anton, Impact, sans-serif' },
    { name: 'Righteous', css: 'Righteous, sans-serif' },
    { name: 'Monoton', css: 'Monoton, fantasy' },
    { name: 'Orbitron', css: 'Orbitron, sans-serif' },
    { name: 'Bebas', css: "'Bebas Neue', Impact, sans-serif" },
    { name: 'Caveat', css: 'Caveat, cursive' },
    { name: 'Fredoka', css: 'Fredoka, sans-serif' },
    { name: 'Cinzel', css: 'Cinzel, serif' },
    { name: 'Impact', css: 'Impact, sans-serif' },
    { name: 'Georgia', css: 'Georgia, serif' },
    { name: 'Courier', css: "'Courier New', monospace" },
    { name: 'Arial', css: 'Arial, Helvetica, sans-serif' }
  ];

  var S = {
    w: 64, h: 64, zoom: 8,
    layers: [], active: 0,
    tool: 'pencil',
    color: '#1b1b1f', color2: '#ffffff',
    brush: 1, opacity: 1, tolerance: 0,
    /* Paint brush: the four numbers every raster editor exposes (Aseprite's
       brush size, Photoshop's hardness and flow, Procreate's spacing) plus the
       stabiliser and the tip shape. */
    hardness: 80, flow: 100, spacing: 12, smooth: 0, tip: 'round', pressFlow: false,
    symX: false, symY: false, showGrid: false, showChecker: true, crisp: false,
    fillShapes: false, strokeActive: false, pressureEnabled: false,
    sel: null, floating: null, preview: null, drag: null, panning: null,
    history: [], hpos: -1,
    objects: [], selectedObj: null, objSeq: 1,
    groups: [], groupSeq: 1,
    fxBase: null, textAnchor: null,
    palette: [], ready: false, spaceDown: false,
    text: {
      font: "'Press Start 2P', monospace",
      bold: true, italic: false, gradient: false,
      stroke: 0, strokeColor: '#000000',
      shadow: 0, shadowColor: '#000000',
      curve: 0, depth: 0, depthColor: '#2b2b3a',
      letterSpacing: 0, lineHeight: 1.25, align: 'left',
      reflection: false, emboss: false
    },
    sticker: '★',
    mode3d: 'text',
    tab: 'text'
  };

  var screen, screenCtx, stage, stageWrap;
  var bgCanvas, bgCtx, overlayCanvas, overlayCtx;
  /* Signature of the last background painted. The checkerboard and grid only
     depend on the canvas size, the zoom and two toggles, so repainting them on
     every pointer move was pure waste — see render(). */
  var bgSig = '';
  var maskTmp = document.createElement('canvas');
  var compCv = document.createElement('canvas');
  var compCtx = compCv.getContext('2d');
  var prevCv = document.createElement('canvas');
  var prevCtx = prevCv.getContext('2d');
  var strokeCv = document.createElement('canvas');
  var strokeCtx = strokeCv.getContext('2d');
  var checkerPattern = null;
  var toastTimer = null;
  var autosaveTimer = null;

  /* ----------------------------------------------------------------- helpers */

  function toast(msg) {
    var t = byId('toast');
    if (!t) return;
    /* #toast is a `role="status"` live region (see index.html), so the text
       change is what a screen reader announces. Setting textContent twice in
       the same frame is collapsed by some AT, so clear first when the message
       repeats. */
    if (t.textContent === msg) t.textContent = '';
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  function on(id, evt, fn) {
    var el = byId(id);
    if (!el) { console.warn('pixbinduedit: missing element #' + id); return; }
    el.addEventListener(evt, fn);
  }

  /* One dialog builder for every modal in the editor.
     The overlay used to be a plain <div>: measured in Chromium, opening the
     quick guide left `document.activeElement` on <body>, the markup carried no
     role, and Tab walked straight out of the dialog into the page behind it.
     It is now a labelled `role="dialog"` with `aria-modal`, focus moved to the
     first control, Tab held inside, and focus returned to whatever opened it. */
  var dialogSeq = 0;

  function focusables(root) {
    return $$('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', root)
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
  }

  function modal(title, html, onOk, okLabel) {
    var opener = document.activeElement;
    var titleId = 'dlg-title-' + (++dialogSeq);
    var overlay = document.createElement('div');
    overlay.className = 'overlay';
    overlay.innerHTML =
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="' + titleId + '">' +
      '<h3 id="' + titleId + '">' + title + '</h3><div class="content">' + html + '</div>' +
      '<div class="actions"><button class="btn" data-cancel>Cancel</button>' +
      '<button class="btn primary" data-ok>' + (okLabel || 'OK') + '</button></div></div>';
    document.body.appendChild(overlay);
    function close() {
      overlay.remove();
      document.removeEventListener('keydown', esc, true);
      /* put the caret back where it was, so closing a dialog does not dump the
         keyboard user at the top of the document */
      if (opener && opener.focus && document.contains(opener)) opener.focus();
    }
    function esc(e) {
      if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
      if (e.key !== 'Tab') return;
      var list = focusables(overlay);
      if (!list.length) return;
      var first = list[0], last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener('keydown', esc, true);
    overlay.addEventListener('mousedown', function (e) { if (e.target === overlay) close(); });
    $('[data-cancel]', overlay).onclick = close;
    $('[data-ok]', overlay).onclick = function () { if (onOk(overlay) !== false) close(); };
    var firstField = overlay.querySelector('.content input, .content select, .content textarea') ||
      overlay.querySelector('[data-ok]');
    if (firstField && firstField.focus) firstField.focus();
    return overlay;
  }

  function saveBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  function offscreen(w, h) {
    var cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    var c = cv.getContext('2d');
    c.imageSmoothingEnabled = false;
    return cv;
  }

  /* How many pixels an imported photo may become. A 12 MP phone photo
     (4032×3024) fits the desktop budget and arrives at its own resolution; a
     phone gets half, because every layer costs W×H×4 bytes and the history
     keeps several copies of it. */
  function importPixelBudget() {
    var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    return coarse ? 8e6 : 16e6;
  }

  /* One scale for both sides — this is the whole point of the function.
     Import used to clamp width and height to 2048 independently, so a
     4000×3000 photo became 2048×1775 (13.5% squashed), a 6000×2000 panorama
     42% squashed and a 1000×4000 tall photo 95% squashed. Rounding is applied
     once, to the already-scaled size, so the aspect ratio survives. */
  function fitWithin(w, h, maxSide, maxPixels) {
    /* the maths lives in js/core.js so it can be unit-tested without a DOM */
    return C.fitWithin(w, h, maxSide, maxPixels);
  }

  /* Draws src into ctx at dw×dh. One drawImage with a big reduction samples
     too few source pixels and aliases, so halve in steps first and only then
     make the final draw. */
  function drawScaled(ctx, src, dw, dh) {
    /* naturalWidth first: an <img> that is not in the document reports its
       layout width, which is 0 before it is styled, while a canvas has no
       naturalWidth at all and falls back to width */
    var cw = src.naturalWidth || src.width;
    var ch = src.naturalHeight || src.height;
    var cur = src;
    if (dw >= cw || dh >= ch) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(src, 0, 0, dw, dh);
      return;
    }
    while (cw > dw * 2 && ch > dh * 2) {
      var nw = Math.max(dw, Math.round(cw / 2));
      var nh = Math.max(dh, Math.round(ch / 2));
      var tmp = document.createElement('canvas');
      tmp.width = nw; tmp.height = nh;
      var tctx = tmp.getContext('2d');
      tctx.imageSmoothingEnabled = true;
      tctx.imageSmoothingQuality = 'high';
      tctx.drawImage(cur, 0, 0, cw, ch, 0, 0, nw, nh);
      cur = tmp; cw = nw; ch = nh;
    }
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(cur, 0, 0, cw, ch, 0, 0, dw, dh);
  }

  /* ------------------------------------------------------------------ layers */

  function mkLayer(name) {
    var cv = document.createElement('canvas');
    cv.width = S.w;
    cv.height = S.h;
    return {
      name: name, visible: true, opacity: 1, locked: false, blendMode: 'normal',
      groupId: null, mask: null,
      canvas: cv, ctx: cv.getContext('2d', { willReadFrequently: true })
    };
  }

  /* ------------------------------------------------------------ groups/masks */

  function groupById(id) {
    for (var i = 0; i < S.groups.length; i++) if (S.groups[i].id === id) return S.groups[i];
    return null;
  }

  function layerVisible(l) {
    if (!l.visible) return false;
    if (l.groupId) {
      var g = groupById(l.groupId);
      if (g && !g.visible) return false;
    }
    return true;
  }

  function addGroup() {
    var g = { id: 'g' + (S.groupSeq++), name: 'Group ' + S.groups.length + 1, visible: true, collapsed: false };
    S.groups.push(g);
    var l = activeLayer();
    if (l) l.groupId = g.id;
    pushHistory(); renderLayers(); render();
    toast('Group created — the active layer is inside it');
  }

  function ungroupActive() {
    var l = activeLayer();
    if (!l || !l.groupId) { toast('Active layer is not in a group'); return; }
    var id = l.groupId;
    S.layers.forEach(function (x) { if (x.groupId === id) x.groupId = null; });
    S.groups = S.groups.filter(function (g) { return g.id !== id; });
    pushHistory(); renderLayers(); render();
  }

  function toggleCollapseActive() {
    var l = activeLayer();
    if (!l || !l.groupId) { toast('Active layer is not in a group'); return; }
    var g = groupById(l.groupId);
    if (!g) return;
    g.collapsed = !g.collapsed;
    renderLayers();
  }

  function makeMaskFromSelection() {
    var l = guardLayer();
    if (!l) return;
    var mask = document.createElement('canvas');
    mask.width = S.w; mask.height = S.h;
    var mc = mask.getContext('2d');
    if (S.sel) {
      mc.fillStyle = '#ffffff';
      mc.fillRect(S.sel.x, S.sel.y, S.sel.w, S.sel.h);
    } else {
      mc.fillStyle = '#ffffff';
      mc.fillRect(0, 0, S.w, S.h);
      toast('No selection — the mask starts fully visible');
    }
    l.mask = { canvas: mask, enabled: true };
    pushHistory(); render(); renderLayers();
    toast('Mask created');
  }

  function toggleMask() {
    var l = activeLayer();
    if (!l || !l.mask) { toast('This layer has no mask'); return; }
    l.mask.enabled = !l.mask.enabled;
    pushHistory(); render(); renderLayers();
    toast(l.mask.enabled ? 'Mask on' : 'Mask off');
  }

  function removeMask() {
    var l = activeLayer();
    if (!l || !l.mask) { toast('This layer has no mask'); return; }
    l.mask = null;
    pushHistory(); render(); renderLayers();
    toast('Mask removed');
  }

  function activeLayer() { return S.layers[S.active]; }

  function guardLayer() {
    var l = activeLayer();
    if (!l) { toast('No layer selected'); return null; }
    if (l.locked) { toast('Layer is locked'); return null; }
    if (!l.visible) { toast('Layer is hidden'); return null; }
    return l;
  }

  /* ----------------------------------------------------------------- history */

  /* Compares two pixel buffers quickly so unchanged layers can be shared. */
  function sameData(a, b) {
    if (!a || !b) return false;
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i += 4) {
      if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2] || a[i + 3] !== b[i + 3]) return false;
    }
    return true;
  }

  /* Snapshot with copy-on-write: a layer whose pixels did not change keeps the
     previous buffer by reference, so history only stores what actually changed. */
  function snapshot(previous) {
    var prevLayers = previous && previous.layers ? previous.layers : [];

    return {
      w: S.w, h: S.h, active: S.active,
      objects: JSON.parse(JSON.stringify(S.objects.map(function (o) {
        var c = {}; Object.keys(o).forEach(function (k) { if (k.charAt(0) !== '_') c[k] = o[k]; });
        return c;
      }))),
      selectedObj: S.selectedObj,
      groups: JSON.parse(JSON.stringify(S.groups)),
      layers: S.layers.map(function (l) {
        var data = l.ctx.getImageData(0, 0, S.w, S.h);
        var reuse = null;
        prevLayers.forEach(function (pl) {
          if (reuse) return;
          if (pl.name === l.name && pl.data && sameData(pl.data.data, data.data)) reuse = pl.data;
        });
        return {
          name: l.name, visible: l.visible, opacity: l.opacity, locked: l.locked,
          blendMode: safeBlendMode(l.blendMode), groupId: l.groupId,
          mask: l.mask ? {
            enabled: l.mask.enabled,
            data: l.mask.canvas.getContext('2d').getImageData(0, 0, S.w, S.h)
          } : null,
          data: reuse || data
        };
      })
    };
  }

  function restore(snap) {
    S.w = snap.w; S.h = snap.h;
    S.layers = snap.layers.map(function (o) {
      var l = mkLayer(o.name);
      l.visible = o.visible; l.opacity = o.opacity; l.locked = o.locked;
      l.blendMode = safeBlendMode(o.blendMode);
      /* putImageData copies into the canvas, so the history buffer cannot be
         mutated by later painting and the extra allocation was pure cost:
         390 ms per undo on a 2048x2048 four-layer document. */
      l.ctx.putImageData(o.data, 0, 0);
      return l;
    });
    S.active = Math.min(snap.active, S.layers.length - 1);
    S.groups = snap.groups ? JSON.parse(JSON.stringify(snap.groups)) : [];
    (snap.layers || []).forEach(function (o, i) {
      var l = S.layers[i];
      if (!l) return;
      l.groupId = o.groupId || null;
      if (o.mask) {
        var mc = document.createElement('canvas');
        mc.width = S.w; mc.height = S.h;
        mc.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(o.mask.data.data), S.w, S.h), 0, 0);
        l.mask = { canvas: mc, enabled: o.mask.enabled };
      }
    });
    S.objects = (snap.objects || []).map(function (o) { return Object.assign({}, o); });
    S.selectedObj = snap.selectedObj || null;
    S.sel = null; S.floating = null; S.preview = null;
    render(); renderObjects(); renderLayers(); updateStatus();
  }

  function setSaveStatus(text) {
    var el = byId('save-status');
    if (el) { el.textContent = text; el.classList.toggle('dirty', text !== 'Saved'); }
  }

  /* History depth adapts to the document size: 24 snapshots of a 64×64 sprite is
     a few megabytes, but 24 snapshots of a 1024×1024 poster is 100 MB and will
     crash a phone. Keep roughly 64 MB of undo data. */
  function historyDepth() {
    var per = Math.max(1, S.w * S.h * 4) * Math.max(1, S.layers.length);
    return Math.max(4, Math.min(24, Math.floor(64e6 / per)));
  }

  function pushHistory() {
    setSaveStatus('Unsaved');
    S.history = S.history.slice(0, S.hpos + 1);
    S.history.push(snapshot(S.history[S.history.length - 1]));
    var depth = historyDepth();
    while (S.history.length > depth) S.history.shift();
    S.hpos = S.history.length - 1;
    updateHistoryButtons();
    queueAutosave();
  }

  function undo() {
    if (S.hpos <= 0) return;
    S.hpos--;
    restore(S.history[S.hpos]);
    updateHistoryButtons();
  }

  function redo() {
    if (S.hpos >= S.history.length - 1) return;
    S.hpos++;
    restore(S.history[S.hpos]);
    updateHistoryButtons();
  }

  function updateHistoryButtons() {
    byId('btn-undo').disabled = S.hpos <= 0;
    byId('btn-redo').disabled = S.hpos >= S.history.length - 1;
  }

  /* --------------------------------------------------------------- rendering */

  function effZoom() {
    /* Coarse-pointer devices get a lower backing-store budget: the editor still
       renders at native document resolution, but avoids tripling large canvases
       into a memory spike on phones and tablets. */
    var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    var budget = coarse ? 8e6 : MAX_BACKING;
    var dpr = Math.min(coarse ? 2 : 3, Math.max(1, window.devicePixelRatio || 1));
    var max = Math.sqrt(budget / Math.max(1, S.w * S.h)) / dpr;
    /* fractional scales are allowed so a large artboard can always fit the screen */
    return Math.max(0.05, Math.min(S.zoom, Math.max(0.05, max)));
  }

  function composite() {
    if (compCv.width !== S.w || compCv.height !== S.h) { compCv.width = S.w; compCv.height = S.h; }
    compCtx.clearRect(0, 0, S.w, S.h);
    for (var i = 0; i < S.layers.length; i++) {
      var l = S.layers[i];
      if (!layerVisible(l) || l.opacity <= 0) continue;
      compCtx.globalAlpha = l.opacity;
      compCtx.globalCompositeOperation = BLEND_MODES[safeBlendMode(l.blendMode)];
      if (l.mask && l.mask.enabled) {
        if (maskTmp.width !== S.w || maskTmp.height !== S.h) { maskTmp.width = S.w; maskTmp.height = S.h; }
        var mt = maskTmp.getContext('2d');
        mt.clearRect(0, 0, S.w, S.h);
        mt.globalCompositeOperation = 'source-over';
        mt.drawImage(l.canvas, 0, 0);
        mt.globalCompositeOperation = 'destination-in';
        mt.drawImage(l.mask.canvas, 0, 0);
        mt.globalCompositeOperation = 'source-over';
        compCtx.drawImage(maskTmp, 0, 0);
      } else {
        compCtx.drawImage(l.canvas, 0, 0);
      }
    }
    compCtx.globalAlpha = 1;
    compCtx.globalCompositeOperation = 'source-over';
    for (var j = 0; j < S.objects.length; j++) {
      var o = S.objects[j];
      if (!o.visible) continue;
      var cv = objectCanvas(o);
      if (cv) compCtx.drawImage(cv, 0, 0);
    }
    return compCv;
  }

  /* Transparency checkerboard: small, low-contrast squares in screen space so it
     never competes with the artwork. */
  function drawChecker(ctx, W, H) {
    var cell = 16;
    /* the conventional light-grey transparency grid, so dark ink stays readable
       and the artboard reads as "paper" rather than another dark panel */
    ctx.fillStyle = '#d6d9df';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#cbcfd7';
    for (var y = 0; y < H; y += cell) {
      for (var x = ((y / cell) % 2) * cell; x < W; x += cell * 2) {
        ctx.fillRect(x, y, Math.min(cell, W - x), Math.min(cell, H - y));
      }
    }
  }

  function drawShape(c, p) {
    var x0 = p.x0, y0 = p.y0, x1 = p.x1, y1 = p.y1;
    var lw = Math.max(1, S.brush);
    var off = lw % 2 === 1 ? 0.5 : 0;
    c.save();
    c.globalAlpha = S.opacity;
    c.strokeStyle = p.color;
    c.fillStyle = p.color;
    c.lineWidth = lw;
    if (p.tool === 'line') {
      c.beginPath();
      c.moveTo(x0 + off, y0 + off);
      c.lineTo(x1 + off, y1 + off);
      c.stroke();
    } else if (p.tool === 'rect') {
      var rx = Math.min(x0, x1), ry = Math.min(y0, y1);
      var rw = Math.abs(x1 - x0) + 1, rh = Math.abs(y1 - y0) + 1;
      if (S.fillShapes) c.fillRect(rx, ry, rw, rh);
      else c.strokeRect(rx + off, ry + off, rw - 1, rh - 1);
    } else if (p.tool === 'ellipse') {
      var cx = (x0 + x1) / 2 + 0.5, cy = (y0 + y1) / 2 + 0.5;
      var rx2 = Math.abs(x1 - x0) / 2 + 0.5, ry2 = Math.abs(y1 - y0) / 2 + 0.5;
      c.beginPath();
      c.ellipse(cx, cy, rx2, ry2, 0, 0, Math.PI * 2);
      if (S.fillShapes) c.fill(); else c.stroke();
    }
    c.restore();
  }

  function render() {
    var z = effZoom();
    if (stage) stage.classList.toggle('crisp', !!S.crisp);
    var W = Math.max(1, Math.round(S.w * z)), H = Math.max(1, Math.round(S.h * z));
    /* Device pixel ratio: the backing store is denser than the CSS box, so text and
       edges stay sharp on retina screens without changing document coordinates. */
    var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    var dpr = Math.min(coarse ? 2 : 3, Math.max(1, window.devicePixelRatio || 1));
    var bw = Math.round(W * dpr), bh = Math.round(H * dpr);

    [screen, bgCanvas, overlayCanvas].forEach(function (cv) {
      if (cv.width !== bw || cv.height !== bh) { cv.width = bw; cv.height = bh; }
      cv.style.width = W + 'px';
      cv.style.height = H + 'px';
    });
    stage.style.width = W + 'px';
    stage.style.height = H + 'px';

    /* --- layer 1: background, checkerboard and grid -------------------------
     * This used to run on every render, which is every pointer move. The
     * checkerboard alone is one fillRect per 16px square, so on a 2867×2150
     * stage it was ~24,000 fillRects per frame — the reason a full-resolution
     * photo felt like it was dragging. Nothing here depends on the artwork,
     * only on the stage size, the zoom and two toggles, so it is painted once
     * per signature and then left alone. */
    var sig = [bw, bh, dpr, S.showChecker ? 1 : 0, S.showGrid ? 1 : 0, S.w, S.h, z.toFixed(3)].join('|');
    if (sig !== bgSig) {
      bgSig = sig;
      bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bgCtx.imageSmoothingEnabled = false;
      bgCtx.clearRect(0, 0, W, H);
      if (S.showChecker) drawChecker(bgCtx, W, H);
      else { bgCtx.fillStyle = '#ffffff'; bgCtx.fillRect(0, 0, W, H); }
      if (S.showGrid && z >= 8) {
        bgCtx.save();
        bgCtx.strokeStyle = 'rgba(20,24,32,0.16)';
        bgCtx.lineWidth = 1;
        bgCtx.beginPath();
        for (var gx = 1; gx < S.w; gx++) { bgCtx.moveTo(gx * z + 0.5, 0); bgCtx.lineTo(gx * z + 0.5, H); }
        for (var gy = 1; gy < S.h; gy++) { bgCtx.moveTo(0, gy * z + 0.5); bgCtx.lineTo(W, gy * z + 0.5); }
        bgCtx.stroke();
        bgCtx.restore();
      }
    }

    /* --- layer 2: document content ------------------------------------------ */
    screenCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    screenCtx.clearRect(0, 0, W, H);
    /* zoomed out → smooth preview; 100% or more → crisp pixels */
    screenCtx.imageSmoothingEnabled = !S.crisp || z < 1;
    /* Downscaling a 12 MP composite to the stage costs ~195ms a frame with the
       'high' filter and ~43ms with 'low'; at these ratios the two are visually
       indistinguishable. So a stroke or pan gets the cheap filter to stay
       responsive, and the frame drawn when the gesture ends gets the sharp one,
       which is the picture the user actually looks at. */
    var drawRatio = W / Math.max(1, S.w);
    var moving = !!(S.strokeActive || S.drag || S.panning || S.preview);
    screenCtx.imageSmoothingQuality = (moving && drawRatio < 0.9) ? 'low' : 'high';
    screenCtx.drawImage(composite(), 0, 0, W, H);

    if (S.strokeActive && strokeCv.width === S.w && strokeCv.height === S.h) {
      screenCtx.save();
      screenCtx.globalAlpha = S.opacity;
      screenCtx.drawImage(strokeCv, 0, 0, W, H);
      screenCtx.restore();
    }

    if (S.floating) {
      screenCtx.drawImage(S.floating.canvas,
        (S.floating.x + S.floating.dx) * z, (S.floating.y + S.floating.dy) * z,
        S.floating.w * z, S.floating.h * z);
    }

    if (S.preview) {
      if (prevCv.width !== S.w || prevCv.height !== S.h) { prevCv.width = S.w; prevCv.height = S.h; }
      prevCtx.clearRect(0, 0, S.w, S.h);
      prevCtx.imageSmoothingEnabled = z < 1;
      drawShape(prevCtx, S.preview);
      screenCtx.drawImage(prevCv, 0, 0, W, H);
    }

    overlayCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    overlayCtx.clearRect(0, 0, W, H);

    var selObj = selectedObject();
    if (selObj && selObj.visible) {
      var b = objectBounds(selObj);
      overlayCtx.save();
      overlayCtx.strokeStyle = '#60a5fa';
      overlayCtx.lineWidth = 1.5;
      overlayCtx.setLineDash([5, 3]);
      overlayCtx.strokeRect(b.x * z - 1, b.y * z - 1, b.w * z + 2, b.h * z + 2);
      overlayCtx.restore();

      var hs = handlesFor(selObj);
      var hs2 = 8;
      overlayCtx.save();
      overlayCtx.fillStyle = '#0e1116';
      overlayCtx.strokeStyle = '#60a5fa';
      overlayCtx.lineWidth = 1.5;
      ['nw', 'ne', 'sw', 'se'].forEach(function (k) {
        overlayCtx.beginPath();
        overlayCtx.rect(hs[k].x * z - hs2 / 2, hs[k].y * z - hs2 / 2, hs2, hs2);
        overlayCtx.fill();
        overlayCtx.stroke();
      });
      overlayCtx.beginPath();
      overlayCtx.arc(hs.rot.x * z, hs.rot.y * z, hs2 / 2 + 1, 0, Math.PI * 2);
      overlayCtx.fillStyle = '#60a5fa';
      overlayCtx.fill();
      overlayCtx.restore();
    }

    var selRect = S.sel;
    if (S.drag && (S.drag.type === 'sel' || S.drag.type === 'crop') && S.drag.cur) {
      selRect = normalizeRect(S.drag.start, S.drag.cur);
    }
    if (selRect && selRect.w > 0 && selRect.h > 0) {
      overlayCtx.save();
      overlayCtx.strokeStyle = '#6ee7b7';
      overlayCtx.lineWidth = 1;
      overlayCtx.setLineDash([4, 3]);
      overlayCtx.strokeRect(selRect.x * z + 0.5, selRect.y * z + 0.5, selRect.w * z - 1, selRect.h * z - 1);
      overlayCtx.restore();
    }

    byId('zoom-label').textContent = Math.round(z * 100) + '%';
    var cvEl = byId('screen');
    if (cvEl) cvEl.setAttribute('aria-label', 'Artwork canvas, ' + S.w + ' by ' + S.h + ' pixels');
  }

  function normalizeRect(a, b) {
    var x = Math.min(a.x, b.x), y = Math.min(a.y, b.y);
    var w = Math.abs(b.x - a.x) + 1, h = Math.abs(b.y - a.y) + 1;
    x = Math.max(0, Math.min(S.w - 1, x));
    y = Math.max(0, Math.min(S.h - 1, y));
    return { x: x, y: y, w: Math.min(w, S.w - x), h: Math.min(h, S.h - y) };
  }

  function updateStatus() {
    var l = activeLayer();
    byId('status-layer').textContent = l ? l.name : '—';
    byId('doc-chip').textContent = S.w + ' × ' + S.h;
  }

  function fitZoom() {
    var pad = 32;
    var vw = Math.max(80, stageWrap.clientWidth - pad);
    var vh = Math.max(80, stageWrap.clientHeight - pad);
    var z = Math.min(vw / S.w, vh / S.h);
    /* pixel mode snaps to whole steps so every document pixel is the same size;
       smooth mode may use any scale so a big artboard always fits exactly */
    if (S.crisp && z >= 1) z = Math.floor(z);
    S.zoom = Math.max(0.05, Math.min(32, z));
    render();
  }

  function setZoom(z) {
    S.zoom = Math.max(0.05, Math.min(64, z));
    if (S.crisp && S.zoom >= 1) S.zoom = Math.round(S.zoom);
    render();
  }

  /* -------------------------------------------------------------- objects UI */

  function renderObjects() {
    var box = byId('objects');
    if (!box) return;
    box.innerHTML = '';
    if (!S.objects.length) {
      var empty = document.createElement('div');
      empty.className = 'obj-empty';
      empty.textContent = 'No objects yet — add text or a shape.';
      box.appendChild(empty);
      return;
    }
    S.objects.slice().reverse().forEach(function (o) {
      var row = document.createElement('div');
      row.className = 'object-row' + (o.id === S.selectedObj ? ' active' : '');
      var label = o.type === 'text'
        ? (o.text || '').split('\n')[0].slice(0, 18) || 'Text'
        : (o.shape || 'shape');
      var name = document.createElement('span');
      name.className = 'obj-name';
      name.textContent = (o.type === 'text' ? 'T · ' : '▢ · ') + label;

      var eye = document.createElement('button');
      eye.className = 'eye' + (o.visible ? ' on' : '');
      eye.textContent = o.visible ? '●' : '○';
      eye.onclick = function (e) { e.stopPropagation(); o.visible = !o.visible; render(); renderObjects(); };

      var flat = document.createElement('button');
      flat.className = 'obj-btn';
      flat.textContent = '⤓';
      flat.title = 'Flatten into layer';
      flat.onclick = function (e) { e.stopPropagation(); flattenObject(o.id); };

      row.appendChild(eye);
      row.appendChild(name);
      row.appendChild(flat);
      row.onclick = function () {
        S.selectedObj = o.id;
        if (o.type === 'text') loadTextObjectIntoPanel(o);
        render(); renderObjects();
      };
      box.appendChild(row);
    });
  }

  /* Loads a text object's properties into the Text tab so it can be edited. */
  function loadTextObjectIntoPanel(o) {
    byId('text-content').value = o.text || '';
    byId('text-size').value = o.size || 12;
    byId('text-size-val').textContent = o.size || 12;
    byId('text-grad2').value = o.grad2 || '#38bdf8';
    S.text.font = o.font || S.text.font;
    S.text.bold = !!o.bold;
    S.text.italic = !!o.italic;
    S.text.gradient = !!o.gradient;
    S.text.stroke = o.stroke || 0;
    S.text.strokeColor = o.strokeColor || '#000000';
    S.text.shadow = o.shadow || 0;
    S.text.shadowColor = o.shadowColor || '#000000';
    S.text.curve = o.curve || 0;
    S.text.depth = o.depth || 0;
    S.text.depthColor = o.depthColor || '#2b2b3a';
    S.text.reflection = !!o.reflection;
    S.text.emboss = !!o.emboss;
    setColor(o.color || S.color);
    syncTextControls();
    renderFontList();
    openTab('text');
  }

  /* --------------------------------------------------------------- layers UI */

  function renderLayers() {
    var box = byId('layers');
    box.innerHTML = '';
    for (var i = S.layers.length - 1; i >= 0; i--) {
      (function (i) {
        var l = S.layers[i];
        var grp = l.groupId ? groupById(l.groupId) : null;
        if (grp) {
          var isFirstOfGroup = true;
          for (var k = i + 1; k < S.layers.length; k++) {
            if (S.layers[k].groupId === grp.id) { isFirstOfGroup = false; break; }
          }
          /* The header is drawn whether or not the group is collapsed. It used
             to be drawn only while expanded, so collapsing a group removed the
             one control that could expand it again: the group and every layer
             inside it disappeared from the panel for good. */
          if (isFirstOfGroup) {
            var head = document.createElement('div');
            head.className = 'group-row' + (grp.collapsed ? ' collapsed' : '');
            var gEye = document.createElement('button');
            gEye.className = 'eye' + (grp.visible ? ' on' : '');
            gEye.textContent = grp.visible ? '●' : '○';
            gEye.title = 'Show / hide the group';
            gEye.onclick = function (e) { e.stopPropagation(); grp.visible = !grp.visible; render(); renderLayers(); };
            var gName = document.createElement('span');
            gName.className = 'group-name';
            gName.textContent = (grp.collapsed ? '▸ ' : '▾ ') + grp.name;
            gName.title = grp.collapsed ? 'Expand the group' : 'Collapse the group';
            gName.onclick = function (e) { e.stopPropagation(); grp.collapsed = !grp.collapsed; renderLayers(); };
            head.appendChild(gEye);
            head.appendChild(gName);
            box.appendChild(head);
          }
          if (grp.collapsed) return;
        }

        var el = document.createElement('div');
        el.className = 'layer' + (i === S.active ? ' active' : '') + (grp ? ' in-group' : '');

        var eye = document.createElement('button');
        eye.className = 'eye' + (l.visible ? ' on' : '');
        eye.textContent = l.visible ? '●' : '○';
        eye.title = 'Show / hide';
        eye.onclick = function (e) { e.stopPropagation(); l.visible = !l.visible; render(); renderLayers(); };

        var th = document.createElement('canvas');
        th.width = 36; th.height = 36;
        var tc = th.getContext('2d');
        tc.imageSmoothingEnabled = false;
        var sc = Math.min(36 / S.w, 36 / S.h);
        var dw = Math.max(1, Math.round(S.w * sc)), dh = Math.max(1, Math.round(S.h * sc));
        tc.drawImage(l.canvas, Math.round((36 - dw) / 2), Math.round((36 - dh) / 2), dw, dh);

        var name = document.createElement('div');
        name.className = 'name';
        name.textContent = l.name + (l.mask ? (l.mask.enabled ? ' ⬚' : ' ⬚̸') : '');
        name.title = 'Double-click to rename';
        name.ondblclick = function (e) {
          e.stopPropagation();
          var v = prompt('Layer name', l.name);
          if (v) { l.name = v; renderLayers(); updateStatus(); }
        };

        var lock = document.createElement('button');
        lock.className = 'lock' + (l.locked ? ' on' : '');
        lock.textContent = l.locked ? '🔒' : '🔓';
        lock.title = 'Lock / unlock';
        lock.onclick = function (e) { e.stopPropagation(); l.locked = !l.locked; renderLayers(); };

        el.appendChild(eye);
        el.appendChild(th);
        el.appendChild(name);
        el.appendChild(lock);
        el.onclick = function () {
          S.active = i;
          byId('layer-opacity').value = Math.round(l.opacity * 100);
          byId('layer-opacity-val').textContent = Math.round(l.opacity * 100);
          if (byId('layer-blend')) byId('layer-blend').value = safeBlendMode(l.blendMode);
          renderLayers(); updateStatus();
        };
        box.appendChild(el);
      })(i);
    }
    var cur = activeLayer();
    if (cur) {
      byId('layer-opacity').value = Math.round(cur.opacity * 100);
      byId('layer-opacity-val').textContent = Math.round(cur.opacity * 100);
      if (byId('layer-blend')) byId('layer-blend').value = safeBlendMode(cur.blendMode);
    }
  }

  /* ------------------------------------------------------------------ colour */

  function setColor(hex, secondary) {
    var rgb = C.parseColor(hex);
    var norm = C.rgbToHex(rgb[0], rgb[1], rgb[2]);
    if (secondary) S.color2 = norm; else S.color = norm;
    byId('rail-primary').style.background = S.color;
    byId('rail-secondary').style.background = S.color2;
    byId('sw-primary').firstElementChild.style.background = S.color;
    byId('sw-secondary').firstElementChild.style.background = S.color2;
    if (!secondary) {
      byId('hex-input').value = S.color.toUpperCase();
      byId('color-input').value = S.color;
    }
    markPaletteSelection();
  }

  function renderPalette() {
    var box = byId('palette');
    box.innerHTML = '';
    S.palette.forEach(function (hex) {
      var b = document.createElement('button');
      b.style.background = hex;
      b.title = hex;
      b.dataset.hex = hex.toLowerCase();
      b.onclick = function (e) { setColor(hex, e.shiftKey); };
      b.oncontextmenu = function (e) {
        e.preventDefault();
        S.palette = S.palette.filter(function (c) { return c !== hex; });
        renderPalette();
      };
      box.appendChild(b);
    });
    markPaletteSelection();
  }

  function markPaletteSelection() {
    $$('#palette button').forEach(function (b) {
      b.classList.toggle('sel', b.dataset.hex === S.color.toLowerCase());
    });
  }

  function loadPalette(key) {
    var p = C.PALETTES[key];
    if (!p) return;
    S.palette = p.colors.slice();
    renderPalette();
  }

  function fillPaletteSelects() {
    var html = Object.keys(C.PALETTES).map(function (k) {
      return '<option value="' + k + '">' + C.PALETTES[k].name + '</option>';
    }).join('');
    byId('palette-select').innerHTML = html;
    byId('dither-palette').innerHTML = html;
  }

  function selectedDitherPalette() {
    var p = C.PALETTES[byId('dither-palette').value];
    if (p) return p.colors.slice();
    return S.palette.length ? S.palette.slice() : C.PALETTES.db16.colors.slice();
  }

  /* ------------------------------------------------------------------- tools */

  function pixelFromEvent(e) {
    var r = screen.getBoundingClientRect();
    var x = Math.floor((e.clientX - r.left) / r.width * S.w);
    var y = Math.floor((e.clientY - r.top) / r.height * S.h);
    return {
      x: Math.max(0, Math.min(S.w - 1, x)),
      y: Math.max(0, Math.min(S.h - 1, y)),
      inside: x >= 0 && y >= 0 && x < S.w && y < S.h
    };
  }

  /* Fractional document coordinates — smooth strokes need sub-pixel precision. */
  function pointFromEvent(e) {
    var r = screen.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width * S.w;
    var y = (e.clientY - r.top) / r.height * S.h;
    return { x: x, y: y, inside: x >= 0 && y >= 0 && x < S.w && y < S.h };
  }

  function stampAt(layer, x, y, colorHex, erase, pressureSize) {
    var ctx = layer.ctx;
    var size = Math.max(1, Math.round(pressureSize || S.brush));
    var half = Math.floor(size / 2);
    ctx.save();
    if (erase) ctx.globalCompositeOperation = 'destination-out';
    ctx.globalAlpha = erase ? 1 : S.opacity;
    ctx.fillStyle = colorHex;
    var pts = [[x, y]];
    if (S.symX) pts.push([S.w - 1 - x, y]);
    if (S.symY) pts.push([x, S.h - 1 - y]);
    if (S.symX && S.symY) pts.push([S.w - 1 - x, S.h - 1 - y]);
    for (var i = 0; i < pts.length; i++) {
      ctx.fillRect(pts[i][0] - half, pts[i][1] - half, size, size);
    }
    ctx.restore();
  }

  function strokeTo(layer, x0, y0, x1, y1, color, erase, pressureSize) {
    var dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1;
    var dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1;
    var err = dx + dy, guard = 0;
    while (guard++ < 20000) {
      stampAt(layer, x0, y0, color, erase, pressureSize);
      if (x0 === x1 && y0 === y1) break;
      var e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
    }
  }

  /* Live pencil stroke buffer: the stroke is painted at full opacity into its own
     canvas and composited once, so overlapping segments never darken each other
     and the opacity slider behaves the way people expect. */
  function beginStrokeBuffer() {
    if (strokeCv.width !== S.w || strokeCv.height !== S.h) {
      strokeCv.width = S.w; strokeCv.height = S.h;
    }
    strokeCtx.setTransform(1, 0, 0, 1, 0, 0);
    strokeCtx.clearRect(0, 0, S.w, S.h);
    S.strokeActive = true;
  }

  function endStrokeBuffer() {
    if (!S.strokeActive) return;
    var l = activeLayer();
    if (l) {
      l.ctx.save();
      l.ctx.globalAlpha = S.opacity;
      l.ctx.drawImage(strokeCv, 0, 0);
      l.ctx.restore();
    }
    strokeCtx.clearRect(0, 0, S.w, S.h);
    S.strokeActive = false;
  }

  /* Anti-aliased segment with round caps, mirrored on request. This is what keeps
     freehand lines smooth instead of stepping through document pixels. */
  function paintSegment(target, a, b, colorHex, erase, pressureSize) {
    target.save();
    target.globalCompositeOperation = erase ? 'destination-out' : 'source-over';
    target.globalAlpha = 1;
    target.strokeStyle = colorHex;
    target.fillStyle = colorHex;
    target.lineWidth = Math.max(0.5, pressureSize || S.brush);
    target.lineCap = 'round';
    target.lineJoin = 'round';
    var combos = [[1, 1]];
    if (S.symX) combos.push([-1, 1]);
    if (S.symY) combos.push([1, -1]);
    if (S.symX && S.symY) combos.push([-1, -1]);
    for (var i = 0; i < combos.length; i++) {
      var c = combos[i];
      target.save();
      target.translate(c[0] < 0 ? S.w : 0, c[1] < 0 ? S.h : 0);
      target.scale(c[0], c[1]);
      target.beginPath();
      target.moveTo(a.x, a.y);
      target.lineTo(b.x + 0.0001, b.y + 0.0001);
      target.stroke();
      target.restore();
    }
    target.restore();
  }

  /* --------------------------------------------------------- brush engine ---
   * A paint brush is a stream of dabs laid along the pointer path — the model
   * every raster editor uses (Aseprite's brush, Photoshop's hardness and flow,
   * Procreate's spacing and StreamLine). Four numbers describe it: size in
   * document pixels, hardness as the solid core of a dab, flow as the alpha of
   * one dab, and spacing as the distance between dabs as a percentage of the
   * size. Overlapping dabs build up, so flow and opacity do different jobs:
   * flow is per dab, opacity caps the finished stroke. */
  function rgbaOf(hex, a) {
    var c = C.hexToRgb(hex) || [0, 0, 0, 255];
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
  }

  function brushStep(size) {
    return Math.max(0.5, size * (Math.max(1, S.spacing) / 100));
  }

  /* A mouse has no pressure and reports 0, which would paint nothing, so a
     non-pen pointer counts as full pressure. */
  function pressureOf(e) {
    if (!e || e.pointerType !== 'pen') return 1;
    var p = Number(e.pressure);
    if (!isFinite(p) || p <= 0) p = 0.5;
    return Math.max(0, Math.min(1, p));
  }

  function flowOf(pressure) {
    var a = Math.max(0.01, Math.min(1, S.flow / 100));
    if (S.pressFlow && pressure < 1) a *= 0.25 + 0.75 * pressure;
    return a;
  }

  /* One dab, mirrored when symmetry is on. `mirror` is false for the preview
     canvas, which is its own little world with no symmetry. */
  function brushDab(ctx, x, y, size, colorHex, erase, alpha, mirror) {
    var r = Math.max(0.5, size / 2);
    var combos = [[1, 1]];
    if (mirror !== false) {
      if (S.symX) combos.push([-1, 1]);
      if (S.symY) combos.push([1, -1]);
      if (S.symX && S.symY) combos.push([-1, -1]);
    }
    ctx.save();
    ctx.globalCompositeOperation = erase ? 'destination-out' : 'source-over';
    ctx.globalAlpha = Math.max(0.01, Math.min(1, alpha));
    for (var i = 0; i < combos.length; i++) {
      var c = combos[i];
      var px = c[0] < 0 ? S.w - x : x;
      var py = c[1] < 0 ? S.h - y : y;
      if (S.tip === 'square' || S.crisp) {
        ctx.fillStyle = colorHex;
        ctx.fillRect(px - r, py - r, r * 2, r * 2);
      } else {
        /* A radial gradient from a solid core to nothing at the rim. A fully
           hard brush would make the two radii equal, and a radial gradient
           with equal radii paints nothing at all, so the core stops just
           inside the rim. */
        var hard = Math.max(0, Math.min(100, S.hardness)) / 100;
        var core = Math.min(r * 0.98, r * hard);
        var g = ctx.createRadialGradient(px, py, Math.max(0.01, core), px, py, Math.max(0.02, r));
        g.addColorStop(0, rgbaOf(colorHex, 1));
        g.addColorStop(1, rgbaOf(colorHex, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  /* Lays dabs between a and b, carrying `travelled` — the distance already
     covered since the last dab — so a slow stroke and a fast one keep the same
     dab spacing instead of turning into a dotted line when the pointer is
     quick. Returns the new carry. */
  function brushSegment(ctx, a, b, colorHex, erase, size, alpha, travelled, mirror) {
    var dx = b.x - a.x, dy = b.y - a.y;
    var len = Math.sqrt(dx * dx + dy * dy);
    var step = brushStep(size);
    var need = step - travelled;
    var t = 0, last = 0, dabs = 0;
    while (need <= len - t + 1e-6 && dabs < 4000) {
      t += need;
      var f = len > 1e-6 ? t / len : 0;
      brushDab(ctx, a.x + dx * f, a.y + dy * f, size, colorHex, erase, alpha, mirror !== false);
      last = t;
      need = step;
      dabs++;
    }
    return dabs ? (len - last) : (travelled + len);
  }

  /* ------------------------------------------------------- brush cursor meter
   * The ring is the dab at the current zoom, the core is its hard centre (the
   * hardness setting), the tag reads size and flow, and the bar under it is
   * live stylus pressure. It is a DOM element rather than part of the canvas:
   * a ring that follows the pointer on every move would otherwise force a full
   * stage repaint for every pixel of travel. */
  var meterNodes = null;
  var lastPointer = null;

  function meterEls() {
    if (!meterNodes) {
      meterNodes = {
        box: byId('brush-meter'), ring: byId('bm-ring'), core: byId('bm-core'),
        tag: byId('bm-tag'), press: byId('bm-press'), fill: byId('bm-press-fill')
      };
    }
    return meterNodes;
  }

  function paintsWithBrush() {
    return S.tool === 'brush' || S.tool === 'pencil' || S.tool === 'eraser';
  }

  function hideBrushMeter() {
    var m = meterEls();
    if (m.box) m.box.hidden = true;
  }

  function updateBrushMeter(e) {
    var m = meterEls();
    if (!m.box) return;
    if (e && typeof e.clientX === 'number') {
      lastPointer = {
        x: e.clientX, y: e.clientY,
        pointerType: e.pointerType || 'mouse', pressure: e.pressure
      };
    }
    /* A finger covers the ring it would draw, so touch gets no meter. */
    if (!paintsWithBrush() || !lastPointer || lastPointer.pointerType === 'touch') {
      hideBrushMeter();
      return;
    }
    var d = Math.max(3, S.brush * effZoom());
    var core = d * (Math.max(0, Math.min(100, S.hardness)) / 100);
    m.box.hidden = false;
    m.box.style.transform = 'translate(' + lastPointer.x + 'px,' + lastPointer.y + 'px)';
    m.ring.style.width = m.ring.style.height = d + 'px';
    m.core.style.width = m.core.style.height = core + 'px';
    m.tag.textContent = S.brush + ' px · ' + Math.round(S.flow) + '% flow';
    var pen = lastPointer.pointerType === 'pen';
    m.press.classList.toggle('on', pen);
    if (pen) {
      m.fill.style.width = Math.round(
        pressureOf({ pointerType: 'pen', pressure: lastPointer.pressure }) * 100) + '%';
    }
  }

  /* S.brush is the only source of truth for the size: the quick bar, the brush
     panel, the readout and the cursor ring are all kept in step from here, so
     the four cannot disagree about what the next dab will be. */
  function syncBrushUI() {
    [['q-brush', 'brush', 'q-brush-val'], ['b-size', 'brush', 'b-size-val'],
     ['b-hardness', 'hardness', 'b-hardness-val'], ['b-flow', 'flow', 'b-flow-val'],
     ['b-spacing', 'spacing', 'b-spacing-val'], ['b-smooth', 'smooth', 'b-smooth-val']]
      .forEach(function (row) {
        var input = byId(row[0]);
        if (input) input.value = S[row[1]];
        var out = byId(row[2]);
        if (out) out.textContent = S[row[1]];
      });
    var tip = byId('b-tip');
    if (tip) tip.value = S.tip;
    var ps = byId('b-press-size');
    if (ps) {
      ps.classList.toggle('on', !!S.pressureEnabled);
      ps.setAttribute('aria-pressed', S.pressureEnabled ? 'true' : 'false');
    }
    var pf = byId('b-press-flow');
    if (pf) {
      pf.classList.toggle('on', !!S.pressFlow);
      pf.setAttribute('aria-pressed', S.pressFlow ? 'true' : 'false');
    }
    var ro = byId('brush-readout');
    if (ro) {
      ro.textContent = S.brush + ' px · hard ' + S.hardness + ' · flow ' + S.flow +
        ' · gap ' + S.spacing + '%' + (S.smooth ? ' · stabiliser ' + S.smooth : '');
    }
    drawBrushPreview();
    updateBrushMeter();
  }

  /* The panel's own meter: the dab and a sample stroke drawn with the settings
     in force, on a checkerboard so a soft edge and a low flow read as alpha
     instead of as grey paint. */
  function drawBrushPreview() {
    var cv = byId('brush-preview');
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var w = cv.width, h = cv.height;
    ctx.clearRect(0, 0, w, h);
    var s = 8;
    for (var y = 0; y < h; y += s) {
      for (var x = 0; x < w; x += s) {
        ctx.fillStyle = ((x / s + y / s) % 2 === 0) ? '#1a1d24' : '#23262e';
        ctx.fillRect(x, y, s, s);
      }
    }
    /* Three times the document size, clamped, so a 1 px dab is still visible
       and a 128 px one does not fill the panel. */
    var size = Math.max(4, Math.min(h * 0.6, S.brush * 3));
    var color = S.color;
    var travelled = brushStep(size);
    var prev = { x: 20, y: h / 2 };
    brushDab(ctx, prev.x, prev.y, size, color, false, flowOf(1), false);
    for (var i = 1; i <= 24; i++) {
      var t = i / 24;
      var pt = { x: 20 + t * (w - 44), y: h / 2 + Math.sin(t * Math.PI * 2) * (h * 0.2) };
      travelled = brushSegment(ctx, prev, pt, color, false, size, flowOf(1), travelled, false);
      prev = pt;
    }
  }

  function bucketFill(p) {
    var l = guardLayer();
    if (!l) return;
    var img = l.ctx.getImageData(0, 0, S.w, S.h);
    C.floodFill(img, p.x, p.y, C.parseColor(S.color), S.tolerance);
    l.ctx.putImageData(img, 0, 0);
    pushHistory(); render(); renderLayers();
  }

  function pickColor(p) {
    var img = compCtx.getImageData(0, 0, S.w, S.h);
    var px = C.getPixel(img, p.x, p.y);
    if (px[3] === 0) { toast('That pixel is transparent'); return; }
    var hex = C.rgbToHex(px[0], px[1], px[2]);
    setColor(hex);
    toast('Picked ' + hex.toUpperCase());
  }

  /* ---------------------------------------------------------- pointer events */

  /* Pressure is opt-in and applies only to a real pen pointer. A mouse keeps
     the chosen brush size, while hardware without pressure data gets a neutral
     mid-pressure value instead of a zero-width stroke. */
  function brushForPointer(e) {
    if (!S.pressureEnabled || !e || e.pointerType !== 'pen') return S.brush;
    var pressure = Number(e.pressure);
    if (!isFinite(pressure) || pressure <= 0) pressure = 0.5;
    pressure = Math.max(0, Math.min(1, pressure));
    return Math.max(0.5, S.brush * (0.5 + pressure * 0.75));
  }

  function onDown(e) {
    if (e.button === 1 || S.spaceDown || S.tool === 'hand') {
      S.panning = { x: e.clientX, y: e.clientY };
      stage.classList.add('panning');
      e.preventDefault();
      return;
    }
    var p = pixelFromEvent(e);
    if (!p.inside) return;
    var color = e.button === 2 ? S.color2 : S.color;
    var l = activeLayer();

    if (S.tool === 'pencil' || S.tool === 'eraser' || S.tool === 'brush') {
      if (!guardLayer()) return;
      var erase = S.tool === 'eraser';
      var fp = pointFromEvent(e);
      var brushAtDown = brushForPointer(e);
      var isBrush = S.tool === 'brush';
      S.drag = {
        type: 'draw', brush: isBrush, last: p, lastPt: fp, smoothPt: fp,
        lastBrush: brushAtDown, travelled: 0, color: color, erase: erase,
        pointerId: e.pointerId
      };
      if (isBrush) {
        /* A brush goes through its own buffer at flow alpha, so a stroke is
           built up from dabs and then composited once at the opacity the
           quick bar shows. */
        beginStrokeBuffer();
        S.drag.travelled = brushSegment(strokeCtx, fp, fp, color, false, brushAtDown,
          flowOf(pressureOf(e)), brushStep(brushAtDown));
      } else if (S.crisp) {
        stampAt(l, p.x, p.y, color, erase, brushAtDown);
      } else if (erase) {
        paintSegment(l.ctx, fp, fp, color, true, brushAtDown);
      } else {
        beginStrokeBuffer();
        paintSegment(strokeCtx, fp, fp, color, false, brushAtDown);
      }
      render();
      if (screen.setPointerCapture) { try { screen.setPointerCapture(e.pointerId); } catch (err) {} }
    } else if (S.tool === 'bucket') {
      bucketFill(p);
    } else if (S.tool === 'picker') {
      pickColor(p);
    } else if (S.tool === 'line' || S.tool === 'rect' || S.tool === 'ellipse') {
      if (!guardLayer()) return;
      S.drag = { type: 'shape', tool: S.tool, start: p };
      S.preview = { tool: S.tool, x0: p.x, y0: p.y, x1: p.x, y1: p.y, color: color };
      render();
    } else if (S.tool === 'select') {
      var selNow = selectedObject();
      if (selNow && selNow.visible) {
        var hh = handlesFor(selNow);
        var tolD = handleTolerance(objectBounds(selNow));
        var grabbed = null;
        Object.keys(hh).forEach(function (k) {
          if (grabbed) return;
          if (Math.abs(p.x - hh[k].x) <= tolD && Math.abs(p.y - hh[k].y) <= tolD) grabbed = k;
        });
        if (grabbed) {
          var bb = objectBounds(selNow);
          S.drag = {
            type: grabbed === 'rot' ? 'rotate' : 'resize',
            handle: grabbed,
            obj: selNow,
            start: p,
            startBounds: { x: bb.x, y: bb.y, w: bb.w, h: bb.h },
            startSize: selNow.size || 12,
            startRotation: selNow.rotation || 0,
            changed: false
          };
          render();
          return;
        }
      }
      var hit = objectAt(p);
      if (hit) {
        S.selectedObj = hit.id;
        S.drag = { type: 'objmove', obj: hit, start: p, ox: hit.x || 0, oy: hit.y || 0, moved: false };
        renderObjects();
        render();
        return;
      }
      S.selectedObj = null;
      renderObjects();
      if (S.sel && p.x >= S.sel.x && p.x < S.sel.x + S.sel.w && p.y >= S.sel.y && p.y < S.sel.y + S.sel.h && l) {
        beginMove(p);
      } else {
        S.drag = { type: 'sel', start: p, cur: p };
        S.sel = null;
        render();
      }
    } else if (S.tool === 'crop') {
      S.drag = { type: 'crop', start: p, cur: p };
      S.preview = null;
      render();
    } else if (S.tool === 'text') {
      openTextOverlay(p);
    }
  }

  /* How close (in document px) a click must be to count as grabbing a handle.
     A fixed 12-screen-px radius turns into hundreds of document pixels when a big
     artboard is zoomed out, which made small objects impossible to drag — every
     click near a corner was swallowed by the handle. Cap it against the object. */
  function handleTolerance(b) {
    var z = Math.max(0.2, effZoom());
    /* If the whole object is barely bigger than the handles on screen, the handles
       would cover it completely and it could never be dragged. Skip them. */
    var minScreen = Math.min(Math.abs(b.w) || 1, Math.abs(b.h) || 1) * z;
    if (minScreen < 28) return 0;
    var screenPx = 12 / z;
    var cap = 0.3 * Math.min(Math.abs(b.w) || 1, Math.abs(b.h) || 1);
    return Math.max(0.5, Math.min(screenPx, cap));
  }

  /* Topmost object whose bounds contain the point. */
  function objectAt(p) {
    for (var i = S.objects.length - 1; i >= 0; i--) {
      var o = S.objects[i];
      if (!o.visible) continue;
      var b = objectBounds(o);
      if (p.x >= b.x - 2 && p.x <= b.x + b.w + 2 && p.y >= b.y - 2 && p.y <= b.y + b.h + 2) return o;
    }
    return null;
  }

  function beginMove(p) {
    var l = guardLayer();
    if (!l) return;
    var r = S.sel;
    var fl = offscreen(r.w, r.h);
    fl.getContext('2d').drawImage(l.canvas, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h);
    l.ctx.clearRect(r.x, r.y, r.w, r.h);
    S.floating = { canvas: fl, x: r.x, y: r.y, dx: 0, dy: 0, w: r.w, h: r.h };
    S.drag = { type: 'move', start: p };
    render();
  }

  /* A pointermove can arrive several times per frame (high-rate stylus, coalesced
     events). Each render composites every layer, so drawing queued one render
     per frame instead: 26.7 fps during a drag became the idle rate. */
  var renderQueued = false;
  function scheduleRender() {
    if (renderQueued) return;
    renderQueued = true;
    requestAnimationFrame(function () { renderQueued = false; render(); });
  }

  function onMove(e, deferRender) {
    var p = pixelFromEvent(e);
    byId('status-pos').textContent = p.inside ? (p.x + ', ' + p.y) : '—';

    if (S.panning) {
      stageWrap.scrollLeft -= e.clientX - S.panning.x;
      stageWrap.scrollTop -= e.clientY - S.panning.y;
      S.panning = { x: e.clientX, y: e.clientY };
      return false;
    }
    if (!S.drag) return false;

    var changed = false;
    if (S.drag.type === 'draw') {
      var l = activeLayer();
      if (!l) return false;
      var fp = pointFromEvent(e);
      var pressureBrush = brushForPointer(e);
      var segmentBrush = (S.drag.lastBrush + pressureBrush) / 2;
      /* Stabiliser — Aseprite's stabiliser, Procreate's StreamLine: the stroke
         is drawn at a point that lags the pointer, so a tremor averages out
         instead of being recorded. 0 is off, which is what sketching wants. */
      var from = S.drag.smoothPt || fp;
      var to = fp;
      if (S.smooth > 0) {
        var lag = (S.smooth / 100) * 0.85;
        to = {
          x: from.x + (fp.x - from.x) * (1 - lag),
          y: from.y + (fp.y - from.y) * (1 - lag)
        };
      }
      S.drag.smoothPt = to;
      if (S.drag.brush) {
        S.drag.travelled = brushSegment(strokeCtx, from, to, S.drag.color, false,
          segmentBrush, flowOf(pressureOf(e)), S.drag.travelled);
        S.drag.last = p;
      } else if (S.crisp) {
        if (!p.inside) { S.drag.last = p; S.drag.lastBrush = pressureBrush; return false; }
        strokeTo(l, S.drag.last.x, S.drag.last.y, p.x, p.y, S.drag.color, S.drag.erase, pressureBrush);
        S.drag.last = p;
      } else {
        paintSegment(S.drag.erase ? l.ctx : strokeCtx, from, to, S.drag.color, S.drag.erase, segmentBrush);
        S.drag.last = p;
      }
      S.drag.lastPt = to;
      S.drag.lastBrush = pressureBrush;
      changed = true;
    } else if (S.drag.type === 'shape') {
      S.preview.x1 = p.x; S.preview.y1 = p.y;
      changed = true;
    } else if (S.drag.type === 'resize') {
      var ob = S.drag.obj, sb = S.drag.startBounds, hdl = S.drag.handle;
      var dx = p.x - S.drag.start.x, dy = p.y - S.drag.start.y;
      var nx = sb.x, ny = sb.y, nw = sb.w, nh = sb.h;
      if (hdl === 'se') { nw = sb.w + dx; nh = sb.h + dy; }
      else if (hdl === 'sw') { nx = sb.x + dx; nw = sb.w - dx; nh = sb.h + dy; }
      else if (hdl === 'ne') { ny = sb.y + dy; nw = sb.w + dx; nh = sb.h - dy; }
      else if (hdl === 'nw') { nx = sb.x + dx; ny = sb.y + dy; nw = sb.w - dx; nh = sb.h - dy; }
      nw = Math.max(4, nw); nh = Math.max(4, nh);
      if (ob.type === 'shape') {
        ob.x = Math.round(nx); ob.y = Math.round(ny);
        ob.w = Math.round(nw); ob.h = Math.round(nh);
        ob._bounds = null;
      } else {
        var scale = Math.max(0.2, nw / Math.max(1, sb.w));
        ob.size = Math.max(6, Math.round(S.drag.startSize * scale));
        ob._cache = null;
      }
      S.drag.changed = true;
      changed = true;
    } else if (S.drag.type === 'rotate') {
      var o2 = S.drag.obj, b2 = objectBounds(o2);
      var cx2 = b2.x + b2.w / 2, cy2 = b2.y + b2.h / 2;
      var ang = Math.atan2(p.y - cy2, p.x - cx2) * 180 / Math.PI + 90;
      o2.rotation = Math.round(ang);
      o2._cache = null;
      S.drag.changed = true;
      changed = true;
    } else if (S.drag.type === 'objmove') {
      var o = S.drag.obj;
      o.x = S.drag.ox + (p.x - S.drag.start.x);
      o.y = S.drag.oy + (p.y - S.drag.start.y);
      o._cache = null;
      S.drag.moved = true;
      changed = true;
    } else if (S.drag.type === 'sel' || S.drag.type === 'crop') {
      S.drag.cur = p;
      changed = true;
    } else if (S.drag.type === 'move' && S.floating) {
      S.floating.dx = p.x - S.drag.start.x;
      S.floating.dy = p.y - S.drag.start.y;
      changed = true;
    }

    if (changed && !deferRender) render();
    return changed;
  }

  function onUp() {
    if (S.panning) { S.panning = null; stage.classList.remove('panning'); return; }
    if (!S.drag) return;
    var d = S.drag;
    S.drag = null;

    if (d.type === 'draw') {
      endStrokeBuffer();
      pushHistory(); render(); renderLayers();
    } else if (d.type === 'shape') {
      var l = guardLayer();
      if (l && S.preview) { drawShape(l.ctx, S.preview); pushHistory(); }
      S.preview = null;
      render(); renderLayers();
    } else if (d.type === 'resize' || d.type === 'rotate') {
      if (d.changed) { pushHistory(); renderObjects(); }
    } else if (d.type === 'objmove') {
      if (d.moved) { pushHistory(); renderObjects(); }
    } else if (d.type === 'crop') {
      if (d.cur) {
        var cr = normalizeRect(d.start, d.cur);
        if (cr.w > 1 && cr.h > 1) { S.sel = cr; cropToSelection(); }
        else toast('Drag a larger area to crop');
      }
      render();
    } else if (d.type === 'sel') {
      if (d.cur) {
        var r = normalizeRect(d.start, d.cur);
        S.sel = (r.w > 0 && r.h > 0) ? r : null;
      }
      render();
    } else if (d.type === 'move' && S.floating) {
      var l2 = guardLayer();
      var f = S.floating;
      if (l2) { l2.ctx.drawImage(f.canvas, f.x + f.dx, f.y + f.dy); pushHistory(); renderLayers(); }
      S.sel = { x: f.x + f.dx, y: f.y + f.dy, w: f.w, h: f.h };
      S.floating = null;
      render();
    }
  }

  /* ----------------------------------------------------------------- actions */

  function clearSelection() {
    if (!S.sel) return;
    var l = guardLayer();
    if (!l) return;
    l.ctx.clearRect(S.sel.x, S.sel.y, S.sel.w, S.sel.h);
    pushHistory(); render(); renderLayers();
  }

  function addLayer() {
    var l = mkLayer('Layer ' + (S.layers.length + 1));
    S.layers.splice(S.active + 1, 0, l);
    S.active++;
    pushHistory(); renderLayers(); render(); updateStatus();
  }

  function duplicateLayer() {
    var src = activeLayer();
    if (!src) return;
    var l = mkLayer(src.name + ' copy');
    l.opacity = src.opacity;
    l.ctx.drawImage(src.canvas, 0, 0);
    S.layers.splice(S.active + 1, 0, l);
    S.active++;
    pushHistory(); renderLayers(); render(); updateStatus();
  }

  function deleteLayer() {
    if (S.layers.length <= 1) { toast('Keep at least one layer'); return; }
    S.layers.splice(S.active, 1);
    S.active = Math.max(0, S.active - 1);
    pushHistory(); renderLayers(); render(); updateStatus();
  }

  function moveLayer(dir) {
    var j = S.active + dir;
    if (j < 0 || j >= S.layers.length) return;
    var tmp = S.layers[S.active];
    S.layers[S.active] = S.layers[j];
    S.layers[j] = tmp;
    S.active = j;
    pushHistory(); renderLayers(); render(); updateStatus();
  }

  function mergeDown() {
    if (S.active === 0) { toast('Nothing below to merge into'); return; }
    var top = S.layers[S.active], below = S.layers[S.active - 1];
    /* merge what is on screen: the top layer through its mask, and with its
       blend mode, so the picture does not change under the merge */
    var src = top.canvas;
    if (top.mask && top.mask.enabled && top.mask.canvas) {
      src = offscreen(S.w, S.h);
      var sc = src.getContext('2d');
      sc.drawImage(top.canvas, 0, 0);
      sc.globalCompositeOperation = 'destination-in';
      sc.drawImage(top.mask.canvas, 0, 0);
    }
    below.ctx.save();
    below.ctx.globalAlpha = top.opacity;
    below.ctx.globalCompositeOperation = BLEND_MODES[safeBlendMode(top.blendMode)];
    below.ctx.drawImage(src, 0, 0);
    below.ctx.restore();
    S.layers.splice(S.active, 1);
    S.active--;
    pushHistory(); renderLayers(); render(); updateStatus();
  }

  function clearLayer() {
    var l = guardLayer();
    if (!l) return;
    l.ctx.clearRect(0, 0, S.w, S.h);
    pushHistory(); render(); renderLayers();
  }

  /* Every transform below rebuilds the layer canvases. The mask has to go
     through the same transform: a mask left at the old size hides everything
     outside its old rectangle, which silently erased the artwork. */
  function drawThroughTransform(ctx, source, kind, nw, nh) {
    ctx.save();
    if (kind === 'flip-h') { ctx.translate(nw, 0); ctx.scale(-1, 1); }
    else if (kind === 'flip-v') { ctx.translate(0, nh); ctx.scale(1, -1); }
    else if (kind === 'rot-cw') { ctx.translate(nw, 0); ctx.rotate(Math.PI / 2); }
    else if (kind === 'rot-ccw') { ctx.translate(0, nh); ctx.rotate(-Math.PI / 2); }
    ctx.drawImage(source, 0, 0);
    ctx.restore();
  }

  function transformDoc(kind) {
    var rotate = (kind === 'rot-cw' || kind === 'rot-ccw');
    var nw = rotate ? S.h : S.w;
    var nh = rotate ? S.w : S.h;
    S.layers.forEach(function (l) {
      var cv = offscreen(nw, nh);
      drawThroughTransform(cv.getContext('2d'), l.canvas, kind, nw, nh);
      l.canvas = cv;
      l.ctx = cv.getContext('2d', { willReadFrequently: true });
      if (l.mask && l.mask.canvas) {
        var mc = offscreen(nw, nh);
        drawThroughTransform(mc.getContext('2d'), l.mask.canvas, kind, nw, nh);
        l.mask.canvas = mc;
      }
    });
    S.w = nw; S.h = nh; S.sel = null; S.floating = null;
    pushHistory(); fitZoom(); render(); renderLayers(); updateStatus();
  }

  function resizeDoc(nw, nh) {
    nw = Math.max(1, Math.min(MAX_DOC_SIDE, Math.round(nw || S.w)));
    nh = Math.max(1, Math.min(MAX_DOC_SIDE, Math.round(nh || S.h)));
    S.layers.forEach(function (l) {
      var cv = offscreen(nw, nh);
      cv.getContext('2d').drawImage(l.canvas, 0, 0, S.w, S.h, 0, 0, nw, nh);
      l.canvas = cv;
      l.ctx = cv.getContext('2d', { willReadFrequently: true });
      if (l.mask && l.mask.canvas) {
        var mc = offscreen(nw, nh);
        mc.getContext('2d').drawImage(l.mask.canvas, 0, 0, S.w, S.h, 0, 0, nw, nh);
        l.mask.canvas = mc;
      }
    });
    S.w = nw; S.h = nh; S.sel = null; S.floating = null;
    pushHistory(); fitZoom(); render(); renderLayers(); updateStatus();
  }

  /* ----------------------------------------------------------------- effects */

  function readLayer() {
    var l = guardLayer();
    if (!l) return null;
    return { layer: l, img: l.ctx.getImageData(0, 0, S.w, S.h) };
  }

  function commitLayer(l, img) {
    l.ctx.putImageData(img, 0, 0);
    pushHistory(); render(); renderLayers();
  }

  /* ------------------------------------------------- image worker (blueprint §5) */

  var effectWorker = null, effectSeq = 0, effectPending = {};

  function ensureEffectWorker() {
    if (effectWorker !== null) return effectWorker;
    try {
      effectWorker = new Worker('js/effects-worker.js');
      effectWorker.onmessage = function (e) {
        var d = e.data || {};
        var pending = effectPending[d.id];
        if (!pending) return;
        delete effectPending[d.id];
        if (d.error) { pending.reject(new Error(d.error)); return; }
        pending.resolve({ width: d.w, height: d.h, data: new Uint8ClampedArray(d.buffer) });
      };
      effectWorker.onerror = function () {
        Object.keys(effectPending).forEach(function (k) {
          effectPending[k].reject(new Error('worker failed'));
          delete effectPending[k];
        });
        effectWorker = false;
      };
    } catch (err) {
      effectWorker = false;
    }
    return effectWorker;
  }

  function workerEffect(op, img, params) {
    return new Promise(function (resolve, reject) {
      var w = ensureEffectWorker();
      if (!w) { reject(new Error('no worker')); return; }
      var id = ++effectSeq;
      effectPending[id] = { resolve: resolve, reject: reject };
      var buf = img.data.slice().buffer;
      w.postMessage({ id: id, op: op, buffer: buf, w: S.w, h: S.h, params: params || {} }, [buf]);
    });
  }

  function effectParams(name) {
    switch (name) {
      case 'posterize': return { levels: +byId('fx-levels').value };
      case 'threshold': return { level: 128 };
      case 'blur': return { radius: +byId('fx-blur').value };
      case 'noise': return { amount: +byId('fx-noise').value, seed: Date.now() % 99991 };
      case 'vignette': return { strength: 0.7 };
      case 'stripes': return { period: 4, alpha: 0.18 };
      case 'outline': return { color: byId('outline-color').value, width: +byId('outline-width').value };
      case 'shadow': return { dx: +byId('shadow-dx').value, dy: +byId('shadow-dy').value, color: byId('shadow-color').value, alpha: 1 };
      default: return {};
    }
  }

  /* Runs an effect in the worker when possible, on the main thread otherwise. */
  function runEffect(name) {
    var got = readLayer();
    if (!got) return;
    var params = effectParams(name);
    /* the worker answers later: by then the layer may have been deleted, the
       document resized, or another document opened, and putImageData would
       either paint a detached canvas or throw IndexSizeError */
    var w = S.w, h = S.h;
    var stillHere = function () { return S.w === w && S.h === h && S.layers.indexOf(got.layer) >= 0; };
    workerEffect(name, got.img, params).then(function (out) {
      if (!stillHere()) return;
      got.layer.ctx.putImageData(new ImageData(new Uint8ClampedArray(out.data), w, h), 0, 0);
      pushHistory(); render(); renderLayers();
    }).catch(function () {
      if (!stillHere()) return;
      applyEffectSync(name, got);
    });
  }

  function applyEffectSync(name, got) {
    var img = got.img;
    switch (name) {
      case 'invert': C.invert(img); break;
      case 'grayscale': C.grayscale(img); break;
      case 'posterize': C.posterize(img, +byId('fx-levels').value); break;
      case 'threshold': C.threshold(img, 128); break;
      case 'blur': C.blur(img, +byId('fx-blur').value); break;
      case 'noise': C.noise(img, +byId('fx-noise').value, Date.now() % 99991); break;
      case 'vignette': C.vignette(img, 0.7); break;
      case 'sharpen': C.sharpen(img, 60); break;
      case 'sepia': C.sepia(img); break;
      case 'stripes': C.stripes(img, 4, 0.18); break;
      case 'outline': C.outline(img, byId('outline-color').value, +byId('outline-width').value); break;
      case 'shadow': C.dropShadow(img, +byId('shadow-dx').value, +byId('shadow-dy').value, byId('shadow-color').value, 1); break;
      default: return;
    }
    commitLayer(got.layer, img);
  }

  function applyAdjust(live) {
    var l = activeLayer();
    if (!l || l.locked) return;
    if (!S.fxBase) S.fxBase = l.ctx.getImageData(0, 0, S.w, S.h);
    var img = { width: S.w, height: S.h, data: new Uint8ClampedArray(S.fxBase.data) };
    C.brightness(img, +byId('fx-brightness').value);
    C.contrast(img, +byId('fx-contrast').value);
    C.saturation(img, +byId('fx-saturation').value);
    C.hueRotate(img, +byId('fx-hue').value);
    l.ctx.putImageData(new ImageData(new Uint8ClampedArray(img.data), S.w, S.h), 0, 0);
    render();
    if (!live) { pushHistory(); renderLayers(); }
  }

  function resetAdjust() {
    var l = activeLayer();
    if (S.fxBase && l) l.ctx.putImageData(S.fxBase, 0, 0);
    S.fxBase = null;
    ['fx-brightness', 'fx-contrast', 'fx-saturation', 'fx-hue'].forEach(function (id) {
      byId(id).value = 0;
      byId(id + '-val').textContent = '0';
    });
    render();
  }

  function applyPaletteToLayer(mode) {
    var got = readLayer();
    if (!got) return;
    var pal = selectedDitherPalette();
    var op = mode === 'quantize' ? 'quantize' : (mode === 'fs' ? 'ditherFS' : 'ditherBayer');
    workerEffect(op, got.img, { palette: pal, strength: 32 }).then(function (out) {
      got.layer.ctx.putImageData(new ImageData(new Uint8ClampedArray(out.data), S.w, S.h), 0, 0);
      pushHistory(); render(); renderLayers();
    }).catch(function () {
      if (mode === 'quantize') C.quantize(got.img, pal);
      else if (mode === 'fs') C.ditherFloydSteinberg(got.img, pal);
      else C.ditherBayer(got.img, pal, 32);
      commitLayer(got.layer, got.img);
    });
  }

  function fillBackground(mode) {
    var l = guardLayer();
    if (!l) return;
    var ctx = l.ctx;
    ctx.save();
    if (mode === 'radial') {
      var rg = ctx.createRadialGradient(S.w / 2, S.h / 2, 1, S.w / 2, S.h / 2, Math.max(S.w, S.h) / 1.4);
      rg.addColorStop(0, S.color);
      rg.addColorStop(1, S.color2);
      ctx.fillStyle = rg;
    } else if (mode === 'gradient') {
      var g = ctx.createLinearGradient(0, 0, S.w, S.h);
      g.addColorStop(0, S.color);
      g.addColorStop(1, S.color2);
      ctx.fillStyle = g;
    } else {
      ctx.fillStyle = S.color;
    }
    ctx.fillRect(0, 0, S.w, S.h);
    ctx.restore();
    pushHistory(); render(); renderLayers();
    toast(mode === 'gradient' ? 'Gradient background' : (mode === 'radial' ? 'Radial background' : 'Background filled'));
  }

  function removeBackground(white) {
    var got = readLayer();
    if (!got) return;
    var target = white ? [255, 255, 255] : C.parseColor(S.color);
    C.chromaKey(got.img, target, +byId('bg-tolerance').value);
    commitLayer(got.layer, got.img);
    toast('Background removed');
  }

  /* -------------------------------------------------------------------- text */

  function textFont(size) {
    return (S.text.bold ? 'bold ' : '') + (S.text.italic ? 'italic ' : '') +
      Math.max(4, size) + 'px ' + S.text.font;
  }

  function renderFontList() {
    var box = byId('font-list');
    if (!box) return;
    box.innerHTML = '';
    FONTS.forEach(function (f) {
      var b = document.createElement('button');
      b.className = 'font-item' + (S.text.font === f.css ? ' sel' : '');
      b.textContent = f.name;
      b.style.fontFamily = f.css;
      b.title = f.name;
      b.onclick = function () {
        S.text.font = f.css;
        $$('#font-list .font-item').forEach(function (x) { x.classList.toggle('sel', x === b); });
        if (updateSelectedText()) pushHistory();
        toast('Font: ' + f.name);
      };
      box.appendChild(b);
    });
    markFontAvailability();
  }

  /* Dims any font the browser cannot actually render. */
  function markFontAvailability() {
    if (!document.fonts || !document.fonts.check) return;
    var missing = 0;
    $$('#font-list .font-item').forEach(function (el, i) {
      var f = FONTS[i];
      if (!f) return;
      var ok = true;
      try { ok = document.fonts.check('16px ' + f.css.split(',')[0].trim()); } catch (err) { ok = true; }
      el.classList.toggle('unavailable', !ok);
      if (!ok) missing++;
    });
    var note = byId('font-note');
    if (note) note.textContent = missing ? missing + ' fonts need internet' : '';
  }

  /* Draws one line, optionally curved, into ctx. */
  function drawTextLine(ctx, line, x, y, size, curve, strokeWidth, letterSpacing, blockWidth, align) {
    var chars = Array.from(line);
    if (!chars.length) return;
    var spacing = Number(letterSpacing) || 0;
    var widths = chars.map(function (ch) { return ctx.measureText(ch).width; });
    var total = widths.reduce(function (a, b) { return a + b; }, 0) + spacing * Math.max(0, chars.length - 1);
    var area = Math.max(0, Number(blockWidth) || total);
    var startX = x;
    if (align === 'center') startX += (area - total) / 2;
    else if (align === 'right') startX += area - total;
    if (!curve && spacing === 0) {
      ctx.fillText(line, startX, y);
      if (strokeWidth > 0) ctx.strokeText(line, startX, y);
      return;
    }
    var acc = 0;
    for (var i = 0; i < chars.length; i++) {
      var t = chars.length === 1 ? 0 : (acc / Math.max(1, total)) * 2 - 1;
      var dy = (curve / 100) * size * 1.4 * (t * t - 1);
      ctx.fillText(chars[i], startX + acc, y + dy);
      if (strokeWidth > 0) ctx.strokeText(chars[i], startX + acc, y + dy);
      acc += widths[i] + spacing;
    }
  }

  /* ------------------------------------------------------- editable objects */

  function newObjectId() { return 'o' + (S.objSeq++); }

  function currentTextProps() {
    return {
      text: byId('text-content').value,
      font: S.text.font,
      size: +byId('text-size').value || 12,
      bold: S.text.bold,
      italic: S.text.italic,
      gradient: S.text.gradient,
      grad2: byId('text-grad2').value,
      stroke: S.text.stroke,
      strokeColor: S.text.strokeColor,
      shadow: S.text.shadow,
      shadowColor: S.text.shadowColor,
      curve: S.text.curve,
      depth: S.text.depth,
      depthColor: S.text.depthColor,
      letterSpacing: +byId('text-letter-spacing').value || 0,
      lineHeight: (+byId('text-line-height').value || 125) / 100,
      align: byId('text-align').value || 'left',
      angle: +byId('td-angle').value,
      reflection: S.text.reflection,
      emboss: S.text.emboss,
      color: S.color
    };
  }

  /* Renders a text object onto a document-sized canvas (cached by props). */
  function textObjectCanvas(o) {
    if (!o || !o.text || !o.text.trim()) return null;
    var key = JSON.stringify([o.text, o.font, o.size, o.bold, o.italic, o.gradient, o.grad2,
      o.stroke, o.strokeColor, o.shadow, o.shadowColor, o.curve, o.depth, o.depthColor,
      o.letterSpacing, o.lineHeight, o.align, o.angle, o.reflection, o.emboss, o.color, o.x, o.y, S.w, S.h]);
    if (o._cache && o._cache.key === key) return o._cache.canvas;

    var size = Math.max(4, o.size);
    var fontStr = (o.bold ? 'bold ' : '') + (o.italic ? 'italic ' : '') + size + 'px ' + o.font;
    var lines = o.text.split('\n');
    var lineH = Math.round(size * (o.lineHeight || 1.25));

    var mask = offscreen(S.w, S.h);
    var mc = mask.getContext('2d');
    mc.font = fontStr;
    mc.textBaseline = 'top';
    mc.fillStyle = '#ffffff';
    if (o.stroke > 0) { mc.strokeStyle = '#ffffff'; mc.lineWidth = o.stroke; mc.lineJoin = 'round'; }

    var maxW = 0;
    var spacing = Number(o.letterSpacing) || 0;
    for (var i = 0; i < lines.length; i++) {
      var chars = Array.from(lines[i]);
      var lineWidth = mc.measureText(lines[i]).width + spacing * Math.max(0, chars.length - 1);
      maxW = Math.max(maxW, lineWidth);
    }
    for (var li = 0; li < lines.length; li++) {
      drawTextLine(mc, lines[li], o.x, o.y + li * lineH, size, o.curve, o.stroke, spacing, maxW, o.align);
    }
    o._bounds = { x: o.x, y: o.y, w: Math.max(6, maxW + o.stroke * 2), h: Math.max(6, lines.length * lineH + o.stroke * 2) };

    var out = offscreen(S.w, S.h);
    var c = out.getContext('2d');

    function tinted(colour) {
      var cv = offscreen(S.w, S.h);
      var cc = cv.getContext('2d');
      cc.fillStyle = colour;
      cc.fillRect(0, 0, S.w, S.h);
      cc.globalCompositeOperation = 'destination-in';
      cc.drawImage(mask, 0, 0);
      return cv;
    }

    if (o.shadow > 0) {
      c.save();
      c.globalAlpha = 0.75;
      c.drawImage(tinted(o.shadowColor), o.shadow, o.shadow);
      c.restore();
    }
    if (o.reflection) {
      c.save();
      c.globalAlpha = 0.32;
      c.translate(0, S.h);
      c.scale(1, -1);
      c.drawImage(tinted(o.color), 0, -(S.h - Math.round(size * 1.1)));
      c.restore();
    }
    if (o.depth > 0) {
      var ang = (o.angle || 225) * Math.PI / 180;
      var img = mask.getContext('2d').getImageData(0, 0, S.w, S.h);
      C.extrude(img, Math.cos(ang), Math.sin(ang), o.depth, C.parseColor(o.depthColor), null);
      var dep = offscreen(S.w, S.h);
      dep.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(img.data), S.w, S.h), 0, 0);
      c.drawImage(dep, 0, 0);
    }
    if (o.emboss) {
      c.save();
      c.globalAlpha = 0.85;
      c.drawImage(tinted('#ffffff'), -1, -1);
      c.drawImage(tinted('#000000'), 1, 1);
      c.restore();
    }

    c.save();
    c.font = fontStr;
    c.textBaseline = 'top';
    c.lineJoin = 'round';
    var fill = o.color;
    if (o.gradient) {
      var g = c.createLinearGradient(o.x, o.y, o.x + Math.max(2, maxW), o.y + Math.max(2, lines.length * lineH));
      g.addColorStop(0, o.color);
      g.addColorStop(1, o.grad2);
      fill = g;
    }
    c.fillStyle = fill;
    if (o.stroke > 0) { c.strokeStyle = o.strokeColor; c.lineWidth = o.stroke; }
    for (var j = 0; j < lines.length; j++) {
      drawTextLine(c, lines[j], o.x, o.y + j * lineH, size, o.curve, o.stroke, spacing, maxW, o.align);
    }
    c.restore();

    o._cache = { key: key, canvas: out };
    return out;
  }

  function shapeObjectCanvas(o) {
    var cv = offscreen(S.w, S.h);
    var c = cv.getContext('2d');
    c.save();
    c.strokeStyle = o.strokeColor;
    c.fillStyle = o.color;
    c.lineWidth = Math.max(1, o.strokeWidth || 1);
    var x = o.x, y = o.y, w = o.w, h = o.h;
    if (o.shape === 'rect') {
      if (o.filled) c.fillRect(x, y, w, h); else c.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    } else if (o.shape === 'ellipse') {
      c.beginPath();
      c.ellipse(x + w / 2, y + h / 2, Math.max(1, w / 2), Math.max(1, h / 2), 0, 0, Math.PI * 2);
      if (o.filled) c.fill(); else c.stroke();
    } else if (o.shape === 'line') {
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + w, y + h);
      c.stroke();
    }
    c.restore();
    o._bounds = { x: x, y: y, w: Math.abs(w) || 1, h: Math.abs(h) || 1 };
    return cv;
  }

  /* Rotates a document-sized canvas around a point (used for object rotation). */
  function rotateAbout(src, angleDeg, cx, cy) {
    if (!angleDeg) return src;
    var out = offscreen(S.w, S.h);
    var c = out.getContext('2d');
    c.translate(cx, cy);
    c.rotate(angleDeg * Math.PI / 180);
    c.translate(-cx, -cy);
    c.drawImage(src, 0, 0);
    return out;
  }

  function objectCanvas(o) {
    var cv = o.type === 'text' ? textObjectCanvas(o) : shapeObjectCanvas(o);
    if (cv && (o.rotation || o.flipX || o.flipY)) {
      var b = o._bounds || { x: o.x, y: o.y, w: 1, h: 1 };
      var cx = b.x + b.w / 2, cy = b.y + b.h / 2;
      var out = offscreen(S.w, S.h), ctx = out.getContext('2d');
      ctx.translate(cx, cy);
      if (o.rotation) ctx.rotate(o.rotation * Math.PI / 180);
      ctx.scale(o.flipX ? -1 : 1, o.flipY ? -1 : 1);
      ctx.translate(-cx, -cy);
      ctx.drawImage(cv, 0, 0);
      cv = out;
    }
    return cv;
  }

  /* Handle positions in document coordinates. */
  function handlesFor(o) {
    var b = objectBounds(o);
    var tol = 10 / Math.max(0.2, effZoom());
    var pts = {
      nw: { x: b.x, y: b.y },
      ne: { x: b.x + b.w, y: b.y },
      sw: { x: b.x, y: b.y + b.h },
      se: { x: b.x + b.w, y: b.y + b.h },
      rot: { x: b.x + b.w / 2, y: b.y - tol * 1.6 }
    };
    /* The object is drawn rotated, so its box and handles have to be too. They
       used to stay axis-aligned at the unrotated position, which meant the
       handle you saw was nowhere near the point that resized the object. */
    var deg = o.rotation || 0;
    if (deg) {
      var rad = deg * Math.PI / 180, ca = Math.cos(rad), sa = Math.sin(rad);
      var cx = b.x + b.w / 2, cy = b.y + b.h / 2;
      Object.keys(pts).forEach(function (key) {
        var dx = pts[key].x - cx, dy = pts[key].y - cy;
        pts[key] = { x: cx + dx * ca - dy * sa, y: cy + dx * sa + dy * ca };
      });
    }
    return pts;
  }

  function objectBounds(o) {
    if (!o._bounds) objectCanvas(o);
    return o._bounds || { x: o.x || 0, y: o.y || 0, w: 1, h: 1 };
  }

  function selectedObject() {
    for (var i = 0; i < S.objects.length; i++) if (S.objects[i].id === S.selectedObj) return S.objects[i];
    return null;
  }

  function addTextObject(props, anchor) {
    var o = Object.assign({ id: newObjectId(), type: 'text', visible: true }, props);
    o.x = anchor ? anchor.x : (S.textAnchor ? S.textAnchor.x : 2);
    o.y = anchor ? anchor.y : (S.textAnchor ? S.textAnchor.y : 2);
    S.objects.push(o);
    S.selectedObj = o.id;
    pushHistory(); render(); renderObjects(); renderLayers();
    toast('Text object added — edit it any time');
    return o;
  }

  function addShapeObject(shape) {
    var w = Math.round(S.w * 0.4), h = Math.round(S.h * 0.4);
    var o = {
      id: newObjectId(), type: 'shape', shape: shape, visible: true,
      x: Math.round((S.w - w) / 2), y: Math.round((S.h - h) / 2),
      w: w, h: h, filled: S.fillShapes, color: S.color,
      strokeColor: S.color2, strokeWidth: Math.max(1, S.brush)
    };
    S.objects.push(o);
    S.selectedObj = o.id;
    pushHistory(); render(); renderObjects();
    toast(shape + ' added');
  }

  function transformSelectedObject(action) {
    var o = selectedObject();
    if (!o) { toast('Select an object first'); return; }
    var b = objectBounds(o);
    if (action === 'flip-x') o.flipX = !o.flipX;
    else if (action === 'flip-y') o.flipY = !o.flipY;
    else if (action === 'center-x') o.x = Math.round((S.w - b.w) / 2);
    else if (action === 'center-y') o.y = Math.round((S.h - b.h) / 2);
    o._cache = null; o._bounds = null;
    pushHistory(); render(); renderObjects();
    toast(action.replace('-', ' ') + ' applied');
  }

  function deleteObject(id) {
    S.objects = S.objects.filter(function (o) { return o.id !== id; });
    if (S.selectedObj === id) S.selectedObj = null;
    pushHistory(); render(); renderObjects(); renderLayers();
  }

  /* Bakes the selected object into the active layer. */
  function flattenObject(id) {
    var o = null;
    S.objects.forEach(function (x) { if (x.id === id) o = x; });
    var l = guardLayer();
    if (!o || !l) return;
    var cv = objectCanvas(o);
    if (cv) l.ctx.drawImage(cv, 0, 0);
    S.objects = S.objects.filter(function (x) { return x.id !== id; });
    if (S.selectedObj === id) S.selectedObj = null;
    pushHistory(); render(); renderObjects(); renderLayers();
    toast('Flattened into ' + l.name);
  }

  function updateSelectedText() {
    var o = selectedObject();
    if (!o || o.type !== 'text') return false;
    Object.assign(o, currentTextProps());
    o._cache = null;
    render();
    return true;
  }

  /* Renders the current Text-tab settings at the tap anchor, without creating an object. */
  function buildTextCanvas() {
    var props = currentTextProps();
    var tmp = Object.assign({ id: 'preview', type: 'text', visible: true }, props);
    tmp.x = S.textAnchor ? S.textAnchor.x : 2;
    tmp.y = S.textAnchor ? S.textAnchor.y : 2;
    return textObjectCanvas(tmp);
  }

  function addText() {
    if (!byId('text-content').value.trim()) { toast('Type some text first'); return; }
    if (updateSelectedText()) {
      pushHistory(); renderObjects();
      toast('Text updated');
      return;
    }
    addTextObject(currentTextProps());
  }

  function applyStylePreset(name) {
    var presets = {
      plain: { stroke: 0, shadow: 0, depth: 0, curve: 0, reflection: false, emboss: false, gradient: false },
      poster: { stroke: 2, shadow: 0, depth: 10, curve: 0, reflection: false, emboss: false, gradient: false },
      neon: { stroke: 1, shadow: 6, depth: 0, curve: 0, reflection: true, emboss: false, gradient: true }
    };
    var p = presets[name];
    if (!p) return;
    Object.keys(p).forEach(function (k) { S.text[k] = p[k]; });
    syncTextControls();
    toast('Style: ' + name);
  }

  /* Small live previews for each text style preset. */
  function renderStyleThumbs() {
    $$('[data-style]').forEach(function (btn) {
      var preset = btn.dataset.style;
      var cv = document.createElement('canvas');
      cv.width = 96; cv.height = 40;
      var c = cv.getContext('2d');
      c.clearRect(0, 0, 96, 40);
      c.font = 'bold 22px ' + (S.text.font || 'sans-serif');
      c.textBaseline = 'middle';
      var styles = {
        plain: { stroke: 0, shadow: 0, depth: 0 },
        poster: { stroke: 2, shadow: 0, depth: 4 },
        neon: { stroke: 1, shadow: 4, depth: 0 }
      };
      var st = styles[preset] || styles.plain;
      c.save();
      if (st.shadow) {
        c.globalAlpha = 0.6;
        c.fillStyle = S.text.shadowColor || '#000000';
        c.fillText('Aa', 8 + st.shadow, 20 + st.shadow);
        c.globalAlpha = 1;
      }
      if (st.depth) {
        c.fillStyle = S.text.depthColor || '#2b2b3a';
        for (var d = st.depth; d > 0; d--) c.fillText('Aa', 8 + d, 20 + d);
      }
      if (st.stroke) {
        c.strokeStyle = S.text.strokeColor || '#000000';
        c.lineWidth = st.stroke;
        c.strokeText('Aa', 8, 20);
      }
      c.fillStyle = S.color;
      c.fillText('Aa', 8, 20);
      c.restore();
      btn.innerHTML = '';
      btn.appendChild(cv);
      var label = document.createElement('span');
      label.textContent = preset.charAt(0).toUpperCase() + preset.slice(1);
      btn.appendChild(label);
      btn.classList.add('style-thumb');
    });
  }

  function syncTextControls() {
    byId('text-stroke').value = S.text.stroke;
    byId('text-stroke-val').textContent = S.text.stroke;
    byId('text-shadow').value = S.text.shadow;
    byId('text-shadow-val').textContent = S.text.shadow;
    byId('text-depth').value = S.text.depth;
    byId('text-depth-val').textContent = S.text.depth;
    byId('text-curve').value = S.text.curve;
    byId('text-curve-val').textContent = S.text.curve;
    byId('text-letter-spacing').value = S.text.letterSpacing || 0;
    byId('text-letter-spacing-val').textContent = S.text.letterSpacing || 0;
    byId('text-line-height').value = Math.round((S.text.lineHeight || 1.25) * 100);
    byId('text-line-height-val').textContent = Math.round((S.text.lineHeight || 1.25) * 100) + '%';
    byId('text-align').value = S.text.align || 'left';
    byId('text-fill').classList.toggle('on', S.text.gradient);
    byId('text-fill').setAttribute('aria-pressed', S.text.gradient ? 'true' : 'false');
    byId('grad-row').hidden = !S.text.gradient;
    byId('text-reflection').classList.toggle('on', S.text.reflection);
    byId('text-reflection').setAttribute('aria-pressed', S.text.reflection ? 'true' : 'false');
    byId('text-emboss').classList.toggle('on', S.text.emboss);
    byId('text-emboss').setAttribute('aria-pressed', S.text.emboss ? 'true' : 'false');
  }

  /* ---------------------------------------------------------------- stickers */

  function renderStickerGrid() {
    var box = byId('sticker-grid');
    box.innerHTML = '';
    STICKERS.forEach(function (glyph) {
      var b = document.createElement('button');
      b.textContent = glyph;
      b.title = 'Add ' + glyph;
      b.className = 'sticker' + (S.sticker === glyph ? ' sel' : '');
      b.onclick = function () {
        S.sticker = glyph;
        $$('#sticker-grid .sticker').forEach(function (x) { x.classList.toggle('sel', x === b); });
        placeSticker();
      };
      box.appendChild(b);
    });
    markFontAvailability();
  }

  function placeSticker(atCentre) {
    var l = guardLayer();
    if (!l) return;
    var size = +byId('sticker-size').value || 24;
    var anchor = (atCentre || !S.textAnchor)
      ? { x: Math.max(0, Math.round((S.w - size) / 2)), y: Math.max(0, Math.round((S.h - size) / 2)) }
      : S.textAnchor;
    l.ctx.save();
    l.ctx.globalAlpha = S.opacity;
    l.ctx.font = size + 'px "Segoe UI Emoji", "Noto Color Emoji", "Apple Color Emoji", sans-serif';
    l.ctx.textBaseline = 'top';
    l.ctx.fillStyle = S.color;
    l.ctx.fillText(S.sticker, anchor.x, anchor.y);
    l.ctx.restore();
    pushHistory(); render(); renderLayers();
    toast('Sticker added');
  }

  /* --------------------------------------------------------- inline text box */

  function openTextOverlay(p) {
    var ov = byId('text-overlay');
    S.textAnchor = { x: p.x, y: p.y };
    var z = effZoom();
    var rect = screen.getBoundingClientRect();
    /* the overlay is positioned inside .canvas-area, not the scrolling stage-wrap */
    var host = byId('canvas-area').getBoundingClientRect();
    var left = rect.left - host.left + p.x * z;
    var top = rect.top - host.top + p.y * z + z * 1.5;
    ov.style.left = Math.max(8, Math.min(host.width - 300, left)) + 'px';
    ov.style.top = Math.max(8, Math.min(host.height - 56, top)) + 'px';
    ov.hidden = false;
    var input = byId('text-overlay-input');
    input.value = byId('text-content').value || '';
    setTimeout(function () { input.focus(); input.select(); }, 30);
  }

  function closeTextOverlay(commit) {
    var ov = byId('text-overlay');
    if (ov.hidden) return;
    var input = byId('text-overlay-input');
    if (commit) {
      byId('text-content').value = input.value;
      /* The overlay is "type here, at this point", so it always creates. It
         used to call addText(), which updates the selected text object when
         there is one: tapping a second spot retyped the first object instead
         of adding the text where the user tapped. */
      if (input.value.trim()) {
        addTextObject(currentTextProps());
        pushHistory(); renderObjects();
        toast('Text added');
      }
    }
    ov.hidden = true;
  }

  /* ------------------------------------------------------------------- photo */

  function pixelize(dither) {
    var got = readLayer();
    if (!got) return;
    var block = Math.max(1, +byId('px-block').value);
    var nw = Math.max(1, Math.round(S.w / block));
    var nh = Math.max(1, Math.round(S.h / block));
    var small = C.resample(got.img, nw, nh);
    C.quantize(small, selectedDitherPalette());
    if (dither) C.ditherFloydSteinberg(small, selectedDitherPalette());
    var big = C.resample(small, S.w, S.h);
    got.img.data.set(big.data);
    commitLayer(got.layer, got.img);
    toast('Pixel art: ' + nw + '×' + nh + ' blocks');
  }

  function scaleImage(factor) {
    /* scale both sides by the same factor, then cap the result as a whole —
       clamping each side on its own is what distorts the picture */
    var nw = Math.max(1, Math.round(S.w * factor));
    var nh = Math.max(1, Math.round(S.h * factor));
    var fit = fitWithin(nw, nh, MAX_DOC_SIDE, 16e6);
    resizeDoc(Math.max(1, Math.round(nw * fit.scale)), Math.max(1, Math.round(nh * fit.scale)));
    toast('Scaled to ' + S.w + '×' + S.h);
  }

  function cropToSelection() {
    if (!S.sel) { toast('Select an area first (M tool)'); return; }
    var r = S.sel;
    S.layers.forEach(function (l) {
      var cv = offscreen(r.w, r.h);
      cv.getContext('2d').drawImage(l.canvas, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h);
      l.canvas = cv;
      l.ctx = cv.getContext('2d', { willReadFrequently: true });
      if (l.mask && l.mask.canvas) {
        var mc = offscreen(r.w, r.h);
        mc.getContext('2d').drawImage(l.mask.canvas, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h);
        l.mask.canvas = mc;
      }
    });
    S.w = r.w; S.h = r.h; S.sel = null;
    pushHistory(); fitZoom(); render(); renderLayers(); updateStatus();
    toast('Cropped to ' + S.w + '×' + S.h);
  }

  function autoRemoveBg() {
    var got = readLayer();
    if (!got) return;
    C.autoKey(got.img, +byId('bg-tolerance').value);
    commitLayer(got.layer, got.img);
    toast('Background removed');
  }

  /* ------------------------------------------------------------------ AI cut-out
   * Optional, fully client-side segmentation (transformers.js + WebGPU/WASM).
   * If the model cannot be fetched, the colour-based remover takes over so the
   * button always does something useful.
   */
  var aiPipe = null;

  function aiStatus(text) {
    var note = byId('bg-ai-note');
    if (note) note.textContent = text;
  }

  async function aiRemoveBackground() {
    var got = readLayer();
    if (!got) return;
    var btn = byId('bg-ai');
    if (btn) { btn.disabled = true; btn.textContent = 'Loading model…'; }
    try {
      if (!aiPipe) {
        aiStatus('Downloading the segmentation model (one time only)…');
        var mod = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.0.0');
        var pipeline = mod.pipeline;
        var device = (navigator.gpu ? 'webgpu' : 'wasm');
        aiPipe = await pipeline('image-segmentation', 'briaai/RMBG-1.4', { device: device });
      }
      aiStatus('Removing the background…');
      var src = document.createElement('canvas');
      src.width = S.w; src.height = S.h;
      src.getContext('2d').putImageData(got.img, 0, 0);
      var out = await aiPipe(src.toDataURL('image/png'));
      var maskItem = Array.isArray(out) ? out[0] : out;
      var maskCanvas = null;
      if (maskItem && maskItem.mask) {
        maskCanvas = maskItem.mask.toCanvas ? maskItem.mask.toCanvas() : null;
        if (!maskCanvas && maskItem.mask.data) {
          var mw = maskItem.mask.width, mh = maskItem.mask.height;
          maskCanvas = document.createElement('canvas');
          maskCanvas.width = mw; maskCanvas.height = mh;
          var mctx = maskCanvas.getContext('2d');
          var id = mctx.createImageData(mw, mh);
          for (var i = 0; i < mw * mh; i++) {
            var v = maskItem.mask.data[i];
            id.data[i * 4] = 255; id.data[i * 4 + 1] = 255; id.data[i * 4 + 2] = 255;
            id.data[i * 4 + 3] = v;
          }
          mctx.putImageData(id, 0, 0);
        }
      }
      if (!maskCanvas) throw new Error('no mask');
      var scaled = document.createElement('canvas');
      scaled.width = S.w; scaled.height = S.h;
      scaled.getContext('2d').drawImage(maskCanvas, 0, 0, S.w, S.h);

      var l = got.layer;
      var cut = document.createElement('canvas');
      cut.width = S.w; cut.height = S.h;
      var cc = cut.getContext('2d');
      cc.putImageData(got.img, 0, 0);
      cc.globalCompositeOperation = 'destination-in';
      cc.drawImage(scaled, 0, 0);
      l.ctx.clearRect(0, 0, S.w, S.h);
      l.ctx.drawImage(cut, 0, 0);
      pushHistory(); render(); renderLayers();
      aiStatus('AI cut-out applied. Model cached for this session.');
      toast('AI background removed');
    } catch (err) {
      aiStatus('AI model unavailable here — used the colour-based remover instead.');
      toast('AI model could not load; using colour-based removal');
      autoRemoveBg();
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'AI remove background (beta)'; }
    }
  }

  function extractPalette() {
    var got = readLayer();
    if (!got) return;
    var cols = C.dominantColors(got.img, 12);
    if (!cols.length) { toast('Nothing to sample'); return; }
    S.palette = cols;
    renderPalette();
    toast('Palette from image: ' + cols.length + ' colours');
  }

  /* ---------------------------------------------------------------------- 3D */

  function add3DText() {
    var l = guardLayer();
    if (!l) return;
    if (!byId('text-content').value.trim()) {
      openTab('text');
      toast('Type your text in the Text tab first');
      return;
    }
    var depth = +byId('td-depth').value;
    S.text.depth = depth;
    S.text.depthColor = byId('td-side').value;
    if (byId('td-shade').classList.contains('on')) {
      S.text.depthColor = C.rgbToHex.apply(null, C.shade(C.parseColor(S.color), 0.55));
    }
    syncTextControls();
    var cv = buildTextCanvas();
    if (!cv) return;
    l.ctx.drawImage(cv, 0, 0);
    pushHistory(); render(); renderLayers();
    toast('3D text added');
  }

  function apply3DImage() {
    var got = readLayer();
    if (!got) return;
    var img = got.img;
    var depth = +byId('td-extrude').value;
    if (depth > 0) {
      var ang = (+byId('td-img-angle').value) * Math.PI / 180;
      C.extrude(img, Math.cos(ang), Math.sin(ang), depth, C.shade(C.parseColor(S.color), 0.55), null);
    }
    C.perspective(img, { rotateY: +byId('td-rotate-y').value, tiltX: +byId('td-tilt-x').value });
    commitLayer(got.layer, img);
    toast('3D applied');
  }

  function set3DMode(mode) {
    S.mode3d = mode;
    $$('#mode-3d .seg').forEach(function (b) { b.classList.toggle('active', b.dataset.mode === mode); });
    $$('.mode-block').forEach(function (b) { b.hidden = b.dataset.block !== mode; });
  }

  /* ------------------------------------------------------------------ file IO */

  /* A 1px brush is right on a 64×64 sprite and useless on a 1080px poster. */
  function defaultBrushFor(w, h) {
    return Math.max(1, Math.round(Math.min(w, h) / 160));
  }

  function newDoc(w, h) {
    S.w = w; S.h = h;
    S.brush = defaultBrushFor(w, h);
    if (byId('q-brush')) {
      byId('q-brush').value = S.brush;
      byId('q-brush-val').textContent = S.brush;
    }
    S.layers = [mkLayer('Layer 1')];
    S.active = 0;
    S.objects = []; S.selectedObj = null;
    S.sel = null; S.floating = null; S.preview = null; S.fxBase = null;
    S.history = []; S.hpos = -1;
    fitZoom(); render(); renderLayers(); updateStatus();
    pushHistory();
  }

  function projectObject() {
    return {
      app: 'pixbinduedit', version: 5,
      w: S.w, h: S.h,
      palette: S.palette.slice(),
      groups: JSON.parse(JSON.stringify(S.groups)),
      objects: S.objects.map(function (o) {
        var c = {}; Object.keys(o).forEach(function (k) { if (k.charAt(0) !== '_') c[k] = o[k]; });
        return c;
      }),
      layers: S.layers.map(function (l) {
        return {
          name: l.name, visible: l.visible, opacity: l.opacity, locked: l.locked,
          blendMode: safeBlendMode(l.blendMode), groupId: l.groupId || null,
          mask: l.mask ? { enabled: !!l.mask.enabled, data: l.mask.canvas.toDataURL('image/png') } : null,
          data: l.canvas.toDataURL('image/png')
        };
      })
    };
  }

  function loadProject(obj) {
    if (!obj || !obj.layers || !obj.layers.length) { toast('Not a PixbinduEdit project'); return; }
    /* A save queued for the previous document must not fire while this one is
       still decoding its layers, or the recovery slot gets the blank canvas. */
    clearTimeout(autosaveTimer);
    autosaveTimer = null;
    S.w = obj.w || 64; S.h = obj.h || 64;
    S.layers = obj.layers.map(function (o) {
      var l = mkLayer(o.name || 'Layer');
      l.visible = o.visible !== false;
      l.opacity = typeof o.opacity === 'number' ? o.opacity : 1;
      l.locked = !!o.locked;
      l.blendMode = safeBlendMode(o.blendMode);
      l.groupId = o.groupId || null;
      return l;
    });
    S.groups = Array.isArray(obj.groups) ? JSON.parse(JSON.stringify(obj.groups)) : [];
    S.groupSeq = S.groups.reduce(function (n, g) { var id = /^g(\d+)$/.exec(g.id || ''); return id ? Math.max(n, +id[1] + 1) : n; }, 1);
    S.active = 0;
    S.objects = (obj.objects || []).map(function (o) { return Object.assign({}, o); });
    /* keep newObjectId() ahead of the ids that came in the file, or a new
       object reuses a loaded id and the two become one row */
    S.objSeq = S.objects.reduce(function (m, o) {
      var id = /^o(\d+)$/.exec(o.id || '');
      return id ? Math.max(m, +id[1] + 1) : m;
    }, 1);
    S.selectedObj = null;
    /* transient state belongs to the document that was open, not this one */
    S.sel = null; S.floating = null; S.preview = null; S.fxBase = null;
    if (Array.isArray(obj.palette) && obj.palette.length) { S.palette = obj.palette.slice(); renderPalette(); }
    renderObjects();
    var pending = S.layers.length;
    function finishLoadedLayer() {
      if (--pending <= 0) {
        S.history = []; S.hpos = -1;
        fitZoom(); render(); renderLayers(); updateStatus(); pushHistory();
        toast('Project loaded');
      }
    }
    S.layers.forEach(function (l, i) {
      var source = obj.layers[i] || {};
      var im = new Image();
      im.onload = function () {
        l.ctx.imageSmoothingEnabled = false;
        l.ctx.clearRect(0, 0, S.w, S.h);
        l.ctx.drawImage(im, 0, 0, S.w, S.h);
        if (source.mask && source.mask.data) {
          var maskImage = new Image();
          maskImage.onload = function () {
            var maskCanvas = document.createElement('canvas');
            maskCanvas.width = S.w; maskCanvas.height = S.h;
            maskCanvas.getContext('2d').drawImage(maskImage, 0, 0, S.w, S.h);
            l.mask = { canvas: maskCanvas, enabled: source.mask.enabled !== false };
            finishLoadedLayer();
          };
          maskImage.onerror = finishLoadedLayer;
          maskImage.src = source.mask.data;
        } else finishLoadedLayer();
      };
      im.onerror = finishLoadedLayer;
      im.src = source.data || '';
    });
  }

  function openRecoveryDb(done, name, onlyIfExisting) {
    if (!window.indexedDB) { done(null); return; }
    var created = false;
    var request;
    try { request = window.indexedDB.open(name || RECOVERY_DB, 1); }
    catch (err) { done(null); return; }
    request.onupgradeneeded = function () {
      created = true;
      var db = request.result;
      if (!db.objectStoreNames.contains('projects')) db.createObjectStore('projects');
    };
    request.onsuccess = function () {
      var db = request.result;
      /* Opening a database that is not there creates it. A read of the old,
         pre-rename database must not leave an empty one behind on a machine
         that never had it. */
      if (created && onlyIfExisting) {
        db.close();
        try { window.indexedDB.deleteDatabase(name); } catch (err) {}
        done(null);
        return;
      }
      done(db);
    };
    request.onerror = function () { done(null); };
  }

  function readStoredProject(db, done) {
    try {
      var tx = db.transaction('projects', 'readonly');
      var req = tx.objectStore('projects').get('latest');
      req.onsuccess = function () { db.close(); done(req.result || null); };
      req.onerror = function () { db.close(); done(null); };
    } catch (err) { db.close(); done(null); }
  }

  /* Tries each earlier database in turn, newest first, and copies whatever it
     finds into the current one before handing it back. A project autosaved
     under an old name is usually the user's only copy. */
  function readLegacyRecovery(done, index) {
    if (index >= LEGACY_RECOVERY_DBS.length) { done(null); return; }
    var name = LEGACY_RECOVERY_DBS[index];
    openRecoveryDb(function (db) {
      if (!db) { readLegacyRecovery(done, index + 1); return; }
      readStoredProject(db, function (value) {
        if (!value) { readLegacyRecovery(done, index + 1); return; }
        openRecoveryDb(function (target) {
          if (!target) { done(value); return; }
          try {
            var tx = target.transaction('projects', 'readwrite');
            tx.objectStore('projects').put(value, 'latest');
            tx.oncomplete = function () { target.close(); done(value); };
            tx.onerror = function () { target.close(); done(value); };
            tx.onabort = function () { target.close(); done(value); };
          } catch (err) { target.close(); done(value); }
        });
      });
    }, name, true);
  }

  function readAutosave(done) {
    var local = null;
    try { local = localStorage.getItem(AUTOSAVE_KEY); } catch (err) {}
    if (!local) {
      for (var i = 0; i < LEGACY_AUTOSAVE_KEYS.length && !local; i++) {
        try {
          var legacy = localStorage.getItem(LEGACY_AUTOSAVE_KEYS[i]);
          if (legacy) {
            local = legacy;
            try {
              localStorage.setItem(AUTOSAVE_KEY, legacy);
              localStorage.removeItem(LEGACY_AUTOSAVE_KEYS[i]);
            } catch (err) {}
          }
        } catch (err) {}
      }
    }
    if (local) { done(local); return; }
    openRecoveryDb(function (db) {
      if (!db) { readLegacyRecovery(done, 0); return; }
      readStoredProject(db, function (value) {
        if (value) { done(value); return; }
        readLegacyRecovery(done, 0);
      });
    });
  }

  function queueAutosave() {
    if (!S.ready) return;
    clearTimeout(autosaveTimer);
    autosaveTimer = setTimeout(function () {
      var raw;
      try { raw = JSON.stringify(projectObject()); } catch (err) { setSaveStatus('Recovery failed'); return; }
      try {
        localStorage.setItem(AUTOSAVE_KEY, raw);
        setSaveStatus('Autosaved');
      } catch (err) {
        /* localStorage can be exhausted by large canvases. Preserve the old
           recovery file until IndexedDB confirms the replacement is durable. */
        openRecoveryDb(function (db) {
          if (!db) { setSaveStatus('Save storage full'); return; }
          try {
            var tx = db.transaction('projects', 'readwrite');
            tx.objectStore('projects').put(raw, 'latest');
            tx.oncomplete = function () {
              /* Only remove the older local copy after the IndexedDB commit;
                 a failed write must never erase the last recoverable project. */
              try { localStorage.removeItem(AUTOSAVE_KEY); } catch (removeError) {}
              db.close();
              setSaveStatus('Autosaved');
            };
            tx.onerror = function () { db.close(); setSaveStatus('Recovery failed'); };
            tx.onabort = function () { db.close(); setSaveStatus('Recovery failed'); };
          } catch (writeError) { db.close(); setSaveStatus('Recovery failed'); }
        });
      }
    }, 900);
  }

  function exportImage(scale, filename, format, quality) {
    /* The canvas this export needs may be larger than the browser will encode.
       Past its limit toBlob() calls back with null instead of throwing, so the
       old code went on to saveBlob(null) — createObjectURL threw inside the
       callback and the Download button produced nothing at all. Clamp to a
       scale that can be encoded, and say so when the size had to change. */
    var plan = C.fitExport(S.w, S.h, scale, C.exportSideLimit(format));
    if (!plan.ok) {
      toast('Too large to export — ' + S.w + '×' + S.h + ' is past what this browser can encode');
      return;
    }
    if (plan.clamped) {
      toast('That format stops at ' + C.exportSideLimit(format) + ' px a side — exporting at ' + plan.scale + '×, ' + plan.w + '×' + plan.h);
    }
    var cv = document.createElement('canvas');
    cv.width = plan.w; cv.height = plan.h;
    var c = cv.getContext('2d');
    c.imageSmoothingEnabled = false;
    /* JPEG has no alpha channel and needs a white matte; PNG and WebP both keep
       transparency, so filling white for WebP turned every sprite exported as
       .webp into a white box. The rule lives in js/core.js so it is testable. */
    if (C.exportNeedsMatte(format)) {
      c.fillStyle = '#ffffff';
      c.fillRect(0, 0, cv.width, cv.height);
    }
    c.drawImage(composite(), 0, 0, cv.width, cv.height);
    cv.toBlob(function (blob) {
      if (!blob) {
        toast('Export failed — the browser could not encode a ' + plan.w + '×' + plan.h + ' image');
        return;
      }
      saveBlob(blob, filename || 'pixbinduedit.png');
      toast('Exported ' + cv.width + '×' + cv.height + ' · ' + Math.round(blob.size / 1024) + ' KB');
    }, format || 'image/png', quality);
  }

  /* Imports an image.
   * Photo and pixel-art modes resize the document to the image FIRST and then draw
   * it 1:1 — drawing into a small canvas and upscaling afterwards produced the
   * blocky, banded photo that users reported. */
  function importImage(file) {
    var url = URL.createObjectURL(file);
    var im = new Image();
    im.onload = function () {
      var mode = S.importMode;
      S.importMode = null;
      var name = (file.name || 'Image').replace(/\.[^.]+$/, '').slice(0, 18) || 'Image';

      var layer = mkLayer(name);
      layer.ctx.imageSmoothingEnabled = false;

      if (mode === 'photo' || mode === 'pixel') {
        /* the photo decides the document size, scaled as a whole so the shape
           it was shot in is the shape you edit */
        var fit = fitWithin(im.width, im.height, MAX_DOC_SIDE, importPixelBudget());
        var docW = fit.w, docH = fit.h;

        newDoc(docW, docH);
        layer = S.layers[0];
        layer.name = name;
        drawScaled(layer.ctx, im, docW, docH);
        layer.ctx.imageSmoothingEnabled = false;

        /* pixel art is viewed crisp; a photo is edited smooth */
        S.crisp = (mode === 'pixel');
        byId('q-crisp').classList.toggle('on', S.crisp);

        pushHistory(); fitZoom(); render(); renderLayers(); updateStatus();
        openTab('photo');
        if (mode === 'pixel') {
          setTimeout(function () { pixelize(false); }, 60);
          toast('Pixel art ready — tune Block and palette in the Photo tab');
        } else if (fit.scale < 1) {
          toast('Photo ' + im.width + '×' + im.height + ' → ' + S.w + '×' + S.h);
        } else {
          toast('Photo opened at its own size, ' + S.w + '×' + S.h);
        }
      } else {
        /* No mode chosen: place the image inside the current canvas. Never
           above 100% — a small logo used to be blown up to fill a 1024 canvas
           and arrive blurry, which is the opposite of importing a file. */
        var sc = Math.min(1, S.w / im.width, S.h / im.height);
        var dw = Math.max(1, Math.round(im.width * sc));
        var dh = Math.max(1, Math.round(im.height * sc));
        layer.ctx.imageSmoothingEnabled = sc < 1;
        layer.ctx.drawImage(im, 0, 0, im.width, im.height,
          Math.round((S.w - dw) / 2), Math.round((S.h - dh) / 2), dw, dh);
        layer.ctx.imageSmoothingEnabled = false;
        S.layers.splice(S.active + 1, 0, layer);
        S.active++;
        pushHistory(); render(); renderLayers(); updateStatus();
        toast('Imported — try Photo → Make pixel art');
      }
      URL.revokeObjectURL(url);
    };
    im.onerror = function () {
      /* a failed import must not leave "replace the whole document" armed for
         the next file the user picks */
      S.importMode = null;
      toast('Could not read that image'); URL.revokeObjectURL(url);
    };
    im.src = url;
  }

  /* -------------------------------------------------------------------- tabs */

  function openTab(name) {
    S.tab = name;
    setTimeout(fitZoom, 260);
    /* aria-selected moves with the class, so the tab strip announces which
       panel is open instead of eight buttons in an unknown state. The roving
       tabindex is the other half of the pattern: only the selected tab is in
       the Tab sequence, and the arrow keys move between them (see onKeyDown).
       Without it, eight tabs meant eight Tab stops before the panel. */
    $$('#tabs .tab').forEach(function (b) {
      var on = b.dataset.tab === name;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.setAttribute('tabindex', on ? '0' : '-1');
    });
    $$('.pane').forEach(function (p) {
      var on = p.dataset.pane === name;
      p.classList.toggle('active', on);
      /* a closed panel is still in the DOM, so hide it from the accessibility
         tree and from the Tab order rather than only from the eye */
      if (on) { p.removeAttribute('hidden'); p.removeAttribute('aria-hidden'); }
      else { p.setAttribute('hidden', ''); p.setAttribute('aria-hidden', 'true'); }
    });
    var side = byId('side');
    side.classList.add('open');
    var handle = byId('sheet-grab');
    if (handle) handle.setAttribute('aria-expanded', 'true');
  }

  function toggleTab(name) {
    var side = byId('side');
    var isCompact = window.matchMedia('(max-width: 980px)').matches;
    if (isCompact && S.tab === name && side.classList.contains('open')) {
      side.classList.remove('open');
      var handle = byId('sheet-grab');
      if (handle) handle.setAttribute('aria-expanded', 'false');
      return;
    }
    openTab(name);
  }

  /* ------------------------------------------------------------------ wiring */

  function bindUI() {
    screen = byId('screen');
    screenCtx = screen.getContext('2d');
    bgCanvas = byId('bg-layer');
    bgCtx = bgCanvas.getContext('2d');
    overlayCanvas = byId('overlay');
    overlayCtx = overlayCanvas.getContext('2d');
    stage = byId('stage');
    stageWrap = byId('stage-wrap');

    /* Two-finger pinch to zoom and drag to pan; one finger always draws. */
    var pointers = {};
    var pinchStart = null;
    function pointerList() {
      return Object.keys(pointers).map(function (k) { return pointers[k]; });
    }
    function beginPinch() {
      var pts = pointerList();
      if (pts.length < 2) return;
      /* A second finger may arrive while the first is drawing, shaping or moving.
         Finish that gesture before switching to camera navigation; otherwise a
         smooth stroke buffer can be left uncommitted. */
      if (S.drag || S.panning) onUp();
      S.preview = null;
      pinchStart = {
        dist: Math.max(1, Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y)),
        zoom: effZoom(),
        cx: (pts[0].x + pts[1].x) / 2,
        cy: (pts[0].y + pts[1].y) / 2,
        sl: stageWrap.scrollLeft,
        st: stageWrap.scrollTop
      };
    }
    function updatePinch() {
      var pts = pointerList();
      if (!pinchStart || pts.length < 2) return;
      var dist = Math.max(1, Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y));
      setZoom(pinchStart.zoom * (dist / pinchStart.dist));
      var cx = (pts[0].x + pts[1].x) / 2;
      var cy = (pts[0].y + pts[1].y) / 2;
      stageWrap.scrollLeft = pinchStart.sl - (cx - pinchStart.cx);
      stageWrap.scrollTop = pinchStart.st - (cy - pinchStart.cy);
    }
    screen.addEventListener('pointerdown', function (e) {
      /* Capture every tool's pointer, not only pencil/eraser, so drags keep
         receiving events when a finger, pen or mouse leaves the canvas. */
      if (screen.setPointerCapture) { try { screen.setPointerCapture(e.pointerId); } catch (err) {} }
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (Object.keys(pointers).length > 1) { beginPinch(); return; }
      onDown(e);
    });
    screen.addEventListener('pointermove', function (e) {
      if (!pointers[e.pointerId]) return;
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (pinchStart) { updatePinch(); return; }
    });
    function endPointer(e) {
      delete pointers[e.pointerId];
      if (Object.keys(pointers).length < 2) pinchStart = null;
    }
    screen.addEventListener('pointerup', endPointer);
    screen.addEventListener('pointercancel', function (e) {
      endPointer(e);
      /* Browsers may cancel a pointer when native input handling takes over.
         Commit/close the active gesture just as on pointerup. */
      onUp();
    });
    window.addEventListener('pointermove', function (e) {
      /* Pen hardware can dispatch a frame containing several coalesced samples.
         Consume the samples in order and render once per browser dispatch so
         fast strokes stay smooth without unnecessary full-canvas redraws. */
      var samples = [];
      if (typeof e.getCoalescedEvents === 'function') {
        try { samples = e.getCoalescedEvents() || []; } catch (err) { samples = []; }
      }
      if (!samples.length) samples = [e];
      var shouldRender = false;
      for (var i = 0; i < samples.length; i++) {
        if (onMove(samples[i], true)) shouldRender = true;
      }
      if (shouldRender) scheduleRender();
    });
    window.addEventListener('pointerup', onUp);
    /* The cursor meter rides with the pointer on the stage and leaves with it. */
    stage.addEventListener('pointermove', updateBrushMeter);
    stage.addEventListener('pointerdown', updateBrushMeter);
    stage.addEventListener('pointerleave', function () { lastPointer = null; hideBrushMeter(); });
    stage.addEventListener('pointercancel', function () { lastPointer = null; hideBrushMeter(); });
    screen.addEventListener('contextmenu', function (e) { e.preventDefault(); });

    $$('.tool[data-tool]').forEach(function (b) {
      b.onclick = function () {
        S.tool = b.dataset.tool;
        $$('.tool[data-tool]').forEach(function (x) {
          x.classList.toggle('active', x === b);
          x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
        });
        stage.style.cursor = S.tool === 'hand' ? 'grab' : (S.tool === 'text' ? 'text' : 'crosshair');
        updateBrushMeter();
      };
    });

    /* ---- brush panel. Every control writes straight to S and then calls
       syncBrushUI(), which repaints the readout, the panel meter and the cursor
       ring from the same numbers, so nothing can drift out of step. */
    [['b-size', 'brush', 1, 128], ['b-hardness', 'hardness', 0, 100],
     ['b-flow', 'flow', 1, 100], ['b-spacing', 'spacing', 1, 100],
     ['b-smooth', 'smooth', 0, 100]].forEach(function (f) {
      on(f[0], 'input', function () {
        S[f[1]] = Math.max(f[2], Math.min(f[3], Math.round(+this.value)));
        syncBrushUI();
      });
    });
    on('b-tip', 'change', function () {
      S.tip = this.value === 'square' ? 'square' : 'round';
      syncBrushUI();
    });
    on('b-press-size', 'click', function () {
      S.pressureEnabled = !S.pressureEnabled;
      syncBrushUI();
      toast(S.pressureEnabled ? 'Pressure changes brush size' : 'Pressure does not change brush size');
    });
    on('b-press-flow', 'click', function () {
      S.pressFlow = !S.pressFlow;
      syncBrushUI();
      toast(S.pressFlow ? 'Pressure changes brush flow' : 'Pressure does not change brush flow');
    });
    $$('[data-brush-preset]').forEach(function (b) {
      b.onclick = function () {
        var preset = BRUSH_PRESETS[b.dataset.brushPreset];
        if (!preset) return;
        S.hardness = preset.hardness;
        S.flow = preset.flow;
        S.spacing = preset.spacing;
        S.smooth = preset.smooth;
        S.tip = preset.tip;
        /* Choosing a brush preset means you want to paint with it. */
        S.tool = 'brush';
        $$('.tool[data-tool]').forEach(function (x) {
          var isOn = x.dataset.tool === S.tool;
          x.classList.toggle('active', isOn);
          x.setAttribute('aria-pressed', isOn ? 'true' : 'false');
        });
        syncBrushUI();
        toast('Brush preset: ' + b.textContent);
      };
    });

    on('btn-undo', 'click', undo);
    on('btn-redo', 'click', redo);
    /* The file menu is a disclosure, so the button has to say whether it is
       open, and Escape has to close it. Before this, `#btn-menu` carried a
       `title` and nothing else: a screen reader announced "File menu, button"
       with no state, and the only way out of an open menu was a click. */
    function setMenu(open) {
      var pop = byId('menu-pop');
      var btn = byId('btn-menu');
      if (!pop || !btn) return;
      pop.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        var first = pop.querySelector('.menu-item');
        if (first) first.focus();
      }
    }
    on('btn-menu', 'click', function (e) {
      e.stopPropagation();
      setMenu(byId('menu-pop').hidden);
    });
    document.addEventListener('click', function (e) {
      var pop = byId('menu-pop');
      if (!pop.hidden && !pop.contains(e.target) && e.target.id !== 'btn-menu') setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var pop = byId('menu-pop');
      if (pop && !pop.hidden) {
        setMenu(false);
        var btn = byId('btn-menu');
        if (btn) btn.focus();
      }
    });
    on('btn-zen', 'click', function () {
      var app = byId('app');
      var zen = app.classList.toggle('zen');
      byId('btn-zen').classList.toggle('on', zen);
      if (zen && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(function () {});
      } else if (!zen && document.exitFullscreen && document.fullscreenElement) {
        document.exitFullscreen().catch(function () {});
      }
      setTimeout(fitZoom, 120);
    });
    on('doc-chip', 'click', canvasDialog);

    on('m-new', 'click', function () { setMenu(false); newDocDialog(); });
    on('m-open', 'click', function () { setMenu(false); byId('file-open').click(); });
    on('m-save', 'click', function () {
      setMenu(false);
      saveBlob(new Blob([JSON.stringify(projectObject())], { type: 'application/json' }), 'pixbinduedit-project.json');
      toast('Project saved');
    });
    on('m-import', 'click', function () { setMenu(false); byId('file-import').click(); });
    on('m-export', 'click', function () { setMenu(false); exportDialog(); });
    on('m-export-svg', 'click', function () { setMenu(false); exportSvg(); });
    on('m-templates', 'click', function () { setMenu(false); templatesDialog(); });
    on('m-canvas', 'click', function () { setMenu(false); canvasDialog(); });
    on('m-nirbhar', 'click', function () {
      setMenu(false);
      openTab('nirbhar');
    });
    on('m-restore', 'click', function () {
      setMenu(false);
      readAutosave(function (raw) {
        if (!raw) { toast('No autosave found'); return; }
        try { loadProject(JSON.parse(raw)); } catch (err) { toast('Autosave is unreadable'); }
      });
    });
    on('m-help', 'click', function () {
      setMenu(false);
      modal('Quick guide',
        '<div class="guide">' +
        '<h4>1 · Start</h4><p class="hint">Pick Create a design, Edit a photo or Make pixel art on the start screen. Templates give you a finished layout with editable text.</p>' +
        '<h4>2 · Text</h4><p class="hint">Choose the Text tool (T), tap the canvas and a small box opens right there. Type, press Enter. Tap the text again with Select (M) to change its words, font or style.</p>' +
        '<h4>3 · Objects</h4><p class="hint">Every text and shape stays editable. Select it to drag, resize with the corner handles, or rotate with the round handle. Flatten when you are done.</p>' +
        '<h4>4 · Photo &amp; pixel art</h4><p class="hint">The Photo tab resizes, crops, removes backgrounds and turns a photo into pixel art with a palette and dithering.</p>' +
        '<h4>5 · Export</h4><p class="hint">Export PNG (transparency), JPEG or WebP at 1×–20×. Projects save as JSON and reopen with layers and text intact.</p>' +
        '<h4>6 · Phone &amp; tablet</h4><p class="hint">The bottom handle opens or closes the inspector. One finger draws; use two fingers to zoom and pan. Lift both fingers and tap again to resume drawing. Rotate the device when you need a wider workspace.</p>' +
        '<h4>7 · Offline &amp; recovery</h4><p class="hint">After the first visit, install the app from your browser menu and reopen it offline. Projects autosave on this device; use Restore autosave if needed. The twenty Nirbhar tools and the ten-language manual work locally. The optional AI background-removal beta needs a one-time model download (about 40 MB); your photo is still processed on this device and is never uploaded.</p>' +
        '<h4>8 · Brush</h4><p class="hint">Pick the Brush (B) and open the Brush tab. Size, hardness, flow, spacing and the stabiliser are the five numbers that make one brush feel like ink, airbrush, marker, pixel or charcoal — the presets are those five, ready to use. A ring the size of the dab follows the cursor, its inner disc shows hardness, and a stylus shows live pressure under it.</p>' +
        '<h4>Shortcuts</h4><div class="hint" style="line-height:1.9">' +
        '<b>B</b> brush · <b>P</b> pen · <b>E</b> eraser · <b>G</b> fill · <b>I</b> eyedropper<br>' +
        '<b>L</b> line · <b>R</b> rectangle · <b>O</b> ellipse<br>' +
        '<b>M</b> select · <b>T</b> text · <b>H</b> pan · <b>X</b> swap colours<br>' +
        '<b>[</b> <b>]</b> brush size (Shift steps by 10) · <b>+</b> <b>−</b> zoom · <b>0</b> fit<br>' +
        '<b>Ctrl+Z</b> undo · <b>Ctrl+Shift+Z</b> redo · <b>Ctrl+A</b> select all<br>' +
        '<b>Delete</b> clear selection · <b>Esc</b> deselect<br><br>' +
        'Right-click draws with the secondary colour.</div></div>', function () {}, 'Got it');
    });

    $$('#tabs .tab').forEach(function (b) { b.onclick = function () { toggleTab(b.dataset.tab); }; });

    on('q-brush', 'input', function () {
      S.brush = Math.max(1, Math.min(128, Math.round(+this.value)));
      syncBrushUI();
    });
    on('q-opacity', 'input', function () {
      S.opacity = +this.value / 100;
      byId('q-opacity-val').textContent = this.value;
    });
    on('q-pressure', 'click', function () {
      S.pressureEnabled = !S.pressureEnabled;
      setToggle(this, S.pressureEnabled);
      syncBrushUI();
      toast(S.pressureEnabled ? 'Pen pressure enabled' : 'Pen pressure disabled');
    });
    /* Every quickbar toggle keeps `aria-pressed` in step with its `.on` class.
       Only the pressure toggle did before, so the other five announced nothing
       about their state: measured in Chromium, `#q-grid` reported
       `aria-pressed: null` before and after being switched on. */
    function setToggle(btn, on) {
      if (!btn) return;
      btn.classList.toggle('on', !!on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    on('q-mirror-x', 'click', function () { S.symX = !S.symX; setToggle(this, S.symX); });
    on('q-mirror-y', 'click', function () { S.symY = !S.symY; setToggle(this, S.symY); });
    on('q-grid', 'click', function () { S.showGrid = !S.showGrid; setToggle(this, S.showGrid); render(); });
    on('q-crisp', 'click', function () {
      S.crisp = !S.crisp;
      setToggle(this, S.crisp);
      if (S.crisp) { S.showGrid = true; setToggle(byId('q-grid'), true); }
      render();
      toast(S.crisp ? 'Pixel-art mode — crisp pixels' : 'Smooth mode — for photos and design');
    });
    on('q-checker', 'click', function () { S.showChecker = !S.showChecker; setToggle(this, S.showChecker); render(); });
    on('zoom-in', 'click', function () { setZoom(S.crisp ? effZoom() + 1 : effZoom() * 1.25); });
    on('zoom-out', 'click', function () { setZoom(S.crisp ? effZoom() - 1 : effZoom() / 1.25); });
    on('zoom-fit', 'click', fitZoom);
    stageWrap.addEventListener('wheel', function (e) {
      /* Ctrl/⌘ + wheel zooms; a plain wheel scrolls the pasteboard */
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      setZoom(S.crisp ? effZoom() + (e.deltaY < 0 ? 1 : -1) : effZoom() * (e.deltaY < 0 ? 1.2 : 1 / 1.2));
    }, { passive: false });

    // colour
    on('hex-input', 'change', function () { setColor(this.value); });
    on('color-input', 'input', function () { setColor(this.value); });
    on('swap-colors', 'click', swapColours);
    on('rail-colours', 'click', swapColours);
    on('palette-select', 'change', function () { loadPalette(this.value); });
    on('add-swatch', 'click', function () {
      if (S.palette.indexOf(S.color) === -1) { S.palette.push(S.color); renderPalette(); toast('Added to palette'); }
    });
    on('reset-palette', 'click', function () { loadPalette(byId('palette-select').value); });
    on('bg-colour', 'click', function () { fillBackground('colour'); });
    on('bg-gradient', 'click', function () { fillBackground('gradient'); });
    on('bg-radial', 'click', function () { fillBackground('radial'); });

    // groups and masks
    on('group-add', 'click', addGroup);
    on('group-toggle', 'click', toggleCollapseActive);
    on('group-del', 'click', ungroupActive);
    on('mask-from-selection', 'click', makeMaskFromSelection);
    on('mask-toggle', 'click', toggleMask);
    on('mask-remove', 'click', removeMask);

    // objects
    $$('[data-add-shape]').forEach(function (b) {
      b.onclick = function () { addShapeObject(b.dataset.addShape); };
    });
    on('obj-flatten', 'click', function () {
      if (!S.selectedObj) { toast('Select an object first'); return; }
      flattenObject(S.selectedObj);
    });
    on('obj-delete', 'click', function () {
      if (!S.selectedObj) { toast('Select an object first'); return; }
      deleteObject(S.selectedObj);
    });
    $$('[data-object-transform]').forEach(function (b) {
      b.onclick = function () { transformSelectedObject(b.dataset.objectTransform); };
    });

    // layers
    on('layer-add', 'click', addLayer);
    on('layer-dup', 'click', duplicateLayer);
    on('layer-del', 'click', deleteLayer);
    on('layer-up', 'click', function () { moveLayer(1); });
    on('layer-down', 'click', function () { moveLayer(-1); });
    on('layer-merge', 'click', mergeDown);
    on('layer-clear', 'click', clearLayer);
    on('layer-opacity', 'input', function () {
      var l = activeLayer();
      if (!l) return;
      l.opacity = +this.value / 100;
      byId('layer-opacity-val').textContent = this.value;
      render();
    });
    on('layer-opacity', 'change', function () { pushHistory(); renderLayers(); });
    on('layer-blend', 'change', function () {
      var l = activeLayer();
      if (!l) return;
      l.blendMode = safeBlendMode(this.value);
      pushHistory(); render(); renderLayers();
      toast('Layer blend: ' + this.options[this.selectedIndex].text);
    });

    // text styling
    /* Every one of these used to change only the next text object: with a text
       object selected the button lit up and the artwork did not change. */
    on('text-bold', 'click', function () {
      S.text.bold = !S.text.bold; setToggle(this, S.text.bold);
      if (updateSelectedText()) pushHistory();
    });
    on('text-italic', 'click', function () {
      S.text.italic = !S.text.italic; setToggle(this, S.text.italic);
      if (updateSelectedText()) pushHistory();
    });
    on('text-fill', 'click', function () {
      S.text.gradient = !S.text.gradient;
      setToggle(this, S.text.gradient);
      byId('grad-row').hidden = !S.text.gradient;
      if (updateSelectedText()) pushHistory();
    });
    on('text-reflection', 'click', function () {
      S.text.reflection = !S.text.reflection; setToggle(this, S.text.reflection);
      if (updateSelectedText()) pushHistory();
    });
    on('text-emboss', 'click', function () {
      S.text.emboss = !S.text.emboss; setToggle(this, S.text.emboss);
      if (updateSelectedText()) pushHistory();
    });
    on('text-add', 'click', addText);
    ['text-size', 'text-stroke', 'text-shadow', 'text-curve', 'text-depth', 'text-stroke-color',
     'text-shadow-color', 'text-depth-color', 'text-grad2', 'text-letter-spacing', 'text-line-height'].forEach(function (id) {
      var el = byId(id);
      if (!el) return;
      el.addEventListener('change', function () { if (updateSelectedText()) pushHistory(); });
    });
    $$('[data-style]').forEach(function (b) {
      b.onclick = function () { applyStylePreset(b.dataset.style); renderStyleThumbs(); };
    });
    renderStyleThumbs();

    [['text-size', 'text-size-val'], ['text-stroke', 'text-stroke-val'], ['text-shadow', 'text-shadow-val'],
     ['text-curve', 'text-curve-val'], ['text-depth', 'text-depth-val'], ['text-letter-spacing', 'text-letter-spacing-val'],
     ['text-line-height', 'text-line-height-val'], ['sticker-size', 'sticker-size-val'],
     ['fx-levels', 'fx-levels-val'], ['fx-blur', 'fx-blur-val'], ['fx-noise', 'fx-noise-val'],
     ['outline-width', 'outline-width-val'], ['shadow-dx', 'shadow-dx-val'], ['shadow-dy', 'shadow-dy-val'],
     ['bg-tolerance', 'bg-tolerance-val'], ['td-depth', 'td-depth-val'], ['td-angle', 'td-angle-val'],
     ['td-rotate-y', 'td-rotate-y-val'], ['td-tilt-x', 'td-tilt-x-val'], ['td-extrude', 'td-extrude-val'],
     ['td-img-angle', 'td-img-angle-val'], ['px-block', 'px-block-val']].forEach(function (pair) {
      var el = byId(pair[0]);
      if (!el) return;
      el.addEventListener('input', function () { byId(pair[1]).textContent = el.value; });
    });
    on('text-stroke', 'input', function () { S.text.stroke = +this.value; });
    on('text-shadow', 'input', function () { S.text.shadow = +this.value; });
    on('text-curve', 'input', function () { S.text.curve = +this.value; });
    on('text-depth', 'input', function () { S.text.depth = +this.value; });
    on('text-letter-spacing', 'input', function () { S.text.letterSpacing = +this.value; });
    on('text-line-height', 'input', function () { S.text.lineHeight = (+this.value || 125) / 100; byId('text-line-height-val').textContent = this.value + '%'; });
    on('text-align', 'change', function () { S.text.align = this.value; if (updateSelectedText()) pushHistory(); });
    on('text-stroke-color', 'input', function () { S.text.strokeColor = this.value; });
    on('text-shadow-color', 'input', function () { S.text.shadowColor = this.value; });
    on('text-depth-color', 'input', function () { S.text.depthColor = this.value; });

    // adjust sliders
    ['fx-brightness', 'fx-contrast', 'fx-saturation', 'fx-hue'].forEach(function (id) {
      var el = byId(id);
      if (!el) return;
      el.addEventListener('input', function () {
        byId(id + '-val').textContent = el.value;
        applyAdjust(true);
      });
      el.addEventListener('change', function () { applyAdjust(false); S.fxBase = null; });
    });
    on('fx-apply', 'click', function () {
      if (S.fxBase) { pushHistory(); S.fxBase = null; toast('Adjustments applied'); }
      else toast('Move a slider first');
    });
    on('fx-reset', 'click', function () { resetAdjust(); });

    $$('[data-fx]').forEach(function (b) { b.onclick = function () { runEffect(b.dataset.fx); }; });
    on('do-quantize', 'click', function () { applyPaletteToLayer('quantize'); });
    on('do-dither-fs', 'click', function () { applyPaletteToLayer('fs'); });
    on('do-dither-bayer', 'click', function () { applyPaletteToLayer('bayer'); });
    on('bg-remove-colour', 'click', function () { removeBackground(false); });
    on('bg-remove-white', 'click', function () { removeBackground(true); });

    // start screen
    /* The start screen covers the editor, so the editor must leave the
       accessibility tree with it: a screen reader was reading both screens at
       once, tabs and sliders included. */
    function hideStart() {
      var st = byId('start');
      if (st) st.hidden = true;
      var appRoot = byId('app');
      if (appRoot) { appRoot.removeAttribute('aria-hidden'); appRoot.removeAttribute('inert'); }
    }
    on('start-design', 'click', function () { hideStart(); S.crisp = false; byId('q-crisp').classList.remove('on'); newDocDialog(); });
    on('start-photo', 'click', function () { hideStart(); S.crisp = false; byId('q-crisp').classList.remove('on'); S.importMode = 'photo'; byId('file-import').click(); });
    on('start-pixel', 'click', function () { hideStart(); S.importMode = 'pixel'; byId('file-import').click(); });
    on('start-open', 'click', function () { hideStart(); byId('file-open').click(); });
    on('start-skip', 'click', function () {
      hideStart();
      readAutosave(function (raw) {
        if (!raw) { toast('No previous project yet — start with Create a design'); return; }
        try { loadProject(JSON.parse(raw)); } catch (err) { toast('Autosave is unreadable'); }
      });
    });

    // inline text editor
    on('text-overlay-ok', 'click', function () { closeTextOverlay(true); });
    on('text-overlay-cancel', 'click', function () { closeTextOverlay(false); });
    on('text-overlay-input', 'input', function () {
      byId('text-content').value = this.value;
    });
    on('text-overlay-input', 'keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); closeTextOverlay(true); }
      if (e.key === 'Escape') { e.preventDefault(); closeTextOverlay(false); }
    });

    // fonts: own font upload + availability check
    on('font-upload-btn', 'click', function () { byId('font-upload').click(); });
    on('font-upload', 'change', function (e) {
      var file = e.target.files[0];
      if (!file) return;
      var name = (file.name || 'Custom').replace(/\.[^.]+$/, '').replace(/[^\w ]+/g, '');
      var reader = new FileReader();
      reader.onload = function () {
        var face = new FontFace('PS-' + name, reader.result);
        face.load().then(function (loaded) {
          document.fonts.add(loaded);
          FONTS.unshift({ name: name, css: "'PS-" + name + "', sans-serif", own: true });
          S.text.font = "'PS-" + name + "', sans-serif";
          renderFontList();
          toast('Font added: ' + name);
        }).catch(function () { toast('That font file could not be read'); });
      };
      reader.readAsArrayBuffer(file);
      e.target.value = '';
    });

    // photo
    on('px-make', 'click', function () { pixelize(false); });
    on('px-dither', 'click', function () { pixelize(true); });
    $$('[data-scale]').forEach(function (b) {
      b.onclick = function () { scaleImage(parseFloat(b.dataset.scale)); };
    });
    on('photo-crop', 'click', cropToSelection);
    on('bg-auto', 'click', autoRemoveBg);
    on('bg-ai', 'click', function () { aiRemoveBackground(); });
    on('bg-white2', 'click', function () { removeBackground(true); });
    on('photo-palette', 'click', extractPalette);

    // stickers
    on('sticker-place', 'click', function () { placeSticker(true); });
    on('sticker-clear', 'click', function () { S.textAnchor = null; toast('Anchor cleared — stickers go to the centre'); });

    // 3D
    $$('#mode-3d .seg').forEach(function (b) { b.onclick = function () { set3DMode(b.dataset.mode); }; });
    on('td-shade', 'click', function () { setToggle(this, !this.classList.contains('on')); });
    on('td-add', 'click', add3DText);
    on('td-apply', 'click', apply3DImage);
    on('td-reset', 'click', function () {
      [['td-rotate-y', 0], ['td-tilt-x', 0], ['td-extrude', 0], ['td-img-angle', 225]].forEach(function (p) {
        byId(p[0]).value = p[1];
        byId(p[0] + '-val').textContent = p[1];
      });
    });
    $$('[data-3d]').forEach(function (b) {
      b.onclick = function () {
        var preset = b.dataset['3d'];
        var depth = preset === 'deep' ? 14 : (preset === 'iso' ? 10 : 6);
        var angle = preset === 'deep' ? 235 : (preset === 'iso' ? 205 : 225);
        byId('td-depth').value = depth;
        byId('td-depth-val').textContent = depth;
        byId('td-angle').value = angle;
        byId('td-angle-val').textContent = angle;
        toast('Preset: ' + preset);
      };
    });

    on('file-import', 'change', function (e) {
      var f = e.target.files[0];
      if (f) importImage(f);
      /* Cancelling the picker must not leave a mode armed: the next import from
         the menu would otherwise silently replace the whole document. */
      else S.importMode = null;
      e.target.value = '';
    });
    on('file-open', 'change', function (e) {
      var f = e.target.files[0];
      if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        try { loadProject(JSON.parse(fr.result)); } catch (err) { toast('That file is not a project'); }
      };
      fr.readAsText(f);
      e.target.value = '';
    });

    syncBrushUI();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', function (e) { if (e.code === 'Space') S.spaceDown = false; });
    function syncDeviceProfile() {
      var root = document.documentElement;
      var width = Math.max(1, Math.round(window.innerWidth || root.clientWidth || 1));
      var height = Math.max(1, Math.round(window.innerHeight || root.clientHeight || 1));
      var pointerQuery = window.matchMedia && window.matchMedia('(pointer: coarse)');
      var coarse = pointerQuery ? pointerQuery.matches : !!(navigator.maxTouchPoints > 0);
      var compact = window.matchMedia
        ? window.matchMedia('(max-width: 980px)').matches
        : width <= 980;
      root.dataset.inputMode = coarse ? 'coarse' : 'precise';
      root.dataset.layoutMode = compact ? 'compact' : 'desktop';
      root.dataset.deviceProfile = width <= 600 ? 'phone' : (compact ? 'tablet' : 'desktop');
      root.dataset.orientation = width > height ? 'landscape' : 'portrait';
      root.style.setProperty('--device-width', width + 'px');
      root.style.setProperty('--device-height', height + 'px');
      root.style.setProperty('--device-dpr', String(Math.max(1, Math.min(3, window.devicePixelRatio || 1))));
    }
    syncDeviceProfile();
    window.addEventListener('resize', function () { syncDeviceProfile(); syncViewport(); fitZoom(); });
    var pointerProfileQuery = window.matchMedia && window.matchMedia('(pointer: coarse)');
    if (pointerProfileQuery) {
      var refreshPointerProfile = function () { syncDeviceProfile(); fitZoom(); };
      if (typeof pointerProfileQuery.addEventListener === 'function') {
        pointerProfileQuery.addEventListener('change', refreshPointerProfile);
      } else if (typeof pointerProfileQuery.addListener === 'function') {
        pointerProfileQuery.addListener(refreshPointerProfile);
      }
    }
    if (typeof ResizeObserver !== 'undefined') {
      var resizeObserver = new ResizeObserver(function () { fitZoom(); });
      resizeObserver.observe(stageWrap);
    }

    /* On-screen keyboard: shrink the shell instead of letting it overflow. */
    function syncViewport() {
      var kb = 0;
      if (window.visualViewport) {
        kb = Math.max(0, window.innerHeight - window.visualViewport.height - window.visualViewport.offsetTop);
      }
      var root = document.documentElement;
      root.style.setProperty('--keyboard-inset', Math.round(kb) + 'px');
      root.dataset.keyboardOpen = kb > 120 ? 'true' : 'false';
    }
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', function () {
        syncDeviceProfile();
        syncViewport();
        fitZoom();
      });
      window.visualViewport.addEventListener('scroll', syncViewport);
    }
    window.addEventListener('orientationchange', function () {
      syncDeviceProfile();
      syncViewport();
      fitZoom();
    });
    syncViewport();
    on('sheet-grab', 'click', function () {
      var side = byId('side');
      side.classList.toggle('open');
      var handle = byId('sheet-grab');
      if (handle) handle.setAttribute('aria-expanded', side.classList.contains('open') ? 'true' : 'false');
      setTimeout(fitZoom, 260);
    });
  }

  function swapColours() {
    var t = S.color;
    S.color = S.color2;
    S.color2 = t;
    setColor(S.color);
    setColor(S.color2, true);
  }


  /* ------------------------------------------------------ designed templates */

  var TEMPLATE_LAYOUTS = [
    {
      id: 'poster', name: 'Poster', w: 1080, h: 1350, bg: '#0f172a', bg2: '#1e3a5f',
      texts: [
        { text: 'YOUR TITLE', size: 0.085, y: 0.36, color: '#ffffff', bold: true, depth: 8 },
        { text: 'A short subtitle that explains the idea', size: 0.032, y: 0.48, color: '#9fb3c8', bold: false }
      ]
    },
    {
      id: 'quote', name: 'Quote card', w: 1080, h: 1080, bg: '#111827', bg2: '#1f2937',
      texts: [
        { text: '“Make something small today.”', size: 0.05, y: 0.36, color: '#f8fafc', bold: true, curve: 0 },
        { text: '— your name', size: 0.028, y: 0.62, color: '#94a3b8', bold: false }
      ]
    },
    {
      id: 'meme', name: 'Meme', w: 800, h: 600, bg: '#ffffff',
      texts: [
        { text: 'TOP TEXT', size: 0.1, y: 0.03, color: '#000000', bold: true, stroke: 2, strokeColor: '#ffffff' },
        { text: 'BOTTOM TEXT', size: 0.1, y: 0.8, color: '#000000', bold: true, stroke: 2, strokeColor: '#ffffff' }
      ]
    },
    {
      id: 'sale', name: 'Sale banner', w: 1500, h: 500, bg: '#7c2d12', bg2: '#f97316',
      texts: [
        { text: 'BIG SALE', size: 0.3, y: 0.2, color: '#ffffff', bold: true, depth: 10 },
        { text: '50% OFF THIS WEEK', size: 0.09, y: 0.62, color: '#fff7ed', bold: false }
      ]
    },
    {
      id: 'thumb', name: 'YouTube thumbnail', w: 1280, h: 720, bg: '#0b1220', bg2: '#1e293b',
      texts: [
        { text: 'TITLE HERE', size: 0.15, y: 0.3, color: '#facc15', bold: true, stroke: 3, strokeColor: '#000000' },
        { text: 'episode 01', size: 0.055, y: 0.62, color: '#e2e8f0', bold: false }
      ]
    },
    {
      id: 'story', name: 'Story', w: 1080, h: 1920, bg: '#1e1b4b', bg2: '#4c1d95',
      texts: [
        { text: 'NEW DROP', size: 0.075, y: 0.34, color: '#ffffff', bold: true, depth: 12 },
        { text: 'swipe up', size: 0.032, y: 0.82, color: '#c4b5fd', bold: false }
      ]
    }
  ];

  /* Shrinks a text object until it fits the given width — templates must never overflow. */
  function fitTextObject(o, maxW) {
    for (var i = 0; i < 14; i++) {
      o._cache = null;
      textObjectCanvas(o);
      var b = o._bounds || { w: 0 };
      if (!b.w || b.w <= maxW) break;
      o.size = Math.max(6, Math.round(o.size * (maxW / b.w) * 0.97));
    }
    o._cache = null;
    textObjectCanvas(o);
  }

  /* Templates must still fit after a web font finishes loading. */
  function refitTemplateObjects() {
    var changed = false;
    S.objects.forEach(function (o) {
      if (!o.fitMax || o.type !== 'text') return;
      var before = o.size;
      fitTextObject(o, o.fitMax);
      if (o.size !== before) changed = true;
    });
    if (changed) { render(); renderObjects(); }
    return changed;
  }

  function templateById(id) {
    for (var i = 0; i < TEMPLATE_LAYOUTS.length; i++) if (TEMPLATE_LAYOUTS[i].id === id) return TEMPLATE_LAYOUTS[i];
    return null;
  }

  function applyTemplate(id) {
    var t = templateById(id);
    if (!t) return;
    newDoc(t.w, t.h);
    var base = S.layers[0];
    base.ctx.save();
    if (t.bg2) {
      var g = base.ctx.createLinearGradient(0, 0, t.w, t.h);
      g.addColorStop(0, t.bg);
      g.addColorStop(1, t.bg2);
      base.ctx.fillStyle = g;
    } else {
      base.ctx.fillStyle = t.bg;
    }
    base.ctx.fillRect(0, 0, t.w, t.h);
    base.ctx.restore();

    t.texts.forEach(function (tx) {
      var obj = ({
        id: newObjectId(), type: 'text', visible: true,
        text: tx.text,
        font: tx.font || "'Press Start 2P', monospace",
        size: Math.max(6, Math.round((tx.size || 0.06) * t.h)),
        bold: tx.bold !== false, italic: false,
        gradient: false, grad2: '#38bdf8',
        stroke: tx.stroke || 0, strokeColor: tx.strokeColor || '#000000',
        shadow: 0, shadowColor: '#000000',
        curve: tx.curve || 0, depth: tx.depth || 0, depthColor: '#2b2b3a', angle: 225,
        reflection: false, emboss: false,
        color: tx.color || '#ffffff',
        x: Math.round((tx.x == null ? 0.06 : tx.x) * t.w),
        y: Math.round(tx.y * t.h)
      });
      obj.fitMax = t.w * 0.88;
      S.objects.push(obj);
      fitTextObject(obj, obj.fitMax);
    });

    pushHistory(); fitZoom(); render(); renderObjects(); renderLayers(); updateStatus();
    openTab('text');
    setTimeout(function () { refitTemplateObjects(); pushHistory(); }, 350);
    toast(t.name + ' template ready — tap a text to edit it');
  }

  /* Picks a readable ink colour for a template swatch.
     Every card used to be white text with a dark shadow, which works on the
     five dark gradients and disappears on the one light template: the Meme card
     is #ffffff, so its label measured 1.00:1 against its own background. The
     template's own colour decides here instead. */
  function templateInk(el, t) {
    var bg = C.parseColor(t.bg) || [0, 0, 0, 255];
    var bg2 = t.bg2 ? (C.parseColor(t.bg2) || bg) : bg;
    /* average the two stops: a gradient's midpoint is where the label sits */
    var lum = C.luminance((bg[0] + bg2[0]) / 2, (bg[1] + bg2[1]) / 2, (bg[2] + bg2[2]) / 2);
    if (lum > 150) {
      el.style.setProperty('--tpl-ink', '#101319');
      el.style.setProperty('--tpl-ink-2', 'rgba(16, 19, 25, 0.78)');
      el.style.setProperty('--tpl-shadow', 'none');
    } else {
      el.style.setProperty('--tpl-ink', '#ffffff');
      el.style.setProperty('--tpl-ink-2', 'rgba(255, 255, 255, 0.78)');
      el.style.setProperty('--tpl-shadow', '0 1px 6px rgba(0, 0, 0, 0.6)');
    }
  }

  function renderTemplateRow() {
    var box = byId('template-row');
    if (!box) return;
    box.innerHTML = '';
    TEMPLATE_LAYOUTS.forEach(function (t) {
      var b = document.createElement('button');
      b.className = 'template-card';
      b.innerHTML = '<b>' + t.name + '</b><small>' + t.w + '×' + t.h + '</small>';
      b.style.background = 'linear-gradient(135deg, ' + t.bg + ', ' + (t.bg2 || t.bg) + ')';
      templateInk(b, t);
      b.onclick = function () {
        var st = byId('start');
        if (st) st.hidden = true;
        var appRoot = byId('app');
        if (appRoot) { appRoot.removeAttribute('aria-hidden'); appRoot.removeAttribute('inert'); }
        applyTemplate(t.id);
      };
      box.appendChild(b);
    });
  }

  function templatesDialog() {
    modal('Templates',
      '<div class="template-row" id="dlg-templates">' +
      TEMPLATE_LAYOUTS.map(function (t) {
        return '<button class="template-card" data-tpl="' + t.id + '" style="background:linear-gradient(135deg,' + t.bg + ',' + (t.bg2 || t.bg) + ')">' +
          '<b>' + t.name + '</b><small>' + t.w + '×' + t.h + '</small></button>';
      }).join('') +
      '</div><p class="hint">A template opens a fresh document with a background and editable text objects.</p>',
      function () {}, 'Close');
    $$('#dlg-templates .template-card').forEach(function (b) {
      var tpl = templateById(b.dataset.tpl);
      if (tpl) templateInk(b, tpl);
      b.onclick = function () {
        /* go through the dialog's own close: removing the overlay directly left
           its capture-phase Escape listener alive (so the next Escape was
           swallowed) and never put focus back on the button that opened it */
        var ov = b.closest('.overlay');
        var cancel = ov && ov.querySelector('[data-cancel]');
        if (cancel) cancel.click(); else if (ov) ov.remove();
        applyTemplate(b.dataset.tpl);
      };
    });
  }

  var TEMPLATES = [
    { label: 'Square 64', w: 64, h: 64 },
    { label: 'Sprite 32', w: 32, h: 32 },
    { label: 'Square 512', w: 512, h: 512 },
    { label: 'Instagram 1080', w: 1080, h: 1080 },
    { label: 'Story 1080×1920', w: 1080, h: 1920 },
    { label: 'YouTube 1280×720', w: 1280, h: 720 },
    { label: 'Banner 1500×500', w: 1500, h: 500 },
    { label: 'Meme 800×600', w: 800, h: 600 },
    { label: 'Poster 1080×1350', w: 1080, h: 1350 }
  ];

  function newDocDialog() {
    /* a fresh design is a design-sized canvas, not a 64×64 sprite */
    var dw = Math.max(1080, S.w), dh = Math.max(1080, S.h);
    modal('New document',
      '<div class="row"><label for="dlg-w">Width</label><input type="number" id="dlg-w" min="1" max="' + MAX_DOC_SIDE + '" value="' + dw + '"></div>' +
      '<div class="row"><label for="dlg-h">Height</label><input type="number" id="dlg-h" min="1" max="' + MAX_DOC_SIDE + '" value="' + dh + '"></div>' +
      '<div class="presets-row" id="dlg-presets">' +
      TEMPLATES.map(function (t, i) { return '<button class="btn" data-t="' + i + '">' + t.label + '</button>'; }).join('') +
      '</div><p class="hint">Pick a template for banners and social posts, or type your own size.</p>',
      function (ov) {
        var w = Math.max(1, Math.min(MAX_DOC_SIDE, +$('#dlg-w', ov).value || 64));
        var h = Math.max(1, Math.min(MAX_DOC_SIDE, +$('#dlg-h', ov).value || 64));
        newDoc(w, h);
        toast('New ' + w + '×' + h + ' document');
      }, 'Create');
    $$('#dlg-presets button').forEach(function (b) {
      b.onclick = function () {
        var t = TEMPLATES[+b.dataset.t];
        if (!t) return;
        $('#dlg-w').value = t.w;
        $('#dlg-h').value = t.h;
      };
    });
  }

  function canvasDialog() {
    modal('Canvas',
      '<div class="row"><label for="dlg-w">Width</label><input type="number" id="dlg-w" min="1" max="' + MAX_DOC_SIDE + '" value="' + S.w + '"></div>' +
      '<div class="row"><label for="dlg-h">Height</label><input type="number" id="dlg-h" min="1" max="' + MAX_DOC_SIDE + '" value="' + S.h + '"></div>' +
      '<div class="presets-row" id="dlg-presets">' +
      [16, 32, 48, 64, 128, 256, 512].map(function (v) { return '<button class="btn" data-p="' + v + '">' + v + '²</button>'; }).join('') +
      '</div>' +
      '<div class="grid2"><button class="btn" id="dlg-fliph">Flip H</button><button class="btn" id="dlg-flipv">Flip V</button>' +
      '<button class="btn" id="dlg-rot-cw">Rotate ⟳</button><button class="btn" id="dlg-rot-ccw">Rotate ⟲</button></div>' +
      '<p class="hint">Resize scales every layer with nearest-neighbour sampling.</p>',
      function (ov) {
        var w = Math.max(1, Math.min(MAX_DOC_SIDE, +$('#dlg-w', ov).value || S.w));
        var h = Math.max(1, Math.min(MAX_DOC_SIDE, +$('#dlg-h', ov).value || S.h));
        resizeDoc(w, h);
        toast('Canvas ' + S.w + '×' + S.h);
      }, 'Resize');
    $$('#dlg-presets button').forEach(function (b) {
      b.onclick = function () { $('#dlg-w').value = b.dataset.p; $('#dlg-h').value = b.dataset.p; };
    });
    $('#dlg-fliph').onclick = function () { transformDoc('flip-h'); };
    $('#dlg-flipv').onclick = function () { transformDoc('flip-v'); };
    $('#dlg-rot-cw').onclick = function () { transformDoc('rot-cw'); };
    $('#dlg-rot-ccw').onclick = function () { transformDoc('rot-ccw'); };
  }


  function xmlEscape(value) {
    return String(value == null ? '' : value).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  }

  function svgTransform(o, bounds) {
    if (!o.rotation && !o.flipX && !o.flipY) return '';
    var cx = bounds.x + bounds.w / 2, cy = bounds.y + bounds.h / 2;
    return ' transform="translate(' + cx + ' ' + cy + ') rotate(' + (o.rotation || 0) + ') scale(' +
      (o.flipX ? -1 : 1) + ' ' + (o.flipY ? -1 : 1) + ') translate(' + (-cx) + ' ' + (-cy) + ')"';
  }

  function exportSvg() {
    var defs = [];
    var body = [];
    var rasterModes = { normal: 'normal', multiply: 'multiply', screen: 'screen', overlay: 'overlay',
      darken: 'darken', lighten: 'lighten', difference: 'difference' };
    S.layers.forEach(function (l, i) {
      if (!layerVisible(l) || l.opacity <= 0) return;
      var source = l.canvas;
      if (l.mask && l.mask.enabled) {
        var masked = offscreen(S.w, S.h), mc = masked.getContext('2d');
        mc.drawImage(l.canvas, 0, 0);
        mc.globalCompositeOperation = 'destination-in';
        mc.drawImage(l.mask.canvas, 0, 0);
        source = masked;
      }
      var mode = safeBlendMode(l.blendMode);
      body.push('<image data-layer="' + i + '" data-name="' + xmlEscape(l.name) + '" x="0" y="0" width="' +
        S.w + '" height="' + S.h + '" opacity="' + l.opacity + '" style="mix-blend-mode:' +
        (rasterModes[mode] || 'normal') + '" href="' + source.toDataURL('image/png') + '"/>');
    });
    S.objects.forEach(function (o, i) {
      if (!o.visible) return;
      var b = objectBounds(o);
      var transform = svgTransform(o, b);
      if (o.type === 'shape') {
        var stroke = o.strokeColor || o.color || '#000000';
        var fill = o.filled ? (o.color || '#000000') : 'none';
        if (o.shape === 'rect') {
          body.push('<rect data-object="' + xmlEscape(o.id || i) + '" x="' + o.x + '" y="' + o.y +
            '" width="' + Math.max(0, o.w) + '" height="' + Math.max(0, o.h) + '" fill="' + fill +
            '" stroke="' + stroke + '" stroke-width="' + (o.strokeWidth || 1) + '"' + transform + '/>');
        } else if (o.shape === 'ellipse') {
          body.push('<ellipse data-object="' + xmlEscape(o.id || i) + '" cx="' + (o.x + o.w / 2) +
            '" cy="' + (o.y + o.h / 2) + '" rx="' + Math.abs(o.w / 2) + '" ry="' + Math.abs(o.h / 2) +
            '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (o.strokeWidth || 1) + '"' + transform + '/>');
        } else if (o.shape === 'line') {
          body.push('<line data-object="' + xmlEscape(o.id || i) + '" x1="' + o.x + '" y1="' + o.y +
            '" x2="' + (o.x + o.w) + '" y2="' + (o.y + o.h) + '" fill="none" stroke="' + stroke +
            '" stroke-width="' + (o.strokeWidth || 1) + '"' + transform + '/>');
        }
        return;
      }
      /* Curved, extruded and embossed text is rasterised as one image to retain
         the exact canvas appearance; plain/stroked/gradient text stays editable. */
      if (o.curve || o.depth || o.emboss || o.reflection) {
        var rendered = objectCanvas(o);
        if (rendered) body.push('<image data-object="' + xmlEscape(o.id || i) + '" x="0" y="0" width="' +
          S.w + '" height="' + S.h + '" href="' + rendered.toDataURL('image/png') + '"/>');
        return;
      }
      var fontFamily = xmlEscape(String(o.font || 'sans-serif').replace(/['"]/g, ''));
      var align = o.align === 'center' ? 'middle' : (o.align === 'right' ? 'end' : 'start');
      var anchorX = o.x + (o.align === 'center' ? b.w / 2 : (o.align === 'right' ? b.w : 0));
      var fill = xmlEscape(o.color || '#000000');
      if (o.gradient) {
        var gradientId = 'text-gradient-' + i;
        defs.push('<linearGradient id="' + gradientId + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' +
          fill + '"/><stop offset="1" stop-color="' + xmlEscape(o.grad2 || fill) + '"/></linearGradient>');
        fill = 'url(#' + gradientId + ')';
      }
      var lines = String(o.text || '').split('\n');
      var lineHeight = (o.size || 12) * (o.lineHeight || 1.25);
      var tspans = lines.map(function (line, lineIndex) {
        return '<tspan x="' + anchorX + '" dy="' + (lineIndex === 0 ? 0 : lineHeight) + '">' + xmlEscape(line) + '</tspan>';
      }).join('');
      var strokeAttrs = o.stroke > 0 ? ' stroke="' + xmlEscape(o.strokeColor || '#000000') +
        '" stroke-width="' + o.stroke + '" paint-order="stroke"' : '';
      var shadowFilter = '';
      if (o.shadow > 0) {
        var filterId = 'text-shadow-' + i;
        defs.push('<filter id="' + filterId + '" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="' +
          o.shadow + '" dy="' + o.shadow + '" stdDeviation="' + Math.max(1, o.shadow / 2) + '" flood-color="' +
          xmlEscape(o.shadowColor || '#000000') + '"/></filter>');
        shadowFilter = ' filter="url(#' + filterId + ')"';
      }
      body.push('<text data-object="' + xmlEscape(o.id || i) + '" x="' + anchorX + '" y="' + o.y +
        '" font-family="' + fontFamily + '" font-size="' + (o.size || 12) + '" font-weight="' +
        (o.bold ? '700' : '400') + '" font-style="' + (o.italic ? 'italic' : 'normal') +
        '" text-anchor="' + align + '" dominant-baseline="hanging" letter-spacing="' + (o.letterSpacing || 0) +
        '" fill="' + fill + '"' + strokeAttrs + shadowFilter + transform + '>' + tspans + '</text>');
    });
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' +
      S.w + '" height="' + S.h + '" viewBox="0 0 ' + S.w + ' ' + S.h + '"><title>PixbinduEdit design</title><defs>' +
      defs.join('') + '</defs>' + body.join('') + '</svg>';
    saveBlob(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), 'pixbinduedit-design.svg');
    toast('SVG exported — editable text and shapes are preserved');
  }

  /* The scale list depends on the format: WebP cannot store a side past 16,383
     px, so 16x of a 1500 px banner is a real choice for PNG and a crop for WebP.
     Rebuilt whenever the format changes. */
  function scaleOptions(format) {
    return [1, 2, 4, 8, 10, 16, 20].map(function (s) {
      var plan = C.fitExport(S.w, S.h, s, C.exportSideLimit(format));
      var label = s + '× (' + (S.w * s) + '×' + (S.h * s) + ')';
      /* An option this format cannot hold as asked is offered as disabled
         rather than silently producing a cropped, smaller or missing file.
         fitExport reports a clamped scale as ok, so test clamped too. */
      if (!plan.ok) return '<option value="' + s + '" disabled>' + label + ' — too large</option>';
      if (plan.clamped) return '<option value="' + s + '" disabled>' + label + ' — max ' + plan.scale + '×</option>';
      return '<option value="' + s + '"' + (s === 1 ? ' selected' : '') + '>' + label + '</option>';
    }).join('');
  }

  function exportDialog() {
    modal('Export image',
      '<div class="row"><label for="dlg-format">Format</label><select id="dlg-format">' +
      '<option value="image/png">PNG — keeps transparency</option>' +
      '<option value="image/jpeg">JPEG — smaller, no transparency</option>' +
      '<option value="image/webp">WebP — smallest, keeps transparency</option>' +
      '</select></div>' +
      '<div class="row"><label for="dlg-scale">Scale</label><select id="dlg-scale">' +
      scaleOptions('image/png') + '</select></div>' +
      '<div class="row"><label for="dlg-quality">Quality</label><input type="range" id="dlg-quality" min="40" max="100" value="92"><b id="dlg-quality-val">92</b></div>' +
      '<div class="row"><label for="dlg-name">Name</label><input type="text" id="dlg-name" value="pixbinduedit"></div>' +
      '<p class="hint">Nearest-neighbour scaling keeps pixels sharp. Quality applies to JPEG and WebP.</p>',
      function (ov) {
        var scale = +$('#dlg-scale', ov).value || 1;
        var format = $('#dlg-format', ov).value;
        var quality = (+$('#dlg-quality', ov).value || 92) / 100;
        var ext = format === 'image/jpeg' ? '.jpg' : (format === 'image/webp' ? '.webp' : '.png');
        /* A name made only of punctuation sanitises to nothing, which used to
           save a file called just ".png". Fall back to the default instead. */
        var name = ($('#dlg-name', ov).value || '').replace(/[^\w\-]+/g, '-').replace(/^-+|-+$/g, '') || 'pixbinduedit';
        exportImage(scale, name + ext, format, quality);
      }, 'Download');
    var q = byId('dlg-quality');
    if (q) q.addEventListener('input', function () { byId('dlg-quality-val').textContent = q.value; });
    var fmtSel = byId('dlg-format'), scaleSel = byId('dlg-scale');
    if (fmtSel && scaleSel) {
      fmtSel.addEventListener('change', function () {
        var keep = +scaleSel.value || 1;
        scaleSel.innerHTML = scaleOptions(fmtSel.value);
        var opts = Array.prototype.slice.call(scaleSel.options).filter(function (o) { return !o.disabled; });
        var pick = opts.filter(function (o) { return +o.value === keep; })[0] || opts[opts.length - 1];
        if (pick) scaleSel.value = pick.value;
      });
    }
  }

  /* ---------------------------------------------------------------- keyboard */

  var TOOL_KEYS = {
    b: 'brush', p: 'pencil', e: 'eraser', g: 'bucket', l: 'line',
    r: 'rect', o: 'ellipse', i: 'picker', m: 'select', t: 'text', h: 'hand', c: 'crop'
  };

  function onKeyDown(e) {
    var tag = (e.target.tagName || '').toLowerCase();
    var k = e.key.toLowerCase();

    /* Arrow keys inside the tab strip move between tabs (the WAI-ARIA tab
       pattern). The roving tabindex in openTab() puts only the selected tab in
       the Tab sequence, so without this the other seven were unreachable from
       the keyboard. */
    if ((e.target.classList && e.target.classList.contains('tab')) &&
        (k === 'arrowleft' || k === 'arrowright' || k === 'home' || k === 'end')) {
      var tabs = $$('#tabs .tab');
      var at = tabs.indexOf(e.target);
      if (at !== -1) {
        e.preventDefault();
        var next = k === 'home' ? 0
          : k === 'end' ? tabs.length - 1
          : (at + (k === 'arrowright' ? 1 : -1) + tabs.length) % tabs.length;
        var target = tabs[next];
        openTab(target.dataset.tab);
        target.focus();
      }
      return;
    }

    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    if (e.ctrlKey || e.metaKey) {
      if (k === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); return; }
      if (k === 'y') { e.preventDefault(); redo(); return; }
      if (k === 's') {
        e.preventDefault();
        saveBlob(new Blob([JSON.stringify(projectObject())], { type: 'application/json' }), 'pixbinduedit-project.json');
        return;
      }
      if (k === 'a') { e.preventDefault(); S.sel = { x: 0, y: 0, w: S.w, h: S.h }; render(); return; }
      return;
    }

    /* Space pans the canvas, but it is also how a keyboard user presses a
       button: cancelling keydown on a button removed every Space activation
       in the app (dialogs, toolbar, tab strip). */
    if (e.code === 'Space') {
      var onControl = e.target.closest &&
        e.target.closest('button, a[href], summary, [role="button"], [contenteditable="true"]');
      if (onControl) return;
      S.spaceDown = true; e.preventDefault(); return;
    }
    if (TOOL_KEYS[k]) {
      S.tool = TOOL_KEYS[k];
      $$('.tool[data-tool]').forEach(function (x) {
        var on = x.dataset.tool === S.tool;
        x.classList.toggle('active', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      updateBrushMeter();
      return;
    }
    if (k === 'x') { swapColours(); return; }
    if (k === 'n') { openTab('nirbhar'); return; }
    if (k === '[' || k === ']') {
      /* Shift steps by ten, the way a size class is usually jumped. */
      var brushDelta = (k === ']' ? 1 : -1) * (e.shiftKey ? 10 : 1);
      S.brush = Math.max(1, Math.min(128, S.brush + brushDelta));
      syncBrushUI();
      return;
    }
    if (k === '+' || k === '=') { setZoom(effZoom() + 1); return; }
    if (k === '-') { setZoom(effZoom() - 1); return; }
    if (k === '0') { fitZoom(); return; }
    if (k === 'arrowleft' || k === 'arrowright' || k === 'arrowup' || k === 'arrowdown') {
      var selected = selectedObject();
      if (selected) {
        e.preventDefault();
        var step = e.shiftKey ? 10 : 1;
        selected.x = (selected.x || 0) + (k === 'arrowleft' ? -step : (k === 'arrowright' ? step : 0));
        selected.y = (selected.y || 0) + (k === 'arrowup' ? -step : (k === 'arrowdown' ? step : 0));
        selected._cache = null; selected._bounds = null;
        /* Key auto-repeat fires this handler many times a second, and a full
           snapshot per repeat is a getImageData of every layer plus a stringify
           of the object list: the history was gone in a second. One entry per
           burst instead, written 400 ms after the last key. */
        clearTimeout(S.nudgeTimer);
        S.nudgeTimer = setTimeout(function () {
          S.nudgeTimer = null;
          pushHistory();
        }, 400);
        render(); renderObjects();
        return;
      }
    }
    if (k === 'escape') {
      /* a floating move has already erased its pixels from the layer, so
         dropping it without drawing them back punched a hole in the artwork */
      if (S.floating) {
        var fl = activeLayer();
        if (fl) { fl.ctx.drawImage(S.floating.canvas, S.floating.x, S.floating.y); pushHistory(); }
      }
      S.sel = null; S.floating = null; render(); return;
    }
    if (k === 'delete' || k === 'backspace') { e.preventDefault(); clearSelection(); return; }
  }

  /* -------------------------------------------------------------------- boot */

  function boot() {
    fillPaletteSelects();
    loadPalette('db16');
    bindUI();
    setColor('#1b1b1f');
    setColor('#ffffff', true);
    set3DMode('text');
    renderStickerGrid();
    renderTemplateRow();
    renderObjects();
    renderFontList();
    syncTextControls();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { markFontAvailability(); refitTemplateObjects(); });
    }
    setTimeout(markFontAvailability, 2500);
    /* a design-sized artboard: 64×64 upscaled to fill the screen is exactly the
       "everything looks like blocks" first impression we are fixing */
    newDoc(1024, 1024);
    S.ready = true;
    if (window.matchMedia('(min-width: 981px)').matches) openTab('text');
  }

  /* The Nirbhar engine returns plain {width,height,data} buffers; the canvas API
     only accepts a real ImageData, so convert once here. */
  function asImageData(img) {
    if (!img) return null;
    if (typeof ImageData !== 'undefined' && img instanceof ImageData) return img;
    return new ImageData(new Uint8ClampedArray(img.data), img.width, img.height);
  }

  /* Public hook for the Nirbhar toolkit (js/nirbhar-ui.js). It exposes only the
     few operations a tool needs — read the design, hand back a finished image —
     so the toolkit never reaches into editor internals. */
  window.PSApp = {
    get state() { return S; },
    toast: toast,
    saveBlob: saveBlob,
    openTab: openTab,
    pushHistory: pushHistory,
    render: render,
    renderLayers: renderLayers,
    /* the flattened design, including objects */
    designImageData: function () {
      composite();
      return compCtx.getImageData(0, 0, S.w, S.h);
    },
    /* only the layer you are painting on */
    layerImageData: function () {
      var l = activeLayer();
      if (!l) return null;
      return l.ctx.getImageData(0, 0, S.w, S.h);
    },
    activeLayerName: function () {
      var l = activeLayer();
      return l ? l.name : 'Layer';
    },
    addImageLayer: function (img, name) {
      if (!img) return null;
      if (img.width !== S.w || img.height !== S.h) {
        toast('That result is ' + img.width + '×' + img.height + ' — open it as a new document');
        return null;
      }
      var layer = mkLayer(name || 'Nirbhar');
      layer.ctx.putImageData(asImageData(img), 0, 0);
      S.layers.splice(S.active + 1, 0, layer);
      S.active++;
      pushHistory(); render(); renderLayers(); updateStatus();
      return layer;
    },
    replaceActiveLayer: function (img) {
      var l = activeLayer();
      if (!l) return null;
      if (img.width !== S.w || img.height !== S.h) { toast('Size mismatch — use a new document'); return null; }
      l.ctx.putImageData(asImageData(img), 0, 0);
      pushHistory(); render(); renderLayers();
      return l;
    },
    newDocumentFrom: function (img) {
      if (!img) return;
      newDoc(img.width, img.height);
      var layer = S.layers[0];
      layer.ctx.putImageData(asImageData(img), 0, 0);
      pushHistory(); fitZoom(); render(); renderLayers(); updateStatus();
    },
    objects: function () { return S.objects; },
    docSize: function () { return { w: S.w, h: S.h }; },
    usePalette: function (hexes) {
      if (!hexes || !hexes.length) return;
      S.palette = hexes.slice(0, 64);
      renderPalette();
    },
    setColour: function (hex) { setColor(hex); },
    /* opens the palette/colour tab so a picked colour is immediately usable */
    showColourTab: function () { openTab('colour'); }
  };

  /* Small read-only hook so the automated UI tests can inspect pixels. */
  window.PS = {
    get state() { return S; },
    composite: composite,
    activeLayer: activeLayer,
    render: render,
    buildTextCanvas: buildTextCanvas
  };

  /* Installable / offline: register the app-shell service worker where allowed.
   *
   * The rule the platform actually applies is "a secure context", not a list of
   * hostnames. The old check was `https:` or `localhost`, which silently skipped
   * 127.0.0.1 and [::1] — the two other names a local server answers on. Served
   * from 127.0.0.1 the page therefore never installed the offline shell: measured
   * in Chromium, navigator.serviceWorker.getRegistration() resolved to nothing,
   * while an explicit register() on the same page succeeded immediately.
   * isSecureContext is true for file:// too, so the protocol is still checked. */
  if ('serviceWorker' in navigator &&
      (location.protocol === 'https:' || (location.protocol === 'http:' && window.isSecureContext === true))) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        /* The worker takes over as soon as it installs (skipWaiting + claim), so
           an open tab can end up running yesterday's scripts against today's
           cache. Say so instead of letting that happen silently. */
        navigator.serviceWorker.addEventListener('controllerchange', function () {
          if (window.__psSwNoticed) return;
          window.__psSwNoticed = true;
          toast('A new version is ready — reload to use it');
        });
        if (reg && reg.update) reg.update();
      }).catch(function () { /* offline shell is optional */ });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

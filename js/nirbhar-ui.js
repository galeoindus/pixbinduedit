/* PixbinduEdit — Nirbhar toolkit UI.
 *
 * The panel, the tool dialogs and the multilingual manual. Every tool here
 * calls js/nirbhar.js, so nothing in this file talks to a network, a model or
 * a third-party service. If the engine or the editor hook is missing the whole
 * panel simply does not appear.
 */
(function () {
  'use strict';

  var N = window.PSNirbhar;
  if (!N) { console.warn('pixbinduedit: Nirbhar engine missing'); return; }

  var I18N = window.PSNirbharI18N || { order: ['en'], names: { en: 'English' }, langs: { en: {} } };
  var LANG_KEY = 'pixbinduedit.nirbhar.lang';

  /* ------------------------------------------------------------ i18n loader
   * The bundle is ten languages and their manuals, about 440 KB, and most of
   * it is manual prose. It used to be a plain <script> in index.html, so every
   * visitor downloaded all of it before drawing a pixel while almost nobody
   * opens the manual. It is now fetched on first use — the panel, a tool
   * dialog, the manual, or a language switch. Until it lands, the English
   * names in TOOLS are what the panel shows, so nothing waits on it. The file
   * stays in the service-worker shell, so this works offline too.
   */
  var i18nPromise = null;

  function adoptI18n() {
    if (!window.PSNirbharI18N) return false;
    I18N = window.PSNirbharI18N;
    lang = currentLang();
    buildHub();
    return true;
  }

  function loadI18n() {
    if (window.PSNirbharI18N) return Promise.resolve(true);
    if (i18nPromise) return i18nPromise;
    i18nPromise = new Promise(function (resolve) {
      var el = document.createElement('script');
      el.src = 'js/nirbhar-i18n.js';
      el.async = true;
      el.onload = function () { resolve(adoptI18n()); };
      /* A missing bundle is not worth blocking on: the English strings are in
         this file and in the engine, so the toolkit still works. */
      el.onerror = function () { i18nPromise = null; resolve(false); };
      document.head.appendChild(el);
    });
    return i18nPromise;
  }

  function app() { return window.PSApp || null; }
  function byId(id) { return document.getElementById(id); }

  /* ---------------------------------------------------------------- worker
   * Background removal, enhancement, upscaling, tone and tiling are pure maths,
   * so they run in a worker on a big canvas and the editor never freezes. Any
   * failure falls back to the same call on the main thread.
   */
  var worker = null;
  var workerSeq = 0;
  var workerPending = {};

  function ensureWorker() {
    if (worker !== null) return worker;
    try {
      worker = new Worker('js/nirbhar-worker.js');
      worker.onmessage = function (e) {
        var d = e.data || {};
        var pending = workerPending[d.id];
        if (!pending) return;
        delete workerPending[d.id];
        if (d.error) { pending.reject(new Error(d.error)); return; }
        pending.resolve({
          img: { width: d.width, height: d.height, data: new Uint8ClampedArray(d.buffer) },
          note: d.note
        });
      };
      worker.onerror = function () {
        Object.keys(workerPending).forEach(function (k) {
          workerPending[k].reject(new Error('worker failed'));
          delete workerPending[k];
        });
        worker = false;                     /* stay on the main thread from now on */
      };
    } catch (err) {
      worker = false;
    }
    return worker;
  }

  function runInWorker(op, img, args) {
    var w = ensureWorker();
    if (!w) return Promise.reject(new Error('no worker'));
    return new Promise(function (resolve, reject) {
      var id = ++workerSeq;
      workerPending[id] = { resolve: resolve, reject: reject };
      var copy = new Uint8ClampedArray(img.data);   /* the buffer is transferred */
      w.postMessage({ id: id, op: op, img: { width: img.width, height: img.height, data: copy.buffer }, args: args },
        [copy.buffer]);
      setTimeout(function () {
        if (workerPending[id]) {
          delete workerPending[id];
          reject(new Error('worker timeout'));
        }
      }, 60000);
    });
  }

  /* Runs a tool at full resolution, off the main thread when it can be. */
  function runFull(tool, img, values) {
    if (tool.workerArgs && img.width * img.height > 400000) {
      var spec = tool.workerArgs(values, 1);
      if (spec) {
        return runInWorker(spec.op, img, spec.args).catch(function () {
          return tool.run(img, values, 1);
        });
      }
    }
    return tool.run(img, values, 1);
  }

  /* ---------------------------------------------------------------- language */

  function currentLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved && I18N.langs[saved]) return saved;
    } catch (e) { /* private mode */ }
    var nav = (navigator.language || 'en').slice(0, 2);
    return I18N.langs[nav] ? nav : 'en';
  }

  var lang = currentLang();

  function setLang(code) {
    if (!I18N.langs[code]) code = 'en';
    lang = code;
    try { localStorage.setItem(LANG_KEY, code); } catch (e) { /* ignore */ }
  }

  /* T('ui.manual') → the string for the current language, English as fallback */
  function T(path, fallback) {
    var cur = (I18N.langs[lang] || {});
    var en = (I18N.langs.en || {});
    var get = function (obj) {
      var parts = path.split('.');
      var v = obj;
      for (var i = 0; i < parts.length; i++) {
        if (!v) return null;
        v = v[parts[i]];
      }
      return typeof v === 'string' ? v : null;
    };
    return get(cur) || get(en) || fallback || path;
  }

  function toolText(id, field, fallback) {
    return T('tools.' + id + '.' + field, fallback);
  }

  /* ------------------------------------------------------------ image bridge */

  function toCanvas(img) {
    var cv = document.createElement('canvas');
    cv.width = img.width; cv.height = img.height;
    /* the engine returns plain buffers; putImageData only accepts a real
       ImageData, so wrap the bytes rather than passing the object through */
    var data = new ImageData(new Uint8ClampedArray(img.data), img.width, img.height);
    cv.getContext('2d').putImageData(data, 0, 0);
    return cv;
  }

  function toImageData(cv) {
    return cv.getContext('2d').getImageData(0, 0, cv.width, cv.height);
  }

  function sourceData(which) {
    var a = app();
    if (!a) return null;
    if (which === 'layer') return a.layerImageData() || a.designImageData();
    return a.designImageData();
  }

  function thumb(img, maxSide) {
    var scale = Math.min(1, (maxSide || 420) / Math.max(img.width, img.height));
    if (scale >= 1) return img;
    return N.resize(img, Math.max(1, Math.round(img.width * scale)), Math.max(1, Math.round(img.height * scale)), 'bilinear');
  }

  function blobBytes(blob) {
    if (!blob) return Promise.resolve(new Uint8Array(0));
    if (blob.arrayBuffer) return blob.arrayBuffer().then(function (b) { return new Uint8Array(b); });
    return new Promise(function (resolve) {
      var fr = new FileReader();
      fr.onload = function () { resolve(new Uint8Array(fr.result)); };
      fr.readAsArrayBuffer(blob);
    });
  }

  function canvasToJpeg(img, quality) {
    return new Promise(function (resolve) {
      var cv = toCanvas(img);
      if (cv.toBlob) {
        cv.toBlob(function (b) {
          blobBytes(b).then(function (bytes) { resolve(bytes); });
        }, 'image/jpeg', quality == null ? 0.92 : quality);
      } else {
        var url = cv.toDataURL('image/jpeg', quality == null ? 0.92 : quality);
        var raw = atob(url.split(',')[1]);
        var bytes = new Uint8Array(raw.length);
        for (var i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
        resolve(bytes);
      }
    });
  }

  function canvasToPng(img) {
    return new Promise(function (resolve) {
      var cv = toCanvas(img);
      cv.toBlob(function (b) { blobBytes(b).then(resolve); }, 'image/png');
    });
  }

  function download(blob, name) {
    var a = app();
    if (a) { a.saveBlob(blob, name); return; }
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url; link.download = name;
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  /* Draws text into an image buffer — used by the watermark tool, because text
     rendering belongs to the browser, not to the maths module. */
  function textStamp(text, opts) {
    opts = opts || {};
    var size = Math.max(8, opts.size || 48);
    var cv = document.createElement('canvas');
    var ctx = cv.getContext('2d');
    var font = (opts.bold === false ? '' : '700 ') + size + 'px ' + (opts.font || 'system-ui, sans-serif');
    ctx.font = font;
    var lines = String(text || 'Nirbhar').split('\n');
    var widest = 0;
    lines.forEach(function (l) { widest = Math.max(widest, ctx.measureText(l).width); });
    cv.width = Math.ceil(widest + size);
    cv.height = Math.ceil(lines.length * size * 1.3 + size * 0.6);
    ctx = cv.getContext('2d');
    ctx.font = font;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = opts.color || '#ffffff';
    ctx.globalAlpha = 1;
    lines.forEach(function (l, i) {
      ctx.fillText(l, size * 0.5, size * 0.8 + i * size * 1.3);
    });
    return toImageData(cv);
  }

  /* --------------------------------------------------------------- tool list */

  /* The worker and the main thread must be given exactly the same arguments. */
  function cutArgs(v, scale) {
    var k = scale || 1;
    return {
      mode: v.mode, color: v.color, tolerance: v.tolerance,
      feather: Math.max(0, Math.round(v.feather * k)), despill: v.despill,
      refine: v.refine, minArea: v.minArea / 100, fillHoles: true,
      backdrop: backdropArgs(v, k)
    };
  }

  function backdropArgs(v, k) {
    if (v.bgMode === 'none' && !v.shadow) return null;
    return {
      mode: v.bgMode === 'none' ? 'none' : v.bgMode,
      color: v.bgColor, color2: v.bgColor2, vertical: true,
      shadow: v.shadow ? {
        blur: Math.max(1, Math.round(v.shadowBlur * k)),
        dy: Math.round(v.shadowY * k), dx: 0,
        opacity: v.shadowOpacity / 100
      } : null
    };
  }

  function clearArgs(v) {
    return {
      auto: v.auto, wb: v.wb, levels: v.levels, denoise: v.denoise,
      dehaze: v.dehaze, clarity: v.clarity, sharpen: v.sharpen
    };
  }

  function toneArgs(v, scale) {
    return {
      style: v.style, cell: Math.max(2, Math.round(v.cell * (scale || 1))), angle: v.angle,
      ink: v.ink, paper: v.paper, cvd: v.cvd
    };
  }

  var TOOLS = [
    {
      id: 'cut', icon: '✂', name: 'Nirbhar Cut', tag: 'Background remover',
      source: 'design',
      fields: [
        { k: 'mode', t: 'select', def: 'corners', label: 'Method', opts: [['corners', 'Auto — sample the corners'], ['white', 'Remove white'], ['color', 'Remove a colour']] },
        { k: 'color', t: 'color', def: '#ffffff', label: 'Colour to remove' },
        { k: 'tolerance', t: 'range', def: 26, min: 2, max: 90, step: 1, label: 'Tolerance' },
        { k: 'feather', t: 'range', def: 1, min: 0, max: 6, step: 1, label: 'Edge soften' },
        { k: 'despill', t: 'check', def: true, label: 'Clean colour fringes' },
        { k: 'refine', t: 'check', def: true, label: 'Remove specks, fill holes' },
        { k: 'minArea', t: 'range', def: 0.15, min: 0.02, max: 2, step: 0.02, label: 'Smallest kept piece %' },
        { k: 'bgMode', t: 'select', def: 'none', label: 'New background', opts: [['none', 'Keep it transparent'], ['color', 'Solid colour'], ['gradient', 'Gradient']] },
        { k: 'bgColor', t: 'color', def: '#ffffff', label: 'Background colour' },
        { k: 'bgColor2', t: 'color', def: '#dbeafe', label: 'Gradient end' },
        { k: 'shadow', t: 'check', def: false, label: 'Soft shadow' },
        { k: 'shadowBlur', t: 'range', def: 18, min: 2, max: 60, step: 2, label: 'Shadow softness' },
        { k: 'shadowY', t: 'range', def: 10, min: 0, max: 40, step: 1, label: 'Shadow offset' },
        { k: 'shadowOpacity', t: 'range', def: 45, min: 5, max: 100, step: 5, label: 'Shadow strength %' }
      ],
      workerArgs: function (v, scale) { return { op: 'cut', args: cutArgs(v, scale) }; },
      run: function (img, v, scale) {
        var out = N.cutout(img, {
          mode: v.mode, color: v.color, tolerance: v.tolerance,
          feather: Math.max(0, Math.round(v.feather * (scale || 1))), despill: v.despill
        });
        var res = out.img;
        if (v.refine) res = N.refineCut(res, { minArea: v.minArea / 100, fillHoles: true });
        var bd = backdropArgs(v, scale);
        if (bd) res = N.backdrop(res, bd);
        return { img: res, note: Math.round(out.removed * 100) + '% cleared · key ' + out.key +
          (bd ? ' · new background' : ' · transparent') };
      }
    },
    {
      id: 'clear', icon: '◐', name: 'Nirbhar Clear', tag: 'Photo quality',
      source: 'design',
      fields: [
        { k: 'auto', t: 'check', def: true, label: 'Automatic recipe' },
        { k: 'wb', t: 'check', def: true, label: 'White balance' },
        { k: 'levels', t: 'check', def: true, label: 'Auto levels' },
        { k: 'denoise', t: 'range', def: 0, min: 0, max: 100, step: 5, label: 'Denoise' },
        { k: 'dehaze', t: 'range', def: 0, min: 0, max: 100, step: 5, label: 'Dehaze' },
        { k: 'clarity', t: 'range', def: 25, min: 0, max: 100, step: 5, label: 'Clarity' },
        { k: 'sharpen', t: 'range', def: 45, min: 0, max: 200, step: 5, label: 'Sharpen' }
      ],
      workerArgs: function (v) { return { op: 'clear', args: clearArgs(v) }; },
      run: function (img, v) {
        if (v.auto) {
          var res = N.autoEnhance(img);
          return { img: res.img, note: 'Auto: levels ' + (res.recipe.levels ? 'on' : 'off') +
            ', sharpen ' + res.recipe.sharpen + '%, clarity ' + res.recipe.clarity + '%' };
        }
        return { img: N.enhance(img, {
          whiteBalance: v.wb, levels: v.levels, denoise: v.denoise,
          dehaze: v.dehaze, clarity: v.clarity, sharpen: v.sharpen
        }), note: 'Manual recipe' };
      }
    },
    {
      id: 'zoom', icon: '⤢', name: 'Nirbhar Zoom', tag: 'Upscaler',
      source: 'design', newDoc: true,
      fields: [
        { k: 'factor', t: 'select', def: '2', label: 'Scale', opts: [['2', '2×'], ['3', '3×'], ['4', '4×'], ['8', '8×']] },
        { k: 'kernel', t: 'select', def: 'lanczos3', label: 'Kernel', opts: [['lanczos3', 'Lanczos — photos'], ['bicubic', 'Bicubic — smooth'], ['bilinear', 'Bilinear — fast'], ['epx', 'EPX — pixel art edges'], ['eagle', 'Eagle — soft pixel art'], ['nearest', 'Nearest — hard pixels']] },
        { k: 'sharpen', t: 'range', def: 25, min: 0, max: 150, step: 5, label: 'Sharpen after' }
      ],
      workerArgs: function (v) {
        return { op: 'zoom', args: { factor: parseInt(v.factor, 10), kernel: v.kernel, sharpen: v.sharpen } };
      },
      run: function (img, v) {
        var big = N.upscale(img, parseInt(v.factor, 10), v.kernel);
        if (v.sharpen > 0) N.unsharp(big, v.sharpen, 1);
        return { img: big, note: img.width + '×' + img.height + ' → ' + big.width + '×' + big.height };
      }
    },
    {
      id: 'tone', icon: '◑', name: 'Nirbhar Tone', tag: 'Print & graphic looks',
      source: 'design',
      fields: [
        { k: 'style', t: 'select', def: 'halftone', label: 'Treatment', opts: [['halftone', 'Halftone dots'], ['duotone', 'Duotone'], ['gradmap', 'Gradient map'], ['sketch', 'Pencil sketch'], ['cvd', 'Colour-blindness check']] },
        { k: 'cell', t: 'range', def: 6, min: 2, max: 24, step: 1, label: 'Dot size' },
        { k: 'angle', t: 'range', def: 45, min: 0, max: 85, step: 5, label: 'Screen angle' },
        { k: 'ink', t: 'color', def: '#111111', label: 'Ink' },
        { k: 'paper', t: 'color', def: '#ffffff', label: 'Paper' },
        { k: 'cvd', t: 'select', def: 'deuteranopia', label: 'Vision type', opts: [['deuteranopia', 'Deuteranopia'], ['protanopia', 'Protanopia'], ['tritanopia', 'Tritanopia'], ['achromatopsia', 'No colour']] }
      ],
      workerArgs: function (v, scale) { return { op: 'tone', args: toneArgs(v, scale) }; },
      run: function (img, v, scale) {
        var cell = Math.max(2, Math.round(v.cell * (scale || 1)));
        if (v.style === 'halftone') return { img: N.halftone(img, { cell: cell, angle: v.angle, ink: v.ink, paper: v.paper, mono: true }), note: 'Halftone · ' + cell + ' px dots at ' + v.angle + '°' };
        if (v.style === 'duotone') return { img: N.duotone(img, v.ink, v.paper), note: 'Duotone · ' + v.ink + ' → ' + v.paper };
        if (v.style === 'gradmap') return { img: N.gradientMap(img, [{ t: 0, color: v.ink }, { t: 0.55, color: '#8a6fb0' }, { t: 1, color: v.paper }]), note: 'Gradient map · three stops' };
        if (v.style === 'sketch') return { img: N.sketch(img, { ink: v.ink, paper: v.paper, strength: 1.2 }), note: 'Pencil outline' };
        return { img: N.colorBlind(img, v.cvd), note: 'Simulated ' + v.cvd };
      }
    },
    {
      id: 'tile', icon: '▦', name: 'Nirbhar Tile', tag: 'Seamless texture',
      source: 'design',
      fields: [
        { k: 'band', t: 'range', def: 0, min: 0, max: 120, step: 2, label: 'Seam blend (0 = auto)' }
      ],
      workerArgs: function (v, scale) {
        return { op: 'tile', args: { band: v.band > 0 ? Math.round(v.band * (scale || 1)) : 0 } };
      },
      run: function (img, v, scale) {
        var band = v.band > 0 ? Math.max(1, Math.round(v.band * (scale || 1))) : null;
        return { img: N.makeSeamless(img, band), note: 'Tile it in any direction — the edges now match' };
      }
    },
    {
      id: 'pal', icon: '◈', name: 'Nirbhar Pal', tag: 'Palette studio',
      source: 'design', kind: 'palette',
      fields: [
        { k: 'count', t: 'range', def: 6, min: 2, max: 16, step: 1, label: 'Colours to extract' },
        { k: 'base', t: 'color', def: '#3366cc', label: 'Base colour' },
        { k: 'scheme', t: 'select', def: 'triad', label: 'Harmony', opts: [['triad', 'Triad'], ['complement', 'Complementary'], ['analogous', 'Analogous'], ['split', 'Split complement'], ['tetrad', 'Tetrad'], ['mono', 'Monochromatic']] }
      ],
      run: function (img, v) {
        var extracted = N.extractPalette(img, v.count);
        var set = N.harmony(v.base, v.scheme);
        return { palette: extracted, harmony: set, img: null };
      }
    },
    {
      id: 'paper', icon: '▤', name: 'Nirbhar Paper', tag: 'PDF maker',
      source: 'design', kind: 'file',
      fields: [
        { k: 'pageSize', t: 'select', def: 'a4', label: 'Page', opts: [['a4', 'A4'], ['a5', 'A5'], ['a3', 'A3'], ['letter', 'Letter'], ['legal', 'Legal'], ['square', 'Square'], ['story', 'Story / portrait']] },
        { k: 'landscape', t: 'check', def: false, label: 'Landscape' },
        { k: 'fit', t: 'select', def: 'fit', label: 'Image fit', opts: [['fit', 'Fit — whole design'], ['fill', 'Fill — crop edges']] },
        { k: 'margin', t: 'range', def: 24, min: 0, max: 120, step: 2, label: 'Margin (pt)' },
        { k: 'quality', t: 'range', def: 92, min: 50, max: 100, step: 2, label: 'JPEG quality' },
        { k: 'extra', t: 'file', def: '', label: 'Extra pages (images, optional)', multiple: true }
      ],
      run: function (img, v) {
        var pages = [];
        var jobs = [];
        var designJpeg = canvasToJpeg(img, v.quality / 100).then(function (bytes) {
          pages[0] = { jpeg: bytes, width: img.width, height: img.height };
        });
        jobs.push(designJpeg);
        return Promise.all(jobs).then(function () {
          return (v.extra && v.extra.length ? loadFiles(v.extra) : Promise.resolve([]));
        }).then(function (extras) {
          var chain = Promise.resolve();
          extras.forEach(function (im) {
            chain = chain.then(function () {
              return canvasToJpeg(im, v.quality / 100).then(function (bytes) {
                pages.push({ jpeg: bytes, width: im.width, height: im.height });
              });
            });
          });
          return chain.then(function () {
            var bytes = N.buildPdf(pages.filter(Boolean), {
              pageSize: v.pageSize, landscape: v.landscape, fit: v.fit, margin: v.margin
            });
            return {
              blob: new Blob([bytes], { type: 'application/pdf' }),
              filename: 'pixbinduedit.pdf',
              note: pages.length + ' page' + (pages.length === 1 ? '' : 's') + ' · ' + Math.round(bytes.length / 1024) + ' KB'
            };
          });
        });
      }
    },
    {
      id: 'sheet', icon: '❒', name: 'Nirbhar Sheet', tag: 'Icons & sprite sheets',
      source: 'design', kind: 'file',
      fields: [
        { k: 'mode', t: 'select', def: 'icons', label: 'What to build', opts: [['icons', 'App icon + .ico pack'], ['sprite', 'Sprite sheet from layers']] },
        { k: 'gap', t: 'range', def: 0, min: 0, max: 32, step: 1, label: 'Gap (sprite sheet)' },
        { k: 'zip', t: 'check', def: true, label: 'Pack icons into one .zip' }
      ],
      run: function (img, v) {
        if (v.mode === 'sprite') {
          var layers = (app().state.layers || []).filter(function (l) { return l.visible; });
          var tiles = layers.map(function (l) {
            /* img is the preview thumbnail; the layer canvas is full size, so
               reading img.width x img.height took the top-left corner of it */
            var data = l.ctx.getImageData(0, 0, l.canvas.width, l.canvas.height);
            return data;
          });
          if (!tiles.length) tiles = [img];
          var sheetImg = N.contactSheet(tiles, { cols: tiles.length, gap: v.gap, cellW: img.width, cellH: img.height });
          return canvasToPng(sheetImg).then(function (bytes) {
            return { blob: new Blob([bytes], { type: 'image/png' }), filename: 'sprite-sheet.png', note: tiles.length + ' frames' };
          });
        }
        var sizes = [16, 32, 48, 64, 128, 256];
        var ico = [];
        var pngFiles = [];
        var chain = Promise.resolve();
        sizes.forEach(function (s) {
          chain = chain.then(function () {
            var scaled = N.resize(img, s, s, 'bicubic');
            return canvasToPng(scaled).then(function (png) {
              ico.push({ png: png, width: s, height: s });
              pngFiles.push({ name: 'icon-' + s + '.png', data: png });
            });
          });
        });
        return chain.then(function () {
          var bytes = N.buildIco(ico);
          if (!v.zip) {
            return {
              blob: new Blob([bytes], { type: 'image/x-icon' }),
              filename: 'favicon.ico',
              note: '16–256 px inside one .ico'
            };
          }
          var pack = N.zip([{ name: 'favicon.ico', data: bytes }].concat(pngFiles));
          return {
            blob: new Blob([pack], { type: 'application/zip' }),
            filename: 'nirbhar-icons.zip',
            note: 'favicon.ico + 6 PNG sizes · ' + Math.round(pack.length / 1024) + ' KB'
          };
        });
      }
    },
    {
      id: 'vector', icon: '◇', name: 'Nirbhar Vector', tag: 'SVG export',
      source: 'design', kind: 'file',
      fields: [
        { k: 'base', t: 'check', def: true, label: 'Include the painted layers as a background image' },
        { k: 'bg', t: 'color', def: '#ffffff', label: 'Background colour' },
        { k: 'transparent', t: 'check', def: false, label: 'Transparent background' }
      ],
      run: function (img, v) {
        var a = app();
        var svg = N.objectsToSvg(a.objects(), {
          width: img.width, height: img.height,
          background: v.transparent ? null : v.bg,
          baseImage: v.base ? toCanvas(img).toDataURL('image/png') : null
        });
        var blob = new Blob([svg], { type: 'image/svg+xml' });
        return {
          blob: blob,
          filename: 'design.svg',
          note: (a.objects().length) + ' editable objects · ' + Math.round(blob.size / 1024) + ' KB'
        };
      }
    },
    {
      id: 'art', icon: '✦', name: 'Nirbhar Art', tag: 'Generative art',
      source: 'design', newDoc: true, replaceOk: true,
      fields: [
        { k: 'prompt', t: 'text', def: 'sunset over a Goan beach', label: 'Describe the picture' },
        { k: 'style', t: 'select', def: 'mesh', label: 'Style', opts: [['mesh', 'Colour mesh'], ['waves', 'Waves'], ['geo', 'Bauhaus shapes'], ['rings', 'Rings'], ['grain', 'Grain gradient']] },
        { k: 'seed', t: 'range', def: 7, min: 0, max: 200, step: 1, label: 'Variation' },
        { k: 'posterize', t: 'range', def: 0, min: 0, max: 12, step: 2, label: 'Posterize (0 = off, 2 or more steps)' },
        { k: 'size', t: 'select', def: 'same', label: 'Size', opts: [['same', 'Same as document'], ['1024', '1024 × 1024'], ['1080x1080', '1080 × 1080'], ['1920x1080', '1920 × 1080']] }
      ],
      run: function (img, v) {
        var w = img.width, h = img.height;
        if (v.size !== 'same') {
          var p = v.size.split('x');
          w = parseInt(p[0], 10); h = parseInt(p[1] || p[0], 10);
        }
        var res = N.artFromPrompt(v.prompt, {
          width: w, height: h, style: v.style,
          seed: N.hashString(v.prompt) + v.seed * 7919,
          posterize: v.posterize > 0 ? v.posterize : 0
        });
        return { img: res.img, note: 'Palette: ' + res.palette.join('  ') };
      }
    },
    {
      id: 'id', icon: '▣', name: 'Nirbhar ID', tag: 'Passport photo sheet',
      source: 'design', newDoc: true,
      fields: [
        { k: 'preset', t: 'select', def: 'in35x45', label: 'Photo size', opts: [['in35x45', 'India 35 × 45 mm'], ['us2x2', 'US 2 × 2 in'], ['eu35x45', 'EU 35 × 45 mm'], ['square', 'Square']] },
        { k: 'dpi', t: 'select', def: '300', label: 'Print DPI', opts: [['150', '150'], ['300', '300'], ['600', '600']] },
        { k: 'cols', t: 'range', def: 3, min: 1, max: 6, step: 1, label: 'Columns' },
        { k: 'rows', t: 'range', def: 3, min: 1, max: 6, step: 1, label: 'Rows' },
        { k: 'gap', t: 'range', def: 10, min: 0, max: 40, step: 1, label: 'Gap (px)' },
        { k: 'cx', t: 'range', def: 50, min: 0, max: 100, step: 1, label: 'Crop across %' },
        { k: 'cy', t: 'range', def: 42, min: 0, max: 100, step: 1, label: 'Crop down %' },
        { k: 'bg', t: 'color', def: '#ffffff', label: 'Sheet colour' }
      ],
      run: function (img, v) {
        var dpi = parseInt(v.dpi, 10) / 25.4;
        var wmm = 35, hmm = 45;
        if (v.preset === 'us2x2') { wmm = 50.8; hmm = 50.8; }
        else if (v.preset === 'square') { wmm = 40; hmm = 40; }
        var pw = Math.round(wmm * dpi), ph = Math.round(hmm * dpi);
        var out = N.idSheet(img, {
          photoW: pw, photoH: ph, cols: v.cols, rows: v.rows, gap: v.gap, bg: v.bg,
          cx: v.cx / 100, cy: v.cy / 100
        });
        return {
          img: out,
          note: v.cols * v.rows + ' photos · ' + pw + '×' + ph + ' px each at ' + v.dpi + ' DPI · crop ' +
            v.cx + '% across, ' + v.cy + '% down'
        };
      }
    },
    {
      id: 'collage', icon: '▥', name: 'Nirbhar Collage', tag: 'Photo grid',
      source: 'design', kind: 'image', newDoc: true, replaceOk: true,
      fields: [
        { k: 'files', t: 'file', def: '', label: 'Photos for the grid', multiple: true, required: true },
        { k: 'cols', t: 'range', def: 3, min: 1, max: 6, step: 1, label: 'Columns' },
        { k: 'cell', t: 'range', def: 320, min: 80, max: 1200, step: 20, label: 'Cell size (px)' },
        { k: 'gap', t: 'range', def: 12, min: 0, max: 80, step: 2, label: 'Gap (px)' },
        { k: 'mode', t: 'select', def: 'cover', label: 'Photo fit', opts: [['cover', 'Fill the cell'], ['contain', 'Whole photo']] },
        { k: 'bg', t: 'color', def: '#ffffff', label: 'Background' }
      ],
      run: function (img, v) {
        if (!v.files || !v.files.length) {
          return Promise.reject(new Error(T('ui.pickCollage', 'Add at least two photos to build a grid')));
        }
        return loadFiles(v.files).then(function (images) {
          if (!images.length) throw new Error(T('ui.pickCollage', 'Add at least two photos to build a grid'));
          var out = N.collage(images, {
            cols: v.cols, cellW: v.cell, cellH: v.cell, gap: v.gap, bg: v.bg, mode: v.mode
          });
          return { img: out, note: images.length + ' photos · ' + out.width + '×' + out.height };
        });
      }
    },
    {
      id: 'seal', icon: 'Ⓝ', name: 'Nirbhar Seal', tag: 'Watermark & stamp',
      source: 'design',
      fields: [
        { k: 'text', t: 'text', def: 'Nirbhar', label: 'Watermark text' },
        { k: 'size', t: 'range', def: 40, min: 10, max: 160, step: 2, label: 'Text size' },
        { k: 'angle', t: 'range', def: -30, min: -90, max: 90, step: 5, label: 'Angle' },
        { k: 'gapX', t: 'range', def: 220, min: 40, max: 600, step: 10, label: 'Spacing across' },
        { k: 'gapY', t: 'range', def: 220, min: 40, max: 600, step: 10, label: 'Spacing down' },
        { k: 'opacity', t: 'range', def: 22, min: 4, max: 100, step: 2, label: 'Opacity %' },
        { k: 'color', t: 'color', def: '#ffffff', label: 'Colour' }
      ],
      run: function (img, v, scale) {
        /* Every measurement here is in image pixels, so the preview (a ~460px
           thumbnail) has to scale them or the watermark it shows is 3-4x the
           size and spacing the export will use. */
        var k = scale || 1;
        var stamp = textStamp(v.text, { size: Math.max(8, Math.round(v.size * k)), color: v.color });
        var out = N.tileStamp(img, stamp, {
          gapX: Math.max(8, Math.round(v.gapX * k)), gapY: Math.max(8, Math.round(v.gapY * k)),
          angle: v.angle, opacity: v.opacity / 100
        });
        return { img: out, note: 'Watermark tiled across ' + img.width + '×' + img.height };
      }
    },
    {
      id: 'batch', icon: '⇉', name: 'Nirbhar Batch', tag: 'Convert & resize',
      source: 'design', kind: 'file',
      fields: [
        { k: 'files', t: 'file', def: '', label: 'Images to convert', multiple: true, required: true },
        { k: 'maxSide', t: 'range', def: 1600, min: 200, max: 4000, step: 100, label: 'Longest side (px)' },
        { k: 'format', t: 'select', def: 'image/jpeg', label: 'Format', opts: [['image/jpeg', 'JPEG'], ['image/png', 'PNG'], ['image/webp', 'WebP']] },
        { k: 'quality', t: 'range', def: 88, min: 40, max: 100, step: 2, label: 'Quality' },
        { k: 'zip', t: 'check', def: true, label: 'One .zip instead of many files' }
      ],
      run: function (img, v) {
        if (!v.files || !v.files.length) {
          return Promise.reject(new Error(T('ui.pickFiles', 'Choose at least one image first')));
        }
        return loadFiles(v.files).then(function (images) {
          var chain = Promise.resolve();
          var made = [];
          var ext = v.format.split('/')[1].replace('jpeg', 'jpg');
          images.forEach(function (im, i) {
            chain = chain.then(function () {
              var scale = Math.min(1, v.maxSide / Math.max(im.width, im.height));
              var out = scale < 1
                ? N.resize(im, Math.round(im.width * scale), Math.round(im.height * scale), 'lanczos3')
                : im;
              var cv = toCanvas(out);
              return new Promise(function (resolve) {
                cv.toBlob(function (blob) {
                  made.push({ blob: blob, name: 'nirbhar-' + (i + 1) + '.' + ext });
                  resolve();
                }, v.format, v.quality / 100);
              });
            });
          });
          return chain.then(function () {
            if (!made.length) throw new Error(T('ui.pickFiles', 'Choose at least one image first'));
            var total = made.reduce(function (n, f) { return n + (f.blob.size || 0); }, 0);
            /* the files are handed back here; Generate is what writes them out,
               so changing a slider never fires a burst of downloads */
            return {
              done: true,
              files: made,
              note: made.length + ' file' + (made.length === 1 ? '' : 's') + ' ready · ' + Math.round(total / 1024) + ' KB'
            };
          });
        });
      }
    },
    {
      id: 'pixel', icon: '▩', name: 'Nirbhar Pixel', tag: 'Photo to pixel art',
      source: 'design', newDoc: true,
      fields: [
        { k: 'block', t: 'range', def: 8, min: 2, max: 40, step: 1, label: 'Pixel block (px)' },
        { k: 'colors', t: 'range', def: 16, min: 2, max: 48, step: 1, label: 'Colours' },
        { k: 'dither', t: 'check', def: false, label: 'Dither the gradients' },
        { k: 'ditherStrength', t: 'range', def: 60, min: 0, max: 100, step: 5, label: 'Dither strength %' },
        { k: 'outline', t: 'check', def: false, label: 'Dark outline' },
        { k: 'outlineWidth', t: 'range', def: 1, min: 1, max: 4, step: 1, label: 'Outline width' },
        { k: 'outlineColor', t: 'color', def: '#12141a', label: 'Outline colour' }
      ],
      run: function (img, v, scale) {
        var k = scale || 1;
        var res = N.pixelate(img, {
          block: Math.max(1, Math.round(v.block * k)),
          colors: v.colors,
          dither: v.dither,
          ditherStrength: v.ditherStrength / 100,
          outline: v.outline,
          outlineWidth: Math.max(1, Math.round(v.outlineWidth * k)),
          outlineColor: v.outlineColor
        });
        return { img: res.img, palette: res.palette, note: res.note };
      }
    },
    {
      id: 'glow', icon: '✧', name: 'Nirbhar Glow', tag: 'Neon bloom',
      source: 'design',
      fields: [
        { k: 'radius', t: 'range', def: 8, min: 1, max: 40, step: 1, label: 'Glow radius (px)' },
        { k: 'strength', t: 'range', def: 70, min: 5, max: 100, step: 5, label: 'Strength %' },
        { k: 'threshold', t: 'range', def: 55, min: 10, max: 95, step: 5, label: 'Brightness threshold %' },
        { k: 'tint', t: 'check', def: false, label: 'Tint the glow' },
        { k: 'color', t: 'color', def: '#6ee7b7', label: 'Glow colour' }
      ],
      run: function (img, v, scale) {
        var k = scale || 1;
        return N.glow(img, {
          radius: Math.max(1, Math.round(v.radius * k)),
          strength: v.strength / 100,
          threshold: v.threshold / 100,
          color: v.tint ? v.color : null
        });
      }
    },
    {
      id: 'motion', icon: '▶', name: 'Nirbhar Motion', tag: 'Animated GIF',
      source: 'design', kind: 'file',
      fields: [
        { k: 'mode', t: 'select', def: 'layers', label: 'Frames from', opts: [['layers', 'Each visible layer'], ['grid', 'A grid on the canvas']] },
        { k: 'cols', t: 'range', def: 4, min: 1, max: 16, step: 1, label: 'Grid columns' },
        { k: 'rows', t: 'range', def: 1, min: 1, max: 16, step: 1, label: 'Grid rows' },
        { k: 'delay', t: 'range', def: 120, min: 20, max: 1000, step: 20, label: 'Frame delay (ms)' },
        { k: 'loop', t: 'check', def: true, label: 'Loop forever' },
        { k: 'transparent', t: 'check', def: true, label: 'Keep transparency' },
        { k: 'sheet', t: 'check', def: true, label: 'Also save a sprite sheet PNG' }
      ],
      run: function (img, v, scale) {
        var frames = v.mode === 'grid'
          ? N.sliceSheet(img, { cols: v.cols, rows: v.rows }).frames
          : layerFrames(img.width, img.height);
        if (!frames.length) return Promise.reject(new Error(T('ui.noFrames', 'No frames — add layers, or choose a grid')));
        /* the dialog previews on a thumbnail; only the Generate pass builds the file */
        if (scale && scale < 1) {
          return { img: frames[0], note: frames.length + ' ' + T('ui.frames', 'frames') + ' · ' + T('ui.previewFirst', 'preview of the first') };
        }
        var gif = N.encodeGif(frames, {
          delay: v.delay, loop: v.loop, transparent: v.transparent, colors: 64
        });
        var files = [{ blob: new Blob([gif.bytes], { type: 'image/gif' }), name: 'nirbhar-motion.gif' }];
        var chain = Promise.resolve();
        if (v.sheet) {
          var sheet = N.buildSpriteSheet(frames, { cols: Math.ceil(Math.sqrt(frames.length)) });
          chain = canvasToPng(sheet.img).then(function (bytes) {
            files.push({ blob: new Blob([bytes], { type: 'image/png' }), name: 'nirbhar-sheet.png' });
          });
        }
        return chain.then(function () {
          return {
            done: true, files: files,
            note: gif.note + ' · GIF' + (v.sheet ? ' + ' + T('ui.sheet', 'sprite sheet') : '')
          };
        });
      }
    },
    {
      id: 'grid', icon: '⧉', name: 'Nirbhar Grid', tag: 'Sprite sheet slicer',
      source: 'design', kind: 'file',
      fields: [
        { k: 'cols', t: 'range', def: 4, min: 1, max: 24, step: 1, label: 'Columns' },
        { k: 'rows', t: 'range', def: 1, min: 1, max: 24, step: 1, label: 'Rows' },
        { k: 'inset', t: 'range', def: 0, min: 0, max: 24, step: 1, label: 'Gap between frames (px)' },
        { k: 'count', t: 'range', def: 0, min: 0, max: 64, step: 1, label: 'Stop after N frames (0 = all)' }
      ],
      run: function (img, v, scale) {
        var s = N.sliceSheet(img, { cols: v.cols, rows: v.rows,
          inset: Math.max(0, Math.round(v.inset * (scale || 1))), count: v.count || 0 });
        if (!s.frames.length) return Promise.reject(new Error(s.note));
        if (scale && scale < 1) return { img: s.frames[0], note: s.note + ' · ' + T('ui.previewFirst', 'preview of the first') };
        return Promise.all(s.frames.map(function (f, i) {
          return canvasToPng(f).then(function (bytes) {
            return { name: 'frame-' + String(i + 1).padStart(2, '0') + '.png', data: bytes };
          });
        })).then(function (list) {
          var pack = N.zip(list);
          return {
            done: true,
            files: [{ blob: new Blob([pack], { type: 'application/zip' }), name: 'nirbhar-frames.zip' }],
            note: s.note + ' · zip'
          };
        });
      }
    },
    {
      id: 'frame', icon: '❏', name: 'Nirbhar Frame', tag: 'Border & matte',
      source: 'design', newDoc: true,
      fields: [
        { k: 'place', t: 'select', def: 'outside', label: 'Where the frame goes',
          opts: [['outside', 'Around the picture (adds a margin)'], ['inset', 'Inside the picture (keeps its size)']] },
        { k: 'width', t: 'range', def: 40, min: 0, max: 240, step: 2, label: 'Frame width (px)' },
        { k: 'color', t: 'color', def: '#ffffff', label: 'Frame colour' },
        { k: 'radius', t: 'range', def: 0, min: 0, max: 80, step: 1, label: 'Rounded corners' },
        { k: 'shadow', t: 'range', def: 0, min: 0, max: 60, step: 2, label: 'Drop shadow' },
        { k: 'hairline', t: 'check', def: false, label: 'Hairline inside the frame' },
        { k: 'hairColor', t: 'color', def: '#c8ccd4', label: 'Hairline colour' }
      ],
      run: function (img, v, scale) {
        var k = scale || 1;
        var opts = {
          width: Math.round(v.width * k),
          color: v.color,
          radius: Math.round(v.radius * k),
          shadow: Math.round(v.shadow * k),
          hairline: v.hairline,
          hairlineColor: v.hairColor
        };
        /* "Inside the picture" frames the selection when there is one, and an
           8% margin when there is not, so the tool always shows a result. */
        if (v.place === 'inset') {
          /* the band is the gap between the picture edge and the inset
             rectangle, so the width slider shrinks the rectangle instead of
             being ignored */
          var band = Math.max(0, Math.round(v.width * k));
          var sel = selectionRect(k);
          var base = sel || {
            x: Math.round(img.width * 0.08), y: Math.round(img.height * 0.08),
            w: Math.round(img.width * 0.84), h: Math.round(img.height * 0.84)
          };
          if (!sel) { base.x = band; base.y = band; base.w = img.width - band * 2; base.h = img.height - band * 2; }
          opts.width = 0;
          opts.inset = base.w > 2 && base.h > 2 ? base : null;
        }
        return N.frameImage(img, opts);
      }
    },
    {
      id: 'grain', icon: '⠿', name: 'Nirbhar Grain', tag: 'Film grain & vignette',
      source: 'design',
      fields: [
        { k: 'amount', t: 'range', def: 35, min: 0, max: 100, step: 5, label: 'Grain strength %' },
        { k: 'size', t: 'range', def: 1, min: 1, max: 6, step: 1, label: 'Grain size (px)' },
        { k: 'vignette', t: 'range', def: 0, min: 0, max: 100, step: 5, label: 'Vignette %' },
        { k: 'seed', t: 'range', def: 7, min: 0, max: 200, step: 1, label: 'Variation' },
        { k: 'onlySel', t: 'check', def: false, label: 'Only inside the selection' }
      ],
      run: function (img, v, scale) {
        var opts = {
          amount: v.amount, size: Math.max(1, Math.round(v.size * (scale || 1))),
          vignette: v.vignette, seed: v.seed
        };
        /* the selection limits the grain instead of the whole canvas */
        if (v.onlySel) {
          var area = selectionRect(scale || 1);
          if (area) opts.area = area;
        }
        return N.grain(img, opts);
      }
    }
  ];

  /* The editor's rectangular selection, scaled to the image a tool is given,
     or null when nothing is selected. Tools that can work inside a selection
     use this rather than reaching into the editor state themselves. */
  function selectionRect(scale) {
    var a = app();
    var sel = a && a.state && a.state.sel;
    if (!sel || !(sel.w > 0) || !(sel.h > 0)) return null;
    var k = scale || 1;
    return {
      x: Math.round(sel.x * k), y: Math.round(sel.y * k),
      w: Math.round(sel.w * k), h: Math.round(sel.h * k)
    };
  }

  /* Every visible layer becomes one animation frame, drawn at the size the
     caller asked for so the same code serves the thumbnail preview and the
     full-resolution export. */
  function layerFrames(targetW, targetH) {
    var a = app();
    var S = a && a.state;
    if (!S || !S.layers) return [];
    var out = [];
    S.layers.forEach(function (l) {
      if (!l.visible) return;
      var cv = document.createElement('canvas');
      cv.width = Math.max(1, targetW); cv.height = Math.max(1, targetH);
      var ctx = cv.getContext('2d');
      ctx.imageSmoothingEnabled = (targetW !== S.w);
      ctx.drawImage(l.canvas, 0, 0, cv.width, cv.height);
      out.push({ width: cv.width, height: cv.height, data: ctx.getImageData(0, 0, cv.width, cv.height).data });
    });
    return out;
  }

  /* Reads File objects into ImageData, in order. */
  function loadFiles(files) {
    var list = Array.prototype.slice.call(files || []);
    var out = [];
    var chain = Promise.resolve();
    list.forEach(function (file) {
      chain = chain.then(function () {
        return new Promise(function (resolve) {
          var url = URL.createObjectURL(file);
          var im = new Image();
          im.onload = function () {
            var cv = document.createElement('canvas');
            cv.width = im.naturalWidth || im.width;
            cv.height = im.naturalHeight || im.height;
            var ctx = cv.getContext('2d');
            ctx.drawImage(im, 0, 0);
            out.push(toImageData(cv));
            URL.revokeObjectURL(url);
            resolve();
          };
          im.onerror = function () { URL.revokeObjectURL(url); resolve(); };
          im.src = url;
        });
      });
    });
    return chain.then(function () { return out; });
  }

  /* -------------------------------------------------------------------- hub */

  function buildHub() {
    var host = byId('nirbhar-hub');
    if (!host) return;
    var html = '';
    html += '<div class="nb-head">';
    html += '<div class="nb-headline"><b>' + T('ui.title', 'Nirbhar tools') + '</b>';
    html += '<small>' + T('ui.subtitle', 'Offline tools — no upload, no account, no network') + '</small></div>';
    html += '<button class="nb-lang" id="nb-manual">' + T('ui.manual', 'Manual') + '</button>';
    html += '</div>';
    html += '<div class="nb-grid">';
    TOOLS.forEach(function (tool) {
      html += '<button class="nb-card" data-nb-tool="' + tool.id + '">' +
        '<i class="nb-ico">' + tool.icon + '</i>' +
        '<b>' + tool.name + '</b>' +
        '<small>' + toolText(tool.id, 'desc', tool.tag) + '</small>' +
        '</button>';
    });
    html += '</div>';
    html += '<p class="nb-foot">' + T('ui.footnote',
      'Every tool runs inside this page. Results are added as a new layer, so your original stays untouched.') + '</p>';
    host.innerHTML = html;

    host.querySelectorAll('[data-nb-tool]').forEach(function (btn) {
      btn.onclick = function () { openTool(btn.getAttribute('data-nb-tool')); };
    });
    var manualBtn = byId('nb-manual');
    if (manualBtn) manualBtn.onclick = openManual;
  }

  /* ----------------------------------------------------------------- fields */

  function renderFields(host, fields, values, onChange) {
    host.innerHTML = '';
    fields.forEach(function (f) {
      var row = document.createElement('label');
      row.className = 'nb-row';
      var label = document.createElement('span');
      label.className = 'nb-label';
      label.textContent = f.label;
      row.appendChild(label);

      if (f.t === 'range') {
        var input = document.createElement('input');
        input.type = 'range';
        input.min = f.min; input.max = f.max; input.step = f.step || 1;
        input.value = values[f.k];
        var out = document.createElement('b');
        out.textContent = values[f.k];
        input.oninput = function () {
          values[f.k] = parseFloat(input.value);
          out.textContent = input.value;
          onChange();
        };
        row.appendChild(input);
        row.appendChild(out);
      } else if (f.t === 'select') {
        var sel = document.createElement('select');
        f.opts.forEach(function (o) {
          var op = document.createElement('option');
          op.value = o[0]; op.textContent = o[1];
          if (String(values[f.k]) === String(o[0])) op.selected = true;
          sel.appendChild(op);
        });
        sel.onchange = function () { values[f.k] = sel.value; onChange(); };
        row.appendChild(sel);
      } else if (f.t === 'check') {
        var cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = !!values[f.k];
        cb.onchange = function () { values[f.k] = cb.checked; onChange(); };
        row.appendChild(cb);
      } else if (f.t === 'color') {
        var col = document.createElement('input');
        col.type = 'color';
        col.value = values[f.k];
        col.oninput = function () { values[f.k] = col.value; onChange(); };
        row.appendChild(col);
      } else if (f.t === 'text') {
        var tx = document.createElement('input');
        tx.type = 'text';
        tx.value = values[f.k];
        tx.oninput = function () { values[f.k] = tx.value; onChange(); };
        row.appendChild(tx);
      } else if (f.t === 'file') {
        var fl = document.createElement('input');
        fl.type = 'file';
        fl.accept = 'image/*';
        if (f.multiple) fl.multiple = true;
        fl.onchange = function () { values[f.k] = fl.files; onChange(); };
        row.appendChild(fl);
      }
      host.appendChild(row);
    });
  }

  /* ----------------------------------------------------------------- dialog */

  var activeOverlay = null;
  /* who opened the dialog, so focus can go back there; and the preview debounce,
     which has to die with the dialog that scheduled it */
  var dialogOpener = null;
  var dialogTimer = null;
  var nbDialogSeq = 0;

  function closeDialog() {
    /* a preview queued 180 ms ago would otherwise fire against markup that is
       gone, and throw on the first byId() it reads */
    clearTimeout(dialogTimer);
    dialogTimer = null;
    if (activeOverlay) { activeOverlay.remove(); activeOverlay = null; }
    document.removeEventListener('keydown', escKey, true);
    if (dialogOpener && dialogOpener.focus && document.contains(dialogOpener)) dialogOpener.focus();
    dialogOpener = null;
  }

  function escKey(e) {
    if (e.key === 'Escape') { e.stopPropagation(); closeDialog(); }
  }

  /* Both dialogs need the bundle for the tool descriptions and the manual, so
     they load it first; the click that opened them keeps the panel responsive
     because nothing else on the page waits for it. */
  function openTool(id) {
    /* Open now, translate later. Awaiting the 446 KB bundle made the first tool
       open take 4.5 s on a throttled phone; the tool names and field labels are
       English literals in this file, so the dialog is usable immediately and
       the next open picks up the chosen language. */
    loadI18n();
    return Promise.resolve(openToolNow(id));
  }

  function openToolNow(id) {
    var tool = null;
    TOOLS.forEach(function (t) { if (t.id === id) tool = t; });
    if (!tool) return;
    closeDialog();
    dialogOpener = document.activeElement;

    var values = {};
    tool.fields.forEach(function (f) { values[f.k] = f.def; });

    var overlay = document.createElement('div');
    overlay.className = 'overlay nb-overlay';
    var titleId = 'nb-title-' + (++nbDialogSeq);
    overlay.innerHTML =
      '<div class="modal nb-modal" role="dialog" aria-modal="true" aria-labelledby="' + titleId + '" lang="' + escHtml(lang) + '">' +
      '<h3 id="' + titleId + '"><i class="nb-ico">' + tool.icon + '</i> ' + tool.name +
      ' <small class="nb-tag">' + toolText(tool.id, 'tag', tool.tag) + '</small></h3>' +
      '<div class="content nb-body">' +
      '<div class="nb-stage"><div class="nb-canvas-wrap"><canvas id="nb-preview" width="320" height="320"></canvas></div>' +
      '<p class="nb-note" id="nb-note">' + toolText(tool.id, 'desc', '') + '</p></div>' +
      '<div class="nb-controls">' +
      '<div class="nb-source" id="nb-source-row">' +
      '<label class="nb-label" for="nb-source">' + T('ui.source', 'Source') + '</label>' +
      '<select id="nb-source"><option value="design">' + T('ui.design', 'Whole design') + '</option>' +
      '<option value="layer">' + T('ui.layer', 'Active layer') + '</option></select>' +
      '</div>' +
      '<div id="nb-fields"></div>' +
      '<div class="nb-swatches" id="nb-swatches"></div>' +
      '</div></div>' +
      '<div class="actions">' +
      '<button class="btn" data-close>' + T('ui.close', 'Close') + '</button>' +
      '<button class="btn" data-newdoc hidden>' + T('ui.newdoc', 'Open as new document') + '</button>' +
      '<button class="btn" data-download hidden>' + T('ui.download', 'Download') + '</button>' +
      '<button class="btn primary" data-apply>' + T('ui.apply', 'Add as new layer') + '</button>' +
      '</div></div>';
    document.body.appendChild(overlay);
    activeOverlay = overlay;
    document.addEventListener('keydown', escKey, true);
    overlay.addEventListener('mousedown', function (e) { if (e.target === overlay) closeDialog(); });
    /* the dialog announces itself and takes focus, the way the editor's own
       dialogs do; closeDialog() hands focus back to the opener */
    var firstField = overlay.querySelector('.nb-controls select, .nb-controls input, [data-apply]');
    if (firstField && firstField.focus) firstField.focus();

    var cv = byId('nb-preview');
    var note = byId('nb-note');
    var applyBtn = overlay.querySelector('[data-apply]');
    var downloadBtn = overlay.querySelector('[data-download]');
    var newdocBtn = overlay.querySelector('[data-newdoc]');
    var swatches = byId('nb-swatches');

    var lastResult = null;
    var lastFile = null;

    if (tool.kind === 'palette') { applyBtn.textContent = T('ui.usePalette', 'Use as palette'); }
    /* a tool that only produces a file has nothing to put on a layer */
    if (tool.kind === 'file') {
      /* these tools write a file rather than a layer, so the primary button
         becomes the button that actually does the work */
      applyBtn.hidden = false;
      applyBtn.textContent = T('ui.generate', 'Generate');
    }

    function drawPreview(img) {
      var ctx = cv.getContext('2d');
      var box = 320;
      var scale = Math.min(box / img.width, box / img.height, 4);
      cv.width = Math.max(1, Math.round(img.width * scale));
      cv.height = Math.max(1, Math.round(img.height * scale));
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.imageSmoothingEnabled = scale < 1;
      ctx.drawImage(toCanvas(img), 0, 0, cv.width, cv.height);
    }

    function refresh() {
      var src = sourceData(byId('nb-source').value);
      if (!src) { note.textContent = T('ui.noSource', 'Nothing to work with yet — draw something first'); return; }
      var small = thumb(src, 460);
      /* pixel-sized settings (dot size, feather, spacing) must shrink with the
         preview, or the preview lies about what the full-size result looks like */
      var scale = small.width / src.width;
      var result;
      try {
        result = tool.run(small, values, scale);
      } catch (err) {
        note.textContent = 'Error: ' + (err && err.message ? err.message : err);
        return;
      }
      Promise.resolve(result).then(function (res) {
        lastResult = res;
        if (res && res.img) {
          drawPreview(res.img);
          applyBtn.hidden = false;
          downloadBtn.hidden = true;
          newdocBtn.hidden = !tool.newDoc || (res.img.width === src.width && res.img.height === src.height);
        } else if (res && res.blob) {
          lastFile = res;
          cv.width = 320; cv.height = 180;
          var c2 = cv.getContext('2d');
          c2.clearRect(0, 0, 320, 180);
          c2.fillStyle = '#0f1116';
          c2.fillRect(0, 0, 320, 180);
          c2.fillStyle = '#6ee7b7';
          c2.font = '600 16px system-ui, sans-serif';
          c2.textAlign = 'center';
          c2.fillText(res.filename, 160, 90);
          applyBtn.hidden = tool.kind !== 'file';
          downloadBtn.hidden = false;
          newdocBtn.hidden = true;
        } else if (res && res.palette) {
          renderSwatches(res.palette, res.harmony);
          cv.width = 320; cv.height = 120;
          var c3 = cv.getContext('2d');
          c3.clearRect(0, 0, 320, 120);
          c3.fillStyle = '#0f1116';
          c3.fillRect(0, 0, 320, 120);
          applyBtn.hidden = false;
          downloadBtn.hidden = true;
          newdocBtn.hidden = true;
        }
        if (res && res.note) note.textContent = res.note;
        else if (res && res.done) note.textContent = res.note || '';
      }).catch(function (err) {
        note.textContent = (err && err.message) ? err.message : 'That did not work';
      });
    }

    function schedule() {
      clearTimeout(dialogTimer);
      dialogTimer = setTimeout(refresh, 180);
    }

    function renderSwatches(list, harm) {
      swatches.innerHTML = '';
      var add = function (colors, label) {
        if (!colors || !colors.length) return;
        var head = document.createElement('div');
        head.className = 'nb-swatch-head';
        head.textContent = label;
        swatches.appendChild(head);
        var row = document.createElement('div');
        row.className = 'nb-swatch-row';
        colors.forEach(function (hex) {
          var b = document.createElement('button');
          b.className = 'nb-swatch';
          b.style.background = hex;
          b.title = hex + ' · contrast ' + N.contrastRatio(hex, '#ffffff').toFixed(1) + ':1 on white';
          b.onclick = function () {
            if (app()) app().setColour(hex);
            note.textContent = hex + ' set as the primary colour';
          };
          row.appendChild(b);
        });
        swatches.appendChild(row);
      };
      add(list, T('ui.fromImage', 'From the image'));
      add(harm, T('ui.harmony', 'Harmony'));
      if (harm && harm.length) {
        var use = document.createElement('button');
        use.className = 'btn';
        use.textContent = T('ui.useHarmony', 'Use the harmony as palette');
        use.onclick = function () { if (app()) app().usePalette(harm); note.textContent = T('ui.paletteSet', 'Palette replaced'); };
        swatches.appendChild(use);
      }
    }

    renderFields(byId('nb-fields'), tool.fields, values, schedule);

    var srcSel = byId('nb-source');
    srcSel.onchange = schedule;
    if (tool.source === 'design') srcSel.value = 'design';

    overlay.querySelector('[data-close]').onclick = closeDialog;
    downloadBtn.onclick = function () {
      if (!lastFile) return;
      download(lastFile.blob, lastFile.filename);
      if (app()) app().toast('Saved ' + lastFile.filename);
    };
    newdocBtn.onclick = function () {
      if (!lastResult || !lastResult.img) return;
      if (app()) { app().newDocumentFrom(lastResult.img); closeDialog(); }
    };
    applyBtn.onclick = function () {
      var a = app();
      if (!a) return;
      if (tool.kind === 'file') {
        applyBtn.disabled = true;
        applyBtn.textContent = T('ui.working', 'Working…');
        var fullSrc = sourceData(srcSel.value);
        Promise.resolve(tool.run(fullSrc, values, 1)).then(function (res) {
          if (res && res.blob) {
            download(res.blob, res.filename);
            a.toast('Saved ' + res.filename);
          } else if (res && res.files && res.files.length) {
            if (values.zip) {
              return Promise.all(res.files.map(function (f) {
                return blobBytes(f.blob).then(function (bytes) { return { name: f.name, data: bytes }; });
              })).then(function (files) {
                var pack = N.zip(files);
                download(new Blob([pack], { type: 'application/zip' }), 'nirbhar-batch.zip');
                a.toast(res.files.length + ' images in one .zip');
                note.textContent = res.files.length + ' images · ' + Math.round(pack.length / 1024) + ' KB zip';
              });
            }
            /* browsers throttle a burst of downloads, so space them out */
            var seq = Promise.resolve();
            res.files.forEach(function (f) {
              seq = seq.then(function () {
                download(f.blob, f.name);
                return new Promise(function (r) { setTimeout(r, 350); });
              });
            });
            return seq.then(function () {
              a.toast(res.files.length + ' files saved');
              note.textContent = res.note;
            });
          } else if (res && res.done) {
            a.toast(res.note || 'Done');
          }
          if (res && res.note) note.textContent = res.note;
        }).catch(function (err) {
          a.toast('Tool failed: ' + (err && err.message ? err.message : err));
        }).then(function () {
          applyBtn.disabled = false;
          applyBtn.textContent = T('ui.generate', 'Generate');
        });
        return;
      }
      if (tool.kind === 'palette') {
        /* the extracted colours become the palette; the harmony has its own button */
        if (lastResult && lastResult.palette) a.usePalette(lastResult.palette);
        a.showColourTab();
        a.toast('Palette updated');
        closeDialog();
        return;
      }
      /* apply always works at full resolution, off the main thread when it can */
      var full = sourceData(srcSel.value);
      if (!full) return;
      var result;
      try {
        result = runFull(tool, full, values);
      } catch (err) {
        a.toast('Tool failed: ' + (err && err.message ? err.message : err));
        return;
      }
      applyBtn.disabled = true;
      applyBtn.textContent = T('ui.working', 'Working…');
      Promise.resolve(result).then(function (res) {
        if (!res || !res.img) return;
        if (res.img.width !== full.width || res.img.height !== full.height) {
          a.newDocumentFrom(res.img);
          a.toast(tool.name + ' opened as a new document');
        } else {
          a.addImageLayer(res.img, tool.name.replace('Nirbhar ', '') + ' · ' + tool.tag);
          a.toast(tool.name + ' added as a new layer');
        }
        closeDialog();
      }).catch(function (err) {
        a.toast('Tool failed: ' + (err && err.message ? err.message : err));
      }).then(function () {
        applyBtn.disabled = false;
        applyBtn.textContent = tool.kind === 'palette' ? T('ui.usePalette', 'Use as palette') : T('ui.apply', 'Add as new layer');
      });
    };

    refresh();
  }

  /* ------------------------------------------------------------------ manual */

  function parseManual(text) {
    /* sections are marked with @@KEY lines so one translation keeps structure */
    var out = {};
    var key = null;
    String(text || '').split('\n').forEach(function (line) {
      var m = /^@@([A-Z_]+)\s*$/.exec(line.trim());
      if (m) { key = m[1]; out[key] = []; return; }
      if (key) out[key].push(line);
    });
    Object.keys(out).forEach(function (k) {
      out[k] = out[k].join('\n').replace(/^\n+|\n+$/g, '');
    });
    return out;
  }

  function manualHtml() {
    var bundle = I18N.langs[lang] || I18N.langs.en || {};
    var m = parseManual(bundle.manual || '');
    var en = parseManual((I18N.langs.en || {}).manual || '');
    var get = function (k) { return m[k] || en[k] || ''; };

    /* lang on the wrapper, so a screen reader pronounces Hindi as Hindi and
       Tamil as Tamil instead of reading every language with the page voice */
    var html = '<div class="nb-manual" lang="' + escHtml(lang) + '">';
    html += '<div class="nb-manual-langs">';
    I18N.order.forEach(function (code) {
      html += '<button class="nb-langbtn' + (code === lang ? ' on' : '') + '" data-nb-lang="' + code +
        '" lang="' + code + '">' + (I18N.names[code] || code) + '</button>';
    });
    html += '</div>';
    html += '<h4>' + (get('TITLE') || 'Nirbhar manual') + '</h4>';
    html += '<p>' + escHtml(get('INTRO')) + '</p>';
    html += '<h5>' + escHtml(get('START_H') || 'Start') + '</h5>';
    html += '<ol>' + (get('START') || '').split('\n').filter(Boolean).map(function (l) {
      return '<li>' + escHtml(l.replace(/^[-*]\s*/, '')) + '</li>';
    }).join('') + '</ol>';
    html += '<h5>' + escHtml(get('TOOLS_H') || 'The tools') + '</h5>';
    html += '<div class="nb-manual-tools">';
    TOOLS.forEach(function (tool) {
      html += '<div class="nb-manual-tool"><b>' + tool.icon + ' ' + tool.name + '</b>' +
        '<span>' + escHtml(get('TOOL_' + tool.id.toUpperCase()) || toolText(tool.id, 'desc', tool.tag)) + '</span>' +
        '<small>' + escHtml(get('HOW_' + tool.id.toUpperCase()) || '') + '</small></div>';
    });
    html += '</div>';
    html += '<h5>' + escHtml(get('TIPS_H') || 'Tips') + '</h5>';
    html += '<ul>' + (get('TIPS') || '').split('\n').filter(Boolean).map(function (l) {
      return '<li>' + escHtml(l.replace(/^[-*]\s*/, '')) + '</li>';
    }).join('') + '</ul>';
    html += '<p class="nb-manual-foot">' + escHtml(get('OFFLINE') || '') + '</p>';
    html += '</div>';
    return html;
  }

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function openManual() {
    return loadI18n().then(openManualNow);
  }

  function openManualNow() {
    closeDialog();
    dialogOpener = document.activeElement;
    var overlay = document.createElement('div');
    overlay.className = 'overlay nb-overlay';
    var titleId = 'nb-title-' + (++nbDialogSeq);
    overlay.innerHTML = '<div class="modal nb-modal nb-modal-wide" role="dialog" aria-modal="true" aria-labelledby="' + titleId + '">' +
      '<h3 id="' + titleId + '">' + T('ui.manualTitle', 'Nirbhar manual') + '</h3>' +
      '<div class="content nb-manual-wrap">' + manualHtml() + '</div>' +
      '<div class="actions"><button class="btn primary" data-close>' + T('ui.close', 'Close') + '</button></div></div>';
    document.body.appendChild(overlay);
    activeOverlay = overlay;
    document.addEventListener('keydown', escKey, true);
    overlay.addEventListener('mousedown', function (e) { if (e.target === overlay) closeDialog(); });
    overlay.querySelector('[data-close]').onclick = closeDialog;
    var firstLang = overlay.querySelector('[data-nb-lang]');
    if (firstLang && firstLang.focus) firstLang.focus();
    overlay.querySelectorAll('[data-nb-lang]').forEach(function (b) {
      b.onclick = function () {
        var code = b.getAttribute('data-nb-lang');
        setLang(code);
        overlay.querySelector('.nb-manual-wrap').innerHTML = manualHtml();
        openManualBound(overlay);
        /* the wrapper holding the pressed button was just replaced, so focus
           would fall to <body> and the next Tab would start from the top */
        var again = overlay.querySelector('[data-nb-lang="' + code + '"]');
        if (again && again.focus) again.focus();
      };
    });
    openManualBound(overlay);
  }

  function openManualBound(overlay) {
    overlay.querySelectorAll('[data-nb-lang]').forEach(function (b) {
      b.onclick = function () {
        var code = b.getAttribute('data-nb-lang');
        setLang(code);
        overlay.querySelector('.nb-manual-wrap').innerHTML = manualHtml();
        openManualBound(overlay);
        /* the wrapper holding the pressed button was just replaced, so focus
           would fall to <body> and the next Tab would start from the top */
        var again = overlay.querySelector('[data-nb-lang="' + code + '"]');
        if (again && again.focus) again.focus();
      };
    });
    overlay.querySelector('[data-close]').onclick = closeDialog;
  }

  /* -------------------------------------------------------------------- boot */

  function boot() {
    buildHub();
    var card = byId('start-nirbhar');
    if (card) card.onclick = function () {
      loadI18n();
      var a = app();
      if (a) a.openTab('nirbhar');
    };
    /* Opening the panel is the moment the toolkit's own words are needed, so
       that is when the bundle starts downloading. The tab and the file-menu
       entry are both wired, because either one opens it. */
    ['tab-nirbhar', 'm-nirbhar'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('click', function () { loadI18n(); });
    });
    var hub = byId('nirbhar-hub');
    if (hub) hub.addEventListener('click', function () { loadI18n(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.PSNirbharUI = {
    openTool: openTool,
    openManual: openManual,
    /* exposed so a test can prove the bundle is fetched on demand */
    loadI18n: loadI18n,
    get i18nLoaded() { return !!window.PSNirbharI18N; },
    tools: TOOLS,
    setLanguage: setLang,
    get language() { return lang; },
    /* true once the background worker is alive, false when it fell back */
    get workerActive() { return !!worker; }
  };
})();

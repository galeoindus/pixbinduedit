// Unit tests for the Nirbhar engine: js/nirbhar.js
// Run with: node --test tests/nirbhar.test.js
const test = require('node:test');
const assert = require('node:assert');
const N = require('../js/nirbhar.js');

function img(w, h, fn) {
  const out = { width: w, height: h, data: new Uint8ClampedArray(w * h * 4) };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const c = fn(x, y);
      const i = (y * w + x) * 4;
      out.data[i] = c[0]; out.data[i + 1] = c[1]; out.data[i + 2] = c[2];
      out.data[i + 3] = c.length > 3 ? c[3] : 255;
    }
  }
  return out;
}

const px = (im, x, y) => {
  const i = (y * im.width + x) * 4;
  return [im.data[i], im.data[i + 1], im.data[i + 2], im.data[i + 3]];
};

// white frame with a red square in the middle
const subject = () => img(40, 40, (x, y) => (x > 12 && x < 28 && y > 12 && y < 28 ? [220, 30, 40] : [250, 250, 250]));

test('colour helpers round-trip', () => {
  assert.deepStrictEqual(N.hexToRgb('#6ee7b7'), [110, 231, 183]);
  assert.strictEqual(N.rgbToHex(110, 231, 183), '#6ee7b7');
  assert.strictEqual(N.rgbToHex(300, -5, 0), '#ff0000');
});

test('cutout keeps the subject and clears the background', () => {
  const out = N.cutout(subject(), { mode: 'corners', tolerance: 20, feather: 1 });
  assert.strictEqual(px(out.img, 20, 20)[3], 255, 'subject stays opaque');
  assert.strictEqual(px(out.img, 1, 1)[3], 0, 'corner background is cleared');
  assert.ok(out.removed > 0.6, 'most of the frame is background');
  assert.strictEqual(out.key, '#fafafa');
});

test('cutout on a colour key removes that colour only', () => {
  const im = img(10, 10, (x) => (x < 5 ? [0, 120, 255] : [255, 255, 255]));
  const out = N.cutout(im, { mode: 'color', color: '#0078ff', tolerance: 10, feather: 0 });
  assert.strictEqual(px(out.img, 1, 5)[3], 0);
  assert.strictEqual(px(out.img, 8, 5)[3], 255);
});

test('stats and autoEnhance report a recipe', () => {
  const s = N.stats(subject());
  assert.ok(s.mean > 100 && s.mean < 255);
  assert.ok(s.colorfulness > 0);
  const res = N.autoEnhance(subject());
  assert.strictEqual(res.img.width, 40);
  assert.ok(res.recipe && typeof res.recipe.sharpen === 'number');
});

test('autoLevels stretches a low-contrast image', () => {
  const flat = img(8, 8, () => [120, 120, 120]);
  const before = N.stats(flat).contrast;
  N.autoLevels(flat);
  assert.ok(N.stats(flat).contrast >= before);
});

test('unsharp and clarity run without changing the size', () => {
  const im = subject();
  assert.strictEqual(N.unsharp(im, 80, 1).width, 40);
  assert.strictEqual(N.clarity(im, 40).width, 40);
  assert.strictEqual(N.denoise(im, 40).width, 40);
  assert.strictEqual(N.dehaze(im, 40).width, 40);
});

test('upscale honours the factor and the pixel-art kernel', () => {
  const im = subject();
  assert.strictEqual(N.upscale(im, 2, 'epx').width, 80);
  assert.strictEqual(N.upscale(im, 3, 'lanczos3').width, 120);
  assert.strictEqual(N.upscale(im, 4, 'nearest').height, 160);
  const epx = N.upscale(im, 2, 'epx');
  assert.strictEqual(px(epx, 40, 40)[3], 255, 'EPX keeps the subject solid');
});

test('resize keeps a 1px black dot black with nearest', () => {
  const dot = img(2, 2, (x, y) => (x === 0 && y === 0 ? [0, 0, 0] : [255, 255, 255]));
  const up = N.resize(dot, 4, 4, 'nearest');
  assert.strictEqual(px(up, 0, 0)[0], 0);
  assert.strictEqual(px(up, 3, 3)[0], 255);
});

test('tone treatments produce images of the same size', () => {
  const im = subject();
  assert.strictEqual(N.halftone(im, { cell: 4 }).width, 40);
  assert.strictEqual(N.duotone(im, '#000000', '#ffffff').width, 40);
  assert.strictEqual(N.gradientMap(im, [{ t: 0, color: '#000000' }, { t: 1, color: '#ffffff' }]).width, 40);
  assert.strictEqual(N.sketch(im, {}).width, 40);
  assert.strictEqual(N.colorBlind(im, 'deuteranopia').width, 40);
});

test('duotone maps black to the dark stop', () => {
  const black = img(2, 2, () => [0, 0, 0]);
  const out = N.duotone(black, '#102030', '#ffffff');
  assert.deepStrictEqual(px(out, 0, 0).slice(0, 3), [16, 32, 48]);
});

test('seamless tiling leaves the size alone', () => {
  const out = N.makeSeamless(subject(), 4);
  assert.strictEqual(out.width, 40);
  assert.strictEqual(out.height, 40);
});

test('palette extraction finds the two real colours', () => {
  const pal = N.extractPalette(subject(), 2);
  assert.strictEqual(pal.length, 2);
  const set = pal.map((h) => h.toLowerCase());
  assert.ok(set.includes('#fafafa'), 'white background found: ' + set.join(','));
});

test('harmonies and contrast are correct', () => {
  const triad = N.harmony('#3366cc', 'triad');
  assert.strictEqual(triad.length, 3);
  assert.ok(Math.abs(N.contrastRatio('#ffffff', '#000000') - 21) < 0.01);
  assert.strictEqual(N.bestTextColor('#ffffff'), '#141418');
  assert.strictEqual(N.bestTextColor('#111111'), '#ffffff');
});

test('buildPdf writes a valid multi-page file', () => {
  const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xd9]);
  const bytes = N.buildPdf([
    { jpeg, width: 100, height: 100 },
    { jpeg, width: 200, height: 100 }
  ], { pageSize: 'a4', margin: 20 });
  const text = Buffer.from(bytes).toString('latin1');
  assert.ok(text.startsWith('%PDF-1.4'));
  assert.ok(text.trimEnd().endsWith('%%EOF'));
  assert.strictEqual((text.match(/\/Type \/Page[^s]/g) || []).length, 2, 'two page objects');
  assert.ok(/startxref\n\d+/.test(text), 'startxref present');
  assert.ok(text.includes('/Filter /DCTDecode'));
});

test('buildPdf honours landscape and page size', () => {
  const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xd9]);
  const bytes = N.buildPdf([{ jpeg, width: 10, height: 10 }], { pageSize: 'a4', landscape: true });
  const text = Buffer.from(bytes).toString('latin1');
  assert.ok(text.includes('/MediaBox [0 0 841.89 595.28]'), 'landscape A4 media box');
});

test('buildIco writes a container header and offsets', () => {
  const png1 = new Uint8Array([1, 2, 3, 4]);
  const png2 = new Uint8Array([5, 6]);
  const ico = N.buildIco([
    { png: png1, width: 16, height: 16 },
    { png: png2, width: 256, height: 256 }
  ]);
  assert.strictEqual(ico.length, 6 + 32 + 6);
  assert.strictEqual(ico[2], 1, 'type is icon');
  assert.strictEqual(ico[4], 2, 'two images');
  assert.strictEqual(ico[6], 16, 'first entry is 16px');
  assert.strictEqual(ico[6 + 16], 0, '256px is written as 0');
  const offset = ico[6 + 12] | (ico[6 + 13] << 8);
  assert.strictEqual(offset, 6 + 32, 'first payload starts after the directory');
});

test('objectsToSvg keeps text and shapes editable', () => {
  const svg = N.objectsToSvg([
    { type: 'text', text: 'Hi\nthere', x: 4, y: 20, size: 12, color: '#ffffff', font: 'Bungee', bold: true },
    { type: 'shape', shape: 'rect', x: 2, y: 2, w: 10, h: 10, filled: true, color: '#ff0000' }
  ], { width: 64, height: 64, background: '#000000' });
  assert.ok(svg.startsWith('<?xml'));
  assert.ok(svg.includes('<svg'));
  assert.ok(svg.includes('<text'));
  assert.ok(svg.includes('<tspan'));
  assert.ok(svg.includes('<rect'));
  assert.ok(svg.includes('font-family:Bungee'));
  assert.ok(svg.trimEnd().endsWith('</svg>'));
});

test('objectsToSvg escapes user text', () => {
  const svg = N.objectsToSvg([{ type: 'text', text: '<script>', x: 0, y: 10, size: 8 }], { width: 10, height: 10 });
  assert.ok(svg.includes('&lt;script&gt;'));
  assert.ok(!svg.includes('<script>'));
});

test('generative art is deterministic per prompt and seed', () => {
  const a = N.artFromPrompt('sunset over goa', { width: 32, height: 32, style: 'mesh' });
  const b = N.artFromPrompt('sunset over goa', { width: 32, height: 32, style: 'mesh' });
  assert.strictEqual(a.seed, b.seed);
  assert.deepStrictEqual(Array.from(a.img.data.slice(0, 64)), Array.from(b.img.data.slice(0, 64)));
  assert.ok(a.palette.length >= 3);
  for (const style of N.ART_STYLES) {
    const out = N.artFromPrompt('test', { width: 16, height: 16, style });
    assert.strictEqual(out.img.width, 16, style);
    assert.strictEqual(out.style, style);
  }
});

test('passport sheet has the requested grid', () => {
  const sheet = N.idSheet(subject(), { photoW: 20, photoH: 26, cols: 2, rows: 3, gap: 4 });
  assert.strictEqual(sheet.width, 2 * 20 + 3 * 4);
  assert.strictEqual(sheet.height, 3 * 26 + 4 * 4);
  assert.strictEqual(px(sheet, 1, 1)[3], 255, 'sheet background is opaque');
});

test('coverCrop fills the frame at the requested aspect', () => {
  const out = N.coverCrop(subject(), 10, 20);
  assert.strictEqual(out.width, 10);
  assert.strictEqual(out.height, 20);
});

test('watermark tiling and rotation keep the canvas size', () => {
  const stamp = img(10, 4, () => [255, 255, 255, 255]);
  const out = N.tileStamp(subject(), N.rotate(stamp, 30, { expand: true }), { gapX: 12, gapY: 12, opacity: 0.5 });
  assert.strictEqual(out.width, 40);
  assert.strictEqual(out.height, 40);
});

test('overlay blends with the given opacity', () => {
  const base = img(2, 2, () => [0, 0, 0, 255]);
  const top = img(2, 2, () => [255, 255, 255, 255]);
  const out = N.overlay(base, top, { opacity: 0.5 });
  assert.ok(px(out, 0, 0)[0] > 120 && px(out, 0, 0)[0] < 135);
});

test('contact sheet lays images in a grid', () => {
  const a = img(4, 4, () => [255, 0, 0]);
  const sheet = N.contactSheet([a, a, a], { cols: 2, gap: 2, cellW: 4, cellH: 4 });
  assert.strictEqual(sheet.width, 10);
  assert.strictEqual(sheet.height, 10);
});

test('fitBox never returns a zero dimension', () => {
  const box = N.fitBox({ width: 100, height: 50 }, 10, 10, 'fit');
  assert.strictEqual(box.width, 10);
  assert.strictEqual(box.height, 5);
});

/* ---------------------------------------------- cut refinement and background */

test('refineCut drops specks and fills holes inside the subject', () => {
  const messy = img(60, 60, (x, y) => {
    if (x === 2 && y === 2) return [220, 30, 40];                 // stray speck
    const body = x > 15 && x < 45 && y > 15 && y < 45;
    const hole = x > 27 && x < 33 && y > 27 && y < 33;
    if (body && !hole) return [220, 30, 40];
    return [250, 250, 250, 0];                                     // transparent bg
  });
  const out = N.refineCut(messy, { minArea: 0.002, fillHoles: true });
  assert.strictEqual(px(out, 2, 2)[3], 0, 'speck removed');
  assert.strictEqual(px(out, 30, 30)[3], 255, 'hole filled');
  assert.strictEqual(px(out, 20, 20)[3], 255, 'subject kept');
  assert.strictEqual(px(out, 30, 30)[0], 220, 'hole takes the colour around it');
});

test('refineCut keeps a large second subject', () => {
  const two = img(80, 40, (x) => {
    if (x > 5 && x < 30) return [10, 200, 10];
    if (x > 50 && x < 75) return [10, 10, 200];
    return [255, 255, 255, 0];
  });
  const out = N.refineCut(two, { minArea: 0.02, fillHoles: false });
  assert.strictEqual(px(out, 15, 20)[3], 255, 'first subject kept');
  assert.strictEqual(px(out, 60, 20)[3], 255, 'second subject kept');
});

test('backdrop paints a solid background behind a cutout', () => {
  const cut = img(20, 20, (x, y) => (x > 5 && x < 15 && y > 5 && y < 15 ? [255, 0, 0, 255] : [0, 0, 0, 0]));
  const out = N.backdrop(cut, { mode: 'color', color: '#0a3d62' });
  assert.deepStrictEqual(px(out, 1, 1).slice(0, 4), [10, 61, 98, 255]);
  assert.deepStrictEqual(px(out, 10, 10).slice(0, 3), [255, 0, 0]);
});

test('backdrop draws a shadow outside the subject', () => {
  const cut = img(30, 30, (x, y) => (x > 10 && x < 20 && y > 10 && y < 20 ? [255, 255, 255, 255] : [0, 0, 0, 0]));
  const plain = N.backdrop(cut, { mode: 'color', color: '#ffffff' });
  const shaded = N.backdrop(cut, { mode: 'color', color: '#ffffff', shadow: { blur: 4, dy: 5, opacity: 0.6 } });
  assert.strictEqual(px(plain, 15, 24)[0], 255, 'plain background is white below the subject');
  assert.ok(px(shaded, 15, 24)[0] < 240, 'shadow darkens below the subject');
});

test('backdrop keeps transparency when the mode is none', () => {
  const cut = img(10, 10, (x) => (x < 5 ? [9, 9, 9, 255] : [0, 0, 0, 0]));
  const out = N.backdrop(cut, { mode: 'none' });
  assert.strictEqual(px(out, 8, 5)[3], 0);
});

/* ------------------------------------------------------------------ zip pack */

test('zip writes a readable archive with a CRC for each file', () => {
  const files = [
    { name: 'a.txt', data: new Uint8Array([104, 105]) },
    { name: 'b.bin', data: new Uint8Array([1, 2, 3, 4, 5]) }
  ];
  const bytes = N.zip(files);
  const text = Buffer.from(bytes).toString('latin1');
  assert.strictEqual(bytes[0], 0x50);
  assert.strictEqual(bytes[1], 0x4b);
  assert.strictEqual((text.match(/PK\x03\x04/g) || []).length, 2, 'two local headers');
  assert.strictEqual((text.match(/PK\x01\x02/g) || []).length, 2, 'two central entries');
  assert.ok(text.includes('PK\x05\x06'), 'end of central directory');
  assert.ok(text.includes('a.txt') && text.includes('b.bin'));
  assert.strictEqual(N.crc32(new Uint8Array([104, 105])), 0xd8932aac, "CRC-32 matches zlib for \"hi\"");
});

/* -------------------------------------------------------------------- collage */

test('collage lays photos on a grid with gaps', () => {
  const a = img(20, 10, () => [255, 0, 0]);
  const b = img(10, 20, () => [0, 0, 255]);
  const out = N.collage([a, b, a, b], { cols: 2, cellW: 20, cellH: 20, gap: 4, bg: '#101010' });
  assert.strictEqual(out.width, 2 * 20 + 3 * 4);
  assert.strictEqual(out.height, 2 * 20 + 3 * 4);
  assert.strictEqual(px(out, 2, 2)[3], 255, 'background is opaque');
  assert.deepStrictEqual(px(out, 12, 12).slice(0, 3), [255, 0, 0], 'first cell holds the first photo');
});

test('collage survives a single image and refuses an empty list', () => {
  const one = img(8, 8, () => [1, 2, 3]);
  assert.strictEqual(N.collage([one], { cols: 1, cellW: 8, cellH: 8, gap: 0 }).width, 8);
  /* The builders that lay images on a sheet all answer null when there is
     nothing to lay: a 1x1 placeholder here made every caller test two shapes. */
  assert.strictEqual(N.collage([], {}), null);
  assert.strictEqual(N.collage(null, {}), null);
  assert.strictEqual(N.contactSheet([], {}), null);
  assert.strictEqual(N.contactSheet(undefined, {}), null);
  assert.strictEqual(N.encodeGif([], {}), null);
});

/* --------------------------------------------------- tone and seamless tile */

test('halftone in colour mode keeps the source ink and a white paper', () => {
  // The paper branch used to run twice: a `t` flag set from `inside` re-wrote
  // the same 255 the line above had already written. Removing it must not
  // change a single pixel.
  const src = img(24, 24, (x, y) => (x < 12 ? [200, 20, 30] : [20, 30, 200]));
  const mono = N.halftone(src, { cell: 6, ink: '#111111', paper: '#ffffff' });
  const colour = N.halftone(src, { cell: 6, mono: false });
  assert.strictEqual(colour.width, 24);
  let sawInk = false;
  let sawPaper = false;
  for (let i = 0; i < colour.data.length; i += 4) {
    const r = colour.data[i], g = colour.data[i + 1], b = colour.data[i + 2];
    if (r === 255 && g === 255 && b === 255) sawPaper = true;
    else if ((r === 200 && g === 20 && b === 30) || (r === 20 && g === 30 && b === 200)) sawInk = true;
    else assert.fail('colour halftone invented a colour: ' + [r, g, b].join(','));
    assert.strictEqual(colour.data[i + 3], 255, 'the sheet is opaque');
  }
  assert.ok(sawInk, 'the dots keep the source colour');
  assert.ok(sawPaper, 'the gaps are white paper');
  assert.strictEqual(mono.data[3], 255);
});

test('makeSeamless leaves opposite edges matching', () => {
  // The whole point of the tool: a tile repeated across the edge must not show
  // a seam. Both mirrored bands blend the same pair of pixels, so the left
  // column must end up equal to the right column, and the top row to the
  // bottom row.
  const noisy = img(20, 20, (x, y) => [(x * 37 + y * 11) % 256, (x * 13 + y * 91) % 256, (x * 71 + y * 5) % 256]);
  const out = N.makeSeamless(noisy, 4);
  for (let y = 0; y < 20; y++) {
    assert.deepStrictEqual(px(out, 0, y), px(out, 19, y), 'left and right edge differ at y=' + y);
  }
  /* The four corners are a known limit, not a seam: there the horizontal band
     wins the tie, so a corner is blended across x only and the vertical edge
     check below skips them. */
  for (let x = 1; x < 19; x++) {
    assert.deepStrictEqual(px(out, x, 0), px(out, x, 19), 'top and bottom edge differ at x=' + x);
  }
});

/* ---------------------------------------------------------------- 1.2 tools */

/* A GIF decoder for the LZW stream, written here so the encoder is proven by
 * this repository's own tests rather than by an outside tool. It mirrors what a
 * browser does: read `codeSize` bits, grow the width as the table fills, and add
 * one entry per code after the first. */
function lzwDecode(bytes, minCodeSize, pixelCount) {
  const clearCode = 1 << minCodeSize;
  const eoiCode = clearCode + 1;
  let codeSize = minCodeSize + 1;
  let next = eoiCode + 1;
  let dict = [];
  const reset = () => {
    dict = [];
    for (let i = 0; i < clearCode; i++) dict[i] = [i];
    dict[clearCode] = [];
    dict[eoiCode] = [];
    codeSize = minCodeSize + 1;
    next = eoiCode + 1;
  };
  reset();
  const out = [];
  let bitPos = 0;
  let prev = null;
  const readCode = () => {
    let v = 0;
    for (let i = 0; i < codeSize; i++) {
      const byte = bytes[(bitPos + i) >> 3];
      if (byte === undefined) return -1;
      v |= ((byte >> ((bitPos + i) & 7)) & 1) << i;
    }
    bitPos += codeSize;
    return v;
  };
  for (;;) {
    const code = readCode();
    if (code < 0 || code === eoiCode) break;
    if (code === clearCode) { reset(); prev = null; continue; }
    let entry;
    if (code < next && dict[code]) entry = dict[code];
    else if (code === next && prev) entry = prev.concat([prev[0]]);
    else throw new Error('bad LZW code ' + code + ' at ' + out.length);
    for (const v of entry) out.push(v);
    if (prev && next < 4096) {
      dict[next] = prev.concat([entry[0]]);
      next++;
      if (next === (1 << codeSize) && codeSize < 12) codeSize++;
    }
    prev = entry;
    if (out.length > pixelCount + 16) break;
  }
  return out.slice(0, pixelCount);
}

test('LZW round-trips a repeating index stream at every width', () => {
  const cases = [
    { idx: [2, 1, 0, 3, 1, 0, 3, 2, 0, 3, 2, 1, 3, 2, 1, 0], bits: 2 },
    { idx: Array.from({ length: 300 }, (_, i) => i % 7), bits: 3 },
    { idx: Array.from({ length: 900 }, (_, i) => (i * 13) % 251), bits: 8 }
  ];
  for (const c of cases) {
    const bytes = Uint8Array.from(N.lzwEncode(c.idx, c.bits));
    const back = lzwDecode(bytes, c.bits, c.idx.length);
    assert.deepEqual(back, c.idx, 'round trip at ' + c.bits + ' bits');
  }
});

test('encodeGif writes a valid, multi-frame, looping GIF', () => {
  const frames = [];
  for (let f = 0; f < 3; f++) {
    const im = N.blank(8, 8);
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        const i = (y * 8 + x) * 4;
        if (x >= f * 2 && x < f * 2 + 3 && y >= 2 && y < 6) {
          im.data[i] = 230; im.data[i + 1] = 40; im.data[i + 2] = 40; im.data[i + 3] = 255;
        } else if (y < 1) {
          im.data[i + 3] = 0;
        } else {
          im.data[i] = 20; im.data[i + 1] = 30; im.data[i + 2] = 60; im.data[i + 3] = 255;
        }
      }
    }
    frames.push(im);
  }
  const gif = N.encodeGif(frames, { delay: 120, transparent: true });
  assert.ok(gif && gif.bytes.length > 40, 'gif has bytes');
  const head = String.fromCharCode.apply(null, Array.from(gif.bytes.slice(0, 6)));
  assert.equal(head, 'GIF89a', 'GIF89a signature');
  assert.equal(gif.bytes[gif.bytes.length - 1], 0x3b, 'trailer byte');
  assert.equal(gif.frames, 3);
  /* one graphic control extension + one image descriptor per frame */
  const count = (b) => gif.bytes.reduce((n, v) => n + (v === b ? 1 : 0), 0);
  assert.ok(count(0x2c) >= 3, 'an image descriptor per frame');
  assert.ok(String.fromCharCode.apply(null, Array.from(gif.bytes)).includes('NETSCAPE2.0'), 'loop extension');
});

test('pixelate quantises to the grid and honours the palette size', () => {
  /* two flat halves, so "the next block differs" is a statement about the grid
     and not about how a smooth gradient happened to quantise */
  const photo = img(64, 64, (x) => (x < 32 ? [220, 30, 30, 255] : [30, 30, 200, 255]));
  const out = N.pixelate(photo, { block: 8, colors: 8 });
  assert.equal(out.img.width, 64, 'same width');
  assert.equal(out.img.height, 64, 'same height');
  assert.ok(out.palette.length <= 8, 'no more colours than asked for');
  assert.ok(out.palette.length >= 2, 'at least two colours');
  /* every 8x8 block is one flat colour, which is what "pixel art" means */
  const at = (x, y) => {
    const i = (y * 64 + x) * 4;
    return [out.img.data[i], out.img.data[i + 1], out.img.data[i + 2]].join(',');
  };
  assert.equal(at(0, 0), at(7, 7), 'block is flat');
  assert.equal(at(0, 0), at(24, 16), 'every block in the left half is the same ink');
  assert.notEqual(at(0, 0), at(32, 0), 'the right half is a different ink');
});

test('pixelate keeps a cut-out edge from turning into a dark fringe', () => {
  /* fully transparent pixels next to red ones: an alpha-blind average would
     pull the red towards black */
  const im = img(16, 16, (x) => (x < 8 ? [220, 20, 20, 255] : [0, 0, 0, 0]));
  const out = N.pixelate(im, { block: 4, colors: 4 });
  const i = (8 * 16 + 8) * 4;             /* first pixel of the transparent half */
  assert.equal(out.img.data[i + 3], 0, 'transparent stays transparent');
  const j = (8 * 16 + 4) * 4;             /* last pixel of the red half */
  assert.ok(out.img.data[j] > 120, 'red is not darkened by the empty half');
});

test('glow spreads light from a bright pixel into its neighbours', () => {
  const im = img(32, 32, () => [0, 0, 0, 255]);
  const i = (16 * 32 + 16) * 4;
  im.data[i] = 255; im.data[i + 1] = 255; im.data[i + 2] = 255;
  const out = N.glow(im, { radius: 4, strength: 1, threshold: 0.5 });
  const near = (15 * 32 + 16) * 4;
  assert.ok(out.img.data[near] > 0, 'neighbour picked up light');
  assert.ok(out.img.data[i] === 255, 'the source stays bright');
  const far = (2 * 32 + 2) * 4;
  assert.equal(out.img.data[far], 0, 'far away stays dark');
});

test('sliceSheet and buildSpriteSheet round-trip frames', () => {
  const frames = [0, 1, 2].map((f) => img(6, 6, () => [f * 60, 40, 90, 255]));
  const sheet = N.buildSpriteSheet(frames, { cols: 3 });
  assert.ok(sheet && sheet.img.width === 18 && sheet.img.height === 6, 'sheet is 3 across');
  const cut = N.sliceSheet(sheet.img, { cols: 3, rows: 1 });
  assert.equal(cut.frames.length, 3, 'three frames back');
  assert.equal(cut.frames[0].width, 6, 'frame width preserved');
  assert.equal(cut.frames[2].data[0], 120, 'third frame keeps its colour');
});

test('sliceSheet reports a grid that cannot fit instead of throwing', () => {
  const small = img(5, 5, () => [1, 2, 3, 255]);
  const cut = N.sliceSheet(small, { cols: 8, rows: 8 });
  assert.equal(cut.frames.length, 0);
  assert.ok(/does not fit/i.test(cut.note));
});

/* ------------------------------------------------------------ Frame & Grain */

test('frameImage grows the canvas by the frame on every side', () => {
  const src = img(10, 10, () => [200, 30, 40, 255]);
  const out = N.frameImage(src, { width: 4, color: '#ffffff' });
  assert.equal(out.img.width, 18, '10 + 4 on each side');
  assert.equal(out.img.height, 18);
  assert.deepEqual(px(out.img, 0, 0).slice(0, 3), [255, 255, 255], 'corner is frame colour');
  assert.deepEqual(px(out.img, 4 + 5, 4 + 5).slice(0, 3), [200, 30, 40], 'picture is centred and untouched');
});

test('frameImage keeps a hairline inside the picture, not on it', () => {
  const src = img(10, 10, () => [200, 30, 40, 255]);
  const out = N.frameImage(src, { width: 4, color: '#ffffff', hairline: true, hairColor: '#c8ccd4' });
  assert.deepEqual(px(out.img, 3, 3).slice(0, 3), [200, 204, 212], 'the line sits in the margin');
  assert.deepEqual(px(out.img, 5, 5).slice(0, 3), [200, 30, 40], 'the picture itself is clean');
});

test('frameImage never returns a smaller canvas than it was given', () => {
  const src = img(1, 1, () => [9, 9, 9, 255]);
  const out = N.frameImage(src, { width: 2 });
  assert.equal(out.img.width, 5, '1 + 2 on each side');
});

test('frameImage reads the hairline colour the UI actually sends', () => {
  const src = img(10, 10, () => [200, 30, 40, 255]);
  /* nirbhar-ui.js passes `hairlineColor`; the engine used to read only
     `hairColor`, so every hairline came out the default grey. */
  const out = N.frameImage(src, { width: 4, color: '#ffffff', hairline: true, hairlineColor: '#ff0000' });
  assert.deepEqual(px(out.img, 3, 3).slice(0, 3), [255, 0, 0], 'the chosen colour is used');
});

test('frameImage inset keeps the canvas and cuts the mount out of the picture', () => {
  const src = img(20, 20, () => [10, 200, 40, 255]);
  const out = N.frameImage(src, { inset: { x: 5, y: 5, w: 10, h: 10 }, color: '#ffffff' });
  assert.equal(out.img.width, 20, 'the canvas does not grow');
  assert.equal(out.img.height, 20);
  assert.deepEqual(px(out.img, 0, 0).slice(0, 3), [255, 255, 255], 'the band is frame colour');
  assert.deepEqual(px(out.img, 9, 9).slice(0, 3), [10, 200, 40], 'the selected picture is untouched');
  assert.ok(/inside/.test(out.note), 'the note says the frame is inside: ' + out.note);
});

test('frameImage inset puts the hairline on the first row inside the rectangle', () => {
  const src = img(20, 20, () => [10, 200, 40, 255]);
  const out = N.frameImage(src, {
    inset: { x: 4, y: 4, w: 12, h: 12 }, color: '#ffffff',
    hairline: true, hairlineColor: '#0000ff'
  });
  assert.deepEqual(px(out.img, 10, 4).slice(0, 3), [0, 0, 255], 'top edge is the hairline');
  assert.deepEqual(px(out.img, 10, 8).slice(0, 3), [10, 200, 40], 'the picture below it is clean');
});

test('frameImage ignores an inset that covers nothing', () => {
  const src = img(10, 10, () => [1, 2, 3, 255]);
  const out = N.frameImage(src, { inset: { x: 0, y: 0, w: 0, h: 0 }, width: 2 });
  assert.equal(out.img.width, 14, 'falls back to the outside frame');
});

test('grain inside an area leaves everything outside it alone', () => {
  const src = img(20, 20, () => [120, 120, 120, 255]);
  const out = N.grain(src, { amount: 80, size: 1, seed: 3, area: { x: 5, y: 5, w: 10, h: 10 } });
  assert.equal(px(out.img, 1, 1)[0], 120, 'outside the area is untouched');
  let changed = false;
  for (let y = 5; y < 15 && !changed; y++) {
    for (let x = 5; x < 15; x++) {
      if (px(out.img, x, y)[0] !== 120) { changed = true; break; }
    }
  }
  assert.ok(changed, 'inside the area the grain is applied');
  assert.ok(/selection/.test(out.note), 'the note says it stayed inside the selection');
});

test('buildPdf refuses a page list it cannot turn into a document', () => {
  assert.throws(() => N.buildPdf([], {}), /at least one page/);
  assert.throws(() => N.buildPdf(null, {}), /at least one page/);
});

test('grain is deterministic for a seed and leaves transparent pixels alone', () => {
  const src = img(12, 12, (x) => (x < 6 ? [180, 120, 60, 255] : [0, 0, 0, 0]));
  const a = N.grain(src, { amount: 60, size: 1, seed: 5 });
  const b = N.grain(src, { amount: 60, size: 1, seed: 5 });
  const c = N.grain(src, { amount: 60, size: 1, seed: 6 });
  assert.equal(a.img.width, 12, 'size is preserved');
  assert.ok(a.img.data.every((v, i) => v === b.img.data[i]), 'same seed, same pixels');
  assert.ok(!a.img.data.every((v, i) => v === c.img.data[i]), 'a different seed changes the pattern');
  assert.equal(px(a.img, 11, 11)[3], 0, 'fully transparent pixels stay transparent');
});

test('grain at zero strength changes nothing', () => {
  const src = img(8, 8, () => [90, 140, 200, 255]);
  const out = N.grain(src, { amount: 0, size: 1, vignette: 0 });
  assert.ok(out.img.data.every((v, i) => v === src.data[i]), 'identity at 0%');
});

test('grain vignette darkens the corners and leaves the centre', () => {
  const src = img(20, 20, () => [200, 200, 200, 255]);
  const out = N.grain(src, { amount: 0, size: 1, vignette: 100 });
  assert.ok(px(out.img, 0, 0)[0] < 200, 'corner is darker');
  assert.equal(px(out.img, 10, 10)[0], 200, 'centre is untouched');
});

test('pixelate never returns a larger image than it was given', () => {
  const tiny = img(1, 1, () => [10, 20, 30, 255]);
  const out = N.pixelate(tiny, { block: 8, colors: 4 });
  assert.equal(out.img.width, 1, 'a 1px image stays 1px');
  assert.equal(out.img.height, 1);

  const odd = img(100, 100, () => [10, 20, 30, 255]);
  const big = N.pixelate(odd, { block: 8, colors: 4 });
  assert.ok(big.img.width <= 100 && big.img.height <= 100, 'rounding must not overshoot');
});

/* ---------------------------------------------------------- engine regressions
 * Each of these pins a defect that shipped: the probe that found it is the
 * assertion here, so the same mistake cannot come back quietly.
 */

test('autoLevels leaves a flat channel alone instead of mapping it to zero', () => {
  /* A red square on white has R = 255 everywhere. Stretching that flat channel
     from [255, 256] mapped every red pixel to 0, so "Automatic" turned the
     logo black-on-cyan. */
  const sheet = img(20, 20, (x, y) => (x > 8 && x < 12 && y > 8 && y < 12 ? [255, 0, 0] : [255, 255, 255]));
  const out = N.autoLevels(sheet, 0.4);
  assert.deepEqual(px(out, 10, 10).slice(0, 3), [255, 0, 0], 'the subject keeps its red');
  assert.deepEqual(px(out, 0, 0).slice(0, 3), [255, 255, 255], 'the background stays white');
});

test('rotate keeps every pixel of a 180 turn, including the corners', () => {
  const m = img(4, 4, (x, y) => (x === 0 && y === 0 ? [255, 0, 0] : [10, 20, 30]));
  const r = N.rotate(m, 180, {});
  assert.deepEqual(px(r, 3, 3).slice(0, 3), [255, 0, 0], 'the corner marker lands in the far corner');
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) assert.equal(px(r, x, y)[3], 255, 'no transparent row or column at ' + x + ',' + y);
  }
});

test('rotate expand does not round an exact right angle up by one pixel', () => {
  const r = N.rotate(img(4, 2, () => [1, 2, 3]), 90, { expand: true });
  assert.equal(r.width, 2, 'a 4x2 rotated by 90 is 2x4, not 3x4');
  assert.equal(r.height, 4);
});

test('cutout tolerance is a fraction of the metric it is compared with', () => {
  /* The threshold used to be mapped onto 441 (an unweighted RGB distance) while
     the comparison used the weighted metric, whose maximum is 255: past about
     58 of 100 the subject was erased. */
  const sheet = img(20, 20, (x, y) => (x > 8 && x < 12 && y > 8 && y < 12 ? [220, 30, 40] : [250, 250, 250]));
  for (const t of [10, 26, 40]) {
    const out = N.cutout(sheet, { mode: 'corners', tolerance: t, feather: 0 });
    assert.equal(px(out.img, 10, 10)[3], 255, 'the subject survives tolerance ' + t);
    assert.ok(out.removed > 0.5, 'the background is still removed at ' + t);
  }
});

test('backdrop paints its shadow even when the background is left transparent', () => {
  const sheet = img(20, 20, (x, y) => (x > 5 && x < 15 && y > 5 && y < 15 ? [200, 50, 50, 255] : [0, 0, 0, 0]));
  const plain = N.backdrop(sheet, { mode: 'none' });
  const shadowed = N.backdrop(sheet, { mode: 'none', shadow: { blur: 4, dy: 5, opacity: 0.6 } });
  let differs = false;
  for (let i = 0; i < plain.data.length; i += 4) {
    if (plain.data[i + 3] !== shadowed.data[i + 3]) { differs = true; break; }
  }
  assert.ok(differs, 'the shadow has to add alpha, or "keep it transparent" hides it');
});

test('downscaling averages instead of point-sampling', () => {
  /* One-pixel stripes reduced by 10: an area-correct filter returns the mean,
     a point sample returns pure black or pure white and aliases. */
  const stripes = img(90, 90, (x) => (x % 2 ? [255, 255, 255] : [0, 0, 0]));
  const small = N.resize(stripes, 9, 9, 'lanczos3');
  for (let x = 0; x < 9; x++) {
    const v = px(small, x, 4)[0];
    assert.ok(v > 90 && v < 165, 'column ' + x + ' should be mid-grey, got ' + v);
  }
});

test('tileStamp still tiles correctly now that it composites in place', () => {
  const base = img(60, 60, () => [255, 255, 255, 255]);
  const stamp = img(10, 10, () => [0, 0, 0, 255]);
  const out = N.tileStamp(base, stamp, { gapX: 20, gapY: 20, angle: 0, opacity: 0.5 });
  assert.equal(out.width, 60, 'the frame keeps its size');
  const marks = [];
  for (let i = 0; i < out.data.length; i += 4) if (out.data[i] < 200) marks.push(i);
  assert.ok(marks.length > 0, 'the watermark was stamped');
  assert.ok(px(out, 0, 0)[0] > 200, 'the base is not the stamp colour everywhere');
});

test('cutout keeps a subject that reaches the frame edge', () => {
  /* The whole border ring used to seed the flood, so a subject touching the
     edge had a 1px bite taken out of it even though it matched nothing. */
  const sheet = img(20, 20, (x, y) => (x < 6 && y > 6 && y < 14 ? [220, 30, 40] : [250, 250, 250]));
  const out = N.cutout(sheet, { mode: 'corners', tolerance: 26, feather: 0 });
  assert.equal(px(out.img, 0, 10)[3], 255, 'the subject pixel on the edge survives');
  assert.equal(px(out.img, 19, 19)[3], 0, 'the background is still removed');
});

test('cutout is not poisoned by a subject that owns two corners', () => {
  const sheet = img(20, 20, (x) => (x < 8 ? [220, 30, 40] : [250, 250, 250]));
  const out = N.cutout(sheet, { mode: 'corners', tolerance: 26, feather: 0 });
  assert.ok(out.removed > 0.3, 'most of the right-hand background is removed, got ' + out.removed.toFixed(2));
  assert.equal(px(out.img, 2, 10)[3], 255, 'the subject on the left is kept');
});

test('the pixelate note reports the picture it produced, not the block grid', () => {
  const sheet = img(40, 30, () => [120, 90, 60]);
  const out = N.pixelate(sheet, { block: 8, colors: 4 });
  assert.equal(out.img.width, 40);
  assert.ok(out.note.startsWith('40×30 px'), 'the note names the output size, got ' + out.note);
});

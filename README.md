# PixbinduEdit

A free, open-source pixel art **and text** editor that runs entirely in your browser. No install, no account, no uploads — every pixel stays on your machine.

**Live editor:** [pixbinduedit.pages.dev](https://pixbinduedit.pages.dev/)

**Nirbhar toolkit:** twenty offline tools inside the editor — background remover, photo enhancer, upscaler, photo-to-pixel-art converter, neon glow, animated GIF maker, sprite-sheet slicer, PDF maker, icon pack, SVG export, generative art and more. No upload, no account, no model download. See the [manual](docs/NIRBHAR_MANUAL.md).

![PixbinduEdit screenshot](docs/preview.png)

## Why it exists

Most pixel editors are desktop-only or locked behind a subscription, and most "text on photo" apps are ad-supported. PixbinduEdit is a single static site: open `index.html` and start drawing or typing. The feature set follows what people expect from a mobile pixel-art editor — layers, 3D text, stickers, gradients, palettes, background removal — but the code and assets are new and MIT licensed.

## Interface

The app opens on a **start screen** with the three jobs it is built for — Create a design, Edit a photo, Make pixel art — so a first-time visitor knows where to begin. All three land in the same editor, on the same artboard, with the same layers, history and export.

Everything is organised around one canvas:

- **Left rail** — twelve named tools (Pen, Brush, Erase, Fill, Pick, Line, Rect, Oval, Select, Crop, Text, Pan), each with its keyboard shortcut. The colour chip at the bottom swaps primary/secondary.
- **Quick bar** — brush size, opacity, mirror X/Y, the pixel grid, a **pixel-art mode** toggle and the transparency grid, always within reach while drawing. A **brush meter** rides with the cursor: a ring the size of the dab, an inner disc for hardness, the size and flow in numbers, and a live pressure bar for a stylus.
- **Right panel** (fixed beside the canvas on desktop; an expandable bottom sheet on phones and compact tablets) — nine tabs: **Text, Brush, Sticker, Photo, Colour, Layers, FX, 3D, Nirbhar**. One panel at a time, so nothing is buried in a collapsed accordion.
- **Adaptive workspace** — phone, tablet and desktop profiles tune the tool rail, inspector sheet and control spacing to the available viewport. The inspector stays above the on-screen keyboard, respects safe-area insets and adapts after rotation or a pointer-device change. Touch controls keep comfortable hit targets, while mouse, pen and keyboard input continue to share the same tools.
- **Save status** in the top bar tells you whether the project is saved, unsaved or autosaved.
- **Canvas chip** in the top bar — size, resize, flip and rotate. A new document opens at a design-sized artboard (1080 px), and **New document** offers banner and social templates (Instagram 1080, Story 1080×1920, YouTube 1280×720, Banner 1500×500, Meme 800×600, Poster 1080×1350).
- **Full-screen canvas** — the ⛶ button hides every panel for distraction-free drawing (and asks the browser for real full screen).
- **File menu** — New, Open, Save, Import image, Export, Templates, Canvas, Restore autosave, and a **Quick guide** that walks through start, text, objects, photo tools and export.

## Two kinds of canvas, one editor

The artboard renders **smooth by default** — photos, gradients and text are anti-aliased, brush strokes are drawn as continuous round-capped lines, and zoom is continuous — so editing a photo never looks like a grid of blocks. Turn on **pixel-art mode** (the ▩ button in the quick bar) for the opposite behaviour: crisp nearest-neighbour pixels, whole-number zoom steps and an optional pixel grid, which is what a 32×32 sprite needs.

The modes follow the job you picked on the start screen: *Create a design* and *Edit a photo* stay smooth, *Make pixel art* switches to crisp automatically. Each new document also picks a sensible brush size for its scale, so a 1080 px poster does not start with a 1 px brush.

## Features

**Templates**
- Six ready-made layouts — Poster, Quote card, Meme, Sale banner, YouTube thumbnail, Story — that open a correctly sized canvas with a background and **editable text objects** already in place (text auto-fits the canvas, even after a web font loads)
- Available on the start screen and from the file menu

**Handles and rotation**
- Select any object and it shows corner handles to resize and a round handle above it to rotate — shapes change size, text scales its font size
- Flip horizontally/vertically, centre objects on the artboard and nudge with arrow keys (Shift + arrow = 10 px)

**Installable, offline-capable**
- Ships a web app manifest and a service worker, so the editor can be installed to the home screen and opens without a network connection (after the first visit)
- **No font CDN** — the twelve web fonts are served from `fonts/` in this repository, so the typefaces work with the network switched off too

**Editable objects** (text and shapes stay live, not baked pixels)
- Text is created as an **object**: tap it in the Layers panel to select, change the words, font, size, gradient, stroke, shadow, curve or 3D depth at any time — the object updates in place
- Drag a selected object anywhere on the canvas with the Select tool
- Add **shape objects** (rectangle, ellipse, line) with your current colours; they stay editable too
- **Flatten** any object into the active layer when you are finished with it, or hide/delete it
- Objects are saved in the project file, so a reopened project keeps its text editable

**Text**
- Tracking (letter spacing), line-height and left/centre/right alignment controls, with editable text retained in project files
- **Tap the canvas with the Text tool and a floating text box opens right there** — type, press Enter, done
- **Use your own font**: drop in any `.ttf`, `.otf`, `.woff` or `.woff2` file and it appears in the font list
- Multiple lines, **16 fonts shown in their own typeface** (open-licence web fonts: Press Start 2P, Bungee, Lobster, Pacifico, Anton, Righteous, Monoton, Orbitron, Bebas Neue, Caveat, Fredoka, Cinzel plus system classics)
- Fill with a solid colour **or a linear gradient** between two colours
- Stroke (outline), drop shadow, curved text, emboss and reflection
- **3D text**: extruded depth with adjustable angle, side colour and auto shading
- Style presets: Plain, Poster, Neon

**Photo tools** — one tap, no upload
- **Make pixel art**: shrink into blocks and snap to the chosen palette, with optional dithering
- **Scale** 25% / 50% / 200% / 400% and **crop to selection**
- **Auto background removal** (samples the corners), remove white, or remove the primary colour
- **B&W, sepia, sharpen**, and **use image colours as palette** (extracts the dominant colours)

**Stickers**
- 40 built-in shapes and emoji, adjustable size, placed at the tap anchor or centred

**Brush** — a real paint brush, not a wide pencil
- Five parameters, the set every raster editor converged on: **size** (1–128 px), **hardness** (solid core → soft edge), **flow** (the ink in one dab), **spacing** (gap between dabs as a percentage of the size) and a **stabiliser** that averages pointer movement for clean inking
- **Flow and opacity do different jobs**, the way they do in Photoshop and Procreate: overlapping dabs build up, and opacity caps the finished stroke
- **Presets** for the five jobs a brush is used for — Ink, Airbrush, Marker, Pixel (hard square) and Charcoal — plus a round or square tip
- **Stylus pressure** can drive size, flow or both; a mouse keeps the chosen size
- The **brush panel is a meter**: it draws the dab and a sample stroke with the settings in force, on a checkerboard, so a soft edge and a low flow are visible before you touch the canvas
- Works in both modes: soft round dabs in design/photo mode, hard square dabs in pixel-art mode

**Drawing**
- Pen, paint brush, eraser, fill bucket, line, rectangle, ellipse, eyedropper, rectangular select + move, text, pan
- **Smooth anti-aliased strokes** with round caps in design/photo mode, and hard pixel-perfect stamps in pixel-art mode
- Strokes are painted into their own buffer and composited once, so a semi-transparent line never darkens where it overlaps itself
- Brush size 1–128 px (default scales with the document), opacity, fill tolerance, filled or outlined shapes
- Mirror on X, Y, or both; pixel grid; transparency checkerboard; right-click draws with the secondary colour
- **Ctrl/⌘ + wheel** zooms; a plain wheel scrolls the pasteboard; **Space** or the middle button pans

**Layers, groups and masks**
- Unlimited layers: visibility, lock, rename, reorder, duplicate, delete, merge down, clear
- Layer blend modes: Normal, Multiply, Screen, Overlay, Darken, Lighten and Difference; blend mode and masks remain in saved projects
- Apply blur, outline and shadow directly to the active layer from the Layers panel
- **Groups**: put a layer in a group, collapse it, hide the whole group, or ungroup again
- **Masks**: build a mask from the current selection, switch it on and off, or remove it — the mask hides pixels without destroying them
- Per-layer opacity and live thumbnails

**Colour and background**
- Primary/secondary colours, hex field, native picker
- Palettes: DawnBringer 16, PICO-8, Sweetie 16, Game Boy, NES, Grayscale 8, Sepia 8 — or build your own
- Background fill in a solid colour, a linear gradient or a radial gradient

**Effects**
- Live brightness, contrast, saturation and hue with apply/reset
- Invert, grayscale, posterize, threshold, blur, noise, **vignette, stripes**, outline, drop shadow
- **Remove background** by colour or by white, with a tolerance slider
- Palette reduction plus Floyd–Steinberg and ordered/Bayer dithering

**3D image**
- Turn, tilt (perspective projection) and extrude the active layer

**Files**
- Export a hybrid **editable SVG**: text and basic shapes stay vector objects; pixel layers and complex text effects are embedded as raster images
- Export **PNG, JPEG or WebP** at 1×–20× with nearest-neighbour upscaling and a quality slider.
  PNG and WebP keep transparency; JPEG gets a white matte. The dialog only offers a scale the
  chosen format can actually hold — a browser cannot encode more than 268,435,456 pixels in
  total, and WebP stores each side in 14 bits, so it stops at 16,383 px (Chromium crops a bigger
  one without warning). An option that would have to be clamped is shown disabled with the largest
  scale that does fit.
- Save/open projects as `.json` (layers preserved)
- **Import a photo at its native size** — "Edit a photo" resizes the document to the image first and draws it 1:1, so photos stay sharp instead of being downsampled and blown back up
- Autosave to local storage, restorable at any time; when local storage is full, the latest recovery project falls back to IndexedDB
- Optional pen-pressure brush sizing and coalesced stylus samples; touch, mouse and pen continue to use the same drawing tools

## Nirbhar — the offline toolkit

**Nirbhar** (निर्भर, "self-reliant") is a panel of twenty tools that do the jobs
people normally leave the browser for — remove a background, upscale a photo,
make a PDF, build a favicon — and does them here, on your machine, with no
upload, no account, no API key and no model download. Open it from the
**Nirbhar** tab, or from the Nirbhar button on the start screen.

| Tool | What it does |
| --- | --- |
| ✂ **Nirbhar Cut** | Background remover — colour-aware flood fill, edge softening, despill, speck and hole clean-up, a new colour or gradient background and a soft shadow |
| ◐ **Nirbhar Clear** | Photo quality — white balance, auto levels, denoise, dehaze, clarity, sharpen, or one automatic recipe |
| ⤢ **Nirbhar Zoom** | Upscaler — 2×/3×/4×/8× with Lanczos, bicubic, EPX (pixel art) or nearest |
| ◑ **Nirbhar Tone** | Halftone dots, duotone, gradient map, pencil sketch, colour-blindness check |
| ▦ **Nirbhar Tile** | Seamless textures — roll and cross-fade the seams |
| ◈ **Nirbhar Pal** | Palette studio — median-cut extraction, harmonies, WCAG contrast |
| ▤ **Nirbhar Paper** | PDF maker — a real multi-page PDF, written byte by byte, no library |
| ❒ **Nirbhar Sheet** | One `.ico` with 16–256 px icons (plus a `.zip` of every size), or a sprite sheet from your layers |
| ◇ **Nirbhar Vector** | SVG export — text and shapes stay editable vectors |
| ✦ **Nirbhar Art** | Generative art composed from a written prompt, deterministic per seed |
| ▣ **Nirbhar ID** | Passport / ID photo cropped at your country's size and tiled onto a print sheet |
| ▥ **Nirbhar Collage** | Several photos on one grid, cells filled or letterboxed |
| Ⓝ **Nirbhar Seal** | Tiled, angled watermark across the artwork |
| ⇉ **Nirbhar Batch** | Convert and resize many images at once, delivered as one `.zip` |
| ▦ **Nirbhar Pixel** | Photo or drawing to real pixel art — fixed grid, small palette, optional dithering |
| ✧ **Nirbhar Glow** | Neon glow, outer and inner, with an adjustable bloom |
| ▶ **Nirbhar Motion** | Animated GIF from your layers or from a grid of frames, written byte by byte |
| ⊞ **Nirbhar Grid** | Sprite-sheet slicer — cut a sheet into frames, or rebuild one |
| ▣ **Nirbhar Frame** | Border, matte or print frame with rounded corners, drop shadow and a hairline, around the picture or inside it |
| ⠿ **Nirbhar Grain** | Film grain and vignette, deterministic per Variation |

Every tool shows a live preview, and **Add as new layer** puts the result on a new
layer, so the original is never destroyed. Results that change the canvas size
(zoom, ID sheet, art) offer **Open as new document** instead.

**The manual** ships with the app in ten languages — English, हिन्दी, বাংলা, தமிழ்,
తెలుగు, मराठी, ગુજરાતી, ಕನ್ನಡ, മലയാളം and ਪੰਜਾਬੀ — and works offline like everything
else. The same text is in [`docs/NIRBHAR_MANUAL.md`](docs/NIRBHAR_MANUAL.md)
(English + Hindi), including an honest table of how each tool works and where its
limits are.

The whole toolkit is three files, all plain JavaScript with no dependency:
`js/nirbhar.js` (the maths, runnable in Node), `js/nirbhar-ui.js` (the panel and
dialogs) and `js/nirbhar-worker.js`, which runs the heavy tools off the main
thread so a large canvas never freezes the editor. The translations live in
`js/nirbhar-i18n.js` — 440 KB of ten languages and their manuals, which is why
it is fetched the first time you open the panel, a tool or the manual rather
than on every page load; until it arrives the panel shows its English names.
Open the panel from the **Nirbhar** tab, the file menu or by pressing `N`.

## Getting started

Open `index.html` in a browser — no build step, no dependencies.

To run it locally with a server (recommended, so autosave and file APIs behave predictably):

```bash
git clone https://github.com/galeoindus/pixbinduedit.git
cd pixbinduedit
python3 -m http.server 8000
# then open http://localhost:8000
```

## Version and distribution

**v1.2.0** is the first public release, published on 2026-12-14. Every version
after it is published automatically: `.github/workflows/automatic-version-bump.yml`
raises the patch number after a green run on `main`, and
`.github/workflows/release.yml` publishes the GitHub Release from the matching
`CHANGELOG.md` section. [RELEASES.md](RELEASES.md) is the index of every version,
including the internal milestones that came before the first release.

The first recorded source commit is dated 2026-11-01, and the public GitHub
repository was created on 2026-11-14; neither date is a product release date.

PixbinduEdit is distributed as a static web app, not as an installable npm
package. GitHub provides source archives for each release; users can open
`index.html` or host the files on any static web server. The private
`package.json` is only for the pinned Cloudflare Wrangler deployment tool and
the release scripts, and does not add application runtime dependencies or a
build step. Release notes are in [CHANGELOG.md](CHANGELOG.md) and
[GitHub Releases](https://github.com/galeoindus/pixbinduedit/releases).

## Keyboard shortcuts

| Key | Action | Key | Action |
| --- | --- | --- | --- |
| `B` | Brush | `I` | Eyedropper |
| `P` | Pen | `M` | Select & move |
| `E` | Eraser | `T` | Text |
| `L` | Line | `H` | Pan |
| `R` | Rectangle | `X` | Swap colours |
| `O` | Ellipse | `[` `]` | Brush size (Shift = 10) |
| `G` | Fill bucket | `N` | Nirbhar toolkit |
| `C` | Crop | `Esc` | Deselect |
| `+` `-` | Zoom | `0` | Fit to screen |
| `Ctrl+Z` | Undo | `Ctrl+Shift+Z` | Redo |
| `Ctrl+A` | Select all | `Delete` | Clear selection |

## Project layout

```
index.html          markup: rail, quick bar, canvas, tabbed panels
css/style.css       the whole UI, including the mobile bottom sheet
js/core.js          pure image routines: colour maths, effects, dithering, 3D, photo tools (no DOM)
js/nirbhar.js       the Nirbhar engine: cutout, enhance, upscale, PDF, ICO, SVG, generative art (no DOM)
js/nirbhar-ui.js    Nirbhar panel, tool dialogs and the manual
js/nirbhar-worker.js  runs the heavy Nirbhar tools off the main thread
js/nirbhar-i18n.js  the manual in ten languages, fetched on first use (440 KB)
js/app.js           editor: tools, layers, text styling, stickers, history, file IO
fonts/              the twelve web fonts, self-hosted (no font CDN)
tests/core.test.js  unit tests for js/core.js
tests/nirbhar.test.js  unit tests for js/nirbhar.js
tests/responsive.test.js  responsive layout, device profile and pointer gesture regression checks
tests/manual.test.js  checks the English and Hindi manuals cover all twenty tools
tests/a11y.test.js  accessibility regression checks: names, states, focus, contrast
tests/ui.js         headless browser test: boots the app and drives every control (run by CI)
scripts/            weekly-audit.mjs (drift checks), shell-fingerprint.mjs (cache version), deploy.mjs
.github/workflows/  ci (unit + browser), deploy, codeql and the daily health run
wrangler.toml       Cloudflare Pages configuration
_headers            CSP and security headers, applied by Cloudflare Pages
llms.txt            the machine-readable summary for AI answer engines
manifest.json       PWA manifest (installable app)
404.html            the not-found page — noindex, never crawled into the index
robots.txt          allows every crawler and names the sitemap
sitemap.xml         the one canonical URL of the site
sw.js               service worker caching the app shell for offline use
js/effects-worker.js  web worker that runs filters, palette and dithering off the main thread
icons/              app icons: two "any" and two maskable, at 192 and 512 px
fonts/OFL.txt       the SIL OFL 1.1 text and each bundled font's copyright line
docs/preview.png    the desktop screenshot used above
docs/preview-mobile.png  the phone screenshot the install prompt shows
docs/NIRBHAR_MANUAL.md  the Nirbhar manual, English + Hindi
```

`js/core.js` and `js/nirbhar.js` have no DOM dependency, so the image maths runs in Node:

```bash
node tests/core.test.js
node --test tests/nirbhar.test.js
```

The UI test drives a real Chromium through puppeteer and checks that every tool, panel and button actually does something:

```bash
npm i puppeteer-core          # or use an existing install
CHROME_PATH=/usr/bin/chromium node tests/ui.js
```

## Search indexing

The editor is one page at one address, and the repository keeps it that way:

- `index.html` carries the canonical URL, `index, follow` robots hints and the
  `WebApplication` structured data.
- `sitemap.xml` lists that single canonical URL; `robots.txt` names the same
  sitemap file.
- `404.html` answers every other path with `noindex, nofollow`, so an old or
  mistyped address never turns into a second indexed page or a stray sitelink.
  Cloudflare Pages serves a root `404.html` automatically for any missing path,
  with no `_redirects` entry needed.
- `scripts/weekly-audit.mjs` fails if the canonical, the sitemap and the
  `robots.txt` line stop agreeing, or if `404.html` loses its `noindex`.

If a URL that should not exist still shows in Google Search Console, the fix is
on Google's side, not in this repository: it has to be re-crawled so the noindex
is seen, or removed with Search Console → Removals → New request.

## Deploying

The editor is static files: wherever they are served from, it runs.

**Cloudflare Pages** serves it from `https://pixbinduedit.pages.dev/`, which is
the address the canonical tag, the sitemap, `robots.txt` and the structured data
name. There is no other host: nothing in this repository points at an old
address.

```bash
node scripts/deploy.mjs        # creates the project if it is missing, then uploads
```

or by hand, in this order — the first command is the one that is easy to miss:

```bash
npx wrangler pages project create pixbinduedit --production-branch=main
npx wrangler pages deploy . --project-name=pixbinduedit
```

A Pages project belongs to the account that created it. A new Cloudflare
account therefore has none, and `pages deploy` answers **Project not found**
until the project exists — that message means a missing project, not a broken
repository. The workflow in `.github/workflows/deploy.yml` creates it before
every upload, so a fresh account only needs the two repository secrets
`CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

The Pages project is named `pixbinduedit`, matching the repository, and the host
is `https://pixbinduedit.pages.dev/`. That address is written once into
`index.html`, `sitemap.xml`, `robots.txt` and `llms.txt`; if the project is ever
renamed, change those four in one commit.

---

## Contributing

Issues and pull requests are welcome. Keep `js/core.js` free of DOM access so the tests stay runnable, and add a test for any new effect. Image routines must copy into `ImageData.data` rather than reassign it — browsers make that property read-only.

## Licence

MIT — see [LICENSE](LICENSE).

PixbinduEdit is an independent project. It is not affiliated with, endorsed by, or derived from the source code or assets of any commercial pixel-art app.

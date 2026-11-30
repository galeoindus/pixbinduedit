/* Accessibility regression checks for the panels and the dialogs.
 * Run with: node --test tests/a11y.test.js
 *
 * Why this file exists: every panel control in index.html sat next to a
 * `<label>` with no `for` attribute, so the label was decoration rather than a
 * name. Measured in Chromium, 41 of 43 controls had no associated label and the
 * accessibility tree exposed eight sliders and a combobox with an empty name —
 * a screen reader announced "slider" and nothing else. The fix added `for` to
 * the 34 plain labels, `aria-label` to the colour inputs that share a row with
 * another control, and the same treatment to the dialogs app.js builds. This
 * test is what keeps a new control from arriving unnamed.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');

const html = readFileSync(require.resolve('../index.html'), 'utf8');
const app = readFileSync(require.resolve('../js/app.js'), 'utf8');

const CONTROL = /<(input|select|textarea)([^>]*)>/g;

/* Every <label>…</label>, with its attributes and its inner markup. */
function labels(markup) {
  return [...markup.matchAll(/<label([^>]*)>([\s\S]*?)<\/label>/g)].map((m) => ({
    attrs: m[1],
    inner: m[2],
    text: m[2].replace(/<[^>]+>/g, '').trim()
  }));
}

/* Controls a person can reach: not `hidden`, not a hidden input type. */
function controls(markup) {
  const spans = [...markup.matchAll(/<label[^>]*>[\s\S]*?<\/label>/g)]
    .map((m) => [m.index, m.index + m[0].length]);
  return [...markup.matchAll(CONTROL)]
    .map((m) => ({ tag: m[1], attrs: m[2], at: m.index }))
    .filter((c) => !/\bhidden\b/.test(c.attrs) && !/type="hidden"/.test(c.attrs))
    .map((c) => ({
      tag: c.tag,
      attrs: c.attrs,
      id: (c.attrs.match(/\bid="([^"]+)"/) || [])[1] || null,
      ariaLabel: (c.attrs.match(/\baria-label="([^"]+)"/) || [])[1] || null,
      ariaLabelledBy: (c.attrs.match(/\baria-labelledby="([^"]+)"/) || [])[1] || null,
      /* a control wrapped inside a <label> is named by that label */
      wrapped: spans.some(([a, b]) => c.at > a && c.at < b)
    }));
}

test('every label in index.html either has a for or wraps its control', () => {
  const ls = labels(html);
  assert.ok(ls.length >= 30, 'the panels still carry their labels (' + ls.length + ')');
  const ids = new Set(controls(html).map((c) => c.id).filter(Boolean));
  const broken = ls.filter((l) => {
    const forId = (l.attrs.match(/\bfor="([^"]+)"/) || [])[1];
    if (forId) return !ids.has(forId);
    return !/<(input|select|textarea)\b/.test(l.inner);
  });
  assert.deepEqual(broken.map((l) => l.text), [],
    'labels that name nothing (no for= target and no control inside)');
});

test('a for attribute points at exactly one control', () => {
  const ids = controls(html).map((c) => c.id).filter(Boolean);
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
  assert.deepEqual(dupes, [], 'duplicate control ids would make a label ambiguous');
});

test('every visible control in index.html has an accessible name', () => {
  const cs = controls(html);
  assert.ok(cs.length >= 35, 'the panels still carry their controls (' + cs.length + ')');
  const labelTargets = new Set(
    labels(html).map((l) => (l.attrs.match(/\bfor="([^"]+)"/) || [])[1]).filter(Boolean)
  );
  const nameless = cs.filter((c) =>
    !c.ariaLabel && !c.ariaLabelledBy && !c.wrapped && !(c.id && labelTargets.has(c.id))
  );
  assert.deepEqual(nameless.map((c) => c.id || c.tag), [], 'controls with no name');
});

test('the dialog markup app.js builds names its fields too', () => {
  /* the dialogs are strings in app.js, so index.html cannot be checked for them */
  const ls = labels(app);
  assert.ok(ls.length >= 8, 'the dialogs still build their labels (' + ls.length + ')');
  const unassociated = ls.filter((l) => !/\bfor="/.test(l.attrs));
  assert.deepEqual(unassociated.map((l) => l.text), [], 'dialog labels without a for attribute');
});

/* --------------------------------------------------- dialog and control state
 *
 * These cover the fixes made in this pass. Each one failed before it, measured
 * in Chromium: the toast had no live region, the quickbar toggles reported
 * aria-pressed: null, the dialog left focus on <body>, the tab strip had no
 * tabpanel and no roving tabindex, and a focused button drew no ring.
 */

test('the toast is a polite live region, so its messages are announced', () => {
  const m = html.match(/<div id="toast"([^>]*)>/);
  assert.ok(m, '#toast is still in the page');
  assert.match(m[1], /role="status"/);
  assert.match(m[1], /aria-live="polite"/);
  assert.match(m[1], /aria-atomic="true"/);
});

test('every quickbar toggle reports its pressed state', () => {
  const toggles = [...html.matchAll(/<button class="q-toggle[^"]*" id="([^"]+)"([^>]*)>/g)];
  assert.ok(toggles.length >= 6, 'the quickbar still carries its toggles (' + toggles.length + ')');
  const missing = toggles.filter((m) => !/aria-pressed="(true|false)"/.test(m[2])).map((m) => m[1]);
  assert.deepEqual(missing, [], 'toggles with no aria-pressed');
  /* and app.js must keep it in step, not just the markup */
  assert.match(app, /function setToggle\(btn, on\)/);
  assert.match(app, /btn\.setAttribute\('aria-pressed', on \? 'true' : 'false'\)/);
});

test('icon-only buttons carry an accessible name', () => {
  const iconButtons = [...html.matchAll(/<button class="icon-btn" id="([^"]+)"([^>]*)>/g)];
  assert.ok(iconButtons.length >= 4, 'the top bar still has its icon buttons');
  const unnamed = iconButtons.filter((m) => !/aria-label="[^"]+"/.test(m[2])).map((m) => m[1]);
  assert.deepEqual(unnamed, [], 'icon buttons with no aria-label');
});

test('the file menu button reports whether the menu is open', () => {
  const m = html.match(/<button class="icon-btn" id="btn-menu"([^>]*)>/);
  assert.ok(m, '#btn-menu is still in the top bar');
  assert.match(m[1], /aria-expanded="false"/);
  /* aria-haspopup is deliberately NOT set: the popup is a disclosure, not an
     ARIA menu, and claiming a menu without arrow-key navigation is worse than
     a plain button for a screen-reader user. */
  assert.doesNotMatch(m[1], /aria-haspopup/);
  assert.doesNotMatch(html, /role="menu"/);
  assert.match(app, /btn\.setAttribute\('aria-expanded', open \? 'true' : 'false'\)/);
});

test('the dialog builder makes a labelled modal that holds focus', () => {
  assert.match(app, /role="dialog" aria-modal="true" aria-labelledby="/);
  assert.match(app, /function focusables\(root\)/);
  assert.match(app, /if \(e\.shiftKey && document\.activeElement === first\)/);
  assert.match(app, /if \(opener && opener\.focus && document\.contains\(opener\)\) opener\.focus\(\)/);
});

test('every tab names its panel and the panel is a tabpanel', () => {
  const tabs = [...html.matchAll(/<button class="tab[^"]*" role="tab" id="([^"]+)"[^>]*aria-controls="([^"]+)"/g)];
  assert.ok(tabs.length >= 8, 'the strip still has its tabs (' + tabs.length + ')');
  for (const [, tabId, panelId] of tabs) {
    assert.ok(html.includes('id="' + panelId + '"'), tabId + ' points at a missing panel');
  }
  const panels = [...html.matchAll(/<section class="pane[^"]*" id="([^"]+)" role="tabpanel" aria-labelledby="([^"]+)"/g)];
  assert.equal(panels.length, tabs.length, 'every panel is a tabpanel with a label');
  /* roving tabindex: exactly one tab is in the Tab sequence */
  const zero = [...html.matchAll(/role="tab"[^>]*tabindex="0"/g)];
  assert.equal(zero.length, 1, 'exactly one tab starts in the Tab order');
  assert.match(app, /b\.setAttribute\('tabindex', on \? '0' : '-1'\)/);
});

test('the stylesheet draws a focus ring for keyboard users', () => {
  const css = readFileSync(require.resolve('../css/style.css'), 'utf8');
  assert.match(css, /:focus-visible\s*\{[^}]*outline:\s*2px solid/);
  /* the text fields set outline:none, so they need their own rule */
  assert.match(css, /input:focus-visible,\s*select:focus-visible,\s*textarea:focus-visible\s*\{[^}]*outline:/);
});

test('the manual declares the language it is written in', () => {
  const ui = readFileSync(require.resolve('../js/nirbhar-ui.js'), 'utf8');
  /* Without lang, a screen reader reads Hindi and Tamil with the page voice,
     which is the same class of failure as an unnamed control. */
  assert.match(ui, /class="nb-manual" lang="/);
  assert.match(ui, /data-nb-lang="' \+ code \+\s*'" lang="' \+ code \+ '"/);
});

test('the i18n bundle is fetched on demand, not on every page load', () => {
  /* 440 KB of manuals used to be a <script> in index.html, so every visitor
     paid for ten languages before the canvas appeared. */
  assert.doesNotMatch(html, /<script[^>]+src="js\/nirbhar-i18n\.js"/,
    'index.html must not load the bundle eagerly');
  const ui = readFileSync(require.resolve('../js/nirbhar-ui.js'), 'utf8');
  assert.match(ui, /function loadI18n\(\)/);
  assert.match(ui, /el\.src = 'js\/nirbhar-i18n\.js'/);
  /* the tool dialog opens at once and the bundle arrives in the background —
     awaiting it made the first tool open take 4.5 s on a throttled phone — so
     only the manual, which is the bundle's own text, waits for it */
  assert.match(ui, /function openTool\(id\) \{[\s\S]{0,300}loadI18n\(\);/);
  assert.doesNotMatch(ui, /function openTool\(id\) \{\s*return loadI18n\(\)/);
  assert.match(ui, /function openManual\(\) \{\s*return loadI18n\(\)/);
});

test('the manifest gives maskable icons their own files', () => {
  /* "any maskable" on one image is a lie: Android crops a maskable icon to a
     circle, so the artwork has to be redrawn inside the safe zone. */
  const manifest = JSON.parse(readFileSync(require.resolve('../manifest.json'), 'utf8'));
  const any = manifest.icons.filter((i) => /(^|\s)any(\s|$)/.test(i.purpose || ''));
  const maskable = manifest.icons.filter((i) => /(^|\s)maskable(\s|$)/.test(i.purpose || ''));
  assert.ok(any.length >= 2, 'a plain icon for every size');
  assert.ok(maskable.length >= 2, 'a maskable icon for every size');
  for (const icon of manifest.icons) {
    assert.ok(!/any maskable/.test(icon.purpose || ''), icon.src + ' claims both purposes');
    assert.ok(require('node:fs').existsSync(require('node:path').join(__dirname, '..', icon.src)),
      icon.src + ' is missing');
  }
});

/* ------------------------------------------------------- headings and contrast
 *
 * Both of these were measured with axe-core in Chromium against the running
 * editor, not guessed. The start screen has its own <h1>, but it is a dialog
 * that is hidden once a document opens: after that the workspace had no
 * top-level heading at all and axe reported `page-has-heading-one` on every
 * screen. The status bar's hint sat at 2.90:1, under the 4.5:1 AA floor.
 */

test('the workspace keeps a top-level heading of its own', () => {
  /* the wordmark is the workspace's <h1>; as a <div> the app had none */
  assert.match(html, /<h1 class="brand">pix<span>bindu<\/span>edit<\/h1>/);
  /* and the default h1 margin must be reset, or the fixed top bar grows */
  const css = readFileSync(require.resolve('../css/style.css'), 'utf8');
  assert.match(css, /\.brand\s*\{[^}]*margin:\s*0/);
});

test('the status-bar hint meets the AA contrast floor', () => {
  const css = readFileSync(require.resolve('../css/style.css'), 'utf8');
  const colour = (css.match(/\.status-hint\s*\{[^}]*color:\s*(#[0-9a-f]{6})/i) || [])[1];
  assert.ok(colour, '.status-hint still sets its colour');
  const panel = (css.match(/--panel:\s*(#[0-9a-f]{6})/i) || [])[1];
  const raise = (css.match(/--raise:\s*(#[0-9a-f]{6})/i) || [])[1];

  const channel = (v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const luminance = (hex) => {
    const h = hex.replace('#', '');
    const [r, g, b] = [0, 2, 4].map((i) => channel(parseInt(h.slice(i, i + 2), 16)));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };

  for (const background of [panel, raise]) {
    assert.ok(ratio(colour, background) >= 4.5,
      `${colour} on ${background} is ${ratio(colour, background).toFixed(2)}:1, under 4.5:1`);
  }
});

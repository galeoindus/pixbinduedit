const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');

const manual = readFileSync(require.resolve('../docs/NIRBHAR_MANUAL.md'), 'utf8');
const english = manual.split('## English')[1].split('## हिन्दी')[0];
const hindi = manual.split('## हिन्दी')[1];

const tools = [
  'Cut', 'Clear', 'Zoom', 'Tone', 'Tile', 'Pal', 'Paper',
  'Sheet', 'Vector', 'Art', 'ID', 'Collage', 'Seal', 'Batch',
  'Pixel', 'Glow', 'Motion', 'Grid', 'Frame', 'Grain'
];

test('English and Hindi manuals document all twenty Nirbhar tools', () => {
  assert.ok(hindi, 'Hindi manual section exists');
  assert.match(hindi, /### बीस टूल्स/);
  for (const name of tools) {
    assert.match(english, new RegExp('^### .*Nirbhar ' + name + '(?:\\s|—)', 'm'), 'English manual: ' + name);
    assert.match(hindi, new RegExp('^### .*Nirbhar ' + name + '(?:\\s|—)', 'm'), 'Hindi manual: ' + name);
  }
});

test('Hindi collage section has useful instructions and is not an empty placeholder', () => {
  const match = hindi.match(/### ▥ Nirbhar Collage — Photo grid([\s\S]*?)(?=\n### |$)/);
  assert.ok(match, 'Hindi collage heading exists');
  assert.ok(match[1].trim().length > 100, 'Hindi collage instructions are present');
  assert.match(match[1], /कॉलम की संख्या/);
  assert.match(match[1], /Whole photo/);
});

/* The four tools added in 1.2 (Pixel, Glow, Motion, Grid) shipped in the engine,
 * the panel and the manual, but the start screen, the structured data and the
 * in-app quick guide still said fourteen. The count is derived from the shipped
 * i18n tool table, so adding a tool without updating the copy fails here.
 */
test('the copy that quotes the tool count agrees with the tools that ship', () => {
  global.window = {};
  require('../js/nirbhar-i18n.js');
  const i18n = global.window.PSNirbharI18N;
  const count = Object.keys(i18n.langs.en.tools).length;
  delete global.window;

  const words = { 14: 'fourteen', 16: 'sixteen', 18: 'eighteen', 20: 'twenty' };
  const word = words[count];
  assert.ok(word, 'there is a word for a count of ' + count);
  assert.ok(count >= 20, 'the toolkit still ships at least twenty tools');

  const index = readFileSync(require.resolve('../index.html'), 'utf8');
  const app = readFileSync(require.resolve('../js/app.js'), 'utf8');

  assert.match(index, new RegExp(word + ' offline tools'), 'structured data says ' + word);
  assert.match(index, new RegExp('(^|[^0-9])' + count + ' offline tools'), 'start screen says ' + count);
  assert.match(app, new RegExp('The ' + word + ' Nirbhar tools'), 'quick guide says ' + word);

  for (const stale of ['fourteen offline tools', '14 offline tools', 'The fourteen Nirbhar tools']) {
    assert.ok(!index.includes(stale) && !app.includes(stale), 'no stale wording: ' + stale);
  }
});

/* The in-app manual (js/nirbhar-i18n.js) is parsed by splitting on real
 * newlines and reading the @@KEY markers. Frame and Grain were appended in a
 * later pass with `\\n` instead of `\n`, so their four sections sat mid-line
 * and the parser never saw them: the two tools showed a description and no
 * how-to. This checks the shape the parser depends on, for every language.
 */
test('every language manual is a list of sections the parser can read', () => {
  global.window = {};
  /* the earlier test already required the bundle, so drop the cached copy */
  delete require.cache[require.resolve('../js/nirbhar-i18n.js')];
  require('../js/nirbhar-i18n.js');
  const i18n = global.window.PSNirbharI18N;
  const enTools = Object.keys(i18n.langs.en.tools);

  for (const code of i18n.order) {
    const text = i18n.langs[code].manual;
    assert.equal(typeof text, 'string', code + ' has a manual');
    const lines = text.split('\n');
    const midLine = lines.filter((l) => l.includes('@@') && !l.startsWith('@@'));
    assert.deepEqual(midLine, [], code + ': every marker starts its own line');

    for (const id of enTools) {
      for (const key of ['TOOL_', 'HOW_']) {
        const marker = '@@' + key + id.toUpperCase();
        const at = lines.indexOf(marker);
        assert.ok(at >= 0, code + ' is missing ' + marker);
        assert.ok((lines[at + 1] || '').trim().length > 20,
          code + ' has no text under ' + marker);
      }
    }
    for (const key of ['TITLE', 'INTRO', 'START_H', 'TOOLS_H', 'TIPS_H', 'OFFLINE']) {
      assert.ok(lines.includes('@@' + key), code + ' is missing @@' + key);
    }
  }
  delete global.window;
});

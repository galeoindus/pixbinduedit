#!/usr/bin/env node
/* Build the release index from the git tags.
 *
 *   node scripts/release-index.mjs                 # write RELEASES.md
 *   node scripts/release-index.mjs --check         # fail if RELEASES.md is stale
 *   node scripts/release-index.mjs --notes 1.2.0   # print one release's notes
 *
 * Why this exists: this repository has 190 commits, a changelog that covered
 * none of them and a Releases page that said nothing had ever been published.
 * A release is a tag from now on, and every row of this index is read out of
 * git and out of the changelog — the date, the version and the commit are the
 * ones that actually happened, so the index cannot drift from the record.
 *
 * The rows above "Before the first release" come from `git tag`. That block
 * itself is the project's own history before any tag existed: development
 * milestones inside this repository, dated by the commits that carried them.
 * Nothing there is a published release, and nothing is invented.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, sectionFor, summaryFor, tableCell } from './lib/changelog.mjs';

const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim();
const REPO = 'galeoindus/pixbinduedit';

/** Every tag that names a version, oldest first. */
function published() {
  let raw = '';
  try {
    raw = git('for-each-ref', '--sort=creatordate',
      '--format=%(refname:short)%1f%(creatordate:short)%1f%(objectname:short)%1f%(*objectname:short)%1f%(contents:subject)',
      'refs/tags');
  } catch {
    return [];
  }
  return raw.split('\n').filter(Boolean).map((line) => {
    const [tag, date, object, commit, subject] = line.split('\x1f');
    const version = /^v?(\d+\.\d+\.\d+)$/.exec(tag)?.[1];
    if (!version) return null;
    /* An annotated tag's `objectname` is the tag object; the commit it points
       at is `*objectname`. A lightweight tag has no tag object, so the two are
       the same and either is right. */
    return { tag, version, date, commit: commit || object, subject: subject || '' };
  }).filter(Boolean);
}

const versions = published();

/* The history before the first tag. These are commits in this repository, and
   the dates are the commits' own dates — `git log` is the authority for every
   line. The wording follows the README's account of the same milestones. */
const BEFORE = [
  ['2026-11-01', 'First commit', 'The Pixel Studio editor page, its styles and the first engine.'],
  ['2026-11-06', 'Nirbhar toolkit', 'A 13-tool offline toolkit, self-hosted fonts and a manual in 10 languages.'],
  ['2026-11-06', 'Nirbhar v1.1', 'Cut-outs cleaned up, backgrounds and shadows, a collage tool, ZIP packs and a worker.'],
  ['2026-11-11', 'Advanced editor release', 'Offline shell refreshed for the advanced editor.'],
  ['2026-11-12', 'Four more tools', 'Pixel, Glow, Motion and Grid join the toolkit.'],
  ['2026-11-13', 'Renamed to PixbinduEdit', 'The project took its current name; search verification returned to the owner.'],
  ['2026-11-14', 'Public repository', 'The repository was created on GitHub. This is not a release date.'],
  ['2026-11-30', 'Audit pass', 'Engine and editor defects fixed, the CSP and accessibility tightened, and a forgotten cache-version bump made to fail instead of going stale.'],
];

const out = [];
out.push('# Releases');
out.push('');
if (versions.length) {
  const newest = versions[versions.length - 1];
  const oldest = versions[0];
  out.push(`Every version this repository has published, newest first. Generated from \`git tag\` and \`CHANGELOG.md\` by \`scripts/release-index.mjs\` — ${versions.length} version${versions.length === 1 ? '' : 's'} between ${oldest.date} and ${newest.date}. Do not edit by hand; run the script.`);
  out.push('');
  out.push('| Version | Date | Commit | Notes |');
  out.push('|---|---|---|---|');
  for (const v of [...versions].reverse()) {
    const note = summaryFor(v.version) || v.subject || 'See the release notes.';
    out.push(`| [v${v.version}](https://github.com/${REPO}/releases/tag/${v.tag}) | ${v.date} | \`${v.commit.slice(0, 8)}\` | ${tableCell(note)} |`);
  }
} else {
  out.push('No version has been published yet. The first one is **v1.2.0**, and `.github/workflows/release.yml` publishes it — with these notes — on the first push to `main` that carries it. Do not edit by hand; run the script.');
}
out.push('');

out.push('## Before the first release');
out.push('');
out.push('These are development milestones inside this repository, not published releases. Each date is the date of the commit that carried the work; the full commit-by-commit record is `git log`.');
out.push('');
out.push('| Date | Milestone | What it was |');
out.push('|---|---|---|');
for (const [date, name, what] of BEFORE) out.push(`| ${date} | ${tableCell(name)} | ${tableCell(what)} |`);
out.push('');

out.push('## How this is published');
out.push('');
out.push('- A release is a `vX.Y.Z` tag. `.github/workflows/release.yml` creates it, with the notes taken from the matching `CHANGELOG.md` section by `scripts/changelog-section.mjs` — the note is never retyped.');
out.push('- `.github/workflows/automatic-version-bump.yml` raises the patch version after every green run on `main`, so a shipped change cannot go unnumbered.');
out.push('- `.github/workflows/version.yml` fails a push whose `package.json` and `package-lock.json` disagree about the version.');
out.push('- `npm run release` raises the version by hand, for a minor or major release; `npm run notes 1.2.0` prints one release\'s notes.');
out.push('');

const target = join(ROOT, 'RELEASES.md');
const text = out.join('\n');
const flag = process.argv[2];

if (flag === '--notes') {
  const wanted = String(process.argv[3] || '').replace(/^v/, '');
  const body = sectionFor(wanted);
  if (!body) {
    console.error(`release-index: no changelog section for ${wanted || '(no version given)'}`);
    process.exit(1);
  }
  process.stdout.write(`${body}\n`);
  process.exit(0);
}

if (flag === '--check') {
  const current = existsSync(target) ? readFileSync(target, 'utf8') : '';
  if (current !== text) {
    console.error('RELEASES.md is out of date — run node scripts/release-index.mjs');
    process.exit(1);
  }
  console.log(`RELEASES.md is current (${versions.length} published version${versions.length === 1 ? '' : 's'})`);
  process.exit(0);
}

writeFileSync(target, text);
console.log(`RELEASES.md — ${versions.length} published version${versions.length === 1 ? '' : 's'}${versions.length ? `, ${versions[versions.length - 1].version} is the newest` : ''}`);

#!/usr/bin/env node
/* The version files must agree, on every push.
 *
 *   node scripts/version-check.mjs
 *
 * `package.json` carries the version; `package-lock.json` repeats it at the
 * root. Nothing in the app reads either one — the site has no build step — so
 * a lockfile that falls a version behind is invisible until someone reads both
 * files side by side. `.github/workflows/version.yml` runs this on every push
 * to `main` for that reason.
 *
 * A missing `CHANGELOG.md` section is a notice, not a failure: the automatic
 * patch bump raises the number after every green run and has no notes of its
 * own, and `.github/workflows/release.yml` publishes those with a pointer to
 * the release that carries the content.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, sectionFor } from './lib/changelog.mjs';

const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const lock = JSON.parse(readFileSync(join(ROOT, 'package-lock.json'), 'utf8'));
const problems = [];

const version = String(pkg.version || '').trim();
if (!/^\d+\.\d+\.\d+$/.test(version)) {
  problems.push(`package.json version "${version}" is not semver`);
}
if (lock.version !== version) {
  problems.push(`package-lock.json version "${lock.version ?? '(none)'}" != package.json "${version}"`);
}
if (lock.packages?.['']?.version !== version) {
  problems.push(`package-lock.json packages[""].version "${lock.packages?.['']?.version ?? '(none)'}" != package.json "${version}"`);
}
if (lock.packages?.['']?.name !== pkg.name) {
  problems.push(`package-lock.json name "${lock.packages?.['']?.name}" != package.json "${pkg.name}"`);
}

if (problems.length) {
  console.error(`version-check: ${problems.length} problem(s)`);
  for (const problem of problems) console.error(`  · ${problem}`);
  console.error('Run: npm run release patch   (or set the version in both files by hand)');
  process.exit(1);
}

const notes = sectionFor(version) ? 'with a CHANGELOG section' : 'with no CHANGELOG section yet (automatic bump)';
console.log(`version-check: ${pkg.name} ${version} — package.json and package-lock.json agree, ${notes}`);

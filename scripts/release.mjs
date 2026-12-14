#!/usr/bin/env node
/* Raise the release version.
 *
 *   npm run release           # 1.2.0 -> 1.2.1
 *   npm run release minor     # 1.2.0 -> 1.3.0
 *   npm run release major     # 1.2.0 -> 2.0.0
 *   npm run release 1.4.0     # set it outright
 *
 * The version lives in two files that must agree: `package.json` and the root
 * entry of `package-lock.json`. They were bumped by hand until now, which is
 * how a lockfile ends up one version behind the package it describes. This
 * writes both through a temp file and a rename, then reads them back and
 * refuses to continue if they disagree.
 *
 * The app has no build step and no version marker in the pages — the service
 * worker's cache version is a fingerprint of the shell, not of the release, and
 * `scripts/shell-fingerprint.mjs` owns that. So this script touches the two
 * version files and nothing else.
 */
import { readFile, writeFile, rename } from 'node:fs/promises';
import { join } from 'node:path';
import { ROOT } from './lib/changelog.mjs';

const pkgPath = join(ROOT, 'package.json');
const lockPath = join(ROOT, 'package-lock.json');
const pkg = JSON.parse(await readFile(pkgPath, 'utf8'));
const lock = JSON.parse(await readFile(lockPath, 'utf8'));

const current = String(pkg.version || '').trim();
const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(current);
if (!match) throw new Error(`package.json version is not semver: "${current}"`);

const wanted = String(process.argv[2] || 'patch').toLowerCase();
let next;

if (/^\d+\.\d+\.\d+$/.test(wanted)) {
  next = wanted;
} else if (['patch', 'minor', 'major'].includes(wanted)) {
  let [major, minor, patch] = match.slice(1).map(Number);
  if (wanted === 'major') { major += 1; minor = 0; patch = 0; }
  else if (wanted === 'minor') { minor += 1; patch = 0; }
  else { patch += 1; }
  next = `${major}.${minor}.${patch}`;
} else {
  throw new Error(`unknown release kind "${wanted}" — use patch, minor, major or an exact version`);
}

if (next === current) throw new Error(`already at ${current}`);

pkg.version = next;
lock.version = next;
if (lock.packages?.['']) lock.packages[''].version = next;

async function writeJsonAtomic(path, value) {
  const tmp = `${path}.tmp`;
  await writeFile(tmp, `${JSON.stringify(value, null, 2)}\n`);
  await rename(tmp, path);
}

await writeJsonAtomic(pkgPath, pkg);
await writeJsonAtomic(lockPath, lock);

const checkPkg = JSON.parse(await readFile(pkgPath, 'utf8'));
const checkLock = JSON.parse(await readFile(lockPath, 'utf8'));
if (checkPkg.version !== next || checkLock.version !== next || checkLock.packages?.['']?.version !== next) {
  throw new Error(`version files disagree after the bump (${checkPkg.version} / ${checkLock.version})`);
}

console.log(`pixbinduedit ${current} -> ${next}`);
console.log(`Commit with: release: v${next}`);

#!/usr/bin/env node
/* Keeps the service worker's cache version honest.
 *
 * The shell is served cache-first, so a file that changes without a version bump
 * stays stale for every returning visitor until something else happens to bump
 * it. This script fingerprints the shell contents and compares it with the
 * SHELL_HASH written in sw.js; `--write` updates the hash and bumps VERSION.
 *
 *   node scripts/shell-fingerprint.mjs          # check, exit 1 on drift
 *   node scripts/shell-fingerprint.mjs --write  # record the new fingerprint
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const swPath = join(ROOT, 'sw.js');
const sw = readFileSync(swPath, 'utf8');

const start = sw.indexOf('const SHELL = [');
const end = sw.indexOf('];', start);
if (start === -1 || end === -1) {
  console.error('sw.js has no SHELL array');
  process.exit(1);
}
const shell = [...sw.slice(start, end).matchAll(/["']([^"']+)["']/g)].map((m) => m[1]);
const unique = [...new Set(shell)].sort();

const hash = createHash('sha256');
let missing = 0;
for (const entry of unique) {
  const clean = entry.replace(/^(\.\/|\/)+/, '');
  const file = join(ROOT, clean === '' ? 'index.html' : clean);
  if (!existsSync(file)) { console.error('missing shell file: ' + entry); missing++; continue; }
  hash.update(entry);
  hash.update(readFileSync(file));
}
if (missing) process.exit(1);
const fingerprint = hash.digest('hex').slice(0, 16);

const recorded = (sw.match(/const SHELL_HASH = '([^']*)'/) || [])[1];
const version = (sw.match(/const VERSION = '([^']*)'/) || [])[1];

if (process.argv.includes('--write')) {
  const next = (version.match(/(\d+)$/) || [0, '0'])[1];
  const bumped = version.replace(/\d+$/, String(Number(next) + 1));
  let out = sw.replace(/const SHELL_HASH = '[^']*'/, "const SHELL_HASH = '" + fingerprint + "'");
  out = out.replace(/const VERSION = '[^']*'/, "const VERSION = '" + bumped + "'");
  writeFileSync(swPath, out);
  console.log('sw.js: VERSION ' + version + ' -> ' + bumped + ', SHELL_HASH ' + fingerprint);
  process.exit(0);
}

if (recorded !== fingerprint) {
  console.error('the service worker shell changed but sw.js was not bumped:');
  console.error('  recorded ' + (recorded || '(none)') + ', actual ' + fingerprint);
  console.error('run: node scripts/shell-fingerprint.mjs --write');
  process.exit(1);
}
console.log('shell fingerprint ' + fingerprint + ' matches VERSION ' + version);

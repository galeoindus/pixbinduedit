/* Reading CHANGELOG.md, for the two scripts that need it.
 *
 * The changelog is the one place a release's notes are written. The GitHub
 * Release copies its section, the index quotes its first line, and neither
 * retypes it — a release note that is typed twice is a release note that says
 * two different things.
 */

import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

/**
 * A heading is either "## 1.2.0 — 2026-12-14" or "## [1.2.0] - 2026-12-14".
 *
 * The version is an argument, so every metacharacter is escaped: `1.2.0(`
 * would otherwise change the pattern instead of failing to match it.
 */
export const escapeRegExp = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Every section, keyed by version, in the order the file has them. */
export function sections(changelog = read()) {
  const found = new Map();
  for (const block of changelog.split(/^##\s+/m).slice(1)) {
    const head = block.split('\n')[0].trim();
    const match = /^\[?v?(\d+\.\d+\.\d+)\]?/.exec(head);
    if (!match) continue;
    found.set(match[1], block.slice(block.indexOf('\n') + 1).trim());
  }
  return found;
}

/** The body of one version's section, or null when the version has none. */
export function sectionFor(version, changelog = read()) {
  const wanted = String(version).replace(/^v/, '');
  const found = sections(changelog);
  if (found.has(wanted)) return found.get(wanted);
  /* The heading may carry a suffix ("## [1.2.0] — 2026-12-14"), which the map
     above already handles; this catches a version written without brackets and
     with a trailing date the regex stopped short of. */
  for (const [key, body] of found) if (key === wanted) return body;
  return null;
}

/** One line for a table cell: the first sentence of the section, collapsed. */
export function summaryFor(version, changelog = read()) {
  const body = sectionFor(version, changelog);
  if (!body) return '';
  const first = body.split(/\n\s*\n/)[0].replace(/^###.*$/m, '').replace(/^[-*]\s*/gm, '').trim();
  if (!first) return '';
  return first.replace(/\s+/g, ' ').split(/(?<=\.)\s/)[0].slice(0, 150);
}

/** A Markdown table cell: the backslash first, so `\|` cannot split the row. */
export const tableCell = (value) => String(value ?? '').replace(/\\/g, '\\\\').replace(/\|/g, '\\|');

export function read() {
  const path = join(ROOT, 'CHANGELOG.md');
  return existsSync(path) ? readFileSync(path, 'utf8') : '';
}

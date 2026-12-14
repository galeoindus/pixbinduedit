#!/usr/bin/env node
/* Print one release's section of CHANGELOG.md, ready to paste into a GitHub
 * Release.
 *
 *   node scripts/changelog-section.mjs 1.2.0
 *   node scripts/changelog-section.mjs        # the version in package.json
 *
 * Why this exists: the release note must be the same text the changelog
 * carries. A note that is retyped at publish time is a second copy that drifts
 * from the first, so `.github/workflows/release.yml` reads the note from here
 * rather than writing one.
 *
 * Exit 1 when the version has no section, so the workflow can fall back to a
 * "version bump" note instead of publishing an empty one.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, sectionFor } from './lib/changelog.mjs';

const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const version = String(process.argv[2] || pkg.version || '').replace(/^v/, '');

if (!/^\d+\.\d+\.\d+$/.test(version)) {
  console.error(`changelog-section: "${version}" is not a version`);
  process.exit(1);
}

const body = sectionFor(version);
if (!body) {
  console.error(`changelog-section: no section for ${version}`);
  process.exit(1);
}

process.stdout.write(`${body}\n`);

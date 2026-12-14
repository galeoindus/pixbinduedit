#!/usr/bin/env node
/* Give the history before v1.2.0 a release tag for every distinct change.
 *
 *   node scripts/backfill-releases.mjs --plan     # print the tag plan, change nothing
 *   node scripts/backfill-releases.mjs --apply    # rewrite CHANGELOG.md with the sections
 *
 * Why this exists: the repository shipped 194 commits before its first public
 * release, and the only record of that work was `git log`. The Releases page
 * said nothing had been published. This script reads the commits themselves and
 * numbers every distinct change as its own pre-1.0 version, so the record and
 * the releases cannot disagree: the version order is the commit order, and the
 * commit a tag points at is the commit that carried the change.
 *
 * What counts as a distinct change:
 *   - a merge commit is not a change of its own, so it is skipped;
 *   - a commit whose tree equals its parent's tree changed nothing, so it is
 *     skipped (three such commits exist, all of them empty);
 *   - a commit that repeats an earlier change — same subject, same diff once
 *     whitespace is ignored — is skipped, so eight identical "refresh
 *     screenshot" commits become one version instead of eight.
 * Nothing else is dropped. A commit that touched different lines of a file the
 * previous one touched is its own version, because it is its own change.
 *
 * The versions run v0.1.0 upwards and stop below v1.2.0, the first public
 * release. They are annotated tags dated with their own commit's date, so
 * `git tag` and RELEASES.md sort them in the order they happened.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { ROOT } from './lib/changelog.mjs';

const git = (...args) =>
  execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

/** The commit's diff with the parts that are noise removed: the blob hashes,
 *  the file headers and every whitespace-only difference. */
function changeFingerprint(sha) {
  const patch = git('show', '--pretty=format:', '--patch', '--ignore-all-space', sha);
  const kept = patch
    .split('\n')
    .filter((line) => !/^(index |--- |\+\+\+ )/.test(line))
    .join('\n')
    .trim();
  return kept;
}

/** Files, additions and deletions for one commit. */
function stats(sha) {
  const rows = git('show', '--numstat', '--pretty=format:', sha)
    .split('\n')
    .filter(Boolean);
  let files = 0;
  let added = 0;
  let removed = 0;
  for (const row of rows) {
    const [a, d] = row.split('\t');
    files += 1;
    if (a !== '-') added += Number(a);
    if (d !== '-') removed += Number(d);
  }
  return { files, added, removed };
}

/** A revision's tree. The first commit has no parent, and an empty tree is
 *  what it is compared against. */
const treeOf = (rev) => git('rev-parse', `${rev}^{tree}`).trim();

/** The parent a commit's tree is compared against; null for the first commit,
 *  which has no parent and so differs from every other commit by definition. */
const parentTreeOf = (sha) => {
  const parents = git('rev-list', '--parents', '-n', '1', sha).trim().split(/\s+/).slice(1);
  return parents.length ? treeOf(parents[0]) : null;
};

/** Every non-merge commit reachable from main, oldest first. Side branches are
 *  included: their commits are part of main's history once the pull request
 *  merged them, so their changes are part of the record too. */
function history() {
  const raw = git('log', '--reverse', '--no-merges', 'main',
    '--format=%H%x1f%ad%x1f%s', '--date=short');
  return raw.split('\n').filter(Boolean).map((line) => {
    const [sha, date, subject] = line.split('\x1f');
    return { sha, date, subject };
  });
}

/** The first release that was published normally. Anything committed after it
 *  belongs to the versions above it, not to the backfilled 0.1.x line. */
function firstReleaseCommit() {
  const tags = git('tag', '--list', 'v1.*', '--sort=creatordate').split('\n').filter(Boolean);
  return tags.length ? git('rev-parse', `${tags[0]}^{commit}`).trim() : null;
}

const isAncestorOf = (sha, rev) => {
  try {
    git('merge-base', '--is-ancestor', sha, rev);
    return true;
  } catch {
    return false;
  }
};

/** The distinct changes, oldest first, each with the version it now carries. */
export function plan() {
  const seen = new Map();
  const out = [];
  const base = firstReleaseCommit();
  let skipped = { merge: 0, empty: 0, repeat: 0, after: 0 };
  for (const commit of history()) {
    if (base && !isAncestorOf(commit.sha, base)) {
      skipped.after += 1;
      continue;
    }
    const parentTree = parentTreeOf(commit.sha);
    if (parentTree !== null && treeOf(commit.sha) === parentTree) {
      skipped.empty += 1;
      continue;
    }
    const body = git('show', '--pretty=format:%b', '-s', commit.sha).trim();
    const fingerprint = createHash('sha256')
      .update(`${commit.subject}\n${changeFingerprint(commit.sha)}`)
      .digest('hex');
    if (seen.has(fingerprint)) {
      skipped.repeat += 1;
      continue;
    }
    seen.set(fingerprint, commit.sha);
    out.push({
      ...commit,
      body,
      version: `0.1.${out.length}`,
      tag: `v0.1.${out.length}`,
      ...stats(commit.sha),
    });
  }
  const merges = Number(git('rev-list', '--count', '--merges', 'main').trim());
  skipped.merge = merges;
  return { releases: out, skipped, total: Number(git('rev-list', '--count', 'main').trim()) };
}

/** One CHANGELOG section: the commit subject is the note, the rest is context. */
function section(r) {
  const files = `${r.files} file${r.files === 1 ? '' : 's'} changed, +${r.added} −${r.removed}`;
  const lines = [`## [${r.version}] — ${r.date}`, '', `- ${r.subject}`, ''];
  if (r.body) lines.push(...r.body.split('\n').map((l) => (l ? `  ${l}` : '')), '');
  lines.push(
    `Tagged retroactively from commit \`${r.sha.slice(0, 7)}\` — ${files}.`,
    '',
  );
  return lines.join('\n');
}

const INTRO = `# Changelog

Notable changes, newest first. Every tagged version has a section here, and the
GitHub Release for a version is that section, copied by
\`.github/workflows/release.yml\` — never retyped. \`RELEASES.md\` is the index over
every version.

The \`0.1.x\` sections below were written on 2026-12-14 from the commit log by
\`scripts/backfill-releases.mjs\`: one version per distinct change made before the
first public release, in the order the commits were made. They describe the work
as it happened, not a released product.`;

const TAIL = `## About the 0.1.x versions

The repository made 194 commits before v1.2.0 and had tagged none of them. On
2026-12-14 every commit that carried a distinct change was given a retroactive
\`v0.1.x\` tag on \`main\`, in commit order, by \`scripts/backfill-releases.mjs\`.

Merge commits, commits whose tree matched their parent's (there were three, all
empty) and commits that repeated an earlier change (eight identical screenshot
refreshes) are not separate versions. Everything else is: a commit that changed
different lines is a different change. The commit behind each version is the
commit the tag points at, so \`git log\` and this file cannot disagree.
`;

/** The 1.2.0 section exactly as the file already has it. */
function firstRelease(changelog) {
  const start = changelog.indexOf('## [1.2.0]');
  if (start === -1) throw new Error('CHANGELOG.md has no 1.2.0 section');
  const rest = changelog.slice(start);
  const end = rest.indexOf('\n## ', 1);
  return (end === -1 ? rest : rest.slice(0, end)).trim();
}

function main() {
  const { releases, skipped, total } = plan();
  const apply = process.argv.includes('--apply');
  const changelog = readFileSync(join(ROOT, 'CHANGELOG.md'), 'utf8');

  if (!apply) {
    console.log(`commits on main: ${total}`);
    console.log(`merge commits skipped: ${skipped.merge}`);
    console.log(`empty commits skipped: ${skipped.empty}`);
    console.log(`repeated changes skipped: ${skipped.repeat}`);
    console.log(`commits after the first release skipped: ${skipped.after}`);
    console.log(`versions to tag: ${releases.length} (v${releases[0].version} … v${releases[releases.length - 1].version})`);
    console.log('');
    for (const r of releases.slice(0, 5)) console.log(`${r.tag}\t${r.date}\t${r.sha.slice(0, 7)}\t${r.subject}`);
    console.log('…');
    for (const r of releases.slice(-3)) console.log(`${r.tag}\t${r.date}\t${r.sha.slice(0, 7)}\t${r.subject}`);
    return;
  }

  const blocks = [INTRO, '', firstRelease(changelog), ''];
  for (const r of [...releases].reverse()) blocks.push(section(r));
  blocks.push(TAIL);
  writeFileSync(join(ROOT, 'CHANGELOG.md'), `${blocks.join('\n').replace(/\n{3,}/g, '\n\n').trim()}\n`);

  /* The tag plan goes to a file so the shell that creates the tags reads the
     same list this script used, rather than recomputing it and drifting. */
  writeFileSync(
    join(ROOT, 'scripts', '.backfill-plan.tsv'),
    releases.map((r) => [r.tag, r.version, r.sha, r.date, r.subject].join('\t')).join('\n') + '\n',
  );
  console.log(`CHANGELOG.md rewritten with ${releases.length} backfilled sections`);
  console.log(`tag plan written to scripts/.backfill-plan.tsv`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();

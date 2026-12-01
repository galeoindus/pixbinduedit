# Scheduled maintenance agent — the contract

This repository is maintained by a scheduled agent (Amigo) that runs unattended
every second day at 17:00 IST. It reviews the tree with four parallel sub-agents,
verifies their combined work locally, lands it as one commit on `main`, watches
the resulting CI run, and reports by email. This file is the contract it follows,
so a human can check any change it made against the rule it claims to obey.

There is no `package.json` here on purpose: the editor and the Nirbhar toolkit
run on the browser and on plain Node, with no build step and no dependencies at
runtime. Every check below is a script in `scripts/` or a file in `tests/`.

## The loop

1. **Sync.** Clone `main` at the current tip. If `main` moves during the run,
   rebase and re-verify.
2. **Review in four lanes, in parallel.** Four read-only sub-agents, each
   returning findings with file, line, evidence and a proposed change.
   - **Defects** — the canvas engine, layers, text effects, background removal,
     dithering, export, the service worker, the eighteen Nirbhar tools.
   - **Security and dependencies** — CSP in `_headers`, blob and data-URL
     handling, the Worker, anything that would let a pasted file execute, the
     pinned headless driver.
   - **Performance, SEO and accessibility** — the editor staying usable on a
     phone, font subsetting, `sitemap.xml` and the canonical, keyboard access to
     the toolbar, focus order, contrast, ARIA on the tool panels.
   - **Docs, tests and code quality** — `README.md` and
     `docs/NIRBHAR_MANUAL.md` against real behaviour, the manual in every
     language, tests that assert nothing, dead code.
3. **Consolidate.** Merge, dedupe, rank by (severity × certainty) ÷ risk. Only a
   reproducible symptom or a named rule violation survives.
4. **Verify locally before any push.** All of these must pass:

   ```bash
   for f in js/*.js tests/*.js sw.js; do node --check "$f"; done
   node --test tests/core.test.js
   node --test tests/nirbhar.test.js
   node --test tests/responsive.test.js
   node --test tests/manual.test.js
   node --test tests/a11y.test.js
   node scripts/weekly-audit.mjs
   ```

   A change to the canvas or the toolkit also gets `node tests/ui.js` when a
   headless browser is available; without one, say so in the report rather than
   claiming the UI was exercised.
5. **One commit.** Conventional subject, a body that says what was wrong and why
   the change fixes it. One commit per run.
6. **Push to `main`, then watch.** `gh run watch` on the run this commit started,
   bounded. Never force-push.
7. **On a red run.** Reproduce, fix, push again. Two attempts maximum, then
   revert the run's commit, open an issue with the log, and report it. A green
   `main` outranks any improvement.

## What it may change without asking

- `js/`, `css/`, `tests/`, `scripts/`, `docs/`, `sitemap.xml`, `sw.js`,
  `_headers`, workflows.
- New tests that pin a bug it just fixed.
- Font subsets, if every glyph the UI uses still renders.

## What it must never do

- Add a runtime dependency, a build step, or a CDN script. The editor must keep
  working offline from a static host.
- Break the offline shell: anything new that the page needs goes into `sw.js`.
- Weaken a test or widen a threshold to go green.
- Force-push, rewrite history, or delete a branch.
- Touch secrets, `.dev.vars`, or account ids in `wrangler.toml`.
- Regenerate or overwrite a bundled font without checking the licence in
  `fonts/OFL.txt`.

## The report

Every run ends with one email to the owner:

| Section | Content |
|---|---|
| Verdict | what landed, the commit sha, the CI result |
| Findings | every finding, kept or dropped, and why |
| Checks | the seven gates above, pass or fail |
| Next | what it deliberately left for the next run |
| Accounts | one line each for Gmail, Sentry, Analytics, Calendar, Drive — status only, no credentials |

A run that found nothing still sends the report.

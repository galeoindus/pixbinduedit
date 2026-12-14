# Changelog

Notable changes, newest first. Every tagged version has a section here, and the
GitHub Release for a version is that section, copied by
`.github/workflows/release.yml` — never retyped. `RELEASES.md` is the index over
every version.

The `0.1.x` sections below were written on 2026-12-14 from the commit log by
`scripts/backfill-releases.mjs`: one version per distinct change made before the
first public release, in the order the commits were made. They describe the work
as it happened, not a released product.

## [1.2.0] — 2026-12-14

First public release.

- Browser-based pixel-art, photo and text editor with layers, editable objects,
  effects, project save/restore and PNG, JPEG, WebP and SVG export.
- Installable, offline-capable PWA with twenty no-upload Nirbhar tools.
- No published npm application package or build step; GitHub's release source
  archives contain the static app.
- Background removal uses local colour-based tools; no third-party AI model
  code is loaded at runtime.

## [0.1.179] — 2026-12-14

- ci: rebase the version bump before pushing it to main

  The release workflow can push an index refresh while the bump job is running,
  which makes the bump a non-fast-forward push and loses the version. Rebase
  first.

Tagged retroactively from commit `61a5c95` — 1 file changed, +4 −0.

## [0.1.178] — 2026-12-14

- release: give the project a version, a changelog and a published release

  The repository had 190 commits, a 16-line changelog and no GitHub Release at
  all, so the Releases page said nothing had ever been published and the only
  record of the work was the commit log. This is the same arrangement
  veridellindo uses, adapted to a repository that has no build step and no
  version marker in its pages.

  - `package.json` carries the version (1.2.0) and the release scripts; the
    lockfile's root entry repeats it, and `scripts/version-check.mjs` fails a
    push where the two disagree.
  - `CHANGELOG.md` now has a dated section for the first public release and a
    dated list of the internal milestones that came before it — the first commit
    on 1 November 2026, the Nirbhar toolkit and v1.1 on 6 November, the advanced
    editor on 11 November, four more tools on 12 November, the rename on
    13 November, the public repository on 14 November, the audit pass on
    30 November. Every date is the date of the commit that carried the work.
  - `RELEASES.md` is the index over every version, generated from `git tag` and
    the changelog by `scripts/release-index.mjs` — never typed by hand.
  - `scripts/changelog-section.mjs` prints one version's section, so the GitHub
    Release note is the changelog's own text rather than a second copy.
  - `scripts/release.mjs` raises the version (patch, minor, major or an exact
    number) in both version files, through a temp file and a rename, and reads
    them back before it says it is done.
  - `.github/workflows/release.yml` publishes the Release for whatever version
    `main` carries, and refreshes `RELEASES.md` afterwards. It is idempotent: a
    version that already has a Release is skipped.
  - `.github/workflows/automatic-version-bump.yml` raises the patch number after
    a green run on `main`, so a shipped change cannot go unnumbered.
  - `.github/workflows/version.yml` checks the version files on every push and
    pull request.

  Two things this does not copy from veridellindo, because they do not apply
  here: there is no build stamp to verify (the site is static), and the service
  worker's cache version is a fingerprint of the shell owned by
  `scripts/shell-fingerprint.mjs`, not a release number.

  The index-refresh commit that `release.yml` pushes carries `[auto-version]` in
  its subject. Without that marker the bump workflow would treat the refresh
  push's green CI as a reason to raise the version again, publish again, and
  never stop.

Tagged retroactively from commit `0ba3eb4` — 13 files changed, +644 −15.

## [0.1.177] — 2026-12-14

- docs: mark first release as pending

  The repository has no published tags or releases. Describe v1.2.0 as a proposal instead of claiming an unpublished release.

  Co-authored-by: copilot-swe-agent[bot] <198982749+Copilot@users.noreply.github.com>

Tagged retroactively from commit `ce0079c` — 2 files changed, +12 −10.

## [0.1.176] — 2026-12-14

- docs: complete public release information

  Document the first GitHub release, current v1.2.0 version, source dates and the static-app distribution model. Refresh the PWA metadata and correct stale toolkit counts.

  Co-authored-by: copilot-swe-agent[bot] <198982749+Copilot@users.noreply.github.com>

Tagged retroactively from commit `3df2e38` — 6 files changed, +36 −5.

## [0.1.175] — 2026-12-14

- fix: address supply-chain security findings

  Remove the unverified remote AI model loader, tighten CSP, and pin Wrangler with a lockfile for Pages deployment.

  Co-authored-by: copilot-swe-agent[bot] <198982749+Copilot@users.noreply.github.com>

Tagged retroactively from commit `1de55ac` — 11 files changed, +2177 −127.

## [0.1.174] — 2026-12-12

- feat(brush): paint brush with five parameters and a brush meter

  A real paint brush beside the pen, built the way the raster editors that
  came before it build one: a stroke is a stream of dabs, and four numbers
  describe them.

  - Size 1-128 px, hardness (solid core to soft edge), flow (the ink in one
    dab) and spacing (the gap between dabs, as a percentage of the size).
    Flow and opacity do different jobs: overlapping dabs build up, opacity
    caps the finished stroke.
  - Stabiliser: the stroke is drawn at a point that lags the pointer, so
    tremor averages out. Applies to pen and eraser too.
  - Presets for the five jobs a brush is used for: Ink, Airbrush, Marker,
    Pixel (hard square) and Charcoal; round or square tip; stylus pressure
    can drive size, flow or both.
  - Brush meter: a DOM ring the size of the dab follows the cursor, an inner
    disc shows hardness, the tag reads size and flow, and a bar shows live
    stylus pressure. It is not canvas drawing, so a pointer move no longer
    forces a stage repaint.
  - Brush panel: a second meter that draws the dab and a sample stroke with
    the settings in force, on a checkerboard, so hardness and flow are seen
    before the canvas is touched.
  - Size slider 1-128 in the quick bar, `[`/`]` step and Shift steps by ten;
    B selects the brush, P the pen.

  Tests: 12 tools, 9 tabs, 9 panes; new UI checks for the panel driving the
  quick bar, a painted stroke, a preset and the cursor meter. All suites
  pass (core, manual, responsive, a11y, UI).

Tagged retroactively from commit `ce7f04e` — 7 files changed, +498 −29.

## [0.1.173] — 2026-12-07

- chore(seo): add Google Search Console verification tag

  Both consoles now sit together in the head: the Google site-verification
  token and Bing's msvalidate.01. The shell fingerprint is bumped because
  index.html is part of the precached shell.

Tagged retroactively from commit `cbe386e` — 2 files changed, +6 −4.

## [0.1.172] — 2026-12-07

- chore(sw): bump the shell fingerprint for the head change

  The verification tag changed index.html, which is part of the precached
  shell, so the audit asked for a fingerprint bump. VERSION goes to v24.

Tagged retroactively from commit `e0bb5a9` — 1 file changed, +2 −2.

## [0.1.171] — 2026-12-07

- chore(seo): add Bing Webmaster Tools verification tag

  Bing verifies this property with the msvalidate.01 meta tag; it belongs in
  the head beside the canonical link.

Tagged retroactively from commit `6cd3ef0` — 1 file changed, +3 −0.

## [0.1.170] — 2026-12-07

- chore(seo): remove Google Search Console verification tag

  The site-verification token is being re-issued; drop the old meta tag so a
  fresh one can be added from Search Console without a stale token in the head.

Tagged retroactively from commit `0cbafc8` — 1 file changed, +1 −3.

## [0.1.169] — 2026-12-02

- docs: every connected account read once a day, and say where the writes stop

  The contract covered the repository, the GitHub account, the inbox and Search
  Console. It said nothing about the rest of the accounts the work actually runs
  on — Analytics, Sentry, Linear, Calendar, Tasks, Drive, Docs, Sheets, Slides,
  Meet, Figma, Canva, Excalidraw, BigQuery — so a run had no standing instruction
  to look at them, and no rule about what it may touch.

  Add a section that names each account and what is read from it, and one line
  that settles the boundary: read only, nothing created or changed in Calendar,
  Tasks, Linear, Docs, Sheets, Slides or Drive. A finding that would need one of
  those is named in the report and left for the owner.

  The single exception is Search Console, where the site's own health is
  administered: after a crawl defect is fixed here the run resubmits the sitemap,
  and a live site with no property gets one registered so the next run has
  something to read. Both are named in the report.

  An account with no data gets one line saying so, and a number is only reported
  if a tool returned it.

  No code changes.

Tagged retroactively from commit `eece93f` — 1 file changed, +32 −0.

## [0.1.168] — 2026-12-02

- docs: answer the mail, do not park a draft

  The inbox rule ended with "drafted and left for the owner". That is a queue
  nobody clears: the mail still sits there, and the owner has to finish work the
  agent already did the thinking for.

  Remove the draft path. A message that needs an answer gets one. Where the answer
  turns on a decision only the owner can make, the reply says so in its own words
  — the facts it can verify, the decision named as his, and no commitment made on
  his behalf — and the chat report tells him a decision is waiting. The reply
  still goes out; nothing is left parked.

  The report row now asks for what was answered and to whom, rather than what was
  left behind.

  No code changes.

Tagged retroactively from commit `ccd8572` — 1 file changed, +7 −3.

## [0.1.167] — 2026-12-02

- docs: report in the chat, and add Search Console and the inbox to the contract

  Two things the contract got wrong about how this actually runs.

  It said every run ends with a report email. The owner does not want mail from
  this agent: he wants his inbox watched, and an answer sent only when a message
  needs one, written to fit that message. So the report now goes to the chat in
  Hindi, and a new section states the rules for a reply — the language of the
  message it answers, only verifiable facts, and nothing he would not send
  himself. Money, contracts, legal, medical, tax and anything personal are
  drafted for him, never sent.

  It also said nothing about Search Console, which is where a defect shows up
  before anyone reports it. A new section reads indexing state by URL
  inspection, sitemap submitted/indexed/errors, coverage and crawl problems
  including anything Googlebot was refused, and the top queries — and requires
  the fix to land in this repository rather than in a Search Console setting.

  No code changes; no version bump.

Tagged retroactively from commit `125e77d` — 1 file changed, +46 −9.

## [0.1.166] — 2026-12-02

- docs: back to English, and say plainly what the run now covers

  The previous revision put this contract in Hindi. The owner has since asked
  for English everywhere, so it is rewritten in English, and the two additions
  that revision introduced are kept because they were the point of it.

  Added to the contract:
  - the scope is the whole tree, not the code: HTML, JavaScript, CSS, Python,
    YAML, JSON, Markdown, fonts and images, the service worker,
    sitemap/robots/headers/redirects, and the folder layout; a file nothing
    imports is a finding
  - the GitHub side of the repository: issues are reproduced and answered,
    pull requests are reviewed and commented but never merged, branches are
    reported but never deleted, and mentions are found by listing issues and
    pull requests because the notifications API answers 403 with this token
  - a GitHub row in the report, and a language section fixing all output to
    English

  No code changes; no version bump.

Tagged retroactively from commit `385ae8f` — 1 file changed, +107 −74.

## [0.1.165] — 2026-12-02

- docs: write the maintenance contract in Hindi, and cover the whole tree and the account

  The contract was written in English and stopped at the code. Two gaps
  mattered. It never said the review covers every file type in the tree, so a
  CSS, a Python script or a folder structure could sit outside it. And it never
  said the run also tends the GitHub side of the repository — issues, pull
  requests, branches and mentions — which is most of what the owner actually
  has to answer.

  Rewrite it in Hindi, in Devanagari, because the report it describes is read
  in Hindi and the rules are worthless if the person they bind cannot read
  them. Commit messages stay English: `git log` is read by everyone, and the
  existing history is English.

  New in the contract:
  - the scope is the whole tree: HTML, JS, CSS, Python, YAML, JSON, Markdown,
    assets, service worker, sitemap/robots/headers, and the folder layout;
    a file nothing imports is a finding, not a neutral fact
  - the GitHub surfaces: issues are reproduced and answered, pull requests are
    reviewed and commented but never merged, branches are reported but never
    deleted, mentions are found by listing issues and PRs because the
    notifications API is not reachable with this token (403)
  - closing rules for an issue or a pull request, and the report gained a
    GitHub section

  No code changes; no version bump.

Tagged retroactively from commit `1bb0409` — 1 file changed, +86 −83.

## [0.1.164] — 2026-12-01

- docs: write down the maintenance contract the scheduled agent follows

  Maintenance here has been done by hand and by one-off audit runs, so the
  rules lived in whoever last ran them: which checks gate a push, what may be
  changed without asking, and what must never be touched. A scheduled agent
  that runs unattended every second day needs those rules in the tree, not in
  a prompt somewhere else, because a human has to be able to check a commit
  against the rule it claims to obey.

  The file states the loop (sync, four parallel review lanes, consolidate,
  verify locally, one commit, push, watch CI, bounded repair), the exact
  commands that gate a push in this repository, the change set allowed
  without asking, the hard limits (no force-push, no weakened tests, no
  secrets, no generated pack hand-edited), and the shape of the run report.

  No code changes; no version bump.

Tagged retroactively from commit `4d8fd98` — 1 file changed, +85 −0.

## [0.1.163] — 2026-11-30

- CI: pin the headless driver so a new major cannot turn main red

  The browser job installed a bare `puppeteer-core`, which resolves to whatever
  was published last. A new major could break the UI suite with no change in this
  repository, and the red run would read as a broken editor rather than a new
  driver. Pinned to the major that actually drove the full suite here (24.43.1),
  and re-ran tests/ui.js against it before committing: all checks pass.

Tagged retroactively from commit `b93bb5f` — 1 file changed, +6 −1.

## [0.1.162] — 2026-11-30

- Security headers: isolate the browsing context, drop a dead policy token

  Three changes to _headers, all verified in Chromium against a local server
  serving this exact file (12 fonts load, the Nirbhar hub opens all 20 tools, no
  console errors, no CSP violations).

  Cross-Origin-Opener-Policy and Cross-Origin-Resource-Policy are now
  same-origin. Nothing here opens a popup it keeps a handle on — there is no
  window.open and no OAuth flow — and nothing on this host is meant to be
  embedded elsewhere, so both cost nothing and close a cross-window path into
  the canvas.

  interest-cohort is gone from Permissions-Policy: it only ever applied to
  Chrome's discontinued FLoC experiment, so no browser reads it.

  HSTS stays out on purpose, and the file now says why: it belongs to the zone's
  Cloudflare SSL/TLS setting, and declaring it in both places sends the header
  twice because Pages joins repeated values.

  Also fixes a trap in that file. `/*` on its own line is the "every path"
  pattern, not a comment opener, and Pages reads every indented line in the block
  as a header — so a comment written inside the block becomes a header named
  after the comment. All explanation moved into the `#` block above, and
  scripts/weekly-audit.mjs now checks the rule block line by line (name: value
  only) and requires the two new headers, so CI catches the next one.

Tagged retroactively from commit `63a30db` — 2 files changed, +41 −4.

## [0.1.161] — 2026-11-30

- Accessibility: give the workspace a heading, make the status hint readable

  Both were measured with axe-core in Chromium against the running editor, not
  guessed.

  The only <h1> on the page lives in the start screen, which is a dialog hidden
  as soon as a document opens, so every screen after the first had no top-level
  heading: axe reported `page-has-heading-one` on the workspace, on the Nirbhar
  hub and on the export dialog. The wordmark is the app's title, so it becomes
  the heading. Its default margin is reset, or the fixed 52px top bar grows.

  The status-bar hint was #59627a: 2.90:1 on the panel behind it, under the
  4.5:1 AA floor for 11px text. #8792a8 measures 5.63:1 on --panel and 5.16:1 on
  --raise, so it still reads as secondary to --muted without being unreadable.

  Two regression tests hold both: the heading and its margin reset, and the
  computed contrast ratio of the hint against both backgrounds.

  Re-run afterwards: axe clean on all three views, top bar still 52px, no
  horizontal overflow at 390px, and the UI suite passes.

Tagged retroactively from commit `34317be` — 5 files changed, +59 −7.

## [0.1.160] — 2026-11-30

- Performance: cut the two costs a measurement proved were real

  A measured profile (headless Chromium, cache off, 4x CPU throttle) found the
  hot paths. These are the ones fixed here, with the numbers that motivated them.

  - Undo copied every layer's pixel buffer into a new ImageData before putting it
    back. putImageData already copies into the canvas, so the history buffer was
    never at risk: 390 ms per undo on a 2048x2048 four-layer document, now one
    call.
  - A pointermove can arrive several times per frame, and each one composited
    every layer and rewrote three canvas sizes. Drawing now queues one render per
    animation frame: 26.7 fps during a drag against 53-60 idle, and six
    pointermoves inside one frame used to mean six full renders.
  - Flood fill pushed four numbers per visited pixel onto a plain Array. One
    preallocated Int32Array index buffer instead: 588 ms -> 452 ms for a full
    1024x1024 fill in the same process.
  - The resample kernel allocated a fresh four-element array for every output
    pixel in both passes; four scalars now. This is the largest single term in
    every toolkit preview refresh.
  - Opening a toolkit tool waited for the 446 KB manual bundle: the first tool
    open took 4.5 s on a throttled phone. The dialog opens immediately from the
    English strings in the file and the bundle arrives in the background; only the
    manual itself waits for it.

  Two test assertions moved with the behaviour (the manual still waits for the
  bundle; the drag now coalesces into a frame). sw.js v22.

  Still open from the same profile, and deliberately not rushed: snapshot() reads
  and diffs every layer on every pushHistory (674 ms at 2048x2048), boot() builds
  a full 1024x1024 document before the first stroke is accepted, historyDepth()'s
  floor of four overrides the undo budget on large documents, and the toolkit
  preview still runs its pipeline on the main thread instead of the worker.

Tagged retroactively from commit `a956b88` — 7 files changed, +54 −18.

## [0.1.159] — 2026-11-30

- Stop the deploy workflow from going red on every push

  Three pushes in a row produced a failed `deploy` run, because the Cloudflare
  secrets are not set — and before that fix, the same job reported success while
  publishing nothing, which is how the live site fell two weeks behind.

  Neither signal was useful, so the push trigger is gone. The workflow now runs
  only when dispatched by hand, which means a push no longer claims to publish
  anything and nothing can fail for a credential that is not there. The comment at
  the top says exactly how to turn push deploys back on: add the two secrets and
  uncomment the `push:` trigger.

  The site is published through the Cloudflare integration in the meantime, and
  the latest deployment (746a72d) is live.

Tagged retroactively from commit `30af13b` — 1 file changed, +16 −10.

## [0.1.158] — 2026-11-30

- Accessibility and structure: name what the screen reader could not

  Found by dumping the accessibility tree in Chromium at 1440x900 and 360x640.

  - The start screen is a modal, but the editor behind it stayed in the
    accessibility tree: a screen reader read both screens at once, tabs, sliders
    and canvas included. #start is now role=dialog aria-modal, #app starts
    aria-hidden and inert, and dismissing the start screen clears both.
  - The drawing surface had no name and no role: three bare "Canvas" nodes. The
    main canvas is role=img with a label that follows the document size, and the
    background and overlay canvases are aria-hidden.
  - Two identical complementary landmarks (the tool rail and the panel) could not
    be told apart; both are now labelled.
  - The zoom buttons were named by their glyph ("−", "+"); they carry aria-label.
  - Panel section headings were h4 with no h2 above them; they now declare
    aria-level=2 so the outline reads correctly.
  - The save status changes silently; it is a polite live region now.
  - The Nirbhar dialogs render translated text with no lang attribute, so Hindi
    and Tamil were read with the English voice; the modal carries the language,
    as the manual already did.
  - The Nirbhar "Source" select had no accessible name (a span where a label was
    needed).
  - Two shadow sliders were named "X" and "Y" with no context.
  - Two tools shared one icon glyph, so Nirbhar ID and Nirbhar Frame looked the
    same in the panel.
  - The 404 page's footer sat inside main, so it was not a contentinfo landmark.
  - softwareVersion said 6; the engine says 1.3.0.
  - The README still described seven tabs (there are eight), wrangler.toml named
    a product that no longer exists and a `npm run deploy` script there is no
    package.json for, and two manual paragraphs described behaviour the dialog
    does not have.

  sw.js is bumped to v21 for the shell change.

Tagged retroactively from commit `746a72d` — 9 files changed, +83 −50.

## [0.1.157] — 2026-11-30

- Toolkit: twelve defects where the dialog and the engine disagreed

  Found by auditing all twenty tools against the engine that runs them.

  - Seal's preview was 3-4x wrong: the text size and the tiling gaps are image
    pixels, and run() ignored the preview scale, so the thumbnail showed a
    watermark far larger and sparser than the export.
  - Grain's cell size had the same problem: 264 cells across a 1600px export
    against 77 across its 460px thumbnail.
  - Sprite-sheet preview read the top-left corner of the layer: getImageData was
    asked for img.width (the thumbnail) from the full-size layer canvas.
  - Frame's "Inside the picture" ignored the width slider entirely (opts.width was
    forced to 0), so moving it changed nothing. The band is now the width, and a
    selection is still honoured.
  - Pixelate's note reported the block grid as the pixel size: a 400x300 result
    was announced as "50x38 pixels".
  - Pixelate's outline was measured in output pixels, so "width 1" was a hairline
    one eighth of an art pixel; it now counts art pixels.
  - Cut seeded the flood from the entire border ring, so a subject touching the
    frame edge had a 1px bite taken out of it.
  - Cut's corner key was the plain average of all four corners, so a subject
    owning two of them dragged the key colour off and the tool removed 4% of a
    60% background. Corners that disagree with the median are now dropped.
  - Grid's frame gap was passed unscaled, so the previewed frames were not the
    exported ones.
  - Tone's screen angle ran to 90, where 90 is the same screen as 0.
  - Zoom's Kernel list hid two kernels the engine supports (bilinear, eagle), and
    Paper's Page list hid the story size.
  - Art's Posterize slider started at 1, which the engine clamps to 2.

  Three regression tests cover the cutout edge, the poisoned corner and the
  pixelate note.

Tagged retroactively from commit `c640fac` — 3 files changed, +88 −21.

## [0.1.156] — 2026-11-30

- README: describe the files that actually ship

  The layout block listed tests/ui.js twice, still said the browser test is run by
  hand (CI runs it now), and was missing _headers, .gitignore, fonts/OFL.txt,
  scripts/shell-fingerprint.mjs and docs/preview-mobile.png.

Tagged retroactively from commit `94e62eb` — 1 file changed, +7 −5.

## [0.1.155] — 2026-11-30

- Make a forgotten cache-version bump fail instead of going stale

  The shell is served cache-first, so a shell file that changes without a new
  VERSION stays stale for every returning visitor, with no expiry and no
  revalidation. That is invisible: the audit checked that the shell files exist,
  never that the version still described them.

  sw.js now carries SHELL_HASH, a fingerprint of every shell file's contents.
  scripts/shell-fingerprint.mjs checks it and, with --write, records the new
  fingerprint and bumps VERSION; weekly-audit (run by CI on every push and by the
  daily health run) fails when the two disagree. Proven by touching js/core.js:
  the audit reports "the service worker shell changed but sw.js was not bumped".

  Also fixes the audit's own anchor: it searched for 'const SHELL', which matched
  SHELL_HASH, so the quoted words in the comment above the array were being read
  as precache entries.

  VERSION is now v20, covering the manifest and screenshot changes from the last
  commit that had gone out without a bump.

Tagged retroactively from commit `d44ec38` — 3 files changed, +92 −3.

## [0.1.154] — 2026-11-30

- Keep the AI cut-out tool working under the new CSP

  The policy added last round allowed scripts only from this origin, which blocked
  the beta "AI remove background" tool: it imports @huggingface/transformers from
  jsDelivr and downloads the segmentation model from Hugging Face on first use.
  The import would have thrown and the tool would have fallen back to the local
  colour-based remover without ever working, on a feature the README advertises.

  script-src now also allows cdn.jsdelivr.net and 'wasm-unsafe-eval' (the ONNX
  runtime the model runs on compiles WASM), connect-src allows the two Hugging
  Face hosts, and worker-src allows blob: for the worker it spawns. Nothing else
  changed: no inline script, no other third-party origin. Re-tested in Chromium
  with the exact policy from _headers: the editor boots, the twelve fonts load,
  the toolkit dialogs open, the JSON-LD is not blocked, zero violations.

  The README now names those two hosts, so the one feature that touches the
  network is documented rather than surprising.

Tagged retroactively from commit `d402da1` — 2 files changed, +16 −8.

## [0.1.153] — 2026-11-30

- Close the last six items: handles, history, print, licence, CI and screenshots

  - Object handles and the selection box now follow the object's rotation. They
    were drawn from the unrotated bounds, so after a rotate the box no longer
    touched the artwork and the handle you grabbed was nowhere near the point
    that resized the object. Hit-testing reads the same function, so drawing and
    dragging now agree.
  - Arrow-key nudging writes one history entry per burst instead of one per key
    repeat: holding an arrow key took a full snapshot (getImageData of every
    layer plus a stringify of the objects) ~30 times a second and destroyed the
    undo history in about a second.
  - Removed the two transform-based .side rules that the height-based block later
    overrode, so the compact sheet has one mechanism instead of three that
    contradicted each other.
  - Added print styles: the app is a fixed-height shell with overflow hidden, so
    printing gave one clipped screenful with the panels cut off. Print now hides
    the chrome and puts the artboard on the page.
  - :focus-visible gains scroll-margin-block, so a control that takes focus under
    the fixed top bar scrolls clear of it (WCAG 2.2 2.4.11).
  - fonts/OFL.txt: the full SIL Open Font License 1.1 text, with the copyright
    line embedded in each of the twelve fonts, which is what the licence asks a
    redistributor to pass on. fonts/README.md and the font table point at it.
  - ci.yml gains a browser job: tests/ui.js boots the real editor in Chromium and
    drives every control, and no workflow had ever run it. The runner image ships
    Chrome, so only puppeteer-core is installed.
  - The manifest now carries a real narrow screenshot (780x1688, captured from the
    app at 390x844) beside the wide one, so the install prompt can show both.

  Verified: 62 engine, 25 responsive, 14 accessibility, 4 manual tests, the core
  harness, the weekly audit, and the headless browser suite with 0 page errors.

Tagged retroactively from commit `f9e8185` — 7 files changed, +174 −7.

## [0.1.152] — 2026-11-30

- Infrastructure: stop the silent deploy skip, harden the worker, add headers

  The deploy job was reporting success while publishing nothing
  - When CLOUDFLARE_API_TOKEN or CLOUDFLARE_ACCOUNT_ID is missing, the job wrote
    ready=false and emitted a notice, so every step after it was skipped and the
    run went green. Confirmed on run 46386651497: "Make sure the Pages project
    exists" and "Publish to Cloudflare Pages" both skipped, conclusion success.
    That is why the live site still serves the 13 November build. It now fails
    with a message that says nothing was published.
  - The Pages project create step swallowed every failure with `|| true`; it now
    tolerates only "already exists".

  Service worker
  - store() cached any response, including 404s and 502s, so one transient error
    on a navigation was served from the cache for as long as the version lived.
  - The cache-first branch answered a missing .js or .css with index.html, which
    the browser refuses to execute; it now fails as itself.
  - The shell listed both './' and 'index.html' for the same document, and the
    two keys drifted: navigations rewrote one, the offline fallback read the
    other, frozen at install.
  - js/nirbhar-i18n.js was precached, which defeated the lazy load added last
    turn: every first visit paid 436 KB for manuals nobody had opened. It is
    warmed after activate instead, so offline still works.
  - Cache version bumped to v19.

  Security and metadata
  - Added _headers for Cloudflare Pages: a strict CSP (verified in Chromium
    against a local server with these exact headers — the app boots, the twelve
    fonts load, the toolkit dialogs open, the JSON-LD is not blocked, zero
    violations), nosniff, a referrer policy, DENY framing and a Permissions
    Policy.
  - 404.html sent its only call to action to /pixbinduedit/, a path this host
    does not serve: the not-found page led to another not-found page.
  - The manifest gained id, lang, dir, categories, display_override and a
    screenshot, and the page's theme-color now matches the manifest and the CSS
    (#0e1116, it said #12141a).
  - The maskable icons were drawn at 76% of the canvas, which put their corners
    outside the 40% safe circle Android crops to; they are redrawn at 56%.
  - robots.txt disallowed /404.html while its own comment said nothing needed
    blocking, and the page is already noindex.

  Docs and repository hygiene
  - README: the tool table listed 14 of the 20 tools, the layout block omitted
    tests/a11y.test.js, the workflows, the scripts and wrangler.toml, and it
    described a `_redirects` mechanism that does not exist.
  - llms.txt promised twenty tools and named eighteen.
  - The manual omitted the Nearest upscaler kernel and the Remove-white cutout
    method, both of which the dialogs offer.
  - Added .gitignore: the documented test procedure creates node_modules/ in the
    repository root, and both deploy paths upload '.'.
  - ci.yml gains permissions: contents: read and a 15-minute timeout;
    scheduled-health gains pipefail, without which the drift audit could never
    fail the daily run.
  - deploy.mjs read a production_branch key that wrangler.toml does not have.
  - weekly-audit now checks what it claimed to: icon and screenshot sizes against
    the real PNG headers, duplicate precache keys, a missing VERSION, the
    sitemap's lastmod against the page's dateModified, and the presence of a CSP
    in _headers.

  The in-app manual's Frame and Grain sections were inserted with `\n` instead of
  a real newline, so the parser never saw them and both tools had no how-to in
  any of the ten languages. Fixed for all ten, with the two new options
  translated, and a test that reads every language's manual the way the app does.

Tagged retroactively from commit `67571aa` — 18 files changed, +237 −36.

## [0.1.151] — 2026-11-30

- Editor: fix eight state bugs, three lost-focus bugs and three missing states

  State and behaviour
  - Picking a template removed the overlay directly, leaving its capture-phase
    Escape listener alive (so the next Escape was swallowed) and never returning
    focus; it now goes through the dialog's own close.
  - Space is the pan modifier, and the handler took it from buttons too, so no
    button in the app could be pressed with Space. It is only taken when focus is
    not on a control.
  - Tapping the canvas with the Text tool retyped the selected text object
    instead of adding text where the user tapped; the overlay now always creates.
  - Rotate, flip, resize and crop rebuilt the layer canvases but left every mask
    at its old size, which hid everything outside the old mask rectangle. The
    mask now goes through the same transform.
  - Opening a project did not restore the object id counter, so the next new
    object reused a loaded id and the two became one row. It also left the old
    document's selection, floating pixels and effect base in place, and let a
    queued autosave fire mid-load and overwrite the recovery slot.
  - Merge down ignored the top layer's mask and blend mode, so the picture
    changed under the merge.
  - A worker effect could land on a layer that had been deleted, or on a canvas
    that had been resized (putImageData then throws); the result is now checked
    against the layer and the document size first.
  - Escape during a floating move dropped the pixels the move had already erased
    from the layer, punching a hole in the artwork.
  - A failed image import left "replace the whole document" armed for the next
    file the user picked.
  - Every File-menu entry hid the popup without updating aria-expanded, so the
    menu button reported an open menu that was not there.

  Accessibility
  - The twenty Nirbhar tool dialogs and the manual were plain divs: now
    role=dialog, aria-modal, a label, focus moved in and returned on close, and
    the preview debounce is cancelled with the dialog instead of firing against
    removed markup.
  - The eleven tool buttons and the six text/3D style toggles carried their state
    only as a colour; they now report aria-pressed, and the style toggles apply
    to the selected text object instead of only to the next one.
  - Switching the manual's language replaced the wrapper holding the button that
    had focus, dropping the keyboard user at the top of the page.
  - Toasts were painted under the dialog scrim, so a tool that failed inside its
    dialog looked like a button that did nothing.
  - The pixel-size slider's readout was never updated.

  Tests: the headless browser suite passes with 0 page errors, and the feature
  check confirms the lazy bundle, the inset frame and the selection-limited grain.

Tagged retroactively from commit `855463b` — 4 files changed, +217 −64.

## [0.1.150] — 2026-11-30

- Engine: fix seven defects that changed the pixels, and four that only cost time

  Every one was reproduced with a probe before it was changed, and the probe is
  now an assertion in the suite.

  - autoLevels zeroed any channel that was a single flat value: it stretched
    [255,256], so a red-on-white logo came out black-on-cyan and the "Automatic"
    recipe did the same to every graphic with a constant channel.
  - encodeGif reserved palette index 0 for transparency but mapped colours
    against the whole table, so every dark area exported as a transparent hole
    with "Keep transparency" on.
  - rotate used the centre of the coordinate space instead of the pixel grid, so
    the last row and column were never sampled: a 180 turn lost a row and a
    column, and an isolated corner pixel disappeared.
  - backdrop never wrote the shadow's alpha, so "keep it transparent" plus a
    soft shadow drew nothing at all.
  - cutout mapped tolerance onto 441 (an unweighted RGB distance) while comparing
    with the weighted metric whose maximum is 255, so every threshold was 1.7x
    too wide and past about 58 of 100 the subject was erased.
  - resizeKernel never widened its support when downscaling, so shrinking
    point-sampled and aliased: 1-pixel stripes reduced 10x came back as pure
    black and white instead of grey.
  - core.blur averaged colour without alpha, so transparent neighbours pulled
    edges towards black and a cut-out sprite grew a dark fringe.
  - tileStamp cloned the whole frame for every stamp; Seal was quadratic in the
    tile count (1.3 s on a 2048 px design).
  - The Floyd-Steinberg dither allocated a closure per pixel; the four
    neighbours are written out instead.
  - quantize and both dithers forced alpha to 255, destroying soft edges.
  - rotate's expand used ceil on a sum carrying 2.4e-16 of float error, adding a
    transparent row to an exact right angle.
  - An empty palette made quantize and the dithers throw instead of returning
    the image.

  Tests: 62 engine, and the core harness gains the blur, alpha and empty-palette
  checks.

Tagged retroactively from commit `aaed5ad` — 4 files changed, +183 −27.

## [0.1.149] — 2026-11-30

- Load the manual only when it is opened, and make Frame and Grain selection-aware

  The audit left five items open. This closes all five, plus three bugs found
  while working through them.

  1. The i18n bundle is fetched on first use (440 KB, ten languages and their
     manuals). It used to be a <script> in index.html, so every visitor paid for
     it before the canvas appeared while almost nobody opens the manual. It is
     still in the service-worker shell, so the toolkit keeps working offline, and
     the panel shows its English names until the bundle lands.

  2. Frame can now be placed inside the picture as well as around it. The inset
     placement keeps the canvas size and cuts the mount out of the photo, so it
     frames a selection: draw one and the band follows it, otherwise an 8% margin
     is used. Grain gains "Only inside the selection" for the same reason.

  3. The builders that lay images on a sheet (collage, contact sheet) now answer
     null for an empty list, like encodeGif and sliceSheet, instead of returning
     a 1x1 pixel every caller had to test for.

  4. buildPdf throws "at least one page" instead of writing a PDF no reader can
     show. The page list is also guarded against null.

  5. The manifest no longer marks one image "any maskable". Android crops a
     maskable icon to a circle, so icons/icon-maskable-192.png and -512.png are
     drawn with the artwork inside the safe zone, and both are precached
     (cache version v18).

  Bugs fixed on the way
  - The hairline colour was ignored: nirbhar-ui.js sends `hairlineColor` and the
    engine only read `hairColor`, so every hairline came out the default grey.
  - The manual set no lang attribute, so a screen reader read Hindi, Tamil and
    Bengali with the page voice. The wrapper and the language buttons now carry
    the language they are written in.
  - contactSheet threw on a null image list instead of returning null.

  Six engine tests and three accessibility tests cover the new behaviour, and the
  headless browser suite still passes with 0 page errors: 98 unit tests in all.

Tagged retroactively from commit `20ebd93` — 12 files changed, +371 −53.

## [0.1.148] — 2026-11-30

- Audit pass: thirteen fixes, and Frame and Grain join the toolkit

  Line-by-line audit of the whole site, measured in headless Chromium at
  1440x900, 360x640 and 320x568, with every finding fixed and re-measured.

  Serious
  - Start screen could not scroll on a small phone: 962 px of content in a
    640 px box put both lower buttons out of reach.
  - The Meme template card painted white on white (1.00:1). Every card now
    picks its ink from the brightness of its own background.
  - No focus ring anywhere (measured outline: 3px none). One :focus-visible
    ring for the site, plus a separate rule for the text fields that set
    outline:none.
  - Dialogs were plain divs: no role, focus stayed on <body>, Tab walked out.
    They are role=dialog + aria-modal + label, focus moves in and is trapped,
    and returns to the opener on close.

  Moderate
  - Toasts were silent to screen readers: #toast is now a polite live region.
  - Five of six quick-bar toggles did not report aria-pressed.
  - Tabs had role=tab but no tabpanel, and all eight were in the Tab order.
    Now aria-controls + tabpanel, roving tabindex and arrow keys.
  - The file menu did not report its state and Escape did not close it.
  - Icon-only buttons (undo, redo, full screen, file menu, colour swap) had
    no names.
  - Two colour pairs failed contrast: tool labels 3.84:1 and small hints
    3.15:1. Now 7.10:1 and 5.86:1.
  - Pixelate grew small images: 1x1 became 8x8 and 100 px became 104 px.

  Minor
  - Five scripts ran in series without defer, with the 400 KB i18n bundle
    ahead of app.js.
  - The tool count still said eighteen in places.

  New tools: Nirbhar Frame (border, matte or print frame with rounded
  corners, drop shadow and a hairline) and Nirbhar Grain (seeded film grain
  and vignette, deterministic per Variation). Both ship in ten languages,
  in the manual, and in new engine and accessibility tests.

  89 unit tests pass; the headless browser suite passes with 0 page errors.

Tagged retroactively from commit `c893a68` — 14 files changed, +737 −100.

## [0.1.147] — 2026-11-15

- Keep the search snippet inside the length Google shows

  The meta description was 170 characters, so the last clause was cut in a
  result. Trimmed to 142, which still names the editor, what it does and the
  export. og:description keeps the longer copy, where length is not a constraint.

  node --test tests/*.test.js: 75 pass, 0 fail.

Tagged retroactively from commit `54d979a` — 1 file changed, +1 −1.

## [0.1.146] — 2026-11-15

- Prove to Search Console that this host is ours

  The property https://pixbinduedit.pages.dev/ is registered in Google Search
  Console but unverified. This puts the HTML-tag token the property is set to
  into the document head, and updates the comment that said no token was kept in
  the source.

  node --test tests/*.test.js: 75 pass, 0 fail.

Tagged retroactively from commit `ba1c734` — 1 file changed, +3 −2.

## [0.1.145] — 2026-11-14

- chore(deps): bump the github-actions group with 2 updates

  Bumps the github-actions group with 2 updates: [actions/checkout](https://github.com/actions/checkout) and [actions/setup-node](https://github.com/actions/setup-node).

  Updates `actions/checkout` from 4 to 7
  - [Release notes](https://github.com/actions/checkout/releases)
  - [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)
  - [Commits](https://github.com/actions/checkout/compare/v4...v7)

  Updates `actions/setup-node` from 4 to 7
  - [Release notes](https://github.com/actions/setup-node/releases)
  - [Commits](https://github.com/actions/setup-node/compare/v4...v7)

  ---
  updated-dependencies:
  - dependency-name: actions/checkout
    dependency-version: '7'
    dependency-type: direct:production
    update-type: version-update:semver-major
    dependency-group: github-actions
  - dependency-name: actions/setup-node
    dependency-version: '7'
    dependency-type: direct:production
    update-type: version-update:semver-major
    dependency-group: github-actions
  ...

  Signed-off-by: dependabot[bot] <support@github.com>

Tagged retroactively from commit `2a7be44` — 1 file changed, +2 −2.

## [0.1.144] — 2026-11-14

- Publish fresh: no links to any previous host or repository

  - every site URL now names the address this project actually serves
  - the repository link points at the repository it lives in
  - stale hosting notes (an old GitHub Pages address, an old Pages subdomain)
    rewritten so nothing in the tree refers to a previous deployment

Tagged retroactively from commit `7b138c9` — 9 files changed, +34 −40.

## [0.1.143] — 2026-11-13

- deploy: Cloudflare Pages for a fresh account, project named pixbinduedit

  - wrangler.toml: the project is pixbinduedit, matching this repository
  - scripts/deploy.mjs: create the project if it is missing, then upload
  - .github/workflows/deploy.yml: the same on every push, once the two secrets
    CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID exist
  - README: a Deploying section that explains why a new Cloudflare account
    answers 'Project not found' — the project belongs to the account that made it
  - the site URLs stay on galeoindus.github.io/pixbinduedit/, which is what the
    repository and its Pages site are actually called

Tagged retroactively from commit `c50dd4c` — 9 files changed, +45 −41.

## [0.1.142] — 2026-11-13

- deploy: publish to Cloudflare Pages, and fix the dead site URLs

  A Pages project belongs to the account that created it, so a new Cloudflare
  account has none and 'pages deploy' answered 'Project not found'.

  - wrangler.toml: the project is pixelstudioedit, with the deploy steps
  - scripts/deploy.mjs: create the project if missing, then upload
  - .github/workflows/deploy.yml: same on every push, once the two secrets exist
  - README: a Deploying section, and why a fresh account looks broken
  - canonical, Open Graph, sitemap, robots, 404 links and the health check still
    pointed at galeoindus.github.io/pixbinduedit, a path this repository no
    longer serves; they now name galeoindus.github.io/pixelstudioedit

Tagged retroactively from commit `15b55bf` — 10 files changed, +199 −23.

## [0.1.141] — 2026-11-13

- feat!: rename to PixbinduEdit and hand search verification back to the owner

  The name is now PixbinduEdit everywhere, with no gap between the words: the
  wordmark (pix|bindu|edit, keeping the two-tone styling), the page title and
  metadata, the manifest, the service-worker cache, the download filenames, the
  README, llms.txt and the translated manuals. The repository, the Pages URL,
  the canonical link, the sitemap and robots.txt move to /pixbinduedit/.

  The translated manuals now carry the Latin brand rather than a
  transliteration, so the product is spelled the same in all ten languages.

  Search-engine setup:
  - removed the google-site-verification meta tag, so the property can be
    verified afresh from Search Console with a token the owner controls
  - sitemap.xml gains the image namespace and a preview.png entry, so the
    screenshot is eligible for image results
  - robots.txt keeps the single-page policy and the sitemap line
  - added rel=sitemap and rel=alternate (llms.txt) links, og:image
    type/width/height and twitter:image:alt, plus dateModified, screenshot,
    softwareVersion and sameAs in the structured data
  - the page still declares one canonical URL, and the weekly audit still
    proves canonical, sitemap and robots.txt agree

  Storage: the editor has now been renamed twice, so every earlier autosave key
  and IndexedDB name is kept in a list and read newest-first. Without it a
  project saved before either rename would be stranded.

  Tests: 75 node tests, the headless UI suite and scripts/weekly-audit.mjs all
  pass.

Tagged retroactively from commit `46a0c01` — 22 files changed, +168 −134.

## [0.1.140] — 2026-11-13

- feat!: rename the project to Pixbindu

  The editor is Pixbindu everywhere now: the wordmark, the page title and
  metadata, the manifest, the service-worker cache name, the download
  filenames, the README, llms.txt and all ten translated Nirbhar manuals.
  The repository, the Pages URL, the canonical link, the sitemap and
  robots.txt move with it to /pixbindu/.

  Renaming the two storage names would have orphaned an unfinished project,
  so an autosave written under the old names is still read once and carried
  over instead of being left behind.

  Fixes found while reading the repository:
  - a collapsed layer group lost its own header, so the group and every
    layer inside it vanished from the panel with no way to expand it again
  - an export name made only of punctuation produced a file called ".png"
  - the weekly audit resolved absolute and relative references through a
    ternary whose two branches were identical
  - snapshot() built a by-name index it never read

  Tests: 75 node tests, the headless UI suite and scripts/weekly-audit.mjs
  all pass.

Tagged retroactively from commit `1b9ac69` — 23 files changed, +197 −114.

## [0.1.139] — 2026-11-13

- fix(sw): install the offline shell on 127.0.0.1 and [::1] too

  The registration guard was `location.protocol === 'https:' ||
  location.hostname === 'localhost'`, a hostname allowlist rather than the rule
  the platform actually applies. Served from 127.0.0.1 — the other name a local
  server answers on, and the one the audit harness uses — the page never
  registered sw.js at all: navigator.serviceWorker.getRegistration() resolved to
  undefined, while an explicit register() on the same page succeeded at once and
  reached "active". So the offline shell silently did not install for anyone
  serving the build locally on that address.

  The guard now follows the platform: https, or http inside a secure context.
  isSecureContext is true for file:// as well, which is why the protocol is still
  checked — a service worker cannot register there.

  Verified in Chromium at 390x844, 768x1024, 1366x768 and 1920x1080 over http on
  127.0.0.1: service worker status was "none" on every viewport before and is
  "active" on every viewport now. Offline reload with the server stopped still
  boots the editor.

  tests/responsive.test.js gains a check for the new predicate; it fails against
  the old guard and passes against this one.

Tagged retroactively from commit `522fe9c` — 1 file changed, +11 −0.

## [0.1.138] — 2026-11-13

- test(ui): make the browser suite pass on a clean checkout

  `node tests/ui.js` reported 6 failures on every run, none of them a defect in
  the editor — the suite could not pass anywhere but the machine it was written
  on. Before: "6 FAILING", exit 1. After: "ALL UI CHECKS PASSED", exit 0.

  Four causes, each measured:

  1. The photo-import checks accepted a hard-coded /scratch/work/test-photo.png
     that nothing created, so the chooser got a missing path and the document
     stayed 64x64 — "photo opens at its own size", "photo import is not blocky"
     and "displayed canvas is smooth" could never pass. The fixture is now drawn
     in the browser (600x900 gradient plus discs) into os.tmpdir(). Now: 600x900,
     397 distinct colours down the centre column, 278 on screen at 0.82x.

  2. Two assertions still said the Nirbhar hub and manual carry 14 tools; the
     toolkit has shipped 18 since 1.2. They now compare against
     window.PSNirbharUI.tools.length with an explicit >= 18 floor, so they check
     that the hub renders what the module declares instead of a number typed here.

  3. `const fs = require('fs')` in the middle of the run shadowed the top-level
     require, so every earlier use was a temporal-dead-zone error.

  4. The two screenshots were written to the current directory, leaving
     shot-mobile.png and shot-desktop.png as untracked files in the checkout;
     they now go to os.tmpdir().

  "no page errors" also stopped counting a third-party network failure as a page
  error: the optional AI background remover fetches a model from cdn.jsdelivr.net
  and a sandbox or an offline machine makes that fail by design — its fallback is
  asserted separately. Script errors and same-origin 404s still fail the check.

Tagged retroactively from commit `b495fc7` — 1 file changed, +50 −9.

## [0.1.137] — 2026-11-13

- fix(a11y): give every panel and dialog control an accessible name

  None of the 34 `<label>` elements in index.html had a `for` attribute and none
  of them wrapped its control, so the label was decoration rather than a name.
  Measured in Chromium (1366x768, accessibility.snapshot): 41 of 43 controls had
  no associated label and the accessibility tree exposed eight sliders and a
  combobox with an empty name — a screen reader announced "slider" and stopped.

  After: 0 unnamed controls in the tree, 7 of 43 controls without a label element
  and all seven carry aria-label.

  What changed:
  - `for` on the 34 plain labels, pointing at the control in the same row.
  - aria-label on the colour inputs that share a row with a labelled range
    (stroke, shadow, depth, outline colour) and on the on-canvas text input.
  - the same treatment for the eight labels app.js builds into the canvas and
    export dialogs.

  tests/a11y.test.js is new and wired into ci.yml and scheduled-health.yml. It
  fails on the previous markup (3 of 4 tests) and passes now, so it guards the
  next control rather than restating the fix.

  sitemap lastmod moves to 2026-11-13 and the shell version to pse-v14 so
  returning visitors get this build.

Tagged retroactively from commit `701a6c1` — 7 files changed, +145 −47.

## [0.1.136] — 2026-11-13

- docs: record what the export limits actually are

  README and llms.txt now say which formats keep transparency (PNG and WebP; JPEG
  gets a white matte) and why the scale list is not always 1x-20x: 268,435,456 px
  of canvas area, and 16,383 px a side for WebP because it stores each dimension
  in 14 bits. Both limits are the ones the previous three commits enforce, so the
  docs describe what the code does rather than what the dialog used to promise.

Tagged retroactively from commit `62281e9` — 2 files changed, +10 −1.

## [0.1.135] — 2026-11-13

- chore(deps): bump the github-actions group with 2 updates (#2)

  Bumps the github-actions group with 2 updates: [actions/checkout](https://github.com/actions/checkout) and [actions/setup-node](https://github.com/actions/setup-node).

  Updates `actions/checkout` from 4 to 7
  - [Release notes](https://github.com/actions/checkout/releases)
  - [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)
  - [Commits](https://github.com/actions/checkout/compare/v4...v7)

  Updates `actions/setup-node` from 4 to 7
  - [Release notes](https://github.com/actions/setup-node/releases)
  - [Commits](https://github.com/actions/setup-node/compare/v4...v7)

  ---
  updated-dependencies:
  - dependency-name: actions/checkout
    dependency-version: '7'
    dependency-type: direct:production
    update-type: version-update:semver-major
    dependency-group: github-actions
  - dependency-name: actions/setup-node
    dependency-version: '7'
    dependency-type: direct:production
    update-type: version-update:semver-major
    dependency-group: github-actions
  ...

  Signed-off-by: dependabot[bot] <support@github.com>
  Co-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>

Tagged retroactively from commit `699f2f9` — 1 file changed, +2 −2.

## [0.1.134] — 2026-11-13

- fix(export): stop WebP exports being silently cropped

  WebP stores width and height in 14 bits, so no side can pass 16,383 px. Chromium
  does not refuse a larger canvas: it encodes the WebP anyway and crops it, with no
  error and no console warning.

  Measured in Chromium before the change, with a red marker painted in the last 40
  px of a 17280x1728 canvas:
    image/webp -> 16383x1728, marker pixels gone (right edge read green)
    image/jpeg -> 17280x1728, marker intact
    image/png  -> 17280x1728, marker intact

  So a 1500x500 banner exported at 16x lost 32% of its width as a .webp and nothing
  said so. exportSideLimit() in js/core.js now reports the side each format can
  store (WebP 16383, JPEG 65500, PNG the canvas budget), fitExport takes it as a
  fourth argument and clamps the scale to it, and exportImage reports the size it
  actually used. The export dialog rebuilds its scale list when the format changes,
  so 16x is offered for PNG and disabled for WebP on the same design.

  Guarded by seven assertions in tests/core.test.js, including that a 16x banner
  clamps to 13x for PNG and lower for WebP; they fail with
  'C.exportSideLimit is not a function' against the old core.

Tagged retroactively from commit `b037d8f` — 4 files changed, +84 −47.

## [0.1.133] — 2026-11-13

- docs: say eighteen tools everywhere the count is quoted

  Pixel, Glow, Motion and Grid shipped in 1.2 - engine, panel, manual in all ten
  languages - but three places still advertised fourteen:

    index.html structured data:  'Nirbhar: fourteen offline tools'
    index.html start screen:     'Nirbhar toolkit - 14 offline tools'
    js/app.js quick guide:       'The fourteen Nirbhar tools'

  The structured-data line is what a search result and an assistant read, and the
  start button is the first thing a visitor sees, so both understated the toolkit
  by four tools. They now say eighteen and name pixel art, glow and GIF.

  tests/manual.test.js derives the count from the shipped i18n tool table and
  asserts index.html and the quick guide quote it, so adding a tool without
  updating the copy fails the suite. Against the old copy it fails with
  'structured data says eighteen'.

Tagged retroactively from commit `eba9b22` — 3 files changed, +32 −3.

## [0.1.132] — 2026-11-13

- fix(export): keep transparency when exporting WebP

  exportImage painted a white matte for every format that was not PNG, on the
  assumption that only PNG carries alpha. WebP carries alpha too, so a transparent
  sprite exported as .webp came out as a white box - which is exactly what the
  sprite-sheet and pixel-art workflows export.

  Verified in Chromium: a cleared canvas re-encoded as image/webp keeps alpha 0 at
  the corner, the same canvas as image/jpeg comes back alpha 255. Only JPEG needs
  the matte.

  The rule is now C.exportNeedsMatte() in js/core.js so it is testable without a
  canvas, and six assertions in tests/core.test.js guard it; they fail with
  'C.exportNeedsMatte is not a function' against the old core.

Tagged retroactively from commit `219b094` — 3 files changed, +31 −1.

## [0.1.131] — 2026-11-13

- fix(export): stop the Download button silently doing nothing

  The export dialog offers 1x to 20x. For a 1080 px artboard, 16x and 20x are
  17280x17280 (298.6 MP) and 21600x21600 (466.6 MP) canvases. Past the browser's
  canvas limit canvas.toBlob() does not throw: it calls back with null. exportImage
  then passed that null to saveBlob, URL.createObjectURL threw inside the toBlob
  callback, and the click produced no file, no toast and no console message.

  Measured in Chromium before the change: 10800x10800 -> a 2,199,369-byte PNG,
  17280x17280 -> null, 21600x21600 -> null.

  fitExport() in js/core.js now keeps an export inside a documented budget
  (128 MP of area, 32767 px a side - half of Chrome's 2^28 / 65535, so the encoder
  has headroom), clamps the requested scale down to the largest whole number that
  encodes, and reports ok:false when not even 1x fits. exportImage clamps and says
  so, refuses outright when nothing fits, and checks the blob for null before
  saving. The dialog marks an option it cannot honour as disabled instead of
  offering it.

  Guarded by ten fitExport assertions in tests/core.test.js; they fail with
  'C.fitExport is not a function' against the old core.

Tagged retroactively from commit `497a634` — 3 files changed, +126 −4.

## [0.1.130] — 2026-11-13

- Run the health workflow daily instead of weekly

  Nothing in the repository checked itself while it sat quiet. The health run —
  asset references, service-worker shell entries, the canonical/sitemap/robots
  agreement, font presence, a live smoke check of the deployed page — only ran on
  Mondays at 03:45 IST.

  It now runs every day at the same time, so a deploy that breaks overnight is
  found the next morning rather than up to six days later. This is the repo-side
  half of the maintenance setup: the agent's five-hourly pass is what reads the
  code and repairs it, and this workflow is what keeps proving the published site
  still works on days when nobody pushed anything.

  No product files changed, so the service-worker cache name is untouched.

Tagged retroactively from commit `523d890` — 1 file changed, +10 −5.

## [0.1.129] — 2026-11-13

- Stop squashing imported photos; keep their real resolution

  A photo imported through "Edit a photo" came out the wrong shape. The import
  path scaled the image by a pixel budget, then clamped width and height to 2048
  INDEPENDENTLY, so the two sides were capped by different amounts and the picture
  was stretched into the gap. Measured before, in a browser:

    4000×3000 (4:3)  -> 2048×1775   13.5% squashed
    3000×4000 (3:4)  -> 1775×2048   15.6% squashed
    6000×2000 (3:1)  -> 2048×1183   42.3% squashed
    1000×4000 (1:4)  -> 1000×2048   95.3% squashed

  and the budget was 4.2 MP, so a 12 MP phone photo lost most of its detail on the
  way in. Colours were never wrong — the damage was geometry and resolution.

  Now one scale factor is applied to both sides (js/core.js fitWithin), the
  document is allowed up to 4096 on a side and 16 MP on a desktop (8 MP on a
  touch device, where every layer costs W×H×4 bytes), and a 12 MP photo arrives at
  4032×3024 untouched. Downscales go through progressive halving (drawScaled)
  instead of one aliased drawImage. Measured after: 0.0% distortion on all five
  shapes above, and the 12 MP case is pixel-identical to the source.

  Three related defects fixed in the same pass:

  - The menu import path scaled small images UP to fill the canvas (sc was not
    capped at 1), so a 200px logo arrived blurry. It is placed at its own size now.
  - render() repainted the checkerboard on every pointer move — one fillRect per
    16px square, ~24,000 of them per frame on a 2867×2150 stage. It is painted
    once per size/zoom signature. And the screen draw now uses the cheap filter
    while a stroke is in flight (195ms -> 43ms per frame at 0.7x, visually
    identical) and the sharp one for the frame drawn when the gesture ends. A 12 MP
    document went from 230ms per frame while drawing to 63ms.
  - Cancelling the file picker left the import mode armed, so the next import from
    the menu silently replaced the whole document.

  fitWithin lives in core.js so it is unit-tested without a DOM: nine shapes,
  never upscaling, both budgets, and the 12 MP case. I checked those assertions
  are sensitive by running them against the old implementation — they fail it at
  25% and 95%. Static guards in tests/responsive.test.js keep the independent-clamp
  pattern from returning. sw.js VERSION bumped to pse-v12 because the shell is
  cache-first; without it a returning visitor would keep the squashing build.

  Tests: 1 core, 42 engine, 23 responsive, 2 manual — all passing, audit clean.
  Verified in headless Chromium on laptop, phone and tablet: 11 tools, 8 tabs, 18
  Nirbhar cards, canvas and status bar inside the viewport, zero console errors.

Tagged retroactively from commit `2470623` — 5 files changed, +215 −45.

## [0.1.128] — 2026-11-12

- Add four Nirbhar tools: Pixel, Glow, Motion, Grid

  The toolkit covered background removal, photo repair, upscaling, print looks,
  palettes, PDFs, icons, SVG, generative art, ID sheets, collage, watermarking and
  batch conversion, but nothing that made pixel art and nothing that made an
  animation. Those are the two things every pixel-art editor is judged on, so this
  adds them, along with the two effects that sit naturally beside them.

  - Nirbhar Pixel (photo → pixel art): alpha-weighted block averaging, a median-cut
    palette of 2–64 inks, optional ordered dither and a 1px outline. The alpha
    weighting matters: a plain average pulls a cut-out subject's edges towards
    black, and a test now covers that case.
  - Nirbhar Glow (neon bloom): luminance threshold → blurred mask → screen blend.
  - Nirbhar Motion: animated GIF plus a sprite sheet, frames taken from the visible
    layers or from a grid on the canvas. The GIF is written by this page — GIF89a,
    LZW, global palette, NETSCAPE loop block, per-frame transparency. No encoder
    library and no upload.
  - Nirbhar Grid: cuts an existing sprite sheet into numbered PNG frames in a .zip.

  The LZW writer had the classic off-by-one: it widened the code after assigning
  the next dictionary entry, while a decoder widens before, so the streams
  desynchronised one code in and every decoder rejected the file. It now widens
  before assigning, and tests/nirbhar.test.js decodes the stream back with its own
  LZW decoder at 2, 3 and 8 bits, so the round trip is proven by this repository
  rather than by an outside tool. The output was also checked against Pillow.

  Also in this commit:

  - Glow used the destination pixel's own colour when untinted, so a dark pixel
    glowed dark and the effect only appeared on pixels that were already bright.
    Untinted bloom is white light now.
  - The manual and the tool copy are updated in all ten languages (Sarvam
    translation), the "fourteen tools" claims became eighteen, and the CI language
    check now requires 18 tools per language.
  - sw.js VERSION bumped to pse-v11: the shell is cache-first, so without a bump a
    returning visitor would keep the previous build's JavaScript.

  Tests: 1 core, 42 engine (7 new), 19 responsive, 2 manual — all passing, audit
  clean. Verified in headless Chromium: 18 cards, all four dialogs open with their
  fields, Pixel and Glow add a layer, Motion writes a 5-frame GIF plus sheet, Grid
  writes a frame zip, zero console errors.

Tagged retroactively from commit `e8bfb7d` — 9 files changed, +1037 −16.

## [0.1.127] — 2026-11-12

- Fix workspace row sizing that pushed the UI off-screen on desktop

  The workspace grid declared three columns and no row track, so its implicit
  `auto` row was sized by the tallest child. That child is the stage, whose
  height is document size x zoom: at 1920x1080 a 64x64 document fitted at 22x
  and the stage measured 1440px, making the row 1575px inside a 1028px
  workspace. The status bar and the bottom of the side panel were rendered past
  the viewport, and html/body are `overflow: hidden`, so there was no way to
  scroll to them. Measured before: canvasArea 1575 inside workspace 1028 at
  1920x1080, and 1056 inside 716 at 1366x768. After: 1028/1028 and 716/716, with
  the stage scrolling inside .stage-wrap as that container is for.

  Also in this commit:

  - --top now includes env(safe-area-inset-top). The first grid row of .app is
    var(--top) and the top bar fills it, so with `viewport-fit=cover` and
    display:standalone the bar sat under the notch/status bar. Putting the inset
    only on .topbar would have made it taller than its row and overlapped the
    workspace, so it belongs in the variable.
  - .app sets height:100vh before 100dvh. Browsers that cannot parse dvh drop
    the declaration entirely, which left the app with no height.
  - Regression tests for all three, in tests/responsive.test.js.

Tagged retroactively from commit `c286512` — 2 files changed, +64 −2.

## [0.1.126] — 2026-11-12

- Add CodeQL analysis workflow configuration

Tagged retroactively from commit `bb853e6` — 1 file changed, +101 −0.

## [0.1.125] — 2026-11-12

- feat: polish adaptive device UX and complete offline manual

Tagged retroactively from commit `b3d5c87` — 10 files changed, +139 −20.

## [0.1.124] — 2026-11-11

- test: verify coalesced pointer redraw batching

Tagged retroactively from commit `02e928d` — 1 file changed, +4 −1.

## [0.1.123] — 2026-11-11

- perf: batch coalesced stylus samples into one canvas redraw

Tagged retroactively from commit `99d6a64` — 1 file changed, +21 −13.

## [0.1.122] — 2026-11-11

- test: preserve last autosave during IndexedDB fallback

Tagged retroactively from commit `ba23a39` — 1 file changed, +6 −0.

## [0.1.121] — 2026-11-11

- fix: preserve last autosave until IndexedDB recovery commits

Tagged retroactively from commit `01f4151` — 1 file changed, +9 −4.

## [0.1.120] — 2026-11-11

- test: assert the complete multi-selector token

Tagged retroactively from commit `5bb2de3` — 1 file changed, +3 −2.

## [0.1.119] — 2026-11-11

- fix: use multi-selector for object transform toolbar

Tagged retroactively from commit `f31a4cd` — 1 file changed, +1 −1.

## [0.1.118] — 2026-11-11

- test: guard transform toolbar initialization

Tagged retroactively from commit `32cf423` — 1 file changed, +5 −0.

## [0.1.117] — 2026-11-11

- pwa: refresh offline shell for advanced editor release

Tagged retroactively from commit `239f09c` — 1 file changed, +1 −1.

## [0.1.116] — 2026-11-11

- docs: describe advanced editing, vector export and recovery

Tagged retroactively from commit `1dbf3cb` — 1 file changed, +7 −1.

## [0.1.115] — 2026-11-11

- test: cover advanced editor features and device regressions

Tagged retroactively from commit `7d51ac8` — 1 file changed, +53 −0.

## [0.1.114] — 2026-11-11

- ui: tune adaptive controls for pen and touch devices

Tagged retroactively from commit `b018aeb` — 1 file changed, +17 −0.

## [0.1.113] — 2026-11-11

- ui: expose advanced layer, text, transform and SVG controls

Tagged retroactively from commit `ea9231b` — 1 file changed, +16 −1.

## [0.1.112] — 2026-11-11

- editor: add advanced layer, typography, pen and recovery tools

Tagged retroactively from commit `33b0e54` — 1 file changed, +350 −58.

## [0.1.111] — 2026-11-11

- seo: update sitemap last modified date

Tagged retroactively from commit `bed7e60` — 1 file changed, +1 −1.

## [0.1.110] — 2026-11-11

- pwa: refresh offline shell cache for responsive update

Tagged retroactively from commit `9f6b7da` — 1 file changed, +1 −1.

## [0.1.109] — 2026-11-11

- ci: include responsive regression checks in scheduled health

Tagged retroactively from commit `bc7fffc` — 1 file changed, +1 −0.

## [0.1.108] — 2026-11-11

- ci: run responsive interaction regression tests

Tagged retroactively from commit `38ab141` — 1 file changed, +2 −0.

## [0.1.107] — 2026-11-11

- test: cover responsive and pointer interaction regressions

Tagged retroactively from commit `e7ad13e` — 1 file changed, +38 −0.

## [0.1.106] — 2026-11-11

- docs: describe adaptive editor workspace

Tagged retroactively from commit `834090b` — 1 file changed, +2 −1.

## [0.1.105] — 2026-11-11

- ui: improve compact tablet and phone editor layout

Tagged retroactively from commit `551343a` — 1 file changed, +95 −0.

## [0.1.104] — 2026-11-11

- fix: unify compact breakpoint and harden touch gesture lifecycle

Tagged retroactively from commit `933029f` — 1 file changed, +27 −8.

## [0.1.103] — 2026-11-11

- a11y: make the mobile inspector handle keyboard accessible

Tagged retroactively from commit `bf2e3b1` — 1 file changed, +1 −1.

## [0.1.102] — 2026-11-09

- seo: keep one indexable address, and a noindex 404 for everything else

  - add 404.html (noindex, nofollow): GitHub Pages answers every missing path
    with it, so an old or mistyped URL cannot become a second indexed page or
    a stray sitelink next to the editor
  - index.html: explicit robots hint, og:site_name/locale/image:alt, twitter
    title/description/image, apple-touch-icon size
  - robots.txt: explain why nothing is disallowed, point at the sitemap
  - sitemap.xml: refresh lastmod; bump the service worker to pse-v7 so the
    shell picks up the new head
  - scripts/weekly-audit.mjs: the precache check matched only absolute paths
    and verified nothing (now 26 entries); add guards that the canonical, the
    sitemap URL and the robots Sitemap line agree, and that 404.html stays
    noindex; run it in CI on every push

Tagged retroactively from commit `1d5f33f` — 9 files changed, +147 −8.

## [0.1.101] — 2026-11-08

- fix: dead branches in halftone and makeSeamless, and a shell that installs stale bytes

  js/nirbhar.js, halftone(): the colour branch set a `t` flag from `inside`
  and then used it for one `if` that re-wrote the 255 the line above had
  already written. Both are gone; no pixel changes, and a new test walks
  every pixel of a colour halftone to say so.

  js/nirbhar.js, makeSeamless(): the left and right branches computed the
  same mirror, and so did the top and bottom ones, so the else-if chain was
  two dead arms. Collapsed into one condition per axis; the blend is
  unchanged. The new test pins the promise the tool makes — after a pass the
  left column equals the right column and the top row equals the bottom row
  (the four corners are blended across x only, so it skips those).

  sw.js: install() called cache.addAll(SHELL), which the browser may answer
  from its HTTP cache, so a bumped VERSION could still install the previous
  deploy's files and leave an old editor on screen. The shell is now fetched
  with cache: 'reload', and VERSION moves to pse-v6 so the old cache is
  dropped on activate.

Tagged retroactively from commit `5db80b2` — 3 files changed, +54 −8.

## [0.1.100] — 2026-11-08

- fix: the editor UI's clipped panel, hidden tab and missing colour scheme

  Weekly subsystem audit, week 45 — the editor UI: index.html, css/style.css
  and the panel wiring in js/app.js. Measured with headless Chromium at 390,
  768 and 1440px, with the OS in light and in dark.

  · The whole app was 410px wide on every viewport narrower than that. `.app`
    had no grid-template-columns, so its implicit `auto` column took the widest
    thing inside it — the eight-tab strip — and html/body `overflow: hidden`
    hid the difference. On a 390px phone the quick bar and the sheet hung 20px
    off the right edge; on a 360px phone, 50px, with no way to scroll it back.
    The column is `minmax(0, 1fr)` now; measured .workspace 410 → 390 and 360.

  · The eighth tab could not be reached on a desktop window. The strip needs
    416px, the panel is 330px, and the scrollbar is hidden: at 1440 the Nirbhar
    tab's right edge measured 1519 in a 1440 viewport. The tab is the whole
    offline toolkit. Above 980px the strip now wraps to a second row; the phone
    keeps one scrollable row, because the closed sheet is only 62px tall.
    Tabs also stop shrinking — a shrunk tab clipped its own label ("Nirbhar",
    60px of text in a 51px box).

  · `color-scheme` was `normal` on a page that is dark everywhere, so the
    browser's own widgets — selects, scrollbars, the colour and file pickers —
    opened in their light theme over a near-black editor. Declared once in
    `:root`.

  · Nothing honoured `prefers-reduced-motion`: 0 matches in the CSS or the JS,
    while the sheet slid and every button translated on press. Added.

  · Below 980px, where the sheet and the rail are the touch surface, the
    targets were 38×38 in the header, 32×32 for the quick-bar toggles, 25×28
    for zoom, 37 high for the tabs, 38–41 for every button, 39 for a sticker
    and 40 for a palette swatch. All 44 now. Desktop density is untouched —
    a mouse does not need it, and the audit's own numbers are in the report.

  · The top bar then needed 23px more than a 390px phone has, which pushed the
    file menu off the screen; the wordmark is the only thing that can give way,
    so it truncates.

  · With JavaScript off the start screen still offered three buttons and a
    toolbar, all inert, and said nothing. It now says what is needed and hides
    them.

  · The tab strip announced eight plain buttons in an unknown state. It is a
    tablist with aria-selected, kept in step by openTab().

  `node --check` on every module, tests/core.test.js (1) and
  tests/nirbhar.test.js (33) pass; the shell, font and manual checks in ci.yml
  were run by hand and pass.

Tagged retroactively from commit `5e73816` — 3 files changed, +104 −11.

## [0.1.99] — 2026-11-07

- ci: add a weekly scheduled health workflow

  ci.yml only runs on push and pull request, so a quiet repository never gets
  checked. This adds a Monday 03:30/03:45 IST scheduled run (plus manual
  dispatch) that repeats the existing verification, adds a drift audit for the
  things a push cannot catch (sitemap coverage, internal links, precached shell
  entries, manifest icons, committed secrets) and smoke-checks the live site.

Tagged retroactively from commit `fb5869a` — 2 files changed, +182 −0.

## [0.1.98] — 2026-11-07

- sw: make the fetch strategy match the header, and stop serving a stale shell

  The header says cache-first for the shell and network-first for everything
  else, but the handler answered every same-origin GET from the cache first —
  including index.html, which is in the shell. A deploy therefore kept the old
  editor on screen until the cache name was changed by hand.

  Navigation and every non-shell request now go to the network first and fall
  back to the cache (then index.html) when offline. The shell assets stay
  cache-first, and the cache name moves to pse-v5 so the old entries are dropped.

  Also drop the unused counter in sharpen(), and make the Bayer assertion in
  tests/core.test.js able to fail (it ended with "|| true"); sharpen gains a test
  that a flat region comes back unchanged.

Tagged retroactively from commit `6c30bee` — 3 files changed, +36 −14.

## [0.1.97] — 2026-11-07

- seo: add WebApplication structured data, fix the sitemap, document the AI cut-out

  The weekly metadata check on this repository found four things.

  1. The page had no structured data at all. It now carries one WebApplication
     entry describing what the site is — a free, MIT-licensed, browser-based
     pixel art and text editor — with its canonical URL, category, price,
     licence, screenshot and feature list.

  2. sitemap.xml listed the same page twice: once as / and once as /index.html,
     while the canonical and og:url both say /. GitHub Pages serves both, so a
     crawler was being handed two addresses for one document. The /index.html
     entry is gone and the remaining one is stamped 2026-11-07.

  3. The README's photo-tools list was missing the AI remove-background button
     that the live page shows. It is documented now, including the honest part:
     the first run downloads about 40 MB of model, the image is never uploaded,
     and the colour-based remover takes over if the model cannot load.

  4. There was no llms.txt. One now describes the editor, where the work happens
     (on the device, with the single model-download exception), the three pages
     worth linking and what a crawler can rely on.

  Checks: every module parses, core and Nirbhar tests pass (34), the worker is in
  the offline shell, twelve fonts present, manual complete in ten languages.

Tagged retroactively from commit `8ce64d2` — 4 files changed, +91 −7.

## [0.1.96] — 2026-11-06

- Nirbhar v1.1: clean up cutouts, add backgrounds and shadows, a collage tool, ZIP packs and a worker

  Second pass over the toolkit, fixing what the first pass left rough.

  Better background removal
  - refineCut() labels connected regions: stray specks are dropped and gaps
    inside the subject are filled with the colour around them, so a cutout no
    longer arrives with holes or confetti.
  - backdrop() puts a solid or gradient background behind the subject and draws
    a soft, offset shadow from the alpha channel — the product-photo look
    without leaving the page. Both are options in the Cut dialog.

  New tool: Nirbhar Collage (14 tools now)
  - Lays any number of photos on a grid with a chosen column count, cell size,
    gap and background, filled or letterboxed, and opens as a new document.

  Deliverables
  - A hand-written store-only ZIP writer (CRC-32 checked against zlib in the
    tests). The icon pack now ships favicon.ico plus every PNG size in one
    .zip, and Batch can deliver a whole folder in one archive.

  Fixes found while testing the first release
  - File-only tools (Paper, Sheet, Vector, Batch) showed an "Add as new layer"
    button that did nothing. They now have a Generate button that actually runs
    the tool, and Batch no longer downloads on every slider move — the preview
    only reports what is ready.
  - The preview ran tools at full-size parameters, so halftone dots, edge
    softening and watermark spacing all looked wrong. Pixel-sized settings now
    scale with the preview.
  - The heavy tools run in js/nirbhar-worker.js off the main thread, with the
    same calls on the main thread as a fallback when a worker is unavailable.
  - ID photos gained crop position sliders, and the note now reports the crop.

  Also
  - The panel opens from the file menu and with the N key.
  - Manual, README, service worker and CI updated; the manual is retranslated
    for the new tool in all ten languages.
  - 8 new engine tests (33 total), and the browser test now checks the file-tool
    button and the 14-tool count.

Tagged retroactively from commit `bbe50e4` — 12 files changed, +886 −81.

## [0.1.95] — 2026-11-06

- Nirbhar: add a 13-tool offline toolkit, self-hosted fonts and a manual in 10 languages

  The editor could already draw, edit photos and make pixel art, but the jobs
  people actually leave the browser for — remove a background, upscale, build a
  PDF, make an app icon — all meant uploading a file somewhere. This adds
  "Nirbhar" (निर्भर, self-reliant): a panel that does those jobs here, on the
  device, with no upload, account, API key or model download.

  The toolkit
  - js/nirbhar.js — a DOM-free engine (also runs in Node) with cutout, photo
    enhancement, upscaling, halftone/duotone/gradient-map/sketch, seamless
    tiling, palette extraction and harmony, a hand-written PDF writer, ICO
    packing, SVG export of the object model, seeded generative art, passport
    sheets, watermarking, contact sheets and batch geometry.
  - js/nirbhar-ui.js — the tab, the 13 tool cards, one dialog per tool with a
    live preview, and the manual with a language switcher.
  - js/nirbhar-i18n.js — the manual in English, Hindi, Bengali, Tamil, Telugu,
    Marathi, Gujarati, Kannada, Malayalam and Punjabi.
  - js/app.js exposes a small PSApp hook (read the design, hand back an image)
    so the toolkit never reaches into editor internals. Every result lands on a
    new layer; size-changing results open as a new document.

  Studied and re-implemented locally: the one-press cutout and tolerance of
  Photoroom/remove.bg, the 2x/4x/8x presets of the upscalers, the
  auto-recipe-then-sliders pattern of photo enhancers, the template/palette/export
  habits of Adobe Express and Canva, sprite sheets and palettes from Photopea and
  Aseprite, and the page-size/margin/favicon-pack conventions of the PDF and
  utility sites. Names, code and assets are new and MIT.

  Also
  - fonts/ — the twelve web fonts are now served from the repository, so the
    editor loads nothing from a font CDN and looks right offline.
  - docs/NIRBHAR_MANUAL.md — the manual in English and Hindi, including an
    honest table of how each tool works and where its limits are.
  - tests/nirbhar.test.js — 25 engine tests; tests/ui.js now drives the panel,
    a real cutout apply and the language switch.
  - sw.js caches the toolkit and the fonts; CI runs both test files and checks
    the fonts and the translated manual are complete.

Tagged retroactively from commit `5449fa5` — 26 files changed, +4232 −10.

## [0.1.94] — 2026-11-03

- ci: verify every push to main with a syntax check and the core tests

  Task 20261103-F01. The repository had a tests/ directory but no workflow,
  so a broken commit could reach the live editor with nothing checking it.
  Both steps were run locally against main (29a5c14) before this commit:
  all five modules pass node --check and tests/core.test.js passes.

Tagged retroactively from commit `e49fc67` — 1 file changed, +24 −0.

## [0.1.93] — 2026-11-03

- chore: enable Dependabot for GitHub Actions versions

  Task 20261103-F01. Keeps actions/checkout and actions/setup-node current
  without a manual version sweep, one grouped PR per week.

Tagged retroactively from commit `2ca4586` — 1 file changed, +17 −0.

## [0.1.92] — 2026-11-02

- fix(canvas): render a smooth artboard instead of a grid of blocks

  The editor opened on a 64x64 document scaled to ~1100% with the pixel grid
  drawn on every document pixel, so the whole canvas looked like a lattice of
  blocks and every stroke became a giant square.

  - New documents open at a design size (1080 px) with a scale-appropriate brush
  - Smooth anti-aliased strokes with round caps, painted into a stroke buffer so
    opacity never darkens where a stroke overlaps itself
  - Pixel-art mode toggle: crisp nearest-neighbour pixels, whole-number zoom and
    the pixel grid, only when you ask for it
  - Pixel grid and nearest-neighbour scaling are off by default; the transparency
    grid is the conventional light checkerboard
  - Continuous zoom, ctrl/cmd+wheel zoom, plain wheel scrolls
  - Fix object handles swallowing small objects on a zoomed-out large canvas
  - Fix the inline text box positioning against the wrong container
  - History depth adapts to document size so large canvases cannot exhaust memory
  - Cap the canvas backing store by device pixel ratio
  - Remove a duplicated markFontAvailability definition; bump the service worker

Tagged retroactively from commit `29a5c14` — 1 file changed, +1 −1.

## [0.1.91] — 2026-11-02

- fix(canvas): render a smooth artboard instead of a grid of blocks

  The editor opened on a 64x64 document scaled to ~1100% with the pixel grid
  drawn on every document pixel, so the whole canvas looked like a lattice of
  blocks and every stroke became a giant square.

  - New documents open at a design size (1080 px) with a scale-appropriate brush
  - Smooth anti-aliased strokes with round caps, painted into a stroke buffer so
    opacity never darkens where a stroke overlaps itself
  - Pixel-art mode toggle: crisp nearest-neighbour pixels, whole-number zoom and
    the pixel grid, only when you ask for it
  - Pixel grid and nearest-neighbour scaling are off by default; the transparency
    grid is the conventional light checkerboard
  - Continuous zoom, ctrl/cmd+wheel zoom, plain wheel scrolls
  - Fix object handles swallowing small objects on a zoomed-out large canvas
  - Fix the inline text box positioning against the wrong container
  - History depth adapts to document size so large canvases cannot exhaust memory
  - Cap the canvas backing store by device pixel ratio
  - Remove a duplicated markFontAvailability definition; bump the service worker

Tagged retroactively from commit `1b58e5e` — 1 file changed, +12 −3.

## [0.1.90] — 2026-11-02

- fix(canvas): render a smooth artboard instead of a grid of blocks

  The editor opened on a 64x64 document scaled to ~1100% with the pixel grid
  drawn on every document pixel, so the whole canvas looked like a lattice of
  blocks and every stroke became a giant square.

  - New documents open at a design size (1080 px) with a scale-appropriate brush
  - Smooth anti-aliased strokes with round caps, painted into a stroke buffer so
    opacity never darkens where a stroke overlaps itself
  - Pixel-art mode toggle: crisp nearest-neighbour pixels, whole-number zoom and
    the pixel grid, only when you ask for it
  - Pixel grid and nearest-neighbour scaling are off by default; the transparency
    grid is the conventional light checkerboard
  - Continuous zoom, ctrl/cmd+wheel zoom, plain wheel scrolls
  - Fix object handles swallowing small objects on a zoomed-out large canvas
  - Fix the inline text box positioning against the wrong container
  - History depth adapts to document size so large canvases cannot exhaust memory
  - Cap the canvas backing store by device pixel ratio
  - Remove a duplicated markFontAvailability definition; bump the service worker

Tagged retroactively from commit `a547cce` — 1 file changed, +1 −0.

## [0.1.89] — 2026-11-02

- fix(canvas): render a smooth artboard instead of a grid of blocks

  The editor opened on a 64x64 document scaled to ~1100% with the pixel grid
  drawn on every document pixel, so the whole canvas looked like a lattice of
  blocks and every stroke became a giant square.

  - New documents open at a design size (1080 px) with a scale-appropriate brush
  - Smooth anti-aliased strokes with round caps, painted into a stroke buffer so
    opacity never darkens where a stroke overlaps itself
  - Pixel-art mode toggle: crisp nearest-neighbour pixels, whole-number zoom and
    the pixel grid, only when you ask for it
  - Pixel grid and nearest-neighbour scaling are off by default; the transparency
    grid is the conventional light checkerboard
  - Continuous zoom, ctrl/cmd+wheel zoom, plain wheel scrolls
  - Fix object handles swallowing small objects on a zoomed-out large canvas
  - Fix the inline text box positioning against the wrong container
  - History depth adapts to document size so large canvases cannot exhaust memory
  - Cap the canvas backing store by device pixel ratio
  - Remove a duplicated markFontAvailability definition; bump the service worker

Tagged retroactively from commit `f10b051` — 1 file changed, +3 −3.

## [0.1.88] — 2026-11-02

- fix(canvas): render a smooth artboard instead of a grid of blocks

  The editor opened on a 64x64 document scaled to ~1100% with the pixel grid
  drawn on every document pixel, so the whole canvas looked like a lattice of
  blocks and every stroke became a giant square.

  - New documents open at a design size (1080 px) with a scale-appropriate brush
  - Smooth anti-aliased strokes with round caps, painted into a stroke buffer so
    opacity never darkens where a stroke overlaps itself
  - Pixel-art mode toggle: crisp nearest-neighbour pixels, whole-number zoom and
    the pixel grid, only when you ask for it
  - Pixel grid and nearest-neighbour scaling are off by default; the transparency
    grid is the conventional light checkerboard
  - Continuous zoom, ctrl/cmd+wheel zoom, plain wheel scrolls
  - Fix object handles swallowing small objects on a zoomed-out large canvas
  - Fix the inline text box positioning against the wrong container
  - History depth adapts to document size so large canvases cannot exhaust memory
  - Cap the canvas backing store by device pixel ratio
  - Remove a duplicated markFontAvailability definition; bump the service worker

Tagged retroactively from commit `1ade69c` — 1 file changed, +183 −51.

## [0.1.87] — 2026-11-02

- test: assert the displayed canvas is smooth when zoomed out

Tagged retroactively from commit `a3a48c1` — 1 file changed, +12 −0.

## [0.1.86] — 2026-11-02

- fix: clarify the pixel-size control and that photos stay smooth

Tagged retroactively from commit `44dbacf` — 1 file changed, +2 −2.

## [0.1.85] — 2026-11-02

- fix: smooth the artboard when zoomed out so photos never look blocky

Tagged retroactively from commit `f689ea6` — 1 file changed, +5 −3.

## [0.1.84] — 2026-11-02

- docs: native-size photo import

Tagged retroactively from commit `1db769a` — 1 file changed, +2 −1.

## [0.1.83] — 2026-11-02

- test: photo import opens at image size and stays sharp

Tagged retroactively from commit `b901918` — 1 file changed, +32 −0.

## [0.1.82] — 2026-11-02

- fix: import photos at native size instead of downsampling then upscaling

Tagged retroactively from commit `70f0820` — 1 file changed, +47 −21.

## [0.1.81] — 2026-11-02

- docs: HiDPI, worker and layout improvements

Tagged retroactively from commit `409b211` — 1 file changed, +2 −1.

## [0.1.80] — 2026-11-02

- test: async effects through the worker

Tagged retroactively from commit `8963643` — 1 file changed, +6 −1.

## [0.1.79] — 2026-11-02

- feat: web worker for filters, palette and dithering

Tagged retroactively from commit `2488b94` — 1 file changed, +36 −0.

## [0.1.78] — 2026-11-02

- feat: HiDPI backing store, keyboard-safe viewport, worker offload for effects

Tagged retroactively from commit `8509046` — 1 file changed, +108 −11.

## [0.1.77] — 2026-11-02

- feat: radial gradient background control

Tagged retroactively from commit `f621b54` — 1 file changed, +2 −1.

## [0.1.76] — 2026-11-02

- docs: groups, masks and the guide

Tagged retroactively from commit `9c3196d` — 1 file changed, +4 −2.

## [0.1.75] — 2026-11-02

- test: groups, masks and the quick guide

Tagged retroactively from commit `191aad1` — 1 file changed, +56 −0.

## [0.1.74] — 2026-11-02

- feat: layer groups, layer masks and an in-app quick guide

Tagged retroactively from commit `1b0ed08` — 1 file changed, +157 −7.

## [0.1.73] — 2026-11-02

- feat: group row and guide styles

Tagged retroactively from commit `c43fbf6` — 1 file changed, +20 −0.

## [0.1.72] — 2026-11-02

- feat: group and mask controls in the layers panel

Tagged retroactively from commit `89ccccb` — 1 file changed, +12 −0.

## [0.1.71] — 2026-11-02

- feat: app icon 512

Tagged retroactively from commit `a737cca` — 1 file changed, +0 −0.

## [0.1.70] — 2026-11-02

- feat: app icon 192

Tagged retroactively from commit `483e851` — 1 file changed, +0 −0.

## [0.1.69] — 2026-11-02

- docs: handles, PWA and offline support

Tagged retroactively from commit `2866600` — 1 file changed, +9 −0.

## [0.1.68] — 2026-11-02

- test: handles, rotation, PWA assets and style thumbnails

Tagged retroactively from commit `566420a` — 1 file changed, +64 −0.

## [0.1.67] — 2026-11-02

- feat: offline app-shell service worker

Tagged retroactively from commit `1f41f9a` — 1 file changed, +47 −0.

## [0.1.66] — 2026-11-02

- feat: installable PWA manifest

Tagged retroactively from commit `b7698b7` — 1 file changed, +15 −0.

## [0.1.65] — 2026-11-02

- feat: resize and rotate handles, service worker registration, style previews

Tagged retroactively from commit `3a53e4b` — 1 file changed, +159 −2.

## [0.1.64] — 2026-11-02

- feat: style thumbnail styles

Tagged retroactively from commit `0a82a80` — 1 file changed, +14 −0.

## [0.1.63] — 2026-11-02

- feat: PWA manifest link, AI cut-out control, style thumbnails

Tagged retroactively from commit `b316f9c` — 1 file changed, +2 −0.

## [0.1.62] — 2026-11-02

- test: AI background button degrades gracefully

Tagged retroactively from commit `bce7bac` — 1 file changed, +13 −0.

## [0.1.61] — 2026-11-02

- feat: copy-on-write undo history and optional client-side AI cut-out with fallback

Tagged retroactively from commit `0ee4158` — 1 file changed, +102 −4.

## [0.1.60] — 2026-11-02

- feat: AI background removal control in the Photo tab

Tagged retroactively from commit `572dbc8` — 1 file changed, +2 −0.

## [0.1.59] — 2026-11-02

- feat: split background/content/overlay renderer, fractional camera fit, sheet-aware refit

Tagged retroactively from commit `7a32fc5` — 1 file changed, +63 −36.

## [0.1.58] — 2026-11-02

- feat: glass-neu design tokens, layout-flow mobile sheet, artboard camera box

Tagged retroactively from commit `bd435ef` — 1 file changed, +163 −0.

## [0.1.57] — 2026-11-02

- feat: three stacked canvases and mobile sheet grab handle

Tagged retroactively from commit `ef49f2b` — 1 file changed, +3 −0.

## [0.1.56] — 2026-11-02

- docs: document the template gallery

Tagged retroactively from commit `231abc1` — 1 file changed, +4 −0.

## [0.1.55] — 2026-11-02

- test: template gallery creates a sized document with editable text

Tagged retroactively from commit `4f945e6` — 1 file changed, +42 −1.

## [0.1.54] — 2026-11-02

- feat: six designed templates with editable text and auto-fit

Tagged retroactively from commit `84d5670` — 1 file changed, +162 −1.

## [0.1.53] — 2026-11-02

- feat: template card styles

Tagged retroactively from commit `34e3f02` — 1 file changed, +32 −0.

## [0.1.52] — 2026-11-02

- feat: template row on the start screen, templates menu, larger text sizes

Tagged retroactively from commit `737bebf` — 1 file changed, +6 −1.

## [0.1.51] — 2026-11-02

- docs: document editable objects

Tagged retroactively from commit `20ec9f5` — 1 file changed, +7 −0.

## [0.1.50] — 2026-11-02

- test: object creation, editing, dragging, flattening

Tagged retroactively from commit `be18922` — 1 file changed, +55 −0.

## [0.1.49] — 2026-11-02

- feat: editable text and shape objects, drag to move, flatten, saved in projects

Tagged retroactively from commit `8e6329b` — 1 file changed, +331 −59.

## [0.1.48] — 2026-11-02

- feat: object row styles

Tagged retroactively from commit `71de81d` — 1 file changed, +32 −0.

## [0.1.47] — 2026-11-02

- feat: objects panel with editable text and shapes

Tagged retroactively from commit `44cd5a5` — 1 file changed, +13 −0.

## [0.1.46] — 2026-11-02

- docs: document the new entry flow and export formats

Tagged retroactively from commit `598dcd2` — 1 file changed, +6 −2.

## [0.1.45] — 2026-11-02

- test: start screen, duplicate ids, crop and export dialog

Tagged retroactively from commit `ddbb781` — 1 file changed, +18 −1.

## [0.1.44] — 2026-11-02

- feat: crop tool, PNG/JPEG/WebP export, start screen, pinch zoom, grid off by default

Tagged retroactively from commit `1cb63a5` — 1 file changed, +124 −14.

## [0.1.43] — 2026-11-02

- feat: start screen and tool label styles

Tagged retroactively from commit `b4a1a1d` — 1 file changed, +83 −0.

## [0.1.42] — 2026-11-02

- feat: start screen, named tools, crop tool, save status, export formats

Tagged retroactively from commit `8112f85` — 1 file changed, +42 −12.

## [0.1.41] — 2026-11-01

- fix: subtle screen-space checkerboard, quieter grid, checker toggle

Tagged retroactively from commit `bc9da4b` — 1 file changed, +11 −10.

## [0.1.40] — 2026-11-01

- feat: redesign — cleaner panels, mobile bottom sheet, readable font tiles

Tagged retroactively from commit `242d542` — 1 file changed, +298 −359.

## [0.1.39] — 2026-11-01

- feat: checkerboard toggle in the quick bar

Tagged retroactively from commit `1ee0e3e` — 1 file changed, +1 −0.

## [0.1.38] — 2026-11-01

- docs: inline text box, custom fonts, templates

Tagged retroactively from commit `8125307` — 1 file changed, +3 −1.

## [0.1.37] — 2026-11-01

- fix: inline text editor, document-space checkerboard, quieter grid, templates

Tagged retroactively from commit `174e0e8` — 1 file changed, +142 −28.

## [0.1.36] — 2026-11-01

- fix: font tiles no longer clip; polish canvas backdrop

Tagged retroactively from commit `f08988f` — 1 file changed, +67 −0.

## [0.1.35] — 2026-11-01

- feat: floating text box, own-font upload, banner templates

Tagged retroactively from commit `5f45c57` — 1 file changed, +11 −0.

## [0.1.34] — 2026-11-01

- docs: document photo tools and font library

Tagged retroactively from commit `3644499` — 1 file changed, +9 −3.

## [0.1.33] — 2026-11-01

- test: cover fonts, pixelize, scale, crop and auto background

Tagged retroactively from commit `670d63e` — 1 file changed, +42 −2.

## [0.1.32] — 2026-11-01

- feat: photo tools, font library, crop and scale

Tagged retroactively from commit `9e80860` — 1 file changed, +110 −1.

## [0.1.31] — 2026-11-01

- feat: add sharpen, sepia, palette extraction, auto key and resample

Tagged retroactively from commit `cd365f0` — 1 file changed, +100 −0.

## [0.1.30] — 2026-11-01

- feat: font picker styles

Tagged retroactively from commit `4acc4e8` — 1 file changed, +29 −0.

## [0.1.29] — 2026-11-01

- feat: add Photo tab and visual font picker

Tagged retroactively from commit `9e36451` — 1 file changed, +42 −29.

## [0.1.28] — 2026-11-01

- feat: point robots at the sitemap

Tagged retroactively from commit `1adde53` — 1 file changed, +4 −0.

## [0.1.27] — 2026-11-01

- feat: add sitemap for search engines

Tagged retroactively from commit `17c8373` — 1 file changed, +15 −0.

## [0.1.26] — 2026-11-01

- feat: add Google site verification, canonical and social meta

Tagged retroactively from commit `8a7bf91` — 1 file changed, +8 −0.

## [0.1.25] — 2026-11-01

- docs: refresh screenshot

Tagged retroactively from commit `895ae09` — 1 file changed, +0 −0.

## [0.1.24] — 2026-11-01

- docs: rewrite for Pixel Studio Edit

Tagged retroactively from commit `5c5e72c` — 1 file changed, +32 −23.

## [0.1.23] — 2026-11-01

- test: cover text styling, stickers, background and canvas dialog

Tagged retroactively from commit `3e59af0` — 1 file changed, +59 −12.

## [0.1.22] — 2026-11-01

- feat: styled text pipeline, stickers, background fill, remove background

Tagged retroactively from commit `a9ef8f1` — 1 file changed, +356 −173.

## [0.1.21] — 2026-11-01

- feat: add vignette, stripes and background removal

Tagged retroactively from commit `96044c2` — 1 file changed, +57 −0.

## [0.1.20] — 2026-11-01

- feat: sticker grid and status hint styles

Tagged retroactively from commit `0080e5b` — 1 file changed, +31 −0.

## [0.1.19] — 2026-11-01

- feat: Pixel Studio Edit — text effects, stickers, background tools

Tagged retroactively from commit `c6bbe9e` — 1 file changed, +100 −53.

## [0.1.18] — 2026-11-01

- docs: add screenshot

Tagged retroactively from commit `63d20e9` — 1 file changed, +0 −0.

## [0.1.17] — 2026-11-01

- docs: describe the new interface, 3D tools and tests

Tagged retroactively from commit `1206df7` — 1 file changed, +49 −32.

## [0.1.16] — 2026-11-01

- test: add headless browser test that drives every control

Tagged retroactively from commit `c018f16` — 1 file changed, +294 −0.

## [0.1.15] — 2026-11-01

- test: cover 3D routines and ImageData safety

Tagged retroactively from commit `31cded8` — 1 file changed, +33 −0.

## [0.1.14] — 2026-11-01

- feat: rewrite editor wiring, fix boot crash, add 3D and zen mode

Tagged retroactively from commit `682a357` — 1 file changed, +531 −350.

## [0.1.13] — 2026-11-01

- feat: add extrude and perspective; fix read-only ImageData writes

Tagged retroactively from commit `f9df6bf` — 1 file changed, +78 −2.

## [0.1.12] — 2026-11-01

- feat: touch-first layout with mobile bottom sheet

Tagged retroactively from commit `8092188` — 1 file changed, +408 −182.

## [0.1.11] — 2026-11-01

- feat: rebuild the UI with tabbed panels, quick bar and 3D tools

Tagged retroactively from commit `3ffb69b` — 1 file changed, +243 −232.

## [0.1.10] — 2026-11-01

- docs: rename to pixelstudio

Tagged retroactively from commit `1d6f59a` — 1 file changed, +6 −6.

## [0.1.9] — 2026-11-01

- refactor: rename to pixelstudio

Tagged retroactively from commit `6e66c13` — 1 file changed, +1 −1.

## [0.1.8] — 2026-11-01

- refactor: rename to pixelstudio

Tagged retroactively from commit `0bbcb9e` — 1 file changed, +8 −8.

## [0.1.7] — 2026-11-01

- refactor: rename to pixelstudio

Tagged retroactively from commit `9a9cb3d` — 1 file changed, +2 −2.

## [0.1.6] — 2026-11-01

- docs: add README

Tagged retroactively from commit `142de91` — 1 file changed, +98 −0.

## [0.1.5] — 2026-11-01

- test: add unit tests for core routines

Tagged retroactively from commit `8cff3de` — 1 file changed, +71 −0.

## [0.1.4] — 2026-11-01

- feat: add editor tools, layers and file IO

Tagged retroactively from commit `af68db0` — 1 file changed, +1190 −0.

## [0.1.3] — 2026-11-01

- feat: add image, palette and effect routines

Tagged retroactively from commit `54b7e30` — 1 file changed, +457 −0.

## [0.1.2] — 2026-11-01

- feat: add editor styles

Tagged retroactively from commit `b626edc` — 1 file changed, +341 −0.

## [0.1.1] — 2026-11-01

- feat: add Pixel Studio editor page

Tagged retroactively from commit `7a3e317` — 1 file changed, +266 −0.

## [0.1.0] — 2026-11-01

- Initial commit

Tagged retroactively from commit `f807e9d` — 1 file changed, +21 −0.

## About the 0.1.x versions

The repository made 194 commits before v1.2.0 and had tagged none of them. On
2026-12-14 every commit that carried a distinct change was given a retroactive
`v0.1.x` tag on `main`, in commit order, by `scripts/backfill-releases.mjs`.

Merge commits, commits whose tree matched their parent's (there were three, all
empty) and commits that repeated an earlier change (eight identical screenshot
refreshes) are not separate versions. Everything else is: a commit that changed
different lines is a different change. The commit behind each version is the
commit the tag points at, so `git log` and this file cannot disagree.

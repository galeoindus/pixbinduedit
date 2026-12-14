# Changelog

Notable user-facing changes, newest first. Every published version has a section
here, and the GitHub Release for a version is that section, copied by
`.github/workflows/release.yml` — never retyped. `RELEASES.md` is the index over
every version, including the milestones that came before the first release.

## [1.2.0] — 2026-12-14

First public release.

- Browser-based pixel-art, photo and text editor with layers, editable objects,
  effects, project save/restore and PNG, JPEG, WebP and SVG export.
- Installable, offline-capable PWA with twenty no-upload Nirbhar tools.
- No published npm application package or build step; GitHub's release source
  archives contain the static app.
- Background removal uses local colour-based tools; no third-party AI model
  code is loaded at runtime.

## Before 1.2.0 — internal milestones

Development milestones inside this repository, dated by the commit that carried
each one. None of them was published as a release. `RELEASES.md` carries the
same list with the same dates, and `git log` carries the commits themselves.

| Date | Milestone | What it was |
|---|---|---|
| 2026-11-01 | First commit | The Pixel Studio editor page, its styles and the first engine. |
| 2026-11-06 | Nirbhar toolkit | A 13-tool offline toolkit, self-hosted fonts and a manual in 10 languages. |
| 2026-11-06 | Nirbhar v1.1 | Cut-outs cleaned up, backgrounds and shadows, a collage tool, ZIP packs and a worker. |
| 2026-11-11 | Advanced editor release | Offline shell refreshed for the advanced editor. |
| 2026-11-12 | Four more tools | Pixel, Glow, Motion and Grid join the toolkit. |
| 2026-11-13 | Renamed to PixbinduEdit | The project took its current name; search verification returned to the owner. |
| 2026-11-14 | Public repository | The repository was created on GitHub. This is not a release date. |
| 2026-11-30 | Audit pass | Engine and editor defects fixed, the CSP and accessibility tightened, and a forgotten cache-version bump made to fail instead of going stale. |

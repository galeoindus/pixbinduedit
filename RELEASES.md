# Releases

Every version this repository has published, newest first. Generated from `git tag` and `CHANGELOG.md` by `scripts/release-index.mjs` — 1 version between 2026-12-14 and 2026-12-14. Do not edit by hand; run the script.

| Version | Date | Commit | Notes |
|---|---|---|---|
| [v1.2.0](https://github.com/galeoindus/pixbinduedit/releases/tag/v1.2.0) | 2026-12-14 | `d9edd14` | First public release. |

## Before the first release

These are development milestones inside this repository, not published releases. Each date is the date of the commit that carried the work; the full commit-by-commit record is `git log`.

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

## How this is published

- A release is a `vX.Y.Z` tag. `.github/workflows/release.yml` creates it, with the notes taken from the matching `CHANGELOG.md` section by `scripts/changelog-section.mjs` — the note is never retyped.
- `.github/workflows/automatic-version-bump.yml` raises the patch version after every green run on `main`, so a shipped change cannot go unnumbered.
- `.github/workflows/version.yml` fails a push whose `package.json` and `package-lock.json` disagree about the version.
- `npm run release` raises the version by hand, for a minor or major release; `npm run notes 1.2.0` prints one release's notes.

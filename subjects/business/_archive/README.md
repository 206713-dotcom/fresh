# Business archive

Files here were moved out of the live Business tree with `git mv`, keeping their
original relative paths under this directory. Nothing was deleted: each item can
be restored with `git mv subjects/business/_archive/<path> subjects/business/<path>`.
All items were checked against the whole `subjects/business` tree and the site
root (HTML, JS, JSON, service worker, build scripts, tests and `.github`
workflows) before moving; nothing live referenced them.

## Moved items

| Archived path | Original path | Reason |
| --- | --- | --- |
| `_archive/FEATURE-PARITY-MATRIX.md` | `subjects/business/FEATURE-PARITY-MATRIX.md` | Superseded Stage-1 feature inventory/parity notes (superseded by the now-archived `PARITY-AUDIT-MASTER.md`); prose only, no live reference. |
| `_archive/FEATURES-OLD-SITE.md` | `subjects/business/FEATURES-OLD-SITE.md` | Historical audit of the removed React/static site; prose only, no live reference. |
| `_archive/FEATURES-OLD-SITE-GAPS.md` | `subjects/business/FEATURES-OLD-SITE-GAPS.md` | Follow-up gap inventory derived from the historical audit; prose only, no live reference. |
| `_archive/FRAGMENT_SPEC.md` | `subjects/business/FRAGMENT_SPEC.md` | Working spec for the old video-fragment pipeline; prose only, no live reference. |
| `_archive/PARITY-AUDIT-MASTER.md` | `subjects/business/PARITY-AUDIT-MASTER.md` | Superseded parity audit report; prose only, no live reference. |
| `_archive/PARITY-AUDIT-MASTER-v2.md` | `subjects/business/PARITY-AUDIT-MASTER-v2.md` | Follow-up parity audit report; prose only, no live reference. |
| `_archive/SPEC.md` | `subjects/business/SPEC.md` | Original "MASTER SPEC" prompt/instructions for generating the video library; prose only, no live reference. |
| `_archive/dev/DRAW_SPECS.md` | `subjects/business/dev/DRAW_SPECS.md` | Scratch integration notes for scene artwork; prose only, no live reference. |
| `_archive/explore/INVENTORY.md` | `subjects/business/explore/INVENTORY.md` | One-off feature inventory report for the Explore menu; prose only, no live reference. |

`subjects/business/README.md` still mentions several of these reports as
historical context. Those mentions are plain text/backticks, not links or
runtime references, so they were left unchanged.

## Deliberately kept in the live tree

- `tmp_shards/` — read by `tools/video_gatekeeper.py` (`SHARDS = ROOT / "tmp_shards"`)
  and recorded in `data/video_validation_report.json`.
- `NEEDS-RE-RECORD.md` — read by `tests/business-narration-audit.test.mjs`.
- `dev/FULL_SCRIPT.md` — fetched by `full-script.html` and used by dev scripts.
- `FAST-LOAD.md`, `PERF_OWNERSHIP.md`, `VIDEO_PIPELINE.md` — referenced from live
  JS comments and/or linked from the live README.
- `README.md`, `data/paper1.json` (32.4 MB) and `data/paper2.json` (53.3 MB) —
  primary project docs / banks used by build scripts and tests.
- `assets/main-x5NJ3Ik5.js` and `training/kaggle-training-pack.zip` — already
  removed from the repository in commit `c0c90cbc`; `legacy.html` no longer
  loads the bundle.

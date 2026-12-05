# EcBiz performance build — file ownership (binding)

Repo root: the repository root (all paths below are relative to it).
Shared/merge files are edited ONLY by the orchestrator after builders finish.

## PA — narration converter
Owns: `subjects/business/dev/convert_narration.js` (new), `subjects/business/package.json`,
`subjects/business/package-lock.json`, and new compressed assets
`subjects/business/assets/videos/audio/**/*.webm`.
May install `ffmpeg-static` locally under subjects/business/node_modules (ignored).
Must NOT edit videos.js or delete WAVs.

## PV — video player
Owns: `subjects/business/js/views/videos.js`.
Use the new `.webm` clips, preload metadata, prefetch next clip, keep all behavior.
Must NOT touch audio assets or shared shell files.

## PP1 — Paper 1 bank split
Owns: `subjects/business/js/views/paper1.js`, `subjects/business/data/paper1-index.json` (new),
`subjects/business/data/paper1.sections/**` (new), `subjects/business/data/gz/paper1.sections/**` (new),
`subjects/business/data/gz/paper1-index.json.gz` (new).
Must NOT edit core.js/app.js/fast-load.js/HTML.

## PP2 — Paper 2 bank split + subpart prompts
Owns: `subjects/business/js/views/paper2.js`, `subjects/business/learn/site/practice.js`,
`subjects/business/data/paper2-index.json` (new), `subjects/business/data/paper2.sections/**` (new),
`subjects/business/data/gz/paper2.sections/**` (new), `subjects/business/data/gz/paper2-index.json.gz` (new).
Must NOT edit core.js/app.js/fast-load.js/HTML.

## PF — feature regression fixes
Owns: `subjects/business/js/views/misc.js` (restore second Back to Sections link),
`subjects/business/learn/site/app.js` (full glossary reachable from TOOLBOX),
`subjects/business/js/views/glossary.js` (if needed for A-Z/mode restore).
Must NOT edit app.js/index.html/fast-load.js/videos.js/paper1.js/paper2.js.

## MERGE — orchestrator only
Owns: `subjects/business/js/app.js`, `subjects/business/index.html`,
`subjects/business/Business.html`, `subjects/business/js/fast-load.js`,
`subjects/fresh-embed.js`, and any CSS under subjects/business needed for inline spinner.
Applies lazy-loader, defer/redirect fix, font trim, gis-points.css non-blocking, caching comment.

## HELPER — glm-5.3-flash:free
Read-only design helper. Produces detailed lazy-loader design, redirect edge-case analysis,
converter script review. Writes no files.

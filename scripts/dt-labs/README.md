# Blueprint labs build

`node scripts/dt-labs/build.mjs` writes `subjects/design-and-technology/site/labs.js` from the old RM Revise app (its data, 3D models, default shop and goals, copied unchanged from commit fa76253) plus the new UI and the local game rules in `src/`. The site keeps no student names and has no leaderboard, friend cards, class board or teacher tools. `src/labs.css` is copied to `site/labs.css`.

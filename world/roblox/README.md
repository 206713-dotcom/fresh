# Fresh World on Roblox

The whole game is made here, without opening Roblox Studio: the islands, the nine games, the points and the screens.

- `isles/` draws the plaza and each island with the kit in `kit.luau`.
- `src/shared/World.luau` holds every name, colour and rule sentence. `src/shared/Questions.luau` holds the questions, `src/shared/Looks.luau` the pets, trails and gliders with their prices.
- `src/server/` runs the games and saves Sparks and stars (`Extras.luau`: daily quests, the shop, hidden cubes, star showers). The server decides every payment; a player's device only asks. Saved numbers only go up (earned, spent), so two servers can never undo each other.
- `src/client/` is what a player sees: `Fly.luau` (double jump, glide, launch pads, wind), `Wardrobe.luau` (pets, trails, gliders), `Sky.luau` (day and night, the music, falling stars).
- Seven games have a harder gold round, opened by three stars: `gold` in `World.luau`, its levels in `Rules.luau`. Winning one pays once.
- `build.luau` turns it into `FreshWorld.rbxl`, the file Studio opens.

You need [Lune](https://github.com/lune-org/lune) (made with 0.11.2). From this folder:

```sh
lune run build out                      # out/FreshWorld.rbxl, out/world.json, out/places.js
lune run test/play out out/screens.json # pretend players play every game, well, badly and by cheating (about a minute)
lune run test/extras out out/screens2.json # gold rounds, quests, the shop, flying, cubes, star showers (about a minute)
node test/bank.mjs                      # Deep Answer's rarities agree with Krillion's
node test/screens.mjs out/screens2.json <folder>  # draws the game's screens at phone and iPad sizes
node test/pictures.mjs <folder>         # the web page's pictures, the Roblox icon and thumbnail
```

After changing an island or a word, copy `out/world.json` to `world/` and `out/places.js` to `world/js/`, raise `world.json?v=` in `world/js/tour.js`, and run `node --test tests/world.test.mjs` from the top folder.

The tests use a pretend Roblox (`test/sim.luau`), so press Play in Studio before publishing a change.

Rules for this game: no links, website names or school name inside it, because Roblox does not allow links out and players can be any age. Sparks are not GIS Points: Roblox and the website cannot talk to each other.

When it is published, put its link in `ROBLOX` at the top of `world/js/tour.js`. Every "Opening on Roblox soon" then becomes a Play button. Then change "opening on Roblox soon" where the rest of Fresh says it: `showcase/data.js`, `index.html` and `scripts/build-freshly-index.mjs` (run that script after).

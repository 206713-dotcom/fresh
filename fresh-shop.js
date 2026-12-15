// Fresh Shop: spend GIS Points on a 3D avatar and on site themes.
// What a student owns and wears is saved in this browser only (localStorage "fresh:shop:v1"): no account, no server.
// Buying goes through window.FreshPoints.transaction (gis-points.js), so the price leaves the shared balance and the
// item is saved in one step. Some items are never sold: badges unlock them (fresh-badges.js).
// The avatar is CSS 3D boxes and flat pieces (fresh-avatar.css): no libraries, no canvas.
// window.FreshShop: items, slots, rarities, read(), buy(id), equip(id), grant(wallet, ids), avatar(host, look, options), cheer(host).
// Items marked summon come only from Summon boxes (summon.js), and mutations from them give the avatar an aura.
(() => {
  "use strict";
  if (window.FreshShop) return;
  const KEY = "fresh:shop:v1";
  const EVENT = "fresh:shop-change";
  const me = document.currentScript;
  const home = new URL("./", me && me.src ? me.src : location.href);

  // The slots, in the order the Shop shows them
  const SLOTS = [
    ["colour", "Colours"], ["face", "Faces"], ["outfit", "Outfits"], ["hat", "Hats"],
    ["extra", "Extras"], ["pet", "Pets"], ["frame", "Backdrops"], ["theme", "Themes"],
  ];
  const RARITIES = {common: "Common", rare: "Rare", epic: "Epic", legendary: "Legendary", divine: "Divine", secret: "Secret"};

  // r: rarity. xmas: in the Christmas collection. unlock: "badge id:tier" for items a badge gives (never sold).
  const I = (id, name, cost, r, more) => ({id, kind: id.split("-")[0], name, cost, r, ...more});
  const ITEMS = [
    I("colour-mint", "Mint", 0, "common", {c: "#4fae7e"}),
    I("colour-lime", "Lime", 40, "common", {c: "#93bf35"}),
    I("colour-sky", "Sky", 50, "common", {c: "#5aa9e6"}),
    I("colour-peach", "Peach", 60, "common", {c: "#ee9459"}),
    I("colour-ocean", "Ocean", 80, "rare", {c: "#2f7fc1"}),
    I("colour-coral", "Coral", 80, "rare", {c: "#e5675b"}),
    I("colour-grape", "Grape", 90, "rare", {c: "#8a5cc7"}),
    I("colour-berry", "Berry", 120, "epic", {c: "#c2457a"}),
    I("colour-charcoal", "Charcoal", 120, "epic", {c: "#3d4a46"}),
    I("colour-gold", "Gold", 300, "legendary", {c: "#d9a520"}),
    I("colour-ruby", "Ruby", 200, "epic", {c: "#c0273b"}),
    I("colour-diamond", "Diamond", 250, "epic", {c: "#5fd3d6"}),
    I("colour-obsidian", "Obsidian", 1500, "legendary", {c: "#2a2633"}),
    I("colour-emerald", "Emerald", 8000, "legendary", {c: "#0f9d58"}),
    I("colour-sand", "Sand", 50, "common", {c: "#d6b47a"}),
    I("colour-teal", "Teal", 90, "rare", {c: "#1f9e9a"}),
    I("colour-midnight", "Midnight", 180, "epic", {c: "#24345e"}),
    I("colour-lava", "Lava", 2500, "legendary", {c: "#e0451f"}),
    I("colour-platinum", "Platinum", 20000, "legendary", {c: "#c9d3db"}),
    I("colour-void", "Void", 250000, "legendary", {c: "#1a1530"}),
    // only from a Summon box (summon.js): never sold
    I("colour-mintchip", "Mint chip", 0, "common", {c: "#9fe0c4", summon: true}),
    I("colour-bubblegum", "Bubblegum", 0, "common", {c: "#f49ac1", summon: true}),
    I("colour-glacier", "Glacier", 0, "rare", {c: "#8fd3f4", summon: true}),
    I("colour-toxic", "Toxic", 0, "rare", {c: "#9be22d", summon: true}),
    I("colour-sakura", "Sakura", 0, "epic", {c: "#ffb7d0", summon: true}),
    I("colour-nebula", "Nebula", 0, "epic", {c: "#6d4bd8", summon: true}),
    I("colour-magma", "Magma", 0, "legendary", {c: "#ff5a1f", summon: true}),
    I("colour-prism", "Prism", 0, "legendary", {c: "#f7f2ff", summon: true}),
    I("colour-cottoncandy", "Cotton candy", 0, "common", {c: "#f7c6e0", summon: true}),
    I("colour-moss", "Moss", 0, "common", {c: "#6b8f3a", summon: true}),
    I("colour-lagoon", "Lagoon", 0, "rare", {c: "#20c4c8", summon: true}),
    I("colour-ember", "Ember", 0, "rare", {c: "#ff7849", summon: true}),
    I("colour-rosegold", "Rose gold", 0, "epic", {c: "#e8a598", summon: true}),
    I("colour-twilight", "Twilight", 0, "epic", {c: "#4b3f8f", summon: true}),
    I("colour-sunbeam", "Sunbeam", 0, "legendary", {c: "#ffd23f", summon: true}),
    I("colour-celestial", "Celestial", 0, "divine", {c: "#bfe6ff", summon: true}),
    I("colour-snowman", "Snowman", 80, "rare", {c: "#dfe9f1", xmas: true}),
    I("colour-gingerbread", "Gingerbread", 80, "rare", {c: "#b06a34", xmas: true}),

    I("face-smile", "Smile", 0, "common"),
    I("face-grin", "Big grin", 30, "common"),
    I("face-wink", "Wink", 40, "common"),
    I("face-surprised", "Surprised", 40, "common"),
    I("face-sleepy", "Sleepy", 60, "rare"),
    I("face-cool", "Cool shades", 100, "rare"),
    I("face-starry", "Star eyes", 150, "epic"),
    I("face-hearts", "Heart eyes", 150, "epic"),
    I("face-cheeky", "Cheeky", 50, "common"),
    I("face-determined", "Determined", 80, "rare"),
    I("face-robot", "Robot eyes", 300, "epic"),
    I("face-gold", "Golden gaze", 15000, "legendary"),
    I("face-galaxy", "Starlight eyes", 120000, "legendary"),
    I("face-jolly", "Jolly", 70, "rare", {xmas: true}),

    I("outfit-none", "Just me", 0, "common"),
    I("outfit-hoodie", "Hoodie", 60, "common"),
    I("outfit-jersey", "Sports jersey", 80, "common"),
    I("outfit-labcoat", "Lab coat", 100, "rare"),
    I("outfit-suit", "Sharp suit", 160, "epic"),
    I("outfit-apron", "Workshop apron", 70, "common"),
    I("outfit-hivis", "Hi-vis vest", 120, "rare"),
    I("outfit-diamond", "Diamond armour", 6000, "legendary"),
    I("outfit-astronaut", "Astronaut suit", 40000, "legendary"),
    I("outfit-tracksuit", "Tracksuit", 90, "common"),
    I("outfit-chef", "Chef's whites", 110, "rare"),
    I("outfit-pilot", "Flight suit", 240, "epic"),
    I("outfit-knight", "Knight armour", 900, "epic"),
    I("outfit-gold", "Gold armour", 25000, "legendary"),
    I("outfit-galaxy", "Starfield robe", 200000, "legendary"),
    I("outfit-jumper", "Christmas jumper", 100, "rare", {xmas: true}),
    I("outfit-elf", "Elf tunic", 130, "epic", {xmas: true}),
    I("outfit-robe", "Scholar's robe", 0, "legendary", {unlock: "lessons:3"}),

    I("hat-none", "Leaf sprout", 0, "common"),
    I("hat-cap", "Cap", 60, "common"),
    I("hat-beanie", "Beanie", 80, "common"),
    I("hat-grad", "Graduation cap", 150, "rare"),
    I("hat-wizard", "Wizard hat", 220, "epic"),
    I("hat-crown", "Crown", 400, "legendary"),
    I("hat-hardhat", "Hard hat", 120, "rare"),
    I("hat-tophat", "Top hat", 260, "epic"),
    I("hat-viking", "Horned helmet", 320, "epic"),
    I("hat-diamond", "Diamond helmet", 6000, "legendary"),
    I("hat-halo", "Angel halo", 30000, "legendary"),
    I("hat-emperor", "Emperor's crown", 50000, "legendary"),
    I("hat-bucket", "Bucket hat", 70, "common"),
    I("hat-chef", "Chef's hat", 110, "rare"),
    I("hat-pilot", "Aviator cap", 220, "epic"),
    I("hat-knight", "Knight helmet", 800, "epic"),
    I("hat-gold", "Gold helmet", 25000, "legendary"),
    I("hat-stars", "Crown of stars", 250000, "legendary"),
    I("hat-santa", "Santa hat", 120, "rare", {xmas: true}),
    I("hat-antlers", "Reindeer antlers", 100, "rare", {xmas: true}),
    I("hat-laurel", "Golden laurel", 0, "legendary", {unlock: "points:3"}),

    I("extra-none", "Nothing extra", 0, "common"),
    I("extra-glasses", "Glasses", 50, "common"),
    I("extra-bowtie", "Bow tie", 60, "common"),
    I("extra-headphones", "Headphones", 90, "rare"),
    I("extra-backpack", "Backpack", 100, "rare"),
    I("extra-cape", "Hero cape", 180, "epic"),
    I("extra-goggles", "Safety goggles", 70, "common"),
    I("extra-wings", "Golden wings", 20000, "legendary"),
    I("extra-jetpack", "Jetpack", 75000, "legendary"),
    I("extra-tie", "Necktie", 40, "common"),
    I("extra-guitar", "Guitar", 300, "epic"),
    I("extra-sword", "Sword", 900, "epic"),
    I("extra-dragonwings", "Dragon wings", 200000, "legendary"),
    I("extra-scarf", "Christmas scarf", 80, "common", {xmas: true}),
    I("extra-lights", "Fairy lights", 120, "rare", {xmas: true}),
    I("extra-medal", "Explorer's medal", 0, "epic", {unlock: "explorer:2"}),

    I("pet-none", "No pet", 0, "common"),
    I("pet-bunny", "Bunny", 100, "common"),
    I("pet-cat", "Cat", 120, "rare"),
    I("pet-dog", "Puppy", 120, "rare"),
    I("pet-robot", "Robot", 200, "epic"),
    I("pet-dragon", "Baby dragon", 450, "legendary"),
    I("pet-fox", "Fox", 160, "rare"),
    I("pet-panda", "Panda", 280, "epic"),
    I("pet-phoenix", "Phoenix", 12000, "legendary"),
    I("pet-rocket", "Pocket rocket", 60000, "legendary"),
    I("pet-hamster", "Hamster", 90, "common"),
    I("pet-frog", "Frog", 110, "common"),
    I("pet-duck", "Duckling", 120, "rare"),
    I("pet-turtle", "Turtle", 160, "rare"),
    I("pet-unicorn", "Unicorn", 1200, "epic"),
    I("pet-golddragon", "Golden dragon", 300000, "legendary"),
    I("pet-ufo", "Flying saucer", 500000, "legendary"),
    I("pet-penguin", "Penguin", 150, "epic", {xmas: true}),
    I("pet-owl", "Wise owl", 0, "epic", {unlock: "questions:2"}),

    I("frame-none", "Plain", 0, "common"),
    I("frame-meadow", "Meadow", 40, "common"),
    I("frame-sunrise", "Sunrise", 60, "common"),
    I("frame-ocean", "Lagoon", 80, "rare"),
    I("frame-starry", "Starry night", 120, "rare"),
    I("frame-aurora", "Aurora", 220, "epic"),
    I("frame-golden", "Golden rays", 400, "legendary"),
    I("frame-blueprint", "Blueprint grid", 120, "rare"),
    I("frame-volcano", "Volcano", 280, "epic"),
    I("frame-galaxy", "Galaxy", 3000, "legendary"),
    I("frame-blackhole", "Black hole", 100000, "legendary"),
    I("frame-workshop", "Workshop wall", 100, "common"),
    I("frame-desert", "Desert dunes", 150, "rare"),
    I("frame-city", "City lights", 220, "rare"),
    I("frame-reef", "Coral reef", 300, "epic"),
    I("frame-code", "Code rain", 1800, "epic"),
    I("frame-vault", "Gold vault", 250000, "legendary"),
    I("frame-supernova", "Supernova", 1000000, "legendary"),
    I("frame-snow", "Snowy night", 90, "rare", {xmas: true}),
    I("frame-candy", "Candy cane", 70, "common", {xmas: true}),
    I("frame-flame", "Streak flame", 0, "epic", {unlock: "streak:2"}),

    I("theme-fresh", "Fresh", 0, "common", {sw: ["#203e32", "#e4eeb2", "#f6bb83"]}),
    I("theme-ocean", "Ocean", 150, "rare", {sw: ["#12324a", "#bfe3f2", "#f2c46d"]}),
    I("theme-sunset", "Sunset", 150, "rare", {sw: ["#3d1f2b", "#ffd6a8", "#f27d5b"]}),
    I("theme-lavender", "Lavender", 180, "rare", {sw: ["#2e2448", "#e6dcfb", "#f3b6d0"]}),
    I("theme-sakura", "Sakura", 220, "epic", {sw: ["#43202e", "#ffe1ea", "#f08fb0"]}),
    I("theme-aurora", "Aurora", 260, "epic", {sw: ["#0d2b33", "#c8f3e4", "#8f7cf0"]}),
    I("theme-xmas", "Christmas Eve", 200, "epic", {xmas: true, sw: ["#5e1418", "#f3e2b0", "#3f7a4a"]}),
    I("theme-frost", "Frosty Winter", 150, "rare", {xmas: true, sw: ["#1d3557", "#e6f1fa", "#9cc6e4"]}),
    I("theme-candy", "Candy Cane", 120, "rare", {xmas: true, sw: ["#7a1420", "#fff1f1", "#e34b4b"]}),
    I("theme-gold", "Golden Hour", 0, "legendary", {unlock: "badges:3", sw: ["#3a2a0a", "#fbe7b0", "#e0a21a"]}),

    // more only from Summon boxes: recoloured hats and pets (base: the shape they share), backdrops and themes
    I("hat-silvercrown", "Silver crown", 0, "epic", {summon: true, base: "hat-crown"}),
    I("hat-obsidiancrown", "Obsidian crown", 0, "legendary", {summon: true, base: "hat-crown"}),
    I("hat-whitetophat", "Ivory top hat", 0, "rare", {summon: true, base: "hat-tophat"}),
    I("hat-voidhalo", "Void halo", 0, "divine", {summon: true, base: "hat-halo"}),
    I("pet-blackcat", "Black cat", 0, "rare", {summon: true, base: "pet-cat"}),
    I("pet-wolf", "Wolf", 0, "rare", {summon: true, base: "pet-dog"}),
    I("pet-snowfox", "Snow fox", 0, "epic", {summon: true, base: "pet-fox"}),
    I("pet-redpanda", "Red panda", 0, "epic", {summon: true, base: "pet-panda"}),
    I("pet-icedragon", "Ice dragon", 0, "legendary", {summon: true, base: "pet-dragon"}),
    I("pet-shadowdragon", "Shadow dragon", 0, "legendary", {summon: true, base: "pet-dragon"}),
    I("pet-goldduck", "Golden duck", 0, "epic", {summon: true, base: "pet-duck"}),
    I("pet-cosmicowl", "Cosmic owl", 0, "divine", {summon: true, base: "pet-owl"}),
    I("frame-sakura", "Sakura grove", 0, "rare", {summon: true}),
    I("frame-deepsea", "Deep sea", 0, "rare", {summon: true}),
    I("frame-candyland", "Candyland", 0, "common", {summon: true}),
    I("frame-sunsetbeach", "Sunset beach", 0, "epic", {summon: true}),
    I("frame-rainbow", "Rainbow road", 0, "epic", {summon: true}),
    I("frame-nebula", "Nebula", 0, "legendary", {summon: true}),
    I("frame-thunder", "Thunderstorm", 0, "legendary", {summon: true}),
    I("frame-heaven", "Heaven's gate", 0, "divine", {summon: true}),
    I("theme-midnight", "Midnight", 0, "epic", {summon: true, sw: ["#0b1026", "#c9d4ff", "#7c8cff"]}),
    I("theme-matcha", "Matcha", 0, "rare", {summon: true, sw: ["#1f2a14", "#e6f0c8", "#9cbf5a"]}),
    I("theme-neon", "Neon", 0, "legendary", {summon: true, sw: ["#0a0614", "#f0e6ff", "#ff3df2"]}),

    // the rarer Summon set: pal recolours a pet ([p1, p2, p3]) and hc a hat ([main, band]) on its base shape
    I("colour-pearl", "Pearl", 0, "rare", {c: "#efe9dc", summon: true}),
    I("colour-jade", "Jade", 0, "rare", {c: "#00a86b", summon: true}),
    I("colour-bronze", "Bronze", 0, "rare", {c: "#b0753a", summon: true}),
    I("colour-crimson", "Crimson", 0, "epic", {c: "#b3122e", summon: true}),
    I("colour-ultraviolet", "Ultraviolet", 0, "epic", {c: "#7b2ff7", summon: true}),
    I("colour-onyx", "Onyx", 0, "legendary", {c: "#24212c", summon: true}),
    I("colour-aurora", "Aurora", 0, "legendary", {c: "#5fe3c0", summon: true}),
    I("colour-hologram", "Hologram", 0, "legendary", {c: "#c6ecff", summon: true}),
    I("colour-starlight", "Starlight", 0, "divine", {c: "#fff0b8", summon: true}),
    I("colour-voidblack", "Void", 0, "divine", {c: "#0d0b16", summon: true}),
    I("colour-singularity", "Singularity", 0, "secret", {c: "#3b0f5c", summon: true}),
    I("colour-genesis", "Genesis", 0, "secret", {c: "#fffaf0", summon: true}),
    I("pet-pinkfrog", "Pink frog", 0, "rare", {summon: true, base: "pet-frog", pal: ["#f49ac1", "#d9628f", "#2a2a2a"]}),
    I("pet-arcticwolf", "Arctic wolf", 0, "epic", {summon: true, base: "pet-dog", pal: ["#eef2f6", "#b8c4cf", "#2a2a2a"]}),
    I("pet-rubyduck", "Ruby duck", 0, "epic", {summon: true, base: "pet-duck", pal: ["#e0245e", "#a3123f", "#f5a623"]}),
    I("pet-emperorpenguin", "Emperor penguin", 0, "epic", {summon: true, base: "pet-penguin", pal: ["#1f2a36", "#f2c230", "#f5a623"]}),
    I("pet-ghostcat", "Ghost cat", 0, "epic", {summon: true, base: "pet-cat", pal: ["#e8ecff", "#b9c2ef"]}),
    I("pet-rainbowunicorn", "Rainbow unicorn", 0, "legendary", {summon: true, base: "pet-unicorn", pal: ["#ffffff", "#a78bfa", "#60a5fa"]}),
    I("pet-goldcat", "Golden cat", 0, "legendary", {summon: true, base: "pet-cat", pal: ["#f2c230", "#c98a0c"]}),
    I("pet-firefox", "Fire fox", 0, "legendary", {summon: true, base: "pet-fox", pal: ["#ff4d1a", "#c22a00", "#ffd23f"]}),
    I("pet-emeralddragon", "Emerald dragon", 0, "legendary", {summon: true, base: "pet-dragon", pal: ["#12b886", "#0b7a55", "#ffd84d"]}),
    I("pet-snowowl", "Snowy owl", 0, "legendary", {summon: true, base: "pet-owl", pal: ["#f4f6fa", "#c9d2de", "#f5a623"]}),
    I("pet-goldturtle", "Golden turtle", 0, "legendary", {summon: true, base: "pet-turtle", pal: ["#f2c230", "#8a5a06"]}),
    I("pet-voiddragon", "Void dragon", 0, "divine", {summon: true, base: "pet-dragon", pal: ["#1a0f2e", "#090512", "#c06bff"]}),
    I("pet-darkphoenix", "Dark phoenix", 0, "divine", {summon: true, base: "pet-phoenix", pal: ["#3a1460", "#7b2ff7", "#ff3df2"]}),
    I("pet-shadowunicorn", "Shadow unicorn", 0, "divine", {summon: true, base: "pet-unicorn", pal: ["#2a2633", "#ff5fd0", "#f2c230"]}),
    I("pet-icephoenix", "Ice phoenix", 0, "secret", {summon: true, base: "pet-phoenix", pal: ["#7fd3ff", "#c9f0ff", "#ffffff"]}),
    I("pet-celestialdragon", "Celestial dragon", 0, "secret", {summon: true, base: "pet-dragon", pal: ["#f7f2ff", "#bfe6ff", "#ffd84d"]}),
    I("hat-firewizard", "Fire wizard hat", 0, "epic", {summon: true, base: "hat-wizard", hc: ["#c22a00", "#ffd23f"]}),
    I("hat-rubycrown", "Ruby crown", 0, "legendary", {summon: true, base: "hat-crown", hc: ["#c8102e", "#f2c230"]}),
    I("hat-goldtophat", "Golden top hat", 0, "legendary", {summon: true, base: "hat-tophat", hc: ["#f2c230", "#1c1f24"]}),
    I("hat-starwizard", "Starry wizard hat", 0, "legendary", {summon: true, base: "hat-wizard", hc: ["#0b1026", "#fff3c4"]}),
    I("hat-diamondcrown", "Diamond crown", 0, "divine", {summon: true, base: "hat-crown", hc: ["#bff3f5", "#5fd3d6"]}),
    I("hat-pinkdiamond", "Pink diamond", 0, "divine", {summon: true, base: "hat-diamond", hc: ["#ff6fa8", "#ffc2d8", "#d6336c"]}),
    I("hat-voidcrown", "Void crown", 0, "secret", {summon: true, base: "hat-crown", hc: ["#160c26", "#b06bff"]}),
    I("frame-lavaflow", "Lava flow", 0, "epic", {summon: true}),
    I("frame-moonlit", "Moonlit lake", 0, "epic", {summon: true}),
    I("frame-polarlights", "Northern lights", 0, "legendary", {summon: true}),
    I("frame-cloudkingdom", "Cloud kingdom", 0, "legendary", {summon: true}),
    I("frame-crystalcave", "Crystal cave", 0, "divine", {summon: true}),
    I("frame-eventhorizon", "Event horizon", 0, "secret", {summon: true}),
    // the Santa box (summon.js, limited to the festive season): its own set, never in the other boxes
    I("colour-snowdrift", "Snowdrift", 0, "common", {c: "#f4f8ff", summon: true, santa: true, xmas: true}),
    I("colour-hollyberry", "Holly berry", 0, "rare", {c: "#c4122f", summon: true, santa: true, xmas: true}),
    I("colour-evergreen", "Evergreen", 0, "rare", {c: "#1f6b3a", summon: true, santa: true, xmas: true}),
    I("colour-cinnamon", "Cinnamon", 0, "epic", {c: "#b8733a", summon: true, santa: true, xmas: true}),
    I("colour-frostbite", "Frostbite", 0, "epic", {c: "#9fe8ff", summon: true, santa: true, xmas: true}),
    I("colour-northstar", "North star", 0, "legendary", {c: "#fff2a8", summon: true, santa: true, xmas: true}),
    I("colour-mistletoe", "Mistletoe", 0, "divine", {c: "#3fae5a", summon: true, santa: true, xmas: true}),
    I("pet-gingercat", "Gingerbread cat", 0, "common", {base: "pet-cat", pal: ["#c98a4b", "#8a5a2e"], summon: true, santa: true, xmas: true}),
    I("pet-reindeer", "Reindeer", 0, "rare", {base: "pet-dog", pal: ["#8a5a3b", "#5b3a22", "#c8282d"], summon: true, santa: true, xmas: true}),
    I("pet-elfduck", "Elf duck", 0, "rare", {base: "pet-duck", pal: ["#2f9e4f", "#1f6b3a", "#c8282d"], summon: true, santa: true, xmas: true}),
    I("pet-santapenguin", "Santa penguin", 0, "epic", {base: "pet-penguin", pal: ["#c8282d", "#f6f4ee", "#f2c230"], summon: true, santa: true, xmas: true}),
    I("pet-frostdragon", "Frost dragon", 0, "legendary", {base: "pet-dragon", pal: ["#eef7ff", "#9fd8ff", "#c8282d"], summon: true, santa: true, xmas: true}),
    I("pet-yulephoenix", "Yule phoenix", 0, "divine", {base: "pet-phoenix", pal: ["#c8102e", "#1f8a4c", "#ffd23f"], summon: true, santa: true, xmas: true}),
    I("pet-northpoleunicorn", "North Pole unicorn", 0, "secret", {base: "pet-unicorn", pal: ["#ffffff", "#c8282d", "#2f9e4f"], summon: true, santa: true, xmas: true}),
    I("hat-elfwizard", "Elf hat", 0, "rare", {base: "hat-wizard", hc: ["#2f9e4f", "#c8282d"], summon: true, santa: true, xmas: true}),
    I("hat-hollycrown", "Holly crown", 0, "epic", {base: "hat-crown", hc: ["#1f6b3a", "#c8282d"], summon: true, santa: true, xmas: true}),
    I("hat-frostsanta", "Frost Santa hat", 0, "epic", {base: "hat-santa", hc: ["#7fd3ff", "#ffffff"], summon: true, santa: true, xmas: true}),
    I("hat-goldsanta", "Golden Santa hat", 0, "legendary", {base: "hat-santa", hc: ["#f2c230", "#fff6d8"], summon: true, santa: true, xmas: true}),
    I("hat-midnightsanta", "Midnight Santa hat", 0, "secret", {base: "hat-santa", hc: ["#0b1026", "#fff3c4"], summon: true, santa: true, xmas: true}),
    I("frame-giftwrap", "Gift wrap", 0, "common", {summon: true, santa: true, xmas: true}),
    I("frame-fireplace", "Fireplace", 0, "rare", {summon: true, santa: true, xmas: true}),
    I("frame-snowglobe", "Snow globe", 0, "legendary", {summon: true, santa: true, xmas: true}),
    I("frame-northpole", "North Pole", 0, "divine", {summon: true, santa: true, xmas: true}),
  ];
  const byId = new Map(ITEMS.map(item => [item.id, item]));
  const KINDS = SLOTS.map(([kind]) => kind);
  const FREE = ITEMS.filter(item => !item.cost && !item.unlock && !item.summon).map(item => item.id);
  const START = Object.fromEntries(KINDS.map(kind => [kind, ITEMS.find(item => item.kind === kind && FREE.includes(item.id)).id]));

  function read() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY)); } catch {}
    const owned = new Set(FREE);
    if (saved && Array.isArray(saved.owned)) for (const id of saved.owned) if (byId.has(id)) owned.add(id);
    const equipped = {...START};
    const worn = saved && saved.equipped && typeof saved.equipped === "object" ? saved.equipped : {};
    for (const kind of KINDS) {
      const id = worn[kind];
      if (owned.has(id) && byId.get(id).kind === kind) equipped[kind] = id;
    }
    return {v: 1, owned: [...owned], equipped};
  }
  const save = state => JSON.stringify({v: 1, owned: state.owned.filter(id => !FREE.includes(id)), equipped: state.equipped});
  const changed = () => {
    if (window.FreshTheme) window.FreshTheme.apply();
    window.dispatchEvent(new Event(EVENT));
  };

  // Buy and wear an item. Resolves to {ok, reason}: reason is "owned", "locked", "points", "storage" or "unknown".
  async function buy(id) {
    const item = byId.get(id);
    if (!item) return {ok: false, reason: "unknown"};
    if (read().owned.includes(id)) return {ok: false, reason: "owned"};
    if (item.unlock || item.summon) return {ok: false, reason: "locked"};
    if (!window.FreshPoints) return {ok: false, reason: "storage"};
    let result;
    try {
      result = await window.FreshPoints.transaction("Fresh", wallet => {
        const state = read();
        if (state.owned.includes(id)) return {ok: false, reason: "owned"};
        if (wallet.balance() < item.cost || !wallet.adjust(-item.cost, "Shop: " + item.name)) return {ok: false, reason: "points"};
        state.owned.push(id);
        state.equipped[item.kind] = id;
        wallet.write(KEY, JSON.parse(save(state)));
        return {ok: true};
      });
    } catch {
      return {ok: false, reason: "storage"};
    }
    if (result.ok) changed();
    return result;
  }

  // Give items inside one GIS Points transaction (Summon box prizes). Returns the ids that were new.
  function grant(wallet, ids) {
    const state = read(), fresh = [];
    for (const id of [].concat(ids)) if (byId.has(id) && !state.owned.includes(id)) { state.owned.push(id); fresh.push(id); }
    if (fresh.length) wallet.write(KEY, JSON.parse(save(state)));
    return fresh;
  }

  // Mutations from Summon boxes (summon.js keeps them): the best one on anything worn makes the avatar glow
  const AURAS = ["shiny", "frozen", "golden", "neon", "toxic", "festive", "rainbow", "electric", "inferno", "crystal", "galaxy", "shadow", "bloodmoon", "glitch", "celestial", "void", "eternal"];
  function auraOf(worn) {
    let m = {};
    try { m = (JSON.parse(localStorage.getItem("fresh:summon:v1")) || {}).muts || {}; } catch {}
    return Object.values(worn).reduce((best, id) => AURAS.indexOf(m[id]) > AURAS.indexOf(best) ? m[id] : best, "");
  }

  // Wear an owned item (or take it off by wearing the free one).
  function equip(id) {
    const item = byId.get(id);
    const state = read();
    if (!item || !state.owned.includes(id)) return false;
    state.equipped[item.kind] = id;
    try { localStorage.setItem(KEY, save(state)); } catch { return false; }
    changed();
    return true;
  }

  window.addEventListener("storage", event => {
    if (event.key === KEY || event.key === null) changed();
  });

  /* ---------- the 3D avatar ---------- */
  // A box: w × h × d units, centred on x, y, z (y points down). Five faces: nobody sees the bottom from above.
  // extra: more custom properties, such as a tilt (--rx, --rz).
  const box = (part, w, h, d, x, y, z, extra = "") =>
    `<b class="fa-box ${part}" style="--w:${w};--h:${h};--d:${d};--x:${x};--y:${y};--z:${z}${extra}">` +
    '<i class="fa-f"></i><i class="fa-k"></i><i class="fa-r"></i><i class="fa-l"></i><i class="fa-t"></i></b>';
  // A flat piece facing forwards (a face, a badge on the chest)
  const flat = (part, x, y, z, inner = "") => `<b class="fa-flat ${part}" style="--x:${x};--y:${y};--z:${z}">${inner}</b>`;
  // A group that moves as one (the head nods, the arms swing, the pet hops); children are placed relative to it
  const group = (part, x, y, z, inner) => `<b class="fa-g ${part}" style="--x:${x};--y:${y};--z:${z}">${inner}</b>`;
  const mirror = make => [-1, 1].map(make).join("");

  // Head pieces are placed relative to the neck (0, -0.5, 0).
  const HATS = {
    ...Object.fromEntries(ITEMS.filter(i => i.kind === "hat" && i.base).map(i => [i.id, () => HATS[i.base]()])),
    "hat-none": () => box("fa-stem", .6, 2, .6, 0, -9.9, 0) + box("fa-leaf", 3, .5, 1.6, 1.3, -10.9, 0, ";--rz:-22deg"),
    "hat-cap": () => box("fa-hat", 10.4, 2.6, 9.4, 0, -10.1, 0) + box("fa-hat fa-dark", 10.4, .6, 4.4, 0, -9.2, 6.4) + box("fa-hat fa-dark", 1.2, .6, 1.2, 0, -11.6, 0),
    "hat-beanie": () => box("fa-hat", 10.6, 4, 9.6, 0, -10.5, 0) + box("fa-hat fa-band", 10.8, 1.4, 9.8, 0, -9.1, 0) + box("fa-pom", 2.4, 2.4, 2.4, 0, -13.7, 0),
    "hat-grad": () => box("fa-hat", 9.4, 2.4, 9.4, 0, -10.1, 0) + box("fa-hat", 13.4, .7, 13.4, 0, -11.6, 0) + box("fa-tassel", .5, 4, .5, 6.1, -9.9, 0),
    "hat-wizard": () => box("fa-hat", 12.4, .6, 12.4, 0, -9.4, 0) + box("fa-hat", 7.6, 2.8, 7.6, 0, -11.1, 0) + box("fa-hat", 5.4, 2.6, 5.4, .2, -13.7, -.2) +
      box("fa-hat", 3.2, 2.4, 3.2, .7, -16.1, -.4) + box("fa-hat fa-band", 1.4, 1.6, 1.4, 1.2, -17.9, -.6) + flat("fa-stars", 0, -11.4, 3.85),
    "hat-crown": () => box("fa-hat", 10.2, 3, 9.6, 0, -10.5, 0) +
      [[-4, -3.9], [0, -3.9], [4, -3.9], [-4, 3.9], [4, 3.9]].map(([x, z]) => box("fa-hat", 1.8, 2, 1.8, x, -12.9, z)).join("") +
      flat("fa-gem", 0, -10.5, 4.85),
    "hat-santa": () => box("fa-hat", 9.6, 3.2, 8.8, 0, -11.7, 0) + box("fa-hat", 6.4, 3, 6, 1.2, -14.1, -.4) + box("fa-hat", 3.4, 2.6, 3.4, 3.4, -15.7, -.6) +
      box("fa-fur", 10.8, 2, 9.8, 0, -9.7, 0) + box("fa-pom", 2.6, 2.6, 2.6, 5.6, -16.1, -.6),
    "hat-antlers": () => mirror(s =>
      box("fa-antler", 1, 5, 1, s * 3.4, -11.1, 0) + box("fa-antler", 2.8, 1, 1, s * 4.6, -12.1, 0) +
      box("fa-antler", 1, 2.4, 1, s * 5.6, -13.5, 0) + box("fa-antler", 1, 2, 1, s * 3.4, -14.5, 0)) +
      box("fa-nose", 1.4, 1.1, 1, 0, -4.1, 5),
    "hat-hardhat": () => box("fa-hat", 10.8, 2.6, 9.8, 0, -10.2, 0) + box("fa-hat", 8.4, 1.4, 7.4, 0, -12.2, 0) + box("fa-hat fa-dark", 12.6, .5, 11.6, 0, -8.9, 0) +
      box("fa-hat fa-dark", 1.2, 1.4, 8, 0, -12.4, 0),
    "hat-tophat": () => box("fa-hat", 13, .6, 12, 0, -9.3, 0) + box("fa-hat", 8.4, 6, 8, 0, -12.6, 0) + box("fa-hat fa-band", 8.6, 1.2, 8.2, 0, -10.3, 0),
    "hat-viking": () => box("fa-hat", 10.8, 3.2, 9.8, 0, -10.4, 0) + box("fa-hat fa-band", 11, .9, 10, 0, -9.1, 0) + box("fa-hat fa-dark", 1, 3.4, 1, 0, -10.2, 5) +
      mirror(s => box("fa-horn", 1.4, 3.6, 1.4, s * 6.4, -12.2, 0, `;--rz:${s * 28}deg`) + box("fa-horn fa-tip", 1, 1.6, 1, s * 7.6, -14.4, 0, `;--rz:${s * 38}deg`)),
    "hat-diamond": () => box("fa-hat", 11, 3.6, 10, 0, -10.4, 0) + mirror(s => box("fa-hat fa-dark", .8, 5.4, 10, s * 5.6, -7.2, 0)) + box("fa-hat fa-dark", 11, .8, 1, 0, -8.5, 4.6) +
      box("fa-hat fa-band", 11.2, .7, 10.2, 0, -12.1, 0),
    "hat-halo": () => [-1, 1].map(s => box("fa-halo", 7.4, .6, .8, 0, -12.8, s * 3.3) + box("fa-halo", .8, .6, 5.8, s * 3.3, -12.8, 0)).join(""),
    "hat-emperor": () => box("fa-hat", 10.4, 3.2, 9.8, 0, -10.6, 0) + box("fa-hat fa-band", 10.6, .8, 10, 0, -9.4, 0) +
      [[-4.2, -4], [0, -4], [4.2, -4], [-4.2, 0], [4.2, 0], [-4.2, 4], [0, 4], [4.2, 4]].map(([x, z]) => box("fa-hat", 1.6, 3, 1.6, x, -13.6, z)).join("") +
      box("fa-hat fa-band", 6, 2, 6, 0, -13.2, 0) + box("fa-hat", 1.6, 1.6, 1.6, 0, -15, 0) +
      flat("fa-gem", 0, -10.6, 4.95) + mirror(s => flat("fa-gem fa-gem2", s * 3, -10.6, 4.95)),
    "hat-bucket": () => box("fa-hat", 9.8, 3, 8.8, 0, -10.6, 0) + box("fa-hat fa-dark", 12.6, .5, 11.6, 0, -9.2, 0),
    "hat-chef": () => box("fa-hat", 10.2, 2.2, 9.6, 0, -10.1, 0) + box("fa-hat", 11.6, 4.2, 10.8, 0, -13.2, 0) + box("fa-hat fa-band", 10.4, .6, 9.8, 0, -9.4, 0),
    "hat-pilot": () => box("fa-hat", 10.6, 3.2, 9.8, 0, -10.4, 0) + mirror(s => box("fa-hat", .8, 4.2, 4.2, s * 5.4, -7.2, .6)) +
      box("fa-hat fa-band", 10.8, .6, 10, 0, -9.1, 0) + flat("fa-goggles", 0, -10.3, 5),
    "hat-knight": () => box("fa-hat", 11, 3.6, 10, 0, -10.4, 0) + mirror(s => box("fa-hat", .8, 5.4, 10, s * 5.6, -7.2, 0)) +
      box("fa-hat fa-dark", 11, .8, 1, 0, -8.5, 4.6) + box("fa-plume", 1.2, 3.2, 6, 0, -13.6, -.6),
    "hat-gold": () => box("fa-hat", 11, 3.6, 10, 0, -10.4, 0) + mirror(s => box("fa-hat fa-dark", .8, 5.4, 10, s * 5.6, -7.2, 0)) +
      box("fa-hat fa-dark", 11, .8, 1, 0, -8.5, 4.6) + box("fa-hat fa-band", 11.2, .7, 10.2, 0, -12.1, 0) + flat("fa-gem", 0, -10.6, 5.05),
    "hat-stars": () => box("fa-hat fa-band", 10.6, 1.2, 9.8, 0, -9.6, 0) +
      [[-4, -3.6], [0, -4.4], [4, -3.6], [-4.6, 0], [4.6, 0], [-4, 3.6], [0, 4.4], [4, 3.6]].map(([x, z], i) => box("fa-star", 1.3, 1.3, 1.3, x, -11.4 - (i % 2) * .6, z, ";--rz:45deg")).join("") +
      box("fa-star", 2.2, 2.2, 2.2, 0, -14.2, 0, ";--rz:45deg;--rx:35deg"),
    "hat-laurel": () => box("fa-laurel fa-band", 10.4, .7, 9.4, 0, -8.3, 0) + mirror(s =>
      [-2.8, 0, 2.8].map((z, i) => box("fa-laurel", 2.2, .7, 1.3, s * 5.6, -9 - i * .3, z, `;--rz:${s * -35}deg`)).join("")) +
      [-1.6, 1.6].map(x => box("fa-laurel", 1.3, .7, 2, x, -9, 4.9, `;--rx:35deg`)).join(""),
  };
  const HEAD_EXTRAS = {
    "extra-glasses": () => flat("fa-glasses", 0, -5.1, 4.62),
    "extra-goggles": () => flat("fa-goggles", 0, -5.3, 4.62) + mirror(s => box("fa-gstrap", .5, 1, 8.6, s * 5.05, -5.3, 0)),
    "extra-headphones": () => box("fa-phones", 11.2, 1, 1.8, 0, -9.5, 0) +
      mirror(s => box("fa-phones", 1, 4.4, 1.8, s * 5.6, -7.3, 0) + box("fa-cup", 1.6, 3.2, 3.2, s * 5.6, -4.5, 0)),
  };
  const BODY_EXTRAS = {
    "extra-bowtie": () => flat("fa-bowtie", 0, .7, 2.62),
    "extra-tie": () => flat("fa-tie", 0, 1.9, 2.62),
    "extra-guitar": () => box("fa-guitar", 3.6, 3, 1, -.8, 4.2, -3.2, ";--rz:30deg") + box("fa-guitar fa-neck", .8, 5.6, .6, 1.35, .46, -3.2, ";--rz:30deg") +
      box("fa-strap", .6, 7, .5, 0, 2.4, 2.7, ";--rz:-40deg"),
    "extra-sword": () => box("fa-blade", .6, 8, .4, 0, 2.6, -3.1, ";--rz:-35deg") + box("fa-guard", 2.6, .6, .7, -2.29, -.68, -3.1, ";--rz:-35deg") +
      box("fa-grip", .6, 1.8, .6, -2.8, -1.42, -3.1, ";--rz:-35deg"),
    "extra-dragonwings": () => mirror(s => box("fa-dwing", .7, 9, 4.6, s * 4.6, .4, -3.8, `;--rz:${s * 28}deg`) +
      box("fa-dwing fa-wtip", .6, 6, 3.4, s * 8.4, -4.2, -4, `;--rz:${s * 48}deg`) + box("fa-dwing fa-wtip", .5, 3.6, 2.4, s * 10.6, -7.6, -4.1, `;--rz:${s * 66}deg`)),
    "extra-scarf": () => box("fa-scarf", 7.6, 1.6, 5.6, 0, .3, 0) + box("fa-scarf", 1.8, 4.2, .8, 2, 2.8, 2.9),
    "extra-lights": () => flat("fa-lights", 0, 2.2, 2.62),
    "extra-medal": () => flat("fa-medal", 0, 2.4, 2.62),
    "extra-backpack": () => box("fa-pack", 5.4, 4.8, 2, 0, 2.6, -3.4) + box("fa-pack fa-pocket", 3.6, 2, .8, 0, 3.6, -4.6) +
      mirror(s => box("fa-strap", .8, .5, 5.6, s * 2.2, -.4, -.4)),
    "extra-jetpack": () => mirror(s => box("fa-jet", 2, 5, 2, s * 1.3, 2.4, -3.6) + box("fa-jet fa-noz", 1.4, .8, 1.4, s * 1.3, 5.3, -3.6) +
      box("fa-flame", 1, 1.8, 1, s * 1.3, 6.6, -3.6) + box("fa-strap", .8, .5, 5.6, s * 2.2, -.4, -.4)) + box("fa-jet fa-noz", 4.6, 1.2, 1, 0, 1.2, -3),
    "extra-wings": () => mirror(s => box("fa-wing", .7, 7.6, 3.8, s * 4.4, 1.2, -3.6, `;--rz:${s * 24}deg`) + box("fa-wing fa-wtip", .6, 4.6, 2.6, s * 7.4, -2.4, -3.8, `;--rz:${s * 42}deg`)),
    "extra-cape": () => box("fa-cape", 7.4, 7.8, .4, 0, 3.6, -2.9, ";--rx:7deg") + box("fa-cape fa-collar", 7.8, .9, 5.6, 0, -.2, 0),
  };
  // Pets stand on the ground beside the avatar; pieces are placed relative to their spot (8.8, 0, 0.6).
  const eyes = (y, z, gap, size = .55) => flat("fa-peyes", 0, y, z, "").replace('style="', `style="--g:${gap};--s:${size};`);
  const PETS = {
    ...Object.fromEntries(ITEMS.filter(i => i.kind === "pet" && i.base).map(i => [i.id, () => PETS[i.base]()])),
    "pet-bunny": () => box("fa-p1", 2.8, 2.6, 3.2, 0, 7.6, 0) + box("fa-p1", 2.6, 2.4, 2.4, 0, 5.4, 1) +
      mirror(s => box("fa-p1 fa-ear", .7, 2.4, .5, s * .6, 3.1, 1)) + box("fa-p2", 1, 1, 1, 0, 7.4, -2) + eyes(5.3, 2.22, 1.3),
    "pet-cat": () => box("fa-p1", 3, 2.4, 4, 0, 7.7, 0) + box("fa-p1", 2.8, 2.4, 2.4, 0, 5.6, 1.8) +
      mirror(s => box("fa-p1", .8, .9, .5, s * .8, 4, 1.8)) + box("fa-p2", .6, 3, .6, 0, 5.8, -2.2) + eyes(5.5, 3.02, 1.3),
    "pet-dog": () => box("fa-p1", 3.2, 2.6, 4.2, 0, 7.6, 0) + box("fa-p1", 3, 2.6, 2.8, 0, 5.4, 1.8) + box("fa-p1", 1.6, 1.2, 1.2, 0, 6, 3.6) +
      box("fa-p3", .6, .5, .3, 0, 5.7, 4.25) + mirror(s => box("fa-p2", .6, 1.8, 1.2, s * 1.75, 5.3, 1.8)) + box("fa-p2", .6, .6, 1.8, 0, 6.5, -2.6) + eyes(4.9, 3.22, 1.3),
    "pet-robot": () => box("fa-p1", 3, 3, 2.6, 0, 7.4, 0) + box("fa-p1", 2.6, 2.2, 2.4, 0, 4.8, 0) + box("fa-p2", .3, 1.2, .3, 0, 3.1, 0) +
      box("fa-p3", .7, .7, .7, 0, 2.3, 0) + flat("fa-visor", 0, 4.8, 1.22) + flat("fa-dial", 0, 7.3, 1.32),
    "pet-dragon": () => box("fa-p1", 3.2, 2.8, 4.4, 0, 7.5, 0) + box("fa-p1", 2.6, 2.2, 3, 0, 5.1, 2.4) + box("fa-p2", 1, 1, 3, 0, 7.9, -3.4) +
      mirror(s => box("fa-p3", .5, 1, .5, s * .7, 3.6, 2) + box("fa-p2", 3, .3, 2.4, s * 2.6, 5.9, -.4, `;--rz:${s * 25}deg`)) + eyes(4.9, 3.92, 1.2),
    "pet-fox": () => box("fa-p1", 3, 2.4, 4, 0, 7.7, 0) + box("fa-p1", 2.8, 2.4, 2.6, 0, 5.6, 1.8) + box("fa-p3", 1.4, 1, 1.2, 0, 6.2, 3.6) +
      mirror(s => box("fa-p1 fa-ear", .9, 1.4, .5, s * .9, 3.8, 1.8)) + box("fa-p1", 1.4, 1.4, 3, 0, 6.8, -3.2) + box("fa-p3", 1.4, 1.4, 1, 0, 6.8, -5.2) + eyes(5.4, 3.12, 1.3),
    "pet-panda": () => box("fa-p3", 3.6, 3, 4, 0, 7.4, 0) + box("fa-p1", 3.6, 1.6, 4.2, 0, 6.4, 0) + box("fa-p3", 3.2, 2.8, 2.8, 0, 4.7, 1.4) +
      mirror(s => box("fa-p1", 1, 1, .6, s * 1.3, 3.1, 1.4) + box("fa-p1", 1.1, 1.6, 1.4, s * 1.3, 8.9, 1)) + flat("fa-patches", 0, 4.6, 2.82) + eyes(4.6, 2.84, 1.3, .45),
    "pet-phoenix": () => box("fa-p1", 2.6, 2.8, 3.4, 0, 6.2, 0) + box("fa-p1", 2.2, 2.2, 2.2, 0, 3.8, 1) + box("fa-p3", .8, .6, 1.2, 0, 4.1, 2.6) +
      box("fa-p3", .6, 1.6, .6, 0, 2.1, .6) + mirror(s => box("fa-p2", .5, 3, 3.2, s * 1.9, 5.4, -.2, `;--rz:${s * -38}deg`) + box("fa-p3", .4, 2, 2.2, s * 3.4, 3.8, -.4, `;--rz:${s * -55}deg`)) +
      box("fa-p2", 1.6, .5, 3.6, 0, 7.6, -3.2, ";--rx:-28deg") + box("fa-p3", 1, .4, 2.4, 0, 8.4, -5.4, ";--rx:-36deg") + eyes(3.7, 2.12, 1.1, .45),
    "pet-rocket": () => box("fa-p1", 2.4, 5, 2.4, 0, 5.4, 0) + box("fa-p1", 1.6, 1.2, 1.6, 0, 2.3, 0) + box("fa-p3", .8, .9, .8, 0, 1.25, 0) +
      box("fa-p3", 2.5, .6, 2.5, 0, 4, 0) + flat("fa-port", 0, 5.4, 1.22) + box("fa-p2", 1.6, .6, 1.6, 0, 8.2, 0) +
      mirror(s => box("fa-p3", .5, 2.4, 1.6, s * 1.45, 7.7, 0) + box("fa-p3", 1.6, 2.4, .5, 0, 7.7, s * 1.45)) + box("fa-flame", 1, .9, 1, 0, 8.95, 0),
    "pet-hamster": () => box("fa-p1", 2.8, 2.4, 3.2, 0, 7.7, 0) + box("fa-p2", 2, 1.4, .3, 0, 7.9, 1.7) + mirror(s => box("fa-p1", .8, .8, .4, s * .9, 6.2, .6)) + eyes(7, 1.72, 1.1, .45),
    "pet-frog": () => box("fa-p1", 3.2, 2, 3, 0, 7.9, 0) + mirror(s => box("fa-p1", 1, 1, 1, s * 1, 6.5, .8) + box("fa-p2", 1.2, .7, 1.6, s * 1.5, 8.55, 1.2)) +
      eyes(6.5, 1.32, 2, .5) + box("fa-p3", 1.6, .3, .2, 0, 8.2, 1.55),
    "pet-duck": () => box("fa-p1", 2.6, 2.2, 3.2, 0, 7.8, 0) + box("fa-p1", 2, 2, 2, 0, 5.8, .8) + box("fa-p3", 1.2, .5, 1, 0, 6.2, 2.3) +
      mirror(s => box("fa-p3", .6, .3, 1, s * .6, 9.05, .4)) + eyes(5.5, 1.82, 1, .4),
    "pet-turtle": () => box("fa-p2", 3.6, 1.8, 4, 0, 7.6, 0) + box("fa-p2", 2.6, .8, 3, 0, 6.4, 0) + box("fa-p1", 1.4, 1.2, 1.6, 0, 7.8, 2.6) +
      [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]].map(([x, z]) => box("fa-p1", .8, .9, .8, x, 8.6, z)).join("") + eyes(7.6, 3.42, .8, .35),
    "pet-unicorn": () => box("fa-p1", 2.6, 2.6, 4.4, 0, 6.6, 0) + [[-.8, -1.6], [.8, -1.6], [-.8, 1.6], [.8, 1.6]].map(([x, z]) => box("fa-p1", .7, 1.6, .7, x, 8.6, z)).join("") +
      box("fa-p1", 1.8, 2.8, 1.8, 0, 4.6, 2.2) + box("fa-p1", 1.6, 1.4, 1.6, 0, 3.8, 3.4) + box("fa-p3", .5, 1.8, .5, 0, 2.2, 2.6, ";--rx:30deg") +
      box("fa-p2", .6, 2.8, 1, 0, 4.4, 1.1) + box("fa-p2", .8, 2.6, .8, 0, 6.6, -2.6) + eyes(3.7, 4.22, 1.1, .4),
    "pet-golddragon": () => PETS["pet-dragon"](),
    "pet-ufo": () => box("fa-p1", 4.6, .8, 4.6, 0, 5.4, 0) + box("fa-p2", 3.2, .6, 3.2, 0, 6.1, 0) + box("fa-p3", 2.2, 1.4, 2.2, 0, 4.3, 0) +
      [[-2.3, 0], [2.3, 0], [0, -2.3], [0, 2.3]].map(([x, z]) => box("fa-ufol", .5, .5, .5, x, 5.4, z)).join(""),
    "pet-penguin": () => box("fa-p1", 3, 4.6, 2.8, 0, 6.7, 0) + flat("fa-belly", 0, 7.2, 1.42) + box("fa-p3", .9, .6, 1, 0, 5.4, 1.8) +
      mirror(s => box("fa-p3", 1, .4, 1.4, s * .7, 9.05, .6)) + box("fa-p2", 3.2, .7, 3, 0, 6, 0) + eyes(4.8, 1.42, 1.1),
    "pet-owl": () => box("fa-p1", 3, 3.4, 2.8, 0, 7.4, 0) + box("fa-p1", 3.2, 2.4, 2.8, 0, 4.6, 0) + box("fa-p3", .7, .7, .7, 0, 5.1, 1.5) +
      mirror(s => box("fa-p1", .6, .8, .5, s * 1.1, 3.1, 0)) + flat("fa-owleyes", 0, 4.4, 1.42) + flat("fa-belly", 0, 7.6, 1.42),
  };

  function lookOf(look) {
    const state = read();
    return {...state.equipped, ...(look || {})};
  }

  // Draw the avatar into host. look: item ids by slot (missing slots: what the student wears).
  // options.motion: "spin" (turns slowly, drag to turn), "sway" (rocks gently) or "none" (still).
  // options.backdrop: false draws the character alone, with no backdrop tile, frame or rounded
  // box behind it (the boss arena needs the character on its own, over its own scene).
  function avatar(host, look, options = {}) {
    ensureStyles();
    const worn = lookOf(look);
    const colour = byId.get(worn.colour) || byId.get(START.colour);
    const motion = options.motion || "none";
    const backdrop = options.backdrop !== false;
    // drawn again (trying something on): carry on turning from where it was
    if (motion === "spin" && host.querySelector(".fa-rig")) host.style.setProperty("--fa-delay", spinDelay(angle(host)));
    host.classList.add("fa");
    host.dataset.motion = motion;
    host.dataset.bare = backdrop ? "0" : "1";
    for (const kind of ["face", "outfit", "hat", "extra", "pet", "frame"]) {
      // no backdrop: the frame slot is what paints the tile, so it must not be set at all
      host.dataset[kind] = kind === "frame" && !backdrop ? "frame-none" : worn[kind];
    }
    // a recolour with its own palette (pal, hc) is its base shape in those colours
    const petItem = byId.get(worn.pet), hatItem = byId.get(worn.hat);
    ["--p1", "--p2", "--p3"].forEach((v, i) => petItem && petItem.pal && petItem.pal[i] ? host.style.setProperty(v, petItem.pal[i]) : host.style.setProperty(v, ""));
    if (hatItem && hatItem.hc) host.dataset.hatC = ""; else delete host.dataset.hatC;
    ["--hc1", "--hc2", "--hc3"].forEach((v, i) => hatItem && hatItem.hc && hatItem.hc[i] ? host.style.setProperty(v, hatItem.hc[i]) : host.style.setProperty(v, ""));
    host.style.setProperty("--fa-c", colour.c);
    const aura = options.aura !== undefined ? options.aura : auraOf(worn);
    if (aura) host.dataset.aura = aura; else delete host.dataset.aura;
    host.setAttribute("role", "img");
    host.setAttribute("aria-label", options.label || describe(worn));
    const head = box("fa-head", 10, 9, 9, 0, -4.5, 0) +
      flat("fa-face", 0, -4.1, 4.53, '<i class="fa-eye"></i><i class="fa-eye fa-eye-r"></i><i class="fa-mouth"></i>') +
      (HATS[worn.hat] || HATS["hat-none"])() + (HEAD_EXTRAS[worn.extra] || (() => ""))();
    const pet = PETS[worn.pet] ? group("fa-pet", 8.8, 0, .6, PETS[worn.pet]()) : "";
    // Legs hang from a hip group each (fa-leg-l / fa-leg-r) so a limb animation turns them on
    // the hip joint instead of spinning the box about its own middle.
    host.innerHTML = '<span class="fa-stage"><b class="fa-shadow"></b><span class="fa-rig">' +
      mirror(s => group(s < 0 ? "fa-leg-l" : "fa-leg-r", s * 1.8, 5.4, 0,
        box("fa-leg", 2.4, 2.6, 2.8, 0, 1.3, 0) + box("fa-shoe", 2.8, 1.2, 3.6, 0, 3, .35))) +
      box("fa-body", 7, 6, 5, 0, 2.5, 0) + flat("fa-of", 0, 2.5, 2.53) +
      mirror(s => group(s < 0 ? "fa-arm-l" : "fa-arm-r", s * 4.6, .1, 0,
        box("fa-arm", 2, 4.4, 2.6, 0, 2.1, 0) + box("fa-hand", 1.8, 1.4, 2.2, 0, 4.9, 0))) +
      (BODY_EXTRAS[worn.extra] || (() => ""))() +
      group("fa-hg", 0, -.5, 0, head) + pet +
      "</span></span>";
    if (motion === "spin" && !host.dataset.drag) dragToTurn(host);
    if (motion !== "none" && "IntersectionObserver" in window && !host.dataset.watch) {
      // no animation while the avatar is off screen
      host.dataset.watch = "1";
      new IntersectionObserver(([entry]) => host.classList.toggle("fa-off", !entry.isIntersecting)).observe(host);
    }
    return host;
  }

  // A little jump and a wave: when something is bought, worn or unlocked
  function cheer(host) {
    if (!host) return;
    host.classList.remove("fa-cheer");
    void host.offsetWidth;
    host.classList.add("fa-cheer");
    clearTimeout(host.cheerTimer);
    host.cheerTimer = setTimeout(() => host.classList.remove("fa-cheer"), 1400);
  }

  const lower = name => name.toLowerCase().replace(/christmas|santa/g, word => word[0].toUpperCase() + word.slice(1));
  function describe(worn) {
    const parts = [byId.get(worn.colour).name + " avatar"];
    for (const kind of ["outfit", "hat", "extra"]) if (worn[kind] !== START[kind]) parts.push(lower(byId.get(worn[kind]).name));
    let text = parts[0] + (parts.length > 1 ? " wearing " + parts.slice(1).join(", ") : "");
    if (worn.pet !== START.pet) text += ", with a " + lower(byId.get(worn.pet).name);
    return text;
  }

  // How far the avatar has turned, in degrees (the rig only ever turns about the vertical axis)
  function angle(host) {
    const rig = host.querySelector(".fa-rig");
    const m = rig && /matrix3d\(([^)]+)\)/.exec(getComputedStyle(rig).transform);
    if (!m) return 0;
    const v = m[1].split(",").map(Number);
    return Math.atan2(-v[2], v[0]) * 180 / Math.PI;
  }
  const spinDelay = a => -((((a % 360) + 360) % 360) / 360) * 16 + "s";

  // Drag (mouse or finger) to turn the spinning avatar; it carries on turning from there when let go.
  function dragToTurn(host) {
    host.dataset.drag = "1";
    let start = null;
    host.addEventListener("pointerdown", event => {
      start = {x: event.clientX, a: angle(host)};
      host.classList.add("fa-held");
      host.style.setProperty("--fa-ry", start.a + "deg");
      host.setPointerCapture(event.pointerId);
    });
    host.addEventListener("pointermove", event => {
      if (start) host.style.setProperty("--fa-ry", start.a + (event.clientX - start.x) * .8 + "deg");
    });
    const end = () => {
      if (!start) return;
      start = null;
      host.style.setProperty("--fa-delay", spinDelay(parseFloat(host.style.getPropertyValue("--fa-ry"))));
      host.classList.remove("fa-held");
    };
    host.addEventListener("pointerup", end);
    host.addEventListener("pointercancel", end);
  }

  function ensureStyles() {
    if (document.querySelector("link[data-fresh-avatar-css]")) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = new URL("fresh-avatar.css?v=9", home).href;
    link.dataset.freshAvatarCss = "";
    document.head.append(link);
  }

  // Any element with data-fresh-avatar shows what the student wears, and follows changes.
  function mountAll() {
    for (const host of document.querySelectorAll("[data-fresh-avatar]")) avatar(host, null, {motion: host.dataset.freshAvatar || "none"});
  }
  window.addEventListener(EVENT, mountAll);

  window.FreshShop = {
    key: KEY, changeEvent: EVENT, items: ITEMS, slots: SLOTS, kinds: KINDS, rarities: RARITIES, start: START,
    item: id => byId.get(id), read, buy, equip, grant, avatar, cheer, mountAll, auras: AURAS,
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountAll, {once: true});
  else mountAll();
})();

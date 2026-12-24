const setTextArt = (() => {
  const width = 640;
  const height = 320;
  const base = new URL(".", document.currentScript.src);
  const images = new Map();
  const packs = new Map();
  const flavors = {
    official: ["chawla", "saturate(.48) brightness(.91)"],
    visitor: ["boy", "sepia(.34) saturate(.7)"],
    visitor2: ["pinky", "hue-rotate(-65deg) saturate(.68)"],
    visitor3: ["kulfi", "hue-rotate(40deg) saturate(.66)"],
    player: ["lysander", "saturate(.69) brightness(.83)"],
    player2: ["demetrius", "hue-rotate(22deg) saturate(.7)"],
    fairy: ["titania", "hue-rotate(34deg) saturate(.75)"],
  };
  const palettes = {
    town: ["#d3ac7b", "#634731"], home: ["#9e755d", "#352724"],
    post: ["#7a7e66", "#393b31"], roof: ["#48455e", "#282936"],
    tree: ["#869360", "#343d25"], orchard: ["#b89564", "#59432f"],
    kitchen: ["#aeb080", "#4e3725"], wedding: ["#ae8051", "#3e261e"],
    palace: ["#cbc19c", "#686456"], woods: ["#3b5762", "#152e32"],
    bower: ["#4b5774", "#212d3f"], stage: ["#70473d", "#291d23"],
    workshop: ["#9b8271", "#43322b"], dawn: ["#9b9b81", "#4a5447"],
    office: ["#a39b75", "#4b4d34"], station: ["#bca079", "#695542"],
  };
  const clamp = (value) => Math.min(1, Math.max(0, value));
  const smooth = (value) => clamp(value) ** 2 * (3 - 2 * clamp(value));
  const mix = (from, to, fraction) => from + (to - from) * fraction;
  const progressBetween = (value, from, to) => smooth((value - from) / (to - from));
  const random = (seed) => ((Math.sin(seed * 91.341) * 17289.529) % 1 + 1) % 1;
  const drift = (value, span) => ((value % span) + span) % span;
  const seedCloud = Array.from({ length: 92 }, (_, i) =>
    [random(i + 19), random(i + 131), random(i + 253), random(i + 411)]);

  function register(files) {
    return Promise.all(Object.entries(files).map(([name, src]) => new Promise((resolve) => {
      const image = new Image();
      image.onload = () => {
        images.set(name, image);
        resolve();
      };
      image.onerror = resolve;
      image.src = "data:image/webp;base64," + src;
    })));
  }

  function loadPack(pack) {
    if (!packs.has(pack)) {
      packs.set(pack, new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = new URL("film-" + pack + ".js?v=1", base);
        script.fetchPriority = "low";
        script.onload = () => {
          Promise.resolve(script.dataset.pack === pack && setTextArt.loaded[pack]).then(resolve);
          script.remove();
        };
        script.onerror = () => {
          packs.delete(pack);
          script.remove();
          resolve();
        };
        document.head.append(script);
      }));
    }
    return packs.get(pack);
  }

  function preload(drama, refresh) {
    const pack = drama ? "dream" : "shahkot";
    void loadPack(pack + "-opening").then(() => {
      refresh();
      void loadPack(pack).then(refresh);
    });
  }

  function pen(ctx) {
    function line(points, color, weight = 1) {
      ctx.beginPath();
      points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      ctx.lineWidth = weight;
      ctx.strokeStyle = color;
      ctx.stroke();
    }
    function shape(points, fill, edge) {
      ctx.beginPath();
      points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      if (edge) {
        ctx.strokeStyle = edge;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    function ellipse(x, y, rx, ry, fill, angle = 0) {
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
    }
    function rectangle(x, y, w, h, fill) {
      ctx.fillStyle = fill;
      ctx.fillRect(x, y, w, h);
    }
    function gradient(x, y, w, h, light, dark) {
      const color = ctx.createLinearGradient(x, y, x + w, y + h);
      color.addColorStop(0, light);
      color.addColorStop(1, dark);
      return color;
    }
    function shadow(x, y, rx, ry, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(1, ry / rx);
      const color = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      color.addColorStop(0, "rgba(21,15,14," + alpha + ")");
      color.addColorStop(1, "rgba(21,15,14,0)");
      ellipse(0, 0, rx, rx, color);
      ctx.restore();
    }
    function picture(name, x, y, w, h, facing = 1, tilt = 0) {
      const image = images.get(name);
      if (!image || w <= 0 || h <= 0) return false;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(facing, 1);
      ctx.rotate(tilt);
      ctx.drawImage(image, -w / 2, -h / 2, w, h);
      ctx.restore();
      return true;
    }
    return { line, shape, ellipse, rectangle, gradient, shadow, picture };
  }

  function backdrop(ctx, draw, place, effect, progress) {
    const image = images.get(place);
    if (image) {
      ctx.drawImage(image, -28, -17, width + 56, height + 34);
    } else {
      const [light, dark] = palettes[place];
      draw.rectangle(-30, -20, 700, 360, draw.gradient(0, 0, 0, 320, light, dark));
      draw.shape([[0, 225], [130, 167], [294, 224], [488, 183], [640, 216], [671, 350], [-30, 350]], dark);
    }
    if (effect === "relief" || effect === "rain") {
      draw.rectangle(-30, -20, 700, 360, `rgba(42,60,74,${.38 * progressBetween(progress, .14, .6)})`);
    }
    if (effect === "blessing" || effect === "bow") {
      draw.rectangle(-30, -20, 700, 360, "rgba(28,37,53,.37)");
    }
  }

  function actor(ctx, draw, figure, p, time, effect, effectCue) {
    const { name, height: h, pose, facing, to } = figure;
    const [key, filter] = flavors[name] || [name, "none"];
    const image = images.get(key);
    const motion = pose === "jump" || pose === "climb" ? effectCue : p;
    const travel = progressBetween(motion, .08, pose === "bow" ? .49 : .87);
    const stepping = to ? Math.sin(travel * Math.max(4, Math.abs(to[0] - figure.x) / 15)) : 0;
    const x = to ? mix(figure.x, to[0], travel) : figure.x;
    const y = to ? mix(figure.y, to[1], travel) : figure.y;
    const hop = pose === "jump" ? Math.sin(Math.PI * travel) * (effect === "fall" ? 21 : 46) : 0;
    const bob = to ? Math.abs(stepping) * 3 : Math.sin(time * 1.65 + x) * 1.1;
    const slouch = pose === "wake" ? (1 - progressBetween(p, .22, .76)) * 1.17 :
      pose === "sleep" ? 1.42 : pose === "duck" ? Math.sin(Math.PI * travel) * .89 :
        pose === "bow" ? Math.sin(Math.PI * progressBetween(p, .57, .97)) * .86 : 0;
    const knees = pose === "perch" ? .85 : pose === "ride" ? .81 : 1;
    const roll = slouch + (pose === "climb" ? -.17 : pose === "jump" ? -.14 : stepping * .025);
    const gesture = ["gesture", "read", "reach"].includes(pose)
      ? Math.sin(2 * Math.PI * effectCue) * .24 : 0;
    if (name === "newborn") {
      if (effectCue > .22) {
        draw.ellipse(x, y - 12, 19, 9, "#d2b387", -.22);
        draw.ellipse(x + 12, y - 15, 5.5, 5.5, "#a87759");
        draw.line([[x - 9, y - 14], [x + 2, y - 7], [x + 10, y - 12]], "#b3926c");
      }
      return;
    }
    if (!image) {
      draw.shadow(x, y, h * .23, 5, .31);
      draw.shape([[x - h * .12, y - h * .13], [x - h * .16, y - h * .64],
        [x + h * .11, y - h * .7], [x + h * .15, y - h * .15]], "#554744");
      draw.ellipse(x, y - h * .78, h * .09, h * .125, "#806451");
      return;
    }
    const w = h * image.width / image.height;
    const isDozing = pose === "sleep" || pose === "wake";
    const laid = Math.min(1, slouch / 1.4);
    const isPerched = pose === "perch" || pose === "climb" && travel > .9;
    if (!isPerched) draw.shadow(x - facing * laid * h * .23, y + 2, h * (.24 + laid * .27), 7, .57);
    if (effect === "splash" && name === "sampath" && effectCue >= .70 || effect === "fall" && name === "spy" && effectCue >= .72) return;
    const donkey = name === "bottom" && (effect === "donkey" ||
      effect === "transform" && effectCue > .49 || effect === "undo" && effectCue < .49);
    ctx.save();
    ctx.translate(x, y - bob - hop);
    ctx.scale(facing, knees);
    ctx.rotate(-roll);
    if (isDozing) ctx.translate(laid * h * .38, 0);
    if (filter !== "none") ctx.filter = filter;
    if (donkey) {
      const cut = image.height * .212;
      ctx.drawImage(image, 0, cut, image.width, image.height - cut, -w / 2, -h * .788, w, h * .788);
      draw.picture("donkey", w * .025, -h * .88, h * .35, h * .39, 1, gesture);
    } else if (pose === "walk" || pose === "climb" || pose === "ride") {
      // Overlapping sprite bands keep knees and shoulders moving at different points in the footfall.
      const split = .70;
      const step = stepping * w * .12;
      ctx.drawImage(image, 0, image.height * split, image.width / 2, image.height * (1 - split),
        -w / 2 - step, -h * (1 - split), w / 2 + Math.abs(step), h * (1 - split));
      ctx.drawImage(image, image.width / 2, image.height * split, image.width / 2, image.height * (1 - split),
        step, -h * (1 - split), w / 2 - Math.abs(step) / 2, h * (1 - split));
      ctx.drawImage(image, 0, 0, image.width, image.height * (split + .025),
        -w / 2 + step * .23, -h, w, h * (split + .025));
    } else {
      ctx.drawImage(image, -w / 2, -h, w, h);
    }
    ctx.filter = "none";
    if (pose === "read") {
      const left = w * .24;
      const top = -h * .54 + gesture * 6;
      draw.shape([[left, top], [left + 26, top - 4], [left + 26, top + 26], [left + 3, top + 27]], "#e1d3ac", "#867257");
      for (let row = 1; row < 6; row++) {
        draw.line([[left + 6, top + row * 4], [left + 22, top + row * 4 - 1]], "#9b8b74", .65);
      }
    }
    if (pose === "reach" || pose === "gesture") {
      ctx.translate(w * .21, -h * .45);
      ctx.rotate(-gesture * 1.8);
      draw.line([[0, -2], [w * .15, -h * .035], [w * .21, -h * .053]], "#a17e58", Math.max(2, h * .031));
      draw.ellipse(w * .21, -h * .053, h * .021, h * .013, "#b59571");
    }
    ctx.restore();
  }

  function guava(draw, x, y, size, marked = false) {
    draw.ellipse(x + size * .11, y + size * .14, size * .75, size * .88, "#4a5831", -.16);
    draw.ellipse(x, y, size * .71, size * .85,
      draw.gradient(x - size, y - size, size * 1.6, size * 1.7, "#ddd399", "#536736"), -.12);
    for (const [a, b, c] of seedCloud.slice(0, 30)) {
      const angle = a * Math.PI * 2;
      const r = Math.sqrt(b) * size * .64;
      draw.ellipse(x + Math.cos(angle) * r, y + Math.sin(angle) * r, .25 + c * size * .023, .65, "#68734255");
    }
    draw.line([[x + size * .13, y - size * .72], [x + size * .19, y - size]], "#61513a", Math.max(1, size * .065));
    if (marked) draw.ellipse(x + size * .23, y - size * .14, size * .19, size * .12, "#785749", -.3);
  }

  function pot(draw, x, y, amount) {
    draw.shadow(x, y + 31, 86, 13, .64);
    draw.shape([[x - 78, y], [x - 71, y + 31], [x - 43, y + 48], [x + 43, y + 48], [x + 72, y + 29], [x + 78, y]],
      draw.gradient(x - 78, y - 5, 142, 54, "#998a70", "#2d211b"), "#413126");
    draw.ellipse(x, y - 1, 79, 17, "#988567");
    draw.ellipse(x, y, 72, 12, "#453024");
    draw.ellipse(x + 4, y + 2, 62, 8, "#a37442");
    draw.line([[x - 47, y + 1], [x - 28, y + 6], [x + 28, y + 6], [x + 47, y + 2]], "#cba064", 1.4);
    if (amount) draw.line([[x + amount, y + 2], [x - 22 + amount, y - 57]], "#a1794c", 4);
  }

  function vehicles(draw, effect, p, cue) {
    const rail = effect === "train";
    const trafficJam = ["blockade", "roadRaid"].includes(effect);
    const iceCream = effect === "van" || effect === "departVan" || effect === "ear" || trafficJam;
    if (rail) {
      for (let i = 0; i < 12; i++) draw.line([[i * 60 - 18, 274], [i * 65 - 22, 301]], "#6d5d4e", 4);
      draw.line([[-20, 279], [667, 278]], "#9a8e78", 3);
      draw.line([[-20, 295], [667, 293]], "#8f816c", 4);
    }
    const vehicle = (x, y, body, kind) => {
      const span = kind === "train" ? 266 : kind === "van" ? 155 : 193;
      const h = kind === "van" ? 63 : 73;
      draw.shadow(x + span / 2, y + 9, span * .57, 12, .65);
      draw.shape([[x, y], [x, y - h + 9], [x + 10, y - h], [x + span - 26, y - h], [x + span - 4, y - h + 30], [x + span, y]], body, "#413e37");
      draw.rectangle(x + 5, y - h + 42, span - 12, 7, "#e1c288a6");
      for (let i = 0; i < (kind === "van" ? 2 : 5); i++) {
        draw.rectangle(x + 11 + i * 29, y - h + 9, 24, 23,
          draw.gradient(x, y - h + 9, 12, 24, "#969595", "#333b3c"));
      }
      draw.shape([[x + span - 58, y - h + 8], [x + span - 29, y - h + 8], [x + span - 16, y - h + 32], [x + span - 58, y - h + 32]], "#494d48", "#282c2e");
      for (const ax of [x + 31, x + span - 34]) {
        draw.ellipse(ax, y, 12, 12, "#232223");
        draw.ellipse(ax, y, 5, 5, "#9e9381");
        draw.line([[ax, y], [ax + 4 * Math.cos(p * 42), y + 4 * Math.sin(p * 42)]], "#555149", 1.4);
      }
      draw.rectangle(x + span - 7, y - 17, 6, 6, "#ead897");
      if (kind === "van") {
        draw.shape([[x + 65, y - h + 5], [x + 56, y - h - 20], [x + 76, y - h - 20]], "#c69b65", "#765d46");
        draw.ellipse(x + 66, y - h - 25, 13, 10, "#e4baa2");
      }
    };
    if (rail) {
      const x = mix(-521, 268, progressBetween(p, .04, .91));
      vehicle(x - 273, 273, "#465a54", "train");
      vehicle(x, 273, "#4a635c", "train");
      return;
    }
    if (trafficJam) {
      vehicle(mix(-188, 122, progressBetween(p, .04, .48)), 264, "#655c44", "bus");
      vehicle(mix(-452, -49, progressBetween(p, .04, .48)), 271, "#9b7854", "bus");
    }
    const departing = effect === "departVan" || effect === "bus" && cue > .64;
    const arrival = progressBetween(p, .05, .34);
    const x = effect === "escape" ? 226 : mix(iceCream ? 662 : -212, iceCream ? 336 : 275, arrival);
    const exit = departing ? progressBetween(cue, .64, 1) * 305 : 0;
    vehicle(x + exit, iceCream ? 268 : 257, iceCream ? "#739391" : "#9a7447", iceCream ? "van" : "bus");
  }

  function langurs(draw, effect, cue) {
    const n = effect === "teeth" ? 1 : 4;
    for (let i = 0; i < n; i++) {
      const beat = clamp((cue - i * .095) * 1.5);
      const leap = Math.sin(Math.PI * beat);
      const distance = effect === "carry" ? -614 : (i % 2 ? -175 : 215);
      const x = (effect === "carry" ? 337 + i * 81 : 179 + i * 118) + distance * beat;
      const y = (effect === "teeth" ? 220 : 251 + i % 3 * 20) - leap * (43 + i * 5);
      const w = (effect === "carry" && !i ? 113 : 93) - i * 8;
      draw.shadow(x, y + 16 + leap * 44, w * .42, 6, .37);
      draw.picture(leap > .26 ? "langurLeap" : "langur", x, y, w, w * (leap > .26 ? .55 : .71), distance > 0 ? 1 : -1, leap * .13);
      if (effect === "carry" && i === 0) guava(draw, x - 28, y + 4, 11, true);
      if (effect === "teeth") {
        draw.ellipse(x + 28, y + 1, 12, 5, "#aa6a59", .12);
        for (let j = 0; j < 6; j++) draw.ellipse(x + 21 + j * 2.7, y - 1, 1.4, 1.8, "#e6dbc1");
      }
    }
  }

  function props(ctx, draw, direction, p, cue, time, foreground) {
    const { effect, place, people } = direction;
    const action = progressBetween(cue, .07, .93);
    switch (effect) {
      case "relief":
      case "rain":
      case "plane": {
        if (foreground) break;
        const x = mix(-100, 740, progressBetween(p, .16, .94));
        const y = 78 - p * 25;
        if (effect !== "rain") {
          draw.shape([[x - 31, y], [x + 31, y - 2], [x + 41, y + 2], [x + 12, y + 5],
            [x + 1, y + 14], [x - 6, y + 14], [x - 3, y + 5], [x - 24, y + 4]], place === "roof" ? "#87848e" : "#8a8980");
          draw.ellipse(x + 19, y + 2, 2, 1.6, "#edc697");
        }
        if (effect === "relief") {
          const drop = mix(52, 219, action);
          draw.ellipse(423, drop, 20, 10, "#b7b4a3");
          draw.line([[404, drop], [416, drop + 27], [432, drop + 27], [443, drop]], "#938e7c");
          draw.rectangle(416, drop + 24, 16, 13, "#7e6449");
        }
        break;
      }
      case "bicycle": {
        if (foreground) break;
        const x = mix(8, 346, progressBetween(p, .08, .87));
        const y = 251;
        for (const start of [x - 42, x + 23]) {
          ctx.beginPath();
          ctx.ellipse(start, y + 10, 17, 17, 0, 0, Math.PI * 2);
          ctx.strokeStyle = "#3c4037";
          ctx.lineWidth = 3;
          ctx.stroke();
          for (let i = 0; i < 6; i++) {
            const a = p * 32 + i * Math.PI / 3;
            draw.line([[start, y + 10], [start + Math.cos(a) * 15, y + 10 + Math.sin(a) * 15]], "#756b54");
          }
        }
        draw.line([[x - 43, y + 10], [x - 21, y - 13], [x + 3, y + 10], [x - 43, y + 10]], "#524b33", 3);
        draw.line([[x - 21, y - 13], [x + 16, y - 10], [x + 22, y + 10]], "#524b33", 3);
        break;
      }
      case "fence":
        if (!foreground) break;
        for (let x = 5; x < 630; x += 49) draw.line([[x, 186], [x + 4, 263]], "#5b5646", 3);
        for (let x = 15; x < 620; x += 13) {
          if (x > 224 && x < 395) continue;
          draw.line([[x - 13, 256], [x + 14, 195]], "#7a7260", .7);
          draw.line([[x - 13, 195], [x + 14, 256]], "#766c5d", .7);
        }
        draw.line([[0, 197], [632, 192]], "#716957", 2);
        break;
      case "bus":
      case "escape":
      case "van":
      case "departVan":
      case "train":
      case "blockade":
      case "roadRaid":
        if (!foreground) vehicles(draw, effect, p, cue);
        if (foreground && effect === "roadRaid") langurs(draw, effect, cue);
        break;
      case "langurs":
      case "carry":
      case "teeth":
      case "bottles":
        if (!foreground) break;
        if (effect === "bottles") {
          draw.shape([[210, 286], [223, 248], [291, 241], [324, 279]], "#7d614c", "#4e3b2a");
          for (let i = 0; i < 3; i++) {
            const x = 242 + i * (29 + 8 * action);
            const y = 271 + i * 3;
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(-.3 + i * .32 + action * (i ? .93 : -.6));
            draw.shape([[-7, 6], [-8, -17], [-4, -27], [-4, -39], [4, -39], [4, -27], [8, -17], [7, 6]],
              draw.gradient(-8, -22, 16, 0, "#af7d4e", "#463323"), "#58402e");
            draw.rectangle(-7, -16, 14, 12, "#d6be93");
            draw.rectangle(-4, -40, 8, 5, "#aa9671");
            ctx.restore();
          }
        }
        langurs(draw, effect, cue);
        break;
      case "stir":
      case "spy":
      case "fall":
        if (!foreground) break;
        pot(draw, 452, 233, effect === "stir" ? 18 + Math.sin(time * 2.1) * 26 : 0);
        if (effect === "fall") {
          const snap = progressBetween(cue, .28, .66);
          draw.line([[646, 102], [514, 127], [425 + snap * 16, 144 + snap * 75]], "#59432b", 8);
          if (cue >= .72) spray(draw, 452, 228, (cue - .72) * 4, "#cda482");
        }
        break;
      case "stall":
      case "offering":
        if (!foreground) break;
        draw.shadow(346, 281, 121, 20, .48);
        draw.line([[251, 286], [243, 187], [439, 172], [434, 282]], "#694c33", 6);
        draw.shape([[218, 205], [244, 171], [437, 156], [463, 187]], "#b07f57", "#68492f");
        for (let i = 0; i < 6; i++) {
          draw.line([[230 + i * 38, 190], [246 + i * 38, 172 - i * 2]], "#e0bc86", 2);
        }
        draw.shape([[241, 236], [433, 227], [441, 274], [250, 282]], "#876847", "#5b3d29");
        for (let i = 0; i < 6; i++) guava(draw, 279 + i * 22, 235 - i, 7 + i % 2);
        if (effect === "offering") guava(draw, mix(387, 290, action), 223 - Math.sin(Math.PI * action) * 24, 9);
        break;
      case "ladder":
        if (!foreground) break;
        draw.line([[288, 275], [173, 111]], "#967553", 5);
        draw.line([[319, 272], [201, 109]], "#ac855d", 5);
        for (let i = 0; i <= 8; i++) draw.line([[184 + i * 12, 128 + i * 16], [213 + i * 12, 127 + i * 16]], "#b9956b", 3);
        break;
      case "bed":
      case "markedGuava":
        if (foreground !== (effect === "markedGuava")) break;
        draw.line([[131, 135], [254, 134]], "#735839", 9);
        draw.shape([[136, 132], [157, 114], [247, 113], [262, 133]], "#b3a37f", "#806c52");
        for (let i = 0; i < 8; i++) draw.line([[151 + i * 13, 126], [158 + i * 13, 116]], "#82775f");
        if (effect === "markedGuava") {
          const size = mix(19, place === "tree" && !people.length ? 44 : 25, action);
          guava(draw, 196, 111 - size * .5, size, action > .25);
        }
        break;
      case "net":
      case "pigeon": {
        if (!foreground) break;
        const swing = Math.sin(action * Math.PI) * 39;
        draw.line([[339, 241], [259 + swing, 137 - swing]], "#a4895e", 5);
        ctx.save();
        ctx.translate(248 + swing, 132 - swing);
        ctx.rotate(-.45);
        ctx.beginPath();
        ctx.ellipse(0, 0, 42, 27, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "#c5af86";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.clip();
        for (let i = -42; i <= 42; i += 9) {
          draw.line([[i, -35], [i, 35]], "#ddd0a97d");
          draw.line([[-50, i * .8], [50, i * .8]], "#ddd0a97d");
        }
        ctx.restore();
        if (effect === "pigeon") draw.picture("pigeon", mix(196, 682, action), mix(122, 52, action) + Math.sin(action * 24) * 7, 67, 35, 1, -.19);
        break;
      }
      case "temple":
        if (!foreground) break;
        draw.line([[381, 243], [381, 99]], "#6f5438", 4);
        draw.shape([[384, 100], [419, 107 + Math.sin(time * 4) * 4], [385, 126]], "#b16a38", "#9b5930");
        break;
      case "walls":
        if (foreground) break;
        ctx.globalAlpha = .62 * action;
        draw.shape([[271, 261], [271, 178], [336, 141], [436, 153], [445, 241]], "#a49f88", "#5b5748");
        draw.shape([[336, 151], [375, 151], [379, 244], [338, 251]], "#5e6052");
        ctx.globalAlpha = 1;
        break;
      case "sketch":
        if (foreground) break;
        for (let i = 0; i < 7; i++) {
          if (i / 7 > action) break;
          const x = 378 + i % 4 * 30, y = 122 + Math.floor(i / 4) * 21;
          draw.line([[x - 7, y + 4], [x - 3, y - 4], [x + 3, y - 7], [x + 11, y - 2], [x + 7, y + 5], [x - 7, y + 4]], "#6044319b", 1.2);
        }
        break;
      case "fan":
        if (foreground) break;
        draw.line([[293, 18], [293, 49]], "#574a3b", 3);
        for (let i = 0; i < 3; i++) {
          const angle = time * 15 + i * 2 * Math.PI / 3;
          draw.ellipse(293 + Math.cos(angle) * 28, 53 + Math.sin(angle) * 7, 26, 3, "#745f4f", Math.sin(angle) * .17);
        }
        draw.ellipse(293, 53, 9, 4, "#53483d");
        break;
      case "breakfast":
      case "papers":
      case "roles":
      case "newspaper":
        if (!foreground) break;
        if (effect === "roles" && people.length < 4) break;
        draw.shape([[116, 263], [163, 228], [427, 227], [509, 262]], "#806446", "#53402f");
        draw.shape([[116, 263], [509, 262], [504, 276], [119, 280]], "#5f432f");
        if (effect === "breakfast") {
          for (const x of [231, 333, 383]) {
            draw.ellipse(x, 246, 12, 6, "#b2a487");
            draw.ellipse(x, 243, 10, 4, "#64513a");
          }
        } else {
          draw.shape([[244, 249], [257, 232], [338, 235], [340, 253]], "#c5b28d", "#846e4f");
          for (let i = 0; i < 5; i++) draw.line([[262, 237 + i * 2.9], [326 - i * 5, 239 + i * 2.9]], "#8a7b67", .7);
        }
        break;
      case "letter":
        if (!foreground) break;
        if (people.some((person) => person.pose === "read")) break;
        ctx.save();
        ctx.translate(mix(248, 377, action), 208 - Math.sin(action * Math.PI) * 25);
        ctx.rotate(mix(-.26, .14, action));
        draw.rectangle(-19, -11, 38, 22, "#c9b991");
        draw.line([[-18, -11], [0, 3], [18, -11]], "#a08d6d");
        ctx.restore();
        break;
      case "mirror":
        if (foreground) break;
        draw.ellipse(391, 139, 47, 72, "#6a4b34");
        draw.ellipse(391, 139, 42, 67, draw.gradient(352, 75, 75, 134, "#ac9a81", "#504848"));
        if (images.has("sampath")) {
          ctx.globalAlpha = .43;
          draw.picture("sampath", 394, 141, 39, 104, -1);
          ctx.globalAlpha = 1;
        }
        draw.shape([[281, 173], [312, 153], [360, 233], [329, 247]], "#963d4faa", "#d0a16b");
        break;
      case "tray":
        if (!foreground) break;
        draw.ellipse(mix(120, 373, progressBetween(p, .08, .87)), 203, 25, 4, "#bfa98c");
        break;
      case "flower":
      case "enchant":
      case "remedy":
      case "undo": {
        if (!foreground) break;
        const receiver = effect === "remedy" ? people.find((person) => person.name === "lysander") :
          people.find((person) => person.pose === "sleep" || person.pose === "wake");
        const x = receiver ? mix(receiver.x - receiver.height * .37, receiver.x - receiver.height * .81, action) : 296;
        const y = receiver ? receiver.y - receiver.height * .54 - (1 - action) * 43 : 192;
        const bloom = effect === "flower" ? 13 : 7;
        if (effect === "flower") draw.line([[x - 2, y + 48], [x + 3, y + 33], [x, y]], "#68835f", 2.4);
        for (let i = 0; i < 5; i++) {
          const a = i * 2 * Math.PI / 5 + time * .18;
          draw.ellipse(x + Math.cos(a) * bloom, y + Math.sin(a) * bloom, bloom, bloom * .53,
            i % 2 ? "#ab8fbb" : "#d7b0c5", a);
        }
        draw.ellipse(x, y, 3, 3, "#e6c78d");
        break;
      }
      case "props":
        if (foreground) break;
        draw.line([[163, 249], [219, 217]], "#a09985", 4);
        draw.line([[172, 228], [184, 242]], "#6d5441", 4);
        draw.ellipse(431, 259, 20, 13, "#b3a17e");
        break;
      case "wall":
        if (!foreground) break;
        draw.shape([[297, 246], [291, 133], [306, 125], [352, 131], [356, 246]], "#928576", "#5a4e43");
        for (let i = 0; i < 5; i++) draw.line([[296, 147 + i * 19], [352, 149 + i * 19]], "#6a5d50");
        draw.ellipse(323, 176, 9, 6, "#342923");
        if (effect === "wall" && place === "stage") draw.ellipse(337, 173, 6, 2, "#bda083", -.24);
        break;
      case "curtains":
        if (!foreground) break;
        for (const side of [-1, 1]) {
          const edge = side < 0 ? -10 : 650;
          const pin = edge - side * mix(181, 65, action);
          draw.shape([[edge, -10], [pin, -10], [pin + side * 29, 90], [pin + side * 37, 196], [edge, 247]], "#6b3034", "#391f24");
          for (let i = 1; i <= 5; i++) draw.line([[edge - side * i * 15, 0], [edge - side * i * 9, 234]], "#b07065", 1);
        }
        break;
      case "ear":
        if (!foreground && place === "town") vehicles(draw, effect, p, cue);
        if (foreground && place === "town") {
          const contact = progressBetween(p, .52, .82);
          draw.ellipse(277, 163, 3.4 * contact, 2.4 * contact, "#8456428a");
        }
        break;
      case "splash":
        if (foreground && cue >= .69) spray(draw, 451, 218, (cue - .69) * 4, "#e0ddc2ab");
        break;
    }
  }

  function spray(draw, x, y, timing, tint) {
    for (const [r, t, z] of seedCloud.slice(0, 36)) {
      const drop = clamp(timing - t * .34);
      draw.ellipse(x + (r - .5) * drop * 181, y - Math.sin(drop * Math.PI) * (26 + z * 51),
        1 + z, 1.8 + t * 2.3, tint, .1);
    }
  }

  function atmosphere(ctx, draw, place, effect, time, p, cue) {
    const forest = ["tree", "orchard", "kitchen", "woods", "bower", "dawn"].includes(place);
    const magic = ["flower", "enchant", "remedy", "transform", "undo", "blessing", "bow"].includes(effect);
    const wet = ["relief", "rain"].includes(effect);
    const steam = ["stir", "spy"].includes(effect);
    for (const [a, b, c, d] of seedCloud) {
      const wind = effect === "wind" ? 51 : 12;
      const x = drift(a * 680 + time * (4 + c * wind), 680) - 20;
      const y = drift(b * 345 + Math.sin(time * .7 + c * 8) * (6 + c * 12), 345) - 9;
      if (magic && b < .32) {
        const orbit = d * 7 + time * (.38 + c * .42);
        const px = 334 + Math.cos(orbit) * (21 + b * cue * 460);
        const py = 179 + Math.sin(orbit) * (16 + b * cue * 123);
        const intensity = (.21 + .60 * Math.sin(orbit) ** 2) * Math.sin(cue * Math.PI);
        ctx.globalAlpha = intensity;
        draw.ellipse(px, py, 1 + c, 1 + c, "#f9dc9b");
      } else if (wet && p > .29) {
        ctx.globalAlpha = (p - .29) * (.48 + c * .5);
        const fall = drift(b * 340 + time * (161 + c * 176), 350) - 15;
        draw.line([[a * 668, fall], [a * 668 - 4 - c * 5, fall + 9 + d * 11]], "#afc7cacc", .65 + d * .6);
      } else if (steam && b < .27) {
        const life = drift(d + time * (.14 + b * .14), 1);
        ctx.globalAlpha = (1 - life) * .12;
        draw.ellipse(453 + Math.sin(time * .9 + 4 * a) * life * 39, 230 - life * 89,
          4 + 18 * life, 3 + 11 * life, "#e2c5a3", .3);
      } else if (forest && b < .38) {
        ctx.globalAlpha = .17 + d * .40;
        const tint = ["woods", "bower"].includes(place) ? "#cbc998" : "#8d9a55";
        draw.ellipse(x, y + 28, .8 + c * 2.8, .6 + d * 1.5, tint, time * .48 + d * Math.PI);
      } else if (b < .23) {
        ctx.globalAlpha = .1 + d * .21;
        draw.ellipse(x, 141 + y * .53, .6 + c * 1.8, .7 + d * 1.3, "#ded1ac");
      }
    }
    ctx.globalAlpha = 1;
    if (effect === "heat" && images.has(place)) {
      ctx.globalAlpha = .075;
      for (let i = 0; i < 6; i++) {
        const image = images.get(place);
        ctx.drawImage(image, 0, image.height * (.37 + i * .025), image.width, image.height * .028,
          Math.sin(time * 1.7 + i) * 8 - 25, 120 + i * 8, width + 50, 9);
      }
      ctx.globalAlpha = 1;
    }
  }

  function paint(canvas, drama, phase, progress, unit, index, cue, secondBeat = 0) {
    const book = drama ? "midsummer" : "hullabaloo";
    const shot = setTextDirection[book][unit][index];
    const followup = shot.after && secondBeat > 0;
    const direction = followup ? shot.after : shot;
    if (followup) {
      progress = secondBeat;
      cue = secondBeat;
    }
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    const { place, effect, people } = direction;
    const draw = pen(ctx);
    const p = clamp(progress);
    ctx.save();
    ctx.scale(canvas.width / width, canvas.height / height);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.save();
    const camera = mix(1.006, ["markedGuava", "flower", "letter"].includes(effect) ? 1.107 : 1.052, smooth(p));
    ctx.translate(width / 2 + (index % 2 ? -1 : 1) * p * 8, height / 2);
    ctx.scale(camera, camera);
    ctx.translate(-width / 2, -height / 2);
    backdrop(ctx, draw, place, effect, p);
    props(ctx, draw, direction, p, cue, phase, false);
    for (const figure of people) actor(ctx, draw, figure, p, phase, effect, cue);
    props(ctx, draw, direction, p, cue, phase, true);
    atmosphere(ctx, draw, place, effect, phase, p, cue);
    ctx.restore();
    const vignette = ctx.createRadialGradient(322, 145, 112, 320, 159, 370);
    vignette.addColorStop(0, "#17151000");
    vignette.addColorStop(1, "#19141260");
    draw.rectangle(0, 0, width, height, vignette);
    ctx.restore();
  }

  return { paint, preload, register, loaded: {} };
})();

/* The Literature Desk's pictures, all drawn here in code (inline SVG, no image files).
   thing(id): one object with no background, for a card or a page's header band.
   scene(id): a wide scene with its subject on the right, for the header bands of the poems, the novel, the play and essays.
   cover(id): the four big book covers (poems, novel, play, essays), 300 x 420.
   plate(id): a small cover, 120 x 160: one for each set poem ("v1-0" as in the lesson addresses), each part of the novel
   ("hb-1".."hb-5"), each act of the play ("md-1".."md-5") and each topic. Every poem's picture is taken from its notes
   in poem-notes/. Pictures are decoration: callers mark them aria-hidden. */
const LitArt = (() => {
  let uid = 0;
  const N = n => Math.round(n * 10) / 10;
  const rnd = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // shapes
  const P = (d, f, x = "") => `<path d="${d}" fill="${f}" ${x}/>`;
  const S = (d, c, w = 2, x = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const C = (x, y, r, f, o = "") => `<circle cx="${N(x)}" cy="${N(y)}" r="${N(r)}" fill="${f}" ${o}/>`;
  const E = (x, y, a, b, f, o = "") => `<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(a)}" ry="${N(b)}" fill="${f}" ${o}/>`;
  const R = (x, y, w, h, f, o = "") => `<rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="${N(h)}" fill="${f}" ${o}/>`;
  const G = (t, s) => `<g transform="${t}">${s}</g>`;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const grad = (id, stops, a = "0 0 0 1") => { const [x1, y1, x2, y2] = a.split(" "); return `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`; };
  const stars = (n, w, h, seed, c = "#fff", x0 = 0) => { const r = rnd(seed); return rep(n, () => C(x0 + r() * w, r() * h, .6 + r() * 1.3, c, `opacity="${N(.35 + r() * .6)}"`)); };
  // a mass of leaves: a ring of arcs round an ellipse
  function puff(cx, cy, rx, ry, n, f, seed = 7) {
    const r = rnd(seed), pts = [];
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + r() * .25, k = .92 + r() * .16; pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
    let d = `M${N(pts[0][0])} ${N(pts[0][1])}`;
    for (let i = 1; i <= n; i++) { const [x, y] = pts[i % n], [u, v] = pts[i - 1], q = Math.hypot(x - u, y - v) * .56; d += `A${N(q)} ${N(q)} 0 0 1 ${N(x)} ${N(y)}`; }
    return P(d + "Z", f);
  }
  const leaf = (x, y, l, a, f) => G(`translate(${N(x)} ${N(y)}) rotate(${N(a)})`, P(`M0 0Q${N(l * .5)} ${N(-l * .34)} ${l} 0Q${N(l * .5)} ${N(l * .34)} 0 0Z`, f));
  const guava = (x, y, r, cut) => cut
    ? C(x, y, r, "#cfe07a") + C(x, y, r * .8, "#f0798a") + rep(7, i => C(x + Math.cos(i * .9) * r * .4, y + Math.sin(i * .9) * r * .4, r * .09, "#fbe3b0"))
    : C(x, y, r, "#dfe27c") + P(`M${N(x + r * .1)} ${N(y - r)}A${r} ${r} 0 0 1 ${N(x)} ${N(y + r)}A${N(r * 1.35)} ${N(r * 1.35)} 0 0 0 ${N(x + r * .1)} ${N(y - r)}Z`, "#a9b84a") + C(x - r * .1, y + r * .86, r * .22, "#7f7a33");

  /* ---------- Hullabaloo in the Guava Orchard: Sampath in his tree, monkeys, the town below ---------- */
  const monkey = (x, y, s, flip, c = "#3c2a2b", face = "#c79a7c") => G(`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`,
    S("M14 -4C34 4 30 40 20 54C14 62 6 58 9 50", c, 4.5) +
    P("M-12 0C-16 -22 -8 -38 4 -40C16 -40 22 -20 18 -2C16 6 -8 8 -12 0Z", c) + P("M-9 -4C-20 -4 -22 4 -26 12L-19 14C-14 8 -8 8 0 5Z", c) +
    S("M-5 -28C-16 -24 -20 -14 -18 -6", c, 6) + C(-3, -47, 11, c) + C(7, -51, 4, c) + P("M-13 -50C-9 -56 0 -54 1 -47C1 -40 -8 -36 -13 -41C-15 -44 -15 -47 -13 -50Z", face) + C(-8, -48, 1.4, "#22181a") + C(-3, -48, 1.4, "#22181a"));
  const sampath = (x, y, s) => G(`translate(${x} ${y}) scale(${s})`,
    // far leg, near leg, shirt, arm with a guava, head
    P("M2 -8L30 -10C38 -9 39 0 38 8L40 40L31 42L27 10L2 12Z", "#2f4a63") + P("M31 41L42 39L47 47L33 48Z", "#9c6243") +
    P("M-14 -10L20 -14C31 -13 31 -3 29 6L26 44L16 44L15 10L-12 12Z", "#3f6282") + P("M16 43L27 43L33 51L17 52Z", "#b0714d") +
    P("M-16 4C-20 -22 -17 -46 -4 -54L12 -54C22 -46 22 -22 19 2Z", "#fbf3df") + P("M5 -54L12 -54C22 -46 22 -22 19 2L4 3C10 -16 11 -38 5 -54Z", "#e2cfae") +
    P("M-2 -56L9 -56L8 -46L-1 -46Z", "#9c6243") + C(4, -68, 14, "#b0714d") + P("M-11 -68C-13 -86 8 -92 18 -80C24 -72 18 -62 17 -58C15 -66 12 -73 4 -74C-2 -74 -8 -74 -11 -68Z", "#241a20") + P("M4 -54.500A14 14 0 0 0 17 -64L16 -58C13 -54 9 -53 4 -54.500Z", "#9c6243") +
    S("M-1 -67L1 -67", "#241a20", 1.8) + S("M9 -67L11 -67", "#241a20", 1.8) + S("M2 -60C4 -58.500 7 -58.500 9 -60", "#6e3b2a", 1.6) +
    S("M-10 -42C-24 -34 -28 -26 -24 -20", "#efe2c6", 9) + S("M-24 -20L-14 -30", "#b0714d", 6) + guava(-12, -36, 7));
  const houses = (w, y, seed, cs, lit) => { const r = rnd(seed); let x = 0, o = ""; while (x < w) { const bw = 26 + r() * 34, h = 22 + r() * 46, c = cs[Math.floor(r() * cs.length)]; o += R(x, y - h, bw + 1, h + 80, c[0]) + R(x + bw * .66, y - h, bw * .34 + 1, h + 80, c[1]) + R(x - 1.5, y - h - 3, bw + 4, 4, c[1]); if (r() > .55) o += R(x + 6, y - h - 14, 11, 11, c[1]) + E(x + 11.5, y - h - 14, 5.5, 2, c[0]); for (let k = 0; k < 2; k++) o += R(x + 6 + k * bw * .34, y - h + 10, 6, 9, r() > .5 ? lit : "#54364a", `opacity=".85"`); x += bw; } return o; };
  function guavaTree(x, y, s, o = {}) {
    const dark = "#174a33", mid = "#236a42", li = "#3f8f4d", hi = "#79b556", bark = "#5a3a2e", barkS = "#3f2723";
    return G(`translate(${x} ${y}) scale(${s})`,
      puff(-6, -238, 178, 96, 21, dark, 11) + puff(-112, -196, 76, 50, 12, dark, 5) + puff(118, -190, 78, 52, 12, dark, 9) +
      P("M-22 0C-16 -40 -22 -76 -46 -104C-66 -126 -100 -138 -128 -146L-126 -156C-92 -150 -58 -140 -36 -120C-30 -140 -34 -170 -46 -196L-34 -200C-20 -176 -14 -150 -12 -128C2 -150 30 -172 62 -196L70 -186C44 -164 24 -138 20 -112C52 -126 96 -124 140 -138L143 -127C100 -112 52 -108 26 -80C18 -56 22 -26 34 0Z", bark) +
      P("M4 -96C10 -60 6 -28 10 0L34 0C22 -26 18 -56 26 -80C52 -108 100 -112 143 -127L142 -131C96 -118 40 -116 4 -96Z", barkS) +
      puff(-70, -262, 84, 48, 12, mid, 21) + puff(66, -268, 88, 46, 12, mid, 31) + puff(-6, -304, 86, 40, 12, mid, 41) + puff(-140, -206, 48, 30, 9, mid, 51) + puff(146, -206, 46, 28, 9, mid, 61) +
      puff(-86, -278, 50, 25, 9, li, 71) + puff(-10, -320, 54, 22, 9, li, 81) + puff(48, -284, 46, 22, 9, li, 91) + puff(-150, -216, 28, 15, 7, li, 15) + puff(132, -218, 24, 12, 7, li, 25) +
      puff(-96, -288, 24, 10, 7, hi, 35) + puff(-20, -330, 28, 9, 7, hi, 45) + puff(38, -293, 20, 8, 6, hi, 55) +
      rep(26, i => { const r = rnd(i * 97 + 13); r(); const a = r() * 6.28; return leaf(Math.cos(a) * 172 - 4, -236 + Math.sin(a) * 92, 15 + r() * 7, a * 57 + 40 * (r() - .5), i % 3 ? mid : li); }) +
      [[-92, -178, 9], [-60, -206, 8], [102, -172, 9], [70, -214, 8], [-150, -178, 8], [150, -176, 8], [14, -262, 8], [-118, -246, 8]].map(g => guava(...g)).join("") +
      (o.figure === false ? "" : sampath(62, -118, .98)) + (o.monkeys === false ? "" : monkey(-98, -148, .8) + monkey(120, -132, .62, true)));
  }
  const cot = (x, y, s) => G(`translate(${x} ${y}) scale(${s})`, S("M0 0V-22M70 0V-22M10 -6V-22M80 -6V-22", "#3f2723", 4) + P("M-4 -22L12 -30L86 -30L74 -22Z", "#e9c17a") + P("M-4 -22H74V-17H-4Z", "#8d5a34") + rep(6, i => S(`M${4 + i * 12} -22L${16 + i * 12} -30`, "#b98848", 1.4)));

  function novelBack(w, h, id) {
    const y = h * .74;
    return `<defs>${grad(id + "s", [[0, "#1d5c84"], [.42, "#5f9db0"], [.7, "#f3c681"], [1, "#f19a55"]])}</defs>` + R(0, 0, w, h, `url(#${id}s)`);
  }

  /* ---------- A Midsummer Night's Dream: Bottom with the ass's head, crowned with flowers, in the moonlit wood ---------- */
  const flower = (x, y, r, c, m = "#f6d36b") => rep(5, i => C(x + Math.cos(i * 1.257 - .5) * r * .62, y + Math.sin(i * 1.257 - .5) * r * .62, r * .5, c)) + C(x, y, r * .32, m);
  const trunk = (x, w, h, c, d, seed) => { const r = rnd(seed), k = 14 + r() * 20; return P(`M${x} ${h}C${x + w * .2} ${h * .6} ${x + w * .08} ${h * .3} ${x - 6} 0H${x + w * .8}C${x + w * .7} ${h * .3} ${x + w * .8} ${h * .7} ${x + w + k} ${h}Z`, c) + P(`M${x + w * .55} 0H${x + w * .8}C${x + w * .7} ${h * .3} ${x + w * .8} ${h * .7} ${x + w + k} ${h}H${x + w * .6}C${x + w * .62} ${h * .6} ${x + w * .45} ${h * .3} ${x + w * .55} 0Z`, d); };
  const bottom = (x, y, s) => G(`translate(${x} ${y}) scale(${s})`,
    // far ear, body, neck, head in profile, near ear
    P("M10 -166C-4 -200 -14 -240 -4 -262C16 -246 32 -208 34 -170Z", "#5b4f52") +
    P("M-92 60C-88 18 -66 -8 -30 -18L62 -22C104 -12 128 18 134 60Z", "#a8502a") + P("M20 -20L62 -22C104 -12 128 18 134 60H62C60 26 46 0 20 -20Z", "#7c3518") +
    S("M-30 -4C-28 18 -30 40 -34 60", "#e8b660", 3.500) + rep(3, i => C(-20 + i * -1, 8 + i * 18, 3.6, "#e8b660")) + S("M-62 20C-54 34 -52 46 -52 60", "#7c3518", 3) + S("M96 14C88 30 86 44 86 60", "#5e2712", 3) +
    P("M-20 -92C-14 -60 -22 -36 -34 -14C0 10 46 6 72 -20C78 -70 70 -120 52 -160L10 -160Z", "#8d7f7c") + P("M30 -160L52 -160C70 -120 78 -70 72 -20C62 -8 48 -2 32 0C50 -50 50 -110 30 -160Z", "#6c5f60") +
    P("M-44 -20C-26 6 46 10 78 -26L84 -10C54 26 -30 24 -52 -4Z", "#fbf1dc") + rep(8, i => S(`M${-42 + i * 16} ${-6 + Math.sin(i / 7 * 3.14) * 15}l${i < 4 ? 3 : -2} -11`, "#d9c6a4", 1.8)) +
    P("M46 -174C74 -150 88 -96 84 -30C80 -24 74 -20 70 -18C76 -70 66 -124 40 -160Z", "#3c3036") +
    P("M14 -178C-14 -172 -36 -146 -52 -112C-66 -86 -84 -64 -92 -44C-98 -28 -88 -14 -72 -14C-60 -14 -52 -22 -42 -32C-28 -44 -8 -50 8 -62C36 -84 56 -120 52 -156C48 -172 32 -182 14 -178Z", "#9d8f8a") +
    P("M52 -156C56 -120 36 -84 8 -62C-8 -50 -28 -44 -42 -32C-30 -52 -6 -66 10 -84C30 -106 34 -140 30 -176C42 -174 50 -166 52 -156Z", "#7b6e6d") +
    P("M-66 -84C-78 -68 -88 -56 -92 -44C-98 -28 -88 -14 -72 -14C-60 -14 -52 -22 -42 -32C-44 -52 -52 -72 -66 -84Z", "#efe3d3") + P("M-42 -32C-52 -22 -60 -14 -72 -14C-80 -14 -88 -18 -92 -25C-76 -20 -58 -30 -48 -46Z", "#d3c2b0") +
    E(-82, -46, 3.4, 5.4, "#54454a", 'transform="rotate(28 -82 -46)"') + S("M-90 -27C-78 -22 -66 -28 -58 -36", "#6d5a59", 2.4) +
    E(-18, -132, 14, 10, "#efe3d3", 'transform="rotate(-32 -18 -132)"') + E(-17, -131, 6.2, 6.6, "#251c22") + C(-19, -134, 1.9, "#fff") + S("M-31 -134C-26 -146 -12 -150 -3 -143", "#5b4f52", 3) +
    P("M22 -172C22 -214 40 -258 62 -278C76 -250 74 -200 52 -160Z", "#9d8f8a") + P("M34 -172C36 -208 48 -240 61 -260C68 -232 62 -196 48 -166Z", "#d9a79a") +
    // Titania's flowers
    [[-8, -178, 13, "#f7dbe4"], [14, -186, 14, "#fff6ea"], [38, -178, 14, "#f2a9bd"], [58, -164, 12, "#fff6ea"], [66, -144, 10, "#f7dbe4"]].map(f => flower(...f)).join("") + leaf(-20, -172, 18, 150, "#5f9a55") + leaf(26, -192, 16, -70, "#5f9a55") + leaf(72, -136, 18, 70, "#5f9a55"));
  const curtain = (w, h, flip, W, x = 0) => { const f = `M0 0H${w}C${w * .96} ${h * .3} ${w * .7} ${h * .52} ${w * .36} ${h * .62}C${w * .5} ${h * .74} ${w * .52} ${h * .9} ${w * .48} ${h}H0Z`; const s = P(f, "#a93c26") + [.16, .4, .64, .86].map((k, i) => P(`M${w * k} 0C${w * k * .96} ${h * .3} ${w * k * .7} ${h * .54} ${w * .3} ${h * .62}C${w * (k * .7 + .1)} ${h * .5} ${w * (k + .07)} ${h * .3} ${w * (k + .1)} 0Z`, i % 2 ? "#c4543a" : "#7f2519")).join("") + P(`M0 ${h * .64}L${w * .34} ${h * .62}C${w * .3} ${h * .76} ${w * .3} ${h * .9} ${w * .28} ${h}H${w * .14}C${w * .16} ${h * .86} ${w * .14} ${h * .74} 0 ${h * .7}Z`, "#7f2519") + P(`M0 ${h * .595}L${w * .4} ${h * .59}L${w * .38} ${h * .645}L0 ${h * .655}Z`, "#e8b660"); return flip ? G(`translate(${W} 0) scale(-1 1)`, s) : x ? G(`translate(${x} 0)`, s) : s; };

  /* ---------- Poetry: "Before the Sun", a boy, his fire and two cobs of maize as the sun comes up ---------- */
  const boy = (x, y, s) => G(`translate(${x} ${y}) scale(${s})`,
    P("M-52 0H56L60 20H-56Z", "#7a4a2c") + E(58, 10, 8, 11, "#d9a56b") + E(58, 10, 4.500, 6.500, "none", 'stroke="#a06c3c" stroke-width="1.500"') + P("M-56 12L-52 20H60L60 14Z", "#50301f") +
    P("M8 -4C6 -20 -8 -24 -20 -22L-34 -22C-42 -20 -42 -12 -40 -6L-34 30L-22 30L-24 0Z", "#1b4238") + P("M-35 29L-21 29L-21 37L-42 37C-42 32 -39 30 -35 29Z", "#4b2c22") +
    P("M18 0C22 -18 10 -28 -6 -26L-48 -28C-58 -26 -58 -16 -56 -8L-54 28L-41 28L-41 -4L-8 4Z", "#2f6656") + P("M-41 -4L-8 4L18 0C18 -6 18 -8 17 -11L-8 -5L-44 -11Z", "#1f4c40") + P("M-55 27L-40 27L-40 36L-64 36C-64 30 -60 28 -55 27Z", "#6b4030") +
    P("M-16 -6C-22 -34 -18 -60 -4 -68L12 -66C24 -54 26 -26 20 0Z", "#e9efe1") + P("M6 -67L12 -66C24 -54 26 -26 20 0L4 -2C12 -22 14 -46 6 -67Z", "#b9cdb8") +
    P("M-2 -72L10 -70L10 -62L-3 -64Z", "#5b3527") + C(2, -83, 14.500, "#6b4030") + P("M-10 -90C-8 -102 12 -104 17 -90C19 -82 16 -74 13 -71C13 -80 10 -86 4 -88C-2 -90 -6 -90 -10 -90Z", "#1f1a1d") + C(-6, -84, 1.7, "#1f1a1d") + S("M-9 -77C-7 -75 -4 -75 -2 -76", "#3c2018", 1.500) + P("M-12 -84L-16 -79L-11 -78Z", "#6b4030") +
    S("M-6 -56C-20 -50 -32 -52 -46 -62", "#e9efe1", 9) + S("M-40 -58L-52 -66", "#6b4030", 6.500) + cob(-55, -78, .86, -16));
  function cob(x, y, s, a = 0) { return G(`translate(${x} ${y}) rotate(${a}) scale(${s})`, P("M-7 16C-10 -2 -7 -16 0 -20C7 -16 10 -2 7 16Z", "#f4c542") + rep(5, i => S(`M-7 ${-9 + i * 5}H7`, "#c98f25", 1)) + S("M-2.500 -17V15M2.500 -17V15", "#c98f25", .9) + P("M-8 18C-14 6 -13 -2 -10 -6C-6 4 -4 10 0 18C4 10 6 4 10 -6C13 -2 14 6 8 18C4 22 -4 22 -8 18Z", "#86a94b")); }
  const fire = (x, y, s) => G(`translate(${x} ${y}) scale(${s})`, P("M-24 2L22 -8L26 0L-20 10Z", "#50301f") + P("M-22 -8L24 2L20 10L-26 0Z", "#7a4a2c") + P("M-15 -4C-20 -20 -8 -26 -8 -42C4 -34 4 -26 6 -20C10 -24 10 -28 10 -32C20 -20 18 -8 12 -3Z", "#f08a33") + P("M-7 -4C-10 -14 -2 -18 -1 -28C7 -20 9 -10 5 -4Z", "#ffd968"));
  const smoke = (x, y, s, c) => G(`translate(${x} ${y}) scale(${s})`, P("M-2 0C-22 -34 24 -58 2 -96C-18 -130 28 -156 12 -196C6 -214 18 -230 34 -240C22 -224 26 -210 30 -196C44 -152 6 -130 20 -98C38 -56 -6 -36 5 0Z", c, 'opacity=".5"'));
  function dawn(w, h, id, sx, sr) {
    const y = h * .7;
    return `<defs>${grad(id + "s", [[0, "#1c5f56"], [.45, "#4f9a7a"], [.75, "#cfe3a4"], [1, "#fbe9a9"]])}</defs>` + R(0, 0, w, h, `url(#${id}s)`) +
      C(sx, y - sr * .3, sr * 1.24, "#fbe9a9", 'opacity=".45"') + C(sx, y - sr * .3, sr, "#ffd35c") +
      P(`M0 ${y - 18}C${w * .12} ${y - 60} ${w * .24} ${y - 40} ${w * .36} ${y - 14}C${w * .5} ${y - 34} ${w * .62} ${y - 66} ${w * .8} ${y - 28}C${w * .9} ${y - 10} ${w} ${y - 40} ${w} ${y - 40}V${h}H0Z`, "#3f8a62") +
      P(`M0 ${y + 10}C${w * .2} ${y - 26} ${w * .34} ${y + 2} ${w * .5} ${y + 8}C${w * .7} ${y + 14} ${w * .84} ${y - 14} ${w} ${y - 2}V${h}H0Z`, "#23694a") +
      P(`M0 ${y + 44}C${w * .3} ${y + 20} ${w * .7} ${y + 24} ${w} ${y + 46}V${h}H0Z`, "#174d38");
  }
  const grass = (w, y, n, seed, c, hh = 26) => { const r = rnd(seed); return rep(n, i => { const x = w * i / n + r() * 8, h = hh * (.5 + r()), b = (r() - .5) * 16; return P(`M${N(x - 2)} ${y}Q${N(x + b * .3)} ${N(y - h * .6)} ${N(x + b)} ${N(y - h)}Q${N(x + b * .4 + 2)} ${N(y - h * .5)} ${N(x + 3)} ${y}Z`, c); }); };

  /* ---------- Unseen & essays: a page half read, by lamplight ---------- */
  const lamp = (x, y, s) => G(`translate(${x} ${y}) scale(${s})`, E(0, 0, 44, 9, "#2c163f") + E(0, -5, 40, 8, "#d59a3c") + E(-8, -6, 22, 4, "#f0c069") + S("M0 -8L-24 -112L58 -196", "#e0a848", 8) + S("M3 -8L-21 -111", "#a86f22", 2.500) + C(-24, -112, 9, "#a86f22") + C(-24, -112, 4, "#f0c069") + P("M44 -210L74 -192C86 -170 84 -140 78 -122L4 -170C14 -190 28 -204 44 -210Z", "#e0a848") + P("M60 -201L74 -192C86 -170 84 -140 78 -122L52 -139C66 -160 68 -182 60 -201Z", "#a86f22") + E(41, -146, 44, 9, "#fff2c0", 'transform="rotate(33 41 -146)"'));
  const quill = (x, y, s, a) => G(`translate(${x} ${y}) rotate(${a}) scale(${s})`, P("M0 0C-6 -30 -20 -70 -4 -128C6 -148 16 -156 22 -160C26 -110 22 -60 4 -20Z", "#f3e7fb") + P("M0 0C2 -50 6 -110 22 -160C26 -110 22 -60 4 -20Z", "#c9b0de") + S("M0 8C2 -50 8 -100 20 -154", "#8d6cae", 1.8) + S("M-8 -60L4 -52M-10 -84L5 -74M-8 -106L8 -96M21 -110L10 -98M22 -86L8 -74", "#a98cc4", 1.6) + P("M-3 -2L4 -2L1 16Z", "#4a2f63"));
  // the sheet is lit from the right; the left of it is still in the dark, still to be read
  const sheet = (x, y, s, w = 230, id) => G(`translate(${x} ${y}) scale(${s})`, P(`M0 0L${w} -22L${w + 46} 150L22 176Z`, "#1d0e2c", 'opacity=".4" transform="translate(-10 12)"') + P(`M0 0L${w} -22L${w + 46} 150L22 176Z`, "#fff8e6") + rep(9, i => { const y = 20 + i * 16, l = [.62, .74, .5, .68, .78, .56, .7, .6, .36][i]; return S(`M${N(24 + i * 2.2)} ${N(y)}L${N(24 + i * 2.2 + (w - 40) * l)} ${N(y - (w - 40) * l * .098)}`, i === 3 ? "#b2482e" : "#6a5a77", i === 3 ? 4 : 3); }) + P(`M0 0L${w * .3} ${-22 * .3}L${w * .46} 163L22 176Z`, "#3d2358", 'opacity=".5"'));
  const inkpot = (x, y, s) => G(`translate(${x} ${y}) scale(${s})`, E(0, 2, 30, 7, "#1d0e2c", 'opacity=".5"') + P("M-24 0C-26 -20 -20 -28 -10 -30H10C20 -28 26 -20 24 0C14 6 -14 6 -24 0Z", "#7750a0") + P("M6 -30H10C20 -28 26 -20 24 0C18 3 10 5 2 5C14 -6 14 -20 6 -30Z", "#54327a") + R(-11, -42, 22, 12, "#e0a848") + S("M-16 -8C-17 -16 -14 -22 -9 -24", "#b79ad3", 3));
  const lying = (x, y, w, h, c, d, g) => R(x, y, w, h, c, 'rx="4"') + R(x, y + h * .68, w, h * .32, d, 'rx="3"') + R(x + 16, y, 5, h, g) + R(x + w - 26, y, 5, h, g) + R(x + w - 6, y + 4, 6, h - 8, "#f3e6cb");
  function study(w, h, id, night) {
    const y = h * .66;
    return `<defs>${grad(id + "s", [[0, "#3a1f55"], [1, "#5a357c"]])}</defs>` + R(0, 0, w, h, `url(#${id}s)`) + (night || "") + R(0, y, w, h - y, "#8a5530") + R(0, y, w, 7, "#c98a4c") + P(`M0 ${h}L0 ${y + 7}H${w}V${y + 26}C${w * .7} ${y + 60} ${w * .3} ${y + 70} 0 ${h}Z`, "#9c6338");
  }
  const windowPane = (x, y, w, h) => R(x - 9, y - 9, w + 18, h + 18, "#2a153f") + R(x, y, w, h, "#1f3a63") + P(`M${x} ${y + h}V${y + h * .72}C${x + w * .3} ${y + h * .56} ${x + w * .6} ${y + h * .8} ${x + w} ${y + h * .66}V${y + h}Z`, "#17294a") + stars(14, w - 10, h * .6, 44, "#fdf0c8", 0).replace(/^/, `<g transform="translate(${x + 5} ${y + 5})">`) + "</g>" + C(x + w * .7, y + h * .27, w * .11, "#fdf0c8") + C(x + w * .7 + w * .05, y + h * .25, w * .1, "#1f3a63") + R(x + w / 2 - 3, y, 6, h, "#2a153f") + R(x, y + h * .5, w, 6, "#2a153f") + R(x - 16, y + h + 6, w + 32, 9, "#4a2a69");

  /* ---------- the four covers ---------- */
  const svg = (w, h, body, cls, fit = "xMidYMid slice") => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="${fit}" aria-hidden="true" focusable="false">${body}</svg>`;
  const COVER = {
    poems: id => dawn(300, 420, id, 150, 92) + S("M40 96q8 -9 15 0q8 -9 15 0M82 76q6 -7 11 0q6 -7 11 0", "#174d38", 2.500) + smoke(74, 318, .92, "#eaf3dc") + fire(74, 330, 1) + cob(98, 316, .6, 50) + boy(196, 334, 1.18) + P("M0 366C80 350 200 372 300 352V420H0Z", "#103a2b") + grass(300, 378, 44, 5, "#103a2b", 30) + grass(300, 420, 38, 9, "#2a7a4f", 46) + flower(36, 380, 8, "#fff6ea") + flower(268, 388, 9, "#f2a9bd") + flower(246, 404, 7, "#fff6ea"),
    novel: id => novelBack(300, 420, id) + C(236, 262, 34, "#ffe08a") + P("M0 300C50 262 90 280 130 266C180 250 230 292 300 262V420H0Z", "#8f6d86") + houses(300, 336, 23, [["#e8a165", "#c9743f"], ["#f2c88b", "#d69a57"], ["#d98264", "#a8543f"], ["#87a9a4", "#5f827f"]], "#ffe08a") + P("M0 334C70 318 220 316 300 338V420H0Z", "#2c6b3d") + guavaTree(146, 392, 1.02) + P("M0 384C90 366 220 372 300 388V420H0Z", "#1a4a2d") + cot(196, 402, .8) + guava(40, 396, 9) + guava(64, 403, 9, 1) + grass(300, 420, 34, 31, "#3a8047", 24),
    play: id => `<defs>${grad(id + "s", [[0, "#0f2a3c"], [1, "#2d6a70"]])}</defs>` + R(0, 0, 300, 420, `url(#${id}s)`) + stars(40, 300, 220, 77) + C(150, 150, 88, "#f7ecc4") + C(122, 126, 13, "#e6d6a2") + C(178, 172, 19, "#e6d6a2") + C(168, 104, 8, "#e6d6a2") + trunk(18, 30, 420, "#184852", "#103640", 3) + trunk(236, 36, 420, "#184852", "#103640", 8) + P("M0 330C60 306 230 306 300 334V420H0Z", "#143c3c") + bottom(158, 372, 1.02) + P("M0 398C70 380 220 384 300 400V420H0Z", "#0d2c2b") + grass(300, 420, 40, 12, "#1f5b4a", 34) + flower(66, 392, 9, "#b9a1e6") + flower(246, 396, 9, "#f7dbe4") + flower(224, 408, 7, "#b9a1e6") + curtain(74, 420) + curtain(74, 420, 1, 300) + P(`M0 0H300V26${rep(6, i => `Q${275 - i * 50} 52 ${250 - i * 50} 26`)}Z`, "#8c2c1c") + S(`M300 27${rep(6, i => `Q${275 - i * 50} 53 ${250 - i * 50} 27`)}`, "#e8b660", 4),
    essays: id => study(300, 420, id, windowPane(34, 44, 112, 150)) + P("M210 136L282 170L300 330V420H20L170 160Z", "#ffdf8f", 'opacity=".2"') + lying(8, 262, 104, 20, "#b2482e", "#8a3320", "#e8b660") + lying(18, 244, 88, 18, "#2f7f6d", "#1f5b4e", "#f3e6cb") + lamp(206, 296, 1.02) + sheet(22, 318, .84, 214) + inkpot(268, 372, .84) + quill(212, 396, .86, 22),
  };

  /* ---------- the wide scenes: quiet on the left, where the title sits ---------- */
  const SCENE = {
    poems: id => dawn(1200, 480, id, 840, 118) + S("M560 120q11 -12 21 0q11 -12 21 0M640 86q8 -9 15 0q8 -9 15 0M1040 110q8 -9 15 0q8 -9 15 0", "#174d38", 3) + G("translate(0 -6)", puff(1104, 268, 78, 60, 12, "#1d5b41", 4) + puff(1090, 254, 50, 32, 9, "#2f7f55", 6) + R(1098, 312, 13, 50, "#50301f")) + smoke(700, 358, 1.16, "#eaf3dc") + fire(700, 372, 1.3) + cob(738, 352, .8, 52) + boy(872, 374, 1.5) + P("M0 416C300 390 800 420 1200 392V480H0Z", "#103a2b") + grass(1200, 424, 150, 5, "#103a2b", 34) + grass(1200, 480, 130, 9, "#2a7a4f", 46) + [[606, 436], [980, 430], [1040, 446], [1130, 432]].map(([x, y], i) => flower(x, y, 9, i % 2 ? "#f2a9bd" : "#fff6ea")).join(""),
    novel: id => novelBack(1200, 480, id) + C(1010, 292, 44, "#ffe08a") + P("M0 330C200 270 380 310 560 290C760 262 960 320 1200 276V480H0Z", "#8f6d86") + houses(1200, 382, 23, [["#e8a165", "#c9743f"], ["#f2c88b", "#d69a57"], ["#d98264", "#a8543f"], ["#87a9a4", "#5f827f"]], "#ffe08a") + P("M0 386C300 356 820 350 1200 384V480H0Z", "#2c6b3d") + guavaTree(790, 456, 1.24) + puff(1168, 330, 76, 62, 12, "#174a33", 8) + puff(1150, 312, 48, 34, 9, "#236a42", 18) + R(1160, 382, 14, 70, "#5a3a2e") + P("M0 446C300 420 860 426 1200 446V480H0Z", "#1a4a2d") + cot(890, 466, 1) + guava(640, 458, 10) + guava(668, 465, 10, 1) + monkey(1056, 462, .84, true) + grass(1200, 480, 120, 31, "#3a8047", 22),
    play: id => `<defs>${grad(id + "s", [[0, "#0f2a3c"], [1, "#2d6a70"]])}</defs>` + R(0, 0, 1200, 480, `url(#${id}s)`) + stars(90, 1200, 260, 77) + C(840, 176, 112, "#f7ecc4") + C(800, 146, 16, "#e6d6a2") + C(882, 206, 24, "#e6d6a2") + C(866, 116, 10, "#e6d6a2") + [[430, 30, 1], [560, 40, 2], [676, 24, 3], [1000, 36, 4], [1080, 26, 6]].map(([x, w, s]) => trunk(x, w, 480, "#184852", "#103640", s)).join("") + P("M0 396C300 356 860 360 1200 396V480H0Z", "#143c3c") + bottom(852, 436, 1.16) + P("M0 454C300 432 860 438 1200 456V480H0Z", "#0d2c2b") + grass(1200, 480, 130, 12, "#1f5b4a", 40) + [[650, 446, 10, "#b9a1e6"], [690, 456, 8, "#f7dbe4"], [1040, 450, 10, "#f7dbe4"], [1010, 462, 8, "#b9a1e6"], [560, 456, 8, "#f7dbe4"]].map(f => flower(...f)).join("") + curtain(130, 480, 1, 1200) + R(0, 0, 402, 480, "#7f2519") + [60, 170, 270, 350].map(x => R(x, 0, 34, 480, "#8f2d1e")).join("") + curtain(230, 480, 0, 0, 400),
    essays: id => study(1200, 480, id, windowPane(560, 40, 170, 190)) + P("M930 96L1200 190V360L700 480H480L900 110Z", "#ffdf8f", 'opacity=".18"') + lying(1010, 296, 150, 24, "#b2482e", "#8a3320", "#e8b660") + lying(1024, 272, 128, 24, "#2f7f6d", "#1f5b4e", "#f3e6cb") + lying(1018, 250, 134, 22, "#e0a848", "#a86f22", "#5a357c") + lamp(946, 326, 1.14) + sheet(596, 352, 1.02, 250) + inkpot(1090, 420, 1.1) + quill(880, 430, 1.05, 32),
    practise: id => `<defs>${grad(id + "s", [[0, "#7a4c0c"], [1, "#94620f"]])}</defs>` + R(0, 0, 1200, 480, `url(#${id}s)`) + P("M0 480V404H1200V480Z", "#4a2c0b") + R(0, 398, 1200, 8, "#c98a2c") +
      [[-24, "#2f7fc4", "#1f5c93"], [-8, "#c0612b", "#8d4119"], [9, "#fffaf0", "#e6d9bd"]].map(([a, c, d], i) => G(`translate(${800 + i * 16} 452) rotate(${a})`, R(-92, -330, 188, 264, "#2f1b05", 'rx="14" opacity=".35" transform="translate(6 8)"') + R(-92, -330, 188, 264, c, 'rx="14"') + (i < 2 ? R(-78, -316, 160, 236, "none", `rx="8" stroke="${d}" stroke-width="4"`) : P("M-56 -199C-44 -199 -38 -209 -38 -221C-38 -233 -46 -241 -56 -241C-56 -251 -50 -257 -42 -260L-45 -268C-62 -263 -70 -249 -70 -227C-70 -209 -66 -199 -56 -199ZM-12 -199C0 -199 6 -209 6 -221C6 -233 -2 -241 -12 -241C-12 -251 -6 -257 2 -260L-1 -268C-18 -263 -26 -249 -26 -227C-26 -209 -22 -199 -12 -199Z", "#1e8a4f") + [0, 1, 2, 3].map(k => S(`M-70 ${-168 + k * 24}H${[66, 48, 72, 20][k]}`, "#7a6a52", 5)).join("")))).join("") +
      G("translate(1010 330)", C(0, 0, 74, "#c98a2c") + C(0, 0, 60, "#fffaf0") + R(-9, -96, 18, 22, "#c98a2c") + R(-16, -106, 32, 14, "#e8b660", 'rx="4"') + P("M0 0V-60A60 60 0 0 1 60 0Z", "#1e8a4f") + S("M0 0V-46M0 0L30 14", "#3c2708", 6) + rep(12, i => S(`M${N(Math.cos(i * .5236) * 50)} ${N(Math.sin(i * .5236) * 50)}L${N(Math.cos(i * .5236) * 55)} ${N(Math.sin(i * .5236) * 55)}`, "#3c2708", 3)) + C(0, 0, 6, "#3c2708")) + G("translate(560 418) rotate(-7)", R(0, 0, 190, 15, "#e8b660") + R(0, 0, 190, 5, "#f8d891") + P("M0 0L-28 7.500L0 15Z", "#f3e6cb") + P("M-19 5L-28 7.500L-19 10Z", "#3c2708") + R(190, 0, 14, 15, "#b9b4a8") + R(204, 0, 18, 15, "#d9776a")),
    more: id => `<defs>${grad(id + "s", [[0, "#0d3a26"], [1, "#16573a"]])}</defs>` + R(0, 0, 1200, 480, `url(#${id}s)`) + R(0, 404, 1200, 76, "#0b2f1f") + R(0, 396, 1200, 16, "#a9713c") + R(0, 408, 1200, 6, "#6d4320") + (() => { let x = 520, o = ""; [[44, 250, "#1e8a4f"], [34, 214, "#f0c069"], [52, 278, "#2f7fc4"], [30, 230, "#fbf1dc"], [40, 262, "#c0612b"], [58, 236, "#174a33"], [36, 288, "#8a4fb8"], [46, 222, "#d98264"], [32, 256, "#5f9db0"], [54, 270, "#a93c26"], [38, 226, "#3f8f4d"], [44, 252, "#e0a848"]].forEach(([w, h, c], i) => { o += R(x, 396 - h, w, h, c) + R(x + w * .74, 396 - h, w * .26, h, "#000", 'opacity=".2"') + R(x, 396 - h, 3, h, "#fff", 'opacity=".22"') + R(x, 396 - h + 24, w, 6, i % 3 ? "#fbf1dc" : "#f0c069", 'opacity=".8"') + R(x, 396 - 34, w, 6, i % 3 ? "#fbf1dc" : "#f0c069", 'opacity=".8"') + (i % 2 ? R(x + w * .32, 396 - h + 52, w * .28, h * .36, "#fbf1dc", 'opacity=".55"') : C(x + w * .46, 396 - h * .55, w * .2, "#fbf1dc", 'opacity=".55"')); x += w + 2; }); return o; })() + G("translate(1040 396) rotate(9)", R(-2, -240, 40, 240, "#2f7f6d") + R(28, -240, 10, 240, "#1f5b4e") + R(-2, -216, 40, 6, "#f0c069")) + guava(1112, 376, 20) + guava(1152, 378, 18, 1),
  };

  /* ---------- one object on its own, for the header cards: no background, so it sits on the page's pale panel ---------- */
  const ground = (x, y, a, b = a * .13, c = "#8fbf9a") => E(x, y, a, b, c, 'opacity=".45"');
  const card = (x, y, a, c, edge, body = "") => G(`translate(${x} ${y}) rotate(${a})`, R(-70, -98, 140, 196, c, 'rx="12"') + R(-60, -88, 120, 176, "none", `rx="7" stroke="${edge}" stroke-width="3.500"`) + body);
  const quotes = (x, y, s, c) => G(`translate(${x} ${y}) scale(${s})`, P("M0 0C13 0 20 -10 20 -23C20 -36 11 -45 0 -45C0 -56 6 -62 15 -66L11 -75C-8 -69 -16 -54 -16 -29C-16 -10 -11 0 0 0ZM48 0C61 0 68 -10 68 -23C68 -36 59 -45 48 -45C48 -56 54 -62 63 -66L59 -75C40 -69 32 -54 32 -29C32 -10 37 0 48 0Z", c));
  const clock = (x, y, s) => G(`translate(${x} ${y}) scale(${s})`, C(0, 0, 74, "#c98a2c") + C(0, 0, 60, "#fffaf0") + R(-9, -96, 18, 22, "#c98a2c") + R(-16, -106, 32, 14, "#e8b660", 'rx="4"') + P("M0 0V-60A60 60 0 0 1 60 0Z", "#1e8a4f") + S("M0 0V-46M0 0L30 14", "#3c2708", 6) + rep(12, i => S(`M${N(Math.cos(i * .5236) * 50)} ${N(Math.sin(i * .5236) * 50)}L${N(Math.cos(i * .5236) * 55)} ${N(Math.sin(i * .5236) * 55)}`, "#3c2708", 3)) + C(0, 0, 6, "#3c2708"));
  const paper = (x, y, a, body = "", w = 150, h = 200) => G(`translate(${x} ${y}) rotate(${a})`, R(-w / 2 + 6, -h / 2 + 8, w, h, "#12301e", 'opacity=".14" rx="6"') + R(-w / 2, -h / 2, w, h, "#fffdf6", 'rx="6"') + S(`M${-w / 2} ${-h / 2 + 6}V${h / 2 - 6}M${w / 2} ${-h / 2 + 6}V${h / 2 - 6}`, "#e3dac4", 1.500) + body);
  const rows = (x, y, ws, c = "#8b93a0", gap = 17) => ws.map((w, i) => S(`M${x} ${y + i * gap}h${w}`, c, 5)).join("");
  const pencil = (x, y, a, s = 1) => G(`translate(${x} ${y}) rotate(${a}) scale(${s})`, R(0, 0, 150, 15, "#e8b660") + R(0, 0, 150, 5, "#f8d891") + P("M0 0L-28 7.500L0 15Z", "#f3e6cb") + P("M-19 5L-28 7.500L-19 10Z", "#3c2708") + R(150, 0, 14, 15, "#b9b4a8") + R(164, 0, 18, 15, "#d9776a"));
  const spines = (x, y, list) => list.map(([w, h, c], i) => { const o = R(x, y - h, w, h, c, 'rx="2"') + R(x + w * .74, y - h, w * .26, h, "#000", 'opacity=".16"') + R(x, y - h + 22, w, 6, i % 3 ? "#fbf1dc" : "#f0c069", 'opacity=".85"') + R(x, y - 32, w, 6, i % 3 ? "#fbf1dc" : "#f0c069", 'opacity=".85"') + (i % 2 ? R(x + w * .3, y - h + 48, w * .3, h * .34, "#fbf1dc", 'opacity=".6"') : C(x + w * .45, y - h * .55, w * .19, "#fbf1dc", 'opacity=".6"')); x += w + 2; return o; }).join("");
  const THING = {
    poems: [330, 266, () => ground(165, 222, 150) + smoke(84, 190, .74, "#cfe0cd") + fire(84, 206, 1.25) + cob(118, 188, .8, 50) + boy(222, 212, 1.32) + flower(40, 222, 9, "#f2a9bd") + flower(296, 226, 8, "#fff6ea") + flower(150, 232, 7, "#fff6ea")],
    novel: [400, 372, () => ground(200, 348, 170) + guavaTree(196, 348, .98) + cot(262, 358, .82) + guava(76, 352, 10) + guava(102, 356, 10, 1)],
    play: [330, 320, () => C(150, 148, 120, "#f7ecc4") + C(84, 100, 15, "#e9dba9") + C(66, 176, 20, "#e9dba9") + C(112, 60, 9, "#e9dba9") + ground(166, 300, 150, 18) + bottom(176, 300, 1.02) + flower(40, 296, 10, "#b9a1e6") + flower(296, 298, 10, "#f2a9bd") + flower(274, 306, 7, "#b9a1e6")],
    essays: [360, 270, () => ground(182, 252, 170, 16, "#b9a5cc") + lying(16, 226, 118, 24, "#b2482e", "#8a3320", "#e8b660") + lying(28, 204, 96, 22, "#2f7f6d", "#1f5b4e", "#f3e6cb") + lamp(86, 204, .98) + paper(224, 152, 7, R(-56, -80, 66, 9, "#5a357c") + rows(-56, -52, [112, 98, 108, 84, 112, 60, 104, 92]), 150, 190) + inkpot(318, 250, .9) + quill(306, 226, .98, 14)],
    unseen: [320, 270, () => paper(140, 136, -6, rows(-62, -92, [112, 96, 122, 84, 116, 104, 70, 118, 92, 60]), 164, 226) + G("translate(206 150)", S("M44 44L84 84", "#7a4a2c", 17) + S("M44 44L84 84", "#a9713c", 9) + C(0, 0, 60, "#6b4a8c") + C(0, 0, 49, "#fff") + P("M-41 -27A49 49 0 0 1 41 -27Z", "#eee6f6") + rows(-34, -12, [68, 52, 60], "#5a357c", 18))],
    practise: [360, 260, () => card(96, 136, -15, "#3b82c4", "#1f5c93") + card(148, 130, -3, "#c9713c", "#8d4119") + card(202, 138, 10, "#fffaf0", "#e0cf9f", quotes(-46, -18, .62, "#1e8a4f") + rows(-46, 12, [84, 62, 90, 40], "#8b93a0", 18)) + clock(292, 176, .78)],
    exam: [340, 260, () => paper(130, 132, -5, quotes(-48, -50, .5, "#c9713c") + rows(-54, -24, [108, 92, 104, 70]) + rows(-54, 52, [100, 86], "#c9713c", 17), 160, 214) + clock(262, 164, .86) + pencil(140, 236, -8, .94)],
    cards: [350, 250, () => card(104, 132, -20, "#8b62c0", "#64438f") + card(144, 122, -6, "#3b82c4", "#1f5c93") + card(202, 124, 8, "#c9713c", "#8d4119") + card(256, 138, 20, "#fffaf0", "#e0cf9f", quotes(-42, 12, .92, "#1e8a4f") + rows(-44, 40, [84, 56]))],
    quotes: [340, 246, () => paper(160, 122, -5, quotes(-86, 22, 1.18, "#1e8a4f") + R(-88, 40, 176, 13, "#f6d57a", 'rx="4"') + rows(-86, 47, [168]) + rows(-86, 70, [130], "#8b93a0"), 214, 184) + quill(290, 224, 1.12, 10)],
    film: [340, 250, () => R(26, 74, 270, 160, "#1f4a37", 'rx="16"') + R(38, 86, 246, 136, "#2b6349", 'rx="8"') + C(161, 154, 37, "#ffd84a") + P("M149 134L183 154L149 174Z", "#173a2b") + G("rotate(-9 26 70)", R(26, 34, 270, 34, "#12301e", 'rx="6"') + rep(6, i => P(`M${34 + i * 45} 68L${54 + i * 45} 34H${78 + i * 45}L${58 + i * 45} 68Z`, "#fbf6e6"))) + C(40, 70, 7, "#c9713c")],
    mistakes: [340, 250, () => paper(150, 126, -5, [0, 1, 2].map(i => (i === 1 ? S(`M-58 ${-58 + i * 54}l18 18m0 -18l-18 18`, "#c9503c", 7) : S(`M-60 ${-48 + i * 54}l9 10l16 -20`, "#1e8a4f", 7)) + rows(-22, -56 + i * 54, i === 1 ? [70, 46] : [82, 60], "#8b93a0", 16)).join(""), 166, 214) + pencil(168, 232, -20, .9)],
    more: [372, 250, () => spines(18, 230, [[38, 190, "#1e8a4f"], [28, 160, "#f0b64e"], [44, 208, "#3b82c4"], [26, 172, "#f1e3c2"], [34, 198, "#c9713c"], [46, 178, "#2b5f45"], [30, 206, "#8b62c0"], [34, 164, "#d98264"]]) + G("translate(312 230) rotate(9)", R(-2, -190, 34, 190, "#2f7f6d", 'rx="2"') + R(22, -190, 10, 190, "#1f5b4e") + R(-2, -168, 34, 6, "#f0c069")) + S("M8 232H364", "#a9713c", 8)],
  };
  // cls "qa" makes it a header card's picture (../subjects/format.css); a book cover or a row of them does the same job (look.js)
  const thing = (id, cls = "qa") => { const [w, h, f] = THING[id] || THING.more; return svg(w, h, f(), cls, "xMidYMid meet"); };

  const cover = (id, cls = "") => svg(300, 420, COVER[id]("la" + ++uid), "la-cover " + cls);
  // the part of the wide scene with its subject, for the picture side of a page's header band
  const scene = (id, cls = "") => svg(1200, 480, SCENE[id]("la" + ++uid), "la-scene " + cls, "xMidYMax slice").replace('viewBox="0 0 1200 480"', 'viewBox="440 60 760 420"');
  return { cover, thing, scene, scenes: Object.keys(SCENE), things: Object.keys(THING), kit: { N, P, S, C, E, R, G, rep, grad, stars, puff, leaf, guava, monkey, sampath, guavaTree, cot, flower, trunk, bottom, cob, fire, smoke, boy, grass, svg, houses, quill, rnd }, get uid() { return ++uid; } };
})();
window.LitArt = LitArt;

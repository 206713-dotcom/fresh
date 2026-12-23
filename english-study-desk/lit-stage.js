/* The opening picture of the Literature Desk (../subjects/wow.css): a library at night and one great open book, out of which the
   set texts stand up as a paper theatre: the boy at his fire in "Before the Sun", the guava orchard of Hullabaloo, and Bottom under
   the moon. The page turns by itself, or when the student taps the book or drags across it; pointing at Poems, Novel or Play turns to it.
   LitStage.html() is the picture's empty frame, LitStage.mount(root) draws it. The figures are look-art.js's (LitArt.kit).
   Two arrangements: wide (anchored to the right, 900 high) and upright (780 wide, anchored to the bottom, 1500). */
const LitStage = (() => {
  const { P, S, C, E, R, G, N, rep, rnd, puff, leaf, guava, guavaTree, cot, flower, trunk, bottom, cob, fire, boy, grass, houses } = LitArt.kit;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches, u = id => `url(#lt-${id}${sfx})`; let sfx = "", rooms = 0;
  const LG = (id, a, ...st) => { const [x1, y1, x2, y2] = a.split(" "); return `<linearGradient id="lt-${id}${sfx}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([o, c, k]) => `<stop offset="${o}" stop-color="${c}"${k == null ? "" : ` stop-opacity="${k}"`}/>`).join("")}</linearGradient>`; };
  const RG = (id, ...st) => `<radialGradient id="lt-${id}${sfx}">${st.map(([o, c, k]) => `<stop offset="${o}" stop-color="${c}"${k == null ? "" : ` stop-opacity="${k}"`}/>`).join("")}</radialGradient>`;
  const ARCH = "M-390 0V-400A390 250 0 0 1 390 -400V0Z", EDGE = "#fff6e0";
  const defs = () => `<defs><clipPath id="lt-ground"><path d="M-420 -720H420V-4H-420Z"/></clipPath><clipPath id="lt-arch"><path d="M-380 0V-400A380 240 0 0 1 380 -400V0Z"/></clipPath>
    ${LG("wall", "0 0 0 1", [0, "#06180f"], [.6, "#0d2e20"], [1, "#0a2418"])}${LG("dim", "0 0 1 0", [0, "#04140c", .9], [.34, "#04140c", .74], [.62, "#04140c", .2], [1, "#04140c", .34])}${LG("table", "0 0 0 1", [0, "#6b3b22"], [.25, "#4a2614"], [1, "#22100a"])}
    ${LG("pageL", "1 0 0 0", [0, "#c9ad78"], [.1, "#f1dfb6"], [.5, "#fff5da"], [1, "#efdcb2"])}${LG("pageR", "0 0 1 0", [0, "#c9ad78"], [.1, "#f1dfb6"], [.5, "#fff5da"], [1, "#e3cc9c"])}${LG("brass", "0 0 0 1", [0, "#ffe39a"], [.5, "#dda83e"], [1, "#8a5a1a"])}${LG("wax", "0 0 1 0", [0, "#fffaf0"], [.6, "#f1dfc0"], [1, "#b99f78"])}
    ${LG("dawn", "0 0 0 1", [0, "#0f5a59"], [.4, "#3f9a7c"], [.7, "#c9e29b"], [1, "#fff0a8"])}${LG("noon", "0 0 0 1", [0, "#17608f"], [.4, "#5fa9b8"], [.68, "#ffd58a"], [1, "#ff9d58"])}${LG("night", "0 0 0 1", [0, "#0b1c44"], [.5, "#1d4a72"], [1, "#3f8c8d"])}
    ${LG("velvet", "0 0 0 1", [0, "#c5402e"], [1, "#7f1f17"])}${RG("glow", [0, "#ffe2a0", .62], [.4, "#f0b860", .26], [1, "#f0b860", 0])}${RG("halo", [0, "#fff4c4", .95], [.5, "#ffe08a", .34], [1, "#ffe08a", 0])}${RG("moon", [0, "#fff8da"], [.8, "#f8ecc0"], [1, "#eadba0"])}${RG("lamp", [0, "#fff3bf"], [.6, "#ffd470"], [1, "#f0a63a"])}
  </defs>`;

  /* ---- paper: a cut-out with a pale edge and its shadow behind ---- */
  const cut = (d, f, x = "") => P(d, "#04120b", 'opacity=".28" transform="translate(9 7)"') + P(d, f, `stroke="${EDGE}" stroke-width="5" stroke-linejoin="round" paint-order="stroke" ${x}`);
  const card = (sky, body) => P(ARCH, "#04120b", 'opacity=".4" transform="translate(14 8)"') + P(ARCH, EDGE) + `<g clip-path="url(#lt-arch)">${R(-400, -680, 800, 700, sky)}${body}</g>`;
  const cloud = (x, y, k, f, o = 1) => `<g class="lt-drift" style="--t:${26 + Math.abs(x) % 17}s">${G(`translate(${x} ${y}) scale(${k})`, P("M0 0C-8 -22 22 -34 38 -22C48 -50 92 -50 100 -24C120 -38 148 -22 142 -2C166 -6 172 12 162 16H-16C-26 10 -16 -2 0 0Z", f, `opacity="${o}"`))}</g>`;
  const birds = (x, y, k, c) => `<g class="lt-drift" style="--t:19s">${G(`translate(${x} ${y}) scale(${k})`, S("M0 0q11 -12 21 0q11 -12 21 0M62 -22q8 -9 15 0q8 -9 15 0M90 16q7 -8 13 0q7 -8 13 0", c, 3.4))}</g>`;
  const rays = (cy, r1, r2, c, o) => `<g class="lt-turn" style="transform-origin:0px ${cy}px">${rep(24, i => { const a = i / 24 * 6.2832, b = a + .13, f = (q, r) => `${N(Math.cos(q) * r)} ${N(cy + Math.sin(q) * r)}`; return P(`M${f(a, r1)}L${f(a - .01, r2)}L${f(b + .01, r2)}L${f(b, r1)}Z`, c, `opacity="${o}"`); })}</g>`;
  const pop = (depth, delay, s) => `<g data-depth="${depth}"><g class="lt-pop" style="--d:${delay}s">${s}</g></g>`;
  const SCENES = [
    { k: "poems", page: "Before the Sun", text: "Songs of Ourselves", make: () =>
      pop(.6, 0, card(u("dawn"), rays(-250, 190, 700, "#fff3b0", .3) + C(0, -250, 250, u("halo")) + C(0, -250, 158, "#ffc93f") + C(0, -250, 142, "#ffd95e") + C(-20, -268, 100, "#ffe68a", 'opacity=".6"') + cloud(-330, -470, 1.05, "#d7efc4", .8) + cloud(170, -520, .9, "#d7efc4", .65) + birds(-180, -430, 1.15, "#0f4a40") + P("M-400 -120C-320 -230 -240 -210 -150 -140C-60 -200 40 -220 130 -150C220 -230 320 -190 400 -240V20H-400Z", "#5aa873") + P("M-400 -70C-280 -150 -160 -120 -40 -80C100 -140 240 -130 400 -90V20H-400Z", "#33865c"))) +
      pop(1.1, .1, cut("M-400 0V-88C-330 -140 -230 -122 -130 -78C-20 -50 60 -60 150 -88C250 -128 330 -110 400 -72V0Z", "#1f6b4b") + G("translate(296 -92)", cut("M-8 8C-4 -50 -8 -90 -22 -128L-10 -132C0 -108 4 -92 6 -76C14 -100 26 -116 44 -130L52 -122C30 -98 18 -60 16 8Z", "#5a3526") + cut("M-96 -128C-92 -176 -40 -196 8 -190C66 -196 112 -168 106 -128C70 -112 -60 -112 -96 -128Z", "#1b5a3e") + P("M-72 -140C-60 -168 -20 -180 14 -176C50 -178 76 -164 80 -146C40 -156 -40 -154 -72 -140Z", "#3f9560"))) +
      pop(1.7, .2, `<g class="lt-smoke">${G("translate(-182 -92) scale(1.7)", P("M-2 0C-22 -34 24 -58 2 -96C-18 -130 28 -156 12 -196C6 -214 18 -230 34 -240C22 -224 26 -210 30 -196C44 -152 6 -130 20 -98C38 -56 -6 -36 5 0Z", "#f4fbe6", 'opacity=".6"'))}</g>` + E(-186, -26, 110, 26, "#ffdf7a", 'opacity=".35" class="lt-flick"') + `<g class="lt-fire">${G("translate(-186 -36) scale(2.5)", fire(0, 0, 1))}</g>` + G("translate(-128 -40)", cob(0, 0, 1.35, 52)) + boy(120, -62, 2.52)) +
      pop(2.6, .3, cut("M-420 26V-22C-300 -48 -120 -14 20 -22C160 -34 300 -54 420 -24V26Z", "#0f4a35") + G("translate(-410 0)", grass(820, -10, 74, 5, "#0f4a35", 50) + grass(820, 24, 60, 9, "#2f9160", 44)) + [[-330, -34, 15, "#fff6ea"], [-286, -14, 11, "#f2a9bd"], [306, -34, 15, "#f2a9bd"], [342, -12, 12, "#fff6ea"], [262, -8, 10, "#ffd968"], [-60, -2, 10, "#fff6ea"]].map(f => flower(...f)).join("")) },
    { k: "novel", page: "Hullabaloo in the Guava Orchard", text: "Kiran Desai", make: () =>
      pop(.6, 0, card(u("noon"), C(250, -250, 150, u("halo")) + C(250, -250, 56, "#fff0ae") + cloud(-350, -440, 1.1, "#fff3dc", .85) + cloud(196, -470, .95, "#fff3dc", .8) + cloud(-120, -600, .7, "#fff3dc", .6) + birds(250, -380, 1, "#3a2c4a") + P("M-400 -170C-300 -260 -200 -230 -110 -190C20 -260 160 -190 240 -170C310 -200 360 -210 400 -200V20H-400Z", "#a98aa8"))) +
      pop(1, .1, cut("M-400 0V-112C-200 -132 200 -132 400 -112V0Z", "#c98a56") + G("translate(-392 -92) scale(1.25)", `<svg width="627" height="200" y="-110" viewBox="0 -110 627 200">${houses(627, 0, 23, [["#f0a866", "#cf7a42"], ["#f8d197", "#dba45f"], ["#e58c6c", "#b45b45"], ["#8fb8b2", "#64908b"]], "#ffe9a0")}</svg>`)) +
      pop(1.6, .2, cut("M-410 10V-52C-260 -92 -60 -74 60 -66C200 -74 300 -84 410 -50V10Z", "#2f7a46") + G("translate(0 -26)", `<g class="lt-sway">${guavaTree(0, 0, 1.76)}</g>`)) +
      pop(2.6, .3, cut("M-420 26V-12C-280 -40 -100 -10 40 -18C180 -28 320 -40 420 -16V26Z", "#1c5a35") + cot(214, -4, 1.5) + G("translate(-250 -18)", guava(0, 0, 15) + guava(34, 8, 15, 1) + guava(70, 4, 13)) + G("translate(-410 0)", grass(820, 24, 78, 31, "#4a9a4e", 38)) + [[-352, -8, 12, "#ffd968"], [-150, 4, 10, "#fff6ea"], [370, -6, 13, "#f2a9bd"]].map(f => flower(...f)).join("")) },
    { k: "play", page: "A Midsummer Night’s Dream", text: "William Shakespeare", make: () =>
      pop(.6, 0, card(u("night"), LitArt.kit.stars(110, 800, 440, 77, "#fff7da", -400).replace(/cy="/g, 'cy="-') + C(10, -350, 300, u("halo"), 'opacity=".55"') + C(10, -350, 196, u("moon")) + C(-70, -420, 26, "#e6d6a2") + C(-108, -330, 16, "#e6d6a2") + C(96, -450, 18, "#e6d6a2") + C(130, -330, 34, "#e6d6a2") + cloud(-370, -300, 1, "#7fb2bd", .5) + cloud(220, -240, .9, "#7fb2bd", .5))) +
      pop(1.1, .1, G("translate(0 0)", [[-352, 46, 3], [-262, 34, 11], [226, 38, 8], [312, 48, 5]].map(([x, w, s]) => G(`translate(${x} -560)`, trunk(0, w, 560, "#174a55", "#0e333d", s))).join("")) + cut("M-400 0V-70C-280 -130 -160 -110 -40 -70C100 -120 260 -120 400 -66V0Z", "#154848") + puff(-270, -520, 120, 74, 13, "#123f45", 5) + puff(270, -530, 120, 76, 13, "#123f45", 9) + puff(-256, -548, 80, 36, 10, "#1f5f5d", 15) + puff(260, -556, 80, 36, 10, "#1f5f5d", 19)) +
      pop(1.8, .2, `<g clip-path="url(#lt-ground)">${bottom(30, -58, 1.86)}</g>`) + pop(2.2, .3, cut("M-420 26V-20C-300 -56 -140 -26 0 -34C160 -44 300 -56 420 -22V26Z", "#0d3a37") + G("translate(-410 0)", grass(820, -14, 66, 12, "#0d3a37", 54) + grass(820, 24, 66, 18, "#24735c", 46)) + [[-214, -34, 16, "#c9b4f2"], [-176, -10, 12, "#f7dbe4"], [226, -30, 16, "#f7dbe4"], [262, -8, 13, "#c9b4f2"], [184, -4, 11, "#fff6ea"], [-120, 2, 10, "#fff6ea"]].map(f => flower(...f)).join("")) +
      pop(2.8, .4, [1, -1].map(k => G(`scale(${k} 1)`, `<g class="lt-drape">${cut("M412 14V-640H214C232 -470 262 -372 336 -322C322 -200 314 -90 322 14Z", u("velvet")) + [[250, .5], [300, .42], [348, .36], [388, .3]].map(([x, o]) => S(`M${x} -630C${x + 6} -480 ${x * .6 + 150} -380 ${x * .3 + 262} -334`, "#5e120d", 8, `opacity="${o}"`)).join("") + S("M350 -300C340 -200 338 -100 342 6M380 -300C374 -200 372 -100 376 6", "#5e120d", 8, 'opacity=".38"') + P("M322 -346Q370 -318 414 -330V-296Q366 -286 318 -314Z", "#f0c25a") + P("M320 -326Q368 -300 414 -310V-296Q366 -286 318 -314Z", "#a86f22")}</g>`)).join("") + cut(`M-420 -668H420V-600${rep(7, i => `Q${360 - i * 120} -520 ${300 - i * 120} -600`)}Z`, u("velvet")) + S(`M420 -600${rep(7, i => `Q${360 - i * 120} -520 ${300 - i * 120} -600`)}`, "#f0c25a", 9)) + pop(3.2, .5, fairies()) },
  ];
  function fairies() { const r = rnd(41); return rep(9, i => { const x = -300 + i * 72 + r() * 30, y = -150 - r() * 330; return `<g class="lt-fairy" style="--t:${N(5 + r() * 5)}s;animation-delay:-${N(r() * 8)}s">${C(x, y, 17, u("halo")) + E(x - 7, y - 5, 7, 3.400, "#fff", `opacity=".85" transform="rotate(35 ${N(x - 7)} ${N(y - 5)})"`) + E(x + 7, y - 5, 7, 3.400, "#fff", `opacity=".85" transform="rotate(-35 ${N(x + 7)} ${N(y - 5)})"`) + C(x, y, 4, "#fff7c8")}</g>`; }); }

  /* ---- the book: 0,0 is the fold where the pictures stand; 520 to each side ---- */
  const L = "M0 -40C-90 -78 -300 -84 -480 -46L-530 72C-330 30 -100 40 0 84Z", Rr = "M0 -40C90 -78 300 -84 480 -46L530 72C330 30 100 40 0 84Z";
  const words = (k) => rep(4, i => S(`M${k * (150 + i * 9)} ${-46 + i * 13}Q${k * 300} ${-60 + i * 15} ${k * (440 + i * 9)} ${-28 + i * 16}`, "#a98f63", 3.200, 'opacity=".55"'));
  const book = `${E(0, 108, 600, 38, "#0c0503", 'opacity=".6"')}${P("M0 104C-100 64 -330 54 -556 98L-500 -40H500L556 98C330 54 100 64 0 104Z", "#6d1f22")}${P("M0 118C-100 78 -330 68 -556 112L-556 98C-330 54 -100 64 0 104C100 64 330 54 556 98V112C330 68 100 78 0 118Z", "#3f0f12")}
    ${[14, 9, 4].map((d, i) => P(`M0 ${84 + d}C-100 ${40 + d} -330 ${30 + d} ${-530 - d * .7} ${72 + d}V${66 + d}L0 ${60}L${530 + d * .7} ${66 + d}V${72 + d}C330 ${30 + d} 100 ${40 + d} 0 ${84 + d}Z`, ["#b7975f", "#e6d0a0", "#cbb07c"][i])).join("")}
    ${P(L, u("pageL"))}${P(Rr, u("pageR"))}${words(-1)}${words(1)}`;
  const front = `<g class="lt-title"><text class="lt-name"></text><text class="lt-by"></text></g><g class="lt-flip"><g class="lt-leaf">${P(Rr, u("pageR"))}${words(1)}</g></g><g class="lt-corner">${P("M530 72L446 58C462 46 480 40 502 38Z", "#fffaf0") + P("M530 72L446 58C470 62 500 66 530 72Z", "#8d7446", 'opacity=".5"') + S("M446 58C462 46 480 40 502 38", "#c9ad78", 2)}</g>`;

  /* ---- the library ---- */
  function shelves(x0, x1, y0, y1, seed) {   // rows of books between pillars, an arch over each bay
    const r = rnd(seed), CS = ["#1d5a41", "#7a2f2c", "#8a6428", "#27506b", "#5a3a63", "#2f7257", "#93502c", "#3a4a56", "#a57f3c"], bay = 330, row = 118; let o = "";
    for (let x = x1; x > x0 - bay; x -= bay) {
      o += R(x - bay, y0, bay, y1 - y0, "#07190f");
      for (let y = y1 - 26; y > y0 + 40; y -= row) {
        o += R(x - bay, y, bay, 13, "#4a2b18") + R(x - bay, y, bay, 3, "#8a5a34"); let q = x - bay + 30;
        while (q < x - 34) { const w = 13 + r() * 19, h = 60 + r() * 36, c = CS[Math.floor(r() * CS.length)], t = r() > .9 ? 9 : 0; o += G(t ? `rotate(${t} ${N(q)} ${y})` : "", R(q, y - h, w, h, c) + R(q + w * .7, y - h, w * .3, h, "#000", 'opacity=".25"') + R(q, y - h + 12, w, 4, "#e6c37a", 'opacity=".7"') + (r() > .5 ? R(q, y - 20, w, 4, "#e6c37a", 'opacity=".7"') : "")); q += w + (t ? 14 : 1.5); if (r() > .93) q += 22; }
      }
      o += P(`M${x - bay} ${y0 - 30}V${y0 + 150}Q${x - bay + 20} ${y0 + 22} ${x - bay / 2} ${y0 + 14}Q${x - 20} ${y0 + 22} ${x} ${y0 + 150}V${y0 - 30}Z`, "#3a2113") + S(`M${x - bay + 14} ${y0 + 150}Q${x - bay + 32} ${y0 + 34} ${x - bay / 2} ${y0 + 27}Q${x - 32} ${y0 + 34} ${x - 14} ${y0 + 150}`, "#c08a3e", 3.500, 'opacity=".75"');
      o += R(x - 19, y0 - 30, 38, y1 - y0 + 30, "#4a2b18") + R(x - 19, y0 - 30, 8, y1 - y0 + 30, "#6d4326") + R(x - 4, y0 + 160, 4, y1 - y0 - 200, "#2b170c") + R(x - 25, y0 + 132, 50, 14, "#6d4326", 'rx="3"');
    }
    return o;
  }
  const lantern = (x, y, s, d) => `<g class="lt-swing" style="transform-origin:${x}px -40px;animation-delay:-${d}s">${S(`M${x} -40V${y}`, "#8a5a1a", 3) + G(`translate(${x} ${y}) scale(${s})`, C(0, 52, 150, u("glow")) + P("M-26 16Q0 -18 26 16Z", u("brass")) + S("M0 -8V0", "#dda83e", 5) + P("M-24 18H24L32 84H-32Z", u("lamp")) + S("M-24 18L-32 84M24 18L32 84M0 18V84M-29 52H29", "#7a4d14", 4) + P("M-36 84H36L28 96H-28Z", u("brass")))}</g>`;
  const candle = (x, y, s) => G(`translate(${x} ${y}) scale(${s})`, C(0, -168, 190, u("glow")) + E(8, 6, 66, 12, "#0c0503", 'opacity=".55"') + P("M-56 -4Q0 -22 56 -4Q52 14 0 14Q-52 14 -56 -4Z", u("brass")) + R(-20, -30, 40, 26, u("brass"), 'rx="5"') + P("M-16 -26V-128Q-8 -138 4 -132Q14 -130 16 -122V-26Z", u("wax")) + P("M-16 -100Q-24 -84 -18 -66Q-12 -76 -12 -98Z", "#fffaf0") + E(0, -128, 15, 5, "#fff2d2") + S("M0 -128V-140", "#3a2418", 3) + `<g class="lt-flame">${P("M0 -138C-14 -152 -8 -168 1 -188C10 -170 15 -152 0 -138Z", "#ffb13d") + P("M0 -139C-7 -148 -4 -158 1 -170C6 -158 8 -148 0 -139Z", "#fff6cf")}</g>`);
  const pile = (x, y, s) => G(`translate(${x} ${y}) scale(${s})`, E(0, 6, 150, 15, "#0c0503", 'opacity=".5"') + [[-120, 236, 36, "#7a2f2c", "#4d1a19"], [-104, 208, 30, "#1f6b4b", "#123f2c"], [-114, 222, 34, "#27506b", "#163246"]].reduce(([o, b], [a, w, h, c, d]) => [o + R(a, b - h, w, h, d, 'rx="5"') + R(a, b - h, w, h - 7, c, 'rx="5"') + R(a + 22, b - h, 8, h, "#e6c37a") + R(a + w - 34, b - h, 8, h, "#e6c37a") + S(`M${a + 50} ${b - h / 2 - 2}H${a + 50 + w * .4}`, "#e6c37a", 4), b - h], ["", 0])[0]);
  const plane = (x, y, s, t, d) => `<g class="lt-fly" style="--t:${t}s;animation-delay:-${d}s">${G(`translate(${x} ${y}) scale(${s})`, `<g class="lt-flap">${P("M0 0L-34 -30L-8 -4Z", "#fffaf0") + P("M0 0L22 -36L10 -2Z", "#e8d5ab")}</g>` + P("M-26 6L10 -2L34 -12L24 2L0 12Z", "#fff3d6") + P("M-26 6L-46 -4L-20 2Z", "#d8c092") + P("M0 12L10 -2L24 2Z", "#cdb684"))}</g>`;
  const at = (x, y, s) => `<g data-depth="1.4">${G(`translate(${x} ${y}) scale(${s})`, book)}</g>${G(`translate(${x} ${y}) scale(${s})`, `<g transform="translate(0 -36)" class="lt-scenes"></g><g data-depth="1.4">${front}</g>`)}`;
  function wide(W) {
    const X = 1600 - W;
    return `<g data-depth=".4">${R(X - 60, -40, W + 120, 800, u("wall"))}${shelves(X - 40, 1690, -20, 740, 7)}</g>${R(X - 60, -40, W + 120, 860, u("dim"))}${C(1090, 470, 720, u("glow"))}
      <g data-depth=".8">${lantern(1540, 150, 1, 0)}${lantern(664, 70, .8, 2)}</g>
      <g data-depth="1.2">${R(X - 60, 712, W + 120, 230, u("table"))}${R(X - 60, 709, W + 120, 6, "#b87a48")}${E(1080, 800, 760, 120, u("glow"))}${pile(232, 800, .92)}${candle(420, 790, .95)}</g>
      ${at(1058, 778, .945)}${plane(900, 150, .9, 23, 3)}${plane(1420, 120, .8, 29, 14)}${plane(820, 90, .7, 26, 20)}`;
  }
  function tall(H) {
    const T = 1500 - H;
    return `<g data-depth=".4">${R(-90, T - 40, 960, H + 60, u("wall"))}${G(`translate(0 ${T})`, shelves(-90, 890, -10, 1330 - T, 7))}</g>${R(-90, T - 40, 960, H + 60, "#04140c", 'opacity=".72"')}${C(390, 1120, 560, u("glow"))}
      <g data-depth="1.2">${R(-90, 1290, 960, 260, u("table"))}${R(-90, 1287, 960, 6, "#b87a48")}${E(390, 1370, 520, 100, u("glow"))}</g>${at(390, 1352, .7)}${plane(640, T + 120, .8, 23, 3)}${plane(120, 1010, .7, 27, 12)}`;
  }

  /* ---- the same library on the other pages: behind a page's header, and what stands at the end of a shelf ---- */
  const own = (box, fit, cls, body) => { sfx = "-" + ++rooms; const o = `<svg class="${cls}" viewBox="${box}" preserveAspectRatio="${fit}" aria-hidden="true" focusable="false"><defs>${LG("brass", "0 0 0 1", [0, "#ffe39a"], [.5, "#dda83e"], [1, "#8a5a1a"])}${LG("wax", "0 0 1 0", [0, "#fffaf0"], [.6, "#f1dfc0"], [1, "#b99f78"])}${RG("glow", [0, "#ffe2a0", .62], [.4, "#f0b860", .26], [1, "#f0b860", 0])}${RG("lamp", [0, "#fff3bf"], [.6, "#ffd470"], [1, "#f0a63a"])}</defs>${body()}</svg>`; sfx = ""; return o; };
  const room = seed => own("0 0 1300 330", "xMaxYMax slice", "lt-room", () => shelves(-300, 1330, -70, 372, seed) + C(1010, 150, 330, u("glow")) + lantern(1238, 34, .82, 0));
  const spine = (x, w, h, c, k = 0) => R(x, 300 - h, w, h, c, 'rx="2"') + R(x + w * .72, 300 - h, w * .28, h, "#000", 'opacity=".22"') + R(x, 300 - h, 3, h, "#fff", 'opacity=".2"') + R(x, 300 - h + 20, w, 5, "#ecca82") + R(x, 270, w, 5, "#ecca82") + (k ? R(x + w * .3, 300 - h + 42, w * .3, h * .36, "#ecca82", 'opacity=".6"') : C(x + w * .45, 300 - h * .55, w * .2, "#ecca82", 'opacity=".7"'));
  const row = (x, seed, n) => { const r = rnd(seed), cs = ["#2f7f5c", "#a5483a", "#c89034", "#37719a", "#7a5490", "#3d8f86", "#b8663a", "#4a5b72"]; let o = ""; for (let i = 0; i < n; i++) { const w = 24 + r() * 20; o += spine(x, w, 150 + r() * 80, cs[Math.floor(r() * cs.length)], i % 2); x += w + 2; } return o; };
  const DECO = [() => row(20, 5, 5) + candle(262, 288, 1.04) + pile(440, 292, .86) + G("translate(0 0)", lantern(560, 40, .8, 1)), () => pile(150, 292, .9) + candle(330, 288, .8) + row(420, 19, 5), () => row(16, 31, 4) + lantern(268, 60, .9, 2) + pile(270, 292, .72) + row(420, 47, 5)];
  const deco = (i = 0) => own("0 0 620 300", "xMinYMax meet", "lt-deco", DECO[i % DECO.length]);

  /* ---- turning ---- */
  let root = null, svg, now = 0, busy = false, timer = 0, away = false, hands = 0;
  const box = () => svg.querySelector(".lt-scenes");
  function title(i) { const a = svg.querySelector(".lt-name"), b = svg.querySelector(".lt-by"); a.textContent = SCENES[i].page; b.textContent = SCENES[i].text; }
  function show(i, up) { box().innerHTML = `<g class="lt-scene${up ? " is-set" : ""}">${SCENES[i].make()}</g>`; title(i); if (window.WOW) WOW.find(); if (!up) requestAnimationFrame(() => requestAnimationFrame(() => box().firstChild?.classList.add("is-up"))); }
  function turn(to, back) {
    if (busy || !svg || to === now) return; if (still) { now = to; show(now, true); return; }
    busy = true; clearTimeout(timer); const sc = box().firstChild; sc.classList.remove("is-set"); sc.classList.add("is-up"); void sc.getBoundingClientRect(); sc.classList.add("is-down"); svg.querySelector(".lt-title").classList.add("is-off");
    const f = svg.querySelector(".lt-flip"); setTimeout(() => f.classList.add(back ? "is-back" : "is-on"), 360);
    setTimeout(() => { now = to; show(now); svg.querySelector(".lt-title").classList.remove("is-off"); }, 860); setTimeout(() => { f.classList.remove("is-on", "is-back"); busy = false; wait(); }, 1500);
  }
  const next = () => turn((now + 1) % SCENES.length), prev = () => turn((now + SCENES.length - 1) % SCENES.length, true);
  function wait() { clearTimeout(timer); if (still) return; timer = setTimeout(() => { if (!root?.isConnected) return; if (away || document.hidden) wait(); else next(); }, hands-- > 0 ? 22000 : 11000); }
  function build() {
    const b = root.getBoundingClientRect(); if (!b.width) return; const k = b.width / b.height, up = b.width < 861 && k < 1.1 || b.width < 621, key = `${up}${Math.round(k * 40)}`;
    if (root.dataset.at === key) return; root.dataset.at = key; const W = up ? (k > .65 ? 900 : 780) : 900 * k, H = up ? W / k : 900;
    root.innerHTML = `<svg class="lt" viewBox="${N(up ? (780 - W) / 2 : 1600 - W)} ${N(up ? 1500 - H : 0)} ${N(W)} ${N(H)}" preserveAspectRatio="xMidYMax slice">${defs()}${up ? tall(H) : wide(W)}</svg>`; svg = root.firstChild; busy = false; show(now, true); wait();
  }
  function mount(host) {
    root = host.querySelector("#lit-stage"); if (!root) return; now = 0; build(); if (window.WOW) WOW.find(); let x = null;
    const w = root.closest(".wow"), hit = e => { const r = root.getBoundingClientRect(); return e.target.closest(".wow-scene") && (root.dataset.at.startsWith("true") ? e.clientY > r.top + r.height * .45 : e.clientX > r.left + r.width * .4 || e.clientY > r.top + r.height * .75); };
    w.addEventListener("pointerdown", e => { x = hit(e) ? e.clientX : null; });
    w.addEventListener("pointerup", e => { if (x === null) return; const d = e.clientX - x; x = null; hands = 1; if (d > 40) prev(); else next(); });
    w.addEventListener("pointercancel", e => { if (x !== null && Math.abs(e.clientX - x) > 40) { hands = 1; if (e.clientX > x) prev(); else next(); } x = null; });
    w.querySelectorAll("[data-scene]").forEach(a => a.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { hands = 1; turn(+a.dataset.scene); } }));
  }
  addEventListener("resize", () => { if (root?.isConnected) build(); });
  addEventListener("DOMContentLoaded", () => window.WOW && WOW.on(on => { away = !on; }));
  return { room, deco, html: () => '<div class="wow-scene" id="lit-stage" aria-hidden="true"></div>', mount };
})();
window.LitStage = LitStage;

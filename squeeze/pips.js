// Fresh Squeeze: the Pips, twenty fruits with faces, drawn in code. pip(id, mood) gives an SVG; moods: '' happy, 'sad', 'wow', 'zz' (away).
// The first eight are open to everyone; finishing a game opens the next one. Names for players are made here too.
(function (root) {
  const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`, C = (x, y, r, f, z = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${z}/>`, E = (x, y, a, b, f, z = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${z}/>`;
  const L = (d, c, w = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const leaf = (x, y, r = 0, s = 1, c = '#3f8f4f') => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${P('M0 0C4-14 18-18 28-14C24-2 12 4 0 0Z', c)}${L('M3-2C10-6 16-9 23-12', '#ffffff55', 1.6)}</g>`;
  const stem = (x = 50, y = 22) => L(`M${x} ${y}C${x} ${y - 6} ${x + 2} ${y - 10} ${x + 5} ${y - 14}`, '#7a5230', 4);
  const shine = (x = 32, y = 40) => E(x, y, 6, 10, '#ffffff55', `transform="rotate(28 ${x} ${y})"`);
  // name, face height, body
  const F = {
    strawberry: ['Strawberry', 56, P('M50 92C24 80 12 56 18 38C22 26 38 24 50 30C62 24 78 26 82 38C88 56 76 80 50 92Z', '#e5384f') + [[30, 44], [70, 44], [24, 58], [76, 58], [36, 76], [64, 76], [50, 84]].map(([x, y]) => E(x, y, 1.6, 2.6, '#ffe08a')).join('') + P('M50 32L30 24L40 22L38 12L50 20L62 12L60 22L70 24Z', '#3f9b52')],
    orange: ['Orange', 58, C(50, 56, 35, '#f59322') + shine() + [[62, 80], [40, 82], [74, 66]].map(([x, y]) => C(x, y, 1.4, '#d9760b')).join('') + stem(50, 23) + leaf(52, 20, 8)],
    lemon: ['Lemon', 56, P('M8 56C14 52 16 46 22 38C32 22 68 22 78 38C84 46 86 52 92 56C86 60 84 66 78 74C68 90 32 90 22 74C16 66 14 60 8 56Z', '#fbd43c') + shine(30, 44) + leaf(54, 27, -10, .9)],
    blueberry: ['Blueberry', 60, C(50, 56, 34, '#4a63c9') + shine() + P('M50 34L40 27L46 26L44 18L50 23L56 18L54 26L60 27Z', '#2b3f94')],
    watermelon: ['Watermelon', 52, P('M8 36C8 66 28 90 50 90C72 90 92 66 92 36Z', '#2f8f4f') + P('M14 36C14 62 31 83 50 83C69 83 86 62 86 36Z', '#f4fbe3') + P('M18 36C18 60 33 79 50 79C67 79 82 60 82 36Z', '#f2566b') + [[28, 46], [72, 46], [34, 64], [66, 64], [50, 72]].map(([x, y]) => E(x, y, 1.8, 3.2, '#4a1522')).join('')],
    pineapple: ['Pineapple', 62, E(50, 62, 27, 31, '#f7b52c') + L('M27 52L62 90M36 38L74 78M73 52L38 90M64 38L26 78', '#d88d12', 2) + P('M50 36L34 26L42 24L34 10L47 18L50 3L53 18L66 10L58 24L66 26Z', '#3f9b52')],
    kiwi: ['Kiwi', 56, E(50, 56, 37, 33, '#8a6239') + E(50, 56, 32, 28, '#9ccf4b') + E(50, 56, 15, 13, '#eef7d0') + Array.from({ length: 14 }, (_, i) => { const a = i * Math.PI / 7; return E(50 + 22 * Math.cos(a), 56 + 19 * Math.sin(a), 1.7, 1.7, '#2b3a17'); }).join('')],
    mango: ['Mango', 58, P('M30 30C46 14 82 26 86 52C90 78 66 92 44 90C20 88 8 68 16 48C19 40 24 35 30 30Z', '#fdae35') + P('M66 26C84 36 92 62 74 80C84 62 80 40 66 26Z', '#ee5f3d', 'opacity=".75"') + shine(30, 48) + leaf(42, 24, -24)],
    durian: ['Durian', 58, P('M50 14L56 22L64 17L67 27L77 25L77 35L87 37L83 47L92 53L84 60L89 69L79 72L80 82L69 81L65 91L56 85L50 94L44 85L35 91L31 81L20 82L21 72L11 69L16 60L8 53L17 47L13 37L23 35L23 25L33 27L36 17L44 22Z', '#7d9a2c') + E(50, 57, 28, 27, '#a3bf45') + L('M50 18V8', '#6d4a22', 6)],
    mangosteen: ['Mangosteen', 62, C(50, 60, 32, '#6d2553') + shine(32, 50) + P('M50 40C36 42 24 34 26 26C36 22 44 22 50 26C56 22 64 22 74 26C76 34 64 42 50 40Z', '#4f9a55') + L('M50 28V18', '#5d7a35', 6)],
    dragonfruit: ['Dragon fruit', 58, P('M50 12L56 24L70 18L68 32L86 34L78 46L92 56L78 62L84 76L68 76L64 90L50 82L36 90L32 76L16 76L22 62L8 56L22 46L14 34L32 32L30 18L44 24Z', '#5fae55') + E(50, 55, 28, 30, '#ea3f86') + shine(34, 44)],
    grape: ['Grapes', 58, [[34, 36], [50, 34], [66, 36], [26, 52], [74, 52], [34, 70], [66, 70], [50, 84]].map(([x, y]) => C(x, y, 13, '#7a49b8')).join('') + C(50, 56, 22, '#8e5fd0') + stem(50, 22) + leaf(54, 18, 14, .9)],
    cherry: ['Cherry', 64, L('M50 36C50 22 58 12 70 8', '#6d8a35', 4) + C(50, 62, 30, '#c91f3f') + shine(33, 52) + leaf(66, 12, 26, .9)],
    banana: ['Banana', 54, P('M34 12C40 8 48 9 50 14C80 22 92 48 80 72C76 82 66 90 54 92C46 93 44 86 50 82C62 72 62 60 52 54C36 46 28 30 34 12Z', '#fbd43c', 'transform="translate(-8 0)"') + P('M50 14C80 22 92 48 80 72C76 82 66 90 54 92C74 78 80 40 50 14Z', '#e8b51e', 'transform="translate(-8 0)"') + E(48, 56, 25, 25, '#fbd43c') + P('M34 12C40 8 48 9 50 14L38 20Z', '#6d4a22', 'transform="translate(-8 0)"')],
    peach: ['Peach', 60, P('M50 30C34 18 12 34 14 58C16 80 34 90 50 90C66 90 84 80 86 58C88 34 66 18 50 30Z', '#fba27c') + L('M50 30C44 36 43 42 45 46', '#e8795a', 3) + E(28, 68, 9, 6, '#f77f6a', 'opacity=".6"') + E(72, 68, 9, 6, '#f77f6a', 'opacity=".6"') + stem(50, 28) + leaf(52, 24, 6)],
    pear: ['Pear', 64, P('M50 18C62 18 64 32 68 44C72 54 84 60 82 74C80 88 64 92 50 92C36 92 20 88 18 74C16 60 28 54 32 44C36 32 38 18 50 18Z', '#b9cf45') + shine(32, 66) + stem(50, 20) + leaf(52, 16, 10, .85)],
    apple: ['Apple', 60, P('M50 32C38 20 14 26 14 52C14 76 32 94 42 91C47 89 53 89 58 91C68 94 86 76 86 52C86 26 62 20 50 32Z', '#6fb83f') + shine(28, 48) + stem(50, 32) + leaf(53, 24, 4)],
    avocado: ['Avocado', 46, P('M50 10C64 10 68 28 74 42C80 54 86 60 84 72C81 88 64 94 50 94C36 94 19 88 16 72C14 60 20 54 26 42C32 28 36 10 50 10Z', '#3f6b34') + P('M50 17C60 17 63 32 69 46C74 57 79 62 77 72C74 84 62 88 50 88C38 88 26 84 23 72C21 62 26 57 31 46C37 32 40 17 50 17Z', '#dbe88a') + C(50, 76, 11, '#8d5a34')],
    coconut: ['Coconut', 56, C(50, 56, 35, '#74492a') + C(50, 56, 28, '#fffaf0') + L('M18 44L26 47M20 70L28 66M80 42L73 46M82 68L73 65M50 90V84', '#5a3519', 3)],
    goldendurian: ['Golden durian', 58, P('M50 14L56 22L64 17L67 27L77 25L77 35L87 37L83 47L92 53L84 60L89 69L79 72L80 82L69 81L65 91L56 85L50 94L44 85L35 91L31 81L20 82L21 72L11 69L16 60L8 53L17 47L13 37L23 35L23 25L33 27L36 17L44 22Z', '#d99a12') + E(50, 57, 28, 27, '#ffd95a') + P('M36 24L34 10L43 17L50 6L57 17L66 10L64 24Z', '#fff2b8') + shine(34, 46)],
  };
  const IDS = Object.keys(F), OPEN = 8;
  const face = (y, m) => { const ink = '#1d1a2b';
    const eyes = m === 'zz' ? L(`M36 ${y}q4 3 8 0M56 ${y}q4 3 8 0`, ink, 3) : m === 'wow' ? C(40, y - 1, 6, '#fff') + C(60, y - 1, 6, '#fff') + C(40, y - 1, 3.4, ink) + C(60, y - 1, 3.4, ink) : `<g class="pip-eyes">${E(40, y, 3.6, 4.6, ink) + E(60, y, 3.6, 4.6, ink) + C(41.2, y - 1.8, 1.3, '#fff') + C(61.2, y - 1.8, 1.3, '#fff')}</g>`;
    const mouth = m === 'sad' ? L(`M44 ${y + 14}q6-6 12 0`, ink, 3) : m === 'wow' ? E(50, y + 12, 4, 5, ink) : m === 'zz' ? L(`M47 ${y + 11}h6`, ink, 3) : P(`M43 ${y + 7}q7 11 14 0Z`, ink);
    return eyes + mouth; };
  const pip = (id, mood = '') => { const f = F[id] || F.orange; return `<svg class="pip" viewBox="0 0 100 100" aria-hidden="true">${f[2]}${face(f[1], mood)}</svg>`; };
  const ADJ = 'Zesty Brave Sunny Speedy Clever Jolly Mighty Cosmic Fizzy Lucky Sneaky Happy Turbo Dizzy Bouncy Epic Quiet Magic Witty Royal Funky Chill Bold Snappy Super Merry Swift Tiny Giant Golden Sparkly Curious'.split(' ');
  const NOUN = 'Lemon Mango Kiwi Plum Papaya Lychee Guava Melon Peach Berry Cherry Lime Coconut Durian Rambutan Pomelo Fig Olive Apricot Quince Longan Tamarind Pear Banana Starfruit Pumpkin Tomato Raisin Walnut Peanut Radish Noodle'.split(' ');
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const col = id => id === 'cherry' ? '#c91f3f' : (F[id] || F.orange)[2].match(/#[0-9a-f]{6}/)[0];   // its juice
  const api = { pip, col, IDS, OPEN, title: id => (F[id] || F.orange)[0], name: () => pick(ADJ) + ' ' + pick(NOUN), okName: n => { const [a, b, c] = String(n).split(' '); return !c && ADJ.includes(a) && NOUN.includes(b); } };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Pips = api;
})(this);

// PE Training Ground: labelled diagrams for the topic notes, drawn in code (inline SVG, no image files).
// Each figure names its topic and the note heading it sits under. pe.js loads this file only on a Learn tab
// that has a figure. Labels (class "lb") can be hidden for self-testing; a hidden label is revealed by tapping it.
// Colours: PE's own palette; red and blue in the heart and lungs mean oxygenated and deoxygenated blood.

const C = { ink: '#223327', mid: '#455745', faint: '#8a9884', line: '#c4d0b5', moss: '#3f6b45', mossSoft: '#e6eedb', sand: '#96661d', sandSoft: '#f5ead0',
  bone: '#f4eedd', boneEdge: '#8d8166', red: '#b5432d', redSoft: '#f7ddd5', blue: '#3b6ea8', blueSoft: '#dde7f3', muscle: '#c56a55', paper: '#fcfdf7' };

// a label: text at (x, y), optional leader to (px, py); a = text-anchor
function lab(x, y, t, px, py, a = 'start') {
  const w = t.length * 7.6 + 14, rx = a === 'end' ? x - w + 7 : a === 'middle' ? x - w / 2 : x - 7;
  // the leader leaves the side of the label nearest its target
  const [sx, sy] = px < rx + 4 ? [rx + 3, y - 5] : px > rx + w - 4 ? [rx + w - 3, y - 5] : [px, py < y ? y - 16 : y + 6];
  const lead = px == null ? '' : `<path class="ld" d="M${sx} ${sy}L${px} ${py}"/><circle class="ldot" cx="${px}" cy="${py}" r="2.6"/>`;
  return `<g class="lb" tabindex="-1">${lead}<rect class="lbx" x="${rx}" y="${y - 16}" width="${w}" height="22" rx="11"/><text x="${x}" y="${y}" text-anchor="${a}">${t}</text></g>`;
}
// plain text that is not a label to test (titles, axis names)
const txt = (x, y, t, a = 'start', cls = '') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const arrowDefs = (id, col) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${col}"/></marker>`;
const svg = (w, h, body, defs = '') => `<svg viewBox="0 0 ${w} ${h}" role="img" style="--minw:${Math.round(w * .72)}px">${defs ? `<defs>${defs}</defs>` : ''}${body}</svg>`;
// a polyline from points
const poly = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('');

/* ------------------------------------------------------------------ skeleton */
function skeleton() {
  const W = 540, mid = W / 2;
  const limb = (x1, y1, x2, y2, w) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${C.boneEdge}" stroke-width="${w + 3}" stroke-linecap="round"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${C.bone}" stroke-width="${w}" stroke-linecap="round"/>`;
  // the left side of the drawing; the right side is its mirror
  const side = `
    <path d="M${mid - 4} 118Q${mid - 34} 110 ${mid - 62} 126" fill="none" stroke="${C.boneEdge}" stroke-width="5" stroke-linecap="round"/>
    <path d="M${mid - 58} 134L${mid - 30} 140L${mid - 42} 196Z" fill="${C.bone}" stroke="${C.boneEdge}" stroke-width="2"/>
    ${limb(mid - 64, 136, mid - 80, 252, 10)}<circle cx="${mid - 64}" cy="132" r="10" fill="${C.bone}" stroke="${C.boneEdge}" stroke-width="2"/>
    ${limb(mid - 90, 264, mid - 110, 366, 6)}${limb(mid - 74, 264, mid - 94, 370, 6)}
    <path d="M${mid - 116} 374Q${mid - 124} 400 ${mid - 112} 414Q${mid - 98} 422 ${mid - 90} 404Q${mid - 86} 384 ${mid - 92} 372Z" fill="${C.bone}" stroke="${C.boneEdge}" stroke-width="2"/>
    <circle cx="${mid - 33}" cy="334" r="10" fill="${C.bone}" stroke="${C.boneEdge}" stroke-width="2"/>${limb(mid - 33, 342, mid - 24, 466, 11)}
    ${limb(mid - 24, 492, mid - 22, 598, 9)}${limb(mid - 38, 494, mid - 35, 596, 5)}
    <ellipse cx="${mid - 23}" cy="478" rx="9" ry="11" fill="#fff8e6" stroke="${C.boneEdge}" stroke-width="2"/>
    <ellipse cx="${mid - 27}" cy="610" rx="12" ry="7" fill="${C.bone}" stroke="${C.boneEdge}" stroke-width="2"/>
    <path d="M${mid - 38} 616L${mid - 50} 640L${mid - 6} 640L${mid - 14} 616Z" fill="${C.bone}" stroke="${C.boneEdge}" stroke-width="2"/>`;
  let ribs = '';
  for (let i = 0; i < 7; i++) { const y = 132 + i * 15, w = 44 + Math.min(i, 3) * 6 - Math.max(0, i - 4) * 3;
    ribs += `<path d="M${mid - 7} ${y}Q${mid - w} ${y - 10} ${mid - w + 4} ${y + 22}M${mid + 7} ${y}Q${mid + w} ${y - 10} ${mid + w - 4} ${y + 22}" fill="none" stroke="${C.boneEdge}" stroke-width="4" stroke-linecap="round"/>`; }
  let vert = '';
  for (const y of [94, 105, 116]) vert += `<rect x="${mid - 8}" y="${y}" width="16" height="9" rx="2" fill="${C.bone}" stroke="${C.boneEdge}" stroke-width="1.6"/>`;
  for (let i = 0; i < 5; i++) vert += `<rect x="${mid - 9}" y="${236 + i * 13}" width="18" height="11" rx="2.5" fill="${C.bone}" stroke="${C.boneEdge}" stroke-width="1.6"/>`;
  const body = `<g>${vert}${ribs}
    <rect x="${mid - 7}" y="124" width="14" height="80" rx="6" fill="${C.bone}" stroke="${C.boneEdge}" stroke-width="2"/>
    <ellipse cx="${mid}" cy="52" rx="36" ry="42" fill="${C.bone}" stroke="${C.boneEdge}" stroke-width="2.4"/>
    <path d="M${mid - 20} 84Q${mid} 100 ${mid + 20} 84" fill="none" stroke="${C.boneEdge}" stroke-width="2.4"/>
    <path d="M${mid - 56} 300C${mid - 62} 332 ${mid - 34} 352 ${mid - 10} 350L${mid} 338L${mid + 10} 350C${mid + 34} 352 ${mid + 62} 332 ${mid + 56} 300C${mid + 40} 312 ${mid + 20} 312 ${mid} 318C${mid - 20} 312 ${mid - 40} 312 ${mid - 56} 300Z" fill="${C.bone}" stroke="${C.boneEdge}" stroke-width="2.4"/>
    ${side}<g transform="matrix(-1 0 0 1 ${W} 0)">${side}</g></g>`;
  const L = 165, R = 375;
  const labels = [
    lab(R, 50, 'Cranium', mid + 30, 50), lab(R, 112, 'Vertebrae', mid + 9, 110), lab(R, 156, 'Sternum', mid + 7, 158), lab(R, 196, 'Ribs', mid + 50, 196),
    lab(R, 270, 'Vertebrae', mid + 10, 262), lab(R, 316, 'Pelvis', mid + 52, 314), lab(R, 440, 'Femur', W - (mid - 26), 440), lab(R, 480, 'Patella', W - (mid - 31), 480),
    lab(R, 560, 'Tibia', W - (mid - 23), 560),
    lab(L, 152, 'Scapula', mid - 46, 160, 'end'), lab(L, 200, 'Humerus', mid - 72, 196, 'end'), lab(L, 300, 'Radius', mid - 99, 312, 'end'), lab(L, 344, 'Ulna', mid - 88, 340, 'end'),
    lab(L, 550, 'Fibula', mid - 36, 550, 'end'), lab(L, 612, 'Talus', mid - 38, 610, 'end'),
  ];
  return svg(W, 656, body + labels.join(''));
}

/* ------------------------------------------------------------------ synovial joint */
function synovial() {
  const W = 560, H = 390;
  const body = `
    <path d="M222 118h116a26 26 0 0 1 26 26v92a26 26 0 0 1-26 26H222a26 26 0 0 1-26-26v-92a26 26 0 0 1 26-26z" fill="${C.blueSoft}" stroke="#7b8f6b" stroke-width="7"/>
    <path d="M226 128h108a20 20 0 0 1 20 20v84a20 20 0 0 1-20 20H226a20 20 0 0 1-20-20v-84a20 20 0 0 1 20-20z" fill="none" stroke="${C.muscle}" stroke-width="2.4" stroke-dasharray="7 4"/>
    <path d="M240 0V146Q240 178 280 178Q320 178 320 146V0Z" fill="${C.bone}" stroke="${C.boneEdge}" stroke-width="2.4"/>
    <path d="M240 ${H}V226Q280 200 320 226V${H}Z" fill="${C.bone}" stroke="${C.boneEdge}" stroke-width="2.4"/>
    <path d="M243 150Q246 172 280 173Q314 172 317 150" fill="none" stroke="#a9cbd8" stroke-width="9" stroke-linecap="round"/>
    <path d="M244 224Q280 205 316 224" fill="none" stroke="#a9cbd8" stroke-width="9" stroke-linecap="round"/>
    <path d="M240 92Q128 190 240 292M320 92Q432 190 320 292" fill="none" stroke="#b98d4f" stroke-width="10" stroke-linecap="round"/>
    <ellipse cx="346" cy="80" rx="17" ry="11" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2"/>`;
  const labels = [
    lab(150, 44, 'Bone', 250, 50, 'end'), lab(150, 152, 'Articular cartilage', 262, 168, 'end'), lab(150, 196, 'Synovial fluid', 280, 190, 'end'), lab(150, 262, 'Ligament', 196, 236, 'end'),
    lab(410, 64, 'Bursa', 362, 84), lab(410, 140, 'Synovial membrane', 350, 152), lab(410, 280, 'Joint capsule', 358, 256),
  ];
  return svg(W, H, body + labels.join(''));
}

/* ------------------------------------------------------------------ movements at joints */
function movements() {
  const W = 660, H = 300, A = 'mv-a';
  const seg = (x1, y1, x2, y2, col = C.ink, w = 9) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  const p1 = `${txt(110, 22, 'Elbow (hinge)', 'middle', 'ttl')}
    ${seg(60, 60, 92, 160)}${seg(92, 160, 176, 160, C.faint)}${seg(92, 160, 150, 92)}<circle cx="92" cy="160" r="6" fill="${C.sand}"/>
    <path d="M150 150A58 58 0 0 0 136 116" fill="none" stroke="${C.moss}" stroke-width="2.5" marker-end="url(#${A})"/>
    ${txt(110, 205, 'Flexion: the angle', 'middle')}${txt(110, 224, 'at the joint gets smaller', 'middle')}
    ${txt(110, 254, 'Extension: the angle', 'middle')}${txt(110, 273, 'gets bigger', 'middle')}`;
  const cx = 330;
  const p2 = `${txt(cx, 22, 'Shoulder (ball and socket)', 'middle', 'ttl')}
    <circle cx="${cx}" cy="52" r="15" fill="none" stroke="${C.ink}" stroke-width="3"/>${seg(cx, 68, cx, 140, C.ink, 7)}${seg(cx, 140, cx - 16, 186, C.ink, 7)}${seg(cx, 140, cx + 16, 186, C.ink, 7)}
    ${seg(cx - 4, 78, cx - 26, 134, C.faint, 6)}${seg(cx + 4, 78, cx + 74, 74, C.ink, 6)}${seg(cx - 4, 78, cx - 74, 74, C.ink, 6)}${seg(cx + 4, 78, cx + 26, 134, C.faint, 6)}
    <path d="M${cx} 40V196" stroke="${C.sand}" stroke-width="1.6" stroke-dasharray="5 4"/>
    <path d="M${cx + 30} 126Q${cx + 62} 116 ${cx + 72} 88" fill="none" stroke="${C.moss}" stroke-width="2.5" marker-end="url(#${A})"/>
    <path d="M${cx - 72} 88Q${cx - 62} 116 ${cx - 32} 126" fill="none" stroke="${C.red}" stroke-width="2.5" marker-end="url(#${A})"/>
    ${txt(cx, 215, 'Midline', 'middle', 'sm')}
    ${txt(cx, 240, 'Abduction: away from the midline', 'middle')}${txt(cx, 262, 'Adduction: back towards it', 'middle')}`;
  const ax = 550;
  const p3 = `${txt(ax, 22, 'Ankle (hinge)', 'middle', 'ttl')}
    ${seg(ax - 20, 44, ax - 20, 140)}<circle cx="${ax - 20}" cy="144" r="6" fill="${C.sand}"/>
    ${seg(ax - 20, 146, ax + 34, 186)}${seg(ax - 20, 146, ax + 38, 104, C.faint)}
    <path d="M${ax + 46} 116Q${ax + 64} 150 ${ax + 44} 178" fill="none" stroke="${C.moss}" stroke-width="2.5" marker-end="url(#${A})"/>
    ${txt(ax, 215, 'Plantar flexion: toes point', 'middle')}${txt(ax, 234, 'away from the shin', 'middle')}
    ${txt(ax, 258, 'Dorsiflexion: toes pulled', 'middle')}${txt(ax, 277, 'up towards the shin', 'middle')}`;
  return svg(W, H, `<g class="plain">${p1}${p2}${p3}</g><path d="M220 30V280M440 30V280" stroke="${C.line}" stroke-width="1"/>`, arrowDefs(A, C.moss));
}

/* ------------------------------------------------------------------ major muscles, front and back */
function muscles() {
  const W = 700, H = 540;
  const figure = (cx) => `<g fill="none" stroke="#d9d1bd" stroke-linecap="round">
      <path d="M${cx - 58} 96L${cx - 74} 192L${cx - 82} 282M${cx + 58} 96L${cx + 74} 192L${cx + 82} 282" stroke-width="28"/>
      <path d="M${cx - 26} 270L${cx - 30} 384L${cx - 30} 488M${cx + 26} 270L${cx + 30} 384L${cx + 30} 488" stroke-width="36"/></g>
    <path d="M${cx - 60} 86Q${cx} 74 ${cx + 60} 86L${cx + 44} 230Q${cx + 54} 262 ${cx + 46} 282L${cx - 46} 282Q${cx - 54} 262 ${cx - 44} 230Z" fill="#e9e2cf"/>
    <rect x="${cx - 10}" y="58" width="20" height="26" fill="#e9e2cf"/><circle cx="${cx}" cy="40" r="24" fill="#e9e2cf"/>`;
  const m = (cx, cy, rx, ry, rot = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${cx} ${cy})" fill="${C.muscle}" fill-opacity=".85" stroke="#8f3f2e" stroke-width="1.4"/>`;
  const pair = (f, cx, ...a) => f(cx - a[0], a[1], ...a.slice(2)) + f(cx + a[0], a[1], ...a.slice(2).map((v, i) => i === 2 ? -v : v));
  const F = 240, B = 480;
  const mm = (dx, cy, rx, ry, rot = 0) => [dx, cy, rx, ry, rot];
  const front = figure(F) + [
    pair(m, F, ...mm(60, 98, 14, 17)), pair(m, F, ...mm(24, 116, 23, 15, -8)), pair(m, F, ...mm(67, 146, 10, 30, 9)),
    `<rect x="${F - 19}" y="140" width="38" height="86" rx="10" fill="${C.muscle}" fill-opacity=".85" stroke="#8f3f2e" stroke-width="1.4"/><path d="M${F} 142V224M${F - 18} 168H${F + 18}M${F - 18} 196H${F + 18}" stroke="#8f3f2e" stroke-width="1.2"/>`,
    pair(m, F, ...mm(22, 262, 9, 15, -30)), pair(m, F, ...mm(29, 326, 15, 46, 2)), pair(m, F, ...mm(26, 432, 7, 36)),
  ].join('');
  const back = figure(B) + [
    pair(m, B, ...mm(30, 112, 19, 14, 12)), `<path d="M${B - 18} 140L${B - 52} 122L${B - 40} 222Q${B - 26} 212 ${B - 16} 200Z" fill="${C.muscle}" fill-opacity=".85" stroke="#8f3f2e" stroke-width="1.4"/><path d="M${B + 18} 140L${B + 52} 122L${B + 40} 222Q${B + 26} 212 ${B + 16} 200Z" fill="${C.muscle}" fill-opacity=".85" stroke="#8f3f2e" stroke-width="1.4"/>`,
    pair(m, B, ...mm(67, 146, 10, 30, 9)), pair(m, B, ...mm(22, 262, 22, 20)), pair(m, B, ...mm(29, 332, 14, 44, 2)), pair(m, B, ...mm(29, 420, 13, 30)),
  ].join('');
  const L = 150, R = 570;
  const labels = [
    lab(L, 92, 'Deltoid', F - 66, 96, 'end'), lab(L, 124, 'Pectorals', F - 26, 118, 'end'), lab(L, 166, 'Biceps', F - 68, 156, 'end'), lab(L, 206, 'Abdominals', F - 10, 200, 'end'),
    lab(L, 262, 'Hip flexors', F - 22, 262, 'end'), lab(L, 330, 'Quadriceps', F - 34, 326, 'end'), lab(L, 432, 'Tibialis anterior', F - 27, 432, 'end'),
    lab(R, 104, 'Rotator cuffs', B + 34, 112), lab(R, 150, 'Triceps', B + 70, 150), lab(R, 196, 'Latissimus dorsi', B + 40, 186),
    lab(R, 262, 'Gluteals', B + 30, 262), lab(R, 336, 'Hamstrings', B + 32, 336), lab(R, 424, 'Gastrocnemius', B + 34, 424),
  ];
  return svg(W, H, front + back + `<g class="plain">${txt(F, 528, 'Front', 'middle', 'ttl')}${txt(B, 528, 'Back', 'middle', 'ttl')}</g>` + labels.join(''));
}

/* ------------------------------------------------------------------ antagonistic pair at the elbow */
function antagonists() {
  const W = 640, H = 350;
  const bone = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${C.boneEdge}" stroke-width="13" stroke-linecap="round"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${C.bone}" stroke-width="9" stroke-linecap="round"/>`;
  const mus = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${C.muscle}" fill-opacity=".88" stroke="#8f3f2e" stroke-width="1.5"/>`;
  const ten = (d) => `<path d="${d}" fill="none" stroke="#a98a5c" stroke-width="3"/>`;
  // flexion: forearm raised; the biceps (front, right) short and fat, the triceps (back, left) long and thin
  const a = 150, b = 470;
  const p1 = `${bone(a, 60, a, 206)}${bone(a + 4, 212, a + 104, 128)}
    ${mus(a + 22, 132, 18, 40)}${ten(`M${a + 18} 94L${a + 8} 66M${a + 26} 170L${a + 36} 194`)}
    ${mus(a - 16, 132, 7, 54)}${ten(`M${a - 14} 80L${a - 6} 64M${a - 16} 186L${a - 8} 216`)}`;
  const p2 = `${bone(b, 60, b, 206)}${bone(b + 2, 214, b + 16, 330)}
    ${mus(b + 18, 132, 7, 54)}${ten(`M${b + 16} 80L${b + 8} 66M${b + 16} 186L${b + 12} 226`)}
    ${mus(b - 20, 132, 17, 42)}${ten(`M${b - 18} 92L${b - 8} 66M${b - 18} 174L${b - 10} 216`)}`;
  const labels = [
    lab(a + 70, 70, 'Biceps: agonist', a + 34, 118), lab(a + 70, 92, '(contracts, shortens)', null, null),
    lab(a - 36, 118, 'Triceps:', a - 22, 124, 'end'), lab(a - 36, 140, 'antagonist', null, null, 'end'), lab(a - 36, 162, '(relaxes)', null, null, 'end'),
    lab(b + 40, 118, 'Biceps:', b + 24, 124), lab(b + 40, 140, 'antagonist', null, null), lab(b + 40, 162, '(relaxes)', null, null),
    lab(b - 42, 118, 'Triceps:', b - 36, 124, 'end'), lab(b - 42, 140, 'agonist', null, null, 'end'), lab(b - 42, 162, '(contracts)', null, null, 'end'),
    lab(a + 76, 252, 'Tendon', a + 34, 190),
  ];
  return svg(W, H, `<g class="plain">${txt(a, 26, 'Flexion at the elbow', 'middle', 'ttl')}${txt(a + 10, 300, 'e.g. the upward phase', 'middle', 'sm')}${txt(a + 10, 318, 'of a bicep curl', 'middle', 'sm')}${txt(b, 26, 'Extension at the elbow', 'middle', 'ttl')}</g>` +
    `<path d="M320 20V330" stroke="${C.line}"/>` + p1 + p2 + labels.join(''));
}

/* ------------------------------------------------------------------ the heart */
function heart() {
  const W = 620, H = 470, A = 'ht-a', A2 = 'ht-b';
  const ch = (x, y, w, h, fill, stroke, sw) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const tube = (d, col) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="22" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="10" stroke-linejoin="round"/>`;
  const valve = (x, y, col) => `<path d="M${x - 22} ${y - 6}L${x - 4} ${y + 10}M${x + 22} ${y - 6}L${x + 4} ${y + 10}" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`;
  const body = `
    ${tube('M190 30V156', C.blue)}${tube('M147 300V60H70', C.blue)}${tube('M420 60V156', C.red)}${tube('M462 310V52H560', C.red)}
    <rect x="282" y="146" width="38" height="282" rx="12" fill="#eadcc4" stroke="${C.boneEdge}" stroke-width="1.5"/>
    ${ch(168, 150, 110, 96, C.blueSoft, C.blue, 4)}${ch(326, 150, 110, 96, C.redSoft, C.red, 4)}
    ${ch(128, 256, 150, 150, C.blueSoft, C.blue, 7)}${ch(326, 256, 152, 168, C.redSoft, C.red, 14)}
    ${valve(222, 252, C.blue)}${valve(380, 252, C.red)}
    <path d="M190 40V120" stroke="#fff" stroke-width="2" marker-end="url(#${A})"/><path d="M147 280V120" stroke="#fff" stroke-width="2" marker-end="url(#${A})"/>
    <path d="M100 60H74" stroke="#fff" stroke-width="2" marker-end="url(#${A})"/><path d="M420 70V128" stroke="#fff" stroke-width="2" marker-end="url(#${A})"/>
    <path d="M462 290V112" stroke="#fff" stroke-width="2" marker-end="url(#${A})"/><path d="M520 52H556" stroke="#fff" stroke-width="2" marker-end="url(#${A})"/>
    <path d="M256 214V286M410 214V300" stroke="${C.ink}" stroke-opacity=".5" stroke-width="2" stroke-dasharray="4 4" marker-end="url(#${A2})"/>`;
  const labels = [
    lab(223, 204, 'Right atrium', null, null, 'middle'), lab(381, 204, 'Left atrium', null, null, 'middle'),
    lab(214, 352, 'Right ventricle', null, null, 'middle'), lab(400, 362, 'Left ventricle', null, null, 'middle'),
    lab(206, 24, 'Vena cava (from the body)', 192, 40), lab(14, 30, 'Pulmonary artery', 96, 50, 'start'),
    lab(436, 24, 'Pulmonary vein', 422, 44), lab(500, 160, 'Aorta', 474, 170),
    lab(300, 450, 'Septum', 301, 420, 'middle'), lab(222, 296, 'Valves', 222, 260, 'middle'),
  ];
  const notes = `<g class="plain">${txt(20, 96, 'to the lungs', 'start', 'sm')}${txt(604, 88, 'to the body', 'end', 'sm')}${txt(400, 104, 'from the lungs', 'end', 'sm')}${txt(612, 452, 'Seen from the front: the', 'end', 'sm')}${txt(612, 468, 'heart’s right side is on your left', 'end', 'sm')}</g>`;
  return svg(W, H + 6, body + notes + labels.join(''), arrowDefs(A, '#fff') + arrowDefs(A2, C.mid));
}

/* ------------------------------------------------------------------ double circulation */
function circulation() {
  const W = 560, H = 440, A = 'dc-r', B = 'dc-b';
  const box = (x, y, w, h, fill, stroke) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const pipe = (d, col, m) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="7" stroke-linejoin="round" marker-end="url(#${m})"/>`;
  const body = `
    ${box(170, 20, 220, 64, C.mossSoft, C.moss)}${box(160, 182, 112, 84, C.blueSoft, C.blue)}${box(288, 182, 112, 84, C.redSoft, C.red)}${box(170, 362, 220, 64, C.sandSoft, C.sand)}
    ${pipe('M200 182V96', C.blue, B)}${pipe('M360 84V170', C.red, A)}${pipe('M400 224H470V392H402', C.red, A)}${pipe('M170 392H90V224H148', C.blue, B)}
    <g class="plain">${txt(280, 58, 'Lungs', 'middle', 'ttl')}${txt(216, 230, 'Right side', 'middle', 'sm')}${txt(344, 230, 'Left side', 'middle', 'sm')}${txt(280, 386, 'Body', 'middle', 'ttl')}${txt(280, 408, '(muscles and organs)', 'middle', 'sm')}
    ${txt(280, 128, 'Pulmonary', 'middle', 'em')}${txt(280, 146, 'circuit', 'middle', 'em')}${txt(280, 306, 'Systemic', 'middle', 'em')}${txt(280, 324, 'circuit', 'middle', 'em')}</g>`;
  const labels = [
    lab(192, 130, 'Pulmonary artery', 200, 140, 'end'), lab(368, 130, 'Pulmonary vein', 360, 140), lab(476, 306, 'Aorta', 470, 306),
    lab(84, 306, 'Vena cava', 90, 306, 'end'),
  ];
  return svg(W, H, body + labels.join(''), arrowDefs(A, C.red) + arrowDefs(B, C.blue));
}

/* ------------------------------------------------------------------ graph helper */
function axes(x0, y0, x1, y1, xName, yName, yTicks = [], xTicks = []) {
  return `<g class="plain"><path d="M${x0} ${y1}V${y0}H${x1}" fill="none" stroke="${C.ink}" stroke-width="2"/>
    ${yTicks.map(([y, t]) => `<path d="M${x0 - 5} ${y}H${x0}" stroke="${C.ink}" stroke-width="1.5"/>${txt(x0 - 9, y + 5, t, 'end', 'sm')}`).join('')}
    ${xTicks.map(([x, t]) => `<path d="M${x} ${y0}V${y0 + 5}" stroke="${C.ink}" stroke-width="1.5"/>${txt(x, y0 + 21, t, 'middle', 'sm')}`).join('')}
    ${txt((x0 + x1) / 2, y0 + 44, xName, 'middle', 'ax')}<text class="ax" transform="translate(${x0 - 46} ${(y0 + y1) / 2}) rotate(-90)" text-anchor="middle">${yName}</text></g>`;
}

/* ------------------------------------------------------------------ heart rate before, during and after exercise */
function hrGraph() {
  const W = 620, H = 360, x0 = 80, x1 = 600, y0 = 290, y1 = 20;
  const X = (t) => x0 + t * (x1 - x0) / 16, Y = (b) => y0 - (b - 50) * (y0 - y1 - 10) / 130;
  const pts = [];
  for (let t = 0; t <= 16; t += .1) {
    let b;
    if (t < 2) b = 70; else if (t < 3) b = 70 + 15 * (t - 2);
    else if (t < 10) b = 150 - 65 * Math.exp(-(t - 3) * 1.6);
    else b = 72 + (150 - 72) * Math.exp(-(t - 10) * .75);
    pts.push([X(t), Y(b)]);
  }
  const body = axes(x0, y0, x1, y1, 'Time (minutes)', 'Heart rate (bpm)', [60, 80, 100, 120, 140, 160].map((b) => [Y(b), String(b)]), [0, 2, 4, 6, 8, 10, 12, 14, 16].map((t) => [X(t), String(t)])) +
    `<path d="M${X(3)} ${y0}V${y1 + 10}M${X(10)} ${y0}V${y1 + 10}" stroke="${C.faint}" stroke-width="1.5" stroke-dasharray="5 5"/>
    <g class="plain">${txt(X(3) + 6, y1 + 24, 'Exercise starts', 'start', 'sm')}${txt(X(10) + 6, y1 + 24, 'Exercise stops', 'start', 'sm')}</g>
    <path d="${poly(pts)}" fill="none" stroke="${C.red}" stroke-width="3.5" stroke-linejoin="round"/>`;
  const labels = [
    lab(X(.2), Y(122), 'Anticipatory rise', X(2.6), Y(80)), lab(X(4.6), Y(96), 'Rapid rise', X(3.8), Y(118)),
    lab(X(6.5), Y(166), 'Steady state', X(7), Y(150)), lab(X(11.2), Y(124), 'Recovery: fast, then slow', X(11), Y(110)),
    lab(X(.3), Y(57), 'Resting heart rate', X(1.2), Y(69)),
  ];
  return svg(W, H, body + labels.join(''));
}

/* ------------------------------------------------------------------ respiratory system */
function lungs() {
  const W = 600, H = 470;
  let tree = '';
  const branch = (x, y, ang, len, depth) => {
    const x2 = x + Math.sin(ang) * len, y2 = y + Math.cos(ang) * len;
    tree += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${C.mid}" stroke-width="${Math.max(1.4, depth * 1.6)}" stroke-linecap="round"/>`;
    if (depth > 1) { branch(x2, y2, ang - .45, len * .72, depth - 1); branch(x2, y2, ang + .45, len * .72, depth - 1); }
    else tree += `<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="4.5" fill="${C.redSoft}" stroke="${C.red}" stroke-width="1.2"/>`;
  };
  branch(246, 196, -.35, 46, 4); branch(354, 196, .35, 46, 4);
  let rings = '';
  for (let y = 64; y < 168; y += 12) rings += `<path d="M288 ${y}H312" stroke="${C.boneEdge}" stroke-width="2"/>`;
  let ribs = '';
  for (let i = 0; i < 5; i++) { const y = 150 + i * 44; ribs += `<path d="M150 ${y}Q110 ${y + 20} 112 ${y + 46}M450 ${y}Q490 ${y + 20} 488 ${y + 46}" fill="none" stroke="${C.boneEdge}" stroke-width="5" stroke-linecap="round"/>`;
    if (i < 4) ribs += `<path d="M122 ${y + 30}l12 22M132 ${y + 18}l12 22M478 ${y + 30}l-12 22M468 ${y + 18}l-12 22" stroke="${C.muscle}" stroke-width="2.4" stroke-linecap="round"/>`; }
  const body = `${ribs}
    <path d="M276 150C200 130 150 200 140 300C134 360 150 392 200 392C250 392 276 372 280 340Z" fill="${C.mossSoft}" stroke="${C.moss}" stroke-width="2.2"/>
    <path d="M324 150C400 130 450 200 460 300C466 360 450 392 400 392C350 392 324 372 320 340Z" fill="${C.mossSoft}" stroke="${C.moss}" stroke-width="2.2"/>
    <path d="M300 30V170" stroke="${C.mid}" stroke-width="24" stroke-linecap="round"/><path d="M300 30V170" stroke="#f2efe2" stroke-width="18" stroke-linecap="round"/>${rings}
    <path d="M300 168L246 196M300 168L354 196" stroke="${C.mid}" stroke-width="10" stroke-linecap="round"/>
    ${tree}
    <path d="M100 430Q300 350 500 430" fill="none" stroke="${C.muscle}" stroke-width="10" stroke-linecap="round"/>`;
  const labels = [
    lab(340, 60, 'Trachea', 312, 64), lab(390, 150, 'Bronchus', 330, 184), lab(70, 150, 'Bronchiole', 210, 238, 'start'),
    lab(60, 330, 'Alveoli', 172, 300, 'start'), lab(500, 240, 'Lung', 440, 260), lab(500, 456, 'Diaphragm', 440, 410), lab(20, 456, 'Intercostal muscles', 136, 318, 'start'),
  ];
  return svg(W, H, body + labels.join(''));
}

/* ------------------------------------------------------------------ an alveolus */
function alveolus() {
  const W = 600, H = 320, A = 'av-o', B = 'av-c';
  const grad = `<linearGradient id="av-g" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${C.blue}"/><stop offset="1" stop-color="${C.red}"/></linearGradient>`;
  const body = `
    <circle cx="230" cy="150" r="104" fill="#f2f6ec" stroke="${C.moss}" stroke-width="3"/>
    <path d="M118 150a112 112 0 0 0 224 0" fill="none" stroke="url(#av-g)" stroke-width="20" stroke-linecap="round" stroke-opacity=".88"/>
    <g class="plain">${txt(230, 120, 'Air in the', 'middle', 'sm')}${txt(230, 138, 'alveolus', 'middle', 'sm')}${txt(112, 196, 'blood in', 'end', 'sm')}${txt(350, 196, 'blood out', 'start', 'sm')}</g>
    <path d="M200 192L176 236" stroke="${C.red}" stroke-width="3" marker-end="url(#${A})"/><path d="M280 244L258 200" stroke="${C.blue}" stroke-width="3" marker-end="url(#${B})"/>`;
  const labels = [
    lab(196, 186, 'O₂', null, null, 'end'), lab(284, 196, 'CO₂', null, null, 'start'),
    lab(380, 96, 'Wall one cell thick:', 322, 104), lab(380, 118, 'a short diffusion distance', null, null),
    lab(380, 250, 'Capillary', 326, 236),
  ];
  return svg(W, H, body + labels.join(''), grad + arrowDefs(A, C.red) + arrowDefs(B, C.blue));
}

/* ------------------------------------------------------------------ spirometer trace */
function spirometer() {
  const W = 680, H = 380, x0 = 70, x1 = 660, y0 = 330, y1 = 20;
  const Y = (v) => y0 - v * (y0 - y1 - 6) / 6.6;
  const pts = []; let x = 190;
  const wave = (lo, hi, len, n) => { for (let i = 0; i < n; i++) for (let s = 0; s <= 1.0001; s += .05) pts.push([x + (i + s) * len, Y(lo + (hi - lo) * (1 - Math.cos(s * 2 * Math.PI)) / 2)]); x += n * len; };
  wave(2.4, 2.9, 44, 2);
  for (let s = 0; s <= 1.0001; s += .04) pts.push([x + s * 40, Y(2.4 + 3.6 * Math.sin(s * Math.PI / 2))]); x += 40;
  for (let s = 0; s <= 1.0001; s += .04) pts.push([x + s * 70, Y(6.0 - 4.8 * (1 - Math.cos(s * Math.PI)) / 2)]); x += 70;
  for (let s = 0; s <= 1.0001; s += .04) pts.push([x + s * 30, Y(1.2 + 1.2 * Math.sin(s * Math.PI / 2))]); x += 30;
  wave(2.4, 2.9, 44, 1);
  const xs = x;
  for (let s = 0; s <= 1.0001; s += .1) pts.push([x + s * 10, Y(2.4 - .3 * Math.sin(s * Math.PI / 2))]); x += 10;
  wave(2.1, 3.9, 26, 6);
  const ref = (v, a, b, dash = '6 5') => `<path d="M${a} ${Y(v)}H${b}" stroke="${C.faint}" stroke-width="1.3" stroke-dasharray="${dash}"/>`;
  const brk = (bx, v1, v2, col) => `<path d="M${bx - 5} ${Y(v1)}H${bx + 5}M${bx} ${Y(v1)}V${Y(v2)}M${bx - 5} ${Y(v2)}H${bx + 5}" stroke="${col}" stroke-width="2.2"/>`;
  const body = axes(x0, y0, x1, y1, 'Time', 'Volume (litres)', [0, 1, 2, 3, 4, 5, 6].map((v) => [Y(v), String(v)])) +
    `<rect x="${x0 + 1}" y="${Y(1.2)}" width="${x1 - x0 - 1}" height="${Y(0) - Y(1.2)}" fill="${C.sandSoft}"/>
    ${ref(6.0, 120, x1)}${ref(1.2, 120, x1)}${ref(2.9, 120, xs)}${ref(2.4, 120, xs)}
    ${brk(150, 2.4, 2.9, C.red)}${brk(150, 2.9, 6.0, C.moss)}${brk(150, 1.2, 2.4, C.blue)}${brk(150, 0, 1.2, C.sand)}
    <path d="M${xs + 6} ${Y(0) - 4}V${y1 + 6}" stroke="${C.faint}" stroke-width="1.5" stroke-dasharray="5 5"/>
    <g class="plain">${txt(xs + 12, Y(5.3), 'Exercise starts: breaths', 'start', 'sm')}${txt(xs + 12, Y(5.3) + 17, 'deeper and more often', 'start', 'sm')}</g>
    <path d="${poly(pts)}" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-linejoin="round"/>`;
  const labels = [lab(140, Y(2.65) + 5, 'TV', null, null, 'end'), lab(140, Y(4.45) + 5, 'IRV', null, null, 'end'), lab(140, Y(1.8) + 5, 'ERV', null, null, 'end'), lab(140, Y(.6) + 5, 'RV', null, null, 'end'),
    lab(372, Y(5.2), 'Deepest breath in', 323, Y(5.6)), lab(372, Y(.6) + 5, 'Deepest breath out', 340, Y(1.3))];
  return svg(W, H, body + labels.join(''));
}

/* ------------------------------------------------------------------ EPOC */
function epoc() {
  const W = 640, H = 350, x0 = 70, x1 = 620, y0 = 290, y1 = 20;
  const base = 250, top = 70, ts = 150, te = 360;
  const curve = [];
  for (let x = x0; x <= x1; x += 2) {
    let y;
    if (x < ts) y = base;
    else if (x < te) y = top + (base - top) * Math.exp(-(x - ts) / 22);
    else y = base - (base - top) * (0.55 * Math.exp(-(x - te) / 22) + 0.45 * Math.exp(-(x - te) / 90));
    curve.push([x, y]);
  }
  const after = curve.filter(([x]) => x >= te);
  const body = axes(x0, y0, x1, y1, 'Time', 'Oxygen used (uptake)') +
    `<path d="${poly(after)}L${x1} ${base}L${te} ${base}Z" fill="${C.sandSoft}" stroke="none"/>
    <path d="M${x0} ${base}H${x1}" stroke="${C.faint}" stroke-width="1.4" stroke-dasharray="6 5"/>
    <path d="M${ts} ${y0}V${y1 + 20}M${te} ${y0}V${y1 + 20}" stroke="${C.faint}" stroke-width="1.4" stroke-dasharray="5 5"/>
    <g class="plain">${txt((x0 + ts) / 2, y1 + 34, 'Rest', 'middle', 'em')}${txt((ts + te) / 2, y1 + 34, 'Vigorous exercise', 'middle', 'em')}${txt((te + x1) / 2, y1 + 34, 'Recovery', 'middle', 'em')}</g>
    <path d="${poly(curve)}" fill="none" stroke="${C.moss}" stroke-width="3.5" stroke-linejoin="round"/>`;
  const labels = [
    lab(440, 160, 'EPOC: extra oxygen taken in', 400, 210), lab(440, 182, 'after exercise to repay', null, null), lab(440, 204, 'the oxygen debt', null, null),
    lab(90, 280, 'Resting oxygen use', 110, 250), lab(262, 186, 'Anaerobic work builds', null, null, 'middle'), lab(262, 208, 'an oxygen debt', null, null, 'middle'),
  ];
  return svg(W, H, body + labels.join(''));
}

/* ------------------------------------------------------------------ lever classes */
function levers() {
  const W = 700, H = 530, A = 'lv-a';
  const tags = [];
  const row = (y, F, Lx, E, eUp, name, order, eg, ma) => {
    const tri = `<path d="M${F} ${y + 6}l-16 26h32z" fill="${C.sand}"/>`;
    const eff = eUp ? `<path d="M${E} ${y + 52}V${y + 10}" stroke="${C.moss}" stroke-width="4" marker-end="url(#${A})"/>` : `<path d="M${E} ${y - 52}V${y - 10}" stroke="${C.moss}" stroke-width="4" marker-end="url(#${A})"/>`;
    const load = `<rect x="${Lx - 16}" y="${y - 36}" width="32" height="28" rx="4" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2"/><path d="M${Lx} ${y - 8}V${y - 2}" stroke="${C.blue}" stroke-width="3"/>`;
    const dim = (a, b, yy, t) => `<path d="M${a} ${yy}H${b}M${a} ${yy - 5}v10M${b} ${yy - 5}v10" stroke="${C.mid}" stroke-width="1.4"/>${txt((a + b) / 2, yy + 17, t, 'middle', 'sm')}`;
    tags.push(lab(F, y + 52, 'F', null, null, 'middle'), lab(Lx, y - 44, 'L', null, null, 'middle'), eUp ? lab(E + 12, y + 46, 'E', null, null, 'start') : lab(E, y - 60, 'E', null, null, 'middle'));
    return `<g class="plain"><path d="M50 ${y}H370" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>${tri}${eff}${load}
      ${dim(F, E, y + 68, 'effort arm')}${dim(F, Lx, y + 96, 'weight arm')}
      ${txt(400, y - 30, name, 'start', 'ttl')}${txt(400, y - 8, order, 'start')}${txt(400, y + 14, eg, 'start', 'sm')}${txt(400, y + 34, ma, 'start', 'sm')}</g>`;
  };
  const body = row(72, 140, 330, 80, false, 'First class', 'Fulcrum in the middle: E – F – L', 'Elbow extension, e.g. a throw-in', 'Low mechanical advantage at the elbow') +
    row(244, 80, 170, 340, true, 'Second class', 'Load in the middle: F – L – E', 'Ankle plantar flexion, e.g. rising onto toes', 'High mechanical advantage') +
    row(416, 80, 340, 150, true, 'Third class', 'Effort in the middle: F – E – L', 'Elbow flexion, e.g. a bicep curl', 'Low mechanical advantage: speed and range');
  return svg(W, H, body + tags.join(''), arrowDefs(A, C.moss));
}

/* ------------------------------------------------------------------ planes and axes */
function planes() {
  const W = 660, H = 330;
  const man = (cx) => `<g fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"><circle cx="${cx}" cy="62" r="15"/><path d="M${cx} 78V170M${cx} 96L${cx - 36} 150M${cx} 96L${cx + 36} 150M${cx} 170L${cx - 22} 250M${cx} 170L${cx + 22} 250"/></g>`;
  const pl = (d) => `<path d="${d}" fill="${C.moss}" fill-opacity=".18" stroke="${C.moss}" stroke-width="2"/>`;
  const axis = (d) => `<path d="${d}" stroke="${C.sand}" stroke-width="3.5" stroke-dasharray="9 6" stroke-linecap="round"/>`;
  const a = 110, b = 330, c = 550;
  const body =
    pl(`M${a - 26} 52L${a + 26} 28L${a + 26} 248L${a - 26} 272Z`) + man(a) + axis(`M${a - 80} 170H${a + 80}`) +
    pl(`M${b - 78} 34H${b + 78}V262H${b - 78}Z`) + man(b) + axis(`M${b - 18} 150L${b + 18} 126`) + `<circle cx="${b}" cy="138" r="5" fill="${C.sand}"/>` +
    man(c) + pl(`M${c - 92} 182L${c - 44} 150H${c + 92}L${c + 44} 182Z`) + axis(`M${c} 18V290`);
  const labels = [
    lab(a, 296, 'Sagittal plane', null, null, 'middle'), lab(a, 318, 'Transverse axis', null, null, 'middle'),
    lab(b, 296, 'Frontal plane', null, null, 'middle'), lab(b, 318, 'Sagittal axis', null, null, 'middle'),
    lab(c, 306, 'Transverse plane', null, null, 'middle'), lab(c, 328, 'Longitudinal axis', null, null, 'middle'),
  ];
  const sub = `<g class="plain">${txt(a, 16, 'Flexion, extension', 'middle', 'sm')}${txt(b, 22, 'Abduction, adduction', 'middle', 'sm')}${txt(c - 50, 16, 'Rotation', 'middle', 'sm')}</g>`;
  return svg(W, H + 8, `<g>${body}</g>` + sub + labels.join('') + `<path d="M220 20V310M440 20V310" stroke="${C.line}"/>`);
}

/* ------------------------------------------------------------------ training zones */
function zones() {
  const W = 640, H = 196, x0 = 30, x1 = 610, MIN = 84, MHR = 204;
  const X = (b) => x0 + (b - MIN) * (x1 - x0) / (MHR - MIN);
  const seg = (a, b, fill, t1, t2) => `<rect x="${X(a)}" y="70" width="${X(b) - X(a)}" height="56" fill="${fill}"/>${t1 ? txt((X(a) + X(b)) / 2, 94, t1, 'middle', 'em') : ''}${t2 ? txt((X(a) + X(b)) / 2, 114, t2, 'middle', 'sm') : ''}`;
  const tick = (b, t) => `<path d="M${X(b)} 126V138" stroke="${C.ink}" stroke-width="1.5"/>${txt(X(b), 156, t, 'middle', 'sm')}`;
  const body = `<g class="plain">${txt(x0, 40, 'A 16-year-old: maximum heart rate = 220 − 16 = 204 bpm', 'start', 'em')}
    ${seg(MIN, 122, '#eef1e7', 'Below 60%: too easy', 'to improve fitness')}${seg(122, 163, C.mossSoft, 'Aerobic', '60–80%')}${seg(163, 184, C.sandSoft, 'Anaerobic', '80–90%')}${seg(184, 204, '#f3d9d2', '', '')}
    <rect x="${x0}" y="70" width="${x1 - x0}" height="56" fill="none" stroke="${C.ink}" stroke-width="1.5"/>
    ${tick(122, '122')}${tick(163, '163')}${tick(184, '184')}${tick(204, '204')}
    ${txt((x0 + x1) / 2, 186, 'Heart rate (bpm)', 'middle', 'ax')}${txt(X(194), 100, 'Max', 'middle', 'sm')}</g>`;
  return svg(W, H, body);
}

/* ------------------------------------------------------------------ skill continua */
function continua() {
  const W = 640, H = 350;
  const rows = [['Difficulty', 'Basic', 'running', 'Complex', 'pole vault'], ['Environment', 'Open', 'netball pass in a match', 'Closed', 'basketball free throw'],
    ['Pacing', 'Self-paced', 'javelin throw', 'Externally paced', 'sprint start'], ['Muscles used', 'Gross', 'shot put', 'Fine', 'golf putt']];
  const body = rows.map(([n, a, ea, b, eb], i) => { const y = 46 + i * 84;
    return `<g class="plain">${txt(320, y - 18, n + ' continuum', 'middle', 'em')}<path d="M70 ${y}H570" stroke="${C.ink}" stroke-width="2.5" marker-start="url(#ct-a)" marker-end="url(#ct-a)"/>
      ${txt(60, y + 22, a, 'start', 'ttl')}${txt(60, y + 40, 'e.g. ' + ea, 'start', 'sm')}${txt(580, y + 22, b, 'end', 'ttl')}${txt(580, y + 40, 'e.g. ' + eb, 'end', 'sm')}</g>`; }).join('');
  return svg(W, H, body, arrowDefs('ct-a', C.ink));
}

/* ------------------------------------------------------------------ information processing model */
function ipModel() {
  const W = 660, H = 290, A = 'ip-a';
  const bx = (x, t, s) => `<rect x="${x}" y="40" width="128" height="74" rx="16" fill="#fff" stroke="${C.moss}" stroke-width="2.2"/>${txt(x + 64, 74, t, 'middle', 'ttl')}${txt(x + 64, 96, s, 'middle', 'sm')}`;
  const ar = (x1, x2) => `<path d="M${x1} 77H${x2}" stroke="${C.moss}" stroke-width="3" marker-end="url(#${A})"/>`;
  const body = `<g class="plain">${bx(20, 'Input', 'from the display')}${ar(150, 186)}${bx(190, 'Decision', 'making')}${ar(320, 356)}${bx(360, 'Output', 'to the muscles')}${ar(490, 526)}${bx(530, 'Feedback', 'intrinsic, extrinsic')}
    <path d="M594 116V160H84V122" fill="none" stroke="${C.sand}" stroke-width="3" marker-end="url(#ip-b)"/>${txt(424, 152, 'Feedback becomes new input', 'middle', 'sm')}
    <path d="M254 116V190" stroke="${C.moss}" stroke-width="2" stroke-dasharray="5 4"/>
    <rect x="150" y="192" width="208" height="76" rx="14" fill="${C.mossSoft}" stroke="${C.moss}" stroke-width="1.5"/>
    ${txt(254, 216, 'Memory', 'middle', 'ttl')}${txt(254, 238, 'STM: the workplace', 'middle', 'sm')}${txt(254, 256, 'LTM: stores motor programmes', 'middle', 'sm')}</g>`;
  return svg(W, H, body, arrowDefs(A, C.moss) + arrowDefs('ip-b', C.sand));
}

/* ------------------------------------------------------------------ inverted U */
function invertedU() {
  const W = 620, H = 376, x0 = 80, x1 = 600, y0 = 290, y1 = 20;
  const curve = (peak, width, h) => { const p = []; for (let x = x0 + 10; x <= x1 - 10; x += 3) p.push([x, y0 - 10 - h * Math.exp(-(((x - peak) / width) ** 2))]); return poly(p); };
  const body = axes(x0, y0, x1, y1, 'Arousal (low to high)', 'Performance') +
    `<path d="${curve(250, 90, 190)}" fill="none" stroke="${C.faint}" stroke-width="2" stroke-dasharray="6 5"/>
    <path d="${curve(430, 90, 190)}" fill="none" stroke="${C.faint}" stroke-width="2" stroke-dasharray="6 5"/>
    <path d="${curve(340, 120, 230)}" fill="none" stroke="${C.moss}" stroke-width="4"/>
    <path d="M340 ${y0}V${y0 - 240}" stroke="${C.sand}" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  const labels = [
    lab(340, 34, 'Optimal arousal: best performance', 340, 50, 'middle'),
    lab(150, y0 + 24, 'Under-aroused', null, null, 'middle'), lab(340, y0 + 24, 'Optimal', null, null, 'middle'), lab(530, y0 + 24, 'Over-aroused', null, null, 'middle'),
    lab(96, 62, 'Fine, e.g. golf putt', 236, 92), lab(600, 62, 'Gross, e.g. rugby tackle', 444, 92, 'end'),
  ];
  return svg(W, H, body + labels.join(''));
}

/* ------------------------------------------------------------------ the golden triangle */
function golden() {
  const W = 620, H = 400, A = 'gt-a';
  const node = (x, y, t) => `<circle cx="${x}" cy="${y}" r="52" fill="${C.sandSoft}" stroke="${C.sand}" stroke-width="2.4"/>${txt(x, y + 6, t, 'middle', 'ttl')}`;
  const S = [310, 66], M = [110, 320], P = [510, 320];
  const edge = (a, b, off) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, nx = -uy * off, ny = ux * off;
    return `<path d="M${a[0] + ux * 60 + nx} ${a[1] + uy * 60 + ny}L${b[0] - ux * 62 + nx} ${b[1] - uy * 62 + ny}" stroke="${C.moss}" stroke-width="2.6" marker-end="url(#${A})"/>`; };
  const body = `<g class="plain">${edge(S, M, 8)}${edge(M, S, 8)}${edge(S, P, 8)}${edge(P, S, 8)}${edge(M, P, 8)}${edge(P, M, 8)}
    ${node(...S, 'Sport')}${node(...M, 'Media')}${node(...P, 'Sponsorship')}</g>`;
  const labels = [
    lab(196, 150, 'Exciting content', null, null, 'end'), lab(196, 172, 'to show', null, null, 'end'), lab(192, 252, 'TV-rights money,', null, null, 'start'), lab(192, 274, 'publicity', null, null, 'start'),
    lab(424, 150, 'Sponsorship', null, null, 'start'), lab(424, 172, 'money', null, null, 'start'), lab(368, 168, 'A platform to', null, null, 'end'), lab(368, 190, 'reach fans', null, null, 'end'),
    lab(310, 300, 'Money for advertising', null, null, 'middle'), lab(310, 352, 'A large audience for adverts', null, null, 'middle'),
  ];
  return svg(W, H, body + labels.join(''), arrowDefs(A, C.moss));
}

/* ------------------------------------------------------------------ bar chart and line graph */
function charts() {
  const W = 680, H = 350;
  // bar chart: example data
  const bx0 = 70, by0 = 250, bh = 200, bars = [['Football', 34], ['Netball', 22], ['Swimming', 18], ['Dance', 12]];
  const BY = (v) => by0 - v * bh / 40;
  const bar = bars.map(([n, v], i) => `<rect x="${bx0 + 14 + i * 58}" y="${BY(v)}" width="40" height="${by0 - BY(v)}" fill="${[C.moss, C.sand, C.blue, C.muscle][i]}" fill-opacity=".8"/>${txt(bx0 + 34 + i * 58, by0 + 18, n, 'middle', 'xs')}`).join('');
  const left = `<g class="plain">${txt(bx0 + 120, 26, 'Pupils choosing each club', 'middle', 'ttl')}<path d="M${bx0} ${by0 - bh}V${by0}H${bx0 + 250}" fill="none" stroke="${C.ink}" stroke-width="2"/>
    ${[0, 10, 20, 30, 40].map((v) => `<path d="M${bx0 - 5} ${BY(v)}H${bx0}" stroke="${C.ink}"/>${txt(bx0 - 9, BY(v) + 5, String(v), 'end', 'sm')}`).join('')}${bar}
    ${txt(bx0 + 125, by0 + 44, 'Club', 'middle', 'ax')}<text class="ax" transform="translate(${bx0 - 40} ${by0 - bh / 2}) rotate(-90)" text-anchor="middle">Number of pupils</text></g>`;
  // line graph: heart rate in a session
  const lx0 = 410, ly0 = 250, lw = 240;
  const pts = [[0, 70], [1, 112], [2, 140], [3, 152], [4, 158], [5, 160], [6, 159], [7, 120], [8, 96], [9, 84]];
  const LX = (t) => lx0 + t * lw / 9, LY = (b) => ly0 - (b - 50) * bh / 130;
  const right = `<g class="plain">${txt(lx0 + 120, 26, 'Heart rate in a session', 'middle', 'ttl')}<path d="M${lx0} ${ly0 - bh}V${ly0}H${lx0 + lw + 8}" fill="none" stroke="${C.ink}" stroke-width="2"/>
    ${[60, 100, 140, 180].map((b) => `<path d="M${lx0 - 5} ${LY(b)}H${lx0}" stroke="${C.ink}"/>${txt(lx0 - 9, LY(b) + 5, String(b), 'end', 'sm')}`).join('')}
    ${[0, 3, 6, 9].map((t) => `<path d="M${LX(t)} ${ly0}V${ly0 + 5}" stroke="${C.ink}"/>${txt(LX(t), ly0 + 20, String(t), 'middle', 'sm')}`).join('')}
    <path d="${poly(pts.map(([t, b]) => [LX(t), LY(b)]))}" fill="none" stroke="${C.red}" stroke-width="2.6"/>${pts.map(([t, b]) => `<circle cx="${LX(t)}" cy="${LY(b)}" r="4" fill="${C.red}"/>`).join('')}
    ${txt(lx0 + lw / 2, ly0 + 44, 'Time (minutes)', 'middle', 'ax')}<text class="ax" transform="translate(${lx0 - 44} ${ly0 - bh / 2}) rotate(-90)" text-anchor="middle">Heart rate (bpm)</text></g>`;
  const labels = [lab(bx0 + 112, 320, 'Separate categories: bars with gaps', null, null, 'middle'), lab(lx0 + 120, 320, 'Change over time: points joined', null, null, 'middle')];
  return svg(W, H, left + right + labels.join(''));
}

// [id, topic, note heading, title, caption, label quiz?, draw]
export const FIGS = [
  ['skeleton', 'skeleton', 'Location of the major bones', 'The major bones', 'The bones AQA names, seen from the front. The radius is on the thumb side; the fibula is the thin outer bone of the lower leg.', true, skeleton],
  ['synovial', 'skeleton', 'Structure of a synovial joint', 'Inside a synovial joint', 'A simplified synovial joint. Cartilage and synovial fluid reduce friction; ligaments hold bone to bone; the capsule encloses the joint.', true, synovial],
  ['movements', 'joints', 'Flexion and extension', 'Movement words at a glance', 'Flexion and extension change the angle at a joint; abduction and adduction move a limb away from or back towards the midline; plantar flexion and dorsiflexion happen at the ankle.', false, movements],
  ['muscles', 'muscles', 'Location and role of the major muscles', 'The major muscles', 'Where each muscle sits. Rotator cuffs lie over the shoulder blade; latissimus dorsi runs down the side of the back. Shapes are simplified.', true, muscles],
  ['antag', 'muscles', 'Antagonistic muscle action', 'An antagonistic pair at the elbow', 'Muscles can only pull. To bend the elbow the biceps contracts while the triceps relaxes; to straighten it the roles swap.', true, antagonists],
  ['heart', 'heart', 'Structure of the heart', 'The heart', 'A simplified heart. Blue carries deoxygenated blood, red oxygenated blood. The left ventricle has the thickest wall because it pumps blood all round the body.', true, heart],
  ['circulation', 'heart', 'Double circulation and the cardiac cycle', 'Double circulation', 'Blood goes through the heart twice on each trip round the body: the pulmonary circuit to the lungs and back, and the systemic circuit to the body and back.', true, circulation],
  ['hr', 'heart', 'Interpreting heart rate graphs', 'Heart rate before, during and after exercise', 'A typical response to steady, submaximal exercise. The numbers are an example; read the real values off the axes in a question.', true, hrGraph],
  ['lungs', 'breathing', 'Pathway of air', 'The respiratory system', 'Air passes down the trachea, into a bronchus, along the bronchioles and into the alveoli. The diaphragm and intercostal muscles change the size of the chest.', true, lungs],
  ['alveolus', 'breathing', 'Gaseous exchange at the alveoli', 'Gaseous exchange at an alveolus', 'Oxygen diffuses from the alveolus into the blood and carbon dioxide diffuses the other way, each from high to low concentration.', true, alveolus],
  ['spiro', 'breathing', 'Reading a spirometer trace', 'A spirometer trace, at rest and when exercise starts', 'The example from the notes: TV tidal volume, IRV inspiratory reserve volume, ERV expiratory reserve volume, RV residual volume (shaded: it is never breathed out). In exercise TV rises, IRV falls, ERV falls slightly and RV stays the same.', true, spirometer],
  ['epoc', 'energy', 'Oxygen debt and EPOC', 'Oxygen debt and EPOC', 'After vigorous exercise, oxygen use stays above resting for a while. The shaded area is EPOC: the extra oxygen used to remove lactic acid and recover.', true, epoc],
  ['levers', 'levers', 'Drawing and labelling lever diagrams', 'The three classes of lever', 'F fulcrum, L load, E effort. Remember the middle letter with “1, 2, 3: F, L, E”. Mechanical advantage = effort arm ÷ weight arm.', true, levers],
  ['planes', 'planes', 'Summary of the pairings', 'Planes and axes', 'Each plane pairs with one axis: the plane is the sheet the movement happens in, the axis is the pole it turns about.', true, planes],
  ['zones', 'injury', 'Aerobic and anaerobic training zones', 'Training zones from maximum heart rate', 'The worked example from the notes: 60%, 80% and 90% of 204 bpm, rounded to whole beats per minute.', false, zones],
  ['continua', 'skills', 'Classifying skills on a continuum', 'The four skill continua', 'The examples sit near the ends. Most skills fall somewhere between, and must be justified for the situation.', false, continua],
  ['ipmodel', 'info', 'The basic information processing model', 'The information processing model', 'Input, decision making, output and feedback form a loop. Decision making compares the situation in short-term memory with what is stored in long-term memory.', false, ipModel],
  ['invertedu', 'mental', 'The inverted-U theory', 'The inverted-U theory', 'Performance is best at moderate (optimal) arousal. The dashed curves show that fine skills peak at lower arousal and gross skills at higher arousal.', true, invertedU],
  ['golden', 'commercial', 'Commercialisation and the golden triangle', 'The golden triangle', 'Each arrow shows what one side gives the other. Sport, the media and sponsors all benefit, so the links run both ways.', true, golden],
  ['charts', 'data', 'Bar charts and line graphs', 'Bar chart or line graph?', 'Made-up example data. Both have a title, labelled axes with units and an even scale.', false, charts],
].map(([id, topic, note, title, cap, quiz, draw]) => ({ id, topic, note, title, cap, quiz, draw }));

export const figsFor = (topic) => FIGS.filter((f) => f.topic === topic);

// a figure's markup; the Hide labels button is wired by wireFigs
export function figHtml(f) {
  return `<figure class="pe-fig" id="fig-${f.id}"><figcaption><b>${f.title}</b>${f.quiz ? `<button type="button" class="btn small fig-hide" aria-pressed="false">Hide labels</button>` : ''}</figcaption>
    <div class="fig-scroll">${f.draw()}</div><p class="fig-cap">${f.cap}${f.quiz ? ' <span class="fig-how">Hide the labels to test yourself, then tap a blank to check it.</span>' : ''}</p></figure>`;
}

export function wireFigs(root) {
  root.querySelectorAll('.pe-fig').forEach((fig) => {
    const svgEl = fig.querySelector('svg'); svgEl.setAttribute('aria-label', fig.querySelector('figcaption b').textContent);
    // on a narrow screen a wide diagram scrolls inside its box: say so
    const box = fig.querySelector('.fig-scroll');
    if (box.scrollWidth > box.clientWidth + 8) { box.classList.add('wide'); box.insertAdjacentHTML('afterend', '<p class="fig-swipe">Swipe sideways to see the whole diagram.</p>'); }
    const btn = fig.querySelector('.fig-hide');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const on = !fig.classList.contains('quiz');
      fig.classList.toggle('quiz', on); btn.setAttribute('aria-pressed', on); btn.textContent = on ? 'Show labels' : 'Hide labels';
      fig.querySelectorAll('.lb.show').forEach((g) => g.classList.remove('show'));
    });
    svgEl.addEventListener('click', (e) => { const g = e.target.closest('.lb'); if (g && fig.classList.contains('quiz')) g.classList.toggle('show'); });
  });
}

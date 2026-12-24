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
  const a = 118, b = 480;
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
    `<path d="M349 20V330" stroke="${C.line}"/>` + p1 + p2 + labels.join(''));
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
    lab(184, 130, 'Pulmonary artery', 200, 140, 'end'), lab(376, 130, 'Pulmonary vein', 360, 140), lab(484, 306, 'Aorta', 470, 306),
    lab(76, 306, 'Vena cava', 90, 306, 'end'),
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
    lab(X(.25), Y(122) - 20, 'Anticipatory'), lab(X(.25), Y(122), 'rise', X(2.6), Y(80)), lab(X(4.6), Y(96), 'Rapid rise', X(3.8), Y(118)),
    lab(X(6.5), Y(166), 'Steady state', X(7), Y(150)), lab(X(11.2), Y(124), 'Recovery: fast, then slow', X(11), Y(110)),
    lab(X(.25), Y(70) - 42, 'Resting'), lab(X(.25), Y(70) - 22, 'heart rate'),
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
    lab(340, 60, 'Trachea', 312, 64), lab(384, 126, 'Bronchus', 330, 184), lab(62, 128, 'Bronchiole', 210, 238, 'start'),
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
    <g class="plain">${txt(xs + 12, Y(4.75), 'Exercise starts: breaths', 'start', 'sm')}${txt(xs + 12, Y(4.75) + 17, 'deeper and more often', 'start', 'sm')}</g>
    <path d="${poly(pts)}" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-linejoin="round"/>`;
  const labels = [lab(140, Y(2.65) + 5, 'TV', null, null, 'end'), lab(140, Y(4.45) + 5, 'IRV', null, null, 'end'), lab(140, Y(1.8) + 5, 'ERV', null, null, 'end'), lab(140, Y(.6) + 5, 'RV', null, null, 'end'),
    lab(372, Y(5.2), 'Deepest', 323, Y(5.6)), lab(372, Y(5.2) + 20, 'breath in'), lab(384, Y(.6) - 4, 'Deepest', 352, Y(1.2)), lab(384, Y(.6) + 16, 'breath out')];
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
    lab(166, 280, 'Resting oxygen use', 200, 250), lab(262, 186, 'Anaerobic work builds', null, null, 'middle'), lab(262, 208, 'an oxygen debt', null, null, 'middle'),
  ];
  return svg(W, H, body + labels.join(''));
}

/* ------------------------------------------------------------------ lever classes */
function levers() {
  const W = 700, H = 544, A = 'lv-a';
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
  const body = row(76, 140, 330, 80, false, 'First class', 'Fulcrum in the middle: E – F – L', 'Elbow extension, e.g. a throw-in', 'Low mechanical advantage at the elbow') +
    row(248, 80, 170, 340, true, 'Second class', 'Load in the middle: F – L – E', 'Ankle plantar flexion, e.g. rising onto toes', 'High mechanical advantage') +
    row(420, 80, 340, 150, true, 'Third class', 'Effort in the middle: F – E – L', 'Elbow flexion, e.g. a bicep curl', 'Low mechanical advantage: speed and range');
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

/* ================================================================== phone-width figures
   Drawn 360 units wide, so they fit a phone without swiping; --maxw keeps them from growing too large on a laptop. */
const P = 360;
const tall = (h, body, defs = '') => `<svg viewBox="0 0 ${P} ${h}" role="img" style="--minw:0px;--maxw:460px">${defs ? `<defs>${defs}</defs>` : ''}${body}</svg>`;
const stroke = (d, col = C.ink, w = 7, more = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
const arrow = (d, col, id, w = 3) => stroke(d, col, w, ` marker-end="url(#${id})"`);
const dot = (x, y, r, fill, ring = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${ring ? ` stroke="${ring}" stroke-width="2"` : ''}/>`;
// a numbered marker on a joint or step
const pin = (x, y, n, col = C.sand) => `<g class="plain">${dot(x, y, 11, col, '#fff')}<text class="pin" x="${x}" y="${y + 5}" text-anchor="middle">${n}</text></g>`;
const boneP = (d, w = 10) => stroke(d, C.boneEdge, w + 4) + stroke(d, C.bone, w);
const belly = (cx, cy, rx, ry, rot = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${cx} ${cy})" fill="${C.muscle}" fill-opacity=".9" stroke="#8f3f2e" stroke-width="1.5"/>`;
const tendon = (d) => stroke(d, '#a98a5c', 3.5);

/* ------------------------------------------------------------------ rotation and circumduction */
function turning() {
  const A = 'tn-a', r = (x) => txt(x, 24, x < 180 ? 'Rotation' : 'Circumduction', 'middle', 'ttl');
  const body = `<g class="plain">${r(88)}${r(270)}</g>
    ${boneP('M60 92H140', 13)}${dot(56, 92, 13, C.sandSoft, C.sand)}
    <path d="M36 92H164" stroke="${C.sand}" stroke-width="1.8" stroke-dasharray="6 5"/>
    <path d="M112 72A9 20 0 0 1 112 112" fill="none" stroke="${C.moss}" stroke-width="3" marker-end="url(#${A})"/>
    <path d="M206 92L312 62A13 32 0 0 1 312 124Z" fill="${C.moss}" fill-opacity=".14"/><ellipse cx="312" cy="93" rx="13" ry="32" fill="${C.moss}" fill-opacity=".12" stroke="${C.moss}" stroke-width="2" stroke-dasharray="6 5"/>
    ${boneP('M210 92L312 62', 9)}${dot(206, 92, 13, C.sandSoft, C.sand)}<path d="M320 68A13 32 0 0 1 318 118" fill="none" stroke="${C.moss}" stroke-width="3" marker-end="url(#${A})"/>
    <path d="M180 12V196" stroke="${C.line}"/>
    <g class="plain">${txt(88, 152, 'The bone twists', 'middle')}${txt(88, 171, 'on its own long axis', 'middle')}${txt(88, 194, 'e.g. topspin forehand', 'middle', 'sm')}
    ${txt(270, 152, 'The hand draws a circle,', 'middle')}${txt(270, 171, 'the arm traces a cone', 'middle')}${txt(270, 194, 'e.g. cricket bowling', 'middle', 'sm')}</g>`;
  return tall(204, body, arrowDefs(A, C.moss));
}

/* ------------------------------------------------------------------ kicking a ball, phase by phase */
function kick() {
  const man = (hip, sh, head, armA, armB, stand, thigh, foot) => `
    ${stroke(armA, C.faint, 6)}${stroke(stand, C.faint, 9)}${stroke(`M${sh}L${hip}`, C.ink, 10)}${stroke(armB, C.faint, 6)}${dot(...head, 15, C.ink)}${stroke(thigh, C.ink, 9)}${stroke(foot, C.ink, 7)}`;
  const row = (y, title, rows) => `<g class="plain">${txt(172, y + 26, title, 'start', 'ttl')}</g>` +
    rows.map(([n, j, m], i) => `${pin(184, y + 58 + i * 44, n)}${lab(206, y + 56 + i * 44, j)}${lab(206, y + 74 + i * 44, m)}`).join('');
  const body = `
    ${man('84 92', '94 44', [100, 22], 'M94 48L122 66L138 54', 'M94 48L66 62L50 48', 'M84 92L92 136L84 180L102 182', 'M84 92L54 128L24 104', 'M24 104L14 90')}
    ${pin(84, 92, 1)}${pin(54, 128, 2)}<path d="M8 186H158" stroke="${C.line}" stroke-width="3"/><circle cx="126" cy="175" r="9" fill="#fff" stroke="${C.ink}" stroke-width="2"/>
    <g transform="translate(0 208)">${man('66 92', '56 44', [54, 22], 'M56 48L86 60L104 46', 'M56 48L30 66L18 54', 'M66 92L70 136L60 180L78 182', 'M66 92L98 122L126 152', 'M126 152L142 162')}
    ${pin(66, 92, 1)}${pin(98, 122, 2)}${pin(126, 152, 3)}<path d="M8 186H158" stroke="${C.line}" stroke-width="3"/><circle cx="153" cy="168" r="9" fill="#fff" stroke="${C.ink}" stroke-width="2"/></g>
    <path d="M10 200H350" stroke="${C.line}"/>
    ${row(0, 'Preparation', [[1, 'Hip extension', '(gluteals)'], [2, 'Knee flexion', '(hamstrings)']])}
    ${row(208, 'Contact', [[1, 'Hip flexion', '(hip flexors)'], [2, 'Knee extension', '(quadriceps)'], [3, 'Plantar flexion', '(gastrocnemius)']])}`;
  return tall(402, body);
}

/* ------------------------------------------------------------------ concentric, eccentric and isometric in one curl */
function contractions() {
  const A = 'cn-a';
  const arm = (x, hand, rx, ry, cy, ins) => `${boneP(`M${x} 44V146`, 9)}${boneP(`M${x} 152L${hand}`, 9)}${tendon(`M${x + 6} 48L${x + 15} ${cy - ry + 4}M${x + 16} ${cy + ry - 4}L${ins}`)}${belly(x + 16, cy, rx, ry, -4)}
    <g transform="translate(${hand})"><rect x="-6" y="-15" width="12" height="30" rx="4" fill="${C.blue}"/></g>`;
  const col = (x, name, l1, l2, eg) => `${lab(x, 222, name, null, null, 'middle')}<g class="plain">${txt(x, 246, l1, 'middle', 'sm')}${txt(x, 263, l2, 'middle', 'sm')}${txt(x, 290, eg, 'middle', 'em')}</g>`;
  const body = `${arm(14, '80 108', 14, 26, 92, '32 140')}${arrow('M92 170Q110 146 102 122', C.moss, A)}
    ${arm(136, '196 186', 9, 38, 94, '152 158')}${arrow('M216 126Q230 152 218 176', C.moss, A)}
    ${arm(256, '328 152', 11, 32, 94, '278 148')}<path d="M311 118H345M311 124H345" stroke="${C.faint}" stroke-width="2.5"/>
    <path d="M120 24V292M240 24V292" stroke="${C.line}"/>
    ${col(60, 'Concentric', 'muscle works', 'and shortens', 'Lifting')}${col(180, 'Eccentric', 'muscle works', 'and lengthens', 'Lowering slowly')}${col(300, 'Isometric', 'muscle works,', 'length the same', 'Holding still')}`;
  return tall(300, body, arrowDefs(A, C.moss));
}

/* ------------------------------------------------------------------ pathway of blood, one full lap */
function pathway() {
  const A = 'pw-r', B = 'pw-b', L = 94, R = 266, ys = [292, 232, 172, 112];
  const box = (x, y, t, fill, edge) => `<rect x="${x - 78}" y="${y - 20}" width="156" height="40" rx="12" fill="${fill}" stroke="${edge}" stroke-width="2"/>${lab(x, y + 5, t, null, null, 'middle')}`;
  const wide = (y, t, s) => `<rect x="70" y="${y - 24}" width="220" height="48" rx="16" fill="${C.sandSoft}" stroke="${C.sand}" stroke-width="2"/><g class="plain">${txt(180, y - 2, t, 'middle', 'ttl')}${txt(180, y + 16, s, 'middle', 'sm')}</g>`;
  const left = ['Vena cava', 'Right atrium', 'Right ventricle', 'Pulmonary artery'], right = ['Aorta', 'Left ventricle', 'Left atrium', 'Pulmonary vein'];
  const body = `${wide(40, 'Lungs', 'pick up oxygen, drop off CO₂')}${wide(366, 'Body and muscles', 'use oxygen, make CO₂')}
    ${left.map((t, i) => box(L, ys[i], t, C.blueSoft, C.blue)).join('')}${right.map((t, i) => box(R, ys[i], t, C.redSoft, C.red)).join('')}
    ${ys.slice(0, 3).map((y) => arrow(`M${L} ${y - 21}V${y - 37}`, C.blue, B)).join('')}${ys.slice(0, 3).map((y) => arrow(`M${R} ${y - 39}V${y - 23}`, C.red, A)).join('')}
    ${arrow(`M${L} 91V67`, C.blue, B)}${arrow(`M${R} 65V89`, C.red, A)}${arrow(`M${R} 313V339`, C.red, A)}${arrow(`M${L} 341V315`, C.blue, B)}`;
  return tall(396, body, arrowDefs(A, C.red) + arrowDefs(B, C.blue));
}

/* ------------------------------------------------------------------ artery, capillary, vein */
function vessels() {
  const cell = (cx, cy, r, n) => { let s = ''; for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI; s += dot((cx + r * Math.cos(a)).toFixed(1), (cy + r * Math.sin(a)).toFixed(1), 1.6, '#8f3f2e'); } return s; };
  const row = (y, name, lines) => `${lab(138, y - 24, name)}${lines.map((l, i) => lab(138, y + i * 20, l)).join('')}`;
  const body = `
    ${dot(70, 72, 47, C.muscle, '#8f3f2e')}<circle cx="70" cy="72" r="33" fill="none" stroke="#e9b7a8" stroke-width="2"/>${dot(70, 72, 19, '#fff', '#8f3f2e')}${dot(70, 72, 12, C.redSoft)}
    ${dot(70, 180, 13, '#fff', C.muscle)}${cell(70, 180, 13, 7)}${dot(70, 180, 7, C.redSoft)}
    ${dot(70, 290, 47, '#e3b3a7', '#8f3f2e')}${dot(70, 290, 38, '#fff', '#8f3f2e')}${dot(70, 290, 32, C.blueSoft)}
    <path d="M10 134H350M10 226H350" stroke="${C.line}"/>
    <path d="M22 356H338V404H22Z" fill="${C.blueSoft}"/><path d="M22 356H338M22 404H338" stroke="#8f3f2e" stroke-width="5"/><path d="M118 358Q150 366 164 374M118 402Q150 394 164 386" fill="none" stroke="#8f3f2e" stroke-width="4" stroke-linecap="round"/>${arrow('M40 380H98', C.blue, 'vs-a')}${arrow('M184 380H242', C.blue, 'vs-a')}
    <g class="plain">${txt(254, 385, 'to the heart', 'start', 'sm')}${txt(180, 424, 'A vein cut along its length: the valve opens one way', 'middle', 'sm')}</g>
    ${row(66, 'Artery', ['Thick, muscular, elastic wall', 'Small lumen (inside space)', 'High pressure, away from heart'])}
    ${row(182, 'Capillary', ['Wall one cell thick', 'Gases swap here'])}
    ${row(282, 'Vein', ['Thin wall, large lumen', 'Valves stop backflow', 'Low pressure, back to heart'])}`;
  return tall(432, body, arrowDefs('vs-a', C.blue));
}

/* ------------------------------------------------------------------ where the blood goes: rest and hard exercise */
function shunt() {
  const y0 = 262, h = 212, w = 78;
  const bar = (x, parts) => { let y = y0; return parts.map(([v, fill, t]) => { const k = v / 100 * h; y -= k; return `<rect x="${x}" y="${y.toFixed(1)}" width="${w}" height="${k.toFixed(1)}" fill="${fill}" stroke="#fff" stroke-width="1.5"/>${txt(x + w / 2, y + k / 2 + 5, t, 'middle', k < 20 ? 'sm' : 'em')}`; }).join(''); };
  const body = `<g class="plain">${txt(65, 286, 'At rest', 'middle', 'ttl')}${txt(65, 304, 'about 5 l/min', 'middle', 'sm')}${txt(195, 286, 'Hard exercise', 'middle', 'ttl')}${txt(195, 304, 'about 25 l/min', 'middle', 'sm')}
    ${txt(4, 28, 'Share of the blood pumped each minute', 'start', 'em')}
    ${bar(26, [[20, '#e2a594', '20%'], [25, '#e7d3a4', '25%'], [55, '#dfe6d3', '55%']])}${bar(156, [[84, '#e2a594', '84%'], [4, '#e7d3a4', ''], [12, '#dfe6d3', '12%']])}
    <path d="M104 ${y0 - .2 * h}L156 ${y0 - .84 * h}M104 ${y0 - .45 * h}L156 ${y0 - .88 * h}" stroke="${C.faint}" stroke-width="1.4" stroke-dasharray="5 4"/></g>
    ${lab(246, 66, 'Other organs', 232, 62)}${lab(246, 98, 'Digestion: 4%', 232, 80)}${lab(246, 118, 'vasoconstriction')}${lab(246, 188, 'Muscles: 84%', 232, 184)}${lab(246, 208, 'vasodilation')}`;
  return tall(314, body);
}

/* ------------------------------------------------------------------ breathing in and out */
function breathe() {
  const A = 'br-a', B = 'br-b';
  const chest = (x, w, dia, air) => { let ribs = '';
    // ribs hang from the middle; breathing out they slope further down
    const drop = w > 58 ? 12 : 24;
    for (let i = 0; i < 5; i++) { const y = 100 + i * 19, k = w - 4 + Math.min(i, 2) * 2; ribs += [-1, 1].map((q) => `<path d="M${x + q * 13} ${y}Q${x + q * k} ${y - 6} ${x + q * k} ${y + drop}" fill="none" stroke="${C.boneEdge}" stroke-opacity=".75" stroke-width="4.5" stroke-linecap="round"/>`).join(''); }
    return `<path d="M${x - 7} 46V88L${x - 24} 104M${x + 7} 46V88L${x + 24} 104M${x - 9} 104L${x} 96L${x + 9} 104" fill="none" stroke="${C.mid}" stroke-width="3"/>
      <path d="M${x - 10} 92C${x - 34} 78 ${x - w + 12} 104 ${x - w + 10} ${dia[1] - 6}Q${x - 30} ${dia[0] - 6} ${x - 10} ${dia[0] - 4}Z" fill="${C.redSoft}" stroke="${C.red}" stroke-width="1.8"/><path d="M${x + 10} 92C${x + 34} 78 ${x + w - 12} 104 ${x + w - 10} ${dia[1] - 6}Q${x + 30} ${dia[0] - 6} ${x + 10} ${dia[0] - 4}Z" fill="${C.redSoft}" stroke="${C.red}" stroke-width="1.8"/>${ribs}
      <path d="M${x - w - 2} ${dia[1] + 4}Q${x} ${2 * dia[0] - dia[1] + 4} ${x + w + 2} ${dia[1] + 4}" fill="none" stroke="${C.muscle}" stroke-width="8" stroke-linecap="round"/>${arrow(air, C.moss, A, 4)}`; };
  const step = (x, y, t) => lab(x, y, t, null, null, 'middle');
  const body = `<g class="plain">${txt(90, 20, 'Breathing in', 'middle', 'ttl')}${txt(270, 20, 'Breathing out', 'middle', 'ttl')}</g>
    ${chest(90, 66, [202, 208], 'M90 32V62')}${chest(270, 54, [176, 208], 'M270 64V34')}
    ${arrow('M18 120L6 108', C.sand, B)}${arrow('M162 120L174 108', C.sand, B)}${arrow('M202 108L211 120', C.sand, B)}${arrow('M338 108L329 120', C.sand, B)}${arrow('M90 186V199', C.sand, B)}${arrow('M270 200V184', C.sand, B)}
    <path d="M180 10V346" stroke="${C.line}"/>
    ${step(90, 244, 'Diaphragm flattens')}${step(90, 270, 'Ribs move up and out')}${step(90, 296, 'Chest gets bigger')}${step(90, 322, 'Pressure falls')}
    ${step(270, 244, 'Diaphragm domes up')}${step(270, 270, 'Ribs move down and in')}${step(270, 296, 'Chest gets smaller')}${step(270, 322, 'Pressure rises')}
    <g class="plain">${txt(90, 344, 'so air rushes in', 'middle', 'em')}${txt(270, 344, 'so air is pushed out', 'middle', 'em')}</g>`;
  return tall(354, body, arrowDefs(A, C.moss) + arrowDefs(B, C.sand));
}

/* ------------------------------------------------------------------ duration and intensity */
function effort() {
  const x0 = 34, x1 = 348, y0 = 262, y1 = 34;
  const ev = (x, y, t, a = 'start') => `${dot(x, y, 6, C.ink)}${txt(x + (a === 'start' ? 11 : a === 'end' ? -11 : 0), y + 5, t, a, 'em')}`;
  const body = `<path d="M${x0} ${y1}H210L${x0} 170Z" fill="${C.sandSoft}"/><path d="M${x1} ${y0}H120L${x1} 110Z" fill="${C.mossSoft}"/>
    <g class="plain"><path d="M${x0} ${y1}V${y0}H${x1}" fill="none" stroke="${C.ink}" stroke-width="2"/>${txt(191, y0 + 24, 'Duration: short to long', 'middle', 'ax')}<text class="ax" transform="translate(20 148) rotate(-90)" text-anchor="middle">Intensity: low to high</text>
    ${ev(52, 60, '100 m sprint')}${ev(46, 84, 'Gymnastics vault')}${ev(84, 112, '400 m')}${ev(330, 236, 'Marathon', 'end')}${ev(312, 208, '2-hour bike ride', 'end')}
    <path d="M112 160L212 188" stroke="${C.blue}" stroke-width="24" stroke-opacity=".2" stroke-linecap="round"/>${txt(162, 179, 'Football, hockey', 'middle', 'em')}</g>
    ${lab(44, 28, 'Mainly anaerobic')}${lab(340, 134, 'Mainly aerobic', null, null, 'end')}${lab(150, 146, 'A mix of both')}`;
  return tall(296, body);
}

/* ------------------------------------------------------------------ three time scales */
function timescales() {
  const row = (y, name, when, fx) => `${dot(18, y, 9, C.moss, '#fff')}<g class="plain">${txt(40, y + 5, name, 'start', 'ttl')}${txt(352, y + 5, when, 'end', 'sm')}</g>${fx.map((t, i) => lab(40, y + 30 + i * 22, t)).join('')}`;
  const body = `<path d="M18 24V300" stroke="${C.line}" stroke-width="4"/>
    ${row(24, 'Immediate', 'during exercise', ['Hot, sweaty, red skin', 'Deeper and faster breathing', 'Higher heart rate'])}
    ${row(128, 'Short-term', 'up to 36 hours after', ['Tiredness, light-headedness, nausea', 'Aching (DOMS) and cramp'])}
    ${row(210, 'Long-term', 'months and years', ['Body shape, strength, speed, suppleness', 'Muscular endurance, stamina', 'Bigger heart (hypertrophy)', 'Lower resting heart rate'])}`;
  return tall(312, body);
}

/* ------------------------------------------------------------------ resting heart before and after a year of training */
function trainedHeart() {
  // each dot is one beat in ten seconds at rest; its area follows the stroke volume
  const drops = (y, bpm, sv) => { const n = bpm / 6, r = Math.sqrt(sv) * 1.32; let s = '';
    for (let i = 0; i < Math.ceil(n); i++) s += dot((22 + i * (318 / n)).toFixed(1), y, r.toFixed(1), C.red); return s + `<path d="M8 ${y + 20}H352" stroke="${C.line}" stroke-width="2"/>`; };
  const ht = (cx, cy, k) => `<g transform="translate(${cx} ${cy}) scale(${k})"><path d="M0 34C-44 6 -38 -30 -16 -30C-6 -30 0 -22 0 -18C0 -22 6 -30 16 -30C38 -30 44 6 0 34Z" fill="${C.muscle}" stroke="#8f3f2e" stroke-width="2"/><ellipse cx="9" cy="-1" rx="9" ry="15" transform="rotate(14)" fill="${C.redSoft}"/></g>`;
  const row = (y, t, k, bpm, sv, q) => `<g class="plain">${txt(6, y + 16, t, 'start', 'ttl')}</g>${ht(46, y + 66, k)}
    ${lab(110, y + 44, `Stroke volume ${sv} ml`)}${lab(110, y + 66, `Resting heart rate ${bpm} bpm`)}${lab(110, y + 88, `${sv} × ${bpm} = about ${q} l/min`)}${drops(y + 126, bpm, sv)}`;
  return tall(336, `${row(0, 'Before training', .86, 72, 70, 5)}<path d="M6 160H354" stroke="${C.line}"/>${row(166, 'After a year of endurance training', 1.08, 58, 87, 5)}<g class="plain">${txt(180, 330, 'One dot for each beat in 10 seconds at rest', 'middle', 'sm')}</g>`);
}

/* ------------------------------------------------------------------ the three levers in the body */
function strip(y, F, E, L) {
  const seg = (a, b, yy, t) => { const lo = Math.min(a, b), hi = Math.max(a, b), m = (lo + hi) / 2; return `<path d="M${lo} ${yy}H${hi}M${lo} ${yy - 5}v10M${hi} ${yy - 5}v10" stroke="${C.mid}" stroke-width="1.5"/>${txt(hi + 8, yy + 5, t, 'start', 'sm')}`; };
  return `<path d="M20 ${y - 40}H340" stroke="${C.line}"/><g class="plain"><path d="M${Math.min(F, E, L) - 14} ${y}H${Math.max(F, E, L) + 14}" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><path d="M${F} ${y + 4}l-11 18h22z" fill="${C.sand}"/>${seg(F, E, y + 36, 'effort arm')}${seg(F, L, y + 58, 'weight arm')}</g>
    ${lab(F, y - 12, 'F', null, null, 'middle')}${lab(E, y - 12, 'E', null, null, 'middle')}${lab(L, y - 12, 'L', null, null, 'middle')}`;
}
function lever1() {
  const A = 'l1-a', B = 'l1-b';
  const body = `<g fill="${C.sandSoft}">${dot(196, 196, 25, '#eee7d5')}<path d="M110 246Q116 224 160 222H200Q240 224 246 246Z" fill="#eee7d5"/></g>
    ${boneP('M150 226V92', 12)}${tendon('M124 90L128 116M132 206L142 228')}${belly(128, 160, 13, 47)}${boneP('M118 84H268', 11)}
    ${dot(150, 86, 8, C.sand, '#fff')}<circle cx="282" cy="66" r="25" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/><path d="M282 52l12 9-5 14h-14l-5-14z" fill="${C.ink}" fill-opacity=".8"/>
    ${arrow('M98 86V136', C.moss, A, 5)}${arrow('M282 100V146', C.blue, B, 5)}
    ${lab(8, 28, 'Effort: triceps pulls')}${lab(8, 48, 'down on the elbow tip', 118, 80)}
    ${lab(166, 128, 'Fulcrum: elbow', 153, 90)}${lab(282, 168, 'Load: ball', null, null, 'middle')}${lab(282, 188, 'and forearm', null, null, 'middle')}`;
  return tall(368, body + strip(294, 150, 118, 282), arrowDefs(A, C.moss) + arrowDefs(B, C.blue));
}
function lever2() {
  const A = 'l2-a', B = 'l2-b';
  const body = `<path d="M20 196H340" stroke="${C.line}" stroke-width="4"/>
    ${boneP('M196 112L190 14', 14)}${boneP('M208 116L206 14', 6)}${tendon('M238 134Q234 100 226 84')}${belly(224, 48, 15, 42, -4)}
    <path d="M58 190Q56 180 72 178L98 172L172 120Q186 108 206 112L236 124Q250 134 242 148Q234 158 218 152L186 160L112 190Q84 196 58 190Z" fill="${C.bone}" stroke="${C.boneEdge}" stroke-width="2.5"/>
    ${dot(100, 184, 8, C.sand, '#fff')}${dot(196, 122, 6, C.blue, '#fff')}
    ${arrow('M264 148V94', C.moss, A, 5)}${arrow('M160 44V98', C.blue, B, 5)}
    ${lab(152, 40, 'Load: body', null, null, 'end')}${lab(152, 60, 'weight, down', null, null, 'end')}${lab(152, 80, 'through the ankle', null, null, 'end')}
    ${lab(246, 170, 'Effort: calf')}${lab(246, 188, '(gastrocnemius)')}${lab(112, 222, 'Fulcrum: ball of the foot', 101, 192, 'middle')}`;
  return tall(368, body + strip(294, 100, 240, 196), arrowDefs(A, C.moss) + arrowDefs(B, C.blue));
}
function lever3() {
  const A = 'l3-a', B = 'l3-b';
  const body = `${boneP('M84 20V152', 13)}${tendon('M92 26L104 44M110 122L120 152')}${belly(107, 84, 16, 44, -3)}${boneP('M84 160H286', 11)}
    ${dot(84, 160, 8, C.sand, '#fff')}<rect x="270" y="126" width="14" height="68" rx="5" fill="${C.blue}"/><rect x="290" y="126" width="14" height="68" rx="5" fill="${C.blue}"/><path d="M262 160H312" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    ${arrow('M146 146V96', C.moss, A, 5)}${arrow('M287 200V234', C.blue, B, 5)}
    ${lab(160, 82, 'Effort: biceps pulls up')}${lab(160, 102, 'just past the elbow')}${lab(100, 208, 'Fulcrum: elbow', 86, 168, 'middle')}${lab(270, 210, 'Load: weight', null, null, 'end')}${lab(270, 230, 'and forearm', null, null, 'end')}`;
  return tall(368, body + strip(294, 84, 120, 287), arrowDefs(A, C.moss) + arrowDefs(B, C.blue));
}

/* ------------------------------------------------------------------ three actions, three pairings */
function actions() {
  const A = 'ac-a';
  const row = (y, name, pl, ax, mv) => `<g class="plain">${txt(168, y + 28, name, 'start', 'ttl')}${txt(168, y + 48, mv, 'start', 'sm')}</g>${lab(168, y + 74, pl)}${lab(168, y + 96, ax)}`;
  const body = `
    ${dot(80, 40, 11, C.ink)}${stroke('M72 50Q50 62 58 84L92 78L76 60L98 56', C.ink, 7)}${stroke('M66 58L84 74', C.faint, 5)}
    <path d="M124 74A46 46 0 1 1 100 26" fill="none" stroke="${C.moss}" stroke-width="3" marker-end="url(#${A})"/>${dot(76, 66, 6, C.sand, '#fff')}
    <g transform="translate(78 178) rotate(38)">${dot(0, -40, 10, C.ink)}${stroke('M0 -28V10M0 -22L-24 -46M0 -22L24 -46M0 10L-22 44M0 10L22 44', C.ink, 6)}${dot(0, -4, 6, C.sand, '#fff')}</g>
    <path d="M26 162A54 54 0 0 1 62 126" fill="none" stroke="${C.moss}" stroke-width="3" marker-end="url(#${A})"/><path d="M130 194A54 54 0 0 1 96 229" fill="none" stroke="${C.moss}" stroke-width="3" marker-end="url(#${A})"/>
    <path d="M78 246V356" stroke="${C.sand}" stroke-width="3" stroke-dasharray="8 6"/>${dot(78, 266, 10, C.ink)}${stroke('M78 278V316M78 284L92 294L82 302M78 284L64 294L74 302M78 316L76 346M78 316L90 330L78 336', C.ink, 6)}
    <path d="M44 304A36 11 0 1 0 112 304" fill="none" stroke="${C.moss}" stroke-width="3" marker-end="url(#${A})"/>
    <path d="M10 120H350M10 240H350" stroke="${C.line}"/>
    ${row(0, 'Tucked somersault', 'Sagittal plane', 'Transverse axis', 'forwards, head over heels')}${row(120, 'Cartwheel', 'Frontal plane', 'Sagittal axis', 'sideways, like a wheel')}${row(240, 'Spin on the spot', 'Transverse plane', 'Longitudinal axis', 'turning round')}`;
  return tall(360, body, arrowDefs(A, C.moss));
}

/* ------------------------------------------------------------------ reaction time is not speed */
function reaction() {
  const x0 = 24, g = 24, m = 128, f = 336, y = 104;
  const run = (x, d) => stroke(d, C.ink, 5) ;
  const body = `${dot(74, 47, 8, C.ink)}${run(0, 'M68 54L44 52L52 68L40 78M44 52L30 62L22 78M66 56L70 78')}
    ${dot(152, 26, 8, C.ink)}${run(0, 'M148 34L130 52L142 60L136 74M130 52L112 62L100 76M146 38L160 48L170 42M146 38L132 32L122 40')}
    ${dot(322, 24, 8, C.ink)}${run(0, 'M318 33L306 54L320 62L314 78M306 54L292 64L278 58M316 37L330 46L340 38M316 37L302 34L296 44')}<path d="M346 14V84" stroke="${C.sand}" stroke-width="3" stroke-dasharray="6 5"/>
    <path d="M${x0} ${y}H346" stroke="${C.line}" stroke-width="3"/>
    <rect x="${g}" y="${y - 12}" width="${m - g}" height="24" rx="6" fill="${C.sandSoft}" stroke="${C.sand}" stroke-width="2"/><rect x="${m}" y="${y - 12}" width="${f - m + 10}" height="24" rx="6" fill="${C.mossSoft}" stroke="${C.moss}" stroke-width="2"/>
    ${lab(76, y + 38, 'Reaction time', null, null, 'middle')}${lab(238, y + 38, 'Movement time (speed)', null, null, 'middle')}
    <g class="plain">${txt(24, y + 66, 'Gun fires', 'start', 'em')}${txt(24, y + 83, '(the stimulus)', 'start', 'sm')}${txt(136, y + 66, 'First movement', 'start', 'em')}${txt(346, y + 66, 'Finish line', 'end', 'em')}<path d="M${g} ${y + 12}V${y + 50}M${m} ${y + 12}V${y + 70}M346 ${y + 12}V${y + 50}" stroke="${C.faint}" stroke-width="1.4" stroke-dasharray="4 4"/></g>`;
  return tall(200, body);
}

/* ------------------------------------------------------------------ Illinois agility run course */
function illinois() {
  const A = 'il-a', x1 = 110, x2 = 180, x3 = 250, top = 62, bot = 342;
  const cone = (x, y) => `<path d="M${x} ${y - 9}L${x + 8} ${y + 7}H${x - 8}Z" fill="${C.sand}" stroke="#fff" stroke-width="1.2"/>`;
  const cy = [0, 1, 2, 3].map((i) => bot - i * (bot - top) / 3);
  const weave = (sign) => { const p = []; for (let y = bot; y >= top - 6; y -= 4) p.push([x2 + sign * 19 * Math.sin((bot - y) / (bot - top) * 3 * Math.PI + Math.PI / 2), y]); return p; };
  const up = weave(-1), down = weave(1).reverse();
  const body = `<rect x="${x1}" y="${top}" width="${x3 - x1}" height="${bot - top}" fill="#f4f7ec"/>
    ${arrow(`M${x1} ${bot - 6}V${top - 2}`, C.moss, A)}${arrow(`M${x1 + 6} ${top - 8}L${x2 - 22} ${bot - 16}`, C.moss, A)}
    ${stroke(poly(up) + `Q${x2 + 12} ${top - 20} ${x2} ${top - 18}`, C.moss, 2.6)}${stroke(`M${x2} ${top - 18}Q${x2 - 12} ${top - 20} ${down[0][0].toFixed(1)} ${down[0][1]}`, C.blue, 2.6, ' stroke-dasharray="7 5"')}${stroke(poly(down), C.blue, 2.6, ' stroke-dasharray="7 5"')}
    ${arrow(`M${x2 + 20} ${bot - 12}L${x3 - 6} ${top + 4}`, C.moss, A)}${arrow(`M${x3 + 2} ${top - 4}V${bot - 14}`, C.moss, A)}
    ${cy.map((y) => cone(x2, y)).join('')}${[[x1, bot], [x1, top], [x3, bot], [x3, top]].map(([x, y]) => cone(x, y)).join('')}
    <g class="plain"><path d="M${x1} 16H${x3}M${x1} 11v10M${x3} 11v10M312 ${top}V${bot}M307 ${top}h10M307 ${bot}h10" stroke="${C.mid}" stroke-width="1.5"/></g>
    ${lab(x2, 34, '5 m wide', null, null, 'middle')}${lab(320, 206, '10 m')}
    ${lab(96, 334, 'Start: lie', null, null, 'end')}${lab(96, 354, 'face down', null, null, 'end')}${lab(262, 354, 'Finish')}
    ${lab(94, 166, 'Weave in', 158, 190, 'end')}${lab(94, 186, 'and out of the', null, null, 'end')}${lab(94, 206, 'centre cones,', null, null, 'end')}${lab(94, 226, 'up and back', null, null, 'end')}`;
  return tall(368, body, arrowDefs(A, C.moss));
}

/* ------------------------------------------------------------------ fitness tests at a glance */
function testSetups() {
  const A = 'ts-a', S = (d, w = 5) => stroke(d, C.ink, w), H = (x, y) => dot(x, y, 8, C.ink);
  const two = (a, b, y, t) => `<path d="M${a} ${y}H${b}M${a} ${y - 5}v10M${b} ${y - 5}v10" stroke="${C.mid}" stroke-width="1.5"/>${txt((a + b) / 2, y + 17, t, 'middle', 'sm')}`;
  const cells = [
    ['Stork stand', 'Balance', `${H(88, 14)}${S('M88 23V50M88 28L74 38L84 46M88 28L102 38L92 46M88 50V80M88 50L104 60L90 66M88 80H94')}`],
    ['Wall toss', 'Coordination', `<rect x="28" y="6" width="9" height="76" fill="${C.faint}"/>${H(126, 14)}${S('M126 23V52M126 28L104 34M126 30L108 44M126 52L118 82M126 52L134 82')}<path d="M96 32Q66 14 42 34" fill="none" stroke="${C.moss}" stroke-width="2.4" stroke-dasharray="5 4" marker-end="url(#${A})"/>${dot(100, 32, 4, C.sand)}${two(38, 122, 90, '2 m')}`],
    ['Multi-stage fitness', 'Cardiovascular endurance', `<path d="M26 20V80M154 20V80" stroke="${C.sand}" stroke-width="3"/>${H(82, 18)}${S('M79 26L74 48L88 56L84 72M74 48L64 62L50 60M78 30L92 38L100 32M78 30L64 32L60 42')}${arrow('M112 40H144', C.moss, A, 2.4)}${arrow('M144 58H112', C.moss, A, 2.4)}${two(26, 154, 88, '20 m')}`],
    ['Sit and reach', 'Flexibility', `${H(78, 30)}${S('M72 38L48 74H116M72 42L120 54')}<rect x="120" y="50" width="34" height="32" rx="3" fill="${C.sandSoft}" stroke="${C.sand}" stroke-width="2"/><path d="M112 50H156" stroke="${C.sand}" stroke-width="3"/>`],
    ['Vertical jump', 'Power', `<rect x="122" y="2" width="8" height="92" fill="${C.faint}"/><path d="M106 10H122M106 38H122" stroke="${C.sand}" stroke-width="2.5"/>${H(88, 28)}${S('M90 37V60M90 42L114 12M90 42L76 54M90 60L82 74L86 84M90 60L96 74L94 86')}${arrow('M56 74V34', C.moss, A)}<path d="M140 10V38M135 10h10M135 38h10" stroke="${C.mid}" stroke-width="1.5"/>${txt(148, 29, 'cm', 'start', 'sm')}`],
    ['Ruler drop', 'Reaction time', `<rect x="82" y="4" width="13" height="80" rx="2" fill="${C.sandSoft}" stroke="${C.sand}" stroke-width="2"/><path d="M82 16h6M82 28h6M82 40h6M82 52h6M82 64h6" stroke="${C.sand}" stroke-width="1.5"/>${S('M34 84H56Q70 84 77 77', 8)}${S('M56 92Q90 100 100 78', 7)}${arrow('M116 20V58', C.moss, A)}`],
    ['One rep max', 'Maximal strength', `${H(90, 36)}${S('M90 45V64M90 48L72 36L66 16M90 48L108 36L114 16M90 64L80 88M90 64L100 88')}<path d="M34 14H146" stroke="${C.mid}" stroke-width="4"/><path d="M36 0V28M46 4V24M144 0V28M134 4V24" stroke="${C.blue}" stroke-width="7" stroke-linecap="round"/>`],
    ['30 metre sprint', 'Speed', `<path d="M26 20V80M154 20V80" stroke="${C.sand}" stroke-width="3"/>${H(86, 18)}${S('M83 26L76 48L90 56L86 72M76 48L66 62L52 60M82 30L96 38L104 32M82 30L68 32L64 42')}${arrow('M112 48H144', C.moss, A)}${two(26, 154, 88, '30 m')}`],
  ];
  const body = cells.map(([t, c, art], i) => { const x = (i % 2) * 180, y = Math.floor(i / 2) * 166;
    return `<g transform="translate(${x} ${y})"><g class="plain">${txt(90, 18, t, 'middle', 'ttl')}</g><g class="plain" transform="translate(0 30)">${art}</g>${lab(90, 154, c, null, null, 'middle')}</g>`; }).join('');
  return tall(664, body + `<path d="M180 8V656M8 164H352M8 330H352M8 496H352" stroke="${C.line}"/>`, arrowDefs(A, C.moss));
}

/* ------------------------------------------------------------------ how hard, how long: three training methods */
function intensity() {
  const x0 = 30, x1 = 350;
  const g = (y, d, name, note, fill) => `<g class="plain"><path d="M${x0} ${y}V${y + 78}H${x1}" fill="none" stroke="${C.ink}" stroke-width="1.8"/><path d="${d}L${x1 - 6} ${y + 77}L${x0 + 2} ${y + 77}Z" fill="${fill}" fill-opacity=".6"/><path d="${d}" fill="none" stroke="${C.moss}" stroke-width="3" stroke-linejoin="round"/><text class="sm" transform="translate(20 ${y + 39}) rotate(-90)" text-anchor="middle">Intensity</text>${txt(x1, y + 96, note, 'end', 'sm')}</g>${lab(x0 + 7, y + 97, name)}`;
  const Y = (y, v) => y + 76 - v * 70;
  const c = 18, f = 138, n = 258;
  const cont = `M${x0 + 2} ${Y(c, .1)}L52 ${Y(c, .55)}H${x1 - 6}`;
  const fart = [[32, .1], [46, .5], [92, .5], [102, .95], [124, .95], [134, .3], [160, .3], [172, .55], [214, .55], [226, .8], [262, .85], [274, .4], [300, .4], [306, 1], [320, 1], [328, .45], [344, .45]];
  let i = `M32 ${Y(n, .15)}`; for (let k = 0; k < 6; k++) { const a = 38 + k * 52; i += `L${a} ${Y(n, .95)}L${a + 22} ${Y(n, .95)}L${a + 28} ${Y(n, .2)}L${Math.min(a + 46, 344)} ${Y(n, .2)}`; }
  return tall(384, g(c, cont, 'Continuous', 'steady, 20 minutes or more, no rest', C.mossSoft) + g(f, poly(fart.map(([x, v]) => [x, Y(f, v)])), 'Fartlek', 'speed or terrain keeps changing', C.sandSoft) + g(n, i, 'Interval', 'work, rest, work, rest', C.redSoft) + `<g class="plain">${txt(190, 376, 'Time', 'middle', 'ax')}</g>`);
}

/* ------------------------------------------------------------------ a circuit that alternates muscle groups */
function circuit() {
  const A = 'cc-a', legs = [C.mossSoft, C.moss], arms = [C.redSoft, C.red], core = [C.blueSoft, C.blue];
  const st = [[180, 46, 'Squats', 'legs', legs], [292, 106, 'Press-ups', 'arms', arms], [292, 214, 'Sit-ups', 'core', core], [180, 274, 'Step-ups', 'legs', legs], [68, 214, 'Triceps dips', 'arms', arms], [68, 106, 'Plank', 'core', core]];
  const body = st.map(([x, y, t, g, [fill, edge]], i) => `<rect x="${x - 56}" y="${y - 28}" width="112" height="56" rx="14" fill="${fill}" stroke="${edge}" stroke-width="2"/><g class="plain">${txt(x, y - 4, `${i + 1}. ${t}`, 'middle', 'em')}</g>${lab(x, y + 18, g, null, null, 'middle')}`).join('') +
    `${arrow('M238 56Q262 60 272 74', C.mid, A)}${arrow('M292 136V182', C.mid, A)}${arrow('M274 244Q262 262 240 268', C.mid, A)}${arrow('M122 268Q98 262 86 246', C.mid, A)}${arrow('M68 184V138', C.mid, A)}${arrow('M88 76Q98 60 120 54', C.mid, A)}
    <g class="plain">${txt(180, 144, 'Work 40 s', 'middle', 'em')}${txt(180, 164, 'Rest 20 s', 'middle', 'em')}</g>${lab(180, 190, 'Ratio 2:1', null, null, 'middle')}`;
  return tall(314, body, arrowDefs(A, C.mid));
}

/* ------------------------------------------------------------------ one rep max: heavy and few, light and many */
function oneRm() {
  const x0 = 12, w = 336, X = (p) => x0 + p / 100 * w;
  const sets = (x, y, reps, r, gap, col) => [0, 1, 2].map((s) => Array.from({ length: reps }, (_, i) => dot(x + i * gap, y + s * 20, r, col)).join('')).join('');
  const body = `<g class="plain">${txt(x0, 20, 'Leg press, one rep max 80 kg', 'start', 'em')}</g>
    <rect x="${x0}" y="34" width="${X(70) - x0}" height="40" fill="${C.mossSoft}"/><rect x="${X(70)}" y="34" width="${X(100) - X(70)}" height="40" fill="#efc9bd"/><rect x="${x0}" y="34" width="${w}" height="40" fill="none" stroke="${C.ink}" stroke-width="1.6"/>
    <path d="M${X(70)} 26V84" stroke="${C.ink}" stroke-width="2.4"/>
    <g class="plain">${txt(x0, 94, '0 kg', 'start', 'sm')}${txt(X(100), 94, '80 kg', 'end', 'sm')}${txt(X(35), 60, 'lighter', 'middle', 'em')}${txt(X(85), 60, 'heavier', 'middle', 'em')}</g>${lab(X(70), 102, '70% = 56 kg', null, null, 'middle')}
    ${lab(19, 138, 'Muscular endurance')}${lab(19, 160, '3 sets of 12–15 reps')}${sets(20, 182, 14, 4.2, 12, C.moss)}
    ${lab(207, 138, 'Strength / power')}${lab(207, 160, '3 sets of 4–8 reps')}${sets(212, 182, 6, 8.5, 23, C.red)}
    <path d="M194 122V232" stroke="${C.line}"/>`;
  return tall(240, body);
}

/* ------------------------------------------------------------------ a session read against the zones (age 16) */
function hrZones() {
  const x0 = 44, x1 = 352, y0 = 256, y1 = 22, X = (t) => x0 + t * (x1 - x0) / 30, Y = (b) => y0 - (b - 60) * (y0 - y1) / 140;
  const pts = [[0, 74], [2, 98], [4, 112], [5, 118], [6, 138], [7, 146], [9, 149], [13, 150], [14, 150], [15, 170], [16, 177], [17, 174], [18, 156], [19, 150], [20, 171], [21, 179], [22, 175], [23, 152], [24, 134], [26, 112], [28, 98], [30, 90]];
  const band = (a, b, fill) => `<rect x="${x0}" y="${Y(b).toFixed(1)}" width="${x1 - x0}" height="${(Y(a) - Y(b)).toFixed(1)}" fill="${fill}"/>`;
  const body = `${band(60, 122, '#f3f4ee')}${band(122, 163, C.mossSoft)}${band(163, 184, C.sandSoft)}
    <g class="plain"><path d="M${x0} ${y1}V${y0}H${x1}" fill="none" stroke="${C.ink}" stroke-width="2"/>${[60, 122, 163, 184].map((b) => `<path d="M${x0 - 5} ${Y(b)}H${x0}" stroke="${C.ink}"/>${txt(x0 - 8, Y(b) + 5, String(b), 'end', 'sm')}`).join('')}
    ${[0, 10, 20, 30].map((t) => `<path d="M${X(t)} ${y0}v5" stroke="${C.ink}"/>${txt(X(t), y0 + 20, String(t), t === 30 ? 'end' : 'middle', 'sm')}`).join('')}${txt((x0 + x1) / 2, y0 + 40, 'Time (minutes)', 'middle', 'ax')}${txt(4, 14, 'Heart rate (bpm)', 'start', 'ax')}</g>
    <path d="${poly(pts.map(([t, b]) => [X(t), Y(b)]))}" fill="none" stroke="${C.red}" stroke-width="3" stroke-linejoin="round"/>
    ${lab(x0 + 14, Y(172), 'Anaerobic zone')}${lab(X(9), Y(130), 'Aerobic zone')}${lab(X(9), Y(78), 'Below the threshold')}`;
  return tall(304, body);
}

/* ------------------------------------------------------------------ a SMART goal taken apart */
function smart() {
  const rows = [['S', 'Specific', '“As a goal shooter, increase my', 'shooting success in training …”'], ['M', 'Measureable', '“… from 60% to 70% …”', 'a number you can check'], ['A', 'Accepted', '“… agreed with my coach …”', 'player and coach both sign up to it'],
    ['R', 'Realistic', '60% to 70%, not 60% to 100%', 'a challenge, but within reach'], ['T', 'Time-bound', '“… by the end of the six-week block.”', 'a deadline, so it gets reviewed']];
  const body = rows.map(([k, w, a, b], i) => { const y = 10 + i * 76;
    return `<rect x="4" y="${y}" width="352" height="66" rx="14" fill="${i % 2 ? '#f8f9f2' : C.sandSoft}"/><g class="plain">${dot(34, y + 33, 19, C.sand)}<text class="pin big" x="34" y="${y + 40}" text-anchor="middle">${k}</text>${txt(66, y + 42, a, 'start', '')}${txt(66, y + 59, b, 'start', 'sm')}</g>${lab(66, y + 21, w)}`; }).join('');
  return tall(384, body);
}

/* ------------------------------------------------------------------ four kinds of feedback on one free throw */
function feedback() {
  const A = 'fb-a';
  const bubble = (x, y, w, h, tail) => `<path d="M${x + 12} ${y}H${x + w - 12}Q${x + w} ${y} ${x + w} ${y + 12}V${y + h - 12}Q${x + w} ${y + h} ${x + w - 12} ${y + h}H${x + 12}Q${x} ${y + h} ${x} ${y + h - 12}V${y + 12}Q${x} ${y} ${x + 12} ${y}Z" fill="#fff" stroke="${C.mid}" stroke-width="1.6"/><path d="${tail}" fill="#fff" stroke="${C.mid}" stroke-width="1.6"/>`;
  const body = `<path d="M8 262H352" stroke="${C.line}" stroke-width="4"/>
    <path d="M330 262V78" stroke="${C.faint}" stroke-width="6"/><rect x="318" y="60" width="8" height="58" rx="2" fill="${C.mid}"/><path d="M280 104H318" stroke="${C.red}" stroke-width="4"/><path d="M284 106L290 130H308L314 106" fill="none" stroke="${C.faint}" stroke-width="1.8"/>
    <circle cx="234" cy="66" r="11" fill="${C.sand}" stroke="#6e4a12" stroke-width="1.6"/><path d="M190 128Q212 66 222 66" fill="none" stroke="${C.moss}" stroke-width="2.2" stroke-dasharray="5 5"/><path d="M248 66Q284 66 298 92" fill="none" stroke="${C.moss}" stroke-width="2.2" stroke-dasharray="5 5" marker-end="url(#${A})"/>
    ${dot(166, 142, 12, C.ink)}${stroke('M164 156L160 204M162 164L178 154L190 134M162 166L176 168L190 144M160 204L172 230L160 256M160 204L154 232L144 256M160 256H170M144 256H154', C.ink, 7)}
    ${dot(44, 172, 12, C.faint)}${stroke('M44 186V222M44 194L30 212M44 194L62 200M44 222L36 256M44 222L52 256', C.faint, 7)}
    ${bubble(6, 78, 128, 62, 'M48 139L46 154L62 139')}<g class="plain">${txt(70, 100, '“Your shot went in.', 'middle', 'sm')}${txt(70, 116, 'Next time, bend', 'middle', 'sm')}${txt(70, 132, 'your knees more.”', 'middle', 'sm')}</g>
    ${lab(8, 28, 'Extrinsic: from outside')}<g class="plain">${txt(8, 50, 'the coach, video, scoreboard', 'start', 'sm')}</g>
    ${lab(262, 160, 'Knowledge of', 300, 112, 'middle')}${lab(262, 180, 'results: did it', null, null, 'middle')}${lab(262, 200, 'go in?', null, null, 'middle')}
    ${lab(104, 290, 'Knowledge of performance:', 164, 232, 'middle')}${lab(104, 310, 'the technique', null, null, 'middle')}
    ${lab(284, 290, 'Intrinsic: how', 170, 180, 'middle')}${lab(284, 310, 'the shot felt', null, null, 'middle')}`;
  return tall(324, body, arrowDefs(A, C.moss));
}

/* ------------------------------------------------------------------ describing participation figures */
function participation() {
  const x0 = 44, y0 = 236, h = 180, Y = (v) => y0 - v / 60 * h, data = [['16–24', 55], ['25–44', 45], ['45–64', 36], ['65+', 25]];
  const body = `<g class="plain">${txt(4, 20, 'Adults who take part every week (%)', 'start', 'em')}<path d="M${x0} ${Y(60)}V${y0}H352" fill="none" stroke="${C.ink}" stroke-width="2"/>${[0, 20, 40, 60].map((v) => `<path d="M${x0 - 5} ${Y(v)}H${x0}" stroke="${C.ink}"/>${txt(x0 - 9, Y(v) + 5, String(v), 'end', 'sm')}`).join('')}
    ${data.map(([n, v], i) => `<rect x="${x0 + 16 + i * 74}" y="${Y(v)}" width="50" height="${y0 - Y(v)}" fill="${C.moss}" fill-opacity=".75"/>${txt(x0 + 41 + i * 74, Y(v) + 20, `${v}%`, 'middle', 'inv')}${txt(x0 + 41 + i * 74, y0 + 20, n, 'middle', 'sm')}`).join('')}${txt(198, y0 + 42, 'Age group', 'middle', 'ax')}
    <path d="M110 ${Y(55)}H336M326 ${Y(55)}V${Y(25)}M321 ${Y(55)}h10M321 ${Y(25)}h10" stroke="${C.sand}" stroke-width="2" stroke-dasharray="5 4"/></g>
    ${lab(346, 60, '30 percentage points', null, null, 'end')}
    ${lab(11, 306, '1. Describe: falls with age, 55% to 25%')}${lab(11, 330, '2. Calculate: 55 − 25 = 30')}${lab(11, 354, '3. Explain: less free time, health')}`;
  return tall(368, body);
}

/* ------------------------------------------------------------------ blood doping, week by week */
function doping() {
  const x0 = 26, x1 = 350, y0 = 216, base = 120;
  const d = `M${x0 + 4} ${base}H70L76 168C120 168 160 ${base + 4} 206 ${base}H258L264 60H${x1 - 4}`;
  const body = `<g class="plain">${txt(4, 18, 'Red blood cells', 'start', 'ax')}<path d="M${x0} 30V${y0}H${x1}" fill="none" stroke="${C.ink}" stroke-width="2"/><path d="M${x0} ${base}H${x1}" stroke="${C.faint}" stroke-width="1.5" stroke-dasharray="6 5"/>${txt(x1, base + 18, 'normal level', 'end', 'sm')}
    ${txt(74, y0 + 18, 'weeks before', 'middle', 'sm')}${txt(258, y0 + 18, 'just before', 'middle', 'sm')}${txt(326, y0 + 18, 'race', 'middle', 'sm')}</g>
    <path d="M264 60H${x1 - 4}V${base}H258Z" fill="${C.redSoft}"/><path d="${d}" fill="none" stroke="${C.red}" stroke-width="3.5" stroke-linejoin="round"/>
    ${pin(73, 146, 1)}${pin(140, 140, 2)}${pin(261, 90, 3)}${pin(326, 60, 4)}
    ${[['1', 'Blood is taken out and frozen'], ['2', 'The body makes new red blood cells'], ['3', 'The stored blood is put back in'], ['4', 'More red cells, so more oxygen carried']].map(([n, t], i) => `${pin(18, 262 + i * 28, n)}${lab(43, 267 + i * 28, t)}`).join('')}`;
  return tall(362, body);
}

/* ------------------------------------------------------------------ somatotypes */
function somatotypes() {
  // half outlines, mirrored: [shoulder, waist, hip, limb width, height]
  const man = (cx, sh, wa, hp, lw, top) => `<g fill="${C.sandSoft}" stroke="${C.sand}" stroke-width="2" stroke-linejoin="round">
      ${[-1, 1].map((s) => `<path d="M${cx + s * (sh - lw / 2)} ${top + 44}L${cx + s * (Math.max(sh, hp) + lw * .35)} ${top + 116}" stroke="${C.sand}" stroke-width="${lw + 4}" stroke-linecap="round"/><path d="M${cx + s * (sh - lw / 2)} ${top + 44}L${cx + s * (Math.max(sh, hp) + lw * .35)} ${top + 116}" stroke="${C.sandSoft}" stroke-width="${lw}" stroke-linecap="round"/>
        <path d="M${cx + s * hp * .52} ${top + 112}L${cx + s * hp * .56} 208" stroke="${C.sand}" stroke-width="${hp * .8 + 4}" stroke-linecap="round"/><path d="M${cx + s * hp * .52} ${top + 112}L${cx + s * hp * .56} 208" stroke="${C.sandSoft}" stroke-width="${hp * .8}" stroke-linecap="round"/>`).join('')}
      <path d="M${cx - sh} ${top + 40}Q${cx} ${top + 28} ${cx + sh} ${top + 40}Q${cx + wa} ${top + 70} ${cx + wa} ${top + 88}Q${cx + hp} ${top + 104} ${cx + hp} ${top + 122}H${cx - hp}Q${cx - hp} ${top + 104} ${cx - wa} ${top + 88}Q${cx - wa} ${top + 70} ${cx - sh} ${top + 40}Z"/><circle cx="${cx}" cy="${top + 16}" r="15"/></g>`;
  const col = (x, n, a, b, s1, s2) => `${lab(x, 246, n, null, null, 'middle')}<g class="plain">${txt(x, 270, a, 'middle', 'sm')}${txt(x, 287, b, 'middle', 'sm')}</g>${lab(x, 316, s1, null, null, 'middle')}${lab(x, 336, s2, null, null, 'middle')}`;
  const body = `${man(60, 18, 13, 15, 8, 14)}${man(180, 34, 19, 21, 15, 26)}${man(300, 26, 32, 38, 13, 34)}<path d="M8 224H352" stroke="${C.line}" stroke-width="3"/><path d="M120 10V340M240 10V340" stroke="${C.line}"/>
    ${col(60, 'Ectomorph', 'tall and thin,', 'narrow shoulders', 'high jump,', 'marathon')}${col(180, 'Mesomorph', 'wide shoulders,', 'narrow hips', 'sprinting,', 'gymnastics')}${col(300, 'Endomorph', 'wide hips, more', 'body fat', 'shot put,', 'sumo')}`;
  return tall(346, body);
}

/* ------------------------------------------------------------------ energy balance */
function balance() {
  const row = (y, tilt, res, a, b) => { const cx = 92, r = 60, t = tilt * Math.PI / 180, dx = r * Math.cos(t), dy = r * Math.sin(t), py = y + 26;
    const pan = (x, yy, name, big, fill, edge) => `<path d="M${x} ${yy}L${x - 20} ${yy + 26}H${x + 20}Z" fill="none" stroke="${C.faint}" stroke-width="1.6"/><rect x="${x - (big ? 24 : 17)}" y="${yy + 26}" width="${big ? 48 : 34}" height="${big ? 26 : 19}" rx="5" fill="${fill}" stroke="${edge}" stroke-width="1.8"/>${txt(x, yy + (big ? 44 : 40), name, 'middle', 'sm')}`;
    return `<g class="plain"><path d="M${cx} ${py}V${y + 88}M${cx - 26} ${y + 88}H${cx + 26}" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/><path d="M${(cx - dx).toFixed(1)} ${(py - dy).toFixed(1)}L${(cx + dx).toFixed(1)} ${(py + dy).toFixed(1)}" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>${dot(cx, py, 5, C.sand)}
      ${pan(cx - dx, py - dy, 'in', tilt <= 0, C.sandSoft, C.sand)}${pan(cx + dx, py + dy, 'out', tilt >= 0, C.mossSoft, C.moss)}${txt(188, y + 34, a, 'start', 'ttl')}${txt(188, y + 54, b, 'start', 'sm')}</g>${lab(188, y + 80, res)}`; };
  return tall(330, row(4, 0, 'Weight stays the same', 'In = out', 'food matches activity') + row(114, -15, 'Weight goes up', 'In is more than out', 'the extra is stored as fat') + row(224, 15, 'Weight goes down', 'In is less than out', 'stored energy is used') + `<path d="M10 108H350M10 218H350" stroke="${C.line}"/>`);
}

/* ------------------------------------------------------------------ a balanced diet */
function plate() {
  const cx = 112, cy = 158, r = 92, parts = [[57, '#ecd9a6', C.sand], [26, '#dfe6d3', C.moss], [17, '#efc9bd', C.red]];
  let a = -Math.PI / 2; const wedge = parts.map(([v, fill, edge]) => { const b = a + v / 100 * 2 * Math.PI, p = (t) => `${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`; const d = `<path d="M${cx} ${cy}L${p(a)}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${p(b)}Z" fill="${fill}" stroke="#fff" stroke-width="3"/>`; a = b; return d; }).join('');
  const body = `${dot(cx, cy, 106, '#fff', C.line)}${wedge}
    ${lab(230, 96, 'Carbohydrate', 176, 134)}${lab(230, 116, '55–60%')}<g class="plain">${txt(230, 134, 'main fuel at', 'start', 'sm')}${txt(230, 150, 'every intensity', 'start', 'sm')}</g>
    ${lab(230, 236, 'Fat', 84, 214)}${lab(268, 236, '25–30%')}<g class="plain">${txt(230, 254, 'fuel at low intensity', 'start', 'sm')}</g>
    ${lab(8, 20, 'Protein', 74, 118)}${lab(72, 20, '15–20%')}<g class="plain">${txt(146, 20, 'growth and repair of muscle', 'start', 'sm')}</g>`;
  return tall(274, body);
}

// [id, topic, note heading, title, caption, label quiz?, draw]
export const FIGS = [
  ['skeleton', 'skeleton', 'Location of the major bones', 'The major bones', 'The bones AQA names, seen from the front. The radius is on the thumb side; the fibula is the thin outer bone of the lower leg.', true, skeleton],
  ['synovial', 'skeleton', 'Structure of a synovial joint', 'Inside a synovial joint', 'A simplified synovial joint. Cartilage and synovial fluid reduce friction; ligaments hold bone to bone; the capsule encloses the joint.', true, synovial],
  ['movements', 'joints', 'Flexion and extension', 'Movement words at a glance', 'Flexion and extension change the angle at a joint; abduction and adduction move a limb away from or back towards the midline; plantar flexion and dorsiflexion happen at the ankle.', false, movements],
  ['turning', 'joints', 'Rotation and circumduction', 'Rotation and circumduction', 'Both happen at a ball and socket joint such as the shoulder. In rotation the arm stays where it is and twists; in circumduction the whole arm swings round.', false, turning],
  ['kick', 'joints', 'Worked examples from sport', 'Kicking a ball, phase by phase', 'The kicking leg is drawn dark, seen from the side. The muscle in brackets is the agonist, the one that causes the movement.', true, kick],
  ['muscles', 'muscles', 'Location and role of the major muscles', 'The major muscles', 'Where each muscle sits. Rotator cuffs lie over the shoulder blade; latissimus dorsi runs down the side of the back. Shapes are simplified.', true, muscles],
  ['antag', 'muscles', 'Antagonistic muscle action', 'An antagonistic pair at the elbow', 'Muscles can only pull. To bend the elbow the biceps contracts while the triceps relaxes; to straighten it the roles swap.', true, antagonists],
  ['contractions', 'muscles', 'Isometric contraction', 'Three contractions in one bicep curl', 'The biceps works in all three. On the way down it is still pulling, to control the weight, so it is contracting eccentrically and not relaxing.', true, contractions],
  ['heart', 'heart', 'Structure of the heart', 'The heart', 'A simplified heart. Blue carries deoxygenated blood, red oxygenated blood. The left ventricle has the thickest wall because it pumps blood all round the body.', true, heart],
  ['pathway', 'heart', 'Pathway of blood through the heart', 'One full lap of the body', 'Follow the arrows from the body and back again. Blue boxes carry deoxygenated blood, red boxes oxygenated blood.', true, pathway],
  ['circulation', 'heart', 'Double circulation and the cardiac cycle', 'Double circulation', 'Blood goes through the heart twice on each trip round the body: the pulmonary circuit to the lungs and back, and the systemic circuit to the body and back.', true, circulation],
  ['vessels', 'heart', 'Blood vessels', 'Artery, capillary and vein', 'Cut across, and not to scale: a real capillary is far too small to see. Compare the thickness of the wall with the size of the space inside.', true, vessels],
  ['shunt', 'heart', 'Redistribution of blood (vascular shunting)', 'Where the blood goes', 'Typical rounded figures, to show the size of the change. In hard exercise the heart pumps far more blood, and most of it is sent to the working muscles.', true, shunt],
  ['hr', 'heart', 'Interpreting heart rate graphs', 'Heart rate before, during and after exercise', 'A typical response to steady, submaximal exercise. The numbers are an example; read the real values off the axes in a question.', true, hrGraph],
  ['lungs', 'breathing', 'Pathway of air', 'The respiratory system', 'Air passes down the trachea, into a bronchus, along the bronchioles and into the alveoli. The diaphragm and intercostal muscles change the size of the chest.', true, lungs],
  ['alveolus', 'breathing', 'Gaseous exchange at the alveoli', 'Gaseous exchange at an alveolus', 'Oxygen diffuses from the alveolus into the blood and carbon dioxide diffuses the other way, each from high to low concentration.', true, alveolus],
  ['breathe', 'breathing', 'Mechanics of breathing at rest', 'Breathing in and breathing out', 'The diaphragm is the thick band under the lungs. Work down each column: muscles move, the chest changes size, the pressure changes, then the air moves.', true, breathe],
  ['spiro', 'breathing', 'Reading a spirometer trace', 'A spirometer trace, at rest and when exercise starts', 'The example from the notes: TV tidal volume, IRV inspiratory reserve volume, ERV expiratory reserve volume, RV residual volume (shaded: it is never breathed out). In exercise TV rises, IRV falls, ERV falls slightly and RV stays the same.', true, spirometer],
  ['effort', 'energy', 'Deciding if an activity is aerobic or anaerobic', 'Aerobic or anaerobic? Look at both', 'Positions are a guide, not measurements. Always write about duration and intensity together when you justify your answer.', true, effort],
  ['epoc', 'energy', 'Oxygen debt and EPOC', 'Oxygen debt and EPOC', 'After vigorous exercise, oxygen use stays above resting for a while. The shaded area is EPOC: the extra oxygen used to remove lactic acid and recover.', true, epoc],
  ['firstclass', 'levers', 'First class levers', 'First class: elbow extension in a throw-in', 'The arm is overhead with the ball behind the head. The triceps pulls the tip of the elbow down, so the forearm swings up and over, like a seesaw. The gap between E and F is drawn larger than life.', true, lever1],
  ['secondclass', 'levers', 'Second class levers', 'Second class: rising onto the toes', 'The effort arm (toes to heel) is longer than the weight arm (toes to ankle), so the mechanical advantage is above 1.', true, lever2],
  ['thirdclass', 'levers', 'Third class levers', 'Third class: elbow flexion in a bicep curl', 'The biceps attaches just past the elbow, so the effort arm is very short. More effort is needed, but the hand moves fast and far.', true, lever3],
  ['levers', 'levers', 'Drawing and labelling lever diagrams', 'The three classes of lever', 'F fulcrum, L load, E effort. Remember the middle letter with “1, 2, 3: F, L, E”. Mechanical advantage = effort arm ÷ weight arm.', true, levers],
  ['planes', 'planes', 'Summary of the pairings', 'Planes and axes', 'Each plane pairs with one axis: the plane is the sheet the movement happens in, the axis is the pole it turns about.', true, planes],
  ['actions', 'planes', 'More sporting examples of each pairing', 'Three actions to picture in the exam', 'The gold dot or line is the axis. In the first two the axis points straight at you, so you see it as a dot.', true, actions],
  ['zones', 'injury', 'Aerobic and anaerobic training zones', 'Training zones from maximum heart rate', 'The worked example from the notes: 60%, 80% and 90% of 204 bpm, rounded to whole beats per minute.', false, zones],
  ['onerm', 'injury', 'Weight training intensities: one rep max', 'Heavy and few, or light and many', 'The worked example from the notes. Each dot is one rep and each row is one set.', true, oneRm],
  ['hrzones', 'injury', 'Reading heart rate data against the zones', 'A 30-minute session, read against the zones', 'Example data for a 16-year-old (maximum heart rate 204 bpm): a warm up, steady running, two hard efforts, then a cool down.', true, hrZones],
  ['timescales', 'effects', 'Three time scales', 'Immediate, short-term or long-term?', 'A question usually names one time scale, so learn which effects belong to each.', true, timescales],
  ['trained', 'effects', 'Long-term effects on the heart', 'Same blood, fewer beats', 'The example from the notes: 70 ml × 72 = 5,040 ml and 87 ml × 58 = 5,046 ml, so both hearts pump about 5 litres a minute at rest. The trained heart does it with fewer, bigger beats (bigger dots).', true, trainedHeart],
  ['reaction', 'fitness', 'Power, speed and reaction time', 'Reaction time stops when the movement starts', 'Not to scale: a sprinter’s reaction time is only a small fraction of a second.', true, reaction],
  ['illinois', 'testing', 'Tests for agility, balance, coordination and cardiovascular endurance', 'The Illinois agility run', 'Up the left side, back to the middle, weave up (green) and back (blue dashes) through the four centre cones, up to the far right cone, then sprint home.', true, illinois],
  ['setups', 'testing', 'Quick summary: test, component and score', 'Which component does each test measure?', 'Eight of the eleven tests AQA names. The sketches show the main measurement, not every rule.', true, testSetups],
  ['intensity', 'training', 'Interval training and high intensity interval training (HIIT)', 'Three training methods, three shapes', 'Sketch graphs of how hard the performer works. Only interval training has planned rest periods.', true, intensity],
  ['circuit', 'training', 'Planning a circuit', 'A six-station circuit', 'Neighbouring stations use different muscles, so one group recovers while the next works. One lap takes 6 × 60 s = 6 minutes.', true, circuit],
  ['smart', 'goals', 'Writing and reviewing a SMART goal', 'One goal, five checks', 'The netball goal from the notes, taken apart. Say what each letter stands for before you show it.', true, smart],
  ['continua', 'skills', 'Classifying skills on a continuum', 'The four skill continua', 'The examples sit near the ends. Most skills fall somewhere between, and must be justified for the situation.', false, continua],
  ['ipmodel', 'info', 'The basic information processing model', 'The information processing model', 'Input, decision making, output and feedback form a loop. Decision making compares the situation in short-term memory with what is stored in long-term memory.', false, ipModel],
  ['feedback', 'info', 'Types of feedback', 'Four kinds of feedback on one free throw', 'What the coach says here is extrinsic. It holds both knowledge of results (“went in”) and knowledge of performance (“bend your knees more”).', true, feedback],
  ['invertedu', 'mental', 'The inverted-U theory', 'The inverted-U theory', 'Performance is best at moderate (optimal) arousal. The dashed curves show that fine skills peak at lower arousal and gross skills at higher arousal.', true, invertedU],
  ['golden', 'commercial', 'Commercialisation and the golden triangle', 'The golden triangle', 'Each arrow shows what one side gives the other. Sport, the media and sponsors all benefit, so the links run both ways.', true, golden],
  ['participation', 'engagement', 'Reading participation data', 'Describe it, calculate it, explain it', 'Made-up figures for practice. A gap between two percentages is given in percentage points.', true, participation],
  ['doping', 'ethics', 'Blood doping', 'What blood doping does to red blood cells', 'A sketch, not real data. The extra red blood cells also make the blood thicker, which raises the risk of clots and heart attack.', true, doping],
  ['somato', 'health', 'Somatotypes', 'The three extreme somatotypes', 'Most people are a mix. To justify a choice, name the feature, then say how it helps in that sport.', true, somatotypes],
  ['balance', 'diet', 'Energy use and energy balance', 'Energy in against energy out', 'The heavier side of the scales sinks. Units are kilocalories (kcal).', true, balance],
  ['plate', 'diet', 'Reasons for a balanced diet', 'A balanced diet', 'Drawn at 57% carbohydrate, 26% fat and 17% protein, inside the ranges to learn. Vitamins, minerals, fibre and water are needed too.', true, plate],
  ['charts', 'data', 'Bar charts and line graphs', 'Bar chart or line graph?', 'Made-up example data. Both have a title, labelled axes with units and an even scale.', false, charts],
].map(([id, topic, note, title, cap, quiz, draw]) => ({ id, topic, note, title, cap, quiz, draw }));

export const figsFor = (topic) => FIGS.filter((f) => f.topic === topic);

// a figure's markup; the Hide labels button is wired by wireFigs
export function figHtml(f) {
  return `<figure class="pe-fig" id="fig-${f.id}"><figcaption><b>${f.title}</b>${f.quiz ? `<button type="button" class="btn small fig-hide" aria-pressed="false">Hide labels</button>` : ''}</figcaption>
    <div class="fig-scroll">${f.draw()}</div><p class="fig-cap">${f.cap}${f.quiz ? ' <span class="fig-how">Hide the labels to test yourself, then tap a blank to check it.</span>' : ''}</p></figure>`;
}

export function wireFigs(root, which = '.pe-fig') {
  root.querySelectorAll(which).forEach((fig) => {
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
      fig.querySelectorAll('.lb').forEach((g) => { g.setAttribute('tabindex', on ? 0 : -1); on ? g.setAttribute('role', 'button') : g.removeAttribute('role'); });
    });
    svgEl.addEventListener('keydown', (e) => { const g = e.target.closest('.lb'); if (g && (e.key === 'Enter' || e.key === ' ') && fig.classList.contains('quiz')) { e.preventDefault(); g.classList.toggle('show'); } });
    svgEl.addEventListener('click', (e) => { const g = e.target.closest('.lb'); if (g && fig.classList.contains('quiz')) g.classList.toggle('show'); });
  });
}

// Fresh Biology · Topic 14 Coordination and response: drawn, labelled diagrams (kit.js; see index.js).
import {T, N, H, L, A, AQ, BA, pill, rad, lin, svg, rng, mitoG, orgDefs, f, INK, LEAD, NOTE, ACC} from './kit.js';

const ART = {};
const CNS = '#7a5bb0', PNS = '#e0a82e', RED = '#d0433a', BLUE = '#4a74c9';
const tube = (d, c, w, dark) => `<path d="${d}" fill="none" stroke="${dark}" stroke-width="${w + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

/* ---------- the nervous system ---------- */
ART['t14-nervous-system'] = (() => {
  const p = 't14-ns-';
  let b = '';
  // figure
  const body = 'M124 82L156 82C186 88 204 100 208 124L222 250Q224 262 214 262L206 262L192 150L190 240L196 410Q196 420 184 420L162 420L150 270L130 270L118 420L96 420Q84 420 84 410L90 240L88 150L74 262L66 262Q56 262 58 250L72 124C76 100 94 88 124 82Z';
  b += `<circle cx="140" cy="48" r="32" fill="url(#${p}skin)" stroke="#e2c2b0" stroke-width="2"/><path d="${body}" fill="url(#${p}skin)" stroke="#e2c2b0" stroke-width="2" stroke-linejoin="round"/>`;
  // nerves (PNS)
  const nv = [
    'M140 104C160 106 186 112 196 130L206 196L214 248', 'M140 104C120 106 94 112 84 130L74 196L66 248',
    'M196 130L188 170M84 130L92 170', 'M206 196L196 214M74 196L84 214',
    'M140 140C150 144 164 150 176 160M140 140C130 144 116 150 104 160', 'M140 180C152 186 166 194 176 204M140 180C128 186 114 194 104 204',
    'M140 236C150 260 162 290 170 330L178 412', 'M140 236C130 260 118 290 110 330L102 412', 'M170 330L184 352M110 330L96 352', 'M166 300L180 316M114 300L100 316'];
  b += `<path d="${nv.join('')}" fill="none" stroke="${PNS}" stroke-width="2.2" stroke-linecap="round"/>`;
  // brain and spinal cord (CNS)
  b += `<path d="M118 46C114 26 132 16 146 20C162 18 172 32 166 48C164 58 152 62 140 60C128 62 118 58 118 46Z" fill="url(#${p}brain)" stroke="#8a5f9c" stroke-width="1.6"/><path d="M128 32q8 6 4 14M146 26q-4 10 6 14M156 44q-8 2 -10 10" fill="none" stroke="#8a5f9c" stroke-width="1.2" opacity=".8"/>`;
  b += `<path d="M140 60V240" stroke="${CNS}" stroke-width="7" stroke-linecap="round"/>`;
  // labels
  b += L(250, 34, 'start', 160, 36, 'brain', {size: 14});
  b += L(250, 106, 'start', 143, 120, 'spinal cord', {size: 14, note: 'in the backbone'});
  b += L(250, 196, 'start', 207, 210, 'nerves', {size: 14, note: 'bundles of neurones'});
  b += `<rect x="250" y="254" width="200" height="76" rx="14" fill="#f4eff9" stroke="#c9b6e2" stroke-width="1.2"/><rect x="262" y="268" width="14" height="14" rx="3" fill="${CNS}"/>` + T(284, 280, 'CNS: brain and', 'start', {w: 600, size: 13.5}) + T(284, 297, 'spinal cord', 'start', {w: 600, size: 13.5}) + N(262, 318, 'coordinates', 'start');
  b += `<rect x="250" y="342" width="200" height="76" rx="14" fill="#fdf5e4" stroke="#efd29b" stroke-width="1.2"/><rect x="262" y="356" width="14" height="14" rx="3" fill="${PNS}"/>` + T(284, 368, 'PNS: the nerves', 'start', {w: 600, size: 13.5}) + T(284, 385, 'outside the CNS', 'start', {w: 600, size: 13.5}) + N(262, 406, 'link it to receptors and effectors', 'start', {size: 12});
  // three neurones
  const nx = 476;
  b += `<line x1="${nx - 10}" y1="20" x2="${nx - 10}" y2="420" stroke="#e3ece6" stroke-width="1.2"/>`;
  b += H(590, 28, 'Three kinds of neurone');
  const ax = (x1, x2, y, c) => `<path d="M${x1} ${y}H${x2}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>` + Array.from({length: Math.floor((x2 - x1 - 10) / 22)}, (_, i) => `<rect x="${x1 + 8 + i * 22}" y="${y - 5}" width="16" height="10" rx="5" fill="#fff" stroke="${c}" stroke-width="1.3"/>`).join('');
  const den = (x, y, c, s = -1) => `<path d="M${x} ${y}l${s * 12} -10m${-s * 12} 10l${s * 14} 2m${-s * 14} -2l${s * 10} 12m${-s * 4} -20l${s * 6} -6" stroke="${c}" stroke-width="2" stroke-linecap="round" fill="none"/>`;
  const ends = (x, y, c) => `<path d="M${x} ${y}l12 -10M${x} ${y}l14 0M${x} ${y}l12 10" stroke="${c}" stroke-width="2" stroke-linecap="round"/><circle cx="${x + 13}" cy="${y - 11}" r="3" fill="${c}"/><circle cx="${x + 15}" cy="${y}" r="3" fill="${c}"/><circle cx="${x + 13}" cy="${y + 11}" r="3" fill="${c}"/>`;
  // sensory
  const SC = '#2f72c4', RC = '#8a5bb5', MC = '#d0603a';
  let y = 92;
  b += T(nx, y - 30, 'sensory neurone', 'start', {w: 600, fill: SC}) + N(nx + 128, y - 30, 'receptor → CNS', 'start');
  b += den(nx + 12, y, SC) + ax(nx + 12, 690, y, SC) + `<path d="M590 ${y}V${y + 22}" stroke="${SC}" stroke-width="3"/><circle cx="590" cy="${y + 30}" r="10" fill="#cfe0f4" stroke="${SC}" stroke-width="2"/><circle cx="590" cy="${y + 30}" r="3.5" fill="${SC}"/>` + ends(690, y, SC);
  b += A(520, y + 22, 560, y + 22, SC, 2, 8) + N(604, y + 34, 'cell body', 'start', {size: 12});
  // relay
  y = 208;
  b += T(nx, y - 34, 'relay neurone', 'start', {w: 600, fill: RC}) + N(nx + 108, y - 34, 'inside the CNS', 'start');
  b += den(560, y, RC) + `<path d="M560 ${y}H640" stroke="${RC}" stroke-width="3.4" stroke-linecap="round"/><circle cx="590" cy="${y}" r="11" fill="#e6dcf3" stroke="${RC}" stroke-width="2"/><circle cx="590" cy="${y}" r="4" fill="${RC}"/>` + ends(640, y, RC);
  b += A(500, y + 22, 540, y + 22, RC, 2, 8) + N(560, y + 30, 'short; links the other two', 'start', {size: 12});
  // motor
  y = 326;
  b += T(nx, y - 36, 'motor neurone', 'start', {w: 600, fill: MC}) + N(nx + 112, y - 36, 'CNS → effector', 'start');
  b += den(nx + 14, y, MC) + `<circle cx="${nx + 26}" cy="${y}" r="12" fill="#f8dccf" stroke="${MC}" stroke-width="2"/><circle cx="${nx + 26}" cy="${y}" r="4.5" fill="${MC}"/>` + ax(nx + 38, 646, y, MC);
  b += `<path d="M646 ${y}l10 -14M646 ${y}l12 0M646 ${y}l10 14" stroke="${MC}" stroke-width="2"/><ellipse cx="676" cy="${y}" rx="18" ry="30" fill="url(#${p}mus)" stroke="#9b3d33" stroke-width="1.4"/>` + `<path d="M652 ${y - 18}h8M654 ${y}h8M652 ${y + 18}h8" stroke="${MC}" stroke-width="3" stroke-linecap="round"/>`;
  b += A(520, y + 24, 560, y + 24, MC, 2, 8) + N(nx + 10, y + 48, 'cell body in the CNS; long fibre to a', 'start', {size: 12}) + N(nx + 10, y + 63, 'muscle or gland', 'start', {size: 12});
  b += N(590, 412, 'arrows: direction of the impulse', 'middle', {size: 12});
  const defs = lin(p + 'skin', '#fdf3ec', '#f8e4d6') + rad(p + 'brain', '#f6d6e4', '#e0a9c3', .45, .4, .8) + rad(p + 'mus', '#ee8a80', '#b8463d', .45, .4, .8);
  return {title: 'The nervous system', caption: 'The central nervous system (CNS) is the brain and spinal cord; the peripheral nervous system (PNS) is the nerves outside them. Sensory neurones carry impulses from receptors to the CNS, relay neurones link neurones inside the CNS, and motor neurones carry impulses from the CNS to effectors.',
    svg: svg(432, 'A human figure with the brain and spinal cord in purple and nerves branching to the arms, body and legs in yellow; beside it, a sensory neurone, a relay neurone and a motor neurone ending on a muscle, with arrows for the direction of the impulse', defs, b),
    lessons: ['lesson-gis-y11-nervous-system', 'lesson-t14-detail-nerves', 'lesson-t14']};
})();

/* ---------- a synapse ---------- */
ART['t14-synapse'] = (() => {
  const p = 't14-sy-';
  let b = '';
  // first neurone ending
  b += `<path d="M20 150C120 150 170 120 220 96C290 64 360 80 382 130V290C360 340 290 356 220 324C170 300 120 270 20 270Z" fill="url(#${p}n1)" stroke="#5a7fb8" stroke-width="2.4"/>`;
  // second neurone
  b += `<path d="M720 56C580 58 470 86 432 128C416 160 416 260 432 292C470 334 580 362 720 364Z" fill="url(#${p}n2)" stroke="#c0603a" stroke-width="2.4"/>`;
  // mitochondria
  b += mitoG(150, 186, 24, 10, 5, p) + mitoG(200, 250, 20, 9, -20, p);
  // vesicles
  const ves = [[300, 140, 16], [328, 180, 17], [292, 196, 15], [340, 226, 16], [304, 248, 15], [266, 168, 14], [262, 226, 14], [336, 268, 15]];
  const R = rng(6);
  for (const [x, y, r] of ves) { b += `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${p}ves)" stroke="#6a8fc8" stroke-width="1.6"/>`; for (let k = 0; k < 5; k++) { const a = R() * 6.28, d = R() * r * .55; b += `<circle cx="${f(x + d * Math.cos(a))}" cy="${f(y + d * Math.sin(a))}" r="2.6" fill="#e9a91c"/>`; } }
  // a vesicle fusing with the membrane and releasing
  b += `<path d="M382 196A16 16 0 0 0 382 224" fill="url(#${p}ves)" stroke="#6a8fc8" stroke-width="1.6"/>`;
  // neurotransmitter in the gap
  for (let k = 0; k < 16; k++) { const x = 386 + R() * 30, y = 182 + R() * 58; b += `<circle cx="${f(x)}" cy="${f(y)}" r="2.6" fill="#e9a91c"/>`; }
  // receptors on the second membrane
  const rec = y => `<path d="M428 ${y - 9}h-8v4h4v10h-4v4h8" fill="#7fb87a" stroke="#3f7a2c" stroke-width="1.2"/>`;
  b += [150, 176, 202, 226, 252, 276].map(rec).join('');
  b += [[416, 199], [416, 227]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#e9a91c"/>`).join('');
  // impulses
  b += BA(40, 210, 120, 210, 12, '#9fb9e0') + T(40, 244, 'impulse arrives', 'start', {w: 600, size: 13.5, fill: '#2f5a96'});
  b += BA(520, 210, 640, 210, 12, '#efb59a') + T(520, 244, 'new impulse', 'start', {w: 600, size: 13.5, fill: '#a4532f'});
  // labels
  b += L(240, 40, 'middle', 300, 124, 'vesicles', {note: 'contain neurotransmitter'});
  b += L(450, 404, 'middle', 405, 300, 'synaptic gap', {via: [405, 384]});
  b += L(540, 120, 'start', 426, 172, 'receptor proteins', {note: 'on the next neurone'});
  b += L(290, 384, 'middle', 398, 236, 'neurotransmitter', {note: 'diffuses across the gap'});
  b += L(100, 112, 'middle', 150, 178, 'mitochondrion', {size: 13.5});
  b += T(60, 310, 'first neurone', 'start', {size: 13, fill: NOTE, w: 600}) + T(690, 330, 'next neurone', 'end', {size: 13, fill: NOTE, w: 600});
  // one way
  b += `<rect x="520" y="264" width="170" height="50" rx="12" fill="#fff" stroke="#efc3b4" stroke-width="1.2"/>` + N(605, 284, 'one way only: only the', 'middle', {fill: INK, size: 12.5}) + N(605, 300, 'first side has vesicles', 'middle', {fill: INK, size: 12.5});
  const defs = orgDefs(p) + lin(p + 'n1', '#eaf1fb', '#cfdff4') + lin(p + 'n2', '#fdf0ea', '#f6d6c8') + rad(p + 'ves', '#ffffff', '#dfe9f7', .45, .4, .8);
  return {title: 'A synapse (Extended)', caption: 'When an impulse arrives, vesicles release neurotransmitter into the synaptic gap. It diffuses across the gap and binds to receptor proteins on the next neurone, which starts a new impulse. Impulses cross a synapse in one direction only, because only the first neurone has vesicles and only the next has receptors.',
    svg: svg(424, 'A synapse: the swollen end of the first neurone with mitochondria and vesicles of neurotransmitter, a vesicle releasing neurotransmitter into the synaptic gap, and receptor proteins on the membrane of the next neurone, where a new impulse starts', defs, b),
    lessons: ['lesson-gis-y11-reflex-synapse', 'lesson-t14-detail-feedback'], replaces: ['synapse']};
})();

/* ---------- the eye in section ---------- */
const eyeDefs = p => rad(p + 'vit', '#fbfdff', '#e6eff7', .4, .45, .8) + rad(p + 'lens', '#ffffff', '#cfe3f3', .4, .4, .8) + rad(p + 'iris', '#8fb0d8', '#3f67a8', .5, .5, .7);
ART['t14-eye'] = (() => {
  const p = 't14-ey-';
  let b = '';
  const cx = 340, cy = 220, R = 150;
  const pt = (deg, r) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
  const arc = (r, a1, a2) => { const [x1, y1] = pt(a1, r), [x2, y2] = pt(a2, r); return `M${f(x1)} ${f(y1)}A${r} ${r} 0 1 1 ${f(x2)} ${f(y2)}`; };
  // optic nerve
  const [bx, by] = pt(18, 142);
  b += tube(`M${f(bx)} ${f(by)}C${f(bx + 50)} ${f(by + 6)} 560 ${f(by + 18)} 640 ${f(by + 30)}`, '#f6e6c8', 30, '#c8b088');
  // inside, sclera, choroid, retina
  b += `<path d="${arc(R, 213, 147)}" fill="url(#${p}vit)"/>`;
  const [s1x, s1y] = pt(213, R), [s2x, s2y] = pt(147, R);
  b += `<path d="M${f(s1x)} ${f(s1y)}A89 89 0 0 0 ${f(s2x)} ${f(s2y)}" fill="#f4f9fd" stroke="#8fb6cc" stroke-width="3"/>`;
  b += `<path d="${arc(R, 213, 147)}" fill="none" stroke="#e8e2d8" stroke-width="9"/><path d="${arc(R + 4, 213, 147)}" fill="none" stroke="#b9ad9a" stroke-width="1.4"/>`;
  b += `<path d="${arc(R - 6, 207, 153)}" fill="none" stroke="#6a4a5a" stroke-width="3.5"/>`;
  b += `<path d="${arc(R - 10, 205, 155)}" fill="none" stroke="#e8857a" stroke-width="4.5"/>`;
  // fovea pit and blind spot
  const [fx, fy] = pt(0, R - 10);
  b += `<path d="M${f(fx - 2)} ${f(fy - 9)}Q${f(fx + 6)} ${f(fy)} ${f(fx - 2)} ${f(fy + 9)}" fill="#fbfdff" stroke="#c4574c" stroke-width="2"/>`;
  b += `<path d="M${f(bx - 4)} ${f(by - 13)}L${f(bx + 4)} ${f(by + 14)}" stroke="#f6e6c8" stroke-width="14"/>`;
  // ciliary body, suspensory ligaments, lens, iris
  const lx = 250, lry = 54;
  b += `<ellipse cx="244" cy="146" rx="22" ry="9" transform="rotate(-28 244 146)" fill="#d0645a" stroke="#8f3a31" stroke-width="1.3"/><ellipse cx="244" cy="294" rx="22" ry="9" transform="rotate(28 244 294)" fill="#d0645a" stroke="#8f3a31" stroke-width="1.3"/>`;
  b += `<path d="M250 152L250 ${cy - lry + 3}M256 150L254 ${cy - lry + 5}M244 154L246 ${cy - lry + 5}M250 288L250 ${cy + lry - 3}M256 290L254 ${cy + lry - 5}M244 286L246 ${cy + lry - 5}" stroke="#7a6a5a" stroke-width="1.2"/>`;
  // light rays (behind the lens and iris drawing)
  b += `<path d="M30 188H178L${lx} 200L${f(fx - 2)} ${f(fy)}M30 252H178L${lx} 240L${f(fx - 2)} ${f(fy)}" fill="none" stroke="#e9a91c" stroke-width="2" opacity=".9"/>` + A(60, 188, 96, 188, '#e9a91c', 2, 8) + A(60, 252, 96, 252, '#e9a91c', 2, 8);
  b += `<ellipse cx="${lx}" cy="${cy}" rx="20" ry="${lry}" fill="url(#${p}lens)" stroke="#6f8fae" stroke-width="2" opacity=".95"/>`;
  b += `<path d="M224 142V194M224 246V298" stroke="#3f67a8" stroke-width="8" stroke-linecap="round"/><path d="M224 146V190M224 250V294" stroke="#8fb0d8" stroke-width="3" stroke-linecap="round"/>`;
  // labels
  b += L(140, 120, 'end', 196, 164, 'cornea', {note: 'refracts light'});
  b += L(140, 330, 'end', 224, 282, 'iris', {note: 'controls the pupil'});
  b += L(140, 222, 'end', 222, 218, 'pupil', {note: 'lets light in'});
  b += L(258, 420, 'middle', 252, 262, 'lens', {note: '', via: [258, 406]}).replace(/<text[^>]*><\/text>/, '');
  b += L(200, 40, 'middle', 238, 148, 'ciliary muscle');
  b += L(372, 40, 'middle', 252, 160, 'suspensory ligaments');
  b += L(548, 96, 'start', ...pt(-38, R - 10), 'retina', {note: 'light-sensitive cells'});
  b += L(548, 176, 'start', fx, fy, 'fovea', {note: 'most cones'});
  b += L(548, 392, 'start', bx, by + 4, 'blind spot', {note: 'no light receptors'});
  b += L(646, 338, 'middle', 636, by + 34, 'optic nerve', {note: 'impulses to the brain'});
  const defs = eyeDefs(p);
  return {title: 'The eye in section', caption: 'Light is refracted by the cornea and focused by the lens onto the retina, where receptor cells turn it into impulses that pass along the optic nerve to the brain. The iris controls the size of the pupil. The blind spot, where the optic nerve leaves, has no receptors. Extended: the fovea has the most cones; the ciliary muscle and suspensory ligaments change the shape of the lens.',
    svg: svg(436, 'Horizontal section through the eye: cornea, iris, pupil, lens held by suspensory ligaments from the ciliary muscle, the retina with the fovea and the blind spot, and the optic nerve; light rays are focused on the fovea', defs, b),
    lessons: ['lesson-gis-y11-eye', 'lesson-t14-detail-nerves', 'lesson-t14'], replaces: ['eye']};
})();

/* ---------- the pupil reflex ---------- */
ART['t14-pupil'] = (() => {
  const p = 't14-pu-';
  let b = '';
  const eye = (cx, cy, pr, circ) => {
    let g = `<path d="M${cx - 120} ${cy}Q${cx} ${cy - 92} ${cx + 120} ${cy}Q${cx} ${cy + 92} ${cx - 120} ${cy}Z" fill="#fff" stroke="#8a9aa4" stroke-width="1.8"/>`;
    g += `<circle cx="${cx}" cy="${cy}" r="52" fill="url(#${p}iris)" stroke="#2f4f80" stroke-width="1.5"/>`;
    // radial muscles: spokes
    for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; g += `<path d="M${f(cx + (pr + 13) * Math.cos(a))} ${f(cy + (pr + 13) * Math.sin(a))}L${f(cx + 49 * Math.cos(a))} ${f(cy + 49 * Math.sin(a))}" stroke="${circ ? '#b9cbe6' : '#1f3f78'}" stroke-width="${circ ? 1.2 : 3}" stroke-linecap="round"/>`; }
    // circular muscles: rings round the pupil
    for (const d of [3, 7, 11]) g += `<circle cx="${cx}" cy="${cy}" r="${pr + d}" fill="none" stroke="${circ ? '#1f3f78' : '#b9cbe6'}" stroke-width="${circ ? 2.6 : 1.1}"/>`;
    g += `<circle cx="${cx}" cy="${cy}" r="${pr}" fill="#11161c"/><circle cx="${cx - pr * .35}" cy="${cy - pr * .35}" r="${f(Math.max(2, pr * .2))}" fill="#fff" opacity=".7"/>`;
    return g;
  };
  b += H(180, 30, 'Dim light') + H(540, 30, 'Bright light');
  b += `<line x1="360" y1="20" x2="360" y2="430" stroke="#e3ece6" stroke-width="1.2"/>`;
  // light symbols
  b += `<path d="M64 52a12 12 0 1 0 10 18a10 10 0 1 1 -10 -18Z" fill="#9aa8b8"/>`;
  b += `<circle cx="424" cy="60" r="11" fill="#f2b632"/>` + Array.from({length: 8}, (_, i) => { const a = i / 8 * 6.283; return `<path d="M${f(424 + 15 * Math.cos(a))} ${f(60 + 15 * Math.sin(a))}L${f(424 + 22 * Math.cos(a))} ${f(60 + 22 * Math.sin(a))}" stroke="#f2b632" stroke-width="2.4" stroke-linecap="round"/>`; }).join('');
  b += eye(180, 150, 26, false) + eye(540, 150, 9, true);
  b += L(104, 262, 'middle', 149, 181, 'radial muscles', {size: 13.5});
  b += L(246, 262, 'middle', 191, 181, 'circular muscles', {size: 13.5});
  b += L(250, 72, 'start', 192, 136, 'pupil', {size: 14, note: 'wide (dilated)'});
  b += L(596, 72, 'start', 543, 145, 'pupil', {size: 14, note: 'small (constricted)'});
  // chains
  const rows = (x, items, c) => items.map(([t, ext], i) => { const y = 320 + i * 26; return `<circle cx="${x}" cy="${y - 4}" r="3.5" fill="${c}"/>` + T(x + 12, y, t, 'start', {size: 13.5, w: ext ? 400 : 600, fill: ext ? NOTE : INK}); }).join('');
  b += rows(32, [['radial muscles contract', 1], ['circular muscles relax', 1], ['pupil widens', 0], ['more light enters the eye', 0]], '#5a6f8f');
  b += rows(392, [['circular muscles contract', 1], ['radial muscles relax', 1], ['pupil gets smaller', 0], ['less light enters: protects the retina', 0]], '#c08a1a');
  b += N(360, 428, 'Muscle names (grey): Extended', 'middle', {size: 12});
  const defs = rad(p + 'iris', '#9fc0e6', '#4a74b8', .5, .5, .65);
  return {title: 'The pupil reflex', caption: 'In dim light the pupil widens so more light enters; in bright light it gets smaller, so less light enters and the retina is protected. This is a reflex. Extended: the iris has two antagonistic sets of muscles: in bright light the circular muscles contract and the radial muscles relax; in dim light the reverse happens.',
    svg: svg(440, 'Front views of an eye in dim light, with a wide pupil and the radial muscles of the iris contracted, and in bright light, with a small pupil and the circular muscles contracted', defs, b),
    lessons: ['lesson-gis-y11-pupil-accommodation', 'lesson-t14-detail-nerves', 'lesson-gis-y11-eye']};
})();

/* ---------- accommodation ---------- */
ART['t14-accommodation'] = (() => {
  const p = 't14-ac-';
  let b = '';
  const eye = (cx, near) => {
    const cy = 176, R = 92, lx = cx - 52, lrx = near ? 17 : 9, lry = near ? 34 : 38;
    let g = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${p}vit)" stroke="#d8d0c4" stroke-width="6"/><circle cx="${cx}" cy="${cy}" r="${R - 6}" fill="none" stroke="#e8857a" stroke-width="3"/>`;
    g += `<path d="M${cx - 82} ${cy - 44}A52 52 0 0 0 ${cx - 82} ${cy + 44}" fill="#f4f9fd" stroke="#8fb6cc" stroke-width="2.4"/>`;
    // rays
    const fx = cx + R - 7;
    if (near) g += `<path d="M${cx - 236} ${cy}L${lx} ${cy - 26}L${fx} ${cy}M${cx - 236} ${cy}L${lx} ${cy + 26}L${fx} ${cy}" fill="none" stroke="#e9a91c" stroke-width="2"/><circle cx="${cx - 236}" cy="${cy}" r="5" fill="#c08a1a"/>`;
    else g += `<path d="M${cx - 230} ${cy - 26}H${lx}L${fx} ${cy}M${cx - 230} ${cy + 26}H${lx}L${fx} ${cy}" fill="none" stroke="#e9a91c" stroke-width="2"/>` + A(cx - 220, cy - 26, cx - 190, cy - 26, '#e9a91c', 2, 8) + A(cx - 220, cy + 26, cx - 190, cy + 26, '#e9a91c', 2, 8);
    // ciliary muscles: bulkier when contracted
    const cw = near ? 16 : 10, ch = near ? 20 : 14, cyT = cy - 74, cyB = cy + 74;
    g += `<ellipse cx="${lx}" cy="${cyT}" rx="${cw}" ry="${ch / 2 + 4}" fill="#d0645a" stroke="#8f3a31" stroke-width="1.3"/><ellipse cx="${lx}" cy="${cyB}" rx="${cw}" ry="${ch / 2 + 4}" fill="#d0645a" stroke="#8f3a31" stroke-width="1.3"/>`;
    // ligaments: taut (straight) or slack (wavy)
    const lig = (y1, y2) => [-6, 0, 6].map(d => near ? `M${lx + d} ${y1}q5 ${(y2 - y1) / 4} 0 ${(y2 - y1) / 2}q-5 ${(y2 - y1) / 4} 0 ${(y2 - y1) / 2}` : `M${lx + d} ${y1}L${lx + d * .5} ${y2}`).join('');
    g += `<path d="${lig(cyT + ch / 2 + 4, cy - lry)}${lig(cyB - ch / 2 - 4, cy + lry)}" fill="none" stroke="#5a4a3a" stroke-width="1.4"/>`;
    g += `<ellipse cx="${lx}" cy="${cy}" rx="${lrx}" ry="${lry}" fill="url(#${p}lens)" stroke="#6f8fae" stroke-width="2"/>`;
    return g;
  };
  b += H(180, 26, 'Looking at a near object') + H(540, 26, 'Looking at a distant object');
  b += `<line x1="360" y1="16" x2="360" y2="446" stroke="#e3ece6" stroke-width="1.2"/>`;
  b += eye(250, true) + eye(610, false);
  b += L(176, 76, 'end', 198, 102, 'ciliary muscle', {size: 13}) + L(536, 76, 'end', 558, 102, 'ciliary muscle', {size: 13});
  b += L(140, 126, 'end', 196, 132, 'suspensory', {size: 13}) + T(140, 141, 'ligaments', 'end', {size: 13}) + L(500, 126, 'end', 557, 128, 'suspensory', {size: 13}) + T(500, 141, 'ligaments', 'end', {size: 13});
  b += L(150, 260, 'end', 214, 196, 'lens', {size: 13}) + L(510, 260, 'end', 562, 198, 'lens', {size: 13});
  const rows = (x, items, c) => items.map((t, i) => { const y = 302 + i * 34; return `<rect x="${x}" y="${y - 15}" width="300" height="28" rx="10" fill="${c[0]}" stroke="${c[1]}" stroke-width="1"/>` + T(x + 150, y + 4, t, 'middle', {size: 13.5, w: 600}) + (i < 3 ? A(x + 150, y + 13, x + 150, y + 19, LEAD, 1.4, 5) : ''); }).join('');
  b += rows(30, ['ciliary muscles contract', 'suspensory ligaments slacken', 'lens becomes fatter', 'more refraction'], ['#eef6f0', '#bcd9c5']);
  b += rows(390, ['ciliary muscles relax', 'suspensory ligaments tighten', 'lens is pulled thinner', 'less refraction'], ['#eef3fa', '#b9cde6']);
  const defs = rad(p + 'vit', '#fbfdff', '#e6eff7', .4, .45, .8) + rad(p + 'lens', '#ffffff', '#cfe3f3', .4, .4, .8);
  return {title: 'Accommodation (Extended)', caption: 'To focus on a near object, the ciliary muscles contract, the suspensory ligaments slacken and the lens becomes fatter, so it refracts light more. For a distant object the ciliary muscles relax, the ligaments tighten and pull the lens thinner, so it refracts light less. In both, the image falls on the retina.',
    svg: svg(446, 'Two sections of the eye: for a near object, diverging light, contracted ciliary muscles, slack suspensory ligaments and a fat lens; for a distant object, parallel light, relaxed ciliary muscles, taut ligaments and a thin lens; under each, the chain of changes', defs, b),
    lessons: ['lesson-gis-y11-pupil-accommodation', 'lesson-t14-detail-feedback']};
})();

/* ---------- the skin ---------- */
ART['t14-skin'] = (() => {
  const p = 't14-sk-';
  let b = '';
  const X0 = 130, X1 = 560, top = 60;
  // layers
  b += `<path d="M${X0} ${top}Q${(X0 + X1) / 2} ${top - 6} ${X1} ${top}V104H${X0}Z" fill="url(#${p}epi)"/><path d="M${X0} ${top}Q${(X0 + X1) / 2} ${top - 6} ${X1} ${top}" fill="none" stroke="#b98a6a" stroke-width="2"/>`;
  b += `<path d="M${X0} 104C${X0 + 60} 96 ${X0 + 100} 112 ${X0 + 160} 104S${X0 + 280} 96 ${X0 + 340} 106S${X1 - 20} 100 ${X1} 104V300H${X0}Z" fill="url(#${p}der)"/>`;
  b += `<path d="M${X0} 104C${X0 + 60} 96 ${X0 + 100} 112 ${X0 + 160} 104S${X0 + 280} 96 ${X0 + 340} 106S${X1 - 20} 100 ${X1} 104" fill="none" stroke="#d6a48c" stroke-width="1.5"/>`;
  b += `<rect x="${X0}" y="300" width="${X1 - X0}" height="96" fill="#fdf3d6"/>`;
  const R = rng(12);
  for (let i = 0; i < 26; i++) { const x = X0 + 12 + (i % 13) * 33 + (Math.floor(i / 13) ? 16 : 0), y = 326 + Math.floor(i / 13) * 44; b += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(15 + R() * 3)}" ry="${f(18 + R() * 3)}" fill="url(#${p}fat)" stroke="#d8b860" stroke-width="1"/>`; }
  b += `<line x1="${X0}" y1="300" x2="${X1}" y2="300" stroke="#e2c08a" stroke-width="1.2"/>`;
  // blood vessels: arteriole and venule with capillary loops near the surface
  b += tube(`M${X0} 290C${X0 + 120} 286 ${X0 + 260} 294 ${X1} 288`, RED, 7, '#9b2a22') + tube(`M${X0} 276C${X0 + 140} 270 ${X0 + 280} 280 ${X1} 272`, BLUE, 6, '#2f4f94');
  for (const x of [X0 + 70, X0 + 250, X0 + 340]) b += `<path d="M${x} 288C${x - 4} 200 ${x - 6} 140 ${x + 6} 116C${x + 14} 106 ${x + 22} 116 ${x + 20} 150C${x + 18} 200 ${x + 20} 240 ${x + 22} 274" fill="none" stroke="url(#${p}cap)" stroke-width="3"/>`;
  // hair, follicle, erector muscle, sebaceous gland
  const hx = X0 + 150;
  b += `<path d="M${hx - 14} 250C${hx - 20} 190 ${hx - 16} 120 ${hx - 10} ${top + 2}M${hx + 14} 250C${hx + 10} 190 ${hx + 10} 120 ${hx + 10} ${top + 2}" fill="none" stroke="#b98a6a" stroke-width="2"/>`;
  b += `<path d="M${hx - 14} 250C${hx - 20} 190 ${hx - 16} 120 ${hx - 10} ${top + 2}L${hx + 10} ${top + 2}C${hx + 10} 120 ${hx + 10} 190 ${hx + 14} 250Z" fill="#f6dccb"/>`;
  b += `<ellipse cx="${hx}" cy="254" rx="16" ry="12" fill="#c98a60" stroke="#8a5a3a" stroke-width="1.4"/>`;
  b += `<path d="M${hx} 250C${hx - 2} 180 ${hx} 100 ${hx - 4} ${top}L${hx - 30} 14" fill="none" stroke="#4a3426" stroke-width="4" stroke-linecap="round"/>`;
  b += `<path d="M${hx + 12} 196C${hx + 30} 170 ${hx + 50} 140 ${hx + 70} 112" fill="none" stroke="#a8453c" stroke-width="7" stroke-linecap="round"/><path d="M${hx + 12} 196C${hx + 30} 170 ${hx + 50} 140 ${hx + 70} 112" fill="none" stroke="#e08074" stroke-width="3.5" stroke-linecap="round"/>`;
  // sweat gland and duct
  const sx = X0 + 300;
  let coil = `M${sx} ${top}C${sx + 4} 110 ${sx - 8} 160 ${sx} 190`;
  for (let i = 0; i < 4; i++) coil += `c${i % 2 ? -22 : 22} 3 ${i % 2 ? -22 : 22} 13 0 16`;
  b += tube(coil, '#e8f3fa', 5, '#5a8fb8');
  b += `<path d="M${sx - 5} ${top - 1}h10" stroke="#fff" stroke-width="4"/>`;
  // receptors and sensory neurones
  const rx1 = X0 + 400, rx2 = X0 + 210;
  b += `<path d="M${rx1} 112l-8 -12M${rx1} 112l0 -14M${rx1} 112l8 -12M${rx1} 112C${rx1 + 4} 180 ${rx1 - 6} 260 ${rx1 + 4} 396" fill="none" stroke="${PNS}" stroke-width="2.4" stroke-linecap="round"/>`;
  // labels
  b += L(110, 36, 'end', hx - 22, 26, 'hair');
  b += L(110, 84, 'end', X0 + 6, 82, 'epidermis');
  b += L(110, 144, 'end', hx + 44, 148, 'hair erector') + T(110, 160, 'muscle', 'end');
  b += L(110, 214, 'end', X0 + 6, 214, 'dermis');
  b += L(110, 348, 'end', X0 + 6, 348, 'fatty tissue', {note: 'insulates'});
  b += L(110, 262, 'end', hx - 14, 256, 'hair follicle');
  b += L(576, 40, 'start', sx + 2, top, 'sweat pore');
  b += L(576, 100, 'start', rx1 + 2, 106, 'receptor', {note: 'temperature, touch'});
  b += L(576, 170, 'start', sx + 12, 214, 'sweat gland');
  b += L(576, 228, 'start', X0 + 360, 200, 'capillaries');
  b += L(576, 288, 'start', X1 - 4, 288, 'arteriole', {note: 'brings blood'});
  b += L(576, 340, 'start', rx1 + 4, 340, 'sensory neurone', {note: 'impulses to the CNS'});
  const defs = lin(p + 'epi', '#f4d9c6', '#eec7ae') + lin(p + 'der', '#fbe8df', '#f6d8cc') + rad(p + 'fat', '#fffbe9', '#f6e3a4', .45, .4, .8) + lin(p + 'cap', RED, BLUE, false);
  return {title: 'The skin', caption: 'The skin has an outer epidermis, the dermis beneath it and a layer of fatty tissue that insulates. The dermis holds hairs with hair erector muscles, sweat glands, receptors with sensory neurones, and blood vessels. These all help to keep the body temperature constant.',
    svg: svg(410, 'Section through the skin: epidermis, dermis and fatty tissue; a hair in its follicle with a hair erector muscle, a coiled sweat gland with its duct and pore, receptors with sensory neurones, an arteriole, a venule and capillary loops near the surface', defs, b),
    lessons: ['lesson-gis-y11-thermoregulation', 'lesson-t14-detail-feedback'], replaces: ['skin']};
})();

/* ---------- too hot, too cold ---------- */
ART['t14-temperature'] = (() => {
  const p = 't14-tc-';
  let b = '';
  const panel = (x0, hot) => {
    const w = 330, top = 96;
    let g = `<rect x="${x0}" y="${top}" width="${w}" height="26" fill="url(#${p}epi)"/><rect x="${x0}" y="${top + 26}" width="${w}" height="124" fill="url(#${p}der)"/><rect x="${x0}" y="${top + 150}" width="${w}" height="30" fill="#fdf3d6"/>`;
    g += `<path d="M${x0} ${top}H${x0 + w}" stroke="#b98a6a" stroke-width="2"/>`;
    // arteriole feeding the surface capillaries, and the deeper route
    const aw = hot ? 9 : 3;
    g += tube(`M${x0} ${top + 136}H${x0 + 70}`, RED, 9, '#9b2a22');
    g += tube(`M${x0 + 70} ${top + 136}C${x0 + 110} ${top + 136} ${x0 + 112} ${top + 40} ${x0 + 150} ${top + 36}H${x0 + 250}`, RED, aw, '#9b2a22');
    g += tube(`M${x0 + 70} ${top + 136}H${x0 + w}`, hot ? '#e48a80' : RED, hot ? 4 : 9, '#9b2a22');
    // hair and erector muscle
    const hx = x0 + 280;
    g += hot ? `<path d="M${hx} ${top + 90}C${hx - 2} ${top + 40} ${hx} ${top + 10} ${hx - 8} ${top}Q${hx - 40} ${top - 8} ${hx - 70} ${top - 10}" fill="none" stroke="#4a3426" stroke-width="3.4" stroke-linecap="round"/>`
      : `<path d="M${hx} ${top + 90}C${hx - 2} ${top + 40} ${hx} ${top + 10} ${hx - 6} ${top}L${hx - 22} ${top - 60}" fill="none" stroke="#4a3426" stroke-width="3.4" stroke-linecap="round"/>`;
    g += `<path d="M${hx + 4} ${top + 70}L${hx + 28} ${top + 30}" stroke="${hot ? '#e8a89e' : '#c0453a'}" stroke-width="${hot ? 4 : 7}" stroke-linecap="round"/>`;
    // sweat
    const sx = x0 + 40;
    g += tube(`M${sx} ${top}V${top + 70}c14 4 14 12 0 14c-14 4 -14 12 0 14`, '#e8f3fa', 4, '#5a8fb8');
    return g;
  };
  b += H(180, 26, 'Too hot', 'middle', {fill: '#b8372e'}) + H(540, 26, 'Too cold', 'middle', {fill: '#2f5a96'});
  b += `<line x1="360" y1="14" x2="360" y2="452" stroke="#e3ece6" stroke-width="1.2"/>`;
  b += panel(15, true) + panel(375, false);
  // hot extras: sweat on the surface, heat out
  b += [[44, 90], [62, 86], [80, 91]].map(([x, y]) => `<path d="M${x} ${y - 8}q5 7 0 9q-5 -2 0 -9Z" fill="#7fb6e0"/>`).join('');
  b += [[150, 220], [190, 230]].map(([x1, x2]) => `<path d="M${x1} 86q-6 -8 0 -16q6 -8 0 -16M${x2} 86q-6 -8 0 -16q6 -8 0 -16" fill="none" stroke="#e0603a" stroke-width="2" stroke-linecap="round"/>`).join('');
  b += A(150, 56, 150, 44, '#e0603a', 2, 7) + A(190, 56, 190, 44, '#e0603a', 2, 7) + A(220, 56, 220, 44, '#e0603a', 2, 7) + A(230, 56, 230, 44, '#e0603a', 0, 0);
  b += T(256, 58, 'heat lost', 'start', {size: 13, fill: '#b8372e', w: 600});
  b += T(36, 56, 'sweat', 'start', {size: 13, fill: '#1f6fa8', w: 600});
  // cold extras: air trapped by hair
  b += `<path d="M${375 + 236} 50Q${375 + 270} 70 ${375 + 300} 52" fill="none" stroke="#8fb6cc" stroke-width="1.5" stroke-dasharray="3 3"/>` + T(375 + 300, 46, 'trapped air', 'end', {size: 12.5, fill: '#2f5a96', w: 600}).replace('x="675"', 'x="700"');
  // labels on the panels
  b += N(150, 300, 'arteriole to the surface widens', 'middle', {fill: INK});
  b += N(510, 300, 'arteriole to the surface narrows', 'middle', {fill: INK});
  // responses
  const list = (x, items, c) => items.map(([t, n], i) => { const y = 336 + i * 44; return `<circle cx="${x + 6}" cy="${y - 5}" r="4" fill="${c}"/>` + T(x + 18, y, t, 'start', {w: 600, size: 14}) + N(x + 18, y + 16, n, 'start'); }).join('');
  b += list(18, [['vasodilation', 'arterioles widen: more blood near the surface'], ['sweating', 'sweat evaporates, taking heat from the skin'], ['hairs lie flat', 'hair erector muscles relax']], '#d0433a');
  b += list(378, [['vasoconstriction', 'arterioles narrow: less blood near the surface'], ['shivering', 'muscles contract; respiration releases heat'], ['hairs stand up', 'trapping a layer of insulating air']], '#4a74c9');
  b += N(360, 476, 'The hypothalamus in the brain detects the change and sets off these responses.', 'middle', {fill: INK});
  const defs = lin(p + 'epi', '#f4d9c6', '#eec7ae') + lin(p + 'der', '#fbe8df', '#f6d8cc');
  return {title: 'Controlling body temperature', caption: 'When the body is too hot, arterioles near the skin surface widen (vasodilation), so more heat is lost from the blood, and sweat evaporates from the skin. When it is too cold, they narrow (vasoconstriction), shivering releases heat from respiration and hairs trap air. Blood vessels do not move: they change width.',
    svg: svg(488, 'Two sections of skin: too hot, with a wide arteriole to the surface, sweat on the skin and heat leaving; too cold, with a narrow arteriole to the surface, blood kept deeper and a raised hair trapping air; under each, the responses', defs, b),
    lessons: ['lesson-gis-y11-thermoregulation', 'lesson-t14-detail-feedback', 'lesson-t14-detail-hormones']};
})();

/* ---------- negative feedback ---------- */
ART['t14-feedback'] = (() => {
  const p = 't14-fb-';
  let b = '';
  const y0 = 150, X0 = 100, X1 = 690;
  b += `<rect x="${X0}" y="${y0 - 40}" width="${X1 - X0}" height="80" fill="#eef6f0"/>`;
  b += `<line x1="${X0}" y1="${y0}" x2="${X1}" y2="${y0}" stroke="${ACC}" stroke-width="2" stroke-dasharray="7 5"/>`;
  b += T(X0 - 8, y0 + 2, '37 °C', 'end', {w: 600, size: 13.5, fill: '#1f6b38'}) + N(X0 - 8, y0 + 18, 'set point', 'end', {fill: '#1f6b38'}) + T(X1 - 6, y0 + 32, 'normal range', 'end', {size: 12.5, fill: '#1f6b38'});
  const wave = `M${X0} ${y0}C136 ${y0} 146 60 200 62C260 64 270 ${y0} 320 ${y0}C370 ${y0} 390 238 450 238C510 238 520 ${y0} 570 ${y0}C610 ${y0} 640 ${y0 - 18} ${X1} ${y0 - 6}`;
  b += `<path d="${wave}" fill="none" stroke="#5a4a3a" stroke-width="3" stroke-linecap="round"/>`;
  b += `<path d="M${X0} ${y0 - 112}V${y0 + 112}" stroke="${INK}" stroke-width="1.6"/>` + `<g transform="translate(24 ${y0}) rotate(-90)">${T(0, 0, 'body temperature', 'middle', {size: 13, w: 600})}</g>`;
  // annotations
  b += `<rect x="226" y="24" width="250" height="64" rx="12" fill="#fff4ee" stroke="#efc3b4" stroke-width="1.2"/>` + T(238, 46, 'Rises: detected', 'start', {w: 600, size: 13.5, fill: '#b8372e'}) + N(238, 64, 'sweating and vasodilation', 'start', {fill: INK}) + N(238, 80, 'bring it back down', 'start', {fill: INK});
  b += AQ(220, 70, 238, 100, 254, 126, '#b8372e', 2, 9);
  b += `<rect x="478" y="214" width="208" height="64" rx="12" fill="#eef3fa" stroke="#b9cde6" stroke-width="1.2"/>` + T(490, 236, 'Falls: detected', 'start', {w: 600, size: 13.5, fill: '#2f5a96'}) + N(490, 254, 'shivering and vasoconstriction', 'start', {fill: INK}) + N(490, 270, 'bring it back up', 'start', {fill: INK});
  b += AQ(478, 238, 466, 210, 486, 176, '#2f5a96', 2, 9);
  // the loop
  const ly = 340;
  const box = (x, w, t, n) => `<rect x="${x}" y="${ly - 26}" width="${w}" height="52" rx="14" fill="#fff" stroke="#cfe0d6" stroke-width="1.4"/>` + T(x + w / 2, ly - 4, t, 'middle', {w: 600, size: 13.5}) + N(x + w / 2, ly + 14, n, 'middle', {size: 12});
  b += box(20, 140, 'change from', 'the set point') + A(162, ly, 186, ly, LEAD, 2, 8);
  b += box(188, 150, 'detected', 'by receptors') + A(340, ly, 364, ly, LEAD, 2, 8);
  b += box(366, 150, 'coordinated', 'e.g. hypothalamus') + A(518, ly, 542, ly, LEAD, 2, 8);
  b += box(544, 156, 'effectors respond', 'muscles or glands');
  b += `<path d="M622 ${ly + 28}V${ly + 56}H90V${ly + 32}" fill="none" stroke="${ACC}" stroke-width="2.4"/>` + A(90, ly + 40, 90, ly + 28, ACC, 2.4, 9);
  b += T(356, ly + 78, 'the response reverses the change: back towards the set point', 'middle', {size: 13.5, w: 600, fill: '#1f6b38'});
  return {title: 'Negative feedback (Extended)', caption: 'Homeostasis keeps conditions inside the body within set limits. When a condition such as body temperature moves away from the set point, the change is detected and a response brings it back. Because the response reverses the change, this is negative feedback.',
    svg: svg(436, 'A wavy line of body temperature crossing a set point of 37 °C: when it rises, sweating and vasodilation bring it down; when it falls, shivering and vasoconstriction bring it up; below, the loop: change, detected by receptors, coordinated, effectors respond, back to the set point', '', b),
    lessons: ['lesson-t14-detail-feedback', 'lesson-gis-y11-thermoregulation']};
})();

/* ---------- tropisms ---------- */
const GR = '#3f8a3a', DGR = '#2a6326', ROOT = '#a5835c';
const leaves = (x, y, rot = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})"><path d="M0 0C-6 -10 -20 -12 -24 -4C-16 2 -6 2 0 0Z" fill="#7cc36a" stroke="${DGR}" stroke-width="1.2"/><path d="M0 0C6 -10 20 -12 24 -4C16 2 6 2 0 0Z" fill="#7cc36a" stroke="${DGR}" stroke-width="1.2"/></g>`;
ART['t14-tropisms'] = (() => {
  const p = 't14-tr-';
  let b = '';
  const sun = (x, y) => `<circle cx="${x}" cy="${y}" r="12" fill="#f2b632"/>` + Array.from({length: 8}, (_, i) => { const a = i / 8 * 6.283; return `<path d="M${f(x + 16 * Math.cos(a))} ${f(y + 16 * Math.sin(a))}L${f(x + 23 * Math.cos(a))} ${f(y + 23 * Math.sin(a))}" stroke="#f2b632" stroke-width="2.4" stroke-linecap="round"/>`; }).join('');
  b += H(120, 26, 'Light from one side') + H(360, 26, 'Laid on its side') + H(600, 26, 'On a clinostat');
  b += `<path d="M240 16V340M480 16V340" stroke="#e3ece6" stroke-width="1.2"/>`;
  // A: box with a slit
  b += `<path d="M196 120V64H24V300H196V176" fill="url(#${p}box)" stroke="#9b7350" stroke-width="3" stroke-linejoin="round"/>`;
  b += `<path d="M196 64H24V300H196" fill="none" stroke="#9b7350" stroke-width="3"/>`;
  b += sun(222, 100) + A(230, 136, 172, 148, '#e9a91c', 2.2, 9) + A(230, 160, 172, 158, '#e9a91c', 2.2, 9);
  b += `<path d="M70 262H150L142 296H78Z" fill="#c27a4c" stroke="#8a5a3a" stroke-width="1.5"/><path d="M72 262H148" stroke="#6b4a30" stroke-width="4"/>`;
  for (const [x, h] of [[90, 0], [110, 6], [130, -4]]) { b += `<path d="M${x} 262C${x} 220 ${x + 4} 186 ${x + 36} ${160 + h}" fill="none" stroke="${GR}" stroke-width="4" stroke-linecap="round"/>` + leaves(x + 36, 160 + h, 60); }
  b += N(120, 330, 'shoots grow towards light:', 'middle', {fill: INK}) + T(120, 348, 'positive phototropism', 'middle', {w: 600, size: 14});
  // B: seedling on its side
  b += `<ellipse cx="300" cy="188" rx="22" ry="15" fill="url(#${p}seed)" stroke="#8a6a3a" stroke-width="1.6"/>`;
  b += `<path d="M318 182H368C396 182 404 160 404 120" fill="none" stroke="${GR}" stroke-width="4" stroke-linecap="round"/>` + leaves(404, 118, 0);
  b += `<path d="M318 194H360C388 194 396 214 398 268" fill="none" stroke="${ROOT}" stroke-width="4" stroke-linecap="round"/><path d="M380 200l6 -5M388 210l7 -2M392 222l7 0M394 236l7 1M384 202l-3 7M392 216l-6 3" stroke="${ROOT}" stroke-width="1.2"/>`;
  b += A(458, 96, 458, 150, '#5a6f8f', 2.4, 9) + T(452, 90, 'gravity', 'end', {size: 12.5, fill: '#5a6f8f', w: 600});
  b += L(300, 96, 'middle', 402, 128, 'shoot grows up', {size: 13.5}) + L(300, 262, 'middle', 396, 252, 'root grows down', {size: 13.5});
  b += N(360, 312, 'shoot: negative gravitropism', 'middle', {fill: INK}) + N(360, 330, 'root: positive gravitropism', 'middle', {fill: INK});
  // C: clinostat
  const cx = 600, cy = 172;
  b += `<rect x="${cx - 14}" y="${cy + 70}" width="28" height="44" fill="#c9d3da" stroke="#7a8a94" stroke-width="1.4"/><rect x="${cx - 50}" y="${cy + 112}" width="100" height="16" rx="4" fill="#aeb9c1" stroke="#7a8a94" stroke-width="1.4"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="76" fill="url(#${p}disc)" stroke="#7a8a94" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="6" fill="#7a8a94"/>`;
  b += `<ellipse cx="${cx - 6}" cy="${cy}" rx="16" ry="11" fill="url(#${p}seed)" stroke="#8a6a3a" stroke-width="1.4"/>`;
  b += `<path d="M${cx + 8} ${cy - 3}H${cx + 58}" stroke="${GR}" stroke-width="4" stroke-linecap="round"/>` + leaves(cx + 58, cy - 3, 90);
  b += `<path d="M${cx - 20} ${cy + 2}H${cx - 66}" stroke="${ROOT}" stroke-width="4" stroke-linecap="round"/>`;
  b += AQ(cx + 52, cy - 70, cx + 88, cy - 40, cx + 92, cy + 8, '#5a6f8f', 2.2, 9);
  b += T(cx + 46, cy - 82, 'turns slowly', 'start', {size: 12.5, fill: '#5a6f8f', w: 600}).replace(`x="${cx + 46}"`, `x="${cx + 10}"`);
  b += N(600, 312, 'gravity acts on all sides equally,', 'middle', {fill: INK}) + N(600, 330, 'so shoot and root grow straight:', 'middle', {fill: INK}) + T(600, 348, 'a control', 'middle', {w: 600, size: 14});
  const defs = lin(p + 'box', '#fbf4ea', '#f1e2cc') + rad(p + 'seed', '#f6e2b8', '#d8b276') + rad(p + 'disc', '#f6f8fa', '#dde4e9', .45, .4, .8);
  return {title: 'Phototropism and gravitropism', caption: 'A tropism is a growth response to the direction of a stimulus. Shoots grow towards light (positive phototropism) and away from gravity (negative gravitropism); roots grow towards gravity (positive gravitropism). On a clinostat, gravity acts on all sides, so seedlings grow straight: a control.',
    svg: svg(364, 'Seedlings in a box lit through a slit on one side bending towards the light; a seedling laid on its side with the shoot curving up and the root curving down; a seedling on a slowly turning clinostat growing straight', defs, b),
    lessons: ['lesson-gis-y10-auxins', 'lesson-t14-detail-hormones', 'lesson-t14']};
})();

/* ---------- auxin ---------- */
ART['t14-auxin'] = (() => {
  const p = 't14-au-';
  let b = '';
  const AUX = '#e07a1c';
  const W = 40, n = 7, ch = 26, base = 330;
  // straight shoot: two columns of cells with a domed tip
  const straight = (x, dots) => {
    let g = '';
    for (let i = 0; i < n; i++) for (const s of [0, 1]) g += `<rect x="${x - W / 2 + s * W / 2}" y="${base - (i + 1) * ch}" width="${W / 2}" height="${ch}" fill="url(#${p}cell)" stroke="${DGR}" stroke-width="1"/>`;
    const ty = base - n * ch;
    g += `<path d="M${x - W / 2} ${ty}Q${x - W / 2} ${ty - 34} ${x} ${ty - 36}Q${x + W / 2} ${ty - 34} ${x + W / 2} ${ty}Z" fill="#b5e0a0" stroke="${DGR}" stroke-width="1.2"/>`;
    for (const [dx, dy] of dots) g += `<circle cx="${x + dx}" cy="${dy}" r="3" fill="${AUX}"/>`;
    return g;
  };
  const tipY = base - n * ch;
  b += H(120, 26, '1  Auxin is made in the tip') + H(360, 26, '2  Light from one side') + H(600, 26, '3  The shoot bends');
  b += `<path d="M240 16V430M480 16V430" stroke="#e3ece6" stroke-width="1.2"/>`;
  // 1: even
  const R = rng(3), even = [], shade = [];
  for (let i = 0; i < 12; i++) even.push([(R() - .5) * 30, tipY - 24 + R() * 60 + i * 9]);
  b += straight(120, even);
  b += A(120, tipY + 30, 120, tipY + 120, AUX, 2, 9) + N(120, 368, 'auxin spreads down from the tip', 'middle', {fill: INK}) + N(120, 386, 'evenly: the shoot grows straight up', 'middle', {fill: INK});
  b += [[96, 48], [120, 42], [144, 48]].map(([x, y]) => A(x, y, x, y + 22, '#e9a91c', 2, 8)).join('');
  // 2: one-sided light, auxin on the shaded side
  for (let i = 0; i < 14; i++) shade.push([-16 + R() * 12, tipY - 18 + R() * 40 + i * 9]);
  b += straight(360, shade);
  b += A(460, tipY - 20, 396, tipY - 20, '#e9a91c', 2.4, 9) + A(460, tipY + 10, 396, tipY + 10, '#e9a91c', 2.4, 9) + T(464, tipY - 30, 'light', 'end', {size: 12.5, fill: '#9a6a08', w: 600});
  b += AQ(372, tipY - 22, 362, tipY - 40, 346, tipY - 22, AUX, 1.8, 7);
  b += L(290, tipY + 90, 'end', 348, tipY + 80, 'shaded side', {size: 13.5, note: 'more auxin'});
  b += N(360, 368, 'auxin moves to the shaded side,', 'middle', {fill: INK}) + N(360, 386, 'away from the light', 'middle', {fill: INK});
  // 3: bent shoot, cells on the shaded side longer
  const Cx = 600 + 150, Cy = base, Rc = 150, dth = .068;
  const P = (r, th) => [Cx - r * Math.cos(th), Cy - r * Math.sin(th)];
  let g3 = '';
  for (let i = 0; i < n; i++) {
    const t0 = i * dth, t1 = (i + 1) * dth;
    const ro = Rc + W / 2, rm = Rc, ri = Rc - W / 2;
    const q = (a, b2, c, d) => `<path d="M${a.map(f).join(' ')}L${b2.map(f).join(' ')}L${c.map(f).join(' ')}L${d.map(f).join(' ')}Z" fill="url(#${p}cell)" stroke="${DGR}" stroke-width="1"/>`;
    g3 += q(P(ro, t0), P(ro, t1), P(rm, t1), P(rm, t0)) + q(P(rm, t0), P(rm, t1), P(ri, t1), P(ri, t0));
  }
  const tE = n * dth, [ax, ay] = P(Rc + W / 2, tE), [bx2, by2] = P(Rc - W / 2, tE), [mx, my] = P(Rc, tE);
  const ux = -Math.sin(tE), uy = -Math.cos(tE);   // outward along the shoot at the tip
  g3 += `<path d="M${f(ax)} ${f(ay)}Q${f(ax + ux * 34)} ${f(ay + uy * 34)} ${f(mx + ux * 36)} ${f(my + uy * 36)}Q${f(bx2 + ux * 34)} ${f(by2 + uy * 34)} ${f(bx2)} ${f(by2)}Z" fill="#b5e0a0" stroke="${DGR}" stroke-width="1.2"/>`;
  // shift so the base sits at x = 600
  b += `<g transform="translate(${f(600 - (Cx - Rc))} 0)">${g3}</g>`;
  b += A(700, tipY - 60, 664, tipY - 50, '#e9a91c', 2.4, 9) + A(700, tipY - 30, 664, tipY - 22, '#e9a91c', 2.4, 9);
  b += L(536, tipY + 120, 'end', 584, tipY + 140, 'longer cells', {size: 13.5, note: 'shaded side'});
  b += N(600, 368, 'auxin makes cells on the shaded side', 'middle', {fill: INK}) + N(600, 386, 'elongate more, so the shoot bends', 'middle', {fill: INK}) + N(600, 404, 'towards the light', 'middle', {fill: INK});
  b += N(360, 424, 'Auxin causes cell elongation, not cell division.', 'middle', {size: 12.5});
  const defs = lin(p + 'cell', '#e8f6e0', '#c9e8b8');
  return {title: 'How auxin bends a shoot (Extended)', caption: 'Auxin is made in the shoot tip and spreads down the shoot. When light comes from one side, auxin moves to the shaded side. Auxin stimulates cell elongation, so cells on the shaded side grow longer and the shoot bends towards the light, where its leaves can absorb more light for photosynthesis.',
    svg: svg(436, 'Three shoot tips drawn as columns of cells: auxin made in the tip spreading evenly when lit from above; auxin moving to the shaded side when lit from one side; and the shoot bending towards the light because the cells on the shaded side have grown longer', defs, b),
    lessons: ['lesson-gis-y10-auxins', 'lesson-t14-detail-feedback', 'lesson-t14-detail-hormones']};
})();

/* ---------- adrenaline ---------- */
ART['t14-adrenaline'] = (() => {
  const p = 't14-ad-';
  let b = '';
  // adrenal gland on a kidney
  b += `<path d="M70 120C30 120 30 216 70 216C92 216 96 196 88 182Q82 168 88 154C96 140 92 120 70 120Z" fill="url(#${p}kid)" stroke="#7d2a22" stroke-width="2"/>`;
  b += `<path d="M48 124C46 104 64 88 82 92C98 96 100 114 90 126C80 120 60 118 48 124Z" fill="url(#${p}adr)" stroke="#b8803a" stroke-width="1.8"/>`;
  b += L(140, 70, 'start', 80, 100, 'adrenal gland', {size: 14, note: 'on top of each kidney'});
  b += N(40, 238, 'kidney', 'start');
  // blood vessel carrying adrenaline
  b += tube('M96 150C150 150 170 150 200 150V420', RED, 12, '#9b2a22');
  b += [[200, 190], [200, 250], [200, 310], [200, 370], [150, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#f6e2a4"/>`).join('');
  b += `<g transform="translate(186 300) rotate(-90)">${T(0, 0, 'adrenaline in the blood', 'middle', {size: 13, w: 600, fill: '#9b2a22'})}</g>`;
  // targets
  const card = (y, icon, t, n, ext) => `<rect x="224" y="${y - 30}" width="236" height="60" rx="14" fill="#fff" stroke="${ext ? '#efd29b' : '#cfe0d6'}" stroke-width="1.4"/>` + icon + T(290, y - 4, t, 'start', {w: 600, size: 14}) + N(290, y + 14, n, 'start', {size: 12.5}) + A(206, y, 222, y, '#9b2a22', 2, 7);
  const heart = `<path d="M256 ${86 + 10}C246 ${86} 236 ${86 - 12} 244 ${86 - 18}C250 ${86 - 22} 256 ${86 - 16} 256 ${86 - 12}C256 ${86 - 16} 262 ${86 - 22} 268 ${86 - 18}C276 ${86 - 12} 266 ${86} 256 ${86 + 10}Z" fill="#e05a50" stroke="#9b2a22" stroke-width="1.2"/>`;
  b += card(90, heart, 'heart rate rises', 'more blood to the muscles');
  const lungs = `<path d="M252 164c-10 -2 -16 8 -16 20c0 8 6 10 14 6zM262 164c10 -2 16 8 16 20c0 8 -6 10 -14 6z" fill="#f4b3a7" stroke="#b4625c" stroke-width="1.2"/><path d="M257 152v12" stroke="#c7a99a" stroke-width="3"/>`;
  b += card(176, lungs, 'breathing rate rises', 'more oxygen taken in');
  const eye = `<path d="M240 262Q257 250 274 262Q257 274 240 262Z" fill="#fff" stroke="#6f8a9c" stroke-width="1.3"/><circle cx="257" cy="262" r="6" fill="#5a8fd0"/><circle cx="257" cy="262" r="4" fill="#11161c"/>`;
  b += card(262, eye, 'pupils widen', 'more light enters the eyes');
  const liver = `<path d="M240 342C246 330 272 330 278 338C280 344 268 352 252 356C244 358 238 350 240 342Z" fill="#a8453b" stroke="#6b2a1c" stroke-width="1.2"/>`;
  b += card(348, liver, 'blood glucose rises', 'liver: glycogen → glucose (Extended)', true);
  b += N(342, 410, 'more glucose and oxygen reach the muscles', 'middle', {fill: INK});
  // nervous v hormonal
  const tx = 482, cw = [74, 74, 74];
  b += `<rect x="${tx}" y="20" width="222" height="396" rx="16" fill="#f7fbf8" stroke="#cfe0d6" stroke-width="1.2"/>`;
  b += T(tx + 111, 46, 'Nerves and hormones', 'middle', {w: 600, size: 14.5});
  const rows = [['', 'nervous', 'hormonal'], ['signal', 'electrical', 'chemical'], ['', 'impulses', 'hormones'], ['carried', 'along', 'in the'], ['', 'neurones', 'blood'], ['speed', 'very fast', 'slower'], ['lasts', 'short time', 'longer'], ['acts on', 'one precise', 'one or more'], ['', 'place', 'target organs']];
  rows.forEach((r, i) => {
    const y = 76 + i * 34 - (r[0] === '' && i > 0 ? 16 : 0) + (i > 0 ? 0 : 0);
  });
  let y = 78;
  const groups = [[['', 'nervous', 'hormonal']], [['signal', 'electrical', 'chemicals:'], ['', 'impulses', 'hormones']], [['carried', 'along', 'in the'], ['', 'neurones', 'blood']], [['speed', 'very fast', 'slower']], [['lasts', 'a short time', 'longer']], [['acts on', 'one precise', 'one or more'], ['', 'place', 'target organs']]];
  groups.forEach((gr, gi) => {
    gr.forEach((r, k) => {
      b += T(tx + 12, y + k * 16, r[0], 'start', {size: 12.5, w: 600, fill: NOTE}) + T(tx + 106, y + k * 16, r[1], 'middle', {size: gi === 0 ? 13.5 : 12.5, w: gi === 0 ? 600 : 500, fill: gi === 0 ? '#5d3f98' : INK}) + T(tx + 172, y + k * 16, r[2], 'middle', {size: gi === 0 ? 13.5 : 12.5, w: gi === 0 ? 600 : 500, fill: gi === 0 ? '#9b2a22' : INK});
    });
    y += gr.length * 16 + 26;
    if (gi < groups.length - 1) b += `<path d="M${tx + 10} ${y - 20}H${tx + 212}" stroke="#e3ece6" stroke-width="1"/>`;
  });
  const defs = rad(p + 'kid', '#d9786d', '#9b3d33', .4, .35, .8) + rad(p + 'adr', '#fbe6b0', '#e6b860', .45, .4, .8);
  return {title: 'Adrenaline: ready for action', caption: 'In a frightening or exciting situation the adrenal glands secrete adrenaline into the blood. It raises the heart rate and breathing rate and widens the pupils. Extended: it also raises the blood glucose concentration, so more glucose and oxygen reach the muscles for respiration. Hormones act more slowly than nerves but for longer.',
    svg: svg(432, 'An adrenal gland on top of a kidney releasing adrenaline into the blood, which carries it to the heart, lungs, eyes and liver: heart rate and breathing rate rise, pupils widen and blood glucose rises; beside it, a comparison of nervous and hormonal control', defs, b),
    lessons: ['lesson-gis-y11-hormones', 'lesson-t14-detail-hormones', 'lesson-t14']};
})();

export {ART};

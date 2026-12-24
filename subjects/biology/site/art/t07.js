// Fresh Biology · Topic 7 Human nutrition: drawn, labelled diagrams (see index.js and kit.js).
import {T, N, H, L, A, AQ, BA, pill, rad, lin, svg, rng, f, INK, LEAD, NOTE, ACC} from './kit.js?v=1';

export const ART = {};
const TC = {inc: '#bcd8f2', can: '#f4dc9c', pre: '#c8e6b4', mol: '#f0c4bd'};

/* ---------- the four kinds of teeth ---------- */
ART['t07-teeth'] = (() => {
  const p = 't07-tt-';
  let b = '';
  // lower jaw from above: a horseshoe, teeth set along its middle line
  const cx = 140, cy = 250, AX = 86, BY = 196, J = 24;
  const ell = (t, ax, by) => [cx + ax * Math.sin(t), cy - by * Math.cos(t)];
  const arc = (ax, by, t0, t1) => Array.from({length: 41}, (_, i) => ell(t0 + (t1 - t0) * i / 40, ax, by).map(f).join(' ')).join('L');
  b += `<path d="M${arc(AX + J, BY + J, -1.62, 1.62)}L${arc(AX - J, BY - J, 1.62, -1.62)}Z" fill="#f6d2cc" stroke="#d99a90" stroke-width="1.6"/>`;
  const kind = ['inc', 'inc', 'can', 'pre', 'pre', 'mol', 'mol', 'mol'], sz = [7, 7.5, 8.5, 9.5, 10, 13, 13, 12].map(v => v * 1.45);
  // walk along the middle line, placing each tooth after the one before
  const pts = Array.from({length: 801}, (_, i) => { const t = 1.62 * i / 800; return [t, ...ell(t, AX, BY)]; });
  [-1, 1].forEach(s => { let k = 0, need = sz[0] + 1, run = 0; for (let i = 1; i < pts.length && k < 8; i++) { run += Math.hypot(pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]); if (run >= need) {
    const [t, x0, y] = pts[i], x = cx + s * (x0 - cx), r = sz[k], kk = kind[k], rot = s * t * 180 / Math.PI;
    const shape = kk === 'inc' ? `<rect x="${-r}" y="${-r * .55}" width="${2 * r}" height="${r * 1.1}" rx="3"/>` : kk === 'can' ? `<path d="M0 ${-r}L${r * .9} ${r * .45}Q0 ${r * 1.1} ${-r * .9} ${r * .45}Z"/>` : `<rect x="${-r * .85}" y="${-r}" width="${r * 1.7}" height="${2 * r}" rx="${r * .45}"/>`;
    const ridge = kk === 'mol' ? `<path d="M${-r * .45} 0H${r * .45}M0 ${-r * .55}V${r * .55}" stroke="#b07a70" stroke-width="1.2"/>` : kk === 'pre' ? `<path d="M${-r * .4} 0H${r * .4}" stroke="#8aa878" stroke-width="1.2"/>` : '';
    b += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})" fill="${TC[kk]}" stroke="#6b7c74" stroke-width="1.4">${shape}${ridge}</g>`;
    k++; run = 0; need = r + (sz[k] || 0) + 1.5; } } });
  b += N(cx, cy - 90, 'tongue', 'middle') + N(cx, 20, 'front', 'middle', {fill: INK, w: 600});
  b += H(cx, 326, 'Lower jaw from above', 'middle', {size: 14});
  // the four teeth from the side
  const gl = 164;
  b += `<rect x="270" y="${gl}" width="440" height="92" rx="10" fill="url(#${p}bone)"/>`;
  const col = [326, 434, 538, 648];
  const ivory = `fill="url(#${p}iv)" stroke="#9c9480" stroke-width="1.8" stroke-linejoin="round"`;
  // incisor: chisel edge, one root
  let x = col[0];
  b += `<path d="M${x - 15} ${gl + 8}L${x - 17} 96Q${x - 17} 84 ${x - 8} 82H${x + 8}Q${x + 17} 84 ${x + 17} 96L${x + 15} ${gl + 8}C${x + 12} 200 ${x + 6} 230 ${x} 244C${x - 6} 230 ${x - 12} 200 ${x - 15} ${gl + 8}Z" ${ivory}/><path d="M${x - 16} 88H${x + 16}" stroke="#ffffff" stroke-width="2"/>`;
  // canine: pointed, long root
  x = col[1];
  b += `<path d="M${x - 16} ${gl + 8}L${x - 18} 118Q${x - 12} 92 ${x} 66Q${x + 12} 92 ${x + 18} 118L${x + 16} ${gl + 8}C${x + 13} 206 ${x + 6} 240 ${x} 252C${x - 6} 240 ${x - 13} 206 ${x - 16} ${gl + 8}Z" ${ivory}/>`;
  // premolar: two cusps, two roots
  x = col[2];
  b += `<path d="M${x - 22} ${gl + 6}L${x - 25} 112Q${x - 24} 92 ${x - 12} 90Q${x - 4} 92 ${x} 100Q${x + 4} 92 ${x + 12} 90Q${x + 24} 92 ${x + 25} 112L${x + 22} ${gl + 6}C${x + 20} 200 ${x + 14} 224 ${x + 9} 236C${x + 4} 224 ${x + 2} 206 ${x} 196C${x - 2} 206 ${x - 4} 224 ${x - 9} 236C${x - 14} 224 ${x - 20} 200 ${x - 22} ${gl + 6}Z" ${ivory}/>`;
  // molar: broad, several cusps, two roots spread apart
  x = col[3];
  b += `<path d="M${x - 32} ${gl + 6}L${x - 35} 116Q${x - 34} 94 ${x - 22} 92Q${x - 14} 94 ${x - 10} 102Q${x - 4} 92 ${x + 4} 94Q${x + 10} 96 ${x + 12} 102Q${x + 18} 92 ${x + 26} 94Q${x + 36} 98 ${x + 35} 116L${x + 32} ${gl + 6}C${x + 34} 200 ${x + 30} 226 ${x + 24} 242C${x + 16} 228 ${x + 12} 206 ${x + 4} 192C${x - 6} 204 ${x - 14} 226 ${x - 24} 242C${x - 30} 226 ${x - 34} 200 ${x - 32} ${gl + 6}Z" ${ivory}/>`;
  // gum over the necks
  b += `<path d="M270 ${gl - 4}${col.map((c, i) => { const w = [17, 18, 25, 35][i]; return `L${c - w - 6} ${gl - 4}Q${c - w} ${gl - 4} ${c - w + 1} ${gl + 10}L${c + w - 1} ${gl + 10}Q${c + w} ${gl - 4} ${c + w + 6} ${gl - 4}`; }).join('')}L710 ${gl - 4}V${gl + 20}H270Z" fill="url(#${p}gum)" stroke="#c9837a" stroke-width="1.4"/>`;
  b += N(704, gl + 13, 'gum', 'end', {fill: '#9a4a40', w: 600}) + N(486, gl + 74, 'jaw bone', 'middle', {fill: '#7a6a4a', w: 600});
  const name = (x, k, t, l1, l2) => `<rect x="${x - 40}" y="270" width="80" height="6" rx="3" fill="${TC[k]}" stroke="#6b7c74" stroke-width="1"/>` + T(x, 298, t, 'middle', {w: 600}) + N(x, 316, l1, 'middle') + N(x, 332, l2, 'middle');
  b += name(col[0], 'inc', 'incisor', 'chisel-shaped:', 'bites and cuts') + name(col[1], 'can', 'canine', 'pointed: grips', 'and tears') + name(col[2], 'pre', 'premolar', 'broad, ridged:', 'crushes, grinds') + name(col[3], 'mol', 'molar', 'broadest: crushes', 'and grinds');
  b += N(490, 30, 'Chewing (physical digestion) gives food a larger surface area.', 'middle', {fill: INK});
  const defs = lin(p + 'iv', '#ffffff', '#efe9da') + lin(p + 'gum', '#f6c3bb', '#ea9f95') + lin(p + 'bone', '#f3ead8', '#e2d3b4');
  return {title: 'The four kinds of teeth', caption: 'Incisors are chisel-shaped for biting and cutting; canines are pointed for gripping and tearing; premolars and molars have broad, ridged surfaces for crushing and grinding. Chewing is physical digestion: it breaks food into smaller pieces with a larger surface area for enzymes.', svg: svg(346, 'A lower jaw from above with incisors at the front, then canines, premolars and molars, colour coded; and an incisor, canine, premolar and molar drawn from the side set in the gum and jaw bone, with what each does', defs, b), lessons: ['lesson-gis-y9-teeth', 'lesson-t07-detail-digestion', 'lesson-t07']};
})();

/* ---------- a tooth in section ---------- */
ART['t07-tooth'] = (() => {
  const p = 't07-ts-';
  let b = '';
  // jaw bone with a spongy texture
  const r = rng(77);
  b += `<path d="M130 228H480V392Q480 412 460 412H150Q130 412 130 392Z" fill="url(#${p}bone)" stroke="#c9b48a" stroke-width="1.4"/>`;
  for (let i = 0; i < 46; i++) { const x = 142 + r() * 326, y = 240 + r() * 164; if (x > 214 && x < 396) continue; b += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(3 + r() * 5)}" ry="${f(2 + r() * 3)}" fill="#e6d6b4" opacity=".9"/>`; }
  // gum on both sides
  b += `<path d="M130 200Q170 192 204 186Q216 184 222 196L230 248H130Z" fill="url(#${p}gum)" stroke="#c9837a" stroke-width="1.6"/><path d="M480 200Q440 192 404 186Q392 184 386 196L378 248H480Z" fill="url(#${p}gum)" stroke="#c9837a" stroke-width="1.6"/>`;
  // root outline with cement, then fibres into the bone
  const root = 'M222 192C234 250 242 320 258 372Q270 388 280 372C290 320 294 270 306 244C320 270 326 320 336 372Q346 388 356 372C372 320 378 250 386 192';
  b += `<path d="${root}" fill="none" stroke="#c7a35e" stroke-width="10" stroke-linejoin="round"/>`;
  for (let i = 0; i < 9; i++) { const y = 232 + i * 16; b += `<path d="M${f(210 + i * 3.4)} ${y}l-14 -4M${f(398 - i * 3.4)} ${y}l14 -4" stroke="#b9925e" stroke-width="1.3"/>`; }
  // dentine (crown and roots)
  b += `<path d="M222 192C214 150 214 110 226 92Q240 80 256 90Q272 100 290 88Q310 78 328 90Q346 100 362 90Q380 82 388 100C396 126 392 160 386 192C378 250 372 320 356 372Q346 388 336 372C326 320 320 270 306 244C294 270 290 320 280 372Q270 388 258 372C242 320 234 250 222 192Z" fill="url(#${p}den)" stroke="#c4ad7c" stroke-width="1.6"/>`;
  // enamel cap
  b += `<path d="M222 196C206 150 202 104 216 80Q232 58 254 72Q272 84 290 70Q310 56 330 70Q350 84 368 70Q390 58 398 84C410 116 404 156 386 196C392 160 396 126 388 100Q380 82 362 90Q346 100 328 90Q310 78 290 88Q272 100 256 90Q240 80 226 92C214 110 214 150 222 196Z" fill="url(#${p}ena)" stroke="#a9b4bd" stroke-width="1.6"/>`;
  // pulp cavity with nerves and blood vessels
  const pulp = 'M262 138Q280 124 300 134Q320 124 346 138C352 168 346 200 338 222C336 270 346 320 348 364L340 366C334 320 322 262 306 236C292 262 280 320 272 366L264 364C266 320 276 270 274 222C266 200 258 168 262 138Z';
  b += `<path d="${pulp}" fill="url(#${p}pulp)" stroke="#d07a74" stroke-width="1.6"/>`;
  b += `<path d="M286 150C284 200 282 260 270 360V404M318 150C322 200 330 260 344 360V404" fill="none" stroke="#d9483b" stroke-width="2"/><path d="M296 148C292 200 286 262 276 362L272 404M328 152C330 200 336 262 340 362L344 404" fill="none" stroke="#4a6fc6" stroke-width="2"/><path d="M306 146V230M306 230C296 262 282 320 274 404M306 230C318 262 332 320 342 404" fill="none" stroke="#e2b02a" stroke-width="1.8"/>`;
  // crown and root brackets, on the right
  b += `<path d="M666 62H674V192H666M666 200H674V384H666" fill="none" stroke="${LEAD}" stroke-width="1.6"/>` + T(692, 128, 'crown', 'middle', {w: 600, size: 14}).replace('<text', '<text transform="rotate(90 692 128)"') + T(692, 292, 'root', 'middle', {w: 600, size: 14}).replace('<text', '<text transform="rotate(90 692 292)"');
  b += `<path d="M404 192H660" stroke="${LEAD}" stroke-width="1" stroke-dasharray="4 4"/>`;
  // labels
  const lx = 116, rx = 430;
  b += L(lx, 82, 'end', 212, 102, 'enamel', {note: 'hardest substance'});
  b += L(lx, 150, 'end', 236, 158, 'dentine', {note: 'most of the tooth'});
  b += L(lx, 214, 'end', 176, 212, 'gum');
  b += L(lx, 320, 'end', 176, 330, 'jaw bone');
  b += L(rx + 60, 118, 'start', 330, 150, 'pulp cavity', {note: 'nerves and blood vessels'});
  b += L(rx + 60, 230, 'start', 388, 240, 'cement', {note: 'covers the root'});
  b += L(rx + 60, 296, 'start', 404, 292, 'fibres', {note: 'hold the tooth in the jaw'});
  b += L(rx + 60, 362, 'start', 344, 396, 'nerve and blood vessels', {note: 'supply the living pulp'});
  const defs = lin(p + 'ena', '#ffffff', '#e3ecf2') + lin(p + 'den', '#fbf2da', '#efdcae') + lin(p + 'pulp', '#f9c9c2', '#f0a59c') + lin(p + 'gum', '#f6c3bb', '#ea9f95') + lin(p + 'bone', '#f6eedd', '#eadcbc');
  return {title: 'A tooth in section', caption: 'The crown, above the gum, is covered in enamel; dentine forms most of the tooth; the pulp cavity in the centre holds nerves and blood vessels. Cement covers the root, and fibres attach it to the jaw bone.', svg: svg(424, 'Vertical section of a molar: enamel over dentine in the crown, a pulp cavity with nerves and blood vessels running down two root canals, cement and fibres holding the roots in the jaw bone, and the gum at the neck', defs, b), lessons: ['lesson-gis-y9-teeth', 'lesson-t07-detail-digestion'], replaces: ['tooth']};
})();

/* ---------- bile emulsifies fat ---------- */
ART['t07-bile'] = (() => {
  const p = 't07-bi-';
  let b = '';
  // oesophagus and stomach
  b += `<path d="M396 30V70" stroke="#b5524a" stroke-width="16" stroke-linecap="round"/><path d="M396 30V70" stroke="#f3b3a6" stroke-width="11" stroke-linecap="round"/>`;
  b += `<path d="M386 66C414 54 452 84 456 126C460 170 428 206 382 208L338 206L336 184L370 182C390 178 402 160 400 138C398 114 380 98 386 66Z" fill="url(#${p}sto)" stroke="#b5524a" stroke-width="2"/>`;
  // duodenum C-loop and on into the ileum
  const duo = 'M336 196C292 194 262 206 256 238C250 272 256 302 278 318C300 332 344 330 392 318C420 310 440 300 456 300';
  b += `<path d="${duo}" fill="none" stroke="#c9706a" stroke-width="26" stroke-linecap="round"/><path d="${duo}" fill="none" stroke="url(#${p}si)" stroke-width="20" stroke-linecap="round"/>`;
  // pancreas in the curve, its duct opening into the duodenum
  b += `<path d="M278 252C276 232 300 222 326 230C360 238 400 230 436 222C452 218 462 228 456 240C446 258 410 262 380 266C352 270 334 290 304 292C286 292 280 272 278 252Z" fill="url(#${p}pan)" stroke="#b98a4a" stroke-width="1.8"/>`;
  b += `<path d="M444 236C400 246 340 248 276 262" fill="none" stroke="#c49a52" stroke-width="3"/>`;
  // liver over the top
  b += `<path d="M132 70C190 40 320 40 372 58C390 64 388 84 368 96C326 122 260 150 196 168C160 178 132 160 128 130C124 102 118 80 132 70Z" fill="url(#${p}liv)" stroke="#7a3328" stroke-width="2"/>`;
  // gall bladder under the liver, bile duct to the duodenum
  b += `<path d="M232 140C252 136 262 160 254 180C248 194 230 196 222 182C214 166 218 144 232 140Z" fill="url(#${p}gb)" stroke="#3f7a2c" stroke-width="1.6"/>`;
  b += `<path d="M248 188C256 196 260 200 266 204" fill="none" stroke="#3f8a2c" stroke-width="5" stroke-linecap="round"/><circle cx="268" cy="205" r="3.5" fill="#3f8a2c"/>`;
  // labels for the organs
  const lx = 110;
  b += L(lx, 88, 'end', 160, 100, 'liver', {note: 'makes bile'});
  b += L(lx, 160, 'end', 224, 164, 'gall bladder', {note: 'stores bile'});
  b += L(lx, 226, 'end', 256, 194, 'bile duct', {via: [170, 222]});
  b += L(lx, 292, 'end', 250, 282, 'duodenum', {note: 'first part of the'}) + N(lx, 324, 'small intestine', 'end');
  b += L(470, 104, 'start', 448, 122, 'stomach', {note: 'acid inside'});
  b += L(470, 214, 'start', 454, 236, 'pancreas', {note: 'its juice adds'}) + N(470, 246, 'lipase here', 'start');
  // emulsification
  const ex = 630;
  b += `<line x1="458" y1="270" x2="458" y2="270" stroke="none"/><path d="M546 24V392" stroke="#dbe7df" stroke-width="1.2"/>`;
  b += H(ex, 36, 'Emulsifying fat');
  b += `<circle cx="${ex}" cy="104" r="44" fill="url(#${p}fat)" stroke="#c99a12" stroke-width="1.8"/><ellipse cx="${ex - 14}" cy="88" rx="12" ry="7" fill="#fff" opacity=".45"/>`;
  b += N(ex, 164, 'one large droplet:', 'middle', {fill: INK}) + N(ex, 180, 'small surface area', 'middle');
  b += BA(ex, 194, ex, 238, 16, '#8cc28a') + T(ex + 22, 222, 'bile', 'start', {w: 600, fill: '#2f6b28'});
  const r = rng(12), drops = [[0, 0, 13], [-30, -12, 12], [30, -14, 12], [-18, 22, 11], [20, 24, 12], [-46, 16, 10], [48, 14, 10], [0, -34, 10], [-36, -38, 9], [36, -40, 9], [2, 44, 9], [-50, -14, 8], [52, -16, 8]];
  const dy0 = 300;
  b += drops.map(([dx, dy, rr]) => `<circle cx="${ex + dx}" cy="${dy0 + dy}" r="${rr}" fill="url(#${p}fat)" stroke="#c99a12" stroke-width="1.4"/>`).join('');
  // lipase molecules at the droplet surfaces
  const lip = (x, y, a) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${a}) scale(.62)"><path d="M0 0L7 -5A8.6 8.6 0 1 1 7 5Z" fill="${ACC}" stroke="#1f6b38" stroke-width="1"/></g>`;
  b += [[0, 0, 13, 200], [-30, -12, 12, 250], [30, -14, 12, -60], [20, 24, 12, 60], [-46, 16, 10, 160], [48, 14, 10, 20], [0, -34, 10, -100]].map(([dx, dy, rr, a]) => { const t = a * Math.PI / 180; return lip(ex + dx + (rr + 4.5) * Math.cos(t), dy0 + dy + (rr + 4.5) * Math.sin(t), a + 180); }).join('');
  b += N(ex, 368, 'many small droplets:', 'middle', {fill: INK}) + N(ex, 384, 'larger surface area', 'middle') + N(ex, 400, 'for lipase to act on', 'middle');
  b += L(704, 238, 'end', ex + 62, dy0 + 17, 'lipase', {size: 13});
  b += pill(360, 438, 'Bile has no enzymes: emulsifying is physical digestion. Being alkaline, it also neutralises stomach acid.', 690, {size: 13});
  const defs = rad(p + 'liv', '#c9675a', '#8e3a2e', .35, .3, .8) + rad(p + 'gb', '#a7dc85', '#5fa63f') + rad(p + 'sto', '#f8c4ba', '#e0857a') + lin(p + 'si', '#f6b8ae', '#e9958b', false) + rad(p + 'pan', '#f8dfae', '#e2b566') + rad(p + 'fat', '#fff6c4', '#f2cf4a', .4, .35, .8);
  return {title: 'Bile emulsifies fats (Extended)', caption: 'The liver makes bile, the gall bladder stores it and the bile duct carries it to the duodenum. Bile breaks large fat droplets into many small ones, giving a larger surface area for lipase; it contains no enzymes. It is alkaline, so it also neutralises the acid from the stomach.', svg: svg(464, 'The liver, gall bladder and bile duct leading to the duodenum, with the stomach and pancreas; beside it a large fat droplet broken by bile into many small droplets with lipase on their surfaces', defs, b), lessons: ['lesson-gis-y9-teeth', 'lesson-gis-y9-stomach-liver', 'lesson-t07-detail-absorption', 'lesson-t07-detail-digestion']};
})();

/* ---------- a villus in detail ---------- */
ART['t07-villus'] = (() => {
  const p = 't07-vi-';
  let b = '';
  const X1 = 176, X2 = 344, CX = 260, TY = 140, R = 84, BOT = 400, E = 22;
  const outline = (o) => `M${X1 - o} ${BOT}V${TY}A${R + o} ${R + o} 0 0 1 ${X2 + o} ${TY}V${BOT}`;
  // gut wall at the base
  b += `<rect x="60" y="${BOT - 6}" width="400" height="46" fill="#f3d6cf"/><path d="M60 ${BOT - 6}H${X1}M${X2} ${BOT - 6}H460" stroke="#c99088" stroke-width="2"/>`;
  // microvilli: a fine brush border just outside
  b += `<path d="${outline(3)}" fill="none" stroke="#e1a49a" stroke-width="7" stroke-dasharray="1.4 2.2"/>`;
  // epithelium, then the core
  b += `<path d="${outline(0)}Z" fill="url(#${p}epi)" stroke="#b5675e" stroke-width="1.6"/><path d="${outline(-E)}Z" fill="#fbeee6"/>`;
  // epithelial cell borders and nuclei
  let c = '';
  for (let y = TY + 14; y < BOT - 4; y += 18) c += `<path d="M${X1} ${y}h${E}M${X2} ${y}h${-E}" stroke="#c98a80" stroke-width="1"/><ellipse cx="${X1 + 12}" cy="${y + 9}" rx="3.5" ry="5" fill="#9b6fc2"/><ellipse cx="${X2 - 12}" cy="${y + 9}" rx="3.5" ry="5" fill="#9b6fc2"/>`;
  for (let a = 0; a <= 180; a += 13) { const t = (180 + a) * Math.PI / 180, ct = Math.cos(t), st = Math.sin(t); c += `<path d="M${f(CX + R * ct)} ${f(TY + R * st)}L${f(CX + (R - E) * ct)} ${f(TY + (R - E) * st)}" stroke="#c98a80" stroke-width="1"/>`; if (a < 180) { const t2 = (180 + a + 6.5) * Math.PI / 180; c += `<circle cx="${f(CX + (R - 11) * Math.cos(t2))}" cy="${f(TY + (R - 11) * Math.sin(t2))}" r="3.6" fill="#9b6fc2"/>`; } }
  b += c;
  // capillary network: blood comes in on the left, leaves on the right; cross-links run behind the lacteal
  const cap = `M216 ${BOT + 40}V${TY}A44 44 0 0 1 304 ${TY}V${BOT + 40}`;
  const rr = rng(31);
  let net = '';
  for (let y = TY + 6; y < BOT - 10; y += 22) { const j = () => f((rr() - .5) * 14); net += `M216 ${y}C236 ${y + +j()} 246 ${y + 10 + +j()} 260 ${y + 6}S288 ${y + 14 + +j()} 304 ${y + 12}`; }
  b += `<path d="${net}" fill="none" stroke="url(#${p}cap)" stroke-width="3" stroke-linecap="round"/>`;
  b += `<path d="${cap}" fill="none" stroke="#7d2420" stroke-width="10" stroke-linecap="round" opacity=".3"/><path d="${cap}" fill="none" stroke="url(#${p}cap)" stroke-width="7" stroke-linecap="round"/>`;
  // lacteal in the centre
  b += `<path d="M250 ${BOT + 40}V160A10 10 0 0 1 270 160V${BOT + 40}Z" fill="#fff7dc" stroke="#d6b56a" stroke-width="1.8"/>`;
  // flow out at the base
  b += A(304, BOT + 30, 304, BOT + 66, '#6a5bb5', 2.4, 9) + A(216, BOT + 66, 216, BOT + 30, '#d94a3d', 2.4, 9) + A(260, BOT + 30, 260, BOT + 66, '#c9a23a', 2.4, 9);
  b += N(312, BOT + 64, 'to the hepatic portal', 'start', {fill: '#4a3b95', w: 600}) + N(312, BOT + 80, 'vein, then the liver', 'start', {fill: '#4a3b95'});
  b += N(254, BOT + 80, 'lymph', 'end', {fill: '#8a6a1a', w: 600});
  // inset: epithelial cells close up
  const ix = 560, iy = 150, ir = 112;
  b += `<path d="M${X2 + 2} 150L${ix - 104} ${iy - 44}M${X2 + 2} 186L${ix - 98} ${iy + 60}" stroke="${LEAD}" stroke-width="1" stroke-dasharray="4 4"/><circle cx="${X2 - 8}" cy="168" r="20" fill="none" stroke="${LEAD}" stroke-width="1.2"/>`;
  let z = `<rect x="${ix - ir}" y="${iy - ir}" width="${2 * ir}" height="${2 * ir}" fill="#fff8f2"/>`;
  for (let i = 0; i < 5; i++) {
    const x = ix - 110 + i * 46;
    z += `<rect x="${x}" y="${iy - 40}" width="44" height="78" rx="4" fill="url(#${p}epi)" stroke="#b5675e" stroke-width="1.4"/><ellipse cx="${x + 22}" cy="${iy + 14}" rx="9" ry="12" fill="#9b6fc2" stroke="#6a4b92"/>`;
    for (let k = 0; k < 9; k++) z += `<rect x="${x + 3 + k * 4.6}" y="${iy - 62}" width="3" height="22" rx="1.5" fill="#efb6ac" stroke="#c98a80" stroke-width=".6"/>`;
  }
  z += `<rect x="${ix - ir}" y="${iy + 38}" width="${2 * ir}" height="${ir}" fill="#fbeee6"/><path d="M${ix - ir} ${iy + 62}H${ix + ir}M${ix - ir} ${iy + 84}H${ix + ir}" stroke="#a8433a" stroke-width="2"/><rect x="${ix - ir}" y="${iy + 63}" width="${2 * ir}" height="20" fill="url(#${p}caph)" opacity=".55"/>`;
  [ix - 74, ix - 18, ix + 40].forEach(x => { z += `<ellipse cx="${x}" cy="${iy + 73}" rx="12" ry="5" fill="#c33a30"/>`; });
  z += A(ix - 50, iy + 30, ix - 50, iy + 60, LEAD, 1.8, 8) + A(ix + 70, iy + 30, ix + 70, iy + 60, LEAD, 1.8, 8);
  b += `<defs><clipPath id="${p}clip"><circle cx="${ix}" cy="${iy}" r="${ir}"/></clipPath></defs><g clip-path="url(#${p}clip)">${z}</g><circle cx="${ix}" cy="${iy}" r="${ir}" fill="none" stroke="${LEAD}" stroke-width="1.5"/>`;
  b += L(486, 26, 'end', ix - 30, iy - 64, 'microvilli', {size: 14}) + N(486, 42, 'more surface area', 'end');
  b += L(704, 268, 'end', ix + 84, iy + 74, 'capillary', {size: 13});
  b += L(ix, iy + ir + 26, 'middle', ix - 44, iy + 30, 'epithelium one cell thick', {size: 14}) + N(ix, iy + ir + 42, 'short distance to the blood', 'middle');
  // labels on the villus
  b += L(150, 120, 'end', X1 + 4, 128, 'epithelium', {note: 'one cell thick'});
  b += L(150, 214, 'end', 226, 216, 'capillaries', {note: 'take up glucose and', via: [192, 210]}) + N(150, 246, 'amino acids', 'end');
  b += L(150, 330, 'end', 254, 330, 'lacteal', {note: 'takes up fatty acids', via: [196, 336]}) + N(150, 362, 'and glycerol', 'end');
  b += N(470, 360, 'Flowing blood carries the', 'start', {fill: INK}) + N(470, 376, 'nutrients away, keeping a', 'start', {fill: INK}) + N(470, 392, 'steep concentration gradient.', 'start', {fill: INK});
  const defs = lin(p + 'epi', '#fbd8cf', '#f2b9ae') + `<linearGradient id="${p}cap" x1="216" y1="0" x2="304" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d94a3d"/><stop offset="1" stop-color="#6a5bb5"/></linearGradient>` + lin(p + 'caph', '#d94a3d', '#b04a6a', false);
  return {title: 'A villus in detail (Extended)', caption: 'Villi and the microvilli on their epithelial cells give the small intestine a very large surface area. The epithelium is one cell thick, so the distance to the blood is short. Capillaries take up glucose and amino acids and carry them to the liver; the lacteal takes up fatty acids and glycerol into the lymph.', svg: svg(500, 'A villus in section: epithelium one cell thick with microvilli, a capillary network carrying blood to the hepatic portal vein, and a central lacteal carrying lymph; a close-up of the epithelial cells shows the microvilli', defs, b), lessons: ['lesson-t07-detail-absorption', 'lesson-gis-y9-absorption'], replaces: ['villus']};
})();

/* ---------- chemical digestion: where each enzyme acts ---------- */
ART['t07-pathways'] = (() => {
  const p = 't07-pa-';
  let b = '';
  const hex = (x, y, r = 10) => `<path d="M${Array.from({length: 6}, (_, i) => { const a = Math.PI / 6 + i * Math.PI / 3; return `${f(x + r * Math.cos(a))} ${f(y + r * Math.sin(a))}`; }).join('L')}Z" fill="url(#${p}glu)" stroke="#b8901c" stroke-width="1.5"/>`;
  const bond = (x1, y1, x2, y2) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="#8a7a5a" stroke-width="2.2"/>`;
  const chain = (x, y, n, gap = 21) => { let s = ''; for (let i = 1; i < n; i++) s += bond(x + (i - 1) * gap, y + (i % 2 ? -5 : 5), x + i * gap, y + (i % 2 ? 5 : -5)); for (let i = 0; i < n; i++) s += hex(x + i * gap, y + (i % 2 ? 5 : -5)); return s; };
  const AA = ['#e86f5a', '#5a9be8', '#6cc06a', '#e8b23a', '#a36fd8', '#4cc2c0'];
  const bead = (x, y, c) => `<circle cx="${f(x)}" cy="${f(y)}" r="8" fill="${c}" stroke="#00000033" stroke-width="1.1"/>`;
  const enz = (x, y, name, l1, l2) => `<rect x="${x - name.length * 4.4 - 14}" y="${y - 15}" width="${name.length * 8.8 + 28}" height="30" rx="15" fill="${ACC}"/>` + T(x, y + 5, name, 'middle', {w: 600, fill: '#fff'}) + N(x, y + 33, l1, 'middle') + (l2 ? N(x, y + 49, l2, 'middle') : '');
  const lane = (y, t) => T(20, y - 38, t, 'start', {w: 600});
  // starch
  let y = 84;
  b += lane(y, 'starch') + chain(28, y, 4);
  b += A(116, y, 314, y, LEAD, 2, 10) + enz(214, y, 'amylase', 'salivary glands, pancreas;', 'in mouth, small intestine');
  b += bond(342, y - 5, 363, y + 5) + hex(342, y - 5) + hex(363, y + 5) + N(352, y - 22, 'maltose', 'middle', {fill: INK, w: 600});
  b += A(390, y, 590, y, LEAD, 2, 10) + enz(490, y, 'maltase', 'on epithelium membranes', 'of the small intestine');
  b += hex(624, y) + hex(660, y) + N(642, y - 22, 'glucose', 'middle', {fill: INK, w: 600});
  // protein
  y = 222;
  b += lane(y, 'protein');
  b += `<path d="M${Array.from({length: 5}, (_, i) => `${f(28 + i * 19)} ${f(y + Math.sin(i * 1.2) * 6)}`).join('L')}" fill="none" stroke="#8a7a5a" stroke-width="2.2"/>`;
  for (let i = 0; i < 5; i++) b += bead(28 + i * 19, y + Math.sin(i * 1.2) * 6, AA[i]);
  b += A(116, y, 590, y, LEAD, 2, 10) + enz(250, y, 'pepsin', 'in the stomach,', 'in acid') + enz(452, y, 'trypsin', 'from the pancreas; small', 'intestine, alkaline');
  [[612, -8], [634, 6], [656, -6], [678, 8], [700, -4]].forEach(([x, d], i) => { b += bead(x, y + d, AA[(i + 1) % 6]); });
  b += N(656, y - 22, 'amino acids', 'middle', {fill: INK, w: 600});
  // fat
  y = 352;
  b += lane(y, 'fats and oils');
  b += `<circle cx="64" cy="${y}" r="26" fill="url(#${p}fat)" stroke="#c99a12" stroke-width="1.6"/>`;
  b += A(116, y, 284, y, LEAD, 2, 10) + `<rect x="166" y="${y - 15}" width="68" height="30" rx="15" fill="#e3f1d9" stroke="#7fb36a" stroke-width="1.4"/>` + T(200, y + 5, 'bile', 'middle', {w: 600, fill: '#2f6b28'}) + N(200, y + 33, 'emulsifies:', 'middle') + N(200, y + 49, 'not an enzyme', 'middle');
  [[-14, -10, 9], [10, -12, 8], [0, 8, 9], [-20, 12, 7], [20, 10, 7]].forEach(([dx, dy, rr]) => { b += `<circle cx="${320 + dx}" cy="${y + dy}" r="${rr}" fill="url(#${p}fat)" stroke="#c99a12" stroke-width="1.3"/>`; });
  b += N(320, y - 28, 'small droplets', 'middle', {fill: INK, w: 600});
  b += A(366, y, 556, y, LEAD, 2, 10) + enz(460, y, 'lipase', 'from the pancreas;', 'acts in small intestine');
  b += `<rect x="574" y="${y - 22}" width="12" height="44" rx="4" fill="#c9b3ea" stroke="#7a5bb0" stroke-width="1.4"/>`;
  b += [-14, 0, 14].map(d => `<path d="M604 ${y + d}${Array.from({length: 8}, (_, i) => `l11 ${i % 2 ? 5 : -5}`).join('')}" fill="none" stroke="#d08a1c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  b += N(580, y + 40, 'glycerol', 'middle', {fill: INK, w: 600}) + N(650, y + 40, 'fatty acids', 'middle', {fill: INK, w: 600});
  // pH along the gut
  const py = 470;
  b += `<line x1="16" y1="${py - 40}" x2="704" y2="${py - 40}" stroke="#dbe7df" stroke-width="1.2"/>` + T(20, py - 14, 'pH along the gut', 'start', {w: 600, size: 14});
  b += `<rect x="170" y="${py - 28}" width="530" height="20" rx="10" fill="url(#${p}ph)"/>`;
  b += N(230, py + 10, 'mouth: about neutral', 'middle', {fill: INK}) + N(430, py + 10, 'stomach: acid (hydrochloric acid)', 'middle', {fill: INK}) + N(620, py + 10, 'small intestine: alkaline', 'middle', {fill: INK});
  b += N(620, py + 26, 'bile neutralises the acid', 'middle');
  const defs = rad(p + 'glu', '#fff2a6', '#f0c21f') + rad(p + 'fat', '#fff6c4', '#f2cf4a', .4, .35, .8) + `<linearGradient id="${p}ph" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a6d98a"/><stop offset=".22" stop-color="#cfe58a"/><stop offset=".34" stop-color="#f29a6a"/><stop offset=".62" stop-color="#ee7c5a"/><stop offset=".74" stop-color="#9fd2c6"/><stop offset="1" stop-color="#8ab4e8"/></linearGradient>`;
  return {title: 'Where each enzyme works (Extended)', caption: 'Amylase breaks starch to maltose, and maltase on the membranes of the intestinal epithelium breaks maltose to glucose. Pepsin digests protein in the acid of the stomach and trypsin in the alkaline small intestine. Bile emulsifies fat, then lipase breaks it to fatty acids and glycerol.', svg: svg(506, 'Three digestion pathways: starch to maltose by amylase and to glucose by maltase; protein to amino acids by pepsin and trypsin; fat emulsified by bile then digested by lipase to glycerol and fatty acids; and a strip showing the pH in the mouth, stomach and small intestine', defs, b), lessons: ['lesson-t07-detail-absorption', 'lesson-gis-y9-stomach-liver', 'lesson-gis-y9-enzymes-intro']};
})();

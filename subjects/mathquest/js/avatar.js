// The gear avatar: one layered SVG character that wears the equipped items (redrawn from v1's game-avatar.js).
// Every wearable is drawn in the same coordinate system and replaces or dresses the matching body part, in
// the item's theme colours; rare and better items glow in their rarity colour. Pure string output (no DOM),
// so it renders in Node too. Idle motion (a gentle bob, blinking, a turning aura) is CSS in app.css and is
// switched off by reduced motion.
import {equippedItem, SLOTS} from './gear.js';

/** Theme palettes (v1): base, light, dark, glow and trim colours of an item's art. */
const PALETTES = {
  pixel: {base: '#4877e6', light: '#88d3ff', dark: '#273b89', glow: '#48efff', trim: '#d8f8ff'},
  jungle: {base: '#279b69', light: '#a1e865', dark: '#135a45', glow: '#b8ff83', trim: '#defba2'},
  cosmic: {base: '#6954c7', light: '#b9a4ff', dark: '#342866', glow: '#e7a9ff', trim: '#ffdb84'},
  royal: {base: '#7753c6', light: '#c8a2ed', dark: '#402b76', glow: '#e2baff', trim: '#ffd275'},
  robot: {base: '#3d8fa6', light: '#8ae2e0', dark: '#21486f', glow: '#67f2e2', trim: '#ffdd86'},
  dragon: {base: '#c2474f', light: '#f6905c', dark: '#6e2a3c', glow: '#ffad60', trim: '#ffd47a'},
  ocean: {base: '#268ead', light: '#94e8f5', dark: '#245879', glow: '#79f3ff', trim: '#dcfbff'},
  winter: {base: '#6f9dce', light: '#d6efff', dark: '#37547b', glow: '#b3edff', trim: '#e6faff'}
};
/** Rarity glow colours (bright, for glows on the dark avatar stage). */
export const RARITY_GLOW = Object.freeze({common: '#b8c4d9', uncommon: '#4ade80', rare: '#60a5fa', legendary: '#c084fc', mythic: '#fb923c', secret: '#f472b6'});

const INK = '#1d2044';
const SKIN = {light: '#ffe2c4', base: '#f6c39f', dark: '#e3a07c'};
const HAIR = {base: '#2a2f5a', dark: '#171a38', light: '#4a5296'};
const DEFAULT_TOP = {base: '#4f5bd5', light: '#8f9cf5', dark: '#2f358f', glow: '#a5b4fc', trim: '#ffd166'};
const OUT = `stroke="${INK}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"`;

const pal = item => PALETTES[item?.theme] || DEFAULT_TOP;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const glowAttr = (item, p) => (item && item.rarity !== 'common' ? ` filter="url(#${p}-g-${item.rarity})"` : '');
const fancy = item => ['legendary', 'mythic', 'secret'].includes(item?.rarity);

/** A small four-point sparkle. */
const sparkle = (x, y, r, fill, cls = '') => `<path class="${cls}" d="M${x} ${y - r}Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y}Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r}Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y}Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r}Z" fill="${fill}"/>`;

/** A badge on the chest or a helmet: a bar (common), a diamond (rare), a star (legendary and up). */
function crest(item, x, y, s = 1) {
  const c = pal(item);
  if (!item) return `<text x="${x}" y="${y + 5.5}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="${17 * s}" fill="${DEFAULT_TOP.trim}">π</text>`;
  if (fancy(item)) return sparkle(x, y, 8.5 * s, c.trim) + `<circle cx="${x}" cy="${y}" r="${2 * s}" fill="#fff"/>`;
  if (item.rarity === 'rare' || item.rarity === 'uncommon') return `<path d="M${x} ${y - 7 * s}l${6 * s} ${7 * s}-${6 * s} ${7 * s}-${6 * s}-${7 * s}Z" fill="${c.glow}" stroke="${c.trim}" stroke-width="1.6"/>`;
  return `<path d="M${x - 7 * s} ${y}h${14 * s}" stroke="${c.trim}" stroke-width="3" stroke-linecap="round"/>`;
}

// ------------------------------------------------------------------------------------------ layers

function auraBack(item, p) {
  if (!item) return '';
  const c = pal(item), g = RARITY_GLOW[item.rarity];
  return `<g class="av-aura">
    <circle cx="120" cy="150" r="112" fill="url(#${p}-aura)"/>
    <g class="av-aura-ring"><ellipse cx="120" cy="156" rx="96" ry="118" fill="none" stroke="${c.glow}" stroke-width="2" stroke-dasharray="2 12" stroke-linecap="round" opacity=".55"/></g>
    ${sparkle(38, 70, 7, c.glow, 'av-spark')}${sparkle(206, 108, 6, g, 'av-spark av-spark-2')}${sparkle(30, 196, 5, g, 'av-spark av-spark-3')}${sparkle(212, 222, 7, c.glow, 'av-spark')}
  </g>`;
}

function auraHalo(item, p) {
  if (!item) return '';
  const c = pal(item), y = item.rarity === 'secret' ? 22 : 26;
  return `<g class="av-halo"${glowAttr(item, p)}>
    <ellipse cx="120" cy="${y + 2}" rx="38" ry="8.5" fill="none" stroke="${c.dark}" stroke-width="7" opacity=".45"/>
    <ellipse cx="120" cy="${y}" rx="38" ry="8.5" fill="none" stroke="${c.glow}" stroke-width="5"/>
    <ellipse cx="120" cy="${y - 1}" rx="36" ry="7" fill="none" stroke="#fff" stroke-width="1.3" opacity=".9"/>
    ${item.rarity === 'secret' || item.rarity === 'mythic' ? `<circle cx="84" cy="${y + 1}" r="3.2" fill="#fff"/><circle cx="156" cy="${y - 1}" r="2.4" fill="${c.trim}"/>` : ''}
  </g>`;
}

function backGear(item, p) {
  if (!item) return '';
  const c = pal(item), name = item.name.toLowerCase();
  const g = glowAttr(item, p);
  if (/wing/.test(name)) {
    return `<g class="av-back av-wings"${g}>
      <path d="M96 168Q58 112 18 128Q34 152 22 182Q48 176 58 196Q72 182 98 196Z" fill="${c.base}" ${OUT}/>
      <path d="M144 168Q182 112 222 128Q206 152 218 182Q192 176 182 196Q168 182 142 196Z" fill="${c.base}" ${OUT}/>
      <path d="M90 170Q62 142 34 136M150 170Q178 142 206 136" fill="none" stroke="${c.light}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M86 182Q66 170 44 166M154 182Q174 170 196 166" fill="none" stroke="${c.trim}" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
    </g>`;
  }
  if (/cape/.test(name)) {
    return `<g class="av-back av-cape"${g}>
      <path d="M92 150Q80 154 76 176L62 262Q120 282 178 262L164 176Q160 154 148 150Z" fill="${c.base}" ${OUT}/>
      <path d="M66 254Q120 272 174 254" fill="none" stroke="${c.trim}" stroke-width="4"/>
      <path d="M82 190L74 250M158 190L166 250" stroke="${c.light}" stroke-width="2.5" opacity=".55" stroke-linecap="round"/>
    </g>`;
  }
  const jets = /rocket|jet|frame/.test(name);
  return `<g class="av-back av-pack"${g}>
    ${jets ? `<path class="av-flame" d="M64 222q6 22 2 30q8-8 8-30Z M176 222q-6 22-2 30q-8-8-8-30Z" fill="${c.glow}"/>
      <rect x="58" y="160" width="20" height="64" rx="9" fill="${c.dark}" ${OUT}/><rect x="162" y="160" width="20" height="64" rx="9" fill="${c.dark}" ${OUT}/>
      <path d="M62 172h12M166 172h12" stroke="${c.trim}" stroke-width="3" stroke-linecap="round"/>` : ''}
    <rect x="78" y="146" width="84" height="88" rx="22" fill="${c.dark}" ${OUT}/>
    <rect x="84" y="152" width="72" height="76" rx="17" fill="${c.base}"/>
    <path d="M92 160h56" stroke="${c.light}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
  </g>`;
}

function legs() {
  return `<g class="av-legs">
    <path d="M97 214h21l-1 44h-20Z" fill="#2c3263" ${OUT}/>
    <path d="M122 214h21l0 44h-20Z" fill="#2c3263" ${OUT}/>
    <path d="M108 224v26M132 224v26" stroke="#4a5296" stroke-width="2" opacity=".6" stroke-linecap="round"/>
  </g>`;
}

function boots(item, p) {
  const c = pal(item), have = !!item;
  const fill = have ? c.base : '#3b4277';
  const shoes = `<path d="M96 249H119V268Q119 276 111 276H89Q82 276 82 270Q82 263 90 261L96 259Z" fill="${fill}" ${OUT}/>
    <path d="M144 249H121V268Q121 276 129 276H151Q158 276 158 270Q158 263 150 261L144 259Z" fill="${fill}" ${OUT}/>
    <path d="M86 271.5H116M124 271.5H154" stroke="${have ? c.trim : '#9aa3d6'}" stroke-width="2.8" stroke-linecap="round"/>`;
  const extra = have ? `<path d="M99 255H116M124 255H141" stroke="${c.light}" stroke-width="3" stroke-linecap="round"/>
    ${fancy(item) ? sparkle(107, 264, 4, c.trim) + sparkle(133, 264, 4, c.trim) : ''}` : '';
  return `<g class="av-boots"${have ? glowAttr(item, p) : ''}>${shoes}${extra}</g>`;
}

function torso(item, p) {
  const c = pal(item), have = !!item, name = (item?.name || '').toLowerCase();
  const robe = /robe|coat/.test(name);
  const suit = /suit|uniform/.test(name);
  return `<g class="av-top"${have ? glowAttr(item, p) : ''}>
    ${robe ? `<path d="M90 206L80 246Q100 254 120 248Q140 254 160 246L150 206Z" fill="${c.dark}" ${OUT}/>
      <path d="M84 240Q100 247 117 243M123 243Q140 247 156 240" fill="none" stroke="${c.trim}" stroke-width="2.6" stroke-linecap="round"/>` : ''}
    <path d="M94 146Q120 138 146 146Q160 152 160 168L156 214Q140 226 120 226Q100 226 84 214L80 168Q80 152 94 146Z" fill="url(#${p}-top)" ${OUT}/>
    <path d="M92 158Q120 150 148 158" fill="none" stroke="${c.light}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <path d="M108 145L120 160L132 145" fill="${c.dark}" stroke="${c.trim}" stroke-width="2.2" stroke-linejoin="round"/>
    ${suit ? `<path d="M120 162v52" stroke="${c.dark}" stroke-width="2.5"/><circle cx="120" cy="196" r="2.2" fill="${c.trim}"/><circle cx="120" cy="206" r="2.2" fill="${c.trim}"/>` : ''}
    ${!have || !suit ? `<circle cx="120" cy="184" r="12.5" fill="${c.dark}" opacity=".55"/>` : ''}
    ${crest(item, 120, 184, 1)}
    <path d="M86 210Q120 224 154 210" fill="none" stroke="${c.trim}" stroke-width="3.2" stroke-linecap="round"/>
  </g>`;
}

function arms(top) {
  const c = pal(top);
  // Sleeves: a dark outline stroke under a coloured one gives clean rounded arms.
  return `<g class="av-arms">
    <path d="M92 160L76 206M148 160L164 206" stroke="${INK}" stroke-width="23" stroke-linecap="round"/>
    <path d="M92 160L76 206M148 160L164 206" stroke="${c.base}" stroke-width="16.2" stroke-linecap="round"/>
    <path d="M90 166L81 192M150 166L159 192" stroke="${c.light}" stroke-width="3" stroke-linecap="round" opacity=".55"/>
  </g>`;
}

function hands(item, p) {
  const c = pal(item), have = !!item;
  const big = have && /gauntlet|talon|cuff/.test(item.name.toLowerCase());
  const one = (x, d) => have
    ? `<rect x="${x - 11}" y="${big ? 197 : 200}" width="22" height="${big ? 11 : 8}" rx="4" fill="${c.dark}" ${OUT}/>
       <circle cx="${x}" cy="214" r="11" fill="${c.base}" ${OUT}/>
       <path d="M${x - 6} 210q6 -4 12 0" stroke="${c.light}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
       <path d="M${x - 9} ${big ? 202.5 : 204}h18" stroke="${c.trim}" stroke-width="2.4" stroke-linecap="round"/>
       ${/talon/.test(item.name.toLowerCase()) ? `<path d="M${x - 7} 223l-2 6M${x} 225v6M${x + 7} 223l2 6" stroke="${c.trim}" stroke-width="2.4" stroke-linecap="round"/>` : ''}`
    : `<circle cx="${x}" cy="213" r="9.5" fill="${SKIN.base}" ${OUT}/><path d="M${x + d * 3} 207q${d * 3} 3 ${d * 2} 7" stroke="${SKIN.dark}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  return `<g class="av-hands"${have ? glowAttr(item, p) : ''}>${one(74, 1)}${one(166, -1)}</g>`;
}

function strap(back) {
  if (!back || /wing|cape/.test(back.name.toLowerCase())) return '';
  const c = pal(back);
  return `<g class="av-straps"><path d="M100 148Q96 176 101 206M140 148Q144 176 139 206" fill="none" stroke="${c.dark}" stroke-width="6" stroke-linecap="round"/>
    <path d="M100 148Q96 176 101 206M140 148Q144 176 139 206" fill="none" stroke="${c.trim}" stroke-width="2" stroke-linecap="round" opacity=".8"/></g>`;
}

function head(p) {
  return `<g class="av-head">
    <rect x="111" y="128" width="18" height="18" rx="6" fill="${SKIN.dark}" ${OUT}/>
    <ellipse cx="77" cy="98" rx="9" ry="11" fill="${SKIN.base}" ${OUT}/>
    <ellipse cx="163" cy="98" rx="9" ry="11" fill="${SKIN.base}" ${OUT}/>
    <path d="M76 92Q76 48 120 48Q164 48 164 92Q164 136 120 138Q76 136 76 92Z" fill="url(#${p}-skin)" ${OUT}/>
    <path d="M74 94Q68 46 116 42Q170 40 166 94L158 84Q152 72 146 64Q124 76 92 68Q84 78 82 92Z" fill="url(#${p}-hair)" ${OUT}/>
    <path d="M100 56Q116 50 134 54" stroke="${HAIR.light}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="96" cy="112" rx="8" ry="5" fill="#ff9e9e" opacity=".45"/>
    <ellipse cx="144" cy="112" rx="8" ry="5" fill="#ff9e9e" opacity=".45"/>
    <path d="M97 87q6-4 12 0M131 87q6-4 12 0" stroke="${HAIR.base}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g class="av-eyes"><ellipse cx="103" cy="100" rx="5.2" ry="6.6" fill="${INK}"/><ellipse cx="137" cy="100" rx="5.2" ry="6.6" fill="${INK}"/>
      <circle cx="104.8" cy="97.6" r="1.9" fill="#fff"/><circle cx="138.8" cy="97.6" r="1.9" fill="#fff"/></g>
    <path d="M112 115Q120 122 128 115" fill="none" stroke="#a24a5e" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function headpiece(item, p) {
  if (!item) return '';
  const c = pal(item), name = item.name.toLowerCase(), g = glowAttr(item, p);
  if (/crown|circlet/.test(name) && !/halo/.test(name)) {
    const circlet = /circlet/.test(name);
    if (circlet) {
      return `<g class="av-headpiece"${g}><path d="M78 74Q120 60 162 74L160 82Q120 70 80 82Z" fill="${c.base}" ${OUT}/>
        <path d="M120 58l7 10-7 10-7-10Z" fill="${c.glow}" stroke="${c.trim}" stroke-width="2"/>${sparkle(120, 68, 4, '#fff')}</g>`;
    }
    return `<g class="av-headpiece"${g}><path d="M84 70L80 38L98 52L110 30L120 46L130 30L142 52L160 38L156 70Z" fill="url(#${p}-helm)" ${OUT}/>
      <path d="M82 64Q120 56 158 64L158 74Q120 66 82 74Z" fill="${c.dark}" stroke="${c.trim}" stroke-width="2.4"/>
      <circle cx="110" cy="30" r="3.4" fill="${c.trim}"/><circle cx="130" cy="30" r="3.4" fill="${c.trim}"/>
      ${crest(item, 120, 58, 0.8)}</g>`;
  }
  if (/cap|visor/.test(name)) {
    const visor = /visor/.test(name);
    return `<g class="av-headpiece"${g}>
      <path d="M74 84Q72 42 120 40Q168 42 166 84Z" fill="url(#${p}-helm)" ${OUT}/>
      ${visor ? `<path d="M72 80Q120 70 168 80L170 92Q120 84 70 92Z" fill="${c.light}" opacity=".9" ${OUT}/>` : `<path d="M150 80Q178 78 190 88Q172 94 146 90Z" fill="${c.dark}" ${OUT}/>`}
      <path d="M74 80Q120 72 166 80" fill="none" stroke="${c.trim}" stroke-width="3"/>
      <path d="M92 56Q104 48 118 48" stroke="${c.light}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".75"/>
      ${crest(item, 120, 62, 0.85)}
    </g>`;
  }
  const horns = /horn|dragon/.test(name) || item.theme === 'dragon';
  const antenna = item.theme === 'robot' || /rocket|antenna/.test(name);
  return `<g class="av-headpiece"${g}>
    ${horns ? `<path d="M86 56L70 22L100 46Z M154 56L170 22L140 46Z" fill="${c.light}" ${OUT}/>` : ''}
    ${antenna ? `<path d="M120 40V20" stroke="${INK}" stroke-width="3.4"/><circle cx="120" cy="17" r="6" fill="${c.glow}" ${OUT}/>` : ''}
    <path d="M72 96Q66 38 120 38Q174 38 168 96L160 98Q158 70 120 68Q82 70 80 98Z" fill="url(#${p}-helm)" ${OUT}/>
    <path d="M78 82Q120 66 162 82" fill="none" stroke="${c.trim}" stroke-width="3"/>
    <rect x="66" y="84" width="14" height="26" rx="7" fill="${c.dark}" ${OUT}/><rect x="160" y="84" width="14" height="26" rx="7" fill="${c.dark}" ${OUT}/>
    <path d="M94 52Q106 44 120 44" stroke="${c.light}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".75"/>
    ${crest(item, 120, 56, 0.85)}
  </g>`;
}

// ------------------------------------------------------------------------------------------ public

/** "Starter Cap, Nebula Robe and Comet Boots" or "No gear equipped". */
export function avatarDescription(gear) {
  const worn = SLOTS.map(s => equippedItem(gear, s.id)).filter(Boolean).map(i => i.name);
  if (!worn.length) return 'Your avatar, wearing no gear yet';
  const list = worn.length === 1 ? worn[0] : `${worn.slice(0, -1).join(', ')} and ${worn.at(-1)}`;
  return `Your avatar wearing ${list}`;
}

/** The avatar as an SVG element (browser only). */
export function avatarNode(gear, opts) {
  const t = document.createElement('template');
  t.innerHTML = renderAvatar(gear, opts).trim();
  return t.content.firstChild;
}

/**
 * The avatar SVG markup.
 * @param {object} gear state.gear
 * @param {{id?:string, label?:string, size?:number|string, decorative?:boolean, cls?:string, crop?:'full'|'head'}} [o]
 *   id: prefix for the SVG's gradient/filter ids (unique per avatar on the page); crop 'head': a square
 *   head-and-shoulders view (for small round badges)
 */
export function renderAvatar(gear, {id = 'av', label, size, decorative = false, cls = '', crop = 'full'} = {}) {
  const p = String(id).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 24) || 'av';
  const it = Object.fromEntries(SLOTS.map(s => [s.id, equippedItem(gear, s.id)]));
  const top = pal(it.body), helm = pal(it.head);
  const glowDefs = Object.entries(RARITY_GLOW).filter(([r]) => r !== 'common').map(([r, col]) => {
    const strong = r === 'legendary' || r === 'mythic' || r === 'secret';
    return `<filter id="${p}-g-${r}" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="0" stdDeviation="${strong ? 3.6 : 2.2}" flood-color="${col}" flood-opacity="${r === 'uncommon' ? 0.55 : 0.9}"/></filter>`;
  }).join('');
  const auraCol = it.aura ? RARITY_GLOW[it.aura.rarity] : '#fff';
  const a11y = decorative ? 'aria-hidden="true" focusable="false"' : `role="img" aria-label="${esc(label || avatarDescription(gear))}"`;
  const headCrop = crop === 'head';
  const dims = size ? ` width="${size}" height="${headCrop ? size : Math.round(Number(size) * 1.25) || size}"` : '';
  return `<svg class="avatar-svg ${esc(cls)}" viewBox="${headCrop ? '54 10 132 132' : '0 0 240 300'}"${dims} xmlns="http://www.w3.org/2000/svg" ${a11y}>
  <defs>
    <linearGradient id="${p}-skin" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${SKIN.light}"/><stop offset="1" stop-color="${SKIN.base}"/></linearGradient>
    <linearGradient id="${p}-hair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${HAIR.base}"/><stop offset="1" stop-color="${HAIR.dark}"/></linearGradient>
    <linearGradient id="${p}-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${top.light}"/><stop offset=".45" stop-color="${top.base}"/><stop offset="1" stop-color="${top.dark}"/></linearGradient>
    <linearGradient id="${p}-helm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${helm.light}"/><stop offset=".55" stop-color="${helm.base}"/><stop offset="1" stop-color="${helm.dark}"/></linearGradient>
    <radialGradient id="${p}-aura"><stop offset="0" stop-color="${auraCol}" stop-opacity=".34"/><stop offset=".6" stop-color="${auraCol}" stop-opacity=".12"/><stop offset="1" stop-color="${auraCol}" stop-opacity="0"/></radialGradient>
    ${glowDefs}
  </defs>
  <ellipse class="av-shadow" cx="120" cy="284" rx="58" ry="8" fill="#000" opacity=".28"/>
  ${auraBack(it.aura, p)}
  <g class="av-figure">
    ${backGear(it.back, p)}
    ${legs()}
    ${boots(it.legs, p)}
    ${arms(it.body)}
    ${torso(it.body, p)}
    ${strap(it.back)}
    ${head(p)}
    ${headpiece(it.head, p)}
    ${hands(it.hands, p)}
    ${auraHalo(it.aura, p)}
  </g>
</svg>`;
}

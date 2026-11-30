// Cosmetic gear (ported from MathQuest v1's game-items.js, gear-crates.js and rewards.js): crates, slots,
// rarities, items, the crate draw, resale values, duplicates, equip / unequip, the v1 wallet migration and
// the buffs equipped gear gives. Pure module: no DOM, no storage; store.js owns the state and the wallet.
//
// Gear state (state.gear in the store):
//   {owned:[itemId]           items with at least one copy, in the order they were first collected
//    counts:{[itemId]: n}     copies of each item (duplicates are counted, n ≥ 1)
//    equipped:{[slot]: itemId} one item per slot, always one the student owns and of that slot
//    carry:{[slot]: 0..99}}   hundredths of a point a points boost has not paid yet (see applyBoost)
// Item ids are v1's ids ('helmet-rare', and v1's older 'pixel-common' style ids), so v1 gear migrates as is.

// ------------------------------------------------------------------------------------------ data

/**
 * The six rarities. `weight` is the integer chance out of 10000 used by the draw (v1's percentages × 100),
 * `mult` multiplies the slot's base buff, `resale` is the fraction of the crate cost a sold copy refunds.
 */
export const RARITIES = deepFreeze([
  {id: 'common', name: 'Common', mult: 1, weight: 4625, resale: 0.20},
  {id: 'uncommon', name: 'Uncommon', mult: 2, weight: 3000, resale: 0.30},
  {id: 'rare', name: 'Rare', mult: 3, weight: 2000, resale: 0.40},
  {id: 'legendary', name: 'Legendary', mult: 4, weight: 250, resale: 0.55},
  {id: 'mythic', name: 'Mythic', mult: 5, weight: 100, resale: 0.65},
  {id: 'secret', name: 'Secret', mult: 6, weight: 25, resale: 0.80}
]);
/** Total of the rarity weights: every crate draws an integer in [0, ODDS_TOTAL). */
export const ODDS_TOTAL = 10000;

/**
 * The six slots. `base` × the rarity's `mult` is the buff of an item in that slot.
 *   head:  hint power (practice: after a wrong answer, reveal up to n steps of the worked solution)
 *   body, hands, back, aura: a % boost to the GIS Points of one kind of MathQuest reward
 *   legs:  a % boost to all XP
 * `reward` names the store reward a points slot boosts.
 */
export const SLOTS = deepFreeze([
  {id: 'head', label: 'Headpiece', crate: 'helmet', kind: 'hint', base: 1, bonus: 'Hint power', reward: null},
  {id: 'body', label: 'Outfit', crate: 'outfit', kind: 'points', base: 5, bonus: 'Practice GIS Points', reward: 'practice'},
  {id: 'hands', label: 'Gloves', crate: 'gloves', kind: 'points', base: 5, bonus: 'Video GIS Points', reward: 'video'},
  {id: 'legs', label: 'Boots', crate: 'boots', kind: 'xp', base: 10, bonus: 'Bonus XP', reward: null},
  {id: 'back', label: 'Back gear', crate: 'backpack', kind: 'points', base: 5, bonus: 'Mastery GIS Points', reward: 'mastered'},
  {id: 'aura', label: 'Aura', crate: 'halo', kind: 'points', base: 5, bonus: 'Level-test GIS Points', reward: 'test'}
]);
/** Which slot boosts each kind of points reward (store.js reserve()). */
export const REWARD_SLOT = Object.freeze({practice: 'body', video: 'hands', mastered: 'back', test: 'aura'});

/** The six crates: one per slot, as in v1 (same ids, costs and art). */
export const CRATES = deepFreeze([
  {id: 'helmet', slot: 'head', name: 'Helmet Crate', theme: 'pixel', cost: 100, desc: 'Headpieces only: caps, crowns, circlets and helms.'},
  {id: 'outfit', slot: 'body', name: 'Outfit Crate', theme: 'cosmic', cost: 115, desc: 'Outfits only: hoodies, robes, uniforms and suits.'},
  {id: 'gloves', slot: 'hands', name: 'Gloves Crate', theme: 'ocean', cost: 110, desc: 'Hand gear only: grips, gloves, cuffs and gauntlets.'},
  {id: 'boots', slot: 'legs', name: 'Boots Crate', theme: 'royal', cost: 120, desc: 'Leg gear only: kicks, striders and boots.'},
  {id: 'backpack', slot: 'back', name: 'Backpack Crate', theme: 'robot', cost: 125, desc: 'Back gear only: packs, capes, jet packs and wings.'},
  {id: 'halo', slot: 'aura', name: 'Halo Crate', theme: 'dragon', cost: 130, desc: 'Auras only: rings, lights and glows.'}
]);

/** Item names and themes per slot, in rarity order (v1's slotItemDefs). */
const SLOT_ITEMS = {
  head: [['Starter Cap', 'pixel'], ['Leaf Visor', 'jungle'], ['Star Circlet', 'cosmic'], ['Scholar Crown', 'royal'], ['Rocket Helm', 'robot'], ['Galaxy Halo Crown', 'dragon']],
  body: [['Arcade Hoodie', 'pixel'], ['Explorer Vest', 'jungle'], ['Nebula Robe', 'cosmic'], ['Royal Uniform', 'royal'], ['Circuit Suit', 'robot'], ['Dragon Scale Coat', 'dragon']],
  hands: [['Bit Grips', 'pixel'], ['Vine Wraps', 'jungle'], ['Orbit Gloves', 'cosmic'], ['Gold Cuffs', 'royal'], ['Servo Gauntlets', 'robot'], ['Inferno Talons', 'dragon']],
  legs: [['Turbo Kicks', 'pixel'], ['Trail Striders', 'jungle'], ['Current Fins', 'ocean'], ['Comet Boots', 'cosmic'], ['Champion Boots', 'royal'], ['Phase Walkers', 'robot']],
  back: [['Data Pack', 'pixel'], ['Canopy Pack', 'jungle'], ['Polar Cape', 'winter'], ['Rocket Frame', 'cosmic'], ['Jet Pack', 'robot'], ['Dragon Wings', 'dragon']],
  aura: [['Neon Pulse', 'pixel'], ['Aqua Ring', 'ocean'], ['Aurora Mist', 'winter'], ['Wisdom Light', 'royal'], ['Inferno Crest', 'dragon'], ['Galaxy Halo', 'cosmic']]
};

const slotOf = id => SLOTS.find(s => s.id === id);
const crateOfSlot = slot => CRATES.find(c => c.slot === slot);
const artFor = (slot, rarity) => `assets/cosmetics/${crateOfSlot(slot).id}-${rarity}.png`;

/** The 36 crate items: id `<crate>-<rarity>`. */
export const ITEMS = deepFreeze(CRATES.flatMap(crate => RARITIES.map((r, i) => {
  const [name, theme] = SLOT_ITEMS[crate.slot][i];
  return {id: `${crate.id}-${r.id}`, crate: crate.id, slot: crate.slot, rarity: r.id, name, theme,
    price: crate.cost, bonus: slotOf(crate.slot).base * r.mult, img: artFor(crate.slot, r.id)};
})));

/**
 * Items from v1's first crates (themed crates whose six items covered the six slots). They cannot be
 * opened any more, but v1 never wiped an inventory, so a v1 student may still own some.
 */
const LEGACY_CRATES = [
  {id: 'pixel', names: ['Pixel Visor', 'Arcade Jacket', 'Bit Gloves', '8-Bit Sneakers', 'Pixel Pack', 'Neon Halo']},
  {id: 'cosmic', names: ['Star Circlet', 'Nebula Robe', 'Orbit Gloves', 'Comet Boots', 'Rocket Frame', 'Galaxy Halo']},
  {id: 'jungle', names: ['Leaf Crown', 'Explorer Vest', 'Vine Grips', 'Trail Walkers', 'Canopy Pack', 'Firefly Glow']},
  {id: 'ocean', names: ['Coral Crown', 'Tide Jacket', 'Pearl Gloves', 'Flipper Boots', 'Shell Pack', 'Ocean Aura']},
  {id: 'dragon', names: ['Dragon Horns', 'Scale Armor', 'Flame Claws', 'Ember Boots', 'Dragon Wings', 'Inferno Aura']},
  {id: 'winter', names: ['Frost Cap', 'Snow Coat', 'Ice Mittens', 'Glacier Boots', 'Polar Cape', 'Snowstorm Aura']},
  {id: 'robot', names: ['Robot Antenna', 'Circuit Suit', 'Servo Gloves', 'Turbo Boots', 'Jetpack', 'Hologram Aura']},
  {id: 'royal', names: ['Scholar Crown', 'Royal Coat', 'Gold Gauntlets', 'Champion Boots', 'Velvet Cape', 'Wisdom Glow']}
];
export const LEGACY_ITEMS = deepFreeze(LEGACY_CRATES.flatMap(c => RARITIES.map((r, i) => {
  const slot = SLOTS[i];
  return {id: `${c.id}-${r.id}`, crate: c.id, slot: slot.id, rarity: r.id, name: c.names[i], theme: c.id,
    price: 0, bonus: slot.base * r.mult, img: artFor(slot.id, r.id), legacy: true};
})));

const BY_ID = new Map([...ITEMS, ...LEGACY_ITEMS].map(x => [x.id, x]));

/** Largest number of copies of one item kept (a corrupt or edited state cannot grow without bound). */
export const MAX_COPIES = 1_000_000;

// ------------------------------------------------------------------------------------------ lookups

/** An item by id (crate or legacy), or null. */
export function itemById(id) {
  return typeof id === 'string' ? BY_ID.get(id) ?? null : null;
}
export const rarityById = id => RARITIES.find(r => r.id === id) ?? null;
export const slotById = id => SLOTS.find(s => s.id === id) ?? null;
export const crateById = id => CRATES.find(c => c.id === id) ?? null;
/** The crate that sells items for a slot. */
export const crateForSlot = slot => crateOfSlot(slot) ?? null;

/** GIS Points one sold copy refunds: floor(crate cost × the rarity's resale rate) (v1 gearSellValue). */
export function sellValue(item) {
  const it = typeof item === 'string' ? itemById(item) : item;
  const r = it && rarityById(it.rarity);
  if (!r) return 0;
  const cost = it.price || crateOfSlot(it.slot).cost;
  return Math.floor((cost * Math.round(r.resale * 100)) / 100);
}

/** Odds table for a crate: [{item, rarity, weight, pct}], weights summing to ODDS_TOTAL. */
export function crateOdds(crateId) {
  const crate = crateById(crateId);
  if (!crate) return null;
  return RARITIES.map(r => ({item: ITEMS.find(x => x.crate === crate.id && x.rarity === r.id), rarity: r, weight: r.weight, pct: (r.weight / ODDS_TOTAL) * 100}));
}

// ------------------------------------------------------------------------------------------ random draw

/**
 * A uniform random integer in [0, max) from crypto.getRandomValues, with rejection sampling (no modulo bias).
 * @param {number} max positive integer ≤ 2^32
 * @param {{getRandomValues:Function}} [rng=globalThis.crypto]
 */
export function randomInt(max, rng = globalThis.crypto) {
  if (!Number.isSafeInteger(max) || max <= 0 || max > 2 ** 32) throw new RangeError('randomInt: max must be a positive integer ≤ 2^32');
  if (!rng || typeof rng.getRandomValues !== 'function') throw new Error('No secure random source is available.');
  const limit = 2 ** 32 - (2 ** 32 % max);
  const draw = new Uint32Array(1);
  for (let i = 0; i < 1000; i++) {
    rng.getRandomValues(draw);
    if (draw[0] < limit) return draw[0] % max;
  }
  throw new Error('The random source keeps returning out-of-range values.');
}

/**
 * Draw one item from a crate: rollInt(ODDS_TOTAL) picks the rarity by its integer weight.
 * @param {string} crateId
 * @param {(max:number) => number} [rollInt=randomInt] injectable for tests
 * @returns {object} the item
 */
export function drawItem(crateId, rollInt = randomInt) {
  const odds = crateOdds(crateId);
  if (!odds) throw new Error('Unknown crate.');
  const roll = rollInt(ODDS_TOTAL);
  if (!Number.isInteger(roll) || roll < 0 || roll >= ODDS_TOTAL) throw new Error('Invalid random draw.');
  let cut = 0;
  for (const row of odds) if (roll < (cut += row.weight)) return row.item;
  throw new Error('Random draw failed.');
}

// ------------------------------------------------------------------------------------------ gear state

const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const own = (o, k) => (isObj(o) && Object.hasOwn(o, k) ? o[k] : undefined);
const copies = v => (Number.isFinite(v) ? Math.min(MAX_COPIES, Math.max(0, Math.floor(v))) : 0);

export const emptyGear = () => ({owned: [], counts: {}, equipped: {}, carry: {}});

/**
 * A valid gear object from anything (unknown items, zero counts, equipped items not owned or in the wrong
 * slot are dropped). An id listed in `owned` without a count is one copy (v1's oldest format). Never throws.
 */
export function cleanGear(raw) {
  const g = isObj(raw) ? raw : {};
  const out = emptyGear();
  const ownedList = Array.isArray(g.owned) ? g.owned.slice(0, 500) : [];
  const counts = isObj(g.counts) ? g.counts : isObj(g.gearCounts) ? g.gearCounts : {};
  const ids = [...new Set([...ownedList.filter(x => typeof x === 'string'), ...Object.keys(counts).slice(0, 500)])];
  for (const id of ids) {
    if (id === '__proto__' || !itemById(id)) continue;
    const n = Object.hasOwn(counts, id) ? copies(counts[id]) : 1;
    if (n > 0) out.counts[id] = n;
  }
  out.owned = Object.keys(out.counts);
  for (const s of SLOTS) {
    const id = own(g.equipped, s.id);
    if (typeof id === 'string' && Object.hasOwn(out.counts, id) && itemById(id).slot === s.id) out.equipped[s.id] = id;
    const c = own(g.carry, s.id);
    if (Number.isFinite(c) && c > 0) out.carry[s.id] = Math.min(99, Math.floor(c));
  }
  return out;
}

/** Gear from a v1 wallet ({owned, gearCounts, equipped}), cleaned like v1's own store.clean did. */
export function gearFromV1(wallet) {
  const w = isObj(wallet) ? wallet : {};
  return cleanGear({owned: w.owned, counts: isObj(w.gearCounts) ? w.gearCounts : {}, equipped: w.equipped});
}

/** Total copies held. */
export const totalCopies = gear => Object.values(gear?.counts ?? {}).reduce((a, n) => a + n, 0);

/**
 * Merge `add` into `cur` without losing anything: each item keeps the larger count (so merging twice changes
 * nothing); an empty slot takes `add`'s equipped item; carries stay `cur`'s.
 */
export function mergeGear(cur, add) {
  const a = cleanGear(cur), b = cleanGear(add);
  const counts = {...a.counts};
  for (const [id, n] of Object.entries(b.counts)) counts[id] = Math.max(counts[id] ?? 0, n);
  const equipped = {...b.equipped, ...a.equipped};
  return cleanGear({owned: [...a.owned, ...b.owned], counts, equipped, carry: a.carry});
}

/** Gear with one more copy of an item. */
export function addCopy(gear, id) {
  const g = cleanGear(gear);
  if (!itemById(id)) return g;
  g.counts[id] = Math.min(MAX_COPIES, (g.counts[id] ?? 0) + 1);
  if (!g.owned.includes(id)) g.owned.push(id);
  return g;
}

/** Gear with one copy fewer; the last copy also leaves `owned` and, if equipped, its slot. */
export function removeCopy(gear, id) {
  const g = cleanGear(gear);
  const n = g.counts[id] ?? 0;
  if (n > 1) g.counts[id] = n - 1;
  else if (n === 1) {
    delete g.counts[id];
    g.owned = g.owned.filter(x => x !== id);
    for (const [slot, eq] of Object.entries(g.equipped)) if (eq === id) delete g.equipped[slot];
  }
  return g;
}

/** Gear with an owned item equipped in its slot (unchanged if it is not owned). */
export function equip(gear, id) {
  const g = cleanGear(gear);
  const item = itemById(id);
  if (item && g.counts[id] > 0) g.equipped[item.slot] = id;
  return g;
}

/** Gear with a slot emptied. */
export function unequip(gear, slot) {
  const g = cleanGear(gear);
  delete g.equipped[slot];
  return g;
}

/** The item equipped in a slot (only ever an item of that slot), or null. */
export function equippedItem(gear, slot) {
  const item = itemById(own(gear?.equipped, slot));
  return item && item.slot === slot && (own(gear?.counts, item.id) ?? 0) > 0 ? item : null;
}

// ------------------------------------------------------------------------------------------ buffs

/** The buff value of a slot from the equipped item (0 when the slot is empty). */
export function slotBonus(gear, slot) {
  return equippedItem(gear, slot)?.bonus ?? 0;
}

/**
 * A reward raised by pct %, rounded down and never below the base (v1 rewards.award, with floor).
 * @param {number} base whole, positive
 * @param {number} pct whole percentage (0 = no boost)
 */
export function boosted(base, pct) {
  if (!(base > 0)) return 0;
  if (!(pct > 0)) return base;
  return Math.max(base, Math.floor((base * (100 + pct)) / 100));
}

/**
 * A points reward with its boost, where the fraction of a point that rounding down leaves is kept
 * (in hundredths, `carry`) and paid with a later reward once it adds up to a whole point:
 * amount = base + floor((carry + base × pct) / 100). The total paid is never above the total boost,
 * and never below the base.
 * @returns {{amount:number, carry:number, extra:number}}
 */
export function applyBoost(base, pct, carry = 0) {
  if (!(base > 0)) return {amount: 0, carry: copiesCarry(carry), extra: 0};
  if (!(pct > 0)) return {amount: base, carry: copiesCarry(carry), extra: 0};
  const hundredths = copiesCarry(carry) + base * Math.floor(pct);
  const extra = Math.floor(hundredths / 100);
  return {amount: base + extra, carry: hundredths % 100, extra};
}
const copiesCarry = c => (Number.isFinite(c) && c > 0 ? Math.min(99, Math.floor(c)) : 0);

/** Hint power from the headpiece: steps of a worked solution a wrong answer can reveal (0 without one). */
export const hintPower = gear => slotBonus(gear, 'head');

/** Short buff text for an item or a slot value: "+15% Practice GIS Points", "Hint power 2", "+30% Bonus XP". */
export function buffText(itemOrSlot, value) {
  const item = typeof itemOrSlot === 'object' ? itemOrSlot : null;
  const slot = slotById(item ? item.slot : itemOrSlot);
  const v = item ? item.bonus : value;
  if (!slot) return '';
  if (slot.kind === 'hint') return `Hint power ${v}`;
  return `+${v}% ${slot.bonus}`;
}

/** What a slot's buff does, in a sentence for students. */
export function buffDetail(slotId, value) {
  const v = value;
  switch (slotId) {
    case 'head': return `After a wrong practice answer, reveal up to ${v} ${v === 1 ? 'step' : 'steps'} of the worked solution as a hint (never the final step).`;
    case 'body': return `Right-first-time practice questions pay ${v}% more GIS Points.`;
    case 'hands': return `Watching a topic video to the end pays ${v}% more GIS Points.`;
    case 'legs': return `Everything that earns XP earns ${v}% more.`;
    case 'back': return `Mastering a topic pays ${v}% more GIS Points.`;
    case 'aura': return `Finishing a level test pays ${v}% more GIS Points.`;
    default: return '';
  }
}

/** Every slot with its equipped item and buff: [{slot, item|null, value}]. */
export function buffs(gear) {
  return SLOTS.map(slot => {
    const item = equippedItem(gear, slot.id);
    return {slot, item, value: item ? item.bonus : 0};
  });
}

function deepFreeze(o) {
  if (o && typeof o === 'object' && !Object.isFrozen(o)) {
    Object.freeze(o);
    for (const v of Object.values(o)) deepFreeze(v);
  }
  return o;
}

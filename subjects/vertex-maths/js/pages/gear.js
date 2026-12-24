// Gear: spend GIS Points on crates of cosmetic gear, dress the avatar, sell duplicates (spec additions, v2.2).
//   - the avatar on a chalkboard with the six equipped slots and the boosts they give;
//   - the crate shop (art, slot, cost, odds in a <details>, Open button disabled with its reason);
//   - the collection, filterable by slot and rarity, with Equip / Take off / Sell (confirmed);
//   - opening a crate: a reveal dialog (shake → burst → the item, in its rarity colour; Skip; reduced motion
//     shows the item at once; the find is announced in a live region and focus moves to "Equip now").
// Buying and selling go through store.buyCrate / sellGear (the shared FreshPoints wallet, atomically).
import {h, icon, clear, toast, confirmDialog, plural, reducedMotion, uiPrefs} from '../ui.js';
import {CRATES, SLOTS, RARITIES, ITEMS, itemById, crateOdds, sellValue, buffText, buffDetail, buffs, slotById, rarityById, totalCopies, equippedItem} from '../gear.js';
import {avatarNode, avatarDescription} from '../avatar.js';

export const SLOT_ICON = Object.freeze({head: 'hat', body: 'shirt', hands: 'glove', legs: 'boot', back: 'backpack', aura: 'halo'});
const SLOT_PLURAL = {head: 'Headpieces', body: 'Outfits', hands: 'Gloves', legs: 'Boots', back: 'Back gear', aura: 'Auras'};
const RARITY_INDEX = Object.fromEntries(RARITIES.map((r, i) => [r.id, i]));
const fmt = n => new Intl.NumberFormat('en-GB').format(n);
const pts = n => `${fmt(n)} GIS ${n === 1 ? 'Point' : 'Points'}`;
const pctText = p => `${Number.isInteger(p) ? p : p.toFixed(2).replace(/0$/, '')}%`;
const changeEvent = () => { try { return globalThis.FreshPoints?.changeEvent || 'fresh:gis-points-change'; } catch { return 'fresh:gis-points-change'; } };

/** A small item picture in its rarity frame. */
function thumb(item, size = 56) {
  return h('span', {class: `gear-thumb r-${item.rarity}`, style: `--s:${size}px`},
    h('img', {src: item.img, alt: '', width: size, height: size, loading: 'lazy', decoding: 'async'}));
}

function rarityLabel(item, {withSlot = true} = {}) {
  const r = rarityById(item.rarity), slot = slotById(item.slot);
  return h('span', {class: `r-label r-${item.rarity}`}, h('span', {class: 'r-dot', 'aria-hidden': 'true'}), withSlot ? `${r.name} ${slot.label.toLowerCase()}` : r.name);
}

export async function render(view, ctx) {
  const {store} = ctx;
  ctx.setTitle('Gear');
  let filter = {slot: 'all', rarity: 'all'};
  const saved = uiPrefs.get('gearFilter', null);
  if (saved && typeof saved === 'object') {
    if (saved.slot === 'all' || slotById(saved.slot)) filter.slot = saved.slot;
    if (saved.rarity === 'all' || rarityById(saved.rarity)) filter.rarity = saved.rarity;
  }
  let busy = false, revealOpen = false, pending = false;

  const balanceHost = h('div', {class: 'gear-balance-host'});
  const noticeHost = h('div');
  const side = h('aside', {class: 'gear-side', 'aria-label': 'Your avatar and boosts'});
  const shop = h('section', {class: 'section gear-shop', 'aria-labelledby': 'shop-h'});
  const inv = h('section', {class: 'section gear-inv', 'aria-labelledby': 'inv-h'});
  view.append(
    h('header', {class: 'page-head gear-head'},
      h('div', null, h('p', {class: 'eyebrow'}, 'Spend your GIS Points'), h('h1', null, 'Gear'),
        h('p', {class: 'lead'}, 'Open crates of cosmetic gear for your avatar. Equipped gear also gives small boosts to the points and XP you earn.')),
      balanceHost),
    noticeHost,
    h('div', {class: 'gear-layout'}, side, h('div', {class: 'gear-main'}, shop, inv)));

  // ---------------------------------------------------------------- drawing

  function draw() {
    if (revealOpen) { pending = true; return; }
    const active = document.activeElement;
    const key = view.contains(active) ? active.closest('[data-key]')?.dataset.key : null;
    const s = store.get();
    const wallet = store.hasWallet();
    const balance = store.walletBalance() ?? 0;
    drawBalance(wallet, balance);
    drawNotice(wallet);
    drawSide(s.gear);
    drawShop(wallet, balance);
    drawInventory(s.gear, wallet);
    if (key) {
      const el = view.querySelector(`[data-key="${CSS.escape(key)}"]`);
      if (el && !el.disabled) el.focus({preventScroll: true});
      else if (key.startsWith('inv-')) view.querySelector('#inv-h')?.focus({preventScroll: true});
    }
  }

  function drawBalance(wallet, balance) {
    clear(balanceHost).append(h('p', {class: `gear-balance${wallet ? '' : ' is-off'}`},
      h('span', {class: 'gb-star', 'aria-hidden': 'true'}, '✦'),
      h('span', {class: 'gb-text'}, h('strong', {class: 'tnum'}, wallet ? fmt(balance) : '—'), h('span', null, wallet ? ' GIS Points to spend' : ' Wallet not available'))));
  }

  function drawNotice(wallet) {
    clear(noticeHost);
    if (wallet) return;
    noticeHost.append(h('div', {class: 'notice notice-warn gear-notice', role: 'status'}, icon('alert', 20),
      h('div', null, h('strong', null, 'The gear shop needs the Fresh points wallet.'),
        h('p', null, 'Open Vertex Maths from gisfresh.me to buy or sell gear with your GIS Points. You can still wear the gear you already have.'))));
  }

  function drawSide(gear) {
    const worn = SLOTS.filter(sl => equippedItem(gear, sl.id)).length;
    const avatar = h('figure', {class: 'gear-stage'},
      avatarNode(gear, {id: 'gear-av', cls: 'is-idle'}),
      h('figcaption', {class: 'sr-only'}, avatarDescription(gear)));
    const slots = h('ul', {class: 'gear-slots', 'aria-label': 'Equipped gear'}, SLOTS.map(sl => {
      const item = equippedItem(gear, sl.id);
      return h('li', {class: `gear-slot${item ? ' is-on' : ''}`},
        item ? thumb(item, 44) : h('span', {class: 'gear-thumb is-empty', style: '--s:44px'}, icon(SLOT_ICON[sl.id], 20)),
        h('span', {class: 'gs-text'}, h('span', {class: 'gs-slot'}, sl.label),
          item ? h('span', {class: `gs-name r-text r-${item.rarity}`}, item.name) : h('span', {class: 'gs-name muted'}, 'Empty')),
        item ? h('button', {type: 'button', class: 'btn-icon btn-icon-sm gs-off', dataset: {key: `off-${sl.id}`}, 'aria-label': `Take off ${item.name}`, title: 'Take off',
          on: {click: () => { store.unequipGear(sl.id); toast(`${item.name} taken off`); }}}, icon('x', 18)) : null);
    }));
    const boosts = h('ul', {class: 'gear-boosts'}, buffs(gear).map(({slot, item, value}) => h('li', {class: `gb-row${item ? ' is-on' : ''}`},
      h('span', {class: `gb-icon${item ? ` r-${item.rarity}` : ''}`}, icon(SLOT_ICON[slot.id], 18)),
      h('span', {class: 'gb-body'},
        h('strong', null, item ? buffText(item) : `No ${slot.bonus.toLowerCase().replace('gis points', 'GIS Points')} boost`),
        h('span', {class: 'muted small'}, item ? buffDetail(slot.id, value) : `Equip ${slot.id === 'aura' ? 'an aura' : slot.id === 'back' ? 'back gear' : slot.id === 'body' ? 'an outfit' : slot.id === 'head' ? 'a headpiece' : slot.label.toLowerCase()} to get one.`)))));
    clear(side).append(
      h('section', {class: 'card gear-avatar-card', 'aria-labelledby': 'av-h'},
        h('div', {class: 'gac-head'}, h('h2', {id: 'av-h'}, 'Your avatar'), h('span', {class: 'chip chip-sm chip-muted tnum'}, `${worn} of 6 slots`)),
        avatar, slots),
      h('section', {class: 'card card-pad gear-buffs', 'aria-labelledby': 'boost-h'},
        h('h2', {id: 'boost-h', class: 'side-h'}, icon('bolt', 16), 'Your boosts'), boosts,
        h('p', {class: 'muted small gear-fine'}, 'Points boosts are rounded down; the part of a point left over is saved and paid with a later reward. Boosts never create new rewards: each question, video, mastery and test still pays once.')));
  }

  function drawShop(wallet, balance) {
    const cards = CRATES.map(crate => {
      const slot = slotById(crate.slot);
      const short = crate.cost - balance;
      const reasonId = `why-${crate.id}`;
      const reason = !wallet ? 'Needs the Fresh points wallet.' : short > 0 ? `You need ${pts(short)} more.` : '';
      const odds = crateOdds(crate.id);
      const table = h('table', {class: 'odds'},
        h('caption', {class: 'sr-only'}, `${crate.name}: chance, boost and resale value of each rarity`),
        h('thead', null, h('tr', null, h('th', {scope: 'col'}, 'Rarity'), h('th', {scope: 'col'}, 'Chance'), h('th', {scope: 'col'}, 'Boost'), h('th', {scope: 'col'}, 'Sells for'))),
        h('tbody', null, odds.map(o => h('tr', null,
          h('th', {scope: 'row'}, rarityLabel(o.item, {withSlot: false})),
          h('td', {class: 'tnum'}, pctText(o.pct)),
          h('td', null, buffText(o.item).replace(slot.bonus, '').trim() || buffText(o.item)),
          h('td', {class: 'tnum'}, fmt(sellValue(o.item)))))));
      const min = odds[0].item.bonus, max = odds.at(-1).item.bonus;
      const btn = h('button', {type: 'button', class: 'btn btn-primary crate-open', dataset: {key: `buy-${crate.id}`, crate: crate.id},
        disabled: !!reason || busy, 'aria-describedby': reason ? reasonId : null, on: {click: e => buy(crate, e.currentTarget)}},
        icon('chest', 18), h('span', null, 'Open'), h('span', {class: 'crate-cost tnum'}, h('span', {'aria-hidden': 'true'}, '✦ '), fmt(crate.cost), h('span', {class: 'sr-only'}, ' GIS Points')));
      return h('li', {class: `crate-card crate-${crate.theme}`},
        h('div', {class: 'crate-art'}, h('img', {src: `assets/cosmetics/crate-${crate.theme}.png`, alt: '', width: 280, height: 240, loading: 'lazy', decoding: 'async'})),
        h('div', {class: 'crate-body'},
          h('div', {class: 'crate-top'}, h('h3', null, crate.name), h('span', {class: 'chip chip-sm chip-muted'}, icon(SLOT_ICON[crate.slot], 14), slot.label)),
          h('p', {class: 'crate-desc muted small'}, crate.desc),
          h('p', {class: 'crate-boost small'}, icon('bolt', 14), slot.kind === 'hint' ? `Hint power ${min}–${max}` : `+${min}–${max}% ${slot.bonus}`),
          h('details', {class: 'crate-odds'}, h('summary', null, 'Odds and boosts'), table),
          h('div', {class: 'crate-buy'}, btn, reason ? h('p', {class: 'crate-why small', id: reasonId}, reason) : null)));
    });
    clear(shop).append(
      h('div', {class: 'section-head'}, h('h2', {id: 'shop-h'}, 'Crates'), h('span', {class: 'muted small'}, 'Each crate holds gear for one slot. Duplicates stack, and you can sell spares.')),
      h('ul', {class: 'crate-grid'}, cards));
  }

  function drawInventory(gear, wallet) {
    const owned = gear.owned.map(itemById).filter(Boolean)
      .sort((a, b) => SLOTS.findIndex(x => x.id === a.slot) - SLOTS.findIndex(x => x.id === b.slot) || RARITY_INDEX[b.rarity] - RARITY_INDEX[a.rarity] || a.name.localeCompare(b.name));
    const shown = owned.filter(i => (filter.slot === 'all' || i.slot === filter.slot) && (filter.rarity === 'all' || i.rarity === filter.rarity));
    const styles = new Set(owned.filter(i => !i.legacy).map(i => i.id)).size;
    const chip = (group, value, label, extra = null) => h('button', {type: 'button', class: `fchip${filter[group] === value ? ' is-on' : ''}${extra ? ` ${extra}` : ''}`, 'aria-pressed': String(filter[group] === value),
      dataset: {key: `f-${group}-${value}`}, on: {click: () => { filter = {...filter, [group]: value}; uiPrefs.set('gearFilter', filter); draw(); }}},
      group === 'rarity' && value !== 'all' ? h('span', {class: 'r-dot', 'aria-hidden': 'true'}) : null, label);
    const filters = owned.length ? h('div', {class: 'gear-filters'},
      h('div', {class: 'chips', role: 'group', 'aria-label': 'Show slot'}, chip('slot', 'all', 'All slots'), SLOTS.map(sl => chip('slot', sl.id, SLOT_PLURAL[sl.id]))),
      h('div', {class: 'chips', role: 'group', 'aria-label': 'Show rarity'}, chip('rarity', 'all', 'All rarities'), RARITIES.map(r => chip('rarity', r.id, r.name, `r-${r.id}`)))) : null;
    let body;
    if (!owned.length) {
      body = h('div', {class: 'card empty-state gear-empty'}, icon('chest', 30), h('h3', null, 'Your collection is empty'),
        h('p', {class: 'muted'}, wallet ? 'Open a crate to get your first piece of gear. You earn GIS Points by answering practice questions right first time, watching videos and mastering topics.' : 'Gear you open in the Fresh version of Vertex Maths shows up here.'));
    } else if (!shown.length) {
      body = h('p', {class: 'card empty gear-none'}, 'Nothing in your collection matches these filters.');
    } else {
      body = h('ul', {class: 'inv-grid'}, shown.map(item => invCard(item, gear, wallet)));
    }
    clear(inv).append(...[
      h('div', {class: 'section-head'}, h('h2', {id: 'inv-h', tabindex: '-1'}, 'Your collection'),
        h('span', {class: 'muted small tnum'}, owned.length ? `${styles} of ${ITEMS.length} styles · ${plural(totalCopies(gear), 'item')}` : '')),
      filters,
      owned.length && shown.length ? h('p', {class: 'sr-only', role: 'status'}, `Showing ${plural(shown.length, 'item')}`) : null,
      body].filter(Boolean));
  }

  function invCard(item, gear, wallet) {
    const count = gear.counts[item.id] ?? 0;
    const on = gear.equipped[item.slot] === item.id;
    const value = sellValue(item);
    const sellable = wallet ? store.sellableCopies(item.id) : 0;
    const eq = on
      ? h('button', {type: 'button', class: 'btn btn-secondary btn-sm', dataset: {key: `inv-eq-${item.id}`}, 'aria-label': `Take off ${item.name}`, on: {click: () => { store.unequipGear(item.slot); toast(`${item.name} taken off`); }}}, icon('minus', 16), 'Take off')
      : h('button', {type: 'button', class: 'btn btn-primary btn-sm', dataset: {key: `inv-eq-${item.id}`}, 'aria-label': `Equip ${item.name}`, on: {click: () => equipNow(item)}}, icon('check', 16), 'Equip');
    const sell = wallet && sellable > 0
      ? h('button', {type: 'button', class: 'btn btn-ghost btn-sm inv-sell', dataset: {key: `inv-sell-${item.id}`}, 'aria-label': `Sell one ${item.name} for ${pts(value)}`, on: {click: () => sellOne(item)}}, icon('coins', 16), h('span', null, 'Sell'), h('span', {class: 'tnum'}, `✦ ${value}`))
      : h('span', {class: 'inv-nosell small muted'}, !wallet ? 'Selling needs the wallet' : 'Restored copy · can’t be sold');
    return h('li', {class: `inv-card r-${item.rarity}${on ? ' is-on' : ''}`},
      h('div', {class: 'inv-art'},
        h('img', {src: item.img, alt: '', width: 160, height: 160, loading: 'lazy', decoding: 'async'}),
        count > 1 ? h('span', {class: 'inv-count tnum', 'aria-label': `${count} copies`}, `×${count}`) : null,
        on ? h('span', {class: 'inv-on'}, icon('check', 12), 'Equipped') : null),
      h('div', {class: 'inv-body'},
        rarityLabel(item),
        h('h3', {class: 'inv-name'}, item.name),
        h('p', {class: 'inv-buff small'}, buffText(item))),
      h('div', {class: 'inv-actions'}, eq, sell));
  }

  // ---------------------------------------------------------------- actions

  function equipNow(item) {
    if (store.equipGear(item.id)) toast(`${item.name} equipped`, {tone: 'good', detail: buffText(item)});
  }

  async function sellOne(item) {
    const s = store.get();
    const count = s.gear.counts[item.id] ?? 0;
    const on = s.gear.equipped[item.slot] === item.id;
    const value = sellValue(item);
    const text = count > 1
      ? `You have ${count} copies. Selling one gives you ${pts(value)}; you keep the other${count > 2 ? 's' : ''}.`
      : `This is your only copy${on ? ' and it is equipped: selling it takes it off your avatar' : ''}. You get ${pts(value)} back.`;
    if (!await confirmDialog({title: `Sell ${item.name}?`, text, confirm: `Sell for ✦ ${value}`})) return;
    const r = await store.sellGear(item.id);
    if (r.ok) toast(`Sold ${item.name}`, {tone: 'points', detail: `+${pts(r.value)}`});
    else toast('Couldn’t sell that', {tone: 'warn', detail: r.error});
    draw();
  }

  async function buy(crate, btn) {
    if (busy) return;
    busy = true;
    btn.disabled = true;
    btn.setAttribute('aria-busy', 'true');
    let res;
    try { res = await store.buyCrate(crate.id); } finally { busy = false; }
    if (!res.ok) {
      toast(res.code === 'balance' ? 'Not enough GIS Points' : 'Couldn’t open the crate', {tone: 'warn', detail: res.error});
      draw();
      return;
    }
    draw();
    reveal(crate, res);
  }

  // ---------------------------------------------------------------- reveal

  function reveal(crate, res) {
    const item = res.item, r = rarityById(item.rarity), slot = slotById(item.slot);
    const returnKey = `buy-${crate.id}`;
    revealOpen = true;
    const id = 'rv-' + Math.random().toString(36).slice(2, 8);
    const title = h('h2', {id, class: 'rv-title'}, `Opening the ${crate.name}…`);
    const kicker = h('p', {class: 'rv-kicker'}, '');
    const meta = h('p', {class: 'rv-meta muted'}, '');
    const live = h('p', {class: 'sr-only', role: 'status', 'aria-live': 'polite'});
    const parts = Array.from({length: 22}, (_, i) => {
      const a = (i / 22) * Math.PI * 2 + (i % 2 ? 0.12 : -0.1);
      const d = 120 + (i % 5) * 22;
      return h('i', {style: `--x:${(Math.cos(a) * d).toFixed(1)}px;--y:${(Math.sin(a) * d).toFixed(1)}px;--d:${(0.55 + (i % 4) * 0.09).toFixed(2)}s;--s:${(0.6 + (i % 3) * 0.35).toFixed(2)}`});
    });
    const stage = h('div', {class: 'rv-stage', dataset: {phase: 'shake'}, 'aria-hidden': 'true'},
      h('div', {class: 'rv-rays'}), h('div', {class: 'rv-glow'}),
      h('img', {class: 'rv-crate', src: `assets/cosmetics/crate-${crate.theme}.png`, alt: '', width: 280, height: 240}),
      h('div', {class: 'rv-flash'}), h('div', {class: 'rv-burst'}, parts),
      h('div', {class: 'rv-card'}, h('img', {src: item.img, alt: '', width: 240, height: 240})));
    const skip = h('button', {type: 'button', class: 'btn btn-ghost rv-skip'}, 'Skip');
    const keep = h('button', {type: 'button', class: 'btn btn-secondary', hidden: true}, 'Keep in collection');
    const equipBtn = h('button', {type: 'button', class: 'btn btn-primary', hidden: true}, icon('check', 18), 'Equip now');
    const dlg = h('dialog', {class: `dlg reveal r-${item.rarity}`, 'aria-labelledby': id},
      stage,
      h('div', {class: 'rv-info'}, kicker, title, meta),
      live,
      h('div', {class: 'rv-actions'}, skip, keep, equipBtn));
    const timers = [];
    let done = false;
    function finish() {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      stage.dataset.phase = 'done';
      dlg.classList.add('is-done');
      kicker.replaceChildren(rarityLabel(item));
      title.textContent = item.name;
      const dup = res.count > 1 ? `Duplicate: you now have ${res.count}.` : 'New to your collection!';
      meta.replaceChildren(h('span', {class: 'rv-buff'}, icon('bolt', 14), buffText(item)), h('span', null, dup));
      live.textContent = `You found ${item.name}, a ${r.name} ${slot.label.toLowerCase()}. ${buffText(item)}. ${dup}`;
      skip.hidden = true;
      keep.hidden = false;
      const already = store.get().gear.equipped[item.slot] === item.id;
      equipBtn.hidden = already;
      keep.textContent = already ? 'Done' : 'Keep in collection';
      (already ? keep : equipBtn).focus();
    }
    skip.addEventListener('click', finish);
    keep.addEventListener('click', () => dlg.close());
    equipBtn.addEventListener('click', () => { equipNow(item); dlg.close(); });
    dlg.addEventListener('close', () => {
      timers.forEach(clearTimeout);
      revealOpen = false;
      setTimeout(() => dlg.remove(), 0);
      draw();
      pending = false;
      const back = view.querySelector(`[data-key="${returnKey}"]`);
      if (back && !back.disabled) back.focus();
      else view.querySelector(`[data-key="inv-eq-${item.id}"]`)?.focus() || view.querySelector('#inv-h')?.focus();
    });
    document.body.append(dlg);
    dlg.showModal();
    if (reducedMotion()) finish();
    else {
      skip.focus();
      timers.push(setTimeout(() => { stage.dataset.phase = 'burst'; }, 1250));
      timers.push(setTimeout(finish, 1750));
    }
    if (ctx.e2e) window.__mq.reveal = {dlg, finish, item};
  }

  // ---------------------------------------------------------------- live updates

  draw();
  const unsub = store.subscribe(() => draw());
  const onWallet = () => draw();
  addEventListener(changeEvent(), onWallet);
  ctx.onCleanup(() => { unsub(); removeEventListener(changeEvent(), onWallet); });
  return null;
}

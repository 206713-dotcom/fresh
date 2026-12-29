// Fresh Squeeze: the rules of the eight games. The host's screen keeps the one true game (`Host`); each player's device
// (`Player`) sends numbered moves until the host says it has them, so a lost message or a phone that drops off loses nothing.
//   quick  Quick Squeeze: one question for everyone at once
//   cups   Mystery Cups: a right answer opens a cup: more juice, a splash, or someone else's juice
//   stand  Juice Stand: right answers earn coins, coins buy machines that earn more
//   boss   Beat the Blender: everyone together against one big blender
//   climb  Treetop: a right answer climbs, a miss slips back to the last branch; whoever is at the top pulls the others up
//   team   Fruit Salad: teams, with the four answers split between the teammates' phones, so they have to talk
//   steal  Sticky Fingers: everyone for themselves; stolen jars are only yours after your next right answer, unless their owner gets one first
//   last   Last Pip Standing: one question for everyone, three hearts each; whoever falls can answer their way back
// Nothing here touches the page, so node can test it (tests/squeeze.test.mjs).
(function (root) {
  const MODES = {
    cups: { name: 'Mystery Cups', unit: 'ml', tag: 'Luck', line: 'Answer, then pick a cup. You might gain juice, spill it or steal some. Three right brings a big pour.', mins: 7 },
    quick: { name: 'Quick Squeeze', unit: 'points', tag: 'Speed', line: 'One question on every screen at once. Being right matters most. Three right and your Pip takes off.', mins: 0 },
    stand: { name: 'Juice Stand', unit: 'coins', tag: 'Build', line: 'Right answers earn coins. Buy machines that earn while you think. Three right calls in a delivery.', mins: 7 },
    climb: { name: 'Treetop', unit: 'm', tag: 'Race', line: 'Right answers climb the tree, a miss slips you down a bit. Get to the top, then pull the others up.', mins: 7 },
    boss: { name: 'Beat the Blender', unit: 'hits', tag: 'Co-op', line: 'The whole class is one team. Three right answers load a missile. Break the Blender before time runs out.', mins: 5 },
    team: { name: 'Fruit Salad', unit: 'fruit', tag: 'Teams', line: 'Each teammate gets some of the answers, and only one of you has the right one. Talk, then tap. First full bowl wins.', mins: 5, need: 2 },
    steal: { name: 'Sticky Fingers', unit: 'jars', tag: 'Steal', line: 'Everyone for themselves. Fill your shelf with jam, or sneak some from someone else. Answer right to get away with it, or to catch a thief.', mins: 7 },
    last: { name: 'Last Pip Standing', unit: 'right', tag: 'Survive', line: 'One question for everyone. A miss costs a heart. Fall in, and two right in a row gets you back out.', mins: 0 },
  };
  /** one question on every screen at once, or everyone at their own pace */
  const sync = m => m === 'quick' || m === 'last', HEARTS = 3, BRANCH = 50, JARS = 50;
  /** Sticky Fingers: what a thief gets from a shelf, a fifth from someone ahead of them and a tenth from someone behind; 0 when there is too little to take */
  const loot = (mine, theirs) => theirs < 20 ? 0 : Math.max(4, Math.round(theirs * (theirs > mine ? .2 : .1))), pickN = streak => 10 + Math.min(5, Math.max(0, streak - 1)) * 2;
  const TEAMS = [['Mangoes', 'mango'], ['Strawberries', 'strawberry'], ['Kiwis', 'kiwi'], ['Blueberries', 'blueberry'], ['Lemons', 'lemon'], ['Watermelons', 'watermelon'], ['Oranges', 'orange'], ['Grapes', 'grape'], ['Pineapples', 'pineapple'], ['Cherries', 'cherry'], ['Pears', 'pear'], ['Coconuts', 'coconut']];
  /** how many teams for n players: about three or four in each */
  const teams = n => n < 4 ? 1 : Math.min(TEAMS.length, Math.max(2, Math.round(n / 3.5)));
  /** which answers each teammate holds: everyone at least one, every answer somewhere. ids in the same order on every device */
  const split = (ids, n, seed) => { const o = mix(n, seed + 'o'), w = mix(ids.length, seed + 'w'), out = {}; if (!ids.length) return out; for (const i of ids) out[i] = []; for (let k = 0; k < Math.max(n, ids.length); k++) { const l = out[ids[w[k % ids.length]]]; if (!l.includes(o[k % n])) l.push(o[k % n]); } return out; };
  const MAX = 80, SHOP = [['Lemon squeezer', 40, 1], ['Smoothie cart', 180, 4], ['Ice lolly freezer', 700, 14], ['Juice truck', 2600, 45], ['Juice factory', 9000, 150]];
  const price = (i, owned) => Math.round(SHOP[i][1] * 1.45 ** owned / 5) * 5, rate = own => SHOP.reduce((n, s, i) => n + s[2] * (own[i] || 0), 0);
  // the same shuffle on every device: options in the same place on the big screen and on the phones
  const rng = seed => { let a = 0; for (const c of String(seed)) a = Math.imul(a ^ c.charCodeAt(0), 2654435761) >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const mix = (n, seed) => { const r = rng(seed), a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- shots: every third right answer loads one ----------
  // [name, what it does (shown on the phone), strength 1 to 5, chance, effect]. Which one a player gets is worked out from
  // the game, the player and the turn, the same on both ends, so nobody can pick their own. It can be changed once.
  const LOAD = 3, SHOTS = {
    boss: [['Banana boomerang', 'Hits it twice: 40', 1, 28, 40], ['Watermelon bomb', 'A heavy splat: 55', 2, 26, 55], ['Chilli rocket', 'Burns it: 70', 3, 20, 70], ['Ice lolly', 'Freezes it: 30, and everyone hits double for 10 seconds', 4, 14, 30], ['Pineapple missile', 'The big one: 110', 5, 12, 110]],
    cups: [['Juice carton', '+60 ml in your glass', 1, 28, 60], ['Coconut crack', '+90 ml in your glass', 2, 26, 90], ['Giant jug', '+130 ml in your glass', 3, 20, 130], ['Mega straw', 'Slurps 20% from whoever is winning', 4, 14, 20], ['Golden tap', '+250 ml in your glass', 5, 12, 250]],
    stand: [['Scooter delivery', 'A crate of coins', 1, 28, 1], ['Coin cloud', 'It rains coins', 2, 26, 1.5], ['Juice blimp', 'A big crate by parachute', 3, 20, 2.2], ['Hungry crowd', 'Everyone wants your juice', 4, 14, 3], ['Orange UFO', 'Beams down a fortune', 5, 12, 5]],
    quick: [['Paper plane', '+100 points', 1, 28, 100], ['Balloon bunch', '+150 points', 2, 26, 150], ['Fizzy bottle', '+200 points', 3, 20, 200], ['Fruit rocket', '+300 points', 4, 14, 300], ['Rainbow comet', '+450 points', 5, 12, 450]],
    climb: [['Bouncy mushroom', 'Boing! Up 20 m', 1, 28, 20], ['Balloon ride', 'Up 30 m', 2, 26, 30], ['Toucan taxi', 'Up 45 m', 3, 20, 45], ['Slippery banana', 'Whoever is highest slips 25 m, and you climb 25 m', 4, 14, 25], ['Magic beanstalk', 'Up 80 m', 5, 12, 80]],
    team: [['Banana throw', '+1 fruit in your bowl', 1, 28, 1], ['Watermelon drop', '+2 fruit in your bowl', 2, 26, 2], ['Crate of fruit', '+3 fruit in your bowl', 3, 20, 3], ['Wooden spoon', 'Flicks 2 fruit out of the fullest bowl and into yours', 4, 14, 2], ['Giant pineapple', '+4 fruit in your bowl', 5, 12, 4]],
    steal: [['Fishing rod', 'Hooks 10% off the fullest shelf', 1, 28, .1], ['Guard dog', '+20 jars, and nobody can steal from you for 40 seconds', 2, 26, 20], ['Jam hoover', 'Sucks a few jars off five shelves at once', 3, 20, .06], ['Giant magnet', 'Pulls 25% off the fullest shelf', 4, 14, .25], ['Golden key', 'Opens the secret cupboard: +100 jars', 5, 12, 100]],
    last: [['Rubber ring', 'Your next miss doesn’t count', 1, 28, 0], ['Spare heart', 'One more heart', 2, 26, 1], ['Beach ball', 'Bops the leader: their next miss costs two hearts', 3, 20, 0], ['Rescue blimp', 'Lifts everyone who fell back out', 4, 14, 0], ['Golden crown', 'Two more hearts', 5, 12, 2]],
  };
  const shot = (mode, seed, not = -1) => { const l = SHOTS[mode], r = rng(seed); r(); let i; do { let x = r() * 100; i = l.findIndex(s => (x -= s[3]) < 0); if (i < 0) i = 0; } while (i === not); return i; };
  /** the shot a player is dealt for their k-th load, or the one they change it for */
  const deal = (mode, gid, id, k, changed) => { const a = shot(mode, `${gid}/${id}/${k}`); return changed ? shot(mode, `${gid}/${id}/${k}/b`, a) : a; };

  // ---------- cups ----------
  const CUPS = [['add', 20, 20], ['add', 30, 20], ['add', 50, 18], ['add', 80, 10], ['add', 120, 4], ['x', 2, 7], ['x', 3, 2], ['spill', 25, 8], ['steal', 10, 9], ['steal', 25, 6], ['swap', 0, 2], ['none', 0, 5]];
  /** three cups for one right answer; `alone` leaves out those that need someone else */
  function cups(alone, score, r = Math.random) { const list = CUPS.filter(c => !(alone && /steal|swap/.test(c[0])) && !(score < 40 && /x|spill/.test(c[0]))), sum = list.reduce((n, c) => n + c[2], 0); return [0, 1, 2].map(() => { let x = r() * sum; return (list.find(c => (x -= c[2]) < 0) || list[0]).slice(0, 2); }); }

  class Host {
    /** opts: mode, set {sub, id, t, n, q (questions), own}, mins, secs, count, names 'fun' | 'own', now() */
    constructor(opts, saved) {
      this.o = opts; this.now = opts.now || Date.now; this.players = new Map(); this.ban = []; this.news = []; this.phase = 'lobby'; this.gid = Math.random().toString(36).slice(2, 7); this.log = {}; this.dirty = true; this.show3 = []; this.evN = 0;
      if (saved) { const { left, ...was } = saved; Object.assign(this, was, { players: new Map(saved.players) }); if (this.end) this.end = this.now() + left; if (this.tm) for (const T of this.tm) { T.deck = Object.assign(new Deck(1, ''), T.deck); if (T.until) T.until = this.now() + 2500; } }
    }
    save() { const { o, players, ban, news, phase, gid, log, end, boss, q, order, won, down, top, tm, goal } = this; return { players: [...players], ban, news, phase, gid, log, end, boss, q, order, won, down, top, tm, goal, left: this.left, o: { ...o, now: undefined } }; }
    /** milliseconds on the clock, which stands still while the host has paused the game */
    get left() { return this.end ? Math.max(0, this.end - (this.paused || this.now())) : 0; }
    /** the teacher wants everyone's eyes: every clock stops, and afterwards goes on from where it was */
    pause(on) {
      if (!!on === !!this.paused || (on && !/^(q|play)$/.test(this.phase))) return; const t = this.now(); this.dirty = true; if (on) { this.paused = t; return; }
      const d = t - this.paused, by = (o, k) => { if (o?.[k]) o[k] += d; }; this.paused = 0; by(this, 'end'); by(this, 'down'); by(this.q, 'at'); by(this.boss, 'up'); for (const T of this.tm || []) by(T, 'until'); for (const p of this.list) { by(p, 'guard'); by(p, 'rest'); by(p.sack, 'at'); }
    }
    get list() { return [...this.players.values()]; }
    get ranked() { const last = this.o.mode === 'last', up = p => last ? (p.hearts || 0) : p.topAt ? 1e15 - p.topAt : 0; return this.list.sort((a, b) => (last && this.phase !== 'lobby' ? (up(b) > 0) - (up(a) > 0) || up(b) - up(a) : 0) || b.score - a.score || up(b) - up(a) || b.right - a.right || a.at - b.at); }
    /** a team's players who are here now, always in the same order */
    crew(i) { return this.list.filter(p => p.team === i && !p.away).sort((a, b) => a.id < b.id ? -1 : 1); }
    get bowls() { return (this.tm || []).map((T, i) => ({ ...T, i })).filter(T => this.list.some(p => p.team === T.i)).sort((a, b) => b.score - a.score || a.i - b.i); }
    /** something the big screen acts out: the host's page reads and empties `show3` (it is never sent) */
    act3(k, p, x = {}) { this.show3.push({ n: ++this.evN, k, id: p.id, name: p.name, pip: p.pip, ...x }); if (this.show3.length > 60) this.show3.shift(); }
    say(text) { this.newsN = (this.newsN || 0) + 1; this.news = [[this.newsN, text], ...this.news].slice(0, 4); }
    /** a message from a player: { id, ops: [[n, kind, ...]] } */
    got(m) {
      const id = m.id; if (typeof id !== 'string' || id.length > 16 || this.ban.includes(id)) return;
      let p = this.players.get(id); if (p?.away) { p.away = 0; this.dirty = true; }
      for (const op of Array.isArray(m.ops) ? m.ops.slice(0, 60) : []) {
        if (!Array.isArray(op)) continue; const [n, kind, ...v] = op;
        if (!Number.isInteger(n)) continue;
        if (!p) { if (kind !== 'join' || this.players.size >= MAX || (this.phase === 'end')) continue; this.players.set(id, p = { id, name: this.fit(v[0]), pip: String(v[1]).slice(0, 14), score: 0, ack: 0, right: 0, total: 0, streak: 0, best: 0, at: this.now(), seen: this.now() }); p.ack = n; this.dirty = true; if (this.phase !== 'lobby') { p.hearts = 1; if (this.o.mode === 'steal') p.score = JARS; if (this.tm) p.team = this.small(); } continue; }
        if (n !== p.ack + 1) continue; p.ack = n; if (kind === 'hop') { if (this.phase === 'lobby') this.act3('hop', p); continue; } this.dirty = true; this.act(p, kind, v);
      }
      if (p) p.seen = this.now();
    }
    small() { const n = this.tm.map((_, i) => this.list.filter(p => p.team === i).length); return n.indexOf(Math.min(...n)); }
    fit(name) { let n = String(name || 'Player').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 18) || 'Player', k = 2; const base = n; while (this.list.some(p => p.name.toLowerCase() === n.toLowerCase())) n = base + ' ' + k++; return n; }
    act(p, kind, v) {
      if (kind === 'join') { if (this.phase === 'lobby') { p.pip = String(v[1]).slice(0, 14); if (v[0] !== p.name) { p.name = ''; p.name = this.fit(v[0]); } } return; }
      if (kind === 'leave') { this.gone(p); return; }
      if (this.phase === 'lobby' || this.phase === 'end') return; const mode = this.o.mode;
      if (kind === 'ans') {
        const [q, c, typed] = v, set = this.o.set.q; if (!Number.isInteger(q) || !Number.isInteger(c) || !set[q] || !set[q][1][c]) return; const ok = c === 0;
        if (mode === 'team') return; if (sync(mode)) { if (this.phase !== 'q' || q !== this.q.i || p.done === this.q.k) return; p.done = this.q.k; p.took = this.now() - this.q.at; p.pick = c; }
        p.total++; if (ok) { p.right++; p.streak++; p.best = Math.max(p.best, p.streak); p.load = Math.min(LOAD, (p.load || 0) + (typed === 1 ? 2 : 1)); } else p.streak = 0;
        const L = this.log[q] ||= [0, 0, 0, 0]; L[c]++;
        if (mode === 'quick') p.gain = ok ? 600 + Math.round(300 * Math.max(0, 1 - p.took / (this.o.secs * 1000))) + Math.min(5, p.streak - 1) * 20 : 0;
        if (mode === 'boss' && ok) { const hit = (10 + Math.min(5, p.streak - 1) * 2) * (this.boss.up > this.now() ? 2 : 1); this.hit(p, hit); this.act3('hit', p, { d: hit }); }
        if (mode === 'climb' && !this.down) this.climb(p, ok); if (mode === 'steal') this.jam(p, ok);
      }
      if (kind === 'team' && mode === 'team') this.pick(p, v[0], v[1]); if (kind === 'tap' && mode === 'team') { const T = this.tm[p.team]; if (T?.st === 'load' && v[0] === T.k && !T.taps.includes(p.id)) T.taps.push(p.id); }
      if (mode === 'steal' && p.may && (kind === 'grab' || kind === 'pick')) this.grab(p, kind === 'grab' ? v[0] : null);
      if (kind === 'cup' && mode === 'cups') this.cup(p, v[0], v[1], v[2]);
      if (kind === 'coin' && mode === 'stand') { const c = Number(v[0]); if (Number.isFinite(c) && c >= p.score && c < 1e9) p.score = Math.floor(c); }
      if (kind === 'fire') this.fire(p, v[0] ? 1 : 0, v[1]);
    }
    fire(p, changed, claim) {
      const mode = this.o.mode; if ((p.load || 0) < LOAD || mode === 'team' || this.down || (sync(mode) && this.phase === 'q')) return; p.load = 0; const i = deal(mode, this.gid, p.id, p.fired = (p.fired || 0) + 1, changed), s = SHOTS[mode][i], x = { i, d: s[4] };
      if (mode === 'boss') { x.d = s[4] * (this.boss.up > this.now() ? 2 : 1); this.hit(p, x.d); if (i === 3) this.boss.up = this.now() + 10000; }
      if (mode === 'quick') p.score += s[4];
      if (mode === 'cups') { if (i === 3) { const t = this.ranked.find(q => q !== p); x.d = t ? Math.round(t.score * .2) : 0; if (t && x.d) { t.score -= x.d; x.to = t.id; t.hurt = [p.name, x.d, (t.hurt?.[2] || 0) + 1]; } else x.d = 60; } p.score += x.d; }
      if (mode === 'stand') { const c = Number(claim); x.d = Number.isFinite(c) ? Math.max(0, Math.min(1e8, Math.floor(c))) : 0; }
      if (mode === 'climb') { if (i === 3) { const t = this.ranked.find(q => q !== p && !q.topAt && q.score > 0); if (t) { const had = t.score; t.score = Math.max(0, had - 25); x.to = t.id; this.hurt(t, p, had - t.score, 2); } } const had = p.score; this.up(p, s[4]); x.d = p.score - had; }
      if (mode === 'last') this.gift(p, i, x); if (mode === 'steal') this.trick(p, i, x);
      this.act3('fire', p, x); this.say(`${p.name}: ${s[0]}${x.d ? ` +${x.d}` : ''}`);
    }
    hurt(t, p, n, k = 0) { t.hurt = [p.name, n, (t.hurt?.[2] || 0) + 1, k]; }
    // ---------- Treetop ----------
    up(p, n) { p.score = Math.min(this.top, p.score + n); if (p.score >= this.top && !p.topAt) { p.topAt = this.now(); this.act3('top', p); this.say(`${p.name} made it to the top!`); if (this.list.every(q => q.topAt || q.away)) this.down = this.now() + 6000; } }
    climb(p, ok) {
      if (p.topAt) { if (!ok) return; const t = this.ranked.filter(q => !q.topAt && !q.away).pop(); if (t) { p.helped = (p.helped || 0) + 1; this.up(t, 10); this.hurt(t, p, 10, 4); this.act3('help', p, { to: t.id, d: 10 }); } return; }
      if (ok) { const d = 10 + Math.min(5, p.streak - 1) * 2; this.up(p, d); this.act3('step', p, { d }); } else { const to = Math.max(Math.floor(p.score / BRANCH) * BRANCH, p.score - 8), d = to - p.score; p.score = to; if (d) this.act3('step', p, { d }); }
    }
    // ---------- Sticky Fingers ----------
    // a thief carries what they took in a sack ({ from, n, at }) and keeps it with their next right answer. A wrong one drops it, and the
    // owner answering right first catches them: either way it goes back. One thief at a time for each shelf, and a rest after each.
    safe(t) { return (t.guard || 0) > this.now() || (t.rest || 0) > this.now() || this.list.some(q => q.sack?.from === t.id); }
    jam(p, ok) {
      if (!ok) { if (p.sack) this.back(p, 'drop'); return; } p.may = 1; const thief = this.list.find(q => q.sack?.from === p.id); if (thief) this.back(thief, 'caught', p);
      if (p.sack) { const { from, n } = p.sack, t = this.players.get(from); p.sack = null; p.score += n; p.stole = (p.stole || 0) + n; if (t) { t.rest = this.now() + (this.list.length < 8 ? 3000 : 8000); this.hurt(t, p, n, 9); } this.act3('bank', p, { d: n }); this.say(`${p.name} got away with ${n} jars`); }
    }
    back(q, how, by) { const { from, n } = q.sack, t = this.players.get(from); q.sack = null; if (t) { t.score += n; t.rest = this.now() + (this.list.length < 8 ? 3000 : 8000); if (how === 'caught') { t.caught = (t.caught || 0) + 1; this.hurt(q, by, n, 6); this.say(`${by.name} caught ${q.name} red-handed!`); } else this.hurt(t, q, n, 8); this.act3(how, q, { to: t.id, d: n }); } }
    grab(p, id) {
      const t = id == null ? null : this.players.get(id), n = t && t !== p && !p.sack && !this.safe(t) ? loot(p.score, t.score) : 0; p.may = 0; if (n) { t.score -= n; p.sack = { from: t.id, n, at: this.now() }; this.hurt(t, p, n, 5); this.act3('grab', p, { to: t.id, d: n }); this.say(`${p.name} is sneaking off with ${n} of ${t.name}’s jars`); return; }
      const d = pickN(p.streak); p.score += d; this.act3('pick', p, { d }); if (id != null) this.hurt(p, p, d, 10);
    }
    trick(p, i, x) {
      const s = SHOTS.steal[i][4], l = this.ranked, at = l.indexOf(p), can = q => q !== p && !((q.guard || 0) > this.now()) && q.score >= 10; x.from = []; const get = (t, f) => { const n = Math.min(t.score, Math.max(4, Math.round(t.score * f))); t.score -= n; x.from.push([t.id, n]); this.hurt(t, p, n, 7); return n; };
      if (i === 1) { x.d = s; p.guard = this.now() + 40000; } else if (i === 4) x.d = s; else { const who = i === 2 ? [...l.slice(0, at).reverse(), ...l.slice(at + 1)].filter(can).slice(0, 5) : l.filter(can).slice(0, 1); x.d = who.reduce((n, t) => n + get(t, s), 0) || [20, 0, 30, 60][i]; } p.score += x.d;
    }
    /** someone leaves: what they were carrying goes home */
    gone(p) { if (p.sack) this.back(p, 'drop'); this.players.delete(p.id); }
    // ---------- Fruit Salad ----------
    ask(T) { T.k++; T.st = 'ask'; T.q = T.deck.next(); T.c = null; T.until = 0; T.taps = []; this.dirty = true; }
    pick(p, k, c) {
      const T = this.tm[p.team], set = this.o.set.q, crew = this.crew(p.team); if (!T || T.st !== 'ask' || k !== T.k || this.down || !set[T.q][1][c]) return; const mine = split(crew.map(x => x.id), set[T.q][1].length, this.gid + p.team + '/' + T.k)[p.id]; if (mine && !mine.includes(c)) return;
      const ok = c === 0, L = this.log[T.q] ||= [0, 0, 0, 0]; L[c]++; T.c = c; T.by = p.name; T.st = 'fb'; T.until = this.now() + (ok ? 3200 : 6500); T.deck.mark(T.q, ok); T.streak = ok ? T.streak + 1 : 0; if (ok) T.load++;
      for (const x of crew) { x.total++; if (ok) { x.right++; x.streak++; x.best = Math.max(x.best, x.streak); } else x.streak = 0; } this.fill(p.team, ok ? 1 : -1, 'fruit', p);
    }
    fill(i, n, k, p, x = {}) { const T = this.tm[i], had = T.score; T.score = Math.max(0, Math.min(this.goal, had + n)); for (const q of this.list) if (q.team === i) q.score = T.score; this.act3(k, p || { id: 't' + i, name: T.n, pip: T.pip }, { team: i, d: T.score - had, ...x }); if (T.score >= this.goal && !this.down) { this.down = this.now() + 7000; this.say(`${T.n} filled their bowl!`); } }
    stir() {   // the teams' own clocks
      const t = this.now(); this.tm.forEach((T, i) => {
        const crew = this.crew(i); if (!crew.length || this.down) return; if (T.st === 'load' && (T.taps.length && crew.every(p => T.taps.includes(p.id)))) T.until = Math.min(T.until, t); if (!T.until || t < T.until) return; this.dirty = true;
        if (T.st === 'fb' && T.load >= LOAD) { T.st = 'load'; T.load = 0; T.taps = []; T.sh = deal('team', this.gid, 't' + i, ++T.fired); T.until = t + 9000; return; }
        if (T.st === 'load') { const s = SHOTS.team[T.sh], x = { i: T.sh }; T.st = 'sent'; T.until = t + 2400; if (T.sh === 3) { const o = this.bowls.find(b => b.i !== i && b.score > 0); if (o) { this.fill(o.i, -2, 'lose'); x.to = 't' + o.i; } } this.say(`${T.n}: ${s[0]}`); this.fill(i, s[4], 'fire', null, x); return; }
        this.ask(T);
      });
    }
    // ---------- Last Pip Standing ----------
    gift(p, i, x) {
      const more = (q, n) => { const was = q.hearts; q.hearts = Math.min(5, q.hearts + n); if (!was) { q.back = 0; this.act3('back', q); } }; x.d = 0;
      if (i === 0) p.ring = 1; if (i === 1) more(p, 1); if (i === 4) more(p, 2); if (i === 2) { const t = this.ranked.find(q => q !== p && q.hearts); if (t) { t.wet = 1; x.to = t.id; this.hurt(t, p, 0, 3); } }
      if (i === 3) { const l = this.list.filter(q => !q.hearts); if (l.length) for (const q of l) more(q, 1); else more(p, 1); }
    }
    judge() {   // hearts, once a question is over
      const up = this.list.filter(p => p.hearts), fell = [];
      for (const p of this.list) { const ok = p.done === this.q.k && p.pick === 0; p.lost = 0; if (ok) p.score++; if (p.away && p.done !== this.q.k) continue;
        if (p.hearts) { if (!ok) { if (p.ring) { p.ring = 0; p.lost = -1; this.act3('safe', p); } else { p.lost = Math.min(p.hearts, p.wet ? 2 : 1); p.hearts -= p.lost; if (p.hearts) this.act3('ouch', p, { d: p.lost }); else fell.push(p); } p.wet = 0; } }
        else { p.back = ok ? (p.back || 0) + 1 : 0; if (p.back >= 2) { p.back = 0; p.hearts = 1; this.act3('back', p); this.say(`${p.name} is back in!`); } } }
      if (up.length > 1 && fell.length === up.length && !this.list.some(p => p.hearts)) { for (const p of fell) { p.hearts = 1; p.lost = 0; this.act3('safe', p); } this.say('Everyone slipped at once, so everyone stays'); } else for (const p of fell) { p.back = 0; this.act3('fall', p); this.say(`${p.name} fell in!`); }
    }
    hit(p, n) { if (this.phase !== 'play' || this.down) return; n = Math.min(n, this.boss.hp); this.boss.hp -= n; p.score += n; if (this.boss.hp <= 0) this.down = this.now() + 11500; }   // at most: time for the last hit and the Blender's end on the big screen
    cup(p, k, n, to) {
      const t = this.players.get(to), had = p.score; n = Number(n) || 0; if (!/^(add|x|spill|steal|swap)$/.test(k)) return;
      if (k === 'add') p.score += Math.min(120, Math.max(0, n)); if (k === 'x') p.score *= n === 3 ? 3 : 2; if (k === 'spill') p.score = Math.round(p.score * .75);
      if (k === 'steal' && t && t !== p) { const take = Math.round(t.score * (n === 25 ? .25 : .1)); t.score -= take; p.score += take; t.hurt = [p.name, take, (t.hurt?.[2] || 0) + 1]; if (take) this.say(`${p.name} took ${take} ml from ${t.name}`); }
      if (k === 'swap' && t && t !== p) { [p.score, t.score] = [t.score, p.score]; t.hurt = [p.name, 0, (t.hurt?.[2] || 0) + 1, 1]; this.say(`${p.name} swapped glasses with ${t.name}`); }
      this.act3('cup', p, { c: k, d: p.score - had, to: t && t !== p && /steal|swap/.test(k) ? t.id : undefined });
      if (k === 'x' && had >= 50) this.say(`${p.name} ${n === 3 ? 'tripled' : 'doubled'} up`);
    }
    start() {
      this.paused = 0;
      for (const p of this.list) Object.assign(p, { score: 0, right: 0, total: 0, streak: 0, best: 0, done: -1, gain: 0, hurt: null, load: 0, fired: 0, hearts: HEARTS, ring: 0, wet: 0, back: 0, lost: 0, topAt: 0, helped: 0, team: null, sack: null, may: 0, guard: 0, rest: 0, stole: 0, caught: 0 }); if (this.o.mode === 'steal') for (const p of this.list) p.score = JARS; this.tm = null; this.log = {}; this.show3 = []; this.down = 0; this.news = []; this.won = null; this.gid = Math.random().toString(36).slice(2, 7); const n = this.o.set.q.length;
      if (sync(this.o.mode)) { this.order = mix(n, this.gid).slice(0, this.o.count || n); this.q = { k: -1 }; this.end = 0; this.next(); }
      else { this.phase = 'play'; this.end = this.now() + this.o.mins * 60000; if (this.o.mode === 'boss') { const hp = Math.max(1, this.list.length) * Math.round(this.o.mins * 95); this.boss = { hp, max: hp, up: 0 }; } this.top = this.o.mins * 80; if (this.o.mode === 'team') this.mixTeams(n); }
      this.dirty = true;
    }
    mixTeams(n) {
      const l = this.list, c = teams(l.length), o = mix(l.length, this.gid + 't'); this.goal = Math.round(this.o.mins * 5); o.forEach((x, k) => { l[x].team = k % c; });
      this.tm = Array.from({ length: c }, (_, i) => ({ n: TEAMS[i][0], pip: TEAMS[i][1], score: 0, load: 0, fired: 0, streak: 0, k: -1, st: 'meet', until: this.now() + 9000, taps: [], deck: new Deck(n, this.gid + 't' + i) }));
    }
    /** Last Pip Standing is over when one is left, or when somebody playing alone has fallen */
    get settled() { if (this.o.mode !== 'last' || this.q.k < 0) return false; const up = this.list.filter(p => p.hearts).length; return this.players.size > 1 ? up < 2 : !up; }
    next() { const k = this.q.k + 1; if (k >= this.order.length || this.settled) { this.finish(); return; } this.q = { k, i: this.order[k], at: this.now() + 1500 }; this.phase = 'q'; this.end = this.q.at + this.o.secs * 1000; this.dirty = true; }
    /** the no-phones game (board.js): the host says which teams were right; three in a row or not, every third right answer fires a shot */
    award(ids) {
      if (this.phase !== 'q') return; const L = this.log[this.q.i] ||= [0, 0, 0, 0], last = this.q.k + 1 >= this.order.length;
      for (const p of this.list) { const ok = ids.includes(p.id); p.done = this.q.k; p.pick = ok ? 0 : 1; p.total++; L[p.pick]++; if (ok) { p.right++; p.streak++; p.best = Math.max(p.best, p.streak); p.load = Math.min(LOAD, (p.load || 0) + 1); p.gain = 500 + Math.min(4, p.streak - 1) * 50; } }
      this.show(); if (!last) for (const p of this.list) if (p.load >= LOAD) this.fire(p, 0); this.next();
    }
    show() { if (this.phase !== 'q') return; this.phase = 'show'; this.end = 0; for (const p of this.list) { if (p.done !== this.q.k) { p.gain = 0; p.streak = 0; } if (this.o.mode === 'quick') p.score += p.gain; } if (this.o.mode === 'last') this.judge(); this.dirty = true; }
    finish(won) { if (this.phase === 'end') return; this.paused = 0; for (const p of this.list) if (p.sack) this.back(p, 'drop'); this.phase = 'end'; this.end = 0; if (this.o.mode === 'boss') this.won = !!won || this.boss.hp <= 0; this.dirty = true; }
    kick(id) { const p = this.players.get(id); if (p) this.gone(p); this.ban = [...this.ban, id].slice(-50); this.dirty = true; }
    lobby(opts) { this.paused = 0; Object.assign(this.o, opts || {}); this.phase = 'lobby'; this.end = 0; this.news = []; for (const p of this.list) { p.score = 0; } this.dirty = true; }
    /** called a few times a second: ends the question or the game when its time is up */
    tick() {
      const t = this.now(); for (const p of this.list) if (!p.bot && !p.away && t - p.seen > 16000) { p.away = 1; this.dirty = true; }
      if (this.paused || this.o.board) return;
      if (this.phase === 'q') { const here = this.list.filter(p => !p.away); if (t >= this.end + 400 || (here.length && t > this.q.at && here.every(p => p.done === this.q.k))) this.show(); }
      if (this.phase === 'play' && this.tm) this.stir(); if (this.phase === 'play' && this.o.mode === 'steal') for (const p of this.list) if (p.sack && t - p.sack.at > 60000) { this.back(p, 'drop'); this.dirty = true; }   // a thief who has put their phone down
      if (this.phase === 'play' && this.down) { if (t >= this.down) this.finish(true); }
      else if (this.phase === 'play' && t >= this.end) this.finish(false);
    }
    /** what every player's device is sent, over and over: small, and whole each time */
    snap() {
      const { o, phase, q } = this, set = o.set, t = this.paused || this.now(), all = this.ranked, jam = o.mode === 'steal';
      return { t: 's', ph: phase, g: this.gid, m: o.mode, names: o.names, set: [set.sub, set.id, set.t, set.q.length, set.own ? 1 : 0], left: this.left, pz: this.paused ? 1 : undefined, secs: o.secs, ban: this.ban.length ? this.ban : undefined, news: this.news[0],
        pl: all.map(p => [p.id, p.name, p.pip, p.score, p.ack, p.right, p.total, p.away || 0, p.hurt || 0, p.gain || 0, p.streak, o.mode === 'last' ? p.hearts || 0 : o.mode === 'team' ? p.team ?? 0 : jam ? p.sack?.n || 0 : p.topAt ? 1 : 0, jam ? +this.safe(p) : p.ring || 0, jam ? (p.sack ? all.findIndex(q => q.id === p.sack.from) + 1 : 0) : p.wet || 0, jam ? Math.ceil(Math.max(0, (p.guard || 0) - t) / 1000) : p.lost || 0, p.back || 0]),   // Sticky Fingers: jars in the sack, can't be robbed now, whose they are (place in this list, from 1), seconds of guard dog
        top: o.mode === 'climb' ? this.top : undefined, goal: this.tm ? this.goal : undefined, tm: this.tm && o.mode === 'team' ? this.tm.map(T => [T.n, T.pip, T.score, T.st, T.k, T.q, T.c ?? -1, T.by || '', T.load, T.sh ?? 0, T.taps.length, T.until ? Math.max(0, T.until - t) : 0]) : undefined,
        q: phase === 'q' || phase === 'show' ? { k: q.k, i: q.i, of: this.order.length, wait: Math.max(0, q.at - t) } : undefined, boss: this.boss && o.mode === 'boss' ? [this.boss.hp, this.boss.max, Math.max(0, this.boss.up - t)] : undefined, won: this.won ?? undefined };
    }
    /** questions the group found hardest: [index, share right, the wrong answer most often picked] */
    hard(n = 5) { return Object.entries(this.log).map(([i, L]) => { const all = L.reduce((a, b) => a + b, 0), w = L.slice(1), top = Math.max(...w); return { i: +i, all, share: L[0] / all, wrong: top && !this.o.board ? w.indexOf(top) + 1 : 0, times: top }; }).filter(x => x.share < 1).sort((a, b) => a.share - b.share || b.all - a.all).slice(0, n); }
  }

  /** a player's own end: the list of moves not yet confirmed, and which question comes next */
  class Player {
    constructor(id, send) { this.id = id; this.send = send; this.n = 0; this.ops = []; this.s = null; this.me = null; }
    op(kind, ...v) { const old = kind === 'coin' && this.ops.find(o => o[1] === 'coin'); if (old) old[2] = v[0]; else this.ops.push([++this.n, kind, ...v]); this.flush(); }
    flush() { this.send({ t: 'p', id: this.id, ops: this.ops.slice(0, 40) }); this.last = Date.now(); }
    got(s) {
      this.s = s; const row = s.pl.find(p => p[0] === this.id); this.out = !!s.ban && s.ban.includes(this.id);
      if (row) { this.me = { name: row[1], pip: row[2], score: row[3], ack: row[4], right: row[5], total: row[6], hurt: row[8], gain: row[9], streak: row[10], x: row[11], ring: row[12], wet: row[13], lost: row[14], back: row[15], rank: s.pl.indexOf(row) + 1 }; if (this.n < row[4]) { this.n = row[4]; this.ops = []; } this.ops = this.ops.filter(o => o[0] > row[4]); }
      else { this.me = null; }
      return row;
    }
  }
  /** the order questions come in for one player: all of them shuffled; a missed one comes back a few questions later, until it is right */
  class Deck {
    constructor(n, seed) { this.n = n; this.seed = seed; this.r = 0; this.line = []; this.miss = {}; }
    next() { if (!this.line.length) { this.line = mix(this.n, this.seed + this.r++); if (this.line.length > 1 && this.line[0] === this.last) this.line.push(this.line.shift()); } return this.last = this.line.shift(); }
    mark(i, ok) { if (ok) return; this.miss[i] = (this.miss[i] || 0) + 1; this.line = this.line.filter(x => x !== i); this.line.splice(Math.min(3, this.line.length), 0, i); }
  }
  // ---------- typing an answer ----------
  const plain = t => String(t).normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/^(the|an?) /, '').replace(/[^\p{L}\p{N}.%-]/gu, '').replace(/\.$/, '');
  /** short, plain answers to a question that makes sense without its choices */
  const typable = q => !q[3] && q[1][0].length < 21 && /^[\p{L}\p{Nd}][\p{L}\p{M}\p{Nd} .,%'’-]*$/u.test(q[1][0]) && q[1][0].split(' ').length < 4 && !/\b(these|following|which|correct|best|true|false|not|except|odd one)\b/i.test(q[0]) && !/^(yes|no|true|false|both|neither|none|all|it|they)\b/i.test(q[1][0]) && plain(q[1][0]).length > 0;
  const far = (a, b) => { let d = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const e = [i]; for (let j = 1; j <= b.length; j++) e[j] = Math.min(d[j] + 1, e[j - 1] + 1, d[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); d = e; } return d[b.length]; };
  /** what was typed is the answer: capitals, accents and small spelling slips don't matter, numbers must be exact, and it may not be nearer another choice */
  const typedRight = (q, t) => { const a = plain(t), b = plain(q[1][0]); if (!a) return false; if (a === b) return true; if (/\d/.test(b) || b.length < 6) return false; const d = far(a, b); return d <= (b.length > 9 ? 2 : 1) && q[1].slice(1).every(o => far(a, plain(o)) > d); };
  const api = { typable, typedRight, sync, teams, split, TEAMS, HEARTS, BRANCH, JARS, loot, pickN, MODES, SHOP, SHOTS, LOAD, deal, MAX, Host, Player, Deck, cups, mix, price, rate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SqueezeGame = api;
})(this);

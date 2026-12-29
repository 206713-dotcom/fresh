// Fresh Squeeze: what a player sees, on a phone in a live game or on their own. It is given the host's snapshots (`got`)
// and sends moves through its SqueezeGame.Player. One screen at a time: `show(key, html)` draws only when the key changes.
(function (root) {
  const { esc, $, $$, num, clock, nth, cup, blender, machine, sound, tell, splash, read, keep } = root.SQ, G = root.SqueezeGame, P = root.Pips;
  const LETTER = ['A', 'B', 'C', 'D'], THING = { boss: 'missile', cups: 'pour', stand: 'delivery', quick: 'flight', climb: 'lift', team: 'throw', last: 'gift' };
  const heart = on => `<svg viewBox="0 0 24 22" class="${on ? 'is-on' : ''}"><path d="M12 21C3 14 1 10 1 6.500A5.500 5.500 0 0 1 12 5A5.500 5.500 0 0 1 23 6.500C23 10 21 14 12 21Z"/></svg>`, hearts = n => `<span class="hearts" role="img" aria-label="${n} ${n === 1 ? 'heart' : 'hearts'}">${Array.from({ length: Math.max(3, n) }, (_, i) => heart(i < n)).join('')}</span>`;
  /** the question itself: shared by phones, the big screen and the set's preview */
  const ask = (q, order, { off = false } = {}) => `<div class="q-card${q[0].length > 170 ? ' is-long' : ''}"><h2 class="q-text">${esc(q[0])}</h2>${q[3] ? `<pre class="q-code"><code>${esc(q[3])}</code></pre>` : ''}</div><div class="q-opts${q[1].some(o => o.length > 42) ? ' is-tall' : ''}">${order.map((c, k) => `<button type="button" class="q-opt o${k}" data-c="${c}"${off ? ' disabled' : ''}><i aria-hidden="true">${LETTER[k]}</i><span>${esc(q[1][c])}</span></button>`).join('')}</div>`;
  const mark = (el, right, chose) => { for (const b of $$('.q-opt', el)) { const c = +b.dataset.c; b.disabled = true; b.classList.add(c === right ? 'is-right' : c === chose ? 'is-wrong' : 'is-dim'); if (c === right) b.insertAdjacentHTML('beforeend', '<em>Right answer</em>'); else if (c === chose) b.insertAdjacentHTML('beforeend', '<em>Your pick</em>'); } };

  class Play {
    constructor(el, { id, send, solo, load, onAgain, onLeave, rival }) {
      Object.assign(this, { el, solo, rival, load, onAgain, onLeave }); this.p = new G.Player(id, send); this.set = null; this.key = ''; this.mine = {}; this.got1 = 0;
      el.innerHTML = '<div class="pl"><header class="pl-top" hidden></header><div class="pl-main"></div></div>'; this.top = $('.pl-top', el); this.main = $('.pl-main', el);
      this.click = e => this.onClick(e); el.addEventListener('click', this.click); this.keys = e => this.onKey(e); addEventListener('keydown', this.keys);
      this.timer = setInterval(() => this.beat(), 250);
    }
    close() { clearInterval(this.timer); this.bay?.close(); removeEventListener('keydown', this.keys); this.el.removeEventListener('click', this.click); this.dead = true; }
    show(key, html, head = true) { if (this.key === key) return false; this.key = key; this.top.hidden = !head; this.main.innerHTML = html; this.main.dataset.k = key.split(':')[0]; if (!this.quietScroll) scrollTo(0, 0); this.drawTop(); return true; }
    get s() { return this.p.s; } get me() { return this.p.me; }
    left() { return this.end ? Math.max(0, this.end - Date.now()) : 0; }

    got(s) {
      if (this.dead) return; const was = this.s, had = this.me; this.p.got(s); this.heard = Date.now(); this.fresh = 1;
      if (this.p.out) { this.show('out', '<div class="pl-mid"><h1>You’re out of this game</h1><p>The host took you off the list.</p><a class="btn" href="#">Back to the start</a></div>', false); return; }
      if (s.left) { const e = Date.now() + s.left; if (!this.end || Math.abs(e - this.end) > 500) this.end = e; } else this.end = 0;
      const k = s.set[0] + '/' + s.set[1]; if (this.setKey !== k) { this.setKey = k; this.set = null; this.load(s.set).then(x => { if (this.setKey === k) { this.set = x; this.draw(); } }).catch(() => { this.lost = 1; }); }
      if (!was || was.g !== s.g) this.begin(s);
      if (had && this.me && this.me.hurt && this.me.hurt[2] !== this.hurtN) { const [who, n, k, kind] = this.me.hurt; this.hurtN = k; this.toast([`${who} took ${num(n)} ml from you`, `${who} swapped glasses with you`, `You slipped on ${who}’s banana: −${n} m`, `${who} bopped you with a beach ball! Your next miss costs two hearts`, `${who} pulled you up 10 m from the top!`][kind || 0], kind === 4); }
      this.draw();
    }
    begin(s) {
      this.stage = 'ask'; this.cur = null; this.streak = 0; this.miss = []; this.paid = 0; this.hurtN = this.me?.hurt?.[2] || 0; this.picks = {};
      this.deck = new G.Deck(s.set[3], s.g + this.p.id); let old = null; try { old = JSON.parse(sessionStorage.getItem('fsq-me')); } catch { /* none */ }
      this.stand = { cash: 0, total: 0, own: [0, 0, 0, 0, 0] }; this.load3 = 0; this.fired = 0; this.lastK = -1; this.launching = 0; root.SQ.stage().catch(() => {});
      if (old && old.g === s.g && old.id === this.p.id) { this.stand = old.stand; this.miss = old.miss; this.streak = old.streak; Object.assign(this.deck, old.deck); if (old.cur != null) this.deck.line.unshift(old.cur); this.picks = old.picks || {}; this.paid = old.paid || 0; this.load3 = old.load3 || 0; this.fired = old.fired || 0; this.lastK = old.lastK ?? -1; }
    }
    keepMe() { if (this.solo) return; try { sessionStorage.setItem('fsq-me', JSON.stringify({ g: this.s.g, id: this.p.id, stand: this.stand, miss: this.miss, streak: this.streak, deck: { r: this.deck.r, line: this.deck.line, miss: this.deck.miss, last: this.deck.last }, cur: this.stage === 'ask' ? this.cur : null, picks: this.picks, paid: this.paid, load3: this.load3, fired: this.fired, lastK: this.lastK })); } catch { /* full */ } }

    draw() {
      const s = this.s; if (!s || this.p.out) return; document.body.classList.toggle('sq-on', s.ph !== 'end');
      if (!this.me) { if (s.ph === 'end') this.show('over', '<div class="pl-mid"><h1>That game has just finished</h1><p>Ask the host for the next one.</p><a class="btn" href="#">Back to the start</a></div>', false); else if (!this.p.ops.length) this.drawHello(); return; }
      if (s.ph === 'lobby') { if (this.show('lobby:' + this.me.name + this.me.pip, `<div class="pl-mid pl-in">${this.host ? P.pip(this.me.pip) : `<button type="button" class="hop" data-do="hop" aria-label="Make your Pip jump on the big screen">${P.pip(this.me.pip)}</button>`}<h1>You’re in</h1><p class="pl-name">${esc(this.me.name)}</p><p>${this.host ? 'Start the game when everyone is here.' : 'Tap your Pip and watch it jump on the big screen. The game starts when the host is ready.'}</p>${this.host ? '' : '<button type="button" class="link" data-do="rename">Change pip or name</button>'}</div>`, false)) tell('You are in the game'); return; }
      if (!this.set) { this.show('load', '<div class="pl-mid"><p>Getting the questions…</p></div>', false); return; }
      if (s.ph === 'end') { this.drawEnd(); return; }
      if (G.sync(s.m)) this.drawQuick(); else if (s.m === 'team') this.drawTeam(); else { if (this.cur == null) this.nextQ(); else if (this.stage === 'ask') this.drawAsk(); }
      this.drawTop();
    }

    // ---------- joining ----------
    drawHello() {
      const saved = read(), open = root.SqueezeOpen(); this.hello ||= { name: P.name(), pip: saved.pip && open.includes(saved.pip) ? saved.pip : open[Math.floor(Math.random() * open.length)] };
      const h = this.hello, own = this.s.names === 'own';
      if (this.show('hello', `<form class="pl-hello"><h1>Pick your Pip</h1><div class="pips" role="radiogroup" aria-label="Your Pip">${P.IDS.map(i => { const ok = open.includes(i); return `<button type="button" role="radio" aria-checked="${i === h.pip}" data-pip="${i}"${ok ? '' : ' disabled'} aria-label="${P.title(i)}${ok ? '' : ', locked: finish more games'}">${P.pip(i, ok ? '' : 'zz')}</button>`; }).join('')}</div>
        <div class="nick">${own ? `<label for="nick">Your nickname</label><input id="nick" maxlength="16" autocomplete="off" spellcheck="false" placeholder="${esc(h.name)}" value="${esc(h.typed || '')}">` : `<p>You’ll play as</p><output class="nick-name">${esc(h.name)}</output><button type="button" class="btn is-quiet" data-do="reroll">Another name</button>`}</div><button type="submit" class="btn is-big">${this.s.ph === 'lobby' ? 'Join the game' : 'Jump in'}</button></form>`, false))
        $('form', this.main).onsubmit = e => { e.preventDefault(); const typed = $('#nick', this.main)?.value.trim(); keep({ pip: h.pip }); this.p.op('join', typed || h.name, h.pip); this.show('joining', '<div class="pl-mid"><p>Joining…</p></div>', false); sound('join'); };
    }

    // ---------- the strip along the top ----------
    drawTop() {
      const s = this.s, me = this.me; if (!s || !me || this.top.hidden) return; const m = G.MODES[s.m], n = s.pl.length, stand = s.m === 'stand', last = s.m === 'last', T = s.m === 'team' && s.tm?.[me.x], score = stand ? Math.floor(this.stand.cash) : me.score, load = T ? T[8] : this.load3, unit = T ? `of ${s.goal} fruit` : s.m === 'climb' ? `of ${s.top} m` : m.unit;
      const html = `<span class="t-pip">${P.pip(T ? T[1] : me.pip)}</span>${last ? hearts(me.x) + (me.ring ? '<span class="t-ring">Ring on</span>' : '') : ''}<span class="t-score"><b data-n>${num(score)}</b> <small>${unit}</small></span>${stand ? `<span class="t-rate">+${num(G.rate(this.stand.own))} a second</span>` : ''}<span class="t-load${load >= G.LOAD ? ' is-full' : ''}" role="img" aria-label="${load} of ${G.LOAD} right answers for your next ${THING[s.m]}">${[0, 1, 2].map(i => `<svg viewBox="0 0 20 26" class="${i < load ? 'is-on' : ''}"><path d="M10 2C15 9 18 13 18 17A8 8 0 0 1 2 17C2 13 5 9 10 2Z"/></svg>`).join('')}</span>${n > 1 && s.m !== 'boss' && !T ? `<span class="t-rank">${nth(me.rank)} <small>of ${n}</small></span>` : ''}${T && s.tm.length > 1 ? `<span class="t-rank">${nth(this.place())} <small>of ${s.tm.length}</small></span>` : ''}${this.rival ? `<span class="t-rival">Beat ${num(this.rival.score)}</span>` : ''}${this.end && !G.sync(s.m) ? `<span class="t-time">${clock(this.left())}</span>` : ''}${this.solo ? '<button type="button" class="link t-end" data-do="stop">Finish</button>' : ''}`;
      if (html !== this.topHtml) { const old = this.shown; this.topHtml = html; this.top.innerHTML = html; if (old != null && score > old && !stand) $('[data-n]', this.top).classList.add('is-up'); this.shown = score; }
      if (s.m === 'climb' && s.top && /^(ask|fb)/.test(this.key)) { let b = $('.pl-climb', this.main); if (!b) { this.main.insertAdjacentHTML('afterbegin', `<div class="pl-climb"><i></i><span>${P.pip(me.pip)}</span><b></b></div>`); b = $('.pl-climb', this.main); b.style.setProperty('--b', G.BRANCH / s.top * 100 + '%'); } b.style.setProperty('--k', me.score / s.top); $('b', b).textContent = me.x ? 'You’re at the top! Right answers now pull the others up' : ''; b.classList.toggle('is-top', !!me.x); }
      if (s.m === 'boss' && s.boss) { let b = $('.pl-boss', this.main); if (!b && /^(ask|fb)/.test(this.key)) { this.main.insertAdjacentHTML('afterbegin', '<div class="pl-boss"><span class="pl-boss-pic"></span><div class="hp"><i></i></div><b></b></div>'); b = $('.pl-boss', this.main); }
        if (b) { const h = s.boss[0] / s.boss[1], st = h > .66 ? 1 : h > .33 ? 2 : 3; if (b.dataset.st !== String(st)) { b.dataset.st = st; $('.pl-boss-pic', b).innerHTML = blender(h); } $('.hp i', b).style.transform = `scaleX(${h})`; $('b', b).textContent = s.boss[2] ? 'Double hits!' : Math.ceil(h * 100) + '% left'; b.classList.toggle('is-up', !!s.boss[2]); } }
    }
    /** your team's place: teams with the same number of fruit share it */
    place() { const t = this.s.tm, x = t[this.me.x]; return 1 + t.filter(q => q[2] > x[2]).length; }
    toast(t, good) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; this.el.append(d); setTimeout(() => d.remove(), 2600); sound(good ? 'cup' : 'no'); tell(t); }

    // ---------- going at your own pace: cups, stand, boss ----------
    nextQ() { this.cur = this.deck.next(); this.turn = (this.turn || 0) + 1; this.stage = 'ask'; this.keepMe(); this.drawAsk(); }
    drawAsk() { const q = this.set.q[this.cur]; if (!q) return; this.order ||= {}; const o = this.order[this.turn] ||= G.mix(q[1].length, this.s.g + this.p.id + this.turn); const back = this.deck.miss[this.cur], type = G.typable(q) && (back || this.turn % 4 === 0) && this.noType !== this.turn; if (this.show('ask:' + this.turn, `${back ? '<p class="q-back">You missed this one before. Win it back!</p>' : ''}${type ? this.typeForm(q) : ask(q, o)}<div class="fb" hidden></div>${this.s.m === 'stand' ? '<section class="shop" aria-label="Machines to buy"></section>' : ''}`)) { this.shopHtml = ''; this.drawShop(); const f = $('.type', this.main); if (f) { f.onsubmit = e => { e.preventDefault(); this.typed(q, o, $('input', f).value); }; if (matchMedia('(pointer:fine)').matches) $('input', f).focus({ preventScroll: true }); } } }
    typeForm(q) { return `<div class="q-type">${ask([q[0], [], '', q[3]], [])}<form class="type"><label for="typed">Type the answer. It counts double towards your ${THING[this.s.m]}.</label><div><input id="typed" maxlength="40" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done"><button type="submit" class="btn is-big">Check</button></div><button type="button" class="link" data-do="choices">Show me choices instead</button></form></div>`; }
    typed(q, o, t) { if (!t.trim()) return; const ok = G.typedRight(q, t); this.choices(q, o, ok ? '' : `“${t.trim()}” isn’t it. Is it one of these?`); if (ok) this.answer(0, 1); }
    choices(q, o, say) { this.noType = this.turn; const f = $('.q-type', this.main); if (!f) return; f.outerHTML = `${ask(q, o)}${say ? `<p class="q-back">${esc(say)}</p>` : ''}`; $('.q-opt', this.main)?.focus({ preventScroll: true }); if (say) tell(say); }
    answer(c, typed) {
      const s = this.s, i = this.cur, q = this.set.q[i], ok = c === 0; if (this.stage !== 'ask') return; this.stage = 'fb'; mark(this.main, 0, c); this.deck.mark(i, ok); this.p.op('ans', i, c, typed ? 1 : 0); this.streak = ok ? this.streak + 1 : 0; if (!ok && !this.miss.includes(i)) this.miss.push(i);
      let gain = ''; if (ok && s.m === 'stand') { const n = Math.round((10 + G.rate(this.stand.own) * 5) * (1 + .1 * Math.min(5, this.streak - 1))); this.stand.cash += n; this.stand.total += n; this.p.op('coin', Math.floor(this.stand.total)); gain = `+${num(n)} coins`; } if (ok && s.m === 'boss') gain = this.streak > 1 ? `${this.streak} in a row` : 'Hit!'; if (s.m === 'climb') gain = this.me.x ? (ok ? 'You pulled someone up!' : '') : ok ? `+${10 + Math.min(5, this.streak - 1) * 2} m` : ''; if (typed) gain += (gain ? ', ' : '') + 'typed it!';
      if (ok) this.load3 = Math.min(G.LOAD, this.load3 + (typed ? 2 : 1)); const full = this.load3 >= G.LOAD;
      const fb = $('.fb', this.main); fb.hidden = false; fb.className = 'fb ' + (ok ? 'is-yes' : 'is-no');
      fb.innerHTML = `<div><strong>${ok ? 'Right!' : 'Not this time.'}</strong> ${gain ? `<b class="gain">${gain}</b>` : ''}${ok ? '' : `<span class="fb-ans">It’s <b>${esc(q[1][0])}</b>.</span>`}${q[2] ? `<p>${esc(q[2])}</p>` : ''}${ok ? '' : '<small>This one comes back in a few questions.</small>'}</div><button type="button" class="btn is-big fb-next${ok ? '' : ' is-wait'}${full && ok && s.m !== 'cups' ? ' is-gold' : ''}" data-do="next"${ok ? '' : ' disabled'}>${ok && s.m === 'cups' ? 'Pick a cup' : full && ok ? `Get your ${THING[s.m]}` : 'Next question'}</button>`;
      if (!ok) setTimeout(() => { const b = $('.fb-next', this.main); if (b) { b.disabled = false; b.classList.remove('is-wait'); b.focus({ preventScroll: true }); } }, 2500); else $('.fb .btn', this.main)?.focus({ preventScroll: true });
      if (ok) splash($('.q-opt.is-right', this.main)); sound(ok ? 'yes' : 'no'); tell(ok ? 'Right' : `Not this time. The answer is ${q[1][0]}`); this.won = ok; this.keepMe(); this.drawTop(); const r = fb.getBoundingClientRect(); if (r.bottom > innerHeight - 12) scrollBy({ top: r.bottom - innerHeight + 20, behavior: 'smooth' });
    }
    forward() { if (this.s.ph !== 'play' && !G.sync(this.s.m)) return; if (this.stage === 'fb' && this.won && this.s.m === 'cups') this.drawCups(); else if (this.load3 >= G.LOAD && this.stage !== 'ask') this.drawLaunch(); else this.nextQ(); }

    // ---------- three right answers: the student's own shot, close up ----------
    drawLaunch() {
      const s = this.s, k = this.fired + 1; this.stage = 'launch'; this.launching = 1; this.shot = G.deal(s.m, s.g, this.p.id, k); this.swapped = 0;
      this.show('launch:' + k, `<div class="launch m-${s.m}"><canvas aria-hidden="true"></canvas><div class="launch-say" aria-live="polite"></div><div class="launch-do"><button type="button" class="btn is-fire" data-do="fire">${{ climb: 'Go up!', last: 'Use it!' }[s.m] || 'Fire!'}</button><button type="button" class="btn is-quiet" data-do="swap">Change it</button></div></div>`); this.sayShot(); sound('win'); $('.btn', this.main).focus({ preventScroll: true });
      this.openBay(s.m, this.shot);
    }
    openBay(mode, i) {
      root.SQ.show('bay').then(async make => { const c = $('.launch canvas', this.main); if (c && !root.SQ.still()) { this.bay?.close(); this.bay = null; const put = b => { if (this.stage === 'launch' && !this.dead) this.bay = b; else b.close(); }; put(await make(c, { clear: true, mode, name: root.SqueezeThings.THINGS[mode][i] }, put)); } else c?.remove(); }).catch(() => $('.launch canvas', this.main)?.remove());
    }
    coins() { return Math.round(G.SHOTS.stand[this.shot][4] * (40 + G.rate(this.stand.own) * 12)); }
    sayShot() { const x = G.SHOTS[this.s.m][this.shot]; $('.launch-say', this.main).innerHTML = `<h1>${x[0]}</h1><p>${x[1]}${this.s.m === 'stand' ? `: +${num(this.coins())}` : ''}</p><span class="launch-pow" role="img" aria-label="Strength ${x[2]} of 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= x[2] ? 'is-on' : ''}"></i>`).join('')}</span>`; }
    swapShot() { if (this.swapped) return; this.swapped = 1; this.shot = G.deal(this.s.m, this.s.g, this.p.id, this.fired + 1, 1); this.bay?.to('swap', root.SqueezeThings.THINGS[this.s.m][this.shot]); $('[data-do=swap]', this.main).remove(); sound('pop'); this.sayShot(); $('.is-fire', this.main).focus({ preventScroll: true }); }
    fire() {
      const s = this.s; if (this.stage !== 'launch') return; if (G.sync(s.m) && s.ph !== 'show') return; this.stage = 'fired'; this.fired++; this.load3 = 0; let claim; if (s.m === 'stand') { claim = this.coins(); this.stand.cash += claim; this.stand.total += claim; this.p.op('coin', Math.floor(this.stand.total)); }
      const slow = this.bay && !root.SQ.still(); this.bay?.to('go'); try { navigator.vibrate?.([30, 40, 30, 40, 160]); } catch { /* no */ } if (slow) root.SqueezeStage.play('launch'); else sound('win'); this.keepMe(); this.drawTop(); $('.launch', this.main).classList.add('is-gone'); $('.launch-do', this.main).innerHTML = this.solo || this.host ? '' : '<p>Look at the big screen!</p>'; tell('Fired. Look at the big screen');
      setTimeout(() => { this.p.op('fire', this.swapped, claim); }, slow ? 620 : 0); setTimeout(() => { if (this.dead) return; this.launching = 0; if (this.stage !== 'fired') return; if (G.sync(this.s.m)) { this.stage = 'show'; this.key = ''; this.draw(); } else if (this.s.ph === 'play') this.nextQ(); }, slow ? this.solo || this.host ? 900 : 2300 : 900);
    }
    drawCups() { this.stage = 'cup'; const alone = this.s.pl.length < 2; this.three = G.cups(alone, this.me.score); this.show('cup:' + this.turn, `<div class="pl-mid cups"><h1>Pick a cup</h1><div class="cups-row">${['#e5384f', '#ff8f2e', '#3f9b52'].map((c, i) => `<button type="button" class="cup" data-cup="${i}" aria-label="Cup ${i + 1}"><span>${cup(c)}</span><b></b></button>`).join('')}</div><div class="cup-say" aria-live="polite"></div></div>`); }
    word([k, n]) { return { add: `+${n} ml`, x: n === 3 ? 'Triple!' : 'Double!', spill: 'Spill! −25%', steal: `Take ${n}%`, swap: 'Swap glasses', none: 'Empty' }[k]; }
    pickCup(i, el) {
      if (this.stage !== 'cup') return; this.stage = 'cup2'; const it = this.three[i], bad = it[0] === 'spill' || it[0] === 'none'; $$('.cup', this.main).forEach((b, k) => { b.disabled = true; $('b', b).textContent = this.word(this.three[k]); b.classList.add(k === i ? 'is-on' : 'is-off'); }); splash(el, bad ? '#8aa' : '#ffd95a'); sound(bad ? 'no' : 'cup');
      if (it[0] === 'steal' || it[0] === 'swap') { const others = this.s.pl.filter(p => p[0] !== this.p.id && p[3] > 0); if (!others.length) { this.p.op('cup', 'add', 30); this.after('Nobody has any juice yet, so here’s 30 ml'); return; }
        const list = others.length > 6 ? [...others.slice(0, 2), ...G.mix(others.length - 2, Math.random()).slice(0, 4).map(k => others[k + 2])] : others; this.act = it; $('.cup-say', this.main).innerHTML = `<h2>${it[0] === 'swap' ? 'Swap with who?' : `Take ${it[1]}% from who?`}</h2><div class="who">${list.map(p => `<button type="button" data-who="${esc(p[0])}">${P.pip(p[2])}<b>${esc(p[1])}</b><span>${num(p[3])} ml</span></button>`).join('')}<button type="button" class="who-no" data-who="">Leave it</button></div>`; return; }
      if (it[0] !== 'none') this.p.op('cup', it[0], it[1]); this.after({ add: `+${it[1]} ml in your glass`, x: it[1] === 3 ? 'Your juice tripled' : 'Your juice doubled', spill: 'You spilled a quarter of it', none: 'Nothing in there. Next one!' }[it[0]]);
    }
    after(t) { $('.cup-say', this.main).innerHTML = `<h2>${esc(t)}</h2><button type="button" class="btn is-big${this.load3 >= G.LOAD ? ' is-gold' : ''}" data-do="next">${this.load3 >= G.LOAD ? 'Get your ' + THING.cups : 'Next question'}</button>`; $('.cup-say .btn', this.main).focus({ preventScroll: true }); tell(t); this.stage = 'done'; }
    who(id) { const it = this.act, t = this.s.pl.find(p => p[0] === id); if (!it) return; this.act = null; if (t) { this.p.op('cup', it[0], it[1], id); sound('win'); } this.after(!t ? 'Kind of you' : it[0] === 'swap' ? `You swapped with ${t[1]}` : `You took some of ${t[1]}’s juice`); }
    drawShop() {
      const el = $('.shop', this.main); if (!el) return; const { own, cash } = this.stand, next = G.SHOP.findIndex((x, i) => !own[i]);
      const html = G.SHOP.map((x, i) => i > 0 && !own[i - 1] && !own[i] && i > next ? '' : `<button type="button" class="buy" data-buy="${i}"${cash >= G.price(i, own[i]) ? '' : ' disabled'}>${machine(i)}<b>${x[0]}${own[i] ? ` <i>×${own[i]}</i>` : ''}</b><span>+${x[2]} a second</span><em>${num(G.price(i, own[i]))}</em></button>`).join('');
      if (html !== this.shopHtml) { this.shopHtml = html; const f = document.activeElement?.dataset?.buy; el.innerHTML = '<h2>Your machines</h2><div>' + html + '</div>'; if (f) $(`[data-buy="${f}"]:not(:disabled)`, el)?.focus({ preventScroll: true }); }
    }
    buy(i, el) { const c = G.price(i, this.stand.own[i]); if (this.stand.cash < c) return; this.stand.cash -= c; this.stand.own[i]++; splash(el, '#ffd95a'); sound('cup'); this.drawShop(); this.drawTop(); this.keepMe(); }

    // ---------- one question for everyone ----------
    drawQuick() {
      const s = this.s, q = s.q && this.set.q[s.q.i]; if (!q) return; const o = G.mix(q[1].length, s.g + s.q.k), chose = this.picks[s.q.k];
      if (s.ph === 'q') { this.launching = 0; this.cur = s.q.i; if (this.show('q:' + s.g + s.q.k, `<div class="q-line"><span>Question ${s.q.k + 1} of ${s.q.of}</span><div class="bar-time"><i></i></div></div>${ask(q, o, { off: chose != null })}${this.wetLine()}<div class="fb is-lock" hidden></div>`)) { const b = $('.bar-time i', this.main), left = this.left(); b.style.animationDuration = s.secs + 's'; b.style.animationDelay = `${(left - s.secs * 1000) / 1000}s`; if (chose != null) this.lock(chose); } }
      else { if (this.launching) return; const again = this.lastK === s.q.k; if (chose === 0 && !again) this.load3 = Math.min(G.LOAD, this.load3 + 1); this.lastK = s.q.k; const full = this.load3 >= G.LOAD; if (this.show('show:' + s.g + s.q.k, `<div class="q-line"><span>Question ${s.q.k + 1} of ${s.q.of}</span></div>${ask(q, o)}<div class="fb"></div>`)) { mark(this.main, 0, chose); const ok = chose === 0, fb = $('.fb', this.main); fb.classList.add(ok ? 'is-yes' : 'is-no'); fb.innerHTML = `<div><strong>${ok ? 'Right!' : chose == null ? 'Out of time.' : 'Not this time.'}</strong> ${ok ? `<b class="gain">${s.m === 'last' ? this.fate(ok) : '+' + num(this.me.gain)}</b>` : `<span class="fb-ans">It’s <b>${esc(q[1][0])}</b>.</span>${s.m === 'last' ? ` <b class="fate">${this.fate(ok)}</b>` : ''}`}${q[2] ? `<p>${esc(q[2])}</p>` : ''}</div>${full ? `<button type="button" class="btn is-big is-gold" data-do="launch">Get your ${THING[s.m]}</button>` : ''}${this.solo ? `<button type="button" class="btn ${full ? 'is-quiet' : 'is-big'}" data-do="hostnext">Next question</button>` : `<p class="fb-rank">${s.m === 'last' ? hearts(this.me.x) : `You’re ${nth(this.me.rank)}`}</p>`}`; if (!ok && !this.miss.includes(s.q.i)) this.miss.push(s.q.i); if (!again) sound(ok ? 'yes' : 'no'); tell(ok ? 'Right' : 'The answer is ' + q[1][0]); if (ok && !again) splash($('.q-opt.is-right', this.main)); this.keepMe(); $('.fb .btn', this.main)?.focus({ preventScroll: true }); } }
    }
    // ---------- Last Pip Standing: hearts ----------
    wetLine() { return this.s.m !== 'last' ? '' : !this.me.x ? `<p class="q-back is-wet">You fell in! ${this.me.back ? 'One more right answer and you’re out.' : 'Two right in a row and you’re back out.'}</p>` : this.me.wet ? '<p class="q-back">You got bopped: a miss costs two hearts this time.</p>' : ''; }
    fate(ok) { const m = this.me; return ok ? (m.x ? (m.back ? '' : 'Still standing') : m.back ? 'One more and you’re out' : '') : m.lost < 0 ? 'Your ring saved you!' : m.lost ? (m.x ? `−${m.lost === 1 ? 'one heart' : 'two hearts'}` : 'Splash! You fell in') : m.x ? 'Everyone slipped, so everyone stays' : ''; }

    // ---------- Fruit Salad: one question a team, the answers shared out ----------
    drawTeam() {
      const s = this.s, me = this.me, i = me.x, T = s.tm?.[i]; if (!T) return; const [name, pip, , st, k, qi, c, by, , sh, taps] = T, crew = s.pl.filter(p => p[11] === i && !p[7]).sort((a, b) => a[0] < b[0] ? -1 : 1), q = this.set.q[qi], who = `<ul class="crew" aria-label="Your team">${crew.map(p => `<li>${P.pip(p[2])}<b>${p[0] === this.p.id ? 'You' : esc(p[1])}</b></li>`).join('')}</ul>`;
      if (st === 'meet') { if (this.show('meet:' + s.g + crew.length, `<div class="pl-mid meet">${P.pip(pip, 'wow')}<h1>You’re with the ${name}</h1>${who}<p>${crew.length > 1 ? 'Sit together! Each of you gets some of the answers, and only one of you has the right one.' : 'It’s just you, so you get every answer.'}</p></div>`, false)) sound('join'); return; }
      if (!q) return; const o = G.mix(q[1].length, s.g + i + '/' + k), key = i + '/' + k;
      if (st === 'ask') {
        const mine = G.split(crew.map(p => p[0]), q[1].length, s.g + i + '/' + k)[this.p.id] || [], all = mine.length === q[1].length; this.cur = qi;
        if (this.show('team:' + key + mine.join(''), `<div class="q-line"><span>${name}</span>${who}</div>${ask(q, o.filter(x => mine.includes(x)))}<p class="team-say">${all ? 'You hold every answer.' : `You hold ${mine.length} of the ${q[1].length} answers. ${mine.length === 1 ? 'Is it yours? Ask your team before you tap.' : 'Read them out. Only one teammate has the right one.'}`}</p>`)) this.sentK = null;
      } else if (st === 'fb') {
        if (this.show('teamfb:' + key, `<div class="q-line"><span>${name}</span>${who}</div>${ask(q, o)}<div class="fb ${c ? 'is-no' : 'is-yes'}"><div><strong>${c ? 'Not this time.' : 'Right!'}</strong> <b class="${c ? 'fate' : 'gain'}">${c ? 'One fruit rolls out' : '+1 fruit'}</b> <small>${esc(by)} tapped</small>${c ? `<span class="fb-ans">It’s <b>${esc(q[1][0])}</b>.</span>` : ''}${q[2] ? `<p>${esc(q[2])}</p>` : ''}${c ? '<small>This one comes back in a few questions.</small>' : ''}</div></div>`)) { mark(this.main, 0, c); if (c && !this.miss.includes(qi)) this.miss.push(qi); sound(c ? 'no' : 'yes'); if (!c) splash($('.q-opt.is-right', this.main)); tell(c ? `Not this time. The answer is ${q[1][0]}` : 'Right'); this.keepMe(); }
      } else if (st === 'load') {
        const x = G.SHOTS.team[sh]; if (this.show('load:' + key, `<div class="launch m-team"><canvas aria-hidden="true"></canvas><div class="launch-say"><h1>${x[0]}</h1><p>${x[1]}</p></div><div class="launch-do"><button type="button" class="btn is-fire" data-do="tap">${crew.length > 1 ? 'Everyone tap!' : 'Throw it!'}</button></div><p class="taps" aria-live="polite"></p></div>`)) { sound('win'); this.stage = 'launch'; this.openBay('team', sh); }
        $('.taps', this.main).textContent = crew.length > 1 ? `${taps} of ${crew.length} tapped` : '';
      } else if (this.key === 'load:' + key) {   // off it goes
        this.key = 'sent:' + key; this.stage = 'ask'; this.bay?.to('go'); $('.launch', this.main).classList.add('is-gone'); $('.taps', this.main).textContent = ''; $('.launch-do', this.main).innerHTML = this.host || this.solo ? '' : '<p>Look at the big screen!</p>'; sound('win'); try { navigator.vibrate?.([30, 40, 160]); } catch { /* no */ }
      } else if (this.show('sent:' + key, `<div class="launch m-team"><div class="launch-say"><h1>${G.SHOTS.team[sh][0]}!</h1><p>${this.host || this.solo ? '' : 'Look at the big screen!'}</p></div></div>`)) this.stage = 'ask';
    }
    lock(c) { for (const b of $$('.q-opt', this.main)) { b.disabled = true; b.classList.add(+b.dataset.c === c ? 'is-mine' : 'is-dim'); } const f = $('.fb', this.main); f.hidden = false; f.innerHTML = '<div><strong>Locked in.</strong> Waiting for the others.</div>'; }

    // ---------- the end ----------
    drawEnd() {
      const s = this.s, me = this.me, m = G.MODES[s.m], n = s.pl.length, boss = s.m === 'boss', T = s.m === 'team' && s.tm?.[me.x], rank = T ? this.place() : me.rank; if (!this.show('end:' + s.g, '', false)) return; const miss = this.miss.filter(i => this.set.q[i]);
      let bonus = ''; if (!this.paid && me.total >= 5) { this.paid = 1; bonus = root.SqueezePaid(s.set, me); this.keepMe(); }
      const title = boss ? (s.won ? 'You beat the Blender!' : 'The Blender got away') : T ? (s.tm.length > 1 ? `The ${T[0]} came ${nth(rank)}` : T[2] >= s.goal ? 'You filled the bowl!' : 'All done') : s.m === 'last' && n > 1 && rank === 1 ? 'You’re the last Pip standing!' : n > 1 ? `You came ${nth(rank)}` : 'All done'; if (rank === 1 || s.won) sound('win'); tell(title);
      this.main.innerHTML = `<div class="pl-end"><div class="pl-mid">${P.pip(T ? T[1] : me.pip, !boss || s.won ? '' : 'sad')}<h1>${title}</h1><p class="end-sum"><b>${num(me.score)}</b> ${m.unit}<i></i><b>${me.right}</b> right out of ${me.total}</p>${this.rival ? `<p class="end-rival">${me.score > this.rival.score ? `You beat ${num(this.rival.score)}! Send it back and see if they can beat you.` : `${num(this.rival.score - me.score + 1)} more ${m.unit} to beat the challenge. Have another go!`}</p>` : ''}${bonus}<div class="row">${this.solo ? '<button type="button" class="btn is-big" data-do="again">Play again</button>' + (this.dare && me.score > 0 ? '<button type="button" class="btn is-big is-alt" data-do="dare">Challenge a friend</button>' : '') + '<a class="btn is-quiet" href="#host">Pick another set</a>' : this.host ? '' : '<p>Stay here if your group is playing another.</p>'}</div></div>
        ${miss.length ? `<section class="look"><h2>Look at ${miss.length === 1 ? 'this one' : 'these'} again</h2>${miss.slice(0, 12).map(i => `<article><h3>${esc(this.set.q[i][0])}</h3><p><b>${esc(this.set.q[i][1][0])}</b></p>${this.set.q[i][2] ? `<p>${esc(this.set.q[i][2])}</p>` : ''}</article>`).join('')}</section>` : me.total ? '<section class="look"><h2>You didn’t miss a single one</h2></section>' : ''}${this.set.u ? `<p class="look-go"><a class="btn is-quiet" href="../${esc(this.set.u)}">Learn this topic on Fresh</a></p>` : ''}</div>`;
    }

    // ---------- clicks, keys and the clock ----------
    onClick(e) {
      const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
      if (d.c != null) { const c = +d.c; if (this.s.m === 'team') { const T = this.s.tm[this.me.x]; if (T[3] !== 'ask' || this.sentK === T[4]) return; this.sentK = T[4]; this.p.op('team', T[4], c); for (const x of $$('.q-opt', this.main)) { x.disabled = true; x.classList.add(x === b ? 'is-mine' : 'is-dim'); } sound('pop'); } else if (G.sync(this.s.m)) { if (this.s.ph !== 'q' || this.picks[this.s.q.k] != null) return; this.picks[this.s.q.k] = c; this.p.op('ans', this.s.q.i, c); this.lock(c); sound('pop'); this.keepMe(); } else this.answer(c); }
      else if (d.cup != null) this.pickCup(+d.cup, b); else if (d.who != null) this.who(d.who); else if (d.buy != null) this.buy(+d.buy, b);
      else if (d.pip) { this.hello.pip = d.pip; $$('[data-pip]', this.main).forEach(x => x.setAttribute('aria-checked', x === b)); sound('pop'); }
      else if (d.do === 'reroll') { this.hello.name = P.name(); $('.nick-name', this.main).textContent = this.hello.name; } else if (d.do === 'rename') { this.key = ''; this.hello = { name: this.me.name, typed: this.me.name, pip: this.me.pip }; this.drawHello(); }
      else if (d.do === 'hop') { if (Date.now() - (this.hopAt || 0) > 900) { this.hopAt = Date.now(); this.p.op('hop'); } b.classList.remove('is-up'); void b.offsetWidth; b.classList.add('is-up'); sound('pop'); } else if (d.do === 'tap') { b.disabled = true; b.textContent = 'Tapped!'; this.p.op('tap', this.s.tm[this.me.x][4]); sound('pop'); } else if (d.do === 'choices') { const q = this.set.q[this.cur]; this.choices(q, this.order[this.turn]); } else if (d.do === 'dare') this.dare(this.me, b);
      else if (d.do === 'next') this.forward(); else if (d.do === 'launch') this.drawLaunch(); else if (d.do === 'fire') this.fire(); else if (d.do === 'swap') this.swapShot();
      else if (d.do === 'hostnext') this.onNext(); else if (d.do === 'stop') this.onStop(); else if (d.do === 'again') this.onAgain();
    }
    onKey(e) { if (e.target.closest('input, textarea') || e.metaKey || e.ctrlKey || e.altKey) return; const k = '1234'.indexOf(e.key) >= 0 ? +e.key - 1 : 'abcd'.indexOf(e.key.toLowerCase()); if (k < 0 || e.key.length > 1) return; const b = $$('.q-opt, .cup', this.main)[k]; if (b && !b.disabled) { e.preventDefault(); b.click(); } }
    beat() {
      if (!this.s) return; const now = Date.now(); if (this.s.ph === 'play' && this.s.m === 'stand' && this.set && this.me) { const d = Math.min(2, (now - (this.beatAt || now)) / 1000) * G.rate(this.stand.own); this.stand.cash += d; this.stand.total += d; this.drawShop(); if (now - (this.coinAt || 0) > 3000 && this.stand.total > 0) { this.coinAt = now; this.p.op('coin', Math.floor(this.stand.total)); this.keepMe(); } } this.beatAt = now;
      this.drawTop(); if (now - (this.p.last || 0) > (this.p.ops.length ? 1500 : 5000)) this.p.flush();
      const gone = !this.solo && now - this.heard > 9000; if (gone !== this.gone) { this.gone = gone; $('.pl-gone', this.el)?.remove(); if (gone) this.el.insertAdjacentHTML('beforeend', '<p class="pl-gone" role="status">Lost the host’s screen for a moment. Trying again…</p>'); }
    }
  }
  root.SqueezePlay = Play; root.SqueezeAsk = { ask, mark };
})(window);

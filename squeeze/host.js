// Fresh Squeeze: the host's screen (made for a projector or an iPad, works on a phone) and the solo game.
// The host's page holds the true game (SqueezeGame.Host), sends everyone its state, and keeps a copy in this tab
// (`fsq-host`), so a reload carries on with the same code.
(function (root) {
  const { esc, $, $$, num, clock, nth, blender, sound, tell, splash, wave, still } = root.SQ, G = root.SqueezeGame, P = root.Pips, N = root.SqueezeNet, KEEP = 'fsq-host';
  const site = () => /(^|\.)gisfresh\.me$|^localhost$|^127\.|github\.io$/.test(location.hostname) ? location.origin + location.pathname : 'https://gisfresh.me/squeeze/';
  const saved = () => { try { const x = JSON.parse(sessionStorage.getItem(KEEP)); return x && Date.now() - x.at < 3 * 3600e3 ? x : null; } catch { return null; } };
  const TOP = 8;

  class HostView {
    /** opts: what SqueezeGame.Host takes, or null to carry on with the game kept in this tab */
    constructor(el, opts, playing) {
      this.acts = new Acts(() => this.h); const old = opts ? null : saved(); this.el = el; this.code = old?.code || N.newCode(); this.playing = old ? old.playing : playing; this.pid = old?.pid || 'h' + Math.random().toString(36).slice(2, 9);
      this.h = new G.Host(old ? old.save.o : opts, old?.save); this.up = 0; this.lost = Date.now(); this.key = ''; this.rows = new Map();
      N.open(this.code, 'host', m => this.msg(m), n => { if (!n && this.up) this.lost = Date.now(); if (n) this.joined = 1; this.up = n; this.net1(); this.h.dirty = true; }).then(n => { if (this.dead) n.close(); else this.net = n; });
      this.timer = setInterval(() => this.tick(), 120); this.click = e => this.onClick(e); el.addEventListener('click', this.click); this.keys = e => { if (e.key === 'Enter' && !e.target.closest('button, a, input')) $('[data-main]', el)?.click(); }; addEventListener('keydown', this.keys);
      this.vis = () => { if (!document.hidden) this.wake(); }; document.addEventListener('visibilitychange', this.vis); this.wake();
      if (this.playing) this.joinIn(); this.draw();
    }
    async wake() { try { this.lock = await navigator.wakeLock?.request('screen'); } catch { /* not allowed here */ } }
    close(end) { this.dead = true; clearInterval(this.timer); this.acts.close(); this.net?.close(); this.play?.close(); this.el.removeEventListener('click', this.click); removeEventListener('keydown', this.keys); document.removeEventListener('visibilitychange', this.vis); this.lock?.release?.().catch?.(() => {}); if (end) sessionStorage.removeItem(KEEP); else this.keep(); }
    keep() { try { sessionStorage.setItem(KEEP, JSON.stringify({ code: this.code, at: Date.now(), playing: this.playing, pid: this.pid, save: this.h.save() })); } catch { /* full */ } }
    msg(m) {
      if (m.t === 'need') { const q = this.h.o.set.q; if (!this.h.o.set.own || Date.now() - (this.gave || 0) < 900) return; this.gave = Date.now(); for (let i = 0; i < q.length; i += 15) this.net.send({ t: 'set', k: this.h.o.set.id, n: q.length, from: i, q: q.slice(i, i + 15) }); return; }
      if (m.t !== 'p') return; if (this.h.o.names === 'fun' && Array.isArray(m.ops)) for (const o of m.ops) if (o?.[1] === 'join' && !P.okName(o[2])) o[2] = P.name(); const n = this.h.players.size; this.h.got(m); if (this.h.players.size > n) sound('join');
    }
    joinIn() {
      if (this.play) return; const pip = root.SqueezeOpen().includes(root.SQ.read().pip) ? root.SQ.read().pip : 'orange', pane = document.createElement('div'); pane.className = 'host-me';
      this.play = new root.SqueezePlay(pane, { id: this.pid, send: m => { this.h.got(JSON.parse(JSON.stringify(m))); }, load: async () => ({ q: this.h.o.set.q, u: this.h.o.set.u }) }); this.play.host = 1; this.pane = pane; this.feed(); if (!this.h.players.has(this.pid)) this.play.p.op('join', P.name(), pip);
    }
    feed() { this.play?.got(JSON.parse(JSON.stringify(this.h.snap()))); }
    tick() {
      const h = this.h, t = Date.now(); h.tick(); if (h.phase === 'lobby') { for (const e of h.show3.splice(0)) if (e.k === 'hop') this.hop(e.id); } this.acts.read(this.playing ? this.pid : null, this.canvas); const live = h.phase === 'q' || h.phase === 'show', gap = this.sentPh !== h.phase + h.gid + (h.q?.k ?? '') ? 0 : live || h.o.mode === 'team' ? 250 : 500;
      if ((h.dirty && t - (this.sent || 0) >= gap) || t - (this.sent || 0) > (h.phase === 'lobby' ? 2200 : 1500)) { const ch = h.dirty; h.dirty = false; this.sent = t; this.sentPh = h.phase + h.gid + (h.q?.k ?? ''); this.net?.send(h.snap()); this.feed(); if (ch) { this.draw(); this.keep(); } }
      const c = $('[data-clock]', this.el); if (c) { const s = clock(h.left); if (c.textContent !== s) { c.textContent = s; c.classList.toggle('is-low', h.left < 30500); } }
      if (t - (this.netAt || 0) > 1000) { this.netAt = t; this.net1(); }
    }
    net1() { const n = $('#live-note'); if (!n || this.dead) return; const bad = !this.up && Date.now() - this.lost > 9000; n.hidden = !bad; if (bad && !n.dataset.on) { n.dataset.on = 1; n.innerHTML = this.joined ? '<p>The connection dropped. Trying again, and nobody loses anything.</p>' : '<p>Phones can’t join on this Wi-Fi. It may be blocking the game, so try another one or a phone’s hotspot.</p><button type="button" class="btn">Play on this screen instead, no phones</button>'; const b = $('button', n); if (b) b.onclick = () => root.SqueezeNoPhones(this.h.o.set); } if (!bad) delete n.dataset.on; }

    /** someone in the lobby tapped their Pip */
    hop(id) { const l = $(`.lobby-pips [data-id="${CSS.escape(id)}"] .pip`, this.el); if (!l || still()) return; l.classList.remove('is-hop'); void l.getBoundingClientRect(); l.classList.add('is-hop'); }
    // ---------- drawing ----------
    show(key, html) { if (this.key === key) return false; this.key = key; this.canvas = null; this.inner = ''; if (!key.startsWith('play') && !this.playing) this.acts.end(key.startsWith('end') || key === 'lobby'); this.el.innerHTML = html; this.rows.clear(); scrollTo(0, 0); return true; }
    draw() {
      const h = this.h, ph = h.phase; document.body.classList.toggle('sq-on', ph !== 'end'); if (this.dead) return;
      if (ph === 'lobby') this.drawLobby(); else if (ph === 'end') this.drawEnd(); else if (this.playing) this.drawPlaying(); else if (ph === 'play') this.drawPlay(); else if (h.o.mode === 'last') this.drawLast(); else this.drawQuick(); this.drawPause();
    }
    drawLobby() {
      const h = this.h, o = h.o, m = G.MODES[o.mode], url = site() + '#' + this.code, n = h.players.size;
      if (this.show('lobby', `<section class="lobby"><div class="lobby-join"><div class="lobby-how"><p class="lobby-at">Go to <b>gisfresh.me/squeeze</b> and type</p><p class="lobby-code" aria-label="Game code ${this.code.split('').join(' ')}"><span>${this.code.slice(0, 3)}</span><span>${this.code.slice(3)}</span></p></div><div class="lobby-qr">${root.SqueezeQR.svg(url)}<p>or scan this</p></div></div>
        <div class="lobby-room"><header><h1></h1><p>${esc(o.set.t)}<i></i>${m.name}</p></header><ul class="lobby-pips" aria-label="Players"></ul></div>
        <footer class="lobby-foot"><span class="lobby-need"></span><button type="button" class="link" data-do="end">Cancel</button><button type="button" class="link" data-do="copy">Copy the link</button><button type="button" class="btn is-big" data-do="start" data-main>Start</button></footer></section>`)) this.roomKey = null;
      const key = h.list.map(p => p.id + p.name + p.pip + (p.away || 0)).join(); if (key === this.roomKey) return; this.roomKey = key; $('.lobby h1', this.el).textContent = n ? `${n} ${n === 1 ? 'player' : 'players'} in` : 'Waiting for players'; $('[data-do=start]', this.el).disabled = n < (m.need || 1); $('.lobby-need', this.el).textContent = n && n < (m.need || 1) ? `${m.name} needs ${m.need} players or more` : '';
      const ul = $('.lobby-pips', this.el), have = new Set($$('li', ul).map(l => l.dataset.id)); ul.classList.toggle('is-many', n > 18);
      ul.innerHTML = h.list.map(p => `<li data-id="${esc(p.id)}" class="${have.has(p.id) ? '' : 'is-new'}${p.away ? ' is-away' : ''}"><button type="button" data-kick="${esc(p.id)}" aria-label="Remove ${esc(p.name)}"${p.id === this.pid ? ' disabled' : ''}>${P.pip(p.pip, p.away ? 'zz' : '')}<b>${esc(p.name)}</b><span>Remove</span></button></li>`).join('') || '<li class="lobby-none">Pips appear here as people join. Tap one to remove it.</li>';
    }
    strip(extra = '') { const h = this.h, o = h.o; return `<header class="live-top"><p class="live-code"><small>Join with</small> <b>${this.code}</b></p><h1>${G.MODES[o.mode].name}<small>${esc(o.set.t)}</small></h1>${h.phase === 'play' ? '<b class="live-clock" data-clock></b>' : ''}${extra}<button type="button" class="link" data-do="sound">${root.SQ.read().sound ? 'Sound on' : 'Sound off'}</button><button type="button" class="link" data-do="pause">Pause</button><button type="button" class="link" data-do="finish">End game</button></header>`; }
    drawPause() { const b = $('[data-do=pause]', this.el), on = !!this.h.paused; if (!b) return; b.hidden = !/^(q|play)$/.test(this.h.phase); b.textContent = on ? 'Carry on' : 'Pause'; b.className = on ? 'btn is-gold' : 'link'; $('.live', this.el)?.classList.toggle('is-paused', on); const c = $('.live-hold', this.el); if (on && !c) $('.live-top', this.el).insertAdjacentHTML('afterend', '<p class="live-hold" role="status">Paused. Every phone says to look up.</p>'); else if (!on) c?.remove(); }
    drawPlay() {
      const h = this.h, mode = h.o.mode, boss = mode === 'boss', list = mode === 'team' ? h.bowls.map(T => ({ id: 't' + T.i, name: T.n, pip: T.pip, score: T.score })) : h.ranked;
      if (this.show('play' + h.gid, `<section class="live ${boss ? 'is-boss' : ''}">${this.strip()}${still() ? '' : '<canvas class="stage" aria-hidden="true"></canvas>'}${boss ? '<div class="live-boss"><div class="live-boss-pic"></div><div class="hp"><i></i></div><p class="live-hp"></p></div>' : ''}<div class="live-main"><ol class="race" aria-label="Leaders"></ol><p class="live-news" aria-live="polite"></p><p class="live-sum"></p></div></section>`)) { this.newsN = 0; this.canvas = $('.stage', this.el); if (this.canvas) this.acts.on(this.canvas, () => { this.canvas?.parentElement?.classList.add('is-show'); }); }
      if (mode === 'team') this.drawMeet(); const max = mode === 'team' ? h.goal : mode === 'climb' ? h.top : Math.max(1, list[0]?.score || 0), unit = G.MODES[h.o.mode].unit, ol = $('.race', this.el), top = list.slice(0, boss ? 5 : TOP); ol.style.setProperty('--n', top.length);
      top.forEach((p, i) => { let r = this.rows.get(p.id); if (!r) { r = document.createElement('li'); r.innerHTML = `<b class="race-n"></b><span class="race-track"><i style="--c:${P.col(p.pip)}"><span class="race-pip">${P.pip(p.pip)}</span></i></span><span class="race-name"></span><span class="race-score"></span>`; ol.append(r); this.rows.set(p.id, r); } r.style.transform = `translateY(${i * 100}%)`; $('.race-n', r).textContent = i + 1; $('.race-name', r).textContent = p.name; $('.race-score', r).textContent = `${num(p.score)} ${unit}`; $('.race-track i', r).style.transform = `translateX(${(-90 + 90 * p.score / max).toFixed(1)}%)`; r.classList.toggle('is-first', !i && p.score > 0); });
      for (const [id, r] of this.rows) if (!top.some(p => p.id === id)) { r.remove(); this.rows.delete(id); }
      const L = Object.values(h.log), right = L.reduce((n, x) => n + x[0], 0), all = L.reduce((n, x) => n + x[0] + x[1] + x[2] + x[3], 0); $('.live-sum', this.el).textContent = `${h.players.size} playing. ${num(all)} answered, ${all ? Math.round(100 * right / all) : 0}% right.`;
      if (h.news[0] && h.news[0][0] !== this.newsN) { this.newsN = h.news[0][0]; const e = $('.live-news', this.el); e.textContent = h.news[0][1]; e.classList.remove('is-in'); void e.offsetWidth; e.classList.add('is-in'); }
      if (boss) { const f = h.boss.hp / h.boss.max, st = f > .66 ? 1 : f > .33 ? 2 : 3, pic = $('.live-boss-pic', this.el); if (pic.dataset.st !== String(st)) { pic.dataset.st = st; pic.innerHTML = blender(f); } if (h.boss.hp < (this.hpWas ?? h.boss.hp) && !still()) { pic.classList.remove('is-hit'); void pic.offsetWidth; pic.classList.add('is-hit'); } this.hpWas = h.boss.hp; $('.hp i', this.el).style.transform = `scaleX(${f})`; $('.live-hp', this.el).textContent = h.boss.up > Date.now() ? 'Double hits!' : `${num(h.boss.hp)} of ${num(h.boss.max)} left`; }
    }
    /** Fruit Salad: who is with who, big, before the first question */
    drawMeet() {
      const h = this.h, on = h.tm.some(T => T.st === 'meet'), el = $('.meet-up', this.el); if (!on) { el?.remove(); return; } const key = h.list.map(p => p.id + p.team).join(); if (el?.dataset.k === key) return; el?.remove();
      $('.live', this.el).insertAdjacentHTML('beforeend', `<div class="meet-up"><h2>Find your team</h2><ul>${h.bowls.sort((a, b) => a.i - b.i).map(T => `<li style="--c:${P.col(T.pip)}">${P.pip(T.pip, 'wow')}<h3>${T.n}</h3><p>${h.crew(T.i).map(p => esc(p.name)).join('<br>')}</p></li>`).join('')}</ul></div>`); $('.meet-up', this.el).dataset.k = key;
    }
    // Last Pip Standing: everyone on the raft across the top all game, the question under it
    drawLast() {
      const h = this.h, q = h.o.set.q[h.q.i], showing = h.phase === 'show', order = G.mix(q[1].length, h.gid + h.q.k), here = h.list.filter(p => !p.away), done = here.filter(p => p.done === h.q.k).length, up = h.ranked.filter(p => p.hearts), fell = h.list.filter(p => !p.hearts);
      if (this.show('play' + h.gid, `<section class="live is-last">${this.strip('<p class="live-of"></p>')}<div class="raft"><ul class="raft-list"></ul>${still() ? '' : '<canvas class="stage" aria-hidden="true"></canvas>'}</div><div class="live-q"></div></section>`)) { this.canvas = $('.stage', this.el); if (this.canvas) this.acts.on(this.canvas, () => { $('.raft', this.el)?.classList.add('is-on'); }); }
      $('.live-of', this.el).textContent = `${h.q.k + 1} of ${h.order.length}`; const box = $('.live-q', this.el), key = h.phase + h.q.k, lk = h.ranked.map(p => p.id + p.hearts).join();
      if (this.raftKey !== lk || !$('.raft-list', this.el).children.length) { this.raftKey = lk; $('.raft-list', this.el).innerHTML = h.ranked.map(p => `<li class="${p.hearts ? '' : 'is-in'}">${P.pip(p.pip, p.hearts ? '' : 'sad')}<b>${esc(p.name)}</b><span>${'♥'.repeat(p.hearts)}</span></li>`).join(''); }
      if (this.inner !== key) { this.inner = key; const win = h.settled || h.q.k + 1 >= h.order.length;
        box.innerHTML = `${showing ? '' : '<div class="bar-time"><i></i></div>'}${root.SqueezeAsk.ask(q, order, { off: true })}${showing ? `<div class="live-next">${q[2] ? `<p class="live-why2">${esc(q[2])}</p>` : '<span></span>'}<button type="button" class="btn is-big" data-do="next" data-main>${win ? 'See who won' : 'Next question'}</button></div>` : '<p class="live-done"></p>'}`;
        if (showing) { root.SqueezeAsk.mark(this.el, 0, -1); const L = [0, 0, 0, 0]; h.list.forEach(p => { if (p.done === h.q.k) L[p.pick]++; }); $$('.q-opt', box).forEach(b => { b.querySelector('em')?.remove(); b.insertAdjacentHTML('beforeend', `<em>${L[+b.dataset.c]}</em>`); }); sound('yes'); }
        else { const b = $('.bar-time i', box); b.style.animationDuration = h.o.secs + 's'; b.style.animationDelay = `${(h.end - Date.now()) / 1000 - h.o.secs}s`; } }
      const d = $('.live-done', box); if (d) d.textContent = `${done} of ${here.length} answered. ${up.length} still standing${fell.length ? `, ${fell.length} in the juice` : ''}`;
    }
    drawQuick() {
      const h = this.h, q = h.o.set.q[h.q.i], here = h.list.filter(p => !p.away), done = here.filter(p => p.done === h.q.k).length, showing = h.phase === 'show', order = G.mix(q[1].length, h.gid + h.q.k);
      if (this.show(h.phase + h.gid + h.q.k, `<section class="live is-quick">${this.strip(`<p class="live-of">${h.q.k + 1} of ${h.order.length}</p>`)}<div class="live-q">${showing ? '' : '<div class="bar-time"><i></i></div>'}${root.SqueezeAsk.ask(q, order, { off: true })}${showing ? `<div class="live-why">${q[2] ? `<p>${esc(q[2])}</p>` : ''}</div><div class="live-next"><ol class="mini">${h.ranked.slice(0, 5).map((p, i) => `<li>${P.pip(p.pip)}<b>${esc(p.name)}</b><span>${num(p.score)}</span></li>`).join('')}</ol><button type="button" class="btn is-big" data-do="next" data-main>${h.q.k + 1 >= h.order.length ? 'See who won' : 'Next question'}</button></div>` : '<p class="live-done"></p>'}</div></section>`)) {
        if (showing) { root.SqueezeAsk.mark(this.el, 0, -1); const L = [0, 0, 0, 0]; h.list.forEach(p => { if (p.done === h.q.k) L[p.pick]++; }); $$('.q-opt', this.el).forEach(b => { b.querySelector('em')?.remove(); b.insertAdjacentHTML('beforeend', `<em>${L[+b.dataset.c]}</em>`); }); sound('yes'); }
        else { const b = $('.bar-time i', this.el); b.style.animationDuration = h.o.secs + 's'; b.style.animationDelay = `${(h.end - Date.now()) / 1000 - h.o.secs}s`; }
      }
      const d = $('.live-done', this.el); if (d) d.textContent = `${done} of ${here.length} answered`;
    }
    // the host is playing too: their own question, with a thin strip of controls
    drawPlaying() {
      const h = this.h; if (this.show('me' + h.gid, `<section class="live is-me"><header class="live-top"><p class="live-code"><small>Join with</small> <b>${this.code}</b></p><button type="button" class="btn is-quiet" data-do="next" hidden>Next question</button><button type="button" class="link" data-do="pause">Pause</button><button type="button" class="link" data-do="finish">End game</button></header></section>`)) $('.live', this.el).append(this.pane);
      const b = $('[data-do=next]', this.el); b.hidden = h.phase !== 'show';
    }
    /** Sticky Fingers: who got away with the most, and who caught the most */
    crooks(list) { const a = [...list].sort((x, y) => (y.stole || 0) - (x.stole || 0))[0], b = [...list].sort((x, y) => (y.caught || 0) - (x.caught || 0))[0], l = [a?.stole && `${esc(a.name)} got away with the most, ${num(a.stole)} jars`, b?.caught && `${esc(b.name)} caught ${b.caught === 1 ? 'a thief' : `${b.caught} thieves`}`].filter(Boolean); return l.length ? `<p>${l.join('. ')}.</p>` : ''; }
    drawEnd() {
      const h = this.h, list = h.ranked, m = G.MODES[h.o.mode], boss = h.o.mode === 'boss', team = h.o.mode === 'team', hard = h.hard(6), pod = team ? h.bowls.slice(0, 3).map(T => ({ name: 'The ' + T.n, pip: T.pip, score: T.score })) : list.slice(0, 3), me = list.find(p => p.id === this.pid), draw = (team || this.board) && pod[1] && pod[1].score === pod[0].score;
      if (!this.show('end' + h.gid, `<section class="end"><header><h1>${boss ? (h.won ? 'You beat the Blender!' : 'The Blender got away') : draw ? 'It’s a draw!' : `${esc(pod[0]?.name || 'Nobody')} ${team || this.board ? 'win' : 'wins'}!`}</h1>${boss ? `<p>${h.won ? 'Everyone wins this one.' : `It had ${Math.ceil(100 * h.boss.hp / h.boss.max)}% left. So close.`}</p>` : h.o.mode === 'climb' && list.some(p => p.topAt) ? `<p>${list.filter(p => p.topAt).length} of ${list.length} made it to the top${list.some(p => p.helped) ? `, and ${esc([...list].sort((a, b) => b.helped - a.helped)[0].name)} pulled up the most friends` : ''}.</p>` : h.o.mode === 'steal' ? this.crooks(list) : ''}</header>
        <div class="pod">${[1, 0, 2].map(i => pod[i] ? `<div class="pod-${i + 1}">${P.pip(pod[i].pip, 'wow')}<b>${esc(pod[i].name)}</b><span>${num(pod[i].score)} ${m.unit}</span><i>${draw && i < 2 ? '=' : i + 1}</i></div>` : '').join('')}</div>
        <div class="row"><button type="button" class="btn is-big" data-do="replay" data-main>Play again</button>${this.board ? '' : '<button type="button" class="btn is-quiet" data-do="another">Another game, same group</button>'}<button type="button" class="link" data-do="results">Copy the results</button><button type="button" class="link" data-do="end">Close the game</button></div></section>
        <div class="report"><section><h2>${hard.length ? 'Go over these' : 'Nobody got one wrong'}</h2>${hard.map(x => { const q = h.o.set.q[x.i]; return `<article><h3>${esc(q[0])}</h3><p class="rep-bar"><i style="transform:scaleX(${x.share})"></i></p><p>${Math.round(100 * x.share)}% right. The answer is <b>${esc(q[1][0])}</b>.${x.wrong ? ` Most picked instead: ${esc(q[1][x.wrong])}.` : ''}</p>${q[2] ? `<p>${esc(q[2])}</p>` : ''}</article>`; }).join('')}</section>
        <section><h2>Everyone</h2><table><thead><tr><th>${this.board ? 'Team' : 'Player'}</th><th>${m.unit === 'ml' ? 'Juice' : m.unit === 'm' ? 'Metres' : team ? 'Fruit' : h.o.mode === 'last' ? 'Score' : m.unit[0].toUpperCase() + m.unit.slice(1)}</th><th>Right</th></tr></thead><tbody>${list.map(p => `<tr><td>${esc(p.name)}</td><td>${num(p.score)}</td><td>${p.right} of ${p.total}</td></tr>`).join('')}</tbody></table></section></div>`)) return;
      sound('win'); tell(boss ? (h.won ? 'You beat the Blender' : 'The Blender got away') : draw ? 'It is a draw' : `${pod[0]?.name || 'Nobody'} ${team ? 'win' : 'wins'}`); if (me && me.total >= 5) root.SqueezePaid([h.o.set.sub, h.o.set.id, h.o.set.t, 0, h.o.set.own ? 1 : 0], me); if (!still()) setTimeout(() => splash($('.pod-1', this.el), '#ffd95a'), 700);
    }

    onClick(e) {
      const b = e.target.closest('button'); if (!b || b.disabled || b.closest('.host-me')) return; const h = this.h, d = b.dataset;
      if (d.kick) { const li = b.closest('li'); if (li.classList.contains('is-sure')) h.kick(d.kick); else { $$('.is-sure', this.el).forEach(x => x.classList.remove('is-sure')); li.classList.add('is-sure'); } }
      else if (d.do === 'start') { h.start(); sound('win'); } else if (d.do === 'next' && h.phase === 'show') h.next(); else if (d.do === 'replay') h.lobby();
      else if (d.do === 'sound') { $('.bar-sound').click(); b.textContent = $('.bar-sound').textContent; }
      else if (d.do === 'pause') { h.pause(!h.paused); this.draw(); } else if (d.do === 'finish') { if (b.dataset.sure) h.finish(); else { b.dataset.sure = 1; b.textContent = 'Tap again to end it'; setTimeout(() => { delete b.dataset.sure; b.textContent = 'End game'; }, 3000); } }
      else if (d.do === 'another') { this.keep(); root.SqueezeSwap = true; location.hash = '#host'; } else if (d.do === 'end') { this.close(true); location.hash = '#host'; }
      else if (d.do === 'results') this.copyResults(b);
      else if (d.do === 'copy') navigator.clipboard?.writeText(site() + '#' + this.code).then(() => { b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy the link'; }, 1800); }, () => {});
    }
    copyResults(b) { const h = this.h, o = h.o, m = G.MODES[o.mode], t = [`${o.set.t}, ${m.name}, ${new Date().toLocaleDateString('en-GB')}`, ['Player', m.unit, 'Right', 'Answered'].join('\t'), ...h.ranked.map(p => [p.name, p.score, p.right, p.total].join('\t')), '', 'To go over', ...h.hard(10).map(x => `${o.set.q[x.i][0]}\t${o.set.q[x.i][1][0]}\t${Math.round(100 * x.share)}% right`)].join('\n'); navigator.clipboard?.writeText(t).then(() => { b.textContent = 'Copied. Paste it in a sheet'; setTimeout(() => { b.textContent = 'Copy the results'; }, 2500); }, () => {}); }
  }

  // ---------- the show: the host's game says what happened (`show3`), and a canvas acts it out ----------
  // On the big screen it is the page itself (cups, stand, boss) or flies over the question (quick). Someone playing on this
  // device sees their own shot, and the Blender's end, as a short scene over the page instead: a tap skips it.
  class Acts {
    constructor(h) { this.h = h; }
    get state() { const h = this.h(); return { players: h.ranked, all: h.players.size, boss: h.boss, top: h.top, goal: h.goal, teams: h.tm && h.bowls.map(T => ({ ...T, deck: 0, crew: h.crew(T.i) })), left: h.left, phase: h.phase }; }
    async on(canvas, ready) { const mode = this.h().o.mode; try { const make = await root.SQ.show(mode); await document.fonts?.load?.('40px Anton').catch(() => {}); if (!canvas.isConnected || this.dead) return; ready(); this.st?.close(); this.st = null; const put = st => { if (this.dead) return st.close(); this.st = st; st.set(this.state); }; put(await make(canvas, {}, put)); } catch { /* the plain page stays */ } }
    async fly() { if (this.air || this.airing) return; this.airing = 1; try { const make = await root.SQ.show('quick'); await document.fonts?.load?.('40px Anton').catch(() => {}); if (this.dead) return; const c = document.createElement('canvas'); c.className = 'fly'; c.setAttribute('aria-hidden', 'true'); document.body.append(c); const put = st => { if (this.dead) { st.close(); st.c.remove(); } else this.air = st; }; put(await make(c, { clear: true }, put)); if (this.dead) return; for (const e of this.held || []) this.air.event(e); this.held = 0; } catch { /* no flying today */ } this.airing = 0; }
    async cut(evs) {
      if (this.cutting) { this.cutting.push(...evs); return; } const q = this.cutting = [...evs], mode = this.h().o.mode; try {
        const make = await root.SQ.show(mode); await document.fonts?.load?.('40px Anton').catch(() => {}); if (this.dead) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'cut'; b.setAttribute('aria-label', 'Skip'); b.innerHTML = '<canvas></canvas><span>Tap to skip</span>'; document.body.append(b); let st, quiet = 0; const put = x => { st = x; st.gap = .35; st.set(this.state); }; put(await make(b.firstChild, {}, put)); if (this.dead) { st.close(); b.remove(); return; } const t0 = Date.now();
        const stop = () => { clearInterval(timer); const h = this.h(); if (h.down && h.phase === 'play' && st.scene.end) this.downAt = h.down = Math.min(h.down, Date.now() + 400); b.classList.add('is-out'); this.cutEnd = null; this.cutting = null; setTimeout(() => { st.close(); b.remove(); }, 260); }, timer = setInterval(() => { st.set(this.state); for (const e of q.splice(0)) st.event(e); quiet = st.busy || (this.h().down && this.h().phase === 'play' && !(st.scene.end > (st.scene.endAt || 4.4))) ? 0 : quiet + 1; if (quiet > 3 || Date.now() - t0 > 16000) stop(); }, 100); b.onclick = stop; this.cutEnd = stop; st.set(this.state); for (const e of q.splice(0)) st.event(e);
      } catch { this.cutting = null; }
    }
    /** a few times a second. `me`: the player on this device, if any; `canvas`: the big screen's own */
    read(me, canvas) {
      const h = this.h(), evs = h.show3.splice(0), quick = h.o.mode === 'quick', soon = ms => { if (h.down && h.down > Date.now() + ms) this.downAt = h.down = Date.now() + ms; }; if (still()) { soon(2000); return; } if (quick && (h.phase === 'q' || h.phase === 'show') && !this.air) this.fly(); if (quick) { for (const e of evs) if (e.k === 'fire') { if (this.air) this.air.event(e); else (this.held ||= []).push(e); } return; }
      if (me) { const x = evs.filter(e => e.k === 'fire' && e.id === me); if (h.o.mode === 'team') { if (h.down) soon(2500); x.push(...evs.filter(e => e.k === 'fire' && e.team === h.players.get(me)?.team)); } if (h.o.mode === 'boss' && h.down && h.phase === 'play' && this.downAt !== h.down) { this.downAt = h.down; if (!x.length && !this.cutting) x.push(...evs.filter(e => e.k === 'hit').slice(-1)); this.cut(x); } else if (x.length) this.cut(x); return; }
      if (canvas && this.st) { this.st.set(this.state); for (const e of evs) this.st.event(e); const s = this.st.scene; if (h.down && s.end && s.end > (s.endAt || 4.4)) soon(300); }
    }
    end(all) { this.st?.close(); this.st = null; if (all && this.air) { const a = this.air; this.air = null; setTimeout(() => { a.close(); a.c.remove(); }, 1200); } }
    close() { this.dead = true; this.cutEnd?.(); this.st?.close(); if (this.air) { this.air.close(); this.air.c.remove(); } }
  }

  /** one person, no network. In Mystery Cups, Treetop, Sticky Fingers and Last Pip Standing three practice bots play too, and say so. */
  class Solo {
    constructor(el, opts, onAgain) {
      this.h = new G.Host({ ...opts, names: 'fun' }); this.acts = new Acts(() => this.h); const id = 'me', pip = root.SqueezeOpen().includes(root.SQ.read().pip) ? root.SQ.read().pip : 'orange';
      this.play = new root.SqueezePlay(el, { id, solo: 1, send: m => { this.h.got(JSON.parse(JSON.stringify(m))); this.soon(); }, load: async () => opts.set, onAgain, rival: opts.rival }); if (opts.dare) this.play.dare = opts.dare; this.play.onNext = () => { this.h.next(); this.soon(); }; this.play.onStop = () => { this.h.finish(); this.soon(); };
      this.h.got({ id, ops: [[1, 'join', 'You', pip]] }); if (/^(cups|climb|last|steal)$/.test(opts.mode)) ['lemon', 'mango', 'kiwi'].forEach((x, i) => { this.h.got({ id: 'b' + i, ops: [[1, 'join', 'Bot ' + P.title(P.IDS.includes(x) ? x : P.IDS[i + 1]), P.IDS.includes(x) ? x : P.IDS[i + 1]]] }); const p = this.h.players.get('b' + i); p.bot = 1; p.go = Date.now() + 6000 + i * 2500; });
      this.h.start(); this.feed(); this.timer = setInterval(() => this.tick(), 200);
    }
    soon() { if (!this.q) { this.q = 1; setTimeout(() => { this.q = 0; if (!this.dead) this.feed(); }, 0); } }
    feed() { this.h.dirty = false; this.play.got(JSON.parse(JSON.stringify(this.h.snap()))); }
    tick() {
      const h = this.h, t = Date.now(); h.tick(); this.acts.read('me'); if (h.phase === 'play') for (const p of h.list) if (p.bot && t > p.go) { p.go = t + 7000 + Math.random() * 8000; if (h.o.mode === 'climb') { h.act(p, 'ans', [Math.floor(Math.random() * h.o.set.q.length), Math.random() < .74 ? 0 : 1]); if (p.load >= G.LOAD) h.fire(p, 0); } else if (h.o.mode === 'steal') { h.act(p, 'ans', [Math.floor(Math.random() * h.o.set.q.length), Math.random() < .7 ? 0 : 1]); const o = h.list.filter(x => x !== p && !h.safe(x) && G.loot(p.score, x.score)); if (p.may) { if (o.length && Math.random() < .35) h.act(p, 'grab', [o[Math.floor(Math.random() * o.length)].id]); else h.act(p, 'pick', []); } if (p.load >= G.LOAD) h.fire(p, 0); } else if (Math.random() < .62) { const c = G.cups(false, p.score)[0], o = h.ranked.filter(x => x !== p && x.score > 0); h.act(p, 'cup', [c[0], c[1], o[Math.floor(Math.random() * o.length)]?.id]); } h.dirty = true; }
      if (h.phase === 'q' && h.o.mode === 'last') for (const p of h.list) if (p.bot && p.done !== h.q.k) { if (p.gk !== h.q.k) { p.gk = h.q.k; p.go = h.q.at + 1500 + Math.random() * 5000; } else if (t > p.go) { h.act(p, 'ans', [h.q.i, Math.random() < .72 ? 0 : 1]); h.dirty = true; } } if (h.phase === 'show') for (const p of h.list) if (p.bot && p.load >= G.LOAD) { h.fire(p, 0); h.dirty = true; }
      if (h.dirty) this.feed();
    }
    close() { this.dead = true; clearInterval(this.timer); this.acts.close(); this.play.close(); }
  }
  root.SqueezeHost = { HostView, Solo, Acts, saved, site };
})(window);

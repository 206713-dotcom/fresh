// Fresh Squeeze: the game with no phones and no network (#board). One screen, two to six teams: the class talks, each team holds
// up fingers for its answer, the host shows the answer and taps the teams that got it. The rules are Quick Squeeze's in engine.js
// (`award`), so the shots fly here too. Kept in this tab (`fsq-board`), so a reload carries on.
(function (root) {
  const { esc, $, $$, num, sound, tell } = root.SQ, G = root.SqueezeGame, P = root.Pips, H = root.SqueezeHost, KEEP = 'fsq-board';
  const saved = () => { try { const x = JSON.parse(sessionStorage.getItem(KEEP)); return x && Date.now() - x.at < 3 * 3600e3 ? x : null; } catch { return null; } };
  const drops = n => `<span class="bd-load" role="img" aria-label="${n} of ${G.LOAD} for the next flight">${[0, 1, 2].map(i => `<svg viewBox="0 0 20 26" class="${i < n ? 'is-on' : ''}"><path d="M10 2C15 9 18 13 18 17A8 8 0 0 1 2 17C2 13 5 9 10 2Z"/></svg>`).join('')}</span>`;

  class Board {
    /** set: what to play, or null to carry on with the game kept in this tab */
    constructor(el, set) {
      const old = set ? null : saved(); this.el = el; this.board = 1; this.rows = new Map(); this.key = ''; this.acts = new H.Acts(() => this.h); this.teams = 4; this.got = new Set(old?.got || []); this.open = old?.open || 0;
      this.h = new G.Host(old ? { ...old.save.o } : { mode: 'quick', set, count: 10, secs: 20, mins: 0, names: 'fun', board: 1 }, old?.save); this.count = this.h.o.count;
      this.click = e => this.onClick(e); el.addEventListener('click', this.click); this.keys = e => { if (e.key === 'Enter' && !e.target.closest('button, a, input')) $('[data-main]', el)?.click(); }; addEventListener('keydown', this.keys);
      this.timer = setInterval(() => this.acts.read(null, null), 120); this.vis = () => { if (!document.hidden) this.wake(); }; document.addEventListener('visibilitychange', this.vis); this.wake(); this.draw();
    }
    async wake() { try { this.lock = await navigator.wakeLock?.request('screen'); } catch { /* not allowed here */ } }
    keep() { try { sessionStorage.setItem(KEEP, JSON.stringify({ at: Date.now(), got: [...this.got], open: this.open, save: this.h.save() })); } catch { /* full */ } }
    close() { this.dead = true; clearInterval(this.timer); this.acts.close(); this.el.removeEventListener('click', this.click); removeEventListener('keydown', this.keys); document.removeEventListener('visibilitychange', this.vis); this.lock?.release?.().catch?.(() => {}); }
    show(key, html) { return H.HostView.prototype.show.call(this, key, html); }

    draw() { const ph = this.h.phase; document.body.classList.toggle('sq-on', ph !== 'end' && ph !== 'lobby'); if (ph === 'lobby') this.drawSetup(); else if (ph === 'end') { H.HostView.prototype.drawEnd.call(this); sessionStorage.removeItem(KEEP); return; } else this.drawQ(); this.keep(); }
    drawSetup() {
      const n = this.h.o.set.q.length, counts = [5, 10, 15, 20].filter(x => x < n), pick = (name, list, v, f = x => x) => `<fieldset><legend>${name}</legend>${list.map(x => `<label><input type="radio" name="${name}" value="${x}"${x === v ? ' checked' : ''}><span>${f(x)}</span></label>`).join('')}</fieldset>`; if (!counts.includes(this.count)) this.count = n;
      if (this.show('setup', `<div class="page bd-set"><p class="trail"><a href="#set/${esc(this.h.o.set.sub)}/${esc(this.h.o.set.own ? this.h.o.set.id.split('-')[0] : this.h.o.set.id)}">Back to the set</a></p><header class="head"><h1>One screen, no phones</h1><p><b>${esc(this.h.o.set.t)}</b>. Works on any Wi-Fi, or with none.</p></header>
        <ol class="bd-how"><li>${P.pip('strawberry')}<p>Split into teams and read the question on this screen together.</p></li><li><svg viewBox="0 0 120 120" aria-hidden="true"><path d="M38 112V74L26 56a8 8 0 0 1 13-9l10 13V18a8.500 8.500 0 0 1 17 0v34l4-38a8.500 8.500 0 0 1 17 2l-4 40 6 4a16 16 0 0 1 7 16c-2 16-8 24-12 36Z" fill="#ffd9b0" stroke="#2a1633" stroke-width="5" stroke-linejoin="round"/></svg><p>On three, each team holds up fingers for its answer: 1 for A, 2 for B, 3 for C, 4 for D.</p></li><li>${P.pip('orange', 'wow')}<p>You show the answer and tap the teams that got it. Three right and their Pip takes off.</p></li></ol>
        <div class="opts">${pick('Teams', [2, 3, 4, 5, 6], this.teams)}${pick('Questions', [...counts, n], this.count, x => x === n ? `All ${x}` : x)}</div><ul class="bd-who" aria-label="The teams"></ul><div class="go row"><button type="button" class="btn is-big" data-do="start" data-main>Start</button></div></div>`)) $('.opts', this.el).onchange = e => { this[e.target.name === 'Teams' ? 'teams' : 'count'] = +e.target.value; this.drawSetup(); };
      $('.bd-who', this.el).innerHTML = G.TEAMS.slice(0, this.teams).map(([t, p]) => `<li>${P.pip(p)}<b>${t}</b></li>`).join('');
    }
    start() {
      const h = this.h; h.players.clear(); G.TEAMS.slice(0, this.teams).forEach(([t, p], i) => { h.got({ id: 't' + i, ops: [[1, 'join', t, p]] }); }); h.o.count = this.count; this.got.clear(); this.open = 0; h.start(); sound('win'); this.draw();
    }
    drawQ() {
      const h = this.h, k = h.q.k, q = h.o.set.q[h.q.i], order = G.mix(q[1].length, h.gid + k), last = k + 1 >= h.order.length;
      if (this.show(`bd${h.gid}${k}${this.open ? 'a' : 'q'}`, `<section class="live is-board"><header class="live-top"><h1>${esc(h.o.set.t)}<small>Question ${k + 1} of ${h.order.length}</small></h1><button type="button" class="link" data-do="sound">${root.SQ.read().sound ? 'Sound on' : 'Sound off'}</button><button type="button" class="link" data-do="finish">End game</button></header>
        <ul class="bd-teams" style="--n:${h.players.size}"></ul><div class="live-q">${root.SqueezeAsk.ask(q, order, { off: true })}<div class="live-next">${this.open ? `<p class="live-why2">${esc(q[2] || '')}</p><button type="button" class="btn is-big" data-do="next" data-main>${last ? 'See who won' : 'Next question'}</button>` : '<p class="live-why2">Talk about it. Then, all at once, hold up 1 finger for A, 2 for B, 3 for C or 4 for D.</p><button type="button" class="btn is-big" data-do="open" data-main>Show the answer</button>'}</div></div></section>`)) { if (this.open) { root.SqueezeAsk.mark(this.el, 0, -1); sound('yes'); tell('The answer is ' + q[1][0]); } }
      const l = h.ranked, top = l[0] && l[0].score > (l[1]?.score || 0) ? l[0].score : 0; $('.bd-teams', this.el).innerHTML = h.list.map(p => { const on = this.got.has(p.id); return `<li class="${on ? 'is-on' : ''}"><${this.open ? `button type="button" data-team="${p.id}" aria-pressed="${on}"` : 'div'}>${P.pip(p.pip, on ? 'wow' : '')}<b>${esc(p.name)}</b><span>${num(p.score)}${top && p.score === top ? ' <i>in front</i>' : ''}</span>${drops(p.load || 0)}${this.open ? `<em>${on ? 'Got it!' : 'Tap if right'}</em></button>` : '</div>'}</li>`; }).join('');
    }
    onClick(e) {
      const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, h = this.h;
      if (d.team) { if (this.got.has(d.team)) this.got.delete(d.team); else this.got.add(d.team); sound('pop'); this.drawQ(); this.keep(); $(`[data-team=${d.team}]`, this.el)?.focus({ preventScroll: true }); }
      else if (d.do === 'start') this.start(); else if (d.do === 'open') { this.open = 1; this.got.clear(); this.draw(); }
      else if (d.do === 'next' && this.open) { this.open = 0; h.award([...this.got]); this.got.clear(); this.draw(); }
      else if (d.do === 'sound') { $('.bar-sound').click(); b.textContent = $('.bar-sound').textContent; }
      else if (d.do === 'finish') { if (d.sure) { h.finish(); this.draw(); } else { d.sure = 1; b.textContent = 'Tap again to end it'; setTimeout(() => { delete d.sure; b.textContent = 'End game'; }, 3000); } }
      else if (d.do === 'replay') { h.lobby(); this.draw(); } else if (d.do === 'end') location.hash = '#host'; else if (d.do === 'results') H.HostView.prototype.copyResults.call(this, b);
    }
  }
  root.SqueezeBoard = { Board, saved };
})(window);

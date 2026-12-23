/* EcBiz Business — Ethics, pressure groups and business response (lesson 6.4).
 *
 * One interactive model for section 6.4: pick an ethical issue, set how intense a pressure-group campaign is, and
 * choose how the business responds. Four qualitative meters (reputation/trust, costs, legal risk, customer
 * goodwill) and the read-out update together, showing the trade-off from the lesson: ethical behaviour can improve
 * reputation, attract customers and employees and reduce legal risk, but may increase costs and put the firm at a
 * short-term price disadvantage; ignoring legitimate concerns can escalate reputational damage. All numbers are
 * illustrative scores invented for the model, never real data. Registered through Models.register() so the model
 * is appended to lesson l6-4 and torn down / rebuilt by Models.mount() like every other live model.
 */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  /* Same palette as models.js: picked at draw time because theme-shop.js applies html.dark after this file parses. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', lime: '#cfe2b0', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', lime: '#2f4a3c', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

  /* The five ethical issues from lesson 6.4. E = illustrative exposure if the issue is left unaddressed,
     L = illustrative legal sensitivity, K = illustrative relative cost of putting it right. All 0–1, illustrative. */
  const ISSUES = {
    childlabour: {
      label: 'Child labour', short: 'Child labour', E: 0.95, L: 0.95, K: 0.6,
      desc: 'Child labour is one of the ethical concerns in the lesson. Businesses can set a code of conduct, audit suppliers and source certified materials to check that child labour is not being used.'
    },
    wages: {
      label: 'Fair wages', short: 'Fair wages', E: 0.72, L: 0.7, K: 0.62,
      desc: 'Fair wages are an ethical concern. Businesses can pay fair wages, set a code of conduct and audit suppliers to check the wages being paid.'
    },
    animal: {
      label: 'Animal welfare', short: 'Animal welfare', E: 0.72, L: 0.45, K: 0.5,
      desc: 'Animal welfare is an ethical concern. Businesses can source certified materials, set a code of conduct and audit suppliers.'
    },
    prices: {
      label: 'Fair prices to suppliers', short: 'Fair prices', E: 0.6, L: 0.45, K: 0.55,
      desc: 'Fair prices to suppliers are an ethical concern. A business can set a code of conduct, audit its buying practices or change suppliers.'
    },
    pollution: {
      label: 'Supplier pollution', short: 'Supplier pollution', E: 0.86, L: 0.6, K: 0.68,
      desc: 'Using suppliers that damage the environment is an ethical concern. Businesses can audit suppliers, source certified materials or change suppliers.'
    }
  };
  const ISSUE_ORDER = ['childlabour', 'wages', 'animal', 'prices', 'pollution'];

  /* The seven responses in the spec. r = illustrative protection of reputation/trust, l = protection against
     legal risk, g = customer-goodwill benefit, c = relative cost of the response (scaled by the issue's cost K).
     A negative value for challenge means it can backfire when the concern is legitimate and the campaign grows. */
  const RESPONSES = {
    ignore: {
      label: 'Ignore concerns', short: 'Ignore concerns', r: 0, l: 0, g: 0, c: 0, verdict: 'Reputation exposed',
      text: 'Ignoring legitimate concerns can escalate reputational damage. Campaigns, media coverage and a boycott threat can grow, investors may lose confidence, and legal risk rises.'
    },
    code: {
      label: 'Code of conduct', short: 'Code of conduct', r: 0.45, l: 0.4, g: 0.5, c: 0.35, verdict: 'Standards set',
      text: 'A code of conduct sets out the standards the business and its suppliers must follow. Paying fair wages and sourcing certified materials can support it, but these actions may raise costs and reduce flexibility.'
    },
    audit: {
      label: 'Audit suppliers', short: 'Audit suppliers', r: 0.65, l: 0.65, g: 0.6, c: 0.6, verdict: 'Suppliers checked',
      text: 'Auditing suppliers checks whether they meet the code of conduct. It can protect reputation and reduce legal risk, but audits raise costs and may reduce flexibility.'
    },
    report: {
      label: 'Transparent report', short: 'Transparent report', r: 0.5, l: 0.45, g: 0.65, c: 0.4, verdict: 'Transparent',
      text: 'Publishing transparent reports shows customers and investors what the business is doing about the issue. It can build trust and customer goodwill, but it adds cost.'
    },
    engage: {
      label: 'Engage with pressure group', short: 'Engage with group', r: 0.55, l: 0.45, g: 0.7, c: 0.25, verdict: 'Dialogue opened',
      text: 'Engaging with the pressure group opens a dialogue about its concerns. It can reduce the risk of escalation and reputational damage without the full cost of changing suppliers, but the business still needs to act on what it hears.'
    },
    switch: {
      label: 'Change suppliers', short: 'Change suppliers', r: 0.85, l: 0.85, g: 0.75, c: 0.85, verdict: 'Supplier changed',
      text: 'Changing suppliers removes the supplier at the centre of the concern. It can protect reputation and reduce legal risk, but it raises costs and reduces flexibility, which may mean a short-term price disadvantage.'
    },
    challenge: {
      label: 'Challenge claims', short: 'Challenge claims', r: -0.2, l: -0.1, g: -0.3, c: 0.08, verdict: 'Claims challenged',
      text: 'Challenging claims can defend the business when they are wrong. If the concern is legitimate, disputing it can escalate reputational damage, especially as the campaign grows.'
    }
  };
  const RESP_ORDER = ['ignore', 'code', 'audit', 'report', 'engage', 'switch', 'challenge'];

  /* Illustrative 0–100 meters. P rises with campaign intensity, so pressure amplifies both the harm of ignoring
     and the reputation benefit of being seen to respond. Everything is clamped and rounded. */
  function metrics(S) {
    const it = ISSUES[S.issue], rs = RESPONSES[S.resp], P = 0.25 + 0.75 * (S.camp / 100);
    const rep = 74 - 58 * it.E * P * (1 - rs.r) + 8 * rs.g * P;
    const cost = 12 + 70 * it.K * rs.c + 8 * P * rs.c;
    const legal = 8 + 78 * it.E * it.L * P * (1 - rs.l);
    const good = 70 - 52 * it.E * P * (1 - rs.r * 0.9) + 10 * rs.g * P;
    return { rep: Math.round(cl(rep, 0, 100)), cost: Math.round(cl(cost, 0, 100)), legal: Math.round(cl(legal, 0, 100)), good: Math.round(cl(good, 0, 100)) };
  }

  const wordGood = v => v >= 65 ? 'Strong' : v >= 45 ? 'Fair' : v >= 25 ? 'Weak' : 'Damaged';
  const wordCost = v => v <= 30 ? 'Low' : v <= 50 ? 'Moderate' : v <= 70 ? 'High' : 'Very high';
  const wordRisk = v => v <= 25 ? 'Low' : v <= 45 ? 'Moderate' : v <= 65 ? 'High' : 'Very high';
  const colGood = (C, v) => v >= 60 ? C.g : v >= 40 ? C.gold : C.red;
  const colCost = (C, v) => v <= 35 ? C.g : v <= 58 ? C.gold : C.red;
  const colRisk = (C, v) => v <= 25 ? C.g : v <= 48 ? C.gold : C.red;

  function tacticsText(pct) {
    if (pct < 34) return 'At this low level the group is mainly raising awareness through campaigns and media coverage.';
    if (pct < 67) return 'At this level, media coverage and the threat of a boycott are putting pressure on the business; investor confidence may be affected.';
    return 'At this high level, sustained media coverage and a boycott call can change buying behaviour, while lobbying and legal action raise the risk of regulation.';
  }

  function tradeoffText(m, resp) {
    if (resp === 'ignore') return 'Costs stay low, but reputation, customer goodwill and legal risk all get worse as the campaign grows.';
    if (resp === 'challenge') return 'Challenging claims avoids the cost of changing suppliers, but if the concern is legitimate it can add to reputational damage rather than protect trust.';
    if (m.cost >= 45) return 'Higher costs may mean higher prices than less ethical rivals — a short-term price disadvantage — but reputation, customer goodwill and lower legal risk can benefit the business.';
    return 'Ethical behaviour can improve reputation, attract customers and employees and reduce legal risk, but it may increase costs and reduce flexibility.';
  }

  function cv(canvas, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600);
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const g = canvas.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { g, w, h };
  }
  function txt(g, s, x, y, col, px, al, wt) {
    g.fillStyle = col; g.font = `${wt || 500} ${Math.max(12, px)}px Jost, system-ui, sans-serif`;
    g.textAlign = al || 'left'; g.textBaseline = 'middle'; g.fillText(s, x, y);
  }
  function rr(g, x, y, w, h, r) { if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }

  window.Models.register('ethics', 'Ethics, pressure groups and business response', function (root) {
    root.className = 'fig';
    const segBtns = (order, map, on) => order.map(v => `<button type="button" data-v="${v}" class="${v === on ? 'is-on' : ''}">${map[v].short}</button>`).join('');
    root.innerHTML = `<div class="fig-head"><h3>Ethics, pressure groups and business response</h3><span class="live-dot">Live</span></div>
      <div class="fig-body">
        <div class="fig-split">
          <canvas role="img" aria-label="Four illustrative meters, scored 0 to 100: reputation and trust, costs, legal risk and customer goodwill. Change the ethical issue, campaign intensity or business response to update them."></canvas>
          <div class="ctl">
            <div class="cf-field"><span class="cf-flab" id="bm-eth-il">Ethical issue</span><div class="seg" role="group" aria-labelledby="bm-eth-il" data-seg="issue">${segBtns(ISSUE_ORDER, ISSUES, 'pollution')}</div></div>
            <label for="bm-eth-camp"><span>Pressure-group campaign intensity <b data-out="camp"></b></span><input id="bm-eth-camp" data-k="camp" type="range" min="0" max="100" step="5" value="75"></label>
            <div class="cf-field"><span class="cf-flab" id="bm-eth-rl">Business response</span><div class="seg" role="group" aria-labelledby="bm-eth-rl" data-seg="resp">${segBtns(RESP_ORDER, RESPONSES, 'ignore')}</div></div>
            <div class="read"></div>
          </div>
        </div>
      </div>
      <p class="fig-note"><b>Illustrative figures:</b> the four meters are qualitative 0–100 scores invented for this model to show the trade-off, not real data. Ethical behaviour can improve reputation, attract customers and employees and reduce legal risk, but may increase costs and put the firm at a short-term price disadvantage; ignoring legitimate concerns can escalate reputational damage.</p>`;

    const body = root.querySelector('.fig-body'), read = root.querySelector('.read'), canvas = root.querySelector('canvas');
    const S = { issue: 'pollution', camp: 75, resp: 'ignore' };
    const { g, w, h } = cv(canvas, 300);
    const out = (k, v) => { const o = body.querySelector(`[data-out="${k}"]`); if (o) o.textContent = v; };

    function draw() {
      const C = dark() ? C_NIGHT : C_DAY, m = metrics(S), small = w < 480;
      g.clearRect(0, 0, w, h);
      txt(g, 'Illustrative figures · index 0–100', 16, 20, C.ink3, small ? 10.5 : 11.5, 'left', 600);
      txt(g, small ? 'longer = more' : 'longer bar = more of that factor', w - 16, 20, C.ink3, small ? 10.5 : 11.5, 'right', 500);
      const rows = [
        ['Reputation / trust', 'Reputation', m.rep, wordGood(m.rep), colGood(C, m.rep)],
        ['Costs', 'Costs', m.cost, wordCost(m.cost), colCost(C, m.cost)],
        ['Legal risk', 'Legal risk', m.legal, wordRisk(m.legal), colRisk(C, m.legal)],
        ['Customer goodwill', 'Goodwill', m.good, wordGood(m.good), colGood(C, m.good)]
      ];
      const top = 40, bottom = 26, rh = (h - top - bottom) / 4, x0 = 16, bw = w - 32, bh = 14;
      rows.forEach(([long, short, val, word, col], i) => {
        const y = top + i * rh;
        txt(g, small ? short : long, x0, y + 14, C.ink2, small ? 12.5 : 13, 'left', 600);
        txt(g, `${word} · ${val}`, w - x0, y + 14, col, small ? 12 : 12.5, 'right', 700);
        const by = y + 30;
        g.save(); g.fillStyle = C.line; g.beginPath(); rr(g, x0, by, bw, bh, bh / 2); g.fill(); g.restore();
        const fw = val > 0 ? Math.max(bh, bw * val / 100) : 0;
        if (fw > 0) { g.save(); g.fillStyle = col; g.globalAlpha = 0.92; g.beginPath(); rr(g, x0, by, fw, bh, Math.min(bh / 2, fw / 2)); g.fill(); g.restore(); }
      });
    }

    function ui() {
      const C = dark() ? C_NIGHT : C_DAY;
      out('camp', S.camp + '%');
      body.querySelectorAll('[data-seg]').forEach(group => {
        const val = S[group.dataset.seg];
        [...group.querySelectorAll('button')].forEach(b => b.classList.toggle('is-on', b.dataset.v === String(val)));
      });
      const it = ISSUES[S.issue], rs = RESPONSES[S.resp], m = metrics(S);
      const col = (S.resp === 'ignore' || (S.resp === 'challenge' && m.rep < 50)) ? C.red : S.resp === 'challenge' ? C.gold : C.g;
      const practice = S.issue === 'pollution' && S.camp >= 50
        ? '<span style="font-size:13.5px"><b>Lesson practice link:</b> an environmental group’s video of plastic waste from a sportswear brand’s supplier entering a river is widely shared, and customers begin posting about boycotting the brand — a media campaign with a boycott threat.</span>'
        : '';
      read.innerHTML = `<span>Illustrative outcome · ${it.label} · campaign intensity ${S.camp}%</span>
        <span class="big" style="color:${col}">${rs.verdict}</span>
        <span><b>Ethical issue — ${it.label}:</b> ${it.desc}</span>
        <span><b>Pressure-group tactics:</b> campaigns, media coverage, boycotts, lobbying and legal action. ${tacticsText(S.camp)}</span>
        <span><b>Response — ${rs.label}:</b> ${rs.text}</span>
        <span><b>Cost vs reputation trade-off:</b> ${tradeoffText(m, S.resp)}</span>${practice}`;
      draw();
    }

    /* Listeners sit on .fig-body, the same data-k / data-seg conventions models.js redraw restores. */
    body.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; ui(); });
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-seg] button'); if (!b) return;
      S[b.parentElement.dataset.seg] = b.dataset.v; ui();
    });
    ui();
  }, ['l6-4']);
})();

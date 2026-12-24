/* EcBiz Business — marketing mix and legal controls (lesson 3.4).
 *
 * A hub-and-spoke of the four Ps around an illustrative segment. Each spoke carries an alignment tick: a green
 * check when the choice reinforces the segment, a grey dash when it is acceptable but loose, and a red ! when it
 * pulls against the segment. The read panel turns the same state into a coherence note or a list of tensions, and
 * a Consumer law switch adds the lesson's effects of legal controls. Registered through Models.register()
 * (models.js), so Models.mount()/clear()/ResizeObserver treat it like every other model. Content is lesson 3.4
 * only; the three segments and their fit ratings are illustrative, not exam facts. */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  /* Same palette as models.js, chosen at draw time so Midnight (html.dark) stays readable. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', lime: '#cfe2b0', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', lime: '#2f4a3c', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };

  /* Only the handful of helpers the shared .fig CSS does not cover; the frame, pills, controls and read-out
     reuse app.css (.fig, .seg, .cf-field, .read, .fig-note). Midnight keeps the verdict and warnings legible. */
  const CSS = `
.read .big.mm-good { color: #23623f; } html.dark .read .big.mm-good { color: #6fc394; }
.read .big.mm-mid { color: #7a5c00; } html.dark .read .big.mm-mid { color: #dcb45c; }
.read .big.mm-bad { color: #a83a2f; } html.dark .read .big.mm-bad { color: #ef8f84; }
.read .mm-bad { color: #a83a2f; } html.dark .read .mm-bad { color: #ef8f84; }
.read .mm-bad b { color: inherit; }
.read .mm-sub { display: block; font-size: 13.5px; line-height: 1.5; padding-top: 9px; border-top: 1px dashed var(--line-2); }
.read .mm-list { margin: 0; padding-left: 18px; font-size: 13.5px; line-height: 1.5; }
.read .mm-list li { margin: 2px 0; }`;
  if (!document.getElementById('bm-marketingMix-css')) {
    const st = document.createElement('style'); st.id = 'bm-marketingMix-css'; st.textContent = CSS; document.head.appendChild(st);
  }

  /* The three segments are illustrative. hub is the two-line label that fits inside the centre circle. */
  const SEGS = {
    value: { name: 'Value-conscious families', hub: ['Value', 'families'], pos: 'value-focused' },
    premium: { name: 'Premium buyers', hub: ['Premium', 'buyers'], pos: 'premium' },
    eco: { name: 'Eco-conscious buyers', hub: ['Eco', 'buyers'], pos: 'eco-conscious' }
  };
  const P = {
    product: { lab: 'Product', opts: { basic: 'Basic', standard: 'Standard', premium: 'Premium', eco: 'Eco' } },
    price: { lab: 'Price', opts: { low: 'Low', mid: 'Mid', high: 'High' } },
    place: { lab: 'Place', opts: { supermarket: 'Supermarket', online: 'Online', specialist: 'Specialist shops' } },
    promotion: { lab: 'Promotion', opts: { mass: 'Mass advertising', social: 'Social media', personal: 'Personal selling', eco: 'Informative eco claims' } }
  };
  /* 2 = reinforces the segment, 1 = acceptable but loose, 0 = pulls against the segment (illustrative ratings). */
  const FIT = {
    value: {
      product: { basic: 2, standard: 2, premium: 0, eco: 1 },
      price: { low: 2, mid: 1, high: 0 },
      place: { supermarket: 2, online: 2, specialist: 0 },
      promotion: { mass: 2, social: 1, personal: 0, eco: 1 }
    },
    premium: {
      product: { basic: 0, standard: 0, premium: 2, eco: 1 },
      price: { low: 0, mid: 1, high: 2 },
      place: { supermarket: 0, online: 1, specialist: 2 },
      promotion: { mass: 0, social: 1, personal: 2, eco: 1 }
    },
    eco: {
      product: { basic: 0, standard: 1, premium: 1, eco: 2 },
      price: { low: 0, mid: 2, high: 1 },
      place: { supermarket: 1, online: 2, specialist: 2 },
      promotion: { mass: 0, social: 2, personal: 1, eco: 2 }
    }
  };
  /* Why each tension pulls the mix apart. Every 0 in FIT has a sentence here. */
  const TENSION = {
    value: {
      product: { premium: 'A premium product adds cost that a low-price, value-conscious segment may not pay for.' },
      price: { high: 'A high price pulls against a value-conscious segment.' },
      place: { specialist: 'Specialist shops add cost and limit reach for value-conscious families.' },
      promotion: { personal: 'Personal selling is costly and does not fit a low-price, high-volume position.' }
    },
    premium: {
      product: { basic: 'A basic product gives premium buyers no reason to pay a high price.', standard: 'A standard product does not support a premium position.' },
      price: { low: 'A low price works against a premium product: buyers may doubt its quality.' },
      place: { supermarket: 'Supermarket shelves rarely support a premium position.' },
      promotion: { mass: 'Mass advertising is a blunt tool for a premium, personal position.' }
    },
    eco: {
      product: { basic: 'A basic product does nothing for an eco-conscious position.' },
      price: { low: 'A low price may make eco-conscious buyers doubt the environmental claims.' },
      promotion: { mass: 'Mass advertising does not reinforce an eco-conscious position; informative eco claims fit better.' }
    }
  };
  /* Phrases that slot into the coherence sentence: "A premium product, a high price, specialist shops and
     personal selling reinforce a premium position." */
  const PHRASE = {
    product: { basic: 'a basic product', standard: 'a standard product', premium: 'a premium product', eco: 'an eco product' },
    price: { low: 'a low price', mid: 'a mid-level price', high: 'a high price' },
    place: { supermarket: 'supermarket shelves', online: 'online sales', specialist: 'specialist shops' },
    promotion: { mass: 'mass advertising', social: 'social media', personal: 'personal selling', eco: 'informative eco claims' }
  };
  const joinList = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  window.Models.register('marketingMix', 'Marketing mix and legal controls', function (root) {
    /* ---------- the frame, the same shape models.js builds for every live model ---------- */
    root.className = 'fig';
    root.innerHTML = `<div class="fig-head"><h3>Marketing mix and legal controls</h3><span class="live-dot">Live</span></div>
      <div class="fig-body"><div class="fig-split"><canvas role="img" aria-label="Marketing mix diagram"></canvas><div class="ctl"></div></div></div>
      <p class="fig-note">A coherent marketing mix aligns product, price, place and promotion with the chosen segment so that each element reinforces the others. The three segments here are illustrative.</p>`;

    const body = root.querySelector('.fig-body'), rail = body.querySelector('.ctl');
    const c = body.querySelector('canvas');
    const S0 = { seg: 'value', product: 'standard', price: 'low', place: 'supermarket', promotion: 'mass', law: 0 };
    const S = Object.assign({}, S0);

    /* A labelled segmented group, the same markup models.js uses for pick(): the name sits on the group. */
    const pick = (label, items, on, key) => `<div class="cf-field"><span class="cf-flab" id="mm-lab-${key}">${label}</span><div class="seg" role="group" aria-labelledby="mm-lab-${key}" data-seg="${key}">${items.map(([v, t]) => `<button type="button" data-v="${v}"${String(v) === String(on) ? ' class="is-on"' : ''}>${t}</button>`).join('')}</div></div>`;
    rail.innerHTML = [
      pick('Segment (illustrative)', [['value', 'Value-conscious families'], ['premium', 'Premium buyers'], ['eco', 'Eco-conscious buyers']], S0.seg, 'seg'),
      pick('Product', [['basic', 'Basic'], ['standard', 'Standard'], ['premium', 'Premium'], ['eco', 'Eco']], S0.product, 'product'),
      pick('Price', [['low', 'Low'], ['mid', 'Mid'], ['high', 'High']], S0.price, 'price'),
      pick('Place', [['supermarket', 'Supermarket'], ['online', 'Online'], ['specialist', 'Specialist shops']], S0.place, 'place'),
      pick('Promotion', [['mass', 'Mass advertising'], ['social', 'Social media'], ['personal', 'Personal selling'], ['eco', 'Informative eco claims']], S0.promotion, 'promotion'),
      pick('Consumer law', [[0, 'Off'], [1, 'On']], S0.law, 'law')
    ].join('') + '<div class="read"></div>';
    const read = rail.querySelector('.read');

    /* ---------- the canvas: hub-and-spoke, drawn synchronously from S on every change ---------- */
    function draw() {
      const C = dark() ? C_NIGHT : C_DAY;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.max(280, c.clientWidth || c.parentElement.clientWidth || 600);
      const twoCol = (body.clientWidth || 0) > 700;
      const h = twoCol ? Math.max(380, Math.min(560, rail.offsetHeight - 24)) : 360;
      c.style.height = h + 'px'; c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      const g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
      const TAU = Math.PI * 2, fit = FIT[S.seg], seg = SEGS[S.seg], narrow = w < 500;

      const txt = (s, x, y, col, px, al, wt) => { g.fillStyle = col; g.font = `${wt || 500} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; g.textAlign = al || 'left'; g.textBaseline = 'middle'; g.fillText(s, x, y); };
      const wrap = (s, maxW, px, wt) => {
        g.font = `${wt} ${Math.max(12, px)}px Jost, system-ui, sans-serif`;
        const out = []; let cur = '';
        String(s).split(' ').forEach(wd => { const t = cur ? cur + ' ' + wd : wd; if (cur && g.measureText(t).width > maxW) { out.push(cur); cur = wd; } else cur = t; });
        if (cur) out.push(cur);
        return out;
      };
      /* The alignment tick: green check = reinforces, hollow dash = loose, red ! = pulls apart. */
      const badge = (x, y, r, st) => {
        g.save();
        if (st === 1) {
          g.fillStyle = C.surface; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
          g.strokeStyle = C.ink3; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r - 0.75, 0, TAU); g.stroke();
          g.lineWidth = Math.max(1.6, r * 0.2); g.lineCap = 'round'; g.beginPath(); g.moveTo(x - r * 0.36, y); g.lineTo(x + r * 0.36, y); g.stroke();
        } else {
          g.fillStyle = st === 2 ? C.g : C.red; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
          g.strokeStyle = C.on; g.fillStyle = C.on; g.lineWidth = Math.max(1.8, r * 0.26); g.lineCap = 'round'; g.lineJoin = 'round';
          if (st === 2) {
            g.beginPath(); g.moveTo(x - r * 0.42, y + r * 0.02); g.lineTo(x - r * 0.1, y + r * 0.34); g.lineTo(x + r * 0.44, y - r * 0.32); g.stroke();
          } else {
            g.beginPath(); g.moveTo(x, y - r * 0.46); g.lineTo(x, y + r * 0.1); g.stroke();
            g.beginPath(); g.arc(x, y + r * 0.44, Math.max(1.2, r * 0.15), 0, TAU); g.fill();
          }
        }
        g.restore();
      };

      /* Legend strip across the top. */
      const legendH = 26, legendY = 14;
      g.font = '500 12px Jost, system-ui, sans-serif';
      const parts = [[2, 'reinforces'], [1, 'neutral'], [0, 'pulls apart']].map(([st, lab]) => ({ st, lab, w: 13 + 5 + g.measureText(lab).width }));
      const total = parts.reduce((a, p) => a + p.w, 0) + 14 * (parts.length - 1);
      let lx = (w - total) / 2;
      parts.forEach(p => { badge(lx + 6.5, legendY, 6.5, p.st); txt(p.lab, lx + 18, legendY, C.ink2, 10.5, 'left', 500); lx += p.w + 14; });

      /* Four corner cards: Product top-left, Price top-right, Place bottom-right, Promotion bottom-left. */
      const padX = narrow ? 8 : 16, padY = narrow ? 8 : 12;
      const nw = Math.min(Math.floor(w * (narrow ? 0.44 : 0.36)), 200);
      const valPx = narrow ? 12.5 : 14, labPx = narrow ? 8.5 : 9.5;
      const items = [['product', 'tl'], ['price', 'tr'], ['place', 'br'], ['promotion', 'bl']].map(([k, corner]) => {
        const st = fit[k][S[k]], lines = wrap(P[k].opts[S[k]], nw - 16, valPx, 600);
        return { k, corner, st, lines, ch: 28 + lines.length * (valPx + 3) };
      });
      const maxCh = Math.max.apply(null, items.map(i => i.ch));
      const topY = legendH + padY, botY = h - padY;
      items.forEach(it => {
        it.x = it.corner === 'tl' || it.corner === 'bl' ? padX + nw / 2 : w - padX - nw / 2;
        it.y = it.corner === 'tl' || it.corner === 'tr' ? topY + it.ch / 2 : botY - it.ch / 2;
      });
      const cx = w / 2, topEdge = topY + maxCh, botEdge = botY - maxCh, cy = (topEdge + botEdge) / 2;
      const rHub = Math.max(36, Math.min(narrow ? 50 : 60, (botEdge - topEdge) * 0.28, w * 0.14));

      /* Spokes from the hub to each card's nearest edge, with the tick at the midpoint of the visible run. */
      items.forEach(it => {
        const dx = it.x - cx, dy = it.y - cy, dist = Math.hypot(dx, dy) || 1;
        const tEdge = Math.min((nw / 2) / Math.abs(dx || 1e-6), (it.ch / 2) / Math.abs(dy || 1e-6));
        const ex = it.x - dx * tEdge, ey = it.y - dy * tEdge;
        g.save();
        if (it.st === 2) { g.strokeStyle = C.g; g.lineWidth = narrow ? 3 : 3.6; }
        else if (it.st === 1) { g.strokeStyle = C.ink3; g.lineWidth = 2; g.setLineDash([5, 5]); }
        else { g.strokeStyle = C.red; g.lineWidth = narrow ? 3 : 3.6; g.setLineDash([8, 5]); }
        g.lineCap = 'round';
        g.beginPath(); g.moveTo(cx, cy); g.lineTo(ex, ey); g.stroke();
        g.restore();
        const hx = cx + dx / dist * rHub, hy = cy + dy / dist * rHub;
        badge((hx + ex) / 2, (hy + ey) / 2, narrow ? 9.5 : 11, it.st);
      });

      /* The hub: the chosen segment. */
      g.save(); g.strokeStyle = C.surface; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, rHub + 3, 0, TAU); g.stroke(); g.restore();
      g.fillStyle = C.g; g.beginPath(); g.arc(cx, cy, rHub, 0, TAU); g.fill();
      const hubPx = rHub >= 50 ? 15 : 13, hubLab = rHub >= 50 ? 9 : 8.5;
      txt('SEGMENT', cx, cy - rHub * 0.4, C.on, hubLab, 'center', 700);
      txt(seg.hub[0], cx, cy - 1, C.on, hubPx, 'center', 700);
      txt(seg.hub[1], cx, cy + hubPx + 1, C.on, hubPx, 'center', 700);

      /* The cards: element name in small caps, chosen option below (wrapped to two lines when narrow). */
      items.forEach(it => {
        const x0 = it.x - nw / 2, y0 = it.y - it.ch / 2;
        g.save();
        g.beginPath(); if (g.roundRect) g.roundRect(x0, y0, nw, it.ch, 10); else g.rect(x0, y0, nw, it.ch);
        g.fillStyle = C.surface; g.fill();
        if (it.st !== 1) { g.save(); g.clip(); g.globalAlpha = 0.1; g.fillStyle = it.st === 2 ? C.g : C.red; g.fillRect(x0, y0, nw, it.ch); g.restore(); }
        g.strokeStyle = it.st === 2 ? C.g : it.st === 0 ? C.red : C.ink3;
        g.lineWidth = it.st === 1 ? 1.2 : 1.8;
        if (it.st === 1) g.setLineDash([4, 4]);
        g.stroke();
        g.restore();
        txt(P[it.k].lab.toUpperCase(), it.x, y0 + 13, it.st === 2 ? C.g : it.st === 0 ? C.red : C.ink3, labPx, 'center', 700);
        it.lines.forEach((ln, i) => txt(ln, it.x, y0 + 26 + i * (valPx + 3), C.ink, valPx, 'center', 600));
      });
    }

    /* ---------- ui(): every readout, pill and the canvas come from S ---------- */
    function ui() {
      body.querySelectorAll('[data-seg]').forEach(grp => {
        const val = S[grp.dataset.seg];
        [...grp.querySelectorAll('button')].forEach(b => b.classList.toggle('is-on', String(b.dataset.v) === String(val)));
      });
      const seg = SEGS[S.seg], fit = FIT[S.seg], els = ['product', 'price', 'place', 'promotion'];
      const posP = (seg.pos === 'eco-conscious' ? 'an ' : 'a ') + seg.pos + ' position';
      const al = [], neut = [], tens = [];
      els.forEach(k => { const st = fit[k][S[k]]; (st === 2 ? al : st === 1 ? neut : tens).push(k); });

      let verdict, vcls, note, warn = '';
      if (!tens.length && !neut.length) {
        verdict = 'Coherent mix'; vcls = 'mm-good';
        note = cap(joinList(al.map(k => PHRASE[k][S[k]]))) + (al.length === 1 ? ' reinforces ' : ' reinforce ') + posP + '.';
      } else if (!tens.length) {
        verdict = 'Mostly coherent'; vcls = 'mm-mid';
        note = al.length
          ? cap(joinList(al.map(k => PHRASE[k][S[k]]))) + (al.length === 1 ? ' reinforces ' : ' reinforce ') + posP + ', but ' + joinList(neut.map(k => P[k].lab + ' (' + P[k].opts[S[k]] + ')')) + (neut.length === 1 ? ' sits' : ' sit') + ' loosely with it.'
          : 'All four elements are acceptable, but none strongly reinforces ' + posP + '.';
      } else {
        verdict = tens.length === 1 ? 'Mixed signals' : 'Pulling apart'; vcls = 'mm-bad';
        note = tens.length === 1
          ? 'One element pulls against the segment. Adjust it so that every element reinforces ' + posP + '.'
          : 'Several elements pull against the segment. Bring them back in line so that each one reinforces ' + posP + '.';
        warn = '<ul class="mm-list mm-bad">' + tens.map(k => '<li><b>' + P[k].lab + ':</b> ' + ((TENSION[S.seg][k] && TENSION[S.seg][k][S[k]]) || '') + '</li>').join('') + '</ul>';
      }

      const lawOn = !!S.law;
      const law = lawOn
        ? `<span class="mm-sub"><b>Consumer law: on.</b> Consumer law protects customers from misleading promotion and faulty goods: businesses must keep claims accurate, handle complaints and meet safety and returns rules.</span>
           <ul class="mm-list"><li>Legal controls can <b>raise costs</b> and <b>slow campaigns</b>.</li><li>Clear rules <b>build trust</b> and <b>protect reputable businesses</b> from unfair competitors.</li></ul>`
        : `<span class="mm-sub"><b>Consumer law: off.</b> Switch it on to see the effects of legal controls on costs, campaigns, complaints and trust.</span>`;
      const entry = `<span class="mm-sub"><b>Entering a new country</b> can increase sales and spread risk, but brings four barriers:</span>
        <ul class="mm-list"><li>Cultural differences</li><li>Legal requirements</li><li>Tariffs</li><li>Unfamiliar competition</li></ul>`;

      read.innerHTML = `<span><b>Segment:</b> ${seg.name} (illustrative)</span>
        <span class="big ${vcls}">${verdict}</span>
        <span>${note}</span>${warn}${law}${entry}`;

      c.setAttribute('aria-label', `Marketing mix for ${seg.name} (illustrative): product ${P.product.opts[S.product]}, price ${P.price.opts[S.price]}, place ${P.place.opts[S.place]}, promotion ${P.promotion.opts[S.promotion]}. ${verdict}. Consumer law ${lawOn ? 'on' : 'off'}.`);
      draw();
    }

    /* ---------- controls: the same data-seg conventions models.js redraw restores ---------- */
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-seg] button'); if (!b) return;
      const grp = b.parentElement;
      S[grp.dataset.seg] = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v;
      ui();
    });

    ui();
  }, ['l3-4']);
})();

/* EcBiz Business — comparing business organisations (lesson 1.3).
 *
 * Seven ownership forms from lesson 1.3. Pick a form and the canvas draws who owns and controls it, how
 * capital is raised and who carries the risk; a second pick compares two forms side by side on liability,
 * capital and control. Lesson 1.3 (concepts, exam tip and practice) supplies the core facts; for franchise,
 * joint venture and social enterprise, where liability depends on the legal structure, the model explains
 * that dependence explicitly. Where the lesson does not state a point (e.g. a social enterprise's control),
 * the model says so on screen.
 * Self-contained: registers through Models.register() (models.js), so Models.clear() tears it down and
 * Models.mount() redraws it on resize while the click handler replays the selected seg buttons.
 */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  /* Palette copied from models.js: Midnight (html.dark) paints on a dark canvas, so the inks are light there.
     Picked at draw time, not at script load, because theme-shop.js applies html.dark after this file is parsed. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', lime: '#cfe2b0', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', lime: '#2f4a3c', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };
  let C = dark() ? C_NIGHT : C_DAY;

  /* Only the side-by-side comparison grid needs a rule of its own; the frame, pills, read-out and note reuse
     app.css (.fig, .fig-head, .seg, .read, .fig-note). The tokens flip with the theme, so Midnight is readable. */
  const CSS = `
.bm-cmp { display: grid; grid-template-columns: minmax(0, .78fr) minmax(0, 1fr) minmax(0, 1fr); gap: 6px 10px; font-size: 13px; line-height: 1.4; color: var(--ink-2); align-items: start; }
.bm-cmp > span { min-width: 0; overflow-wrap: anywhere; }
.bm-cmp .h { font-weight: 600; font-size: 13.5px; color: var(--ink); }
.bm-cmp .r { font-weight: 600; color: var(--ink); }
.bm-cmp .n { color: var(--ink-3, var(--ink-2)); }
html.dark .bm-cmp { color: var(--ink-2); }
html.dark .bm-cmp .h, html.dark .bm-cmp .r { color: var(--ink); }
html.dark .bm-cmp .n { color: var(--ink-3, var(--ink-2)); }
@media (max-width: 480px) { .bm-cmp { grid-template-columns: minmax(0, .7fr) minmax(0, 1fr) minmax(0, 1fr); gap: 5px 8px; font-size: 12px; } .bm-cmp .h { font-size: 12.5px; } }`;
  if (!document.getElementById('bm-businessForms-css')) {
    const st = document.createElement('style'); st.id = 'bm-businessForms-css'; st.textContent = CSS; document.head.appendChild(st);
  }

  const NS = 'Not stated in this lesson';
  const ORDER = ['sole', 'part', 'ltd', 'plc', 'fran', 'jv', 'social'];

  /* Each record: name (full), short (pill and comparison header), owns / liability / capital / control / adv /
     watch (read panel), liabKind + liabCanvas (diagram strip), cmpLiab / cmpCap / cmpCtrl (comparison cells),
     foot (caption under the diagram). Wording follows lesson 1.3 concepts, notes and practice. */
  const FORMS = {
    sole: {
      name: 'Sole trader', short: 'Sole trader',
      owns: 'One owner.',
      liability: 'Unlimited liability: the owner’s personal assets are at risk.',
      capital: 'Limited capital.',
      control: 'The owner owns and controls the business.',
      adv: 'Keeps all profit and decision-making power.',
      watch: 'Limited capital and unlimited risk.',
      liabKind: 'unlimited', liabCanvas: 'Unlimited liability — personal assets are at risk',
      cmpLiab: 'Unlimited liability', cmpCap: 'Limited capital', cmpCtrl: 'Owner owns and controls it',
      foot: 'Keeps all profit and decision-making power.'
    },
    part: {
      name: 'Partnership', short: 'Partnership',
      owns: 'The partners.',
      liability: 'Partners may still face unlimited liability.',
      capital: 'Brings extra capital (and skills) from the partners.',
      control: 'Shared by the partners, who usually share profit.',
      adv: 'Brings extra capital and skills.',
      watch: 'Partners usually share profit and may still face unlimited liability.',
      liabKind: 'unlimited', liabCanvas: 'Partners may still face unlimited liability',
      cmpLiab: 'May still be unlimited', cmpCap: 'Extra capital from partners', cmpCtrl: 'Shared by the partners',
      foot: 'Partners usually share profit.'
    },
    ltd: {
      name: 'Private limited company (Ltd)', short: 'Ltd',
      owns: 'Private shareholders.',
      liability: 'Limited liability; the company has a separate legal identity.',
      capital: 'Shares are sold privately.',
      control: 'Shareholders own it; shares are sold privately, not to the public.',
      adv: 'Limited liability and a separate legal identity; shares can be sold privately, for example to family investors.',
      watch: 'Shares are sold privately, so it cannot raise capital from the public as a Plc can.',
      liabKind: 'limited', liabCanvas: 'Limited liability · separate legal identity',
      cmpLiab: 'Limited liability', cmpCap: 'Private share sales', cmpCtrl: 'Private shareholders',
      foot: 'Shares are sold privately.'
    },
    plc: {
      name: 'Public limited company (Plc)', short: 'Plc',
      owns: 'Public shareholders.',
      liability: 'Limited liability; the company has a separate legal identity.',
      capital: 'Can sell shares to the public and raise more capital.',
      control: 'The original owners may lose control.',
      adv: 'Can raise more capital by selling shares to the public.',
      watch: 'Must disclose more information, and the original owners may lose control.',
      liabKind: 'limited', liabCanvas: 'Limited liability · separate legal identity',
      cmpLiab: 'Limited liability', cmpCap: 'Shares sold to the public', cmpCtrl: 'Owners may lose control',
      foot: 'Must disclose more information; original owners may lose control.'
    },
    fran: {
      name: 'Franchise', short: 'Franchise',
      owns: 'The franchisor owns the brand and operating system; the franchisee runs an outlet using them.',
      liability: 'Depends on the legal structure: a franchisee operating through a limited company usually has limited liability, but still carries the business risk, contractual obligations and franchise fee commitments (personal guarantees can remove that protection).',
      capital: 'The franchisee pays fees; the franchisor expands with less capital.',
      control: 'The franchisee follows the franchisor’s rules, which reduces independence.',
      adv: 'The franchisee gets an established brand, a proven operating model and support.',
      watch: 'Reduces the franchisee’s independence and can be expensive; the franchisor must protect its reputation.',
      liabKind: 'depends', liabCanvas: 'Limited if via a limited company; contract & fee obligations remain',
      cmpLiab: 'Usually limited if via a limited company; contract & fee risk remains', cmpCap: 'Fees; franchisor expands with less capital', cmpCtrl: 'Franchisee follows rules',
      foot: 'Franchisee pays fees and follows rules; franchisor expands with less capital.'
    },
    jv: {
      name: 'Joint venture', short: 'Joint venture',
      owns: 'Separate businesses sharing a specific project.',
      liability: 'Depends on the structure: if the venture is a separate limited company, liability is usually limited to the amount invested; if unincorporated, the partners can face joint and several (unlimited) liability.',
      capital: 'Spreads cost and risk between the separate businesses.',
      control: 'The project is shared; the businesses remain separate.',
      adv: 'Spreads cost and risk while each business stays separate.',
      watch: 'It is not a merger: the businesses remain separate while sharing a specific project.',
      liabKind: 'depends', liabCanvas: 'Limited if a separate company; joint & several if unincorporated',
      cmpLiab: 'Limited to investment if incorporated; joint & several if not', cmpCap: 'Spreads cost and risk', cmpCtrl: 'Shared project; businesses stay separate',
      foot: 'Shared project — the businesses remain separate (not a merger).'
    },
    social: {
      name: 'Social enterprise', short: 'Social enterprise',
      owns: 'An organisation that trades to meet a social aim.',
      liability: 'Depends on its legal form: most are companies limited by guarantee or by shares, so members’ liability is usually limited to their guarantee or share investment.',
      capital: 'Trading covers its costs.',
      control: 'The lesson defines it by purpose: it trades to meet a social aim while covering its costs.',
      adv: 'Meets a social aim while covering its costs through trading.',
      watch: 'It must cover its costs from trading while meeting its social aim.',
      liabKind: 'depends', liabCanvas: 'Usually limited — depends on legal form (guarantee or shares)',
      cmpLiab: 'Usually limited (depends on legal form)', cmpCap: 'Trading covers its costs', cmpCtrl: NS,
      foot: 'Trades to meet a social aim while covering its costs.'
    }
  };

  /* ---------- canvas helpers (same dpr sizing as models.js cv) ---------- */
  function cv(canvas, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600);
    canvas.style.height = h + 'px'; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { g, w, h };
  }
  function rr(g, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    g.beginPath();
    if (g.roundRect) { g.roundRect(x, y, w, h, r); return; }
    g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  function wrap(g, s, maxW) {
    const words = String(s).split(' '), lines = []; let cur = '';
    words.forEach(wd => {
      const t = cur ? cur + ' ' + wd : wd;
      if (cur && g.measureText(t).width > maxW) { lines.push(cur); cur = wd; } else cur = t;
    });
    if (cur) lines.push(cur);
    return lines;
  }
  function node(g, x, y, w, h, title, sub, col) {
    g.save();
    rr(g, x, y, w, h, 10);
    g.fillStyle = col; g.globalAlpha = 0.11; g.fill();
    g.globalAlpha = 1; g.strokeStyle = col; g.lineWidth = 1.6; g.stroke();
    g.restore();
    g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 13px Jost, system-ui, sans-serif';
    const tl = wrap(g, title, w - 12);
    g.font = '500 12px Jost, system-ui, sans-serif';
    const sl = sub ? wrap(g, sub, w - 14) : [];
    const lh1 = 15, lh2 = 13, tot = tl.length * lh1 + (sl.length ? 3 + sl.length * lh2 : 0);
    let cy = y + h / 2 - tot / 2;
    g.font = '700 13px Jost, system-ui, sans-serif'; g.fillStyle = col;
    tl.forEach(l => { g.fillText(l, x + w / 2, cy + lh1 / 2); cy += lh1; });
    if (sl.length) {
      cy += 3; g.font = '500 12px Jost, system-ui, sans-serif'; g.fillStyle = C.ink2;
      sl.forEach(l => { g.fillText(l, x + w / 2, cy + lh2 / 2); cy += lh2; });
    }
    g.restore();
  }
  function arrow(g, x1, y1, x2, y2, col) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    g.save(); g.strokeStyle = col; g.lineWidth = 2; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    g.fillStyle = col; g.beginPath(); g.moveTo(x2, y2);
    g.lineTo(x2 - 8 * Math.cos(a - 0.42), y2 - 8 * Math.sin(a - 0.42));
    g.lineTo(x2 - 8 * Math.cos(a + 0.42), y2 - 8 * Math.sin(a + 0.42));
    g.closePath(); g.fill(); g.restore();
  }
  function alabel(g, s, x, y, maxW, col) {
    g.save(); g.font = '600 12px Jost, system-ui, sans-serif';
    const ls = wrap(g, s, Math.max(40, maxW));
    g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle';
    ls.forEach((l, i) => g.fillText(l, x, y - (ls.length - 1 - i) * 12));
    g.restore();
  }
  function strip(g, w, y, kind, text) {
    const x = 14, ww = w - 28, hh = 54;
    const col = kind === 'unlimited' ? C.red : kind === 'limited' ? C.g : C.ink3;
    g.save(); rr(g, x, y, ww, hh, 10); g.fillStyle = col; g.globalAlpha = 0.12; g.fill(); g.globalAlpha = 1; g.strokeStyle = col; g.lineWidth = 1.4; g.stroke(); g.restore();
    g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 12px Jost, system-ui, sans-serif'; g.fillStyle = col; g.fillText('LIABILITY', x + ww / 2, y + 13);
    g.font = '600 12px Jost, system-ui, sans-serif';
    const ls = wrap(g, text, ww - 20);
    g.fillStyle = kind === 'none' || kind === 'depends' ? C.ink2 : col;
    ls.forEach((l, i) => g.fillText(l, x + ww / 2, y + 34 + (i - (ls.length - 1) / 2) * 14));
    g.restore();
  }
  function footer(g, w, top, text) {
    g.save(); g.font = '500 12px Jost, system-ui, sans-serif';
    const ls = wrap(g, text, w - 36);
    g.fillStyle = C.ink2; g.textAlign = 'center'; g.textBaseline = 'middle';
    ls.slice(0, 3).forEach((l, i) => g.fillText(l, w / 2, top + 7 + i * 14.5));
    g.restore();
  }

  /* The ownership / liability diagram for one form. Two columns (owners on the left, the business on the right)
     with the liability strip and a one-line key point underneath; everything is sized from w so it stays inside
     the canvas at phone width. */
  function drawForm(g, w, h, key) {
    C = dark() ? C_NIGHT : C_DAY;
    g.clearRect(0, 0, w, h);
    const f = FORMS[key], pad = 14, lw = Math.max(92, Math.min(180, w * 0.36)), rx = w - pad - lw, cy = 108;
    const gap = rx - (pad + lw), mid = pad + lw + gap / 2;
    if (key === 'sole') {
      node(g, pad, cy - 38, lw, 76, 'Owner', 'one owner', C.g);
      node(g, rx, cy - 38, lw, 76, 'Business', '', C.g);
      arrow(g, pad + lw + 3, cy, rx - 3, cy, C.g);
      alabel(g, 'owns & controls', mid, cy - 10, gap - 2, C.ink2);
    } else if (key === 'part') {
      const bh = 66, y1 = cy - bh - 8, y2 = cy + 8;
      node(g, pad, y1, lw, bh, 'Partner 1', 'extra capital & skills', C.g);
      node(g, pad, y2, lw, bh, 'Partner 2', 'extra capital & skills', C.g);
      node(g, rx, cy - 42, lw, 84, 'Business', 'partners share profit', C.g);
      arrow(g, pad + lw + 3, y1 + bh / 2, rx - 3, cy - 20, C.g);
      arrow(g, pad + lw + 3, y2 + bh / 2, rx - 3, cy + 20, C.g);
    } else if (key === 'ltd') {
      node(g, pad, cy - 46, lw, 92, 'Private shareholders', 'shares sold privately', C.blue);
      node(g, rx, cy - 46, lw, 92, 'Ltd', 'separate legal identity', C.blue);
      arrow(g, pad + lw + 3, cy, rx - 3, cy, C.blue);
      alabel(g, 'owns', mid, cy - 10, gap - 2, C.ink2);
    } else if (key === 'plc') {
      node(g, pad, cy - 48, lw, 96, 'Public shareholders', 'shares sold to the public', C.blue);
      node(g, rx, cy - 48, lw, 96, 'Plc', 'separate legal identity', C.blue);
      arrow(g, pad + lw + 3, cy, rx - 3, cy, C.blue);
      alabel(g, 'owns', mid, cy - 10, gap - 2, C.ink2);
    } else if (key === 'fran') {
      const bh = 74, y1 = cy - bh - 9, y2 = cy + 9;
      node(g, pad, y1, lw, bh, 'Franchisor', 'owns brand & rules', C.p);
      node(g, pad, y2, lw, bh, 'Franchisee', 'pays fees & follows rules', C.p);
      node(g, rx, cy - 44, lw, 88, 'Outlet', 'uses the proven model', C.p);
      arrow(g, pad + lw + 3, y1 + bh / 2, rx - 3, cy - 20, C.p);
      arrow(g, pad + lw + 3, y2 + bh / 2, rx - 3, cy + 20, C.p);
    } else if (key === 'jv') {
      const bh = 74, y1 = cy - bh - 9, y2 = cy + 9;
      node(g, pad, y1, lw, bh, 'Business A', 'remains separate', C.lav);
      node(g, pad, y2, lw, bh, 'Business B', 'remains separate', C.lav);
      node(g, rx, cy - 44, lw, 88, 'Shared project', 'shares cost & risk', C.lav);
      arrow(g, pad + lw + 3, y1 + bh / 2, rx - 3, cy - 20, C.lav);
      arrow(g, pad + lw + 3, y2 + bh / 2, rx - 3, cy + 20, C.lav);
    } else {
      node(g, pad, cy - 46, lw, 92, 'Social enterprise', 'trades to cover its costs', C.gold);
      node(g, rx, cy - 46, lw, 92, 'Social aim', 'while covering its costs', C.gold);
      arrow(g, pad + lw + 3, cy, rx - 3, cy, C.gold);
      alabel(g, 'trades for', mid, cy - 10, gap - 2, C.ink2);
    }
    strip(g, w, 212, f.liabKind, f.liabCanvas);
    footer(g, w, 282, f.foot);
  }

  window.Models.register('businessForms', 'Comparing business organisations', function (root) {
    root.className = 'fig';
    const pills = key => ORDER.map(k => `<button type="button" data-v="${k}"${k === (key === 'form' ? 'sole' : 'ltd') ? ' class="is-on"' : ''}>${FORMS[k].short}</button>`).join('');
    root.innerHTML = `<div class="fig-head"><h3>Comparing business organisations</h3><span class="live-dot">Live</span></div>
      <div class="fig-body"><div class="fig-split">
        <canvas role="img" aria-label="Ownership, control, capital and liability diagram for the selected business form"></canvas>
        <div class="ctl">
          <div class="cf-field"><span class="cf-flab" id="bm-bf-form-lab">Form</span><div class="seg" role="group" aria-labelledby="bm-bf-form-lab" data-seg="form">${pills('form')}</div></div>
          <div class="read" data-read="form"></div>
          <div class="cf-field"><span class="cf-flab" id="bm-bf-cmp-lab">Compare with</span><div class="seg" role="group" aria-labelledby="bm-bf-cmp-lab" data-seg="cmp">${pills('cmp')}</div></div>
          <div class="read" data-read="cmp"></div>
        </div>
      </div></div>
      <p class="fig-note">Pick a form to see who owns and controls it, how capital is raised and who carries the risk. Choose a second form to compare liability, capital and control side by side. Recommendation questions need a decision plus justification — weigh capital, control, liability and risk.</p>`;
    const body = root.querySelector('.fig-body'), c = root.querySelector('canvas');
    const readF = body.querySelector('[data-read="form"]'), readC = body.querySelector('[data-read="cmp"]');
    const S = { form: 'sole', cmp: 'ltd' }, H = 336;

    function ui() {
      /* One rule for every group, read from S on every render, so the pills cannot disagree with the panel. */
      body.querySelectorAll('[data-seg]').forEach(group => {
        const val = S[group.dataset.seg];
        [...group.querySelectorAll('button')].forEach(b => b.classList.toggle('is-on', String(b.dataset.v) === String(val)));
      });
      const f = FORMS[S.form], o = FORMS[S.cmp];
      readF.innerHTML = `<span class="big" style="font-size:28px">${f.name}</span>
        <span><b>Ownership:</b> ${f.owns}</span>
        <span><b>Liability:</b> ${f.liability}</span>
        <span><b>Capital:</b> ${f.capital}</span>
        <span><b>Control:</b> ${f.control}</span>
        <span><b>Key advantage:</b> ${f.adv}</span>
        <span><b>Watch out:</b> ${f.watch}</span>`;
      const cell = t => `<span${t === NS ? ' class="n"' : ''}>${t}</span>`;
      readC.innerHTML = S.form === S.cmp
        ? `<span><b>${f.short} is selected on both sides.</b></span><span>Pick a different form under <b>Compare with</b> to see the two side by side.</span>`
        : `<div class="bm-cmp">
            <span></span><span class="h">${f.short}</span><span class="h">${o.short}</span>
            <span class="r">Liability</span>${cell(f.cmpLiab)}${cell(o.cmpLiab)}
            <span class="r">Capital</span>${cell(f.cmpCap)}${cell(o.cmpCap)}
            <span class="r">Control</span>${cell(f.cmpCtrl)}${cell(o.cmpCtrl)}
          </div>`;
      const { g, w } = cv(c, H);
      drawForm(g, w, H, S.form);
    }

    /* The listeners sit on .fig-body, which Models.mount's redraw replaces, so they cannot stack up. Choosing a
       form that is already on the comparison side swaps the two, so the comparison always shows two forms; that
       swap is safe when the redraw replays the selected pills in DOM order (form first, then compare). */
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-seg] button'); if (!b) return;
      const key = b.parentElement.dataset.seg, v = b.dataset.v;
      if (key === 'form') {
        if (v === S.cmp) { const prev = S.form; S.form = v; if (prev !== v) S.cmp = prev; }
        else S.form = v;
      } else if (key === 'cmp') S.cmp = v;
      ui();
    });
    ui();
  }, ['l1-3']);
})();

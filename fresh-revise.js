/* Fresh — Revise: well-known study methods and calm study games for one topic, shared by Elements (mathematics) and
   Twistor (physics). Everything stays in this browser.
     Study methods   Feynman technique (explain it simply, find the gaps), Blurting (write all you remember, then check),
                     Flashcards (spaced repetition), Focus timer (the Pomodoro technique).
     Practice games  Match (pair each item with its partner), Write (read the meaning, type the word),
                     Order (put the steps of a worked solution in order).
   FreshRevise.mount(host, d) shows the choice of methods and returns { destroy() }. d:
     id, store     the topic's id, and the site's own storage key ('el-rv', 'wl-rv')
     ideas         [html]   the key ideas: Feynman and Blurting check what was written against them
     cards         [{ id, f, b, k }]   front and back (html); k, a short typed answer for Write
     pairs         [[html, html]]       for Match (short on both sides)
     orders        [{ q, st: [[html, why]] }]   worked solutions, steps in order, for Order
     cardsHref     the site's own flashcards for this topic (then Flashcards opens those)
     mode          a method to open straight away; render(el): typeset maths (optional)
     onMode(m)     called when a method opens ('' for the list); onDone(m) when one is finished */
(function () {
  'use strict';
  const R = (window.FreshRevise = window.FreshRevise || {});
  const DAY = 864e5, GAPS = [1, 2, 4, 7, 15, 30];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = (a, rnd = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ago = (t) => { const d = Math.floor((Date.now() - t) / DAY); return d <= 0 ? 'today' : d === 1 ? 'yesterday' : d + ' days ago'; };
  const mmss = (s) => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- what was written, against the key ideas (English words; maths symbols are left out) ---------- */
  const STOP = new Set(('the and for that this with from into than then them they their there these those what when where which while will would your you are was were has have had not but its can could each also only just more most such very same over under about after before between because being been does doing done every some any all one two how why who may might must should our out per via both other another first second given gives using used use make makes made take takes find found shown show here like way ways number numbers value values') .split(' '));
  const stem = (w) => w.replace(/(ies)$/, 'y').replace(/(ing|ed|es|s|ly|e)$/, '');
  const plain = (html) => { const d = document.createElement('div'); d.innerHTML = String(html || ''); d.querySelectorAll('.katex-mathml, annotation, script, style').forEach((x) => x.remove()); return d.textContent || ''; };
  const words = (txt) => [...new Set(String(txt).toLowerCase().replace(/[^a-zÀ-ɏ가-힣]+/g, ' ').split(' ').filter((w) => w.length > 3 && !STOP.has(w)).map(stem))];
  /* how much of an idea the student's text seems to cover: a suggestion only, the student ticks */
  const covers = (idea, mine) => { const iw = words(plain(idea)); if (!iw.length) return false; const hit = iw.filter((w) => mine.has(w)).length; return hit >= Math.min(2, iw.length) && hit / iw.length >= 0.34; };

  /* ---------- storage ---------- */
  const load = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
  const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  /* ---------- the look: each site sets the --fr- colours ---------- */
  const CSS = `.fr{--fr-gap:12px}
.fr-p{margin:0 0 20px;max-width:44em;opacity:.8;line-height:1.5}
.fr-g{margin:26px 0 10px;font-size:15px;font-weight:650;opacity:.7}
.fr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:var(--fr-gap)}
.fr-t{display:grid;gap:4px;align-content:start;text-align:left;min-height:118px;padding:18px 18px 16px;border-radius:20px;border:1px solid var(--fr-line,rgba(128,128,128,.22));background:var(--fr-card,#fff);color:var(--fr-ink,inherit);font:inherit;cursor:pointer;text-decoration:none;transition:transform .25s cubic-bezier(.2,.8,.2,1),border-color .2s ease}
.fr-t:hover{border-color:var(--fr-acc,#2a7de1)}.fr-t:active{transform:scale(.985)}
.fr-t b{font-size:18px;font-weight:650;letter-spacing:-.01em}.fr-t span{font-size:14.5px;line-height:1.45;opacity:.78}.fr-t small{margin-top:6px;font-size:12.5px;opacity:.6}
.fr-t .fr-last{color:var(--fr-acc,#2a7de1);opacity:1}
.fr-top{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 16px}
.fr-back{font:inherit;font-size:15px;background:none;border:0;padding:8px 0;color:var(--fr-acc,#2a7de1);cursor:pointer}
.fr-name{font-size:clamp(22px,2.4vw,28px);font-weight:700;letter-spacing:-.02em;margin:0;flex-basis:100%}
.fr-why{margin:-6px 0 18px;max-width:46em;opacity:.75;line-height:1.5;font-size:15px}
.fr-box{padding:clamp(18px,2.6vw,28px);border-radius:22px;background:var(--fr-card,#fff);color:var(--fr-ink,inherit);border:1px solid var(--fr-line,rgba(128,128,128,.18))}
.fr-box+.fr-box{margin-top:12px}
.fr-steps{display:flex;gap:6px;margin:0 0 16px;padding:0;list-style:none;flex-wrap:wrap}
.fr-steps li{font-size:13px;padding:5px 11px;border-radius:999px;border:1px solid var(--fr-line,rgba(128,128,128,.25));opacity:.6}
.fr-steps li.on{opacity:1;background:var(--fr-on,#1d1d1f);color:var(--fr-on-ink,#fff);border-color:transparent}
.fr-steps li.done{opacity:.85}
.fr-q{margin:0 0 10px;font-size:17px;font-weight:600}
.fr-ta{width:100%;min-height:190px;resize:vertical;padding:14px 16px;border-radius:14px;border:1px solid var(--fr-line,rgba(128,128,128,.3));background:var(--fr-field,transparent);color:inherit;font:inherit;font-size:16px;line-height:1.55}
.fr-ta:focus,.fr-in:focus{outline:2px solid var(--fr-acc,#2a7de1);outline-offset:1px}
.fr-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:14px}
.fr-b{font:inherit;font-size:15px;min-height:42px;padding:9px 18px;border-radius:999px;border:1px solid var(--fr-line,rgba(128,128,128,.3));background:none;color:inherit;cursor:pointer}
.fr-b.pri{background:var(--fr-acc,#2a7de1);color:var(--fr-acc-ink,#fff);border-color:transparent}
.fr-b:disabled{opacity:.45;cursor:default}
.fr-b[aria-pressed="true"]{background:var(--fr-on,#1d1d1f);color:var(--fr-on-ink,#fff);border-color:transparent}
.fr-note{margin:10px 0 0;font-size:14px;opacity:.72;line-height:1.5}
.fr-list{list-style:none;padding:0;margin:0;display:grid;gap:8px}
.fr-chk{display:grid;grid-template-columns:24px 1fr;gap:10px;align-items:start;padding:12px 14px;border-radius:14px;border:1px solid var(--fr-line,rgba(128,128,128,.2));cursor:pointer;line-height:1.5}
.fr-chk input{width:18px;height:18px;margin:3px 0 0;accent-color:var(--fr-acc,#2a7de1)}
.fr-chk.miss{border-color:var(--fr-warn,#c9711b)}
.fr-chk small{display:block;font-size:12.5px;opacity:.65;margin-top:2px}
.fr-score{font-size:clamp(28px,3.4vw,40px);font-weight:700;letter-spacing:-.03em;margin:0}
.fr-card{position:relative;min-height:230px;display:grid;place-items:center;text-align:center;padding:28px 22px;border-radius:22px;background:var(--fr-card,#fff);color:var(--fr-ink,inherit);border:1px solid var(--fr-line,rgba(128,128,128,.2));cursor:pointer;font-size:clamp(17px,1.8vw,21px);line-height:1.5}
.fr-card .fr-side{max-width:36em}.fr-card .fr-k{position:absolute;left:18px;top:14px;font-size:12.5px;opacity:.55}
.fr-card .fr-ans{border-top:1px solid var(--fr-line,rgba(128,128,128,.25));margin-top:16px;padding-top:16px}
.fr-mgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}
.fr-tile{display:grid;place-items:center;min-height:84px;padding:12px 14px;border-radius:16px;border:1px solid var(--fr-line,rgba(128,128,128,.25));background:var(--fr-card,#fff);color:var(--fr-ink,inherit);font:inherit;font-size:15px;line-height:1.4;cursor:pointer;text-align:center;transition:opacity .35s ease,border-color .15s ease}
.fr-tile[aria-pressed="true"]{border-color:var(--fr-acc,#2a7de1);box-shadow:inset 0 0 0 1px var(--fr-acc,#2a7de1)}
.fr-tile.no{border-color:var(--fr-warn,#c9711b)}
.fr-tile.ok{opacity:0;pointer-events:none}
.fr-in{width:100%;padding:12px 14px;border-radius:12px;border:1px solid var(--fr-line,rgba(128,128,128,.3));background:var(--fr-field,transparent);color:inherit;font:inherit;font-size:17px}
.fr-res{margin:12px 0 0;padding:12px 14px;border-radius:12px;background:var(--fr-soft,rgba(128,128,128,.1));line-height:1.5}
.fr-res.ok{background:var(--fr-good-bg,rgba(46,160,90,.14))}.fr-res.no{background:var(--fr-warn-bg,rgba(201,113,27,.14))}
.fr-ord{list-style:none;padding:0;margin:0;display:grid;gap:8px}
.fr-ord [role=button]{display:block;width:100%;box-sizing:border-box;text-align:left;padding:12px 14px;border-radius:14px;border:1px solid var(--fr-line,rgba(128,128,128,.25));background:var(--fr-card,#fff);color:var(--fr-ink,inherit);font:inherit;font-size:15.5px;line-height:1.5;cursor:pointer;overflow-x:auto}
.fr-ord [role=button].no{border-color:var(--fr-warn,#c9711b)}
.fr-done{list-style:none;counter-reset:s;padding:0;margin:0 0 12px;display:grid;gap:6px}
.fr-done li{counter-increment:s;display:grid;grid-template-columns:28px 1fr;gap:8px;padding:10px 12px;border-radius:12px;background:var(--fr-soft,rgba(128,128,128,.1));line-height:1.5;overflow-x:auto}
.fr-done li::before{content:counter(s);font-weight:650;opacity:.6}
.fr-done li small{display:block;opacity:.7;font-size:13px;margin-top:2px}
.fr-clock{font-size:clamp(56px,9vw,104px);font-weight:250;letter-spacing:-.04em;font-variant-numeric:tabular-nums;margin:6px 0;line-height:1}
.fr-bar{height:4px;border-radius:4px;background:var(--fr-soft,rgba(128,128,128,.15));overflow:hidden;margin:10px 0 4px}.fr-bar i{display:block;height:100%;background:var(--fr-acc,#2a7de1);width:0}
.fr-fpill{position:fixed;right:max(14px,env(safe-area-inset-right));top:var(--fr-focus-top,70px);z-index:60;display:flex;align-items:center;gap:8px;padding:7px 8px 7px 14px;border-radius:999px;background:var(--fr-pill,#1d1d1f);color:var(--fr-pill-ink,#fff);font:500 14px/1 -apple-system,BlinkMacSystemFont,'SF Pro Text',InterVariable,system-ui,sans-serif;font-variant-numeric:tabular-nums;box-shadow:0 2px 10px rgba(0,0,0,.18)}
.fr-fpill button{font:inherit;font-size:13px;border:0;border-radius:999px;padding:5px 9px;background:rgba(255,255,255,.16);color:inherit;cursor:pointer}
@media (max-width:640px){.fr-grid{grid-template-columns:1fr 1fr}.fr-t{min-height:0;padding:14px}.fr-t b{font-size:16px}.fr-t span{font-size:13.5px}.fr-mgrid{grid-template-columns:1fr 1fr}.fr-card{min-height:200px}}
@media (max-width:380px){.fr-grid{grid-template-columns:1fr}}`;
  const addCss = () => { if (document.getElementById('fr-css')) return; const s = document.createElement('style'); s.id = 'fr-css'; s.textContent = CSS; document.head.appendChild(s); };

  /* ---------- the methods ---------- */
  const M = {
    feynman: { n: 'Feynman technique', s: 'Explain it in plain words, find the gaps, then make it simpler.', t: 'About 10 minutes', g: 'm',
      why: 'Named after the physicist Richard Feynman: if you can explain something to someone younger in plain words, you understand it. Where your explanation gets stuck is exactly what to learn again.' },
    blurt: { n: 'Blurting', s: 'Write down everything you remember, then check it against the notes.', t: 'About 5 minutes', g: 'm',
      why: 'Pulling ideas out of memory (retrieval practice) makes them last far longer than reading them again. What you could not remember shows you what to read next.' },
    cards: { n: 'Flashcards', s: 'Cards you know come back after longer and longer gaps.', t: 'A few minutes a day', g: 'm',
      why: 'Spaced repetition: a card you get right comes back after 1 day, then 2, 4, 7, 15 and 30 days; one you miss comes back at once. Little and often beats one long session.' },
    focus: { n: 'Focus timer', s: '25 minutes of focus, then a 5-minute break.', t: 'The Pomodoro technique', g: 'm',
      why: 'The Pomodoro technique: work on one thing with no phone and no other tabs until the timer ends, then rest. The timer keeps running while you move around the site.' },
    match: { n: 'Match', s: 'Pair each item with its partner.', t: '1 to 2 minutes', g: 'g',
      why: 'Tap one card, then its partner. A wrong pair is shown, not hidden: it tells you what you mix up.' },
    write: { n: 'Write', s: 'Read the meaning and type the word.', t: 'About 3 minutes', g: 'g',
      why: 'Writing an answer from memory is harder than recognising it, and that is why it works. Spelling counts a little: a near miss is pointed out.' },
    order: { n: 'Order', s: 'Put the steps of a worked solution in the right order.', t: 'About 3 minutes', g: 'g',
      why: 'Tap the step that comes next. Each step has a reason for being where it is; you see the reasons at the end.' }
  };

  R.mount = function (host, d) {
    addCss();
    const store = d.store || 'fresh-rv', S = load(store);
    ['f', 'b', 'c', 'm', 'w', 'o'].forEach((k) => (S[k] = S[k] || {}));
    const save = () => keep(store, S);
    let stop = null, alive = true;
    const has = {
      feynman: (d.ideas || []).length >= 2, blurt: (d.ideas || []).length >= 2, cards: !!d.cardsHref || (d.cards || []).length >= 3, focus: true,
      match: (d.pairs || []).length >= 3, write: (d.cards || []).filter((c) => c.k).length >= 3, order: (d.orders || []).some((o) => o.st.length >= 3)
    };
    const typeset = (el) => { if (d.render) try { d.render(el); } catch (e) {} };
    const last = (m) => {
      const id = d.id;
      if (m === 'feynman' && S.f[id]) return `Last written ${ago(S.f[id].at)}`;
      if (m === 'blurt' && S.b[id]) return `Last time: ${S.b[id].s} of ${S.b[id].n}, ${ago(S.b[id].at)}`;
      if (m === 'match' && S.m[id]) return `Best time ${mmss(S.m[id] / 1000)}`;
      if (m === 'write' && S.w[id]) return `Last time: ${S.w[id].s} of ${S.w[id].n} first time`;
      if (m === 'order' && S.o[id]) return `Solved ${S.o[id].n} time${S.o[id].n === 1 ? '' : 's'}`;
      if (m === 'cards' && !d.cardsHref) { const due = (d.cards || []).filter((c) => S.c[c.id] && S.c[c.id].d <= Date.now()).length; if (due) return `${due} due now`; }
      return '';
    };
    const tile = (m) => { const x = M[m], l = last(m); const inner = `<b>${x.n}</b><span>${x.s}</span><small${l ? ' class="fr-last"' : ''}>${l || x.t}</small>`; return m === 'cards' && d.cardsHref ? `<a class="fr-t" href="${esc(d.cardsHref)}">${inner}</a>` : `<button type="button" class="fr-t" data-m="${m}">${inner}</button>`; };
    function list() {
      if (stop) { stop(); stop = null; }
      const ms = Object.keys(M).filter((m) => has[m]);
      host.innerHTML = `<div class="fr"><p class="fr-p">Pick a way to study. Each one is a method that works, and none of them takes long.</p>
        <h3 class="fr-g">Study methods</h3><div class="fr-grid">${ms.filter((m) => M[m].g === 'm').map(tile).join('')}</div>
        ${ms.some((m) => M[m].g === 'g') ? `<h3 class="fr-g">Practice games</h3><div class="fr-grid">${ms.filter((m) => M[m].g === 'g').map(tile).join('')}</div>` : ''}</div>`;
      if (d.onMode) d.onMode('');
    }
    function open(m) {
      if (!has[m] || (m === 'cards' && d.cardsHref)) return list();
      if (stop) { stop(); stop = null; }
      host.innerHTML = `<div class="fr"><div class="fr-top"><button type="button" class="fr-back">‹ All methods</button><h3 class="fr-name">${M[m].n}</h3></div><p class="fr-why">${M[m].why}</p><div class="fr-body"></div></div>`;
      const body = host.querySelector('.fr-body');
      stop = RUN[m](body) || null;
      if (d.onMode) d.onMode(m);
      const t = host.querySelector('.fr-name'); if (t) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
    }
    const done = (m) => { if (d.onDone) d.onDone(m); };
    const onClick = (e) => {
      const t = e.target.closest('.fr-t[data-m]'); if (t) { open(t.dataset.m); host.scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' }); return; }
      if (e.target.closest('.fr-back')) list();
    };
    host.addEventListener('click', onClick);
    const onKey = (e) => { const b = e.target.closest && e.target.closest('div[role=button]'); if (b && (e.key === 'Enter' || e.key === ' ') && !b.classList.contains('fr-card')) { e.preventDefault(); b.click(); } };
    host.addEventListener('keydown', onKey);

    /* ---------- each method ---------- */
    const ideaList = () => (d.ideas || []).map((h, i) => ({ i, h }));
    const RUN = {
      /* Feynman: explain → check → fill the gaps → simpler */
      feynman(box) {
        const id = d.id, saved = S.f[id] || {};
        let step = 0, text = saved.t || '', ticks = {};
        const STEPS = ['Explain', 'Check', 'Fill the gaps', 'Simplify'];
        const draw = () => {
          const head = `<ol class="fr-steps">${STEPS.map((s, i) => `<li class="${i === step ? 'on' : i < step ? 'done' : ''}">${i + 1}. ${s}</li>`).join('')}</ol>`;
          if (step === 0) {
            box.innerHTML = `<div class="fr-box">${head}<p class="fr-q">Explain ${esc(d.title || 'this')} to someone two years younger than you.</p><p class="fr-note" style="margin:-4px 0 12px">Use your own words and an example. If you get stuck, carry on: that is the useful part.</p>
              <textarea class="fr-ta" aria-label="Your explanation" placeholder="Start with what it is about, then why it works…">${esc(text)}</textarea>
              <div class="fr-row"><button type="button" class="fr-b pri fr-go">Check what I covered</button><span class="fr-note fr-wc" style="margin:0"></span></div></div>`;
            const ta = box.querySelector('.fr-ta'), wc = box.querySelector('.fr-wc');
            const count = () => { const n = (ta.value.trim().match(/\S+/g) || []).length; wc.textContent = n ? `${n} word${n === 1 ? '' : 's'}` : ''; box.querySelector('.fr-go').disabled = n < 12; };
            ta.addEventListener('input', () => { text = ta.value; count(); }); count();
            box.querySelector('.fr-go').onclick = () => {
              const mine = new Set(words(text)); ticks = {};
              ideaList().forEach(({ i, h }) => { if (covers(h, mine)) ticks[i] = 1; });
              S.f[id] = { t: text, at: Date.now() }; save(); step = 1; draw();
            };
            return;
          }
          if (step === 1) {
            box.innerHTML = `<div class="fr-box">${head}<p class="fr-q">Which of these did your explanation really cover?</p><p class="fr-note" style="margin:-4px 0 12px">Ticked ones look covered from the words you used. Untick any you only mentioned, and tick any you explained in other words.</p>
              <ul class="fr-list">${ideaList().map(({ i, h }) => `<li><label class="fr-chk"><input type="checkbox" data-i="${i}"${ticks[i] ? ' checked' : ''}><span>${h}</span></label></li>`).join('')}</ul>
              <div class="fr-row"><button type="button" class="fr-b fr-prev">Back to my explanation</button><button type="button" class="fr-b pri fr-go">Next</button></div></div>`;
            typeset(box);
            box.querySelectorAll('input[data-i]').forEach((c) => (c.onchange = () => { ticks[c.dataset.i] = c.checked ? 1 : 0; }));
            box.querySelector('.fr-prev').onclick = () => { step = 0; draw(); };
            box.querySelector('.fr-go').onclick = () => { step = 2; draw(); };
            return;
          }
          if (step === 2) {
            const miss = ideaList().filter(({ i }) => !ticks[i]);
            box.innerHTML = `<div class="fr-box">${head}${miss.length ? `<p class="fr-q">The gaps: ${miss.length} idea${miss.length === 1 ? '' : 's'} to add</p><p class="fr-note" style="margin:-4px 0 12px">Read each one, close your eyes, and say it in your own words. Then add it to your explanation.</p>
              <ul class="fr-list">${miss.map(({ h }) => `<li class="fr-chk miss" style="grid-template-columns:1fr;cursor:default"><span>${h}</span></li>`).join('')}</ul>` : '<p class="fr-q">No gaps: every key idea is in your explanation.</p>'}
              <textarea class="fr-ta" aria-label="Your explanation" style="margin-top:14px">${esc(text)}</textarea>
              <div class="fr-row"><button type="button" class="fr-b pri fr-go">Next: make it simpler</button></div></div>`;
            typeset(box);
            const ta = box.querySelector('.fr-ta'); ta.addEventListener('input', () => { text = ta.value; });
            box.querySelector('.fr-go').onclick = () => { S.f[id] = { t: text, at: Date.now() }; save(); step = 3; draw(); };
            return;
          }
          /* simpler: long sentences and long words, pointed out */
          const sents = text.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
          const longS = sents.filter((s) => (s.match(/\S+/g) || []).length > 22);
          const longW = [...new Set((text.match(/[A-Za-z][A-Za-z-]{12,}/g) || []).map((w) => w.toLowerCase()))].slice(0, 8);
          const avg = sents.length ? Math.round((text.match(/\S+/g) || []).length / sents.length) : 0;
          box.innerHTML = `<div class="fr-box">${head}<p class="fr-q">Make it simpler</p>
            <ul class="fr-list">
              <li class="fr-chk" style="grid-template-columns:1fr;cursor:default"><span>Sentences average <b>${avg} words</b>${avg > 20 ? ': try to keep most under 20.' : ': good, easy to follow.'}${longS.length ? ` ${longS.length} sentence${longS.length === 1 ? ' is' : 's are'} over 22 words; split ${longS.length === 1 ? 'it' : 'them'}.` : ''}</span></li>
              <li class="fr-chk" style="grid-template-columns:1fr;cursor:default"><span>${longW.length ? `Long words: ${longW.map((w) => `<b>${esc(w)}</b>`).join(', ')}. Could you say any of them more simply, or explain them the first time you use them?` : 'No long words: plain language is a good sign.'}</span></li>
              <li class="fr-chk" style="grid-template-columns:1fr;cursor:default"><span>${/\b(for example|e\.g\.|like|imagine|such as|예를|예시)\b/i.test(text) ? 'You used an example. Good: examples are what make an explanation stick.' : 'Add one example or picture ("imagine…", "for example…"): it is what makes an explanation stick.'}</span></li>
            </ul>
            <textarea class="fr-ta" aria-label="Your explanation" style="margin-top:14px">${esc(text)}</textarea>
            <div class="fr-row"><button type="button" class="fr-b pri fr-go">Save my explanation</button><span class="fr-note fr-saved" style="margin:0" aria-live="polite"></span></div></div>`;
          const ta = box.querySelector('.fr-ta'); ta.addEventListener('input', () => { text = ta.value; });
          box.querySelector('.fr-go').onclick = () => { S.f[id] = { t: text, at: Date.now() }; save(); box.querySelector('.fr-saved').textContent = 'Saved in this browser. Read it again in a few days and see if it still makes sense.'; done('feynman'); };
        };
        draw();
      },

      /* Blurting: write it all down, then compare */
      blurt(box) {
        const id = d.id; let tick = 0, end = 0, text = '';
        const draw = () => {
          box.innerHTML = `<div class="fr-box"><p class="fr-q">Write down everything you remember about ${esc(d.title || 'this')}, without looking.</p>
            <p class="fr-note" style="margin:-4px 0 12px">Facts, formulas, examples, mistakes to avoid: anything. Words or symbols, in any order.</p>
            <div class="fr-row" style="margin:0 0 10px"><span class="fr-note" style="margin:0">Timer, if you want one:</span><button type="button" class="fr-b" data-min="3" aria-pressed="false">3 min</button><button type="button" class="fr-b" data-min="5" aria-pressed="false">5 min</button><span class="fr-left fr-note" style="margin:0" aria-live="off"></span></div>
            <textarea class="fr-ta" aria-label="Everything you remember"></textarea>
            <div class="fr-row"><button type="button" class="fr-b pri fr-go" disabled>Check against the notes</button></div></div>`;
          const ta = box.querySelector('.fr-ta'), go = box.querySelector('.fr-go'), left = box.querySelector('.fr-left');
          ta.addEventListener('input', () => { text = ta.value; go.disabled = !(text.trim().match(/\S+/g) || []).length; });
          box.querySelectorAll('[data-min]').forEach((b) => (b.onclick = () => {
            box.querySelectorAll('[data-min]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
            end = Date.now() + +b.dataset.min * 60e3; clearInterval(tick);
            const upd = () => { const s = (end - Date.now()) / 1000; if (s <= 0) { clearInterval(tick); left.textContent = 'Time. Finish your sentence, then check.'; return; } left.textContent = mmss(s) + ' left'; };
            upd(); tick = setInterval(upd, 1000); ta.focus();
          }));
          go.onclick = check;
        };
        const check = () => {
          clearInterval(tick);
          const mine = new Set(words(text)), got = {};
          ideaList().forEach(({ i, h }) => { if (covers(h, mine)) got[i] = 1; });
          const n = ideaList().length;
          const score = () => Object.values(got).filter(Boolean).length;
          box.innerHTML = `<div class="fr-box"><p class="fr-score"><span class="fr-sc">${score()}</span> of ${n}</p><p class="fr-note" style="margin:2px 0 14px">key ideas recalled. Ticked ones look covered from your words: change any that are wrong.</p>
            <ul class="fr-list">${ideaList().map(({ i, h }) => `<li><label class="fr-chk${got[i] ? '' : ' miss'}"><input type="checkbox" data-i="${i}"${got[i] ? ' checked' : ''}><span>${h}${got[i] ? '' : '<small>Not in what you wrote: read it again.</small>'}</span></label></li>`).join('')}</ul>
            <details style="margin-top:14px"><summary>What you wrote</summary><p class="fr-res" style="white-space:pre-wrap">${esc(text)}</p></details>
            <div class="fr-row"><button type="button" class="fr-b pri fr-save">Save the result</button><button type="button" class="fr-b fr-again">Blurt again</button><span class="fr-note fr-saved" style="margin:0" aria-live="polite"></span></div>
            <p class="fr-note">Blurt again tomorrow, then in a few days. The ideas you missed today are the ones to read first.</p></div>`;
          typeset(box);
          box.querySelectorAll('input[data-i]').forEach((c) => (c.onchange = () => { got[c.dataset.i] = c.checked ? 1 : 0; c.closest('.fr-chk').classList.toggle('miss', !c.checked); box.querySelector('.fr-sc').textContent = score(); }));
          box.querySelector('.fr-save').onclick = () => { S.b[id] = { s: score(), n, at: Date.now() }; save(); box.querySelector('.fr-saved').textContent = 'Saved.'; done('blurt'); };
          box.querySelector('.fr-again').onclick = () => { text = ''; draw(); };
        };
        draw();
        return () => clearInterval(tick);
      },

      /* Flashcards: due cards first, then new ones; "Not yet" brings a card back in this session */
      cards(box) {
        const all = d.cards || [], now = Date.now();
        const due = all.filter((c) => S.c[c.id] && S.c[c.id].d <= now).sort((a, b) => S.c[a.id].d - S.c[b.id].d);
        const fresh = all.filter((c) => !S.c[c.id]).slice(0, 10);
        let Q = due.concat(fresh), k = 0, flipped = false, seen = 0, again = 0;
        if (!Q.length) Q = shuffle(all).slice(0, 8);   // nothing due: a short round anyway
        const draw = () => {
          if (k >= Q.length) {
            const nx = all.map((c) => S.c[c.id]).filter((s) => s && s.d > Date.now()).sort((a, b) => a.d - b.d)[0];
            box.innerHTML = `<div class="fr-box"><p class="fr-q">Done for now</p><p class="fr-note">${seen} card${seen === 1 ? '' : 's'}${again ? `, ${again} of them more than once` : ''}. ${nx ? `The next card is due ${Math.max(1, Math.round((nx.d - Date.now()) / DAY))} day${Math.round((nx.d - Date.now()) / DAY) > 1 ? 's' : ''} from now.` : ''}</p><div class="fr-row"><button type="button" class="fr-b fr-more">Another round</button></div></div>`;
            box.querySelector('.fr-more').onclick = () => { Q = shuffle(all).slice(0, 8); k = 0; draw(); };
            done('cards'); return;
          }
          const c = Q[k], st = S.c[c.id];
          box.innerHTML = `<p class="fr-note" style="margin:0 0 10px">Card ${k + 1} of ${Q.length}${st ? '' : ' · new'}</p>
            <div class="fr-card" role="button" tabindex="0" aria-label="Card: press to show the answer"><span class="fr-k">${esc(c.kind || '')}</span><div class="fr-side">${c.f}${flipped ? `<div class="fr-ans">${c.b}</div>` : ''}</div></div>
            <div class="fr-row">${flipped ? '<button type="button" class="fr-b fr-no">Not yet</button><button type="button" class="fr-b pri fr-yes">Got it</button><span class="fr-note" style="margin:0">Be honest: “Got it” means you had it before you turned the card.</span>' : '<button type="button" class="fr-b pri fr-flip">Show the answer</button><span class="fr-note" style="margin:0">Say or write your answer first.</span>'}</div>`;
          typeset(box);
          const flip = () => { if (!flipped) { flipped = true; draw(); const y = box.querySelector('.fr-yes'); if (y) y.focus(); } };
          box.querySelector('.fr-card').onclick = flip;
          box.querySelector('.fr-card').onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } };
          const fb = box.querySelector('.fr-flip'); if (fb) fb.onclick = flip;
          const rate = (ok) => {
            const s = Object.assign({ b: 0 }, S.c[c.id]);
            if (ok) { s.b = Math.min(GAPS.length - 1, (S.c[c.id] ? s.b + 1 : 0)); s.d = Date.now() + GAPS[s.b] * DAY; }
            else { s.b = 0; s.d = Date.now(); Q.push(c); again++; }
            S.c[c.id] = s; save(); seen++; k++; flipped = false; draw();
          };
          const y = box.querySelector('.fr-yes'), n = box.querySelector('.fr-no'); if (y) y.onclick = () => rate(true); if (n) n.onclick = () => rate(false);
        };
        draw();
      },

      /* Focus: the Pomodoro timer, kept running across the lesson's tabs */
      focus(box) {
        const draw = () => {
          const F = R.focus.get();
          box.innerHTML = `<div class="fr-box" style="text-align:center"><p class="fr-note" style="margin:0">${F ? (F.ph === 'f' ? 'Focus' : 'Break: stand up, look away from the screen') : 'Choose a length'}</p>
            <p class="fr-clock" aria-live="off">${F ? mmss(R.focus.left()) : '25:00'}</p><div class="fr-bar"><i style="width:${F ? Math.round(100 * (1 - R.focus.left() / (F.len * 60))) : 0}%"></i></div>
            <div class="fr-row" style="justify-content:center">${F ? `<button type="button" class="fr-b pri fr-pause">${F.paused ? 'Resume' : 'Pause'}</button><button type="button" class="fr-b fr-stop">Stop</button>` : [[25, 5], [50, 10], [15, 3]].map(([a, b]) => `<button type="button" class="fr-b${a === 25 ? ' pri' : ''}" data-f="${a}" data-r="${b}">${a} min, then ${b} off</button>`).join('')}</div>
            <p class="fr-note">${F ? `Round ${F.round}. The timer is silent: it shows the time left here and at the top right of the page.` : 'Put your phone in another room. One topic, one tab, until the timer ends.'}</p></div>`;
          box.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { R.focus.start(+b.dataset.f, +b.dataset.r); draw(); }));
          const p = box.querySelector('.fr-pause'); if (p) p.onclick = () => { R.focus.pause(); draw(); };
          const s = box.querySelector('.fr-stop'); if (s) s.onclick = () => { R.focus.stop(); draw(); };
        };
        draw();
        const iv = setInterval(() => { const F = R.focus.get(), c = box.querySelector('.fr-clock'), bar = box.querySelector('.fr-bar i'); if (!F) { if (c && c.textContent !== '25:00') draw(); return; } if (c) { c.textContent = mmss(R.focus.left()); if (bar) bar.style.width = Math.round(100 * (1 - R.focus.left() / (F.len * 60))) + '%'; } if (box._ph !== F.ph) { box._ph = F.ph; draw(); } }, 1000);
        return () => clearInterval(iv);
      },

      /* Match: tap two cards that belong together */
      match(box) {
        const id = d.id;
        let t0 = 0, iv = 0, miss = 0, left = 0, pick = null;
        const round = () => {
          const P = shuffle(d.pairs).slice(0, 6); left = P.length; miss = 0; pick = null; t0 = 0; clearInterval(iv);
          const tiles = shuffle(P.flatMap((p, i) => [{ i, h: p[0] }, { i, h: p[1] }]));
          box.innerHTML = `<div class="fr-row" style="margin:0 0 12px;justify-content:space-between"><span class="fr-note" style="margin:0">Tap a card, then the card that goes with it.</span><span class="fr-note fr-tm" style="margin:0;font-variant-numeric:tabular-nums">0:00</span></div>
            <div class="fr-mgrid">${tiles.map((x, n) => `<div role="button" tabindex="0" class="fr-tile" data-p="${x.i}" data-n="${n}" aria-pressed="false"><span>${x.h}</span></div>`).join('')}</div><p class="fr-note fr-say" aria-live="polite"></p>`;
          typeset(box);
          const say = box.querySelector('.fr-say'), tm = box.querySelector('.fr-tm');
          box.querySelectorAll('.fr-tile').forEach((b) => (b.onclick = () => {
            if (!t0) { t0 = Date.now(); iv = setInterval(() => { tm.textContent = mmss((Date.now() - t0) / 1000); }, 500); }
            box.querySelectorAll('.fr-tile.no').forEach((x) => x.classList.remove('no'));
            if (!pick) { pick = b; b.setAttribute('aria-pressed', 'true'); return; }
            if (pick === b) { b.setAttribute('aria-pressed', 'false'); pick = null; return; }
            if (pick.dataset.p === b.dataset.p) {
              [pick, b].forEach((x) => { x.classList.add('ok'); x.setAttribute('aria-pressed', 'false'); x.setAttribute('aria-disabled', 'true'); x.tabIndex = -1; });
              say.textContent = ''; left--;
              if (!left) finish();
            } else { miss++; [pick, b].forEach((x) => { x.classList.add('no'); x.setAttribute('aria-pressed', 'false'); }); say.textContent = 'Those two do not go together.'; }
            pick = null;
          }));
        };
        const finish = () => {
          clearInterval(iv); const ms = Date.now() - t0, best = S.m[id];
          if (!best || ms < best) { S.m[id] = ms; save(); }
          box.innerHTML = `<div class="fr-box"><p class="fr-score">${mmss(ms / 1000)}</p><p class="fr-note" style="margin:2px 0 0">${miss ? `${miss} wrong pair${miss === 1 ? '' : 's'} on the way.` : 'No wrong pairs.'} ${best && ms >= best ? `Your best is ${mmss(best / 1000)}.` : best ? 'A new best time.' : ''}</p>
            <ul class="fr-done" style="margin-top:14px">${d.pairs.slice(0, 12).map((p) => `<li><span>${p[0]}<small>${p[1]}</small></span></li>`).join('')}</ul>
            <div class="fr-row"><button type="button" class="fr-b pri fr-again">Play again</button></div></div>`;
          typeset(box); done('match');
          box.querySelector('.fr-again').onclick = round;
        };
        round();
        return () => clearInterval(iv);
      },

      /* Write: the meaning is shown; type the word */
      write(box) {
        const id = d.id, pool = (d.cards || []).filter((c) => c.k);
        let Q = shuffle(pool).slice(0, 10), k = 0, first = 0, missed = [];
        const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9가-힣]+/g, '');
        const dist = (a, b) => { const m = a.length, n = b.length, D = Array.from({ length: m + 1 }, (_, i) => [i]); for (let j = 1; j <= n; j++) D[0][j] = j; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return D[m][n]; };
        const accept = (c) => [c.k].concat(c.alt || []);
        const draw = () => {
          if (k >= Q.length) {
            S.w[id] = { s: first, n: Q.length, at: Date.now() }; save(); done('write');
            box.innerHTML = `<div class="fr-box"><p class="fr-score">${first} of ${Q.length}</p><p class="fr-note" style="margin:2px 0 14px">right at the first try.</p>${missed.length ? `<p class="fr-q">Learn these again</p><ul class="fr-done">${missed.map((c) => `<li><span><b>${esc(c.k)}</b><small>${c.f}</small></span></li>`).join('')}</ul>` : ''}<div class="fr-row"><button type="button" class="fr-b pri fr-again">Another round</button></div></div>`;
            typeset(box);
            box.querySelector('.fr-again').onclick = () => { Q = shuffle(pool).slice(0, 10); k = 0; first = 0; missed = []; draw(); };
            return;
          }
          const c = Q[k]; let tries = 0;
          box.innerHTML = `<p class="fr-note" style="margin:0 0 10px">${k + 1} of ${Q.length}</p><div class="fr-box"><div class="fr-q" style="font-weight:500">${c.f}</div>
            <form class="fr-form" autocomplete="off"><input class="fr-in" aria-label="Your answer" placeholder="Type the word" autocapitalize="off" spellcheck="false"><div class="fr-row"><button class="fr-b pri" type="submit">Check</button><button class="fr-b fr-skip" type="button">I don’t know</button></div></form><div class="fr-out"></div></div>`;
          typeset(box);
          const f = box.querySelector('.fr-form'), inp = box.querySelector('.fr-in'), out = box.querySelector('.fr-out');
          inp.focus({ preventScroll: true });
          const wrong = (msg) => {
            if (!tries++) missed.push(c);
            out.innerHTML = `<p class="fr-res no">${msg} The answer is <b>${esc(c.k)}</b>. Type it once to fix it in memory.</p>`;
            inp.value = ''; inp.placeholder = c.k; inp.focus(); f.dataset.copy = '1';
          };
          f.onsubmit = (e) => {
            e.preventDefault(); const v = norm(inp.value); if (!v) return;
            const ok = accept(c).some((a) => norm(a) === v), near = !ok && accept(c).some((a) => norm(a).length >= 6 && dist(norm(a), v) <= 1);
            if (f.dataset.copy) { if (ok || near) { k++; draw(); } else out.innerHTML = `<p class="fr-res no">Copy it exactly: <b>${esc(c.k)}</b>.</p>`; return; }
            if (ok) { if (!tries) first++; out.innerHTML = `<p class="fr-res ok">Right.</p>`; f.querySelectorAll('button,input').forEach((x) => (x.disabled = true)); setTimeout(() => { k++; draw(); }, reduced() ? 300 : 700); }
            else if (near) { out.innerHTML = `<p class="fr-res">Nearly: check the spelling. It is <b>${esc(c.k)}</b>.</p>`; if (!tries++) first++; f.querySelectorAll('button,input').forEach((x) => (x.disabled = true)); setTimeout(() => { k++; draw(); }, 1400); }
            else wrong('Not quite.');
          };
          box.querySelector('.fr-skip').onclick = () => wrong('That’s fine.');
        };
        draw();
      },

      /* Order: tap the next step of a worked solution */
      order(box) {
        const id = d.id, sets = (d.orders || []).filter((o) => o.st.length >= 3);
        let which = Math.floor(Math.random() * sets.length);
        const play = () => {
          const o = sets[which % sets.length], steps = o.st.map((s, i) => ({ i, h: s[0], why: s[1] }));
          let next = 0, miss = 0, mixed = shuffle(steps);
          if (mixed.every((s, i) => s.i === i)) mixed = mixed.slice(1).concat(mixed.slice(0, 1));
          const draw = () => {
            if (next >= steps.length) {
              S.o[id] = { n: ((S.o[id] || {}).n || 0) + 1, at: Date.now() }; save(); done('order');
              box.innerHTML = `<div class="fr-box">${o.q ? `<div class="fr-q" style="font-weight:500">${o.q}</div>` : ''}<p class="fr-score" style="font-size:24px;margin:6px 0 10px">${miss ? `In order, with ${miss} wrong tr${miss === 1 ? 'y' : 'ies'}` : 'In order at the first go'}</p>
                <ol class="fr-done">${steps.map((s) => `<li><span>${s.h}${s.why ? `<small>${s.why}</small>` : ''}</span></li>`).join('')}</ol>
                <div class="fr-row">${sets.length > 1 ? '<button type="button" class="fr-b pri fr-next">Another solution</button>' : ''}<button type="button" class="fr-b fr-again">Again</button></div></div>`;
              typeset(box);
              const nx = box.querySelector('.fr-next'); if (nx) nx.onclick = () => { which++; play(); };
              box.querySelector('.fr-again').onclick = play;
              return;
            }
            box.innerHTML = `<div class="fr-box">${o.q ? `<div class="fr-q" style="font-weight:500">${o.q}</div>` : ''}${next ? `<ol class="fr-done">${steps.slice(0, next).map((s) => `<li><span>${s.h}</span></li>`).join('')}</ol>` : ''}
              <p class="fr-note" style="margin:0 0 8px">${next ? 'Which step comes next?' : 'Which step comes first?'}</p>
              <ul class="fr-ord">${mixed.filter((s) => s.i >= next).map((s) => `<li><div role="button" tabindex="0" data-i="${s.i}">${s.h}</div></li>`).join('')}</ul><p class="fr-note fr-say" aria-live="polite"></p></div>`;
            typeset(box);
            box.querySelectorAll('.fr-ord [role=button]').forEach((b) => (b.onclick = () => {
              if (+b.dataset.i === next) { next++; draw(); }
              else { miss++; b.classList.add('no'); box.querySelector('.fr-say').textContent = next ? 'Not yet: that step needs something that has not been done.' : 'Not first: what has to be known before that step?'; }
            }));
          };
          draw();
        };
        play();
      }
    };

    if (d.mode && has[d.mode]) open(d.mode); else list();
    return { destroy() { alive = false; if (stop) stop(); host.removeEventListener('click', onClick); host.removeEventListener('keydown', onKey); }, open, list };
  };

  /* ---------- the focus timer: one for the whole site, shown at the top right while it runs ---------- */
  const FK = 'fresh-focus';
  const fget = () => { try { return JSON.parse(sessionStorage.getItem(FK)); } catch (e) { return null; } };
  const fput = (v) => { try { if (v) sessionStorage.setItem(FK, JSON.stringify(v)); else sessionStorage.removeItem(FK); } catch (e) {} };
  let pill = null, piv = 0;
  R.focus = {
    get: fget,
    left() { const F = fget(); if (!F) return 0; const run = F.paused ? F.paused - F.s : Date.now() - F.s; return Math.max(0, F.len * 60 - run / 1000); },
    start(f, b) { fput({ f, b, ph: 'f', len: f, s: Date.now(), paused: 0, round: 1 }); this.show(); },
    pause() { const F = fget(); if (!F) return; if (F.paused) { F.s += Date.now() - F.paused; F.paused = 0; } else F.paused = Date.now(); fput(F); this.show(); },
    stop() { fput(null); this.show(); },
    show() {
      const F = fget();
      if (!F) { if (pill) { pill.remove(); pill = null; } clearInterval(piv); piv = 0; return; }
      addCss();
      if (!pill) { pill = document.createElement('div'); pill.className = 'fr-fpill'; pill.setAttribute('role', 'timer'); document.body.appendChild(pill); pill.addEventListener('click', (e) => { if (e.target.closest('.fr-fx')) R.focus.stop(); if (e.target.closest('.fr-fp')) R.focus.pause(); }); }
      const upd = () => {
        const G = fget(); if (!G) return R.focus.show();
        if (!G.paused && R.focus.left() <= 0) { const brk = G.ph === 'f'; Object.assign(G, { ph: brk ? 'b' : 'f', len: brk ? G.b : G.f, s: Date.now(), round: brk ? G.round : G.round + 1 }); fput(G); }
        pill.innerHTML = `<span>${G.ph === 'f' ? 'Focus' : 'Break'} ${mmss(R.focus.left())}</span><button type="button" class="fr-fp" aria-label="${G.paused ? 'Resume' : 'Pause'} the timer">${G.paused ? '▶' : 'Ⅱ'}</button><button type="button" class="fr-fx" aria-label="Stop the timer">✕</button>`;
      };
      upd(); clearInterval(piv); piv = setInterval(upd, 1000);
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => R.focus.show()); else R.focus.show();
})();

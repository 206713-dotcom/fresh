/* Fresh: the AI marker download gate, shared by every subject site whose written answers are marked by an AI that runs
   on the student's own device.
   - Answering is locked until the model is on this device: the answer boxes (and the site's mark buttons) are
     read-only, and touching one opens a pop-up that explains the download (its size, that it happens once and stays
     on the device), downloads it with a progress bar, and offers Try again if it fails.
   - A model that is already saved is found quietly on page load: no pop-up, answering just opens.
   - A device that cannot run the model (too old, no WebGPU where the model needs it, private window) is told why,
     and may answer anyway with the site's own non-AI marking.
   - It lives in a shadow root (like fresh-back.js), so no site's styles change it. No timers, no polling: it only
     listens for focus and clicks while something is locked, and watches for new answer boxes.
   Use (one gate per model; a page may make the same gate twice, it is shared by id):
     const gate = FreshAIGate.create({
       id, name, subject, sizeMB, note,            // what the pop-up says (also intro, waiting, without: other wording)
       check: () => Promise<bool>,                  // is the model saved on this device? (never downloads)
       download: report => Promise,                 // download (and check) it; report({ loaded, total, label })
       cancel: () => void,                          // optional: stop the download
       blocked: () => string,                       // optional: why this device cannot run it ('' if it can)
       lock: 'textarea[data-x], [data-x-mark]',     // what to lock until it is ready
       recommend: () => boolean,                    // optional: false keeps offer() quiet on this device
     });
     gate.offer(box): recommends the download once a visit, as a written answer is started; the box is never locked.
     gate.ready() · gate.open() · gate.ensure() -> Promise (resolves when ready) · gate.on(fn) · gate.state() */
(function (root) {
  'use strict';
  if (root.FreshAIGate) return;
  const doc = root.document;
  const gates = new Map();
  const mb = n => Math.round(n / 1e6);
  // a size for people: 640 MB, 2.3 GB
  const sizeOf = m => !m ? 'a few hundred MB' : m >= 1000 ? (m / 1000).toFixed(1).replace(/\.0$/, '') + ' GB' : m + ' MB';
  const amount = (n, t) => t >= 1e9 ? (n / 1e9).toFixed(2) + ' of ' + (t / 1e9).toFixed(2) + ' GB' : mb(n) + ' of ' + mb(t) + ' MB';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const conn = () => { try { return navigator.connection || {}; } catch (e) { return {}; } };
  const phoneLike = () => { try { return matchMedia('(pointer: coarse)').matches; } catch (e) { return false; } };

  const CSS = `
:host{all:initial}
.bg{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:16px;background:rgba(25,46,40,.42);
  font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#192e28;animation:in .16s ease-out}
.box{box-sizing:border-box;width:min(486px,100%);max-height:calc(100vh - 32px);overflow:auto;background:#fffefa;border:1px solid #d4d9cf;border-radius:16px;
  box-shadow:0 18px 50px rgba(25,46,40,.22);padding:22px 22px 18px}
.ico{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:#203e32;color:#fffefa;margin-bottom:12px}
.ico svg{width:22px;height:22px}
h2{margin:0 0 6px;font-size:19px;line-height:1.3;font-weight:700}
p{margin:0 0 10px}
.muted{color:#4b5c54;font-size:13.5px}
.facts{list-style:none;margin:12px 0 14px;padding:0;display:grid;gap:6px}
.facts li{display:flex;gap:9px;align-items:flex-start;font-size:14px}
.facts li::before{content:"";flex:none;width:7px;height:7px;margin-top:8px;border-radius:50%;background:#203e32}
.bar{height:10px;border-radius:99px;background:#e7ebe2;overflow:hidden;margin:14px 0 6px}
.bar i{display:block;height:100%;width:0;background:#203e32;border-radius:inherit;transition:width .25s linear}
.bar.busy i{width:35%;animation:slide 1.1s ease-in-out infinite}
.meter{font-variant-numeric:tabular-nums;font-size:13.5px;color:#4b5c54;min-height:1.5em}
.err{background:#fbeee9;border:1px solid #efcfc4;color:#7a2a17;border-radius:10px;padding:9px 11px;font-size:14px;margin:10px 0}
.ok{background:#e9f2e5;border:1px solid #cfe2c6;border-radius:10px;padding:9px 11px;font-size:14px;margin:10px 0}
.row{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:14px}
button{font:inherit;font-weight:600;font-size:14.5px;border-radius:99px;padding:9px 18px;cursor:pointer;border:1px solid #203e32}
.go{background:#203e32;color:#fffefa}
.go:hover{background:#192e28}
.quiet{background:transparent;color:#203e32;border-color:#d4d9cf}
.quiet:hover{border-color:#203e32}
button:focus-visible{outline:3px solid #8fb39f;outline-offset:2px}
[hidden]{display:none!important}
@keyframes in{from{opacity:0}}
@keyframes slide{from{transform:translateX(-100%)}to{transform:translateX(290%)}}
@media (prefers-reduced-motion:reduce){.bg{animation:none}.bar i{transition:none}.bar.busy i{animation:none;width:100%;opacity:.5}}`;
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3.5V7M9.5 12h.01M14.5 12h.01M9.5 15h5M3 11v3M21 11v3"/></svg>';
  // a small style for the locked answer boxes, on the page itself (one rule, only while something is locked)
  let pageStyle = null;
  function addPageStyle() {
    if (pageStyle || !doc) return;
    pageStyle = doc.createElement('style');
    pageStyle.textContent = '[data-ai-locked]{cursor:pointer!important}textarea[data-ai-locked]{background-image:repeating-linear-gradient(135deg,transparent 0 10px,rgba(32,62,50,.035) 10px 20px)!important}';
    doc.head.appendChild(pageStyle);
  }

  function create(o) {
    if (gates.has(o.id)) { const g = gates.get(o.id); if (o.lock) g.lockAlso(o.lock); return g; }
    const S = { phase: 'checking', loaded: 0, total: (o.sizeMB || 0) * 1e6, label: '', error: '', why: '', skip: false, offering: false };
    const subs = new Set(), waiters = [];
    let sel = o.lock || '', host = null, sr = null, lastFocus = null, observer = null, autoClose = null;
    const set = p => { Object.assign(S, p); subs.forEach(fn => { try { fn(state()); } catch (e) { } }); paint(); relock(); };
    const state = () => Object.assign({}, S);
    const ready = () => S.phase === 'ready';
    const open_ = () => ready() || S.skip;   // answering allowed

    /* ---------- locking the answer boxes ---------- */
    function targets(scope) {
      if (!sel || !doc) return [];
      const r = scope && scope.querySelectorAll ? scope : doc, out = [...r.querySelectorAll(sel)];
      if (scope && scope.matches && scope.matches(sel)) out.push(scope);
      return out;
    }
    function lockOne(el) {
      if (el.hasAttribute('data-ai-locked')) { if (el.matches('textarea, input')) el.readOnly = true; return; }   // the page may have opened it again
      el.setAttribute('data-ai-locked', o.id);
      if (el.matches('textarea, input')) {
        el.dataset.aiWasReadonly = el.readOnly ? '1' : '';
        el.readOnly = true;
        if (el.placeholder != null) { el.dataset.aiPlaceholder = el.placeholder; el.placeholder = 'Download the AI marker to answer (tap here)'; }
      } else el.setAttribute('aria-disabled', 'true');
    }
    function unlockOne(el) {
      if (el.getAttribute('data-ai-locked') !== o.id) return;
      el.removeAttribute('data-ai-locked');
      if (el.matches('textarea, input')) {
        if (!el.dataset.aiWasReadonly) el.readOnly = false;
        if ('aiPlaceholder' in el.dataset) el.placeholder = el.dataset.aiPlaceholder;
        delete el.dataset.aiPlaceholder; delete el.dataset.aiWasReadonly;
      } else el.removeAttribute('aria-disabled');
    }
    function relock() {
      if (!doc || !sel) return;
      if (open_()) {
        doc.querySelectorAll('[data-ai-locked="' + o.id + '"]').forEach(unlockOne);
        if (observer) { observer.disconnect(); observer = null; }
        return;
      }
      addPageStyle();
      doc.querySelectorAll('[data-ai-locked="' + o.id + '"]').forEach(el => { if (!el.matches(sel)) unlockOne(el); });   // no longer one to lock
      targets().forEach(lockOne);
      if (!observer && typeof MutationObserver === 'function' && doc.body) {
        observer = new MutationObserver(list => {
          for (const m of list) for (const n of m.addedNodes) if (n.nodeType === 1) targets(n).forEach(lockOne);
        });
        observer.observe(doc.body, { childList: true, subtree: true });
      }
    }
    // a locked box or button was touched: open the pop-up instead
    function intercept(e) {
      if (open_() || !sel) return;
      const t = e.target && e.target.closest && e.target.closest('[data-ai-locked="' + o.id + '"]');
      if (!t) return;
      if (e.type === 'keydown' && !(e.key === 'Enter' || e.key === ' ' || e.key.length === 1)) return;   // Tab still moves on
      e.preventDefault(); e.stopPropagation();
      if (e.type !== 'focusin') open();
    }
    if (doc) ['pointerdown', 'click', 'keydown'].forEach(t => doc.addEventListener(t, intercept, true));

    /* ---------- the pop-up ---------- */
    function build() {
      host = doc.createElement('fresh-ai-gate');
      sr = host.attachShadow({ mode: 'open' });
      sr.innerHTML = `<style>${CSS}</style><div class="bg" part="bg"><div class="box" role="dialog" aria-modal="true" aria-labelledby="t" aria-describedby="d">
        <div class="ico">${ICON}</div><h2 id="t"></h2><div id="d"></div>
        <div class="bar" hidden><i></i></div><p class="meter" aria-live="polite" hidden></p>
        <div class="row"><button type="button" class="quiet" data-a="later"></button><button type="button" class="quiet" data-a="cancel" hidden>Cancel download</button><button type="button" class="go" data-a="go"></button></div></div></div>`;
      sr.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) { if (e.target.classList && e.target.classList.contains('bg') && S.phase !== 'downloading') close(); return; }
        const a = b.dataset.a;
        if (a === 'later') return close();
        if (a === 'cancel') { if (o.cancel) try { o.cancel(); } catch (x) { } return; }
        if (a === 'go') {
          if (S.phase === 'ready') return close();
          if (S.phase === 'blocked') { set({ skip: true }); return close(); }
          return start();
        }
      });
      sr.addEventListener('keydown', e => {
        if (e.key === 'Escape' && S.phase !== 'downloading') { e.preventDefault(); close(); }
        if (e.key === 'Tab') {   // keep the focus inside the pop-up
          const bs = [...sr.querySelectorAll('button')].filter(b => !b.hidden);
          if (!bs.length) return;
          const i = bs.indexOf(sr.activeElement);
          if (e.shiftKey && i <= 0) { e.preventDefault(); bs[bs.length - 1].focus(); }
          else if (!e.shiftKey && i === bs.length - 1) { e.preventDefault(); bs[0].focus(); }
        }
      });
    }
    function paint() {
      if (!sr) return;
      const q = s => sr.querySelector(s), t = q('#t'), d = q('#d'), bar = q('.bar'), meter = q('.meter'), go = q('[data-a="go"]'), later = q('[data-a="later"]'), cancel = q('[data-a="cancel"]');
      const size = o.sizeMB ? 'about ' + sizeOf(o.sizeMB) : sizeOf(0), c = conn();
      const facts = `<ul class="facts"><li>One download of ${size}. It stays in this browser, so next time it opens straight away.</li>
        <li>Your answers are marked on this device. Nothing you write is sent anywhere.</li>
        ${o.note ? `<li>${esc(o.note)}</li>` : ''}<li>${c.saveData || c.type === 'cellular' || phoneLike() ? 'Best on Wi-Fi: you seem to be on a phone or mobile data.' : 'Best on Wi-Fi.'}</li></ul>`;
      const busy = S.phase === 'downloading' || S.phase === 'loading';
      bar.hidden = !busy; meter.hidden = !busy; cancel.hidden = !(S.phase === 'downloading' && o.cancel);
      later.hidden = false; go.hidden = false; go.disabled = false;
      const pct = S.total ? Math.min(100, Math.round(S.loaded / S.total * 100)) : 0;
      bar.classList.toggle('busy', busy && !S.total);
      bar.firstElementChild.style.width = S.total ? pct + '%' : '';
      if (S.phase === 'ready') {
        t.textContent = 'The AI marker is ready';
        d.innerHTML = `<p class="ok">Downloaded and saved on this device. You can answer now.</p>`;
        go.textContent = 'Start answering'; later.hidden = true;
      } else if (S.phase === 'blocked') {
        t.textContent = 'This device cannot run the AI marker';
        d.innerHTML = `<p class="err">${esc(S.why)}</p><p class="muted">You can still answer. ${o.without ? esc(o.without) : 'Your answers will be checked without the AI' + (o.fallback ? ' (' + esc(o.fallback) + ')' : '') + ', so compare them with the mark scheme too.'}</p>`;
        go.textContent = 'Answer without the AI'; later.textContent = 'Close';
      } else if (busy) {
        t.textContent = S.phase === 'loading' ? 'Starting the AI marker…' : 'Downloading the AI marker…';
        d.innerHTML = `<p class="muted">${S.phase === 'loading' ? 'Almost done. This takes a few seconds the first time.' : esc(o.waiting || 'You can keep this open. Answering opens as soon as it finishes.')}</p>`;
        meter.textContent = S.label ? S.label : S.total ? `${amount(S.loaded, S.total)} · ${pct}%` : 'Working…';
        go.hidden = true; later.textContent = 'Hide';
      } else if (S.phase === 'error') {
        t.textContent = 'The download stopped';
        d.innerHTML = `<p class="err">${esc(S.error || 'Something went wrong.')}</p>${facts}`;
        go.textContent = 'Try again'; later.textContent = 'Not now';
      } else if (S.phase === 'checking') {
        t.textContent = 'Checking this device…';
        d.innerHTML = '<p class="muted">Looking for a saved copy of the AI marker.</p>';
        go.hidden = true; later.textContent = 'Close';
      } else {
        t.textContent = (S.offering ? 'Recommended: download the AI marker' : 'Download the AI marker') + (o.subject ? ' for ' + o.subject : '');   // textContent: no markup
        d.innerHTML = `<p>${esc(o.intro || 'Written answers here are marked by an AI that runs on your device. Download it once to start answering.')}</p>${facts}`;
        go.textContent = `Download (${o.sizeMB ? sizeOf(o.sizeMB) : 'once'})`; later.textContent = 'Not now';
      }
    }
    function open() {
      if (!doc || open_() && S.phase !== 'ready') return;
      if (!host) build();
      clearTimeout(autoClose);
      if (!host.isConnected) { lastFocus = doc.activeElement; doc.body.appendChild(host); }
      paint();
      const go = sr.querySelector('[data-a="go"]'), later = sr.querySelector('[data-a="later"]');
      (go.hidden ? later : go).focus({ preventScroll: true });
    }
    function close() {
      clearTimeout(autoClose);
      if (host && host.isConnected) host.remove();
      S.offering = false;
      if (open_()) {
        // back to the answer box the student touched, now open
        const box = lastFocus && lastFocus.isConnected ? lastFocus : null;
        if (box && box.focus) box.focus({ preventScroll: true });
      } else if (lastFocus && lastFocus.blur) lastFocus.blur();
      waiters.splice(0).forEach(w => (open_() ? w.yes() : w.no(new Error('The AI marker is not downloaded.'))));
    }
    let running = null;
    function start() {
      if (running) return running;
      set({ phase: 'downloading', loaded: 0, label: '', error: '' });
      running = Promise.resolve()
        .then(() => o.download(p => {
          if (!p) return;
          const ph = p.phase === 'loading' ? 'loading' : 'downloading';
          set({ phase: ph, loaded: p.loaded != null ? p.loaded : S.loaded, total: p.total || S.total, label: p.label || '' });
        }))
        .then(() => {
          set({ phase: 'ready', label: '' });
          if (host && host.isConnected) autoClose = setTimeout(close, 1400);
        }, e => {
          const m = String((e && e.message) || e || '');
          const msg = e && e.name === 'AbortError' || /cancel/i.test(m) ? 'Download cancelled.'
            : /quota|storage|space/i.test(m) ? `There is not enough free space on this device for the AI marker (about ${sizeOf(o.sizeMB)}). Free some space and try again.`
              : /fetch|network|connection|load failed|offline/i.test(m) ? 'The connection dropped. Check the internet and try again.'
                : /internal error|put' on 'Cache'/i.test(m) ? 'This browser could not save the AI marker. Try again, or use the latest Chrome, Edge, Safari or Firefox outside a private window.'
                  : m || 'Something went wrong.';
          set({ phase: 'error', error: msg });
        })
        .finally(() => { running = null; });
      return running;
    }

    /* ---------- on page load: is it already here? (never downloads) ---------- */
    function look() {
      let why = '';
      return Promise.resolve(o.ready).catch(() => { }).then(() => {
        try { why = o.blocked ? String(o.blocked() || '') : ''; } catch (e) { why = ''; }
        return o.check();
      }).then(saved => {
        if (saved) set({ phase: 'ready' });
        else if (why) set({ phase: 'blocked', why });
        else if (S.phase === 'checking') set({ phase: 'missing' });
      }, () => set({ phase: why ? 'blocked' : 'missing', why }));
    }

    // once a visit; always resolves, whatever the student chooses, and puts them back in their answer box
    let offered = false;
    function offer(box) {
      if (offered || open_()) return Promise.resolve();
      if (S.phase === 'checking') return new Promise(done => {
        const off = g.on(s => { if (s.phase === 'checking') return; off(); done(!box || doc.activeElement === box ? offer(box) : undefined); });
      });
      if ((S.phase !== 'missing' && S.phase !== 'error') || (o.recommend && !o.recommend())) return Promise.resolve();
      offered = S.offering = true;
      return g.ensure().catch(() => { }).then(() => { if (box && box.isConnected) box.focus({ preventScroll: true }); });
    }

    const g = {
      id: o.id,
      offer,
      ready, state,
      allowed: open_,
      on(fn) { subs.add(fn); return () => subs.delete(fn); },
      open,
      // resolves once answering is open (ready, or a device that cannot run it and chose to go on)
      ensure() { if (open_()) return Promise.resolve(); return new Promise((yes, no) => { waiters.push({ yes, no }); open(); }); },
      // the site found the model ready by itself (e.g. it downloaded it another way)
      markReady() { if (!ready()) set({ phase: 'ready' }); },
      recheck: look,
      lockAlso(more) { sel = sel ? sel + ', ' + more : more; relock(); },
      relock,   // after the page changes what the lock selector matches (e.g. an exam starts)
    };
    gates.set(o.id, g);
    if (doc) {
      if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', relock, { once: true }); else relock();
    }
    look();
    return g;
  }

  root.FreshAIGate = { create, get: id => gates.get(id) || null };
})(typeof window !== 'undefined' ? window : globalThis);

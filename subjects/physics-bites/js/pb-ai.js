/* Physics Bites: AI marking of written answers, on the student's own device.
   It uses Fresh's one shared model (subjects/chemistry/js/fresh-ai-model.js, Qwen3 0.6B) through Quilio's engine
   (subjects/chemistry/js/ai-engine.js), so a student who has it for Chemistry already has it here: one download of about
   400 MB, only when they press the button, saved in the browser. Nothing they write leaves the browser.
   Marking: key words first (PB.grade.points), after the fair-play rules. The AI then checks each mark-scheme point the
   key words missed: "does the answer say this?", yes or no. It can add marks and never takes one away. If it fails or
   takes longer than 25 seconds, the key-word result stands. Every result says who marked it.
   PB.ai = { scripts(), state(), mark(question, answer, points) -> { hits, via, reason }, noteHTML(), wire(el, onChange) } */
(function () {
  const PB = (window.PB = window.PB || {});
  const BASE = '../chemistry/js/';
  let scriptsP = null;
  function load(src) { return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  // the engine is small (about 20 KB); the model is only fetched by download()
  function scripts() {
    if (window.QuilioAI) return Promise.resolve(window.QuilioAI);
    return (scriptsP = scriptsP || load(BASE + 'fresh-ai-model.js?v=1').then(() => load(BASE + 'ai-engine.js?v=1')).then(() => window.QuilioAI).catch((e) => { scriptsP = null; throw e; }));
  }
  const A = () => window.QuilioAI || null;
  const tidyMsg = (m) => String(m || '').replace(/Chemistry AI/g, 'AI marker');
  function state() {
    const a = A(); if (!a) return { phase: 'none' };
    const s = a.state(), d = a.device();
    return Object.assign({}, s, { blocked: d && d.blocked ? tidyMsg(d.blocked) : '', phone: d && d.phone, ready: a.ready() });
  }
  const usable = () => { const s = state(); return !!(s.ready || s.saved || s.phase === 'saved' || s.phase === 'loading' || s.phase === 'ready'); };

  /* the question the AI is asked: one claim against the answer, after fixed worked examples (as Quilio's marker does) */
  const SYS = 'You check one claim against a student\'s physics answer. Answer yes only if the student\'s answer says the claim (in any words). ' +
    'If the claim is missing, different, or reversed, answer no. Reply with JSON only: {"made":"yes"} or {"made":"no"}.';
  const SHOTS = [
    ['The current is the same everywhere in a series circuit.', 'the current is used up by each lamp', 'no'],
    ['As the car speeds up the air resistance increases until it equals the driving force, so the resultant force is zero.', 'the resultant force becomes zero', 'yes'],
    ['The particles move faster when heated.', 'the particles hit the walls more often and with more force, so the pressure increases', 'no'],
    ['Heating the gas makes the molecules move faster so they collide with the walls harder and more often.', 'more frequent collisions with the walls', 'yes'],
    ['The wave slows down when it enters the glass so it bends towards the normal.', 'the speed of light decreases in glass', 'yes'],
    ['The magnet moves into the coil.', 'the magnetic field lines are cut by the coil, which induces an e.m.f.', 'no'],
    ['Energy is lost to the surroundings as heat because of friction in the moving parts.', 'some energy is dissipated as thermal energy', 'yes']
  ];
  const PREFILL = '{"made":"';
  const tidy = (s) => String(s == null ? '' : s).replace(/<[^>]+>/g, ' ').replace(/<\|/g, '<').replace(/"""/g, '"').replace(/\s+/g, ' ').trim();
  const clip = (s, n) => (s.length > n ? s.slice(0, n) + '…' : s);
  const turn = (answer, claim) => '<|im_start|>user\nStudent\'s answer: """' + answer + '"""\nClaim: ' + claim + '\nDoes the student\'s answer say this claim?<|im_end|>\n<|im_start|>assistant\n<think>\n\n</think>\n\n' + PREFILL;
  const HEAD = '<|im_start|>system\n' + SYS + '<|im_end|>\n' + SHOTS.map((x) => turn(x[0], x[1]) + x[2] + '"}<|im_end|>\n').join('');
  const claimOf = (p) => tidy(String(p).split('|')[0]).replace(/^\s*[BMACP]\d\s*/, '').replace(/\s*\(?(owtte|or equivalent)\)?\.?$/i, '');
  const readYes = (r) => { const t = String(r && typeof r === 'object' ? r.text : r || '').trim().toLowerCase(); return t.startsWith('y') ? true : t.startsWith('n') ? false : null; };

  async function mark(question, answer, pts) {
    const G = PB.grade, rule = G.fairPlay(answer, question);
    if (rule) return { hits: pts.map(() => false), via: 'rules', reason: rule };
    const hits = G.points(answer, pts);
    if (hits.every(Boolean)) return { hits, via: 'keywords', reason: 'Every point was found by key words.' };
    if (!usable()) return { hits, via: 'keywords', reason: state().blocked || 'The AI marker is not downloaded on this device, so key words were used. Check your answer against the mark scheme too.' };
    const a = A(), ans = clip(tidy(answer), 1500), t0 = Date.now();
    try {
      for (let i = 0; i < pts.length; i++) {
        if (hits[i]) continue;
        if (Date.now() - t0 > 25000) throw new Error('took too long');
        const r = await Promise.race([a.complete(HEAD + turn(ans, clip(claimOf(pts[i]), 300)), { max_tokens: 3, stop: ['"', '}', '\n'] }), new Promise((_, no) => setTimeout(() => no(new Error('took too long')), 25000))]);
        if (readYes(r) === true) hits[i] = true;
      }
      return { hits, via: 'ai', reason: '' };
    } catch (e) {
      return { hits: G.points(answer, pts), via: 'keywords', reason: 'The AI marker could not finish (' + tidyMsg(e && e.message).slice(0, 60) + '), so key words were used.' };
    }
  }

  /* the notice above written questions: what marks them, and the download button */
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3.5V7M9.5 12h.01M14.5 12h.01M9.5 15h5M3 11v3M21 11v3"/></svg>';
  function noteHTML() {
    const s = state();
    let body, btns = '';
    if (s.phase === 'none') body = 'Written answers are marked by key words. An AI marker that reads your sentences can run on this device.';
    else if (s.ready || s.phase === 'ready') body = 'The AI marker is ready. It reads your sentences against the mark scheme, on this device.';
    else if (s.saved || s.phase === 'saved' || s.phase === 'loading') body = 'The AI marker is downloaded. It starts when you submit your first written answer.';
    else if (s.phase === 'downloading' || s.phase === 'verifying') { const pc = s.total ? Math.round((100 * (s.loaded || 0)) / s.total) : 0; body = `Downloading the AI marker… ${pc}%<div class="ai-bar"><i style="width:${pc}%"></i></div>`; btns = '<button class="btn" type="button" data-ai="cancel">Cancel</button>'; }
    else if (s.blocked) body = s.blocked + ' Written answers are marked by key words.';
    else { body = 'Written answers are marked by key words. For better marking, download the AI marker: about 400 MB, once, shared with Fresh Chemistry. It runs on this device, so nothing you write leaves your browser.' + (s.phone ? ' On a phone, use Wi-Fi.' : '') + (s.error ? ' (Last try: ' + tidyMsg(s.error) + ')' : ''); btns = '<button class="btn primary" type="button" data-ai="dl">Download the AI marker</button>'; }
    return `<div class="ai-note card"><span class="ico">${ICON}</span><div><b>How written answers are marked</b><p>${body}</p>${btns ? `<div class="row">${btns}</div>` : ''}</div></div>`;
  }
  // keep a notice element up to date, and handle its buttons
  function wire(host) {
    const paint = () => { if (host.isConnected) host.innerHTML = noteHTML(); };
    host.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ai]'); if (!b) return;
      scripts().then((a) => { if (b.dataset.ai === 'dl') { a.download().then(() => a.load()).catch(() => {}).then(paint); paint(); } else if (b.dataset.ai === 'cancel') a.cancel(); });
    });
    paint();
    scripts().then((a) => { a.on(paint); a.check().catch(() => {}).then(paint); }).catch(paint);
  }
  PB.ai = { scripts, state, mark, noteHTML, wire };
})();

/* Physics Bites: the long video lessons, about 30 minutes each, that stop for questions (like Edpuzzle).
   A video is built in the browser from the topic's lesson (data/l/<id>.js: the school notes, derivation, worked examples,
   common mistakes and summary, all from Twistor), its questions (data/bank-*.js and the two quick questions) and fresh
   numbers from the question generators (js/gen-*.js). Every scene is drawn live: words and formulas on a dark screen,
   beside a moving diagram (js/art.js). The device's own voice reads it, with captions under the picture; without a
   voice the scenes are timed by their length.
   When a question comes, the video waits and the chat beside it asks: tap an option, or type a number (units are read,
   js/grade.js) or a sentence (marked by key words, or by the AI marker on the device, js/pb-ai.js).
   PB.video.mount(host, topic, { L, D, X }) -> stop()        Saved: pb-vid (where each video was left, and the score) */
(function () {
  const PB = (window.PB = window.PB || {});
  const MEDIA = window.PB_MEDIA || 'https://junyi-chai.github.io/fresh-media/';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* not saved */ } }
  };
  // a topic's video is built the same way every time (seeded by its id), so its narration can be recorded
  function seeded(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } let a = h >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  let rnd = Math.random;
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // the key of a spoken sentence in a recording
  const sayKey = (say) => { let h = 2166136261; for (const c of String(say).trim()) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
  const fmtT = (s) => { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60); return m + ':' + String(s % 60).padStart(2, '0'); };

  /* ---------- words: HTML to what is shown in captions and what is spoken ---------- */
  const scratch = document.createElement('div');
  const SUPW = { 2: ' squared', 3: ' cubed' };
  function walk(node, say) {
    let out = '';
    node.childNodes.forEach((n) => {
      if (n.nodeType === 3) { out += n.nodeValue; return; }
      if (n.nodeType !== 1) return;
      const tag = n.tagName;
      if (n.classList.contains('fr')) { const [a, b] = n.children; out += say ? ` ${walk(a, say)} over ${walk(b, say)} ` : `(${walk(a)})/(${walk(b)})`; return; }
      if (n.classList.contains('sq')) { out += say ? ` root of ${walk(n, say)} ` : `(${walk(n)})`; return; }
      if (tag === 'SUP') { const t = walk(n, say).trim(); out += say ? (SUPW[t] || (/^[−-]1$/.test(t) ? ' to the minus one' : ' to the power ' + t)) : '^' + t; return; }
      if (tag === 'SUB') { out += say ? ' ' + walk(n, say) : walk(n); return; }
      if (tag === 'BR') { out += ' '; return; }
      if (n.classList.contains('q0') || n.classList.contains('q1') || n.classList.contains('q2')) { out += say ? ', ' : '   '; return; }
      out += walk(n, say);
    });
    return out;
  }
  const plainOf = (html) => { scratch.innerHTML = html; return walk(scratch, false).replace(/\s+/g, ' ').trim(); };
  const SAYMAP = [[/(\d)\s*m\/s²/g, '$1 metres per second squared'], [/(\d)\s*m\/s\b/g, '$1 metres per second'], [/(\d)\s*km\/h\b/g, '$1 kilometres per hour'], [/(\d)\s*kg\/m³/g, '$1 kilograms per cubic metre'],
    [/(\d)\s*N\/m\b/g, '$1 newtons per metre'], [/(\d)\s*J\/kg\s*°C/g, '$1 joules per kilogram per degree'], [/(\d)\s*°C\b/g, '$1 degrees'], [/(\d)\s*Ω/g, '$1 ohms'], [/Ω/g, ' ohms'],
    [/(\d)\s*kWh\b/g, '$1 kilowatt hours'], [/(\d)\s*kJ\b/g, '$1 kilojoules'], [/(\d)\s*MJ\b/g, '$1 megajoules'], [/(\d)\s*J\b/g, '$1 joules'], [/(\d)\s*kW\b/g, '$1 kilowatts'], [/(\d)\s*W\b/g, '$1 watts'], [/(\d)\s*N\b/g, '$1 newtons'],
    [/(\d)\s*Pa\b/g, '$1 pascals'], [/(\d)\s*kPa\b/g, '$1 kilopascals'], [/(\d)\s*Hz\b/g, '$1 hertz'], [/(\d)\s*kg\b/g, '$1 kilograms'], [/(\d)\s*cm\b/g, '$1 centimetres'], [/(\d)\s*mm\b/g, '$1 millimetres'], [/(\d)\s*km\b/g, '$1 kilometres'],
    [/(\d)\s*m\b/g, '$1 metres'], [/(\d)\s*s\b/g, '$1 seconds'], [/(\d)\s*V\b/g, '$1 volts'], [/(\d)\s*mA\b/g, '$1 milliamps'], [/(\d)\s*A\b/g, '$1 amps'], [/(\d)\s*C\b/g, '$1 coulombs'], [/(\d)\s*K\b/g, '$1 kelvin'], [/(\d)\s*eV\b/g, '$1 electronvolts'],
    [/×\s*10\^?([−-]?\d+)/g, ' times ten to the $1'], [/×/g, ' times '], [/÷/g, ' divided by '], [/≈/g, ' is about '], [/=/g, ' equals '], [/→|⟶|⟹|⇒/g, ' gives '], [/∝/g, ' is proportional to '], [/±/g, ' plus or minus '],
    [/Δ/g, ' delta '], [/λ/g, ' lambda '], [/ρ/g, ' rho '], [/θ/g, ' theta '], [/ω/g, ' omega '], [/μ/g, ' micro '], [/ε/g, ' epsilon '], [/φ/g, ' phi '], [/σ/g, ' sigma '], [/α/g, ' alpha '], [/β/g, ' beta '], [/γ/g, ' gamma '], [/π/g, ' pi '], [/τ/g, ' tau '],
    [/²/g, ' squared'], [/³/g, ' cubed'], [/⁻¹/g, ' to the minus one'], [/½/g, ' a half '], [/(\s)−(\s)/g, '$1minus$2'], [/−(\d)/g, 'minus $1'], [/(\w)\s*\/\s*(\w)/g, '$1 over $2'], [/[()]/g, ' '], [/\s+/g, ' ']];
  const sayOf = (html) => { scratch.innerHTML = html; let s = walk(scratch, true); SAYMAP.forEach(([a, b]) => { s = s.replace(a, b); }); return s.trim(); };
  const words = (s) => (String(s).match(/\S+/g) || []).length;
  // split HTML into sentences (formulas and tags stay whole)
  const sentences = (html) => String(html).split(/(?<=[.!?])(?:<\/b>)?\s+(?=[A-Z“"(<])/).map((s) => s.trim()).filter(Boolean)
    .map((s, i, a) => s).reduce((acc, s) => { if (acc.length && plainOf(acc[acc.length - 1]).length < 40) acc[acc.length - 1] += ' ' + s; else acc.push(s); return acc; }, []);
  const balance = (h) => { // close a <b> split across sentences
    const o = (h.match(/<b>/g) || []).length, c = (h.match(/<\/b>/g) || []).length; return o > c ? h + '</b>' : c > o ? '<b>' + h : h; };

  /* ---------- the voice ---------- */
  const VO = { ok: typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined', on: store.get('pb-vo', true), rate: store.get('pb-rate', 1), voice: null };
  function pickVoice() {
    if (!VO.ok) return; const vs = speechSynthesis.getVoices(); if (!vs.length) return;
    const en = vs.filter((v) => /^en[-_]/i.test(v.lang));
    const like = ['Google UK English Female', 'Google UK English Male', 'Microsoft Libby', 'Microsoft Sonia', 'Serena', 'Daniel', 'Samantha', 'Karen', 'Google US English', 'Microsoft Aria', 'Microsoft Jenny'];
    VO.voice = like.map((n) => en.find((v) => v.name.includes(n))).find(Boolean) || en.find((v) => /GB/i.test(v.lang)) || en[0] || null;
  }
  if (VO.ok) { pickVoice(); speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', pickVoice); }
  const hasVoice = () => VO.ok && VO.on && (VO.voice || speechSynthesis.getVoices().length > 0);

  /* ---------- building the video ---------- */
  // the picture beside a section follows what it is about (first match wins; otherwise the topic's own)
  const ART_WORDS = [['renewable|fossil fuel|power station|energy resource', 'resources'], ['hooke|spring constant|extension|elastic', 'spring'], ['pendulum|simple harmonic|oscillat|amplitude', 'shm'], ['spring', 'spring'], ['lens|focal|magnif', 'lens'],
    ['refract|snell|critical angle|total internal|optical fibre', 'refract'], ['interfer|double.slit|diffraction|grating|coherent|path difference', 'interf'], ['doppler|redshift|siren', 'doppler'],
    ['photon|photoelectric|work function|threshold frequency', 'photon'], ['energy level|spectrum|spectral|emission line|absorption line', 'levels'],
    ['nucle|decay|half.life|radioactiv|isotope|alpha|beta|gamma ray|fission|fusion', 'decay'], ['quark|lepton|hadron|baryon|meson', 'quarks'],
    ['capacitor|capacitance|dielectric', 'capacitor'], ['coil|induc|faraday|lenz|generator|transformer|flux', 'coil'], ['magnet|solenoid|field line|tesla|lorentz', 'magnet'],
    ['electric field|charge|coulomb|potential|gauss|electron', 'efield'], ['circuit|resist|current|voltage|ohm|battery|e\\.m\\.f|emf|kirchhoff', 'circuit'],
    ['orbit|planet|satellite|kepler|gravitational field|moon', 'orbit'], ['galax|universe|hubble|big bang|cosmolog', 'cosmos'], ['star|luminosity|stefan|wien|black.body|black body', 'star'],
    ['gas|molecule|pressure of a gas|boyle|kinetic theory|ideal gas|mean free', 'gas'], ['temperature|thermal|heat|conduct|convect|radiat|insulat|specific heat|latent', 'heat'],
    ['pressure|fluid|liquid|buoyan|upthrust|density|bernoulli|float', 'pressure'], ['moment|torque|pivot|lever|equilibrium|centre of mass|rotat|rolling|angular', 'moments'],
    ['circular|centripetal|around a circle|radian', 'circle'], ['projectile|thrown|launched|trajectory', 'projectile'], ['wave|wavelength|frequency|sound|ultrasound|string|resonan', 'wave'],
    ['vector|component|resolv|relative velocity|frame', 'vectors'], ['stress|strain|young modulus|material|wire', 'material'], ['energy|work done|power|efficien|kinetic|potential energy', 'energy'],
    ['velocity|accelerat|speed|motion|displacement|suvat|graph', 'motion'], ['force|newton|momentum|collision|impulse|friction|weight|mass', 'forces']].map(([w, a]) => [new RegExp('\\b(' + w + ')', 'i'), a]);
  // a very long sentence (a list run together with semicolons) is shown and read in parts
  const longSplit = (h) => { if (plainOf(h).length < 240 || !/;\s/.test(h)) return [h]; const out = []; let cur = ''; h.split(/(?<=;)\s+/).forEach((x) => { if (cur && plainOf(cur + ' ' + x).length > 200) { out.push(cur); cur = x; } else cur = cur ? cur + ' ' + x : x; }); if (cur) out.push(cur); return out.map(balance); };
  function artFor(text, dflt) { const p = String(text).replace(/<[^>]+>/g, ' '); for (const [re, a] of ART_WORDS) if (re.test(p) && PB.art.names.includes(a)) return a; return dflt; }
  // a symbol as the voice should read it ("a" alone would be read as the word "a")
  const symSay = (html) => { const v = sayOf(html).trim(); return ({ a: 'ay', A: 'capital ay' })[v] || v; };
  // the pause after each sentence (s): short between sentences, longer after a key point, a formula or a summary line
  const PAUSE_END = { title: 1.0, plan: 1.0, text: 1.0, eq: 1.4, legend: 1.5, explain: 1.4, box: 1.6, derive: 1.3, worked: 1.4, mistake: 1.6, keys: 1.6, q: 0.3, try: 0.3, sim: 0.3, end: 0 };
  function pauseFor(s, i) {
    const last = i === s.beats.length - 1;
    if (s.k === 'keys' || (s.k === 'legend' && i > 0)) return last ? 1.6 : 1.2;
    if (s.k === 'mistake' && !last) return 1.0;
    if (s.k === 'demo') return last ? 1.4 : 1.0; // time to watch what just changed
    return last ? (PAUSE_END[s.k] != null ? PAUSE_END[s.k] : 1.0) : 0.65;
  }

  /* what a question is about, as stemmed words: a question is only asked once the video has explained its words */
  const STOP = new Set(('the a an and or of to in on at by for from with into onto as is are was were be been being it its this that these those there their they them then than so such ' +
    'what which who whom whose when where why how much many more most less least each every any some all both either neither not no nor do does did done has have had can could will would ' +
    'shall should may might must use used using find calculate work out answer give state show explain describe suggest value values your you one two three four five first second third ' +
    'same other another also only just very about after before over under between up down off again once here own per way like make made get gets got take takes given shown below above ' +
    'figure diagram assume ignore correct best following statement true false describes does happen happens').split(' '));
  const stem = (w) => { w = w.replace(/ies$/, 'y').replace(/([^s])s$/, '$1'); if (w.length > 4) w = w.replace(/(ing|ed|es|e)$/, ''); return w.slice(0, 6); };
  const toks = (h) => [...new Set((plainOf(h).toLowerCase().match(/[a-z]+/g) || []).filter((w) => w.length > 2 && !STOP.has(w)).map(stem))];
  const seedOf = (str) => Math.floor(seeded(str)() * 2147483647);

  function compose(t, L, D, X, saved) {
    rnd = seeded(t.id + '#v2');
    const S = [], chapters = [];
    const art0 = PB.art.forTopic(t.id), art1 = PB.art.alt(art0);
    let ch = -1, chArt = art0;
    // a chapter is a mark on the timeline (no title card: the screens carry their own headings)
    const chap = (title, art) => { ch++; chArt = art || (ch % 2 ? art1 : art0); chapters.push({ title, at: S.length }); };
    const add = (s) => { s.ch = ch; s.art = s.art || chArt; S.push(s); };
    const EX0 = ((window.PB_EX || {})[t.id] || {}).sec || [];
    // sections added for the syllabus (add) bring their own explanation; the others take data/ex's in order (o, as data/demo counts them)
    const EX = []; { let j = 0; (L.sec || []).forEach((sec) => { EX.push(sec.add ? { ex: sec.ex || [], leg: sec.leg || [], o: -1 } : Object.assign({ o: j }, EX0[j++] || {})); }); }
    const nOrig = EX.filter((x) => x.o >= 0).length;
    const DEMO = (window.PB_DEMO || {})[t.id] || [];

    /* what has been taught so far: every question asked is about words the video has already explained */
    const secTxt = (L.sec || []).map((sec, i) => [sec.h].concat(sec.p || [], sec.eq || '', sec.box || '', sec.warn || '', (EX[i] || {}).ex || [], ((EX[i] || {}).leg || []).map((g) => g.m)).join(' '));
    const bags = [[t.t, L.big || esc(t.d)].join(' ')].concat(secTxt).map((x) => new Set(toks(x))); // bags[0] the introduction, bags[i + 1] section i
    const df = {}; bags.forEach((b) => b.forEach((w) => { df[w] = (df[w] || 0) + 1; }));
    const wt = (w) => (df[w] ? Math.log(1 + bags.length / df[w]) : 1.2);
    const taught = new Set(bags[0]);
    const teach = (...h) => h.forEach((x) => toks(x).forEach((w) => taught.add(w)));
    const cover = (q) => { let a = 0, b = 0; for (const w of q.w) { const x = wt(w); b += x; if (taught.has(w)) a += x; } return b ? a / b : 0; };
    const fit = (q, j) => { let a = 0; for (const w of q.w) if (bags[j].has(w)) a += wt(w); return a; };

    /* question pools: the lesson's own questions and the generators' templates */
    const MCS = [].concat(
      (D.qs || []).map((q) => ({ type: 'mc', d: 1, html: esc(q.q), opts: q.o.map(esc), k: q.a, why: esc(q.e), whyOpt: (q.w || []).map(esc) })),
      X.filter((x) => x.t === 'mc').map((x) => ({ type: 'mc', d: x.d || 2, html: x.q, opts: x.o, k: x.k, why: x.w, fig: x.f })));
    MCS.forEach((q) => { q.w = toks(q.html + ' ' + q.opts[q.k]); });
    const conv = (g, j) => !g ? null : g.kind === 'mc'
      ? { type: 'mc', d: LV[j], j, html: esc(g.q), opts: g.o.map(esc), k: g.k, why: esc(g.w || ''), gid: g.id }
      : { type: 'num', d: LV[j], j, html: esc(g.q), n: g.n, u: g.u || '', steps: (g.steps || []).map(esc), why: esc(g.w || ''), gid: g.id };
    const LV = (PB.genLevels && PB.genLevels(t.id)) || [];
    const TM = LV.map((d, j) => { const g = conv(PB.buildQ(t.id, j, seedOf(t.id + '#probe' + j)), j); return g && Object.assign(g, { w: toks(g.html) }); }).filter(Boolean);
    const asked = new Set(), uses = {}, seen = [];
    let gs = 0;
    // the best question for now: about what has been taught, no harder than maxD, and (with j) about section j
    function pick({ j, maxD = 1, kind, need = 0.62 }) {
      const ok = [];
      for (const q of MCS.concat(TM)) {
        if (q.d > maxD || (kind && q.type !== kind) || (!q.gid && asked.has(q.html))) continue;
        if (q.home == null) { q.home = 0; let best = 0; bags.forEach((_, k) => { const f = fit(q, k); if (f > best) { best = f; q.home = k; } }); }
        if (j != null && q.home !== j) continue; // a check after a section is about that section
        const c = cover(q), f = j != null ? fit(q, j) : 1;
        // and not much like a question already asked
        const like = seen.reduce((m, a) => Math.max(m, q.w.filter((w) => a.has(w)).length / (q.w.length || 1)), 0);
        if (c >= need && f > 0) ok.push({ q, s: Math.min(f, 6) + 3 * c - (q.d - 1) - 3 * like - (q.gid ? 0.8 * (uses[q.j] || 0) : 0) + rnd() * 0.4 });
      }
      ok.sort((a, b) => b.s - a.s);
      for (const { q } of ok) {
        if (!q.gid) { asked.add(q.html); seen.push(new Set(q.w)); return q; }
        for (let n = 0; n < 6; n++) { const g = conv(PB.buildQ(t.id, q.j, seedOf(t.id + '#g' + (gs++))), q.j); if (g && !asked.has(g.html)) { asked.add(g.html); seen.push(new Set(q.w)); uses[q.j] = (uses[q.j] || 0) + 1; return g; } }
      }
      return null;
    }
    const demoScene = (d) => {
      add({ k: 'demo', demo: d, beats: d.steps.map((st) => ({ html: st.note, say: st.say, do: st.do || [], wait: st.wait || 0 })) });
      teach(...d.steps.map((st) => st.say));
    };
    const ask = (q, lead) => { if (!q) return; add({ k: 'q', q, beats: [{ say: lead || 'Your turn. Answer in the chat.' }] }); };
    const est = () => S.reduce((a, s) => a + sceneSecs(s, 1), 0);

    /* 1. introduction */
    chap('Introduction', art0);
    const big = sentences(L.big || esc(t.d));
    add({ k: 'title', sub: L.big || esc(t.d), beats: [{ say: `Welcome. This lesson is all about ${plainOf(t.t)}.` }].concat(big.map((h) => ({ say: sayOf(h) }))) });
    const plan = { k: 'plan', ch, art: art0, beats: [] }; S.push(plan);
    ask(pick({ j: 1, maxD: 1, kind: 'mc', need: 0 }), 'Before we start, a warm-up question. Have a go, even if you are not sure.');

    /* 2. the notes, section by section, each followed by an easy question on that section */
    (L.sec || []).forEach((sec, i) => {
      const xs = EX[i] || {};
      chap(sec.h, artFor([sec.h].concat(sec.p || [], xs.ex || []).join(' '), i % 2 ? art1 : art0));
      (sec.p || []).forEach((p) => {
        const ss = [].concat(...sentences(p).map(longSplit));
        // up to four sentences on a screen, and no more than fits beside the picture
        const parts = [[]]; let len = 0;
        ss.forEach((h) => { const n = plainOf(h).length; const cur = parts[parts.length - 1]; if (cur.length && (cur.length === 4 || len + n > 430)) { parts.push([]); len = 0; } parts[parts.length - 1].push(h); len += n; });
        for (const pt of parts) {
          const part = pt.map(balance);
          add({ k: 'text', head: sec.h, beats: part.map((h) => ({ html: h, say: sayOf(h) })) });
        }
      });
      if (sec.eq) add({ k: 'eq', head: sec.h, eq: sec.eq, beats: [{ say: 'In symbols:' }, { say: sayOf(sec.eq) }] });
      // what each letter in the formula stands for, one at a time
      if (sec.eq && (xs.leg || []).length) add({ k: 'legend', head: sec.h, eq: sec.eq, leg: xs.leg,
        beats: [{ say: 'Here is what each letter stands for.' }].concat(xs.leg.map((g) => ({ html: `${g.s} is ${g.m}${g.u ? ', in ' + g.u : ''}.`, say: symSay(g.s) + ' is ' + sayOf(g.m) + (g.us ? ', measured in ' + g.us : '') + '.' }))) });
      // the same idea again, in plainer and more specific words
      // (split like the notes, so the words always fit beside the picture and never run under it)
      if ((xs.ex || []).length) {
        const parts = [[]]; let len = 0;
        xs.ex.forEach((h) => { const n = plainOf(h).length; if (parts[parts.length - 1].length && len + n > 400) { parts.push([]); len = 0; } parts[parts.length - 1].push(h); len += n; });
        parts.forEach((pt, j) => add({ k: 'explain', head: sec.h, cont: j > 0, beats: (j ? [] : [{ say: 'In other words.' }]).concat(pt.map((h) => ({ html: h, say: sayOf(h) }))) }));
      }
      if (sec.beyond) add({ k: 'box', tone: 'tip', beats: [{ html: sec.beyond + ': good to know, but not examined.', say: sayOf(sec.beyond) + '. Good to know, but it is not examined.' }] });
      if (sec.box) add({ k: 'box', tone: 'tip', beats: sentences(sec.box).map(balance).map((h) => ({ html: h, say: sayOf(h) })) });
      if (sec.warn) add({ k: 'box', tone: 'warn', beats: sentences(sec.warn).map(balance).map((h) => ({ html: h, say: sayOf(h) })) });
      if (i === 1 && t.sim && PB.sims[t.sim]) add({ k: 'sim', sim: t.sim, beats: [{ say: 'Now try it yourself. Play with the simulation under the video, then press continue.' }] });
      // the idea shown working: a simulation or a moving graph, driven while the narrator explains what to watch and why
      DEMO.filter((d) => Math.min(d.after, nOrig - 1) === xs.o).forEach(demoScene);
      teach(secTxt[i]);
      ask(pick({ j: i + 1, maxD: 1 }) || pick({ j: i + 1, maxD: 2 }), ['Quick check. Answer in the chat.', 'Your turn: try this one.', 'Let us check that has sunk in.', 'Pause and think. Answer in the chat.'][i % 4]);
    });
    if (t.sim && PB.sims[t.sim] && (L.sec || []).length < 2) add({ k: 'sim', sim: t.sim, beats: [{ say: 'Now try it yourself. Play with the simulation under the video, then press continue.' }] });

    /* 3. derivation */
    if ((L.derive || []).length) {
      chap('Where the equation comes from');
      L.derive.forEach((d, i) => add({ k: 'derive', i, n: L.derive.length, d, beats: [{ say: `Step ${i + 1}. ` + sayOf(d.say) }].concat(d.eq ? [{ say: sayOf(d.eq) }] : []).concat(d.why ? [{ say: sayOf(d.why) }] : []) }));
      teach(...L.derive.map((d) => [d.say, d.eq || '', d.why || ''].join(' ')));
      ask(pick({ maxD: 2 }), 'Now use it. Answer in the chat.');
    }

    /* 4. worked examples: try first, then watch */
    chap('Worked examples');
    const worked = [].concat(L.worked || [], (D.ideas || []).filter((x) => x.x).map((x) => ({ q: x.x.q, steps: x.x.s, ans: x.x.a })), (L.exam || []).map((e) => ({ q: e.q, steps: e.sol, ans: '' })));
    const workedScene = (w) => {
      add({ k: 'try', q: { type: 'try', html: w.q, n: w.n, u: w.u }, beats: [{ say: 'Here is a question. Try it first: work it out on paper' + (w.n != null ? ' and type your answer in the chat.' : ', then press continue.') }] });
      // a long solution goes over more than one screen (the same sentences, so recordings still match)
      const cost = (h) => plainOf(h).length + 40, pages = [[]]; let used = cost(w.q);
      w.steps.forEach((h) => { const c = cost(h); if (pages[pages.length - 1].length && used + c > 620) { pages.push([]); used = 0; } pages[pages.length - 1].push(h); used += c; });
      let from = 0;
      pages.forEach((st, pi) => {
        const last = pi === pages.length - 1;
        add({ k: 'worked', w: Object.assign({}, w, { steps: st, ans: last ? w.ans : '', cont: pi > 0, from }), beats: (pi ? [] : [{ say: 'Here is how to do it.' }]).concat(st.map((h) => ({ say: sayOf(h) }))).concat(last && w.ans ? [{ say: 'So the answer is ' + sayOf(w.ans) }] : []) });
        from += st.length;
      });
      teach(w.q, ...w.steps);
    };
    // the lesson's own examples (in order: one may build on the one before), then generated ones on what has been taught
    worked.slice(0, 4).forEach(workedScene);
    const genWorked = (d) => { const g = pick({ maxD: d, kind: 'num', need: 0.65 }); if (!g) return null; return { q: g.html, steps: g.steps, ans: esc(PB.sf(g.n, 3) + (g.u ? ' ' + g.u : '')), n: g.n, u: g.u }; };
    for (let d = 1; d <= 2; d++) { const w = genWorked(d); if (w) workedScene(w); }

    /* 5. common mistakes */
    if ((L.mistakes || []).length) {
      chap('Common mistakes');
      L.mistakes.forEach(([a, b]) => add({ k: 'mistake', a, b, beats: [{ say: 'A common mistake: ' + sayOf(a) }, { say: 'Instead: ' + sayOf(b) }] }));
      teach(...L.mistakes.map(([a, b]) => a + ' ' + b));
      ask(pick({ maxD: 2 }), 'Do not fall into the trap. Answer in the chat.');
    }

    /* 6. exam-style questions, part by part: the two that best fit what was taught, not the hardest */
    const sqs = shuffle(X.filter((x) => x.t === 'sq')).map((x) => ({ x, c: cover({ w: toks([x.q].concat(x.p.map((p) => p.q)).join(' ')) }) }))
      .filter((o) => o.c >= 0.6).sort((a, b) => ((a.x.d || 2) > 2) - ((b.x.d || 2) > 2) || b.c - a.c).map((o) => o.x);
    const pickSq = [sqs.slice(0, 3).find((x) => x.p.some((p) => !p.n)), ...sqs].filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).slice(0, 2);
    if (pickSq.length) {
      chap('Exam practice');
      pickSq.forEach((x, j) => x.p.forEach((p, i) => add({ k: 'q', q: Object.assign({ type: p.n ? 'part' : 'written', stem: x.q, html: p.q, m: p.m, ms: p.ms, a: p.a, w: p.w, fig: x.f }, p.n ? { ns: p.n, u: p.u, ord: p.ord } : {}),
        beats: [{ say: i === 0 ? `Exam question ${j + 1}. ` + sayOf(x.q) + ' ' + sayOf(p.q) : sayOf(p.q) }] })));
    }

    /* 7. more practice on what was taught, until the lesson is about 30 minutes */
    let extra = 0;
    if (est() < 25 * 60) chap('More practice');
    while (est() < 25 * 60 && extra < 14) {
      extra++;
      if (extra % 2) { const w = genWorked(2); if (w) workedScene(w); else ask(pick({ maxD: 2 })); }
      else ask(pick({ maxD: 2 }), 'Your turn again.');
    }

    /* 8. quick fire and summary */
    chap('Quick fire');
    ['Quick fire round. Three fast questions. Question one.', 'Question two.', 'Last one.'].forEach((lead, i) => ask(pick({ maxD: 1, kind: i === 1 ? 'mc' : null }) || pick({ maxD: 2 }), lead));
    chap('Summary');
    const keys = (L.keys || []).length ? L.keys : (D.ideas || []).map((x) => x.h);
    // long summaries go over two screens (the same sentences, so recordings still match)
    const kc = keys.reduce((a, h) => a + plainOf(h).length + 40, 0), half = kc > 640 ? Math.ceil(keys.length / 2) : keys.length;
    [keys.slice(0, half), keys.slice(half)].forEach((ks, pi) => { if (ks.length) add({ k: 'keys', keys: ks, lead: pi ? 0 : 1, from: pi ? half : 0, beats: (pi ? [] : [{ say: 'To sum up.' }]).concat(ks.map((h) => ({ say: sayOf(h) }))) }); });
    add({ k: 'end', beats: [{ say: 'That is the end of the lesson. Well done for sticking with it.' }] });

    plan.beats = [{ say: 'Here is the plan for this lesson.' }].concat([{ say: chapters.slice(1).map((c) => plainOf(c.title)).join('. ') + '.' }]);
    plan.list = chapters.slice(1).map((c) => c.title);
    S.forEach((sc) => sc.beats.forEach((b, i) => { b.p = pauseFor(sc, i) + (b.wait || 0); }));
    rnd = Math.random;
    return { S, chapters };
  }
  // how long a scene takes, in seconds (the timeline and the "about 30 minutes")
  const QSECS = { mc: 40, num: 60, part: 70, written: 100, try: 50 };
  // with a recording, a sentence lasts as long as its clip; otherwise it is guessed from its words
  let REC = null;
  function beatSecs(b, rate) {
    rate = rate || VO.rate || 1;
    const c = REC && rate === (VO.rate || 1) && REC.m[sayKey(b.say || '')];
    return (c ? c[1] / rate : 0.25 + words(b.say || '') / 2.55 / rate) + (b.p != null ? b.p : 0.3) / rate;
  }
  function sceneSecs(s, rate) {
    const talk = s.beats.reduce((a, b) => a + beatSecs(b, rate), 0) + 0.6;
    if (s.k === 'q' || s.k === 'try') return talk + (QSECS[s.q.type] || 45);
    if (s.k === 'sim') return talk + 60;
    return talk;
  }

  /* ---------- what each scene shows ---------- */
  function layer(s, t) {
    const B = (i, html, cls, tag) => `<${tag || 'div'} class="b ${cls || ''}" data-b="${i}">${html}</${tag || 'div'}>`;
    switch (s.k) {
      case 'title': return `<div class="vs vs-title"><p class="kick">${esc(((PB.app && PB.app.COURSES[t.course]) || { name: 'IGCSE' }).name)} Physics · Topic ${t.n}</p><h2>${esc(t.t)}</h2><p class="sub b" data-b="1">${s.sub}</p></div>`;
      case 'plan': return `<div class="vs vs-plan"><p class="kick">In this lesson</p><ol>${s.list.map((c, i) => `<li class="b" data-b="1" style="transition-delay:${i * 0.12}s">${c}</li>`).join('')}</ol></div>`;
      case 'text': return `<div class="vs vs-text"><p class="kick">${s.head}</p><p class="flow">${s.beats.map((b, i) => B(i, b.html, '', 'span')).join(' ')}</p></div>`;
      case 'eq': return `<div class="vs vs-eq"><p class="kick">${s.head}</p>${B(1, s.eq, 'big m')}</div>`;
      case 'legend': return `<div class="vs vs-leg${s.leg.length > 5 ? ' many' : ''}"><p class="kick">${s.head} · what the letters mean</p><div class="m big">${s.eq}</div><ul>${s.leg.map((g, i) => `<li class="b" data-b="${i + 1}"><span class="sym m">${g.s}</span><span class="mean">${g.m}</span>${g.u ? `<span class="unit">${g.u}</span>` : ''}</li>`).join('')}</ul></div>`;
      case 'explain': { const o = s.cont ? 0 : 1; return `<div class="vs vs-ex"><p class="kick"><span class="bulb" aria-hidden="true"></span>In other words</p><div class="flow">${s.beats.slice(o).map((b, i) => B(i + o, b.html, '', 'p')).join('')}</div></div>`; }
      case 'box': return `<div class="vs vs-box ${s.tone}"><span class="ic">${s.tone === 'warn' ? '!' : '★'}</span><p>${s.beats.map((b, i) => B(i, b.html, 'in', 'span')).join(' ')}</p></div>`;
      case 'derive': return `<div class="vs vs-der"><p class="kick">Derivation · step ${s.i + 1} of ${s.n}</p>${B(0, s.d.say, 'say', 'p')}${s.d.eq ? B(1, s.d.eq, 'big m') : ''}${s.d.why ? B(s.d.eq ? 2 : 1, s.d.why, 'why', 'p') : ''}</div>`;
      case 'try': return `<div class="vs vs-try"><p class="kick">Try it first</p><p class="wq">${s.q.html}</p><p class="go">Work it out, then answer in the chat</p></div>`;
      case 'worked': { const o = s.w.cont ? 0 : 1; return `<div class="vs vs-work"><p class="kick">Worked example${s.w.cont ? ', continued' : ''}</p>${s.w.cont ? '' : `<p class="wq">${s.w.q}</p>`}<ol start="${(s.w.from || 0) + 1}">${s.w.steps.map((h, i) => B(i + o, h, '', 'li')).join('')}</ol>${s.w.ans ? B(s.w.steps.length + o, 'Answer: ' + s.w.ans, 'wa', 'p') : ''}</div>`; }
      case 'mistake': return `<div class="vs vs-mis"><p class="kick">Common mistake</p><p class="wrong">${s.a}</p>${B(1, s.b, 'fix', 'p')}</div>`;
      case 'keys': return `<div class="vs vs-keys"><p class="kick">Key points</p><ol start="${(s.from || 0) + 1}">${s.keys.map((h, i) => B(i + (s.lead || 0), h, '', 'li')).join('')}</ol></div>`;
      case 'q': { const qt = `<span class="ic">?</span><p class="kick">${s.q.type === 'part' || s.q.type === 'written' ? 'Exam question' : 'Your turn'}</p>${s.q.stem ? `<p class="stem">${s.q.stem}</p>` : ''}<p class="qq">${s.q.html}</p><p class="go">Answer in the chat</p>`;
        // a question that comes with its own graph or diagram shows it beside the words (under them on a phone)
        return s.q.fig ? `<div class="vs vs-q has-fig"><div class="qt">${qt}</div><figure class="vq-fig">${s.q.fig}</figure></div>` : `<div class="vs vs-q">${qt}</div>`; }
      case 'demo': return `<div class="vs vs-demo"><div class="vd-sim"></div><div class="vd-side"><p class="kick"><span class="eye" aria-hidden="true"></span>Watch</p><h3>${s.demo.title}</h3><ol>${s.beats.map((b, i) => B(i, b.html, '', 'li')).join('')}</ol></div></div>`;
      case 'sim': return `<div class="vs vs-chap"><span>Try it yourself</span><h2>${esc(PB.sims[s.sim].title)}</h2><p class="sub">The simulation is under the video. Press continue when you are ready.</p></div>`;
      case 'end': return `<div class="vs vs-end"><p class="kick">Lesson complete</p><h2>Well done.</h2><p class="sub" id="vpEndScore"></p></div>`;
    }
    return '';
  }
  /* each sentence gets the picture its words call for (js/pics.js): kept while the next sentences name nothing new, carried
     on through the screens of one section of notes, and the scene's first picture fills the sentences before it.
     Boxes and mistakes that name something get the picture beside them. Anything else keeps the topic's diagram. */
  const PIC_KIND = { text: 1, eq: 1, explain: 1, box: 1, mistake: 1 };
  function givePictures(S, lvl) {
    if (!PB.pics) return;
    let carry = null, carryCh = -1;
    S.forEach((s) => {
      if (!PIC_KIND[s.k]) { carry = null; return; }
      if (s.ch !== carryCh) carry = null;
      let cur = (s.k === 'text' || s.k === 'eq' || s.k === 'explain') ? carry : null, first = null;
      const own = s.k === 'mistake' ? [s.a, s.b] : null;
      s.beats.forEach((b, i) => { const m = PB.pics.match((own ? own[Math.min(i, 1)] : '') + ' ' + (b.html || '') + ' ' + (b.say || ''), lvl); if (m) { cur = m; if (!first) first = m; } b.pic = cur; });
      const lead = first || cur; if (!lead) return;
      s.beats.forEach((b) => { if (!b.pic) b.pic = lead; });
      s.pic = lead; if (s.k === 'box' || s.k === 'mistake') s.mode = 'side';
      carry = s.beats[s.beats.length - 1].pic; carryCh = s.ch;
    });
  }
  const MODE = { title: 'full', plan: 'full', demo: 'plain', text: 'side', eq: 'side', legend: 'bg', explain: 'side', box: 'bg', derive: 'bg', try: 'bg', worked: 'bg', mistake: 'bg', keys: 'bg', q: 'bg', sim: 'full', end: 'full' };

  /* ---------- the player ---------- */
  const ICON = {
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 7l-5 5 5 5M18 7l-5 5 5 5"/></svg>',
    fwd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 7l5 5-5 5M13 7l5 5-5 5"/></svg>',
    vol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>',
    full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  // the steps of a demonstration: { set: { 'slider label': value }, secs }, { choose: 'option' }, { press: 'button text' }
  // (choices and presses wait for any slider moved in the same step to arrive, as a slider move can reset a run)
  function act(ctl, list, anim) {
    let after = 0;
    (list || []).forEach((a) => {
      if (a.set) Object.keys(a.set).forEach((n) => { const secs = anim ? (a.secs != null ? a.secs : 1.2) : 0; ctl.set(n, a.set[n], secs); after = Math.max(after, secs); });
    });
    const rest = () => (list || []).forEach((a) => { if (a.choose != null) ctl.choose(a.choose); if (a.press) ctl.press(a.press); });
    if (after) setTimeout(rest, after * 1000 + 60); else rest();
  }
  function mount(host, t, deps) {
    const saved = store.get('pb-vid', {}), mine = saved[t.id] || null;
    REC = null;
    const { S, chapters } = compose(t, deps.L, deps.D, deps.X || [], mine);
    givePictures(S, /^gcse-/.test(t.id) ? 'ig' : /^oly-/.test(t.id) ? 'ol' : 'al');
    // the recorded narration (Kokoro, voice af_heart, as Vertex Maths): audio/<id>.js gives each sentence's clip in the MP3
    const rec = (window.PB_AUD || {})[t.id];
    REC = rec && rec.m ? rec : null;
    let aud = null, audPoll = 0;
    if (REC) { aud = new Audio(MEDIA + 'subjects/physics-bites/audio/' + t.id + '.mp3?h=' + (REC.h || '')); aud.preload = 'auto'; }
    PB.video.last = { id: t.id, says: S.flatMap((s) => s.beats.map((b) => b.say || '')), scenes: S };
    // the timeline: where each scene starts
    const starts = []; let tot = 0; S.forEach((s) => { starts.push(tot); tot += sceneSecs(s); });
    const nQ = S.filter((s) => s.k === 'q' || (s.k === 'try' && s.q.n != null)).length;

    host.innerHTML = `<div class="vp">
      <div class="vp-main">
        <div class="vp-stage" tabindex="0" aria-label="Video lesson: ${esc(t.t)}"><canvas class="vp-cv" aria-hidden="true"></canvas><div class="vp-layer"></div>
          <button class="vp-big" type="button" aria-label="Play">${ICON.play}</button></div>
        <div class="vp-cap" aria-live="off"></div>
        <div class="vp-bar">
          <button class="vp-b" data-a="play" aria-label="Play">${ICON.play}</button>
          <button class="vp-b" data-a="back" aria-label="Back one scene">${ICON.back}</button>
          <button class="vp-b" data-a="fwd" aria-label="Next scene">${ICON.fwd}</button>
          <div class="vp-track" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" aria-valuemax="${Math.round(tot)}"><div class="vp-fill"></div>
            ${S.map((s, i) => (s.k === 'q' || s.k === 'try') ? `<i class="vp-mk" data-i="${i}" style="left:${(starts[i] / tot) * 100}%"></i>` : '').join('')}</div>
          <span class="vp-time">0:00 / ${fmtT(tot)}</span>
          <button class="vp-b" data-a="vo" aria-label="Voice on or off">${VO.on ? ICON.vol : ICON.mute}</button>
          <button class="vp-b vp-rate" data-a="rate" aria-label="Speed">${VO.rate}×</button>
          <button class="vp-b" data-a="cc" aria-label="Captions on or off">CC</button>
          <button class="vp-b" data-a="ch" aria-label="Chapters">${ICON.list}</button>
          <button class="vp-b" data-a="full" aria-label="Full screen">${ICON.full}</button>
        </div>
        <div class="vp-chaps" hidden>${chapters.map((c, i) => `<button type="button" data-ch="${i}"><span>${fmtT(starts[c.at])}</span>${c.title}</button>`).join('')}</div>
        <div class="vp-under"></div>
      </div>
      <aside class="vp-chat" aria-label="Questions chat">
        <div class="vc-head"><b>Questions</b><span class="vc-score">${nQ} questions in this video</span></div>
        <div class="vc-log" aria-live="polite"></div>
        <form class="vc-form"><textarea rows="1" placeholder="Questions appear here" disabled aria-label="Your answer"></textarea><button class="vc-send" type="submit" disabled aria-label="Send">${ICON.send}</button></form>
      </aside>
    </div>`;
    const $ = (s) => host.querySelector(s);
    const stage = $('.vp-stage'), cv = $('.vp-cv'), lay = $('.vp-layer'), cap = $('.vp-cap'), big = $('.vp-big'), fill = $('.vp-fill'), timeEl = $('.vp-time'), track = $('.vp-track');
    const log = $('.vc-log'), form = $('.vc-form'), ta = form.querySelector('textarea'), send = form.querySelector('.vc-send'), scoreEl = $('.vc-score'), under = $('.vp-under');
    const ctx = cv.getContext('2d');
    let si = 0, bi = 0, playing = false, waiting = false, alive = true, timer = 0, dog = 0, beatT0 = 0, beatLen = 1, raf = 0, simStop = null, demoStop = null, demoDid = -1, capOn = store.get('pb-cc', true), token = 0;
    let right = 0, asked = 0;
    if (mine && mine.si > 2 && mine.si < S.length - 1) { si = mine.si; }
    if (mine) { right = mine.right || 0; asked = mine.asked || 0; }
    cap.hidden = !capOn;

    /* drawing */
    let W = 0, H = 0, dpr = 1;
    function size() { const r = stage.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); stage.style.setProperty('--u', (W / 100) + 'px'); }
    const ro = new ResizeObserver(() => { size(); }); ro.observe(stage); size();
    let tArt = 0, lastNow = 0, visible = true, tPic = 0, curPic = null;
    const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) kick(); }); io.observe(stage);
    function draw(now) {
      raf = 0; if (!alive) return;
      const dt = lastNow ? Math.min(0.05, (now - lastNow) / 1000) : 0; lastNow = now; tArt += dt;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
      const s = S[si]; let mode = s.q && s.q.fig ? 'plain' : s.mode || MODE[s.k] || 'bg'; if (mode === 'side' && W < 560) mode = 'bg';
      const pb = s.pic && (s.beats[Math.max(0, bi)] || s.beats[s.beats.length - 1]), pic = pb && pb.pic;
      if (pic !== curPic) { curPic = pic; tPic = 0; } else tPic += dt;
      if (pic && PB.pics) {   // the sentence's own picture, beside the words (under them on a phone)
        const txt = (pb.html || '') + ' ' + (pb.say || '');
        if (W < 560) { ctx.save(); ctx.translate(W * 0.06, H * 0.42); PB.pics.paint(pic, ctx, W * 0.88, H * 0.56, tPic, txt); ctx.restore(); }
        else { ctx.save(); ctx.translate(W * 0.55, H * 0.08); PB.pics.paint(pic, ctx, W * 0.42, H * 0.84, tPic, txt); ctx.restore(); }
      }
      else if (mode === 'side') { ctx.save(); ctx.translate(W * 0.56, H * 0.1); PB.art.paint(s.art, ctx, W * 0.41, H * 0.74, tArt); ctx.restore(); }
      else if (mode === 'full') { ctx.save(); ctx.globalAlpha = W < 560 ? 0.08 : 0.3; ctx.translate(W * 0.58, H * 0.14); PB.art.paint(s.art, ctx, W * 0.38, H * 0.72, tArt); ctx.restore(); }
      else if (mode !== 'plain') { ctx.save(); ctx.globalAlpha = 0.1; ctx.translate(W * 0.55, H * 0.15); PB.art.paint(s.art, ctx, W * 0.42, H * 0.7, tArt); ctx.restore(); }
      // the timeline
      const into = playing && !waiting ? Math.min(1, (performance.now() - beatT0) / 1000 / beatLen) : 0;
      const at = starts[si] + S[si].beats.slice(0, bi).reduce((a, b) => a + beatSecs(b), 0) + (S[si].beats[bi] ? beatSecs(S[si].beats[bi]) * into : 0);
      fill.style.width = (Math.min(1, at / tot) * 100) + '%';
      timeEl.textContent = fmtT(at) + ' / ' + fmtT(tot);
      if (capOn && playing && !waiting && capChunks.length) { const k = Math.min(capChunks.length - 1, Math.floor(into * capChunks.length * 1.02)); if (capBoundary < 0 && cap.textContent !== capChunks[k]) cap.textContent = capChunks[k]; }
      if (visible && !document.hidden) raf = requestAnimationFrame(draw);
    }
    function kick() { if (!raf && alive && visible) { lastNow = 0; raf = requestAnimationFrame(draw); } }
    const onVis = () => { if (!document.hidden) kick(); }; document.addEventListener('visibilitychange', onVis);

    /* scenes */
    function showScene() {
      const s = S[si];
      lay.innerHTML = layer(s, t);
      lay.className = 'vp-layer m-' + (s.mode || MODE[s.k] || 'bg') + (s.pic ? ' has-pic' : '');
      if (s.k === 'end') { const el = lay.querySelector('#vpEndScore'); if (el) el.textContent = asked ? `You got ${right} of ${asked} questions right.` : 'Questions you answer are counted here.'; }
      if (simStop && s.k !== 'sim') { simStop(); simStop = null; under.innerHTML = ''; }
      if (demoStop) { demoStop(); demoStop = null; }
      if (s.k === 'demo' && PB.sims[s.demo.sim]) {
        const el = lay.querySelector('.vd-sim'); el.addEventListener('click', (e) => e.stopPropagation()); // the video's own presses must not pause it
        demoStop = PB.mountSim(s.demo.sim, el, { spec: s.demo.spec, video: true }); demoDid = -1;
      }
      if (s.k === 'sim' && !simStop) {
        under.innerHTML = `<div class="sim-card card"><h2>${esc(PB.sims[s.sim].title)}</h2><p class="sim-try">Try this: ${esc(PB.sims[s.sim].try)}</p><div class="vp-simhost"></div></div>`;
        simStop = PB.mountSim(s.sim, under.querySelector('.vp-simhost'));
      }
      reveal(-1);
      const sv = store.get('pb-vid', {}); sv[t.id] = { si, right, asked, of: S.length, at: Date.now() }; store.set('pb-vid', sv);
    }
    function reveal(k) { lay.querySelectorAll('[data-b]').forEach((e) => { const b = +e.dataset.b; e.classList.toggle('in', b <= k); e.classList.toggle('now', b === k); }); if (S[si].k === 'mistake' && k >= 1) { const w = lay.querySelector('.wrong'); if (w) w.classList.add('struck'); } }
    let capChunks = [], capBoundary = -1;
    function chunks(text) { const ws = text.split(/\s+/), out = [], n = Math.ceil(ws.length / 11), size = Math.ceil(ws.length / Math.max(1, n)); for (let i = 0; i < ws.length; i += size) out.push(ws.slice(i, i + size).join(' ')); return out; }   // even pieces, so none is a lone word
    function runBeat() {
      clearTimeout(timer); clearTimeout(dog);
      const s = S[si], b = s.beats[bi]; if (!b) return endScene();
      reveal(bi);
      // a demonstration: do what each sentence describes (anything skipped over is done at once)
      if (s.k === 'demo' && demoStop) { for (let j = demoDid + 1; j <= bi; j++) act(demoStop.ctl, s.beats[j].do, j === bi); demoDid = Math.max(demoDid, bi); }
      const my = ++token;
      beatLen = beatSecs(b); beatT0 = performance.now();
      const shown = b.html && s.k !== 'demo' ? plainOf(b.html) : b.say;
      capChunks = chunks(shown); capBoundary = -1; cap.textContent = capChunks[0] || '';
      const next = () => { if (my !== token || !playing) return; clearTimeout(dog); timer = setTimeout(() => { if (my !== token || !playing) return; bi++; if (bi < s.beats.length) runBeat(); else endScene(); }, ((b.p != null ? b.p : 0.3) * 1000) / (VO.rate || 1)); };
      const clip = REC && VO.on && REC.m[sayKey(b.say || '')];
      if (REC && VO.on) {
        if (!clip) { timer = setTimeout(next, beatLen * 1000); return; }
        const [c0, cl] = clip, end = c0 + cl - 0.03;
        clearInterval(audPoll);
        try { aud.pause(); aud.playbackRate = VO.rate; aud.currentTime = c0; } catch (e) { /* not ready yet */ }
        const go = aud.play(); if (go && go.catch) go.catch(() => { if (my === token) timer = setTimeout(next, beatLen * 1000); });
        audPoll = setInterval(() => { if (my !== token) { clearInterval(audPoll); return; } if (aud.currentTime >= end) { clearInterval(audPoll); aud.pause(); next(); } }, 40);
        dog = setTimeout(() => { clearInterval(audPoll); next(); }, (cl / VO.rate * 3 + 8) * 1000);   // a stalled download never holds the video for long
        return;
      }
      if (hasVoice()) {
        try {
          speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(b.say); if (VO.voice) u.voice = VO.voice; u.lang = (VO.voice && VO.voice.lang) || 'en-GB'; u.rate = VO.rate;
          u.onend = next; u.onerror = (e) => { if (e.error !== 'interrupted' && e.error !== 'canceled') next(); };
          speechSynthesis.speak(u);
          dog = setTimeout(next, (beatLen * 2.2 + 4) * 1000);   // some voices never say they have finished
        } catch (e) { timer = setTimeout(next, beatLen * 1000); }
      } else timer = setTimeout(next, beatLen * 1000);
    }
    function endScene() {
      const s = S[si];
      if (s.k === 'q' || s.k === 'try' || s.k === 'sim') { waiting = true; setPlayIcon(); askInChat(s); return; }
      if (si < S.length - 1) { si++; bi = 0; showScene(); runBeat(); } else { playing = false; setPlayIcon(); cap.textContent = ''; done(); }
    }
    function play() {
      if (waiting) return;
      if (si >= S.length - 1 && bi >= S[si].beats.length) { si = 0; bi = 0; showScene(); }
      playing = true; big.hidden = true; setPlayIcon(); runBeat(); kick();
    }
    function pause() { playing = false; token++; clearTimeout(timer); clearTimeout(dog); clearInterval(audPoll); if (aud) aud.pause(); if (VO.ok) speechSynthesis.cancel(); setPlayIcon(); if (!waiting) big.hidden = false; }
    function jump(i) {
      if (waiting) { waiting = false; closeAsk(); }
      const was = playing; pause(); si = Math.max(0, Math.min(S.length - 1, i)); bi = 0; showScene(); if (was) play(); else big.hidden = false;
    }
    function setPlayIcon() { const b = host.querySelector('[data-a="play"]'); b.innerHTML = playing && !waiting ? ICON.pause : ICON.play; b.setAttribute('aria-label', playing ? 'Pause' : 'Play'); }
    function done() {
      const d = store.get('pb-done', {}); d[t.id] = Object.assign(d[t.id] || {}, { video: 1, s: right, n: asked, at: Date.now() }); store.set('pb-done', d);
      big.hidden = false;
    }

    /* ---------- the chat ---------- */
    const bot = (html, cls) => { const m = document.createElement('div'); m.className = 'vc-msg bot ' + (cls || ''); m.innerHTML = html; log.appendChild(m); log.scrollTop = log.scrollHeight; return m; };
    const me = (text) => { const m = document.createElement('div'); m.className = 'vc-msg me'; m.textContent = text; log.appendChild(m); log.scrollTop = log.scrollHeight; };
    let cur = null;
    function composer(on, ph, multi) {
      ta.disabled = !on; send.disabled = !on; ta.placeholder = ph || 'Questions appear here'; ta.rows = multi ? 4 : 1; ta.value = ''; form.classList.toggle('multi', !!multi);
      if (on) setTimeout(() => ta.focus({ preventScroll: true }), 50);
    }
    function score() { scoreEl.textContent = asked ? `${right} of ${asked} right` : `${nQ} questions in this video`; }
    function contBtn(msg) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn primary vc-go'; b.innerHTML = 'Continue the video ' + ICON.play;
      b.addEventListener('click', () => { b.remove(); resume(); }); (msg || bot('')).appendChild(b); log.scrollTop = log.scrollHeight;
      if (window.matchMedia('(max-width: 960px)').matches) b.scrollIntoView({ block: 'nearest' });
    }
    function resume() { if (!waiting) return; waiting = false; closeAsk(); if (si < S.length - 1) { si++; bi = 0; showScene(); playing = true; big.hidden = true; setPlayIcon(); runBeat(); } }
    function closeAsk() { cur = null; composer(false); }
    function askInChat(s) {
      const q = s.q;
      cap.textContent = '';
      if (s.k === 'sim') { contBtn(bot('<p>Play with the simulation under the video. Press continue when you are ready.</p>')); return; }
      cur = { s, q, tries: 0 };
      const head = q.type === 'try' ? 'Try this first' : q.stem ? 'Exam question' : 'Question';
      let html = `<p class="vc-k">${head}</p>${q.stem ? `<p class="vc-stem">${q.stem}</p>` : ''}${q.fig ? `<figure class="vc-fig">${q.fig}</figure>` : ''}<p>${q.html}</p>`;
      if (q.m) html += `<p class="vc-m">[${q.m} mark${q.m > 1 ? 's' : ''}]</p>`;
      const m = bot(html, 'ask');
      if (q.type === 'mc') {
        const box = document.createElement('div'); box.className = 'vc-opts';
        q.opts.forEach((o, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'vc-opt'; b.innerHTML = `<b>${'ABCD'[i]}</b><span>${o}</span>`; b.addEventListener('click', () => answerMC(i, box)); box.appendChild(b); });
        m.appendChild(box); composer(true, 'Tap an option, or type A, B, C or D');
      } else if (q.type === 'written') { composer(true, 'Type your answer in full sentences…', true); if (!log.querySelector('.vc-ai')) { const n = document.createElement('div'); n.className = 'vc-ai'; m.after(n); PB.ai.wire(n); } }
      else if (q.type === 'try' && q.n == null) { contBtn(m); }
      else composer(true, q.u ? `Type your answer, with the unit (${q.u})` : 'Type your answer');
      if (q.type !== 'try' || q.n != null) { const sk = document.createElement('button'); sk.type = 'button'; sk.className = 'vc-skip'; sk.textContent = q.type === 'try' ? 'Skip: show me how' : 'I don’t know: show me'; sk.addEventListener('click', () => { sk.remove(); reveal1(true); }); m.appendChild(sk); }
    }
    function answerMC(i, box) {
      if (!cur || cur.q.type !== 'mc') return; const q = cur.q, ok = i === q.k;
      box.querySelectorAll('.vc-opt').forEach((b, j) => { b.disabled = true; b.classList.add(j === q.k ? 'right' : j === i ? 'wrong' : 'dim'); });
      me('ABCD'[i] + '. ' + plainOf(q.opts[i]));
      asked++; if (ok) right++; score();
      const why = !ok && q.whyOpt && q.whyOpt[i] ? `<p>${q.whyOpt[i]}</p>` : '';
      contBtn(bot(`<p><b class="${ok ? 'ok' : 'no'}">${ok ? '✓ Right.' : '✗ Not quite. The answer is ' + 'ABCD'[q.k] + '.'}</b></p>${why}${q.why ? `<p>${q.why}</p>` : ''}`, ok ? 'good' : 'bad'));
      closeAsk2();
    }
    function closeAsk2() { const s = cur && cur.s; cur = null; composer(false); return s; }
    function stepsHTML(q) { return q.steps && q.steps.length ? `<ol class="vc-steps">${q.steps.map((x) => `<li>${x}</li>`).join('')}</ol>` : ''; }
    function reveal1(skipped) {
      if (!cur) return; const q = cur.q;
      if (q.type === 'mc') { const box = log.querySelector('.vc-msg.ask:last-of-type .vc-opts') || [...log.querySelectorAll('.vc-opts')].pop(); if (box) box.querySelectorAll('.vc-opt').forEach((b, j) => { b.disabled = true; b.classList.add(j === q.k ? 'right' : 'dim'); }); contBtn(bot(`<p>The answer is <b>${'ABCD'[q.k]}</b>.</p>${q.why ? `<p>${q.why}</p>` : ''}`)); if (skipped) { asked++; score(); } closeAsk2(); return; }
      if (q.type === 'try') { contBtn(bot('<p>No problem. Watch how it is done.</p>')); closeAsk2(); return; }
      if (q.type === 'written') { contBtn(bot(`<p><b>Mark scheme</b></p><ul class="ms">${q.ms.map((x) => `<li>${x}</li>`).join('')}</ul>`)); if (skipped) { asked++; score(); } closeAsk2(); return; }
      const ans = q.type === 'num' ? esc(PB.sf(q.n, 3) + (q.u ? ' ' + q.u : '')) : q.a || (q.ns || []).map((n) => esc(PB.sf(n, 3) + (q.u ? ' ' + q.u : ''))).join(', ');
      contBtn(bot(`<p>The answer is <b>${ans}</b>.</p>${stepsHTML(q)}${q.ms ? `<ul class="ms">${q.ms.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}${q.why ? `<p class="vc-why">${q.why}</p>` : ''}`));
      if (skipped && q.type !== 'try') { asked++; score(); }
      closeAsk2();
    }
    form.addEventListener('submit', (e) => {
      e.preventDefault(); if (!cur) return; const txt = ta.value.trim(); if (!txt) return;
      const q = cur.q;
      if (q.type === 'mc') { const m = txt.match(/^\s*([abcd])\b/i); let i = m ? 'abcd'.indexOf(m[1].toLowerCase()) : q.opts.findIndex((o) => plainOf(o).toLowerCase() === txt.toLowerCase()); const box = [...log.querySelectorAll('.vc-opts')].pop(); if (i >= 0 && box) answerMC(i, box); else bot('<p>Type A, B, C or D, or tap an option.</p>'); ta.value = ''; return; }
      me(txt); ta.value = '';
      if (q.type === 'written') {
        composer(false); const wait = bot('<p class="vc-k">Marking…</p>');
        const pts = q.ms.map((x) => x.replace(/<[^>]+>/g, ''));
        PB.ai.mark(plainOf(q.html), txt, pts).then((r) => {
          wait.remove(); const got = Math.min(q.m, r.hits.filter(Boolean).length); asked++; if (got === q.m) right++; score();
          const by = r.via === 'ai' ? 'Marked by the AI marker on your device.' : r.via === 'rules' ? r.reason : 'Quick marking by key words. ' + (r.reason || '');
          contBtn(bot(`<p><b class="${got === q.m ? 'ok' : got ? '' : 'no'}">${got} / ${q.m} marks</b></p><ul class="ms">${q.ms.map((x, i) => `<li class="${r.hits[i] ? 'hit' : 'miss'}">${x}</li>`).join('')}</ul><p class="vc-by">${esc(by)}</p>`, got === q.m ? 'good' : ''));
          cur = null;
        });
        return;
      }
      if (q.type === 'num' || q.type === 'try') {
        if (!PB.grade.numbers(txt).length) { bot(`<p>Type your answer as a number${q.u ? ', with the unit (' + esc(q.u) + ')' : ''}.</p>`); composer(true, 'Your answer'); return; }
        const r = PB.grade.num(txt, q.n, q.u); cur.tries++;
        if (r.ok) { if (q.type !== 'try') { asked++; right++; score(); } contBtn(bot(`<p><b class="ok">✓ Right${r.note ? '' : '!'}</b> ${esc(r.note || '')}</p>${q.type === 'try' ? '<p>Now watch the method.</p>' : stepsHTML(q)}`, 'good')); closeAsk2(); return; }
        if (cur.tries < 2 && q.type !== 'try') { bot(`<p><b class="no">Not quite.</b> ${esc(r.note || 'Check your working and try once more.')}</p>`, 'bad'); composer(true, 'Try again'); return; }
        if (q.type !== 'try') { asked++; score(); }
        bot(`<p><b class="no">Not this time.</b> ${esc(r.note || '')}</p>`, 'bad');
        if (q.type === 'try') { contBtn(bot('<p>Watch the method, then compare.</p>')); closeAsk2(); } else reveal1(false);
        return;
      }
      if (q.type === 'part') {
        const ns = q.ns || [], r = ns.length > 1 ? PB.grade.nums(txt, ns, q.u, q.ord) : (() => { const x = PB.grade.num(txt, ns[0], q.u); return { got: x.ok ? 1 : 0, of: 1, note: x.note }; })();
        cur.tries++;
        const full = r.got === r.of;
        if (full) { asked++; right++; score(); contBtn(bot(`<p><b class="ok">✓ Right: ${q.m} / ${q.m} marks.</b></p>${q.ms ? `<ul class="ms">${q.ms.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}`, 'good')); closeAsk2(); return; }
        if (cur.tries < 2) { bot(`<p><b class="no">Not quite.</b> ${esc(r.note || (r.of > 1 ? `${r.got} of ${r.of} values right.` : 'Check your working and try once more.'))}</p>`, 'bad'); composer(true, 'Try again'); return; }
        asked++; score(); reveal1(false);
      }
    });
    ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !form.classList.contains('multi')) { e.preventDefault(); form.requestSubmit(); } });

    /* ---------- controls ---------- */
    host.querySelector('.vp-bar').addEventListener('click', (e) => {
      const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a;
      if (a === 'play') { if (waiting) return; playing ? pause() : play(); }
      else if (a === 'back') jump(bi > 0 ? si : si - 1);
      else if (a === 'fwd') jump(si + 1);
      else if (a === 'vo') { VO.on = !VO.on; store.set('pb-vo', VO.on); b.innerHTML = VO.on ? ICON.vol : ICON.mute; if (playing && !waiting) { token++; clearInterval(audPoll); if (aud) aud.pause(); if (VO.ok) speechSynthesis.cancel(); runBeat(); } }
      else if (a === 'rate') { const R = [0.85, 1, 1.15, 1.3, 1.5]; VO.rate = R[(R.indexOf(VO.rate) + 1) % R.length]; store.set('pb-rate', VO.rate); b.textContent = VO.rate + '×'; if (aud) aud.playbackRate = VO.rate; }
      else if (a === 'cc') { capOn = !capOn; store.set('pb-cc', capOn); cap.hidden = !capOn; }
      else if (a === 'ch') { const c = host.querySelector('.vp-chaps'); c.hidden = !c.hidden; }
      else if (a === 'full') { const el = host.querySelector('.vp-main'); if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(() => {}); }
    });
    host.querySelector('.vp-chaps').addEventListener('click', (e) => { const b = e.target.closest('[data-ch]'); if (!b) return; host.querySelector('.vp-chaps').hidden = true; jump(chapters[+b.dataset.ch].at); if (!playing) play(); });
    track.addEventListener('click', (e) => {
      const r = track.getBoundingClientRect(), at = ((e.clientX - r.left) / r.width) * tot; let i = 0; starts.forEach((s0, j) => { if (s0 <= at) i = j; });
      const mk = e.target.closest('.vp-mk'); jump(mk ? +mk.dataset.i : i);
    });
    track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); jump(si + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); jump(si - 1); } });
    big.addEventListener('click', () => { if (!waiting) play(); });
    stage.addEventListener('click', (e) => { if (e.target === big || big.contains(e.target)) return; if (waiting) return; playing ? pause() : play(); });
    stage.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'k') { e.preventDefault(); if (!waiting) (playing ? pause() : play()); } });

    showScene(); kick(); score();
    if (si > 0) { const m = bot(`<p>Welcome back. You stopped at ${fmtT(starts[si])}.</p>`); const b = document.createElement('button'); b.type = 'button'; b.className = 'vc-skip'; b.textContent = 'Start from the beginning instead'; b.addEventListener('click', () => { b.remove(); jump(0); }); m.appendChild(b); }
    else bot(`<p>Hi! I will ask you <b>${nQ} questions</b> as the video goes. The video waits for your answer.</p><p>Press play to start.</p>`);

    return function stop() { alive = false; pause(); if (aud) { aud.removeAttribute('src'); aud.load(); } token++; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', onVis); if (simStop) simStop(); if (demoStop) demoStop(); };
  }

  // how long a topic's video is, before it is built (for lists): about 30 minutes
  PB.video = { mount, compose, sayOf, plainOf, VO, sayKey };
})();

/* Fresh Sociology: live models. Each W.<name>(root) fills one .fig element.
   Every model is a simplification. Where numbers are illustrative the note under the model says so. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, W = {}, kills = new Set(); let uid = 0;
  const reduce = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const INK = '#132c27', INK2 = '#3d5a4c', INK3 = '#6f877a', LINE = 'rgba(19,44,39,.12)';
  const C = { violet: '#8a6ee6', coral: '#e8875a', teal: '#3f8f5f', gold: '#d4a72c', pink: '#c9657e', blue: '#4f86c6', green: '#2f7d4f', red: '#d64545', grey: '#c9d3c4' };
  const PAL = [C.violet, C.coral, C.teal, C.gold, C.pink, C.blue];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u, ez = u => { u = cl(u); return u * u * (3 - 2 * u); };
  const pct = x => Math.round(x * 100) + '%';
  function cv(canvas, h) { const dpr = Math.min((window.devicePixelRatio || 1) * (canvas.currentCSSZoom || 1), 2), w = Math.max(260, canvas.clientWidth || canvas.parentElement.clientWidth || 600); canvas.style.height = h + 'px'; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); return { g, w, h }; }
  function loop(canvas, step) {
    let on = false, raf = 0, last = 0, dead = false; const still = reduce();
    const tick = t => { if (!on || dead) return; const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t; step(dt, t / 1000); raf = requestAnimationFrame(tick); };
    // reduced motion: no animation, so go straight to the finished picture (6.5 seconds on, or until a run the student started ends)
    const settle = more => { if (dead) return; let t = performance.now() / 1000; for (let i = 0; i < 65 || (typeof more === 'function' && more() && i < 2000); i++) step(0.1, t += 0.1); };
    let io = null;
    if (still || !window.IntersectionObserver) { if (still) setTimeout(settle, 0); else { on = true; last = performance.now(); raf = requestAnimationFrame(tick); } }
    else { io = new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !on) { on = true; last = performance.now(); raf = requestAnimationFrame(tick); } else if (!v) { on = false; cancelAnimationFrame(raf); } }); io.observe(canvas); }
    const kill = () => { dead = true; on = false; cancelAnimationFrame(raf); if (io) io.disconnect(); }; kills.add(kill);
    return { kill, poke: more => { if (still) settle(more); } };
  }
  function frame(root, title, note) { root.className = 'fig'; root.innerHTML = `<div class="fig-head"><h3>${title}</h3><span class="live-dot">Live</span></div><div class="fig-body"></div>${note ? `<p class="fig-note">${note}</p>` : ''}`; return root.querySelector('.fig-body'); }
  const id = p => `w${++uid}-${p}`;
  function seg(el, cb) { el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; [...el.children].forEach(c => c.classList.toggle('is-on', c === b)); cb(b.dataset.v); }); }
  const segHtml = (items, on) => `<div class="seg" role="group">${items.map(([v, t]) => `<button type="button" data-v="${v}" class="${v === on ? 'is-on' : ''}">${t}</button>`).join('')}</div>`;
  function person(g, x, y, s, col, a) { if (a !== undefined) g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.arc(x, y - s * 1.05, s * 0.5, 0, TAU); g.fill(); g.beginPath(); g.moveTo(x - s * 0.72, y + s * 0.95); g.quadraticCurveTo(x - s * 0.78, y - s * 0.38, x, y - s * 0.4); g.quadraticCurveTo(x + s * 0.78, y - s * 0.38, x + s * 0.72, y + s * 0.95); g.closePath(); g.fill(); if (a !== undefined) g.globalAlpha = 1; }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  // never under 12 px and never cut off at the canvas's edge: too long for the width goes on two lines
  function txt(g, s, x, y, o = {}) {
    g.save(); g.fillStyle = o.c || INK; g.font = `${o.w || 400} ${Math.max(12, o.px || 13)}px Jost, system-ui, sans-serif`; g.textAlign = o.al || 'left'; g.textBaseline = o.bl || 'middle'; if (o.a !== undefined) g.globalAlpha = o.a;
    const m = g.getTransform(), W0 = g.canvas.width / m.a, H0 = g.canvas.height / m.a, put = (s, y) => {
      let X = x; if (!m.b) { const n = g.measureText(s).width, l = o.al === 'center' ? x - n / 2 : o.al === 'right' ? x - n : x; X += Math.max(4, Math.min(W0 - 4 - n, l)) - l; }
      if (o.halo) { g.strokeStyle = o.halo; g.lineWidth = 4; g.lineJoin = 'round'; g.strokeText(s, X, y); } g.fillText(s, X, y); };
    if (!m.b && g.measureText(s).width > W0 - 8) { let k = s.length >> 1; const r = s.indexOf(' ', k), l = s.lastIndexOf(' ', k); k = l < 0 || (r > 0 && r - k < k - l) ? r : l; const top = Math.min(y - 8, H0 - 24); put(s.slice(0, k), top); put(s.slice(k + 1), top + 16); }
    else put(s, y);
    g.restore();
  }
  function arrow(g, x1, y1, x2, y2, col, w = 2, a = 1) { g.save(); g.globalAlpha = a; g.strokeStyle = col; g.fillStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); const an = Math.atan2(y2 - y1, x2 - x1), L = 7 + w; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - L * Math.cos(an - 0.45), y2 - L * Math.sin(an - 0.45)); g.lineTo(x2 - L * Math.cos(an + 0.45), y2 - L * Math.sin(an + 0.45)); g.closePath(); g.fill(); g.restore(); }
  const rng = seed => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  /* ---------- 1. sampling ---------- */
  W.sampling = function (root) {
    const body = frame(root, 'Draw a sample', 'A town of 400 people in three groups. The groups are not spread evenly: group C mostly lives in the north-east, as real minorities often cluster. The researcher (the pin) stands in the town centre. Compare how close each method gets to the town as a whole.');
    const sid = id('n');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${segHtml([['random', 'Simple random'], ['systematic', 'Systematic'], ['stratified', 'Stratified'], ['quota', 'Quota'], ['opportunity', 'Opportunity'], ['snowball', 'Snowball']], 'random')}<label for="${sid}"><span>Sample size <b></b></span><input id="${sid}" type="range" min="10" max="100" step="5" value="40"></label><button type="button" class="chip" data-a="again">Draw another sample</button><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 330), sl = body.querySelector('input'), out = body.querySelector('label b'), read = body.querySelector('.read');
    const cols = 20, rows = 20, cw = w / cols, ch = (h - 26) / rows, P = [], R = rng(7);
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { const ne = (k / cols) * (1 - r / rows), u = R(); const grp = u < 0.08 + ne * 0.5 ? 2 : u < 0.4 + ne * 0.2 ? 1 : 0; P.push({ x: (k + 0.5) * cw, y: (r + 0.6) * ch + 20, g: grp, sel: 0, ord: 0 }); }
    const GC = [C.violet, C.teal, C.coral], GN = ['Group A', 'Group B', 'Group C'], popShare = [0, 1, 2].map(k => P.filter(p => p.g === k).length / P.length);
    let method = 'random', n = 40, sample = [], links = [], t0 = 0, seed = 1;
    const centre = { x: w * 0.42, y: h * 0.55 };
    function draw() {
      const r2 = rng(++seed * 97), idx = P.map((p, i) => i); links = []; sample = [];
      const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r2() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
      if (method === 'random') sample = shuffle(idx).slice(0, n);
      if (method === 'systematic') { const step = Math.floor(P.length / n), st = Math.floor(r2() * step); for (let i = st; sample.length < n; i += step) sample.push(i % P.length); }
      if (method === 'stratified') { [0, 1, 2].forEach(k => { const ids = shuffle(idx.filter(i => P[i].g === k)); sample.push(...ids.slice(0, Math.round(n * popShare[k]))); }); }
      if (method === 'quota' || method === 'opportunity') {
        const near = idx.slice().sort((a, b) => Math.hypot(P[a].x - centre.x, P[a].y - centre.y) + r2() * 30 - Math.hypot(P[b].x - centre.x, P[b].y - centre.y) - r2() * 30);
        if (method === 'opportunity') sample = near.slice(0, n);
        else { const need = [0, 1, 2].map(k => Math.round(n * popShare[k])); near.forEach(i => { if (need[P[i].g] > 0) { need[P[i].g]--; sample.push(i); } }); }
      }
      if (method === 'snowball') { const start = idx.filter(i => P[i].g === 2)[Math.floor(r2() * 20)], seen = new Set([start]), q = [start]; sample = [start];
        while (q.length && sample.length < n) { const a = q.shift(), nb = idx.filter(i => !seen.has(i) && Math.hypot(P[i].x - P[a].x, P[i].y - P[a].y) < cw * 2.3 && (P[i].g === P[a].g || r2() < 0.25)); shuffle(nb).slice(0, 2 + Math.floor(r2() * 2)).forEach(i => { if (sample.length < n) { seen.add(i); sample.push(i); q.push(i); links.push([a, i]); } }); }
        if (!q.length && sample.length < n) { /* the chain ran dry */ } }
      P.forEach(p => { p.sel = 0; }); sample.forEach((i, k) => { P[i].sel = 1; P[i].ord = k; }); t0 = performance.now() / 1000;
      const share = [0, 1, 2].map(k => sample.filter(i => P[i].g === k).length / Math.max(1, sample.length)), err = share.reduce((a, s, k) => a + Math.abs(s - popShare[k]), 0) / 2, score = Math.round((1 - err) * 100);
      read.innerHTML = `<span>How close to the whole town?</span><span class="big">${score}%</span>${[0, 1, 2].map(k => `<span style="display:grid;grid-template-columns:62px 1fr 42px;gap:8px;align-items:center"><b style="color:${GC[k]}">${GN[k]}</b><span style="position:relative;height:16px;border-radius:5px;background:#eef3e2"><i style="position:absolute;left:0;top:0;bottom:0;width:${popShare[k] * 100}%;border:2px solid ${GC[k]};border-radius:5px;opacity:.5"></i><i style="position:absolute;left:0;top:3px;bottom:3px;width:${share[k] * 100}%;background:${GC[k]};border-radius:4px;transition:width .5s"></i></span><span>${pct(share[k])}</span></span>`).join('')}<span style="font-size:13px">Outline: the town · filled bar: your sample${sample.length < n ? ` · the chain ran dry at ${sample.length} people` : ''}</span><span>${esc(SAY[method])}</span>`;
    }
    const SAY = { random: 'Everyone had an equal chance, so there is no bias in who was picked, but a small sample can still miss a group by chance.', systematic: 'Every nth person from the list. Quick, and usually close, unless the list has a hidden pattern.', stratified: 'Random within each group, in the right proportions, so the groups match the town almost exactly.', quota: 'The right number from each group, but the researcher chose them near the town centre, so they may not be typical of their group.', opportunity: 'Whoever was nearest the researcher. Fast and cheap, but it misses whole areas of the town.', snowball: 'One person in group C introduced others they know. It reaches a hidden group, but the sample is full of friends who are alike.' };
    const L = loop(c, (dt, t) => {
      g.clearRect(0, 0, w, h); const age = t - t0;
      if (method === 'quota' || method === 'opportunity') { const gr = g.createRadialGradient(centre.x, centre.y, 4, centre.x, centre.y, w * 0.32); gr.addColorStop(0, 'rgba(232,135,90,.16)'); gr.addColorStop(1, 'rgba(232,135,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
      g.strokeStyle = 'rgba(201,101,126,.55)'; g.lineWidth = 1.5; links.forEach(([a, b], k) => { if (age * 30 < k) return; g.beginPath(); g.moveTo(P[a].x, P[a].y - 3); g.lineTo(P[b].x, P[b].y - 3); g.stroke(); });
      const s = Math.min(cw, ch) * 0.3;
      P.forEach(p => { const on = p.sel && age * 40 > p.ord; person(g, p.x, p.y, on ? s * 1.25 : s, GC[p.g], on ? 1 : 0.28); if (on) { g.strokeStyle = GC[p.g]; g.lineWidth = 1.6; g.beginPath(); g.arc(p.x, p.y - s * 0.3, s * 2.1, 0, TAU); g.stroke(); } });
      if (method === 'quota' || method === 'opportunity') { g.fillStyle = INK; g.beginPath(); g.arc(centre.x, centre.y - 14, 7, 0, TAU); g.fill(); g.beginPath(); g.moveTo(centre.x - 5, centre.y - 10); g.lineTo(centre.x, centre.y); g.lineTo(centre.x + 5, centre.y - 10); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(centre.x, centre.y - 14, 2.6, 0, TAU); g.fill(); }
      txt(g, 'North ↑', w - 6, 10, { c: INK3, w: 600, px: 12, al: 'right' });
    });
    seg(body.querySelector('.seg'), v => { method = v; draw(); L.poke(); });
    sl.addEventListener('input', () => { n = +sl.value; out.textContent = n; draw(); L.poke(); });
    body.querySelector('[data-a=again]').addEventListener('click', () => { draw(); L.poke(); });
    out.textContent = n; draw();
  };

  /* ---------- 2. theory lens ---------- */
  const LENS = {
    persp: [['func', 'Functionalism', '#2d7a4c'], ['marx', 'Marxism', '#b8502c'], ['fem', 'Feminism', '#a9445f'], ['inter', 'Interactionism and action', '#6a4fc4'], ['newr', 'New Right', '#2f65a4'], ['post', 'Postmodernism', '#80600c']],
    inst: [['family', 'Family'], ['education', 'Education'], ['crime', 'Crime'], ['media', 'Media'], ['religion', 'Religion']],
    cells: {
      family: {
        func: ['The family meets vital needs of society and its members.', 'Murdock (1949): sexual, reproductive, economic and educational functions. Parsons: primary socialisation and the stabilisation of adult personalities.', 'Paints a rosy picture: ignores conflict, abuse and the many people who do not live in nuclear families.'],
        marx: ['The family serves capitalism, not society as a whole.', 'Engels (1884): the family arose to pass on private property. Zaretsky (1976): it is a refuge from alienating work and a unit of consumption.', 'Ignores the real benefits families give their members, and family life that has little to do with capitalism.'],
        fem: ['The family is patriarchal: it benefits men at the expense of women.', 'Oakley (1974): housewives found housework monotonous and isolating. The dual burden of paid work plus housework; domestic violence (Dobash and Dobash, 1979).', 'Roles are becoming more equal in many families, and women\'s experiences differ by class, ethnicity and culture.'],
        inter: ['Families are what people make of them, through everyday family practices.', 'Morgan (1996): family is something we do, not something we are in. Smart (2007): personal life can include friends, pets and the dead.', 'Underplays the laws, money and social pressures that limit the choices people can make.'],
        newr: ['The married, two-parent nuclear family is best for children and society.', 'Murray (1984): lone-parent families and welfare dependency feed an underclass. Supports policies that favour marriage.', 'Blames lone parents for poverty; research suggests the quality of relationships matters more than family structure.'],
        post: ['There is no longer one normal family: people choose from many types.', 'Stacey (1998): divorce-extended families. Giddens (1992): the pure relationship lasts only while both partners are satisfied.', 'Exaggerates choice: most people still live in or aspire to fairly conventional families.'],
      },
      education: {
        func: ['Education builds shared values, teaches skills and sorts people into roles fairly.', 'Durkheim: social solidarity and specialist skills. Parsons: meritocracy and the bridge to society. Davis and Moore (1945): role allocation.', 'Achievement still varies by class, gender and ethnicity, so education is not fully meritocratic.'],
        marx: ['Education reproduces and justifies class inequality.', 'Althusser: an ideological state apparatus. Bowles and Gintis (1976): the correspondence principle and the myth of meritocracy.', 'Too deterministic: Willis (1977) shows pupils resisting, and many working-class pupils succeed.'],
        fem: ['Education has reinforced gender roles, through the hidden curriculum and subject choice.', 'Gendered subject choices and careers advice; girls now outperform boys in many countries, partly thanks to feminism.', 'Girls\' success suggests schools are no longer simply patriarchal, though subject choices remain gendered.'],
        inter: ['What happens inside school shapes results: labels, expectations and subcultures.', 'Becker (1971): the ideal pupil. Rosenthal and Jacobson (1968): the self-fulfilling prophecy. Hargreaves, Lacey and Ball on streaming and subcultures.', 'Labels are not always accepted (Fuller, 1984), and wider inequalities outside school still matter.'],
        newr: ['Competition and parental choice raise standards; the state should play a smaller role.', 'Chubb and Moe (1990): market forces make schools more responsive. Marketisation, league tables and academies.', 'Choice favours middle-class "skilled choosers" (Ball, Bowe and Gewirtz, 1995) and can widen inequality.'],
        post: ['Education is becoming more diverse and personalised, with lifelong and online learning.', 'Fixed routes give way to flexible, individual paths and many kinds of provider.', 'Exams, qualifications and class background still structure most pupils\' paths.'],
      },
      crime: {
        func: ['Some crime is normal and even useful, but too much signals that society is breaking down.', 'Durkheim: crime sets boundaries and allows change; anomie. Merton (1938): strain between goals and means.', 'Assumes everyone shares the same goals, and does not explain crimes with no financial motive.'],
        marx: ['Capitalism causes crime, and the law is made and enforced in the interests of the powerful.', 'Selective law enforcement; white-collar and corporate crime is under-policed (Sutherland, 1949, coined "white-collar crime").', 'Ignores crime by poor people against poor people, and laws that protect everyone.'],
        fem: ['Mainstream theories ignored women; women commit less crime because they are more controlled.', 'Heidensohn (1985): control at home, at work and in public. Carlen (1988): the class deal and the gender deal.', 'Women\'s crime rates have risen in some places; not all women experience control in the same way.'],
        inter: ['Deviance is behaviour that people label as deviant: the label matters more than the act.', 'Becker (1963): labelling, master status and the deviant career. Lemert (1951): primary and secondary deviance.', 'Ignores the real harm of crime and does not explain why people deviate before they are labelled.'],
        newr: ['Crime is a real problem caused by poor socialisation and weak control; punish firmly.', 'Right realism: broken windows (Wilson and Kelling, 1982) and zero tolerance policing.', 'Ignores poverty and inequality as causes; tough policing can displace crime and damage trust.'],
        post: ['Crime is harder to define and control in a fragmented, global, digital world.', 'New harms such as cybercrime and global crime cross borders; definitions of harm keep changing.', 'Can lose sight of the class and gender patterns that still shape crime.'],
      },
      media: {
        func: ['Pluralism: the media reflect many views, and audiences choose what they want.', 'Content follows audience demand; professional journalists, competition and regulation limit bias.', 'Ownership is highly concentrated, and some views rarely get airtime.'],
        marx: ['The media spread ruling-class ideas and keep the powerful in power.', 'Miliband (1969): owners manipulate content. Glasgow University Media Group: news frames reflect a dominant ideology.', 'Audiences are not passive, and new media let many more voices be heard.'],
        fem: ['The media under-represent and stereotype women.', 'Tuchman (1978): symbolic annihilation. Mulvey (1975): the male gaze. Wolf (1990): the beauty myth.', 'Representations are changing, and audiences can read media in different ways.'],
        inter: ['Audiences are active: they interpret media messages in different ways.', 'Hall (1973): encoding and decoding, with preferred, negotiated and oppositional readings. Morley (1980): the Nationwide study.', 'Can underplay how often audiences do accept the dominant message.'],
        newr: ['Few New Right writers focus on the media; the nearest view is a free-market one.', 'Light regulation and competition are seen as the best protection for audiences.', 'Free markets can concentrate ownership in fewer hands.'],
        post: ['We live in a media-saturated world where images can feel more real than reality.', 'Baudrillard: hyperreality and simulacra. Identities are built from media images.', 'Exaggerates: most people can still tell media images from their real lives.'],
      },
      religion: {
        func: ['Religion binds society together and helps people cope.', 'Durkheim (1912): the sacred and the profane; collective conscience. Malinowski: religion helps people cope with uncertainty and death.', 'Religion can divide societies as well as unite them, and many people now live without it.'],
        marx: ['Religion is an ideology that eases suffering and hides inequality.', 'Marx: religion is "the opium of the people". It can legitimate the power of ruling groups.', 'Religion has also driven change, as in liberation theology and the US civil rights movement.'],
        fem: ['Many religions are patriarchal in leadership, teaching and practice.', 'Male religious leaders and sacred texts; but religious feminism shows women using faith to gain status (Woodhead).', 'Many women find meaning and power in religion, and some faiths are changing.'],
        inter: ['Ideas and beliefs can change society (Weber\'s action approach).', 'Weber (1905): the Protestant ethic helped the spirit of capitalism to develop.', 'Capitalism also developed in places without Calvinism, so religion was not the only cause.'],
        newr: ['The New Right is not usually applied to religion, though some see religion as a support for family and moral values.', 'Religious organisations can strengthen family life and community, reducing the need for the state.', 'Assumes one set of moral values for a diverse society.'],
        post: ['Religion becomes a personal choice from a spiritual marketplace.', 'Lyon (2000): Jesus in Disneyland, religion consumed like other products; the growth of spirituality.', 'Traditional religion is still strong and growing in many parts of the world.'],
      },
    },
  };
  W.lens = function (root) {
    const body = frame(root, 'Look through a theory', 'The same institution, seen through six perspectives. Each card gives the core claim, the key thinkers and studies, and a criticism you can use for evaluation.');
    body.innerHTML = `${segHtml(LENS.inst, 'family')}<div class="lens" style="display:grid;grid-template-columns:minmax(0,1fr);gap:14px"><canvas></canvas><div class="lens-cards" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px"></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 230), cards = body.querySelector('.lens-cards');
    let inst = 'family', pick = 'func', t0 = 0;
    function cardsHtml() { cards.innerHTML = LENS.persp.map(([k, name, col]) => { const cell = LENS.cells[inst][k]; return `<button type="button" data-p="${k}" style="text-align:left;border:2px solid ${k === pick ? col : 'transparent'};background:#fff;border-radius:14px;padding:12px 14px;box-shadow:0 2px 10px rgba(19,44,39,.07);display:grid;gap:6px;font:inherit;color:${INK};cursor:pointer"><b style="font-weight:500;color:${col};font-size:14px;letter-spacing:.04em">${name}</b><span style="font:400 15px/1.45 var(--body)">${esc(cell[0])}</span>${k === pick ? `<span style="font:400 14px/1.45 var(--body);color:${INK2}"><b style="font-weight:500">Evidence:</b> ${esc(cell[1])}</span><span style="font:400 14px/1.45 var(--body);color:${INK2}"><b style="font-weight:500">But:</b> ${esc(cell[2])}</span>` : ''}</button>`; }).join(''); }
    cards.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b) return; pick = b.dataset.p; t0 = performance.now() / 1000; cardsHtml(); L.poke(); });
    seg(body.querySelector('.seg'), v => { inst = v; t0 = performance.now() / 1000; cardsHtml(); L.poke(); });
    const N = 42, R = rng(3), ppl = []; for (let i = 0; i < N; i++) ppl.push({ x: R() * w, y: R() * h, k: i });
    const L = loop(c, (dt, t) => {
      const u = ez((t - t0) / 1.1), col = LENS.persp.find(p => p[0] === pick)[2], cx = w / 2, cy = h / 2 + 6, s = 7, kx = Math.min((w / 2 - 14) / 126, Math.max(1.4, Math.min(2.4, w / 470)));
      g.clearRect(0, 0, w, h);
      const tgt = (p, i) => {
        if (pick === 'func') { const ring = i < 6 ? 0 : i < 18 ? 1 : 2, n = [6, 12, 24][ring], k = ring ? i - (ring === 1 ? 6 : 18) : i, a = k / n * TAU + t * 0.25 * (ring % 2 ? -1 : 1); return [cx + Math.cos(a) * (34 + ring * 46) * kx, cy + Math.sin(a) * (24 + ring * 30)]; }
        if (pick === 'marx') { if (i < 5) return [cx - 60 + i * 30, 34]; const k = i - 5; return [40 + (k % 19) * ((w - 80) / 18), h - 60 + Math.floor(k / 19) * 26]; }
        if (pick === 'fem') { const side = i % 2, k = i >> 1; return [side ? cx + 60 + (k % 7) * 22 : cx - 60 - (k % 7) * 22, 70 + Math.floor(k / 7) * 34 + (side ? 0 : 24)]; }
        if (pick === 'inter') { const pair = i >> 1, side = i % 2, px = 60 + (pair % 7) * ((w - 120) / 6), py = 60 + Math.floor(pair / 7) * 70; return [px + (side ? 14 : -14), py]; }
        if (pick === 'newr') { const fam = Math.floor(i / 4), k = i % 4, fx = 70 + (fam % 6) * ((w - 140) / 5), fy = 70 + Math.floor(fam / 6) * 80; return [fx + [-16, 16, -6, 8][k], fy + [0, 0, 26, 26][k]]; }
        return [40 + ((i * 97) % (w - 80)), 40 + ((i * 53) % (h - 80))];
      };
      ppl.forEach((p, i) => { const [tx, ty] = tgt(p, i); p.x += (tx - p.x) * cl(dt * 4); p.y += (ty - p.y) * cl(dt * 4); });
      g.globalAlpha = u;
      if (pick === 'func') { g.strokeStyle = 'rgba(63,143,95,.3)'; g.lineWidth = 1.4; [0, 1, 2].forEach(r => { g.beginPath(); g.ellipse(cx, cy, (34 + r * 46) * kx, 24 + r * 30, 0, 0, TAU); g.stroke(); }); txt(g, 'Parts work together like the organs of a body', cx, 16, { c: INK2, al: 'center', px: 13 }); }
      if (pick === 'marx') { g.fillStyle = 'rgba(232,135,90,.12)'; rr(g, cx - 90, 14, 180, 40, 12); g.fill(); txt(g, 'Ruling class: owns the means of production', cx, 66, { c: C.coral, al: 'center', w: 500 }); txt(g, 'Working class: sells its labour', cx, h - 14, { c: INK2, al: 'center' }); for (let k = 0; k < 5; k++) { const yy = ((t * 40 + k * 22) % 70); g.fillStyle = C.gold; g.globalAlpha = u * (1 - yy / 70); g.beginPath(); g.arc(cx - 70 + k * 35, h - 74 - yy, 3, 0, TAU); g.fill(); } g.globalAlpha = u; }
      if (pick === 'fem') { g.strokeStyle = LINE; g.beginPath(); g.moveTo(cx, 40); g.lineTo(cx, h - 20); g.stroke(); txt(g, 'Men', cx + 100, 30, { c: C.blue, w: 500, al: 'center' }); txt(g, 'Women: more unpaid work, less power', cx - 110, 30, { c: C.pink, w: 500, al: 'center' }); }
      if (pick === 'inter') { txt(g, 'Meanings are made in everyday interaction', cx, 18, { c: INK2, al: 'center' }); ppl.forEach((p, i) => { if (i % 2) return; const bx = p.x + 12, by = p.y - 30, k = Math.floor(t * 0.8 + i) % 3; g.fillStyle = '#fff'; g.strokeStyle = col; g.lineWidth = 1.2; rr(g, bx - 12, by - 9, 24, 16, 6); g.fill(); g.stroke(); txt(g, ['…', '?', '!'][k], bx, by - 1, { c: col, al: 'center', w: 600 }); }); }
      if (pick === 'newr') { txt(g, 'Stable two-parent families as the foundation', cx, 18, { c: INK2, al: 'center' }); }
      if (pick === 'post') { txt(g, 'No single pattern: choice, diversity and change', cx, 18, { c: INK2, al: 'center' }); }
      g.globalAlpha = 1;
      ppl.forEach((p, i) => { let pc = col; if (pick === 'marx') pc = i < 5 ? C.coral : INK3; if (pick === 'fem') pc = i % 2 ? C.blue : C.pink; if (pick === 'post') pc = PAL[i % PAL.length]; person(g, p.x, p.y, pick === 'marx' && i < 5 ? s * 1.3 : s, pc, 0.92); });
    });
    cardsHtml();
  };

  /* ---------- 3. agents of socialisation over a life ---------- */
  const AGENTS = [
    ['Family', C.coral, 'Primary', 'Imitation of parents, rewards and punishments, role models, early gender socialisation through toys and clothes.', a => a < 1 ? 1 : a < 5 ? 0.95 : a < 12 ? 0.7 : a < 18 ? 0.45 : a < 30 ? 0.3 : a < 60 ? 0.4 : 0.55],
    ['Education', C.gold, 'Secondary', 'The formal curriculum and the hidden curriculum: punctuality, obedience, competition, and values such as achievement.', a => a < 3 ? 0 : a < 5 ? 0.25 : a < 18 ? 0.75 : a < 23 ? 0.45 : 0.05],
    ['Peers', C.teal, 'Secondary', 'Peer pressure and acceptance: style, slang, music and attitudes; sanctions such as teasing or exclusion.', a => a < 3 ? 0.05 : a < 10 ? 0.35 : a < 20 ? 0.85 : a < 35 ? 0.5 : 0.35],
    ['Media', C.violet, 'Secondary', 'Role models, stereotypes and lifestyles; social media feeds that shape what seems normal.', a => a < 2 ? 0.1 : a < 12 ? 0.45 : a < 25 ? 0.75 : 0.55],
    ['Religion', C.blue, 'Secondary', 'Moral codes, rituals and a sense of belonging; strongly important for some people and absent for others.', a => 0.3],
    ['Workplace', C.green, 'Secondary', 'Workplace norms: dress codes, hierarchy and teamwork, learned through anticipatory socialisation and on the job.', a => a < 16 ? 0 : a < 20 ? 0.35 : a < 65 ? 0.7 : 0.15],
  ];
  W.agents = function (root) {
    const body = frame(root, 'Who socialises you?', 'An illustrative model, not measured data: the length of each petal shows roughly how strongly each agent tends to shape someone at that age. Real lives vary a great deal, for example in how important religion is.');
    const aid = id('age');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label for="${aid}"><span>Age <b></b></span><input id="${aid}" type="range" min="0" max="80" step="1" value="2"></label><button type="button" class="chip" data-a="play">Play a whole life</button><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), sl = body.querySelector('input'), out = body.querySelector('label b'), read = body.querySelector('.read');
    let age = 2, shown = AGENTS.map(a => a[4](2)), sel = 0, play = false;
    function ui() { out.textContent = age + (age === 1 ? ' year' : ' years'); const top = AGENTS.map((a, k) => [a[4](age), k]).sort((x, y) => y[0] - x[0]).slice(0, 2).map(x => AGENTS[x[1]][0]); const a = AGENTS[sel];
      read.innerHTML = `<span>${age < 5 ? 'Early childhood: primary socialisation' : age < 18 ? 'Childhood and youth: secondary socialisation' : age < 65 ? 'Adulthood: socialisation never stops' : 'Later life: new roles such as retirement'}</span><span class="big" style="font-size:22px">${top.join(' and ')}</span><span><b style="color:${a[1]}">${a[0]}</b> (${a[2].toLowerCase()}): ${esc(a[3])}</span><span style="font-size:13px">Click a petal to read about that agent.</span>`; }
    sl.addEventListener('input', () => { age = +sl.value; play = false; ui(); L.poke(); });
    body.querySelector('[data-a=play]').addEventListener('click', () => { age = 0; play = true; L.poke(() => play); });
    c.addEventListener('click', e => { const r = c.getBoundingClientRect(), k = r.width / w || 1, x = (e.clientX - r.left) / k - w / 2, y = (e.clientY - r.top) / k - h / 2; let a = Math.atan2(y, x) + Math.PI / 2; if (a < 0) a += TAU; sel = Math.round(a / (TAU / AGENTS.length)) % AGENTS.length; ui(); L.poke(); });
    let acc = 0;
    const L = loop(c, (dt, t) => {
      if (play) { acc += dt; if (acc > 0.12) { acc = 0; age++; sl.value = age; ui(); if (age >= 80) play = false; } }
      const cx = w / 2, cy = h / 2, R0 = 34, R1 = Math.min(w, h) * 0.42;
      AGENTS.forEach((a, k) => { shown[k] += (a[4](age) - shown[k]) * cl(dt * 5); });
      g.clearRect(0, 0, w, h);
      for (let r = 1; r <= 4; r++) { g.strokeStyle = 'rgba(19,44,39,.07)'; g.beginPath(); g.arc(cx, cy, R0 + (R1 - R0) * r / 4, 0, TAU); g.stroke(); }
      AGENTS.forEach((a, k) => { const ang = -Math.PI / 2 + k / AGENTS.length * TAU, span = TAU / AGENTS.length * 0.42, r = R0 + (R1 - R0) * shown[k];
        const gr = g.createRadialGradient(cx, cy, R0 * 0.6, cx, cy, r); gr.addColorStop(0, a[1] + '33'); gr.addColorStop(1, a[1] + (k === sel ? 'ee' : 'aa'));
        g.fillStyle = gr; g.beginPath(); g.moveTo(cx + Math.cos(ang - span) * R0, cy + Math.sin(ang - span) * R0); g.quadraticCurveTo(cx + Math.cos(ang - span * 1.15) * r * 0.9, cy + Math.sin(ang - span * 1.15) * r * 0.9, cx + Math.cos(ang) * r, cy + Math.sin(ang) * r); g.quadraticCurveTo(cx + Math.cos(ang + span * 1.15) * r * 0.9, cy + Math.sin(ang + span * 1.15) * r * 0.9, cx + Math.cos(ang + span) * R0, cy + Math.sin(ang + span) * R0); g.closePath(); g.fill();
        if (k === sel) { g.strokeStyle = a[1]; g.lineWidth = 2; g.stroke(); }
        const lx = cx + Math.cos(ang) * (Math.max(r, R0 + 30) + 16), ly = cy + Math.sin(ang) * (Math.max(r, R0 + 30) + 16);
        txt(g, a[0], lx, ly, { c: a[1], w: 600, al: Math.abs(Math.cos(ang)) < 0.3 ? 'center' : Math.cos(ang) > 0 ? 'left' : 'right', px: 13 });
        const pulse = ((t * 0.5 + k * 0.17) % 1), pr = r - (r - R0) * pulse; g.globalAlpha = shown[k] * Math.sin(pulse * Math.PI); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx + Math.cos(ang) * pr, cy + Math.sin(ang) * pr, 2.4, 0, TAU); g.fill(); g.globalAlpha = 1; });
      g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, cy, R0 - 4, 0, TAU); g.fill(); g.strokeStyle = LINE; g.stroke();
      const s = 7 + Math.min(age, 18) / 18 * 6; person(g, cx, cy + 4, s, INK);
    });
    ui();
  };

  /* ---------- 4. Lorenz curve and Gini coefficient ---------- */
  W.lorenz = function (root) {
    const body = frame(root, 'How unequal is it?', 'The Lorenz curve lines everyone up from poorest to richest and plots the share of all income they hold. The further it sags below the line of equality, the more unequal the society. The Gini values for countries are rounded World Bank estimates for recent years (they change over time and are measured in slightly different ways); the income shares come from a standard model of how incomes are spread (a log-normal curve), so treat them as close estimates, not official figures.');
    const gid = id('g');
    const PRE = [['Perfect equality', 0], ['Sweden, about', 0.29], ['UK, about', 0.32], ['Malaysia, about', 0.41], ['USA, about', 0.41], ['Brazil, about', 0.52], ['South Africa, about', 0.63]];
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label for="${gid}"><span>Gini coefficient <b></b></span><input id="${gid}" type="range" min="0" max="0.75" step="0.01" value="0.41"></label><div class="seg" role="group" style="flex-wrap:wrap">${PRE.map(p => `<button type="button" data-v="${p[1]}">${p[0]}${p[1] ? ' ' + p[1].toFixed(2) : ''}</button>`).join('')}</div><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 340), sl = body.querySelector('input'), out = body.querySelector('label b'), read = body.querySelector('.read');
    let G = 0.41, shown = 0.41;
    // a log-normal income distribution: L(p) = Φ(Φ⁻¹(p) − σ), with σ chosen so the Gini matches (G = 2Φ(σ/√2) − 1)
    const Phi = x => { const t = 1 / (1 + 0.3275911 * Math.abs(x) / Math.SQRT2), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x / 2); return x >= 0 ? (1 + y) / 2 : (1 - y) / 2; };
    const iPhi = q => { if (q <= 0) return -8; if (q >= 1) return 8; const a = [-39.6968302866538, 220.946098424521, -275.928510446969, 138.357751867269, -30.6647980661472, 2.50662827745924], b = [-54.4760987982241, 161.585836858041, -155.698979859887, 66.8013118877197, -13.2806815528857], c = [-0.00778489400243029, -0.322396458041136, -2.40075827716184, -2.54973253934373, 4.37466414146497, 2.93816398269878], d = [0.00778469570904146, 0.32246712907004, 2.445134137143, 3.75440866190742];
      if (q < 0.02425) { const r = Math.sqrt(-2 * Math.log(q)); return (((((c[0] * r + c[1]) * r + c[2]) * r + c[3]) * r + c[4]) * r + c[5]) / ((((d[0] * r + d[1]) * r + d[2]) * r + d[3]) * r + 1); }
      if (q > 1 - 0.02425) { const r = Math.sqrt(-2 * Math.log(1 - q)); return -(((((c[0] * r + c[1]) * r + c[2]) * r + c[3]) * r + c[4]) * r + c[5]) / ((((d[0] * r + d[1]) * r + d[2]) * r + d[3]) * r + 1); }
      const r = q - 0.5, r2 = r * r; return (((((a[0] * r2 + a[1]) * r2 + a[2]) * r2 + a[3]) * r2 + a[4]) * r2 + a[5]) * r / (((((b[0] * r2 + b[1]) * r2 + b[2]) * r2 + b[3]) * r2 + b[4]) * r2 + 1); };
    const Lz = (p, Gv) => { if (Gv <= 0.001) return p; if (p <= 0) return 0; if (p >= 1) return 1; const sig = Math.SQRT2 * iPhi((Gv + 1) / 2); return Phi(iPhi(p) - sig); };
    function ui() { out.textContent = G.toFixed(2); const b50 = Lz(0.5, G), t10 = 1 - Lz(0.9, G), t1 = 1 - Lz(0.99, G);
      read.innerHTML = `<span>Gini coefficient</span><span class="big">${G.toFixed(2)}</span><span><b>Poorest half of people:</b> ${pct(b50)} of all income</span><span><b>Richest tenth:</b> ${pct(t10)} of all income</span><span><b>Richest 1 in 100:</b> ${(t1 * 100).toFixed(1)}%</span><span>${G < 0.3 ? 'Low inequality: income is shared fairly evenly.' : G < 0.4 ? 'Moderate inequality.' : G < 0.5 ? 'High inequality.' : 'Very high inequality: a small group holds a large share.'}</span>`; }
    sl.addEventListener('input', () => { G = +sl.value; ui(); L.poke(); });
    body.querySelector('.seg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; G = +b.dataset.v; sl.value = G; ui(); L.poke(); });
    const L = loop(c, (dt) => {
      shown += (G - shown) * cl(dt * 6); g.clearRect(0, 0, w, h);
      const pad = 44, X0 = pad, Y0 = h - 64, S = Math.min(w - pad * 2, Y0 - 16), X = p => X0 + p * S, Y = v => Y0 - v * S;
      g.fillStyle = 'rgba(63,143,95,.1)'; g.beginPath(); g.moveTo(X(0), Y(0)); for (let p = 0; p <= 1.0001; p += 0.01) g.lineTo(X(p), Y(Lz(p, shown))); g.lineTo(X(1), Y(1)); g.closePath(); g.fill();
      g.strokeStyle = LINE; g.lineWidth = 1; g.strokeRect(X0, Y(1), S, S);
      g.setLineDash([5, 5]); g.strokeStyle = INK3; g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(1), Y(1)); g.stroke(); g.setLineDash([]);
      g.strokeStyle = C.violet; g.lineWidth = 3; g.beginPath(); for (let p = 0; p <= 1.0001; p += 0.01) { const x = X(p), y = Y(Lz(p, shown)); p ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
      txt(g, 'Line of equality', X(0.62), Y(0.7), { c: INK3, px: 12, al: 'right' }); txt(g, 'Lorenz curve', X(0.8), Y(Lz(0.8, shown)) + 14, { c: C.violet, w: 500, px: 12 });
      txt(g, 'Share of people, poorest first →', X(0.5), Y0 + 14, { c: INK2, px: 12, al: 'center' }); g.save(); g.translate(14, Y(0.5)); g.rotate(-Math.PI / 2); txt(g, 'Share of all income →', 0, 0, { c: INK2, px: 12, al: 'center' }); g.restore();
      // ten groups of people underneath, each sized by its share of income
      const bx = X0 + S + 26, avail = w - bx - 10;
      if (avail > 90) { txt(g, 'Each tenth of people', bx, 18, { c: INK2, px: 12 }); for (let d = 0; d < 10; d++) { const share = Lz((d + 1) / 10, shown) - Lz(d / 10, shown), y = 40 + d * ((Y0 - 40) / 10), bw = Math.min(avail - 40, share * avail * 2.4); g.fillStyle = PAL[d % 2 ? 0 : 1] + '33'; rr(g, bx, y, Math.max(3, bw), 14, 5); g.fill(); g.fillStyle = d === 9 ? C.coral : C.violet; rr(g, bx, y, Math.max(3, bw), 14, 5); g.globalAlpha = 0.85; g.fill(); g.globalAlpha = 1; txt(g, pct(share), bx + Math.max(3, bw) + 6, y + 7, { px: 11.5, c: INK2 }); } txt(g, 'poorest tenth at top', bx, Y0 + 14, { c: INK3, px: 11 }); }
    });
    ui();
  };

  /* ---------- 5. social mobility ---------- */
  W.mobility = function (root) {
    const body = frame(root, 'Open or closed?', 'An illustrative mobility table. Left: the class people grew up in. Right: the class they end up in. Slide from a closed society (everyone stays in their parents\' class, like a caste system) to a perfectly open one (where you start makes no difference). Real societies sit in between.');
    const oid = id('o');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label for="${oid}"><span>How open is society? <b></b></span><input id="${oid}" type="range" min="0" max="100" step="1" value="35"></label><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 330), sl = body.querySelector('input'), out = body.querySelector('label b'), read = body.querySelector('.read');
    const names = ['Upper', 'Middle', 'Working', 'Poorest'], cols = [C.gold, C.violet, C.teal, C.coral], share = [0.08, 0.32, 0.4, 0.2];
    let open = 0.35;
    const M = o => share.map((_, i) => share.map((s, j) => (1 - o) * (i === j ? 1 : 0) + o * s));
    function ui() { out.textContent = open === 0 ? 'closed' : open === 1 ? 'fully open' : Math.round(open * 100) + '%'; const m = M(open); let same = 0, up = 0, down = 0; m.forEach((row, i) => row.forEach((v, j) => { const f = share[i] * v; if (i === j) same += f; else if (j < i) up += f; else down += f; }));
      read.innerHTML = `<span>Of everyone in this society</span><span class="big">${pct(same)}</span><span>stay in the class they were born into</span><span><b style="color:${C.gold}">Upwardly mobile:</b> ${pct(up)}</span><span><b style="color:${C.coral}">Downwardly mobile:</b> ${pct(down)}</span><span>${open < 0.1 ? 'Like a closed system such as caste: status is ascribed at birth.' : open < 0.6 ? 'Some mobility, but class of origin still shapes destination strongly. This is the pattern most mobility studies find.' : 'Near-perfect meritocracy: where you start barely predicts where you end up.'}</span>`; }
    sl.addEventListener('input', () => { open = +sl.value / 100; ui(); L.poke(); });
    const dots = []; const R = rng(11); for (let k = 0; k < 70; k++) dots.push({ u: R(), i: 0, j: 0, sp: 0.18 + R() * 0.14 });
    const L = loop(c, (dt) => {
      g.clearRect(0, 0, w, h); const m = M(open), x0 = 92, x1 = w - 92, top = 18, H2 = h - 36;
      const yL = [], yR = []; let a = top; share.forEach((s, i) => { yL.push([a, a + s * H2]); a += s * H2 + 0; }); a = top; share.forEach((s, j) => { yR.push([a, a + s * H2]); a += s * H2; });
      const offL = yL.map(v => v[0]), offR = yR.map(v => v[0]);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const f = share[i] * m[i][j] * H2; if (f < 0.3) continue; const ya = offL[i], yb = offR[j]; offL[i] += f; offR[j] += f;
        const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, cols[i] + 'aa'); gr.addColorStop(1, cols[j] + 'aa'); g.fillStyle = gr; g.globalAlpha = i === j ? 0.55 : 0.8;
        g.beginPath(); g.moveTo(x0, ya); g.bezierCurveTo((x0 + x1) / 2, ya, (x0 + x1) / 2, yb, x1, yb); g.lineTo(x1, yb + f); g.bezierCurveTo((x0 + x1) / 2, yb + f, (x0 + x1) / 2, ya + f, x0, ya + f); g.closePath(); g.fill(); g.globalAlpha = 1; }
      share.forEach((s, i) => { g.fillStyle = cols[i]; rr(g, x0 - 12, yL[i][0] + 1, 12, yL[i][1] - yL[i][0] - 2, 3); g.fill(); rr(g, x1, yR[i][0] + 1, 12, yR[i][1] - yR[i][0] - 2, 3); g.fill(); txt(g, names[i], x0 - 18, (yL[i][0] + yL[i][1]) / 2, { al: 'right', c: cols[i], w: 600, px: 12.5 }); txt(g, names[i], x1 + 18, (yR[i][0] + yR[i][1]) / 2, { c: cols[i], w: 600, px: 12.5 }); });
      txt(g, 'Parents\' class', x0, h - 8, { c: INK2, px: 12, al: 'center' }); txt(g, 'Own class', x1, h - 8, { c: INK2, px: 12, al: 'center' });
      dots.forEach(d => { d.u += d.sp * dt; if (d.u > 1) { d.u = 0; const r = Math.random(); let acc = 0; d.i = 0; for (let i = 0; i < 4; i++) { acc += share[i]; if (r < acc) { d.i = i; break; } } const r2 = Math.random(); acc = 0; d.j = d.i; for (let j = 0; j < 4; j++) { acc += m[d.i][j]; if (r2 < acc) { d.j = j; break; } } d.ya = lerp(yL[d.i][0], yL[d.i][1], 0.2 + Math.random() * 0.6); d.yb = lerp(yR[d.j][0], yR[d.j][1], 0.2 + Math.random() * 0.6); }
        if (d.ya === undefined) return; const u = d.u, x = lerp(x0, x1, u), y = lerp(d.ya, d.yb, ez(u)); g.fillStyle = '#fff'; g.globalAlpha = Math.sin(u * Math.PI); g.beginPath(); g.arc(x, y, 2.6, 0, TAU); g.fill(); g.globalAlpha = 1; });
    });
    ui();
  };

  // which live models belong to which lecture, and the list of all of them (filled in by widgets2.js too)
  window.__SOC_W = { W, C, PAL, INK, INK2, INK3, LINE, esc, cl, lerp, ez, pct, cv, loop, frame, id, seg, segHtml, person, rr, txt, arrow, rng, kills, TAU };
})();

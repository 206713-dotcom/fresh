/* Fresh IELTS Test Room: marking. No page code here, so it also runs in node (test/score.js).
   - Listening and Reading: every answer against the key, as an examiner's clerk would: the right word, spelt right,
     inside the word limit. Then the raw score becomes a band (../ielts/js/shared.js).
   - Writing and Speaking: a band for each criterion.
       1. measure(): things that can be counted (length, paragraphs, an overview, linking words, range of words and
          sentences, slips) give a quick estimate and concrete suggestions. This always runs.
       2. The AI marker on the student's device (none at the moment), when it is downloaded, reads the answer against
          the band descriptors and gives its own bands and comments (aiPrompt / aiRead). The two are blended, and the
          counted limits still apply (an answer far under length cannot score high).
     Both are estimates, and the page says so.
   - study(): from what went wrong, the lessons to study next.
   window.IELTSScore = { questions, markSection, measure, aiPrompt, aiRead, blend, taskBand, writingBand, study, … } */
(function (root) {
  'use strict';
  const SH = root.IELTSShared || (typeof require !== 'undefined' ? require('../../ielts/js/shared.js') : null);
  const LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const half = x => Math.floor(x * 2 + 0.5) / 2, halfDown = x => Math.floor(x * 2 + 1e-9) / 2;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  /* ================= the questions of a section, numbered 1 to 40 ================= */
  // skill: 'L' or 'R'. Returns [{ n, part, g (the group), i (item index, or the slot of a "choose TWO"), key, type }]
  function questions(test, skill) {
    const parts = skill === 'L' ? test.listening.parts : test.reading.passages, out = [];
    parts.forEach((P, pi) => P.groups.forEach(g => {
      const type = skill + ':' + (g.type === 'mcq' || g.type === 'multi' ? g.type : (g.variant || g.type));
      if (g.type === 'multi') g.a.forEach((a, k) => out.push({ n: out.length + 1, part: pi, g, i: k, type }));
      else g.items.forEach((it, i) => out.push({ n: out.length + 1, part: pi, g, i, it, type }));
    }));
    return out;
  }

  /* ================= one written answer against the key ================= */
  const neat = s => figures(String(s == null ? '' : s).toLowerCase().replace(/[’‘]/g, "'").replace(/[“”"]/g, '').replace(/\s*-\s*/g, '-').trim());
  const tidy = s => neat(s).replace(/-/g, ' ').replace(/[.,;!?]+$/g, '').replace(/\s+/g, ' ').trim();
  // 14th March = 14 March, £45.00 = £45 = 45, 1,200 = 1200, per cent = %
  const loose = s => tidy(s).replace(/(\d)(st|nd|rd|th)\b/g, '$1').replace(/(\d),(\d{3})\b/g, '$1$2').replace(/[£$€]\s*/g, '').replace(/\.00\b/g, '').replace(/\s*(per cent|percent)\b/g, '%').replace(/\bpounds?\b|\bdollars?\b|\beuros?\b/g, '').replace(/\s+/g, ' ').trim();
  const isNum = w => /^[£$€]?\d[\d,.:/%]*(st|nd|rd|th|am|pm)?$/i.test(w);
  function lev(a, b) { const m = a.length, n = b.length; if (Math.abs(m - n) > 2) return 3; let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; } return prev[n]; }
  // numbers written as words become figures: twenty-four = 24, nine = 9, a hundred and twenty = 120
  const UNIT = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  function figures(s) {
    const ws = String(s).split(/\s+/), out = []; let i = 0;
    while (i < ws.length) {
      let v = null, j = i; const one = w => UNIT.indexOf(w);
      const tens = () => { const p = String(ws[j]).split('-'), t = TENS.indexOf(p[0]); if (t >= 0) { let n = 20 + t * 10; if (p.length === 2 && one(p[1]) > 0 && one(p[1]) < 10) n += one(p[1]); else if (p.length > 1) return null; else if (one(ws[j + 1]) > 0 && one(ws[j + 1]) < 10) { n += one(ws[j + 1]); j++; } j++; return n; } if (one(ws[j]) >= 0) return one(ws[j++]); return null; };
      if (ws[j] === 'a' && ws[j + 1] === 'hundred') { v = 1; j++; } else v = tens();
      if (v == null && ws[j] === 'hundred') { v = 100; j++; } else if (v != null && ws[j] === 'hundred') { v *= 100; j++; const k = j; if (ws[j] === 'and') j++; const r = tens(); if (r != null) v += r; else j = k; }
      if (v == null) { out.push(ws[i]); i++; } else { out.push(String(v)); i = j; }
    }
    return out.join(' ');
  }
  // { ok, why }: why is '' | 'blank' | 'limit' | 'spelling' | 'wrong'
  function checkText(given, accepted, limit) {
    const g = tidy(given); if (!g) return { ok: false, why: 'blank' };
    const want = accepted.map(loose), got = loose(g);
    if (want.includes(got)) {
      const ws = neat(given).replace(/[.,;!?]+$/g, '').split(/\s+/), words = ws.filter(w => !isNum(w)).length, nums = ws.length - words;
      if (limit && (words > limit.words || nums > 1 || (nums && !limit.number && !accepted.some(a => /\d/.test(a))))) return { ok: false, why: 'limit' };
      return { ok: true, why: '' };
    }
    // the right answer with extra words around it is over the limit, not right
    if (want.some(w => (' ' + got + ' ').includes(' ' + w + ' '))) return { ok: false, why: 'limit' };
    if (want.some(w => w.length > 3 && !/^\d/.test(w) && lev(w, got) <= (w.length > 7 ? 2 : 1))) return { ok: false, why: 'spelling' };
    return { ok: false, why: 'wrong' };
  }

  /* ================= a whole Listening or Reading section ================= */
  // answers: { [question number]: text | option index | option key | [two indexes] for the first slot of a "choose TWO" }
  function markSection(test, skill, answers) {
    const Q = questions(test, skill), rows = [], types = {};
    answers = answers || {};
    Q.forEach(q => {
      const g = q.g, a = answers[q.n]; let ok = false, why = 'wrong', given = '', right = '';
      if (g.type === 'completion') { const r = checkText(a, q.it.a, g.limit); ok = r.ok; why = r.why; given = a == null ? '' : String(a); right = q.it.a[0]; }
      else if (g.type === 'mcq') { right = LET[q.it.a]; given = a == null || a === '' ? '' : LET[+a]; ok = given === right; why = given ? 'wrong' : 'blank'; }
      else if (g.type === 'multi') { const first = Q.find(x => x.g === g).n, picks = (answers[first] || []).map(Number).sort((x, y) => x - y), want = g.a.slice().sort((x, y) => x - y);
        // one mark for each right letter, in any order
        const hits = picks.filter(p => want.includes(p)); ok = q.i < hits.length; right = want.map(x => LET[x]).join(', '); given = picks.map(x => LET[x]).join(', '); why = picks.length ? 'wrong' : 'blank'; }
      else { right = String(q.it.a); given = a == null ? '' : String(a); ok = given === right; why = given ? 'wrong' : 'blank'; }
      if (ok) why = '';
      rows.push({ n: q.n, part: q.part, type: q.type, ok, why, given, right, note: (q.it && q.it.why) || g.why || '' });
      const t = types[q.type] || (types[q.type] = { right: 0, total: 0 }); t.total++; if (ok) t.right++;
    });
    const raw = rows.filter(r => r.ok).length;
    return { skill, raw, total: rows.length, band: SH.band(skill, raw), rows, types,
      blank: rows.filter(r => r.why === 'blank').length, spelling: rows.filter(r => r.why === 'spelling').length, limit: rows.filter(r => r.why === 'limit').length };
  }

  /* ================= Writing and Speaking: what can be counted ================= */
  const WORDS = s => String(s || '').toLowerCase().match(/[a-z]+(?:['’][a-z]+)?/g) || [];
  const SENTS = s => String(s || '').split(/(?<=[.!?])\s+|\n+/).map(x => x.trim()).filter(x => x.split(/\s+/).length > 2);
  const PARAS = s => String(s || '').split(/\n\s*\n|\n/).map(x => x.trim()).filter(x => x.split(/\s+/).length > 7);
  const LINK = ['however', 'moreover', 'furthermore', 'in addition', 'therefore', 'consequently', 'as a result', 'for example', 'for instance', 'on the other hand', 'in contrast', 'by contrast', 'whereas', 'while', 'although', 'even though', 'despite', 'in spite of', 'nevertheless', 'nonetheless', 'similarly', 'likewise', 'firstly', 'secondly', 'finally', 'in conclusion', 'to conclude', 'to sum up', 'overall', 'in summary', 'because', 'since', 'so that', 'thus', 'hence', 'instead', 'meanwhile', 'subsequently', 'in other words', 'that is why', 'as well as', 'not only', 'such as', 'in particular', 'as for', 'with regard to', 'turning to', 'in fact', 'indeed', 'on the whole', 'by comparison', 'compared with', 'compared to', 'after that', 'then', 'also', 'but', 'so'];
  const COMPLEX = /\b(which|who|whose|whom|where|when|while|whereas|although|though|because|since|unless|if|whether|despite|having|until|once|so that|in order to|rather than|as long as|provided that|that)\b/g;
  const OVERVIEW = /\b(overall|in general|it is clear that|it is evident that|generally speaking|the most (?:striking|noticeable|significant)|in summary|to summarise|to summarize|as an overall trend|on the whole)\b/i;
  const POSITION = /\b(i (?:strongly |firmly |completely |partly |partially |largely |totally )?(?:believe|think|agree|disagree|feel|would argue|am convinced)|in my (?:opinion|view)|from my (?:point of view|perspective)|my (?:view|opinion|position) is|it seems to me)\b/i;
  const CONCLUDE = /\b(in conclusion|to conclude|to sum up|in summary|all in all|on balance|overall,)\b/i;
  const EXAMPLE = /\b(for example|for instance|such as|to illustrate|a good example|namely)\b/i;
  const COMPARE = /\b(than|whereas|while|compared (?:with|to)|in contrast|by contrast|twice|double|half|the highest|the lowest|the largest|the smallest|the most|the least|more than|less than|fewer than|similar|respectively|as (?:much|many|high|low) as)\b/gi;
  // a process: words that show the order of the stages, and passive verbs
  const ORDER = /\b(first(?:ly)?|next|then|once|before|after(?:wards| that)?|when|following this|at (?:the next|this) stage|the (?:first|second|third|next|last|final) (?:stage|step)|subsequently|finally|lastly|begins?|beginning|ends?|ending|until)\b/gi;
  const PASSIVE = /\b(?:is|are|been|being)\s+(?:(?:\w+ly|then|also|not|still|first|next)\s+)?(?:\w+ed|made|put|taken|spun|kept|left|sent|cut|sold|ground|held|fed|driven|built|brought|bought)\b/gi;
  const TREND = /\b(rose|risen|rise|increased?|grew|grown|growth|climbed|fell|fallen|fall|decreased?|declined?|dropped|drop|remained|stayed|stable|steady|steadily|fluctuated?|peaked|peak|plateau|levelled off|doubled|halved|overtook|sharply|gradually|slightly|dramatically|significantly|rapidly)\b/gi;
  const COMMON = new Set('the of and to a in is it that for on with as are this be by was have has not but they you at or from an more their can will there which one all were would other people some what when about them these many than so if no do out up who its also into very much most only such should could may our we i he she his her my your then any had been because how each both over between after before where while does did being those too own same just like us me him'.split(' '));
  const count = (s, re) => (String(s).match(re) || []).length;

  // task: 'w1' | 'w2' | 's' (the whole speaking transcript). o: { kind (the Task 1 picture: 'process' is marked on order and passives, not on figures), prompt, min (words asked for), answers (speaking: [{ part, text }]) }
  function measure(text, task, o) {
    o = o || {}; text = String(text || '');
    const w = WORDS(text), n = w.length, sents = SENTS(text), paras = PARAS(text), low = ' ' + text.toLowerCase().replace(/\s+/g, ' ') + ' ';
    const links = LINK.filter(l => low.includes(' ' + l + ' ') || low.includes(' ' + l + ',')), uniq = new Set(w);
    const content = w.filter(x => !COMMON.has(x)), long = new Set(content.filter(x => x.length >= 8));
    const win = w.slice(0, 200), ttr = win.length ? new Set(win).size / win.length : 0;   // range of words in the first 200
    const avgSent = sents.length ? n / sents.length : 0, complexPer = sents.length ? count(low, COMPLEX) / sents.length : 0;
    // slips that can be seen without understanding the text
    const slips = count(text, /(^|[.!?]\s+)[a-z]/g) + count(text, /\bi\b(?!['’.])/g) + count(text, /\b(\w+)\s+\1\b/gi) + count(text, /\s,|\s\./g) + count(low, /\b(alot|dont|cant|wont|didnt|doesnt|isnt|its a |childrens|peoples are|informations|advices|researches|knowledges|equipments|he have|she have|it have|people is|people was|they was|there is many|more better|more easier|much people|less people|didn't went|must to|can to)\b/g);
    const freq = {}; content.forEach(x => { freq[x] = (freq[x] || 0) + 1; });
    // in Task 1 the names in the chart and the question have to be repeated, so they are not counted
    const given = task === 'w1' ? new Set(WORDS((o.prompt || '') + ' ' + (o.labels || []).join(' '))) : new Set();
    const repeated = Object.entries(freq).filter(([k, v]) => v >= Math.max(5, n / 45) && k.length > 3 && !given.has(k)).sort((a, b) => b[1] - a[1]).map(x => x[0]).slice(0, 3);
    const overLink = LINK.filter(l => count(low, new RegExp('\\b' + l + '\\b', 'g')) >= 4 && l.length > 3).slice(0, 2);
    const copied = o.prompt ? (() => { const p = new Set(WORDS(o.prompt).filter(x => !COMMON.has(x))); return content.length ? content.filter(x => p.has(x)).length / content.length : 0; })() : 0;
    const M = { longWords: [...long].slice(0, 12), task, words: n, sentences: sents.length, paragraphs: paras.length, links, linkCount: links.length, ttr, long: long.size, longShare: n ? long.size / n : 0, avgSent, complexPer, slips, slipRate: n ? slips / n * 100 : 0, repeated, overLink, copied,
      overview: OVERVIEW.test(text), position: POSITION.test(text), conclusion: CONCLUDE.test(text), example: EXAMPLE.test(text), figures: count(text, /\d+(?:[.,]\d+)?\s*%?/g), compares: count(text, COMPARE), trends: count(text, TREND),
      process: task === 'w1' && o.kind === 'process', order: count(text, ORDER), passives: count(text, PASSIVE) };
    const min = o.min || (task === 'w1' ? 150 : task === 'w2' ? 250 : 0);
    M.min = min; M.short = min ? n < min : false;

    /* the estimate: start at a middle band and move for what the answer shows. Deliberately cautious. */
    const range = clamp(5 + (ttr - 0.52) * 12 + (M.longShare - 0.05) * 22 - repeated.length * 0.3, 3.5, 8);
    const plainAt = task === 'w1' ? 0.4 : 0.7;   // a report on data needs fewer joining words than an argument
    const gram = clamp(5.2 + (task === 'w1' ? 0.4 : 0) + (complexPer - plainAt) * 1.4 + (avgSent > 13 && avgSent < 30 ? 0.5 : -0.3) - M.slipRate * 0.9, 3.5, 8);
    let task1, coh;
    if (M.process) {
      task1 = 5 + (M.overview ? 1 : -0.5) + (M.order >= 5 ? 0.7 : M.order >= 3 ? 0.3 : -0.6) + (M.passives >= 6 ? 0.8 : M.passives >= 3 ? 0.3 : -0.6);
      coh = 5 + (paras.length >= 3 ? 0.8 : paras.length === 2 ? 0.3 : -0.5) + (M.order >= 6 ? 0.9 : M.order >= 4 ? 0.5 : M.order >= 2 ? 0 : -0.6) - overLink.length * 0.3;
    } else if (task === 'w1') {
      task1 = 5 + (M.overview ? 1 : -0.5) + (M.figures >= 6 ? 0.6 : M.figures >= 3 ? 0.2 : -0.8) + (M.compares >= 4 ? 0.6 : M.compares >= 2 ? 0.3 : -0.3) + (M.trends >= 4 ? 0.3 : 0);
      coh = 5 + (paras.length >= 3 ? 0.8 : paras.length === 2 ? 0.3 : -0.5) + (links.length >= 6 ? 0.9 : links.length >= 4 ? 0.5 : links.length >= 2 ? 0 : -0.6) - overLink.length * 0.3;
    } else if (task === 'w2') {
      task1 = 5 + (M.position ? 0.7 : -0.5) + (M.conclusion ? 0.5 : -0.4) + (M.example ? 0.4 : -0.2) + (paras.length >= 4 ? 0.5 : 0) + (n >= 280 ? 0.3 : 0);
      coh = 5 + (paras.length >= 4 ? 1 : paras.length === 3 ? 0.4 : -0.8) + (links.length >= 8 ? 0.9 : links.length >= 5 ? 0.5 : links.length >= 3 ? 0 : -0.6) - overLink.length * 0.3;
    } else {
      // speaking: how much is said, and how it is joined
      const per = (o.answers || []).filter(a => a.part !== 2).map(a => WORDS(a.text).length), p2 = (o.answers || []).filter(a => a.part === 2).reduce((s, a) => s + WORDS(a.text).length, 0);
      const avg = per.length ? per.reduce((a, b) => a + b, 0) / per.length : 0, silent = per.filter(x => x < 4).length;
      M.avgAnswer = avg; M.part2Words = p2; M.unanswered = silent;
      task1 = null;
      coh = 4.5 + (avg >= 45 ? 1.6 : avg >= 30 ? 1.1 : avg >= 18 ? 0.5 : avg >= 10 ? 0 : -1) + (p2 >= 220 ? 1 : p2 >= 150 ? 0.6 : p2 >= 90 ? 0.1 : -0.7) + (links.length >= 8 ? 0.6 : links.length >= 4 ? 0.3 : -0.3) - (per.length ? silent / per.length * 3 : 0);
    }
    const est = { cc: clamp(coh, 3, 8), lr: range, gra: gram }; if (task1 != null) est.ta = clamp(task1, 3, 8);
    // limits that hold whatever else is true
    const cap = {};
    if (!n) Object.keys(est).forEach(k => { est[k] = 0; cap[k] = 0; });
    else if (task !== 's') {
      const r = n / min;
      if (r < 0.2) Object.keys(est).forEach(k => { cap[k] = 2; }); else if (r < 0.4) Object.keys(est).forEach(k => { cap[k] = 3.5; });
      else if (r < 0.6) { cap.ta = 4; cap.cc = 5; cap.lr = 5; cap.gra = 5; } else if (r < 0.8) cap.ta = 5; else if (r < 1) cap.ta = 6;
      if (copied > 0.75 && n < min * 1.3) Object.keys(est).forEach(k => { cap[k] = Math.min(cap[k] == null ? 9 : cap[k], 3); });
      if (task === 'w1' && !M.overview) cap.ta = Math.min(cap.ta == null ? 9 : cap.ta, 5.5);   // no overview: the descriptors hold Task Achievement at band 5
      if (task === 'w2' && paras.length < 2) cap.cc = Math.min(cap.cc == null ? 9 : cap.cc, 5);
    } else if (n < 60) Object.keys(est).forEach(k => { cap[k] = 3.5; });
    Object.keys(cap).forEach(k => { if (est[k] != null) est[k] = Math.min(est[k], cap[k]); });
    Object.keys(est).forEach(k => { est[k] = half(est[k]); });
    M.est = est; M.cap = cap; M.tips = tips(M);
    return M;
  }

  // suggestions from what was counted: each is { c (criterion), t (text), key (what to study) }
  function tips(M) {
    const T = [], t = M.task, add = (c, text, key) => T.push({ c, t: text, key });
    if (!M.words) { add('ta', 'Nothing was written for this task, so it cannot be given a band.', t === 'w1' ? 'W1:TA' : t === 'w2' ? 'W2:TR' : 'S:P1'); return T; }
    if (t !== 's') {
      if (M.short) add('ta', `You wrote ${M.words} words. ${t === 'w1' ? 'Task 1' : 'Task 2'} asks for at least ${M.min}, and a short answer loses marks for ${t === 'w1' ? 'Task Achievement' : 'Task Response'}.`, t === 'w1' ? 'W1:TA' : 'W2:dev');
      if (M.copied > 0.6) add('ta', 'Much of your answer repeats the words of the question. Copied wording is not counted: put the question into your own words.', t === 'w1' ? 'W1:TA' : 'W2:frame');
      if (t === 'w1') {
        if (!M.overview && M.process) add('ta', 'There is no clear overview. Add one or two sentences, beginning “Overall,”, that say how many stages there are and where the process starts and ends. Without it Task Achievement stays at about band 5.', 'W1:process');
        else if (!M.overview) add('ta', 'There is no clear overview. Add one or two sentences, beginning “Overall,”, that give the main trend or the biggest difference without figures. Without it Task Achievement stays at about band 5.', 'W1:TA');
        if (M.process) {
          if (M.passives < 4) add('ta', 'A process is described mostly in the present simple passive, because who does it does not matter: “the fruit is washed”, not “they wash the fruit”.', 'W1:process');
          if (M.order < 4) add('cc', 'Show the order of the stages with words such as first, once, at the next stage and finally, and mention every stage.', 'W1:process');
        } else {
        if (M.figures < 4) add('ta', 'Support each main feature with figures from the chart. You gave very few.', 'W1:data');
        if (M.compares < 2) add('ta', 'The task says “make comparisons where relevant”. Compare the categories (higher than, twice as many, whereas), do not only list them.', 'W1:data');
        }
        if (M.position) add('ta', 'Task 1 is a report: describe what the data shows and leave out your own opinion.', 'W1:TA');
      } else {
        if (!M.position) add('ta', 'Your own position is not stated clearly. Say what you think in the introduction and keep to it.', 'W2:TR');
        if (!M.conclusion) add('ta', 'End with a short conclusion that answers the question directly (“In conclusion, …”).', 'W2:frame');
        if (!M.example) add('ta', 'Support each main idea with an example or a specific reason (“For example, …”).', 'W2:dev');
      }
      const wantP = t === 'w1' ? 3 : 4;
      if (M.paragraphs < wantP) add('cc', `You have ${M.paragraphs || 'no clear'} paragraph${M.paragraphs === 1 ? '' : 's'}. Use ${t === 'w1' ? 'three or four (introduction, overview, details)' : 'four or five (introduction, two or three body paragraphs, conclusion)'}, with a blank line between them.`, t === 'w1' ? 'W:CC' : 'W2:dev');
    } else {
      if (M.unanswered) add('cc', `${M.unanswered} question${M.unanswered === 1 ? ' was' : 's were'} left almost unanswered. In the test, always say something: a short answer with one reason is worth far more than silence.`, 'S:FC');
      if (M.avgAnswer < 18) add('cc', `Your Part 1 and Part 3 answers average ${Math.round(M.avgAnswer)} word${Math.round(M.avgAnswer) === 1 ? '' : 's'}. Extend them: answer, give a reason, add an example.`, M.avgAnswer < 10 ? 'S:P1' : 'S:P3');
      if (M.part2Words < 150) add('cc', `Your Part 2 talk was ${M.part2Words} words, about ${Math.max(1, Math.round(M.part2Words / 130 * 6) / 6 * 60 | 0)} seconds of speech. Aim to keep going for the full two minutes (about 230 to 260 words) by covering every point on the card.`, 'S:P2');
    }
    if (!M.process && M.linkCount < (t === 'w2' ? 4 : 3)) add('cc', 'Few linking words or phrases were found. Show how ideas connect: however, as a result, for example, whereas.', t === 's' ? 'S:FC' : 'W:CC');
    if (M.overLink.length) add('cc', `“${M.overLink.join('” and “')}” ${M.overLink.length > 1 ? 'are' : 'is'} used again and again. Vary your linking words, and let some sentences follow on without one.`, t === 's' ? 'S:FC' : 'W:CC');
    if (M.repeated.length) add('lr', `You repeat “${M.repeated.join('”, “')}” many times. Use a synonym, a pronoun or a different word form.`, t === 's' ? 'S:LR' : 'W:LR');
    if (M.ttr < 0.5 || M.longShare < 0.04) add('lr', 'The range of vocabulary is narrow. Use more precise, less common words and natural collocations for the topic.', t === 's' ? 'S:LR' : 'W:LR');
    if (M.complexPer < (t === 'w1' ? 0.3 : 0.6)) add('gra', 'Most sentences are simple. Join ideas with which, although, because, if and while to show a range of structures.', t === 's' ? 'S:GRA' : 'W:range');
    if (t !== 's' && M.avgSent > 32) add('gra', `Your sentences average ${Math.round(M.avgSent)} words. Very long sentences are hard to control: split some.`, 'W:GRA');
    if (t !== 's' && M.slipRate > 0.8) add('gra', 'There are slips an examiner would count: missing capital letters, a lower-case “i”, repeated words, or common errors such as uncountable nouns in the plural. Leave two minutes to check.', 'W:GRA');
    return T;
  }

  /* ================= Writing and Speaking: the AI marker's part ================= */
  const CRIT = {
    w1: [['ta', 'Task Achievement'], ['cc', 'Coherence and Cohesion'], ['lr', 'Lexical Resource'], ['gra', 'Grammatical Range and Accuracy']],
    w2: [['ta', 'Task Response'], ['cc', 'Coherence and Cohesion'], ['lr', 'Lexical Resource'], ['gra', 'Grammatical Range and Accuracy']],
    s: [['cc', 'Fluency and Coherence'], ['lr', 'Lexical Resource'], ['gra', 'Grammatical Range and Accuracy']]
  };
  const DESC = {
    ta1: 'Task Achievement: 9 fully satisfies the task; 8 covers all requirements, highlights key features well; 7 clear overview of main trends, key features highlighted but could be more fully extended; 6 has an overview, key features covered but some detail irrelevant or inaccurate; 5 recounts detail mechanically with no clear overview, or figures not supported; 4 attempts the task but misses key features; 3 fails to address the task.',
    ta2: 'Task Response: 9 fully addresses all parts with fully developed ideas; 8 sufficiently addresses all parts, well-developed response; 7 addresses all parts, clear position throughout, main ideas extended and supported but may over-generalise; 6 addresses all parts though some more fully, relevant position, some ideas underdeveloped; 5 addresses the task only partly, position unclear, limited development; 4 minimal or tangential response; 3 does not adequately address the task.',
    cc: 'Coherence and Cohesion: 9 cohesion attracts no attention, skilful paragraphing; 8 sequences information logically, paragraphs well; 7 logically organised, clear progression, range of cohesive devices with some over- or under-use; 6 arranged coherently, cohesive devices sometimes faulty or mechanical; 5 some organisation but no overall progression, repetitive or inadequate linking; 4 not arranged coherently; 3 no logical organisation.',
    fc: 'Fluency and Coherence: 9 speaks at length with fully appropriate cohesion; 8 fluent, develops topics coherently; 7 speaks at length without noticeable effort, range of connectives; 6 willing to speak at length, sometimes loses coherence, connectives not always appropriate; 5 usually keeps going but relies on repetition, over-uses certain connectives; 4 short answers, frequent breakdowns; 3 long pauses, very limited linking.',
    lr: 'Lexical Resource: 9 wide range, natural and sophisticated; 8 wide range used fluently, skilful less common items, rare errors; 7 sufficient range for flexibility, some less common items and awareness of collocation, occasional errors; 6 adequate range, some errors in word choice or spelling that do not impede; 5 limited range, noticeable errors that may cause difficulty; 4 basic vocabulary, repetitive or inappropriate; 3 very limited.',
    gra: 'Grammatical Range and Accuracy: 9 wide range, error-free apart from slips; 8 wide range, majority of sentences error-free; 7 variety of complex structures, frequent error-free sentences, some errors persist; 6 mix of simple and complex forms, some errors that rarely reduce communication; 5 limited range, complex sentences attempted but less accurate, frequent errors; 4 very limited range, errors predominate; 3 errors distort meaning.'
  };
  // the descriptor for one band of one criterion: descAt('w1', 'ta', 6) gives 'has an overview, key features covered …'
  function descAt(task, k, band) {
    const key = k === 'ta' ? (task === 'w1' ? 'ta1' : 'ta2') : k === 'cc' && task === 's' ? 'fc' : k, s = DESC[key], b = Math.max(3, Math.min(9, Math.floor(band)));
    if (!s) return ''; const part = s.slice(s.indexOf(':') + 1).split(';').map(x => x.trim()).find(x => x.startsWith(b + ' '));
    return part ? part.slice(String(b).length + 1).replace(/\.$/, '') : '';
  }
  // what was counted, criterion by criterion, in plain words: { ta: [..], cc: [..], lr: [..], gra: [..] }
  function evidence(M) {
    const E = { ta: [], cc: [], lr: [], gra: [] }, t = M.task, yes = (v, a, b) => v ? a : b;
    if (!M.words) return E;
    if (t === 'w1') {
      E.ta.push(`${M.words} words (at least ${M.min} asked).`, yes(M.overview, 'An overview sentence was found.', 'No overview sentence was found (one that starts “Overall,” or “In general,”).'), M.process ? `${M.order} word${M.order === 1 ? '' : 's'} that show${M.order === 1 ? 's' : ''} the order of the stages, ${M.passives} passive verb${M.passives === 1 ? '' : 's'}.` : `${M.figures} figure${M.figures === 1 ? '' : 's'} from the chart quoted, ${M.compares} comparison${M.compares === 1 ? '' : 's'} made.`);
      if (M.position) E.ta.push('It gives a personal opinion, which a Task 1 report should not.');
    } else if (t === 'w2') {
      E.ta.push(`${M.words} words (at least ${M.min} asked).`, yes(M.position, 'Your own position is stated.', 'No clear statement of your own position was found.'), yes(M.conclusion, 'There is a conclusion.', 'No conclusion was found.'), yes(M.example, 'Ideas are supported with an example.', 'No example was found (“For example, …”).'));
    } else {
      E.cc.push(`Part 1 and Part 3 answers average ${Math.round(M.avgAnswer || 0)} words (a full answer is usually 30 to 60).`, `Part 2 talk: ${M.part2Words || 0} words (two minutes is about 230 to 260).`);
      if (M.unanswered) E.cc.push(`${M.unanswered} question${M.unanswered === 1 ? '' : 's'} left almost unanswered.`);
    }
    if (t !== 's') E.cc.push(`${M.paragraphs} paragraph${M.paragraphs === 1 ? '' : 's'}.`);
    E.cc.push(M.links.length ? `${M.links.length} different linking word${M.links.length === 1 ? '' : 's'}: ${M.links.slice(0, 8).join(', ')}${M.links.length > 8 ? ', …' : ''}.` : 'No linking words were found.');
    if (M.overLink.length) E.cc.push(`Used again and again: ${M.overLink.join(', ')}.`);
    E.lr.push(`Range: ${Math.round(M.ttr * 100)} different words in every 100 (in the first 200 words; about 55 or more is good).`, M.longWords && M.longWords.length ? `Less common words, such as: ${M.longWords.slice(0, 6).join(', ')}.` : 'Few longer, less common words.');
    if (M.repeated.length) E.lr.push(`Repeated often: ${M.repeated.join(', ')}.`);
    E.gra.push(`${M.sentences} sentence${M.sentences === 1 ? '' : 's'}, ${Math.round(M.avgSent)} words long on average.`, `About ${Math.round(M.complexPer * 10) / 10} joined or complex structures (which, although, because, if …) per sentence.`, M.slips ? `${M.slips} slip${M.slips === 1 ? '' : 's'} an examiner would notice (capitals, repeated words, common errors).` : 'No common slips were found by the checks.');
    return E;
  }
  // slips that can be pointed to in the text, each with its fix: [{ found, fix, why }]
  const FIXES = [['alot', 'a lot', 'two words'], ['dont', "don't", 'apostrophe'], ['cant', "can't", 'apostrophe'], ['wont', "won't", 'apostrophe'], ['didnt', "didn't", 'apostrophe'], ['doesnt', "doesn't", 'apostrophe'], ['isnt', "isn't", 'apostrophe'], ['informations', 'information', 'uncountable: no plural'], ['advices', 'advice', 'uncountable: no plural'], ['researches', 'research', 'uncountable as a noun'], ['knowledges', 'knowledge', 'uncountable: no plural'], ['equipments', 'equipment', 'uncountable: no plural'], ['childrens', "children's or children", 'children is already plural'], ['peoples are', 'people are', 'people is already plural'], ['he have', 'he has', 'he, she and it take has'], ['she have', 'she has', 'he, she and it take has'], ['it have', 'it has', 'he, she and it take has'], ['people is', 'people are', 'people is plural'], ['people was', 'people were', 'people is plural'], ['they was', 'they were', 'they takes were'], ['they has', 'they have', 'they takes have'], ['he don\'t', "he doesn't", 'he, she and it take does'], ['there is many', 'there are many', 'many is plural'], ['more better', 'better', 'better is already a comparative'], ['more easier', 'easier', 'easier is already a comparative'], ['much people', 'many people', 'people is countable'], ['less people', 'fewer people', 'people is countable'], ["didn't went", "didn't go", 'the base form after did'], ['must to', 'must', 'no to after must'], ['can to', 'can', 'no to after can'], ['discuss about', 'discuss', 'discuss takes no about'], ['emphasize on', 'emphasise', 'no on after emphasise'], ['an university', 'a university', '“university” starts with a “you” sound']];
  function slipsIn(text, task) {
    text = String(text || ''); const out = [], seen = new Set(), add = (found, fix, why) => { const k = found.toLowerCase(); if (seen.has(k) || out.length >= 8) return; seen.add(k); out.push({ found, fix, why }); };
    FIXES.forEach(([w, fix, why]) => { const m = new RegExp('\\b' + w.replace(/'/g, "['’]") + '\\b', 'i').exec(text); if (m) add(m[0], fix, why); });
    let m; const rep = /\b([a-z]+)\s+\1\b/gi; while ((m = rep.exec(text))) if (!/^(that|had|very)$/i.test(m[1])) add(m[0], m[1], 'the word is written twice');
    if (task !== 's') {
      const low = /(^|[.!?]\s+)([a-z][a-z']*)/g; while ((m = low.exec(text))) if (m[2] !== 'i') add(m[2] + ' …', m[2][0].toUpperCase() + m[2].slice(1) + ' …', 'a sentence starts with a capital letter');
      if (/\bi\b(?!['’.])/.test(text)) add('i', 'I', 'I is always a capital letter');
      const sp = /(\w+)\s+([,.;])/.exec(text); if (sp) add(sp[0], sp[1] + sp[2], 'no space before a comma or full stop');
    }
    return out;
  }
  const schema = task => ({ type: 'object', properties: Object.assign({}, ...CRIT[task].map(c => ({ [c[0]]: { type: 'integer', minimum: 1, maximum: 9 } })), {
    strengths: { type: 'array', items: { type: 'string' }, minItems: 1, maxItems: 2 }, improve: { type: 'array', items: { type: 'string' }, minItems: 2, maxItems: 3 } }),
    required: CRIT[task].map(c => c[0]).concat(['strengths', 'improve']) });
  const cut = (s, n) => { const w = String(s || '').trim().split(/\s+/); return w.length > n ? w.slice(0, n).join(' ') + ' …' : w.join(' '); };
  // the messages for an AI marker, and the JSON shape of the reply
  function aiPrompt(task, o) {
    const keys = CRIT[task].map(c => c[0]);
    const desc = (task === 'w1' ? [DESC.ta1, DESC.cc] : task === 'w2' ? [DESC.ta2, DESC.cc] : [DESC.fc]).concat([DESC.lr, DESC.gra]).join('\n');
    const sys = `You are a strict, experienced IELTS examiner. You mark ${task === 's' ? 'a typed transcript of a candidate\'s Speaking test' : task === 'w1' ? 'an Academic Writing Task 1 answer' : 'a Writing Task 2 essay'} using the public band descriptors. Most candidates score between 5 and 7; give 8 or 9 only for near-native work, and 4 or below for very weak or very short work. Judge only the candidate's text. Be specific: quote a few of the candidate's own words in each comment.\n\nBand descriptors (summary):\n${desc}\n\nReply with JSON only: ${keys.map(k => `"${k}"`).join(', ')} (whole bands 1 to 9), "strengths" (1 or 2 short sentences on what is done well), "improve" (2 or 3 short, concrete suggestions; each names what to change and gives a corrected or better example).`;
    let user;
    if (task === 's') user = `Candidate's answers (typed or transcribed, so ignore spelling and punctuation; pronunciation cannot be judged):\n\n${(o.answers || []).map(a => `Part ${a.part}. Examiner: ${cut(a.q, 40)}\nCandidate: ${cut(a.text, a.part === 2 ? 260 : 70) || '(no answer)'}`).join('\n\n')}`;
    else user = `Task:\n${o.prompt}\n${task === 'w1' && o.features ? `\nWhat the chart shows (the main features a good answer reports):\n- ${o.features.join('\n- ')}\n` : ''}\nCandidate's answer (${WORDS(o.text).length} words; the task asks for at least ${task === 'w1' ? 150 : 250}):\n\n${cut(o.text, 520)}`;
    return { messages: [{ role: 'system', content: sys }, { role: 'user', content: user }], json: schema(task), max_tokens: 420 };
  }
  // the reply as { bands: { ta, cc, lr, gra }, strengths: [], improve: [] }, or null when it cannot be read
  function aiRead(task, text) {
    let j = null; const s = String(text || ''), a = s.indexOf('{'), b = s.lastIndexOf('}');
    try { j = JSON.parse(a >= 0 && b > a ? s.slice(a, b + 1) : s); } catch (e) { return null; }
    if (!j || typeof j !== 'object') return null;
    const bands = {};
    for (const [k] of CRIT[task]) { const v = Number(j[k]); if (!Number.isFinite(v) || v < 0 || v > 9) return null; bands[k] = v; }
    const list = x => (Array.isArray(x) ? x : typeof x === 'string' ? [x] : []).map(v => String(v).trim()).filter(v => v.length > 8).slice(0, 3);
    return { bands, strengths: list(j.strengths).slice(0, 2), improve: list(j.improve) };
  }
  // the AI's bands and the counted estimate together: the AI leads, cannot stray far from what was counted, and the limits hold
  function blend(M, ai) {
    const out = {};
    Object.keys(M.est).forEach(k => {
      let v = M.est[k];
      if (ai && ai.bands && ai.bands[k] != null && M.words) v = clamp(0.6 * ai.bands[k] + 0.4 * M.est[k], M.est[k] - 1.5, M.est[k] + 1.5);
      if (M.cap[k] != null) v = Math.min(v, M.cap[k]);
      out[k] = half(clamp(v, 0, 9));
    });
    return out;
  }
  const mean = o => { const v = Object.values(o); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0; };
  const taskBand = bands => halfDown(mean(bands));                       // four criteria, equal weight, rounded down to a half band
  const writingBand = (b1, b2) => half((b1 + 2 * b2) / 3);              // Task 2 counts twice as much as Task 1

  /* ================= what to study next ================= */
  // R: { L, R (markSection results), W: { t1: { bands, M }, t2 }, S: { bands, M } }: any may be missing. Returns [{ id, why }]
  function study(R) {
    const out = [], seen = new Set();
    const push = (key, why, weight) => { const s = SH.lessonFor(key); if (!s) return; out.push({ id: s[0], why, weight }); };
    const NAME = { L: 'Listening', R: 'Reading' };
    ['L', 'R'].forEach(sk => {
      const r = R[sk]; if (!r) return;
      Object.entries(r.types).forEach(([type, t]) => { const lost = t.total - t.right; if (lost >= 1 && t.right / t.total < 0.75) { const s = SH.lessonFor(type); push(type, `${NAME[sk]}: ${t.right} of ${t.total} right on ${s ? s[1] : 'this question type'}.`, lost + (1 - t.right / t.total)); } });
      if (r.spelling >= 2 || r.limit >= 2) push(sk === 'L' ? 'L:spelling' : 'R:sentence', sk === 'L' ? `Listening: ${r.spelling + r.limit} answers were the right idea but misspelt or over the word limit.` : `Reading: ${r.spelling + r.limit} answers were miscopied from the passage or over the word limit.`, r.spelling + r.limit + 0.5);
      if (sk === 'R' && r.blank >= 4) push('R:time', `Reading: ${r.blank} questions were left blank. Work on sharing your time between the passages.`, r.blank * 0.8);
      if (sk === 'L' && r.blank >= 4) push('L:predict', `Listening: ${r.blank} questions were left blank. Use the reading time to predict what each gap needs.`, r.blank * 0.6);
    });
    const crit = (pre, task, x, label) => {
      if (!x) return; const b = x.bands, avg = mean(b);
      (x.M.tips || []).forEach(t => { const s = SH.lessonFor(t.key); if (s) out.push({ id: s[0], why: `${label}: ${t.t}`, weight: 2.5 + (9 - (b[t.c] == null ? avg : b[t.c])) * 0.4 }); });
      // the lowest criterion, even when nothing countable was wrong
      const low = Object.entries(b).sort((p, q) => p[1] - q[1])[0];
      if (low && low[1] < 7) { const key = low[0] === 'ta' ? (task === 'w1' ? 'W1:TA' : 'W2:TR') : low[0] === 'cc' ? (task === 's' ? 'S:FC' : 'W:CC') : low[0] === 'lr' ? (task === 's' ? 'S:LR' : 'W:LR') : (task === 's' ? 'S:GRA' : 'W:GRA');
        const nm = CRIT[task].find(c => c[0] === low[0])[1]; push(key, `${label}: ${nm} was your lowest criterion (band ${low[1]}).`, 2 + (7 - low[1])); }
    };
    if (R.W) { crit('W', 'w1', R.W.t1, 'Writing Task 1'); crit('W', 'w2', R.W.t2, 'Writing Task 2'); }
    if (R.S) crit('S', 's', R.S, 'Speaking');
    return out.sort((a, b) => b.weight - a.weight).filter(x => !seen.has(x.id) && seen.add(x.id)).slice(0, 6).map(x => ({ id: x.id, why: x.why }));
  }

  const api = { questions, checkText, markSection, measure, tips, evidence, slipsIn, descAt, CRIT, aiPrompt, aiRead, blend, taskBand, writingBand, study, WORDS, LET, half };
  root.IELTSScore = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

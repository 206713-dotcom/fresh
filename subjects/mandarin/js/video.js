/* Xinyu: video lessons. Every lesson has one, built from the lesson's own notes, so a change to a lesson changes its video.
   Like Quilio's videos, each frame is drawn live on a canvas from a script of scenes, and the captions sit under the picture.
   The narration is the device's own voices: an English voice for the explanations and a Chinese voice for the Chinese,
   so there are no audio files. Without a Chinese voice the Chinese is still shown, and the video waits as long as it would take to say.
   A scene is a list of beats: a line to say (in parts, English and Chinese), or a pause to try something (a countdown, or "say it after me").
   Routes: #videos · #video/<lesson id>                                                                                    */
(function () {
  'use strict';
  let W = 960; const H = 540;   // W drops to 600 on a phone, so the words stay big enough to read
  const narrow = () => W < 800;
  const C = { ink: '#fbeee0', dim: '#d9bba6', faint: 'rgba(251,238,224,.38)', red: '#ff8a6a', gold: '#f3c46a', jade: '#72d8ba', card: 'rgba(255,236,218,.07)', line: 'rgba(255,225,200,.22)' };
  const ZHS = '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Noto Sans SC", "Source Han Sans SC", "Microsoft YaHei", sans-serif';
  const F = {
    head: `Jost, "Avenir Next", system-ui, ${ZHS}`,
    body: `"Source Serif 4", Georgia, ${ZHS}`,
    zh: `"Songti SC", "Noto Serif CJK SC", "Noto Serif SC", "Source Han Serif SC", "STSong", "SimSun", ${ZHS}`,
    zhs: ZHS,
    py: '"Source Serif 4", Georgia, serif',
  };
  const CJK = /[\u3400-\u9fff\uf900-\ufaff]/;
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ez = x => { x = cl(x); return x * x * (3 - 2 * x); };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const mmss = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const X = () => window.XY;

  /* ---------- text: what is shown and what is said ---------- */
  const plainText = s => String(s || '').replace(/\*\*/g, '').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1$2').replace(/[〈〉]/g, '').replace(/\^\(([^)]*)\)/g, '$1');
  const TONED = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/i;
  // English as a voice should say it: symbols in words, no tone marks (pinyin right after its Chinese is left out: the Chinese is said instead)
  function enSay(t) {
    return String(t).replace(/\be\.g\./gi, 'for example').replace(/\bi\.e\./gi, 'that is').replace(/\betc\./gi, 'and so on')
      .replace(/→/g, ' becomes ').replace(/ = /g, ' means ').replace(/\s\+\s/g, ' plus ').replace(/\+/g, ' plus ').replace(/(\d)\s?[–-]\s?(\d)/g, '$1 to $2').replace(/\//g, ' or ')
      .replace(/[·|]/g, ', ').replace(/[—–]/g, ', ').replace(/…+|\.\.\./g, ' ').replace(/[“”"()（）\[\]]/g, ' ').replace(/×/g, ' times ').replace(/%/g, ' percent').replace(/&/g, ' and ').replace(/~/g, 'about ')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+([,.;:!?])/g, '$1').replace(/([,;:])\1+/g, '$1').replace(/([.!?])[.,]+/g, '$1').replace(/,([.!?])/g, '$1').replace(/^[\s,;:.]+/, '').replace(/\s{2,}/g, ' ').trim();
  }
  // a line split into the parts each voice says
  function parts(s) {
    s = plainText(s); const out = []; let last = 0, m;
    const re = /[\u3400-\u9fff\uf900-\ufaff][\u3400-\u9fff\uf900-\ufaff\u3000-\u303f\uff01-\uff60…—·“”‘’]*/g;
    while ((m = re.exec(s))) { if (m.index > last) out.push({ l: 'en', t: s.slice(last, m.index) }); out.push({ l: 'zh', t: m[0] }); last = m.index + m[0].length; }
    if (last < s.length) out.push({ l: 'en', t: s.slice(last) });
    for (let i = 1; i < out.length; i++) if (out[i].l === 'en' && out[i - 1].l === 'zh') {
      out[i].t = out[i].t.replace(/^\s*[(（]?\s*((?:[a-zA-Zü'’]*[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ][a-zA-Zü'’]*[\s,]*)+)[)）]?/, m0 => (/[,]\s*$/.test(m0) ? ', ' : ' '));
    }
    return out.map(p => p.l === 'en' ? { l: 'en', t: enSay(p.t) } : { l: 'zh', t: p.t.replace(/[…—\s]+$/, '') }).filter(p => p.l === 'zh' ? CJK.test(p.t) : /[a-z0-9]/i.test(p.t));
  }
  const zhOnly = s => [{ l: 'zh', t: plainText(s).replace(/[…]+/g, '，').replace(/，+$/, '') }];
  // sentences, keeping "e.g." and "1.1" whole
  function sents(t) {
    const s = String(t || '').replace(/\be\.g\./g, 'e\u2024g\u2024').replace(/\bi\.e\./g, 'i\u2024e\u2024');
    return s.replace(/([.!?])\s+(?=[A-Z0-9〈“"(*\u3400-\u9fff])/g, '$1\u0001').replace(/([。！？]+[”’」』）]?)(?=\S)/g, '$1\u0001').split('\u0001').map(x => x.replace(/\u2024/g, '.').trim()).filter(Boolean);
  }
  const est = ps => ps.reduce((a, p) => a + (p.l === 'zh' ? (p.t.match(/[\u3400-\u9fff]/g) || []).length / 3.1 + 0.45 : p.t.split(/\s+/).length / 2.55 + 0.25), 0);
  const say = (cap, ps) => ({ cap: plainText(cap), ps: ps || parts(cap) });
  const pause = (n, cue, cap) => ({ cap: cap || '', ps: [], wait: n, cue });

  /* ---------- rich text on the canvas: **bold**, 〈Chinese〉, line breaks between words and between characters ---------- */
  const mg = document.createElement('canvas').getContext('2d');
  function runs(s, si) {
    const out = []; let last = 0, m; const re = /\*\*(.+?)\*\*|〈([^〉]+)〉/g; s = String(s || '').replace(/\^\(([^)]*)\)/g, '$1').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1$2');
    while ((m = re.exec(s))) { if (m.index > last) out.push({ t: s.slice(last, m.index), si }); if (m[1] != null) out.push({ t: m[1].replace(/[〈〉]/g, ''), b: 1, si }); else out.push({ t: m[2], z: 1, si }); last = m.index + m[0].length; }
    if (last < s.length) out.push({ t: s.slice(last), si });
    return out;
  }
  const font = (r, px, base) => r.z ? `400 ${Math.round(px * 1.04)}px ${F.zhs}` : `${r.b ? 600 : (base.wt || 400)} ${px}px ${base.f || F.body}`;
  function layout(rs, maxW, px, base = {}) {
    const toks = [];
    rs.forEach(r => {
      const pieces = r.t.match(/[\u3400-\u9fff\uf900-\ufaff][，。？\uff01、：；）》”’…]*|\s+|[^\s\u3400-\u9fff\uf900-\ufaff]+/g) || [];
      pieces.forEach(p => toks.push({ ...r, t: p, sp: /^\s+$/.test(p) }));
    });
    const lines = [[]]; let x = 0;
    toks.forEach(k => {
      mg.font = font(k, px, base); k.w = k.sp ? mg.measureText(' ').width : mg.measureText(k.t).width;
      if (k.sp) { if (x > 0) { k.x = x; lines[lines.length - 1].push(k); x += k.w; } return; }
      if (x + k.w > maxW && x > 0) { const L = lines[lines.length - 1]; while (L.length && L[L.length - 1].sp) { x -= L.pop().w; } lines.push([]); x = 0; }
      k.x = x; lines[lines.length - 1].push(k); x += k.w;
    });
    return lines.map(L => { while (L.length && L[L.length - 1].sp) L.pop(); return L; }).filter((L, i, a) => L.length || i < a.length - 1);
  }
  const lineW = L => L.length ? L[L.length - 1].x + L[L.length - 1].w : 0;
  function drawLines(g, lines, x, y, px, lh, o = {}) {
    lines.forEach((L, i) => {
      const off = o.align === 'center' ? -lineW(L) / 2 : 0;
      L.forEach(k => {
        if (k.sp) return; g.font = font(k, px, o);
        const a = o.alpha ? o.alpha(k.si) : 1; if (a <= 0.001) return;
        g.globalAlpha = a; g.fillStyle = k.b ? (o.bold || C.gold) : k.z ? (o.zh || C.ink) : (o.col || C.ink);
        g.fillText(k.t, x + off + k.x, y + i * lh);
      });
    });
    g.globalAlpha = 1;
    return y + lines.length * lh;
  }
  // the biggest size (from a list) at which the text fits the box
  function fit(rs, maxW, maxH, sizes, base) {
    for (const px of sizes) { const lines = layout(rs, maxW, px, base), lh = Math.round(px * (base && base.lh || 1.45)); if (lines.length * lh <= maxH) return { lines, px, lh }; }
    const px = sizes[sizes.length - 1], lh = Math.round(px * (base && base.lh || 1.45)); return { lines: layout(rs, maxW, px, base), px, lh, over: true };
  }
  function txt(g, s, x, y, px, o = {}) { g.font = `${o.wt || 400} ${px}px ${o.f || F.head}`; g.fillStyle = o.col || C.ink; g.textAlign = o.align || 'left'; g.globalAlpha = o.a == null ? 1 : o.a; g.fillText(s, x, y); g.globalAlpha = 1; g.textAlign = 'left'; }
  function rrect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function card(g, x, y, w, h, o = {}) { rrect(g, x, y, w, h, o.r || 18); g.fillStyle = o.fill || C.card; g.fill(); g.strokeStyle = o.stroke || C.line; g.lineWidth = 1; g.stroke(); if (o.bar) { g.fillStyle = o.bar; rrect(g, x, y, 5, h, 2.5); g.fill(); } }
  function kicker(g, s, col) { if (!s) return; g.font = `600 14px ${F.head}`; g.fillStyle = col || C.gold; const t = String(plainText(s)).toUpperCase(); let x = 64; for (const ch of t) { g.fillText(ch, x, 70); x += g.measureText(ch).width + 1.6; } }
  // the five-level pitch drawing used in the hero, small, for a word's tones
  const SHAPE = { 1: [[0, 5], [1, 5]], 2: [[0, 3], [1, 5]], 3: [[0, 2], [.42, 1.05], [1, 4]], 4: [[0, 5], [1, 1]], 0: [[.15, 3], [.45, 2.7]] };
  const TONE_OF = s => { const out = []; for (const ch of String(s).normalize('NFC')) { const d = ch.normalize('NFD'); if (/\u0304/.test(d)) out.push(1); else if (/\u0301/.test(d)) out.push(2); else if (/\u030c/.test(d)) out.push(3); else if (/\u0300/.test(d)) out.push(4); } return out; };
  function toneIcon(g, t, x, y, w, h, a) {
    g.globalAlpha = a; g.strokeStyle = 'rgba(255,225,200,.18)'; g.lineWidth = 1; for (let k = 1; k <= 5; k++) { const yy = y + h - (k - 1) / 4 * h; g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke(); }
    const P = SHAPE[t]; g.strokeStyle = C.red; g.lineWidth = 4; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
    if (P.length === 3) { const p = P.map(q => [x + q[0] * w, y + h - (q[1] - 1) / 4 * h]); g.moveTo(p[0][0], p[0][1]); g.quadraticCurveTo(p[1][0], p[1][1] + h * .18, p[2][0], p[2][1]); }
    else P.forEach((q, i) => { const px = x + q[0] * w, py = y + h - (q[1] - 1) / 4 * h; if (i) g.lineTo(px, py); else g.moveTo(px, py); });
    g.stroke(); g.globalAlpha = 1;
  }
  const appear = (t, at, d = 0.45) => ez((t - at) / d);

  /* ---------- building a lesson's video from its notes ---------- */
  const LBL = { key: 'Key idea', warn: 'Watch out', exam: 'Exam tip', note: 'Note', analogy: 'Picture it', culture: 'Culture' };
  const LCOL = { key: C.gold, warn: C.red, exam: C.jade, note: C.dim, analogy: C.gold, culture: C.jade };
  const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const cache = {};
  function build(L, rec) {
    if (cache[L.id] && cache[L.id].rec === rec) return cache[L.id].v;
    const S = [], chapters = []; let sec = '', sub = '';
    const chap = t => chapters.push({ t, at: S.length });
    const add = (k, beats, o) => S.push(Object.assign({ k, beats, ch: Math.max(0, chapters.length - 1), kick: sub || sec }, o));
    const nsec = rec.b.filter(b => b[0] === 'h2').length;
    chap('Introduction');
    add('title', [say(`${L.stage.label} ${L.code}. ${L.title}.`)], { kick: '' });
    const look = sents(rec.s); add('look', look.map(x => say(x)), { ss: look, kick: 'First look' });
    let n = 0;
    rec.b.forEach(b => {
      switch (b[0]) {
        case 'h2': n++; sec = b[1]; sub = ''; chap(plainText(b[1])); add('head', [say(`Part ${NUM[n] || n}. ${b[1]}.`)], { n, of: nsec, title: b[1], kick: '' }); break;
        case 'h3': sub = b[1]; add('head3', [say(b[1] + '.')], { title: b[1], kick: sec }); break;
        case 'p': {
          const ss = sents(b[1]);
          for (let i = 0; i < ss.length; i += 4) { const part = ss.slice(i, i + 4); add('para', part.map(x => say(x)), { ss: part }); }
          break;
        }
        case 'ul': for (let i = 0; i < b[1].length; i += 5) { const items = b[1].slice(i, i + 5); add('list', items.map(x => say(x)), { items }); } break;
        case 'tb': {
          const rows = b[1], head = rows[0], body = rows.slice(1), rh = head[0] === '';
          for (let i = 0; i < body.length; i += 6) {
            const chunk = body.slice(i, i + 6), beats = [];
            const hs = head.filter(Boolean).map(plainText).join(', ');
            if (!rh || i === 0) beats.push(say(head.filter(Boolean).join(' · '), parts(i === 0 ? `A table. ${hs}.` : `${hs}.`)));
            chunk.forEach(r => beats.push(say(r.filter(Boolean).join(' · '), parts(r.filter(Boolean).join(', ') + '.'))));
            add('table', beats, { head, rows: chunk, rh, hb: beats.length - chunk.length });
          }
          break;
        }
        case 'ex': add('ex', [say(b[1], zhOnly(b[1])), ...(b[3] ? [say(b[3])] : []), pause(2.6, 'echo', 'Your turn: say it out loud.')], { zh: b[1], py: b[2], en: b[3] }); break;
        case 'def': {
          const r = b[2], k = r.indexOf(' · '), py = k < 0 ? '' : r.slice(0, k).trim(), en = k < 0 ? r : r.slice(k + 3).trim();
          add('word', [say(`New word: ${b[1]} ${py}`, [{ l: 'en', t: 'New word.' }, ...zhOnly(b[1])]), say(`It means ${en}.`), say(`${b[1]} ${py}`, zhOnly(b[1])), pause(1.6, 'echo', 'Say it after me.')], { zh: b[1], py, en });
          break;
        }
        case 'mol': case 'eq': break;
        default: {
          const ss = sents(b[1]); if (!ss.length) break;
          for (let i = 0; i < ss.length; i += 4) {
            const part = ss.slice(i, i + 4), beats = part.map(x => say(x));
            if (!i) beats[0] = say(part[0], parts(`${LBL[b[0]] || 'Note'}. ${part[0]}`));
            add('call', beats, { kind: b[0], ss: part });
          }
        }
      }
    });
    if (rec.f.length) {
      chap('Patterns to know'); sec = 'Patterns to know'; sub = '';
      for (let i = 0; i < rec.f.length; i += 4) { const ps = rec.f.slice(i, i + 4); add('pats', ps.map((p, j) => say(`${p[0]}: ${p[1]}`, parts((i + j === 0 ? 'Patterns to know. ' : '') + plainText(p[1]).replace(/^\(|\)$/g, '') + '.'))), { pats: ps }); }
    }
    if (rec.w.length) {
      chap('Watch out'); sec = 'Watch out'; sub = '';
      for (let i = 0; i < rec.w.length; i += 4) { const ws = rec.w.slice(i, i + 4); add('watch', ws.map((w, j) => say(w, parts((i + j === 0 ? 'Watch out for these. ' : '') + w))), { ws }); }
    }
    if (rec.m.length || rec.c.length) {
      chap('Your turn'); sec = 'Your turn'; sub = '';
      rec.m.forEach((m, i) => add('try', [say(m[0], parts((i ? '' : 'Your turn. Try each one before the answer appears. ') + m[0])), pause(5, 'count', 'Say it or write it, then see the answer.'), say(m[1]), pause(1.6, 'echo', 'Say it again, out loud.')], { p: m[0], a: m[1] }));
      rec.c.slice(0, 4).forEach((q, i) => {
        const letter = 'ABCD'[q.a];
        add('q', [say(q.q, parts((i ? '' : 'A quick check. ') + q.q)), say(q.o.map((o, j) => 'ABCD'[j] + ': ' + o).join('   '), q.o.flatMap((o, j) => [{ l: 'en', t: 'ABCD'[j] + '.' }, ...parts(o)])), pause(6, 'count', 'Pick one. Pause the video if you need longer.'), say(`${letter}: ${q.o[q.a]}`, parts(`The answer is ${letter}. ${q.o[q.a]}.`)), ...(q.y ? [say(q.y)] : [])], { q });
      });
    }
    chap('Summary'); sec = 'Summary'; sub = '';
    const secs = rec.b.filter(b => b[0] === 'h2').map(b => b[1]);
    add('sum', [say(`That was ${L.code}, ${L.title}.`), ...secs.map(s => say(s)), say(L.defs && L.defs.length ? 'Now practise the new words as flashcards, then try Check yourself under the notes.' : 'Now try Check yourself under the notes.')], { secs, words: (L.defs || []).map(d => d.zh) });

    let t = 0;
    S.forEach(s => {
      s.bt = []; let u = 0.35;
      s.beats.forEach(b => { b.d = b.wait != null ? b.wait : est(b.ps) + 0.2; s.bt.push(u); u += b.d; });
      s.d = u + 0.6; s.t0 = t; t += s.d;
    });
    chapters.forEach(c => { c.t0 = S[c.at].t0; });
    const v = { id: L.id, title: L.title, L, scenes: S, chapters, dur: t };
    cache[L.id] = { rec, v };
    return v;
  }

  /* ---------- drawing each kind of scene ---------- */
  const beatOf = (s, t) => { let i = -1; s.bt.forEach((b, k) => { if (t >= b) i = k; }); return i; };
  function countdown(g, s, t, x, y) {
    const i = s.beats.findIndex(b => b.cue === 'count'); if (i < 0) return; const b = s.beats[i], t0 = s.bt[i], u = (t - t0) / b.d;
    if (u < 0 || u > 1) return; const a = Math.min(1, u * 6, (1 - u) * 6);
    g.globalAlpha = a; g.strokeStyle = 'rgba(255,225,200,.18)'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 30, 0, 6.283); g.stroke();
    g.strokeStyle = C.gold; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, 30, -Math.PI / 2, -Math.PI / 2 + 6.283 * (1 - u)); g.stroke();
    txt(g, String(Math.ceil(b.d * (1 - u))), x, y + 9, 26, { align: 'center', wt: 500, a });
    g.globalAlpha = 1;
  }
  function echo(g, s, t) {
    s.beats.forEach((b, i) => {
      if (b.cue !== 'echo') return; const u = (t - s.bt[i]) / b.d; if (u < 0 || u > 1) return; const a = Math.min(1, u * 5, (1 - u) * 5);
      g.globalAlpha = a; rrect(g, W / 2 - 150, 452, 300, 44, 22); g.fillStyle = 'rgba(243,196,106,.16)'; g.fill(); g.strokeStyle = C.gold; g.lineWidth = 1.5; g.stroke();
      // a small microphone
      const x = W / 2 - 118, y = 474; g.strokeStyle = C.gold; g.lineWidth = 2; rrect(g, x - 5, y - 12, 10, 16, 5); g.stroke(); g.beginPath(); g.arc(x, y, 9, 0.2, Math.PI - 0.2); g.stroke(); g.beginPath(); g.moveTo(x, y + 9); g.lineTo(x, y + 13); g.stroke();
      txt(g, b.cap || 'Your turn: say it', W / 2 + 12, 481, 18, { align: 'center', wt: 500, col: C.gold, a });
      g.globalAlpha = 1;
    });
  }
  // a paragraph whose sentences light up as they are said
  function sentencesBox(g, s, ss, t, x, y, w, h, sizes, o = {}) {
    if (!s._lay || s._lay.w !== w) { const rs = []; ss.forEach((x2, i) => { if (i) rs.push({ t: ' ', si: i }); rs.push(...runs(x2, i)); }); s._lay = { w, ...fit(rs, w, h, sizes, o) }; }
    const bi = beatOf(s, t), first = o.first || 0;
    return drawLines(g, s._lay.lines, x, y + s._lay.px, s._lay.px, s._lay.lh, { ...o, alpha: si => { const k = si + first; return k < bi ? 0.62 : k === bi ? appear(t, s.bt[k], 0.4) : 0.0; } });
  }
  const DRAW = {
    title(g, s, t, v) {
      const L = v.L, glyph = X().glyphOf(L);
      g.globalAlpha = appear(t, 0, .8) * .95; g.font = `400 250px ${F.zh}`; g.fillStyle = 'rgba(255,138,106,.9)'; g.textAlign = 'center'; if (narrow()) { g.font = `400 110px ${F.zh}`; g.fillText(glyph, W - 120, 190); } else g.fillText(glyph, 760, 360); g.textAlign = 'left';
      g.strokeStyle = 'rgba(255,138,106,.35)'; g.lineWidth = 2; if (narrow()) rrect(g, W - 190, 80, 140, 140, 18); else rrect(g, 620, 130, 280, 280, 22); g.stroke(); g.globalAlpha = 1;
      const ty = narrow() ? 270 : 170;
      txt(g, `${L.stage.label.toUpperCase()} ${L.code}  ·  VIDEO LESSON`, 64, ty, 16, { wt: 600, col: C.gold, a: appear(t, .1) });
      if (!s._lay) s._lay = fit(runs(L.title), narrow() ? W - 128 : 520, narrow() ? 150 : 230, [58, 52, 46, 40], { f: F.head, wt: 300, lh: 1.15 });
      g.globalAlpha = appear(t, .25); drawLines(g, s._lay.lines, 64, ty + 26 + s._lay.px, s._lay.px, s._lay.lh, { f: F.head, wt: 300 }); g.globalAlpha = 1;
      txt(g, `About ${Math.max(1, Math.round(v.dur / 60))} minutes · captions under the picture · it stops for you to try`, 64, 470, 16, { f: F.body, col: C.dim, a: appear(t, .5) });
    },
    look(g, s, t) { kicker(g, 'First look'); card(g, 48, 100, W - 96, 380, { bar: C.gold }); sentencesBox(g, s, s.ss, t, 84, 128, W - 168, 330, [30, 27, 24, 22, 20, 18, 17]); },
    head(g, s, t) {
      txt(g, String(s.n), 64, 300, 150, { wt: 200, col: C.gold, a: appear(t, 0) });
      if (!s._lay) s._lay = fit(runs(s.title), W - 288, 200, [52, 46, 40, 34], { f: F.head, wt: 400, lh: 1.15 });
      g.globalAlpha = appear(t, .15); drawLines(g, s._lay.lines, 64 + 160, 300 - s._lay.lh * (s._lay.lines.length - 1) - 10, s._lay.px, s._lay.lh, { f: F.head }); g.globalAlpha = 1;
      txt(g, `PART ${s.n} OF ${s.of}`, 64 + 162, 340, 14, { wt: 600, col: C.dim, a: appear(t, .3) });
    },
    head3(g, s, t) { kicker(g, s.kick); if (!s._lay) s._lay = fit(runs(s.title), W - 200, 200, [44, 38, 32], { f: F.head, wt: 400, lh: 1.2 }); g.globalAlpha = appear(t, 0); drawLines(g, s._lay.lines, W / 2, 270, s._lay.px, s._lay.lh, { f: F.head, align: 'center' }); g.globalAlpha = 1; g.fillStyle = C.red; g.fillRect(W / 2 - 30, 300 + (s._lay.lines.length - 1) * s._lay.lh, 60 * appear(t, .2), 3); },
    para(g, s, t) { kicker(g, s.kick); sentencesBox(g, s, s.ss, t, 64, 104, W - 128, 340, [32, 29, 26, 24, 22, 20]); },
    list(g, s, t) {
      kicker(g, s.kick);
      if (!s._lay) { let px = 28; for (; px >= 18; px -= 2) { const ls = s.items.map(x => layout(runs(x), W - 190, px)), lh = Math.round(px * 1.4), hh = ls.reduce((a, l) => a + l.length * lh + px * .7, 0); if (hh <= 360 || px <= 18) { s._lay = { ls, px, lh }; break; } } }
      const { ls, px, lh } = s._lay, bi = beatOf(s, t); let y = 104 + px;
      ls.forEach((lines, i) => { const a = i < bi ? 0.7 : i === bi ? appear(t, s.bt[i]) : 0; if (a <= 0) { y += lines.length * lh + px * .7; return; } g.globalAlpha = a; g.fillStyle = C.red; g.beginPath(); g.arc(80, y - px * .32, 5, 0, 6.283); g.fill(); g.globalAlpha = 1; drawLines(g, lines, 102, y, px, lh, { alpha: () => a }); y += lines.length * lh + px * .7; });
    },
    table(g, s, t) {
      kicker(g, s.kick);
      if (!s._lay) {
        const rows = [s.head, ...s.rows], nc = s.head.length, maxW = W - 128, lo = narrow() ? 12 : 14, maxH = narrow() ? 410 : 370;
        for (let px = 24; px >= lo; px -= 1) {
          // each column at least as wide as its longest word, the rest shared by how much text it holds
          const nat = Array(nc).fill(0), minW = Array(nc).fill(0);
          rows.forEach(r => r.forEach((c, j) => { const L0 = layout(runs(c), 9999, px)[0] || []; nat[j] = Math.max(nat[j], lineW(L0) + 28); L0.forEach(k => { if (!k.sp) minW[j] = Math.max(minW[j], k.w + 28); }); }));
          const tot = nat.reduce((a, b) => a + b, 0), tmin = minW.reduce((a, b) => a + b, 0);
          if (tmin > maxW && px > lo) continue;
          const cw = tot <= maxW ? nat.map(x => x + (maxW - tot) / nc) : nat.map((x, j) => minW[j] + (x - minW[j]) * Math.max(0, maxW - tmin) / Math.max(1, tot - tmin)), lh = Math.round(px * 1.35);
          const cells = rows.map(r => r.map((c, j) => layout(runs(c), cw[j] - 24, px))), rhs = cells.map(r => Math.max(1, ...r.map(c => c.length)) * lh + 16);
          if (rhs.reduce((a, b) => a + b, 0) <= maxH || px === lo) { s._lay = { cw, cells, rhs, px, lh }; break; }
        }
      }
      const { cw, cells, rhs, px, lh } = s._lay, bi = beatOf(s, t), x0 = 64; let y = 96;
      cells.forEach((r, i) => {
        const a = i === 0 ? appear(t, 0.1) : (i - 1 + s.hb <= bi ? (i - 1 + s.hb === bi ? appear(t, s.bt[i - 1 + s.hb]) : 1) : 0.0);
        if (a > 0) {
          g.globalAlpha = a; rrect(g, x0, y, cw.reduce((p, q) => p + q, 0), rhs[i] - 4, 10); g.fillStyle = i === 0 ? 'rgba(255,138,106,.18)' : (i - 1 + s.hb === bi ? 'rgba(243,196,106,.12)' : C.card); g.fill(); g.globalAlpha = 1;
          let x = x0; r.forEach((c, j) => { drawLines(g, c, x + 12, y + 8 + px, px, lh, { wt: (i === 0 || (s.rh && j === 0)) ? 600 : 400, col: i === 0 ? C.gold : C.ink, alpha: () => a }); x += cw[j]; });
        }
        y += rhs[i];
      });
    },
    ex(g, s, t) {
      kicker(g, s.kick || 'Example');
      if (!s._lay) { const long = (s.zh.match(/[\u3400-\u9fff]/g) || []).length > (narrow() ? 30 : 44);   // a whole model passage: no pinyin under it, smaller type
        const one = [52, 46, 40].map(px => ({ lines: layout(runs('〈' + s.zh + '〉'), W - 160, px), px, lh: Math.round(px * 1.3) })).find(o => o.lines.length === 1); s._lay = { zh: one || fit(runs('〈' + s.zh + '〉'), W - (long ? 120 : 160), long ? 250 : narrow() ? 240 : 180, long ? [34, 30, 27, 24, 22, 20, 18] : [52, 46, 40, 34, 30, 27], { lh: 1.35 }), py: fit(runs(long ? '' : s.py), W - 160, 80, [24, 22, 20, 18, 16], { f: F.py }), en: fit(runs(s.en), W - (long ? 120 : 160), long ? 124 : 90, [24, 22, 20, 18, 16, 15, 14], {}) }; }
      const { zh, py, en } = s._lay; let y = s.zh.length > 60 ? 96 : 130;
      g.globalAlpha = appear(t, 0.1); y = drawLines(g, zh.lines, W / 2, y + zh.px, zh.px, zh.lh, { align: 'center', zh: C.ink }); g.globalAlpha = 1;
      y = drawLines(g, py.lines, W / 2, y + 10 + py.px * .3, py.px, py.lh, { align: 'center', f: F.py, col: C.red, alpha: () => appear(t, .3) });
      drawLines(g, en.lines, W / 2, y + 22 + en.px * .3, en.px, en.lh, { align: 'center', col: C.dim, alpha: () => (s.beats.length > 2 ? appear(t, s.bt[1]) : 0) });
      echo(g, s, t);
    },
    word(g, s, t) {
      kicker(g, 'New word');
      const n = [...s.zh].length, px = n <= 2 ? 170 : n === 3 ? 130 : n === 4 ? 100 : 74;
      const nw = narrow(), cw0 = nw ? 220 : 360, ch0 = nw ? 230 : 330, rx = nw ? 304 : 470, rw = W - rx - 36, zpx = Math.round(px * (nw ? .6 : 1));
      card(g, 64, 110, cw0, ch0, { r: 24 });
      g.globalAlpha = appear(t, 0.1); g.font = `400 ${zpx}px ${F.zh}`; g.fillStyle = C.ink; g.textAlign = 'center'; g.fillText(s.zh, 64 + cw0 / 2, 110 + ch0 / 2 + zpx * .35); g.textAlign = 'left'; g.globalAlpha = 1;
      let ppx = nw ? 36 : 44; g.font = `400 ${ppx}px ${F.py}`; while (ppx > 20 && g.measureText(s.py).width > rw) { ppx -= 2; g.font = `400 ${ppx}px ${F.py}`; }
      txt(g, s.py, rx, nw ? 160 : 190, ppx, { f: F.py, col: C.red, a: appear(t, .3) });
      if (!s._lay) s._lay = fit(runs(s.en), rw, nw ? 100 : 120, [32, 28, 24, 21], {});
      drawLines(g, s._lay.lines, rx, (nw ? 200 : 236) + s._lay.px * .6, s._lay.px, s._lay.lh, { alpha: () => appear(t, s.bt[1] || 1) });
      const tones = TONE_OF(s.py), step = Math.min(76, rw / Math.max(1, tones.length)); tones.forEach((tn, i) => { toneIcon(g, tn, rx + i * step, nw ? 300 : 380, step * .74, 40, appear(t, .5 + i * .15)); });
      if (tones.length) txt(g, 'tones: ' + tones.join(' '), rx, nw ? 366 : 446, 14, { wt: 500, col: C.dim, a: appear(t, .6) });
      echo(g, s, t);
    },
    call(g, s, t) {
      const col = LCOL[s.kind] || C.dim; kicker(g, s.kick);
      card(g, 48, 96, W - 96, 370, { bar: col });
      txt(g, (LBL[s.kind] || 'Note').toUpperCase(), 84, 136, 15, { wt: 600, col, a: appear(t, 0) });
      sentencesBox(g, s, s.ss, t, 84, 150, W - 168, 290, [30, 27, 24, 22, 20]);
    },
    pats(g, s, t) {
      kicker(g, 'Patterns to know'); const bi = beatOf(s, t); let y = 110;
      s.pats.forEach((p, i) => {
        const a = i < bi ? .75 : i === bi ? appear(t, s.bt[i]) : 0; if (a <= 0) { y += 88; return; }
        card(g, 48, y, W - 96, 76, { fill: i === bi ? 'rgba(243,196,106,.1)' : C.card });
        if (!p._l || p._l.W !== W) p._l = narrow() ? { W, a: fit(runs('〈' + p[0] + '〉'), W - 140, 30, [24, 21, 19, 17], {}), b: fit(runs(p[1]), W - 140, 26, [18, 16, 15, 14], {}) } : { W, a: fit(runs('〈' + p[0] + '〉'), 430, 60, [30, 26, 22, 19], {}), b: fit(runs(p[1]), 380, 64, [22, 20, 18, 16], {}) };
        const A = p._l.a, B = p._l.b;
        if (narrow()) { drawLines(g, [A.lines[0] || []], 72, y + 32, A.px, A.lh, { alpha: () => a }); drawLines(g, [B.lines[0] || []], 72, y + 62, B.px, B.lh, { col: C.dim, alpha: () => a }); }
        else { drawLines(g, A.lines, 72, y + 38 - (A.lines.length - 1) * A.lh / 2 + A.px * .35, A.px, A.lh, { alpha: () => a }); drawLines(g, B.lines, 530, y + 38 - (B.lines.length - 1) * B.lh / 2 + B.px * .35, B.px, B.lh, { col: C.dim, alpha: () => a }); }
        y += 88;
      });
    },
    watch(g, s, t) {
      kicker(g, 'Watch out', C.red); const bi = beatOf(s, t);
      if (!s._lay) { let px = 26; for (; px >= 17; px -= 1) { const ls = s.ws.map(x => layout(runs(x), W - 200, px)), lh = Math.round(px * 1.4); if (ls.reduce((a, l) => a + l.length * lh + 26, 0) <= 360 || px === 17) { s._lay = { ls, px, lh }; break; } } }
      const { ls, px, lh } = s._lay; let y = 110;
      ls.forEach((lines, i) => {
        const a = i < bi ? .7 : i === bi ? appear(t, s.bt[i]) : 0, hgt = lines.length * lh + 14;
        if (a > 0) { g.globalAlpha = a; g.strokeStyle = C.red; g.lineWidth = 3.5; g.lineCap = 'round'; const cx = 84, cy = y + px * .55; g.beginPath(); g.moveTo(cx - 9, cy - 9); g.lineTo(cx + 9, cy + 9); g.moveTo(cx + 9, cy - 9); g.lineTo(cx - 9, cy + 9); g.stroke(); g.globalAlpha = 1; drawLines(g, lines, 116, y + px, px, lh, { alpha: () => a }); }
        y += hgt + 12;
      });
    },
    try(g, s, t) {
      kicker(g, 'Your turn');
      if (!s._lay) s._lay = { p: fit(runs(s.p), W - (narrow() ? 200 : 260), 150, [34, 30, 27, 24], {}), a: fit(runs(s.a), W - 160, 150, [40, 34, 30, 26, 22], { lh: 1.35 }) };
      const { p, a } = s._lay; drawLines(g, p.lines, 64, 120 + p.px, p.px, p.lh, { alpha: () => appear(t, 0.1) });
      countdown(g, s, t, W - 110, 150);
      const at = s.bt[2]; if (t >= at) { const y = 300; card(g, 48, y - 20, W - 96, 150, { fill: 'rgba(114,216,186,.08)', stroke: 'rgba(114,216,186,.4)' }); txt(g, 'ANSWER', 72, y + 8, 13, { wt: 600, col: C.jade, a: appear(t, at) }); drawLines(g, a.lines, 72, y + 24 + a.px, a.px, a.lh, { alpha: () => appear(t, at) }); }
      echo(g, s, t);
    },
    q(g, s, t) {
      kicker(g, 'Quick check'); const q = s.q, bi = beatOf(s, t), shown = bi >= 3;
      if (!s._lay) { s._lay = { q: fit(runs(q.q), W - (narrow() ? 200 : 260), narrow() ? 96 : 110, [28, 25, 22, 20], {}), o: q.o.map(o => fit(runs(o), narrow() ? W - 220 : 360, narrow() ? 30 : 54, [22, 20, 18, 16], {})), y: fit(runs(q.y || ''), W - 128, 80, [20, 18, 17], {}) }; }
      const { q: Q, o: O, y: Y } = s._lay;
      drawLines(g, Q.lines, 64, 104 + Q.px, Q.px, Q.lh, { alpha: () => appear(t, 0.1) });
      countdown(g, s, t, W - 110, 140);
      O.forEach((o, j) => {
        const nw = narrow(), x = nw ? 64 : 64 + (j % 2) * 424, y = nw ? 206 + j * 62 : 236 + Math.floor(j / 2) * 84, bw = nw ? W - 128 : 408, bh = nw ? 54 : 72, a = appear(t, s.bt[1] + j * .35), right = j === q.a;
        if (a <= 0) return; g.globalAlpha = a * (shown && !right ? .45 : 1);
        card(g, x, y, bw, bh, { fill: shown && right ? 'rgba(114,216,186,.16)' : C.card, stroke: shown && right ? C.jade : C.line });
        txt(g, 'ABCD'[j], x + 26, y + bh / 2 + 8, 22, { wt: 600, col: shown && right ? C.jade : C.gold });
        drawLines(g, o.lines, x + 56, y + bh / 2 - (o.lines.length - 1) * o.lh / 2 + o.px * .35, o.px, o.lh, {}); g.globalAlpha = 1;
      });
      if (bi >= 4 && !narrow()) drawLines(g, Y.lines, 64, 430 + Y.px * .4, Y.px, Y.lh, { col: C.dim, alpha: () => appear(t, s.bt[4]) });
    },
    sum(g, s, t) {
      kicker(g, 'Summary'); const bi = beatOf(s, t);
      txt(g, 'In this lesson', 64, 130, 30, { wt: 400, a: appear(t, 0) });
      s.secs.forEach((x, i) => {
        const a = i + 1 <= bi ? appear(t, s.bt[i + 1]) : 0; if (a <= 0) return; const y = 176 + i * 42;
        g.globalAlpha = a; g.strokeStyle = C.jade; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(68, y - 8); g.lineTo(75, y - 1); g.lineTo(88, y - 16); g.stroke(); g.globalAlpha = 1;
        if (!s['_l' + i] || s['_w' + i] !== W) { s['_l' + i] = layout(runs(x), narrow() ? W - 150 : 480, 21); s['_w' + i] = W; }
        drawLines(g, [s['_l' + i][0] || []], 104, y, 21, 26, { alpha: () => a });
      });
      if (s.words.length && !narrow()) {
        txt(g, 'New words', 640, 130, 22, { a: appear(t, .3) }); g.font = `400 30px ${F.zhs}`; let x = 640, y = 180;
        s.words.forEach((w, i) => { const ww = g.measureText(w).width + 24; if (x + ww > W - 40) { x = 640; y += 52; } if (y > 470) return; g.globalAlpha = appear(t, .4 + i * .08); rrect(g, x, y - 32, ww, 44, 12); g.fillStyle = C.card; g.fill(); g.fillStyle = C.ink; g.fillText(w, x + 12, y); g.globalAlpha = 1; x += ww + 8; });
      }
    },
  };

  /* ---------- the voices ---------- */
  const SS = (() => { try { return window.speechSynthesis && window.SpeechSynthesisUtterance ? window.speechSynthesis : null; } catch (e) { return null; } })();
  let EN = null;
  function enVoice() {
    if (!SS) return null; if (EN) return EN; let vs = []; try { vs = SS.getVoices() || []; } catch (e) { }
    const en = vs.filter(v => /^en([-_]|$)/i.test(v.lang || '')); if (!en.length) return null;
    const sc = v => (v.localService ? 6 : 0) + (/en[-_]GB/i.test(v.lang) ? 3 : /en[-_](US|AU|IE|NZ)/i.test(v.lang) ? 2 : 0) + (/premium|enhanced|natural|neural/i.test(v.name) ? 4 : 0) + (/daniel|samantha|serena|google uk/i.test(v.name) ? 3 : 0);
    en.sort((a, b) => sc(b) - sc(a)); EN = en[0]; return EN;
  }
  const zhVoice = () => (window.XYSay && (XYSay.voice || XYSay.pick())) || null;
  const voiceList = () => { try { return SS ? SS.getVoices() || [] : []; } catch (e) { return []; } };
  const SND = { heard: false, tried: 0, blocked: false, on: [] };   // what the voices have done so far, for the sound line under the player
  const sndNote = () => SND.on.forEach(f => { try { f(); } catch (e) { } });
  if (SS) try { SS.addEventListener('voiceschanged', () => { EN = null; sndNote(); }); } catch (e) { }
  const keep = new Set();   // Chrome forgets to say "finished" for a line it has already thrown away, so hold on to each one
  // long English is said a sentence at a time: some voices stop after about 15 seconds
  function chunks(p) {
    const zh = p.l === 'zh', max = zh ? 60 : 200;
    if (p.t.length < (zh ? 70 : 170)) return [p.t];
    const out = [];
    sents(p.t).forEach(x => {
      if (x.length <= max * 1.1) { out.push(x); return; }
      let cur = ''; x.split(zh ? /(?=[，；])/ : /,\s/).forEach((y, k, a) => { const bit = zh ? y : y + (k < a.length - 1 ? ',' : ''); const join = zh ? cur + bit : (cur ? cur + ' ' + bit : bit); if (join.length > max && cur) { out.push(cur); cur = zh ? bit.replace(/^[，；]/, '') : bit; } else cur = join; });
      if (cur) out.push(cur);
    });
    return out.filter(x => x.trim());
  }
  function utter(text, l, v, rate) {
    const u = new SpeechSynthesisUtterance(text);
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = l === 'zh' ? 'zh-CN' : 'en-GB';   // no voice list yet (some phones): the browser picks one for the language
    u.rate = cl(rate * (l === 'zh' ? 0.82 : 1), 0.5, 2); return u;
  }
  function speak(p, rate) {
    return new Promise(ok => {
      const guess = est([p]) / rate;
      const v = p.l === 'zh' ? zhVoice() : enVoice(), known = voiceList().length > 0;
      if (!SS || (!v && known && p.l === 'zh')) { setTimeout(ok, guess * 1000); return; }   // no Chinese voice: the Chinese is shown, and the video waits as long as it would take
      const bits = chunks(p); let i = 0, done = false;
      const fin = () => { if (!done) { done = true; clearTimeout(safe); ok(); } }, safe = setTimeout(fin, guess * 2600 + 2500);
      const next = () => {
        if (done) return; if (i >= bits.length) { fin(); return; }
        let u; try { u = utter(bits[i++], p.l, v, rate); } catch (e) { fin(); return; }
        keep.add(u); SND.tried++;
        u.onstart = () => { if (!SND.heard) { SND.heard = true; sndNote(); } };
        u.onend = () => { keep.delete(u); next(); };
        u.onerror = e => { keep.delete(u); if (e && e.error === 'not-allowed') { SND.blocked = true; sndNote(); } next(); };
        try { SS.speak(u); } catch (e) { keep.delete(u); fin(); }
      };
      next();
    });
  }
  // the line under the player: which voices are speaking, a test, and how to add a Chinese voice
  const HOWTO = [['iPhone or iPad', 'Settings › Accessibility › Spoken Content › Voices › Chinese (China mainland), then download a voice. Switch off silent mode and turn the volume up.'], ['Android', 'Settings › System › Languages › Text-to-speech output › the engine’s settings › Install voice data › Chinese (Mandarin).'], ['Windows', 'Settings › Time & language › Speech › Add voices › Chinese (Simplified, China). Then restart the browser.'], ['Mac', 'System Settings › Accessibility › Spoken Content › System voice › Manage Voices › Chinese (China mainland). Then restart the browser.'], ['Chromebook', 'Chrome’s Google voices work online. Settings › Accessibility › Text-to-speech can add more.']];
  function soundLine(box) {
    const draw = () => {
      if (!box.isConnected) { SND.on = SND.on.filter(f => f !== draw); return; }
      const en = enVoice(), zh = zhVoice(), any = voiceList().length > 0;
      let msg;
      if (!SS) msg = '<b>This browser cannot speak.</b> Read the captions, or open the video in Chrome, Safari or Edge.';
      else if (SND.blocked) msg = '<b>The browser stopped the voice.</b> Press play again: speech can only start after a tap.';
      else if (SND.tried > 2 && !SND.heard) msg = '<b>No voice yet?</b> Turn the volume up (on iPhone, switch off silent mode), then press Test sound.';
      else if (any && !zh) msg = `Voices: English${en ? ' (' + esc(en.name) + ')' : ''}. <b>No Chinese voice on this device</b>, so the Chinese is shown but not said.`;
      else if (any) msg = `Voices: English (${esc(en ? en.name : 'default')}) and Chinese (${esc(zh.name)}).`;
      else msg = 'The video is read aloud by your device’s own voices.';
      box.querySelector('.vl-snd-msg').innerHTML = msg;
      box.querySelector('details').open = box.querySelector('details').open || (any && !zh);
    };
    box.innerHTML = `<p><span class="vl-snd-msg"></span> <button type="button" class="chip vl-test">Test sound</button></p><details><summary>No sound, or no Chinese voice? How to fix it</summary><ul>${HOWTO.map(h => `<li><b>${h[0]}:</b> ${h[1]}</li>`).join('')}</ul><p>The voices come from your device, so nothing is downloaded from Fresh. If Test sound says nothing, the page cannot reach your speakers: check the volume and that the tab is not muted.</p></details>`;
    box.querySelector('.vl-test').addEventListener('click', () => {
      if (!SS) return; try { SS.cancel(); } catch (e) { }
      const en = enVoice(), zh = zhVoice(), a = utter('Hello! This is your English voice.', 'en', en, 1); keep.add(a); a.onstart = () => { SND.heard = true; sndNote(); }; a.onend = a.onerror = () => keep.delete(a);
      try { SS.speak(a); if (zh || !voiceList().length) { const b = utter('你好！我会说中文。', 'zh', zh, 1); keep.add(b); b.onend = b.onerror = () => keep.delete(b); SS.speak(b); } } catch (e) { }
    });
    SND.on.push(draw); draw(); setTimeout(draw, 1200);
  }

  /* ---------- the player ---------- */
  function player(root, v) {
    const S = v.scenes, KEY = 'xy.vpos.' + v.id, R = [0.75, 1, 1.25, 1.5];
    root.innerHTML = `<div class="vl-player film" tabindex="-1"><div class="film-stage"><canvas width="${W}" height="${H}" role="img" aria-label="Video lesson: ${esc(v.title)}"></canvas><div class="vl-poster" style="${X().hue(v.L.stage)}" aria-hidden="true">${XYArt.topic(v.L.topic)}<b>${esc(v.L.title)}</b></div><button type="button" class="film-big" aria-label="Play the video"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></button><div class="vl-flash" aria-hidden="true"><svg viewBox="0 0 24 24"></svg></div></div>
      <div class="vl-cap" aria-live="off"><span></span></div>
      <div class="vl-bar"><div class="vl-track"><i class="vl-fill"></i>${v.chapters.map(c => `<b style="left:${c.t0 / v.dur * 100}%"></b>`).join('')}</div><input type="range" min="0" max="${v.dur.toFixed(1)}" step="0.1" value="0" aria-label="Position in the video"></div>
      <div class="film-ctl"><button type="button" class="film-pp" aria-label="Play">▶</button><button type="button" class="chip vl-sk" data-sk="-1" aria-label="Previous scene">⏮</button><button type="button" class="chip vl-sk" data-sk="1" aria-label="Next scene">⏭</button><span class="film-time">0:00 / ${mmss(v.dur)}</span><span class="vl-sp"></span>
        <button type="button" class="chip vl-cc" aria-pressed="true" title="Captions">CC</button><button type="button" class="chip film-voice" aria-pressed="true" title="Narration by your device's voices">Voice: on</button><button type="button" class="chip film-rate" title="Speed">1×</button><button type="button" class="chip vl-fs" aria-label="Full screen" title="Full screen">⛶</button></div></div>`;
    const box = root.firstElementChild, c = root.querySelector('canvas'), g = c.getContext('2d'), big = root.querySelector('.film-big'), pp = root.querySelector('.film-pp'), bar = root.querySelector('input[type=range]'), fill = root.querySelector('.vl-fill'), time = root.querySelector('.film-time');
    const capEl = root.querySelector('.vl-cap'), capTx = capEl.firstChild, ccB = root.querySelector('.vl-cc'), voiceB = root.querySelector('.film-voice'), rateB = root.querySelector('.film-rate'), flashEl = root.querySelector('.vl-flash');
    let T = Math.min(store.get(KEY, 0), v.dur - 2), playing = false, last = 0, raf = 0, dead = false, rate = store.get('xy.vrate', 1), voice = store.get('xy.vvoice', true) && !!SS, cc = store.get('xy.vcc', true);
    let token = 0, talking = null, capNow = null, saveAt = 0;
    if (T < 3) T = 0;
    const at = t => { let lo = 0, hi = S.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (S[m].t0 <= t) lo = m; else hi = m - 1; } return lo; };
    const hush = () => { token++; talking = null; if (SS) try { SS.cancel(); } catch (e) { } };
    function size() {
      const vw = c.clientWidth && c.clientWidth < 560 ? 600 : 960;
      if (vw !== W) { W = vw; c.style.aspectRatio = `${W} / ${H}`; S.forEach(s => { delete s._lay; (s.pats || []).forEach(p => { delete p._l; }); }); }
      const dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(320, Math.round(c.clientWidth * dpr)), h = Math.round(w * H / W); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    }
    function caption(s, t) {
      let out = ''; const bi = beatOf(s, t);
      if (cc && bi >= 0) { const b = s.beats[bi]; if (b && t < s.bt[bi] + b.d + 0.4) out = b.cap; if (out.length > 150) { const bits = out.match(/[^,;:。，]+[,;:。，]?/g) || [out], u = cl((t - s.bt[bi]) / b.d); let acc = 0; const tot = out.length; for (const x of bits) { acc += x.length; if (acc / tot >= u) { out = x.trim(); break; } } } }
      if (out !== capNow) { capNow = out; capTx.textContent = out; capEl.classList.toggle('on', !!out); }
    }
    let poster = root.querySelector('.vl-poster');   // the lesson's picture, until the video is played or moved
    function draw() {
      if (poster && (playing || T > .5)) { poster.remove(); poster = null; }
      size(); const k = c.width / W; g.setTransform(k, 0, 0, k, 0, 0);
      const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#3a1912'); bg.addColorStop(1, '#1c0b07'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,138,106,.55)'; g.fillRect(0, 0, W, 3);
      const i = at(T), s = S[i], t = Math.min(s.d, T - s.t0);
      g.save(); try { DRAW[s.k](g, s, t, v); } catch (e) { if (window.console) console.warn('Xinyu video scene', s.k, e); } g.restore();
      const fade = Math.min(1, t / 0.3, (s.d - t) / 0.25 + 0.001); if (fade < 1) { g.fillStyle = `rgba(28,11,7,${(1 - cl(fade)) * 0.85})`; g.fillRect(0, 0, W, H); }
      txt(g, v.chapters[s.ch].t, 24, H - 22, 13, { col: 'rgba(251,238,224,.45)', wt: 500 });
      txt(g, `${v.L.stage.label} ${v.L.code}`, W - 24, H - 22, 13, { col: 'rgba(251,238,224,.45)', wt: 500, align: 'right' });
      caption(s, t);
      bar.value = T; fill.style.width = (T / v.dur * 100) + '%'; time.textContent = `${mmss(T)} / ${mmss(v.dur)}`;
      root.dispatchEvent(new CustomEvent('vl-at', { detail: s.ch }));
    }
    // play the beat the picture is on: speak its parts in turn; the picture waits at the beat's end if the voice is slower
    function talk(si, bi) {
      const s = S[si], b = s.beats[bi], my = ++token; talking = { si, bi, done: !b.ps.length };
      if (!b.ps.length) return;
      (async () => { for (const p of b.ps) { if (my !== token || !playing) return; await speak(p, rate); } if (my === token) { talking.done = true; const end = s.t0 + s.bt[bi] + b.d; if (T < end - 0.25) T = end - 0.25; } })();
    }
    function tick(now) {
      if (dead) return; raf = 0; if (!playing) return;
      const dt = Math.min(0.1, (now - last) / 1000) * rate; last = now;
      const si = at(T), s = S[si], t = T - s.t0, bi = beatOf(s, t);
      if (voice && bi >= 0) {
        if (!talking || talking.si !== si || talking.bi !== bi) talk(si, bi);
        const end = s.t0 + s.bt[bi] + s.beats[bi].d;
        if (talking && !talking.done && T + dt >= end - 0.02) { T = end - 0.02; draw(); raf = requestAnimationFrame(tick); return; }   // wait for the voice
      }
      T += dt;
      if (T >= v.dur) { T = v.dur; set(false); store.set(KEY, 0); draw(); return; }
      if (now - saveAt > 2000) { saveAt = now; store.set(KEY, T); }
      draw(); raf = requestAnimationFrame(tick);
    }
    const flash = on => { flashEl.firstChild.innerHTML = on ? '<path d="M8 5v14l11-7z" fill="currentColor"/>' : '<path d="M6 5h4v14H6zM14 5h4v14h-4z" fill="currentColor"/>'; flashEl.classList.remove('on'); void flashEl.offsetWidth; flashEl.classList.add('on'); };
    function set(on) {
      if (on === playing) return; playing = on; pp.textContent = on ? '❚❚' : '▶'; pp.setAttribute('aria-label', on ? 'Pause' : 'Play'); big.hidden = on;
      if (on) {
        if (T >= v.dur - 0.05) T = 0;
        // back to the start of the line being said, so nothing is half heard
        const s = S[at(T)], bi = beatOf(s, T - s.t0); if (bi >= 0 && s.beats[bi].ps.length) T = s.t0 + s.bt[bi];
        last = performance.now(); talking = null;
        if (SS && voice) {   // phones let speech start only inside a tap: say the first line now, not on the next frame
          try { SS.cancel(); } catch (e) { }
          let si = at(T), s2 = S[si], b2 = beatOf(s2, T - s2.t0);
          if (!(b2 >= 0 && s2.beats[b2].ps.length)) {   // a silent moment: jump to the next spoken line if it is close
            const nx = s2.beats.findIndex((b, k) => k > b2 && b.ps.length);
            if (nx >= 0 && s2.t0 + s2.bt[nx] - T < 1.5) { T = s2.t0 + s2.bt[nx]; b2 = nx; }
          }
          if (b2 >= 0 && s2.beats[b2].ps.length) talk(si, b2);
          else try { const u = new SpeechSynthesisUtterance('a'); u.volume = 0; u.rate = 2; keep.add(u); u.onend = u.onerror = () => keep.delete(u); SS.speak(u); } catch (e) { }
        }
        raf = requestAnimationFrame(tick);
      } else { hush(); store.set(KEY, T); if (raf) cancelAnimationFrame(raf); raf = 0; draw(); }
    }
    const seek = t2 => { hush(); T = cl(t2, 0, v.dur - 0.05); draw(); if (playing) { last = performance.now(); talking = null; } };
    const toggle = () => { set(!playing); flash(playing); };
    big.addEventListener('click', toggle); pp.addEventListener('click', toggle); c.addEventListener('click', toggle);
    bar.addEventListener('input', () => seek(+bar.value));
    root.querySelectorAll('.vl-sk').forEach(b => b.addEventListener('click', () => { const i = at(T), d = +b.dataset.sk; const j = d < 0 && T - S[i].t0 > 1.5 ? i : cl(i + d, 0, S.length - 1); seek(S[j].t0 + 0.01); }));
    const setCC = () => { ccB.setAttribute('aria-pressed', cc); ccB.classList.toggle('off', !cc); capEl.hidden = !cc; capNow = null; };
    ccB.addEventListener('click', () => { cc = !cc; store.set('xy.vcc', cc); setCC(); draw(); });
    const setVoice = () => { voiceB.hidden = !SS; voiceB.textContent = 'Voice: ' + (voice ? 'on' : 'off'); voiceB.setAttribute('aria-pressed', voice); };
    voiceB.addEventListener('click', () => { voice = !voice; store.set('xy.vvoice', voice); setVoice(); hush(); if (playing) talking = null; });
    const setRate = () => { rateB.textContent = rate + '×'; };
    rateB.addEventListener('click', () => { rate = R[(R.indexOf(rate) + 1) % R.length] || 1; store.set('xy.vrate', rate); setRate(); if (playing) { hush(); const s = S[at(T)], bi = beatOf(s, T - s.t0); if (bi >= 0) T = s.t0 + s.bt[bi]; } });
    root.querySelector('.vl-fs').addEventListener('click', () => { try { if (document.fullscreenElement) document.exitFullscreen(); else box.requestFullscreen(); } catch (e) { } });
    const onKey = e => { if (/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) return; if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); } else if (e.key === 'ArrowRight') seek(T + 5); else if (e.key === 'ArrowLeft') seek(T - 5); };
    const onVis = () => { if (document.hidden && playing) set(false); };
    const onResize = () => { if (!playing) draw(); };
    document.addEventListener('keydown', onKey); document.addEventListener('visibilitychange', onVis); window.addEventListener('resize', onResize);
    setCC(); setVoice(); setRate();
    const ready = document.fonts ? Promise.race([Promise.all(['400 20px "Source Serif 4"', '600 20px "Source Serif 4"', '300 20px Jost', '400 20px Jost', '600 20px Jost'].map(f => document.fonts.load(f, 'aā'))), new Promise(r => setTimeout(r, 1500))]) : Promise.resolve();
    ready.then(() => { S.forEach(s => { delete s._lay; }); if (!dead) draw(); });
    draw();
    return {
      seek: t2 => { seek(t2); },
      stop() { dead = true; hush(); if (raf) cancelAnimationFrame(raf); store.set(KEY, T >= v.dur - 1 ? 0 : T); document.removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('resize', onResize); },
    };
  }

  /* ---------- pages ---------- */
  const mins = v => Math.max(1, Math.round(v.dur / 60));
  const transcript = v => v.chapters.map((c, i) => { const end = (v.chapters[i + 1] || { at: v.scenes.length }).at; return `<h3>${esc(c.t)}</h3><p>${v.scenes.slice(c.at, end).flatMap(s => s.beats.filter(b => b.ps.length).map(b => esc(b.cap))).join(' ')}</p>`; }).join('');
  async function view(L) {
    const x = X(), el = document.getElementById('view');
    document.title = `Video: ${L.title} · Xinyu Mandarin`;
    el.innerHTML = `<div class="page vl-page" style="${x.hue(L.stage)}">${x.band({ S: L.stage, crumbs: [['#mandarin', 'Mandarin'], ['#videos', 'Videos'], ['', `${L.stage.label} ${L.code}`]], kicker: `${esc(L.stage.label)} ${esc(L.code)} · video lesson`, h1: esc(L.title), art: XYArt.topic(L.topic), more: '<p class="vl-meta" id="vlMeta">Loading…</p>' })}
      <div class="vl-wrap"><div class="vl-main"><div id="vlMain"></div><div class="vl-snd" id="vlSnd"></div></div><aside class="vl-side panel"><h4>Chapters</h4><ol id="vlCh"></ol><p class="vl-meta" style="margin-top:12px"><a href="#${L.id}">Open the notes for this lesson →</a></p></aside></div>
      <details class="vl-script panel"><summary>Read the whole script</summary><div id="vlScript"></div></details></div>`;
    let rec; try { rec = (await x.lectData(L))[L.id]; } catch (e) { rec = null; }
    if (location.hash !== '#video/' + L.id) return;
    if (!rec) { document.getElementById('vlMeta').textContent = 'This video did not load. Check your connection and open it again.'; return; }
    const v = build(L, rec);
    document.getElementById('vlMeta').innerHTML = `About ${mins(v)} minutes · ${v.chapters.length} chapters · read aloud by your device's voices. It stops for you to say things and try questions.`;
    soundLine(document.getElementById('vlSnd'));
    const P = player(document.getElementById('vlMain'), v); x.onLeave(() => P.stop());
    const ch = document.getElementById('vlCh');
    ch.innerHTML = v.chapters.map((c, i) => `<li><button type="button" data-ch="${i}"><span>${esc(c.t)}</span><small>${mmss(c.t0)}</small></button></li>`).join('');
    ch.addEventListener('click', e => { const b = e.target.closest('[data-ch]'); if (b) P.seek(v.chapters[+b.dataset.ch].t0 + 0.01); });
    document.getElementById('vlMain').addEventListener('vl-at', e => { ch.querySelectorAll('button').forEach((b, i) => b.classList.toggle('is-on', i === e.detail)); });
    document.getElementById('vlScript').innerHTML = transcript(v);
  }
  async function hub() {
    const x = X(), el = document.getElementById('view');
    document.title = 'Video lessons · Xinyu Mandarin';
    el.innerHTML = `<div class="page">${x.band({ crumbs: [['#mandarin', 'Mandarin'], ['', 'Videos']], h1: 'Video lessons <span class="zh-s" lang="zh-CN">视频</span>', p: 'One for every lesson, made from its notes: the ideas, every new word and example said out loud, then a turn for you to speak and a quick check. Captions sit under the picture.', art: XYArt.tool('videos') })}
      ${x.mine().concat(x.others()).map((S, k, A) => `${k === x.mine().length && k ? '<h2 class="vl-more">Other courses</h2>' : ''}<section class="vl-stage" style="${x.hue(S)}"><h2>${x.pic(XYArt.stage(S))}${esc(S.label)} <span class="zh-s" lang="zh-CN">${S.zh}</span></h2><div class="vl-grid">${S.all.map(L => `<a class="vl-card panel" href="#video/${L.id}"><span class="vl-ch" aria-hidden="true">${x.paper(L.id, 0)}<i class="vl-play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.500v13l11-6.500z"/></svg></i></span><span><small>${esc(S.label)} ${esc(L.code)}</small><b>${esc(L.title)}</b><i data-vlmin="${L.id}"></i></span></a>`).join('')}</div></section>`).join('')}</div>`;
    for (const S of x.mine().concat(x.others())) {
      let G; try { G = await x.stageData(S); } catch (e) { continue; }
      if (location.hash !== '#videos') return;
      S.all.forEach(L => { const r = G[L.id]; const tag = el.querySelector(`[data-vlmin="${L.id}"]`); if (r && tag) tag.textContent = `${mins(build(L, r))} min`; });
    }
  }
  window.XYV = { build, view, hub, mins, parts, sents, drawScene: (g, s, t, v) => DRAW[s.k](g, s, t, v), width: n => { W = n; } };   // drawScene: for checking every scene draws
})();

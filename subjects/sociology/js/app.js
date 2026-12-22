/* Fresh Sociology: shell, router and views. The layout follows Quilio Chemistry, so the two sites feel like one family. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const view = $('#view'), bar = $('#bar'), startEl = $('#start');
  let IDX = null, ALL = [], BY = {}, STAGE = {}, TOPIC = {}, SEARCH = [], STUDIES = [], files = {}, CUR = null, cleanups = [];
  const done = new Set(store.get('soc.done', []));
  const stats = store.get('soc.stats', { c: 0, cr: 0, q: 0, qm: 0, qk: 0, e: 0 });
  const saveStats = () => store.set('soc.stats', stats);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const hue = S => `--hue:var(--${S.id})`;
  const TICK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>';
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    theory: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.9 5.2 3.9 8.5s-1.3 6.1-3.9 8.5c-2.6-2.4-3.9-5.2-3.9-8.5s1.3-6.1 3.9-8.5z"/>',
    identity: '<circle cx="12" cy="8" r="3.4"/><path d="M5 20c.8-4 3.5-6.2 7-6.2s6.2 2.2 7 6.2"/>',
    family: '<circle cx="7.5" cy="7" r="2.4"/><circle cx="16.5" cy="7" r="2.4"/><circle cx="12" cy="13.2" r="1.9"/><path d="M3.5 18.5c.4-3 2-4.6 4-4.6M20.5 18.5c-.4-3-2-4.6-4-4.6M9 20c.3-2.2 1.4-3.4 3-3.4s2.7 1.2 3 3.4"/>',
    education: '<path d="m2.5 9 9.5-4.5L21.5 9 12 13.5z"/><path d="M6.5 11v4.5c1.5 1.4 3.4 2 5.5 2s4-.6 5.5-2V11M21.5 9v5"/>',
    crime: '<path d="M12 3.5 19 6v5.5c0 4.3-3 7.6-7 9-4-1.4-7-4.7-7-9V6z"/><path d="m9 12 2 2 4-4.5"/>',
    inequality: '<path d="M4 20V14M9 20V10M14 20V6M19 20V3.5"/><path d="M2.5 20.5h19"/>',
    media: '<rect x="3.5" y="5" width="17" height="11.5" rx="2"/><path d="M9 20h6M12 16.5V20"/><path d="m10.5 8.5 4 2.3-4 2.3z"/>',
    research: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5.5 5.5M8 10.5h5M10.5 8v5"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.8 9h16.4M3.8 15h16.4M12 3.5c-2.4 2.6-3.6 5.4-3.6 8.5s1.2 5.9 3.6 8.5c2.4-2.6 3.6-5.4 3.6-8.5S14.4 6.1 12 3.5z"/>',
    religion: '<path d="M12 3.5v4M10 5.5h4"/><path d="M5 20.5V12l7-4.5 7 4.5v8.5"/><path d="M10 20.5v-4.5a2 2 0 0 1 4 0v4.5"/>',
  };
  const icon = d => ico(ICON[d] || ICON.theory);
  // Key-study badges: an illustrated icon chosen from what the study is about, each kind in its own colours.
  const SI = {
    child: ['#e8875a', '#f6bb83', '<circle cx="12" cy="8.5" r="3.8"/><path d="M5.5 20.5c.6-4.2 3.2-6.4 6.5-6.4s5.9 2.2 6.5 6.4"/><path d="M10.4 8h.01M13.6 8h.01M10.8 10.2c.7.5 1.7.5 2.4 0"/><path d="M12 4.7c.8-1 2-1.2 2.8-.6"/>'],
    survey: ['#2f6b4f', '#9fc46a', '<rect x="5" y="4.5" width="14" height="16.5" rx="2"/><path d="M9 4.5V3h6v1.5"/><path d="m8.3 10 1.4 1.4L12.3 9M8.3 15.6l1.4 1.4 2.6-2.4"/><path d="M14.3 10.2h2.3M14.3 15.8h2.3"/>'],
    interview: ['#3f8f5f', '#a8d48a', '<path d="M3.5 5h10.5v7.5H8.2L5 15.4V12.5H3.5z"/><path d="M14 9h6.5v7.5H19v2.8l-2.9-2.8H10.5v-3"/><path d="M6.5 8.7h4.5M13.5 12.8h4"/>'],
    observe: ['#203e32', '#5d8f72', '<circle cx="7" cy="15.5" r="3.6"/><circle cx="17" cy="15.5" r="3.6"/><path d="M4.6 12.6 6.4 6h3.4l.6 6.4M19.4 12.6 17.6 6h-3.4l-.6 6.4M10.5 14.2h3"/>'],
    digital: ['#4f86c6', '#9fd3f2', '<rect x="7" y="2.8" width="10" height="18.4" rx="2.6"/><path d="M10.8 18.2h2.4"/><path d="M9.6 8.4c1.4-1.3 3.4-1.3 4.8 0M10.7 10.6c.7-.6 1.9-.6 2.6 0"/><circle cx="12" cy="12.8" r=".6" fill="currentColor"/>'],
    media: ['#8a6ee6', '#c9b8ff', '<rect x="3" y="5" width="18" height="12" rx="2.2"/><path d="M8.5 21h7M12 17v4"/><path d="m10.4 8.4 4.2 2.6-4.2 2.6z" fill="currentColor"/><path d="M8 2.8 10.4 5M16 2.8 13.6 5"/>'],
    school: ['#c99a1e', '#f3d77a', '<path d="m2.5 9 9.5-4.5L21.5 9 12 13.5z"/><path d="M6.5 11v4.6c1.5 1.4 3.4 2 5.5 2s4-.6 5.5-2V11"/><path d="M21.5 9v5.5"/><circle cx="21.5" cy="15.6" r="1" fill="currentColor"/>'],
    crime: ['#c9657e', '#f4a7b8', '<circle cx="7" cy="15.5" r="3.7"/><circle cx="17" cy="15.5" r="3.7"/><path d="M9.6 12.8 12 9.5l2.4 3.3"/><path d="M5.6 11.9V8.6h2.8v3.3M15.6 11.9V8.6h2.8v3.3"/>'],
    religion: ['#6a4fc4', '#b79cff', '<path d="M12 2.8v3.6M10.2 4.6h3.6"/><path d="M5 21V12l7-4.6 7 4.6v9"/><path d="M3 21h18"/><path d="M10 21v-4.2a2 2 0 0 1 4 0V21"/><circle cx="12" cy="12.4" r="1.4"/>'],
    family: ['#e8875a', '#f3c98b', '<path d="M3 11.2 12 4l9 7.2"/><path d="M5.2 9.6V20.5h13.6V9.6"/><circle cx="9.8" cy="13.4" r="1.6"/><circle cx="14.6" cy="14" r="1.2"/><path d="M7.5 20.5v-2.6a2.3 2.3 0 0 1 4.6 0v2.6M13 20.5v-2.1a1.6 1.6 0 0 1 3.2 0v2.1"/>'],
    gender: ['#c9657e', '#e7a6ff', '<circle cx="9.5" cy="14" r="4.5"/><path d="M12.7 10.8 19 4.5M15 4.5h4v4"/><path d="M9.5 18.5V22M7.5 20.3h4"/>'],
    ethnicity: ['#b5762c', '#f3c98b', '<circle cx="8" cy="8.5" r="3"/><circle cx="16" cy="8.5" r="3"/><path d="M2.8 19.5c.4-3.2 2.4-5.2 5.2-5.2s4.8 2 5.2 5.2M10.8 19.5c.4-3.2 2.4-5.2 5.2-5.2s4.8 2 5.2 5.2"/>'],
    global: ['#2b6f8a', '#9fd3f2', '<circle cx="12" cy="12" r="8.6"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3.4c-2.4 2.6-3.6 5.5-3.6 8.6s1.2 6 3.6 8.6c2.4-2.6 3.6-5.5 3.6-8.6S14.4 6 12 3.4z"/>'],
    class: ['#486e57', '#c8d78e', '<path d="M4 20.5h16"/><path d="M5.5 20.5v-5M10 20.5v-8.5M14.5 20.5V8M19 20.5V4"/><path d="m4.5 11 5-4 4 2.5 6-5.5"/>'],
    health: ['#d64545', '#f6a29a', '<path d="M12 20.5s-7.4-4.6-7.4-10.4A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.4 2.7c0 5.8-7.4 10.4-7.4 10.4z"/><path d="M6.8 11.6h2.6L11 9l2 5 1.6-2.4h2.6"/>'],
    work: ['#5d6b7a', '#b9c6d3', '<rect x="3.5" y="7.5" width="17" height="12.5" rx="2"/><path d="M9 7.5V5.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3.5 12.6h17"/><path d="M11 12.6v1.6h2v-1.6"/>'],
    theory: ['#132c27', '#486e57', '<path d="M9 18.2h6M10 21h4"/><path d="M12 3a6.2 6.2 0 0 0-3.7 11.2c.6.5 1 1.3 1 2.1v.4h5.4v-.4c0-.8.4-1.6 1-2.1A6.2 6.2 0 0 0 12 3z"/><path d="M12 7.2v3.4M10.4 9.1h3.2"/>'],
  };
  const SI_RULES = [['child', /feral|genie|child|childhood|kamala|infant|baby/], ['survey', /questionnaire|survey|poll|census|statistic|sample/], ['interview', /interview/], ['observe', /observ|ethnograph|participant|covert|gangs?|lived with|spent .* (months|years) with/],
    ['digital', /online|internet|social media|digital|google|algorithm|platform|smartphone/], ['media', /media|news|television|tv|film|advert|newspaper|audience|magazine|cinema/], ['school', /school|pupil|teacher|education|classroom|curriculum|exam|universit|student/],
    ['crime', /crime|criminal|police|devian|prison|delinquen|offend|label|punish|policing/], ['religion', /religio|church|god|faith|secular|sects?|cults?|islam|christian|hindu|buddh|spiritual|protestant/],
    ['family', /family|families|marriage|divorce|housework|husband|wife|parent|conjugal|domestic|household/], ['gender', /gender|women|feminis|patriarch|masculin|girls|boys|sexism/], ['ethnicity', /ethnic|racis|race|racial|minorit|discriminat/],
    ['global', /global|migra|transnational|develop(ing|ment)|world-system|dependency|international|colonial/], ['health', /health|mortality|illness|life expectancy|disease/], ['class', /class|poverty|poor|wealth|income|mobility|inequal|caste|slavery|underclass/], ['work', /work|job|labour|employ|occupation|factory/]];
  const DOM_SI = { family: 'family', education: 'school', crime: 'crime', media: 'media', religion: 'religion', globe: 'global', inequality: 'class', research: 'survey', identity: 'theory', theory: 'theory' };
  function studyIcon(s, L) { const t = plain([s[1], s[2], s[3]].join(' ')).toLowerCase(); const hit = SI_RULES.find(r => r[1].test(t)); return hit ? hit[0] : DOM_SI[L && L.topic ? L.topic.domain : ''] || 'theory'; }
  const avatar = (s, L) => { const k = studyIcon(s, L), c = SI[k]; return `<span class="av av-${k}" style="--sa:${c[0]};--sb:${c[1]}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${c[2]}</svg></span>`; };
  const points = (amount, label, claim) => { try { if (window.FreshPoints) return window.FreshPoints.earn('Sociology', amount, label, claim); } catch (e) { } };

  /* ---------- text ---------- */
  function inline(s) { if (!s) return ''; return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1<em>$2</em>'); }
  const plain = s => String(s || '').replace(/\*\*/g, '').replace(/(^|\s)\*([^*]+)\*/g, '$1$2');
  const LBL = { key: 'Key idea', warn: 'Watch out', exam: 'Exam tip', note: 'Note', analogy: 'Picture it', eg: 'Real-world example', think: 'Debate it' };
  function table(rows) {
    const head = rows[0], body = rows.slice(1), rh = head[0] === '';
    return `<div class="tb-wrap"><table class="${rh ? 'rowhead' : ''}"><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  const CYC = ['#3f8f5f', '#e8875a', '#8a6ee6', '#c99a1e', '#4f86c6', '#c9657e'];
  function wrapText(t, max) { const w = String(t).split(/\s+/), out = []; let line = ''; for (const x of w) { if ((line + ' ' + x).trim().length > max && line) { out.push(line); line = x; } else line = (line + ' ' + x).trim(); } if (line) out.push(line); return out; }
  // on a phone the ring is taller and narrower, so the words stay large enough to read
  function cycleSvg(items) {
    const n = items.length, small = innerWidth < 700, R = small ? (n > 4 ? 128 : 116) : 128, Ry = small ? 156 : R, W = small ? 400 : 520, H = small ? 440 : 350, cx = W / 2, cy = H / 2;
    const z = small ? 16.5 : 14, lh = small ? 19.5 : 17, bw = small && n > 4 ? 130 : 150, max = small ? (n > 4 ? 14 : 16) : 18, gap = small ? 0.5 : 0.36;
    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(items.map(plain).join(', then '))}, then back to the start"><defs><marker id="cyA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1l8 4-8 4z" fill="#6f877a"/></marker></defs>`;
    s += small ? '' : `<g class="spin"><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#dbe6c4" stroke-width="2" stroke-dasharray="3 7"/></g>`;
    for (let i = 0; i < n; i++) { const a0 = -Math.PI / 2 + (i / n) * 2 * Math.PI + gap, a1 = -Math.PI / 2 + ((i + 1) / n) * 2 * Math.PI - gap; s += `<path d="M${cx + R * Math.cos(a0)} ${cy + Ry * Math.sin(a0)} A${R} ${Ry} 0 0 1 ${cx + R * Math.cos(a1)} ${cy + Ry * Math.sin(a1)}" fill="none" stroke="#9bb39b" stroke-width="2" marker-end="url(#cyA)"/>`; }
    items.forEach((t, i) => { const a = -Math.PI / 2 + (i / n) * 2 * Math.PI, x = cx + R * Math.cos(a), y = cy + Ry * Math.sin(a), lines = wrapText(plain(t), max).slice(0, small ? 6 : 4), bh = 22 + lines.length * lh, col = CYC[i % CYC.length];
      s += `<g class="cyc-node"><rect x="${x - bw / 2}" y="${y - bh / 2}" width="${bw}" height="${bh}" rx="14" fill="#fff" stroke="${col}" stroke-width="2"/><circle cx="${x - bw / 2 + 2}" cy="${y - bh / 2 + 2}" r="11" fill="${col}"/><text x="${x - bw / 2 + 2}" y="${y - bh / 2 + 6.5}" text-anchor="middle" font-size="12" font-weight="600" fill="#fff">${i + 1}</text>${lines.map((l, k) => `<text x="${x}" y="${y - bh / 2 + 24 + k * lh}" text-anchor="middle" font-size="${z}" fill="#132c27">${esc(l)}</text>`).join('')}</g>`; });
    return s + '</svg>';
  }
  // Labels on a spectrum are stacked in rows above the bar so they never overlap. Widths are estimated from the text
  // (about 1.15% of the bar per character on a typical sheet), which is close enough to keep labels apart.
  function scaleHtml(left, right, pts) {
    const sorted = pts.slice().sort((a, b) => a[1] - b[1]), rows = [];
    const placed = sorted.map(([t, v]) => {
      const half = Math.min(24, plain(t).length * 0.58 + 2.5), lo = Math.max(0, v - half), hi = Math.min(100, v + half);
      let r = rows.findIndex(end => end < lo); if (r < 0) { rows.push(hi); r = rows.length - 1; } else rows[r] = hi;
      const frac = v < half ? v / (2 * half) : v > 100 - half ? 1 - (100 - v) / (2 * half) : 0.5;   // keep labels near the ends inside the bar
      return { t, v, r, frac };
    });
    const n = rows.length, rowH = 32;
    const pins = placed.map(p => `<span class="pin" style="left:${p.v}%;top:${p.r * rowH + 2}px;transform:translateX(${(-p.frac * 100).toFixed(1)}%)"><b>${inline(p.t)}</b><i style="left:${(p.frac * 100).toFixed(1)}%;height:${(n - p.r) * rowH - 12}px"></i></span>`).join('');
    return `<div class="scale" style="padding-top:${n * rowH + 14}px">${pins}<div class="bar"></div><div class="ends"><span>${inline(left)}</span><span>${inline(right)}</span></div></div>`;
  }
  let CUR_L = null;
  function blocks(B, L) {
    CUR_L = L || null;
    let h = '', sec = 0;
    for (const b of B) {
      switch (b[0]) {
        case 'h2': sec++; h += `<h2 id="sec-${sec}" data-secno="${sec}"><i>${sec}</i><span>${inline(b[1])}</span></h2>`; break;
        case 'h3': h += `<h3>${inline(b[1])}</h3>`; break;
        case 'p': h += `<p>${inline(b[1])}</p>`; break;
        case 'ul': h += `<ul>${b[1].map(x => `<li>${inline(x)}</li>`).join('')}</ul>`; break;
        case 'ol': h += `<ol>${b[1].map(x => `<li>${inline(x)}</li>`).join('')}</ol>`; break;
        case 'tb': h += table(b[1]); break;
        case 'def': h += `<div class="call def"><span class="lbl">Definition</span><b class="term">${inline(b[1])}</b>${inline(b[2])}</div>`; break;
        case 'study': h += `<div class="study">${avatar(b, CUR_L)}<div><span class="lbl">Key study</span><h4>${inline(b[1])}<small>${inline(b[2])}</small></h4><p>${inline(b[3])}</p>${b[4] ? `<p class="ev">${inline(b[4])}</p>` : ''}</div></div>`; break;
        case 'quote': h += `<blockquote class="quote">“${inline(b[1])}”${b[2] ? `<cite>${inline(b[2])}</cite>` : ''}</blockquote>`; break;
        case 'flow': h += `<figure class="dia dia-flow"><figcaption>${inline(b[1])}</figcaption><ol class="flow">${b[2].map((x, i) => `<li><span style="--fc:${CYC[i % CYC.length]}">${inline(x)}</span></li>`).join('')}</ol></figure>`; break;
        case 'cycle': h += `<figure class="dia dia-cycle"><figcaption>${inline(b[1])}</figcaption>${cycleSvg(b[2])}</figure>`; break;
        case 'pyramid': { const n = b[2].length; h += `<figure class="dia"><figcaption>${inline(b[1])}</figcaption><div class="pyr">${b[2].map((x, i) => `<div style="width:${Math.round(34 + (i / Math.max(1, n - 1)) * 64)}%;background:linear-gradient(90deg,${CYC[i % CYC.length]},${CYC[(i + 1) % CYC.length]})">${inline(x)}</div>`).join('')}</div></figure>`; break; }
        case 'scale': h += `<figure class="dia"><figcaption>${inline(b[1])}</figcaption>${scaleHtml(b[2], b[3], b[4])}</figure>`; break;
        case 'bar': { const mx = Math.max(...b[3].map(x => Math.abs(x[1])), 1); h += `<figure class="dia"><figcaption>${inline(b[1])}</figcaption><div class="barc">${b[3].map((x, i) => `<div><span>${inline(x[0])}</span><i style="--w:${(Math.abs(x[1]) / mx * 100).toFixed(1)}%;--bc:${CYC[i % CYC.length]};animation-delay:${i * 80}ms"></i><b>${x[1].toLocaleString('en-GB')}${b[2] ? ' ' + esc(b[2]) : ''}</b></div>`).join('')}</div></figure>`; break; }
        default: h += `<div class="call ${b[0]}"><span class="lbl">${LBL[b[0]] || 'Note'}</span>${inline(b[1])}</div>`;
      }
    }
    return h;
  }

  /* ---------- data ---------- */
  function stageData(S) {
    return files[S.id] || (files[S.id] = Promise.all(S.files.map(f => fetch(f + '?v=soc-16').then(r => { if (!r.ok) { console.warn('Sociology: missing', f, r.status); return ''; } return r.text(); }).catch(e => { console.warn('Sociology: failed', f, e); return ''; }))).then(texts => {
      const G = {}; texts.forEach(t => Guide.parseGuides(t, G));
      S.all.forEach(L => { const g = G[L.id]; if (!g) return; L.secs = g.b.filter(b => b[0] === 'h2').map(b => b[1]); L.defs = g.b.filter(b => b[0] === 'def').map(b => [b[1], b[2]]); L.studies = g.b.filter(b => b[0] === 'study');
        L.secs.forEach(x => SEARCH.push({ L, t: x, k: 1, hay: plain(x).toLowerCase() })); L.defs.forEach(d => SEARCH.push({ L, t: d[0], k: 2, hay: plain(d[0]).toLowerCase() }));
        L.studies.forEach(s => { STUDIES.push({ L, s }); SEARCH.push({ L, t: s[1] + ' · ' + s[2], k: 3, hay: plain(s[1] + ' ' + s[2]).toLowerCase() }); }); });
      return G;
    }).catch(e => { delete files[S.id]; throw e; }));
  }
  const allData = () => Promise.all(IDX.stages.map(stageData));
  const here = h => decodeURIComponent(location.hash.slice(1)) === h;
  const stageDone = S => S.all.filter(l => done.has(l.id)).length;
  const pc = (a, b) => b ? Math.round(a / b * 100) : 0;

  /* ---------- start screen ---------- */
  let soc = null, socTimer = 0, socHold = 0;
  function socLabel(id, o) {
    $('#socName').innerHTML = `<b>${esc(o.label)}</b>Move the pointer through the crowd to scatter it.`;
    $('#socSay').textContent = o.say;
    $('#socKey').innerHTML = o.key.map(k => k[1][0] === '#' ? `<span><i style="background:${k[1]}"></i>${esc(k[0])}</span>` : `<span><b style="font-weight:500">${esc(k[0])}</b> · ${esc(k[1])}</span>`).join('');
    $$('#socChips button').forEach(b => b.classList.toggle('is-on', b.dataset.v === id));
  }
  function socCycle() { clearTimeout(socTimer); if (!soc || soc.reduce) return; socTimer = setTimeout(() => { if (startEl.hidden) return; if (Date.now() > socHold) soc.next(); socCycle(); }, 9500); }
  function startShow() {
    startEl.hidden = false; bar.hidden = true; view.hidden = true; view.innerHTML = ''; startEl.scrollTop = 0; homeMore();
    if (!soc) {
      soc = new Society.View($('#society'), { n: window.innerWidth < 700 ? 200 : 320, onChange: socLabel });
      $('#socN').textContent = soc.N;
      $('#socChips').innerHTML = Society.ORDER.map(k => `<button type="button" data-v="${k}">${esc(Society.IDEAS[k].label)}</button>`).join('');
      $('#socChips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; socHold = Date.now() + 40000; soc.set(b.dataset.v); Snd.tick(); });
      soc.set('network', true);
    }
    soc.start(); socCycle();
  }
  function startHide() { stopHomeFilm(); startEl.hidden = true; bar.hidden = false; view.hidden = false; if (soc) soc.stop(); clearTimeout(socTimer); }

  /* ---------- home: everything the site does, live, under the society ---------- */
  const LAB = [['sampling', 'Sampling', 'si-1-3'], ['lens', 'Theory lens', 'sa-1-5'], ['agents', 'Agents of socialisation', 'si-2-3'], ['lorenz', 'Inequality curve', 'si-3-2'], ['mobility', 'Social mobility', 'si-3-3'], ['crimefunnel', 'The dark figure', 'si-6-2'], ['amplify', 'Moral panic', 'si-6-6'], ['prophecy', 'Self-fulfilling prophecy', 'si-5-6'], ['demography', 'Ageing population', 'si-4-5'], ['effects', 'Media effects', 'si-7-5']];
  let homeBuilt = false, labAt = 0, hmQ = null, filmAt = null, filmKill = null;
  function stopHomeFilm() { if (filmKill) { filmKill(); filmKill = null; } }
  function filmMount() {
    const host = $('#hmFilm'); if (!host) return; stopHomeFilm();
    host.innerHTML = '<div></div>'; filmKill = Films.mount(host.firstChild, filmAt);
    const ls = Films.lectures(filmAt).filter(id => BY[id]);
    $('#hmFilmLink').innerHTML = ls.length ? 'In the lectures: ' + ls.map(id => `<a href="#${id}">${BY[id].stage.label} ${BY[id].code}</a>`).join(' · ') : '';
    $$('#hmFilmTabs button').forEach(b => b.classList.toggle('is-on', b.dataset.filmpick === filmAt));
  }
  function labMount() {
    const host = $('#hmFig'); if (!host) return; const [name, , lid] = LAB[labAt], L = BY[lid];
    host.innerHTML = '<div></div>'; Widgets.mount(name, host.firstChild);
    $('#hmFigLink').innerHTML = L ? `This model lives in <a href="#${L.id}">${L.stage.label} ${L.code} · ${esc(L.title)}</a>, with the notes that explain it.` : '';
    $$('#hmLabTabs button').forEach((b, i) => b.classList.toggle('is-on', i === labAt));
  }
  async function hmQuestion() {
    const box = $('#hmQ'); if (!box) return; box.innerHTML = '<p class="def-wait">Finding a question…</p>';
    const last = BY[store.get('soc.last', '')], S = (last && last.stage) || STAGE.igcse || IDX.stages[0];
    try {
      const G = await stageData(S), pool = S.all.filter(l => G[l.id] && G[l.id].c.length); if (!pool.length) { box.innerHTML = '<p class="def-wait">Questions are on their way.</p>'; return; }
      const L = pool[Math.random() * pool.length | 0], rec = G[L.id], q = rec.c[Math.random() * rec.c.length | 0];
      hmQ = { L, q };
      box.innerHTML = `<p class="hm-q-from" style="${hue(S)}">${S.label} ${L.code} · ${esc(L.title)}</p><p class="hm-q-text">${inline(q.q)}</p><div class="opts">${q.o.map((o, k) => `<button type="button" data-hmo="${k}">${inline(o)}</button>`).join('')}</div><div class="fb" hidden></div>`;
    } catch (e) { box.innerHTML = '<p class="def-wait">The question did not load. Check your connection.</p>'; }
  }
  async function hmStudy() {
    const box = $('#hmWho'); if (!box) return;
    await allData().catch(() => { });
    if (!STUDIES.length) { box.innerHTML = '<p class="def-wait">Key studies are on their way.</p>'; return; }
    const { L, s } = STUDIES[Math.random() * STUDIES.length | 0];
    box.innerHTML = `<div class="hm-who">${avatar(s, L)}<div><h3>${inline(s[1])}<small>${inline(s[2])}</small></h3><p>${inline(s[3])}</p><p style="margin-top:8px"><a href="#${L.id}">${L.stage.label} ${L.code} · ${esc(L.title)} ${ARROW}</a></p></div></div>`;
  }
  function homeMore() {
    const host = $('#homeMore'); if (!IDX) return;
    if (homeBuilt) { labMount(); homeProgress(); return; }
    homeBuilt = true; filmAt = Films.names[0];
    const nT = IDX.stages.reduce((a, s) => a + s.topics.length, 0), nS = ALL.reduce((a, l) => a + (l.ns || 0), 0), nQ = ALL.reduce((a, l) => a + (l.q || 0), 0), nSt = ALL.reduce((a, l) => a + (l.nst || 0), 0);
    host.innerHTML = `
      <section class="hm-strip" aria-label="The site in numbers">${[[ALL.length, 'lectures'], [nT, 'topics, in syllabus order'], [nS, 'concepts explained'], [nSt, 'key studies'], [nQ, 'questions, marked here'], [Widgets.count + Films.count, 'live models and films']].map(f => `<div><b>${f[0].toLocaleString('en-GB')}</b><span>${f[1]}</span></div>`).join('')}</section>
      <section class="hm-sec" id="hm-lab"><header><p class="kicker">Live models</p><h2>Do not just read about society. Change it.</h2><p>Every model below is running now. Move a control and watch the people in it respond.</p></header>
        <div class="seg" id="hmLabTabs" role="group" aria-label="Choose a live model">${LAB.map((l, i) => `<button type="button" data-lab="${i}">${l[1]}</button>`).join('')}</div>
        <div id="hmFig"></div><p class="hm-note" id="hmFigLink"></p><div class="hm-row"><a class="chip" href="#models">See all ${Widgets.count} live models ${ARROW}</a></div></section>
      <section class="hm-sec"><header><p class="kicker">Films</p><h2>Big ideas, in a few minutes.</h2><p>Short animated films with captions and a script you can read. Pause on any frame.</p></header>
        <div class="seg" id="hmFilmTabs" role="group" aria-label="Choose a film">${Films.names.map(n => `<button type="button" data-filmpick="${n}">${esc(Films.title(n))}</button>`).join('')}</div>
        <div id="hmFilm"></div><p class="hm-note" id="hmFilmLink"></p><div class="hm-row"><a class="chip" href="#films">All ${Films.count} films ${ARROW}</a></div></section>
      <section class="hm-sec hm-two">
        <div class="hm-card panel"><header><p class="kicker">One question</p><h2>Can you get this one?</h2></header><div id="hmQ"></div><div class="hm-row"><button type="button" class="chip" data-hm="q">Another question</button><a class="chip" href="#quiz">Quick quiz</a></div></div>
        <div class="hm-card panel"><header><p class="kicker">One key study</p><h2>Meet a sociologist.</h2></header><div id="hmWho"></div><div class="hm-row"><button type="button" class="chip" data-hm="who">Another study</button><a class="chip" href="#studies">All key studies</a></div></div>
      </section>
      <section class="hm-sec"><header><p class="kicker">Inside every lecture</p><h2>How a lecture works.</h2></header>
        <ol class="hm-how">${[['First look', 'The whole lecture in a few sentences, before any detail.'], ['Notes, studies and diagrams', 'Every concept the syllabus asks for, with the key studies and evaluation that earn the top marks.'], ['Live model or film', 'A model you can change, or a short film, on the lectures marked Live or Film.'], ['What earns the marks', 'The wording mark schemes reward, with a mode that hides the answers.'], ['Check yourself', 'Multiple choice, short answers marked on your device, and an essay question with a plan.']].map((x, i) => `<li><b>${i + 1}</b><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ol></section>
      <section class="hm-sec"><header><p class="kicker">Four stages, one straight path</p><h2>Start where you are.</h2></header><div id="hmResume"></div>
        <div class="hm-stages" id="hmStages"></div></section>
      <footer class="hm-foot"><a href="#sociology">All lectures</a><a href="#studies">Key studies</a><a href="#models">Live models</a><a href="#films">Films</a><a href="#flashcards">Flashcards</a><a href="#quiz">Quick quiz</a><a href="#dictionary">Dictionary</a><a href="#coverage">Syllabus coverage</a><a href="#record">Your record</a><a href="#about-us">About this site</a><a href="../../">All Fresh subjects</a></footer>`;
    host.addEventListener('click', e => {
      const lab = e.target.closest('[data-lab]'); if (lab) { labAt = +lab.dataset.lab; Widgets.clear(); labMount(); Snd.tick(); return; }
      const fp = e.target.closest('[data-filmpick]'); if (fp) { filmAt = fp.dataset.filmpick; filmMount(); Snd.tick(); return; }
      const hm = e.target.closest('[data-hm]'); if (hm) { if (hm.dataset.hm === 'q') hmQuestion(); else hmStudy(); Snd.tick(); return; }
      const o = e.target.closest('[data-hmo]'); if (o && hmQ) {
        const q = hmQ.q, pick = +o.dataset.hmo, ok = pick === q.a, fb = $('#hmQ .fb');
        $$('#hmQ .opts button').forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
        fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${inline(q.y)} <a href="#${hmQ.L.id}">Read the lecture ${ARROW}</a>`; Snd.tick(ok);
      }
    });
    labMount(); filmMount(); hmQuestion(); hmStudy(); homeProgress();
  }
  function homeProgress() {
    const last = BY[store.get('soc.last', '')];
    $('#hmResume').innerHTML = last ? `<div class="resume panel" style="${hue(last.stage)}"><div><span class="kicker">Carry on where you stopped</span><b>${last.stage.label} ${last.code} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lecture ${ARROW}</a></div>` : '';
    $('#hmStages').innerHTML = IDX.stages.map(S => { const d = stageDone(S); return `<a class="hm-stage panel" href="#${S.hash}" style="${hue(S)}"><b>${S.label}</b><span>${S.years} · ${esc(S.spec)}</span><div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div><small>${plural(S.topics.length, 'topic')} · ${plural(S.all.length, 'lecture')} · ${d} done</small></a>`; }).join('');
  }

  /* ---------- views ---------- */
  function crumbs(parts) { return `<nav class="crumbs" aria-label="Breadcrumb">${parts.map((p, i) => i === 0 ? `<a href="${p[0]}">${p[1]}</a>` : `<span>${p[0] ? `<a href="${p[0]}">${p[1]}</a>` : esc(p[1])}</span>`).join('')}</nav>`; }

  function vAbout() {
    document.title = 'About · Fresh Sociology';
    const nT = IDX.stages.reduce((a, s) => a + s.topics.length, 0), nS = ALL.reduce((a, l) => a + (l.ns || 0), 0), nQ = ALL.reduce((a, l) => a + (l.q || 0), 0);
    view.innerHTML = `<div class="page">${crumbs([['#sociology', 'Sociology'], ['', 'About this site']])}
      <header class="page-head"><h1>About Fresh Sociology</h1><p>A free sociology course made by students for students, in the same family as Quilio Chemistry. The aim: the clearest honest route through the subject, from a first question about society to an A Level essay.</p></header>
      <div class="facts" style="margin-bottom:26px">${[[IDX.stages.length, 'stages, KS3 to A Level'], [nT, 'topics in syllabus order'], [ALL.length, 'lectures'], [nS, 'concepts explained']].map(f => `<div class="fact panel"><b>${f[0].toLocaleString('en-GB')}</b><span>${f[1]}</span></div>`).join('')}</div>
      <div class="prose">
        <h2>How Sociology is organised</h2>
        <ul>${IDX.stages.map(s => `<li><a href="#${s.hash}"><strong>${s.label}</strong></a> (${s.years}): ${esc(s.sub)}. ${plural(s.topics.length, 'topic')}, ${plural(s.all.length, 'lecture')}.</li>`).join('')}</ul>
        <h2>What is inside a lecture</h2>
        <ul><li><strong>First look:</strong> the whole lecture in a few sentences.</li><li><strong>Notes:</strong> every concept, with tables, diagrams and real-world examples from around the world.</li><li><strong>Key studies:</strong> who did what, what they found, and how to use and criticise it.</li><li><strong>Live models and films</strong> on the lectures marked Live or Film.</li><li><strong>What earns the marks:</strong> the wording that mark schemes reward, with a mode that hides the answers.</li><li><strong>Check yourself:</strong> ${nQ.toLocaleString('en-GB')} questions across the site: multiple choice, short answers marked on your device, and essay questions with plans and a guide to the levels.</li></ul>
        <h2>Honest notes</h2>
        <ul>${IDX.stages.map(s => `<li><strong>${s.label}:</strong> ${esc(s.source)}</li>`).join('')}<li>IGCSE was checked point by point against the Cambridge IGCSE Sociology 0495 syllabus for 2025 to 2027, and AS and A Level against the Cambridge 9699 syllabus for 2027 and 2028. The <a href="#coverage">syllabus coverage</a> page lists every point and the lectures that teach it.</li><li>The questions are original, written in the Cambridge style. They are not past-paper questions, and the level guides are our own, not official mark schemes.</li><li>AS and A Level essays carry the marks of the 9699 papers: 26 for the essay on Papers 1, 2 and 3, and 35 for each Paper 4 essay. IGCSE extended questions carry the marks of the 0495 papers: 10 for research methods (Paper 1, Question 1(d)) and 14 for the other topics (part (f)). The <a href="#mocks">mock papers</a> have every part of a question.</li><li>Short answers are marked by looking for key ideas, so always compare your answer with the model too.</li><li>Your ticks and scores are saved in this browser only. There are no accounts.</li><li>Found a mistake? Tell Fresh through the <a href="../../contacts.html">contacts page</a>.</li></ul>
      </div></div>`;
  }

  function vSoc() {
    document.title = 'Fresh Sociology';
    const last = BY[store.get('soc.last', '')];
    view.innerHTML = `<div class="page">
      <header class="page-head"><p class="kicker">Fresh Sociology</p><h1>Four stages, one straight path.</h1><p>Pick a stage, then a topic, then a lecture. Everything is numbered the way your syllabus numbers it.</p></header>
      ${last ? `<div class="resume panel" style="${hue(last.stage)}"><div><span class="kicker">Carry on where you stopped</span><b>${last.stage.label} ${last.code} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lecture ${ARROW}</a></div>` : ''}
      <div class="board">${IDX.stages.map(S => { const d = stageDone(S); return `<section class="col panel" style="${hue(S)}" aria-label="${S.label}">
        <div class="col-head"><h2><a href="#${S.hash}">${S.label}</a></h2><p>${S.years} · ${esc(S.spec)}${S.code === 'KS3' ? '' : ' ' + S.code}</p></div>
        <div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div>
        <div class="col-stat"><span>${plural(S.topics.length, 'topic')} · ${plural(S.all.length, 'lecture')}</span><span>${d} done</span></div>
        <ol>${S.topics.map(T => `<li><a href="#${T.hash}"><b>${T.n}</b><span>${esc(T.title)}</span><i>${T.lectures.length}</i></a></li>`).join('')}</ol></section>`; }).join('')}</div>
      <div class="toolrow"><a class="toolcard panel" href="#studies"><b>Key studies</b><span>Every study on the site, with what it found and how to use it.</span></a><a class="toolcard panel" href="#models"><b>Live models</b><span>Change a society and watch what happens: sampling, inequality, labelling and more.</span></a><a class="toolcard panel" href="#flashcards"><b>Flashcards</b><span>Every definition, as cards you can flip.</span></a><a class="toolcard panel" href="#quiz"><b>Quick quiz</b><span>Ten questions from any stage, marked as you go.</span></a><a class="toolcard panel" href="#mocks"><b>Mock papers</b><span>Full IGCSE Paper 1 and Paper 2, with a timer, mark schemes and model answers.</span></a><a class="toolcard panel" href="#coverage"><b>Syllabus coverage</b><span>Every Cambridge syllabus point, with the lectures that teach it.</span></a></div>
    </div>`;
  }

  const lectRow = l => `<li><a href="#${l.id}" class="${done.has(l.id) ? 'is-done' : ''}"><span class="tick">${TICK}</span><b>${l.code}</b><span>${esc(l.title)}</span><i>${Films.has(l.id) ? '<span class="film-dot">Film</span>' : Widgets.has(l.id) ? '<span class="live-dot">Live</span>' : `${l.mins || 5} min`}</i></a></li>`;
  function vStage(S) {
    document.title = `${S.label} · Fresh Sociology`;
    const d = stageDone(S);
    view.innerHTML = `<div class="page" style="${hue(S)}">${crumbs([['#sociology', 'Sociology'], ['', S.label]])}
      <div class="stage-head"><header class="page-head" style="margin:0"><p class="kicker">${S.years}</p><h1>${S.label} Sociology</h1><p>${esc(S.sub)}. ${esc(S.source)}</p></header>
        <div class="stage-meta">${S.id === 'igcse' ? `<a class="chip" href="#mocks" style="justify-self:start">Mock papers ${ARROW}</a>` : ''}${['igcse', 'as', 'alevel'].includes(S.id) ? `<a class="chip" href="#coverage" style="justify-self:start">Syllabus coverage ${ARROW}</a>` : ''}<span>${d} of ${S.all.length} lectures done</span><div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div><span>${plural(S.topics.length, 'topic')} · ${S.all.reduce((a, l) => a + (l.ns || 0), 0)} concepts · ${S.all.reduce((a, l) => a + (l.q || 0), 0)} questions</span></div></div>
      ${S.topics.map(T => `<section class="topic panel"><div class="topic-no"><b>${T.n}</b>${icon(T.domain)}</div><div class="topic-main"><h2><a href="#${T.hash}">${esc(T.title)}</a><small>${plural(T.lectures.length, 'lecture')}</small></h2><ol class="lect-list">${T.lectures.map(lectRow).join('')}</ol></div></section>`).join('')}
    </div>`;
  }

  function vTopic(T) {
    const S = T.stage, i = S.topics.indexOf(T), prev = S.topics[i - 1], next = S.topics[i + 1];
    document.title = `${T.title} · Fresh Sociology`;
    view.innerHTML = `<div class="page" style="${hue(S)}">${crumbs([['#sociology', 'Sociology'], ['#' + S.hash, S.label], ['', 'Topic ' + T.n]])}
      <header class="page-head"><p class="kicker">${S.label} · Topic ${T.n}</p><h1>${esc(T.title)}</h1><p>${plural(T.lectures.length, 'lecture')} and ${T.lectures.reduce((a, l) => a + (l.ns || 0), 0)} concepts. Work through them in order.</p></header>
      <div class="cards">${T.lectures.map(l => `<a class="lcard panel" href="#${l.id}"><div class="lcard-top"><b>${l.code}</b>${done.has(l.id) ? `<span class="tick is-done">${TICK}</span>` : Films.has(l.id) ? '<span class="film-dot">Film</span>' : Widgets.has(l.id) ? '<span class="live-dot">Live</span>' : ''}</div><h3>${esc(l.title)}</h3><p>${esc(l.blurb)}</p><ul data-secs="${l.id}">${(l.secs || []).map(x => `<li>${inline(x)}</li>`).join('')}</ul><div class="lcard-foot"><span>${l.mins || 5} min read</span><span>${plural(l.ns || 0, 'concept')}</span><span>${plural(l.q || 0, 'question')}</span></div></a>`).join('')}</div>
      <nav class="lect-nav" aria-label="Topics">${prev ? `<a href="#${prev.hash}"><small>Previous topic</small><b>${prev.n} · ${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.hash}"><small>Next topic</small><b>${next.n} · ${esc(next.title)}</b></a>` : '<span></span>'}</nav>
    </div>`;
    stageData(S).then(() => { if (here(T.hash)) $$('[data-secs]', view).forEach(ul => { const l = BY[ul.dataset.secs]; if (l && l.secs && !ul.children.length) ul.innerHTML = l.secs.map(x => `<li>${inline(x)}</li>`).join(''); }); }).catch(() => { });
  }

  const LEVELS = {
    10: [['8–10', 'Good knowledge. Two developed points on each side, in sociological terms, and a judgement that answers the question.'], ['4–7', 'Some knowledge and some developed points. May have no conclusion. An answer on one side only cannot get more than 5.'], ['1–3', 'Limited, common-sense or list-like points, often on one side.']],
    14: [['12–14', 'Excellent knowledge of the debate. Three developed points with evidence on each side, and a balanced conclusion.'], ['8–11', 'Good knowledge. Both sides covered, with some points well developed, but it may lack balance.'], ['4–7', 'Some knowledge, partly developed. An answer on one side only cannot get more than 6.'], ['1–3', 'Limited knowledge. Short, list-like, often on one side, with no conclusion.']],
    26: [['21–26', 'Wide, detailed and accurate knowledge of theories, concepts and studies. Sharp interpretation and application to the question. Evaluation throughout, weighing views against each other and against evidence, leading to a justified conclusion.'], ['14–20', 'Good range of knowledge, clearly applied. Evaluation is explicit but may be uneven or limited to listing criticisms.'], ['7–13', 'Some relevant knowledge and studies, partly applied. Evaluation mostly sets views side by side rather than weighing them.'], ['1–6', 'Limited, sometimes inaccurate knowledge with little focus on the question and little or no evaluation.']],
    35: [['28–35', 'Wide, detailed and accurate knowledge of theories, concepts and studies, used with confidence. Sustained analysis and evaluation that weighs arguments and evidence throughout, with a well-supported conclusion that answers the question set.'], ['19–27', 'Good range of accurate knowledge, well applied. Clear evaluation of several views, though not always developed or balanced.'], ['10–18', 'Some relevant knowledge, partly applied; evaluation is limited or mostly lists criticisms.'], ['1–9', 'Limited knowledge with little focus on the question and little or no evaluation.']],
  };
  function quizHtml(rec) {
    let h = '';
    rec.c.forEach((q, i) => { h += `<div class="q" data-k="c" data-i="${i}"><div class="q-top"><p>${inline(q.q)}</p><i>1 mark</i></div><div class="opts">${q.o.map((o, k) => `<button type="button" data-o="${k}">${inline(o)}</button>`).join('')}</div><div class="fb" hidden></div></div>`; });
    rec.q.forEach((q, i) => { h += `<div class="q" data-k="q" data-i="${i}"><div class="q-top"><p>${inline(q.q)}</p><i>${plural(q.k, 'mark')}</i></div><textarea id="qq-${i}" aria-label="Your answer" placeholder="Write your answer, then have it marked."></textarea><div class="q-in"><button type="button" class="btn small" data-act="mark">Mark my answer</button><button type="button" class="chip" data-act="model">Show mark scheme</button></div><div class="fb" hidden></div></div>`; });
    rec.e.forEach((q, i) => { h += `<div class="q essay" data-k="e" data-i="${i}"><div class="q-top"><p><span class="kicker" style="display:block;margin-bottom:6px">Extended answer</span>${inline(q.q)}</p><i>${plural(q.k, 'mark')}</i></div><textarea id="qe-${i}" aria-label="Your essay" placeholder="Plan first: a short introduction, two or three developed points on each side with studies, then a conclusion that answers the question."></textarea><div class="q-in"><span class="wc">0 words</span><button type="button" class="btn small" data-act="essay">Check against the plan</button><button type="button" class="chip" data-act="plan">Show a plan</button></div><div class="fb" hidden></div></div>`; });
    return h;
  }

  async function vLecture(L) {
    const S = L.stage, T = L.topic, k = S.all.indexOf(L), prev = S.all[k - 1], next = S.all[k + 1]; store.set('soc.last', L.id); CUR = null;
    document.title = `${L.title} · Fresh Sociology`;
    const side = `<aside class="rail side" aria-label="Lectures in this topic"><div class="rail-box panel"><h4>${S.label} · Topic ${T.n}</h4>${T.lectures.map(l => `<a href="#${l.id}" class="${l === L ? 'is-on' : ''}${done.has(l.id) ? ' is-done' : ''}"><b>${l.code}</b><span>${esc(l.title)}</span></a>`).join('')}<h4 style="margin-top:10px">Go to</h4><a href="#${T.hash}" style="grid-template-columns:1fr">Topic ${T.n} overview</a><a href="#${S.hash}" style="grid-template-columns:1fr">All ${S.label} topics</a></div></aside>`;
    view.innerHTML = `<div class="lecture" style="${hue(S)}">${side}<article class="sheet">${crumbs([['#sociology', 'Sociology'], ['#' + S.hash, S.label], ['#' + T.hash, `${T.n} ${T.title}`], ['', L.code]])}
      <header class="lect-head" style="margin-top:14px"><div class="lect-tags"><span class="tag">${S.label} ${L.code}</span><span>${L.mins || 5} min read</span><span>${plural(L.ns || 0, 'concept')}</span><span>${plural(L.q || 0, 'question')}</span>${Films.has(L.id) ? '<span class="film-dot">Film</span>' : ''}${Widgets.has(L.id) ? '<span class="live-dot">Live</span>' : ''}</div><h1>${esc(L.title)}</h1><div class="first-look" id="firstLook"><span class="lbl">First look</span>Loading the lecture…</div></header><div id="lectBody"></div></article>
      <aside class="rail toc" aria-label="In this lecture"><div class="rail-box panel" id="tocBox"><h4>In this lecture</h4></div></aside></div>`;
    let rec;
    try { rec = (await stageData(S))[L.id]; } catch (e) { rec = null; }
    if (!here(L.id)) return;
    if (!rec) { $('#firstLook').innerHTML = '<span class="lbl">Coming soon</span>This lecture is still being written. Try another one in this topic, or <a href="#' + L.id + '" data-act="retry">try again</a>.'; return; }
    CUR = { L, rec };
    $('#tocBox').innerHTML = '<h4>In this lecture</h4>' + L.secs.map((x, i) => `<a href="#${L.id}" data-sec="${i + 1}"><span>${i + 1}. ${inline(x)}</span></a>`).join('');
    $('#firstLook').innerHTML = `<span class="lbl">First look</span>${inline(rec.s)}`;
    const figs = Widgets.list(L.id), isDone = done.has(L.id), nq = rec.c.length + rec.q.length + rec.e.length;
    $('#lectBody').innerHTML = `
      <div class="sec-chips" role="group" aria-label="Jump to a concept">${L.secs.map((s, i) => `<button type="button" class="chip" data-sec="${i + 1}">${i + 1}. ${esc(plain(s))}</button>`).join('')}</div>
      ${Films.of(L.id).map(n => `<div data-film="${n}"></div>`).join('')}
      ${figs.map(f => `<div class="fig" data-fig="${f}"></div>`).join('')}
      <div class="notes">${blocks(rec.b, L)}</div>
      ${rec.w.length ? `<section class="block"><h2>Watch out</h2><ul class="watch">${rec.w.map(w => `<li>${inline(w)}</li>`).join('')}</ul></section>` : ''}
      ${rec.m.length ? `<section class="block"><h2>What earns the marks <button type="button" class="chip" data-act="test" aria-pressed="false">Test yourself</button></h2><p class="sub">The wording that mark schemes reward. The highlighted words are the ones that score.</p><dl class="ms">${rec.m.map(m => `<div><dt>${inline(m[0])}</dt><dd>${inline(m[1])}</dd></div>`).join('')}</dl></section>` : ''}
      ${nq ? `<section class="block"><h2>Check yourself</h2><p class="sub">Original questions in the exam style, marked here on your device.</p><div class="quiz">${quizHtml(rec)}</div></section>` : ''}
      <div class="done-row"><p>${isDone ? 'You have finished this lecture.' : 'Read it, tried the questions, understood it?'}</p><button type="button" class="btn small${isDone ? ' ghost' : ''}" data-act="done">${isDone ? 'Done ✓ (undo)' : 'Mark as done'}</button></div>
      <nav class="lect-nav" aria-label="Lectures">${prev ? `<a href="#${prev.id}"><small>Previous</small><b>${prev.code} · ${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.id}"><small>Next</small><b>${next.code} · ${esc(next.title)}</b></a>` : `<a href="#${S.hash}"><small>End of ${S.label}</small><b>Back to all topics</b></a>`}</nav>`;
    const kept = drafts()[L.id] || {}; $$('.quiz textarea', view).forEach(t => { if (kept[t.id]) { t.value = kept[t.id]; countWords(t); } });
    $$('.fig[data-fig]', view).forEach(el => Widgets.mount(el.dataset.fig, el));
    $$('[data-film]', view).forEach(el => cleanups.push(Films.mount(el, el.dataset.film)));
    if (window.IntersectionObserver) {
      const links = $$('.rail.toc a'), io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { const n = e.target.dataset.secno; links.forEach(a => a.classList.toggle('is-on', a.dataset.sec === n)); } }); }, { rootMargin: '-80px 0px -70% 0px' });
      $$('.notes h2').forEach(h => io.observe(h)); cleanups.push(() => io.disconnect());
      const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('flow-in'); io2.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
      $$('.flow', view).forEach(f => io2.observe(f)); cleanups.push(() => io2.disconnect());
    }
  }

  function vModels() {
    document.title = 'Live models · Fresh Sociology';
    const all = Widgets.all(), groups = [...new Set(all.map(m => m.group))];
    const links = m => m.lectures.filter(id => BY[id]).map(id => `<a href="#${id}">${BY[id].stage.label} ${BY[id].code} · ${esc(BY[id].title)}</a>`).join(' · ');
    view.innerHTML = `<div class="page">${crumbs([['#sociology', 'Sociology'], ['', 'Live models']])}<header class="page-head"><h1>Live models</h1><p>All ${all.length} live models on the site, together on one page. Each one turns an idea from the lectures into something you can change.</p></header>
      <nav class="lm-pick panel" aria-label="Jump to a model">${groups.map(gr => `<div class="lm-group"><h2>${esc(gr)}</h2><div class="lm-list">${all.filter(m => m.group === gr).map(m => `<button type="button" class="chip" data-jump="sim-${m.name}">${esc(m.title)}</button>`).join('')}</div></div>`).join('')}</nav>
      ${groups.map(gr => `<section class="sim-sec"><h2 class="sim-h">${esc(gr)}</h2>${all.filter(m => m.group === gr).map(m => `<div class="sim-item" id="sim-${m.name}" data-m="${m.name}"><div></div>${links(m) ? `<p class="hm-note">In the lectures: ${links(m)}</p>` : ''}</div>`).join('')}</section>`).join('')}</div>`;
    Widgets.clear(); $$('.sim-item', view).forEach(el => Widgets.mount(el.dataset.m, el.firstChild));
  }

  function vFilms() {
    document.title = 'Films · Fresh Sociology';
    view.innerHTML = `<div class="page">${crumbs([['#sociology', 'Sociology'], ['', 'Films']])}<header class="page-head"><h1>Films</h1><p>Short animated films. Each one is drawn live, so it stays sharp at any size and you can scrub through it like a video. The captions are real text, and the full script is underneath.</p></header><div class="films-grid">${Films.names.map(n => `<div><div data-film="${n}"></div><p class="hm-note" style="margin-top:8px">${Films.lectures(n).filter(id => BY[id]).map(id => `<a href="#${id}">${BY[id].stage.label} ${BY[id].code} · ${esc(BY[id].title)}</a>`).join(' · ')}</p></div>`).join('')}</div></div>`;
    $$('[data-film]', view).forEach(el => cleanups.push(Films.mount(el, el.dataset.film)));
  }

  function vStudies() {
    document.title = 'Key studies · Fresh Sociology';
    view.innerHTML = `<div class="page">${crumbs([['#sociology', 'Sociology'], ['', 'Key studies']])}<header class="page-head"><h1>Key studies</h1><p>Every key study on the site: who, when, what they found, and how to use or criticise it in an answer.</p></header>
      <div class="filterbar"><input id="stFilter" type="search" placeholder="Filter by name, idea or topic" aria-label="Filter key studies" autocomplete="off"><span id="stStage">${IDX.stages.map(S => `<button type="button" class="chip" data-st="${S.id}" style="${hue(S)}">${S.label}</button>`).join('')}</span></div>
      <div class="studies-grid" id="stGrid"><p class="def-wait">Loading the key studies…</p></div></div>`;
    let only = null;
    const draw = () => {
      const q = ($('#stFilter') || {}).value ? $('#stFilter').value.trim().toLowerCase() : '';
      const list = STUDIES.filter(x => (!only || x.L.stage.id === only) && (!q || plain(x.s.slice(1).join(' ') + ' ' + x.L.title).toLowerCase().includes(q)));
      $('#stGrid').innerHTML = list.length ? list.map(({ L, s }) => `<div class="study" style="${hue(L.stage)}">${avatar(s, L)}<div><h4>${inline(s[1])}<small>${inline(s[2])}</small></h4><p>${inline(s[3])}</p>${s[4] ? `<p class="ev">${inline(s[4])}</p>` : ''}<a class="from" href="#${L.id}">${L.stage.label} ${L.code} · ${esc(L.title)}</a></div></div>`).join('') : '<p class="def-wait">No study matches. Try one word, such as “Willis” or “labelling”.</p>';
    };
    allData().then(() => { if (here('studies')) draw(); }).catch(() => { $('#stGrid').innerHTML = '<p class="def-wait">The studies did not load. Check your connection.</p>'; });
    $('#stFilter').addEventListener('input', draw);
    $('#stStage').addEventListener('click', e => { const b = e.target.closest('[data-st]'); if (!b) return; only = only === b.dataset.st ? null : b.dataset.st; $$('#stStage .chip').forEach(c => c.classList.toggle('is-on', c.dataset.st === only)); draw(); });
  }

  let DICT = null;
  function vDict() {
    document.title = 'Dictionary · Fresh Sociology';
    view.innerHTML = `<div class="page">${crumbs([['#sociology', 'Sociology'], ['', 'Dictionary']])}<header class="page-head"><h1>Dictionary</h1><p>Every key term, topic by topic, worded the way the mark scheme rewards. Learn them word for word, or turn them into <a href="#flashcards">flashcards</a>.</p></header>
      <div class="filterbar"><input id="defFilter" type="search" placeholder="Search the dictionary" aria-label="Search the dictionary" autocomplete="off">${IDX.stages.map(S => `<a class="chip" href="#dictionary" data-jump="dict-${S.id}" style="${hue(S)}">${S.label}</a>`).join('')}</div>
      <div class="defs" id="dictBox"><p class="def-wait">Loading the dictionary…</p></div></div>`;
    const input = $('#defFilter'), apply = () => { const q = input.value.trim().toLowerCase(); $$('.def-item').forEach(a => a.hidden = !!q && !a.dataset.t.includes(q)); $$('.dict-topic, .defs > section').forEach(x => x.hidden = !!q && !$$('.def-item:not([hidden])', x).length); };
    input.addEventListener('input', apply);
    (DICT ? Promise.resolve(DICT) : fetch('data/dictionary.json?v=dict1').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(d => DICT = d)).then(d => {
      if (!here('dictionary') && !here('definitions')) return;
      $('#dictBox').innerHTML = IDX.stages.map(S => `<section id="dict-${S.id}" style="${hue(S)}"><h2>${S.label}</h2>${S.topics.map(T => { const list = d[`${S.id}-${T.n}`] || []; return list.length ? `<div class="dict-topic"><h3>Topic ${T.n} · ${esc(T.title)}</h3><div class="def-list">${list.map(x => `<div class="def-item panel" data-t="${esc((x.t + ' ' + x.d).toLowerCase())}"><b>${esc(x.t)}</b><span>${esc(x.d)}</span></div>`).join('')}</div></div>` : ''; }).join('')}</section>`).join('');
      apply();
    }).catch(() => { $('#dictBox').innerHTML = '<p class="def-wait">The dictionary did not load. Check your connection.</p>'; });
  }

  /* Flashcards with spaced repetition. Each card's schedule is kept in soc.fcSR on this device:
     { c: { id: [due day, interval in days, ease, reviews, lapses] }, n: [day, new cards started that day], m: 'review' | 'browse' }.
     Again brings a card back in this session; Hard, Good and Easy push it further away each time it is remembered. */
  const SR_NEW = 10;
  const srDay = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); };
  const srLoad = () => { const s = store.get('soc.fcSR', null); return s && typeof s === 'object' && s.c && typeof s.c === 'object' ? s : { c: {}, n: [0, 0], m: 'review' }; };
  function srNext(st, r) {
    const [, i = 0, e = 2.5, n = 0] = st || [];
    if (r === 0) return { i: 0, e: Math.max(1.3, e - .2), n: 0 };
    const hard = n === 0 ? 1 : Math.max(1, Math.round(i * 1.2));
    const good = n === 0 ? 1 : n === 1 ? Math.max(hard + 1, 3) : Math.max(hard + 1, Math.round(i * e));
    const easy = n === 0 ? 4 : Math.max(good + 1, Math.round(i * e * 1.3));
    return r === 1 ? { i: hard, e: Math.max(1.3, e - .15), n: n + 1 } : r === 2 ? { i: good, e, n: n + 1 } : { i: easy, e: e + .15, n: n + 1 };
  }
  const srWhen = d => d <= 0 ? 'again today' : d === 1 ? 'tomorrow' : d < 31 ? `in ${d} days` : d < 365 ? `in ${Math.round(d / 30)} mo` : `in ${Math.round(d / 365)} yr`;
  function vCards() {
    document.title = 'Flashcards · Fresh Sociology';
    let stage = store.get('soc.fcStage', 'igcse'); if (stage !== 'mine' && !STAGE[stage]) stage = IDX.stages[0].id;
    const SR = srLoad(); let mode = SR.m === 'browse' ? 'browse' : 'review';
    view.innerHTML = `<div class="page">${crumbs([['#sociology', 'Sociology'], ['', 'Flashcards']])}<header class="page-head"><h1>Flashcards</h1><p>Every definition on the site, plus cards you make yourself. Say the answer out loud, flip the card, then say how well you knew it: cards you find hard come back sooner, cards you know well wait longer. Keys: space to flip, 1 to 4 to rate, arrows to move when browsing.</p></header>
      <div class="quiz-top"><span class="seg" id="fcStage">${IDX.stages.map(S => `<button type="button" data-v="${S.id}" class="${S.id === stage ? 'is-on' : ''}">${S.label}</button>`).join('')}<button type="button" data-v="mine" class="${stage === 'mine' ? 'is-on' : ''}">My cards</button></span><span class="seg" id="fcMode"><button type="button" data-m="review" class="${mode === 'review' ? 'is-on' : ''}">Review</button><button type="button" data-m="browse" class="${mode === 'browse' ? 'is-on' : ''}">Browse all</button></span><button type="button" class="chip" id="fcShuffle"${mode === 'review' ? ' hidden' : ''}>Shuffle</button></div>
      <div class="fc-stats" id="fcStats" aria-live="polite"></div>
      <div class="fc-wrap"><button type="button" class="fc" id="fc" aria-live="polite"><div class="fc-in"><div class="fc-face fc-front"><span class="fc-meta"></span><b>Loading…</b></div><div class="fc-face fc-back"><span class="fc-meta"></span><span></span></div></div></button>
      <div class="fc-rate" id="fcRate" role="group" aria-label="How well did you know it?" hidden>${['Again', 'Hard', 'Good', 'Easy'].map((t, r) => `<button type="button" data-rate="${r}" class="fc-r${r}"><b>${t}</b><small></small></button>`).join('')}</div>
      <p class="fc-hint" id="fcHint" hidden>Flip the card, then rate how well you knew it.</p>
      <div class="fc-done panel" id="fcDone" hidden></div>
      <div class="fc-ctl" id="fcCtl"><button type="button" class="chip" data-fc="-1">← Back</button><span class="fc-count" id="fcCount"></span><button type="button" class="chip" data-fc="1">Next →</button></div></div>
      <section class="fc-make panel" aria-labelledby="fcMakeH"><h2 id="fcMakeH">Make your own cards</h2><p>Write a term or question on the front and the answer on the back. Your cards are saved on this device only. Study them under <b>My cards</b>.</p>
        <form id="fcForm"><label>Front<input id="fcFront" maxlength="200" required autocomplete="off"></label><label>Back<textarea id="fcBack" maxlength="600" rows="3" required></textarea></label><button class="btn" type="submit">Add card</button></form>
        <ol class="fc-mine" id="fcMine"></ol></section></div>`;
    let all = [], deck = [], at = 0, extra = 0;
    const cid = ([d, L]) => (L ? L.id : 'my') + '|' + d[0];
    const saveSR = () => store.set('soc.fcSR', SR);
    const newToday = () => SR.n && SR.n[0] === srDay() ? SR.n[1] : 0;
    const counts = () => { const t = srDay(); let due = 0, fresh = 0, known = 0; all.forEach(c => { const s = SR.c[cid(c)]; if (!s) fresh++; else if (s[0] <= t) due++; else known++; }); return { due, fresh, known }; };
    const stats = () => { const k = counts(), el = $('#fcStats'); if (!el) return; el.innerHTML = all.length ? `<span><b>${k.due}</b> due today</span><span><b>${Math.min(k.fresh, Math.max(0, SR_NEW + extra - newToday()))}</b> new today</span><span><b>${k.known}</b> waiting for later</span><span><b>${k.fresh}</b> not seen yet</span>` : ''; };
    /* The review queue: cards due today (most overdue first), then up to ten new cards a day in course order. */
    const queue = () => { const t = srDay(), due = all.filter(c => { const s = SR.c[cid(c)]; return s && s[0] <= t; }).sort((a, b) => SR.c[cid(a)][0] - SR.c[cid(b)][0]); const left = Math.max(0, SR_NEW + extra - newToday()); return due.concat(all.filter(c => !SR.c[cid(c)]).slice(0, left)); };
    const face = (c, card) => { const [d, L] = card; $('.fc-front b', c).innerHTML = inline(d[0]); $$('.fc-meta', c).forEach(m => m.textContent = L ? `${L.stage.label} ${L.code} · ${L.title}` : 'My card'); setTimeout(() => { $('.fc-back span:last-child', c).innerHTML = inline(d[1]); }, 120); };
    const previews = card => { const s = SR.c[cid(card)]; $$('#fcRate [data-rate]').forEach(b => { const r = +b.dataset.rate; $('small', b).textContent = r === 0 ? 'now' : srWhen(srNext(s, r).i); }); };
    const show = () => {
      const c = $('#fc'); if (!c) return; c.classList.remove('is-flip'); stats();
      const review = mode === 'review';
      $('#fcCtl').hidden = review; $('#fcRate').hidden = true; $('#fcDone').hidden = true; c.hidden = false; $('#fcHint').hidden = !review || !deck.length;
      if (!deck.length) {
        if (review && all.length) {
          const k = counts(), t = srDay(); let soon = Infinity; all.forEach(x => { const s = SR.c[cid(x)]; if (s && s[0] > t) soon = Math.min(soon, s[0]); });
          c.hidden = true; $('#fcHint').hidden = true; $('#fcDone').hidden = false;
          $('#fcDone').innerHTML = `<h2>All done for today</h2><p>${k.known ? `${plural(k.known, 'card')} ${k.known === 1 ? 'is' : 'are'} waiting for a later day${soon < Infinity ? `; the next ${soon - t === 1 ? 'comes back tomorrow' : 'comes back ' + srWhen(soon - t)}` : ''}.` : 'Come back tomorrow for your next cards.'} Spacing reviews out is what makes them stick.</p><div class="hm-row">${k.fresh ? `<button type="button" class="btn small" data-fcmore>Learn ${Math.min(SR_NEW, k.fresh)} more new cards</button>` : ''}<button type="button" class="chip" data-fcmode="browse">Browse all cards</button></div>`;
          $('#fcCount').textContent = ''; return;
        }
        $('.fc-front b', c).textContent = stage === 'mine' ? 'No cards yet. Make one below.' : 'No cards yet for this stage.'; $$('.fc-meta', c).forEach(m => m.textContent = ''); $('#fcCount').textContent = ''; return;
      }
      face(c, deck[at]); if (review) previews(deck[at]);
      $('#fcCount').textContent = `${at + 1} of ${deck.length}`;
    };
    const flip = () => { const c = $('#fc'); if (!c || c.hidden || !deck.length) return; c.classList.toggle('is-flip'); if (mode === 'review') { const on = c.classList.contains('is-flip'); $('#fcRate').hidden = !on; $('#fcHint').hidden = on; } Snd.tick(); };
    const rate = r => {
      if (mode !== 'review' || !deck.length || !$('#fc').classList.contains('is-flip')) return;
      const card = deck[at], id = cid(card), t = srDay(), old = SR.c[id];
      if (!old) SR.n = [t, newToday() + 1];
      const nx = srNext(old, r); SR.c[id] = [t + nx.i, nx.i, Math.round(nx.e * 100) / 100, nx.n, ((old && old[4]) || 0) + (r === 0 ? 1 : 0)]; saveSR();
      deck.splice(at, 1); if (r === 0) deck.splice(Math.min(deck.length, at + 3), 0, card);
      if (at >= deck.length) at = 0; show(); Snd.tick(); if (r > 0) points(1, 'Flashcard reviewed', 'soc-fc:' + id + ':' + t);
    };
    const build = () => { deck = mode === 'review' ? queue() : all.slice(); at = 0; show(); };
    const mine = () => store.get('soc.myCards', []);
    const list = () => { $('#fcMine').innerHTML = mine().map((c, i) => `<li><b>${esc(c[0])}</b><span>${esc(c[1])}</span><button type="button" class="chip" data-del="${i}" aria-label="Delete card: ${esc(c[0])}">Delete</button></li>`).join(''); };
    const load = () => stage === 'mine' ? (all = mine().map(c => [c, null]), build()) : stageData(STAGE[stage]).then(() => { if (!here('flashcards')) return; all = STAGE[stage].all.flatMap(L => (L.defs || []).map(d => [d, L])); build(); }).catch(() => { });
    $('#fcStage').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; stage = b.dataset.v; store.set('soc.fcStage', stage); $$('#fcStage button').forEach(x => x.classList.toggle('is-on', x === b)); extra = 0; load(); });
    const setMode = m => { mode = m; SR.m = m; saveSR(); $$('#fcMode button').forEach(x => x.classList.toggle('is-on', x.dataset.m === m)); $('#fcShuffle').hidden = m === 'review'; build(); };
    $('#fcMode').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
    $('#fcShuffle').addEventListener('click', () => { for (let i = deck.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [deck[i], deck[j]] = [deck[j], deck[i]]; } at = 0; show(); Snd.tick(); });
    $('#fc').addEventListener('click', flip);
    const onClick = e => {
      const r = e.target.closest('[data-rate]'); if (r) { rate(+r.dataset.rate); return; }
      if (e.target.closest('[data-fcmore]')) { extra += SR_NEW; build(); return; }
      const m = e.target.closest('[data-fcmode]'); if (m) { setMode(m.dataset.fcmode); return; }
      const b = e.target.closest('[data-fc]'); if (!b || !deck.length) return; at = (at + +b.dataset.fc + deck.length) % deck.length; show();
    };
    view.addEventListener('click', onClick); cleanups.push(() => view.removeEventListener('click', onClick));
    const key = e => { if (!here('flashcards') || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return; if (e.key === ' ') { e.preventDefault(); flip(); } if (mode === 'review' && /^[1-4]$/.test(e.key)) rate(+e.key - 1); if (mode === 'browse' && e.key === 'ArrowRight' && deck.length) { at = (at + 1) % deck.length; show(); } if (mode === 'browse' && e.key === 'ArrowLeft' && deck.length) { at = (at - 1 + deck.length) % deck.length; show(); } };
    document.addEventListener('keydown', key); cleanups.push(() => document.removeEventListener('keydown', key));
    $('#fcForm').addEventListener('submit', e => { e.preventDefault(); const f = $('#fcFront').value.trim(), b = $('#fcBack').value.trim(); if (!f || !b) return; store.set('soc.myCards', [...mine(), [f, b]]); $('#fcFront').value = $('#fcBack').value = ''; $('#fcFront').focus(); list(); if (stage === 'mine') load(); Snd.tick(); });
    $('#fcMine').addEventListener('click', e => { const b = e.target.closest('[data-del]'); if (!b) return; const all = mine(); all.splice(+b.dataset.del, 1); store.set('soc.myCards', all); list(); if (stage === 'mine') load(); });
    list(); load();
  }


  function vQuiz() {
    document.title = 'Quick quiz · Fresh Sociology';
    let stage = store.get('soc.qzStage', 'igcse'); if (!STAGE[stage]) stage = IDX.stages[0].id;
    view.innerHTML = `<div class="page">${crumbs([['#sociology', 'Sociology'], ['', 'Quick quiz']])}<header class="page-head"><h1>Quick quiz</h1><p>Ten multiple-choice questions from a whole stage or one topic. Each one links back to the lecture it came from.</p></header>
      <div class="quiz-top"><span class="seg" id="qzStage">${IDX.stages.map(S => `<button type="button" data-v="${S.id}" class="${S.id === stage ? 'is-on' : ''}">${S.label}</button>`).join('')}</span><span class="ctl qz-topic"><select id="qzTopic" aria-label="Choose a topic"></select></span><button type="button" class="chip" id="qzNew">New quiz</button><span class="quiz-score" id="qzScore"></span></div>
      <div class="quiz panel" style="padding:18px" id="qzBox"><p class="def-wait">Choosing questions…</p></div></div>`;
    let Q = [], right = 0, answered = 0, topic = '';
    const extra = T => /not examined/.test(T.title);   // IGCSE Media: asked only when it is chosen
    const topics = () => { const Ts = STAGE[stage].topics; $('#qzTopic').innerHTML = `<option value="">${Ts.some(extra) ? 'All examined topics' : 'All topics'}</option>` + Ts.map(T => `<option value="${T.n}">${T.n} · ${esc(T.title)}</option>`).join(''); topic = ''; };
    const from = () => STAGE[stage].topics.filter(T => topic ? T.n === topic : !extra(T)).flatMap(T => T.lectures);
    const score = () => { $('#qzScore').innerHTML = `<b>${right}</b> / ${answered} so far`; };
    const make = () => stageData(STAGE[stage]).then(G => { if (!here('quiz')) return; const pool = from().flatMap(L => (G[L.id] ? G[L.id].c : []).map((q, k) => [L, q, k])); for (let i = pool.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [pool[i], pool[j]] = [pool[j], pool[i]]; } Q = pool.slice(0, 10); right = answered = 0; score();
      $('#qzBox').innerHTML = Q.length ? Q.map(([L, q], i) => `<div class="q" data-qz="${i}"><div class="q-top"><p><span class="kicker" style="display:block;margin-bottom:4px;${hue(L.stage)}">${i + 1} · ${L.stage.label} ${L.code} ${esc(L.title)}</span>${inline(q.q)}</p><i>1 mark</i></div><div class="opts">${q.o.map((o, k) => `<button type="button" data-o="${k}">${inline(o)}</button>`).join('')}</div><div class="fb" hidden></div></div>`).join('') : '<p class="def-wait">No questions yet for this stage.</p>'; }).catch(() => { });
    $('#qzStage').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; stage = b.dataset.v; store.set('soc.qzStage', stage); $$('#qzStage button').forEach(x => x.classList.toggle('is-on', x === b)); topics(); make(); });
    $('#qzTopic').addEventListener('change', e => { topic = e.target.value; make(); });
    $('#qzNew').addEventListener('click', make);
    $('#qzBox').addEventListener('click', e => { const o = e.target.closest('[data-o]'), qEl = e.target.closest('[data-qz]'); if (!o || !qEl) return; const [L, q, qi] = Q[+qEl.dataset.qz], pick = +o.dataset.o, ok = pick === q.a; answered++; if (ok) right++; stats.c++; if (ok) stats.cr++; saveStats(); score();
      if (ok) points(3, 'Correct quiz answer', 'practice:' + L.id + ':c:' + qi);
      $$('.opts button', qEl).forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); }); const fb = $('.fb', qEl); fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${inline(q.y)} <a href="#${L.id}">Read the lecture ${ARROW}</a>`; Snd.tick(ok);
      if (answered === Q.length) { const pct = Math.round(right / Q.length * 100); $('#qzScore').innerHTML = `<b>${right}</b> / ${Q.length} · ${pct}%`; $('#qzBox').insertAdjacentHTML('beforeend', `<div class="done-row"><p>You got ${right} out of ${Q.length}.</p><button type="button" class="btn small" data-qzmore>New quiz</button></div>`); } });
    $('#qzBox').addEventListener('click', e => { if (e.target.closest('[data-qzmore]')) { make(); window.scrollTo(0, 0); } });
    topics(); make();
  }

  // Every point of the Cambridge syllabus, in our own short words, with the lectures that teach it.
  const COVER = { igcse: ['Cambridge IGCSE Sociology 0495', 'syllabus for 2025, 2026 and 2027'], as: ['Cambridge International AS & A Level Sociology 9699, AS Level', 'syllabus for 2027 and 2028'], alevel: ['Cambridge International AS & A Level Sociology 9699, A Level', 'syllabus for 2027 and 2028'] };
  function vCoverage() {
    document.title = 'Syllabus coverage · Fresh Sociology';
    const stages = IDX.stages.filter(S => COVER[S.id]);
    view.innerHTML = `<div class="page">${crumbs([['#sociology', 'Sociology'], ['', 'Syllabus coverage']])}<header class="page-head"><h1>Syllabus coverage</h1><p>Every point of the Cambridge syllabuses, checked one by one against the lectures. The points are summarised in our own words: use your syllabus for the exact wording.</p></header>
      <div class="filterbar">${stages.map(S => `<a class="chip" href="#coverage" data-jump="cov-${S.id}" style="${hue(S)}">${S.label}</a>`).join('')}</div>
      ${stages.map(S => `<section class="cov panel" id="cov-${S.id}" style="${hue(S)}"><header><span class="kicker">${S.label}</span><h2>${esc(COVER[S.id][0])}</h2><p>${esc(COVER[S.id][1])}</p></header><div data-cov="${S.id}"><p class="def-wait">Loading…</p></div></section>`).join('')}</div>`;
    stages.forEach(S => fetch(`data/coverage-${S.id}.json?v=soc-14`).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(rows => {
      const box = $(`[data-cov="${S.id}"]`); if (!box || !here('coverage')) return;
      const n = rows.filter(r => (r.lectures || []).some(id => BY[id])).length;
      box.innerHTML = `<p class="cov-sum"><b>${n} of ${rows.length}</b> syllabus points covered</p><table class="cov-t"><thead><tr><th>Ref</th><th>Syllabus point (summarised)</th><th>Where it is taught</th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(r.ref)}</td><td>${esc(r.point)}</td><td>${(r.lectures || []).filter(id => BY[id]).map(id => `<a href="#${id}">${BY[id].code} ${esc(BY[id].title)}</a>`).join('<br>') || '<i>not yet</i>'}</td></tr>`).join('')}</tbody></table>`;
    }).catch(() => { const box = $(`[data-cov="${S.id}"]`); if (box) box.innerHTML = '<p class="def-wait">The coverage list for this stage is not available yet.</p>'; }));
  }

  /* The mock papers' code, styles and text load only when #mocks or a paper is opened (js/mock.js). */
  const MOCK_V = 'mock-2';
  let mockCode = null;
  const loadMock = () => mockCode || (mockCode = new Promise((ok, no) => {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'mock.css?v=' + MOCK_V;
    const css = new Promise(done => { l.onload = l.onerror = done; }), s = document.createElement('script'); s.src = 'js/mock.js?v=' + MOCK_V;
    s.onload = () => css.then(ok); s.onerror = () => { mockCode = null; l.remove(); s.remove(); no(new Error('mock.js')); }; document.head.append(l, s);
  }));
  function vMock(h) {
    document.title = 'Mock papers · Fresh Sociology';
    view.innerHTML = '<div class="page"><p class="def-wait">Opening the mock papers…</p></div>';
    loadMock().then(() => { if (here(h)) SocMock.open(h); }).catch(() => { if (here(h)) view.innerHTML = '<div class="page"><p class="def-wait">The mock papers did not load. Check your connection, then reload the page.</p></div>'; });
  }

  function vRecord() {
    document.title = 'Your record · Fresh Sociology';
    view.innerHTML = `<div class="page">${crumbs([['#sociology', 'Sociology'], ['', 'Your record']])}<header class="page-head"><h1>Your record</h1><p>What you have done on this device. Nothing leaves your browser.</p></header>
      <div class="rec-grid">${IDX.stages.map(S => { const d = stageDone(S); return `<a class="rec-card panel" href="#${S.hash}" style="${hue(S)}"><span class="kicker">${S.label}</span><b>${d} / ${S.all.length}</b><span>lectures done</span><div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div></a>`; }).join('')}
        <div class="rec-card panel" style="--hue:var(--coral)"><span class="kicker">Multiple choice</span><b>${stats.cr} / ${stats.c}</b><span>answered correctly${stats.c ? ` · ${pc(stats.cr, stats.c)}%` : ''}</span></div>
        <div class="rec-card panel" style="--hue:var(--teal)"><span class="kicker">Written answers</span><b>${stats.qm} / ${stats.qk}</b><span>marks across ${plural(stats.q, 'marked answer')}</span></div>
        <div class="rec-card panel" style="--hue:var(--violet)"><span class="kicker">Extended answers</span><b>${stats.e}</b><span>essays checked against a plan</span></div>
        ${Object.entries(store.get('soc.mocks', {})).filter(([, r]) => Array.isArray(r) && r[0]).map(([id, r]) => `<a class="rec-card panel" href="#mock/${id}" style="--hue:var(--igcse)"><span class="kicker">Mock · Paper ${id[1]} ${id[2].toUpperCase()}</span><b>${r[0].got} / ${r[0].out}</b><span>your last result</span></a>`).join('')}</div>
      <div class="hm-row" style="margin-top:22px"><button type="button" class="chip" data-act="reset-record">Clear my record on this device</button></div></div>`;
  }

  /* ---------- marking ---------- */
  function onQuiz(e) {
    const qEl = e.target.closest('.q[data-k]'); if (!qEl || !CUR) return false; const kind = qEl.dataset.k, i = +qEl.dataset.i, fb = $('.fb', qEl), rec = CUR.rec;
    const o = e.target.closest('[data-o]'), act = e.target.closest('[data-act]');
    const claim = 'practice:' + CUR.L.id + ':' + kind + ':' + i;
    if (kind === 'c' && o) {
      const q = rec.c[i], pick = +o.dataset.o, ok = pick === q.a; stats.c++; if (ok) stats.cr++; saveStats();
      if (ok) points(3, 'Correct quiz answer', claim);
      $$('.opts button', qEl).forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
      fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${inline(q.y)}`; Snd.tick(ok); return true;
    }
    if (kind === 'q' && act) {
      const q = rec.q[i], txt = $('textarea', qEl).value.trim(), model = `<p style="margin-top:8px"><b>Model answer.</b> ${inline(q.a)}</p>`;
      if (act.dataset.act === 'model' || !txt) { fb.hidden = false; fb.className = 'fb'; fb.innerHTML = `<b>Mark scheme${q.p.length > q.k ? `: any ${q.k} from` : ''}</b><ul class="pts">${q.p.map(p => `<li>${inline(p[0])}</li>`).join('')}</ul>${model}`; return true; }
      const r = Guide.mark(q, txt); stats.q++; stats.qm += r.score; stats.qk += q.k; saveStats();
      if (r.score > 0) points(10, 'Written practice marked', claim);
      fb.hidden = false; fb.className = 'fb ' + (r.score === q.k ? 'ok' : r.score ? '' : 'no'); fb.innerHTML = `<b>${r.score} out of ${q.k}.</b>${q.p.length > q.k ? ` Any ${q.k} of these points score.` : ''}<ul class="pts">${q.p.map((p, k) => `<li class="${r.hits[k] ? 'hit' : 'miss'}">${inline(p[0])}</li>`).join('')}</ul>${model}<p style="margin-top:6px;color:var(--ink-3);font-size:14px">Marked by looking for key ideas, so check your answer against the model as well.</p>`; Snd.tick(r.score === q.k); return true;
    }
    if (kind === 'e' && act) {
      const q = rec.e[i], txt = $('textarea', qEl).value.trim(), words = txt ? txt.split(/\s+/).length : 0, lv = LEVELS[q.k] || LEVELS[q.k >= 30 ? 35 : q.k >= 20 ? 26 : q.k > 10 ? 14 : 10];
      const planHtml = `<b>A plan that would reach the top level</b><ol class="plan">${q.p.map(p => `<li>${inline(p[0])}</li>`).join('')}</ol><p style="margin-top:10px"><b>A strong opening.</b> ${inline(q.a)}</p><div class="levels"><p style="font-size:13px;color:var(--ink-3)">A guide to the levels (our own guide, not an official mark scheme):</p>${lv.map(l => `<div><b>${l[0]}</b><span>${esc(l[1])}</span></div>`).join('')}</div>`;
      if (act.dataset.act === 'plan' || words < 60) { fb.hidden = false; fb.className = 'fb'; fb.innerHTML = (act.dataset.act === 'essay' && words < 60 ? `<p style="margin-bottom:8px"><b>Write a bit more first.</b> An answer for ${q.k} marks usually needs at least ${q.k >= 20 ? 600 : q.k > 10 ? 350 : 220} words. Here is the plan to help.</p>` : '') + planHtml; return true; }
      const cover = q.p.map(p => { const words = plain(p[0]).toLowerCase().match(/[a-z]{5,}/g) || []; const key = words.filter(w => !/^(their|there|which|about|would|could|should|these|those|where|while|other|after|before|being|because|reach|level|point|points|answer|question|define|explain|evaluate|conclusion)$/.test(w)); const t = Guide.norm(txt); return key.length ? key.filter(w => t.includes(' ' + w.slice(0, Math.max(5, w.length - 2)))).length / key.length >= 0.34 : false; });
      stats.e++; saveStats(); if (words >= 150) points(10, 'Essay practice checked', claim);
      fb.hidden = false; fb.className = 'fb'; fb.innerHTML = `<b>${words} words.</b> Here is how your essay lines up with a top-level plan. A tick means your essay seems to cover that point; check each one yourself.<ul class="pts">${q.p.map((p, k) => `<li class="${cover[k] ? 'hit' : 'miss'}">${inline(p[0])}</li>`).join('')}</ul><p style="margin-top:10px"><b>A strong opening.</b> ${inline(q.a)}</p><div class="levels"><p style="font-size:13px;color:var(--ink-3)">Now place your essay in a level (our own guide, not an official mark scheme):</p>${lv.map(l => `<div><b>${l[0]}</b><span>${esc(l[1])}</span></div>`).join('')}</div>`; Snd.tick(true); return true;
    }
    return false;
  }

  startEl.addEventListener('click', e => { const j = e.target.closest('[data-jump]'); if (!j) return; e.preventDefault(); const t = document.getElementById(j.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });

  /* ---------- clicks inside the view ---------- */
  /* What is typed under Check yourself is kept on this device (soc.draft), so a reload or a look at another page loses nothing. */
  const drafts = () => { const d = store.get('soc.draft', {}); return d && typeof d === 'object' ? d : {}; };
  const countWords = t => { const wc = $('.wc', t.closest('.q')); if (wc) wc.textContent = plural(t.value.trim() ? t.value.trim().split(/\s+/).length : 0, 'word'); };
  view.addEventListener('input', e => {
    const t = e.target.closest('.q textarea'); if (!t || !CUR) return; countWords(t);
    const d = drafts(); d[CUR.L.id] = { ...(d[CUR.L.id] || {}), [t.id]: t.value }; store.set('soc.draft', d);
  });
  view.addEventListener('click', e => {
    const sec = e.target.closest('[data-sec]');
    if (sec) { e.preventDefault(); const h = $('#sec-' + sec.dataset.sec); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const jump = e.target.closest('[data-jump]'); if (jump) { e.preventDefault(); const t = document.getElementById(jump.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (onQuiz(e)) return;
    const act = e.target.closest('[data-act]'); if (!act) { const dd = e.target.closest('.ms.is-test dd'); if (dd) dd.classList.add('is-open'); return; }
    if (act.dataset.act === 'retry') { e.preventDefault(); delete files[CUR ? CUR.L.stage.id : '']; route(); }
    if (act.dataset.act === 'reset-record') { if (confirm('Clear your ticks, scores and saved lecture answers for Sociology on this device? Mock papers are kept.')) { store.set('soc.draft', {}); done.clear(); store.set('soc.done', []); Object.assign(stats, { c: 0, cr: 0, q: 0, qm: 0, qk: 0, e: 0 }); saveStats(); vRecord(); } }
    if (act.dataset.act === 'test') { const ms = $('.ms', view), on = !ms.classList.contains('is-test'); ms.classList.toggle('is-test', on); $$('dd', ms).forEach(d => d.classList.remove('is-open')); act.textContent = on ? 'Show all answers' : 'Test yourself'; act.setAttribute('aria-pressed', on); act.classList.toggle('is-on', on); }
    if (act.dataset.act === 'done' && CUR) { const id = CUR.L.id; if (done.has(id)) done.delete(id); else done.add(id); store.set('soc.done', [...done]); const on = done.has(id); if (on) points(10, 'Lecture completed', 'lecture:' + id); act.textContent = on ? 'Done ✓ (undo)' : 'Mark as done'; act.classList.toggle('ghost', on); act.previousElementSibling.textContent = on ? 'You have finished this lecture.' : 'Read it, tried the questions, understood it?'; $$('.rail.side a').forEach(a => { if (a.getAttribute('href') === '#' + id) a.classList.toggle('is-done', on); }); Snd.tick(on); }
  });

  /* ---------- router ---------- */
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    Widgets.clear(); cleanups.forEach(f => { try { f(); } catch (e) { } }); cleanups = []; CUR = null; closeSearch(); document.title = 'Fresh Sociology';
    if (h === 'enter') { try { history.replaceState(null, '', '#start'); } catch (e) { } }
    if (!h || h === 'start' || h === 'enter' || h === 'home') return startShow();
    startHide(); let st = null;
    if (h === 'sociology') vSoc(); else if (h === 'about-us') vAbout(); else if (h === 'models' || h === 'simulations') vModels(); else if (h === 'films') vFilms(); else if (h === 'studies') vStudies(); else if (h === 'dictionary' || h === 'definitions') vDict(); else if (h === 'flashcards') vCards(); else if (h === 'quiz') vQuiz(); else if (h === 'record') vRecord(); else if (h === 'coverage') vCoverage(); else if (h === 'mocks' || h.startsWith('mock/')) { vMock(h); st = 'igcse'; }
    else if (STAGE[h]) { vStage(STAGE[h]); st = h; } else if (TOPIC[h]) { vTopic(TOPIC[h]); st = TOPIC[h].stage.hash; } else if (BY[h]) { vLecture(BY[h]); st = BY[h].stage.hash; } else vSoc();
    $$('#tabs a').forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + st));
    $$('.bar .tool[data-tool]').forEach(a => a.classList.toggle('is-on', a.dataset.tool === (h === 'simulations' ? 'models' : h.startsWith('mock/') ? 'mocks' : h)));
    window.scrollTo(0, 0);
  }

  /* ---------- search ---------- */
  const qIn = $('#q'), resEl = $('#results');
  function closeSearch() { resEl.hidden = true; resEl.innerHTML = ''; }
  const KIND = { 1: 'concept', 2: 'definition', 3: 'key study' };
  function search() {
    const toks = qIn.value.toLowerCase().split(/\s+/).filter(Boolean); if (!toks.length) return closeSearch();
    const out = SEARCH.filter(x => toks.every(t => x.hay.includes(t))).sort((a, b) => a.k - b.k || a.hay.indexOf(toks[0]) - b.hay.indexOf(toks[0])).slice(0, 12);
    resEl.hidden = false;
    resEl.innerHTML = out.length ? out.map((x, i) => `<a href="#${x.L.id}" class="${i ? '' : 'is-on'}" style="${hue(x.L.stage)}"><b>${x.L.stage.label} ${x.L.code}</b><span>${esc(plain(x.t))}${x.k ? `<em>${KIND[x.k]} in ${esc(x.L.title)}</em>` : ''}</span></a>`).join('') : '<div class="none">Nothing matches. Try a single word, such as “labelling” or “Marx”.</div>';
  }
  qIn.addEventListener('input', search); qIn.addEventListener('focus', search);
  qIn.addEventListener('keydown', e => { if (e.key === 'Escape') { qIn.value = ''; closeSearch(); qIn.blur(); } if (e.key === 'Enter') { const a = $('a', resEl); if (a) { location.hash = a.getAttribute('href'); qIn.value = ''; closeSearch(); qIn.blur(); } } });
  resEl.addEventListener('click', () => { qIn.value = ''; setTimeout(closeSearch, 0); });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) closeSearch(); });
  document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !bar.hidden) { e.preventDefault(); qIn.focus(); } });

  /* ---------- sound: off until asked for. A warm city hum and soft chimes. ---------- */
  const Snd = {
    on: false, ctx: null, master: null, nodes: [], timer: 0,
    toggle() { if (this.on) this.stop(); else this.start(); $$('.snd').forEach(b => b.setAttribute('aria-pressed', String(this.on))); },
    start() {
      try {
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const c = this.ctx = this.ctx || new AC(); if (c.resume) c.resume();
        const m = this.master = c.createGain(); m.gain.setValueAtTime(0, c.currentTime); m.gain.linearRampToValueAtTime(0.45, c.currentTime + 1.6); m.connect(c.destination);
        this.nodes = [146.83, 220, 277.18, 329.63].map((f, i) => { const o = c.createOscillator(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.value = 0.026; l.frequency.value = 0.04 + i * 0.021; lg.gain.value = 0.016; l.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(m); o.start(); l.start(); return [o, l]; });
        this.on = true;
        const chime = () => { if (!this.on) return; const t = c.currentTime, o = c.createOscillator(), g = c.createGain(), f = [440, 554.37, 659.25, 739.99, 880][Math.random() * 5 | 0]; o.type = 'sine'; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.035, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.2); o.connect(g); g.connect(m); o.start(t); o.stop(t + 1.3); this.timer = setTimeout(chime, 1400 + Math.random() * 3600); };
        chime();
      } catch (e) { this.on = false; }
    },
    stop() { this.on = false; clearTimeout(this.timer); try { const c = this.ctx, m = this.master, ns = this.nodes; m.gain.cancelScheduledValues(c.currentTime); m.gain.setValueAtTime(m.gain.value, c.currentTime); m.gain.linearRampToValueAtTime(0, c.currentTime + 0.4); setTimeout(() => { ns.forEach(p => p.forEach(o => { try { o.stop(); } catch (e) { } })); try { m.disconnect(); } catch (e) { } }, 500); } catch (e) { } },
    tick(good) { if (!this.on) return; try { const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(good === false ? 196 : good ? 784 : 587.33, t); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.05, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.18); } catch (e) { } },
  };
  document.addEventListener('click', e => { if (e.target.closest('.snd')) Snd.toggle(); });

  /* ---------- behind every page: a faint, drifting social network ---------- */
  function air() {
    const c = $('#air'), g = c.getContext('2d'), still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, M = []; let W = 0, H = 0, last = 0;
    const COLS = ['72,110,87', '232,135,90', '138,110,230'];
    function size() { const d = Math.min(window.devicePixelRatio || 1, 1.5); W = window.innerWidth; H = window.innerHeight; c.width = Math.round(W * d); c.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0); }
    size(); for (let i = 0; i < 46; i++) M.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * 12, vy: (Math.random() - .5) * 9, r: 2 + Math.random() * 2.5, c: COLS[i % 3] });
    function draw(dt) {
      g.clearRect(0, 0, W, H);
      for (const m of M) { m.x += m.vx * dt; m.y += m.vy * dt; if (m.x < -20) m.x = W + 20; if (m.x > W + 20) m.x = -20; if (m.y < -20) m.y = H + 20; if (m.y > H + 20) m.y = -20; }
      g.lineWidth = 1;
      for (let i = 0; i < M.length; i++) for (let j = i + 1; j < M.length; j++) { const a = M[i], b = M[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 170) { g.strokeStyle = `rgba(32,62,50,${(1 - d / 170) * 0.13})`; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); } }
      for (const m of M) { g.fillStyle = `rgba(${m.c},.32)`; g.beginPath(); g.arc(m.x, m.y, m.r, 0, 6.283); g.fill(); }
    }
    function frame(t) { requestAnimationFrame(frame); if (document.hidden || !startEl.hidden || t - last < 33) return; const dt = Math.min(.1, (t - last) / 1000); last = t; draw(dt); }
    window.addEventListener('resize', () => { size(); draw(0); }); draw(0); if (!still) requestAnimationFrame(frame);
  }

  window.SOC = { plain, inline, esc, store, done, ALL, BY, STAGE, stageData, blocks, crumbs, points, plural, here, ARROW, onLeave: f => cleanups.push(f), get IDX() { return IDX; } };

  /* ---------- boot ---------- */
  async function boot() {
    try { const r = await fetch('data/tree.json?v=soc-14'); if (!r.ok) throw new Error(r.status); IDX = await r.json(); }
    catch (e) { startEl.hidden = true; view.hidden = false; view.innerHTML = '<div class="page"><div class="panel" style="padding:26px"><h1 style="font-size:28px;margin-bottom:8px">The lecture list did not load</h1><p>Check your connection, then reload the page.</p></div></div>'; window.dispatchEvent(new Event('fresh-science-error')); return; }
    IDX.stages.forEach(S => { STAGE[S.hash] = S; S.all = []; S.topics.forEach(T => { T.stage = S; T.hash = `${S.hash}-t${T.n}`; TOPIC[T.hash] = T; T.lectures.forEach(L => { L.stage = S; L.topic = T; BY[L.id] = L; S.all.push(L); ALL.push(L); SEARCH.push({ L, t: L.title, k: 0, hay: `${L.code} ${L.title} ${S.label}`.toLowerCase() }); }); }); });
    $('#stagePick').innerHTML = IDX.stages.map(S => `<a href="#${S.hash}" style="${hue(S)}"><b>${S.label}</b><i>${S.years}</i><i>${plural(S.all.length, 'lecture')}</i></a>`).join('');
    $('#tabs').innerHTML = IDX.stages.map(S => `<a href="#${S.hash}" style="${hue(S)}">${S.label}</a>`).join('');
    air(); window.addEventListener('hashchange', route); route();
    window.dispatchEvent(new Event('fresh-science-ready'));
    setTimeout(() => IDX.stages.reduce((p, S) => p.then(() => stageData(S)).catch(() => { }), Promise.resolve()), 1800);
  }
  boot();
})();

/* Fresh Mathematics: your record. Everything is read from this browser: finished lectures, practice by day and by skill,
   mistakes waiting, and the Level Test result. Route: #record. */
(function () {
  'use strict';
  const GC = () => window.GC, esc = s => GC().esc(s);
  function page(view) {
    document.title = 'Your record · Fresh Mathematics';
    const g = GC(), IDX = g.IDX, P = window.Practice, store = g.store, D = store.get('mq.days', {}), last = g.BY[store.get('mq.last', '')];
    const days = []; for (let i = 13; i >= 0; i--) { const d = new Date(Date.now() - i * 864e5), k = d.toISOString().slice(0, 10); days.push({ k, d, v: D[k] || [0, 0] }); }
    const max = Math.max(5, ...days.map(x => x.v[1])), tot = days.reduce((a, x) => [a[0] + x.v[0], a[1] + x.v[1]], [0, 0]);
    let streak = 0; for (let i = days.length - 1; i >= 0; i--) { if (days[i].v[1]) streak++; else if (i < days.length - 1) break; }
    const sk = P ? P.all().map(k => ({ k, s: P.stat(k.id) })).filter(x => x.s[1] >= 3) : [];
    const weak = sk.slice().sort((a, b) => a.s[0] / a.s[1] - b.s[0] / b.s[1]).filter(x => x.s[0] / x.s[1] < 0.75).slice(0, 6), strong = sk.filter(x => P.mastery(x.k.id) >= 1).slice(0, 8);
    const lt = window.LevelTest && LevelTest.summary ? LevelTest.summary() : null;
    const row = x => `<li><a href="#practice-${x.k.id}"><span>${esc(x.k.title)}</span><i>${x.s[0]}/${x.s[1]}</i></a></li>`;
    view.innerHTML = `<div class="page">${g.crumbs([['#maths', 'Mathematics'], ['', 'Your record']])}
      <header class="page-head"><p class="kicker">Tracker</p><h1>Your record</h1><p>What you have read and practised, kept in this browser only. Nothing is sent anywhere.</p></header>
      ${last ? `<div class="resume panel" style="${g.hue(last.stage)}"><div><span class="kicker">Carry on where you stopped</span><b>${last.stage.label} ${last.code} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lecture ${g.ARROW}</a></div>` : ''}
      <div class="facts" style="margin:0 0 16px"><div class="fact panel"><b>${g.done.size}</b><span>lectures finished, of ${g.ALL.length}</span></div><div class="fact panel"><b>${tot[0]}</b><span>practice questions right in 14 days</span></div><div class="fact panel"><b>${streak}</b><span>day${streak === 1 ? '' : 's'} in a row with practice</span></div><div class="fact panel"><b>${P ? P.all().filter(k => P.mastery(k.id) >= 1).length : 0}</b><span>skills mastered, of ${P ? P.count : 0}</span></div></div>
      <div class="rc-grid">
        <section class="rc-card panel"><h2>Lectures</h2>${IDX.stages.map(S => { const d = S.all.filter(l => g.done.has(l.id)).length; return `<a href="#${S.hash}" style="${g.hue(S)};display:grid;gap:5px;color:var(--ink)"><span style="display:flex;justify-content:space-between"><b style="font-weight:500">${S.label}</b><span>${d} of ${S.all.length}</span></span><div class="meter"><i style="--v:${S.all.length ? Math.round(d / S.all.length * 100) : 0}%"></i></div></a>`; }).join('')}</section>
        <section class="rc-card panel"><h2>Practice, last 14 days</h2><div class="rc-days" role="img" aria-label="Practice questions tried each day">${days.map(x => `<div title="${x.k}: ${x.v[0]} right of ${x.v[1]}"><i style="height:${Math.round(x.v[1] / max * 100)}%;opacity:${x.v[1] ? 1 : .15}"></i><small>${x.d.getDate()}</small></div>`).join('')}</div><p style="margin:0;font-size:14.5px;color:var(--ink-2)">${tot[1] ? `${tot[0]} right of ${tot[1]} tried.` : 'No practice yet. One Daily 10 takes about ten minutes.'}</p><div class="hm-row"><a class="chip" href="#practice-daily">Daily 10</a><a class="chip" href="#practice">All practice</a></div></section>
        <section class="rc-card panel"><h2>Fix these next</h2>${weak.length ? `<ul class="rc-list">${weak.map(row).join('')}</ul>` : '<p style="margin:0;color:var(--ink-2)">Skills you get wrong more than a quarter of the time will be listed here, once you have tried them at least 3 times.</p>'}${P && P.misses.length ? `<div class="hm-row"><a class="btn small" href="#practice-mistakes">Redo ${P.misses.length} mistake${P.misses.length === 1 ? '' : 's'} ${g.ARROW}</a></div>` : ''}</section>
        <section class="rc-card panel"><h2>Mastered</h2>${strong.length ? `<ul class="rc-list">${strong.map(row).join('')}</ul>` : '<p style="margin:0;color:var(--ink-2)">A skill is mastered when you get 5 right in a row. They will be listed here.</p>'}</section>
        <section class="rc-card panel"><h2>Level Test</h2>${lt ? `<p style="margin:0">Your result: <b>${esc(lt.name)}</b>, ${lt.right} of ${lt.total} correct.</p><div class="hm-row"><a class="chip" href="#level-test">See the result</a></div>` : '<p style="margin:0;color:var(--ink-2)">40 questions from IGCSE Core to A Level. It tells you where to start and what to fix first.</p><div class="hm-row"><a class="btn small" href="#level-test">Take the Level Test ' + g.ARROW + '</a></div>'}</section>
        <section class="rc-card panel"><h2>Start again</h2><p style="margin:0;color:var(--ink-2)">Clears the ticks, practice scores, mistakes and Level Test result saved in this browser.</p><div class="hm-row"><button type="button" class="chip" data-rc="clear">Clear my record</button></div></section>
      </div></div>`;
    view.onclick = e => { const b = e.target.closest('[data-rc]'); if (!b) return; if (b.dataset.sure) { try { Object.keys(localStorage).filter(k => k.startsWith('mq.')).forEach(k => localStorage.removeItem(k)); } catch (er) { } location.reload(); } else { b.dataset.sure = '1'; b.textContent = 'Press again to clear everything'; } };
  }
  window.Record = { page };
})();

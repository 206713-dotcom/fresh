// Elements: the video as pages to read, for a student who cannot listen (or would rather read).
// The same lesson as the video: each page is a part of a scene (a new page where the board is cleared), its board
// drawn complete and still by the video's own stage, and under it what the narration says, with the maths written
// out where the video has it. A "Your turn" question opens its card and a worked example stops before its working,
// with "Show the working" to go on; after a formula taken apart, its simulation (js/el-prove.js) is on the page.
//
// mountReader(host, {video, picture, page, onPage(i, n), onAsk(box, ask) → {stop()}|null, onDone()})
//   → {destroy(), go(i), pages}
import {compileVideo, createStage} from './video/engine.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
/* sentences that only make sense while watching */
const WATCHING = /under the video|press continue|press play|pause the (lecture|video)|watch how it works/i;

export function mountReader(host, opts) {
  const video = opts.video, T = compileVideo(video, null);
  const beatOf = tb => ((video.scenes[tb.scene] || {}).beats || [])[tb.idx] || {};
  const askOf = b => { const q = (b.do || []).find(x => x && x.ask); return q ? q.ask : b.prove ? {prove: b.prove} : b.mc ? {mc: b.mc} : null; };
  /* the pages: a scene, split where the board is cleared */
  const pages = [];
  T.scenes.forEach((S, k) => {
    T.beats.filter(tb => tb.scene === k).forEach((tb, i) => {
      const b = beatOf(tb), clears = (b.do || []).some(a => a && a.clear);
      if (i === 0 || clears) pages.push({k, chapter: S.chapter, beats: []});
      pages[pages.length - 1].beats.push(tb);
    });
  });
  const stopsOf = pg => pg.beats.map((tb, i) => (askOf(beatOf(tb)) || tb.tryAt != null ? i : -1)).filter(i => i >= 0);

  host.innerHTML = `<div class="vx-read">
    <div class="vx-read-bar">
      <label class="vx-read-ch"><span class="sr">Part</span><select></select></label>
      <span class="vx-read-n" aria-live="polite"></span>
    </div>
    <div class="vx-read-stage"></div>
    <div class="vx-read-txt"></div>
    <div class="vx-read-ask"></div>
    <p class="vx-read-more"><button type="button" class="pill quiet">Show the working</button></p>
    <div class="vx-read-nav"><button type="button" class="pill quiet vx-read-prev">‹ Back</button><button type="button" class="pill vx-read-next">Next ›</button></div>
  </div>`;
  const $ = s => host.querySelector(s);
  const stageBox = $('.vx-read-stage'), txt = $('.vx-read-txt'), askBox = $('.vx-read-ask'), more = $('.vx-read-more'), sel = $('select');
  const stage = createStage(stageBox, video, T, {reduceMotion: true, picture: opts.picture || null});
  /* the chapters, for jumping */
  const chs = [];
  pages.forEach((p, i) => { if (!chs.length || chs[chs.length - 1].title !== p.chapter) chs.push({title: p.chapter, i}); });
  sel.innerHTML = chs.map((c, n) => `<option value="${c.i}">${n + 1}. ${esc(c.title)}</option>`).join('');

  let cur = -1, shown = 0, past = false, ask = null;
  const text = tb => { const b = beatOf(tb); return b.t ? (opts.tex ? opts.tex(b.t) : esc(b.t)) : esc(tb.say); };
  /* a stop: a question, or a worked example's pause to try. "Show the working" goes on to the next stop */
  const isStop = (pg, i) => stopsOf(pg).includes(i);
  function paint() {
    const pg = pages[cur], last = pg.beats[shown], end = pg.beats.length - 1;
    const trying = last.tryAt != null && !past;
    /* a worked example's try: the board as it stands when the student is asked to try */
    stage.render(trying ? last.tryAt + 0.05 : Math.min(T.scenes[pg.k].e - 1e-3, last.s + last.d - 0.02));
    txt.innerHTML = pg.beats.slice(0, shown + 1).filter(tb => tb.say && !WATCHING.test(tb.say)).map(tb => `<p>${text(tb)}</p>`).join('');
    if (ask && ask.stop) ask.stop();
    ask = null; askBox.innerHTML = '';
    const a = askOf(beatOf(last));
    if (a && opts.onAsk) { askBox.innerHTML = '<div></div>'; ask = opts.onAsk(askBox.firstChild, a); }
    more.hidden = !(isStop(pg, shown) && (shown < end || trying));
    $('.vx-read-n').textContent = `Page ${cur + 1} of ${pages.length}`;
    let c = 0; chs.forEach((x, n) => { if (x.i <= cur) c = n; }); sel.value = String(chs[c].i);
    $('.vx-read-prev').disabled = cur === 0;
    $('.vx-read-next').textContent = cur === pages.length - 1 ? 'Finish' : 'Next ›';
  }
  /* how much of a page shows: up to its first stop, then on to the next with each "Show the working" */
  const firstShown = pg => { const st = stopsOf(pg); return st.length ? st[0] : pg.beats.length - 1; };
  function go(i, top = true) {
    i = Math.max(0, Math.min(pages.length - 1, i));
    cur = i; shown = firstShown(pages[i]); past = false;
    paint();
    if (opts.onPage) opts.onPage(cur, pages.length);
    if (top) host.scrollIntoView({block: 'start', behavior: 'auto'});
  }
  more.querySelector('button').onclick = () => {
    const pg = pages[cur], end = pg.beats.length - 1;
    if (shown < end) { const next = stopsOf(pg).find(x => x > shown); shown = next != null ? next : end; past = false; paint(); }
    else if (cur < pages.length - 1) go(cur + 1, false);   // the working is on the next page
    else { past = true; paint(); }
  };
  $('.vx-read-prev').onclick = () => go(cur - 1);
  $('.vx-read-next').onclick = () => { if (cur === pages.length - 1) { if (opts.onDone) opts.onDone(); return; } go(cur + 1); };
  sel.onchange = () => go(+sel.value);
  stage.settled().then(() => { if (cur >= 0) paint(); });
  go(Number.isFinite(opts.page) ? opts.page : 0, false);
  return {pages, go, destroy() { if (ask && ask.stop) ask.stop(); stage.destroy(); host.innerHTML = ''; }};
}

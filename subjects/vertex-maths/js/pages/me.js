// Me: course, XP level, streak, badges, stats, settings and data (backup, restore, v1 import, reset).
import {h, icon, clear, segmented, toast, confirmDialog, downloadText, fmtDate, plural, ring} from '../ui.js';
import {COURSES, courseLabel} from '../catalog.js';
import {BADGES, VIDEO_DONE, SETTING_OPTIONS} from '../store.js';
import {buffs, buffText, totalCopies} from '../gear.js';
import {avatarNode} from '../avatar.js';

function toggle({label, desc, checked, onChange, id}) {
  const sw = h('button', {type: 'button', role: 'switch', class: 'switch', id, 'aria-checked': String(!!checked), 'aria-labelledby': id + '-l', 'aria-describedby': desc ? id + '-d' : null}, h('span', {class: 'switch-knob'}));
  sw.addEventListener('click', () => {
    const on = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', String(on));
    onChange(on);
  });
  return h('div', {class: 'set-row'}, h('div', {class: 'set-text'}, h('span', {class: 'set-label', id: id + '-l'}, label), desc ? h('span', {class: 'set-desc muted small', id: id + '-d'}, desc) : null), sw);
}

function setRow(label, desc, control, id) {
  return h('div', {class: 'set-row'}, h('div', {class: 'set-text'}, h('span', {class: 'set-label', id}, label), desc ? h('span', {class: 'set-desc muted small'}, desc) : null), control);
}

import {history as mockHistory, dailyStatus, paperById} from '../mock.js';
import {PROBLEMS} from '../../data/problems.js';
import * as cp from '../contest-progress.js';

export async function render(view, ctx) {
  const {store} = ctx;
  ctx.setTitle('Me');
  const root = h('div', {class: 'me'});
  view.append(h('header', {class: 'page-head'}, h('div', null, h('h1', null, 'Me'), h('p', {class: 'lead'}, 'Your progress, badges and settings. Everything is saved in this browser.'))), root);

  function draw() {
    const s = store.get();
    const lv = store.levelInfo();
    const st = store.streak();
    const course = COURSES[s.courseId];
    const recs = Object.values(s.topics);
    const stats = [
      {icon: 'film', n: recs.filter(r => (r.video?.pct ?? 0) >= VIDEO_DONE).length, label: 'videos watched'},
      {icon: 'star', n: recs.filter(r => r.mastered).length, label: 'topics mastered'},
      {icon: 'target', n: recs.reduce((a, r) => a + (r.n || 0), 0), label: 'questions answered'},
      {icon: 'clipboard', n: Object.values(s.tests).reduce((a, l) => a + l.length, 0), label: 'tests taken'}
    ];
    clear(root);

    if (!s.storageOk) {
      root.append(h('div', {class: 'notice notice-warn', role: 'status'}, icon('alert', 20), h('div', null, h('strong', null, 'Progress can’t be saved in this browser.'),
        h('p', null, 'Your browser is blocking site storage (private mode or strict settings). You can still practise, but progress is lost when you close the tab. Download a backup to keep it.'))));
    }

    // profile
    root.append(h('section', {class: 'me-top'},
      h('div', {class: 'card card-pad me-level'},
        ring(lv.pct, {size: 92, stroke: 9, label: `Level ${lv.level}, ${Math.round(lv.pct * 100)}% to the next level`, text: String(lv.level)}),
        h('div', null, h('p', {class: 'eyebrow'}, 'Level'), h('h2', null, `Level ${lv.level}`),
          h('p', {class: 'muted tnum'}, `${lv.xp} XP · ${lv.next - lv.xp} XP to level ${lv.level + 1}`),
          h('span', {class: 'meter', role: 'progressbar', 'aria-label': 'Progress to the next level', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(lv.pct * 100))}, h('span', {class: 'meter-fill', style: `width:${(lv.pct * 100).toFixed(1)}%`})))),
      h('div', {class: 'card card-pad me-streak'},
        h('span', {class: `flame flame-lg${st.days ? ' is-lit' : ''}`}, icon('flame', 40)),
        h('div', null, h('p', {class: 'eyebrow'}, 'Streak'), h('h2', {class: 'tnum'}, st.days ? plural(st.days, 'day') : 'No streak yet'), h('p', {class: 'muted small tnum'}, `Today: ${st.todayXp} / ${st.goal} XP`))),
      h('div', {class: 'card card-pad me-course'},
        h('p', {class: 'eyebrow'}, 'Level'), h('h2', null, course ? courseLabel(course) : 'No level chosen'),
        h('button', {type: 'button', class: 'btn btn-secondary btn-sm', on: {click: () => ctx.openCourse()}}, course ? 'Change level' : 'Choose a level'))));

    // the last 14 days of XP
    const today = new Date();
    const days14 = Array.from({length: 14}, (_, i) => { const d = new Date(today); d.setDate(d.getDate() - 13 + i); return d; });
    const key = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const vals = days14.map(d => s.days?.[key(d)] || 0);
    const top = Math.max(st.goal, ...vals);
    root.append(h('section', {class: 'section', 'aria-labelledby': 'act-h'},
      h('div', {class: 'section-head'}, h('h2', {id: 'act-h'}, 'Last 14 days'), h('span', {class: 'muted small tnum'}, `${vals.reduce((a, v) => a + v, 0)} XP · goal ${st.goal} a day`)),
      h('div', {class: 'card card-pad me-act'},
        h('ol', {class: 'me-bars', 'aria-label': 'XP earned each day for the last 14 days'}, days14.map((d, i) => h('li', {title: `${d.toLocaleDateString('en-GB', {weekday: 'short', day: 'numeric', month: 'short'})}: ${vals[i]} XP`},
          h('span', {class: `me-bar${vals[i] >= st.goal ? ' is-goal' : ''}`, style: `height:${Math.max(vals[i] ? 6 : 2, Math.round(vals[i] / top * 100))}%`}),
          h('span', {class: 'me-day muted'}, d.toLocaleDateString('en-GB', {weekday: 'narrow'})),
          h('span', {class: 'sr-only'}, `${d.toLocaleDateString('en-GB', {weekday: 'long'})}: ${vals[i]} XP`)))),
        h('span', {class: 'me-goal', style: `bottom:${Math.round(st.goal / top * 100)}%`, 'aria-hidden': 'true'}))));

    // competition practice: contest problems, simulator papers, Daily five
    const mocks = mockHistory();
    const daily = dailyStatus();
    const solved = PROBLEMS.filter(p => cp.statusOf(p.id)).length;
    const bestBy = {};
    let times = {};
    try { times = JSON.parse(localStorage.getItem('vertex.v2.times') || '{}') || {}; } catch { /* ignore */ }
    const byId = new Map(PROBLEMS.map(p => [p.id, p]));
    const fastest = Object.entries(times).filter(([id, ms]) => byId.has(id) && ms > 0).map(([id, ms]) => [byId.get(id), ms]).sort((a, b) => a[1] - b[1]).slice(0, 5);
    for (const m of mocks) { const k = m.paperId; const v = m.score / m.max; if (!(bestBy[k] >= v)) bestBy[k] = v; }
    root.append(h('section', {class: 'section', 'aria-labelledby': 'comp-me-h'},
      h('div', {class: 'section-head'}, h('h2', {id: 'comp-me-h'}, 'Competition practice'), h('a', {class: 'section-link', href: '#/mock'}, 'Contest simulator', icon('chevron', 16))),
      h('div', {class: 'me-stats'},
        h('div', {class: 'card card-pad me-stat'}, icon('medal', 22), h('strong', {class: 'tnum'}, `${solved} / ${PROBLEMS.length}`), h('span', {class: 'muted small'}, 'contest problems done')),
        h('div', {class: 'card card-pad me-stat'}, icon('clock', 22), h('strong', {class: 'tnum'}, String(mocks.length)), h('span', {class: 'muted small'}, 'mock papers sat')),
        h('div', {class: 'card card-pad me-stat'}, icon('flame', 22), h('strong', {class: 'tnum'}, plural(daily.streak, 'day')), h('span', {class: 'muted small'}, 'Daily five streak'))),
      Object.keys(bestBy).length ? h('ul', {class: 'card card-pad ct-next me-best'}, Object.entries(bestBy).map(([id, v]) => h('li', null,
        h('a', {href: '#/mock'}, h('span', null, paperById(id)?.name ?? id), h('span', {class: 'muted small tnum'}, `best ${Math.round(v * 100)}%`))))) : null,
      fastest.length ? h('div', null, h('h3', {class: 'me-sub'}, 'Fastest timed solves'),
        h('ul', {class: 'card card-pad ct-next me-best'}, fastest.map(([p, ms]) => h('li', null,
          h('a', {href: `#/problem/${p.id}`}, h('span', null, p.title), h('span', {class: 'muted small tnum'}, `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`)))))) : null));

    // avatar and gear
    const worn = buffs(s.gear).filter(b => b.item);
    root.append(h('section', {class: 'section', 'aria-labelledby': 'gear-me-h'},
      h('div', {class: 'section-head'}, h('h2', {id: 'gear-me-h'}, 'Avatar and gear'), h('a', {class: 'section-link', href: '#/gear'}, 'Open Gear', icon('chevron', 16))),
      h('div', {class: 'card me-gear'},
        h('a', {class: 'me-gear-stage', href: '#/gear', 'aria-label': 'Change your gear'}, avatarNode(s.gear, {id: 'me-av', cls: 'is-idle'})),
        h('div', {class: 'me-gear-body'},
          h('p', {class: 'eyebrow'}, `${worn.length} of 6 slots equipped · ${plural(totalCopies(s.gear), 'item')} collected`),
          h('h3', null, worn.length ? 'Your boosts' : 'No gear yet'),
          worn.length
            ? h('ul', {class: 'me-boosts'}, worn.map(b => h('li', {class: `chip r-chip r-${b.item.rarity}`}, h('span', {class: 'r-dot', 'aria-hidden': 'true'}), `${b.item.name}: ${buffText(b.item)}`)))
            : h('p', {class: 'muted'}, 'Spend GIS Points on crates of gear in the Gear shop. Equipped gear dresses your avatar and boosts the points and XP you earn.')))));

    root.append(h('section', {class: 'section', 'aria-labelledby': 'stats-h'}, h('div', {class: 'section-head'}, h('h2', {id: 'stats-h'}, 'Stats')),
      h('ul', {class: 'stats'}, stats.map(x => h('li', {class: 'card stat'}, h('span', {class: 'stat-icon'}, icon(x.icon, 20)), h('strong', {class: 'tnum'}, String(x.n)), h('span', {class: 'muted small'}, x.label))))));

    // badges
    const earned = BADGES.filter(b => s.badges[b.id]).length;
    root.append(h('section', {class: 'section', 'aria-labelledby': 'badges-h'},
      h('div', {class: 'section-head'}, h('h2', {id: 'badges-h'}, 'Badges'), h('span', {class: 'muted small tnum'}, `${earned} of ${BADGES.length} earned`)),
      h('ul', {class: 'badges'}, BADGES.map(b => {
        const at = s.badges[b.id];
        return h('li', {class: `badge-card${at ? ' is-earned' : ''}`},
          h('span', {class: 'badge-medal'}, icon(at ? b.icon : 'lock', 22)),
          h('strong', null, b.name), h('span', {class: 'muted small'}, b.description),
          h('span', {class: 'badge-when small'}, at ? `Earned ${fmtDate(at)}` : 'Locked'));
      }))));

    // settings
    const set = s.settings;
    const theme = segmented({label: 'Screen', value: set.theme === 'light' ? 'light' : 'dark', small: true, options: [{value: 'dark', label: 'Black', icon: 'moon'}, {value: 'light', label: 'White', icon: 'sun'}], onChange: v => store.setSetting('theme', v)});
    const capSize = segmented({label: 'Caption size', value: set.captionSize, small: true, options: [{value: 's', label: 'Small'}, {value: 'm', label: 'Medium'}, {value: 'l', label: 'Large'}], onChange: v => store.setSetting('captionSize', v)});
    const speed = h('select', {class: 'input select select-sm', 'aria-labelledby': 'set-speed'}, SETTING_OPTIONS.speed.map(v => h('option', {value: String(v)}, `${v}×`)));
    speed.value = String(set.speed);
    speed.addEventListener('change', () => store.setSetting('speed', Number(speed.value)));
    root.append(h('section', {class: 'section', 'aria-labelledby': 'set-h'}, h('div', {class: 'section-head'}, h('h2', {id: 'set-h'}, 'Settings')),
      h('div', {class: 'card settings'},
        setRow('Screen', 'Black or white. The sun and moon button in the bar does the same.', theme, 'set-theme'),
        toggle({id: 'set-cc', label: 'Captions', desc: 'Show captions under videos.', checked: set.captions, onChange: v => store.setSetting('captions', v)}),
        setRow('Caption size', null, capSize, 'set-capsize'),
        setRow('Default speed', 'Videos start at this speed.', speed, 'set-speed'),
        toggle({id: 'set-try', label: 'Pause at try-it moments', desc: 'Videos stop so you can try the question yourself.', checked: set.pauseAtTry, onChange: v => store.setSetting('pauseAtTry', v)}),
        toggle({id: 'set-motion', label: 'Reduce motion', desc: 'Turn off animations and celebrations.', checked: set.reduceMotion, onChange: v => store.setSetting('reduceMotion', v)}))));

    // data
    const file = h('input', {type: 'file', accept: 'application/json,.json', class: 'sr-only', id: 'restore-file', tabindex: '-1', 'aria-label': 'Choose a Vertex Maths backup file to restore'});
    const msg = h('p', {class: 'data-msg small', role: 'status'});
    file.addEventListener('change', async () => {
      const f = file.files?.[0];
      file.value = '';
      if (!f) return;
      if (f.size > 2 * 1024 * 1024) { msg.className = 'data-msg small is-error'; msg.textContent = 'That file is larger than 2 MB, so it is not a Vertex Maths backup.'; return; }
      const r = store.restore(await f.text());
      if (r.ok && !store.get().storageOk) { toast('Restored for now, but not saved', {tone: 'warn', detail: 'This browser is not letting Vertex Maths save, so the restored progress will be lost when you close the page.', timeout: 8000}); draw(); }
      else if (r.ok) { toast(r.version === 1 ? `Imported ${plural(r.imported || 0, 'topic')} from a v1 backup` : 'Progress restored', {tone: 'good'}); draw(); }
      else { msg.className = 'data-msg small is-error'; msg.textContent = r.error; }
    });
    const imported = s.importedV1;
    root.append(h('section', {class: 'section', 'aria-labelledby': 'data-h'}, h('div', {class: 'section-head'}, h('h2', {id: 'data-h'}, 'Your data')),
      h('div', {class: 'card settings'},
        setRow('Download a backup', 'Save your progress as a file to keep it safe or move it to another browser: topics, tests, contest problems, proof notes, simulator papers and drill scores.',
          h('button', {type: 'button', class: 'btn btn-secondary btn-sm', on: {click: () => { downloadText('Vertex-Maths-progress.json', store.backup()); toast('Backup downloaded', {tone: 'good'}); }}}, icon('download', 16), 'Download'), 'd-backup'),
        setRow('Download a progress report', 'A spreadsheet (CSV) of your topics and level tests, in the same format as other Fresh subjects. Share it with a teacher if you like.',
          h('button', {type: 'button', class: 'btn btn-secondary btn-sm', on: {click: async () => {
            const {downloadProgress} = await import('../progress-export.js');
            const n = await downloadProgress(store.get());
            toast(n ? `Progress report downloaded (${plural(n, 'row')})` : 'Nothing to report yet: practise a topic first', {tone: n ? 'good' : undefined});
          }}}, icon('download', 16), 'Download CSV'), 'd-csv'),
        setRow('Restore from a file', 'Load a Vertex Maths backup. It replaces your current topic progress.',
          h('span', null, file, h('button', {type: 'button', class: 'btn btn-secondary btn-sm', on: {click: () => file.click()}}, icon('upload', 16), 'Choose file')), 'd-restore'),
        setRow('Reset progress', 'Delete all progress on this browser. Your settings and gear are kept.',
          h('button', {type: 'button', class: 'btn btn-danger-outline btn-sm', on: {click: async () => {
            if (await confirmDialog({title: 'Reset all progress?', text: 'This deletes your mastery, test results, badges and XP on this browser (your gear and settings stay). It cannot be undone — download a backup first if you might want it.', confirm: 'Reset progress', danger: true})) {
              store.reset(); toast('Progress reset'); draw();
            }
          }}}, icon('trash', 16), 'Reset'), 'd-reset'),
        msg)));
  }
  draw();
  const unsub = store.subscribe(() => { if (!root.contains(document.activeElement) || document.activeElement === document.body) draw(); });
  ctx.onCleanup(unsub);
  return null;
}

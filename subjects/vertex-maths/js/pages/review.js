// Review: today's due topics as a mixed quiz (one fresh level-2 question each) and the mistakes
// notebook (questions answered wrong, retried 1 / 3 / 7 days later; three right in a row clears one).
import {h, icon, clear, relDay, plural, showRewards, confirmDialog, toast} from '../ui.js';
import {plainText} from '../tex.js';
import {topicMeta} from '../catalog.js';
import {nextDueAt} from '../review.js';
import {loadTopic, instantiate, questionPool, freshSeed, topicInfo} from '../topics.js';
import {mountSingle, practiceRecord} from '../components/practice.js';
import {dueNow} from '../components/progress.js';
import {href} from '../router.js';

const titleOf = (id, metas) => metas?.get(id)?.title ?? topicMeta(id)?.title ?? id;

/** Rebuild a mistakes-notebook question from its saved {kind, id, seed}. */
function buildMistake(topic, m) {
  const ref = m.q && typeof m.q === 'object' ? m.q : {kind: 'static', id: String(m.q)};
  return instantiate(topic, ref.kind === 'gen' ? 'gen' : 'static', ref.id, ref.seed ?? 0);
}

/** A fresh level-2 question for a topic (generator preferred). */
function reviewQuestion(topic) {
  const pool = questionPool(topic);
  if (!pool.length) return null;
  const levels = [...new Set(pool.map(p => p.level))];
  const lv = levels.includes(2) ? 2 : levels.sort((a, b) => Math.abs(a - 2) - Math.abs(b - 2))[0];
  const at = pool.filter(p => p.level === lv);
  const gens = at.filter(p => p.kind === 'gen');
  const order = [...gens.sort(() => Math.random() - 0.5), ...at.filter(p => p.kind === 'static').sort(() => Math.random() - 0.5)];
  for (const src of order) { try { return src.make(src.kind === 'gen' ? freshSeed() : 0); } catch { /* try next */ } }
  return null;
}

import {PROBLEMS} from '../../data/problems.js';
import * as cp from '../contest-progress.js';

export async function render(view, ctx) {
  const {store} = ctx;
  ctx.setTitle('Review');
  const metas = new Map();
  let runner = null;

  const head = h('header', {class: 'page-head'}, h('div', null,
    h('h1', null, 'Review'),
    h('p', {class: 'lead'}, 'A few minutes here keeps what you have learned. Topics come back just before you would forget them.')));
  const body = h('div', {class: 'review-body'});
  view.append(head, body, contestRetry() || '');

  async function resolveMetas(ids) {
    for (const id of ids) if (!metas.has(id)) { const m = topicMeta(id) || await topicInfo(id); if (m) metas.set(id, m); }
  }

  /** Focus a heading that has just replaced the control that held focus, so it is announced. */
  const focusHead = el => { if (!el) return; el.tabIndex = -1; el.focus({preventScroll: true}); };

  async function overview({focus = false} = {}) {
    if (runner) { runner.destroy?.(); runner = null; }
    const s = store.get();
    const due = dueNow(s);
    const allMistakes = Object.values(s.mistakes || {}).sort((a, b) => a.due - b.due);
    await resolveMetas([...due.topics, ...allMistakes.map(m => m.topic)]);
    const prompts = new Map();
    for (const m of allMistakes.slice(0, 60)) {
      try { prompts.set(m.key, plainText(buildMistake(await loadTopic(m.topic), m).prompt)); } catch { /* stub or missing question */ }
    }
    if (!ctx.isCurrent()) return;
    clear(body);
    const dueTopics = due.topics.filter(id => metas.get(id) && !metas.get(id).stub);
    const total = dueTopics.length + due.mistakes.length;

    const startCard = h('section', {class: 'card card-pad review-start', 'aria-labelledby': 'rs-h'});
    if (total) {
      startCard.append(
        h('div', {class: 'rs-top'}, h('span', {class: 'rs-icon'}, icon('refresh', 26)),
          h('div', null, h('h2', {id: 'rs-h'}, `${plural(total, 'item')} due today`),
            h('p', {class: 'muted'}, [dueTopics.length ? plural(dueTopics.length, 'topic review') : null, due.mistakes.length ? plural(due.mistakes.length, 'mistake') + ' to retry' : null].filter(Boolean).join(' · ')))),
        h('div', {class: 'btn-row'},
          dueTopics.length ? h('button', {type: 'button', class: 'btn btn-primary', 'data-action': 'start-review', on: {click: () => runTopics(dueTopics)}}, icon('play', 18), `Review ${plural(dueTopics.length, 'topic')}`) : null,
          due.mistakes.length ? h('button', {type: 'button', class: `btn ${dueTopics.length ? 'btn-secondary' : 'btn-primary'}`, on: {click: () => runMistakes(due.mistakes)}}, icon('edit', 18), `Retry ${plural(due.mistakes.length, 'mistake')}`) : null));
      if (dueTopics.length) startCard.append(h('ul', {class: 'chip-list'}, dueTopics.map(id => h('li', null, h('span', {class: 'chip chip-sm chip-outline'}, titleOf(id, metas))))));
    } else {
      const next = [nextDueAt(s.review), ...allMistakes.map(m => m.due)].filter(Number.isFinite).sort((a, b) => a - b)[0];
      startCard.append(...[h('div', {class: 'rs-top'}, h('span', {class: 'rs-icon is-done'}, icon('check', 26)),
        h('div', null, h('h2', {id: 'rs-h'}, 'All caught up'),
          h('p', {class: 'muted'}, next ? `Nothing is due. Your next review is ${relDay(next)}.` : 'Nothing to review yet. Practise a topic and it will come back here for review.'))),
        next ? null : h('a', {class: 'btn btn-secondary', href: '#/topics'}, 'Find a topic to practise')].filter(Boolean));
    }
    body.append(startCard);

    // notebook
    const nb = h('section', {class: 'section', 'aria-labelledby': 'nb-h'},
      h('div', {class: 'section-head'}, h('h2', {id: 'nb-h'}, 'Mistakes notebook'), h('span', {class: 'muted small'}, 'Retry 1, 3 and 7 days later. Three right in a row clears one.')));
    if (!allMistakes.length) {
      nb.append(h('div', {class: 'card card-pad empty-inline'}, icon('edit', 20), h('p', {class: 'muted'}, 'No mistakes saved. Questions you get wrong in practice are kept here to retry later.')));
    } else {
      nb.append(h('ul', {class: 'mistake-list card'}, allMistakes.map(m => {
        const dueNowFlag = m.due <= Date.now();
        const del = h('button', {type: 'button', class: 'btn-icon btn-icon-sm', 'aria-label': `Remove this mistake from ${titleOf(m.topic, metas)}`, title: 'Remove'}, icon('trash', 16));
        del.addEventListener('click', async () => {
          if (!(await confirmDialog({title: 'Remove this mistake?', text: 'It will no longer come back for review.', confirm: 'Remove'}))) return;
          store.update(d => { delete d.mistakes[m.key]; });
          toast('Removed from your notebook');
          overview({focus: true});
        });
        return h('li', {class: 'mistake-row'},
          h('span', {class: `ml-dot${dueNowFlag ? ' is-due' : ''}`, 'aria-hidden': 'true'}),
          h('span', {class: 'ml-main'}, h('a', {href: href('topic', {id: m.topic, tab: 'practise'})}, titleOf(m.topic, metas)),
            prompts.get(m.key) ? h('span', {class: 'ml-prompt'}, prompts.get(m.key)) : null,
            h('span', {class: 'muted small'}, `${dueNowFlag ? 'Due now' : `Next retry ${relDay(m.due)}`} · ${m.streak}/3 right in a row`)),
          del);
      })));
    }
    body.append(nb);
    if (focus) focusHead(startCard.querySelector('h2'));
  }
  const back = () => overview({focus: true});

  function sequence(items, {title, build, record}) {
    clear(body);
    let i = 0, right = 0, view0 = null;
    const counter = h('p', {class: 'qc-count'});
    const bar = h('div', {class: 'run-progress'}, h('span'));
    const slot = h('div');
    const quit = h('button', {type: 'button', class: 'btn btn-ghost btn-sm', on: {click: back}}, icon('x', 16), 'Stop');
    body.append(h('div', {class: 'run-top'}, h('h2', {class: 'run-n'}, title), h('span', {class: 'run-spacer'}), quit), bar, counter, slot);
    runner = {destroy() { view0?.destroy(); }};
    const step = async () => {
      if (!ctx.isCurrent()) return;
      view0?.destroy(); clear(slot);
      if (i >= items.length) return done();
      counter.textContent = `${i + 1} of ${items.length}`;
      bar.firstChild.style.width = `${(100 * i / items.length).toFixed(1)}%`;
      let q = null;
      try { q = await build(items[i]); } catch (e) { console.warn(e); }
      if (!ctx.isCurrent()) return;
      if (!q) { i++; return step(); }
      const ctxChip = h('span', {class: 'chip chip-sm chip-outline'}, titleOf(q.topic, metas));
      view0 = mountSingle(slot, q, {context: ctxChip, nextLabel: i + 1 < items.length ? 'Next' : 'Finish',
        onAnswered(res) { if (res.correct) right++; showRewards(record(items[i], q, !!res.correct), {topicTitle: titleOf(q.topic, metas)}); },
        onNext() { i++; step(); }});
    };
    const done = () => {
      bar.firstChild.style.width = '100%';
      const card = h('section', {class: 'card card-pad review-done'}, h('span', {class: 'rs-icon is-done'}, icon('check', 26)),
        h('h2', null, `Done — ${right} of ${items.length} right`),
        h('p', {class: 'muted'}, right === items.length ? 'Everything held up. These will come back later, further apart.' : 'The ones you missed come back sooner, so they stick.'),
        h('button', {type: 'button', class: 'btn btn-primary', on: {click: back}}, 'Back to review'));
      clear(slot).append(card);
      counter.textContent = '';
      focusHead(card.querySelector('h2'));
    };
    step();
  }

  function runTopics(ids) {
    sequence(ids, {
      title: 'Topic review',
      build: async id => reviewQuestion(await loadTopic(id)),
      record: (id, q, correct) => {
        const a = store.recordReview(id, correct);
        const b = store.recordPractice(practiceRecord(id, q, correct, true));
        return {xp: a.xp + b.xp, points: b.points, masteredNow: b.masteredNow, newBadges: [...a.newBadges, ...b.newBadges]};
      }
    });
  }

  function runMistakes(list) {
    sequence(list, {
      title: 'Mistakes notebook',
      build: async m => buildMistake(await loadTopic(m.topic), m),
      record: (m, q, correct) => {
        const r = store.recordMistakeRetry(m.key, correct);
        if (r.cleared) toast('Cleared from your notebook', {tone: 'good'});
        return {xp: r.xp, newBadges: r.newBadges};
      }
    });
  }

  await overview();
  ctx.onCleanup(() => runner?.destroy?.());
  return null;
}


/** Contest problems answered wrong: they come back here a day later until they are solved. */
function contestRetry() {
  const list = cp.missed();
  if (!list.length) return null;
  const due = list.filter(m => m.due);
  const byId = new Map(PROBLEMS.map(p => [p.id, p]));
  return h('section', {class: 'section', 'aria-labelledby': 'rv-cp'},
    h('div', {class: 'section-head'}, h('h2', {id: 'rv-cp'}, 'Contest problems to retry'),
      h('span', {class: 'muted small tnum'}, `${due.length} ready now · ${list.length - due.length} later`)),
    h('ul', {class: 'card card-pad tp-cp rv-cp'}, list.slice(0, 12).map(m => {
      const p = byId.get(m.id);
      if (!p) return null;
      return h('li', null, h('a', {href: `#/problem/${p.id}`},
        h('span', {class: `tp-cp-tick${m.due ? ' is-due' : ''}`, 'aria-hidden': 'true'}, m.due ? icon('refresh', 12) : null),
        h('span', null, p.title, h('span', {class: 'muted small'}, ` · ${p.track} · ${m.due ? 'ready to retry' : 'back tomorrow'}`))));
    })));
}

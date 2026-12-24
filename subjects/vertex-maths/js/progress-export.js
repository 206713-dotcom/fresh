// Progress CSV export in the shared Fresh format (subjects/progress-csv.js, also used by Business and Economics):
// columns Subject, Activity, Item, Status, Answer, Details, Updated at; file fresh-mathquest-progress-<date>.csv.
import {topicMeta, COURSES, courseLabel, TRACKS} from './catalog.js';
import {status} from './mastery.js';
import {PROBLEMS} from '../data/problems.js';
import * as cp from './contest-progress.js';
import {history as mockHistory, paperById} from './mock.js';

const STATUS = {new: 'Not started', gap: 'Gap', developing: 'Developing', secure: 'Secure', mastered: 'Mastered'};
const iso = ms => Number.isFinite(ms) && ms > 0 ? new Date(ms).toISOString() : '';

/** Rows (without the Subject column) for every topic with any progress and every saved level test. */
export function progressRecords(state) {
  const rows = [];
  for (const [id, rec] of Object.entries(state.topics || {})) {
    const meta = topicMeta(id);
    if (!meta || !rec) continue;
    const parts = [];
    if (Number.isFinite(rec.p)) parts.push(`mastery ${Math.round(rec.p * 100)}%`);
    if (rec.n) parts.push(`${rec.n} answered, ${rec.firstTry || 0} right first time`);
    if (rec.video?.pct) parts.push(`video ${Math.round(rec.video.pct * 100)}% watched`);
    if (!parts.length) continue;
    const updated = Math.max(rec.last || 0, rec.video?.at || 0, rec.mastered || 0);
    rows.push(['Topic', meta.title, STATUS[status(rec.p, rec)] || '', '', parts.join('; '), iso(updated)]);
  }
  for (const [courseId, reports] of Object.entries(state.tests || {})) {
    for (const r of reports || []) {
      const g = r.grade || {};
      const details = [`${r.n ?? r.responses?.length ?? 0} questions`, g.low && g.high ? `likely ${g.low} to ${g.high}` : '',
        r.track && TRACKS[r.track] ? `recommended ${TRACKS[r.track].tag}` : ''].filter(Boolean).join('; ');
      rows.push(['Level test', courseLabel(COURSES[courseId]), g.best ? `${g.best} standard (rough estimate)` : '', '', details, iso(r.at)]);
    }
  }
  // Contest problems solved (or proofs reviewed) and simulator papers.
  const prog = cp.get();
  for (const p of PROBLEMS) {
    const c = prog.completed?.[p.id];
    if (!c) continue;
    const marks = (prog.scores?.[p.id] || []).length ? `self-marked proof` : '';
    rows.push(['Contest problem', `${p.title} (${p.track})`, c.status === 'solved' ? 'Solved' : 'Proof reviewed', '', [p.level, marks].filter(Boolean).join('; '), iso(c.time)]);
  }
  for (const m of mockHistory()) {
    rows.push(['Mock paper', `${paperById(m.paperId)?.name ?? m.paperId}${m.short ? ' (short)' : ''}`, `${m.score} / ${m.max}`, '',
      `${m.correct} correct, ${m.wrong} wrong, ${m.blank} blank`, iso(m.at)]);
  }
  return rows;
}

/** Download the CSV, using Fresh's shared helper when it is deployed next to MathQuest. */
export async function downloadProgress(state) {
  const records = progressRecords(state);
  try {
    const {downloadProgressCsv} = await import('../../progress-csv.js');
    downloadProgressCsv('Vertex Maths', records);
  } catch {
    localDownload('Vertex Maths', records);
  }
  return records.length;
}

// Same escaping and file name as subjects/progress-csv.js, for local development and offline use.
function localDownload(subject, records) {
  const rows = [['Subject', 'Activity', 'Item', 'Status', 'Answer', 'Details', 'Updated at'], ...records.map(r => [subject, ...r])];
  const csv = rows.map(row => row.map(value => {
    const text = String(value ?? '');
    const safe = /^[\s\u0000-\u001f]*[=+@-]/.test(text) ? "'" + text : text;
    return '"' + safe.replaceAll('"', '""') + '"';
  }).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['﻿', csv], {type: 'text/csv;charset=utf-8'}));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'fresh-' + subject.toLowerCase() + '-progress-' + new Date().toISOString().slice(0, 10) + '.csv';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

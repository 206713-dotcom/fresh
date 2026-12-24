/* Real-question calibration for the case-copy strictness rules.
 * Loads the REAL IIFE in a VM with a fake wllama/GGUF download (no 600 MB model),
 * and uses real questions / mark schemes / model answers / cases from the data files.
 * Questions may be a string-encoded list in some exports, so parse defensively. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { paper2Bank } from './fixtures/paper2-bank.mjs';
import { execFileSync } from 'node:child_process';
import { runInNewContext } from 'node:vm';

const repo = new URL('../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const markerPath = new URL('../js/views/ai-marker.js', import.meta.url);
const dataDir = new URL('../data/', import.meta.url);

/* Resolve a git executable. Tries plain 'git' on PATH first, then the
 * GitHub Desktop bundle (newest app-* folder) on Windows. Returns null when
 * git cannot be found so callers can skip git-dependent checks instead of
 * crashing on spawnSync ENOENT. */
function resolveGit() {
  /* 1. Plain 'git' on PATH first. */
  try {
    execFileSync('git', ['--version'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    return 'git';
  } catch (err) {
    const msg = String(err && err.message || err);
    const notFound = err.code === 'ENOENT' || /not recognized|not found|spawn\s+git/i.test(msg);
    if (!notFound) return 'git';
  }

  /* 2. GitHub Desktop bundle (Windows): newest app-* folder. */
  const localAppData = process.env.LOCALAPPDATA;
  if (localAppData && process.platform === 'win32') {
    const base = localAppData + '\\GitHubDesktop';
    let dirs = [];
    try {
      dirs = readdirSync(base).filter(d => /^app-/i.test(d));
    } catch {}
    dirs.sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
    for (const d of dirs) {
      const cand = base + '\\' + d + '\\resources\\app\\git\\cmd\\git.exe';
      try {
        if (statSync(cand).isFile()) return cand;
      } catch {}
    }
  }

  return null;
}

const GIT = resolveGit();
let beforeSource = null;
if (GIT !== null) {
  try {
    beforeSource = execFileSync(GIT, ['-C', repo.replace(/\\/g, '/'), 'show', 'a6d5ad3:subjects/business/js/views/ai-marker.js'], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  } catch {
    beforeSource = null;
  }
}

function loadData(file) {
  const raw = file === 'paper2.json' ? paper2Bank() : JSON.parse(readFileSync(new URL(file, dataDir), 'utf8'));
  return raw.map(item => {
    const q = item.questions;
    return Object.assign({}, item, { questions: typeof q === 'string' ? JSON.parse(q) : q });
  });
}
const p1 = loadData('paper1.json');
const p2 = loadData('paper2.json');

function questionsFor(mark, paper, count) {
  const src = paper === 2 ? p2 : p1;
  const out = [];
  const step = Math.max(1, Math.floor(src.length / count));
  for (let i = 0; i < src.length && out.length < count; i += step) {
    const scenario = src[i];
    const q = scenario.questions.find(q => Number(q.mark_value) === mark);
    if (!q || !q.model_answer) continue;
    const stem = paper === 2 ? (scenario.case_study_insert && scenario.case_study_insert.main_stem) : scenario.scenario_stem;
    if (!stem || stem.length < 80) continue;
    out.push({
      id: scenario.scenario_id,
      info: {
        mark_value: mark, marks: mark,
        question_text: q.question_text,
        questionType: paper === 2 ? (mark === 12 ? 'paper2_12m_b' : 'paper2_8m_a') : (mark <= 2 ? 'paper1_2m' : mark <= 4 ? 'paper1_4m' : mark <= 6 ? 'paper1_6m' : 'paper1_8m'),
        paper,
        model_answer: q.model_answer,
        mark_scheme: q.mark_scheme || {},
        qwen_marking_keys: q.qwen_marking_keys || {},
        validAppWords: (q.qwen_marking_keys || {}).valid_app_words || [],
        caseMainStem: stem
      },
      stem,
      model: q.model_answer
    });
  }
  return out;
}

/* Fake DOM + wllama so the engine becomes ready without downloading anything. */
function loadMarker(source, aiResponse, withModel = true) {
  const calls = [];
  const partHash = '00'.repeat(32);
  const manifest = Array.from({ length: 13 }, (_, i) => `${partHash}  model.part-${String(i).padStart(2, '0')}`).join('\n');
  class FakeBlob {
    constructor(parts) { this.parts = parts; }
    arrayBuffer() { return Promise.resolve(new Uint8Array(8).buffer); }
  }
  class FakeWllama {
    setCompat() {}
    loadModel() { return Promise.resolve(); }
    createCompletion() { calls.push('generate'); return Promise.resolve({ choices: [{ text: aiResponse }] }); }
    exit() {}
  }
  const EC = { esc: v => String(v == null ? '' : v), register: () => {}, store: { get: () => false, set: () => {}, del: () => {} }, aiCacheKey: () => 'test-cache' };
  const windowObj = { location: { protocol: 'https:' }, EC };
  const documentObj = {
    getElementById: () => null,
    createElement: () => ({ style: {}, setAttribute() {}, textContent: '', parentNode: null }),
    head: {
      appendChild(el) {
        const m = /window\["([^"]+)"\]/.exec(String(el && el.textContent || ''));
        if (m && typeof windowObj[m[1]] === 'function') windowObj[m[1]]({ Wllama: FakeWllama });
      }
    },
    body: { appendChild() {}, removeChild() {} }
  };
  const sandbox = {
    window: windowObj, document: documentObj,
    navigator: { gpu: { requestAdapter: () => Promise.resolve({}) }, userAgent: 'test' },
    localStorage: { setItem() {}, getItem: () => null },
    Blob: FakeBlob, Uint8Array,
    crypto: { subtle: { digest: () => Promise.resolve(new Uint8Array(32)) } },
    caches: undefined, AbortSignal: { timeout: () => undefined },
    fetch: url => Promise.resolve(String(url).endsWith('SHA256SUMS')
      ? { ok: true, text: () => Promise.resolve(manifest) }
      : { ok: true, blob: () => Promise.resolve(new FakeBlob(['part'])) }),
    console, setTimeout, clearTimeout, setInterval, clearInterval, Date, Promise, JSON, Object, Math, RegExp, String, Number, Array,
    Function: function () {
      return url => String(url).includes('wllama')
        ? Promise.resolve({ Wllama: FakeWllama })
        : Promise.resolve({});
    }
  };
  runInNewContext(source, sandbox, { filename: 'ai-marker.js' });
  return { EC, calls, ready: async () => {
    if (!withModel) return;
    EC.ai.load();
    for (let i = 0; i < 40 && !EC.ai.isReady(); i++) await new Promise(r => setTimeout(r, 1));
    assert.equal(EC.ai.isReady(), true, 'fake local model should load');
  } };
}

const markerSource = readFileSync(markerPath, 'utf8');
const aiClaim = JSON.stringify({
  question_type: 'paper2_8m_a',
  paragraphs: [{ paragraph_number: 1, role: 'body_point', isolated_quote: 'x', k_score: 1, app_score: 1, an_score: 1, eval_score: 1, critique: 'AI claims full credit.' }],
  level_recommendation: 'Level 3', overall_critique: 'Add detail.'
});

function stripAnnotations(s) { return String(s || '').replace(/\[(?:k|app|an|eval|\d)\]/gi, ' ').replace(/\s+/g, ' ').trim(); }

function fixtures(q) {
  const stemSentences = String(q.stem).split(/(?<=[.!?])\s+/).filter(Boolean);
  const copy = stemSentences.slice(0, 4).join(' ');
  const modelSentences = stripAnnotations(q.model).split(/(?<=[.!?])\s+/).filter(s => s.length > 25);
  const mixed = [stemSentences[0], stemSentences[1], modelSentences[0], modelSentences[1]].filter(Boolean).join(' ');
  /* Official exemplar split into separate paragraphs so multi-paragraph bands
   * can actually be reached; no invented content or invented marks. */
  const solid = modelSentences.join('\n\n');
  const aiRows = n => Array.from({ length: n }, (_, i) => ({ paragraph_number: i + 1, role: i === n - 1 ? 'conclusion' : 'body_point', isolated_quote: 'x', k_score: 1, app_score: 1, an_score: 1, eval_score: 1, critique: 'AI claims full credit.' }));
  return { copy, mixed, solid, aiRows };
}

function capFor(marks) { return marks <= 2 ? 1 : marks <= 4 ? 1 : marks <= 6 ? 2 : marks === 12 ? 3 : 2; }

const bands = [
  { label: 'p1_2m', mark: 2, paper: 1 }, { label: 'p1_4m', mark: 4, paper: 1 },
  { label: 'p1_6m', mark: 6, paper: 1 }, { label: 'p1_8m', mark: 8, paper: 1 },
  { label: 'p2_12m', mark: 12, paper: 2 }
];

test('case-copy calibration: pure copy capped, solid stays in top two thirds (instant + AI + model)', async (t) => {
  if (beforeSource === null) {
    t.skip('SKIPPED: git not found on PATH or in GitHub Desktop; git-based checks not run');
    return;
  }
  const instant = loadMarker(markerSource, aiClaim, false).EC;
  const before = loadMarker(beforeSource, aiClaim, false).EC;
  const aiEngine = loadMarker(markerSource, aiClaim, true);
  await aiEngine.ready();
  instant.ai.setMode('instant');
  before.ai.setMode('instant');

  console.log('band|id|copy|mixed|solid|before-solid|copyAI|solidAI|cap');
  let checked = 0;
  for (const band of bands) {
    const questions = questionsFor(band.mark, band.paper, 5);
    assert.ok(questions.length >= 5, `${band.label}: expected >=5 real questions`);
    for (const q of questions) {
      const f = fixtures(q);
      const info = q.info;
      const copy = instant.autoMark(f.copy, info);
      const mixed = instant.autoMark(f.mixed, info);
      const solid = instant.autoMark(f.solid, info);
      const beforeSolid = before.autoMark(f.solid, info);
      const copyAI = instant.autoMark(f.copy, info, f.aiRows(2));
      const solidAI = instant.autoMark(f.solid, info, f.aiRows(2));
      const localCopy = await aiEngine.EC.autoMark(f.copy, info);
      const cap = capFor(band.mark);
      console.log([band.label, q.id, copy.totalScore, mixed.totalScore, solid.totalScore,
        beforeSolid.totalScore, copyAI.totalScore, solidAI.totalScore, cap].join('|'));

      assert.ok(Number.isInteger(copy.totalScore) && copy.totalScore >= 0 && copy.totalScore <= band.mark);
      assert.ok(copy.totalScore <= cap, `${band.label}/${q.id}: copy ${copy.totalScore} > cap ${cap}`);
      assert.ok(copyAI.totalScore <= cap, `${band.label}/${q.id}: AI-claimed copy ${copyAI.totalScore} > cap ${cap}`);
      assert.ok(localCopy.totalScore <= cap, `${band.label}/${q.id}: local-AI copy ${localCopy.totalScore} > cap ${cap}`);
      assert.ok(copy.totalScore < solid.totalScore, `${band.label}/${q.id}: copy must score below solid`);
      assert.ok(solid.totalScore >= Math.ceil(band.mark * 2 / 3), `${band.label}/${q.id}: solid ${solid.totalScore} below top two thirds`);
      assert.ok(solid.totalScore >= beforeSolid.totalScore - 1, `${band.label}/${q.id}: solid dropped from ${beforeSolid.totalScore} to ${solid.totalScore}`);
      assert.ok(solidAI.totalScore >= beforeSolid.totalScore - 1, `${band.label}/${q.id}: solid AI dropped`);
      assert.ok(copy.ruleEnforcement.ruleNotes.some(n => n.includes('[Case-Copy Rule]')), 'copy rule note present');
      checked++;
    }
  }
  assert.ok(checked >= 25, `expected >=25 real questions checked, got ${checked}`);
});

test('fairness edge cases: quoted figure + reasoning, whole-case quote + real sentences, exemplar unpunished', async (t) => {
  if (beforeSource === null) {
    t.skip('SKIPPED: git not found on PATH or in GitHub Desktop; git-based checks not run');
    return;
  }
  const { EC } = loadMarker(markerSource, aiClaim, false);
  const { EC: beforeEC } = loadMarker(beforeSource, aiClaim, false);
  EC.ai.setMode('instant');
  beforeEC.ai.setMode('instant');
  const q = questionsFor(8, 1, 5)[0];
  const f = fixtures(q);
  const quotedFigure = 'The $250,000 investment raises risk because limited liability protects personal assets when the processing mill fails. ' + f.model;
  const r = EC.autoMark(quotedFigure, q.info);
  const rBefore = beforeEC.autoMark(quotedFigure, q.info);
  assert.ok(r.totalScore >= rBefore.totalScore - 1, 'quoted figure + reasoning must not be capped (no drop vs before)');
  const wholeQuote = q.stem + '. ' + f.solid;
  const r2 = EC.autoMark(wholeQuote, q.info);
  assert.ok(r2.totalScore >= Math.ceil(q.info.mark_value * 2 / 3), 'case quote plus two real sentences must keep credit');
  const exemplarText = stripAnnotations(q.model);
  const exemplar = EC.autoMark(exemplarText, q.info);
  const exemplarBefore = beforeEC.autoMark(exemplarText, q.info);
  assert.ok(exemplar.totalScore >= exemplarBefore.totalScore - 1, 'model answer must not be punished as a copy');
  assert.ok(!exemplar.ruleEnforcement.ruleNotes.some(n => n.includes('[Case-Copy Rule]')), 'exemplar must not get a copy note');
});

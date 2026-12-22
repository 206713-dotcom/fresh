/* The five minor Business fixes (v30) — each one gets a check that fails if the
 * fix is reverted, not a restatement of the code.
 *
 *   1. lesson numbers: every sheet block's code maps to a real 0264 lesson and
 *      the sheet cards print that owning lesson's number, and no glossary term
 *      falls back to printing its old syllabus code;
 *   2. Word drop: the result is printed once, in the header, and the helper note
 *      is a block after the button row instead of a span inside it;
 *   3. the learn Explore "Revision notes" tile opens the revision notes tool page;
 *   4. the part 7 luxe.css block is Daylight-only, arena-only, no !important;
 *   5. the arena "VS" divider clears 4.5:1 on the painted arena and neither it
 *      nor the Daylight kicker rule can reach outside .bt-arena.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const json = (p) => JSON.parse(read(p));

/* ---------- helpers ---------- */
function rules(src) {
  const stripped = src.replace(/\/\*[\s\S]*?\*\//g, '');
  return [...stripped.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .map((m) => ({ sel: m[1].trim(), decl: m[2].trim() }))
    .filter((r) => r.sel);
}
function colour(value) {
  const v = String(value).trim();
  let m = v.match(/^#([0-9a-f]{6})$/i);
  if (m) {
    const n = parseInt(m[1], 16);
    return { rgb: [(n >> 16) & 255, (n >> 8) & 255, n & 255], a: 1 };
  }
  m = v.match(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i);
  if (m) return { rgb: [1, 2, 3].map((i) => parseInt(m[i] + m[i], 16)), a: 1 };
  m = v.match(/^rgba?\(([^)]+)\)$/);
  if (m) {
    const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
    return { rgb: p.slice(0, 3), a: p.length > 3 ? p[3] : 1 };
  }
  return null;
}
function lin(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
function lum(rgb) { return 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]); }
function over(fg, bg) { return fg.rgb.map((c, i) => c * fg.a + bg[i] * (1 - fg.a)); }
function ratio(a, b) {
  const la = lum(a), lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
function declaration(rule, prop) {
  const m = rule.decl.match(new RegExp('(?:^|;)\\s*' + prop + '\\s*:\\s*([^;]+)'));
  return m ? m[1].trim() : null;
}

/* The site no longer keeps old->new renumbering maps: every content record
 * carries its 0264 code, and a lesson owns the codes listed in its
 * syllabusCodes (exact match first, else the longest parent prefix). Read
 * codeOwner straight out of app.js so this test tracks the real rule. */
function syllabusCodes() {
  const out = new Set();
  (function walk(node) {
    if (Array.isArray(node)) return node.forEach(walk);
    if (node && typeof node === 'object') {
      if (node.topicCode) out.add(node.topicCode);
      if (node.subtopicCode) out.add(node.subtopicCode);
      Object.values(node).forEach(walk);
    }
  })(json('data/syllabus-static.json'));
  return out;
}
function lessonList() {
  const lessons = json('data/lessons.json');
  return Object.values(lessons).flatMap((sec) => sec.lessons.map((l) => ({
    id: l.id, num: l.id, codes: l.syllabusCodes
  })));
}
function codeOwnerFromApp() {
  const src = read('learn/site/app.js');
  const start = src.indexOf('const codeOwner = ');
  assert.ok(start > -1, 'app.js defines codeOwner');
  const end = src.indexOf('\n  };', start);
  assert.ok(end > start, 'codeOwner ends with a closing brace');
  const expr = src.slice(src.indexOf('=', start) + 1, end + '\n  };'.length).replace(/;\s*$/, '');
  return new Function('LESSONS', 'return (' + expr + ')')(lessonList());
}

/* ---------- 1. lesson numbers ---------- */
test('every sheet block is labelled with the number of the lesson that owns it', (t) => {
  const codes = syllabusCodes();
  const owner = codeOwnerFromApp();
  const lessons = lessonList();
  const blocks = json('data/one-page-sheets.json').flatMap((sh) => sh.blocks.map((b) => b.code));
  assert.ok(blocks.length > 20, 'the sheets data still has blocks');
  assert.equal(new Set(blocks).size, blocks.length, 'no sheet number is printed twice');
  for (const code of blocks) {
    assert.ok(codes.has(code), `sheet block ${code} is not a 0264 syllabus code`);
    const id = owner(code);
    assert.ok(id, `sheet block ${code} has no owning lesson`);
    assert.ok(lessons.some((l) => l.num === id), `sheet block ${code} maps to ${id}, which is not a lesson number`);
  }

  // Lesson pages and the printable sheets tool print the owning lesson's own
  // number (the one in that lesson's header), never the block's sub-topic code.
  const app = read('learn/site/app.js');
  assert.match(app, /Sheets\.block\(b,\s*L\.num\)/, 'lesson sheet cards use the lesson number');
  assert.doesNotMatch(app, /Sheets\.block\(b,\s*b\.code\)/, 'a lesson sheet card still prints its sub-topic code');
  assert.match(app, /sheetLesson:\s*SHEET_LESSON/, 'app.js publishes the block -> lesson number map');
  const tools = read('learn/site/tools.js');
  assert.match(tools, /Sheets\.block\(b,\s*sheetNum\(b\.code\)\)/, 'the sheets tool labels each card with its lesson number');
  assert.match(tools, /window\.BIZ\.sheetLesson/, 'the sheets tool reads the lesson map from app.js');

  // Several blocks carry a sub-topic code that differs from their lesson
  // number, so the label is a real mapping and not a coincidence of equal codes.
  const differs = blocks.filter((code) => owner(code) !== code);
  assert.ok(differs.length >= 10, `expected several blocks whose code differs from the lesson number, got ${differs.length}`);
});

test('no glossary term falls back to its old syllabus code', (t) => {
  const codes = syllabusCodes();
  const owner = codeOwnerFromApp();

  // Every glossary term carries a real 0264 code with a home lesson, so the
  // label it prints is already the 0264 one.
  const terms = json('data/glossary.json');
  const orphans = terms
    .filter((g) => {
      const code = String(g.syllabusRef || '').split(' ')[0];
      return !codes.has(code) || !owner(code);
    })
    .map((g) => g.term);
  assert.deepEqual(orphans, [], `terms that would print an old code: ${orphans.slice(0, 5).join(', ')}`);
  // Sheet-card labels (the lesson's own number, not the sub-topic code) are
  // checked in the first test above.
});

/* ---------- 2. Word drop footer ---------- */
test('the Word drop prints one result line and keeps the note out of the button row', (t) => {
  const src = read('learn/site/lesson-extras.js');
  const start = src.indexOf('function wordDropHtml(');
  const end = src.indexOf('function ', src.indexOf('return out.join', start));
  assert.ok(start > 0 && end > start, 'wordDropHtml is still there');
  const fn = src.slice(start, end);

  // Exactly one status element in the whole block.
  const pushes = fn.match(/class="ble-status/g) || [];
  assert.equal(pushes.length, 1, `expected one result line, found ${pushes.length}`);

  // The action row must not carry a status or a note.
  const actsStart = fn.indexOf('<div class="ble-actions">');
  const actsEnd = fn.indexOf("</div>');", actsStart);
  assert.ok(actsStart > 0 && actsEnd > actsStart, 'the action row is still rendered');
  const row = fn.slice(actsStart, actsEnd);
  assert.doesNotMatch(row, /ble-status/, 'the action row still repeats the result');
  assert.doesNotMatch(row, /hm-note/, 'the helper note still sits in the button row');

  // The note is a block element pushed after that row is closed.
  const noteAt = fn.indexOf('<p class="hm-note">', actsEnd);
  assert.ok(noteAt > actsEnd, 'the helper note is not a block after the buttons');

  // The three states read as whole sentences, not "12 of 12 filled, 12 correct".
  assert.match(fn, /'All ' \+ wd\.gaps\.length \+ ' correct'/, 'the all-correct wording is missing');
  assert.match(fn, /\+ ' empty'/, 'the empty-gap wording is missing');

  // "Try again" must reset the board, not silently keep the correct answers.
  assert.match(src, /if \(allRight\) resetLocal\(rel\.state\); else retryWrongGaps/, '"Try again" does not reset an all-correct board');

  // The gap list is scoped to the block so the lesson's ".notes ol" reset
  // (margin 0, padding-left 24px) cannot flatten its spacing and indent it.
  assert.match(src, /\.ble-worddrop \.ble-gaps\{[^}]*margin:12px 0 0;[^}]*padding:0;/,
    'the Word drop gap list no longer overrides the .notes ol reset');
});

/* ---------- 3. Revision notes tile ---------- */
test('the Explore Revision notes tile does not share the Lessons target', (t) => {
  const fake = {};
  new Function('window', read('explore/features.js'))(fake);
  const items = fake.BizExploreFeatures.groups.flatMap((g) => g.items);
  const lessons = items.find((i) => i.name === 'Lessons');
  const notes = items.find((i) => i.name === 'Revision notes');
  assert.ok(lessons && notes, 'both tiles exist');

  assert.notEqual(notes.hrefs.learn, lessons.hrefs.learn, 'Revision notes still points where Lessons points');
  assert.equal(notes.hrefs.learn, '#tool/sheets', 'the learn tile does not open the Chapter sheets page');
  assert.notEqual(notes.hrefs.learn, '#tool/compare', 'the learn tile still opens the advantages/disadvantages compare tool');
  assert.equal(lessons.hrefs.learn, '#business', 'the Lessons tile target changed');
  assert.equal(notes.hrefs.workspace, '?open=lessons', 'the old workspace tile target was changed; only the learn site is in scope');
  assert.match(notes.desc, /chapter sheets/i, 'the tile description no longer describes the Chapter sheets page');
  assert.match(notes.desc, /print or save as pdf/i, 'the tile description omits the print / save as PDF button');

  // The route it points at must be the live Chapter sheets tool page on the
  // learn site (six section tabs, key point panels, print / save as PDF), not
  // the advantages-and-disadvantages compare tool or a lesson.
  const tools = read('learn/site/tools.js');
  assert.match(tools, /PAGES\.sheets\s*=\s*\(/, 'the learn site has a Chapter sheets tool page');
  const sheetsStart = tools.indexOf('PAGES.sheets = ');
  assert.ok(sheetsStart > 0, 'the sheets page body is present');
  const sheetsBody = tools.slice(sheetsStart);
  assert.match(sheetsBody, /aria-label="Six chapter summaries"/, 'the sheets page has six section tabs');
  assert.match(sheetsBody, /Print or save as PDF/, 'the sheets page has a print / save as PDF button');
});

/* ---------- 4 + 5. arena contrast blocks ---------- */
const PART7 = 'part 7: the boss arena';

function part7() {
  const css = read('learn/site/luxe.css');
  const at = css.indexOf(PART7);
  assert.ok(at > 0, 'luxe.css has a part 7 block for the arena kicker');
  return css.slice(css.lastIndexOf('/*', at), css.length);
}

test('the part 7 block is Daylight-only, arena-only and has no !important', (t) => {
  const list = rules(part7());
  assert.ok(list.length >= 1, 'part 7 has at least one rule');
  for (const r of list) {
    for (const part of r.sel.split(',')) {
      const sel = part.trim();
      assert.ok(sel.startsWith('html.lx-on:root body'), `not Daylight-scoped: ${sel}`);
      assert.ok(sel.includes('.bt-arena'), `not scoped to the boss arena: ${sel}`);
      assert.ok(!sel.includes('html.dark'), `part 7 must not target Midnight: ${sel}`);
    }
    assert.ok(!/!important/.test(r.decl), `!important in part 7: ${r.sel}`);
  }

  // The kicker rule is the one that was broken: lime, not the brass .kicker.
  const kicker = list.find((r) => /\.bt-arena \.kicker$/.test(r.sel.replace(/\s+/g, ' ')));
  assert.ok(kicker, 'part 7 colours the arena kicker');
  const text = colour(declaration(kicker, 'color'));
  assert.deepEqual(text.rgb, [228, 238, 178], 'the kicker is not the lime #e4eeb2 tools.css asks for');

  // Midnight's own arena kicker rule must be untouched by this change.
  const tools = read('learn/site/tools.css');
  assert.match(tools, /\.bt-arena \.kicker \{ color: #e4eeb2; \}/, 'tools.css still paints the arena kicker lime for Midnight');
});

test('the VS divider clears 4.5:1 on the arena and cannot match outside it', (t) => {
  const tools = read('learn/site/tools.css');
  const list = rules(tools);
  const vs = list.filter((r) => /(^|,)\s*\.bt-b-vs\s*$/.test(r.sel) && /(^|;)\s*color\s*:/.test(r.decl));
  assert.equal(vs.length, 1, 'exactly one .bt-b-vs rule paints the divider');

  // A bare class that only exists inside .bt-arena cannot leak; anything with a
  // broader selector could.
  for (const r of vs) {
    for (const part of r.sel.split(',')) {
      assert.equal(part.trim(), '.bt-b-vs', `the VS rule is broader than the arena-only class: ${part.trim()}`);
    }
    assert.ok(!/!important/.test(r.decl), '!important on the VS divider');
    assert.ok(!/html\.dark/.test(r.sel), 'the VS rule is theme-specific; it must read the same in both themes');
  }

  // Measured backdrop behind the divider on the live page (painted plate, all
  // six boss colours identical): rgb(19,34,37). The declared colour is
  // translucent white, so composite it before measuring.
  const bg = [19, 34, 37];
  const fg = colour(declaration(vs[0], 'color'));
  assert.ok(fg && fg.a < 1, 'the divider is a translucent white');
  const got = ratio(over(fg, bg), bg);
  assert.ok(got >= 4.5, `the VS divider is ${got.toFixed(2)}:1 on the arena, needs 4.5`);

  // Quieter than the boss name (#f6efd8, ~14.5:1) but not invisible.
  const name = ratio([246, 239, 216], bg);
  assert.ok(got < name - 2, `the divider (${got.toFixed(2)}) is not quieter than the boss name (${name.toFixed(2)})`);
});

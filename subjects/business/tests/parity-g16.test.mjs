/* P1 parity test — G16: challenge / quick-quiz route aliases.
 *
 * Real contract (read from learn/site/quiz-aliases.js, not assumed):
 *   window.BizQuizAliases = { routes, resolve(input), canonicalHash(input),
 *     isAlias(input), apply(hostOrAlias, opts) -> cleanup, takeMode(),
 *     requestedMode(), active(), clear() }.
 *   resolve() maps:
 *     challenge   -> quiz in DAILY mode      ('#tool/open=quiz')
 *     quick-quiz  -> quiz in PRACTICE mode   ('#tool/open=quiz')
 *     drill       -> drill tool              ('#tool/open=drill', unchanged)
 *   apply(alias) navigates to the canonical hash and remembers the quiz mode
 *   for the live quiz page via takeMode(); it adds no timer and no marking.
 *
 * Both the resolver and the navigation path are exercised in a node:vm realm.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const moduleUrl = new URL('../learn/site/quiz-aliases.js', import.meta.url);
const READY = existsSync(moduleUrl);
const skip = READY ? false : 'NOT READY: learn/site/quiz-aliases.js (OWNER-G16) is missing';
const source = READY ? readFileSync(moduleUrl, 'utf8') : '';

function harness() {
  const location = { hash: '', href: 'https://example.test/' };
  const localStorage = {
    getItem: () => null, setItem() {}, removeItem() {},
  };
  const window = {
    location, localStorage,
    document: { addEventListener() {}, removeEventListener() {} },
    addEventListener() {}, removeEventListener() {},
  };
  window.window = window;
  const sandbox = {
    window, location, localStorage, console,
    Object, Array, Promise, JSON, Math, String, Number, Boolean, RegExp, Error,
    setTimeout, clearTimeout,
  };
  sandbox.globalThis = sandbox;
  if (READY) runInNewContext(source, sandbox, { filename: 'quiz-aliases.js' });
  return { window, location, api: window.BizQuizAliases };
}
function apiOf(h) {
  assert.ok(h.api, 'quiz-aliases.js must expose window.BizQuizAliases');
  for (const name of ['resolve', 'canonicalHash', 'apply', 'requestedMode', 'takeMode']) {
    assert.equal(typeof h.api[name], 'function', `BizQuizAliases.${name}() must be a function`);
  }
  return h.api;
}

/* --------------------------------- tests --------------------------------- */

test('G16: challenge maps to the daily quiz and quick-quiz to practice rounds', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  for (const [alias, mode] of [['challenge', 'daily'], ['quick-quiz', 'practice']]) {
    const route = api.resolve(alias);
    assert.ok(route, `"${alias}" must resolve to a live route`);
    assert.equal(route.tool, 'quiz', `"${alias}" must map into the quiz function`);
    assert.equal(route.mode, mode, `"${alias}" must open the quiz in ${mode} mode`);
    assert.equal(api.canonicalHash(alias), '#tool/open=quiz', `"${alias}" must normalise to the quiz hash`);
  }
  /* Legacy cold-load links (?open=...) and #aliases resolve the same way. */
  assert.equal(api.resolve('?open=challenge').tool, 'quiz');
  assert.equal(api.resolve('#quick-quiz').mode, 'practice');
  assert.equal(api.isAlias('challenge'), true);
  assert.equal(api.isAlias('unknown'), false);
});

test('G16: drill is left unchanged; the alias layer adds no timer or marking logic', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  const drill = api.resolve('drill');
  assert.equal(drill.tool, 'drill', 'drill must resolve to the unchanged drill tool');
  assert.equal(drill.mode, '', 'drill must not acquire a quiz mode');
  assert.equal(api.canonicalHash('drill'), '#tool/open=drill');
  assert.doesNotMatch(source, /autoMark\s*\(/, 'the alias module must not add marking logic');
  assert.doesNotMatch(source, /setInterval\s*\(/, 'the alias module must not change quiz/drill timing');
  assert.match(source, / BizTools\.render|tools\.render/,
    'aliases must delegate rendering to the live tools path, not reimplement the quiz');
});

test('G16: apply() navigates to the canonical route and hands the mode to the quiz page', { skip }, () => {
  const h = harness();
  const api = apiOf(h);
  api.apply('challenge');
  assert.equal(h.location.hash, '#tool/open=quiz', 'challenge must normalise the hash to quiz');
  assert.equal(api.requestedMode(), 'daily', 'the daily mode must be published for the quiz page');
  assert.equal(api.active().alias, 'challenge');
  assert.equal(api.takeMode(), 'daily', 'the quiz page consumes the requested mode once');
  assert.equal(api.requestedMode(), '', 'takeMode() must clear the pending mode');

  api.apply('quick-quiz');
  assert.equal(h.location.hash, '#tool/open=quiz', 'quick-quiz must normalise to quiz too');
  assert.equal(api.takeMode(), 'practice', 'quick-quiz must open practice rounds');
  assert.equal(api.apply('unknown'), null, 'unknown routes are not aliases');

  api.apply('drill');
  assert.equal(h.location.hash, '#tool/open=drill', 'drill must navigate to its own untouched route');
  assert.equal(api.takeMode(), '', 'drill must not set a quiz mode');
});

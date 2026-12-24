#!/usr/bin/env node
/**
 * Headless page check for the Business study site.
 *
 * Drives the `agent-browser` CLI (no npm dependencies) through the live copy and
 * checks six routes at phone and desktop widths:
 *
 *   - no console errors and no uncaught page errors
 *   - no horizontal overflow (documentElement.scrollWidth <= innerWidth + 1)
 *   - nothing in the page content or footer is covered by the fixed floating
 *     controls (GIS Points, the Class button, the Freshly launcher / nudge).
 *     "Covered" means a floating rect overlaps the element's actual text boxes
 *     (Range client rects), so a full-width <p> whose words stop short of a
 *     button is not a false positive.
 *   - a visible <h1> (or a main heading) exists
 *
 * Usage (a static server must already serve the copy):
 *   cd subjects/business && node tests/headless-pagecheck.mjs
 *   node tests/headless-pagecheck.mjs --base http://127.0.0.1:8765/subjects/business/learn/
 *
 * Exits non-zero if any check fails. Writes one screenshot per route+width to
 * _notes/shots/headless-<route>-<width>.png.
 *
 * The CLI must be on PATH (see _notes/ENVIRONMENT.md):
 *   export PATH="$PATH:/c/Users/jayde/.workbuddy-ai/binaries/node/versions/22.22.2-6/node_modules/.bin"
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/* ------------------------------------------------------------------ */
/* arguments                                                           */
/* ------------------------------------------------------------------ */
const argv = process.argv.slice(2);
function opt(name, fallback) {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : fallback;
}
const BASE = opt('--base', 'http://127.0.0.1:8765/subjects/business/learn/').replace(/#.*$/, '');
const SESSION = opt('--session', 'pagecheck');
const ROUTES = ['start', 'practice', 'films', 'business', 'terms', 'tools'];
const VIEWPORTS = [
  { width: 390, height: 844, label: '390x844' },
  { width: 1280, height: 800, label: '1280x800' }
];

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..', '..', '..');
const shotsDir = path.join(repoRoot, '_notes', 'shots');

/* ------------------------------------------------------------------ */
/* agent-browser runner                                                */
/* ------------------------------------------------------------------ */
const BIN = process.env.AGENT_BROWSER || 'agent-browser';
const isWin = process.platform === 'win32';

function quote(s) {
  // POSIX single-quote, safe for the sh -c wrapper used on Windows.
  return "'" + String(s).replace(/'/g, "'\\''") + "'";
}

function run(args, timeout) {
  const opts = { encoding: 'utf8', timeout: timeout || 60000, env: process.env };
  let r;
  if (isWin) {
    // The shim is a #!/bin/sh script, which Node cannot exec directly on Windows.
    const cmd = [BIN].concat(args.map(quote)).join(' ');
    r = spawnSync('sh', ['-c', cmd], opts);
    if (r.error && r.error.code === 'ENOENT') r = spawnSync(BIN, args, opts);
  } else {
    r = spawnSync(BIN, args, opts);
  }
  if (r.error) {
    throw new Error('could not run "' + BIN + '": ' + r.error.message +
      '\nIs agent-browser on PATH? See the header of this file.');
  }
  return { status: r.status, stdout: r.stdout || '', stderr: r.stderr || '' };
}

const ab = args => run(['--session', SESSION].concat(args));

function lastLine(text) {
  const lines = String(text).split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  return lines.length ? lines[lines.length - 1] : '';
}

/** Run an expression in the page and JSON.parse its (double-encoded) result. */
function evalJson(js) {
  const r = ab(['eval', js]);
  const lines = String(r.stdout).split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  let line = '';
  for (let i = lines.length - 1; i >= 0; i--) {
    if (/^["[{]/.test(lines[i])) { line = lines[i]; break; }
  }
  if (!line) throw new Error('eval returned nothing: ' + (r.stderr || r.stdout));
  let value = JSON.parse(line);
  if (typeof value === 'string') value = JSON.parse(value);
  return value;
}

function sleep(ms) {
  // Synchronous sleep without a dependency; the checks are short.
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

/* ------------------------------------------------------------------ */
/* in-page measurement                                                 */
/* ------------------------------------------------------------------ */
const MEASURE_JS = `(function () {
  // The site uses smooth scrolling; force instant so the bottom is reached
  // before anything is measured.
  document.documentElement.style.scrollBehavior = "auto";
  if (document.body) document.body.style.scrollBehavior = "auto";
  window.scrollTo(0, document.documentElement.scrollHeight);
  var de = document.documentElement, vw = window.innerWidth, vh = window.innerHeight;
  function visible(e) {
    if (!e) return false;
    var r = e.getBoundingClientRect(), cs = getComputedStyle(e);
    return r.width > 1 && r.height > 1 && cs.display !== "none" &&
      cs.visibility !== "hidden" && cs.opacity !== "0";
  }
  function box(e) {
    var r = e.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height };
  }
  function overlap(a, b) {
    var x = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x));
    var y = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
    return x * y;
  }
  var floats = [];
  document.querySelectorAll(".gisp-floating").forEach(function (e) {
    if (visible(e)) floats.push({ name: "GIS Points", rect: box(e) });
  });
  // The Class button is a fixed <div> with an open shadow root holding its <button>.
  Array.prototype.forEach.call(document.querySelectorAll("body *"), function (e) {
    if (!e.shadowRoot) return;
    var b = e.shadowRoot.querySelector('button[aria-label*="Fresh Class"]');
    if (b && visible(e)) floats.push({ name: "Class", rect: box(e) });
  });
  var host = document.getElementById("freshly-root");
  if (host && host.shadowRoot) {
    [["Freshly launcher", ".fy-launch"], ["Freshly nudge", ".fy-nudge"], ["Freshly panel", ".fy-panel"]]
      .forEach(function (pair) {
        var e = host.shadowRoot.querySelector(pair[1]);
        if (visible(e)) floats.push({ name: pair[0], rect: box(e) });
      });
  }
  // Actual text boxes, so a full-width <p> whose words stop well short of a
  // floating button is not reported as "covered" when only empty space overlaps.
  function textRects(e) {
    var rects = [], walker = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, null), n;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue || !n.nodeValue.trim()) continue;
      var range = document.createRange();
      range.selectNodeContents(n);
      var list = range.getClientRects();
      for (var i = 0; i < list.length; i++) {
        var b = list[i];
        if (b.width > 1 && b.height > 1) rects.push({ x: b.left, y: b.top, w: b.width, h: b.height });
      }
    }
    return rects;
  }
  var offenders = [];
  var scope = document.querySelectorAll(
    "main#view a, main#view button, main#view p, footer a, footer button, footer p"
  );
  scope.forEach(function (e) {
    if (!visible(e)) return;
    var r = box(e);
    if (r.w * r.h < 4) return;
    var pieces = textRects(e);
    if (!pieces.length) return;
    var worst = 0, who = "";
    pieces.forEach(function (p) {
      floats.forEach(function (f) {
        var ov = overlap(p, f.rect);
        if (ov > worst) { worst = ov; who = f.name; }
      });
    });
    if (worst > 4) {
      offenders.push({
        tag: e.tagName.toLowerCase(),
        float: who,
        text: (e.textContent || "").replace(/\\s+/g, " ").trim().slice(0, 60),
        rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.w), h: Math.round(r.h) },
        overlap: Math.round(worst)
      });
    }
  });
  var heading = null, heads = document.querySelectorAll("h1, main#view h2");
  for (var i = 0; i < heads.length; i++) {
    if (visible(heads[i])) {
      heading = { tag: heads[i].tagName.toLowerCase(), text: (heads[i].textContent || "").trim().slice(0, 80) };
      break;
    }
  }
  return JSON.stringify({
    vw: vw, vh: vh, scrollWidth: de.scrollWidth, overflow: de.scrollWidth - vw,
    atBottom: window.scrollY + vh >= de.scrollHeight - 2,
    floats: floats.map(function (f) {
      return { name: f.name, rect: { x: Math.round(f.rect.x), y: Math.round(f.rect.y), w: Math.round(f.rect.w), h: Math.round(f.rect.h) } };
    }),
    offenders: offenders, heading: heading
  });
})()`;

const READY_JS = '(function(){var v=document.querySelector("main#view");return JSON.stringify(!!(v&&v.children.length)||!!document.querySelector("h1"));})()';

/* ------------------------------------------------------------------ */
/* checks                                                              */
/* ------------------------------------------------------------------ */
function consoleErrors(text) {
  return String(text).split(/\r?\n/)
    .map(l => l.trim())
    .filter(l => /^\[error\]/i.test(l));
}

function pageErrors(text) {
  return String(text).split(/\r?\n/)
    .map(l => l.trim())
    .filter(l => /^(\u2717|\u2718|x)\s*Error:/i.test(l) || /^Uncaught\b/i.test(l));
}

function checkRoute(route, vp) {
  const row = { route, width: vp.label, checks: {}, notes: [] };

  ab(['set', 'viewport', String(vp.width), String(vp.height)]);
  ab(['console', '--clear']);
  ab(['errors', '--clear']);

  const open = ab(['open', BASE + '#' + route]);
  if (open.status !== 0) {
    row.checks.console = false;
    row.checks.overflow = false;
    row.checks.floats = false;
    row.checks.heading = false;
    row.notes.push('navigation failed: ' + lastLine(open.stdout || open.stderr));
    return row;
  }

  // Wait for the SPA to render the view (two checks, ~2.4 s total).
  let ready = false;
  for (let i = 0; i < 2; i++) {
    sleep(1200);
    try {
      if (evalJson(READY_JS) === true) { ready = true; break; }
    } catch (_) { /* page still loading */ }
  }
  if (!ready) row.notes.push('view did not render within ~2.5s');

  const cons = ab(['console']);
  const errs = ab(['errors']);
  const ce = consoleErrors(cons.stdout);
  const pe = pageErrors(errs.stdout);
  row.checks.console = ce.length === 0 && pe.length === 0;
  if (ce.length) row.notes.push('console: ' + ce.slice(0, 3).join(' | '));
  if (pe.length) row.notes.push('page errors: ' + pe.slice(0, 3).join(' | '));

  let m = null;
  try {
    m = evalJson(MEASURE_JS);
  } catch (e) {
    row.checks.overflow = false;
    row.checks.floats = false;
    row.checks.heading = false;
    row.notes.push('measurement failed: ' + e.message);
    return row;
  }

  row.checks.overflow = m.overflow <= 1;
  if (!row.checks.overflow) row.notes.push('overflow ' + m.overflow + 'px (scrollWidth ' + m.scrollWidth + ' vs ' + m.vw + ')');

  row.checks.floats = m.offenders.length === 0;
  if (!row.checks.floats) {
    m.offenders.slice(0, 6).forEach(o => {
      row.notes.push('covered <' + o.tag + '> "' + o.text + '" by ' + o.float +
        ' (' + o.overlap + 'px2 at ' + o.rect.x + ',' + o.rect.y + ')');
    });
    if (m.offenders.length > 6) row.notes.push('...and ' + (m.offenders.length - 6) + ' more covered elements');
  }

  row.checks.heading = !!(m.heading && m.heading.text);
  if (!row.checks.heading) row.notes.push('no visible heading');
  else row.notes.push('heading: ' + m.heading.tag + ' "' + m.heading.text + '"');

  row.notes.push('floats: ' + (m.floats.length ? m.floats.map(f => f.name).join(', ') : 'none'));
  if (!m.atBottom) row.notes.push('did not reach the page bottom');

  // screenshot (best effort)
  try {
    fs.mkdirSync(shotsDir, { recursive: true });
    const file = path.join(shotsDir, 'headless-' + route + '-' + vp.width + '.png');
    ab(['screenshot', file.replace(/\\/g, '/')]);
    row.shot = path.relative(repoRoot, file).replace(/\\/g, '/');
  } catch (e) {
    row.notes.push('screenshot failed: ' + e.message);
  }

  return row;
}

/* ------------------------------------------------------------------ */
/* main                                                                */
/* ------------------------------------------------------------------ */
function main() {
  try {
    run(['--version'], 15000);
  } catch (e) {
    console.error(String(e.message));
    process.exit(2);
  }

  // Establish the session once so `set viewport` has a page to act on.
  const first = ab(['open', BASE + '#start']);
  if (first.status !== 0) {
    console.error('Could not open ' + BASE + '\n' + (first.stderr || first.stdout));
    console.error('Start a static server on the copy first, or pass --base <url>.');
    process.exit(2);
  }

  const rows = [];
  for (const vp of VIEWPORTS) {
    for (const route of ROUTES) {
      const row = checkRoute(route, vp);
      rows.push(row);
      const ok = Object.values(row.checks).every(Boolean);
      console.log((ok ? 'ok   ' : 'FAIL ') + '#' + route + ' @ ' + vp.label);
    }
  }
  console.log('');

  const head = ['Route', 'Width', 'Console', 'Overflow', 'Floats', 'Heading'];
  const table = rows.map(r => [
    '#' + r.route,
    r.width,
    r.checks.console ? 'PASS' : 'FAIL',
    r.checks.overflow ? 'PASS' : 'FAIL',
    r.checks.floats ? 'PASS' : 'FAIL',
    r.checks.heading ? 'PASS' : 'FAIL'
  ]);
  const widths = head.map((h, i) => Math.max(h.length, ...table.map(t => t[i].length)));
  const line = cells => cells.map((c, i) => c.padEnd(widths[i])).join('  ');
  console.log(line(head));
  console.log(widths.map(w => '-'.repeat(w)).join('  '));
  table.forEach(t => console.log(line(t)));

  const failed = rows.filter(r => Object.values(r.checks).some(v => !v));
  if (failed.length) {
    console.log('\nDetails for failing rows:');
    failed.forEach(r => {
      console.log('  #' + r.route + ' @ ' + r.width + (r.shot ? '  (' + r.shot + ')' : ''));
      r.notes.forEach(n => console.log('    - ' + n));
    });
  }

  const passed = rows.length - failed.length;
  console.log('\n' + passed + '/' + rows.length + ' route+width combinations passed.');
  if (rows.some(r => r.shot)) {
    console.log('Screenshots: _notes/shots/headless-<route>-<width>.png');
  }
  process.exit(failed.length ? 1 : 0);
}

main();

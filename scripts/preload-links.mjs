// Lets the slow subject pages fetch their scripts together instead of one at a time.
//
// These pages carry a Content-Security-Policy <meta> tag, and a browser that meets one stops fetching ahead: every
// plain <script src> is then requested only when the parser reaches it, so 25 to 47 scripts arrive one after another.
// A module's imports are also found one level at a time. This writes a block of <link rel="preload"> and
// <link rel="modulepreload"> tags right after that <meta>, so everything is requested at once. Nothing else changes.
//
//   node scripts/preload-links.mjs           rewrite the block in each page
//   node scripts/preload-links.mjs --check   exit 1 if a block is out of date (tests/preload-links.test.mjs runs this)
//
// Run it again after changing a <script> tag or an import in one of these pages.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, posix } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const PAGES = {
  'subjects/physics/index.html': [],
  'subjects/economics/index.html': [],
  'subjects/sociology/index.html': [],
  // modules a page always imports while it starts, although the import is written as import()
  'subjects/biology/index.html': ['site/tools.js?v=11'],
};
const OPEN = '<!-- fresh-preload: the security policy above stops the browser fetching ahead, so the scripts are listed here and load together. Made by scripts/preload-links.mjs: run it again after changing a script tag or an import. -->';
const CLOSE = '<!-- /fresh-preload -->';
const CSP = /<meta http-equiv="Content-Security-Policy"[^>]*>/i;
const BLOCK = new RegExp(`\\r?\\n?${OPEN.slice(0, 19)}[\\s\\S]*?${CLOSE}`);

const read = (f) => readFileSync(join(ROOT, f), 'utf8');
// a module and everything it imports, as site paths with their query strings
function graph(entry, seen = new Map()) {
  if (seen.has(entry)) return seen;
  const url = new URL(entry, 'http://fresh/'), file = url.pathname.slice(1);
  if (!existsSync(join(ROOT, file))) throw new Error(`${entry} is imported but is not a file`);
  seen.set(entry, true);
  const src = read(file).replace(/\/\*[\s\S]*?\*\//g, '');
  for (const m of src.matchAll(/(?:^|[\s;}])(?:import|export)\s*(?:[\w${},*\s]+?\sfrom\s*)?['"]([^'"]+)['"]/g)) {
    if (!/^\.{0,2}\//.test(m[1])) continue;
    const dep = new URL(m[1], url); graph(dep.pathname.slice(1) + dep.search, seen);
  }
  return seen;
}
export function block(page, html = read(page)) {
  const dir = posix.dirname(page), rest = html.replace(BLOCK, '');
  const csp = rest.match(CSP); if (!csp) throw new Error(`${page} has no Content-Security-Policy <meta>`);
  const after = rest.slice(csp.index);
  const have = new Set([...rest.matchAll(/<link\b[^>]*rel="(?:module)?preload"[^>]*href="([^"]+)"/g)].map((m) => m[1]));
  const site = (href) => { const u = new URL(href, `http://fresh/${dir}/`); return u.pathname.slice(1) + u.search; };
  const rel = (p) => { const u = new URL(p, 'http://fresh/'); return posix.relative(dir, u.pathname.slice(1)) + u.search; };
  const scripts = [], modules = new Map();
  for (const m of after.matchAll(/<script\b([^>]*)>/g)) {
    const src = (m[1].match(/\bsrc="([^"]+)"/) || [])[1]; if (!src || /^https?:/.test(src)) continue;
    if (/type="module"/.test(m[1])) graph(site(src), modules);
    else if (!/\b(defer|async)\b/.test(m[1]) && !scripts.includes(src)) scripts.push(src);
  }
  PAGES[page].forEach((src) => graph(site(src), modules));
  const lines = scripts.filter((s) => !have.has(s)).map((s) => `<link rel="preload" as="script" href="${s}">`)
    .concat([...modules.keys()].map(rel).filter((s) => !have.has(s)).map((s) => `<link rel="modulepreload" href="${s}">`));
  return { lines, text: [OPEN, ...lines, CLOSE].join('\n'), csp, rest };
}
export function apply(page) {
  const html = read(page), nl = html.includes('\r\n') ? '\r\n' : '\n', b = block(page, html);
  const at = b.csp.index + b.csp[0].length;
  const out = b.rest.slice(0, at) + nl + b.text.replace(/\n/g, nl) + b.rest.slice(at);
  return { html, out, lines: b.lines.length };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const check = process.argv.includes('--check'); let stale = 0;
  for (const page of Object.keys(PAGES)) {
    const r = apply(page);
    if (r.out === r.html) { console.log(`ok       ${page} (${r.lines})`); continue; }
    if (check) { stale++; console.log(`STALE    ${page}: run node scripts/preload-links.mjs`); } else { writeFileSync(join(ROOT, page), r.out); console.log(`written  ${page} (${r.lines})`); }
  }
  if (stale) process.exit(1);
}

// Builds the SEL & Wellbeing site (MindBridge, a React app made in Figma Make) into plain files GitHub Pages can serve.
//   node scripts/build-sel.mjs      subjects/sel (source) -> subjects/sel/app (what the site links to)
// Run it after changing anything in subjects/sel. It works in a temporary folder, so no node_modules land in the repo.
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'subjects/sel'), out = join(src, 'app');
const work = mkdtempSync(join(tmpdir(), 'sel-'));
cpSync(src, work, { recursive: true, filter: p => p !== out && !p.includes('node_modules') });
const run = cmd => execSync(cmd, { cwd: work, stdio: 'inherit' });
run('npx --yes pnpm@10 install --frozen-lockfile');
run('npx vite build --base ./');

// What every site inside Fresh has: GIS Points and Freshly, and the button back to the homepage.
const page = join(work, 'dist/index.html');
let html = readFileSync(page, 'utf8');
html = html
  .replace(/\s*<script>\s*\/\/ This is the source page[\s\S]*?<\/script>/, '')
  .replace(/<title>[^<]*<\/title>/, '<title>SEL &amp; Wellbeing | Fresh</title>')
  .replace(/(property="og:title" content=")[^"]*/, '$1SEL &amp; Wellbeing | Fresh')
  .replace('<head>', '<head>\n    <link rel="stylesheet" href="../../../gis-points.css?v=9">\n    <script src="../../../gis-points.js?v=25"></script>')
  .replace('</head>', '  <link rel="stylesheet" href="fresh.css">\n    <link rel="icon" href="../../../fresh.svg">\n    <script src="../../../fresh-back.js" defer></script>\n  </head>')
  .replace('<div id="root"></div>', '<div id="root"></div>\n    <noscript><p>Enable JavaScript to use SEL &amp; Wellbeing. <a href="../../../">Back to Fresh</a></p></noscript>')
  .replace(/[ \t]+$/gm, '');
writeFileSync(page, html);
rmSync(out, { recursive: true, force: true });
cpSync(join(work, 'dist'), out, { recursive: true });
cpSync(join(src, 'fresh.css'), join(out, 'fresh.css'));
rmSync(join(out, 'robots.txt'), { force: true });
rmSync(work, { recursive: true, force: true });
console.log('subjects/sel/app:', readdirSync(join(out, 'assets')).join(', '));

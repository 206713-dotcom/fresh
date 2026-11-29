#!/usr/bin/env node
/*
 * Fresh EcBiz — deterministic lesson-video rebuilder (B6).
 *
 * Rebuilds all 61 standalone video pages from templates/video-template.html.
 * Only the themed shell (CSS, branding, controls, engine) is replaced. The
 * VIDEO / NARRATION data block — including helper functions that some scenes
 * call from their `svg` strings — is copied byte-for-byte from each page.
 *
 * Usage:
 *   node dev/rebuild_lesson_videos.js            # rebuild all pages (idempotent)
 *   node dev/rebuild_lesson_videos.js --check    # validate only, write nothing
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TEMPLATE = path.join(ROOT, 'templates', 'video-template.html');
const VIDEOS = path.join(ROOT, 'videos');
const DATA_START = '/* ===== DATA START ===== */';
const DATA_END = '/* ===== DATA END ===== */';
const HELP_START = '/* ===== DATA HELPERS START ===== */';
const HELP_END = '/* ===== DATA HELPERS END ===== */';
const ENGINE_START_RE = /\/\* ===== ENGINE START[^\r\n]*/g;
const MARKER_LINE_RE = /^[ \t]*\/\* ===== (?:ENGINE START[^\r\n]*|ENGINE END[^\r\n]*|DATA START ===== \*\/|DATA END ===== \*\/)\r?\n?/gm;

function fail(msg) {
  console.error('rebuild_lesson_videos: ' + msg);
  process.exitCode = 1;
}

function extractData(source, file) {
  const videoPositions = [];
  let m;
  const videoRe = /const VIDEO\b/g;
  while ((m = videoRe.exec(source)) !== null) videoPositions.push(m.index);
  if (!videoPositions.length) throw new Error(file + ': no VIDEO data found');
  // The last VIDEO declaration is the real one (2.2.4 carries a stale
  // placeholder VIDEO before its actual data appended after </html>).
  // A generated page may also start with a hoisted helper block; include it.
  const lastVideo = videoPositions[videoPositions.length - 1];
  const helperMark = source.lastIndexOf(HELP_START);
  const dataFrom = (helperMark >= 0 && helperMark < lastVideo) ? helperMark : lastVideo;

  const engineStarts = [];
  ENGINE_START_RE.lastIndex = 0;
  while ((m = ENGINE_START_RE.exec(source)) !== null) engineStarts.push(m.index);
  let dataTo;
  if (engineStarts.length) {
    // Use the last start marker: malformed pages have duplicates (2.2.4, 2.3.1).
    dataTo = engineStarts[engineStarts.length - 1];
  } else {
    const narr = source.lastIndexOf('const NARRATION');
    if (narr < 0) throw new Error(file + ': no NARRATION data found');
    const end = source.indexOf('];', narr);
    dataTo = end < 0 ? source.length : end + 2;
  }
  if (dataTo <= dataFrom) throw new Error(file + ': engine marker precedes VIDEO data');

  let preamble = source.slice(dataFrom, dataTo)
    .replace(MARKER_LINE_RE, '')
    .replace(/\s+$/, '')
    .replace(/(?:\n;[ \t]*)+$/, ''); // generator's ASI guard(s), not part of the data
  if (!/const VIDEO\b/.test(preamble) || !/const NARRATION\b/.test(preamble)) {
    throw new Error(file + ': extracted data block is incomplete');
  }
  // One page (3.3.5) declares helpers after NARRATION while VIDEO already
  // calls them. Hoist that helper block ahead of VIDEO unchanged: the VIDEO
  // and NARRATION declarations themselves stay byte-for-byte identical.
  let helpers = '';
  const hs = preamble.indexOf(HELP_START), he = preamble.indexOf(HELP_END);
  if (hs >= 0 && he > hs) {
    helpers = preamble.slice(hs + HELP_START.length, he).trim();
    preamble = preamble.slice(he + HELP_END.length).trim();
  } else {
    const ni = preamble.indexOf('const NARRATION');
    if (ni >= 0) {
      const topDecl = /^(?:const|let|var|function)\s/gm;
      topDecl.lastIndex = ni + 'const NARRATION'.length;
      const hm = topDecl.exec(preamble);
      if (hm && hm.index > ni) {
        const trailing = preamble.slice(hm.index).trim();
        if (trailing) { helpers = trailing; preamble = preamble.slice(0, hm.index).trim(); }
      }
    }
  }
  if (helpers) preamble = HELP_START + '\n' + helpers + '\n' + HELP_END + '\n' + preamble;
  // Parse check: VIDEO and NARRATION must still evaluate, helpers included.
  try {
    const probe = new Function(preamble + '\nreturn {VIDEO:VIDEO,NARRATION:NARRATION};')();
    if (!probe.VIDEO || !Array.isArray(probe.VIDEO.scenes) || !Array.isArray(probe.NARRATION)) {
      throw new Error('shape');
    }
  } catch (e) {
    throw new Error(file + ': data block does not parse (' + e.message + ')');
  }
  return preamble;
}

function main() {
  const checkOnly = process.argv.includes('--check');
  const tpl = fs.readFileSync(TEMPLATE, 'utf8');
  const a = tpl.indexOf(DATA_START), b = tpl.indexOf(DATA_END);
  if (a < 0 || b < 0 || b <= a) { fail('template is missing DATA markers'); return; }
  const head = tpl.slice(0, a + DATA_START.length);
  const tail = tpl.slice(b);

  const files = fs.readdirSync(VIDEOS).filter(f => f.endsWith('.html')).sort();
  let written = 0, unchanged = 0, errors = 0;
  for (const file of files) {
    const fileTo = path.join(VIDEOS, file);
    try {
      const src = fs.readFileSync(fileTo, 'utf8');
      const titleMatch = src.match(/<title>([\s\S]*?)<\/title>/i);
      if (!titleMatch) throw new Error('no <title> found');
      const title = titleMatch[1];
      const data = extractData(src, file);
      // A trailing empty statement guards pages whose NARRATION literal has no
      // semicolon: otherwise the following engine IIFE is parsed as a call on it.
      const out = (head + '\n' + data + '\n;\n' + tail).replace('__TITLE__', title);
      const before = src;
      if (out === before) { unchanged++; continue; }
      if (!checkOnly) fs.writeFileSync(fileTo, out, 'utf8');
      written++;
      console.log((checkOnly ? 'would rebuild ' : 'rebuilt ') + file);
    } catch (e) {
      errors++;
      console.error('error ' + file + ': ' + e.message);
    }
  }
  console.log('pages=' + files.length + ' ' + (checkOnly ? 'checked' : 'written') + '=' + written +
    ' unchanged=' + unchanged + ' errors=' + errors);
  if (errors) process.exitCode = 1;
}

if (require.main === module) main();

module.exports = { extractData, DATA_START, DATA_END };

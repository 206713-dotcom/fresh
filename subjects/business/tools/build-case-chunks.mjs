#!/usr/bin/env node
/*
 * Deterministically rebuild the lazy case-study chunks for Paper 1 and Paper 2.
 *
 * Usage (from the repo root):
 *   node subjects/business/tools/build-case-chunks.mjs
 *   node subjects/business/tools/build-case-chunks.mjs --p1=100 --p2=55
 *
 * NOTE: data/gz/paper1-index.json.gz and data/gz/paper2-index.json.gz are not
 * owned by this builder. Pass --gz-index to refresh them as well (needed until
 * the owner regenerates them from the plain indexes); both views also detect
 * a stale six-section gz index and refetch the plain index at runtime.
 *
 * Reads the untouched monolithic banks (data/paper1.json, data/paper2.json) and
 * the existing indexes, then writes:
 *   data/paper1.sections/paper1-section-N.json   (single canonical raw chunk)
 *   data/gz/paper1.sections/paper1-section-N.json.gz
 *   data/paper2.sections/paper2-section-N.json   (single canonical raw chunk)
 *   data/gz/paper2.sections/paper2-section-N.json.gz
 *
 * The old section-N.json aliases are no longer written; fast-load.js now uses
 * the canonical raw name directly as its non-gzip fallback.
 *   data/paper1-index.json, data/paper2-index.json
 *
 * Every chunk is a slice of the monolithic bank in its original order, so the
 * concatenation of all chunks is byte-for-byte equal to the monolithic array.
 * gzip uses level 9 and mtime 0 so repeated runs are byte-identical. The tool
 * fails if any gz chunk reaches 300 KB. Paper 2 uses 55-case chunks by default:
 * some case-study inserts are unusually dense (cases 101-150 especially), so
 * even 75 cases can gzip to ~370 KB. Measured with level 9: 55 cases peak at
 * ~278 KB, while 60 cases can reach ~301 KB. Paper 1's 100 cases peak at
 * ~105 KB.
 */
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const data = join(root, 'data');
const GZ_LIMIT = 300 * 1024;

function argSize(name, fallback) {
  const hit = process.argv.find(a => a.startsWith(`--${name}=`));
  const n = hit ? parseInt(hit.slice(name.length + 3), 10) : fallback;
  if (!Number.isInteger(n) || n < 1) throw new Error(`Invalid --${name}`);
  return n;
}
const P1_SIZE = argSize('p1', 100);
const P2_SIZE = argSize('p2', 55);
const P1_TITLES = [
  'Understanding business activity', 'People in business', 'Marketing',
  'Operations management', 'Financial information and decisions',
  'External influences on business activity'
];

const readJSON = p => JSON.parse(readFileSync(join(data, p), 'utf8'));
const REFRESH_GZ_INDEX = process.argv.includes('--gz-index');
function writeIndex(p, value, pretty) {
  const text = (pretty ? JSON.stringify(value, null, 2) + '\n' : JSON.stringify(value));
  writeFileSync(join(data, p), text);
  if (REFRESH_GZ_INDEX) {
    writeFileSync(join(data, 'gz', p + '.gz'), gzipSync(Buffer.from(text), { level: 9, mtime: 0 }));
    console.log(`Refreshed data/gz/${p}.gz`);
  }
}

function writeChunk(relRaw, relGz, arr) {
  const json = JSON.stringify(arr);
  const buf = Buffer.from(json, 'utf8');
  writeFileSync(join(data, relRaw), buf);
  const gz = gzipSync(buf, { level: 9, mtime: 0 });
  if (gz.length >= GZ_LIMIT) {
    throw new Error(`${relGz} is ${gz.length} bytes (>= ${GZ_LIMIT})`);
  }
  /* Index gz paths are relative to data/gz/, where fast-load.js looks. */
  writeFileSync(join(data, 'gz', relGz), gz);
  return gz.length;
}

function cleanStale(dir, pattern, keep, removeAll = false) {
  for (const name of readdirSync(join(data, dir))) {
    const m = pattern.exec(name);
    if (m && (removeAll || Number(m[1]) > keep)) unlinkSync(join(data, dir, name));
  }
}

/* ------------------------------- Paper 1 -------------------------------- */
function buildPaper1() {
  const bank = readJSON('paper1.json');
  const idx = readJSON('paper1-index.json');
  if (!Array.isArray(bank) || !bank.length) throw new Error('Empty paper1.json');

  /* Preserve the published topic metadata verbatim. The flat case_topics map
     is generated from it in monolithic order so the view can label any case
     without loading its whole unit. */
  const topics = idx.topics || {};
  const topicCounts = idx.topic_counts || {};
  const perUnit = Object.create(null);
  const caseTopics = [];
  const unitPositions = Object.create(null);
  for (const sc of bank) {
    const m = /Unit\s+(\d)/i.exec(String(sc.unit || ''));
    const unit = m ? m[1] : '0';
    const list = topics[unit] || [];
    const k = perUnit[unit] || 0;
    caseTopics.push(list[k] || `${unit}.0`);
    (unitPositions[unit] || (unitPositions[unit] = [])).push(caseTopics.length);
    perUnit[unit] = k + 1;
  }

  /* Always rebuild the six topical entries from the published topic arrays,
     even if the index on disk has already been regenerated. */
  const syllabusSections = P1_TITLES.map((title, i) => {
    const code = String(i + 1);
    return { code: code, title: title,
      count: (topics[code] || []).length || 1000,
      file: `paper1-section-${i + 1}` };
  });

  const sections = [];
  let min = Infinity, max = 0;
  for (let start = 0; start < bank.length; start += P1_SIZE) {
    const n = sections.length + 1;
    const arr = bank.slice(start, start + P1_SIZE);
    const raw = `paper1.sections/paper1-section-${n}.json`;
    const gz = `paper1.sections/paper1-section-${n}.json.gz`;
    const size = writeChunk(raw, gz, arr);
    min = Math.min(min, size); max = Math.max(max, size);
    sections.push({
      code: String(n),
      n,
      id: `section-${n}`,
      title: `Cases ${start + 1}–${start + arr.length}`,
      count: arr.length,
      start: start + 1,
      end: start + arr.length,
      file: `paper1-section-${n}`,
      raw,
      gz,
      gzBytes: size,
      loadName: `paper1.sections/paper1-section-${n}`
    });
  }
  /* Remove any legacy section-N.json aliases left over from older builds,
     then keep only the canonical chunks in the index. */
  cleanStale('paper1.sections', /^section-(\d+)\.json$/, 0, true);
  cleanStale('paper1.sections', /^paper1-section-(\d+)\.json$/, sections.length);
  cleanStale('paper1.sections', /^section-(\d+)\.json\.gz$/, 0, true);
  cleanStale('gz/paper1.sections', /^paper1-section-(\d+)\.json\.gz$/, sections.length);

  const out = {
    schema_version: idx.schema_version,
    bank: 'paper1',
    total: bank.length,
    chunkSize: P1_SIZE,
    sections,
    syllabusSections,
    case_topics: caseTopics,
    /* 1-based monolithic position of each case inside its unit. The study
       site stores a unit-local position; this maps it back to a chunk. */
    unit_positions: unitPositions,
    topics,
    topic_counts: topicCounts
  };
  writeIndex('paper1-index.json', out, true);
  return { count: sections.length, min, max, total: bank.length };
}

/* ------------------------------- Paper 2 -------------------------------- */
function buildPaper2() {
  const bank = readJSON('paper2.json');
  const idx = readJSON('paper2-index.json');
  if (!Array.isArray(bank) || !bank.length) throw new Error('Empty paper2.json');

  const sections = [];
  let min = Infinity, max = 0;
  for (let start = 0; start < bank.length; start += P2_SIZE) {
    const n = sections.length + 1;
    const arr = bank.slice(start, start + P2_SIZE);
    const begin = start + 1, end = start + arr.length;
    const raw = `paper2.sections/paper2-section-${n}.json`;
    const gz = `paper2.sections/paper2-section-${n}.json.gz`;
    const size = writeChunk(raw, gz, arr);
    min = Math.min(min, size); max = Math.max(max, size);
    sections.push({
      n,
      id: `section-${n}`,
      title: `Section ${n} — Cases ${begin}–${end}`,
      file: raw,
      gz,
      gzBytes: size,
      loadName: `paper2.sections/paper2-section-${n}`,
      count: arr.length,
      start: begin,
      end
    });
  }
  /* Drop the legacy section-N.json aliases (Paper 2 used to write them as
     the canonical name) and keep only the canonical chunks in the index. */
  cleanStale('paper2.sections', /^section-(\d+)\.json$/, 0, true);
  cleanStale('paper2.sections', /^paper2-section-(\d+)\.json$/, sections.length);
  cleanStale('paper2.sections', /^section-(\d+)\.json\.gz$/, 0, true);
  cleanStale('gz/paper2.sections', /^paper2-section-(\d+)\.json\.gz$/, sections.length);

  const out = {
    bank: 'paper2',
    title: idx.title || 'Cambridge IGCSE Business 0264 — Paper 2 case studies',
    unit: idx.unit || 'Paper 2 Case Study',
    total: bank.length,
    sectionSize: P2_SIZE,
    sections
  };
  writeIndex('paper2-index.json', out, false);
  return { count: sections.length, min, max, total: bank.length };
}

const p1 = buildPaper1();
const p2 = buildPaper2();
const kb = n => `${(n / 1024).toFixed(1)} KB`;
console.log(`Paper 1: ${p1.count} chunks, ${p1.total} cases, gz ${kb(p1.min)}–${kb(p1.max)}`);
console.log(`Paper 2: ${p2.count} chunks, ${p2.total} cases, gz ${kb(p2.min)}–${kb(p2.max)}`);
console.log('All gz chunks are below 300 KB.');

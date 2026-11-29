#!/usr/bin/env node
/**
 * Convert final narration WAV clips to Opus-in-WebM (56 kbps) using the
 * locally installed `ffmpeg-static` binary.
 *
 * Ownership: PA (narration converter). See PERF_OWNERSHIP.md.
 * See audio_conversion_report.json for the machine-readable run report.
 *
 * Final clips are scene files named `<digits>.wav` directly inside a `VID_*`
 * folder. Temp chunks (`*_1.wav`, `*_2.wav`), `_voice_samples/**` and the
 * `_hashes_v*.json` sidecars are ignored. WAV files are never deleted so the
 * player can fall back until the assets are merged.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const AUDIO_DIR = path.resolve(__dirname, '..', 'assets', 'videos', 'audio');
const REPORT_PATH = path.join(__dirname, 'audio_conversion_report.json');
const EXPECTED_CLIPS = 825;
const TARGET_BPS = 56; // kilobits
const CONCURRENCY = 4;
const MAX_DURATION_DELTA = 0.05; // seconds
const EBML_MAGIC = Buffer.from([0x1a, 0x45, 0xdf, 0xa3]);

/* ------------------------------------------------------------------ */
/* ffmpeg binary                                                       */
/* ------------------------------------------------------------------ */
function getFfmpegPath() {
  if (process.env.FFMPEG_BIN && fs.existsSync(process.env.FFMPEG_BIN)) {
    return process.env.FFMPEG_BIN;
  }
  let mod;
  try {
    mod = require('ffmpeg-static');
  } catch (err) {
    throw new Error(
      'ffmpeg-static is not installed. Run "npm install" in subjects/business.'
    );
  }
  const resolved = typeof mod === 'string' ? mod : mod && mod.path;
  if (!resolved || !fs.existsSync(resolved)) {
    throw new Error('ffmpeg-static did not provide a usable ffmpeg binary.');
  }
  return resolved;
}

/* ------------------------------------------------------------------ */
/* Discovery                                                          */
/* ------------------------------------------------------------------ */
function walk(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '_voice_samples') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.isFile()) out.push(full);
  }
  return out;
}

function discover() {
  const files = walk(AUDIO_DIR, []);
  const clips = [];
  for (const file of files) {
    const base = path.basename(file);
    if (!/^\d+\.wav$/i.test(base)) continue; // skip *_1.wav, *_2.wav & samples
    const parent = path.basename(path.dirname(file));
    if (!/^VID_/i.test(parent)) continue;
    clips.push(file);
  }
  return clips.sort();
}

/* ------------------------------------------------------------------ */
/* Read-only WAV duration parser                                       */
/* ------------------------------------------------------------------ */
function readWavDuration(file) {
  const fd = fs.openSync(file, 'r');
  try {
    const head = Buffer.alloc(12);
    if (fs.readSync(fd, head, 0, 12, 0) !== 12) return null;
    if (head.toString('ascii', 0, 4) !== 'RIFF' ||
        head.toString('ascii', 8, 12) !== 'WAVE') return null;

    let pos = 12;
    let fmt = null;
    let dataSize = null;
    const chunkHead = Buffer.alloc(8);
    const stat = fs.fstatSync(fd);

    while (pos + 8 <= stat.size) {
      if (fs.readSync(fd, chunkHead, 0, 8, pos) !== 8) break;
      const id = chunkHead.toString('ascii', 0, 4);
      const size = chunkHead.readUInt32LE(4);
      const dataStart = pos + 8;
      if (id === 'fmt ') {
        const b = Buffer.alloc(Math.min(size, 40));
        fs.readSync(fd, b, 0, b.length, dataStart);
        if (b.length >= 16) {
          fmt = {
            sampleRate: b.readUInt32LE(4),
            byteRate: b.readUInt32LE(8),
            blockAlign: b.readUInt16LE(12),
            bitsPerSample: b.readUInt16LE(14),
          };
        }
      } else if (id === 'data') {
        dataSize = size;
        break;
      }
      // Unknown chunk: skip it (chunks are padded to an even byte count).
      pos = dataStart + size + (size % 2);
    }

    if (!fmt || dataSize === null) return null;
    const byteRate = fmt.byteRate || (fmt.sampleRate * fmt.blockAlign);
    if (!byteRate) return null;
    return dataSize / byteRate;
  } finally {
    fs.closeSync(fd);
  }
}

/* ------------------------------------------------------------------ */
/* WebM duration: ffmpeg probe, with pure-JS EBML fallback             */
/* ------------------------------------------------------------------ */
function spawnCaptured(ffmpeg, args, timeout) {
  return new Promise((resolve) => {
    let stdout = '';
    let stderr = '';
    let settled = false;
    const p = spawn(ffmpeg, args, { windowsHide: true });
    const done = (code, err) => {
      if (settled) return;
      settled = true;
      resolve({ code, stdout, stderr, error: err || null });
    };
    p.stdout.on('data', (d) => { stdout += d; });
    p.stderr.on('data', (d) => { stderr += d; });
    p.on('error', (err) => done(-1, err.message));
    p.on('close', (code) => done(code));
    if (timeout) {
      const t = setTimeout(() => {
        try { p.kill(); } catch (_) {}
        done(-2, 'timeout');
      }, timeout);
      p.on('close', () => clearTimeout(t));
    }
  });
}

function parseHms(str) {
  const m = /^(\d+):(\d{1,2}):(\d{1,2}(?:\.\d+)?)$/.exec(str.trim());
  if (!m) return null;
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
}

function probeWebmDuration(ffmpeg, file) {
  // `ffmpeg -i <file>` prints the container Duration line to stderr and then
  // exits with a non-zero code ("At least one output file must be specified").
  // That is expected here — we only want the probe information.
  const res = spawnSyncProbe(ffmpeg, file);
  if (res) return res;
  return null;
}

function spawnSyncProbe(ffmpeg, file) {
  // Synchronous probe keeps verification ordering deterministic.
  const { spawnSync } = require('child_process');
  const r = spawnSync(ffmpeg, ['-hide_banner', '-i', file], {
    encoding: 'utf8',
    windowsHide: true,
    timeout: 30000,
    maxBuffer: 1024 * 1024,
  });
  const text = (r.stderr || '') + (r.stdout || '');
  let m = /Duration:\s*(\d+:\d{1,2}:\d{1,2}(?:\.\d+)?)/.exec(text);
  if (m) {
    const v = parseHms(m[1]);
    if (v && v > 0) return v;
  }
  m = /DURATION\s*:\s*(\d+:\d{1,2}:\d{1,2}(?:\.\d+)?)/i.exec(text);
  if (m) {
    const v = parseHms(m[1]);
    if (v && v > 0) return v;
  }
  return null;
}

/* Pure-JS EBML reader — used if the ffmpeg probe cannot report a duration. */
function readVint(buf, pos, keepMarker) {
  const first = buf[pos];
  if (first === undefined) return null;
  let len = 1;
  let mask = 0x80;
  while (len <= 8 && (first & mask) === 0) { len++; mask >>= 1; }
  if (len > 8) return null;
  let value = keepMarker ? first : (first & (mask - 1));
  for (let i = 1; i < len; i++) {
    const byte = buf[pos + i];
    if (byte === undefined) return null;
    value = value * 256 + byte;
  }
  return { value, len };
}

function ebmlDuration(file) {
  const buf = fs.readFileSync(file);
  const n = buf.length;
  const ID_SEGMENT = 0x18538067;
  const ID_INFO = 0x1549A966;
  const ID_TIMECODE_SCALE = 0x2ad7b1;
  const ID_DURATION = 0x4489;

  function children(start, end, visit) {
    let pos = start;
    while (pos + 2 <= end) {
      const id = readVint(buf, pos, true);
      if (!id) break;
      const size = readVint(buf, pos + id.len, false);
      if (!size) break;
      // An 8-byte VINT that decodes to 0 means "unknown size" -> to EOF.
      const unknown = size.len === 8 && size.value === 0;
      const dataStart = pos + id.len + size.len;
      const dataEnd = unknown ? end : Math.min(dataStart + size.value, end);
      if (dataEnd < dataStart) break;
      if (visit(id.value, dataStart, dataEnd) === true) return true;
      pos = dataEnd;
    }
    return false;
  }

  let result = null;
  children(0, n, (id, start, end) => {
    if (id !== ID_SEGMENT) return false;
    return children(start, end, (sid, sstart, send) => {
      if (sid !== ID_INFO) return false;
      let scale = 1000000; // default 1 ms
      let durationTicks = null;
      children(sstart, send, (iid, istart, iend) => {
        if (iid === ID_TIMECODE_SCALE && iend - istart <= 8) {
          let v = 0;
          for (let i = istart; i < iend; i++) v = v * 256 + buf[i];
          scale = v || scale;
        } else if (iid === ID_DURATION) {
          const len = iend - istart;
          if (len === 4) durationTicks = buf.readFloatBE(istart);
          else if (len === 8) durationTicks = buf.readDoubleBE(istart);
        }
        return false;
      });
      if (durationTicks !== null) {
        const sec = (durationTicks * scale) / 1e9;
        if (sec > 0) result = sec;
      }
      return result !== null;
    });
  });
  return result;
}

function getWebmDuration(ffmpeg, file) {
  try {
    const probed = probeWebmDuration(ffmpeg, file);
    if (probed !== null) return { seconds: probed, source: 'ffmpeg-probe' };
  } catch (_) {}
  try {
    const ebml = ebmlDuration(file);
    if (ebml !== null) return { seconds: ebml, source: 'ebml' };
  } catch (_) {}
  return { seconds: null, source: 'none' };
}

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */
async function runPool(tasks, concurrency) {
  let next = 0;
  const workers = [];
  for (let i = 0; i < Math.min(concurrency, tasks.length); i++) {
    workers.push((async () => {
      while (true) {
        const idx = next++;
        if (idx >= tasks.length) return;
        await tasks[idx]();
      }
    })());
  }
  await Promise.all(workers);
}

function toWebmPath(wav) {
  return wav.replace(/\.wav$/i, '.webm');
}

function isNonEmpty(file) {
  try { return fs.statSync(file).size > 0; } catch (_) { return false; }
}

/* ------------------------------------------------------------------ */
/* Main                                                               */
/* ------------------------------------------------------------------ */
async function main() {
  const startedAt = new Date();
  const ffmpeg = getFfmpegPath();
  const clips = discover();

  const state = new Map(); // wav -> { webm, converted, skipped, wavBytes, ... }
  for (const wav of clips) {
    state.set(wav, {
      wav,
      webm: toWebmPath(wav),
      wavBytes: fs.statSync(wav).size,
      converted: false,
      skipped: false,
      convertError: null,
    });
  }

  console.log(`ffmpeg: ${ffmpeg}`);
  console.log(`Discovered ${clips.length} final clips (expected ${EXPECTED_CLIPS}).`);

  /* ---- conversion phase ---- */
  const convertTasks = clips.map((wav) => async () => {
    const rec = state.get(wav);
    if (isNonEmpty(rec.webm)) {
      rec.skipped = true;
      return;
    }
    const res = await spawnCaptured(ffmpeg, [
      '-hide_banner', '-loglevel', 'error',
      '-i', wav,
      '-c:a', 'libopus', '-b:a', `${TARGET_BPS}k`,
      rec.webm, '-y',
    ], 120000);
    if (res.code !== 0 || !isNonEmpty(rec.webm)) {
      rec.convertError = `ffmpeg exit ${res.code}: ${(res.stderr || '').trim().slice(0, 300)}`;
      try { if (fs.existsSync(rec.webm)) fs.unlinkSync(rec.webm); } catch (_) {}
    } else {
      rec.converted = true;
    }
  });
  await runPool(convertTasks, CONCURRENCY);

  /* ---- verification phase (every output) ---- */
  const verifyTasks = clips.map((wav) => async () => {
    const rec = state.get(wav);
    rec.verified = false;
    rec.verifyError = null;

    const verify = () => {
      if (!isNonEmpty(rec.webm)) return 'missing or empty webm';
      const fd = fs.openSync(rec.webm, 'r');
      let magic;
      try {
        magic = Buffer.alloc(4);
        fs.readSync(fd, magic, 0, 4, 0);
      } finally {
        fs.closeSync(fd);
      }
      if (!magic.equals(EBML_MAGIC)) return 'bad EBML header';
      const wavDur = readWavDuration(wav);
      if (wavDur === null || !(wavDur > 0)) return 'could not read WAV duration';
      const wd = getWebmDuration(ffmpeg, rec.webm);
      if (wd.seconds === null || !(wd.seconds > 0)) return 'could not read WebM duration';
      const delta = Math.abs(wd.seconds - wavDur);
      rec.wavDuration = wavDur;
      rec.webmDuration = wd.seconds;
      rec.durationSource = wd.source;
      rec.durationDelta = delta;
      if (delta > MAX_DURATION_DELTA) {
        return `duration mismatch: wav=${wavDur.toFixed(3)}s webm=${wd.seconds.toFixed(3)}s delta=${delta.toFixed(3)}s`;
      }
      return null;
    };

    let err = verify();
    if (err && !rec.convertError) {
      // One re-encode attempt for a pre-existing/corrupt output.
      const res = await spawnCaptured(ffmpeg, [
        '-hide_banner', '-loglevel', 'error',
        '-i', wav, '-c:a', 'libopus', '-b:a', `${TARGET_BPS}k`,
        rec.webm, '-y',
      ], 120000);
      if (res.code === 0 && isNonEmpty(rec.webm)) {
        rec.reencoded = true;
        err = verify();
      }
    }
    rec.verified = err === null;
    rec.verifyError = err;
    rec.webmBytes = isNonEmpty(rec.webm) ? fs.statSync(rec.webm).size : 0;
  });
  await runPool(verifyTasks, CONCURRENCY);

  /* ---- aggregate report ---- */
  const converted = clips.filter((w) => state.get(w).converted).length;
  const skipped = clips.filter((w) => state.get(w).skipped).length;
  const reencoded = clips.filter((w) => state.get(w).reencoded).length;
  const failures = clips.filter((w) => {
    const r = state.get(w);
    return r.convertError || r.verifyError || !r.verified;
  }).map((w) => {
    const r = state.get(w);
    return {
      wav: path.relative(AUDIO_DIR, r.wav).replace(/\\/g, '/'),
      webm: path.relative(AUDIO_DIR, r.webm).replace(/\\/g, '/'),
      convertError: r.convertError || null,
      verifyError: r.verifyError || null,
    };
  });

  const totalWavBytes = clips.reduce((s, w) => s + state.get(w).wavBytes, 0);
  const totalWebmBytes = clips.reduce((s, w) => s + state.get(w).webmBytes, 0);
  const ratio = totalWebmBytes ? totalWavBytes / totalWebmBytes : 0;

  const samples = clips.slice(0, 5).map((w) =>
    path.relative(AUDIO_DIR, toWebmPath(w)).replace(/\\/g, '/'));

  const report = {
    generatedAt: startedAt.toISOString(),
    finishedAt: new Date().toISOString(),
    ffmpeg: ffmpeg,
    settings: {
      codec: 'libopus',
      bitrate: `${TARGET_BPS}k`,
      container: 'webm',
      sourceSampleRateKept: true,
      maxDurationDeltaSeconds: MAX_DURATION_DELTA,
      concurrency: CONCURRENCY,
    },
    audioDir: AUDIO_DIR,
    expectedClips: EXPECTED_CLIPS,
    discoveredClips: clips.length,
    counts: {
      converted,
      skipped,
      reencoded,
      verified: clips.filter((w) => state.get(w).verified).length,
      failed: failures.length,
    },
    totals: {
      wavBytes: totalWavBytes,
      webmBytes: totalWebmBytes,
      wavMiB: Number((totalWavBytes / 1048576).toFixed(2)),
      webmMiB: Number((totalWebmBytes / 1048576).toFixed(2)),
      ratioWavToWebm: Number(ratio.toFixed(3)),
    },
    failures,
    samples,
    pass: failures.length === 0 && clips.length === EXPECTED_CLIPS,
  };

  fs.writeFileSync(REPORT_PATH, JSON.stringify(report, null, 2) + '\n');
  return report;
}

main().then((report) => {
  console.log('--- audio conversion summary ---');
  console.log(`converted: ${report.counts.converted}`);
  console.log(`skipped:   ${report.counts.skipped}`);
  console.log(`reencoded: ${report.counts.reencoded}`);
  console.log(`verified:  ${report.counts.verified}/${report.discoveredClips}`);
  console.log(`failed:    ${report.counts.failed}`);
  console.log(`WAV bytes:  ${report.totals.wavBytes} (${report.totals.wavMiB} MiB)`);
  console.log(`WEBM bytes: ${report.totals.webmBytes} (${report.totals.webmMiB} MiB)`);
  console.log(`ratio:      ${report.totals.ratioWavToWebm}x smaller`);
  console.log('samples:');
  for (const s of report.samples) console.log(`  - ${s}`);
  console.log(`report: ${REPORT_PATH}`);
  console.log(`RESULT: ${report.pass ? 'PASS' : 'FAIL'}`);
  if (!report.pass) process.exitCode = 1;
}).catch((err) => {
  console.error('Converter failed:', err && err.stack ? err.stack : err);
  process.exitCode = 1;
});

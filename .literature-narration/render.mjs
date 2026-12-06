import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const storyboards = runInNewContext(readFileSync("english-study-desk/set-text-storyboards.js", "utf8") + "\nsetTextStoryboards;");
const lessons = Object.entries(storyboards).flatMap(([book, chapters]) =>
  Object.entries(chapters).map(([number, shots]) => ({ book, number, shots })));
const batchCount = 8;
if (process.argv.includes("--check")) {
  let count = 0;
  for (const { shots } of lessons) {
    if (shots.length !== 4 || shots.some((shot) => !shot[3])) throw new Error("An incomplete storyboard was found");
    count += shots.length;
  }
  console.log(`${lessons.length} lessons and ${count} shots`);
  process.exit(0);
}

const batch = Number(process.argv[2]);
if (!Number.isInteger(batch) || batch < 0 || batch >= batchCount) throw new Error("Pass a batch number from 0 to 7");
const { KokoroTTS } = await import("kokoro-js");
const voice = "af_heart";
const rate = 24000;
const model = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", { dtype: "q8", device: "cpu" });
mkdirSync("recordings", { recursive: true });

for (const [i, lesson] of lessons.entries()) {
  if (i % batchCount !== batch) continue;
  const { book, number, shots } = lesson;
  const chunks = [];
  const points = [];
  let frames = 0;
  for (const [, , , narration] of shots) {
    const sentences = narration.split(/(?<=[.!?])\s+/);
    const offsets = [];
    const at = frames;
    for (const sentence of sentences) {
      offsets.push((frames - at) / rate);
      const spoken = sentence.replace(/\bEgeus\b/g, "Ee-jee-us").replace(/\bTheseus\b/g, "Thee-see-us");
      const { audio, sampling_rate: sampleRate } = await model.generate(spoken, { voice, speed: 1 });
      if (sampleRate !== rate || !audio?.length) throw new Error(`Empty narration in ${book} ${number}`);
      let first = 0;
      let last = audio.length;
      while (first < last && Math.abs(audio[first]) < .003) first++;
      while (last > first && Math.abs(audio[last - 1]) < .003) last--;
      if (first === last) throw new Error(`Silent narration in ${book} ${number}`);
      const start = Math.max(0, first - 480);
      const stop = Math.min(audio.length, last + 960);
      const pcm = Buffer.alloc((stop - start + 5760) * 2);
      for (let f = start; f < stop; f++) {
        if (!Number.isFinite(audio[f])) throw new Error("Non-finite audio");
        pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(audio[f], 1)) * 32767), (f - start) * 2);
      }
      chunks.push(pcm);
      frames += pcm.length / 2;
    }
    points.push({ starts: offsets, duration: (frames - at) / rate });
  }
  const sig = createHash("sha256").update(shots.map((shot) => shot[3]).join("\n")).digest("hex");
  const key = `${book}-${number.replace(".", "-")}-${sig.slice(0, 12)}`;
  const audio = `recordings/${key}.mp3`;
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "s16le", "-ar", String(rate), "-ac", "1",
    "-i", "pipe:0", "-af", "highpass=f=70,alimiter=limit=0.9:latency=1", "-c:a", "libmp3lame", "-b:a", "32k", audio],
  { input: Buffer.concat(chunks) });
  writeFileSync(`recordings/${book}-${number}.json`, JSON.stringify({ book, number, key, sig, voice, points }) + "\n");
  console.log(`${book} ${number}: ${Math.round(frames / rate)} seconds`);
}

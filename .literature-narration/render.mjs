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
const model = "kokoro-int8-multi-lang-v1_0";
execFileSync("python3", ["-m", "pip", "install", "--target", "/tmp/literature-speech", "--quiet", "sherpa-onnx==1.12.40", "imageio-ffmpeg==0.6.0"], { stdio: "inherit" });
execFileSync("curl", ["-fLsS", "--retry", "3", "https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/" + model + ".tar.bz2", "-o", "/tmp/literature-model.tar.bz2"], { stdio: "inherit" });
execFileSync("tar", ["-xf", "/tmp/literature-model.tar.bz2"], { stdio: "inherit" });
mkdirSync("recordings", { recursive: true });

const payload = lessons.filter((_, i) => i % batchCount === batch).map(({ book, number, shots }) => ({
  book, number,
  sig: createHash("sha256").update(shots.map((shot) => shot[3]).join("\n")).digest("hex"),
  shots: shots.map((shot) => shot[3].split(/(?<=[.!?])\s+/)),
}));

execFileSync("python3", ["-c", String.raw`
import array
import json
import math
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, "/tmp/literature-speech")
import sherpa_onnx
from imageio_ffmpeg import get_ffmpeg_exe

root = Path(sys.argv[1])
model = next(root.glob("*.onnx"))
kokoro = sherpa_onnx.OfflineTtsKokoroModelConfig(
    model=str(model),
    voices=str(root / "voices.bin"),
    tokens=str(root / "tokens.txt"),
    data_dir=str(root / "espeak-ng-data"),
    lexicon=str(root / "lexicon-us-en.txt"),
)
config = sherpa_onnx.OfflineTtsConfig(
    model=sherpa_onnx.OfflineTtsModelConfig(kokoro=kokoro, num_threads=2)
)
assert config.validate()
narrator = sherpa_onnx.OfflineTts(config)
rate = 24000
for lesson in json.load(sys.stdin):
    book, number, sig = (lesson[k] for k in ("book", "number", "sig"))
    key = f"{book}-{number.replace('.', '-')}-{sig[:12]}"
    pcm = array.array("h")
    points = []
    for sentences in lesson["shots"]:
        at = len(pcm)
        starts = []
        for sentence in sentences:
            starts.append((len(pcm) - at) / rate)
            spoken = re.sub(r"\bTheseus\b", "Thee-see-us", re.sub(r"\bEgeus\b", "Ee-jee-us", sentence))
            audio = narrator.generate(spoken, sid=3, speed=1.0)
            samples = audio.samples
            if audio.sample_rate != rate or not samples or not all(map(math.isfinite, samples)):
                raise RuntimeError(f"Invalid audio in {book} {number}")
            audible = [i for i, value in enumerate(samples) if abs(value) >= .003]
            if not audible:
                raise RuntimeError(f"Silent line in {book} {number}")
            lo, hi = max(0, audible[0] - 480), min(len(samples), audible[-1] + 960)
            pcm.extend(round(max(-1, min(sample, 1)) * 32767) for sample in samples[lo:hi])
            pcm.extend([0] * 5760)
        points.append(dict(starts=starts, duration=(len(pcm) - at) / rate))
    if sys.byteorder != "little":
        pcm.byteswap()
    path = f"recordings/{key}.mp3"
    subprocess.run([get_ffmpeg_exe(), "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(rate), "-ac", "1",
                    "-i", "pipe:0", "-af", "highpass=f=70,alimiter=limit=0.9:latency=1", "-c:a", "libmp3lame",
                    "-b:a", "32k", path], input=pcm.tobytes(), check=True)
    Path(f"recordings/{book}-{number}.json").write_text(json.dumps(dict(
        book=book, number=number, key=key, sig=sig, voice="af_heart", points=points
    )) + "\n", encoding="utf8")
    print(f"{book} {number}: {len(pcm) / rate:.1f} seconds", flush=True)
`, model], { input: JSON.stringify(payload), stdio: ["pipe", "inherit", "inherit"] });

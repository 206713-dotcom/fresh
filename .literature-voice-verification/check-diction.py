from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import re
import subprocess
import tempfile
from urllib.request import urlretrieve

from faster_whisper import WhisperModel
from imageio_ffmpeg import get_ffmpeg_exe
import numpy as np

ROOT = Path(__import__("os").environ["SITE_ROOT"]) / "english-study-desk"
SAMPLES = [("hullabaloo", "1"), ("hullabaloo", "25"), ("midsummer", "2.1"), ("midsummer", "5.1")]
OLD_BASE = "https://raw.githubusercontent.com/206713-dotcom/fresh/537c135659e52f61c4263fa2a8ec05c633e9eade/.literature-narration/cleaned/"
nav = (ROOT / "set-text-player.js").read_text()
NEW_BASE = re.search(r'const setTextMedia = "([^"]+)"', nav)[1]
storyboards = json.loads(subprocess.check_output([
    "node", "-e", "const fs=require('node:fs');const vm=require('node:vm');"
    "const src=fs.readFileSync(process.argv[1],'utf8');"
    "process.stdout.write(JSON.stringify(vm.runInNewContext(src+'\\nsetTextStoryboards')))", str(ROOT / "set-text-storyboards.js")
]))
recordings = json.loads((ROOT / "set-text-recordings.js").read_text().removeprefix("const setTextRecordings = ").strip().removesuffix(";"))
model = WhisperModel("base.en", device="cpu", compute_type="int8", cpu_threads=3)

def words(text):
    return re.findall(r"[a-z]+", text.lower())

def errors(expected, actual):
    previous = list(range(len(actual) + 1))
    for i, token in enumerate(expected, 1):
        following = [i]
        for j, guess in enumerate(actual, 1):
            following.append(min(previous[j] + 1, following[-1] + 1, previous[j - 1] + (token != guess)))
        previous = following
    return previous[-1]

def retrieve(item):
    url, path = item
    urlretrieve(url, path)
    return path

before_total = after_total = word_total = 0
with tempfile.TemporaryDirectory() as tmp:
    downloads = []
    for book, unit in SAMPLES:
        key = recordings[book][unit]["key"]
        downloads.extend([
            (OLD_BASE + key.removesuffix("-clear") + ".mp3", Path(tmp) / f"{book}-{unit}-old.mp3"),
            (NEW_BASE + key + ".mp3", Path(tmp) / f"{book}-{unit}-new.mp3"),
        ])
    with ThreadPoolExecutor(max_workers=4) as executor:
        results = list(executor.map(retrieve, downloads))
    for i, (book, unit) in enumerate(SAMPLES):
        expected = words(" ".join(shot[3] for shot in storyboards[book][unit]))
        scores = []
        for path in results[i * 2:i * 2 + 2]:
            pcm = subprocess.check_output([
                get_ffmpeg_exe(), "-v", "error", "-i", str(path),
                "-ac", "1", "-ar", "16000", "-f", "f32le", "pipe:1",
            ])
            audio = np.frombuffer(pcm, dtype="<f4")
            segments, _ = model.transcribe(audio, language="en", beam_size=3, condition_on_previous_text=False)
            spoken = words(" ".join(part.text for part in segments))
            scores.append(errors(expected, spoken))
        before, after = scores
        before_total += before
        after_total += after
        word_total += len(expected)
        print(f"{book} {unit}: {before}/{len(expected)} word errors before, {after}/{len(expected)} after")
print(f"ASR WER across {word_total} words: {before_total / word_total:.2%} before, {after_total / word_total:.2%} after")

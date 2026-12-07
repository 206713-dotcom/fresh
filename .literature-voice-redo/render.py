import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

from imageio_ffmpeg import get_ffmpeg_exe
from kokoro import KPipeline
import numpy as np
import torch

RATE = 24000
VOICE = "af_heart"
SPEED = .94
MP3 = get_ffmpeg_exe()
PAUSE = np.zeros(round(RATE * .30), dtype=np.float32)
SENTENCES = re.compile(r"(?<=[.!?])\s+")
BASE = Path(".literature-voice-redo")
OUTPUT = Path(".literature-narration/clear-voice")
OUTPUT.mkdir(parents=True, exist_ok=True)

storyboards = json.loads(subprocess.check_output([
    "node", "-e", "const fs=require('node:fs'); const vm=require('node:vm'); "
    "const data=vm.runInNewContext(fs.readFileSync('english-study-desk/set-text-storyboards.js','utf8')+'\\nsetTextStoryboards'); "
    "process.stdout.write(JSON.stringify(data))"
]))
lessons = [(book, unit, shots) for book, guides in storyboards.items() for unit, shots in guides.items()]
if len(lessons) != 34:
    raise RuntimeError("Expected 34 Literature lessons")

torch.set_num_threads(2)
torch.set_num_interop_threads(1)
pipeline = KPipeline(lang_code="a", repo_id="hexgrad/Kokoro-82M", device="cpu")
pipeline.g2p.lexicon.golds.update({
    "egeus": "idʒˈiəs",
    "theseus": "θˈisiəs",
    "shahkot": "ʃˈɑkɑt",
    "sampath": "sˈʌmpət",
    "kulfi": "kˈʊlfi",
    "ammaji": "ˈɑmədʒi",
})


def synth(text):
    with torch.inference_mode():
        results = list(pipeline(text, voice=VOICE, speed=SPEED))
    if not results or any(res.audio is None for res in results):
        raise RuntimeError(f"Missing narration for {text!r}")
    return results


def samples(result):
    data = result.audio.detach().cpu().numpy().reshape(-1).astype(np.float32)
    if not len(data) or not np.isfinite(data).all() or max(abs(data)) < .03:
        raise RuntimeError("Voice rendered an inaudible segment")
    return data


def sentence_starts(text, sentences, result):
    """Locate each caption on the original Kokoro word timestamps."""
    if not result.tokens:
        return None
    target = [0]
    at = 0
    for sentence in sentences[1:]:
        at = text.index(sentence, at + len(sentences[len(target) - 1]))
        target.append(at)
    positions = []
    cursor = 0
    for token in result.tokens:
        if not token.text:
            continue
        location = text.find(token.text, cursor)
        # A skipped non-whitespace span means the source was transformed.
        if location < 0 or text[cursor:location].strip():
            return None
        cursor = location + len(token.text)
        if token.start_ts is not None:
            positions.append((location, token.start_ts))
    starts = [0.]
    for pointer in target[1:]:
        t = next((t for loc, t in positions if loc >= pointer), None)
        if t is None or t <= starts[-1]:
            return None
        starts.append(float(t))
    return starts


def keep_speech_edges(data, starts):
    signal = np.flatnonzero(np.abs(data) > .003)
    if not len(signal):
        raise RuntimeError("No voice signal found")
    first = max(0, int(signal[0]) - int(.05 * RATE))
    last = min(len(data), int(signal[-1]) + int(.085 * RATE))
    return data[first:last], [max(0., start - first / RATE) for start in starts]


def render_shot(text, sentences):
    results = synth(text)
    if len(results) == 1:
        data = samples(results[0])
        starts = sentence_starts(text, sentences, results[0])
        if starts is not None and starts[-1] < len(data) / RATE:
            data, starts = keep_speech_edges(data, starts)
            return np.concatenate([data, PAUSE]), starts, True
    chunks = []
    starts = []
    offset = 0
    for sentence in sentences:
        starts.append(offset / RATE)
        data = np.concatenate([samples(item) for item in synth(sentence)])
        data, _ = keep_speech_edges(data, [0.])
        chunks.extend([data, PAUSE])
        offset += len(data) + len(PAUSE)
    return np.concatenate(chunks), starts, False


def master(data, path):
    pcm = data.astype("<f4", copy=False).tobytes()
    ff = [MP3, "-nostdin", "-hide_banner", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "pipe:0"]
    measurement = subprocess.run(ff + [
        "-af", "highpass=f=66,loudnorm=I=-17:TP=-2:LRA=10:print_format=json",
        "-f", "null", "-"
    ], input=pcm, capture_output=True, check=True).stderr.decode()
    levels = json.loads(measurement[measurement.rfind("{"):measurement.rfind("}") + 1])
    volume = min(-1.4 - float(levels["input_tp"]), -17 - float(levels["input_i"]))
    subprocess.run(ff + [
        "-v", "error", "-y", "-af", f"highpass=f=66,volume={volume:.3f}dB",
        "-map_metadata", "-1", "-c:a", "libmp3lame", "-b:a", "96k", str(path)
    ], input=pcm, check=True)
    decoded = np.frombuffer(subprocess.check_output([
        MP3, "-v", "error", "-i", str(path), "-ar", str(RATE), "-ac", "1", "-f", "f32le", "pipe:1"
    ]), dtype="<f4")
    if abs(len(decoded) - len(data)) > RATE * .025 or np.max(np.abs(decoded)) >= .99:
        raise RuntimeError(f"Encoding changed duration or clipped: {path}")
    return len(decoded) / RATE


batch = int(sys.argv[1])
for i, (book, unit, shots) in enumerate(lessons):
    if i % 8 != batch:
        continue
    chunks = []
    points = []
    fluent = 0
    for _, _, _, text, *_ in shots:
        sentences = SENTENCES.split(text)
        data, starts, whole_shot = render_shot(text, sentences)
        if len(starts) != len(sentences) or any(next_start <= start for start, next_start in zip(starts, starts[1:])):
            raise RuntimeError(f"Incorrect caption alignment: {book} {unit}")
        fluent += int(whole_shot)
        points.append({"starts": starts, "duration": len(data) / RATE})
        chunks.append(data)
    sig = hashlib.sha256("\n".join(shot[3] for shot in shots).encode()).hexdigest()
    key = f"{book}-{unit.replace('.', '-')}-{sig[:12]}-clear"
    seconds = master(np.concatenate(chunks), OUTPUT / f"{key}.mp3")
    (OUTPUT / f"{book}-{unit}.json").write_text(json.dumps({
        "book": book, "number": unit, "key": key, "sig": sig, "points": points, "voice": VOICE,
    }) + "\n")
    print(f"{book} {unit}: {seconds:.2f}s, {fluent}/4 shots read as a continuous passage", flush=True)

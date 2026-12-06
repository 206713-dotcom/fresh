from array import array
from math import sqrt
from statistics import median
from pathlib import Path
import json
import subprocess

from imageio_ffmpeg import get_ffmpeg_exe
import numpy as np

FFMPEG = get_ffmpeg_exe()
SAMPLE_RATE = 24000
FILTER = (
    "highpass=f=85,afftdn=nr=19:nf=-38:gs=10,"
    "agate=threshold=0.022:ratio=2.4:range=0.10:attack=4:release=48"
)


def decode(path):
    return array("f", subprocess.check_output([
        FFMPEG, "-v", "error", "-i", str(path), "-ac", "1",
        "-ar", str(SAMPLE_RATE), "-f", "f32le", "pipe:1",
    ]))


def denoise(path, cleaned, original):
    raw = subprocess.check_output([
        FFMPEG, "-v", "error", "-i", str(path), "-af", FILTER,
        "-ac", "1", "-ar", str(SAMPLE_RATE), "-f", "f32le", "pipe:1",
    ])
    filtered = np.frombuffer(raw, dtype="<f4")
    dry = np.asarray(original)
    # Measure the filter's lookahead against three voiced sections before encoding.
    window, guard = 1600, 1600
    shifts = []
    for fraction in (.2, .45, .7):
        center = int(len(dry) * fraction)
        start = max(range(center - 4800, center + 4800, window),
                    key=lambda i: np.dot(dry[i:i+window], dry[i:i+window]))
        scores = np.correlate(filtered[start-guard:start+window+guard], dry[start:start+window], mode="valid")
        search = scores[guard + 570:guard + 631]
        shifts.append(int(search.argmax()) + 570)
    lag = int(median(shifts))
    if lag >= 0:
        aligned = filtered[lag:lag+len(dry)]
    else:
        aligned = np.pad(filtered, (-lag, 0))[:len(dry)]
    if len(aligned) < len(dry):
        aligned = np.pad(aligned, (0, len(dry) - len(aligned)))
    subprocess.run([
        FFMPEG, "-y", "-v", "error", "-f", "f32le", "-ar", str(SAMPLE_RATE), "-ac", "1",
        "-i", "pipe:0", "-c:a", "libmp3lame", "-b:a", "56k", str(cleaned),
    ], input=aligned.astype("<f4", copy=False).tobytes(), check=True)
    return lag


def frame_levels(samples, stride=480):
    return [
        sqrt(sum(sample * sample for sample in samples[start:start + stride]) / stride)
        for start in range(0, len(samples) - stride + 1, stride)
    ]


def verify(before, after, duration):
    # A lossy codec can add padding, but the caption timeline must stay in sync.
    assert abs(len(before) - len(after)) <= 576, "MP3 length changed"
    assert abs(len(after) / SAMPLE_RATE - duration) < .05, "MP3 disagrees with caption timings"
    assert max(map(abs, after)) < 1, "Cleaned audio clips"
    original = frame_levels(before)
    cleaned = frame_levels(after)
    active = [(a, b) for a, b in zip(original, cleaned) if a > .04]
    quiet = [(a, b) for a, b in zip(original, cleaned) if .0008 < a < .015]
    assert active, "Missing speech"
    speech_ratio = sum(b for _, b in active) / sum(a for a, _ in active)
    quiet_ratio = sum(b for _, b in quiet) / sum(a for a, _ in quiet) if quiet else None
    assert .65 < speech_ratio < 1.1, f"Unexpected speech level change: {speech_ratio:.2f}"
    return speech_ratio, quiet_ratio


source = Path("source/.literature-narration/recordings")
output = Path(".literature-narration/cleaned")
output.mkdir(parents=True, exist_ok=True)
tracks = sorted(source.glob("*.json"))
assert len(tracks) == 34, "Expected all 34 recordings"
ratios = []
for metadata in tracks:
    lesson = json.loads(metadata.read_text())
    name = lesson["key"] + ".mp3"
    original = source / name
    cleaned = output / name
    before = decode(original)
    lag = denoise(original, cleaned, before)
    speech, quiet = verify(before, decode(cleaned), sum(part["duration"] for part in lesson["points"]))
    if quiet is not None:
        ratios.append(quiet)
    print(f"{name}: lag={lag}, speech={speech:.2f}, quiet={quiet if quiet is None else round(quiet, 2)}", flush=True)

assert ratios and median(ratios) < .85, "Noise reduction did not lower typical quiet-section levels"
print(f"Median quiet-section RMS ratio: {median(ratios):.3f}")

from array import array
from math import sqrt
from pathlib import Path
import json
import subprocess

from imageio_ffmpeg import get_ffmpeg_exe

FFMPEG = get_ffmpeg_exe()
SAMPLE_RATE = 24000
FILTER = (
    "highpass=f=85,afftdn=nr=14:nf=-46:tn=1:gs=8,"
    "agate=threshold=0.011:ratio=2.4:range=0.08:attack=5:release=120"
)


def decode(path):
    return array("f", subprocess.check_output([
        FFMPEG, "-v", "error", "-i", str(path), "-ac", "1",
        "-ar", str(SAMPLE_RATE), "-f", "f32le", "pipe:1",
    ]))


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
for metadata in tracks:
    lesson = json.loads(metadata.read_text())
    name = lesson["key"] + ".mp3"
    original = source / name
    cleaned = output / name
    subprocess.run([
        FFMPEG, "-y", "-v", "error", "-i", str(original), "-af", FILTER,
        "-ac", "1", "-ar", str(SAMPLE_RATE), "-c:a", "libmp3lame", "-b:a", "56k",
        str(cleaned),
    ], check=True)
    speech, quiet = verify(decode(original), decode(cleaned), sum(part["duration"] for part in lesson["points"]))
    print(f"{name}: speech={speech:.2f}, quiet={quiet if quiet is None else round(quiet, 2)}", flush=True)

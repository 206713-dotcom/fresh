"""Replace the essay walkthrough audio and keep its existing visual cues in sync."""

import argparse
import json
from pathlib import Path
import re
import subprocess

from imageio_ffmpeg import get_ffmpeg_exe
from kokoro import KPipeline
import numpy as np
import torch

RATE = 24000
FPS = 30
FFMPEG = get_ffmpeg_exe()
VOICE = "af_heart"
SPEED = .94
PAUSE = np.zeros(round(RATE * .30), dtype="<f4")
CAPTION = re.compile(
    r"(?m)^(\d{2}:\d{2}:\d{2}\.\d{3}) --> (\d{2}:\d{2}:\d{2}\.\d{3})\n(.+?)(?=\n\s*\n|\Z)",
    re.S,
)


def timecode(seconds):
    ms = round(seconds * 1000)
    return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02}.{ms % 1000:03}"


def seconds(time):
    hours, minutes, rest = time.split(":")
    return 3600 * int(hours) + 60 * int(minutes) + float(rest)


def run_ffmpeg(*args, pcm=None):
    return subprocess.run(
        [FFMPEG, "-hide_banner", "-nostdin", "-y", *map(str, args)],
        input=pcm, capture_output=True, check=True,
    )


def synthesize(text, pipeline):
    with torch.inference_mode():
        results = list(pipeline(text, voice=VOICE, speed=SPEED))
    if not results or any(result.audio is None for result in results):
        raise RuntimeError(f"Missing recorded speech for {text!r}")
    speech = np.concatenate([result.audio.detach().cpu().numpy().reshape(-1) for result in results]).astype("<f4")
    signal = np.flatnonzero(np.abs(speech) > .003)
    if not len(signal) or not np.isfinite(speech).all():
        raise RuntimeError(f"Inaudible recording for {text!r}")
    first = max(0, int(signal[0]) - round(.05 * RATE))
    last = min(len(speech), int(signal[-1]) + round(.085 * RATE))
    return np.concatenate([speech[first:last], PAUSE])


def master(samples):
    level = run_ffmpeg("-f", "f32le", "-ar", RATE, "-ac", 1, "-i", "pipe:0",
        "-af", "highpass=f=66,loudnorm=I=-17:TP=-2:LRA=10:print_format=json",
        "-f", "null", "-", pcm=samples.tobytes()).stderr.decode()
    measured = json.loads(level[level.rfind("{"):level.rfind("}") + 1])
    gain = min(-1.4 - float(measured["input_tp"]), -17 - float(measured["input_i"]))
    return f"highpass=f=66,volume={gain:.3f}dB"


def verify(file, length, samples):
    # Validate the declared container and the decoded track before publication.
    desc = run_ffmpeg("-i", file, "-map", "0:v:0", "-frames:v", 1, "-f", "null", "-").stderr.decode()
    duration = re.search(r"Duration: (\d{2}:\d{2}:\d{2}\.\d+)", desc)
    if not duration or abs(length - seconds(duration[1])) > .10 or "Video: h264" not in desc:
        raise RuntimeError(f"Video duration or codec differs from the final captions: {file}")
    pcm = np.frombuffer(run_ffmpeg("-v", "error", "-i", file, "-map", "0:a:0",
        "-ar", RATE, "-ac", 1, "-f", "f32le", "pipe:1").stdout, dtype="<f4")
    if abs(len(pcm) - len(samples)) > RATE * .08 or not np.isfinite(pcm).all() or not .08 < np.max(np.abs(pcm)) < .99:
        raise RuntimeError(f"Audio track is incomplete, inaudible or clipped: {file}")


def render(captions, out, pipeline):
    cues = CAPTION.findall(captions.read_text())
    if not cues:
        raise RuntimeError(f"No timed narration in {captions}")
    clips, blocks, output_cues = [], [], ["WEBVTT\n"]
    cursor = 0
    for i, (start, end, text) in enumerate(cues):
        clip = synthesize(" ".join(text.split()), pipeline)
        # Round to complete video frames so the picture and speech end together.
        target_frames = int(np.ceil(len(clip) * FPS / RATE))
        clip = np.pad(clip, (0, target_frames * RATE // FPS - len(clip)))
        clips.append(clip)
        new_duration = target_frames / FPS
        pts = new_duration / (seconds(end) - seconds(start))
        # Map each original visual interval to its new spoken cue. This preserves
        # the sequence and timing within each original illustration.
        blocks.append(f"[0:v]trim=start={seconds(start):.3f}:end={seconds(end):.3f},"
                      f"setpts=(PTS-STARTPTS)*{pts:.12f},fps={FPS},"
                      f"tpad=stop_mode=clone:stop_duration=0.15,trim=end_frame={target_frames}[v{i}]")
        output_cues.append(f"{timecode(cursor / FPS)} --> {timecode((cursor + target_frames) / FPS)}\n{text.strip()}\n")
        cursor += target_frames
    samples = np.concatenate(clips).astype("<f4")
    graph = ";".join([*blocks, "".join(f"[v{i}]" for i in range(len(blocks))) + f"concat=n={len(blocks)}:v=1:a=0[v]"])
    video = out / (captions.stem + ".mp4")
    run_ffmpeg("-v", "error", "-i", captions.with_suffix(".mp4"), "-f", "f32le", "-ar", RATE, "-ac", 1,
        "-i", "pipe:0", "-filter_complex_threads", 2, "-filter_complex", graph, "-map", "[v]", "-map", "1:a:0",
        "-c:v", "libx264", "-crf", 21, "-preset", "fast", "-pix_fmt", "yuv420p", "-c:a", "aac",
        "-af", master(samples), "-b:a", "96k", "-ar", RATE, "-movflags", "+faststart", video,
        pcm=samples.tobytes())
    verify(video, cursor / FPS, samples)
    (out / captions.name).write_text("\n".join(output_cues))
    print(f"{video.name}: {cursor / FPS:.2f}s, {len(blocks)} synchronized narration and visual cues", flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("out", type=Path)
    parser.add_argument("batch", type=int, choices=range(3))
    args = parser.parse_args()
    inputs = sorted(args.source.glob("*.vtt"))
    if len(inputs) != 7:
        raise RuntimeError(f"Expected seven essay walkthroughs, found {len(inputs)}")
    args.out.mkdir(parents=True, exist_ok=True)
    torch.set_num_threads(2)
    torch.set_num_interop_threads(1)
    pipeline = KPipeline(lang_code="a", repo_id="hexgrad/Kokoro-82M", device="cpu")
    pipeline.g2p.lexicon.golds.update({
        "egeus": "idʒˈiəs", "theseus": "θˈisiəs", "shahkot": "ʃˈɑkɑt",
        "sampath": "sˈʌmpət", "kulfi": "kˈʊlfi", "ammaji": "ˈɑmədʒi",
    })
    for i, captions in enumerate(inputs):
        if i % 3 == args.batch:
            render(captions, args.out, pipeline)


if __name__ == "__main__":
    main()

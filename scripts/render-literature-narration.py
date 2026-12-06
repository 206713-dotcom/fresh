"""Render the Literature audio with Piper 1.4.1 and FFmpeg.

Pass the local en_GB-cori-medium.onnx file, with its matching .onnx.json next
to it. Use --guide for a single set text or --reference for essay videos.
"""
import argparse
import json
import re
import subprocess
from pathlib import Path

import numpy as np
import onnxruntime as ort
from piper import PiperVoice, SynthesisConfig
from piper.config import PiperConfig


ROOT = Path(__file__).resolve().parents[1] / "english-study-desk"
NARRATION = ROOT / "narration"
PRONUNCIATION = {
    "Egeus": "Ee-jee-us", "Theseus": "Thee-see-us", "Thisbe": "Thizbee",
    "Shahkot": "Shah-kot", "Kulfi": "Koolfee", "CMO": "C M O",
}
SENTENCES = re.compile(r"(?<=[.!?])\s+")
MASTER_FILTER = "highpass=f=70,loudnorm=I=-18:TP=-2:LRA=7"


def ffmpeg(*args, pcm=None, capture=False):
    return subprocess.run(
        ["ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-y", *args],
        input=pcm, capture_output=capture, check=True,
    ).stdout


def read_storyboards():
    output = subprocess.check_output([
        "node", "-e",
        """const fs = require('node:fs'), vm = require('node:vm');
        const source = fs.readFileSync(process.argv[1], 'utf8');
        console.log(JSON.stringify(vm.runInNewContext(source + '\\nsetTextStoryboards;')));""",
        ROOT / "set-text-storyboards.js",
    ])
    return json.loads(output)


def pad(seconds, rate):
    return np.zeros(round(seconds * rate), dtype="<f4")


def synthesize(voice, sentence, rate):
    spoken = re.sub(r"\b(" + "|".join(PRONUNCIATION) + r")\b",
                    lambda match: PRONUNCIATION[match[0]], sentence)
    spoken = re.sub(r"\bvs\.?\s", "versus ", spoken)
    chunks = list(voice.synthesize(spoken, SynthesisConfig(length_scale=1.02)))
    if not chunks or any(chunk.sample_rate != rate for chunk in chunks):
        raise ValueError(f"Invalid narration format for {sentence!r}")
    audio = np.concatenate([chunk.audio_float_array for chunk in chunks]).astype("<f4")
    audible = np.flatnonzero(np.abs(audio) >= .006)
    if not len(audible) or not np.all(np.isfinite(audio)):
        raise ValueError(f"Invalid narration signal for {sentence!r}")
    margin = round(rate * .035)
    trim_limit = round(rate * .2)
    begin = min(trim_limit, max(0, audible[0] - margin))
    end = max(len(audio) - trim_limit, min(len(audio), audible[-1] + margin))
    clip = audio[begin:end]
    fade = min(round(rate * .008), len(clip) // 2)
    if fade:
        ramp = np.arange(fade) / fade
        clip[:fade] *= ramp
        clip[-fade:] *= ramp[::-1]
    return clip


def render_storyboards(voice, rate, guide):
    storyboards = read_storyboards()
    if guide and guide not in storyboards:
        raise ValueError(f"Unknown guide: {guide}")
    for name, chapters in storyboards.items():
        if guide and guide != name:
            continue
        folder = NARRATION / name
        folder.mkdir(parents=True, exist_ok=True)
        for chapter, shots in chapters.items():
            clips = []
            tracks = []
            for _, _, _, script, *_ in shots:
                sentences = SENTENCES.split(script)
                starts = []
                frames = 0
                for index, sentence in enumerate(sentences):
                    clip = synthesize(voice, sentence, rate)
                    pause = .40 if index == len(sentences) - 1 else .31 if sentence.endswith(("?", "!")) else .22
                    breath = pad(pause, rate)
                    starts.append(frames / rate)
                    clips.extend((clip, breath))
                    frames += len(clip) + len(breath)
                tracks.append({"starts": starts, "duration": frames / rate})
            ffmpeg("-f", "f32le", "-ar", str(rate), "-ac", "1", "-i", "pipe:0",
                   "-af", MASTER_FILTER, "-ar", str(rate), "-ac", "1", "-c:a", "libmp3lame",
                   "-b:a", "48k", str(folder / f"{chapter}.mp3"),
                   pcm=np.concatenate(clips).tobytes())
            (folder / f"{chapter}.json").write_text(json.dumps(tracks, separators=(",", ":")) + "\n")
            print("Rendered", name, chapter, round(sum(track["duration"] for track in tracks)), "s", flush=True)


def timestamp(value):
    hour, minute, second = value.split(":")
    return int(hour) * 3600 + int(minute) * 60 + float(second)


def fit_cue(clip, frames, rate):
    # Keep the video and caption boundaries intact while preserving pitch.
    target = frames - round(rate * .08)
    tempo = len(clip) / target
    if len(clip) <= target:
        return clip, 1.0
    for _ in range(5):
        result = ffmpeg("-f", "f32le", "-ar", str(rate), "-ac", "1", "-i", "pipe:0",
                        "-af", f"atempo={tempo:.4f}", "-f", "f32le", "pipe:1",
                        pcm=clip.tobytes(), capture=True)
        fitted = np.frombuffer(result, dtype="<f4")
        if len(fitted) <= frames:
            return fitted, tempo
        tempo *= 1.05
    raise ValueError("Narration could not fit the caption cue.")


def render_reference(voice, rate):
    for captions in sorted((ROOT / "reference-videos").glob("*.vtt")):
        cues = re.findall(
            r"(?m)^(\d{2}:\d{2}:\d{2}\.\d{3}) --> (\d{2}:\d{2}:\d{2}\.\d{3})\n(.+?)(?=\n\s*\n|\Z)",
            captions.read_text(), flags=re.S,
        )
        if not cues:
            raise ValueError(f"No captions found in {captions.name}")
        full = pad(timestamp(cues[-1][1]), rate)
        max_tempo = 1.0
        for start, end, text in cues:
            left, right = (round(timestamp(value) * rate) for value in (start, end))
            clip, tempo = fit_cue(synthesize(voice, " ".join(text.split()), rate), right - left, rate)
            max_tempo = max(tempo, max_tempo)
            full[left:left + len(clip)] = clip
        video = captions.with_suffix(".mp4")
        output = video.with_suffix(".new.mp4")
        ffmpeg("-i", str(video), "-f", "f32le", "-ar", str(rate), "-ac", "1", "-i", "pipe:0",
               "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy",
               "-af", MASTER_FILTER, "-ar", str(rate), "-ac", "1", "-c:a", "aac",
               "-b:a", "64k", "-movflags", "+faststart", str(output), pcm=full.tobytes())
        output.replace(video)
        print("Rendered", video.name, "maximum cue tempo", round(max_tempo, 2), flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("model", type=Path)
    selection = parser.add_mutually_exclusive_group()
    selection.add_argument("--guide")
    selection.add_argument("--reference", action="store_true")
    args = parser.parse_args()
    config = PiperConfig.from_dict(json.loads(Path(str(args.model) + ".json").read_text()))
    session_options = ort.SessionOptions()
    session_options.intra_op_num_threads = 2
    session_options.inter_op_num_threads = 1
    session = ort.InferenceSession(str(args.model), session_options, providers=["CPUExecutionProvider"])
    voice = PiperVoice(session, config)
    if args.reference:
        render_reference(voice, config.sample_rate)
    else:
        render_storyboards(voice, config.sample_rate, args.guide)


if __name__ == "__main__":
    main()

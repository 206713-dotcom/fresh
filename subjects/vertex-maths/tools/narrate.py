"""Kokoro narration renderer for tools/narrate.mjs (reads its job file, writes mp3 + vtt + json per topic)."""
import json, os, subprocess, sys, tempfile
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

job = json.load(open(sys.argv[1]))
kdir = os.environ.get('KOKORO_DIR', '.kokoro')
k = Kokoro(os.path.join(kdir, 'kokoro-v1.0.onnx'), os.path.join(kdir, 'voices-v1.0.bin'))
SR = 24000
gap = float(job['gap'])

def ts(t):
    h, rem = divmod(t, 3600); m, s = divmod(rem, 60)
    return f"{int(h):02d}:{int(m):02d}:{s:06.3f}"

for topic in job['jobs']:
    pieces, beats, cues, t = [], [], [], 0.0
    for i, b in enumerate(topic['beats']):
        audio, sr = k.create(b['say'], voice=job['voice'], speed=1.0, lang='en-us')
        assert sr == SR
        audio = np.asarray(audio, dtype=np.float32)
        # trim leading/trailing near-silence, then speech = audio + the engine's gap
        nz = np.flatnonzero(np.abs(audio) > 0.004)
        if nz.size: audio = audio[max(0, nz[0] - 240): nz[-1] + 480]
        speech = round(len(audio) / SR + gap, 3)
        d = round(max(speech, b['min']) + b['try'], 3)
        pad = int(round(d * SR)) - len(audio)
        pieces.append(np.concatenate([audio, np.zeros(max(0, pad), dtype=np.float32)]))
        beats.append({'s': round(t, 3), 'd': d, 'speech': speech})
        cues.append(f"{i + 1}\n{ts(t)} --> {ts(t + speech - gap)}\n{b['say']}\n")
        t = round(t + d, 3)
    wav = os.path.join(tempfile.gettempdir(), f"{topic['id']}.wav")
    sf.write(wav, np.concatenate(pieces), SR, subtype='PCM_16')
    mp3 = os.path.join(job['out'], topic['id'] + '.mp3')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-ac', '1', '-b:a', '32k', mp3], check=True)
    os.remove(wav)
    open(os.path.join(job['out'], topic['id'] + '.vtt'), 'w').write('WEBVTT\n\n' + '\n'.join(cues))
    json.dump({'v': 1, 'voice': job['voice'], 'speed': 1.0, 'hash': topic['hash'], 'total': t, 'beats': beats},
              open(os.path.join(job['out'], topic['id'] + '.json'), 'w'), separators=(',', ':'))
    print(f"{topic['id']}: {len(beats)} beats, {t:.1f} s", flush=True)

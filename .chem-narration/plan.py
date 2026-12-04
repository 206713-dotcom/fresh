# Which lessons need a (new) recording: the script's signature differs from the one stored with the audio.
import json, os, re, sys
from pathlib import Path
cues = json.loads(Path('.chem-narration/cues.json').read_text())
dest = Path('subjects/chemistry/audio/vl')
todo = []
r = open('.chem-narration/render.mjs').read()
VOICE = re.search(r"VOICE = '([^']+)'", r).group(1); SPEED = float(re.search(r'SPEED = ([0-9.]+)', r).group(1))
for lid, x in cues.items():
    j = dest / f'{lid}.json'
    if not (j.exists() and (os.environ.get('SPARSE') or (dest / f'{lid}.mp3').exists()) and (lambda m: m.get('sig') == x['sig'] and m.get('voice') == VOICE and m.get('speed') == SPEED)(json.loads(j.read_text()))):
        todo.append(lid)
print(json.dumps(todo))

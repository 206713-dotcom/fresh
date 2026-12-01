# Which lessons need a (new) recording: the script's signature differs from the one stored with the audio.
import json, os, sys
from pathlib import Path
cues = json.loads(Path('.chem-narration/cues.json').read_text())
dest = Path('subjects/chemistry/audio/vl')
todo = []
for lid, x in cues.items():
    j = dest / f'{lid}.json'
    if not (j.exists() and (dest / f'{lid}.mp3').exists() and json.loads(j.read_text()).get('sig') == x['sig']):
        todo.append(lid)
print(json.dumps(todo))

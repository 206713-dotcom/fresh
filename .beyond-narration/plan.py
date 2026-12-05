# Which films need a (new) recording, grouped into render jobs: missing audio, or a script/voice/speed that changed.
import json, os, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
cues = json.loads((ROOT / '.beyond-narration/cues.json').read_text(encoding='utf-8'))
dest = ROOT / 'beyond/audio/films'
r = (ROOT / '.beyond-narration/render.mjs').read_text(encoding='utf-8')
VOICE = re.search(r"VOICE = '([^']+)'", r).group(1)
SPEED = float(re.search(r'SPEED = ([0-9.]+)', r).group(1))
todo = []
for name, x in cues.items():
    j = dest / f'{name}.json'
    ok = j.exists() and (os.environ.get('SPARSE') or (dest / f'{name}.mp3').exists())
    if ok:
        m = json.loads(j.read_text(encoding='utf-8'))
        ok = m.get('sig') == x['sig'] and m.get('voice') == VOICE and m.get('speed') == SPEED
    if not ok:
        todo.append(name)
SIZE = 8   # films per render job
print(json.dumps([' '.join(todo[i:i + SIZE]) for i in range(0, len(todo), SIZE)]))

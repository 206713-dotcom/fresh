# What every Beyond film's narration must say, read straight from beyond/films/*.json.
# Mirrors films.js: only scenes whose kind is in KINDS are played, so only those are recorded.
# Writes .beyond-narration/cues.json ({file: {key, sig, cues}}); plan.py then records only films whose words changed.
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
src = (ROOT / 'beyond/js/films.js').read_text(encoding='utf-8')
KINDS = re.findall(r"'([a-z]+)'", re.search(r'const KINDS = \[([^\]]+)\]', src).group(1))

def fnv(text):  # FNV-1a over code points; films.js computes the same value to check a recording still matches its script
    h = 0x811c9dc5
    for ch in text:
        h = ((h ^ ord(ch)) * 0x01000193) & 0xffffffff
    return format(h, '08x')

out = {}
for f in sorted((ROOT / 'beyond/films').glob('*.json')):
    for film in json.loads(f.read_text(encoding='utf-8')).get('films', []):
        if not film or not film.get('lecture') or not isinstance(film.get('scenes'), list):
            continue
        says = [(s.get('say') or '') for s in film['scenes'] if s and s.get('kind') in KINDS]
        if not says:
            continue
        key = film['lecture'] + '|' + (film.get('title') or 'Film')
        name = re.sub(r'[^a-z0-9-]+', '-', film['lecture'].lower()).strip('-') + '-' + fnv(key)[:6]
        out[name] = {'key': key, 'sig': fnv('\n'.join(says)), 'cues': says}
if len(out) < 10:
    sys.exit(f'only {len(out)} films found')
(ROOT / '.beyond-narration/cues.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print(len(out), 'films,', sum(len(x['cues']) for x in out.values()), 'scenes')

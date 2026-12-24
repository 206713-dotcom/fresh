set -eu
python3 - <<'PY'
import json
from pathlib import Path
cues = json.loads(Path('.beyond-narration/cues.json').read_text(encoding='utf-8'))
dest = Path('beyond/audio/films')
index = {}
for j in sorted(dest.glob('*.json')):
    if j.name == 'index.json':
        continue
    m = json.loads(j.read_text(encoding='utf-8')); x = cues.get(j.stem)
    if not x or m['sig'] != x['sig'] or len(m['d']) != len(x['cues']):
        continue                      # stale recording: the player falls back to the browser voice for this film
    assert (dest / f'{j.stem}.mp3').stat().st_size > 2000, j.stem
    index[x['key']] = {'f': j.stem, 's': m['sig'], 'd': m['d']}
(dest / 'index.json').write_text(json.dumps(index, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
print('indexed', len(index), 'of', len(cues), 'films')
PY
git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
for i in 1 2 3 4 5 6; do
  git fetch --depth=1 origin main
  git reset --mixed FETCH_HEAD
  git add -f beyond/audio/films .beyond-narration/cues.json
  git diff --cached --quiet && { echo "nothing new"; exit 0; }
  git commit -q -m "Beyond films: recorded narration"
  if git push origin HEAD:main; then exit 0; fi
  sleep $((i * 10))
done
git push origin HEAD:refs/heads/beyond-films-audio --force

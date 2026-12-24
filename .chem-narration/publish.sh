set -eu
python3 - <<'PY'
import json
from pathlib import Path
cues = json.loads(Path('.chem-narration/cues.json').read_text())
dest = Path('subjects/chemistry/audio/vl')
n = 0
for j in dest.glob('*.json'):
    m = json.loads(j.read_text()); x = cues.get(j.stem)
    assert x and m['sig'] == x['sig'] and len(m['d']) == len(x['cues']), j.stem
    assert (dest / f'{j.stem}.mp3').stat().st_size > 10000, j.stem
    n += 1
print('validated', n, 'tracks')
PY
git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
for i in 1 2 3 4 5 6; do
  git fetch --depth=1 origin main
  git reset --mixed FETCH_HEAD
  git add -f subjects/chemistry/audio/vl .chem-narration/cues.json
  git diff --cached --quiet && { echo "nothing new"; exit 0; }
  git commit -q -m "Chemistry video lessons: recorded narration"
  if git push origin HEAD:main; then exit 0; fi
  sleep $((i * 10))
done
git push origin HEAD:refs/heads/chem-vl-audio --force

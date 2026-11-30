set -eu
branch=codex/economics-prerecorded-narration
if git ls-remote --exit-code --heads origin "refs/heads/$branch" >/dev/null; then
  echo "Output branch already exists."
  exit 1
fi
python3 - <<'PY'
import hashlib, json
from pathlib import Path
catalogue = json.loads(Path('.narration-render/scripts.json').read_text())
dest = Path('subjects/economics/audio/lesson-narration')
assert len(catalogue) == 92
assert set(f.stem for f in dest.glob('*.mp3')) == catalogue.keys()
assert set(f.stem for f in dest.glob('*.json')) == catalogue.keys()
for lesson, cues in catalogue.items():
    manifest = json.loads((dest / f'{lesson}.json').read_text())
    key = hashlib.sha256(json.dumps(cues, ensure_ascii=False, separators=(',', ':')).encode()).hexdigest()
    assert manifest['signature'] == key, lesson
    stamps = manifest['times']
    assert len(stamps) == len(cues) + 1 and stamps[0] == 0, lesson
    assert all(0 < b-a < 45000 for a,b in zip(stamps,stamps[1:])), lesson
    assert (dest / f'{lesson}.mp3').stat().st_size > 1000, lesson
print(f'Validated {len(catalogue)} tracks and {sum(map(len, catalogue.values()))} captions.')
PY
git fetch --depth=1 origin "$BASE_SHA"
git reset --mixed FETCH_HEAD
cp .narration-render/changed/index.html subjects/economics/index.html
cp .narration-render/changed/site/lesson-video.js subjects/economics/site/lesson-video.js
git add subjects/economics/index.html subjects/economics/site/lesson-video.js
git add -f subjects/economics/audio/lesson-narration
git update-index --force-remove subjects/economics/site/lesson-narration-worker.js
git -c user.name="github-actions[bot]" -c user.email="41898282+github-actions[bot]@users.noreply.github.com" commit -m "Serve prerecorded narration in Economics lesson videos"
git push origin "HEAD:refs/heads/$branch"

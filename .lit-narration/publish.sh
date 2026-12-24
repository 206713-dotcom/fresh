# Adds the new recordings to the literature-video-audio branch (MP3s stay off main to keep Fresh small).
set -eu
ls out/*.json >/dev/null
for j in out/*.json; do test -s "${j%.json}.mp3"; done
git init -q pub && cd pub
git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
git remote add origin "https://x-access-token:${GITHUB_TOKEN}@github.com/${GITHUB_REPOSITORY}.git"
for i in 1 2 3 4 5; do
  if git fetch -q --depth=1 origin literature-video-audio; then git checkout -q -B audio FETCH_HEAD; else git checkout -q --orphan audio; git rm -rqf . 2>/dev/null || true; fi
  mkdir -p lit-video-audio && cp ../out/* lit-video-audio/
  git add lit-video-audio
  git diff --cached --quiet && { echo "nothing new"; exit 0; }
  git commit -qm "Literature video lessons: recorded narration"
  if git push -q origin HEAD:refs/heads/literature-video-audio; then git rev-parse HEAD; exit 0; fi
  sleep $((i * 10))
done
exit 1

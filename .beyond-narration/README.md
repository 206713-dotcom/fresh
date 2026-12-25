# The voice of the Beyond videos

The short films (`beyond/films/`), the long lessons (`beyond/vl/`) and the two Riemann films are all read by one voice:
`UK_George`, one of the voices built into Ming-3.0-tts 0.5b (github.com/inclusionAI/Ming-3.0-tts). It has an MIT licence, costs
nothing and needs no account. It was chosen in December 2026 over two others in it by measurements (what Whisper hears, a predicted listener score), not by ear.

A whole scene is spoken at once, not a sentence at a time, so the voice carries on from one sentence to the next as a
person's does. Every take is checked (the words are lined up with the sound, and Whisper writes down what it hears), and a take
that drops or garbles words is spoken again.

It runs on GitHub's machines, from the media repo (Junyi-chai/fresh-media, `.beyond-voice/` and its workflow **Beyond voice**):

1. Check the scripts: `node scripts/check-beyond.mjs`, and `node .beyond-narration/vl-check.mjs` for the long lessons.
2. `node .beyond-narration/plan.mjs <fresh-media>/.beyond-voice/plan.json` writes down everything whose recording is missing
   or no longer matches its words (`--all` for everything).
3. Push that file to a branch of fresh-media that the workflow runs on. The MP3s and the timing files come back to that branch.
4. Copy `.beyond-voice/made/json/` over this repo (it has the same folders) and commit it. MP3s never come here.
   Merge fresh-media first, then Fresh: the page only plays a recording whose words match, so nothing breaks in between.

`.beyond-voice/made/report-*.json` lists every take: what was asked, what was heard and how sure the match is.
Without a recording the device's own voice reads the video.

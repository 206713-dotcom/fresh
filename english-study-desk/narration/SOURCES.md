# Literature narration

The illustrated chapter and scene player uses Kokoro 82M v1.0 with the `af_heart` voice used by the Business lessons. The player uses full-precision Kokoro recordings with the American English Misaki pronunciation pipeline. Each lesson plays a prerecorded 96 kbps mono MP3. The timings in `set-text-recordings.js` follow the sentences in `set-text-storyboards.js` so the illustrations and captions stay in sync with the audio.

The seven essay reference videos also use prerecorded full-precision Kokoro audio with `af_heart`. Their original visuals and English captions are timed to the new recording.

The 34 chapter and scene video lessons (`lit-video.js`) also use Kokoro 82M v1.0 with `af_heart` at full precision. The workflow `.github/workflows/literature-video-narration.yml` records them from `.lit-narration/` and publishes one 64 kbps mono MP3 per video, with sentence timings, to the `literature-video-audio` branch, so the MP3s stay out of `main`. Each recording carries a signature of its script: a changed script falls back to the device voice until it is recorded again.

The archived Cori tracks are no longer played by the site, so their MP3s were taken out of this directory (they stay in the git history, last in commit 5e7f4e3); their timing files are still here. They use the Cori British English voice from [Piper Voices](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/cori/medium), rendered with Piper 1.4.1. The voice model card credits Cori Samuel’s LibriVox readings and the [Hi-Fi Multi-Speaker English TTS Dataset](https://www.openslr.org/109/) by NVIDIA, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

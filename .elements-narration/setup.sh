#!/usr/bin/env bash
# Installs Kokoro (kokoro-js) and the af_heart voice for render.mjs into $EL_NARR (default /home/user/elnarr).
set -euo pipefail
W="${EL_NARR:-/home/user/elnarr}"
mkdir -p "$W/deps" && (cd "$W/deps" && [ -f package.json ] || echo '{}' > package.json; npm install --no-audit --no-fund kokoro-js@1.2.1)
M="$W/models/onnx-community/Kokoro-82M-v1.0-ONNX"
for f in config.json tokenizer.json tokenizer_config.json onnx/model_quantized.onnx voices/af_heart.bin; do
  [ -s "$M/$f" ] || curl -fsSL --create-dirs -o "$M/$f" "https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/$f"
done
command -v ffmpeg >/dev/null || echo 'ffmpeg is needed too'

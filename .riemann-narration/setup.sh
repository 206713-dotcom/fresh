#!/usr/bin/env bash
# Installs Kokoro (kokoro-js) and the af_heart voice for render.mjs into $KOKORO (default /home/user/rhnarr).
set -euo pipefail
W="${KOKORO:-/home/user/rhnarr}"
mkdir -p "$W/deps" && (cd "$W/deps" && { [ -f package.json ] || echo '{}' > package.json; } && ONNXRUNTIME_NODE_INSTALL_CUDA=skip npm install --no-audit --no-fund --save-exact kokoro-js@1.2.1)
M="$W/models/onnx-community/Kokoro-82M-v1.0-ONNX"
for f in config.json tokenizer.json tokenizer_config.json onnx/model_quantized.onnx voices/af_heart.bin; do
  [ -s "$M/$f" ] || curl -fsSL --create-dirs -o "$M/$f" "https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/$f"
done
command -v ffmpeg >/dev/null || echo 'ffmpeg is needed too'

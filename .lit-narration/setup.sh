set -eu
export ONNXRUNTIME_NODE_INSTALL_CUDA=skip npm_config_onnxruntime_node_install_cuda=skip
cd "$(dirname "$0")"
mkdir -p ffmpeg deps models/onnx-community/Kokoro-82M-v1.0-ONNX/onnx models/onnx-community/Kokoro-82M-v1.0-ONNX/voices
curl -fLsS --retry 3 https://registry.npmjs.org/@ffmpeg-installer/linux-x64/-/linux-x64-4.1.0.tgz | tar xz --strip-components=1 -C ffmpeg
npm install --prefix deps --no-audit --no-fund --save-exact --onnxruntime-node-install-cuda=skip kokoro-js@1.2.1
model=onnx-community/Kokoro-82M-v1.0-ONNX
for asset in config.json tokenizer.json tokenizer_config.json onnx/model.onnx voices/af_heart.bin voices/am_fenrir.bin; do
  curl -fLsS --retry 3 "https://huggingface.co/$model/resolve/main/$asset" -o "models/$model/$asset"
done

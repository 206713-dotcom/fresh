set -eu
mkdir -p ffmpeg deps models/onnx-community/Kokoro-82M-v1.0-ONNX/onnx
curl -fLsS --retry 3 https://registry.npmjs.org/@ffmpeg-installer/linux-x64/-/linux-x64-4.1.0.tgz | tar xz --strip-components=1 -C ffmpeg
ONNXRUNTIME_NODE_INSTALL_CUDA=skip npm install --prefix deps --no-audit --no-fund --ignore-scripts --save-exact kokoro-js@1.2.1
model=onnx-community/Kokoro-82M-v1.0-ONNX
for asset in config.json tokenizer.json tokenizer_config.json onnx/model_quantized.onnx; do
  curl -fLsS --retry 3 "https://huggingface.co/$model/resolve/main/$asset" -o "models/$model/$asset"
done
ln -s ../subjects/economics source
node extract.cjs

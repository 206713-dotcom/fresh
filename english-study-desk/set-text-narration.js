const modelId = "onnx-community/Kokoro-82M-v1.0-ONNX";
const sdk = "https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js";
const voice = "af_heart";
let model, chain = Promise.resolve();

async function render({ index, text }) {
  try {
    const loadingModel = !model;
    if (loadingModel) {
      postMessage({ index, progress: "Loading the Economics narration voice. The first play may take a moment." });
      let reported = -10;
      model = import(sdk).then(({ KokoroTTS }) => KokoroTTS.from_pretrained(modelId, {
        dtype: "q8", device: "wasm",
        progress_callback: ({ status, file, progress }) => {
          if (status !== "progress" || !file?.endsWith(".onnx") || !Number.isFinite(progress)) return;
          const percent = Math.floor(progress / 10) * 10;
          if (percent <= reported) return;
          reported = percent;
          postMessage({ index, progress: `Downloading the narration voice… ${percent}%` });
        },
      }));
    }
    const narrator = await model;
    if (loadingModel) postMessage({ index, progress: "Preparing narration…" });
    const sampleRate = 24000;
    const pause = sampleRate / 5;
    const starts = [];
    const clips = [];
    let frames = 0;
    for (const sentence of text) {
      const spoken = sentence.replace(/\bEgeus\b/g, "Ee-jee-us")
        .replace(/\bTheseus\b/g, "Thee-see-us").replace(/\bCMO\b/g, "C M O");
      const { audio, sampling_rate } = await narrator.generate(spoken, { voice, speed: 1 });
      if (!audio?.length || sampling_rate !== sampleRate) throw new Error("Unexpected narration format.");
      starts.push(frames / sampleRate);
      clips.push(audio);
      frames += audio.length + pause;
    }
    const audio = new Float32Array(frames);
    clips.forEach((clip, i) => audio.set(clip, Math.round(starts[i] * sampleRate)));
    postMessage({ index, starts, sampleRate, audio }, [audio.buffer]);
  } catch (error) {
    model = undefined;
    postMessage({ index, error: String(error) });
  }
}

self.onmessage = ({ data }) => {
  chain = chain.then(() => render(data));
};

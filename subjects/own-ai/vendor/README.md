# What Mark with AI runs on

`../worker.mjs` loads these four files for Biology, Chemistry, Computer Science and Coordinated Science. Marking with AI stops working without them.

- `ort/`: onnxruntime-web 1.31.1 (MIT licence, in `ort/LICENSE`)
- `transformers/transformers.min.js`: Transformers.js 4.3.2 (Apache 2.0 licence, https://github.com/huggingface/transformers.js), for reading the tokenizer only

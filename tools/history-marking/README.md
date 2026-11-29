# History practice marking

The History page runs Qwen 2.5 3B on the learner’s device through WebGPU. The model identifies evidence and assesses it against the question, indicative marking guidance and rubric. The scoring layer checks evidence quotations, applies rubric caps and turns the placement into an estimated raw mark. The guided coursework research log has no set question or mark.

The website questions are original practice material. Each has its own indicative guidance. The Paper 1 and Paper 4 rules follow Cambridge’s published specimen rubrics. Paper 2 rules are adaptations because Cambridge uses task-specific levels. The first use downloads the on-device model. Student answers are sent to the local Web Worker.

## Calibration and checks

Run from the repository root with Node.js:

```sh
node tools/history-marking/train.mjs /tmp/history-calibration.jsonl
node tools/history-marking/check.mjs
```

The generator writes 1,000 distinct synthetic responses for each of ten task types, covering every raw mark from zero through the maximum for each training scale. The 10,000 samples are stylistic variants of 120 original, rubric-labelled anchors. They are correlated synthetic samples. The annotations come from rubric-based review of each anchor, and the generation step preserves the content that determines the mark. The examiner materials informed the weaker-answer anchors, source analysis checks and guidance. The generator produces the learned scoring weights shipped to the site.

The training fits the scoring layer. Qwen’s pretrained parameters are unchanged. The held-out benchmark checks raw scores for 20 separately written responses with hand-labelled evidence. It does not measure Qwen’s live evidence extraction or agreement with human examiners on real student answers.

## References used to design the rubrics and anchors

- [Cambridge IGCSE History 0470 syllabus for 2027–2028](https://www.cambridgeinternational.org/Images/721327-2027-2028-syllabus.pdf)
- [Cambridge Paper 1 specimen mark scheme](https://www.cambridgeinternational.org/Images/649597-2024-specimen-paper-1-mark-scheme.pdf)
- [Cambridge Paper 2 specimen mark scheme](https://www.cambridgeinternational.org/Images/649598-2024-specimen-paper-2-mark-scheme.pdf)
- [Cambridge Paper 4 specimen mark scheme](https://www.cambridgeinternational.org/Images/649599-2024-specimen-paper-4-mark-scheme.pdf)
- [June 2024 Principal Examiner Report](https://dynamicpapers.com/paper/2015/09/0470_s24_er/)
- Cambridge June 2024 Example Candidate Responses with examiner annotations for [Paper 1](https://studylib.net/doc/27694959/0470-example-candidate-responses-paper-1--for-examination...), [Paper 2](https://www.learnedguys.com/uploads/files/2068/2147_Example_Candidate_Responses_Paper_2_%28for_examination_from_2024%29.pdf) and [Paper 4](https://ru.scribd.com/document/840953584/0470-Example-Candidate-Responses-Paper-4-for-examination-from-2024)

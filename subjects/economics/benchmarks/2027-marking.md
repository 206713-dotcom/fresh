# 0455 marking benchmark

The original marker was tested in EcBiz Practice with WebGPU using the model distributed by the site at `4f6f140ce049105ebc1187632a7f0693bfe6d5ce`. Each sampled written question had ten original responses spanning zero to full marks. The responses include paraphrases, wrong causal directions, irrelevant technical vocabulary, and gibberish. The reference marks were assigned using the site's question-specific schemes and the Cambridge [2027 specimen mark scheme](https://www.cambridgeinternational.org/Images/718805-2027-specimen-paper-2-mark-scheme.pdf). The labels are benchmark judgments and have not been independently examiner-moderated. For 8-mark responses, the precise mark within a Cambridge level can differ between markers.

| Live baseline | Exact matches |
| --- | ---: |
| 2-mark definition | 5/10 |
| 4-mark explanation | 3/10 |
| 6-mark analysis | 5/10 |
| 8-mark discussion | 2/10 |
| Written subtotal (excluding numerical calculation) | 15/40 |
| 2-mark unemployment-rate calculation | 2/10 |
| 2-mark source identification | 6/10 |
| Paper 1 answer-key selections | 10/10 |

The written [fixture](2027-marker-baseline.json) gives each attempt as [reference mark, live mark, answer]. The first unemployment-rate group in [the calculation tests](../calculation-marker.test.mjs) is the same ten submissions. The live scores in order were 0, 2, 2, 2, 1, 2, 2, 2, 1, 1. The proposed scorer matched all ten and passed 35 additional calculation cases across the three annotated questions. The first ten rows of [the source-identification test](../source-item-marker.test.mjs) are live submissions, with original marks in order of 0, 1, 0, 1, 1, 1, 1, 1, 1, 1. The proposed scorer passed all ten and five additional identification cases. The test command from the repo root is `node --test subjects/economics/calculation-marker.test.mjs subjects/economics/source-item-marker.test.mjs`.

## Training trials

| Trial | Evaluation |
| --- | --- |
| Compact direct rubric prompt using the shipped Qwen GGUF weights via Transformers | 9/40 on the recorded written answers |
| 20-step low-rank fine-tuning of four attention layers to predict the mark | 12/40 on the recorded written answers (native model only) |
| 40-step ordinal fine-tuning | 47/56 on question-disjoint synthetic 4- and 8-mark items, 11/40 on the recorded written answers |
| 60-step low-rank fine-tuning to recognise individual marking points | 15/40 exact total marks on a separate synthetic 2-, 4-, and 6-mark question holdout (90/140 point decisions) |
| Existing 1.5B Qwen Economics adapter with concise rubric prompt | 15/40 on the recorded written answers |

The native trials isolate the language model. The live browser results also include EcBiz's relevance, entailment, and rubric logic. The trials do not support replacing the written marker or claiming 95% marking accuracy. The calculation change uses explicit results and method rules from the three question schemes. The identification scorer uses the named resources in its source and counts each resource once. Diagram images use a separate marker and are outside this benchmark.

## Follow-up trials on unseen questions

The [transfer set](2027-written-transfer-cases.json) contains 40 synthetic reference responses with ten attempts per question. The four IDs refer to the Economics exam practice bank. Each pair is `[expected mark, answer]`. The set covers poverty definitions, the budget balance in a recession, currency appreciation, and household insulation subsidies. These are working reference marks, with no independent examiner moderation. The transfer answers were kept out of model fitting and threshold selection.

| Follow-up method | 2-mark | 4-mark | 6-mark | 8-mark | Exact total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Direct scoring with the underlying shipped model | 4/10 | 2/10 | 2/10 | 1/10 | 9/40 |
| 20-step low-rank fine-tune | 4/10 | 3/10 | 2/10 | 3/10 | 12/40 |
| 40-step low-rank fine-tune | 3/10 | 3/10 | 1/10 | 3/10 | 10/40 |
| Calibrated checks for individual marking points, with scheme dependencies | 7/10 | 3/10 | 3/10 | — | 13/30 |
| Discussion level selection followed by marking within the level | — | — | — | 2/10 | 2/10 |

On the separate 40-answer point-marking holdout, evidence calibration improved exact total marks from 11/40 to 24/40. A classifier using internal Qwen representations and additional training cases scored 23/40 on that same holdout. The discussion trial selected the correct level on 5/10 transfer answers and the correct exact mark on 2/10. None of these results supports changing the browser's written model.

A larger local model is the next experiment. The local shell could not reach the model host, the browser download did not complete, and the Mac system model returned errors before scoring any answer. On a network-enabled executor, run a larger quantized model on both frozen sets before any further tuning. Treat both sets as comparison sets once their results have informed tuning, then use new question IDs and independently checked reference marks for final validation.

## Re-running the written benchmark

The checker exports 80 cases without their reference marks. Supply a JSON object that maps each case ID to the model's predicted whole mark.

```sh
python3 subjects/economics/benchmarks/score-written-benchmark.py --manifest
python3 subjects/economics/benchmarks/score-written-benchmark.py --predictions predictions.json
```

The checker reports exact accuracy separately for every mark type in each set. Missing, malformed and out-of-range marks count as misses. It exits successfully only if every group reaches 95%. Each group currently has ten responses, so one error puts that group below the threshold. These two sets are regression sets. A final accuracy claim also requires new questions and independently checked reference marks.

## Discussion feature experiment

A separately trained ordinal classifier based on answer structure and overlap with the mark scheme achieved 150/150 exact marks on question-disjoint answers from the original synthetic generator. It scored 2/10 on each of the two recorded 8-mark questions and 0/3 on the archived examiner-marked examples reserved for testing. A simple word-count baseline scored 115/150 on the generator's test set. The generator's test score therefore provides weak evidence of marking real explanations or discussions.

## Twenty-minute training window

Two local adapters trained during the window. The 1.5B adapter used a mixed corpus balanced across the four question types. It completed 139 optimizer steps, with step 120 chosen on development accuracy. The discussion-specific 0.5B adapter used 36 newly written development responses, existing training examples and a loss that rewards correct Cambridge bands alongside exact marks. It completed 317 steps, with step 160 chosen on a separate development set.

| Evaluation | 2-mark | 4-mark | 6-mark | 8-mark | Exact total |
| --- | ---: | ---: | ---: | ---: | ---: |
| General adapter, original regression set | 5/10 | 5/10 | 3/10 | 3/10 | 16/40 |
| General adapter, fresh questions | 6/10 | 3/10 | 3/10 | 3/10 | 15/40 |
| Discussion adapter, original regression set | n/a | n/a | n/a | 2/10 | 2/10 |
| Discussion adapter, fresh question | n/a | n/a | n/a | 5/10 | 5/10 |
| Discussion adapter, archived examiner examples | n/a | n/a | n/a | 0/3 | 0/3 |

The discussion adapter placed 7/10 fresh answers in the correct band, with 5/10 exact marks. Two additional short-answer calibration variants scored 10/30 and 9/30 on the fresh short-answer set. The original set includes a scarcity definition whose stem occurs in the general training pool, so its result is a regression comparison. A formatting-normalized check found no matching question stems in the fresh set. Fresh references are synthetic and have no independent examiner moderation.

The written benchmark checker rejected the general adapter. Neither adapter qualifies for release.

## Thirty-minute training window on 4 December 2026

Qwen3.5-4B and Qwen3.5-9B ran locally in llama.cpp using Q4_K_M model files. The 4B model marked all 80 benchmark answers with the question-specific scheme. Training fitted scoring calibrators on the frozen models’ mark probabilities. It used synthetic responses and newly written discussion examples. The recovered examiner records contained marks and comments without full responses, so they were excluded from fitting.

| 4B method and benchmark | 2-mark | 4-mark | 6-mark | 8-mark | Exact total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Direct scoring, original | 8/10 | 3/10 | 3/10 | 3/10 | 17/40 |
| Direct scoring, transfer | 9/10 | 4/10 | 6/10 | 3/10 | 22/40 |
| Calibrated on synthetic development, original | 3/10 | 3/10 | 2/10 | 6/10 | 14/40 |
| Calibrated on synthetic development, transfer | 7/10 | 2/10 | 2/10 | 4/10 | 15/40 |
| Separate calibration choice by question type, original | 5/10 | 3/10 | 2/10 | 6/10 | 16/40 |
| Separate calibration choice by question type, transfer | 10/10 | 2/10 | 2/10 | 4/10 | 18/40 |
| Calibration selected by leaving out whole questions, original | 8/10 | 3/10 | 2/10 | 6/10 | 19/40 |
| Calibration selected by leaving out whole questions, transfer | 9/10 | 4/10 | 3/10 | 4/10 | 20/40 |
| 4B for short answers and 9B specialist for discussions, original | 8/10 | 3/10 | 3/10 | 4/10 | 18/40 |
| 4B for short answers and 9B specialist for discussions, transfer | 9/10 | 4/10 | 6/10 | 5/10 | 24/40 |
| 4B for short answers and development-selected discussion scorer, original | 8/10 | 3/10 | 3/10 | 6/10 | 20/40 |
| 4B for short answers and development-selected discussion scorer, transfer | 9/10 | 4/10 | 6/10 | 8/10 | 27/40 |

The 4B calibrators used 80 fitting responses and 41 synthetic development responses. The additional grouped comparison held out each of the 24 synthetic questions in turn before refitting the chosen calibration on 121 responses. Both recorded benchmark sets were excluded from fitting and model selection. Direct 4B scoring correctly awarded zero to 18 of 19 zero-mark answers and under-marked 39 of its 41 misses. Typical misses were omitted marks for correct causal links, and discussion marks below the level supported by the answer.

For discussions, Cambridge’s 2027 specimen scheme uses levels 1–2, 3–5 and 6–8, with zero for no creditworthy content. The results below measure both exact marks and level agreement, counting zero as its own category.

| 8-mark method | Original exact | Original level | Transfer exact | Transfer level |
| --- | ---: | ---: | ---: | ---: |
| Qwen3.5-4B direct | 3/10 | 5/10 | 3/10 | 5/10 |
| Calibrated checks for arguments on both sides | 4/10 | 7/10 | 4/10 | 5/10 |
| Answer-length comparison | 5/10 | 6/10 | 5/10 | 6/10 |
| Qwen3.5-9B with discussion guidance | 4/10 | 5/10 | 4/10 | 5/10 |
| Qwen3.5-9B with a calibrated level decision | 4/10 | 8/10 | 5/10 | 8/10 |
| Qwen3.5-9B with explicit level anchors | 3/10 | 6/10 | 4/10 | 6/10 |
| Model and calibration selected on discussion development | 6/10 | 8/10 | 8/10 | 8/10 |

The 9B calibration pass collected 27 fitting responses and 9 development responses. The calibrator matched 6/9 development marks compared with 4/9 for direct scoring.

The model-combination experiment used the 18 discussion training answers scored by both models. Development selection chose only the 9B mark probabilities with a calibrator that included answer length and mark-scheme overlap. It matched 8/9 discussion development marks.

The [discussion checkpoint](2027-discussion-calibration.json) includes the fitted coefficients and all 80 marks from the combined 4B short-answer and calibrated 9B discussion trial. The written benchmark checker rejected that trial.

A separate question about education spending and unemployment compared responses of varying length, including an extended incorrect response and a concise developed response. The frozen discussion checkpoint matched 0/6 exact marks and 3/6 levels and produced 6 marks.

The DeBERTa evidence scorer matched 8/30 transfer marks across the three short-answer types. Giving more training weight to paired correct paraphrases and wrong near-matches improved that to 10/30. A further pairwise training objective also scored 10/30. On the 8-mark transfer item, argument evidence matched 4/10 exact marks and answer length alone matched 5/10. These outcomes show that high scores on the synthetic development data give weak evidence of agreement on a new question.

The best candidate fell short of the exact-mark threshold across both recorded sets. Each set contains one question per mark type, and the synthetic reference marks still need independent examiner review. The checkpoint is confined to the draft pull request.

## Further thirty-minute training window on 4 December 2026

The [written audit](2027-unseen-written-audit.json) uses 84 responses on 12 new questions, with three questions at each maximum mark. Each question includes attempts across its whole mark range. The audit includes plausible misconceptions, off-topic jargon, correct paraphrases, and answers that omit steps in an economic mechanism. Its notes and reference marks were written against the [2027 specimen scheme](https://www.cambridgeinternational.org/Images/718805-2027-specimen-paper-2-mark-scheme.pdf) and still need independent examiner moderation.

| Short-answer method | 2-mark | 4-mark | 6-mark | Exact total |
| --- | ---: | ---: | ---: | ---: |
| Qwen3.5-4B, direct whole mark | 17/18 | 8/18 | 6/21 | 31/57 |
| Qwen3.5-4B, criterion decisions and scheme dependencies | 15/18 | 11/18 | 6/21 (14 graded) | 32/57 |
| Qwen2.5-0.5B after point-evidence fine-tuning | 10/18 | 6/18 | 6/21 | 22/57 |

| Discussion method | Exact mark | Cambridge level |
| --- | ---: | ---: |
| Qwen3.5-9B, direct whole mark | 0/27 (4 graded) | 0/27 |
| Qwen3.5-9B, previous discussion checkpoint | 1/27 (4 graded) | 3/27 |
| Qwen3.5-9B, argument depth and evaluation rule | 4/27 (12 graded) | 6/27 |
| Initial Qwen2.5-0.5B discussion scorer | 3/27 | 3/27 |
| Qwen2.5-0.5B after contrastive discussion fine-tuning | 6/27 | 12/27 |

The point-evidence LoRA used 217 training answers, including 18 paired valid paraphrases and misleading near-matches. It completed 537 updates, and step 140 matched 8/10 development marks. It matched 173/234 individual marking points on the audit.

Direct 4B scoring awarded zero on 12/12 short-answer zero-mark references. It under-marked 26 responses and over-marked 0.

The discussion LoRA used 63 training answers. Pairs included long incorrect responses and concise developed discussions. It completed 104 updates, and development results selected step 75. The selected weights matched 0/3 exact marks and 0/3 levels on the archived examiner-marked discussion examples.

Memory contention and timed-out requests limited the local 9B coverage to 4/27 answers for direct discussion marking and 12/27 for structured scoring. Missing predictions count as misses in the table.

This audit provides a transfer comparison beyond the previous two regression sets. The completed checks fell short of consistent 95% exact agreement across mark types. The results and audit stay in the draft pull request.

## Browser discussion preview

Economics Practice offers an opt-in 8-mark discussion marker using the exported Qwen2.5-0.5B LoRA at step 75. First use downloads about 676 MB. The adapter runs on the student's device. The standard marker supplies feedback and the model answer, and handles a fallback if the preview cannot return a mark.

The Q8 base with the FP16 GGUF adapter matched 7/27 exact reference marks in native llama.cpp and reproduced 19/27 of the PyTorch checkpoint's raw grades. The exported adapter also returned a whole mark in a browser smoke test.

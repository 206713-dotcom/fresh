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

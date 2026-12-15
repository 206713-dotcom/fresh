# Split Check — 0264 Migration Re-check (Splits A, B, C)

Date/time: 15 December 2026, 14:47 MPST
Scope: `split-a.csv` (old 0450 chapter 2.3, 802 items), `split-b.csv` (old 0450 chapter 3.4, 645 items), `split-c.csv` (old 0450 chapter 6.2, 1,169 items).

## Method

- **Headline sample**: 30 rows per split, spread across every destination code present in each CSV. Quotas per destination (and fallback/non-fallback stratification where a destination held both) are recorded in the per-split tables below.
- **Deterministic sampling**: rows grouped by `proposed_new_code`, sorted by `id`; pools shuffled with a seeded **mulberry32** PRNG and Fisher–Yates (seed = base + ASCII(split letter): Split A = 264100 + 65 = **264165**, Split B = 264200 + 66 = **264266**, Split C = 264300 + 67 = **264367**); destination order was sorted lexicographically; fallback and non-fallback pools were drawn separately in destinations containing both. A fresh RNG stream ran across destinations in that order.
- **Text read**: for every sampled row, the full item was loaded from `data/mcq-section{2,3,6}.json` (`question`, `options`, `correctAnswer`, `explanation` for understanding only) or `data/paper1.json` (full `scenario_stem` and every `questions[].question_text`). Judgement used **only** the MCQ `question` or the Paper 1 `scenario_stem`, with the last sentence of a Paper 1 stem taking priority; options, explanations, mark schemes and model answers were never used to decide the match.
- **Standard applied**: RIGHT = proposed code is the best 0264 fit for the stem under the stated destination list and priority rules (official 0264 titles/outcomes in `data/syllabus-static.json`, including Split C's rule that 4.3 is only for sustainable/sustainability/recycling/renewable and waste/packaging/reuse/landfill belong to 6.3); WRONG = another allowed destination is clearly better or the code is plainly indefensible; ARGUABLE = defensible either way, or the stem spans two topics and priority could go either way. Error rate = wrong / sample size; **PASS threshold is <= 10%** (wrong+arguable reported separately for information).
- **Supplementary small-destination audit**: because small buckets concentrate errors, every row of Split A destinations 2.2.1 (33), 2.2.4 (31) and 2.4 (28), every row of Split B destinations 3.3.5 (15) and 3.3.1 (17), and every row of Split C destination 6.2.3 (39, stem screen) were additionally read. Every one of the 155 Split C 4.3 stems was also screened. Supplementary findings are reported separately and then combined with the headline sample.

## Summary — headline 30-row sample

| Split | Sample size | Right | Wrong | Arguable | Error rate % | Verdict (PASS/FAIL) |
|---|---:|---:|---:|---:|---:|---|
| A — old 2.3 Recruitment, selection and training | 30 | 29 | 1 | 0 | 3.3% | **PASS** |
| B — old 3.4 Marketing strategy | 30 | 24 | 3 | 3 | 10.0% | **PASS** (at threshold) |
| C — old 6.2 Environmental and ethical issues | 30 | 20 | 5 | 5 | 16.7% | **FAIL** |

Wrong+arguable: A 1/30 = 3.3%; B 6/30 = 20.0%; C 10/30 = 33.3%.

### Summary including mandatory small-destination supplementary audit

| Split | Total unique rows audited | Right | Wrong | Arguable | Error rate % | Verdict (PASS/FAIL) |
|---|---:|---:|---:|---:|---:|---|
| A | 113 | 101 | 6 | 6 | 5.3% | **PASS** |
| B | 56 | 46 | 6 | 4 | 10.7% | **FAIL** |
| C | 30 formal (+155 4.3 stems screened) | 20 | 5 | 5 | 16.7% | **FAIL** |

---

## Split A — old 0450 2.3 "Recruitment, selection and training" (802 items)

### Headline sample quotas and results by destination

| Destination | Items in split | Quota | Right | Wrong | Arguable |
|---|---:|---:|---:|---:|---:|
| 2.1.1 | 372 (339 keyword + 33 fallback) | 9 (6 keyword + 3 fallback) | 9 | 0 | 0 |
| 2.1.2 | 80 | 4 | 3 | 1 | 0 |
| 2.1.3 | 258 | 8 | 8 | 0 | 0 |
| 2.2.1 | 33 | 3 | 3 | 0 | 0 |
| 2.2.4 | 31 | 3 | 3 | 0 | 0 |
| 2.4 | 28 | 3 | 3 | 0 | 0 |
| **Total** | **802** | **30** | **29** | **1** | **0** |

### Wrong rows (headline sample)

| id | proposed code | correct 0264 code | why (stem words) |
|---|---|---|---|
| P1_U2_MCQ_1439 | 2.1.2 | 2.4 | Stem is purely an absenteeism-rate calculation: "1,560 days lost through sickness absence... 150 staff, each contracted to work 260 days... What was the absenteeism rate?" Absenteeism is the 2.4.1 well-motivated-workforce indicator ("reduced absenteeism"); "contracted" is a false positive for 2.1.2 employment contracts. |

### Arguable rows (headline sample)

None.

### Supplementary small-destination audit — all rows of 2.2.1, 2.2.4, 2.4

| Destination | Rows audited | Right | Wrong | Arguable |
|---|---:|---:|---:|---:|
| 2.2.1 | 33 (all) | 30 | 3 | 0 |
| 2.2.4 | 31 (all) | 31 | 0 | 0 |
| 2.4 | 28 (all) | 20 | 2 | 6 |

Supplementary wrong rows:

| id | proposed code | correct 0264 code | why (stem words) |
|---|---|---|---|
| P1_U2_MCQ_025 | 2.2.1 | 2.1.1 | "needs to hire a part-time weekend counter assistant... Which advertising medium is most appropriate" — recruitment advertising, not part-time employment terms. |
| P1_U2_MCQ_1551 | 2.2.1 | 2.1.1 | "needs six temporary warehouse operatives... asks a local employment agency to find them. Which recruitment method is this?" — recruitment method (employment agency). |
| P1_U2_MCQ_174 | 2.2.1 | 2.1.1 | "needs eight part-time cashiers... Where is the most cost-effective place to advertise?" — recruitment advertising. |
| P1_SET_1739 | 2.4 | 2.1.1 | Questions are "Define 'curriculum vitae'", "selection methods... for watchmakers", "drawbacks... of relying on CVs", "paid work trials instead of interviews" — selection; labour turnover is stem context only. |
| P1_U2_MCQ_388 | 2.4 | 2.1.2 | "54-year-old... passed over for promotion... manager stating 'we want a younger face'... Which law has been breached?" — age-discrimination employment law, not motivation. |

Supplementary arguable rows (all appraisal-definition/purpose items, defensible as 2.4 performance/motivation or 2.1.3 development/training needs): P1_SET_1673, P1_SET_1943, P1_U2_MCQ_1263, P1_U2_MCQ_1843, P1_U2_MCQ_1915, P1_U2_MCQ_1955. (The previous check's P1_U2_MCQ_1451 remains arguable on the same basis.)

### Previously wrong ids re-verified (6/6 fixed)

| old wrong id | previous issue | new code | verdict |
|---|---|---|---|
| P1_SET_1711 | 2.4 → recruitment | 2.1.1 | **RIGHT** (external recruitment/agency questions) |
| P1_SET_1847 | 2.1.3 → retention/motivation | 2.4 | **RIGHT** (staff retention, mentor, completion payment) |
| P1_SET_4127 | 2.1.3 → selection | 2.1.1 | **RIGHT** (psychometric tests vs structured interviews) |
| P1_SET_4183 | 2.1.3 → selection | 2.1.1 | **RIGHT** (job advertisement vs skills test) |
| P1_U2_MCQ_178 | 2.2.1 → selection | 2.1.1 | **RIGHT** (drawback of unstructured interviews) |
| P1_U2_MCQ_286 | 2.1.1 → unfair dismissal | 2.1.2 | **RIGHT** (dismissal for union membership = unfair dismissal) |

---

## Split B — old 0450 3.4 "Marketing strategy" (645 items)

### Headline sample quotas and results by destination

| Destination | Items in split | Quota | Right | Wrong | Arguable |
|---|---:|---:|---:|---:|---:|
| 3.1.2 | 59 | 4 | 4 | 0 | 0 |
| 3.1.4 | 56 | 4 | 3 | 0 | 1 |
| 3.3.1 | 17 | 3 | 3 | 0 | 0 |
| 3.3.4 | 52 | 3 | 2 | 0 | 1 |
| 3.3.5 | 15 | 3 | 2 | 1 | 0 |
| 3.3.6 | 252 (81 keyword + 171 fallback) | 6 (3 keyword + 3 fallback) | 3 | 2 | 1 |
| 3.3.7 | 129 | 4 | 4 | 0 | 0 |
| 3.4 | 65 | 3 | 3 | 0 | 0 |
| **Total** | **645** | **30** | **24** | **3** | **3** |

### Wrong rows (headline sample)

| id | proposed code | correct 0264 code | why (stem words) |
|---|---|---|---|
| P1_SET_2174 | 3.3.6 | 3.1.4 | Stem turns on choosing a target group: "target retired cruise passengers... or younger city-break travellers"; Q a is "Define 'market segment'" — segmentation/targeting, not marketing strategy. |
| P1_SET_4648 | 3.3.6 | 3.1.4 | Stem/Q a explicitly test "geographic segmentation": "coastal-themed range for those shops... target local tastes"; "Define 'geographic segmentation'" — location segmentation. |
| P1_U3_MCQ_354 | 3.3.5 | 3.3.1 | Stem asks why widen Place "as the product transitions from 'Introduction' into 'Growth' and 'Maturity'" — product life cycle/distribution, not ecommerce; "online marketplaces" is only one outlet. |

### Arguable rows (headline sample)

| id | proposed code | alternative | note |
|---|---|---|---|
| P1_U3_MCQ_226 | 3.1.4 | 3.3.6 | Stem explicitly "selects... millennials as its target segment" (3.1.4, higher priority) but then aligns packaging, pricing, e-commerce and influencer campaigns and asks "What has the brand created?" (integrated marketing strategy, 3.3.6). |
| P1_SET_2286 | 3.3.4 | 3.3.5 | Stem: "plans £31,000 of promotion in the online lessons channel"; Q a "Define 'e-commerce'" and Q b use of "the online lessons channel" — promotion spend (3.3.4) vs ecommerce (3.3.5). |
| P1_SET_2328 | 3.3.6 | 3.3.4 | Stem: "spent £6,000 on a local campaign of posters and tasting days... decide whether to repeat the campaign"; Q a "Define 'marketing objective'" — promotion campaign evaluation vs marketing strategy. |

### Supplementary small-destination audit — all rows of 3.3.5 and 3.3.1

| Destination | Rows audited | Right | Wrong | Arguable |
|---|---:|---:|---:|---:|
| 3.3.5 | 15 (all) | 11 | 4 | 0 |
| 3.3.1 | 17 (all) | 16 | 0 | 1 |

Supplementary wrong rows:

| id | proposed code | correct 0264 code | why (stem words) |
|---|---|---|---|
| P1_SET_4432 | 3.3.5 | 3.3.7 (alt. 3.3.1) | Sells online, but the decision is "a subscription box for current gardeners" vs "opening a weekend stall in downtown Seattle... a second city" — market entry/product choice, not ecommerce. |
| P1_SET_4604 | 3.3.5 | 3.3.7 | "must choose between selling the same shoes to runners in Tanzania or launching a clothing range" — entering a new country market (market development), not ecommerce. |
| P1_SET_4676 | 3.3.5 | 3.1.4 (alt. 3.3.6) | "wants to reach offices as new customers... target offices rather than buy more online ads" — targeting a new customer segment; online orders/ads are context only. |
| P1_U3_MCQ_354 | 3.3.5 | 3.3.1 | Same row as headline (product life cycle/Place strategy, not ecommerce). |

Supplementary arguable row: P1_U3_MCQ_1398 (3.3.1 vs 3.4 — eco-friendly packaging claim with coal-powered aluminium; brand reputation risk vs misleading-promotion legal controls).

### Previously wrong ids re-verified (10/10 fixed)

| old wrong id | new code | verdict |
|---|---|---|
| P1_U3_MCQ_1008 | 3.3.5 | **RIGHT** (online store widens geographic reach = ecommerce benefit) |
| P1_U3_MCQ_1460 | 3.4 | **RIGHT** (unsupported "50% cheaper" advert = misleading promotion/legal controls) |
| P1_U3_MCQ_1704 | 3.1.4 | **RIGHT** (leisure/conference/wedding groups = segmentation) |
| P1_U3_MCQ_1720 | 3.1.4 | **RIGHT** (focus on gym-goers aged 18–25 = targeting a segment) |
| P1_U3_MCQ_1772 | 3.3.4 | **RIGHT** (loyalty/reward scheme to retain repeat customers; 3.3.4 sales-promotion reward schemes) |
| P1_U3_MCQ_1872 | 3.1.2 | **RIGHT** (monitoring market growth = understanding market changes) |
| P1_U3_MCQ_1968 | 3.1.4 | **RIGHT** (niche targeting within allowed codes; 3.1.3 mass/niche is not an allowed Split B destination) |
| P1_U3_MCQ_488 | 3.3.7 | **RIGHT** (foreign distributor drawback entering German market) |
| P1_U3_MCQ_605 | 3.1.2 | **RIGHT** (adapt strategy as tastes/competitors/PLC change = market changes) |
| P1_U3_MCQ_930 | 3.4 | **RIGHT** (refund/repair/replacement for faulty goods = consumer law) |

---

## Split C — old 0450 6.2 "Environmental and ethical issues" (1,169 items)

### Headline sample quotas and results by destination

| Destination | Items in split | Quota | Right | Wrong | Arguable |
|---|---:|---:|---:|---:|---:|
| 4.3 | 155 | 6 | 1 | 3 | 2 |
| 6.2.3 | 39 | 4 | 4 | 0 | 0 |
| 6.3 | 437 (319 keyword + 118 fallback) | 9 (5 keyword + 4 fallback) | 6 | 1 | 2 |
| 6.4 | 317 | 6 | 6 | 0 | 0 |
| 6.5 | 221 | 5 | 3 | 1 | 1 |
| **Total** | **1,169** | **30** | **20** | **5** | **5** |

### Wrong rows (headline sample)

| id | proposed code | correct 0264 code | why (stem words) |
|---|---|---|---|
| P1_U6_MCQ_069 | 4.3 | 6.3 | Stem: "collects used glass milk bottles... washes and sterilises them, and refills them... without melting the glass down. Which sustainable practice..." — this is **reuse**, which the brief assigns to 6.3 (4.3 is limited to sustainable/sustainability/recycling/renewable); "sustainable" in the question wording is a false positive. |
| P1_U6_MCQ_324 | 4.3 | 6.3 | Stem: "environmental waste hierarchy, why is 'preventing/reducing' packaging waste at the design stage better than 'recycling' used packaging?" — packaging waste/waste hierarchy belongs to 6.3 under the brief's rule. |
| P1_U6_MCQ_1395 | 4.3 | 6.4 | Stem: "claims its jeans are 'sustainable' but publishes no fibre data, supplier audits or emissions figures. Which response by a journalist..." — unsubstantiated green claim / honesty-in-marketing ethical issue, not a method of sustainable production. |
| P1_U6_MCQ_304 | 6.3 | 6.2.3 | Stem: "charges tuition fees... earning £1.2 million... also reduces local youth crime and welfare costs by £400,000... How are these two figures classified?" — private vs external benefit, the exact 6.2.3 outcome. |
| P1_U6_MCQ_721 | 6.5 | 6.4 | Stem: "How do non-governmental organisations (NGOs) and certification bodies (such as Fairtrade or Rainforest Alliance) help ethical businesses?" — independent standards, audits and certification marks supporting ethical claims (6.4.1), not pressure-group influence on business decisions. |

### Arguable rows (headline sample)

| id | proposed code | alternative | note |
|---|---|---|---|
| P1_SET_3447 | 4.3 | 6.3 | Certified/recycled paper sourcing decision: 4.3.1 sustainable sourcing vs 6.3.1 response to environmental certification/regulation. |
| P1_U6_MCQ_1365 | 4.3 | 6.2.3 | £900,000 water recycling unit cuts river pollution but reduces dividend: conflict of shareholder return vs community environmental interest (external cost/benefit) vs 4.3.1 disadvantage of sustainable investment. |
| P1_SET_5956 | 6.3 | 4.3 | Drip irrigation to cut water use in drought; Q a "Define 'sustainability'": 4.3.1 sustainable production/using fewer resources vs 6.3.1 depletion/response to environmental issue. |
| P1_U6_MCQ_679 | 6.3 | 4.3 | Circular vs linear economy ("reused, repaired, remanufactured, and recycled"): 4.3 sustainable production/recycling vs 6.3 environmental issues/waste. |
| P1_U6_MCQ_871 | 6.5 | 6.4 | Business joins multi-stakeholder initiative with NGOs, trade unions and competitors on deforestation/garment safety: 6.5 pressure-group/NGO collaboration vs 6.4 response to ethical issues. |

### Supplementary screening note (C)

All 39 stems in 6.2.3 were screened; all are external/social cost-benefit items and none looked misrouted (the 4 sampled were right). Screening all 155 stems in 4.3 found widespread over-routing beyond the headline sample: many 4.3 rows concern environmental taxes/regulations, landfill, packaging or certification (e.g. P1_SET_3538 landfill tax; P1_SET_3552 carbon tax/packaging; P1_U6_MCQ_1244 plastic packaging tax; P1_U6_MCQ_1583 packaging-recyclability law), which belong to 6.3 (or 6.4/6.2.3) under the brief's restrictions, not 4.3. This reinforces the FAIL.

### Previously wrong ids re-verified (5/5 fixed)

| old wrong id | new code | verdict |
|---|---|---|
| P1_SET_5732 | 6.4 | **RIGHT** (cramped cages/ethical consumerism/free-range welfare audit = ethical issue) |
| P1_SET_5753 | 6.4 | **RIGHT** (illegal recruitment fees/modern slavery = ethical issue) |
| P1_SET_5777 | 6.4 | **RIGHT** (ethical advertising to children = ethical issue) |
| P1_U6_MCQ_1389 | 6.4 | **RIGHT** (supplier safety records vs ethical code/reputational risk) |
| P1_U6_MCQ_1571 | 6.4 | **RIGHT** (tax avoidance/transparent tax practices = ethical issue) |

---

## Structural checks / anomalies

Scripted checks over all three CSVs (no file changes):

- **Counts and CSV integrity**: A 802 rows, B 645, C 1,169; every row has exactly 5 fields (`id,old_code,proposed_new_code,matched_keyword,fallback`); no duplicate ids within or across splits; every id resolves to an MCQ in `data/mcq-section{2,3,6}.json` or a Paper 1 `scenario_id` in `data/paper1.json`; `old_code` matches the item's `chapter` prefix on every row.
- **Allowed codes**: no missing ids and no disallowed destination code in any split. Split C contains **no 4.2** (destinations are 4.3, 6.2.3, 6.3, 6.4, 6.5 only).
- **Fallback flag consistency**: all `fallback=yes` rows use the fallback destination and `matched_keyword="fallback"`: A 33 (all 2.1.1), B 171 (all 3.3.6), C 118 (all 6.3). All `fallback=no` rows have a non-empty, non-"fallback" keyword. No flag mismatches. (Non-fallback keyword matches can also land on the fallback code: A 2.1.1 has 339 keyword rows; B 3.3.6 has 81; C 6.3 has 319 — expected, not an anomaly.)
- **Distribution changes vs previous check**: fallback counts fell from 87/375/314 to **33/171/118**. Destination totals are now: A 2.1.1 372, 2.1.2 80, 2.1.3 258, 2.2.1 33, 2.2.4 31, 2.4 28; B 3.1.2 59, 3.1.4 56, 3.3.1 17, 3.3.4 52, 3.3.5 15, 3.3.6 252, 3.3.7 129, 3.4 65; C 4.3 155, 6.2.3 39, 6.3 437, 6.4 317, 6.5 221.
- **Remaining systematic issues**: Split A small buckets still contain keyword false positives ("part time" → recruitment advertising; "appraisal" → discrimination; "labour turnover" → selection case) and appraisal items are arguable; Split B 3.3.5 is badly over-matched by "online selling"/"online store" (4/15 wrong, including 3 Paper 1 market/product-development cases); Split C 4.3 is over-broad (reuse, packaging waste, greenwashing and regulation/tax items) and 6.5 catches NGO/certification items that belong to 6.4.

## Final verdict

- **Split A**: **PASS** (headline 1/30 = 3.3%; including small-bucket audit 6/113 = 5.3%). May be applied; fixing the 5 supplementary wrong ids (3 in 2.2.1, 2 in 2.4) is recommended before applying, and the 7 appraisal items should be reviewed as arguable.
- **Split B**: **FAIL overall** (headline 3/30 = 10.0% sits exactly at the threshold, but the mandatory small-destination audit adds 3 more wrong rows in 3.3.5: combined 6/56 = 10.7%, and 3.3.5 alone is 4/15 = 26.7% wrong). Do not apply without correcting 3.3.5 (and reviewing the 3.3.6/3.3.1/3.3.4 edge cases).
- **Split C**: **FAIL** (5/30 = 16.7% wrong; 10/30 including arguable). Do not apply; 4.3/6.5 routing rules need further tightening.
- **Previously wrong ids**: **21/21 now fixed** (A 6/6, B 10/10, C 5/5).

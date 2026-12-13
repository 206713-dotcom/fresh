# Fresh Geography: topics and case studies (design)

Asked for by Linze, 13 December 2026. Approved in conversation.

## Why
Students need one place to revise Cambridge IGCSE Geography 0460 as examined from 2027 (syllabus for 2027–2029),
above all the "detailed specific examples" (the old case studies) behind the long answers on Papers 1 and 2.
The school will say later which examples it teaches; until then students choose.

## What
- A Geography site at subjects/geography/ in the existing cartographic look (geography-theme.css colours).
  subjects/geography.html forwards there. Back-to-Fresh button. GIS Points for quick practice.
- **Topics**: the syllabus's ten topics (rivers, coasts, ecosystems, tectonic hazards, climate change, populations,
  towns and cities, development, economies, resource provision), notes for every syllabus point, key terms,
  quick questions (try first, then reveal), and the case studies that belong to each topic.
- **Case studies**: the 16 detailed specific examples the syllabus asks for, with three choices each (48).
  "My case studies": a student picks one per example (saved in the browser); the school's picks can become the default later.
- Each case study: fact box, a locator map, the syllabus's own bullet points as headings, "Learn the numbers"
  recall questions, one exam-style question with a levels mark scheme and a model answer, and its sources.
- Planner: Geography sessions link to the matching topic sections and tick from the quick questions.

## Accuracy (the owner's priority)
Every number and claim carries a source (USGS, UN agencies, World Bank, governments, BBC, Reuters and the like),
found by web search while writing. A second, separate pass checks each case study against its sources.
Where sources disagree, the page gives the range and the date. Nothing without a source is published.
Each page has Report a mistake.

## Approaches considered
1. Static HTML page per topic and case study: simple, but 58 pages to keep consistent. Rejected.
2. One small app with the content as data files (one per topic, one per case study) and a checker: chosen.
   Content is easy to check by script (every fact has a source) and to swap when the school gives its list.
3. Extending the old single geography.html: too small a base. Rejected.

## Non-goals
No video lessons, no AI marking, no accounts. Skills and coursework (Component 3 / Paper 4) come later.

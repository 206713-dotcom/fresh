/* Fresh IELTS: what the lesson site (subjects/ielts) and the Test Room (subjects/ielts-test) share.
   - the raw score to band tables for Listening and Academic Reading (approximate: the real conversion moves a little from test to test)
   - how the overall band is rounded
   - which lesson to study for each kind of question, and each Writing and Speaking criterion
   - the saved test results (localStorage "ielts.results", newest first, in this browser only)
   window.IELTSShared = { band, need, overall, half, STUDY, lessonFor, results, saveResult, KEY } */
(function (root) {
  'use strict';
  // [lowest raw score, band]
  const L = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [11, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1], [0, 0]];
  const R = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1], [0, 0]];
  const table = skill => (skill === 'R' ? R : L);
  const band = (skill, raw) => table(skill).find(r => raw >= r[0])[1];
  // the fewest right answers (out of 40) that reach a band
  const need = (skill, b) => { const t = table(skill).filter(r => r[1] >= b); return t.length ? t[t.length - 1][0] : 40; };
  // to the nearest half band; a quarter rounds up (6.25 → 6.5, 6.75 → 7)
  const half = x => Math.floor(x * 2 + 0.5) / 2;
  const overall = bands => { const v = bands.filter(b => typeof b === 'number'); return v.length ? half(v.reduce((a, b) => a + b, 0) / v.length) : null; };

  /* what to study: the lesson for each kind of question in the Test Room, and for each criterion.
     Each entry: [lesson id, what to say about it]. The build check (build.mjs) makes sure every id is a real lesson. */
  const STUDY = {
    'L:form': ['l-2-1', 'form, note and table completion'], 'L:note': ['l-2-1', 'form, note and table completion'], 'L:table': ['l-2-1', 'form, note and table completion'],
    'L:sentence': ['l-2-1', 'sentence completion'], 'L:short': ['l-2-1', 'short answers'], 'L:summary': ['l-2-1', 'summary completion'],
    'L:flow': ['l-2-1', 'flow chart completion'], 'L:map': ['l-2-4', 'labelling a map or plan'], 'L:mcq': ['l-2-2', 'multiple choice'], 'L:multi': ['l-2-2', 'choosing two answers'], 'L:match': ['l-2-3', 'matching'], 'L:features': ['l-2-3', 'matching'],
    'L:spelling': ['l-3-2', 'spelling, numbers and names'], 'L:traps': ['l-3-1', 'distractors and corrections'], 'L:predict': ['l-1-2', 'predicting before you listen'],
    'R:tfng': ['r-2-1', 'True, False, Not Given'], 'R:ynng': ['r-2-1', 'Yes, No, Not Given'], 'R:headings': ['r-2-2', 'matching headings'],
    'R:info': ['r-2-3', 'matching information'], 'R:features': ['r-2-3', 'matching features'], 'R:match': ['r-2-3', 'matching'],
    'R:sentence': ['r-2-4', 'sentence completion'], 'R:summary': ['r-2-4', 'summary completion'], 'R:note': ['r-2-4', 'note completion'], 'R:table': ['r-2-4', 'table completion'], 'R:form': ['r-2-4', 'completion'],
    'R:flow': ['r-2-4', 'flow chart completion'], 'R:wordlist': ['r-2-4', 'a summary with a list of words'], 'R:endings': ['r-2-4', 'matching sentence endings'],
    'R:short': ['r-2-5', 'short answers'], 'R:mcq': ['r-2-5', 'multiple choice'], 'R:multi': ['r-2-5', 'multiple choice'],
    'R:time': ['r-1-1', 'sharing your time between the passages'], 'R:speed': ['r-1-2', 'skimming and scanning'],
    'W1:TA': ['w-1-1', 'Task 1: the overview and the main features'], 'W1:data': ['w-1-2', 'Task 1: trends and comparisons'],
    'W1:process': ['w-1-3', 'Task 1: processes and maps'],
    'W2:TR': ['w-2-1', 'Task 2: answering every part of the question'], 'W2:dev': ['w-2-2', 'Task 2: planning and developing paragraphs'], 'W2:frame': ['w-2-3', 'Task 2: introductions and conclusions'],
    'W:CC': ['w-3-1', 'coherence and cohesion'], 'W:LR': ['g-1-1', 'collocation and paraphrase'], 'W:GRA': ['g-2-2', 'the grammar errors that hold the band down'], 'W:range': ['g-2-1', 'complex sentences'],
    'S:FC': ['s-1-5', 'fluency'], 'S:P1': ['s-1-2', 'Part 1 answers'], 'S:P2': ['s-1-3', 'the long turn'], 'S:P3': ['s-1-4', 'Part 3 discussion'],
    'S:LR': ['g-1-2', 'topic vocabulary'], 'S:GRA': ['g-2-1', 'complex sentences']
  };
  const lessonFor = key => STUDY[key] || null;

  const KEY = 'ielts.results';
  function results() { try { const v = JSON.parse(root.localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function saveResult(r) { const all = results().filter(x => x.id !== r.id); all.unshift(r); try { root.localStorage.setItem(KEY, JSON.stringify(all.slice(0, 30))); } catch (e) { } return r; }

  const api = { band, need, overall, half, STUDY, lessonFor, results, saveResult, KEY };
  root.IELTSShared = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

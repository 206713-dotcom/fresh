/* Fresh A Level: the subjects whose A Level course is written here, each in its own site's colours.
   { id, home: the address of its IGCSE lessons, swap: false where the site's bar has IGCSE and A Level side by side, name, code, board,
     full: its drawings are whole scenes that fill their place, the others stand on a ground of the subject's world; hue, hue2, years, say: the sentence under the title, tones: the colour of each topic in order (then round again), figs: it has drawings (figs/<id>.js), papers: [name, time, marks, what it covers],
     art: the site's own drawings by name (AL_ART below): the header's, the two cards' and one for each topic in order; a+b is a row }
   Chemistry, Physics, Mathematics, Further Mathematics and Sociology teach A Level on their own pages. */
window.AL_SUBJECTS = [
  { id: 'biology', home: '#biology', name: 'Biology', code: '9700', board: 'Cambridge International', hue: '#22703f', hue2: '#b0562c', years: 'exams 2028 to 2030', figs: true,
    say: 'From the molecule to the biosphere, one step deeper.', tones: '#1e6e48 #a8421c #6a3d9c #0f6b72 #35589c #a03258 #2f7a34 #b0303a #2c6a9e #86472c #5b45a6',
    art: { head: 't02+t17+t09', cards: 'cards', test: 'paper', topics: 't02 t04 t05 t03 films t17 t08 t09 t11 t15 t10 t12 t06 t13 t14 t16 t18 t01 t21' },
    papers: [['Paper 1', '1 h 15 min', 40, 'Multiple choice on topics 1 to 11'], ['Paper 2', '1 h 15 min', 60, 'AS structured questions on topics 1 to 11'], ['Paper 3', '2 h', 40, 'Advanced practical skills, in the laboratory'], ['Paper 4', '2 h', 100, 'A Level structured questions on topics 12 to 19'], ['Paper 5', '1 h 15 min', 30, 'Planning, analysis and evaluation']] },
  { id: 'economics', home: '#economics', swap: false, name: 'Economics', code: '9708', board: 'Cambridge International', hue: '#17634a', hue2: '#a8741c', years: 'exams 2026 to 2028', figs: true,
    say: 'The same town after dark: sharper models, bigger questions.', tones: '#17634a #a8431f #6a4aa0 #1f6488 #9c3f5c #0f6e74',
    art: { head: 'town', cards: 'jar', test: 'ledger', topics: 'ppc market tax growth bank harbour factory scales notes target globe' },
    papers: [['Paper 1', '1 h', 30, 'AS: multiple choice'], ['Paper 2', '2 h', 60, 'AS: one data response, one micro essay and one macro essay'], ['Paper 3', '1 h 15 min', 30, 'A Level: multiple choice'], ['Paper 4', '2 h', 60, 'A Level: one data response and two essays']] },
  { id: 'business', home: '#business', swap: false, name: 'Business', code: '9609', board: 'Cambridge International', hue: '#1f5a3c', hue2: '#a8741c', years: 'exams 2026 to 2028', figs: true,
    say: 'From one bakery to a head office: think like the board.', tones: '#1f6240 #ad4526 #5a4a9c #1f6488 #9c3554',
    art: { head: 's2+l1-2+l5-4', cards: 'flashcards', test: 'quiz', topics: 's1 s2 s3 s4 s5 s6 l2-2 l3-1 l4-2 l4-3' },
    papers: [['Paper 1', '1 h 15 min', 40, 'AS: short answers and one two-part essay'], ['Paper 2', '1 h 30 min', 60, 'AS: two data response questions'], ['Paper 3', '1 h 45 min', 60, 'A Level: decision-making, on one case study'], ['Paper 4', '1 h 15 min', 40, 'A Level: strategy, two essay questions on one case study']] },
  { id: 'computer-science', home: '#/', name: 'Computer Science', code: '9618', board: 'Cambridge International', hue: '#0d7a68', hue2: '#4a5fc0', years: 'exams 2027 to 2029', figs: true,
    say: 'Under the lid: how the machine really does it.', tones: '#0a7566 #0b6a8c #276f38 #4650ac #1b5cb4 #4f6a14 #a44217 #8d3672 #0a5f86 #ab2f45',
    art: { head: '6', cards: 'cards', test: 'test', topics: '1 2 10 3 4 class notes 9 7 guided 8 python tools 5 exam 4 class 6 7 8' },
    papers: [['Paper 1', '1 h 30 min', 75, 'AS theory: topics 1 to 8'], ['Paper 2', '2 h', 75, 'AS problem-solving and programming in pseudocode: topics 9 to 12'], ['Paper 3', '1 h 30 min', 75, 'A Level theory: topics 13 to 20'], ['Paper 4', '2 h 30 min', 75, 'A Level practical, on a computer, in Java, Visual Basic or Python: topics 19 and 20']] },
  { id: 'geography', full: true, home: '#geography', name: 'Geography', code: '9696', board: 'Cambridge International', hue: '#1b5e66', hue2: '#a8562a', years: 'exams 2027 to 2029', figs: true,
    say: 'The whole planet, from drainage basin to global treaty.', tones: '#12606d #1a5f94 #96482a #a03c34 #41741f #34509a #2a7040 #1a6a92 #a83a1c #a8561a #0f7480 #2a7a68 #1a6f78 #2f5aa0',
    art: { head: 't3+t4+t7', cards: 'cards', test: 'mocks', topics: 't1 t5 gloss t6 t10 t7 t3 t2 t4 t8 reef f2 t9 k2' },
    papers: [['Paper 1', '1 h 30 min', 60, 'AS physical geography: topics 1 to 3, three structured questions and one essay'], ['Paper 2', '1 h 30 min', 60, 'AS human geography: topics 4 to 6, three structured questions and one essay'], ['Paper 3', '1 h 30 min', 60, 'Global environments: two of topics 7 to 10'], ['Paper 4', '1 h 30 min', 60, 'Global themes: two of topics 11 to 14']] },
  { id: 'history', home: '#history-topics', name: 'History', code: '9489', board: 'Cambridge International', hue: '#8a4f22', hue2: '#54663a', years: 'exams 2027 to 2029',
    say: 'Longer arguments, deeper sources, your own judgement.', tones: '#2f5a40 #6d2f2a #2d4a66 #6a4a1c',
    art: { head: 'versailles', cards: 'cards', test: 'quiz', topics: 'revolutions german-unification russia civil-war paper2 usa empires versailles outbreak-1939 ww1-origins review cold-war causes paper4 germany compare containment paper1 eastern-europe causes paper2' },
    papers: [['Paper 1', '1 h 15 min', 40, 'AS historical sources: one topic set for the year, from your option'], ['Paper 2', '1 h 45 min', 60, 'AS outline study: two two-part questions on your option'], ['Paper 3', '1 h 15 min', 40, 'A Level interpretations: an extract on the First World War, the Holocaust or the Cold War'], ['Paper 4', '1 h 45 min', 60, 'A Level depth study: two essays on your option']] },
  { id: 'english-literature', home: '#home', name: 'English Literature', code: '9695', board: 'Cambridge International', hue: '#1d6b3c', hue2: '#a34d6e', years: 'exams 2027 and 2028',
    say: 'Whole books, close reading and an argument of your own.', tones: '#1d6b3c #8c3a5c #2f5f9c #a8461c #5d4699',
    art: { head: 'more', cards: 'cards', test: 'practise', topics: 'essays md-5 quotes more unseen play mds prskills v2-7' },
    papers: [['Paper 1', '2 h', 50, 'AS drama and poetry: one essay on each'], ['Paper 2', '2 h', 50, 'AS prose, and one unseen text'], ['Paper 3', '2 h', 50, 'A Level Shakespeare and drama'], ['Paper 4', '2 h', 50, 'A Level writing before and after 1900: one poetry text and one prose text']] },
  { id: 'mandarin', home: '#mandarin', name: 'Chinese', code: '8238 and 9868', board: 'Cambridge International', hue: '#b8391f', hue2: '#a06a10', zh: true, years: 'exams 2027 to 2029',
    say: '读得更深，写得更好。 Read deeper, write better.', tones: '#b03420 #1f6a60 #8f2f52 #a8501a #5d4699 #2c5f94',
    art: { head: 'level', cards: 'cards', test: 'mocks', topics: 'exam-1 topics exam-3 fl-1 fl-4 fl-3' },
    papers: [['8238 Papers 1 and 2', '1 h; 1 h 30', 40, 'AS listening and reading: 40 marks each'], ['8238 Paper 3', '1 h 30', 40, 'AS writing: a letter or email, and an essay'], ['8238 Paper 4', '16 min', 65, 'AS speaking: a talk, a discussion, a task card'], ['9868 Paper 1', '1 h 30', 40, 'A Level reading'], ['9868 Paper 2', '2 h', 40, 'A Level writing: two pieces of 350 to 500 characters'], ['9868 Paper 3', '2 h', 40, 'A Level literature: a passage question and an essay']] },
  { id: 'music', home: '#home', name: 'Music', code: '9483', board: 'Cambridge International', hue: '#4650b8', hue2: '#a0487e', years: 'exams 2027 and 2028',
    say: 'Set works, sound worlds and music of your own.', tones: '#26378f #8a2f3c #17695c #6a3d8f #a34a1c #1f5f92',
    art: { head: 'orchestra', cards: 'quiz', test: 'listen', topics: 'harmony baroque romantic areas melody create' },
    papers: [['Component 1', '2 h', 100, 'AS listening: baroque set works, The natural world, connecting music'], ['Component 2', 'coursework', 100, 'AS practical: performing (60) and composing (40)'], ['Component 3', '15 to 20 min', 100, 'A Level extended performance, with a report'], ['Component 4', '6 to 8 min', 100, 'A Level extended composition, with a report'], ['Component 5', 'coursework', 100, 'A Level investigating music: an essay of 2500 to 3000 words']] },
  { id: 'design-and-technology', home: '#home', name: 'Design & Technology', code: '9705', board: 'Cambridge International', hue: '#a02323', hue2: '#a05a14', years: 'exams 2025 to 2027',
    say: 'Design for real people, real factories and a real planet.', tones: '#123a86 #a02323 #1c6a4a #a8481a #4a4f9c #17697a',
    art: { head: 'bike', cards: 'cards', test: 'paperexam', topics: 'brief markers figure blocks plane gears line injection caliper' },
    papers: [['Paper 1', '2 h 15', 100, 'AS written paper: structured questions, a design modification and an extended response'], ['Component 2', 'coursework', 50, 'AS project: analyse a product and improve it'], ['Paper 3', '2 h 30', 100, 'A Level written paper: structured questions, extended responses and one design question'], ['Component 4', 'coursework', 50, 'A Level project: design, realise and plan the manufacture of a product']] },
  { id: 'drama', full: true, home: '#course', name: 'Drama', code: '9482', board: 'Cambridge International', hue: '#8a2b4a', hue2: '#8a5a10', years: 'exams 2027 to 2029',
    say: 'Step onto the stage and look back at the house.', tones: '#7a2446 #4a2f86 #9c3f1c #1d6470 #2f6a34 #2a4a96',
    art: { head: 'e1-1', cards: 'd1-3', test: 'x1-1', topics: 's1-1 s1-2 p3-1 v1-1 v1-2 s2-1' },
    papers: [['Component 1', '2 h', 60, 'AS written paper, open book: one question from Section A and one from Section B'], ['Component 2', 'practical', 60, 'AS: a devised performance (30) and a scripted performance (30)'], ['Component 3', 'practical', 60, 'A Level: group devised performance with analysis (40) and an individual performance (20)'], ['Component 4', 'coursework', 60, 'A Level: a research essay of 2500 to 3000 words']] },
];

/* How each site hands over its drawings: a function that gives one by its name, as HTML. A missing one leaves its place empty.
   The bare names are the sites' own scripts. A site whose scenes are whole ones (`full`) is also asked for the wide one (band). */
window.AL_ART = {
  biology: () => k => `<img src="site/plates/${k}.svg?v=1" alt="" width="400" height="400" loading="lazy">`,
  economics: () => EconArt.pic,
  business: () => BizArt.pic,
  'computer-science': async () => { const l = document.querySelector('link[href^="look-art.js"]'); return (await import(new URL(l ? l.getAttribute('href') : 'look-art.js', document.baseURI).href)).art; },
  geography: () => (k, band) => band ? GeoArt.scene(k) : GeoArt.tile(k),
  'english-literature': () => k => LitArt.things.includes(k) ? LitArt.thing(k) : LitArt.plate(k),
  mandarin: () => k => XYArt.scene(k, 'ink'),
  drama: () => (k, band) => DramaScene.art(k, band ? 'band' : ''),
  music: () => k => SRART.scene(k, 'fit'),
  // the paintings are symbols at the top of the page: a copy brings along the colours it is painted with
  history: () => k => {
    const x = document.getElementById(`hx-art-${k}`); if (!x) return '';
    const defs = [...new Set([...x.innerHTML.matchAll(/url\(#([^)]+)\)/g)].map(m => m[1]))].map(d => (x.closest('svg').querySelector(`[id="${d}"]`) || {}).outerHTML || '').join('');
    return `<svg viewBox="0 0 320 240" focusable="false"><defs>${defs}</defs>${x.innerHTML}</svg>`;
  },
  'design-and-technology': async () => {
    const add = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
    if (!window.DTArt) { await add('site/art-kit.js'); await add('site/art.js'); }
    return k => DTArt.svg(k, { w: 360, h: 230, pad: 12 });
  },
};

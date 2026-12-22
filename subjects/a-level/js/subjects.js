/* Fresh A Level: the subjects, in the order the first page shows them, each in its own site's colours.
   { id, name, code, board, area, hue, hue2, site and href: the subject's own Fresh site, papers: [name, time, marks, what it covers] }
   `own`: the A Level lessons are on the subject's own site and the tile opens it there. */
window.AL_SUBJECTS = [
  { id: 'biology', name: 'Biology', code: '9700', board: 'Cambridge International', area: 'Sciences', hue: '#22703f', hue2: '#b0562c', site: 'Fresh Biology', href: '../biology/index.html', years: 'exams 2028 to 2030', figs: true,
    papers: [['Paper 1', '1 h 15 min', 40, 'Multiple choice on topics 1 to 11'], ['Paper 2', '1 h 15 min', 60, 'AS structured questions on topics 1 to 11'], ['Paper 3', '2 h', 40, 'Advanced practical skills, in the laboratory'], ['Paper 4', '2 h', 100, 'A Level structured questions on topics 12 to 19'], ['Paper 5', '1 h 15 min', 30, 'Planning, analysis and evaluation']] },
  { id: 'chemistry', name: 'Chemistry', code: '9701', board: 'Cambridge International', area: 'Sciences', hue: '#1c68b8', site: 'Quilio', own: '../chemistry/index.html#as' },
  { id: 'physics', name: 'Physics', code: 'AS and A Level', board: '', area: 'Sciences', hue: '#3b3f9c', site: 'Twistor', own: '../physics/index.html#home' },
  { id: 'mathematics', name: 'Mathematics', code: 'A Level', board: '', area: 'Maths and technology', hue: '#1f6fe0', site: 'Elements', own: '../elements/#book/ma' },
  { id: 'further-mathematics', name: 'Further Mathematics', code: 'A Level', board: '', area: 'Maths and technology', hue: '#5a55d6', site: 'Elements', own: '../elements/#book/fm' },
  { id: 'economics', name: 'Economics', code: '9708', board: 'Cambridge International', area: 'Business', hue: '#17634a', hue2: '#a8741c', site: 'EcBiz Economics', href: '../economics/index.html', years: 'exams 2026 to 2028', figs: true,
    papers: [['Paper 1', '1 h', 30, 'AS: multiple choice'], ['Paper 2', '2 h', 60, 'AS: one data response, one micro essay and one macro essay'], ['Paper 3', '1 h 15 min', 30, 'A Level: multiple choice'], ['Paper 4', '2 h', 60, 'A Level: one data response and two essays']] },
  { id: 'business', name: 'Business', code: '9609', board: 'Cambridge International', area: 'Business', hue: '#1f5a3c', hue2: '#a8741c', site: 'EcBiz Business', href: '../business/learn/index.html', years: 'exams 2026 to 2028', figs: true,
    papers: [['Paper 1', '1 h 15 min', 40, 'AS: short answers and one two-part essay'], ['Paper 2', '1 h 30 min', 60, 'AS: two data response questions'], ['Paper 3', '1 h 45 min', 60, 'A Level: decision-making, on one case study'], ['Paper 4', '1 h 15 min', 40, 'A Level: strategy, two essay questions on one case study']] },
  { id: 'sociology', name: 'Sociology', code: '9699', board: 'Cambridge International', area: 'Humanities', hue: '#b0492f', site: 'Fresh Sociology', own: '../sociology/index.html#as' },
];

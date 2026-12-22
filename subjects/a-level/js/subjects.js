/* Fresh A Level: the subjects whose A Level course is written here, each in its own site's colours.
   { id, name, code, board, hue, hue2, years, figs: it has drawings (figs/<id>.js), papers: [name, time, marks, what it covers] }
   Chemistry, Physics, Mathematics, Further Mathematics and Sociology teach A Level on their own pages. */
window.AL_SUBJECTS = [
  { id: 'biology', name: 'Biology', code: '9700', board: 'Cambridge International', hue: '#22703f', hue2: '#b0562c', years: 'exams 2028 to 2030', figs: true,
    papers: [['Paper 1', '1 h 15 min', 40, 'Multiple choice on topics 1 to 11'], ['Paper 2', '1 h 15 min', 60, 'AS structured questions on topics 1 to 11'], ['Paper 3', '2 h', 40, 'Advanced practical skills, in the laboratory'], ['Paper 4', '2 h', 100, 'A Level structured questions on topics 12 to 19'], ['Paper 5', '1 h 15 min', 30, 'Planning, analysis and evaluation']] },
  { id: 'economics', name: 'Economics', code: '9708', board: 'Cambridge International', hue: '#17634a', hue2: '#a8741c', years: 'exams 2026 to 2028', figs: true,
    papers: [['Paper 1', '1 h', 30, 'AS: multiple choice'], ['Paper 2', '2 h', 60, 'AS: one data response, one micro essay and one macro essay'], ['Paper 3', '1 h 15 min', 30, 'A Level: multiple choice'], ['Paper 4', '2 h', 60, 'A Level: one data response and two essays']] },
  { id: 'business', name: 'Business', code: '9609', board: 'Cambridge International', hue: '#1f5a3c', hue2: '#a8741c', years: 'exams 2026 to 2028', figs: true,
    papers: [['Paper 1', '1 h 15 min', 40, 'AS: short answers and one two-part essay'], ['Paper 2', '1 h 30 min', 60, 'AS: two data response questions'], ['Paper 3', '1 h 45 min', 60, 'A Level: decision-making, on one case study'], ['Paper 4', '1 h 15 min', 40, 'A Level: strategy, two essay questions on one case study']] },
  { id: 'computer-science', name: 'Computer Science', code: '9618', board: 'Cambridge International', hue: '#0d7a68', hue2: '#4a5fc0', years: 'exams 2027 to 2029', figs: true,
    papers: [['Paper 1', '1 h 30 min', 75, 'AS theory: topics 1 to 8'], ['Paper 2', '2 h', 75, 'AS problem-solving and programming in pseudocode: topics 9 to 12'], ['Paper 3', '1 h 30 min', 75, 'A Level theory: topics 13 to 20'], ['Paper 4', '2 h 30 min', 75, 'A Level practical, on a computer, in Java, Visual Basic or Python: topics 19 and 20']] },
  { id: 'geography', name: 'Geography', code: '9696', board: 'Cambridge International', hue: '#1b5e66', hue2: '#a8562a', years: 'exams 2027 to 2029', figs: true,
    papers: [['Paper 1', '1 h 30 min', 60, 'AS physical geography: topics 1 to 3, three structured questions and one essay'], ['Paper 2', '1 h 30 min', 60, 'AS human geography: topics 4 to 6, three structured questions and one essay'], ['Paper 3', '1 h 30 min', 60, 'Global environments: two of topics 7 to 10'], ['Paper 4', '1 h 30 min', 60, 'Global themes: two of topics 11 to 14']] },
];

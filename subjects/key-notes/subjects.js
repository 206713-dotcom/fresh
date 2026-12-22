/* Key Notes: the subjects, in the order the first page shows them, each in its own site's colours.
   { id, name, code, site: the site's name, href: the site, area, hue, hue2 (Extended points and small accents), ground, wash (the
   top of the page), display (heading font), head (heading weight) }.   `own`: the site has its own notes section; the tile opens it.
   The notes are data/<id>.json (format in FORMAT.md). */
window.KN_SUBJECTS = [
  { id: 'mathematics', name: 'Mathematics', code: '0580', site: 'Elements', href: '../elements/#book/ig', area: 'Maths and technology', hue: '#1f6fe0', hue2: '#7a4fd0', ground: '#f5f5f7', wash: '#e3ecfa', display: 'sans', head: 700 },
  { id: 'additional-mathematics', name: 'Additional Mathematics', code: '0606', site: 'Elements', href: '../elements/#book/am', area: 'Maths and technology', hue: '#5a55d6', hue2: '#1f6fe0', ground: '#f5f5f7', wash: '#e8e6fb', display: 'sans', head: 700 },
  { id: 'computer-science', name: 'Computer Science', code: '0478', site: 'Computer Science', href: '../igcse-cs/index.html', area: 'Maths and technology', hue: '#0d7a68', hue2: '#4a5fc0', ground: '#eef8f5', wash: '#cbf0e7' },
  { id: 'design-and-technology', name: 'Design & Technology', code: '0445', site: 'Blueprint', own: '../design-and-technology/index.html#revise/notes', area: 'Maths and technology', hue: '#a02323' },
  { id: 'dt-graphics', name: 'Graphic Products', code: '0445', site: 'DT Graphics', href: '../dt-graphics/index.html', area: 'Maths and technology', hue: '#2456b8', hue2: '#c2366f', ground: '#f0f4fb', wash: '#d8e3f7', display: 'sans', head: 700 },
  { id: 'biology', name: 'Biology', code: '0610', site: 'Fresh Biology', own: '../biology/index.html#quick', area: 'Sciences', hue: '#2c7a46' },
  { id: 'chemistry', name: 'Chemistry', code: '0620', site: 'Quilio', href: '../chemistry/index.html#igcse', area: 'Sciences', hue: '#1c68b8', hue2: '#8a4bc0', ground: '#eff7ff', wash: '#cbe8ff' },
  { id: 'physics', name: 'Physics', code: '0625', site: 'Twistor', href: '../physics/index.html#home', area: 'Sciences', hue: '#3b3f9c', hue2: '#a0487e', ground: '#f3f3fa', wash: '#dcdcf2', display: 'serif' },
  { id: 'coordinated-science', name: 'Co-ordinated Sciences', code: '0654', site: 'Co-ordinated Sciences', href: '../coordinated-science/index.html', area: 'Sciences', hue: '#1f7a4c', hue2: '#6a55b8', ground: '#f0f9f3', wash: '#d2f3e0' },
  { id: 'english-language', name: 'First Language English', code: '0500', site: 'Language Studio', href: '../english-language.html', area: 'English and Chinese', hue: '#1f6b5c', hue2: '#a8602a', ground: '#eef5f3', wash: '#d6eae4', display: 'serif', head: 600 },
  { id: 'english-literature', name: 'Literature in English', code: '0475', site: 'Literature Desk', href: '../../english-study-desk/index.html', area: 'English and Chinese', hue: '#1d6b3c', hue2: '#a34d6e', ground: '#f1f9f1', wash: '#d3efd5' },
  { id: 'mandarin', name: 'Mandarin Chinese', code: '0547', site: 'Xinyu', href: '../mandarin/index.html', area: 'English and Chinese', hue: '#b8391f', hue2: '#8a6a1c', ground: '#fdf5ee', wash: '#fbe2cd', zh: true },
  { id: 'chinese-second-language', name: 'Chinese as a Second Language', code: '0523', site: 'Xinyu', href: '../mandarin/index.html', area: 'English and Chinese', hue: '#a8481c', hue2: '#8a6a1c', ground: '#fdf5ee', wash: '#fbe2cd', zh: true },
  { id: 'chinese-first-language', name: 'First Language Chinese', code: '0509', site: 'Xinyu', href: '../mandarin/index.html', area: 'English and Chinese', hue: '#93301f', hue2: '#8a6a1c', ground: '#fdf5ee', wash: '#fbe2cd', zh: true },
  { id: 'geography', name: 'Geography', code: '0460', site: 'Geography', href: '../geography/index.html', area: 'Humanities', hue: '#1b5e66', hue2: '#a8562a', ground: '#f4f1e6', wash: '#dfe6da' },
  { id: 'history', name: 'History', code: '0470', site: 'The Gallery', href: '../history.html', area: 'Humanities', hue: '#8a4f22', hue2: '#54663a', ground: '#faf3e7', wash: '#f0dcbc' },
  { id: 'sociology', name: 'Sociology', code: '0495', site: 'Fresh Sociology', href: '../sociology/index.html', area: 'Humanities', hue: '#b0492f', hue2: '#6b5aa8', ground: '#fdf4ee', wash: '#fae0d3', display: 'serif', head: 600 },
  { id: 'economics', name: 'Economics', code: '0455', site: 'EcBiz Economics', href: '../economics/index.html', area: 'Business', hue: '#17634a', hue2: '#a8741c', ground: '#f3f7f1', wash: '#dcebdc', display: 'serif', head: 600 },
  { id: 'business-studies', name: 'Business Studies', code: '0264', site: 'EcBiz Business', href: '../business/learn/index.html', area: 'Business', hue: '#1f5a3c', hue2: '#a8741c', ground: '#f3f7f1', wash: '#e2eccf', display: 'serif' },
  { id: 'music', name: 'Music', code: '0410', site: 'Score Room', href: '../music/', area: 'Arts and sport', hue: '#4650b8', hue2: '#a0487e', ground: '#f3f5fe', wash: '#dbe1fc' },
  { id: 'drama', name: 'Drama', code: '0411', site: 'Drama', href: '../drama/index.html', area: 'Arts and sport', hue: '#6b2f86', hue2: '#a8501f', ground: '#f8f3f7', wash: '#eadcee' },
  { id: 'physical-education', name: 'GCSE PE', code: '8582', site: 'PE Training Ground', href: '../physical-education/index.html', area: 'Arts and sport', hue: '#4f6b1f', hue2: '#a8562a', ground: '#f5f7ec', wash: '#dfe6c6' },
];

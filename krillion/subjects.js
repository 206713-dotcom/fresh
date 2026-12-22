// Krillion: the subjects with a question bank (data/<id>.txt). id, name, symbol, colour, GIS Points subject, and `from`
// for a subject made of other banks (Coordinated Science takes the "?*" questions of the three sciences).
window.KRILL_SUBJECTS = [
  { id: 'first-language-english', name: 'First Language English', symbol: 'Aa', col: '#f08db4', points: 'english-language' },
  { id: 'literature-in-english', name: 'Literature in English', symbol: '¶', col: '#c99bf5', points: 'english-literature' },
  { id: 'chinese', name: 'Chinese', symbol: '中', col: '#ff8f78', points: 'chinese' },
  { id: 'ielts', name: 'IELTS', symbol: '9', col: '#6fd0c4', points: 'ielts' },
  { id: 'mathematics', name: 'Mathematics', symbol: '∑', col: '#82b4ff', points: 'mathematics' },
  { id: 'biology', name: 'Biology', symbol: '✿', col: '#7fd79b', points: 'biology' },
  { id: 'chemistry', name: 'Chemistry', symbol: '⚗︎', col: '#ffb765', points: 'chemistry' },
  { id: 'physics', name: 'Physics', symbol: '⚡︎', col: '#b3a1ff', points: 'physics' },
  { id: 'coordinated-science', name: 'Coordinated Science', symbol: '✦', col: '#6fd9b6', points: 'coordinated-science', from: ['biology', 'chemistry', 'physics'] },
  { id: 'computer-science', name: 'Computer Science', symbol: '‹/›', col: '#69d6d2', points: 'computer-science' },
  { id: 'python', name: 'Python', symbol: '›_', col: '#ffd75e', points: 'python' },
  { id: 'geography', name: 'Geography', symbol: '△', col: '#9bd37a', points: 'geography' },
  { id: 'history', name: 'History', symbol: '⌛︎', col: '#dcab78', points: 'history' },
  { id: 'sociology', name: 'Sociology', symbol: '◎', col: '#ff97a6', points: 'sociology' },
  { id: 'economics', name: 'Economics', symbol: '↗', col: '#6fc4ea', points: 'economics' },
  { id: 'business', name: 'Business', symbol: '◈', col: '#f2cf5b', points: 'business-studies' },
  { id: 'design-and-technology', name: 'Design & Technology', symbol: '◇', col: '#ff9d86', points: 'design-and-technology' },
  { id: 'music', name: 'Music', symbol: '♫', col: '#a995ff', points: 'Music' },
  { id: 'gcse-pe', name: 'GCSE PE', symbol: 'PE', col: '#ffa07f', points: 'GCSE PE' },
  { id: 'sat', name: 'SAT', symbol: '✓', col: '#9fd0f2', points: 'sat' },
];

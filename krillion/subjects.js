// Krillion: the subjects with a question bank (data/<id>.txt). id, name, symbol, GIS Points subject, and `from`
// for a subject made of other banks (Coordinated Science takes the "?*" questions of the three sciences).
window.KRILL_SUBJECTS = [
  { id: 'first-language-english', name: 'First Language English', symbol: 'Aa', points: 'english-language' },
  { id: 'literature-in-english', name: 'Literature in English', symbol: '¶', points: 'english-literature' },
  { id: 'chinese', name: 'Chinese', symbol: '中', points: 'chinese' },
  { id: 'ielts', name: 'IELTS', symbol: '9', points: 'ielts' },
  { id: 'mathematics', name: 'Mathematics', symbol: '∑', points: 'mathematics' },
  { id: 'biology', name: 'Biology', symbol: '✿', points: 'biology' },
  { id: 'chemistry', name: 'Chemistry', symbol: '⚗', points: 'chemistry' },
  { id: 'physics', name: 'Physics', symbol: '⚡', points: 'physics' },
  { id: 'coordinated-science', name: 'Coordinated Science', symbol: '✦', points: 'coordinated-science', from: ['biology', 'chemistry', 'physics'] },
  { id: 'computer-science', name: 'Computer Science', symbol: '‹/›', points: 'computer-science' },
  { id: 'python', name: 'Python', symbol: '›_', points: 'python' },
  { id: 'geography', name: 'Geography', symbol: '△', points: 'geography' },
  { id: 'history', name: 'History', symbol: '⌛', points: 'history' },
  { id: 'sociology', name: 'Sociology', symbol: '◎', points: 'sociology' },
  { id: 'economics', name: 'Economics', symbol: '↗', points: 'economics' },
  { id: 'business', name: 'Business', symbol: '◈', points: 'business-studies' },
  { id: 'design-and-technology', name: 'Design & Technology', symbol: '◇', points: 'design-and-technology' },
  { id: 'music', name: 'Music', symbol: '♫', points: 'Music' },
  { id: 'gcse-pe', name: 'GCSE PE', symbol: 'PE', points: 'GCSE PE' },
  { id: 'sat', name: 'SAT', symbol: '✓', points: 'sat' },
];

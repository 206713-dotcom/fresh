// Fresh Squeeze: the subjects with quiz sets. id, name, symbol, colour, where to learn it, GIS Points subject, area.
// Used by the page (window.SQUEEZE_SUBJECTS) and by build.mjs. "other" is the fun section: its sets are src/other.txt.
(function (root) {
  const S = [
    ['mathematics', 'Mathematics', '∑', '#3f7be0', 'subjects/mathematics.html', 'mathematics', 'Maths & sciences'],
    ['biology', 'Biology', '✿', '#3c9d57', 'subjects/biology/index.html', 'biology', 'Maths & sciences'],
    ['chemistry', 'Chemistry', '⚗︎', '#d97a1f', 'subjects/chemistry.html', 'chemistry', 'Maths & sciences'],
    ['physics', 'Physics', '⚡︎', '#7a5be0', 'subjects/physics.html', 'physics', 'Maths & sciences'],
    ['coordinated-science', 'Coordinated Science', '✦', '#1f9c80', 'subjects/coordinated-science/index.html', 'coordinated-science', 'Maths & sciences'],
    ['computer-science', 'Computer Science', '‹/›', '#138f9c', 'subjects/igcse-cs/', 'computer-science', 'Technology'],
    ['python', 'Python', '›_', '#c08a08', 'subjects/python.html', 'python', 'Technology'],
    ['design-and-technology', 'Design & Technology', '◇', '#d1593f', 'subjects/design-and-technology/index.html', 'design-and-technology', 'Technology'],
    ['dt-graphics', 'DT Graphics', '✎', '#2e8b6d', 'subjects/dt-graphics/index.html', 'design-and-technology', 'Technology'],
    ['english-language', 'First Language English', 'Aa', '#cf4f86', 'subjects/english-language.html', 'english-language', 'Languages'],
    ['english-literature', 'Literature in English', '¶', '#8f55c9', 'english-study-desk/index.html', 'english-literature', 'Languages'],
    ['esl', 'English as a Second Language', '✎', '#4a83c4', 'subjects/esl/index.html', 'esl', 'Languages'],
    ['chinese', 'Chinese', '中', '#d6452f', 'subjects/mandarin/index.html', 'chinese', 'Languages'],
    ['french', 'French', 'é', '#3667c9', 'subjects/french/index.html', 'French', 'Languages'],
    ['spanish', 'Spanish', 'ñ', '#cc7a00', 'subjects/spanish/index.html', 'Spanish', 'Languages'],
    ['malay', 'Malay', 'Bm', '#138a63', 'subjects/malay/index.html', 'Malay', 'Languages'],
    ['ielts', 'IELTS', '9', '#177f88', 'subjects/ielts/index.html', 'ielts', 'Languages'],
    ['geography', 'Geography', '△', '#5d922f', 'subjects/geography.html', 'geography', 'Humanities & social'],
    ['history', 'History', '⌛︎', '#a56a32', 'subjects/history.html', 'history', 'Humanities & social'],
    ['sociology', 'Sociology', '◎', '#c9506a', 'subjects/sociology.html', 'sociology', 'Humanities & social'],
    ['psychology', 'Psychology', 'ψ', '#8652c4', 'subjects/psychology/index.html', 'psychology', 'Humanities & social'],
    ['economics', 'Economics', '↗', '#2581b4', 'subjects/economics/index.html', 'economics', 'Humanities & social'],
    ['business', 'Business', '◈', '#b98600', 'subjects/business/learn/index.html', 'business-studies', 'Humanities & social'],
    ['music', 'Music', '♫', '#6f57d6', 'subjects/music/index.html', 'Music', 'Arts, sport & tests'],
    ['drama', 'Drama', '◐', '#b8403d', 'subjects/drama/index.html', 'Drama', 'Arts, sport & tests'],
    ['art', 'Art & Design', '✿', '#d0567a', 'subjects/art/index.html', 'Art', 'Arts, sport & tests'],
    ['photography', 'Photography', '◉', '#4d6476', 'subjects/photography/index.html', 'Photography', 'Arts, sport & tests'],
    ['gcse-pe', 'GCSE PE', 'PE', '#d9662c', 'subjects/physical-education.html', 'GCSE PE', 'Arts, sport & tests'],
    ['sat', 'SAT', '✓', '#2f62b8', 'subjects/sat/', 'sat', 'Arts, sport & tests'],
    ['other', 'Other: just for fun', '★', '#e0486a', '', '', 'Just for fun'],
  ].map(([id, name, symbol, col, url, points, area]) => ({ id, name, symbol, col, url, points, area }));
  if (typeof module !== 'undefined' && module.exports) module.exports = S; else root.SQUEEZE_SUBJECTS = S;
})(this);

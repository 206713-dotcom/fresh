/* Canonical Economics routes, shared by the site and its redirect pages. */
window.EcBizRoutes = (() => {
  const readyPages = new Set(['start', 'economics', 'practice', 'flashcards', 'models', 'films', 'terms', 'quiz', 'record', 'tools']);
  const toolPages = new Set(['games', 'progress', 'progress-weak-topics', 'flashcard-review', 'sources', 'syllabus']);
  function canonical(value) {
    const [page, id, mode] = value.split('/');
    if (!page || ['home', 'main', 'enter'].includes(page)) return 'start';
    if (page === 'library') return 'economics';
    if (page === 'glossary') return 'terms';
    if (page === 'chapter' && /^[0-6]$/.test(id)) return 'c' + (Number(id) + 1);
    if (page === 'lesson' && /^\d+$/.test(id)) return 'l' + id + (mode === 'cards' ? '/cards' : '');
    if (page === 'revision-teach') return 'tool/revision';
    if (readyPages.has(page) || page === 'tool' || /^(?:c[1-7]|l\d+)$/.test(page)) return value;
    if (toolPages.has(page) || /^revision(?:-|$)/.test(page)) return 'tool/' + value;
    return 'economics';
  }
  return { canonical };
})();

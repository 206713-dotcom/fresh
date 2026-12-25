/* subjects/business/explore/features.js
 *
 * What the Business Menu holds: plain names in four groups (Linze, December 2026: keep it simple). Self-contained ES5/global data:
 * window.BizExploreFeatures = { groups: [ { title, items: [ ... ] } ] }.
 *
 * `hrefs.workspace` is the route on Business.html / index.html (the workspace
 * app reads ?open=...). `hrefs.learn` is the hash route on learn/index.html.
 * `sites` lists the site(s) that actually render the feature; a missing href is
 * only omitted when that site has no such feature. Renderer: explore-menu.js.
 */
(function () {
  'use strict';

  window.BizExploreFeatures = {
    groups: [
      {
        title: 'Learn',
        items: [
          { name: 'Lessons', hrefs: { workspace: '?open=lessons', learn: '#business' }, sites: ['workspace', 'learn'] },
          { name: 'Live models', hrefs: { learn: '#models' }, sites: ['learn'] },
          { name: 'Videos', hrefs: { workspace: '?open=videos', learn: '#films' }, sites: ['workspace', 'learn'] },
          { name: 'Key terms', hrefs: { workspace: '?open=glossary', learn: '#terms' }, sites: ['workspace', 'learn'] },
          { name: 'Formulas', desc: 'All 17 syllabus formulas with search.', hrefs: { learn: '#tool/formulas' }, sites: ['learn'] },
          { name: 'Chapter sheets', desc: 'Chapter sheets for all six sections, with a print or save as PDF button.', hrefs: { workspace: '?open=lessons', learn: '#tool/sheets' }, sites: ['workspace', 'learn'] },
          { name: 'One-page sheets', desc: 'One-page summaries for every lesson, grouped by section.', hrefs: { workspace: '?open=chapter-sheets', learn: '#one-page-sheets' }, sites: ['workspace', 'learn'] },
          { name: 'For and against', hrefs: { workspace: '?open=compare', learn: '#tool/compare' }, sites: ['workspace', 'learn'] },
          { name: 'Key notes', hrefs: { learn: '../../key-notes/#business-studies' }, sites: ['learn'] },
          { name: 'A Level', hrefs: { learn: '#a-level' }, sites: ['learn'] }
        ]
      },
      {
        title: 'Practise',
        items: [
          { name: 'Paper 1 practice', hrefs: { workspace: '?open=practice', learn: '#practice' }, sites: ['workspace', 'learn'] },
          { name: 'Paper 2 case studies', hrefs: { workspace: '?open=paper2', learn: '#practice/p2' }, sites: ['workspace', 'learn'] },
          { name: 'Mock exams', hrefs: { workspace: '?open=mocks', learn: '#tool/mocks' }, sites: ['workspace', 'learn'] },
          { name: 'Verified past papers', hrefs: { workspace: '?open=archive', learn: '#pastpapers' }, sites: ['workspace', 'learn'] },
          { name: 'Specimen papers', desc: 'Official Cambridge specimen papers, mark schemes and syllabus.', hrefs: { learn: '#tool/papers' }, sites: ['learn'] },
          { name: 'Local AI marking', hrefs: { workspace: '?open=ai-marker', learn: '#tool/marker' }, sites: ['workspace', 'learn'] },
          { name: 'Quick quiz', hrefs: { workspace: '?open=quiz', learn: '#quiz' }, sites: ['workspace', 'learn'] },
          { name: 'MCQ drill', hrefs: { workspace: '?open=drill', learn: '#tool/drill' }, sites: ['workspace', 'learn'] },
          { name: 'MCQ challenge', desc: 'Daily and weekly 60-second challenges, plus practice rounds.', hrefs: { learn: '#tool/quiz' }, sites: ['learn'] },
          { name: 'Flashcards', hrefs: { workspace: '?open=flashcards', learn: '#flashcards' }, sites: ['workspace', 'learn'] },
          { name: 'Boss battle', hrefs: { workspace: '?open=boss-battle', learn: '#tool/boss' }, sites: ['workspace', 'learn'] }
        ]
      },
      {
        title: 'You',
        items: [
          { name: 'Planner', hrefs: { learn: '../../../planner.html' }, sites: ['learn'] },
          { name: 'My progress', hrefs: { workspace: '?open=progress', learn: '#tool/progress' }, sites: ['workspace', 'learn'] },
          { name: 'Your record', hrefs: { learn: '#record' }, sites: ['learn'] },
          { name: 'Syllabus checklist', hrefs: { workspace: '?open=checklist', learn: '#tool/checklist' }, sites: ['workspace', 'learn'] },
          { name: 'Review mistakes', hrefs: { workspace: '?open=review', learn: '#tool/review' }, sites: ['workspace', 'learn'] },
          { name: 'Diagnostic test', hrefs: { learn: '#diagnostic' }, sites: ['learn'] },
          { name: 'Achievements', hrefs: { workspace: '?open=achievements', learn: '#tool/achievements' }, sites: ['workspace', 'learn'] }
        ]
      },
      {
        title: 'More',
        items: [
          { name: 'All tools', hrefs: { learn: '#tools' }, sites: ['learn'] },
          { name: '3D lab', hrefs: { learn: 'lab/' }, sites: ['learn'] },
          { name: 'Games', desc: 'Raid, Blitz, Tower, True or False, Memory and Puzzles.', hrefs: { learn: '#games' }, sites: ['learn'], action: 'games' },
          { name: 'Study space', hrefs: { workspace: '?open=study-space', learn: '#tool/focus' }, sites: ['workspace', 'learn'] },
          { name: 'Theme shop', hrefs: { workspace: '?open=themes', learn: '#tool/themes' }, sites: ['workspace', 'learn'] },
          { name: 'About', hrefs: { learn: '#info/about' }, sites: ['learn'] },
          { name: 'Help', hrefs: { learn: '#help' }, sites: ['learn'] },
          { name: 'Feedback', hrefs: { workspace: 'https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform', learn: 'https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform' }, sites: ['workspace', 'learn'], external: true }
        ]
      }
    ]
  };
})();

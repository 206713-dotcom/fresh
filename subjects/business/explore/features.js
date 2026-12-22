/* subjects/business/explore/features.js
 *
 * Inventory for the Business Explore menu. Self-contained ES5/global data:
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
        title: 'LEARN',
        items: [
          {
            name: 'Lessons',
            desc: '24 interactive lessons across six sections, with notes, key terms and practice.',
            icon: '📖',
            hrefs: { workspace: '?open=lessons', learn: '#business' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'One-page sheets',
            desc: 'Six visual revision sheets with formulas, flows and exam takeaways.',
            icon: '📄',
            hrefs: { workspace: '?open=chapter-sheets', learn: '#tool/sheets' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'Revision notes',
            desc: 'Chapter sheets for all six sections: key points panels for every topic, with a print or save as PDF button.',
            icon: '🗒️',
            hrefs: { workspace: '?open=lessons', learn: '#tool/sheets' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'A Level lessons',
            desc: 'The whole Cambridge 9609 course: 46 lessons, each with questions and a model answer.',
            icon: '🎓',
            hrefs: { learn: '#a-level' },
            sites: ['learn']
          },
          {
            name: 'Key notes',
            desc: 'One short card for each part of the syllabus, with the words to use and the mistake to avoid.',
            icon: '📌',
            hrefs: { learn: '../../key-notes/#business-studies' },
            sites: ['learn']
          },
          {
            name: 'Formulas',
            desc: 'All 17 syllabus formulas with search.',
            icon: '🧮',
            hrefs: { learn: '#tool/formulas' },
            sites: ['learn']
          },
          {
            name: 'Key terms',
            desc: '275 glossary terms with clear definitions and exam advice.',
            icon: '🔤',
            hrefs: { workspace: '?open=glossary', learn: '#terms' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'Live models',
            desc: 'Nine interactive models that turn Business formulas into live charts.',
            icon: '📈',
            hrefs: { learn: '#models' },
            sites: ['learn']
          },
          {
            name: 'Videos',
            desc: '86 narrated animated videos: 25 topic films and 61 syllabus clips.',
            icon: '🎬',
            hrefs: { workspace: '?open=videos', learn: '#films' },
            sites: ['workspace', 'learn']
          }
        ]
      },
      {
        title: 'PRACTISE',
        items: [
          {
            name: 'Paper 1 practice',
            desc: '6,000 short-answer cases, one section at a time, marked on your device.',
            icon: '✏️',
            hrefs: { workspace: '?open=practice', learn: '#practice' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'Paper 2 case studies',
            desc: '3,000 case studies with the longer analyse and evaluate questions.',
            icon: '📝',
            hrefs: { workspace: '?open=paper2', learn: '#practice/p2' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'Mock exams',
            desc: 'Timed Paper 1 and Paper 2 mocks in the real exam format.',
            icon: '⏱️',
            hrefs: { workspace: '?open=mocks', learn: '#tool/mocks' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'MCQ drills',
            desc: '12,000 multiple-choice questions, drilled by section and topic.',
            icon: '🎯',
            hrefs: { workspace: '?open=drill', learn: '#tool/drill' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'Boss battle',
            desc: 'Six Business bosses, beaten with the question bank for GIS Points.',
            icon: '⚔️',
            hrefs: { workspace: '?open=boss-battle', learn: '#tool/boss' },
            sites: ['workspace', 'learn']
          }
        ]
      },
      {
        title: 'CHECK YOURSELF',
        items: [
          {
            name: 'Quick quiz',
            desc: 'Ten multiple-choice questions from any section, one at a time.',
            icon: '⚡',
            hrefs: { workspace: '?open=quiz', learn: '#quiz' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'Flashcards',
            desc: 'Spaced recall decks for the key terms of every section.',
            icon: '🃏',
            hrefs: { workspace: '?open=flashcards', learn: '#flashcards' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'Instant Examiner',
            desc: 'Cambridge-rule feedback straight away, with no model to download.',
            icon: '⚡',
            hrefs: { workspace: '?open=ai-marker', learn: '#tool/marker' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'Local AI marker',
            desc: 'Optional Qwen 3 0.6B model marks deeper answers on your device.',
            icon: '🤖',
            hrefs: { workspace: '?open=ai-marker', learn: '#tool/marker' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'Syllabus checklist',
            desc: 'Rate every syllabus point, then quiz yourself on the weak ones.',
            icon: '✅',
            hrefs: { workspace: '?open=checklist', learn: '#tool/checklist' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'Review mistakes',
            desc: 'Wrong-only bank and answers to improve, saved on this device.',
            icon: '🔁',
            hrefs: { workspace: '?open=review', learn: '#tool/review' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'Past papers',
            desc: 'Cambridge specimen papers, mark schemes, the syllabus and a revision guide.',
            icon: '🗃️',
            hrefs: { workspace: '?open=archive', learn: '#pastpapers' },
            sites: ['workspace', 'learn']
          }
        ]
      },
      {
        title: 'TOOLS',
        items: [
          {
            name: 'My progress',
            desc: 'Saved answers, AO1-AO4 breakdown and CSV export.',
            icon: '📊',
            hrefs: { workspace: '?open=progress', learn: '#tool/progress' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'GIS Points & achievements',
            desc: 'Fourteen milestones to claim GIS Points as you study.',
            icon: '🏅',
            hrefs: { workspace: '?open=achievements', learn: '#tool/achievements' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'Compare notes',
            desc: 'Every method side by side: purpose, advantages and disadvantages.',
            icon: '⚖️',
            hrefs: { workspace: '?open=compare', learn: '#tool/compare' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'Study space',
            desc: 'A focus timer and a calm study room with ambient sounds.',
            icon: '🎧',
            hrefs: { workspace: '?open=study-space', learn: '#tool/focus' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'Theme shop',
            desc: 'Five site themes, unlocked with GIS Points.',
            icon: '🎨',
            hrefs: { workspace: '?open=themes', learn: '#tool/themes' },
            sites: ['workspace', 'learn']
          },
          {
            name: 'Feedback',
            desc: 'Tell us what broke, or what would make Business better.',
            icon: '💬',
            hrefs: { workspace: 'https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform', learn: 'https://docs.google.com/forms/d/e/1FAIpQLSfujcWsOk5Kp0KFs2NlalKPPfgx6S5J6UTDIt2ykfC8ANiRYw/viewform' },
            sites: ['workspace', 'learn'],
            external: true
          }
        ]
      }
    ]
  };
})();

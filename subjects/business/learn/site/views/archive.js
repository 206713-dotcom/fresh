/* EcBiz Business — native learn-site "Past papers and archive" tool.
 * Port of the Archive section of subjects/business/js/views/misc.js (read only).
 * It renders into the host element only: the four document cards (official Cambridge
 * 0264 specimen papers, mark schemes, the case-study insert, the locally served
 * syllabus and revision guide) and the "Authoritative Cambridge Portals & Cloud
 * Handlers" strip, keeping the original categories, "First Exam 2027" badge,
 * wording and link labels. The source view had no filters or search, so none are
 * added here; documents stay grouped by their category tag on each card.
 *
 * The local PDF links use ../assets/... because this site's index.html is one
 * folder above site/, while the PDFs live in subjects/business/assets/aistudio/.
 * Plain ES5, no dependencies, no embedded frames and no generated code. All
 * navigation is through ordinary links (hash links for the site, new-tab links
 * for the documents and portals). */
(function () {
  'use strict';
  window.LearnTools = window.LearnTools || {};

  var STYLE_ID = 'learn-archive-style';

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  /* Exact document list from the old Archive view. Only the two local file URLs
     are rebased: the old site served them from ./assets/, this site from ../assets/. */
  var DOCS = [
    {
      title: 'Cambridge IGCSE Business 0264 Specimen Paper 1 (2027)',
      desc: 'Official Cambridge examination Paper 1 (Short Answer and Data Response). 80 marks, 1 hour 30 minutes.',
      category: 'Official 0264 Specimen', specimen: true,
      url: 'https://www.cambridgeinternational.org/Images/718443-2027-specimen-paper-1.pdf',
      mark: 'https://www.cambridgeinternational.org/Images/718522-2027-specimen-paper-1-mark-scheme.pdf'
    },
    {
      title: 'Cambridge IGCSE Business 0264 Specimen Paper 2 (2027)',
      desc: 'Official Cambridge examination Paper 2 (Case Study). 80 marks, 1 hour 30 minutes, includes case insert.',
      category: 'Official 0264 Specimen', specimen: true,
      url: 'https://www.cambridgeinternational.org/Images/718446-2027-specimen-paper-2.pdf',
      mark: 'https://www.cambridgeinternational.org/Images/718525-2027-specimen-paper-2-mark-scheme.pdf',
      insert: 'https://www.cambridgeinternational.org/Images/718535-2027-specimen-paper-2-insert.pdf'
    },
    {
      title: 'Cambridge IGCSE Business Studies 0264 Syllabus (2027–2029)',
      desc: 'Complete qualification curriculum syllabus document detailing Assessment Objectives AO1–AO4, subject content, and grading.',
      category: 'Official Syllabus', local: true,
      url: '../assets/aistudio/718123-2027-2029-syllabus_74cc6921.pdf'
    },
    {
      title: 'CAIE IGCSE Business Studies Revision Guide',
      desc: 'Comprehensive structured revision summary of all chapters and CIE examination technique guidelines.',
      category: 'Revision Guide', local: true,
      url: '../assets/aistudio/CAIE_-_IGCSE_-_Business_Studies__1__c3cb68cc.pdf'
    }
  ];

  var PORTALS = [
    {
      url: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-business-0264/',
      label: 'Cambridge 0264 Qualification Portal'
    },
    {
      url: 'https://pastpapers.papacambridge.com/papers/caie/igcse-business-studies-0450',
      label: 'PapaCambridge 0450 Archive'
    }
  ];

  /* Module-only styling: site classes (page, page-head, panel, kicker, btn, chip,
     crumbs, hm-row, hm-note) do the heavy lifting; these rules only lay out cards. */
  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = [
      '.arc{display:grid;gap:18px}',
      '.arc .arc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px}',
      '.arc .arc-card{padding:20px 22px;display:grid;gap:12px;align-content:space-between;border-top:4px solid var(--hue,var(--accent));color:var(--ink)}',
      '.arc .arc-card:hover{background:#fff}',
      '.arc .arc-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}',
      '.arc .arc-cat{font:600 11.5px/1.4 var(--display);letter-spacing:.1em;text-transform:uppercase;color:var(--hue,var(--accent))}',
      '.arc .arc-badge{font:600 10px/1.4 var(--display);letter-spacing:.06em;text-transform:uppercase;padding:3px 9px;border-radius:999px;background:var(--lime-2,#f2f7da);color:var(--ink-2)}',
      '.arc .arc-card h2{font:400 21px/1.25 var(--display);margin:0;color:var(--ink)}',
      '.arc .arc-desc{font:400 14.5px/1.55 var(--body);margin:0;color:var(--ink-2)}',
      '.arc .arc-links{border-top:1px solid var(--line);padding-top:14px;gap:8px}',
      '.arc .arc-links .btn{text-decoration:none}',
      '.arc .arc-strip{padding:20px 22px;display:grid;gap:10px;background:linear-gradient(135deg,rgba(228,238,178,.4),#fff)}',
      '.arc .arc-strip h2{font:400 22px/1.2 var(--display);color:var(--ink);margin:0}',
      '.arc .arc-strip p{font:400 15px/1.55 var(--body);color:var(--ink-2);max-width:64em;margin:0}',
      '.arc .arc-portals{gap:8px 22px}',
      '.arc .arc-portals a{font:500 14.5px/1.4 var(--display);color:var(--accent)}',
      '.arc .arc-portals a:hover{color:var(--accent-2,var(--accent))}',
      '@media(max-width:640px){.arc .arc-grid{grid-template-columns:minmax(0,1fr)}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function docLink(url, label, primary) {
    return '<a class="' + (primary ? 'btn small' : 'btn small ghost') + '" href="' + esc(url) +
      '" target="_blank" rel="noopener noreferrer">' + esc(label) + ' ↗</a>';
  }

  function portalLink(url, label) {
    return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + ' ↗</a>';
  }

  /* params is part of the shared LearnTools contract; this view has no state to read. */
  window.LearnTools['archive'] = {
    title: 'Past papers and archive',
    render: function (host, params) {
      if (!host) return;
      injectStyle();

      var html =
        '<nav class="crumbs" aria-label="Breadcrumb"><a href="#business">Business</a>' +
          '<a href="#tools">Tools</a><span>Past papers and archive</span></nav>' +
        '<header class="page-head"><p class="kicker">Cambridge IGCSE Business Studies · 0264</p>' +
          '<h1>Cambridge Examination Document Archive</h1>' +
          '<p>Zero-cost access to official Cambridge International Education (CIE) 0264 specimen papers, ' +
          'mark schemes, case inserts, and syllabus specifications.</p></header>' +
        '<div class="arc-grid">';

      DOCS.forEach(function (doc) {
        html += '<article class="panel arc-card">' +
          '<div class="arc-top">' +
            '<span class="arc-cat">' + esc(doc.category) + '</span>' +
            (doc.specimen ? '<span class="arc-badge">First Exam 2027</span>' : '') +
          '</div>' +
          '<h2>' + esc(doc.title) + '</h2>' +
          '<p class="arc-desc">' + esc(doc.desc) + '</p>' +
          '<div class="hm-row arc-links">' +
            docLink(doc.url, doc.local ? 'Open Document PDF' : 'Question Paper PDF', true) +
            (doc.mark ? docLink(doc.mark, 'Mark Scheme PDF', false) : '') +
            (doc.insert ? docLink(doc.insert, 'Case Study Insert', false) : '') +
          '</div>' +
        '</article>';
      });

      html += '</div>' +
        '<section class="panel arc-strip" aria-labelledby="arc-portals-title">' +
          '<h2 id="arc-portals-title">Authoritative Cambridge Portals &amp; Cloud Handlers</h2>' +
          '<p>As part of the EcBiz zero-cost infrastructure, paper archives and PDFs are fetched directly from ' +
          'official Cambridge portals and Google Drive storage links.</p>' +
          '<div class="hm-row arc-portals">' +
            PORTALS.map(function (p) { return portalLink(p.url, p.label); }).join('') +
          '</div>' +
        '</section>';

      host.innerHTML = '';
      var root = document.createElement('div');
      root.className = 'page arc';
      root.innerHTML = html;
      host.appendChild(root);
    }
  };
})();

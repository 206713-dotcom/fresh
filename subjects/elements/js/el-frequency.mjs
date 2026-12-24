const components = { core: ['1', '3'], extended: ['2', '4'] };
const sessions = { mar: 'Feb/Mar', jun: 'May/Jun', nov: 'Oct/Nov' };
const archiveSessions = { mar: 'feb-march', jun: 'may-june', nov: 'oct-nov' };
const paperKey = ({ year, session, variant }) => year + ':' + session + ':' + variant;
const paperOrder = (a, b) => b.year - a.year
  || Object.keys(sessions).indexOf(b.session) - Object.keys(sessions).indexOf(a.session)
  || a.variant.localeCompare(b.variant);

function archivePapers(addMaths) {
  const papers = [];
  const paperNumbers = addMaths ? ['1', '2'] : [...components.core, ...components.extended];
  for (let year = 2018; year <= 2025; year++) {
    for (const session of Object.keys(sessions)) {
      if (addMaths && year === 2018 && session === 'mar') continue;
      for (const component of paperNumbers) {
        for (const variant of session === 'mar' ? ['2'] : ['1', '2', '3']) {
          papers.push({ year, session, variant: component + variant });
        }
      }
    }
  }
  return papers.sort(paperOrder);
}

function archiveUrl({ year, session, variant }) {
  return 'https://nobleeducators.com/past-papers/igcse/mathematics-0580/'
    + year + '-' + archiveSessions[session] + '/paper-' + variant;
}
const plural = (count, word) => count + ' ' + word + (count === 1 ? '' : 's');
const markNumber = new Intl.NumberFormat('en', { maximumFractionDigits: 2 });
const fmt = number => markNumber.format(number);
const bands = [
  ['high', 'High priority', 'At least 2% of the available marks'],
  ['medium', 'Medium priority', '1% to less than 2%'],
  ['low', 'Lower priority', 'Less than 1%, with at least one appearance'],
  ['unseen', 'No recorded marks', 'No matching question parts in the selected papers'],
];

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function link(text, href) {
  const node = element('a', text);
  node.href = href;
  node.target = '_blank'; node.rel = 'noopener';   // the papers are on other websites: Elements stays open behind them
  return node;
}

function paperLabel(paper, syllabus) {
  return sessions[paper.session] + ' ' + paper.year + ' · ' + syllabus + '/' + paper.variant;
}

function paperUrl(paper, type, syllabus, page) {
  if (syllabus === '0606') {
    const session = { mar: 'm', jun: 's', nov: 'w' }[paper.session];
    return 'https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/0606_'
      + session + paper.year % 100 + '_' + type + '_' + paper.variant + '.pdf' + (page ? '#page=' + page : '');
  }
  if (paper.session !== 'mar') {
    const session = paper.session === 'jun' ? 's' : 'w';
    return 'https://papers.xtremepape.rs/CAIE/IGCSE/Mathematics%20%280580%29/0580_'
      + session + paper.year % 100 + '_' + type + '_' + paper.variant + '.pdf' + (page ? '#page=' + page : '');
  }
  return 'https://files.askzbot.com/papers/cie/0580/' + paper.year + '-' + paper.session
    + '/' + type + '-' + paper.variant + '.pdf' + (page ? '#page=' + page : '');
}

function tally(papers) {
  const bySkill = new Map();
  const seen = new Set();
  let taggedMarks = 0;
  for (const paper of papers) {
    for (const [ref, marks, page, codes, msPage] of paper.questions) {
      const key = paperKey(paper) + ':' + ref;
      if (seen.has(key)) continue;
      seen.add(key);
      const skills = [...new Set(codes)];
      if (!skills.length) continue;
      taggedMarks += marks;
      const credit = marks / skills.length;
      for (const code of skills) {
        if (!bySkill.has(code)) bySkill.set(code, { marks: 0, papers: new Set(), questions: [] });
        const stats = bySkill.get(code);
        stats.marks += credit;
        stats.papers.add(paper);
        stats.questions.push({ paper, ref, marks, page, msPage, credit });
      }
    }
  }
  return { bySkill, taggedMarks };
}

function bandFor(marks, total) {
  const share = total ? marks / total : 0;
  if (share >= 0.02) return 'high';
  if (share >= 0.01) return 'medium';
  return marks ? 'low' : 'unseen';
}

/* the question, and beside it the page of the mark scheme where its answer starts */
function questionRow({ paper, ref, marks, page, msPage, credit }, syllabus) {
  const row = element('li', '', 'frequency-question');
  const label = paperLabel(paper, syllabus);
  const target = link('Q' + ref, paperUrl(paper, 'qp', syllabus, page));
  target.setAttribute('aria-label', 'Question ' + ref + ', ' + label);
  const links = element('span', '', 'frequency-links');
  links.append(target);
  if (msPage) {
    const scheme = link('Mark scheme p.' + msPage, paperUrl(paper, 'ms', syllabus, msPage));
    scheme.className = 'frequency-ms';
    scheme.setAttribute('aria-label', 'Mark scheme for question ' + ref + ', page ' + msPage);
    links.append(scheme);
  }
  const detail = plural(marks, 'mark') + (credit < marks ? ' · ' + fmt(credit) + ' credited to this concept' : '');
  row.append(links, element('span', label, 'frequency-meta'), element('span', detail));
  return row;
}

function packViewer(code, name, filters) {
  const area = element('div', '', 'frequency-pack');
  const button = element('button', 'Show practice PDF', 'pill');
  button.type = 'button';
  button.setAttribute('aria-expanded', 'false');
  const container = element('div', '', 'frequency-pack-container');
  container.id = 'practice-pdf-' + code;
  container.hidden = true;
  button.setAttribute('aria-controls', container.id);

  button.addEventListener('click', () => {
    const show = container.hidden;
    if (show && !container.firstChild) {
      const params = new URLSearchParams({ code, ...filters });
      const viewer = element('iframe', '', 'frequency-pack-viewer');
      viewer.title = name + ' practice PDF';
      viewer.src = '/__fresh_maths_pack/view?' + params;
      container.append(viewer);
    }
    container.hidden = !show;
    button.setAttribute('aria-expanded', String(show));
    button.textContent = show ? 'Hide practice PDF' : 'Show practice PDF';
  });
  area.append(button, container);
  return area;
}
function skillRow({ skill: [code, name, lesson], topic, stats }, total, syllabus, packFilters) {
  const row = element('li', '', 'frequency-skill');
  const details = element('details', '', 'frequency-refs');
  details.dataset.code = code;
  const summary = element('summary');
  const title = element('strong', name);
  const topicLabel = element('span', topic, 'frequency-meta');
  const marks = stats?.marks ?? 0;
  const share = total ? 100 * marks / total : 0;
  const parts = stats?.questions.length ?? 0;
  const paperCount = stats?.papers.size ?? 0;
  const detail = fmt(marks) + ' of ' + fmt(total) + ' marks (' + fmt(share) + '%)'
    + (parts ? ' · ' + plural(parts, 'question part') + ' across ' + plural(paperCount, 'paper') : '');
  summary.append(title, topicLabel, element('span', detail, 'frequency-marks'));
  const body = element('div', '', 'frequency-skill-body');
  if (parts) {
    if (packFilters) body.append(packViewer(code, name, packFilters));
    const questions = element('ul', '', 'frequency-question-list');
    for (const question of stats.questions) questions.append(questionRow(question, syllabus));
    body.append(questions);
  } else {
    body.append(element('p', 'No matching past questions in this selection.', 'frequency-meta'));
  }
  if (lesson) body.append(link(syllabus === '0606' ? 'Open Add Maths lesson' : 'Open Elements lesson', '#t/' + lesson));
  details.append(summary, body);
  row.append(details);
  return row;
}

/* in the Core tier, a concept links to the IGCSE Core lesson whose syllabus codes cover it (C2.7 → Sequences, C2.7) */
function coreLesson(code) {
  const m = /^[CE](\d+)\.(\d+)/.exec(code), EL = window.EL;
  if (!m || !EL || !EL.ofBook) return null;
  const t = EL.ofBook('ic').find((x) => { const r = /^C(\d+)\.(\d+)(?:–C(\d+)\.(\d+))?$/.exec(x.ref); return r && +r[1] === +m[1] && +m[2] >= +r[2] && +m[2] <= +(r[4] || r[2]); });
  return t ? t.id : null;
}

export async function mountFrequency(panel, course) {
  const addMaths = course === 'am';
  const syllabus = addMaths ? '0606' : '0580';
  const dataset = addMaths ? 'reviewed-papers-0606.json?v=3' : 'reviewed-papers.json?v=4';
  const response = await fetch(new URL('../data/' + dataset, import.meta.url));
  if (!response.ok) throw new Error('Reviewed papers HTTP ' + response.status);
  const data = await response.json();
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const canPreview = local && await fetch('/__fresh_maths_pack/status')
    .then(result => result.ok && result.headers.get('Content-Type')?.startsWith('application/json') ? result.json() : null)
    .then(status => status?.syllabuses?.includes(syllabus) ?? (syllabus === '0580' && status?.enabled))
    .catch(() => false);
  if (!panel.isConnected) return;

  panel.innerHTML = `
    <div class="frequency-filters${addMaths ? ' frequency-filters--single-tier' : ''}">
      <label>Find a concept <input type="search" name="skill" placeholder="e.g. quadratics"></label>
      ${addMaths ? '' : '<label>Tier <select name="tier"><option value="extended">Extended</option><option value="core">Core</option></select></label>'}
      <label>Years <select name="period"><option value="all">2018–2025</option><option value="current">2025 format</option><option value="legacy">2018–2024</option>${addMaths ? Array.from({ length: 7 }, (_, i) => 2024 - i).map(year => `<option value="${year}">${year}</option>`).join('') : ''}</select></label>
      <label>Paper <select name="component"></select></label>
    </div>
    <details class="frequency-coverage">
      <summary>Which papers are included and how marks are counted</summary>
      <p>Rankings and topic practice use the papers marked Topic indexed below. Papers awaiting topic review are available in the archive.</p>
      <p>Each question part uses its printed mark value. For a part tagged with several concepts, we divide the marks evenly between them for the ranking. A concept’s share uses the full marks available in the selected papers. Questions on removed topics stay outside the rankings.</p>
      ${addMaths ? '<p>The index covers a sample of papers across all eight years. Paper 1 became non-calculator in 2025. The rankings exclude standalone questions on retired topics such as matrices and indices and surds. <a href="https://www.cambridgeinternational.org/Images/662470-2025-2027-syllabus.pdf" target="_blank" rel="noopener">Cambridge 0606 syllabus</a></p>' : ''}
      <p>Expand a concept to see its question parts. Each reference opens the source on another website, in a new tab, at the relevant page when available.</p>
      ${canPreview ? '<p>Choose Show practice PDF under a concept to view the matching question parts in one PDF. The pack follows the selected years and paper.</p>' : ''}
      <p>May/June 2020 papers were published for practice. The exams were cancelled, so these papers are outside the rankings.</p>
      <ul></ul>
    </details>
    <div class="frequency-toolbar">
      <p class="frequency-status" role="status"></p>
      ${local && !canPreview ? '<p class="frequency-meta">To open combined practice PDFs, start this preview with tools/maths-packs.py.</p>' : ''}
    </div>
    <div class="frequency-results"></div>`;

  const search = panel.querySelector('[name="skill"]');
  const tier = panel.querySelector('[name="tier"]');
  if (tier && course === 'core') tier.value = 'core';
  const period = panel.querySelector('[name="period"]');
  const component = panel.querySelector('[name="component"]');
  const status = panel.querySelector('.frequency-status');
  const coverage = panel.querySelector('.frequency-coverage ul');
  const results = panel.querySelector('.frequency-results');
  const archive = archivePapers(addMaths);
  const catalogue = Object.entries(data.topics).flatMap(([topic, skills]) => skills.map(skill => {
    const [code, name, lessonId] = skill;
    if (!addMaths) return { topic, skill, keywords: name + ' ' + topic + ' ' + code };
    const lesson = window.EL.byId[lessonId];
    const unit = window.EL.chapters.am.find(([id]) => id === lesson.ch)[1];
    return {
      topic: unit,
      skill: [code, lesson.title, lessonId],
      keywords: [lesson.title, unit, lesson.ref, lesson.s, code].join(' '),
    };
  }));
  const paperNumbers = () => addMaths ? ['1', '2'] : components[tier.value];
  let openGroups = new Set(['high']);
  let wasSearching = false;

  function setComponents() {
    const previous = component.value;
    component.replaceChildren(new Option('All papers', ''));
    for (const paper of paperNumbers()) {
      const nonCalculator = addMaths ? paper === '1' : paper < '3';
      const format = period.value === 'current' ? (nonCalculator ? ' · Non-calculator' : ' · Calculator') : '';
      component.append(new Option('Paper ' + paper + format, paper));
    }
    if (paperNumbers().includes(previous)) component.value = previous;
  }

  function render() {
    if (results.childElementCount && !wasSearching) {
      openGroups = new Set([...results.querySelectorAll('.frequency-topic[open]')].map(group => group.dataset.band));
    }
    const openSkills = new Set([...results.querySelectorAll('.frequency-refs[open]')].map(skill => skill.dataset.code));
    const query = search.value.trim().toLowerCase();
    const words = query ? query.split(/\s+/) : [];
    const matchesPeriod = paper => {
      if (period.value === 'all') return true;
      if (period.value === 'current') return paper.year === 2025;
      if (period.value === 'legacy') return paper.year < 2025;
      return paper.year === Number(period.value);
    };
    const matchesFilters = paper => paperNumbers().includes(paper.variant[0])
      && matchesPeriod(paper)
      && (!component.value || paper.variant[0] === component.value);
    const archiveSelection = archive.filter(matchesFilters);
    const papers = data.papers.filter(paper => matchesFilters(paper) && !(paper.year === 2020 && paper.session === 'jun'))
      .sort(paperOrder);
    const indexed = new Set(papers.map(paperKey));
    const total = papers.reduce((sum, paper) => sum + paper.maxMarks, 0);
    const { bySkill, taggedMarks } = tally(papers);
    const ranked = catalogue
      .filter(({ keywords, skill: [code] }) => (tier?.value !== 'core' || code.startsWith('C') || bySkill.has(code))
        && words.every(word => keywords.toLowerCase().includes(word)))
      .map(entry => ({ ...entry, stats: bySkill.get(entry.skill[0]),
        ...(tier?.value === 'core' ? { skill: [entry.skill[0], entry.skill[1], coreLesson(entry.skill[0])] } : {}) }))
      .sort((a, b) => (b.stats?.marks ?? 0) - (a.stats?.marks ?? 0) || a.skill[1].localeCompare(b.skill[1]));

    const packFilters = canPreview ? { syllabus, tier: tier?.value ?? 'extended', period: period.value, component: component.value } : null;
    const groups = document.createDocumentFragment();
    for (const [key, title, description] of bands) {
      const entries = ranked.filter(entry => bandFor(entry.stats?.marks ?? 0, total) === key);
      if (!entries.length) continue;
      const group = element('details', '', 'frequency-topic');
      group.dataset.band = key;
      group.open = Boolean(query) || openGroups.has(key);
      const summary = element('summary', '', 'frequency-topic-summary');
      summary.append(element('strong', title), element('span',
        plural(entries.length, 'concept') + ' · ' + description, 'frequency-meta'));
      const list = element('ol', '', 'frequency-skills');
      for (const entry of entries) {
        const row = skillRow(entry, total, syllabus, packFilters);
        row.firstElementChild.open = openSkills.has(entry.skill[0]);
        list.append(row);
      }
      group.append(summary, list);
      groups.append(group);
    }
    results.replaceChildren(groups);
    wasSearching = Boolean(query);
    const sample = fmt(indexed.size) + ' of ' + plural(archiveSelection.length, 'archived paper')
      + ' topic indexed' + (papers.length ? ' · ' + fmt(taggedMarks) + ' of ' + fmt(total) + ' marks tagged.' : '.');
    status.textContent = sample + ' ' + (ranked.length ? plural(ranked.length, 'concept') + '.' : 'No concepts match your search.');

    coverage.replaceChildren(...archiveSelection.map(paper => {
      const item = element('li');
      const reviewed = indexed.has(paperKey(paper));
      const cancelled = paper.year === 2020 && paper.session === 'jun';
      const questionPaper = reviewed || addMaths ? paperUrl(paper, 'qp', syllabus) : archiveUrl(paper);
      item.append(link(paperLabel(paper, syllabus), questionPaper),
        reviewed ? ' · Topic indexed · ' : cancelled ? ' · Practice only (exam cancelled)' : ' · Topic review pending');
      if (reviewed) item.append(link('Mark scheme', paperUrl(paper, 'ms', syllabus)));
      return item;
    }));
  }
  for (const select of [tier, period].filter(Boolean)) select.addEventListener('change', () => {
    setComponents();
    render();
  });
  component.addEventListener('change', render);
  search.addEventListener('input', render);
  setComponents();
  render();
}

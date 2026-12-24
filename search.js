// Fresh homepage: subject counts, the hero "Find your subject" box and the directory filters.
// Everything is read from the subject cards in index.html, so a new card is counted,
// searchable and filterable without touching this file.
(() => {
  const grid = document.querySelector('.fresh-home .grid');
  if (!grid) return;
  const filters = document.querySelector('.filters');
  const search = document.querySelector('#search');
  const chipsBox = document.querySelector('#group-chips');
  const count = document.querySelector('#count');
  const empty = document.querySelector('#empty');
  const emptyQuery = document.querySelector('#empty-query');
  const emptyReset = document.querySelector('#empty-reset');
  const finder = document.querySelector('[data-finder]');
  const finderInput = document.querySelector('#finder-input');
  // The owner's passphrase typed into a search box opens the owner panel (fresh-owner.js, loaded only then).
  const ownerTry = text => {
    if (String(text || '').replace(/\s+/g, '').length < 21) return Promise.resolve(false);
    const go = () => window.FreshOwner ? window.FreshOwner.open(text) : false;
    if (window.FreshOwner) return go();
    return new Promise(resolve => {
      const el = document.createElement('script');
      el.src = 'fresh-owner.js?v=1';
      el.onload = () => Promise.resolve(go()).then(resolve, () => resolve(false));
      el.onerror = () => resolve(false);
      document.head.append(el);
    });
  };
  const finderResults = document.querySelector('#finder-results');
  const finderHint = document.querySelector('#finder-hint');

  // Subject areas in display order. A card with a group not listed here still shows under "All"
  // and gets its own chip named after the group.
  // A card's area is its data-area (falls back to data-group); data-group keeps setting the card colour.
  const AREAS = [
    ['', 'All'],
    ['languages', 'Languages'],
    ['sciences', 'Sciences + Math'],
    ['technology', 'Technology'],
    ['social', 'Social Sciences'],
    ['others', 'Others'],
    ['sat', 'SAT'],
  ];

  const fold = text => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/&/g, 'and').replace(/\s+/g, ' ').trim();
  const text = node => (node ? node.textContent.replace(/\s+/g, ' ').trim() : '');

  const cards = [...grid.querySelectorAll('.card')].map(element => {
    const link = element.querySelector('a');
    const name = text(element.querySelector('h3'));
    const code = text(element.querySelector('.code'));
    const group = element.dataset.group || (element.className.match(/\bcard\s+(\S+)/) || [])[1] || '';
    const tags = [...element.querySelectorAll('.card-tags > span')].map(text);
    return {
      element, name, code, group, tags, area: element.dataset.area || group,
      href: link ? link.getAttribute('href') : '#subjects',
      symbol: text(element.querySelector('.symbol')),
      short: element.dataset.short || name,
      igcse: /^\d{4}$/.test(code),
      title: fold(name),
      codeKey: fold(code),
      aliases: (element.dataset.aliases || '').split('|').map(fold).filter(Boolean),
      body: fold([text(element.querySelector('p')), ...tags, text(element.querySelector('.card-link'))].join(' ')),
    };
  });

  // ---------- counts in the hero and the directory ----------
  const total = cards.length;
  const igcse = cards.filter(card => card.igcse).length;
  const extras = cards.filter(card => !card.igcse).map(card => card.short);
  const listOf = items => items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;
  document.querySelectorAll('[data-count="total"]').forEach(node => { node.textContent = total; });
  document.querySelectorAll('[data-count="igcse"]').forEach(node => { node.textContent = igcse; });
  document.querySelectorAll('[data-count="extras"]').forEach(node => {
    if (extras.length) node.textContent = listOf(extras);
    else node.closest('.hero-lede')?.replaceChildren(`Clear notes, practice questions and interactive tools for ${igcse} IGCSE subjects.`);
  });

  // ---------- matching ----------
  // Name and code matches rank first, then aliases, then words from the card text.
  function score(card, query) {
    if (!query) return 1;
    if (card.title === query || card.codeKey === query) return 100;
    if (card.title.startsWith(query) || card.codeKey.startsWith(query)) return 80;
    if (card.title.split(' ').some(word => word.startsWith(query))) return 70;
    if (card.aliases.some(alias => alias === query)) return 60;
    if (card.title.includes(query) || card.aliases.some(alias => alias.includes(query))) return 50;
    const words = query.split(' ');
    const haystack = `${card.title} ${card.codeKey} ${card.aliases.join(' ')} ${card.body}`;
    if (words.every(word => haystack.includes(word))) return 20;
    return 0;
  }
  const ranked = query => cards
    .map((card, order) => ({ card, order, value: score(card, query) }))
    .filter(entry => entry.value > 0)
    .sort((a, b) => b.value - a.value || a.order - b.order)
    .map(entry => entry.card);

  // ---------- directory: search box and area chips ----------
  let area = '';
  const chips = [];
  if (chipsBox) {
    const known = new Set(AREAS.map(([value]) => value));
    const extraAreas = [...new Set(cards.map(card => card.area))].filter(value => value && !known.has(value))
      .map(value => [value, value.replace(/[-_]/g, ' ').replace(/^./, letter => letter.toUpperCase())]);
    for (const [value, label] of [...AREAS, ...extraAreas]) {
      const amount = value ? cards.filter(card => card.area === value).length : total;
      if (!amount) continue;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip';
      chip.dataset.area = value;
      chip.setAttribute('aria-pressed', String(value === area));
      chip.innerHTML = '<span></span><small></small>';
      chip.firstChild.textContent = label;
      chip.lastChild.textContent = amount;
      chip.lastChild.setAttribute('aria-label', `${amount} ${amount === 1 ? 'subject' : 'subjects'}`);
      chip.addEventListener('click', () => {
        area = value;
        update();
      });
      chipsBox.append(chip);
      chips.push(chip);
    }
  }

  function update() {
    const query = fold(search ? search.value : '');
    let visible = 0;
    for (const card of cards) {
      const show = (!area || card.area === area) && score(card, query) > 0;
      card.element.hidden = !show;
      if (show) visible++;
    }
    chips.forEach(chip => chip.setAttribute('aria-pressed', String(chip.dataset.area === area)));
    grid.dataset.area = area;
    if (count) {
      count.textContent = visible === total ? `${total} subjects`
        : `${visible} of ${total} ${total === 1 ? 'subject' : 'subjects'}`;
    }
    if (empty) {
      empty.hidden = visible > 0;
      if (emptyQuery) emptyQuery.textContent = search && search.value.trim() ? `“${search.value.trim()}”` : 'this filter';
    }
  }

  if (search) {
    search.addEventListener('input', () => {
      if (finderInput && finderInput.value !== search.value) {
        finderInput.value = search.value;
        showResults();
      }
      update();
    });
    search.addEventListener('keydown', event => {
      if (event.key === 'Enter' && search.value.replace(/\s+/g, '').length > 20) {
        event.preventDefault();
        const typed = search.value;
        ownerTry(typed).then(ok => { if (ok) { search.value = ''; search.dispatchEvent(new Event('input')); } });
        return;
      }
      if (event.key === 'Escape' && search.value) {
        search.value = '';
        search.dispatchEvent(new Event('input'));
      }
    });
  }
  if (emptyReset) {
    emptyReset.addEventListener('click', () => {
      area = '';
      if (search) search.value = '';
      if (finderInput) finderInput.value = '';
      showResults();
      update();
      search?.focus();
    });
  }
  if (filters) filters.hidden = false;

  // ---------- hero finder: live matches as links; Enter opens the best match ----------
  const MAX_RESULTS = 4;
  function showResults() {
    if (!finderResults) return [];
    const query = fold(finderInput.value);
    finderResults.replaceChildren();
    if (finderHint) finderHint.hidden = Boolean(query);
    if (!query) return [];
    const matches = ranked(query);
    if (!matches.length) {
      const none = document.createElement('p');
      none.className = 'finder-none';
      none.textContent = `No subject matches “${finderInput.value.trim()}”. Try a subject name or a syllabus code such as 0610.`;
      finderResults.append(none);
      return matches;
    }
    const list = document.createElement('ul');
    list.setAttribute('aria-label', `${matches.length} matching ${matches.length === 1 ? 'subject' : 'subjects'}`);
    matches.slice(0, MAX_RESULTS).forEach((card, index) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = card.href;
      link.className = index === 0 ? 'is-best' : '';
      link.dataset.group = card.group;
      link.innerHTML = '<span class="result-symbol" aria-hidden="true"></span><span class="result-name"></span><span class="result-code"></span>';
      link.children[0].textContent = card.symbol;
      link.children[1].textContent = card.name;
      link.children[2].textContent = card.code;
      item.append(link);
      list.append(item);
    });
    if (matches.length > MAX_RESULTS) {
      const item = document.createElement('li');
      const more = document.createElement('a');
      more.href = '#subjects';
      more.className = 'result-more';
      more.textContent = `See all ${matches.length}`;
      item.append(more);
      list.append(item);
    }
    finderResults.append(list);
    return matches;
  }

  if (finder && finderInput) {
    finderInput.addEventListener('input', () => {
      if (search) {
        search.value = finderInput.value;
        area = '';
        update();
      }
      showResults();
    });
    finderInput.addEventListener('keydown', event => {
      if (event.key === 'Escape' && finderInput.value) {
        finderInput.value = '';
        finderInput.dispatchEvent(new Event('input'));
      }
    });
    finder.addEventListener('submit', event => {
      event.preventDefault();
      if (finderInput.value.replace(/\s+/g, '').length > 20) {
        const typed = finderInput.value;
        ownerTry(typed).then(ok => { if (ok) { finderInput.value = ''; finderInput.dispatchEvent(new Event('input')); } });
        return;
      }
      const query = fold(finderInput.value);
      const matches = query ? ranked(query) : [];
      if (matches.length === 1 || (matches.length && score(matches[0], query) >= 70)) {
        location.href = matches[0].href;
        return;
      }
      // Several loose matches, or none typed: show them in the directory
      document.querySelector('#subjects')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      if (search) search.focus({ preventScroll: true });
    });
  }

  update();
})();

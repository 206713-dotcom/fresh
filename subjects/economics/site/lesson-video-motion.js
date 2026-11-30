/* Visuals for EcBiz films. The player supplies progress from its narration clock. */
const EconVideoMotion = (() => {
  const pictograms = {
    people: 'M8 23v-4a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v4 M16 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8 M4 22v-3a4 4 0 0 1 3-4 M28 22v-3a4 4 0 0 0-3-4',
    person: 'M16 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8 M7 26v-4a6 6 0 0 1 6-6h6a6 6 0 0 1 6 6v4',
    crate: 'M5 10l11-5 11 5v13l-11 5-11-5z M5 10l11 5 11-5 M16 15v13 M10 8l11 5v5',
    clock: 'M16 4a12 12 0 1 0 0 24 12 12 0 1 0 0-24 M16 9v7l5 3',
    choice: 'M7 25h5c7 0 2-16 10-16h4 M7 16h5c7 0 6 9 12 9h2 M22 5l4 4-4 4 M22 21l4 4-4 4',
    graph: 'M5 5v22h23 M9 22l6-7 5 2 7-9 M22 8h5v5',
    market: 'M4 13l3-8h18l3 8 M5 13v14h22V13 M4 13c0 4 7 4 8 0 0 4 8 4 8 0 0 4 8 4 8 0 M12 27v-7h8v7',
    price: 'M4 16l11-11h11v11L15 27z M21 10h.1',
    coin: 'M16 4a12 12 0 1 0 0 24 12 12 0 1 0 0-24 M20 12h-5a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-5 M16 9v14',
    bank: 'M4 12l12-7 12 7z M7 15v8m6-8v8m6-8v8m6-8v8 M4 27h24',
    factory: 'M4 27V14l8 4v-7l8 4V6h6l2 21z M8 22h3m5 0h3m5 0h1',
    tools: 'M4 27l10-10 M13 13l5 5 M12 12l7-7 8 8-7 7z M17 21l7 7 4-4-7-7',
    cart: 'M3 6h5l4 14h13l3-9H10 M13 25h.1 M23 25h.1',
    book: 'M4 6h7c3 0 4 1 5 3 1-2 2-3 5-3h7v19h-7c-3 0-4 1-5 3-1-2-2-3-5-3H4z M16 9v19',
    briefcase: 'M4 11h24v16H4z M11 11V6h10v5 M4 17l12 3 12-3 M16 17v6',
    globe: 'M16 4a12 12 0 1 0 0 24 12 12 0 1 0 0-24 M4 16h24 M16 4c-7 6-7 18 0 24 7-6 7-18 0-24',
    truck: 'M3 7h16v15H3z M19 12h5l5 5v5H19 M9 25a3 3 0 1 0 0-6 3 3 0 1 0 0 6 M24 25a3 3 0 1 0 0-6 3 3 0 1 0 0 6',
    swap: 'M4 10h23l-5-5 M27 22H4l5 5 M27 10l-5 5 M4 22l5-5',
    basket: 'M4 13h24l-3 13H7z M9 13l5-8m9 8-5-8 M12 17v5m8-5v5',
    bars: 'M5 27h23 M7 15h4v12H7z M14 11h4v16h-4z M21 5h4v22h-4z',
    calc: 'M7 4h18v24H7z M10 8h12v5H10z M11 17h.1m5 0h.1m5 0h.1 M11 22h.1m5 0h.1m5 0h.1',
    check: 'M6 5h20v23H6z M10 15l3 3 6-7 M10 23h11',
    seed: 'M16 27V15 M16 17C6 17 5 12 5 7c7 0 11 2 11 10 M16 20c0-8 5-10 11-10 0 6-4 10-11 10',
    court: 'M4 7h24v18H4z M16 7v18 M16 12a4 4 0 1 0 0 8 4 4 0 1 0 0-8'
  };
  const iconRules = [
    ['court', /basketball|volleyball|badminton|court|sport/],
    ['clock', /time|delay|schedule|long run|short run/],
    ['people', /households|buyers|workers|population|birth|death|people|consumers|immigration|migration/],
    ['choice', /choice|alternative|trade-off|opportunity|allocate|what to|who gets/],
    ['bank', /central bank|commercial bank|government|monetary|fiscal/],
    ['calc', /%|÷|=|×|calculat|formula/],
    ['basket', /shopping|basket|grocer|cpi|living cost/],
    ['graph', /curve|axis|elastic|equilibrium|shift|quantity|output rise/],
    ['price', /price|inflation|tariff|tax|wage/],
    ['coin', /income|profit|money|cost|revenue|interest|loan|budget|sav(e|ing)|spend/],
    ['factory', /firm|production|industry|manufactur|business/],
    ['tools', /capital|technology|productivity|equipment|machinery/],
    ['market', /market|supplier|competition|monopoly/],
    ['seed', /land|crop|farm|environment|resource/],
    ['crate', /scarce|good|stock|product|supply/],
    ['truck', /export|import|transport/],
    ['swap', /currency|exchange|payment/],
    ['globe', /econom(y|ies|ic)|global|countr|trade/],
    ['briefcase', /employment|labour|worker|job|career/],
    ['book', /education|skill|study|train/],
    ['check', /exam|mark|answer|question|practice/],
    ['bars', /growth|rise|fall|total|increase|decrease|rate|gdp/],
    ['cart', /consumption|demand|sales|purchase/]
  ];
  const chapterIcons = ['choice', 'market', 'factory', 'bank', 'bars', 'globe', 'check'];
  const icon = name => `<canvas width="64" height="64" data-ev-icon="${name}" aria-hidden="true"></canvas>`;

  function scarcity() {
    const stock = Array.from({ length: 4 }, () => icon('crate')).join('');
    const shoppers = Array.from({ length: 6 }, (_, i) =>
      `<span data-ev-shopper="${i}">${icon('person')}<i aria-hidden="true">${icon('crate')}</i></span>`).join('');
    return `<div class="ev-story ev-scarcity" role="img" aria-label="Four units are shared among six shoppers. Two shoppers are left without a unit.">
      <div class="ev-stock"><span>Limited stock</span><div>${stock}</div></div>
      <div class="ev-story-route" aria-hidden="true"><i></i><span>→</span></div>
      <div class="ev-shoppers"><span>Competing wants</span><div>${shoppers}</div></div>
      <b class="ev-story-result">Stock runs out · Wants remain</b>
    </div>`;
  }

  function court() {
    return `<div class="ev-story ev-court" role="img" aria-label="Basketball, volleyball and badminton want the same court. Basketball gets the slot. The other two teams need another time.">
      <div class="ev-team-list">${['Basketball', 'Volleyball', 'Badminton'].map(team =>
        `<span>${icon('people')}${team}</span>`).join('')}</div>
      <div class="ev-story-route" aria-hidden="true"><i></i><span>→</span></div>
      <div class="ev-court-slot">${icon('court')}<span>One court at 4 pm</span></div>
      <b class="ev-story-result">Basketball gets the slot</b>
    </div>`;
  }

  function opportunity() {
    return `<div class="ev-story ev-court ev-opportunity" role="img" aria-label="Tutoring is chosen. The paid shift is the next best option and its pay is forgone. Football ranks third.">
      <div class="ev-team-list">
        <span>${icon('book')}Tutor a friend</span>
        <span>${icon('briefcase')}Work a paid shift</span>
        <span>${icon('court')}Play football</span>
      </div>
      <div class="ev-story-route" aria-hidden="true"><i></i><span>→</span></div>
      <div class="ev-court-slot">${icon('book')}<span>Tutoring is chosen</span></div>
      <b class="ev-story-result">Opportunity cost · Shift pay forgone</b>
    </div>`;
  }

  function flow(labels, variant, lesson) {
    if (lesson.num === 2864 && variant === 'overview') return scarcity();
    if (lesson.num === 2864 && variant === 'chain') return court();
    if (lesson.num === 2870 && variant === 'chain') return opportunity();
    return `<ol class="ev-flow" data-variant="${variant}">${labels.map(label => {
      const name = iconRules.find(([, test]) => test.test(label.toLowerCase()))?.[0] || chapterIcons[lesson.topic.i];
      return `<li>${icon(name)}<span>${escapeHtml(label)}</span></li>`;
    }).join('')}</ol>`;
  }

  function labelsForCue(text) {
    // Preserve contrasts and multi-step explanations as distinct visual parts.
    const compact = value => value.trim().replace(/^[,:;.!?\s]+|[.!?;,:\s]+$/g, '');
    const breaks = /;\s*|:\s+(?![\d$])|,\s+(?=(?:and|but|so|while|which|whereas|then)\b)|\s+(?=(?:because|but|whereas|while|followed by|meaning that|leading to|resulting in)\b)/i;
    let parts = text.split(breaks).map(compact).filter(Boolean);
    if (parts.length === 1) {
      const list = text.match(/^(.*?\b(?:include|includes|such as|are)\b)\s+(.+,\s+.+)$/i);
      if (list) {
        const examples = list[2].split(/,\s+|\s+and\s+/).map(compact).filter(Boolean);
        if (examples.length >= 2 && examples.length <= 4) parts = [compact(list[1]), ...examples];
      }
    }
    if (parts.length > 4) parts = [...parts.slice(0, 3), parts.slice(3).join(' · ')];
    return parts;
  }

  function forCue(lesson, scene, text, previous) {
    const visual = EconVideoDiagrams.forCue(lesson.num, text, previous);
    if (visual?.visualFlow) return { html: flow(visual.visualFlow, visual.layout || 'chain', lesson) };
    if (visual) return visual;
    const labels = labelsForCue(text);
    if (!labels.length) return { html: scene.visual };
    const primary = scene.visual.includes('class="ev-graph"') || scene.visual.includes('class="ev-story')
      ? scene.visual : '';
    let relation = /\b(?:so|leading to|resulting in|then|consequently)\b/i.test(text) ? 'chain' : 'concept';
    if (labels.length === 2 && /^because\b/i.test(labels[1])) {
      labels.reverse();
      labels[0] = labels[0].replace(/^because\s+/i, '');
      relation = 'chain';
    }
    // If the spoken cue is a fragment, show its subject from the preceding cue when available.
    if (labels.length === 1 && /^(?:it|this|that|these|they|its|another|both|a rise|a fall)\b/i.test(labels[0]) && previous) {
      labels.unshift(labelsForCue(previous).at(-1) || previous);
    }
    return { html: primary + flow(labels, relation, lesson) };
  }

  const sceneParts = new WeakMap();
  const clamp = n => Math.max(0, Math.min(1, n));

  function mount(frame, cueVisual) {
    frame.querySelectorAll('canvas[data-ev-icon]').forEach(canvas => {
      const g = canvas.getContext('2d');
      if (!g || typeof Path2D !== 'function') return;
      g.scale(2, 2);
      g.strokeStyle = 'white';
      g.lineWidth = 1.7;
      g.lineCap = g.lineJoin = 'round';
      g.stroke(new Path2D(pictograms[canvas.dataset.evIcon]));
    });
    sceneParts.set(frame, {
      cueVisual,
      diagram: frame.querySelector('.ev-cue-chart canvas'),
      items: [...frame.querySelectorAll('.ev-flow li')],
      story: frame.querySelector('.ev-story'),
      stock: [...frame.querySelectorAll('.ev-stock canvas')],
      shoppers: [...frame.querySelectorAll('[data-ev-shopper]')],
      curves: [...frame.querySelectorAll('.ev-curve, .ev-shift')],
      markers: [...frame.querySelectorAll('.ev-graph circle, .ev-graph .graph-guide')]
    });
  }

  function update(frame, progress, reduced, cueProgress = progress) {
    const parts = sceneParts.get(frame);
    if (!parts) return;
    const { items, story, stock, shoppers, curves, markers, diagram, cueVisual } = parts;
    if (diagram) EconVideoDiagrams.draw(diagram, cueVisual, reduced ? 1 : cueProgress);
    const focus = Math.min(items.length - 1, Math.floor(cueProgress * items.length));
    if (parts.focus !== focus) {
      parts.focus = focus;
      items.forEach((item, i) => {
        item.dataset.evFocus = i === focus ? 'current' : i < focus ? 'past' : 'next';
      });
    }
    frame.style.setProperty('--ev-flow-position', String(reduced ? 1 : clamp(cueProgress)));
    if (story) {
      const movement = reduced ? 1 : clamp(progress * 1.25);
      const delivery = Math.min(4, Math.floor(movement * 4));
      if (parts.delivery !== delivery) {
        parts.delivery = delivery;
        stock.forEach((unit, i) => { unit.classList.toggle('ev-gone', i >= stock.length - delivery); });
        shoppers.forEach((shopper, i) => { shopper.classList.toggle('ev-received', i < delivery); });
        story.classList.toggle('ev-resolved', reduced || progress >= .8);
      }
      story.style.setProperty('--ev-transfer', String(shoppers.length ? (movement * 4) % 1 : movement));
      story.classList.toggle('ev-transferring', !reduced && movement > 0 && movement < 1);
    }
    curves.forEach((curve, i) => {
      const drawn = reduced ? 1 : clamp((progress - i * .095) / .36);
      if (curve.classList.contains('ev-shift')) curve.style.opacity = String(.12 + .88 * drawn);
      else {
        curve.style.strokeDasharray = '1';
        curve.style.strokeDashoffset = String(1 - drawn);
      }
    });
    markers.forEach(marker => {
      marker.style.opacity = String(reduced ? 1 : .2 + .8 * clamp((progress - .34) / .27));
    });
  }

  return { flow, forCue, mount, update };
})();


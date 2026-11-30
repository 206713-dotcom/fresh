/* Cue-specific economic diagrams for the lesson player. */
const EconVideoDiagrams = (() => {
  const clamp = n => Math.max(0, Math.min(1, n));
  const move = (a, b, t) => a + (b - a) * t;
  const eased = t => { const x = clamp(t); return x * x * (3 - 2 * x); };
  const marketLessons = new Set([2874, 2875, 2876, 2877, 2879, 2880, 2888, 2889, 2897, 2898, 2946]);
  const inflationLessons = new Set([2919, 2929, 2930, 2931]);

  function chart(kind, label, detail, data) {
    return { kind, data, html: `<figure class="ev-cue-chart">
      <figcaption><strong>${escapeHtml(label)}</strong><span>${escapeHtml(detail)}</span></figcaption>
      <canvas width="600" height="260" role="img" aria-label="${escapeHtml(label + '. ' + detail)}"></canvas>
    </figure>` };
  }

  function marketCurve(curve, dir, equilibrium = false) {
    const name = curve === 'D' ? 'Demand' : 'Supply';
    const direction = dir > 0 ? 'right' : 'left';
    const detail = equilibrium
      ? (curve === 'D'
        ? `Equilibrium price and quantity both ${dir > 0 ? 'rise' : 'fall'}`
        : dir > 0 ? 'Equilibrium price falls and quantity rises' : 'Equilibrium price rises and quantity falls')
      : 'Compare quantities at the same price';
    return chart('market', `${name} shifts ${direction}`, detail, { curve, dir, mode: 'shift', equilibrium });
  }

  function along(curve, dir) {
    const name = curve === 'D' ? 'demand' : 'supply';
    return chart('market', `Movement along ${name}`,
      `Price ${dir > 0 ? 'rises' : 'falls'} · Quantity ${curve === 'D' ? (dir > 0 ? 'falls' : 'rises') : (dir > 0 ? 'rises' : 'falls')}`,
      { curve, dir, mode: 'along' });
  }

  function marketCue(id, text, previous) {
    if (!marketLessons.has(id)) return null;
    if (id === 2879) {
      const shortage = /shortage/.test(text), surplus = /surplus/.test(text);
      if (shortage !== surplus && !/or |either /.test(text)) {
        const quantities = /buyers want 40|shortage is 20/.test(text) ? ['$2', '20', '40']
          : /buyers want 20|surplus is 20/.test(text) ? ['$4', '20', '40']
          : /eighty apples|shortage is thirty/.test(text + previous) ? ['$2', '50', '80'] : null;
        return chart('market', shortage ? 'Shortage' : 'Surplus',
          shortage ? 'Quantity demanded exceeds quantity supplied' : 'Quantity supplied exceeds quantity demanded',
          { mode: shortage ? 'shortage' : 'surplus', quantities });
      }
      if (/intersection|market clears|equilibrium is|quantit(y|ies).{0,35}(equal|match)/.test(text)) {
        return chart('market', 'Market equilibrium', 'Demand and supply meet at the clearing price',
          { mode: 'equilibrium', quantities: /30 units/.test(text) ? ['$3', '30', '30'] : null });
      }
    }

    if (id === 2880) {
      if (/both curves move|which curve|original intersection|new intersection/.test(text) && !/compare the new/.test(text)) {
        return chart('market', 'Start at equilibrium', 'The original intersection gives the starting price and quantity',
          { mode: 'equilibrium' });
      }
      if (/demand rising.*demand falling/.test(text)) return chart('market', 'Demand shifts with supply fixed',
        'Right: price and quantity rise · Left: both fall', { mode: 'compare', curve: 'D', equilibrium: true });
      if (/supply rising.*supply falling/.test(text)) return chart('market', 'Supply shifts with demand fixed',
        'Right: lower price, higher quantity · Left: higher price, lower quantity', { mode: 'compare', curve: 'S', equilibrium: true });
      if (/harvest failure|supply (shifts?|moves?) left/.test(text)) return marketCurve('S', -1, true);
      if (/rise in demand|demand rises|both equilibrium price and quantity rise/.test(text)) return marketCurve('D', 1, true);
      if (/compare the new intersection|read the new equilibrium/.test(text)) return chart('market', 'Compare two equilibria',
        'Trace each intersection to both axes', { mode: 'shift', curve: 'D', dir: 1, equilibrium: true });
    }

    if (id === 2889) {
      if (/indirect tax|tax shifts|tax.*cost/.test(text) && !/subsid/.test(text)) return marketCurve('S', -1, true);
      if (/subsid/.test(text) && /lower|supply right|increase.*quantity|more attractive/.test(text) && !/tax/.test(text)) return marketCurve('S', 1, true);
    }
    if (id === 2946 && /demand/.test(text) && /rise|increase|right|appreciat/.test(text) && !/fall|depreciat/.test(text)) {
      return chart('market', 'Demand for the currency rises', 'The exchange rate rises when currency supply stays fixed',
        { mode: 'shift', curve: 'D', dir: 1, equilibrium: true, currency: true });
    }

    if (id >= 2874 && id <= 2877) {
      const curve = id <= 2875 ? 'D' : 'S';
      if (curve === 'D' && /normal goods.*inferior goods/.test(text)) {
        return chart('market', 'Income rises',
          'Normal good: demand shifts right · Inferior good: demand can shift left', { mode: 'compare', curve });
      }
      if (curve === 'D' && /substitute.{0,10}price.*raise demand/.test(text)) return marketCurve('D', 1);
      if (curve === 'D' && /complement.{0,10}price.*reduce demand/.test(text)) return marketCurve('D', -1);
      if (/^a rise contracts it/.test(text) && /quantity demanded/.test(previous)) return along('D', 1);
      if (curve === 'S' && /rise in the product.s own price.*a fall contracts/.test(text)) {
        return chart('market', 'The same supply curve',
          'Higher own price: quantity supplied rises · Lower own price: quantity supplied falls', { mode: 'both-along', curve });
      }
      if (/rightward shift.*leftward shift|shift.*right.*and.*left/.test(text)) {
        return chart('market', 'Two directions a curve can shift', 'Right: more at the same price · Left: less',
          { mode: 'compare', curve });
      }
      if (/shift|whole curve|every given price|at each price|original selling price|at a given price/.test(text)) {
        if (!/inferior goods/.test(text) && /shifts? right|shifting.*right|rightward|farther right|new film|substitute.*price|more popular|cheaper inputs|fall in input costs/.test(text)) return marketCurve(curve, 1);
        if (!/both/.test(text) && /shifts? left|shifting.*left|leftward|higher costs/.test(text)) return marketCurve(curve, -1);
        if (/that change shifts/.test(text) && /fall in input costs/.test(previous)) return marketCurve(curve, 1);
      }
      if (/along|existing (demand |supply )?curve|without altering|read down|read up|downward curve|upward curve/.test(text)) {
        const dir = /price.*(falls|less|lower)|fall in .*price|lowers.*price|read down|downward curve|extends quantity demanded/.test(text) ? -1
          : /price.*(rise|higher|increase)|higher .*price|rise in .*price|read up|upward curve|a rise contracts/.test(text) ? 1 : 0;
        if (dir) return along(curve, dir);
        if (/along the same curve|movement along (demand|supply)/.test(text)) {
          return chart('market', 'Same curve, different point', 'A change in the product’s own price changes the quantity',
            { mode: 'along', curve, dir: curve === 'D' ? -1 : 1 });
        }
      }
      if (/^that is a rise in supply/.test(text) && /right|s₁/.test(previous)) return marketCurve(curve, 1);
      if (/reveals the demand curve|demand slopes down/.test(text)) return along('D', -1);
      if (/supply slopes up|higher price.*offer more/.test(text)) return along('S', 1);
      if (/^that is a shift/.test(text) && /rise|reduc|fall|cost/.test(previous)) {
        const left = /higher costs|costs rise/.test(previous);
        return marketCurve(curve, left ? -1 : 1);
      }
      if (/sum|add|plot/.test(text) && /at (each|every|the same) price/.test(text)) {
        return chart('market', 'Plot each price and total quantity', 'Quantity goes on the horizontal axis',
          { mode: 'plot', curve });
      }
    }

    if (id === 2897 && /labour demand.*(rise|increas|right)|rise in (labour )?demand/.test(text) && !/fall/.test(text)) {
      return chart('market', 'Labour demand shifts right', 'With labour supply fixed, equilibrium wages and employment rise',
        { mode: 'shift', curve: 'D', dir: 1, equilibrium: true, labour: true });
    }
    return null;
  }

  function inflationCue(id, text) {
    if (!inflationLessons.has(id)) return null;
    if (/5% to 2%/.test(text)) return chart('prices', 'Inflation slows while prices keep rising',
      'Illustrative price index: 100 → 105 → 107.1', { points: [100, 105, 107.1], labels: ['Start', '+5%', '+2%'] });
    if (id === 2929 && /125|130|5\s*÷\s*125/.test(text)) {
      return chart('prices', 'Consumer price index', '((130 − 125) ÷ 125) × 100 = 4%',
        { points: [125, 130], labels: ['Earlier CPI', 'Later CPI'] });
    }
    if (id === 2929 && /divide the change|subtract the earlier|multiply by/.test(text)) {
      return { html: `<figure class="ev-cue-chart ev-formula"><figcaption><strong>Inflation rate</strong></figcaption>
        <div class="ev-fraction"><b>Later CPI − earlier CPI</b><b>Earlier CPI</b></div><b>× 100</b></figure>` };
    }
    if (id === 2929 && /negative inflation|falling price level|deflation is a sustained fall/.test(text)) {
      if (/inflation is a sustained rise.*deflation/.test(text)) return chart('prices', 'Inflation and deflation',
        'Inflation: prices rise · Deflation: prices fall', { compare: true });
      return chart('prices', 'The price level falls', 'Negative inflation means deflation',
        { points: [100, 97, 94], labels: ['Start', 'Later', 'Latest'] });
    }
    if (/purchasing power|incomes lag behind prices/.test(text) && !/saver|debt/.test(text)) {
      return chart('basket', 'Purchasing power falls', 'Illustration: the same budget buys fewer items when prices rise', {});
    }
    if (id === 2929 && /representative basket|weighted basket|share of spending|receive more weight/.test(text)) {
      return { visualFlow: /weight|share of spending/.test(text)
        ? ['Representative basket', 'Bigger spending share', 'More weight in CPI']
        : ['Representative basket', 'Track the same basket’s cost', 'Compare the price index'] };
    }
    if (id === 2930 && /demand.pull|customers want more output|demand grows faster/.test(text)) {
      return { visualFlow: ['Demand rises', 'Output cannot keep up', 'General price level rises'] };
    }
    if (id === 2930 && /savers lose real value/.test(text)) {
      return { visualFlow: ['Interest on savings', 'Prices rise faster than interest', 'Savings buy less'] };
    }
    if (id === 2930 && /fixed.rate debt.*borrowers.*lenders/.test(text)) {
      return { visualFlow: ['Repayment stays fixed in money terms', 'Inflation lowers its real value', 'Borrower gains · Lender loses'] };
    }
    if (id === 2931 && /higher interest rates.*(slowing|slow).*consumption|higher interest rates may slow borrowing/.test(text)) {
      return { visualFlow: ['Interest rates rise', 'Borrowing and spending slow', 'Demand-pull inflation can ease'] };
    }
    if (id === 2930 && /cost.push|production becomes more expensive/.test(text)) {
      return { visualFlow: ['Input costs rise', 'Firms pass on some costs', 'General price level rises'] };
    }
    return null;
  }

  function draw(canvas, spec, progress) {
    const g = canvas.getContext('2d');
    if (!g) return;
    g.clearRect(0, 0, canvas.width, canvas.height);
    const p = eased((progress - .08) / .7);
    const ink = '#edf6ee', muted = '#abbfbc', demand = '#71d5ef', supply = '#ffbd86', focus = '#e3f29f';
    function line(x1, y1, x2, y2, color, width = 2, dash = []) {
      g.beginPath();
      g.setLineDash(dash);
      g.strokeStyle = color;
      g.lineWidth = width;
      g.moveTo(x1, y1);
      g.lineTo(x2, y2);
      g.stroke();
      g.setLineDash([]);
    }
    function label(text, x, y, color = ink, align = 'left', size = 21) {
      g.font = `650 ${size}px system-ui, sans-serif`;
      g.fillStyle = color;
      g.textAlign = align;
      g.fillText(text, x, y);
    }
    function dot(x, y, color, radius = 6) {
      g.beginPath();
      g.arc(x, y, radius, 0, Math.PI * 2);
      g.fillStyle = color;
      g.fill();
    }
    function arrow(x1, y1, x2, y2, color) {
      if (Math.hypot(x2 - x1, y2 - y1) < 10) return;
      line(x1, y1, x2, y2, color, 3);
      const angle = Math.atan2(y2 - y1, x2 - x1);
      for (const side of [-1, 1]) {
        line(x2, y2, x2 - 10 * Math.cos(angle + side * .55), y2 - 10 * Math.sin(angle + side * .55), color, 3);
      }
    }

    if (spec.kind === 'basket') {
      label('Before prices rise', 147, 38, ink, 'center');
      label('After prices rise', 451, 38, ink, 'center');
      label('Same budget', 300, 220, muted, 'center');
      for (const [col, limit] of [[147, 4], [451, 3]]) {
        for (let i = 0; i < 4; i++) {
          const x = col - 82 + i * 46;
          const y = col === 451 && i >= limit ? 79 + 31 * p : 79;
          g.fillStyle = col === 451 && i >= limit ? `rgba(232, 166, 120, ${.6 - .4 * p})` : '#4c7770';
          g.fillRect(x, y, 34, 46);
          line(x, y + 15, x + 34, y + 15, '#b3d6be');
          line(x + 17, y, x + 17, y + 12, '#b3d6be');
        }
      }
      arrow(258, 103, 337, 103, focus);
      label('4 items', 147, 160, demand, 'center');
      label(p > .65 ? '3 items' : 'Prices rise', 451, 160, supply, 'center');
      return;
    }

    const x0 = 86, y0 = 209;
    line(x0, 35, x0, y0, muted);
    line(x0, y0, 550, y0, muted);

    if (spec.kind === 'prices') {
      const { points, labels, compare } = spec.data;
      label('Price index', x0, 24, muted);
      if (compare) {
        line(105, 128, 544, 128, '#839397', 1, [5, 4]);
        arrow(140, 128, 140 + 380 * p, 128 - 68 * p, demand);
        arrow(140, 128, 140 + 380 * p, 128 + 59 * p, supply);
        label('Inflation', 518, 46, demand, 'right');
        label('Deflation', 518, 202, supply, 'right');
        return;
      }
      const min = Math.min(...points) - 2, max = Math.max(...points) + 2;
      const plot = points.map((value, i) => [143 + 354 * i / (points.length - 1), 186 - (value - min) / (max - min) * 123]);
      for (const [i, [x, y]] of plot.entries()) {
        line(x, y, x, y0, '#587274', 1, [4, 5]);
        label(labels[i], x, 242, muted, 'center', 18);
        const t = clamp(p * (plot.length - 1) - i + 1);
        if (i && t > 0) {
          const [px, py] = plot[i - 1];
          line(px, py, move(px, x, t), move(py, y, t), demand, 4);
        }
        if (t >= 1 || i === 0) { dot(x, y, demand); label(String(points[i]), x, y - 12, ink, 'center'); }
      }
      return;
    }

    const { mode, curve, equilibrium, currency, labour, quantities } = spec.data;
    const price = currency ? 'Exchange rate' : labour ? 'Wage rate' : 'Price';
    const quantity = currency ? 'Quantity of currency' : labour ? 'Quantity of labour' : 'Quantity';
    label(price, 26, 24, muted);
    label(quantity, 543, 250, muted, 'right');
    const high = 57, low = 186, left = 165, right = 445;
    const yAt = fraction => move(high, low, fraction);
    const xAt = (kind, fraction) => kind === 'D' ? move(left, right, fraction) : move(right, left, fraction);
    function plotCurve(kind, shift = 0, original = false, marker = kind) {
      const color = kind === 'D' ? demand : supply;
      line(xAt(kind, 0) + shift, high, xAt(kind, 1) + shift, low, color, original ? 1.6 : 3.5, original ? [6, 5] : []);
      label(marker, right + shift + 8, kind === 'D' ? 186 : 65, color, 'left', 19);
    }
    function point(q, y, name, color, axis = false) {
      dot(q, y, color);
      label(name, q + 10, y - 9, color, 'left', 19);
      if (axis) {
        line(x0, y, q, y, color, 1.2, [4, 5]);
        line(q, y, q, y0, color, 1.2, [4, 5]);
      }
    }
    if (mode === 'both-along') {
      plotCurve(curve);
      const origin = .5;
      point(xAt(curve, origin), yAt(origin), 'A', muted, true);
      for (const target of [.19, .81]) {
        const f = move(origin, target, p);
        arrow(xAt(curve, origin), yAt(origin), xAt(curve, f), yAt(f), focus);
        if (p > .65) point(xAt(curve, f), yAt(f), target < origin ? 'Higher price' : 'Lower price', focus);
      }
      return;
    }
    if (mode === 'along' || mode === 'plot') {
      plotCurve(curve);
      const fraction = mode === 'plot' ? .65 : move(spec.data.dir > 0 ? .78 : .22, spec.data.dir > 0 ? .22 : .78, p);
      const start = spec.data.dir > 0 ? .78 : .22;
      if (mode === 'along') point(xAt(curve, start), yAt(start), 'A', muted);
      point(xAt(curve, fraction), yAt(fraction), mode === 'plot' ? '●' : 'B', focus, true);
      return;
    }
    if (mode === 'shift' || mode === 'compare') {
      const compareLeft = mode === 'compare' && progress >= .5;
      if (mode === 'compare' && progress >= .99) {
        plotCurve(curve, 0, true, curve + '₀');
        plotCurve(curve, -58, false, curve + 'ₗ');
        plotCurve(curve, 58, false, curve + 'ᵣ');
        if (equilibrium) {
          plotCurve(curve === 'D' ? 'S' : 'D');
          for (const sign of [-1, 1]) {
            const fraction = .5 + (curve === 'D' ? -1 : 1) * sign * 58 / (2 * (right - left));
            point((left + right) / 2 + sign * 29, yAt(fraction), sign > 0 ? 'Eᵣ' : 'Eₗ', focus, true);
          }
        }
        return;
      }
      const amount = mode === 'compare' ? (compareLeft ? -1 : 1) * eased((progress - (compareLeft ? .5 : 0)) / .35) : spec.data.dir * p;
      const shift = amount * 58;
      plotCurve(curve, 0, true);
      plotCurve(curve, shift, false, curve + '₁');
      if (equilibrium) {
        plotCurve(curve === 'D' ? 'S' : 'D');
        const original = (left + right) / 2;
        const fraction = .5 + (curve === 'D' ? -1 : 1) * shift / (2 * (right - left));
        point(original, yAt(.5), 'E₀', muted, true);
        point(original + shift / 2, yAt(fraction), 'E₁', focus, true);
      } else {
        const fraction = .49;
        const x = xAt(curve, fraction);
        line(x0, yAt(fraction), x + Math.max(0, shift), yAt(fraction), muted, 1, [4, 5]);
        arrow(x, yAt(fraction), x + shift, yAt(fraction), focus);
      }
      return;
    }
    plotCurve('D');
    plotCurve('S');
    point((left + right) / 2, yAt(.5), 'E', focus, true);
    if (mode === 'equilibrium') {
      if (quantities) {
        label(quantities[0], x0 - 9, yAt(.5) + 6, focus, 'right', 18);
        label(quantities[1], (left + right) / 2, y0 + 23, focus, 'center', 18);
      }
      return;
    }
    const target = mode === 'shortage' ? .75 : .23;
    const fraction = move(.5, target, p);
    const qd = xAt('D', fraction), qs = xAt('S', fraction), y = yAt(fraction);
    line(x0, y, Math.max(qs, qd), y, muted, 1, [4, 6]);
    line(qs, y, qd, y, focus, 5);
    dot(qs, y, supply); dot(qd, y, demand);
    if (p > .7) {
      label(quantities?.[0] || 'P', x0 - 9, y + 6, ink, 'right', 18);
      label(quantities?.[1] || (mode === 'shortage' ? 'Qs' : 'Qd'), Math.min(qs, qd), y + 25, ink, 'center', 17);
      label(quantities?.[2] || (mode === 'shortage' ? 'Qd' : 'Qs'), Math.max(qs, qd), y + 25, ink, 'center', 17);
    }
  }

  function otherCue(id, text) {
    if (id === 2895 && /shorter travel.*security.*better hours/.test(text)) {
      return { visualFlow: ['Lower pay', 'Shorter commute', 'Greater security', 'Better hours'], layout: 'concept' };
    }
    if (id === 2903 && /spread some costs.*small firm/.test(text)) {
      return { visualFlow: ['Large firm · Overheads spread over more sales', 'Small firm · Tailored service and faster changes'], layout: 'concept' };
    }
    if (id === 2905 && /divide some costs.*specialists/.test(text)) {
      return { visualFlow: ['Firm expands', 'Spread costs across more units', 'Make more use of specialists'] };
    }
    if (id === 2905 && /communication or coordination/.test(text)) {
      return { visualFlow: ['Firm gets larger', 'Coordination gets harder', 'Average cost can rise'] };
    }
    if (id === 2916 && /difference determines.*deficit or surplus/.test(text)) {
      return { visualFlow: ['Revenue > spending · Surplus', 'Revenue < spending · Deficit', 'Revenue = spending · Balanced'], layout: 'concept' };
    }
    if (id === 2924 && /demand falls.*fewer orders.*reduce output/.test(text)) {
      return { visualFlow: ['Demand falls', 'Firms receive fewer orders', 'Output falls'] };
    }
    if (id === 2924 && /job losses.*income and spending/.test(text)) {
      return { visualFlow: ['Firms cut jobs', 'Household incomes fall', 'Households spend less'] };
    }
    if (id === 2933 && /figures account.*prices and population/.test(text)) {
      return { visualFlow: ['Adjust for price differences', 'Divide by population', 'Compare real output per person'] };
    }
    if (id === 2936 && /balance of births and deaths.*arrivals and departures|two balances.*overall change/.test(text)) {
      return { visualFlow: ['Births − deaths', 'Arrivals − departures', 'Add both balances'], layout: 'concept' };
    }
    if (id === 2944 && /tariff raises.*quota limits/.test(text)) {
      return { visualFlow: ['Tariff · Importing costs more per unit', 'Quota · Fewer units are permitted'], layout: 'concept' };
    }
    if (id === 2945 && /multiply by the quoted/.test(text)) {
      return { visualFlow: ['Home currency', '× Quoted rate', 'Foreign currency'] };
    }
    if (id === 2949 && /deficit can arise.*imports.*export/.test(text)) {
      return { visualFlow: ['Import spending rises', 'Export receipts fall', 'Other payments exceed receipts'], layout: 'concept' };
    }
    return null;
  }

  function forCue(id, text, previous = '') {
    const cue = text.toLowerCase();
    return marketCue(id, cue, previous.toLowerCase()) || inflationCue(id, cue) || otherCue(id, cue);
  }

  return { forCue, draw };
})();

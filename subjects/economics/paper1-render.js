/* Shared by practice, topic checks and the Paper 1 workspace. */
const EconPaper1View = (() => {
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const letter = index => 'ABCD'[index];
  const table = (headers, rows, extra = '') => '<div class="p1-table-scroll"><table class="p1-table ' + extra +
    '"><thead><tr>' + headers.map(header => '<th scope="col">' + escape(header) + '</th>').join('') +
    '</tr></thead><tbody>' + rows.join('') + '</tbody></table></div>';
  function diagram(graph, embedded = false) {
    const bars = graph.bars;
    const points = bars ? bars.series.flatMap(series => series.values.map((value, k) => [k + 1, value])) :
      [...graph.lines.flatMap(series => series.points), ...graph.points.map(mark => mark.point), ...(graph.ticks ?? [])];
    const right = bars ? bars.labels.length + .65 : (graph.maxX ?? Math.max(...points.map(([x]) => x))) * 1.16;
    const low = graph.minY ?? 0;
    const top = (graph.maxY ?? Math.max(...points.map(([, y]) => y), graph.horizontal?.value ?? 0));
    const high = top + (top - low) * .14;
    const x = value => 67 + value / right * 370;
    const y = value => 239 - (value - low) / (high - low) * 199;
    const coordinate = value => Math.round(value * 100) / 100;
    const el = (x, y, value, anchor = 'middle') => '<text x="' + x + '" y="' + y +
      '" text-anchor="' + anchor + '">' + escape(value) + '</text>';
    const segment = (a, b, style) => '<line class="' + style + '" x1="' + x(a[0]) + '" x2="' + x(b[0]) +
      '" y1="' + y(a[1]) + '" y2="' + y(b[1]) + '"/>';
    const ticks = graph.ticks ?? [];
    let markup = segment([0,low],[right,low],'p1-axis') + segment([0,low],[0,high],'p1-axis');
    if (bars) {
      const grid = Array.from({length: 5}, (_, k) => Math.ceil(top/4) * k);
      markup += grid.filter(value => value < high).map(value =>
        segment([0,value],[right,value],'p1-guide') + el(60,y(value)+4,value,'end')).join('');
      markup += bars.labels.map((label,k) => el(x(k+1),259,label)).join('');
      markup += bars.series.map(({label, values}, index) => values.map((value,k) => {
        const left = x(k+1) + (index - bars.series.length/2) * 30 + 1;
        return '<rect class="p1-bar p1-series-' + index + '" x="' + left + '" y="' + y(value) + '" width="28" height="' +
          (y(0)-y(value)) + '"/>' + el(left+14,y(value)-5,value);
      }).join('') + '<rect class="p1-bar p1-series-' + index + '" width="12" height="12" x="' + (95 + index * 160) +
        '" y="297"/>' + el(113 + index * 160,307,label,'start')).join('');
    } else {
      if (graph.guides) markup += ticks.map(([a,b]) =>
        segment([a,low],[a,b],'p1-guide') + segment([0,b],[a,b],'p1-guide')).join('');
      // Two values close together (30 and 32) keep their labels apart: each moves half of what is missing.
      const axisTicks = (axis, scale, gap, draw) => {
        const marks = [...new Set(ticks.map(row => row[axis]))].filter(value => axis ? value !== low : value)
          .map(value => ({value, at: scale(value)})).sort((a, b) => a.at - b.at);
        for (let pass = 0; pass < 4; pass++) for (let k = 1; k < marks.length; k++) {
          const missing = gap - (marks[k].at - marks[k-1].at);
          if (missing > .1) { marks[k-1].at -= missing/2; marks[k].at += missing/2; }
        }
        return marks.map(({value, at}) => draw(at, coordinate(value))).join('');
      };
      markup += axisTicks(0, x, 34, (at, value) => el(at,259,value));
      markup += axisTicks(1, y, 17, (at, value) => el(60,at+4,value,'end'));
      if (graph.horizontal) markup += segment([0,graph.horizontal.value],[right,graph.horizontal.value],'p1-control') +
        el(74,y(graph.horizontal.value)-7,graph.horizontal.label,'start');
      const named = []; // where each curve's name went, so two that end close together do not print over each other
      const nameY = (at, line, label) => {
        while (named.some(([px, py, end]) => Math.abs(py - line) < 16 && at < end && px < at + label.length * 9)) line -= 17;
        named.push([at, line, at + label.length * 9]);
        return line;
      };
      markup += graph.lines.map((series, index) => {
        const [a,b] = series.points.at(-1), at = Math.min(432,x(a)+7);
        return '<polyline class="p1-curve p1-series-' + index + '" points="' +
          series.points.map(([a,b]) => x(a)+','+y(b)).join(' ') + '"/>' +
          (series.label ? el(at,nameY(at,Math.max(32,y(b)-8),series.label),series.label,'start') : '');
      }).join('');
      // E₁ and E₂: the left one is named on its left and the right one on its right, where no curve runs
      const pair = graph.points.length === 2 && graph.points.every(({label}) => /^E/.test(label)) && graph.points[0].point[0] !== graph.points[1].point[0];
      markup += graph.points.map(({label, point:[a,b]}, index) => {
        const leftOne = pair && a < graph.points[1-index].point[0];
        return '<circle class="p1-point" cx="' + x(a) + '" cy="' + y(b) + '" r="3.1"/>' +
          (pair ? el(x(a)+(leftOne?-11:11),y(b)+5,label,leftOne?'end':'start') : el(x(a)+7,y(b)+(index%2?15:-8),label,'start'));
      }).join('');
    }
    const lines = bars ? bars.series.map(({label,values}) => label + ': ' + values.map((n,k)=>bars.labels[k]+' '+n).join(', ')) :
      [...graph.lines.map(({label,points}) => (label || 'Curve') + ': ' + points.map(([a,b])=>coordinate(a)+', '+coordinate(b)).join('; ')),
        ...graph.points.map(({label,point:[a,b]})=>label+': '+coordinate(a)+', '+coordinate(b))];
    const tag = embedded ? 'span' : 'figure';
    return '<' + tag + ' class="p1-figure"><svg viewBox="0 0 473 ' + (bars ? 322 : 294) +
      '" role="img" aria-label="' + escape(graph.y + ' against ' + graph.x) + '"><desc>' +
      escape(lines.join('. ')) + '</desc>' + markup + el(250,282,graph.x) + el(67,20,graph.y,'start') + '</svg></' + tag + '>';
  }
  function stimulus(question) {
    const {data, graph} = question;
    return (data ? table(data.headers,data.rows.map(row => '<tr>'+row.map((cell,k) =>
      (k===0?'<th scope="row">':'<td>') + escape(cell) + (k===0?'</th>':'</td>')).join('')+'</tr>')) : '') +
      (graph ? diagram(graph) : '');
  }
  // The caller retains its existing choice handlers and feedback states.
  function choices(question, control) {
    if (question.optionGraphs) {
      const points = question.optionGraphs.flatMap(graph => graph.lines.flatMap(line => line.points));
      const maxX = Math.max(...points.map(([x])=>x)), maxY = Math.max(...points.map(([,y])=>y));
      return '<div class="p1-graph-options">' + question.optionGraphs.map((graph,i) => control(i,diagram({...graph,maxX,maxY},true))).join('') + '</div>';
    }
    if (!question.rows) return question.options.map((option, i) => control(i, escape(option))).join('');
    return table(['Option', ...question.columns],question.rows.map((row,i) =>
      '<tr><th scope="row">' + control(i, '', row.map(escape).join(', ')) + '</th>' +
      row.map(cell => '<td>' + escape(cell) + '</td>').join('') + '</tr>'), 'p1-answers');
  }
  function buttons(question, attribute) {
    const html = choices(question, (i, label, accessible) =>
      '<button type="button" ' + attribute + '="' + i + '"' +
      (accessible ? ' aria-label="' + letter(i) + ': ' + accessible + '"' : '') + '><span class="p1-option-letter">' +
      letter(i) + '</span>' + (label ? ' ' + label : '') + '</button>');
    return question.rows || question.optionGraphs ? html : '<div class="opts">' + html + '</div>';
  }
  function radios(question, name, settings = {}) {
    const {chosen, review, resultFor, badge, required = true} = settings;
    return choices(question, (i, text, accessible) => {
      const value = String(i), result = review ? resultFor(value) : null;
      return '<label class="choice p1-radio"' + (result ? ' data-outcome="' + escape(result[0]) + '"' : '') +
        '><input type="radio"' + (required ? ' required' : '') + ' name="' + escape(name) + '" value="' + value + '"' +
        (accessible ? ' aria-label="' + letter(i) + ': ' + accessible + '"' : '') +
        (chosen === value ? ' checked' : '') + (review ? ' disabled' : '') + '> ' +
        '<span class="p1-option-letter">' + letter(i) + '</span>' + (text ? ' ' + text : '') +
        (result ? badge(...result) : '') + '</label>';
    });
  }
  return {stimulus, buttons, radios};
})();



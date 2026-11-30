const EconLessonModelPlayer = (() => {
  const palette = ['#216fa5', '#af4f32', '#268160', '#765884'];
  const numbers = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 2 });
  const scaleLabel = (n, unit) => unit === '$' ? (n < 0 ? '−' : '') + '$' + numbers.format(Math.abs(n)) :
    numbers.format(n) + (unit === '%' ? '%' : unit ? ' ' + unit : '');
  const escape = escapeHtml;

  function drawGraph(canvas, graph) {
    const width = Math.round(canvas.getBoundingClientRect().width);
    if (!width) return;
    const height = width < 420 ? 220 : 250;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.style.height = height + 'px';
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    const g = canvas.getContext('2d');
    if (!g) return;
    g.scale(scale, scale);
    const left = 43, top = 31, right = width - 19, bottom = height - 40;
    const x = n => left + n / graph.maxX * (right - left);
    const y = n => bottom - n / graph.maxY * (bottom - top);
    function line(x1, y1, x2, y2, colour, dash = []) {
      g.strokeStyle = colour;
      g.setLineDash(dash);
      g.beginPath();
      g.moveTo(x1, y1);
      g.lineTo(x2, y2);
      g.stroke();
    }
    function text(label, px, py, align = 'left', colour = '#304849', bold = false) {
      g.font = (bold ? '650 12px ' : '11px ') + 'system-ui, sans-serif';
      g.fillStyle = colour;
      g.textAlign = align;
      g.fillText(label, px, py);
    }
    for (let i = 0; i <= 4; i++) {
      const q = i * graph.maxX / 4, p = i * graph.maxY / 4;
      g.lineWidth = 1;
      line(x(q), top, x(q), bottom, '#e2e9e5');
      line(left, y(p), right, y(p), '#e2e9e5');
      text(numbers.format(q), x(q), bottom + 15, 'center');
      if (i) text(numbers.format(p), left - 7, y(p) + 4, 'right');
    }
    line(left, top, left, bottom, '#758987');
    line(left, bottom, right, bottom, '#758987');
    text(graph.y, left, 16, 'left', '#263c40', true);
    text(graph.x, (right + left) / 2, height - 6, 'center', '#263c40', true);

    g.save();
    g.beginPath();
    g.rect(left, top, right - left, bottom - top);
    g.clip();
    for (const curve of graph.lines) {
      g.strokeStyle = palette[curve.colour];
      g.lineWidth = curve.dashed ? 1.6 : 2.6;
      g.setLineDash(curve.dashed ? [5, 4] : []);
      g.beginPath();
      curve.points.forEach(([qx, py], i) => {
        if (i) g.lineTo(x(qx), y(py));
        else g.moveTo(x(qx), y(py));
      });
      g.stroke();
    }
    g.restore();
    const placed = [];
    for (const point of graph.points) {
      const px = x(point.x), py = y(point.y), colour = palette[point.colour];
      if (px < left || px > right || py < top || py > bottom) continue;
      g.lineWidth = 1;
      line(left, py, px, py, colour, [2, 4]);
      line(px, py, px, bottom, colour, [2, 4]);
      g.setLineDash([]);
      g.beginPath();
      g.arc(px, py, 4.4, 0, Math.PI * 2);
      g.fillStyle = colour;
      g.fill();
      const close = placed.some(([ax, ay]) => Math.abs(px - ax) < 28 && Math.abs(py - ay) < 17);
      text(point.label, px > right - 32 ? px - 7 : px + 7, close ? py + 15 : py - 8,
        px > right - 32 ? 'right' : 'left', colour, true);
      placed.push([px, py]);
    }
  }

  function visualHtml(visual) {
    if (visual.type === 'graph') {
      return '<canvas class="em-canvas" aria-hidden="true"></canvas>' +
        '<ul class="em-legend" aria-label="Chart legend">' + visual.lines.map(line =>
          `<li><i style="--em-line:${palette[line.colour]}"${line.dashed ? ' class="em-dashed"' : ''}></i>${escape(line.label)}</li>`).join('') + '</ul>';
    }
    if (visual.type === 'bars') {
      const values = visual.items.map(([, value]) => value);
      const min = Math.min(0, ...values), max = Math.max(1, ...values);
      const toPercent = n => (n - min) / (max - min) * 100;
      const zero = toPercent(0);
      return `<ul class="em-bars">${visual.items.map(([label, value]) => {
        const position = toPercent(value);
        return `<li><span>${escape(label)}</span><b>${escape(scaleLabel(value, visual.unit))}</b>
          <div class="em-bar-track" aria-hidden="true" style="--em-zero:${zero}%;--em-left:${Math.min(zero, position)}%;--em-span:${Math.abs(position - zero)}%;--em-line:${palette[value < 0 ? 1 : 0]}"><i></i></div></li>`;
      }).join('')}</ul>`;
    }
    return `<${visual.parallel ? 'ul' : 'ol'} class="em-flow${visual.parallel ? ' em-compare' : ''}">${visual.items.map(item =>
      `<li>${escape(item)}</li>`).join('')}</${visual.parallel ? 'ul' : 'ol'}>`;
  }

  function mount(host, model) {
    const defaults = Object.fromEntries(model.controls.map(control => [control.key, control.value]));
    let values = { ...defaults };
    let graph = null;
    let refreshTimer;
    host.innerHTML = `<div class="em-heading"><div><h3>${escape(model.title)}</h3><p>${escape(model.instruction)}</p></div>
      <button class="chip" type="button" data-em-reset>Reset</button></div>
      <div class="em-panel"><div class="em-controls" role="group" aria-label="Diagram controls">${model.controls.map(control =>
        `<label class="em-control" data-em-control="${control.key}"><span><b>${escape(control.label)}</b>${control.options ? '' : '<output></output>'}</span>
          ${control.options ? `<select data-em-value="${control.key}">${control.options.map((option, i) => `<option value="${i}">${escape(option)}</option>`).join('')}</select>` :
            `<input data-em-value="${control.key}" type="range" min="${control.min}" max="${control.max}" step="${control.step}" value="${control.value}">`}
        </label>`).join('')}</div>
        <div class="em-visual"></div>
        <dl class="em-metrics"></dl>
        <p class="em-takeaway"></p><span class="em-sr" role="status"></span>
      </div>`;
    const visualHost = host.querySelector('.em-visual');
    const metricsHost = host.querySelector('.em-metrics');
    const takeawayHost = host.querySelector('.em-takeaway');
    const status = host.querySelector('[role="status"]');
    const inputs = [...host.querySelectorAll('[data-em-value]')];
    const redraw = () => {
      const canvas = visualHost.querySelector('canvas');
      if (graph && canvas) drawGraph(canvas, graph);
    };
    function render(announce = true) {
      for (const [i, control] of model.controls.entries()) {
        const input = inputs[i];
        const wrapper = input.closest('[data-em-control]');
        wrapper.hidden = control.show ? !control.show(values) : false;
        if (input.value !== String(values[control.key])) input.value = values[control.key];
        if (!control.options) {
          const label = scaleLabel(values[control.key], control.unit);
          wrapper.querySelector('output').textContent = label;
          input.setAttribute('aria-valuetext', label);
        }
      }
      const { visual, metrics, takeaway } = model.evaluate(values);
      graph = visual.type === 'graph' ? visual : null;
      visualHost.innerHTML = visualHtml(visual);
      redraw();
      metricsHost.innerHTML = metrics.map(([label, value]) => `<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('');
      metricsHost.hidden = !metrics.length;
      takeawayHost.textContent = takeaway;
      clearTimeout(refreshTimer);
      if (announce) refreshTimer = setTimeout(() => {
        status.textContent = [...metrics.map(item => item.join(': ')), takeaway].join('. ');
      }, 220);
    }
    host.addEventListener('input', event => {
      const key = event.target.dataset.emValue;
      if (key === undefined) return;
      values[key] = Number(event.target.value);
      render();
    });
    host.querySelector('[data-em-reset]').addEventListener('click', () => {
      values = { ...defaults };
      render();
    });
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(redraw) : null;
    observer?.observe(visualHost);
    render(false);
    return () => {
      clearTimeout(refreshTimer);
      observer?.disconnect();
    };
  }

  return { mount };
})();

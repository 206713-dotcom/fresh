const EconLessonModelPlayer = (() => {
  // calm "Mint ledger" colours: forest green, copper, slate blue, plum
  const palette = ['#2f7a55', '#b8672f', '#3c7298', '#6a5a9a'];
  const numbers = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 2 });
  const scaleLabel = (n, unit) => unit === '$' ? (n < 0 ? '−' : '') + '$' + numbers.format(Math.abs(n)) :
    numbers.format(n) + (unit === '%' ? '%' : unit ? ' ' + unit : '');
  const escape = escapeHtml;
  const reduceMotion = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  let fontFamily = '';
  const font = () => fontFamily || (fontFamily = (getComputedStyle(document.body).fontFamily || 'system-ui, sans-serif'));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => 1 - Math.pow(1 - t, 3);

  function rounded(g, x, y, w, h, r) {
    g.beginPath();
    if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h);
  }

  // y of a polyline at a given x (or null outside it)
  function valueAt(points, qx) {
    for (let i = 1; i < points.length; i++) {
      const [x1, y1] = points[i - 1], [x2, y2] = points[i];
      if ((qx >= x1 && qx <= x2) || (qx <= x1 && qx >= x2)) return x1 === x2 ? y1 : y1 + (y2 - y1) * (qx - x1) / (x2 - x1);
    }
    return null;
  }

  // blend two graphs of the same shape, so a change glides instead of jumping
  function blend(a, b, t) {
    if (!a || a.lines.length !== b.lines.length || a.points.length !== b.points.length ||
      a.lines.some((line, i) => line.points.length !== b.lines[i].points.length)) return b;
    return {
      ...b,
      maxX: lerp(a.maxX, b.maxX, t), maxY: lerp(a.maxY, b.maxY, t),
      lines: b.lines.map((line, i) => ({ ...line, points: line.points.map(([x, y], k) => [lerp(a.lines[i].points[k][0], x, t), lerp(a.lines[i].points[k][1], y, t)]) })),
      points: b.points.map((point, i) => ({ ...point, x: lerp(a.points[i].x, point.x, t), y: lerp(a.points[i].y, point.y, t) })),
    };
  }

  function drawGraph(canvas, graph, hover) {
    const width = canvas.offsetWidth;
    if (!width) return;
    const height = width < 420 ? 230 : width < 720 ? 268 : 340;
    const zoom = canvas.getBoundingClientRect().width / width || 1;   // big screens show the page larger
    const scale = Math.min(window.devicePixelRatio || 1, 2) * zoom;
    if (canvas.style.height !== height + 'px') canvas.style.height = height + 'px';
    const W = Math.round(width * scale), H = Math.round(height * scale);
    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;
    const g = canvas.getContext('2d');
    if (!g) return;
    g.setTransform(scale, 0, 0, scale, 0, 0);
    g.clearRect(0, 0, width, height);
    const left = 46, top = 34, right = width - 22, bottom = height - 42;
    const x = n => left + n / graph.maxX * (right - left);
    const y = n => bottom - n / graph.maxY * (bottom - top);
    const family = font();
    function line(x1, y1, x2, y2, colour, dash = []) {
      g.strokeStyle = colour;
      g.setLineDash(dash);
      g.beginPath();
      g.moveTo(x1, y1);
      g.lineTo(x2, y2);
      g.stroke();
    }
    function text(label, px, py, align = 'left', colour = '#56706a', bold = false, size = 11.5) {
      g.font = `${bold ? 600 : 400} ${size}px ${family}`;
      g.fillStyle = colour;
      g.textAlign = align;
      g.textBaseline = 'alphabetic';
      g.fillText(label, px, py);
    }
    function pill(label, px, py, align, colour) {
      g.font = `600 12px ${family}`;
      const w = g.measureText(label).width + 12, h = 19;
      const bx = align === 'right' ? px - w : px, by = py - 14;
      g.setLineDash([]);
      g.fillStyle = 'rgba(255, 255, 255, .94)';
      g.strokeStyle = colour + '55';
      g.lineWidth = 1;
      rounded(g, bx, by, w, h, 9); g.fill(); g.stroke();
      g.fillStyle = colour;
      g.textAlign = 'left';
      g.fillText(label, bx + 6, by + 13.5);
    }

    // soft plot area and grid
    g.fillStyle = '#fbfdfa';
    g.fillRect(left, top, right - left, bottom - top);
    g.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const q = i * graph.maxX / 4, p = i * graph.maxY / 4;
      if (i) {
        line(x(q), top, x(q), bottom, 'rgba(47, 122, 85, .09)');
        line(left, y(p), right, y(p), 'rgba(47, 122, 85, .09)');
      }
      text(numbers.format(Math.round(q * 100) / 100), x(q), bottom + 16, 'center');
      if (i) text(numbers.format(Math.round(p * 100) / 100), left - 8, y(p) + 4, 'right');
    }
    // axes with small arrowheads
    g.lineWidth = 1.4;
    g.lineCap = 'round';
    line(left, bottom, left, top - 6, '#3f5a50');
    line(left, bottom, right + 6, bottom, '#3f5a50');
    g.setLineDash([]);
    g.fillStyle = '#3f5a50';
    g.beginPath(); g.moveTo(left, top - 10); g.lineTo(left - 4, top - 2); g.lineTo(left + 4, top - 2); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(right + 10, bottom); g.lineTo(right + 2, bottom - 4); g.lineTo(right + 2, bottom + 4); g.closePath(); g.fill();
    text(graph.y, left + 8, 18, 'left', '#1d4a3a', true, 12);
    text(graph.x, (right + left) / 2, height - 8, 'center', '#1d4a3a', true, 12);

    g.save();
    g.beginPath();
    g.rect(left, top - 2, right - left + 2, bottom - top + 2);
    g.clip();
    g.lineJoin = 'round';
    g.lineCap = 'round';
    for (const curve of graph.lines) {
      g.strokeStyle = palette[curve.colour];
      g.globalAlpha = curve.dashed ? .75 : 1;
      g.lineWidth = curve.dashed ? 1.8 : 3;
      g.setLineDash(curve.dashed ? [6, 5] : []);
      g.beginPath();
      curve.points.forEach(([qx, py], i) => {
        if (i) g.lineTo(x(qx), y(py));
        else g.moveTo(x(qx), y(py));
      });
      g.stroke();
    }
    g.globalAlpha = 1;
    g.restore();

    // hover readout: a guide line and the value of each solid curve there
    if (hover != null && hover >= left && hover <= right) {
      const qx = (hover - left) / (right - left) * graph.maxX;
      g.lineWidth = 1;
      line(hover, top, hover, bottom, 'rgba(29, 74, 58, .35)', [3, 4]);
      g.setLineDash([]);
      const rows = [];
      graph.lines.forEach(curve => {
        if (curve.dashed) return;
        const v = valueAt(curve.points, qx);
        if (v == null || v < 0 || v > graph.maxY) return;
        g.beginPath(); g.arc(hover, y(v), 4, 0, Math.PI * 2);
        g.fillStyle = '#fff'; g.fill();
        g.lineWidth = 2; g.strokeStyle = palette[curve.colour]; g.stroke();
        rows.push([curve.label, v, palette[curve.colour]]);
      });
      if (rows.length) {
        g.font = `600 11.5px ${family}`;
        const lines = [`${graph.x}: ${numbers.format(Math.round(qx * 10) / 10)}`, ...rows.map(([label, v]) => `${label}: ${numbers.format(Math.round(v * 10) / 10)}`)]
          .map(s => s.length > 38 ? s.slice(0, 36) + '…' : s);
        const w = Math.max(...lines.map(s => g.measureText(s).width)) + 18, h = lines.length * 17 + 10;
        const bx = hover + 12 + w > right ? hover - 12 - w : hover + 12, by = top + 4;
        g.fillStyle = 'rgba(251, 253, 249, .97)';
        g.strokeStyle = 'rgba(20, 42, 35, .16)';
        g.lineWidth = 1;
        rounded(g, bx, by, w, h, 10); g.fill(); g.stroke();
        lines.forEach((s, i) => {
          g.fillStyle = i ? rows[i - 1][2] : '#3f5a50';
          g.textAlign = 'left';
          g.fillText(s, bx + 9, by + 19 + i * 17);
        });
      }
    }

    const placed = [];
    for (const point of graph.points) {
      const px = x(point.x), py = y(point.y), colour = palette[point.colour];
      if (px < left - 1 || px > right + 1 || py < top - 1 || py > bottom + 1) continue;
      g.lineWidth = 1.2;
      line(left, py, px, py, colour + 'aa', [2, 4]);
      line(px, py, px, bottom, colour + 'aa', [2, 4]);
      g.setLineDash([]);
      g.beginPath(); g.arc(px, py, 10, 0, Math.PI * 2);
      g.fillStyle = colour + '22'; g.fill();
      g.beginPath(); g.arc(px, py, 5.5, 0, Math.PI * 2);
      g.fillStyle = '#fff'; g.fill();
      g.beginPath(); g.arc(px, py, 4, 0, Math.PI * 2);
      g.fillStyle = colour; g.fill();
      if (!point.label) continue;
      const close = placed.some(([ax, ay]) => Math.abs(px - ax) < 44 && Math.abs(py - ay) < 22);
      const flip = px > right - 60;
      pill(point.label, flip ? px - 10 : px + 10, close ? py + 22 : py - 8, flip ? 'right' : 'left', colour);
      placed.push([px, py]);
    }
  }

  function legendHtml(visual) {
    return visual.lines.map(line =>
      `<li><i style="--em-line:${palette[line.colour]}"${line.dashed ? ' class="em-dashed"' : ''}></i>${escape(line.label)}</li>`).join('');
  }

  function barsParts(visual) {
    const values = visual.items.map(([, value]) => value);
    const min = Math.min(0, ...values), max = Math.max(1, ...values);
    const toPercent = n => (n - min) / (max - min) * 100;
    const zero = toPercent(0);
    return visual.items.map(([label, value]) => {
      const position = toPercent(value);
      return { label, value: scaleLabel(value, visual.unit), style: `--em-zero:${zero}%;--em-left:${Math.min(zero, position)}%;--em-span:${Math.abs(position - zero)}%;--em-line:${palette[value < 0 ? 1 : 0]}` };
    });
  }

  function visualHtml(visual) {
    if (visual.type === 'graph') {
      return '<canvas class="em-canvas" aria-hidden="true"></canvas>' +
        '<ul class="em-legend" aria-label="Chart legend">' + legendHtml(visual) + '</ul>';
    }
    if (visual.type === 'bars') {
      return `<ul class="em-bars">${barsParts(visual).map(bar =>
        `<li><span>${escape(bar.label)}</span><b>${escape(bar.value)}</b>
          <div class="em-bar-track" aria-hidden="true" style="${bar.style}"><i></i></div></li>`).join('')}</ul>`;
    }
    return `<${visual.parallel ? 'ul' : 'ol'} class="em-flow${visual.parallel ? ' em-compare' : ''}">${visual.items.map(item =>
      `<li>${escape(item)}</li>`).join('')}</${visual.parallel ? 'ul' : 'ol'}>`;
  }

  function mount(host, model) {
    const defaults = Object.fromEntries(model.controls.map(control => [control.key, control.value]));
    let values = { ...defaults };
    let graph = null, shown = null, from = null, t0 = 0, raf = 0, hover = null, kind = '';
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
    const canvasOf = () => visualHost.querySelector('canvas');
    const redraw = () => {
      const canvas = canvasOf();
      if (shown && canvas) drawGraph(canvas, shown, hover);
    };
    function tick(now) {
      const t = Math.min(1, (now - t0) / 320);
      shown = t >= 1 ? graph : blend(from, graph, ease(t));
      redraw();
      raf = t < 1 ? requestAnimationFrame(tick) : 0;
    }
    function glideTo(next) {
      cancelAnimationFrame(raf); raf = 0;
      if (!shown || reduceMotion()) { shown = next; redraw(); return; }
      from = shown; t0 = performance.now();
      raf = requestAnimationFrame(tick);
    }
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
      const sameKind = kind === visual.type;
      kind = visual.type;
      if (visual.type === 'graph') {
        graph = visual;
        if (sameKind && canvasOf()) {
          visualHost.querySelector('.em-legend').innerHTML = legendHtml(visual);
          glideTo(visual);
        } else {
          visualHost.innerHTML = visualHtml(visual);
          shown = visual; redraw();
        }
      } else {
        cancelAnimationFrame(raf); raf = 0;
        graph = shown = null;
        const bars = visual.type === 'bars' && sameKind ? [...visualHost.querySelectorAll('.em-bars li')] : [];
        const parts = visual.type === 'bars' ? barsParts(visual) : [];
        if (bars.length && bars.length === parts.length) {
          // update in place so the bars slide to their new length
          parts.forEach((bar, i) => {
            bars[i].querySelector('span').textContent = bar.label;
            bars[i].querySelector('b').textContent = bar.value;
            bars[i].querySelector('.em-bar-track').setAttribute('style', bar.style);
          });
        } else visualHost.innerHTML = visualHtml(visual);
      }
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
    visualHost.addEventListener('pointermove', event => {
      const canvas = canvasOf();
      if (!canvas || event.target !== canvas || event.pointerType === 'touch') return;
      const r = canvas.getBoundingClientRect(); hover = (event.clientX - r.left) * (canvas.offsetWidth / r.width || 1);
      if (!raf) redraw();
    });
    visualHost.addEventListener('pointerleave', () => { hover = null; if (!raf) redraw(); });
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(redraw) : null;
    observer?.observe(visualHost);
    render(false);
    return () => {
      clearTimeout(refreshTimer);
      cancelAnimationFrame(raf);
      observer?.disconnect();
    };
  }

  return { mount };
})();

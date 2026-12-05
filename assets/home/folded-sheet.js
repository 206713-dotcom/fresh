(() => {
  const stage = document.querySelector('[data-sheet-stage]');
  const hero = stage?.closest('.hero');
  const canvas = stage?.querySelector('[data-sheet-canvas]');
  if (hero && canvas && typeof freshSheetShaders !== 'undefined' && 'IntersectionObserver' in window && 'ResizeObserver' in window) {
    mountSheet(hero, stage, canvas);
  }

  function makeRenderer(target) {
    const gl = target.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      powerPreference: 'low-power',
    });
    if (!gl) return null;

    const { vertex, fragment } = freshSheetShaders;
    const derivativeSupport = gl.getExtension('OES_standard_derivatives');
    const material = derivativeSupport ? '#extension GL_OES_standard_derivatives : enable\n' + fragment : fragment;
    const program = gl.createProgram();
    const buffer = gl.createBuffer();
    if (!program || !buffer) {
      if (program) gl.deleteProgram(program);
      if (buffer) gl.deleteBuffer(buffer);
      return null;
    }

    const dispose = () => {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, material]]) {
      const shader = gl.createShader(type);
      if (!shader) {
        dispose();
        return null;
      }
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        dispose();
        return null;
      }
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      dispose();
      return null;
    }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const resolution = gl.getUniformLocation(program, 'uResolution');
    const layout = gl.getUniformLocation(program, 'uLayout');
    const scroll = gl.getUniformLocation(program, 'uProgress');

    return {
      draw(width, height, format, progress) {
        gl.viewport(0, 0, width, height);
        gl.uniform2f(resolution, width, height);
        gl.uniform1f(layout, format);
        gl.uniform1f(scroll, progress);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
      dispose,
    };
  }

  function mountSheet(hero, stage, canvas) {
    const controller = new AbortController();
    const { signal } = controller;
    const header = document.querySelector('.site-header');
    const mobile = matchMedia('(max-width: 760px)');
    const tablet = matchMedia('(max-width: 1120px)');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const pixels = 560000;
    let renderer = null;
    let attempted = false;
    let visible = false;
    let frame = 0;
    let drawn = null;

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function draw() {
      frame = 0;
      if (document.hidden || !visible || reducedMotion.matches) return;
      const headerBottom = Math.max(0, header?.getBoundingClientRect().bottom || 0);
      if (stage.getBoundingClientRect().bottom <= headerBottom) return;
      // The sticky header is the visible top edge. Use the hero's position so
      // fragment links, scroll restoration and upward scroll share the same pose.
      const departure = Math.max(0, headerBottom - hero.getBoundingClientRect().top);
      const progress = Math.min(1, departure / (mobile.matches ? 75 : 240));
      const format = mobile.matches ? 2 : tablet.matches ? 1 : 0;
      if (!attempted) {
        attempted = true;
        renderer = makeRenderer(canvas);
      }
      if (!renderer) return;
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (!w || !h) return;
      const density = Math.min(devicePixelRatio || 1, 2, Math.sqrt(pixels / (w * h)));
      const width = Math.max(1, Math.round(w * density));
      const height = Math.max(1, Math.round(h * density));
      if (drawn && drawn.width === width && drawn.height === height && drawn.format === format && drawn.progress === progress) {
        stage.classList.add('has-sheet');
        return;
      }
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      renderer.draw(width, height, format, progress);
      drawn = { width, height, format, progress };
      stage.classList.add('has-sheet');
    }

    function schedule() {
      if (!frame && visible && !document.hidden && !reducedMotion.matches) frame = requestAnimationFrame(draw);
    }

    addEventListener('scroll', schedule, { passive: true, signal });
    mobile.addEventListener('change', schedule, { signal });
    tablet.addEventListener('change', schedule, { signal });
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) {
        stop();
        stage.classList.remove('has-sheet');
      } else schedule();
    }, { signal });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else schedule();
    }, { signal });
    canvas.addEventListener('webglcontextlost', event => {
      event.preventDefault();
      renderer = null;
      drawn = null;
      stage.classList.remove('has-sheet');
      stop();
    }, { signal });
    canvas.addEventListener('webglcontextrestored', () => {
      attempted = false;
      schedule();
    }, { signal });

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else stop();
    });
    const resize = new ResizeObserver(schedule);
    intersection.observe(stage);
    resize.observe(stage);

    addEventListener('pagehide', event => {
      if (event.persisted) return;
      controller.abort();
      intersection.disconnect();
      resize.disconnect();
      stop();
      renderer?.dispose();
    }, { signal });
  }
})();

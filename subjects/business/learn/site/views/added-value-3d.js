/* EcBiz Business — the 3D added-value configurator for lesson 1.1.
 *
 * Hearth & Grain seeded loaves, in three dimensions: pick a recipe and a packaging, drag the price, and watch
 * bought-in cost, added value and profit change while the loaf turns on its board. Registered through
 * Models.register() (models.js), so Models.clear() tears the renderer down like every other model.
 *
 * three.js is pinned to one exact version (0.187.0, the same release the History subject vendors) through the
 * import map in learn/index.html, and is only imported when the figure first scrolls into view — an
 * IntersectionObserver, the way models.js gates its animation. If the module, the .glb or WebGL itself fails,
 * the canvas is swapped for the models/loaf.png render and the controls and numbers keep working: the lesson
 * must never show an empty box. prefers-reduced-motion turns the idle spin off.
 */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  /* The lesson's own case (data/lessons.json, lesson 1.1 practice): Hearth & Grain, £0.80 of ingredients,
     £0.20 of bought-in packaging, sold at £2.50 → bought-in £1.00, added value £1.50. Money is held in whole
     pence so the arithmetic is exact. */
  const RECIPES = { plain: { ing: 80 }, seeded: { ing: 95 }, sourdough: { ing: 105 } };
  const PACKS = { bag: { cost: 20, node: 'bag' }, box: { cost: 35, node: 'box' }, tin: { cost: 90, node: 'tin' } };
  const OTHER = [['Wages', 55], ['Energy', 10], ['Rent', 25], ['Advertising', 5]];
  const OTHER_TOT = OTHER.reduce((a, c) => a + c[1], 0); /* £0.95 */
  const money = p => (p < 0 ? '−£' : '£') + (Math.abs(p) / 100).toFixed(2);
  const GLB = 'site/models/loaf.glb?v=av3d-1', PNG = 'site/models/loaf.png?v=av3d-1';
  const reduce = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };

  /* Only the pieces the shared .fig CSS does not already cover; the frame, pills, read-out and note reuse
     app.css (.fig, .fig-head, .seg, .read, .fig-note), so both themes come for free. */
  const CSS = `
.av3d-view { min-width: 0; }
.av3d-stage { position: relative; height: 340px; border-radius: 12px; overflow: hidden; }
.av3d-stage [hidden] { display: none; }
.av3d-stage canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: grab; }
.av3d-stage canvas:active { cursor: grabbing; }
.av3d-fb { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
.av3d-cap { margin: 6px 2px 0; font-size: 12.5px; color: var(--ink-2); text-align: center; }
.av3d-profit { border-top: 1px solid var(--line-2); padding-top: 12px; display: grid; gap: 10px; min-width: 0; }
.av3d-profit h4 { margin: 0; font: 600 15px var(--display); color: var(--ink); }
.av3d-sub, .av3d-tip { margin: 0; font-size: 13.5px; line-height: 1.5; color: var(--ink-2); }
.av3d-costs { display: flex; flex-wrap: wrap; gap: 6px 16px; font-size: 13.5px; color: var(--ink-2); }
.av3d-costs b { font-weight: 500; color: var(--ink); font-variant-numeric: tabular-nums; }
.read .big.av3d-neg { color: #c2483c; } html.dark .read .big.av3d-neg { color: #ef8f84; }
.av3d-case { display: block; margin-top: 2px; padding-top: 8px; border-top: 1px dashed var(--line-2); font-size: 13px; }
@media (max-width: 640px) { .av3d-stage { height: 260px; } }`;
  if (!document.getElementById('av3d-css')) {
    const st = document.createElement('style'); st.id = 'av3d-css'; st.textContent = CSS; document.head.appendChild(st);
  }

  function disposeObj(obj) {
    obj.traverse(o => {
      if (!o.isMesh) return;
      if (o.geometry) o.geometry.dispose();
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach(m => {
        if (!m) return;
        ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap'].forEach(k => { if (m[k] && m[k].dispose) m[k].dispose(); });
        m.dispose();
      });
    });
  }

  window.Models.register('addedValue3d', 'Added value configurator', function (root, addKill) {
    /* ---------- the frame, the same shape models.js builds for every live model ---------- */
    root.className = 'fig';
    root.innerHTML = `<div class="fig-head"><h3>Added value configurator</h3><span class="live-dot">Live</span></div>
      <div class="fig-body">
        <div class="fig-split">
          <div class="av3d-view">
            <div class="av3d-stage"><canvas aria-label="A seeded loaf on a wooden board with a paper bag, a printed box and a gift tin. Drag to turn it." role="img"></canvas>
            <img class="av3d-fb" alt="A seeded loaf on a wooden board with a paper bag, a printed box and a gift tin." hidden></div>
            <p class="av3d-cap">Drag to turn it.</p>
          </div>
          <div class="ctl">
            <div class="cf-field"><span class="cf-flab">Recipe</span><div class="seg" role="group" data-seg="recipe" aria-label="Recipe">
              <button type="button" data-v="plain" class="is-on">Plain</button><button type="button" data-v="seeded">Seeded</button><button type="button" data-v="sourdough">Sourdough</button></div></div>
            <div class="cf-field"><span class="cf-flab">Packaging</span><div class="seg" role="group" data-seg="pack" aria-label="Packaging">
              <button type="button" data-v="bag" class="is-on">Paper bag</button><button type="button" data-v="box">Printed box</button><button type="button" data-v="tin">Gift tin</button></div></div>
            <label for="av3d-price"><span>Selling price <b data-out="price"></b></span><input id="av3d-price" data-k="price" type="range" min="150" max="500" step="10" value="250"></label>
            <div class="read" data-read></div>
          </div>
        </div>
        <div class="av3d-profit">
          <h4>Added value is not profit</h4>
          <p class="av3d-sub">The same loaf also carries wages, energy, rent and advertising. Those costs are paid out of the added value — they are never part of the bought-in cost:</p>
          <div class="av3d-costs">${OTHER.map(c => `<span>${c[0]} <b>${money(c[1])}</b></span>`).join('')}<span>Total <b>${money(OTHER_TOT)}</b></span></div>
          <div class="read" data-profit></div>
          <p class="av3d-tip"><b>Exam tip:</b> wages, energy, rent and advertising are never deducted when calculating added value — only bought-in materials and packaging come off the selling price.</p>
        </div>
      </div>
      <p class="fig-note">Added value = selling price − cost of bought-in ingredients and packaging. It is not profit: wages, energy, rent and advertising are still paid out of it.</p>`;

    const body = root.querySelector('.fig-body'), read = root.querySelector('[data-read]'), profit = root.querySelector('[data-profit]');
    const canvas = root.querySelector('canvas'), fb = root.querySelector('.av3d-fb'), cap = root.querySelector('.av3d-cap');
    const stage = root.querySelector('.av3d-stage');
    const S = { recipe: 'plain', pack: 'bag', price: 250 };

    /* ---------- the numbers: bought-in, added value, profit — live, no submit button ---------- */
    function ui() {
      const ing = RECIPES[S.recipe].ing, pack = PACKS[S.pack].cost, bought = ing + pack;
      const av = S.price - bought, pct = Math.round(av / S.price * 100), pr = av - OTHER_TOT, neg = pr < 0;
      root.querySelector('[data-out="price"]').textContent = money(S.price);
      read.innerHTML = `<span>Bought-in per loaf</span>
        <span class="eqn">${money(ing)} ingredients + ${money(pack)} packaging = ${money(bought)}</span>
        <span>Added value per loaf</span>
        <span class="big">${money(av)}</span>
        <span class="eqn">${money(S.price)} − ${money(bought)} = ${money(av)}</span>
        <span>Added value is ${pct}% of the selling price.</span>
        <span class="av3d-case">${S.recipe === 'plain' && S.pack === 'bag' && S.price === 250
          ? `<b>This is the lesson's practice question.</b> Hearth &amp; Grain, Plain, paper bag, £2.50: bought-in £0.80 + £0.20 = £1.00, so added value = £2.50 − £1.00 = £1.50.`
          : `The lesson's practice question: Hearth &amp; Grain, Plain, paper bag, £2.50 — bought-in £1.00, added value £1.50.`}</span>`;
      profit.innerHTML = `<span>Profit per loaf</span>
        <span class="big${neg ? ' av3d-neg' : ''}">${money(pr)}</span>
        <span class="eqn">${money(av)} added value − ${money(OTHER_TOT)} other costs = ${money(pr)}</span>
        <span>${neg
          ? `Below ${money(OTHER_TOT)} of added value the loaf does not cover wages, energy, rent and advertising — that is a loss, shown in red.`
          : `What is left after the other costs is profit. Added value is the bigger figure: it is measured before those costs.`}</span>`;
      applyScene();
    }

    /* ---------- controls: the same data-k / data-seg conventions models.js redraw restores.
       The listeners sit on .fig-body, which models.js's redraw replaces, so they cannot stack up. ---------- */
    body.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; ui(); });
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-seg] button'); if (!b) return;
      const g = b.parentElement; [...g.children].forEach(c => c.classList.toggle('is-on', c === b));
      S[g.dataset.seg] = b.dataset.v; ui();
    });

    /* ---------- the 3D: created only when the figure scrolls into view ---------- */
    let dead = false, onVis = false, started = false, raf = 0, io = null;
    let THREE = null, renderer = null, scene = null, camera = null, controls = null, parts = null, dirty = true;

    function applyScene() {
      dirty = true;
      if (!parts) return;
      if (parts.seeds) parts.seeds.visible = S.recipe === 'seeded';
      parts.bag.visible = S.pack === 'bag';
      parts.box.visible = S.pack === 'box';
      parts.tin.visible = S.pack === 'tin';
    }
    function fallback() {
      canvas.hidden = true; cap.hidden = true; fb.src = PNG; fb.hidden = false;
    }
    function startLoop() {
      cancelAnimationFrame(raf);
      const tick = () => {
        if (dead || !onVis || !renderer) { raf = 0; return; }
        if (controls.autoRotate) dirty = true;
        if (dirty) { controls.update(); renderer.render(scene, camera); dirty = false; }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }
    async function init3D() {
      const [t, lo, oc] = await Promise.all([import('three'), import('three/addons/loaders/GLTFLoader.js'), import('three/addons/controls/OrbitControls.js')]);
      if (dead) return;
      THREE = t;
      const gltf = await new lo.GLTFLoader().loadAsync(GLB);
      if (dead) { disposeObj(gltf.scene); return; }
      scene = gltf.scene;
      parts = {};
      ['loaf', 'board', 'bag', 'box', 'tin', 'seeds'].forEach(n => { scene.traverse(o => { if (!parts[n] && o.name === n) parts[n] = o; }); });
      if (!parts.loaf || !parts.bag || !parts.box || !parts.tin) throw new Error('loaf.glb is missing parts');

      const night = dark(); /* read at mount time, like models.js: midnight paints on a dark canvas */
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.setSize(stage.clientWidth, stage.clientHeight, false);
      camera = new THREE.PerspectiveCamera(38, stage.clientWidth / stage.clientHeight, 0.01, 20);
      const box = new THREE.Box3().setFromObject(scene), c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3());
      const r = Math.max(s.x, s.y, s.z) || 0.5;
      camera.position.set(c.x + r * 0.95, c.y + r * 0.8, c.z + r * 1.2);
      scene.add(new THREE.HemisphereLight(0xfff4e0, night ? 0x2a332c : 0xb9a88f, night ? 1.5 : 1.1));
      const key = new THREE.DirectionalLight(0xffffff, night ? 1.7 : 1.4); key.position.set(0.9, 1.4, 0.7); scene.add(key);
      const fill = new THREE.DirectionalLight(0xdfe8ff, night ? 0.7 : 0.5); fill.position.set(-0.8, 0.6, -0.9); scene.add(fill);

      controls = new oc.OrbitControls(camera, canvas);
      controls.target.copy(c);
      controls.enablePan = false;
      controls.enableZoom = false;                 /* no zooming past the model */
      controls.enableDamping = true; controls.dampingFactor = 0.08;
      controls.minPolarAngle = Math.PI / 2 - 0.3;  /* horizontal drag, small vertical range */
      controls.maxPolarAngle = Math.PI / 2 + 0.12;
      controls.autoRotate = !reduce();             /* respects prefers-reduced-motion */
      controls.autoRotateSpeed = 0.9;
      controls.addEventListener('change', () => { dirty = true; });
      controls.addEventListener('start', () => { controls.autoRotate = false; });
      addResize();
      applyScene();
      startLoop();
    }
    let ro3d = null;
    function addResize() {
      if (!window.ResizeObserver) return;
      ro3d = new ResizeObserver(() => {
        if (dead || !renderer) return;
        const w = stage.clientWidth, h = stage.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); dirty = true;
      });
      ro3d.observe(stage);
    }

    io = new IntersectionObserver(es => {
      const v = es[0].isIntersecting; onVis = v;
      if (v) { if (!started) { started = true; init3D().catch(fallback); } else startLoop(); }
      else cancelAnimationFrame(raf);
    });
    io.observe(stage);
    if (!window.IntersectionObserver) { started = true; onVis = true; init3D().catch(fallback); }

    addKill(() => {
      dead = true; onVis = false; cancelAnimationFrame(raf); raf = 0;
      if (io) io.disconnect();
      if (ro3d) ro3d.disconnect();
      try { if (controls) controls.dispose(); } catch (e) { }
      if (scene) disposeObj(scene);
      if (renderer) { try { renderer.dispose(); } catch (e) { } try { renderer.forceContextLoss(); } catch (e) { } }
      scene = null; renderer = null; camera = null; controls = null; parts = null;
    });

    ui();
  }, ['l1-1']);
})();
import {createGlobe, defaultLight, dayHours, releaseCloseup} from './world-renderer.js';
import * as THREE from 'three';
import {satelliteRig} from './satellites.js';
import { WORLDS } from './astronomy-data.js';
import { orbitPhysics } from './astronomy-math.js';

const loader = new THREE.TextureLoader();
const assets = './assets/worlds/';
const maps = new Map();
const planets = WORLDS.slice(0, 9);
const descriptions = {
  sun: 'Our nearest star turns hydrogen into helium, releasing the light and heat that reach every planet in the Solar System.',
  mercury: 'A small, cratered planet where a single solar day lasts longer than a trip around the Sun.',
  venus: 'Beneath the bright clouds of Venus, a thick carbon dioxide atmosphere traps enough heat to melt lead.',
  earth: 'Liquid oceans, shifting continents and a thin blue atmosphere make our home unique among the planets.',
  mars: 'An iron-rich desert shaped by ancient rivers, with immense volcanoes and ice caps at both poles.',
  jupiter: 'The largest planet in our Solar System. Bands of fast-moving clouds surround storms that can outlast generations.',
  saturn: 'A gas giant encircled by billions of pieces of ice and rock. Its rings stretch hundreds of thousands of kilometres across.',
  uranus: 'An ice giant tilted so far to one side that its poles take turns facing the Sun for decades.',
  neptune: 'At the outer edge of the planetary system, fierce winds race through the blue atmosphere of this distant ice giant.',
};
const ordinal = ['Our star', 'First planet', 'Second planet', 'Third planet', 'Fourth planet', 'Fifth planet', 'Sixth planet', 'Seventh planet', 'Eighth planet'];

// `mini` is for worlds drawn a few pixels wide, such as those on the orbit map.
export function planetMap(id, mini = false) {
  const key = mini ? id + ':mini' : id;
  if (maps.has(key)) return maps.get(key);
  const name = id === 'venus' ? 'venus_atmosphere' : id;
  const file = mini ? assets + 'mini/' + name + '.jpg' : id === 'earth' ? './assets/earth-blue-marble.jpg' :
    assets + name + (id.endsWith('ring_alpha') ? '.png' : '.jpg');
  const map = loader.load(file);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.anisotropy = 4;
  maps.set(key, map);
  return map;
}

// A screen-filling sky at the far plane leaves the orbital coordinates untouched.
export function createSky(group) {
  const material = new THREE.ShaderMaterial({
    uniforms: {
      sky: { value: planetMap('stars_milky_way') },
      strength: { value: 1 },
      yaw: { value: 0 },
      ratio: { value: 1 },
    },
    depthWrite: false,
    depthTest: false,
    vertexShader: `varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy, 1., 1.); }`,
    fragmentShader: `uniform sampler2D sky;
      uniform float strength, yaw, ratio;
      varying vec2 vUv;
      void main() {
        vec2 p = (vUv - .5) * vec2(ratio, 1.);
        vec2 q = mat2(.91,-.415,.415,.91) * p;
        vec2 tex = q * vec2(.22,.44) + vec2(.46 + yaw,.465);
        vec3 galaxy = texture2D(sky, tex).rgb;
        vec3 color = vec3(.0014,.0029,.007) + galaxy * vec3(.53,.73,1.12);
        color += vec3(.003,.007,.015) * exp(-4. * abs(q.y - .1));
        vec2 beam=q-vec2(.09,.135);
        color+=vec3(.005,.014,.033)*exp(-7.*length(beam));
        color+=vec3(.007,.002,.001)*exp(-8.*length(beam-vec2(.36,-.31)));
        gl_FragColor = vec4(color * strength, 1.);
        #include <colorspace_fragment>
      }`,
  });
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  sky.frustumCulled = false;
  sky.renderOrder = -1000;
  group.add(sky);
  // Large sharp screens get the full panorama once the first view has settled.
  if (innerWidth * devicePixelRatio > 1900 && navigator.deviceMemory >= 8 && !navigator.connection?.saveData) {
    setTimeout(() => loader.load(assets + '8k_stars_milky_way.jpg', map => {
      map.colorSpace = THREE.SRGBColorSpace;
      map.wrapS = THREE.RepeatWrapping;
      map.anisotropy = 4;
      material.uniforms.sky.value = map;
    }), 6000);
  }
  return sky;
}

const paths = {
  tune:'<path d="M3 7h5m4 0h9M3 17h10m4 0h4"/><circle cx="10" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',
  orbit: '<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="11" ry="5" transform="rotate(-35 12 12)"/>',
  zoomIn: '<path d="M5 12h14M12 5v14"/>',
  zoomOut: '<path d="M5 12h14"/>',
  reset: '<path d="M3 11a9 9 0 1 1 2.4 7M3 5v6h6"/>',
  play: '<path d="M7 4l12 8-12 8Z" fill="currentColor"/>',
  pause: '<path stroke-width="3" d="M8 5v14M16 5v14"/>',
  layers: '<path d="M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  drag: '<path d="M9 12V5a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-7 7h-1c-3 0-4-1-6-4l-4-6a2 2 0 0 1 3-2l3 3"/>',
  close: '<path d="M5 5l14 14M5 19L19 5"/>',
};
export function icon(id) {
  return '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+paths[id]+'</svg>';
}

export function createGallery(adapter, root, onExplore, onSystem) {
  const { camera, controls, canvas, group, flyTo } = adapter;
  const app = document.getElementById('app');
  const portrait = createGlobe(planetMap);
  group.add(portrait.model);
  let satellites;
  const panel = document.createElement('section');
  panel.className = 'planet-gallery';
  panel.setAttribute('aria-label','Planet viewer');
  const tool = (id, label) => '<button type="button" data-tool="'+id+'" title="'+label+'" aria-label="'+label+'">'+icon(id)+'</button>';
  panel.innerHTML = `
    <div class="planet-copy">
      <div class="planet-kicker"></div>
      <h1 aria-live="polite"></h1>
      <p></p>
      <dl></dl>
      <div class="planet-actions">
        <button data-tool="explore">${icon('layers')} <span></span></button>
        <button data-tool="system">${icon('orbit')} Orbit view</button>
      </div>
    </div>
    <div class="planet-tools">
      ${tool('tune','Lighting and motion')}
      ${tool('zoomIn','Zoom in')}${tool('zoomOut','Zoom out')}${tool('reset','Reset view')}
    </div>
    <section class="lens-settings" hidden aria-label="View settings">
      <header><strong>Lighting &amp; motion</strong><button aria-label="Close settings" data-tool="close">&times;</button></header>
      <label class="light-adjust">Sunlight angle <output></output><input type="range" min="-170" max="170" step="1" aria-label="Sunlight angle"></label>
      <label>Rotation speed<select aria-label="Rotation speed"><option value="cinematic">Cinematic</option><option value="physical">1 hour per second</option><option value="slow">Slow motion</option></select></label>
      <label class="layer-check"><input type="checkbox" checked> <span></span></label>
      <label class="moon-toggle"><input type="checkbox" checked> <span>Orbiting moons</span></label>
      <p class="moon-note"></p><p class="motion-note"></p>
      <button data-tool="restore">Restore defaults</button>
    </section>
    <button class="solar-tour" data-tool="tour" aria-pressed="false" aria-label="Start planet tour" title="Tour the Sun and all eight planets">
      <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><circle cx="20" cy="20" r="18" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/><path d="M16 13L27 20L16 27Z"/></svg>
      <span>Planet tour</span>
    </button>
    <div class="planet-gesture">${icon('drag')} Drag to rotate · Tap the globe to zoom in</div>
    <div class="planet-shelf">
      <nav aria-label="Select a world">${planets.map(body => `
        <button data-world="${body.id}"><span class="planet-mini"><img src="./assets/worlds/${body.id}-mini.png" alt=""></span>
        <span>${body.name}</span></button>`).join('')}</nav>
      <div class="planet-play"></div>
    </div>`;
  root.append(panel);
  const copy = panel.querySelector('.planet-copy');
  const play = panel.querySelector('.planet-play');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let rotating = !reduced.matches;
  let body = planets[3];
  const preferences=panel.querySelector('.lens-settings');
  const dial=preferences.querySelector('input[type=range]');
  const speed=preferences.querySelector('select');
  const feature=preferences.querySelector('input[type=checkbox]');
  const tuner=panel.querySelector('[data-tool=tune]');
  const note=preferences.querySelector('.motion-note');
  const satelliteBox=preferences.querySelector('.moon-toggle input');
  satelliteBox.onchange=()=>{
    satellites.root.visible=satelliteBox.checked;
    if(satelliteBox.checked)satellites.update(0);else satellites.clear();
  };
  const typeLabels={sun:'Plasma loops',earth:'Clouds and city lights',venus:'Cloud cover',saturn:'Icy rings',jupiter:'Dust ring',uranus:'Narrow rings',neptune:'Faint rings'};
  function light(){
    portrait.setSun(Number(dial.value));
    preferences.querySelector('output').textContent=dial.value+'°';
  }
  function explain(){
    const period=dayHours[body.id];
    const text=period>72?(period/24).toFixed(1)+' Earth days':period.toFixed(1)+' hours';
    note.textContent=(body.id==='sun'?'Equatorial rotation':'One rotation')+' takes about '+text+'. '+(speed.value==='physical'?'Spin follows this period. Atmospheric motion is illustrative.':'Motion is sped up for viewing.');
  }
  function settings(){
    dial.value=defaultLight(body.id);light();
    feature.checked=true;
    feature.parentElement.hidden=!typeLabels[body.id];
    feature.nextElementSibling.textContent=typeLabels[body.id]||'';
    dial.parentElement.hidden=body.id==='sun';
    explain();
  }
  function showSettings(open){
    preferences.hidden=!open;
    tuner.setAttribute('aria-expanded',String(open));
  }
  const tourButton=panel.querySelector('.solar-tour');
  const progress=tourButton.querySelector('circle:last-of-type');
  let tour=null;
  function setTour(active) {
    tour=active?{seconds:0,index:0}:null;
    tourButton.setAttribute('aria-pressed',String(active));
    tourButton.querySelector('span').textContent=active?'End tour':'Planet tour';
    tourButton.querySelector('path').setAttribute('d',active?'M15 15H25V25H15Z':'M16 13L27 20L16 27Z');
    tourButton.title=active?'End planet tour':'Tour the Sun and all eight planets';
    tourButton.setAttribute('aria-label',active?'End planet tour':'Start planet tour');
    progress.setAttribute('stroke-dashoffset','1');
    if(active){
      showSettings(false);
      choose(planets[0],true);
    }
  }
  function stopTour(){if(tour)setTour(false);}
  function flyby(dt){
    const seconds=8;
    tour.seconds+=dt;
    if(tour.seconds>=seconds){
      tour.seconds-=seconds;
      if(++tour.index===planets.length){stopTour();return;}
      choose(planets[tour.index]);
    }
    const f=tour.seconds/seconds;
    progress.setAttribute('stroke-dashoffset',String(1-f));
    if(reduced.matches)return;
    const u=f*f*(3-2*f);
    const pitch=(body.id==='saturn'?.24:.12)*Math.cos(Math.PI*u);
    const yaw=.36-.72*u;
    const distance=baseDistance*(1.12-.17*Math.sin(Math.PI*f));
    camera.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(distance).add(controls.target);
    camera.lookAt(controls.target);
  }
  canvas.addEventListener('pointerdown',stopTour);
  canvas.addEventListener('wheel',stopTour,{passive:true});
  showSettings(false);
  dial.oninput=light;
  speed.onchange=explain;
  feature.onchange=()=>portrait.reveal(feature.checked);
  document.addEventListener('keydown',e=>{
    if(!portrait.model.visible||app.classList.contains('looking'))return;
    if(e.key==='Escape')stopTour();
    if(e.key==='Escape' && !preferences.hidden){showSettings(false);tuner.focus();return;}
    if(e.altKey || e.metaKey || e.ctrlKey || !['ArrowRight','ArrowLeft'].includes(e.key) || !(e.target===document.body||e.target.matches('[data-world]')))return;
    e.preventDefault();
    stopTour();
    choose(planets[(planets.indexOf(body)+(e.key==='ArrowRight'?1:planets.length-1))%planets.length]);
    panel.querySelector('[aria-pressed=true][data-world]').focus({preventScroll:true});
  });
  canvas.addEventListener('pointerdown',()=>showSettings(false));
  let lastWidth = 0, lastHeight = 0, zoom = 1, baseDistance = 1;
  function layout(reset = false) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const narrow = w <= 760;
    const clean = app.classList.contains('focus');
    const ringed = body.id === 'saturn';
    const target = clean ? [.5,.5] : narrow ? [ringed?.46:.5,.218] : [.665,.397];
    const diameter = narrow ? Math.min(w*(ringed?.37:.63),h*.335) :
      Math.min(w*(ringed?.262:.39),h*(ringed?.51:.655));
    const distance = 42 * Math.hypot(1,h/(diameter*Math.tan(camera.fov*Math.PI/360)));
    const current = camera.position.distanceTo(controls.target);
    if (!reset && lastWidth) zoom = current / baseDistance;
    if (reset) zoom = 1;
    baseDistance = distance;
    const desired = Math.max(115, Math.min(1100, distance * zoom));
    const direction = reset ? new THREE.Vector3(0,0,1) : camera.position.clone().sub(controls.target).normalize();
    flyTo(direction.multiplyScalar(desired), new THREE.Vector3(), true);
    camera.setViewOffset(w,h,w*(.5-target[0]),h*(.5-target[1]),w,h);
    if (w !== lastWidth) {
      const active = panel.querySelector('[data-world][aria-pressed=true]');
      if (active) active.parentElement.scrollLeft = active.offsetLeft + (active.offsetWidth-active.parentElement.clientWidth)/2;
    }
    lastWidth = w;
    lastHeight = h;
  }
  function setSpin() {
    const label = rotating ? 'Pause rotation' : 'Play rotation';
    play.innerHTML = tool(rotating ? 'pause' : 'play', label);
  }
  function choose(next, instant = false) {
    body = next;
    satellites?.dispose();
    portrait.select(body);
    satellites=satelliteRig(group,portrait,body,planetMap);
    satelliteBox.checked=true;
    satelliteBox.parentElement.hidden=!satellites.entries.length;
    preferences.querySelector('.moon-note').textContent=satellites.entries.length?
      satellites.entries.map(e=>e.moon.name).join(', ')+'. Orbital periods retain their ratios. Distances, sizes and phases are illustrative.':'';

    settings();
    const index = planets.indexOf(body);
    copy.querySelector('.planet-kicker').textContent = index ? ordinal[index] + ' from the Sun' : 'Centre of the Solar System';
    copy.querySelector('h1').textContent = body.name;
    copy.querySelector('p').textContent = descriptions[body.id];
    copy.querySelector('.planet-actions span').textContent = 'Explore ' + body.name;
    const metric = (label, value, unit) => '<div><dt>'+label+'</dt><dd>'+value+' <small>'+unit+'</small></dd></div>';
    const year = body.a && orbitPhysics(body.a).periodDays;
    copy.querySelector('dl').innerHTML = metric('Diameter',Math.round(2*body.radius).toLocaleString('en'),'km') +
      (year ? metric('Orbital period',year>700 ? (year/365.25).toFixed(1) : Math.round(year),year>700?'years':'days') :
        metric('Photosphere','5,770','K'));
    panel.querySelectorAll('[data-world]').forEach(button => {
      const selected = button.dataset.world === body.id;
      button.setAttribute('aria-pressed', selected);
      if (selected) {
        const rail = button.parentElement;
        rail.scrollTo({ left: button.offsetLeft + (button.offsetWidth-rail.clientWidth)/2,
          behavior: instant || reduced.matches ? 'instant' : 'smooth' });
      }
    });
    layout(true);
    if (!instant && !reduced.matches) copy.animate([{ opacity: .3, transform:'translateY(8px)' }, { opacity:1, transform:'none' }],{duration:360});
  }
  function hide() {
    if (!portrait.model.visible) return;
    showSettings(false);
    stopTour();
    satellites?.dispose();satellites=null;
    releaseCloseup();
    portrait.model.visible = false;
    app.classList.remove('portraits');
    camera.clearViewOffset();
    lastWidth = 0;
  }
  function show(id) {
    app.classList.add('portraits');
    root.dataset.view = 'portrait';
    portrait.model.visible = true;
    controls.minDistance = 115;
    controls.maxDistance = 1100;
    controls.maxPolarAngle = Math.PI-.01;
    controls.autoRotate = false;
    choose(planets.find(p=>p.id===id) || body, true);
    setSpin();
  }
  portrait.model.visible = false;
  panel.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.tool==='tour')return setTour(!tour);
    stopTour();
    if (button.dataset.world) return choose(planets.find(b=>b.id===button.dataset.world));
    switch (button.dataset.tool) {
      case 'tune': showSettings(preferences.hidden);break;
      case 'close': showSettings(false);tuner.focus();break;
      case 'restore': speed.value='cinematic';settings();portrait.reveal(true);layout(true);break;
      case 'explore': onExplore(body.id); break;
      case 'system': onSystem(); break;
      case 'reset': layout(true); break;
      case 'zoomIn': case 'zoomOut':
        camera.position.multiplyScalar(button.dataset.tool === 'zoomIn' ? .82 : 1/.82);
        controls.update();
        break;
      case 'pause': case 'play':
        rotating = !rotating;
        setSpin();
        play.firstElementChild.focus({preventScroll:true});
        break;
    }
  });
  // Continue zooming through the system and out to the larger cosmic scales.
  canvas.addEventListener('wheel', event => {
    if (!app.classList.contains('looking') && portrait.model.visible && event.deltaY > 0 && camera.position.distanceTo(controls.target) >= 1099) onSystem();
  }, {passive:true});
  let clean = false;
  return { show, hide, portrait, get current() { return portrait.model.visible ? body : null; },
    update(dt) {
      if(tour)flyby(dt);
      if (rotating){
        const step=dt*(speed.value==='slow'?.22:1);
        portrait.spin(step,speed.value);
        if(satellites?.root.visible)satellites.update(step,speed.value==='physical');
      }
      if (canvas.clientWidth !== lastWidth || canvas.clientHeight !== lastHeight || clean !== app.classList.contains('focus')) {
        clean = app.classList.contains('focus');
        layout();
      }
    },
    toggle() { play.firstElementChild.click(); },
    reset() { stopTour();layout(true); }
  };
}

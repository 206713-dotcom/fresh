import {flightDeck} from './flight.js';
import {mountSearch} from './atlas-search.js';
import {createExperience} from './experience.js';
import {createSky} from './planetarium.js';
import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';
import { createAstronomy } from './astronomy.js';
import { createCosmicExplorer } from './cosmic-explorer.js';
import { createFutureExplorer } from './future-explorer.js';
import { createMotionLab } from './motion-lab.js';
import { createLearn } from './learn.js';
import { placeOf, parsePlace, openPlace } from './places.js';

const app = document.getElementById('app');
const viewport = document.getElementById('viewport');
const nav = [...document.querySelectorAll('.chapters [data-scene]')];
const focus = document.getElementById('focus-view');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, 1, 1, 10000);

// A thin line under the header while maps load.
const loadBar = document.getElementById('load-bar');
const showLoading = (url, done, total) => {
  loadBar.classList.toggle('done', done === total);
  loadBar.style.setProperty('--loaded', done / total);
};
THREE.DefaultLoadingManager.onStart = showLoading;
THREE.DefaultLoadingManager.onProgress = showLoading;

function mount() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true });
  } catch {
    document.getElementById('webgl-status').hidden = false;
    return;
  }

  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  viewport.append(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.dampingFactor = 0.09;

  scene.add(new THREE.AmbientLight(0xabc5df, .48));
  for (const [color, strength, position] of [
    [0xffe9cf, 2.65, [120, 240, 170]],
    [0x65b1d2, .8, [-180, 90, -80]],
    [0x91cbdc, .5, [-100, 130, -200]],
  ]) {
    const light = new THREE.DirectionalLight(color, strength);
    light.position.set(...position);
    scene.add(light);
  }

  const studioLights=scene.children.filter(o=>o.isDirectionalLight);
  const sunlight=new THREE.PointLight(0xfff1dc,3.6,0,0);
  scene.add(sunlight);
  let active;
  let flight;
  function flyTo(position, target, instant = false) {
    if (instant || reducedMotion.matches || document.hidden) {
      flight = undefined;
      camera.position.copy(position);
      controls.target.copy(target);
      controls.update();
      return;
    }
    flight = {
      start: camera.position.clone(),
      end: position.clone(),
      from: controls.target.clone(),
      to: target.clone(),
      time: 0,
    };
  }

  const sky = createSky(scene);
  const chapters = new Map();
  function goToScene(id) {
    if (!creators[id]) return;
    if (parsePlace(location.hash).scene !== id) location.hash = id;
    show(id);
  }

  const creators = {
    solar: createAstronomy,
    universe: createCosmicExplorer,
    future: createFutureExplorer,
    motion: createMotionLab,
    learn: createLearn,
  };
  // Building a chapter loads its maps, so each one waits for its first visit.
  function mountChapter(id) {
    if (chapters.has(id)) return;
    const group = new THREE.Group();
    group.visible = false;
    scene.add(group);
    const chapter = creators[id]({
      group, camera, controls, canvas: renderer.domElement, flyTo, goToScene,
      isFlying: () => Boolean(flight),
    });
    chapters.set(id, { group, chapter });
    experience.attach(id);
  }

  const experience=createExperience(app,camera,controls,renderer.domElement,chapters);
  function show(id) {
    if (active === id) return;
    flight = undefined;
    mountChapter(id);
    active = id;
    app.dataset.scene = id;
    camera.clearViewOffset();
    renderer.domElement.style.cursor = 'grab';
    for (const [key, { group, chapter }] of chapters) {
      group.visible = key === id;
      chapter.setActive(key === id);
    }
    for (const link of nav) {
      if (link.dataset.scene === id) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    experience.switchTo(id);
    document.title = nav.find(link => link.dataset.scene === id).textContent + ' | Celestial Atlas';
  }

  for (const home of [nav[0],document.querySelector('.brand')]) home.addEventListener('click', () => {
    if (active === 'solar') chapters.get('solar').chapter.setActive(true);
  });
  function syncNavigation() {
    opened = location.hash;
    const { scene: id, part } = parsePlace(location.hash);
    show(creators[id] ? id : 'solar');
    if (creators[id] && part && part !== placeOf(id, chapters.get(id).chapter)) {
      openPlace(id, chapters.get(id).chapter, part);
    }
  }

  // Keep the address on what is open, so it can be shared or bookmarked.
  // An address the reader has just typed or clicked is left alone until it has been opened.
  let addressClock = 0;
  let opened = location.hash;
  function syncAddress(delta) {
    addressClock += delta;
    if (addressClock < .4) return;
    addressClock = 0;
    if (location.hash !== opened) return;
    const part = placeOf(active, chapters.get(active).chapter);
    const hash = '#' + active + (part ? '/' + part : '');
    if (location.hash === hash || (!location.hash && hash === '#solar')) return;
    history.replaceState(history.state, '', hash);
    opened = hash;
  }

  let cockpit;
  function resize() {
    if(cockpit?.active())return;
    const { clientWidth: width, clientHeight: height } = viewport;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function theme() {
    scene.background = new THREE.Color(document.documentElement.dataset.theme === 'light' ? 0xf3f1eb : 0x080e17);
  }

  controls.addEventListener('start', () => { flight = undefined; });
  controls.addEventListener('change', () => {
    if (active === 'solar' && !flight && camera.position.distanceTo(controls.target) > 2150) {
      goToScene('universe');
    }
  });
  window.addEventListener('hashchange', syncNavigation);
  document.addEventListener('themechange', theme);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) chapters.get(active)?.chapter.pause(); else previous=performance.now();
  });

  document.getElementById('reset-view').addEventListener('click', () => chapters.get(active).chapter.reset());
  focus.addEventListener('click', () => {
    const enabled = app.classList.toggle('focus');
    focus.setAttribute('aria-pressed', String(enabled));
    focus.setAttribute('aria-label', enabled ? 'Show field guide' : 'Focus on the 3D view');
    focus.title = focus.getAttribute('aria-label');
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && app.classList.contains('focus')) focus.click();
    if (e.code === 'Space' && e.target === document.body && app.classList.contains('portraits')) {
      e.preventDefault();
      document.querySelector('.planet-play button').click();
    }
  });
  new ResizeObserver(resize).observe(viewport);
  mountChapter('solar'); // the rocket and the first screen both start here
  cockpit=flightDeck(renderer,resize);
  mountSearch(chapters,goToScene);
  syncNavigation();
  theme();
  resize();
  cockpit.openLaunch(new URLSearchParams(location.search).get('launch'));
  let previous = performance.now();
  renderer.setAnimationLoop(now => {
    const delta = Math.max(0, Math.min((now - previous) / 1000, 0.25));
    previous = now;
    if(cockpit.active()){cockpit.tick(delta);return;}
    if (flight) {
      flight.time += delta / .65;
      const time = Math.min(flight.time, 1);
      const eased = time * time * (3 - 2 * time);
      camera.position.lerpVectors(flight.start, flight.end, eased);
      controls.target.lerpVectors(flight.from, flight.to, eased);
      if (time === 1) flight = undefined;
    }
    if(controls.enabled)controls.update();
    syncAddress(delta);
    experience.frame(active);
    chapters.get(active).chapter.update(delta);
    sky.visible = app.classList.contains('portraits') || document.documentElement.dataset.theme === 'dark';
    sky.material.uniforms.ratio.value = camera.aspect;
    sky.material.uniforms.strength.value = app.classList.contains('portraits') ? 1.26 : .98;
    sky.material.uniforms.yaw.value = Math.atan2(camera.position.x-controls.target.x,camera.position.z-controls.target.z) / (2*Math.PI);
    const useSun=active==='future'||(active==='solar'&&document.querySelector('.solar-ui').dataset.view==='overview');
    sunlight.visible=useSun;
    for(const light of studioLights)light.visible=!useSun;
    renderer.render(scene, camera);
  });
}

mount();

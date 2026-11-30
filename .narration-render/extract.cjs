const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const files = [
  'catalog.js', 'explanations.js', 'syllabus-notes.js', 'lesson-points.js', 'site/shims.js',
  'note-visuals.js', 'syllabus-visuals.js', 'site/lesson-video-cases.js', 'site/lesson-video-diagrams.js', 'site/lesson-video-motion.js', 'site/lesson-video.js'
];
const attrs = {};
function strip(html) { return html.replace(/<[^>]*>/g, '').replaceAll('&amp;', '&'); }
function figure(html) {
  const figcaption = html.match(/<figcaption(?: [^>]*)?>([\s\S]*?)<\/figcaption>/)?.[1];
  const svg = html.match(/<svg[\s\S]*?<\/svg>/)?.[0];
  return {
    querySelector(selector) {
      if (selector === 'svg') return svg && { outerHTML: svg, querySelectorAll: () => [] };
      if (selector === 'figcaption' && figcaption) return {
        textContent: strip(figcaption),
        querySelector(tag) {
          const text = figcaption.match(new RegExp('<' + tag + '>(.*?)</' + tag + '>'))?.[1];
          return text && { textContent: strip(text) };
        }
      };
    }
  };
}
const document = { currentScript: { src: 'https://gisfresh.me/subjects/economics/site/lesson-video.js' }, createElement(tag) {
  assert.equal(tag, 'template');
  return { content: { querySelectorAll: () => [] }, set innerHTML(value) {
    this.content.querySelectorAll = () => Array.from(value.matchAll(/<figure>([\s\S]*?)<\/figure>/g), m => figure(m[1]));
  }};
}};
const preferences = new Map();
const voices = [
  { name: 'Samantha', lang: 'en-US', voiceURI: 'samantha' },
  { name: 'Daniel', lang: 'en-GB', voiceURI: 'daniel' },
  { name: 'Microsoft Ryan Online (Natural)', lang: 'en-GB', voiceURI: 'ryan' }
];
const spoken = [];
const listeners = new Set();
let cancellations = 0;
const speech = {
  getVoices: () => voices,
  speak(cue) { spoken.push(cue); cue.onstart(); },
  cancel() { cancellations++; },
  addEventListener(name, fn) { listeners.add(fn); },
  removeEventListener(name, fn) { listeners.delete(fn); }
};
const timers = new Map();
let tick = 0;
const ctx = vm.createContext({
  document, window: { speechSynthesis: speech, SpeechSynthesisUtterance: true }, URL,
  SpeechSynthesisUtterance: class { constructor(text) { this.text = text; } },
  localStorage: { getItem: key => preferences.get(key), setItem: (k, v) => preferences.set(k, v) },
  Option: class { constructor(text, value) { this.text = text; this.value = value; } },
  setTimeout(fn) { const id = ++tick; timers.set(id, fn); return id; },
  clearTimeout(id) { timers.delete(id); }
});
for (const file of files) vm.runInContext(fs.readFileSync('source/' + file, 'utf8'), ctx, { filename: file });
const { all, scenes, cases, player } = vm.runInContext(`(() => {
  const all = catalog.flatMap((unit, i) => unit.groups.flatMap(g => g.lessons.map(l => ({ title: l.title, num: l.id, topic: { i } }))));
  return { all, scenes: all.map(EconLessonVideo.buildScenes), cases: econVideoCases, player: EconLessonVideo };
})()`, ctx);

assert.equal(all.length, 92);
const lessons = Object.fromEntries(all.map((lesson, i) => [
  lesson.num, scenes[i].flatMap(scene => scene.cues)
]));
assert.ok(Object.values(lessons).every(cues => cues.length > 6));
fs.writeFileSync('scripts.json', JSON.stringify(lessons));
console.log(Object.keys(lessons).length, 'lessons', Object.values(lessons).flat().length, 'cues');

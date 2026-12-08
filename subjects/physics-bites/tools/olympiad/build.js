/* Physics Bites: builds the Olympiad course from tools/olympiad/src/<id>.js and tools/olympiad/gen/<id>.js.
   node tools/olympiad/build.js
   Writes data/olympiad-index.js (PB_INDEX.olympiad), data/olympiad.js (ideas and quick questions), data/bank-olympiad.js
   (exam-style questions), data/l/<id>.js (lesson notes) and js/gen-olympiad.js (question generators).
   The topics come in the order of ORDER below. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), SRC = path.join(__dirname, 'src'), GEN = path.join(__dirname, 'gen');
const ORDER = ['oly-dimensions', 'oly-frames', 'oly-collisions', 'oly-rotation', 'oly-oscillations', 'oly-orbits', 'oly-fluids',
  'oly-thermo', 'oly-kinetic', 'oly-electrostatics', 'oly-circuits', 'oly-magnetism', 'oly-waves', 'oly-optics', 'oly-relativity', 'oly-quantum'];
const head = '/* Physics Bites: made by tools/olympiad/build.js from tools/olympiad/. Do not edit by hand. */\n';
const ids = ORDER.filter((id) => fs.existsSync(path.join(SRC, id + '.js')));
const index = [], data = {}, bank = {};
for (const id of ids) {
  const m = require(path.join(SRC, id + '.js'));
  index.push({ id, s: m.index.s, t: m.index.t, d: m.index.d, v: 0, sim: m.index.sim || '' });
  data[id] = { ideas: m.data.ideas, qs: m.data.qs };
  bank[id] = m.bank;
  fs.writeFileSync(path.join(ROOT, 'data', 'l', id + '.js'), head + `(window.PB_L = window.PB_L || {})['${id}'] = ` + JSON.stringify(m.lesson) + ';\n');
}
fs.writeFileSync(path.join(ROOT, 'data', 'olympiad-index.js'), head + '(window.PB_INDEX = window.PB_INDEX || {}).olympiad = ' + JSON.stringify(index) + ';\n');
fs.writeFileSync(path.join(ROOT, 'data', 'olympiad.js'), head + "(window.PB_DATA = window.PB_DATA || {})['olympiad'] = " + JSON.stringify(data) + ';\n');
fs.writeFileSync(path.join(ROOT, 'data', 'bank-olympiad.js'), head + "(window.PB_BANK = window.PB_BANK || {})['olympiad'] = " + JSON.stringify(bank) + ';\n');
const gens = ids.filter((id) => fs.existsSync(path.join(GEN, id + '.js'))).map((id) => fs.readFileSync(path.join(GEN, id + '.js'), 'utf8').trim());
fs.writeFileSync(path.join(ROOT, 'js', 'gen-olympiad.js'), head.replace('*/', '(gen-head.js and gen/<id>.js) */') + fs.readFileSync(path.join(__dirname, 'gen-head.js'), 'utf8').trim() + '\n\n' + gens.join('\n\n') + '\n})();\n');
console.log('Olympiad topics:', ids.length, '·', ids.join(', '));

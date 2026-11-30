// Globals the Vertex Maths v1 Lab scripts (lab-diagrams.js, lab.js) expect, provided for v2. Loaded as a
// classic script before them by js/pages/lab.js. Lab setups are saved in v1's progress key, so they carry over.
var LESSONS = {"ratios":{"title":"Fractions, ratios & percentages","tone":"lime","symbol":"%"},"divisibility":{"title":"Factors, multiples & primes","tone":"peach","symbol":"×"},"equations":{"title":"Linear equations","tone":"sky","symbol":"ƒ"},"similarity":{"title":"Angles & similarity","tone":"lilac","symbol":"△"},"sequences":{"title":"Sequences & series","tone":"lime","symbol":"∑"},"modular":{"title":"Modular arithmetic","tone":"peach","symbol":"≡"},"circles":{"title":"Areas & circles","tone":"sky","symbol":"π"},"counting":{"title":"Counting & combinations","tone":"lilac","symbol":"▦"},"probability":{"title":"Probability","tone":"pink","symbol":"½"},"coordinates":{"title":"Coordinate geometry","tone":"mint","symbol":"⊥"},"polynomials":{"title":"Polynomials & identities","tone":"lime","symbol":"x²"},"inequalities":{"title":"Inequalities","tone":"peach","symbol":"≥"},"invariants":{"title":"Parity & invariants","tone":"lilac","symbol":"±"},"proof":{"title":"Induction & proof","tone":"sky","symbol":"⇒"}};
var LEARNING_STAGES = [{"name":"Build foundations","topics":["ratios","divisibility","equations","similarity"]},{"name":"Solve contest problems","topics":["sequences","modular","circles","counting","probability","coordinates"]},{"name":"Write olympiad proofs","topics":["polynomials","inequalities","invariants","proof"]}];
var lessonSequence = LEARNING_STAGES.flatMap(stage => stage.topics);
var LAB_TOPIC = {"ratios":"al-ratios","divisibility":"nt-factors","equations":"al-equations","similarity":"ge-similarity","sequences":"al-sequences","modular":"nt-modular","circles":"ge-areas","counting":"co-counting","probability":"co-probability","coordinates":"ge-coordinates","polynomials":"al-polynomials","inequalities":"al-inequalities","invariants":"pr-invariants","proof":"pr-induction"};
var LAB_KEY = 'vertex-maths-progress-v1';
var canSave = true;
var routed = document.body;
var progress = { visuals: {}, lastLabTopic: '' };
function labStored() { try { const v = JSON.parse(localStorage.getItem(LAB_KEY) || 'null'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch { canSave = false; return {}; } }
function refreshSavedProgress() {
  const s = labStored();
  progress.visuals = s.visuals && typeof s.visuals === 'object' ? s.visuals : {};
  progress.lastLabTopic = typeof s.lastLabTopic === 'string' ? s.lastLabTopic : '';
}
function saveProgress() {
  const s = labStored();
  s.visuals = progress.visuals;
  s.lastLabTopic = progress.lastLabTopic;
  try { localStorage.setItem(LAB_KEY, JSON.stringify(s)); canSave = true; } catch { canSave = false; }
}
function captureVisual(visual, state) {
  if (visual.board) return { cells: [...state.cells], moves: state.moves };
  return Object.fromEntries(visual.controls.map(control => [control.key, state[control.key]]));
}
function option(value, label, selected) {
  return '<option value="' + value + '"' + (value === selected ? ' selected' : '') + '>' + label + '</option>';
}
function filterField(id, label, options) {
  return '<label class="field" for="' + id + '"><span>' + label + '</span><span class="select-wrap"><select id="' + id + '" class="input">' + options + '</select></span></label>';
}
function lessonUrl(skill) { return LAB_TOPIC[skill] ? '#/topic/' + LAB_TOPIC[skill] + '/learn' : '#/topics'; }
function practiceUrl(opts) { const t = opts && LAB_TOPIC[opts.skill]; return t ? '#/topic/' + t + '/practise' : '#/problems'; }
refreshSavedProgress();

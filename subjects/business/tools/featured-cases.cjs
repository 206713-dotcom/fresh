/* Picks the hand-picked practice cases that Exam practice shows first (data/featured-p1.json, data/featured-p2.json).
   The 6,000 Paper 1 and 3,000 Paper 2 cases are machine-made. This scores each one for signs of a well-made, realistic
   case (figures that add up, a named business the questions refer to, the marking's application words present in the
   case, four questions that each ask something different, a judgement in the 8- and 12-mark model answers, British
   spelling, no real foreign country priced in pounds), then takes the best of each Paper 1 section and of Paper 2.
   The picks were then read by hand; EXCLUDE lists the ones that failed that reading.
   Paper 1 then gets the cases in data/new-cases-p1.json at the end, so places saved among the picks stay right. Those were
   written for Fresh, not picked from the bank, and the site tags them New.
   Run from the repo root: node subjects/business/tools/featured-cases.cjs */
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..', 'data');
const EXCLUDE = new Set([
  'P1_U6_SET_139', // truck lease costs do not make sense
  'P1_SET_1351',   // honey at £60 a jar
  'P2_SET_490',    // set in Rotterdam but priced in pounds
  'P2_SET_1391'    // 3,600 nursery places at £14,000 is far too much for nine nurseries
]);
const PICK = { p1: 6, p2: 10 };
const AM = /\b(labor|organiz|speciali[sz]?z|realiz|center|color|favor|analyz|utiliz|maximiz|minimiz|prioritiz|optimiz|program\b|catalog\b|defense|license\b|recogniz|emphasiz|standardiz|industrializ|moderniz|computeriz|fulfill\b|enroll\b|cancel(?:ing|ed)\b|travel(?:ing|ed|er)\b|model(?:ing|ed)\b)/i;
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean);
function load(p) {
  const out = []; const dir = path.join(DIR, p === 'p1' ? 'paper1.sections' : 'paper2.sections');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort((a, b) => parseInt(a.match(/\d+/g).pop()) - parseInt(b.match(/\d+/g).pop()));
  for (const f of files) out.push(...JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
  return out;
}
function run(PAPER) {
  const PER = PICK[PAPER];
  const all = load(PAPER);
  const idx = PAPER === 'p1' ? JSON.parse(fs.readFileSync(path.join(DIR, 'paper1-index.json'), 'utf8')) : null;
  const stemOf = s => PAPER === 'p1' ? s.scenario_stem : Object.entries(s.case_study_insert || {}).map(([k, a]) => typeof a === 'string' ? a : JSON.stringify(a)).join('\n');
  function score(s, gi) {
    const stem = stemOf(s), txt = JSON.stringify(s), why = [];
    let sc = 0;
    const w = words(PAPER === 'p1' ? stem : s.case_study_insert.main_stem).length;
    if (PAPER === 'p1') { if (w >= 58 && w <= 95) sc += 2; else if (w < 50) { sc -= 2; why.push('short'); } }
    else { if (w >= 140) sc += 2; else { sc -= 1; why.push('short'); } }
    if (AM.test(txt)) { sc -= 3; why.push('US spelling'); }
    if (/[.!?]\s+[a-z]/.test(stem) || /^[a-z]/.test(stem)) { sc -= 3; why.push('lowercase'); }
    if (/ {2,}|\?\?|undefined|null|NaN|\[object/.test(txt)) { sc -= 3; why.push('artefact'); }
    const name = (stem.match(/^([A-Z][A-Za-z&'’-]+(?:\s[A-Z][A-Za-z&'’-]+){0,3})(?:\s\(([A-Z]{2,5})\))?/) || []);
    const generic = /^(A|An|The|This|In|Country|Our|Its)$/;
    const nm = name[1] && !generic.test(name[1].split(' ')[0]) ? name[1] : '';
    if (nm) { sc += 2; const short = name[2] || nm.split(' ')[0]; const qText = (s.questions || []).map(q => q.question_text).join(' '); if (qText.includes(short)) sc += 2; else why.push('questions do not name it'); }
    else why.push('no business name');
    const nums = (stem.match(/[£$€]\s?\d[\d,.]*\s?(?:m|k|million|bn)?|\d[\d,.]*\s?%|\b\d{2,}\b/g) || []).length;
    sc += Math.min(nums, 5) * 0.6; if (nums < 2) why.push('few figures');
    // application words that the marking expects should be in the case
    let appHit = 0, appAll = 0;
    for (const q of s.questions || []) {
      const keys = [...((q.qwen_marking_keys || {}).valid_app_words || []), ...(((q.mark_scheme || {}).application_max_2 || (q.mark_scheme || {}).application_max_3 || (q.mark_scheme || {}).explanation_max_4 || (q.mark_scheme || {}).explanation_max_6) || [])];
      for (const k of keys) { appAll++; if (stem.toLowerCase().includes(String(k).toLowerCase())) appHit++; }
    }
    if (appAll) { const r = appHit / appAll; sc += r * 4; if (r < .5) why.push('app words missing'); }
    for (const q of s.questions || []) {
      const m = String(q.model_answer || '');
      if (words(m).length < q.mark_value * 6) { sc -= 1; why.push('thin answer ' + q.part); }
      if (q.mark_value >= 8 && !/(overall|conclu|on balance|therefore|recommend|justif)/i.test(m)) { sc -= 1.5; why.push('no judgement'); }
    }
    // do quantity x price roughly match the revenue the case states?
    { const money = (n, u) => parseFloat(n.replace(/,/g, '')) * (/^(m|million)$/i.test(u || '') ? 1e6 : /^(k|thousand)$/i.test(u || '') ? 1e3 : /^(bn|billion)$/i.test(u || '') ? 1e9 : 1);
      const rev = /(?:revenue|sales|earned|turnover)[^£$.]{0,30}[£$]\s?([\d,.]+)\s?(million|m|k|bn|billion)?/i.exec(stem) || /[£$]\s?([\d,.]+)\s?(million|m|k|bn)?\s(?:in\s)?(?:sales|revenue|annual sales|turnover)/i.exec(stem);
      const qty = /\b([\d,]{3,})\s+(tonnes|units|meals|bottles|tickets|bags|boxes|cakes|loaves|pairs|items|garments|cars|bikes|bicycles|phones|forgings|wheelsets|sofas|chairs|tables|kits|packs|cups|bars|jars|tins|litres|kg|copies|devices|machines|panels|pieces)\b/i.exec(stem);
      const price = qty && new RegExp('[£$]\\s?([\\d,.]+)\\s?(?:per\\s' + qty[2].replace(/s$/, '') + '|each|a\\s' + qty[2].replace(/s$/, '') + ')', 'i').exec(stem);
      if (rev && qty && price) { const R = money(rev[1], rev[2]), est = parseFloat(qty[1].replace(/,/g, '')) * parseFloat(price[1].replace(/,/g, '')); if (R > 0 && (est / R > 1.4 || est / R < 0.6)) { sc -= 5; why.push('figures do not add up'); } else sc += 1; } }
    // cases set in a real country outside the UK but priced in pounds read oddly; Cambridge uses Country X
    if (/\b(Peru|Canada|Quebec|Winnipeg|T[üu]rkiye|Turkey|Antalya|Nepal|Ecuador|Quito|South Africa|Cape Town|Norway|India|Kenya|Brazil|Mexico|Chile|Vietnam|Thailand|Malaysia|Indonesia|Japan|China|Australia|Nigeria|Ghana|Egypt|Morocco|Spain|France|Italy|Germany|Poland|Portugal|Greece|USA|United States|Argentina|Colombia|Bangladesh|Pakistan|Sri Lanka|Philippines|New Zealand|Sweden|Denmark|Finland|Netherlands|Belgium|Switzerland|Austria|Iceland|Jamaica|Tanzania|Uganda|Ethiopia|Zambia|Botswana|Namibia|Mongolia|Kazakhstan|Jordan|Oman|Qatar|Dubai|Saudi|Singapore|Korea|Taiwan|Cambodia|Myanmar|Fiji|Bolivia|Uruguay|Venezuela|Rwanda|Senegal|Tunisia|Lebanon|Israel|Ukraine|Romania|Hungary|Czech|Croatia|Serbia|Bulgaria|Estonia|Latvia|Lithuania|Slovenia|Slovakia|Cyprus|Malta|Bhutan|Maldives|Mauritius|Madagascar|Mozambique|Zimbabwe|Malawi|Cameroon|Ivory Coast|C[ôo]te d|Algeria|Libya|Sudan|Somalia|Yemen|Iraq|Iran|Afghanistan|Laos|Brunei|Papua|Samoa|Tonga|Guatemala|Honduras|Nicaragua|Costa Rica|Panama|Cuba|Dominican|Haiti|Trinidad|Barbados|Bahamas|Belize|Guyana|Suriname|Paraguay|Lima|Nairobi|Mumbai|Delhi|Lagos|Accra|Cairo|Hanoi|Bangkok|Jakarta|Tokyo|Sydney|Melbourne|Auckland|Toronto|Vancouver|Montreal|Angola|Luanda|Ireland|Waterford|Uzbekistan|Tashkent|Fergana)\b/.test(stem) && /[£]/.test(stem) || /\bin [A-Z][a-z]+, (?!UK\b|England|Scotland|Wales|Northern Ireland|Country)[A-Z][a-z]+/.test(stem) && /[£]/.test(stem)) { sc -= 4; why.push('foreign place in pounds'); }
    { const qs = (s.questions || []).map(q => String(q.question_text || '').toLowerCase().replace(/^(outline|explain|analyse|analyze|identify|state|describe|discuss)\s+/, '').replace(/[^a-z ]/g, ''));
      const set = t => new Set(t.split(' ').filter(w => w.length > 3 && !/^(why|ways|reasons|factors|which|could|might)$/.test(w)));
      for (let i = 0; i < qs.length; i++) for (let j = i + 1; j < qs.length; j++) { const a = set(qs[i]), b = set(qs[j]); const inter = [...a].filter(w => b.has(w)).length, uni = new Set([...a, ...b]).size; if (uni && inter / uni > 0.6) { sc -= 5; why.push('repeated question'); } } }
    if ((s.questions || []).some(q => !q.question_text || !q.model_answer)) { sc -= 10; why.push('missing question text'); }
    // internal consistency flags
    if (/sole trader/i.test(stem) && /\bshareholders?\b|\bAGM\b|dividend/i.test(stem)) { sc -= 2; why.push('sole trader with shareholders'); }
    if (/partnership/i.test(stem) && /public limited|stock exchange/i.test(stem) && !/convert|become|float/i.test(stem)) { sc -= 1; why.push('legal form mix'); }
    return { id: s.scenario_id, unit: s.unit, sc: Math.round(sc * 10) / 10, why, name: nm, words: w, topic: idx ? (idx.case_topics || [])[gi] : '', s };
  }
  const gpos = id => { let m = /^P1_U(\d)_SET_(\d+)$/.exec(id); if (m) return (+m[2] - 1) * 6 + +m[1]; m = /^P1_SET_(\d+)$/.exec(id); return m ? +m[1] : 0; };
  const scored = all.map((s, i) => score(s, PAPER === 'p1' ? gpos(s.scenario_id) - 1 : i));
  const byUnit = {};
  for (const r of scored) (byUnit[PAPER === 'p1' ? r.unit : 'all'] = byUnit[PAPER === 'p1' ? r.unit : 'all'] || []).push(r);
  const picks = [];
  for (const u of Object.keys(byUnit).sort()) {
    const list = byUnit[u].sort((a, b) => b.sc - a.sc);
    const seenTopic = {}, seenName = new Set(), seenOpen = new Set(), out = [];
    for (const r of list) {
      if (out.length >= PER) break;
      if (EXCLUDE.has(r.id)) continue;
      const open = words(stemOf(r.s)).slice(1, 6).join(' ').toLowerCase();
      if (r.name && seenName.has(r.name)) continue;
      if (seenOpen.has(open)) continue;
      if (PAPER === 'p1' && (seenTopic[r.topic] || 0) >= Math.ceil(PER / 4)) continue;
      seenTopic[r.topic] = (seenTopic[r.topic] || 0) + 1; seenName.add(r.name); seenOpen.add(open); out.push(r);
    }
    picks.push(...out);
    console.error(u, 'best', list[0].sc, 'median', list[list.length >> 1].sc, 'picked', out.length, 'lowest picked', out[out.length - 1].sc);
  }

  const unitNo = s => +(/Unit\s+(\d)/.exec(s.unit) || [0, 9])[1];
  const cases = picks.map(r => r.s).sort((a, b) => PAPER === 'p1' ? unitNo(a) - unitNo(b) : 0);
  if (PAPER === 'p1') cases.push(...JSON.parse(fs.readFileSync(path.join(DIR, 'new-cases-p1.json'), 'utf8')).cases);
  const file = path.join(DIR, `featured-${PAPER}.json`);
  fs.writeFileSync(file, JSON.stringify({ note: `Hand-picked practice cases: exact copies of cases in the Paper ${PAPER.slice(1)} bank (ids match, so answers and bookmarks carry over).${PAPER === 'p1' ? ' Cases with P1_NEW ids were written for Fresh and are not in the bank.' : ''} Made by tools/featured-cases.cjs.`, cases }));
  console.log(file, cases.length, 'cases', cases.map(c => c.scenario_id).join(' '));
}
run('p1'); run('p2');

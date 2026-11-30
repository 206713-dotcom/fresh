/* Browser harness for the EcBiz Economics local AI marker (subjects/economics/trained-marker.js).
 *
 * Runs in the built-in browser on http://localhost:8765/subjects/economics/index.html#practice once the local AI
 * model has been downloaded there. It picks questions with the page's own chapter and mark filters, marks five
 * kinds of answer for each (the mark scheme written as prose, a student-worded strong answer, a partial answer,
 * off-topic text and a one-word answer) and records score, time, errors, feedback and the model's raw replies.
 * Results are saved to localStorage after every answer, so a reload loses nothing and a run resumes where it stopped.
 *
 *   const H = await import('/tests/economics-marker-harness.browser.js');
 *   await H.pick();                                   // 24 questions: chapters 1-6 x 2, 4, 6, 8 marks
 *   H.run({ version: 'h6', label: 'after' });         // runs in the background
 *   H.status('after'); H.summary('after');            // read progress and results in later calls
 *
 * The javascript tool times out after 45 s, so start run() without awaiting it and poll status(). Keep the
 * browser pane shown so its timers are not throttled. Not a Node test (no .test.mjs suffix). */

const TYPES = ['full', 'strong', 'partial', 'off', 'empty'];
const OFF_TOPIC = 'My favourite football team won the cup last weekend and we celebrated with pizza and a movie at my friend’s house.';
const ONE_WORD = 'Inflation.';
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const key = label => 'econ-marker-harness:' + label;
const load = label => { try { return JSON.parse(localStorage.getItem(key(label))) || { results: [] }; } catch { return { results: [] }; } };
const save = (label, data) => { try { localStorage.setItem(key(label), JSON.stringify(data)); } catch { /* full storage: results stay in memory */ } };
const state = globalThis.__econHarness ??= { runs: {}, raw: [], picked: null };

/* Student-worded strong answers, written for the questions pick() chooses by default (index 2 of each filter). */
export const STRONG = {
  '0455-C01-P2-M02-0003': 'It is about deciding which goods and services the economy will make, because resources are scarce so it cannot make everything people want.',
  '0455-C01-P2R-M04-0018': 'One reason is to have money for emergencies. If someone loses their job, the savings let the family keep paying for food and bills.\n\nAnother reason is to earn interest. Putting money in the bank gives a return, so the household can afford more things in the future.',
  '0455-C01-P2R-M06-0019': 'Training gives workers new qualifications, which means they can apply for more kinds of jobs and are more likely to be employed. Training also makes workers more productive, so they produce more output per hour and firms are willing to pay them higher wages. Finally, it gives skills that can be used in other industries, so if their job disappears they can move into a new job more easily.',
  '0455-C01-P2R-M08-0019': 'Training can benefit workers because it raises their productivity. More productive workers produce more output per hour, so employers are willing to pay them higher wages. Training also gives qualifications that let workers apply for more occupations, improving their chances of finding work.\n\nHowever, training has costs. Workers may have to pay fees and give up earnings while they study, which is an opportunity cost. If there is little demand for the skill, the qualification may not lead to a better job, so the money and time are wasted.\n\nOverall, workers should train if the skill is in demand and the expected increase in wages is greater than the fees and lost earnings. If the course is poor quality or the skill is not needed, it is less worthwhile.',
  '0455-C02-P2-M02-0003': 'When the price goes up, selling becomes more profitable for firms, so they produce and sell a larger quantity.',
  '0455-EXAM-C02-07': 'Before the law the market clears at $9 with 80 places. $12 is higher than this so the minimum price has an effect. Producers want to supply 110 places but customers only want 60, which leaves a surplus of 50 places. Only 60 lessons will actually be sold because you cannot sell more than people demand.',
  '0455-EXAM-R-C02-06': 'If demand rises, consumers want to buy more at every price, so the demand curve moves to the right. If supply rises, firms offer more at every price, so the supply curve moves to the right too. Both shifts make the quantity bought and sold go up. The effect on price is uncertain: the demand shift pushes the price up but the supply shift pushes it down, so price could rise, fall or stay the same depending on which shift is bigger.',
  '0455-C02-P2R-M08-0016': 'Using PED helps a firm because if demand is elastic, a small price cut leads to a bigger percentage rise in quantity demanded, so total revenue increases. If demand is inelastic, the firm can raise its price and revenue will rise because quantity falls by a smaller percentage. Knowing PED also helps the firm predict how many units it will sell so it can plan production and stock.\n\nHowever, revenue is not the same as profit. Cutting the price may raise revenue but if the extra output increases costs a lot, profit could fall. PED estimates can also be wrong because they change over time or when competitors change their prices.\n\nOverall, PED is useful for pricing decisions, but the firm should also consider its costs, competitors and objectives, so it should not rely on PED alone.',
  '0455-C03-P2-M02-0003': 'A central bank is the bank that controls monetary policy in a country, for example setting interest rates. It is also the bank for the government and the commercial banks and it issues the notes and coins.',
  '0455-C03-P2R-M04-0010': 'One factor is how safe the job is. A dangerous job has a high risk of injury, so fewer people want to do it unless the pay is very high.\n\nAnother is promotion chances. If a job offers a clear path to a better career, people expect to earn more later on, so more people apply for it.',
  '0455-C03-P2R-M06-0012': 'Occupational immobility happens when workers cannot move to a different type of job. Many workers do not have the qualifications needed, so they cannot enter some jobs; education that gives them these qualifications lets them apply. Their old skills may not be useful in other industries, so retraining gives them the skills that the vacancies need. Retraining can also be expensive, so if the government subsidises courses, more workers can afford to change occupation.',
  '0455-C03-P2R-M08-0012': 'Government spending on training can reduce labour shortages because many unemployed workers lack the qualifications employers need. Funded courses give them these qualifications, so they can fill vacancies that were previously empty. Retraining also helps workers whose old skills are no longer needed move into sectors with shortages.\n\nHowever, training takes time, so shortages continue in the short run. The courses may not match the jobs that are actually available. If the shortage is caused by low pay or poor working conditions, training will not solve it because trained workers still will not want the job, and some may move abroad.\n\nOverall, training spending is likely to reduce shortages when they are caused by a lack of skills and the courses match the vacancies, but it is less effective if pay is the real problem.',
  '0455-C04-P2-M02-0003': 'To reduce unemployment the government raises spending, which increases total demand in the economy. If the economy is near full capacity, firms cannot raise output fast enough, so prices rise.',
  '0455-C04-P2R-M04-0007': 'First, to reduce inequality. Rich people pay more tax, so the gap between their disposable income and that of poorer people gets smaller.\n\nSecond, to raise revenue. Higher tax rates bring in more money, which the government can spend on public services such as schools and hospitals.',
  '0455-C04-P2R-M06-0007': 'If high earners pay more income tax, their disposable income falls compared with lower earners, so the gap between rich and poor narrows and inequality falls. If the extra revenue is used for benefits, relative poverty can fall too. A higher tax rate also brings in more revenue, as long as people do not work less or avoid tax, so the government can spend more on services like healthcare and education, which improves access for poorer households.',
  '0455-C04-P2R-M08-0007': 'Higher income tax on high incomes can benefit the economy because it reduces inequality. The rich keep less of their income, so the gap between rich and poor narrows. The extra revenue can be spent on education and healthcare, which improves access to services and can raise productivity in the future.\n\nHowever, higher taxes may reduce the incentive for high earners to work or to start businesses, so output and growth could fall. Some may move abroad or avoid tax, so the revenue gained could be lower than expected.\n\nOverall, it is likely to benefit the economy if the tax rate is moderate and the revenue is spent well, but if it is very high, the loss of incentives may outweigh the gains.',
  '0455-C05-P2-M02-0003': 'Life expectancy is how many years on average a baby born now is expected to live, based on the current death rates in the country.',
  '0455-C05-P2R-M04-0008': 'One difficulty is that GDP per head is an average and does not show how income is shared. In one country a few rich people may earn most of the income, so many people are poor even though the average looks the same.\n\nAnother difficulty is that prices are different in each country. The same income can buy more goods in a cheap country, so the real purchasing power of incomes is not the same.',
  '0455-C05-P2R-M06-0008': 'Purchasing power matters because prices differ between countries. If goods are cheaper, the same income buys more, so people have a higher material standard of living. Income distribution matters because an average hides inequality: if most income goes to a few people, many households may be in poverty even if average income is high. Public services also matter: where healthcare and schools are good and free, people are healthier and better educated, so their living standards are higher than income alone suggests.',
  '0455-C05-P2R-M08-0008': 'Countries with similar real GDP per head may have similar living standards because they produce a similar amount of goods and services per person, so on average people can afford a similar amount.\n\nHowever, GDP per head is only an average. If one country has much more inequality, many people there will be poor even though the average is the same. Prices also differ, so the same income can buy more in one country than the other. Healthcare and education may be better in one country, so people live longer and are healthier.\n\nOverall, similar real GDP per head gives a rough idea, but living standards can be very different because of inequality, prices and public services, so other measures like HDI should also be used.',
  '0455-C06-P2-M02-0003': 'A country that specialises relies on exporting only a few products. If the world price of that product falls, its export earnings drop a lot and national income falls.',
  '0455-C06-P2R-M04-0004': 'Consumers may pay lower prices. Without tariffs, imports become cheaper, so consumers can buy more with the same income.\n\nConsumers also get more choice. More products from other countries are available, so people can buy goods that better suit what they want.',
  '0455-C06-P2R-M06-0004': 'Removing tariffs makes imports cheaper, so consumers pay lower prices and their real income rises. They also have more imported products to choose from, so their wants are better met. Domestic producers face more competition from foreign firms. They may lose sales and some may close, causing unemployment, but others will be forced to cut costs and improve quality, which gives buyers better value.',
  '0455-C06-P2R-M08-0004': 'Removing tariffs can benefit an economy because imports become cheaper, so consumers can buy more with the same income and have more choice. Domestic firms face more competition, so they have to become more efficient and improve quality, which can raise productivity.\n\nHowever, some domestic firms may not be able to compete with cheaper imports. They lose sales and may close, causing structural unemployment in those industries. The government also loses tariff revenue that it could have spent on public services.\n\nOverall, removing tariffs is likely to benefit the economy in the long run if workers can move into industries where the country has a comparative advantage, but in the short run some workers and firms may lose out.'
};

/* Mark-scheme prose for the two prose-tagged schemes the generic writer cannot turn into sentences. */
const PROSE = {
  '0455-EXAM-C02-07': ['The original equilibrium is at $9, where 80 places are demanded and supplied. A minimum price of $12 is above the equilibrium, so it is binding. At $12, 110 places are supplied but only 60 are demanded, so there is an excess supply of 50 places. At most 60 places will be sold because sales are limited by quantity demanded.',
    'The original equilibrium is at $9, where 80 places are demanded and supplied. The minimum price of $12 is above this.'],
  '0455-EXAM-R-C02-06': ['An increase in demand means more is demanded at each price, so the demand curve shifts right. An increase in supply means more is supplied at each price, so the supply curve shifts right. With downward-sloping demand and upward-sloping supply, equilibrium quantity rises. The price can rise, fall or stay unchanged because the two shifts put opposing pressures on price.',
    'An increase in demand means more is demanded at each price, so the demand curve shifts right.']
};

const clean = text => text.replace(/\s*\(1\)/g, '').replace(/\s+/g, ' ').trim().replace(/\.+$/, '');
const cap = text => text ? text[0].toUpperCase() + text.slice(1) : text;
const chain = line => line.replace(/^(?:•|\d+\.)\s*/, '').split(/\s*→\s*/).map(clean).filter(Boolean)
  .map((part, i) => i === 0 ? cap(part) : (i === 1 ? ', so ' : '. As a result, ') + part).join('') + '.';

/* The mark scheme written out as an answer: the points and links of the first routes, in sentences. */
export function schemeProse(q) {
  if (PROSE[q.id]) return PROSE[q.id][0];
  const lines = q.scheme.split('\n').map(line => line.trim()).filter(Boolean);
  const bullets = lines.filter(line => /^(?:•|\d+\.)\s/.test(line));
  if (q.marks === 8) {
    const split = lines.findIndex(line => /^Further arguments|^Arguments against/i.test(line));
    const forSide = bullets.filter(b => lines.indexOf(b) < split), against = bullets.filter(b => lines.indexOf(b) > split);
    return forSide.map(chain).join(' ') + '\n\nHowever, ' + against.map(b => clean(b.replace(/^•\s*/, '')))
      .map((s, i) => i ? cap(s) : s[0].toLowerCase() + s.slice(1)).join('. ') +
      '.\n\nOn balance, the benefit is greater when the gains above are large, but it depends on the conditions above, so the outcome is not certain.';
  }
  if (bullets.length && /→/.test(bullets[0])) return bullets.slice(0, q.marks === 4 ? 2 : 3).map(chain).join('\n\n');
  if (bullets.length) {
    const parts = bullets[0].replace(/^•\s*/, '').split(';').map(clean);
    const term = /^\s*Define\s+(.+?)\.?\s*(?:\[2\])?$/i.exec(q.q);
    if (term) return cap(term[1]) + ' is ' + parts[0][0].toLowerCase() + parts[0].slice(1) + '. ' + parts.slice(1).map(cap).join('. ') + '.';
    return parts.map(cap).join('. ') + '.';
  }
  return cap(clean(q.scheme.replace(/^Award[^:]*:\s*/i, ''))) + '.';
}

export function answerFor(q, type) {
  if (type === 'full') return schemeProse(q);
  if (type === 'strong') return STRONG[q.id];
  if (type === 'off') return OFF_TOPIC;
  if (type === 'empty') return ONE_WORD;
  if (PROSE[q.id]) return PROSE[q.id][1];
  const full = schemeProse(q);
  if (q.marks === 2) return full.split(/(?<=\.)\s+/)[0];
  if (q.marks === 8) return full.split('\n\n')[0].split(/(?<=\.)\s+/).slice(0, 2).join(' ');
  return full.split('\n\n')[0];   // one developed point of two (4 marks) or three (6 marks)
}

/* Choose questions with the page's own filters: Written mode, each chapter button, each mark button. */
export async function pick({ chapters = [0, 1, 2, 3, 4, 5], marks = [2, 4, 6, 8], index = 2 } = {}) {
  const click = selector => { const el = document.querySelector(selector); if (!el) throw new Error('Open #practice first: ' + selector); el.click(); };
  click('#prMode button[data-v="w"]'); await sleep(200);
  const ids = [];
  for (const c of chapters) {
    click(`#prCh button[data-v="${c}"]`); await sleep(150);
    for (const m of marks) {
      click(`#prMarks button[data-v="${m}"]`); await sleep(150);
      const shown = [...document.querySelectorAll('#prList [data-wq]')].map(card => card.dataset.wq);
      if (shown[index] ?? shown[0]) ids.push(shown[index] ?? shown[0]);
    }
  }
  click('#prMarks button[data-v="0"]');
  // the page's question bank is a top-level const in its classic scripts, so it is reached by name, not on window
  // eslint-disable-next-line no-undef
  const bank = (typeof questions !== 'undefined' ? questions : globalThis.questions ?? []).filter(q => !q.options && q.scheme);
  state.picked = ids.map(id => bank.find(q => q.id === id)).filter(Boolean);
  return state.picked.map(q => q.id);
}

async function captureRawReplies() {
  const { Wllama } = await import('https://cdn.jsdelivr.net/npm/@wllama/wllama@3.13.0/esm/index.js');
  if (Wllama.prototype.__harnessPatched) return;
  const original = Wllama.prototype.createChatCompletion;
  Wllama.prototype.createChatCompletion = async function (options) {
    const reply = await original.call(this, options);
    state.raw.push({ system: options.messages[0].content.slice(0, 40), out: reply?.choices?.[0]?.message?.content ?? '' });
    return reply;
  };
  Wllama.prototype.__harnessPatched = true;
}

/* Mark every picked question with each answer type using trained-marker.js?v=<version>. */
export async function run({ version = 'harness', label = version, types = TYPES, questions = state.picked } = {}) {
  if (!questions?.length) throw new Error('Call pick() first.');
  await captureRawReplies();
  const marker = await import(new URL('../subjects/economics/trained-marker.js?v=' + version, import.meta.url).href);
  const data = load(label);
  state.runs[label] = { current: '', done: false };
  for (const q of questions) {
    // one question object per question, as the page would reuse it, so the model answer is written once
    const question = { prompt: q.q, marks: q.marks, context: q.case || '', scheme: q.scheme, note: q.note };
    for (const type of types) {
      if (data.results.some(r => r.id === q.id && r.type === type)) continue;
      const answer = answerFor(q, type);
      if (!answer) continue;
      state.runs[label].current = q.id + ' ' + type;
      const record = { id: q.id, chapter: q.c + 1, marks: q.marks, type };
      const first = state.raw.length, started = performance.now();
      try {
        const result = await marker.evaluate(question, answer, () => {});
        Object.assign(record, { score: result.score, feedback: result.feedback, credits: result.credits, coaching: result.coaching });
      } catch (error) {
        record.error = String(error?.message || error);
      }
      record.ms = Math.round(performance.now() - started);
      record.raw = state.raw.slice(first).filter(r => /^Mark the IGCSE/.test(r.system)).map(r => r.out);
      data.results.push(record);
      save(label, data);
    }
  }
  state.runs[label] = { current: '', done: true };
  return summary(label);
}

export function status(label) {
  const data = load(label);
  return { ...(state.runs[label] || {}), count: data.results.length };
}

export function results(label) { return load(label).results; }

export function clear(label) { localStorage.removeItem(key(label)); }

/* Errors, scores by answer type and mark value, and coaching sections that repeat each other or paste the scheme. */
export function summary(label) {
  const rows = load(label).results;
  const groups = {};
  for (const type of TYPES) for (const marks of [2, 4, 6, 8]) {
    const group = rows.filter(r => r.type === type && r.marks === marks);
    if (!group.length) continue;
    const marked = group.filter(r => !r.error);
    groups[type + ' ' + marks] = {
      n: group.length, errors: group.length - marked.length,
      scores: group.map(r => r.error ? 'E' : r.score).join(','),
      meanPercent: Math.round(100 * marked.reduce((sum, r) => sum + r.score / r.marks, 0) / Math.max(1, marked.length)),
      meanSeconds: Math.round(group.reduce((sum, r) => sum + r.ms, 0) / group.length / 100) / 10
    };
  }
  const flat = text => String(text || '').toLowerCase().replace(/[^a-z]/g, '');
  const repeated = rows.filter(r => r.coaching && new Set([r.coaching.strengths, r.coaching.gaps, r.coaching.next].map(flat)).size < 3);
  const pasted = rows.filter(r => [r.feedback, r.coaching?.gaps, r.coaching?.next].some(text => /→|\(1\)|Next steps:|synthetic rubric/i.test(text || '')));
  const strictRejected = rows.flatMap(r => r.raw.map(raw => ({ raw, marks: r.marks }))).filter(({ raw, marks }) => {
    try { const g = JSON.parse(String(raw).trim().replace(/^```(?:json)?\s*|\s*```$/gi, '')); return !(Number.isInteger(g?.score) && g.score >= 0 && g.score <= marks && typeof g.feedback === 'string' && g.feedback.trim()); }
    catch { return true; }
  }).length;
  return { answers: rows.length, errors: rows.filter(r => r.error).length, repeatedCoaching: repeated.length,
    schemeTextInFeedback: pasted.length, modelReplies: rows.reduce((n, r) => n + r.raw.length, 0), strictRejected, groups };
}

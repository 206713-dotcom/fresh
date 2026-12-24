/* Numbered Paper 1 forms and figure lookup for attempts made before the rebuild. */
const mockPaperCount = 50;

const numberedPaper1 = (() => {
  let index;
  const questionIndex = () => index ??= new Map(questions.map(question => [question.id,question]));
  const ids = new Map();

  function random(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function shuffle(items, next) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(next() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function chart(x, y, lines, points, options = {}) {
    return {x, y, lines, points, ...options};
  }

  // Each figure uses the same coordinate system as its answer calculation.
  function diagramItems(paper) {
    const p = paper - 1;
    const result = [];
    function add(c, topic, q, graph, options, why) {
      const ordered = shuffle(options, random(3449 + p * 19 + c));
      const id = '0455-MOCK-P1-' + paper + '-FIG-' + c;
      const item = {id, c, topic, q, graph, options: ordered, answer: ordered.indexOf(options[0]), marks: 1, why};
      ids.set(id, item);
      result.push(item);
    }

    const gain = 4 + p % 6;
    const lost = 2 + p % 5;
    const a = [5 + p % 5, 14 + p % 7];
    const b = [a[0] + gain, a[1] - lost];
    add(0, '1.4', 'The economy moves from A to B on its production possibility curve. What is the opportunity cost of this move?',
      chart('Machinery (units)', 'Food (tonnes)', [{points: [[0,a[1]+3],a,b,[b[0]+5,0]], kind:'capacity'}],
        [{point:a,label:'A'}, {point:b,label:'B'}], {guides:true, ticks:[a,b]}),
      [lost + ' tonnes of food', b[1] + ' tonnes of food', gain + ' units of machinery', b[0] + ' units of machinery'],
      'Food output falls from ' + a[1] + ' to ' + b[1] + ' tonnes, while machinery output increases.');

    const equilibrium = 8 + p % 9;
    const price = equilibrium + (p % 2 ? 3 : -3);
    const base = 20 + p;
    const demanded = base - 2 * (price - equilibrium);
    const supplied = base + (price - equilibrium);
    const market = chart('Quantity per week', 'Price ($)', [
      {points:[[base-8,equilibrium+4],[base+8,equilibrium-4]],kind:'demand',label:'D'},
      {points:[[base-4,equilibrium-4],[base+4,equilibrium+4]],kind:'supply',label:'S'}
    ], [{point:[base,equilibrium],label:'E'}], {
      guides:true, ticks:[[Math.min(demanded,supplied),price],[Math.max(demanded,supplied),price]],
      horizontal:{value:price, label:'Price control'}
    });
    const gap = Math.abs(demanded - supplied);
    const below = price < equilibrium;
    add(1, '2.10', 'The government sets the binding ' + (below ? 'maximum' : 'minimum') +
      ' price shown by the dotted line. What is the immediate result at this price?', market,
      ['A ' + (below?'shortage':'surplus') + ' of ' + gap + ' units per week',
       'A ' + (below?'surplus':'shortage') + ' of ' + gap + ' units per week',
       'A ' + (below?'shortage':'surplus') + ' of ' + Math.min(demanded,supplied) + ' units per week',
       'No shortage or surplus'],
      'Quantity demanded is ' + demanded + ' and quantity supplied is ' + supplied + '. The difference is ' + gap + ' units.');

    const start = 100 + 10 * (p % 7);
    const change = (5 + p % 5) * (p % 2 ? -1 : 1);
    const end = start + change;
    add(3, '4.7', 'The chart shows the consumer prices index at the end of four years. Which statement describes what happened from Year 3 to Year 4?',
      chart('Year', 'Consumer prices index', [{points:[[1,start-9],[2,start-4],[3,start],[4,end]],kind:'trend'}], [],
        {ticks:[[1,start-9],[2,start-4],[3,start],[4,end]], minY:start-14}),
      [change > 0 ? 'The average price level rose.' : 'The average price level fell.',
       change > 0 ? 'The average price level fell.' : 'The average price level rose.',
       'The average price level was unchanged.', 'Every price changed by the same percentage.'],
      'The index moved from ' + start + ' to ' + end + '. It tracks the weighted average price of the basket.');
    return result;
  }

  return {
    get(number) {
      return EconPaper1.build().mocks[number - 1];
    },
    find(id) {
      if (id?.startsWith('0455-2027-P1-')) return EconPaper1.build().byId.get(id);
      if (id?.startsWith('0455-MOCK-P1-')) {
        const paper = Number(id.split('-')[3]);
        if (!ids.has(id) && paper >= 1 && paper <= mockPaperCount) diagramItems(paper);
        return ids.get(id);
      }
      return questionIndex().get(id) ?? window.ECON.archivedQuestion(id);
    }
  };
})();

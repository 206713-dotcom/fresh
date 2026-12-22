/* Original short sources for practising application in Paper 2. */
const sourceDrills = [
  {
    id:'water', title:'A town with limited water', chapter:1,
    source:'Following a dry month, the town of Loma has less water available. Its council must decide how much to allocate to household use, crop irrigation and a new public garden. It decides that households are its first priority, followed by crop irrigation. The full amount requested by households is allocated first.',
    headers:['Use', 'Water requested (thousand litres per day)'],
    rows:[['Household use', 55], ['Crop irrigation', 35], ['Public garden', 20], ['Total available', 80]],
    questions:[
      [2,'Calculate how much less water is available than the total requested.',
        'The three requests total 110,000 litres. Subtract 80,000 litres available. The shortfall is 30,000 litres per day.',
        '1 mark for adding the three requests or showing equivalent working. 1 mark for 30,000 litres per day (30 thousand litres).'],
      [4,'Explain why the council must make a choice, using two figures from the source.',
        'The users request 110,000 litres per day in total, but the town has only 80,000. Water is scarce relative to the competing uses, so the council must ration it or prioritise some uses. After giving households 55,000 litres, only 25,000 litres remain for irrigation and the garden.',
        'Credit the limited supply and the competing demands, a relevant comparison of figures, and the consequence for allocation.'],
      [6,'Analyse how allocating more water to crop irrigation could affect the town.',
        'With the supply fixed at 80,000 litres, allocating extra water to irrigation leaves less for another use. That use is the opportunity cost. Where water limits production, extra irrigation could raise crop output and growers’ sales. If the public garden gives up water, it may be harder to maintain, reducing the benefit to residents.',
        'Use the priority order or fixed supply as evidence. Develop the effects on crop production and the next best use forgone. Credit other supported chains.']
    ]
  },
  {
    id:'bus', title:'Demand for bus travel', chapter:2,
    source:'Nera’s bus company raised its average single fare in June. In the same month, buses ran on the same timetable and no other fares changed. It also plans to improve reliability on the busiest routes. A passenger survey found that most riders on those routes could use the metro instead.',
    headers:['Measure', 'May', 'June'],
    rows:[['Average single fare ($)', 2, 2.20], ['Daily bus journeys', 20000, 17600]],
    questions:[
      [2,'Calculate the percentage change in daily bus journeys from May to June.',
        'Journeys fell by 2,400, from 20,000 to 17,600. The percentage change is (−2,400 ÷ 20,000) × 100 = −12%.',
        '1 mark for dividing the change by the May value and multiplying by 100. 1 mark for a 12% fall.'],
      [4,'Explain what the figures suggest about the price elasticity of demand for bus travel.',
        'The fare rose by 10%, from $2 to $2.20, while journeys fell by 12%. The magnitude of PED is 12 ÷ 10 = 1.2, suggesting elastic demand. The metro is a substitute, so many riders can switch when bus fares rise.',
        'Credit the 10% fare rise, the 12% fall in journeys, an elasticity magnitude above one, and the link with a readily available substitute.'],
      [6,'Analyse how more reliable buses could affect the market for bus travel.',
        'More reliable service makes journeys more attractive at each fare because passengers expect fewer delays. Some metro riders may switch to buses, shifting bus demand to the right. At the current fare, more journeys would be demanded. If fares can adjust and supply is unchanged, the new equilibrium price and quantity are likely to rise.',
        'Use reliability or the metro as source evidence. Develop the chain from a non-price change to a shift in demand and the effect on equilibrium under the stated assumptions.']
    ]
  },
  {
    id:'bakery', title:'A bakery adds a second oven', chapter:3,
    source:'A producer of bread supplies several supermarkets. It bought a second oven, hired more workers and divided production into separate mixing, baking and packing teams. Its total weekly costs increased, but output increased faster than costs. The owner is considering another expansion.',
    headers:['Measure', 'Before expansion', 'After expansion'],
    rows:[['Weekly output (loaves)', 4000, 6000], ['Total weekly cost ($)', 6000, 7800]],
    questions:[
      [2,'Calculate the average cost per loaf after the expansion.',
        'Divide the after-expansion total cost of $7,800 by 6,000 loaves. Average cost is $1.30 per loaf.',
        '1 mark for $7,800 ÷ 6,000. 1 mark for $1.30 per loaf.'],
      [4,'Explain how the change in average cost illustrates an economy of scale.',
        'Average cost fell from $1.50 to $1.30 as weekly output rose from 4,000 to 6,000 loaves. The firm divided production among specialist teams. If workers become faster at their tasks, output per worker can increase, lowering labour cost per loaf.',
        'Use the data to identify lower cost per unit at higher output. Explain a relevant economy of scale, such as specialisation or the use of additional machinery.'],
      [6,'Analyse how another expansion could affect the bakery’s profit.',
        'If the bakery can supply more loaves to supermarkets, revenue may rise. Previous expansion lowered average cost, from $1.50 to $1.30, suggesting existing cost economies could support a higher profit margin if the selling price is unchanged. However, if extra loaves are unsold or managing more teams raises cost per loaf, total costs could rise faster than revenue and reduce profit.',
        'Develop links to both revenue and cost. Use the first expansion as evidence and distinguish lower average cost from guaranteed higher profit.']
    ]
  },
  {
    id:'prices', title:'Inflation and household budgets', chapter:4,
    source:'Darev’s consumer price index rose as energy and transport became more expensive. Some firms reported higher production costs. The average money wage rose by 3% over the same year. The central bank is considering a higher interest rate.',
    headers:['Measure', 'Last year', 'This year'],
    rows:[['Consumer price index', 125, 130], ['Average monthly money wage ($)', 2000, 2060]],
    questions:[
      [2,'Calculate the rate of inflation shown by the table.',
        'The CPI increased by five index points. Divide five by the initial index of 125 and multiply by 100. Inflation was 4%.',
        '1 mark for the correct calculation. 1 mark for 4%.'],
      [4,'Explain what happened to the purchasing power of the average money wage.',
        'The average money wage rose by 3%, from $2,000 to $2,060. Prices rose by 4%, so the wage rose more slowly than the cost of the CPI basket. The average wage can buy less than it could a year before, so the real wage fell.',
        'Use both growth rates and explain the link between a rising basket cost and lower purchasing power.'],
      [6,'Analyse how a rise in interest rates could affect inflation and output in Darev.',
        'Higher borrowing costs and a stronger incentive to save may reduce consumption and business investment. Lower total demand reduces pressure on prices, but firms may cut output when sales fall. The source points to higher energy costs, so weaker demand does not directly remove the original cost increase.',
        'Develop the chain from interest rates to borrowing or saving, spending, prices and output. Use energy costs to explain why the effect on inflation can be limited.']
    ]
  },
  {
    id:'schools', title:'Development in two regions', chapter:5,
    source:'The government of Selin wants to improve living standards in two regions. East Selin depends heavily on agriculture. West Selin has more factories and better links to urban markets. Some families in East Selin report that transport costs make it difficult for children to attend secondary school.',
    headers:['Measure', 'East Selin', 'West Selin'],
    rows:[['Real output per head ($)', 4200, 5600], ['Secondary school attendance (%)', 68, 87], ['Life expectancy (years)', 67, 74]],
    questions:[
      [2,'Calculate the difference in secondary school attendance between the two regions.',
        'Subtract 68% from 87%. West Selin’s attendance is 19 percentage points higher.',
        '1 mark for 87 − 68. 1 mark for 19 percentage points.'],
      [4,'Explain two ways the table suggests that living standards differ between the regions.',
        'West Selin has higher real output per head ($5,600 against $4,200), so it has more output per person on average. Its life expectancy is seven years longer, which may reflect better access to healthcare or better living conditions.',
        'Up to 2 marks for each distinct indicator used accurately and linked to living standards. School attendance is also relevant.'],
      [6,'Analyse how improving access to secondary school could affect economic development in East Selin.',
        'Reducing the cost of travelling to school could raise attendance from its current level of 68%. Better education can improve skills and make workers more productive. This could attract employers or let workers move into higher-paid jobs. Higher incomes and a broader range of jobs can improve living standards, although benefits take time and depend on the availability of work.',
        'Use attendance or transport costs as source evidence. Develop links through education, productivity, work or income to living standards.']
    ]
  },
  {
    id:'currency', title:'A weaker currency', chapter:6,
    source:'Miran exports textiles and imports fuel. Its currency depreciated over the year. Textile firms quote prices in mirs, while foreign fuel suppliers quote prices in US dollars. A textile firm charges 100 mirs per roll. A shipment of fuel costs US$1,000 in both years.',
    headers:['Measure', 'Last year', 'This year'],
    rows:[['US dollars bought by 1 mir', '0.50', '0.40'], ['Price of a textile roll (mirs)', 100, 100], ['Price of a fuel shipment (US$)', 1000, 1000]],
    questions:[
      [2,'Calculate the price in US dollars of a textile roll this year.',
        'One mir buys US$0.40 this year. Multiply 100 mirs by US$0.40 per mir to get US$40.',
        '1 mark for 100 × 0.40. 1 mark for US$40.'],
      [4,'Explain how the currency depreciation changed the price of fuel in mirs.',
        'The dollar price remained US$1,000, but each mir now buys fewer dollars. Last year the shipment cost 1,000 ÷ 0.50 = 2,000 mirs. This year it costs 1,000 ÷ 0.40 = 2,500 mirs. The importer needs 500 more mirs for the same shipment.',
        'Credit the fall in the dollar value of a mir, the calculations, and the direction of the change in the domestic price.'],
      [6,'Analyse how the depreciation could affect employment in Miran.',
        'Textiles become cheaper to foreign buyers, from US$50 to US$40 a roll, if the price in mirs is unchanged. If export demand rises, firms may increase output and hire more workers. However, the same fuel shipment now costs more mirs, raising costs for fuel-using firms. If they cut production because sales or profit fall, employment there may fall.',
        'Develop the export-demand and imported-input-cost channels. Apply at least one relevant source figure and explain the link to employment.']
    ]
  }
];

function sourceDrillView(id) {
  const drill = sourceDrills.find(item => item.id === id);
  const state = revisionState('source-drills', {});
  const intro = revisionHeading('', 'Paper 2 source drills', 'Use an extract and a table to answer three questions. Allow around 15 minutes per drill.');
  if (!drill) return intro + '<div class="revision-collection">' + sourceDrills.map(item =>
    '<section class="panel lk-drill lk-c' + item.chapter + '"><span class="lk-scene">' + EconArt.pic(EconArt.CHAPTER[item.chapter - 1]) + '</span><p class="eyebrow">Chapter ' + item.chapter + ' · 12 marks</p><h2>' + escapeHtml(item.title) + '</h2>' +
    link(state[item.id]?.submitted ? 'Review answers' : state[item.id] ? 'Resume drill' : 'Open drill', '#revision-drills/' + item.id, 'button primary') +
    '</section>').join('') + '</div>';
  const attempt = state[id] ?? {};
  const source = '<section class="panel source-drill-source"><h2>Source extract</h2><p>' + escapeHtml(drill.source) +
    '</p><div class="drill-table-wrap"><table><caption>Table 1</caption><thead><tr>' +
    drill.headers.map(cell => '<th scope="col">' + escapeHtml(cell) + '</th>').join('') + '</tr></thead><tbody>' +
    drill.rows.map(([label, ...cells]) => '<tr><th scope="row">' + escapeHtml(label) + '</th>' +
      cells.map(cell => '<td>' + escapeHtml(cell) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div></section>';
  const questionsHtml = drill.questions.map(([marks, prompt, answer, guide], i) => {
    const typed = escapeHtml(attempt.answers?.[i] ?? '');
    return '<section class="panel"><h2 id="drill-q-' + i + '">Question ' + (i + 1) + ' · ' + marks + ' marks</h2><p>' + escapeHtml(prompt) + '</p>' +
      (attempt.submitted ? '<h3>Your answer</h3><p class="mark-scheme">' + (typed || 'No answer submitted.') +
        '</p><h3>Worked answer</h3><p>' + escapeHtml(answer) + '</p><h3>How to award marks</h3><p>' + escapeHtml(guide) + '</p>' +
        '<label class="field">Self-assessed mark / ' + marks + '<select name="score-' + i + '" data-drill-score><option value="">Choose a mark</option>' +
        Array.from({length:marks + 1}, (_, score) => '<option value="' + score + '"' + (attempt.scores?.[i] === score ? ' selected' : '') +
        '>' + score + '</option>').join('') + '</select></label>' :
        '<label class="field">Your answer<textarea name="answer-' + i + '" rows="4" maxlength="8000">' + typed + '</textarea></label>') + '</section>';
  }).join('');
  return link('← All source drills', '#revision-drills', 'text-link') +
    revisionHeading('', escapeHtml(drill.title), '12 marks · Suggested time 15 minutes') +
    '<div class="source-drill-layout">' + source + '<form id="source-drill-form" aria-label="Source drill questions">' + questionsHtml +
    (attempt.submitted ? '<p><strong id="source-drill-total" role="status"></strong></p>' :
      '<button class="primary">Submit and show worked answers</button>') +
    '<p id="revision-save-status" role="status"></p></form></div>';
}

function setupSourceDrill(id) {
  const form = document.querySelector('#source-drill-form');
  if (!form) return;
  const drill = sourceDrills.find(item => item.id === id);
  const read = () => revisionState('source-drills', {});
  const save = patch => {
    const entries = read();
    return saveRevisionState('source-drills', { ...entries, [id]:{ ...entries[id], ...patch } });
  };
  const answers = () => drill.questions.map((_, i) => form.elements['answer-' + i].value);
  const total = form.querySelector('#source-drill-total');
  if (total) {
    const paint = () => {
      const scores = read()[id].scores ?? [];
      const graded = scores.filter(Number.isInteger).length;
      total.textContent = graded === drill.questions.length ? 'Self-assessed result: ' + scores.reduce((a,b) => a+b,0) + '/12' :
        'Self-assess each question to see your total.';
    };
    form.onchange = () => {
      const scores = drill.questions.map((_, i) => {
        const value = form.elements['score-' + i].value;
        return value === '' ? null : Number(value);
      });
      if (save({ scores })) paint();
    };
    paint();
    return;
  }
  form.oninput = () => { if (!read()[id]?.submitted) save({ answers:answers() }); };
  form.onsubmit = event => {
    event.preventDefault();
    if (!read()[id]?.submitted && !save({ answers:answers(), submitted:true })) return;
    render();
    const heading = document.querySelector('#drill-q-0');
    heading?.setAttribute('tabindex', '-1');
    heading?.focus();
  };
}

/* Interactive diagrams for the EcBiz Economics lesson catalogue.
   All quantities in the diagrams are illustrative. */
const EconLessonModels = (() => {
  const models = new Map();
  const format = n => Number(n.toFixed(2)).toLocaleString('en-GB');
  const money = n => (n < 0 ? '−' : '') + '$' + format(Math.abs(n));
  const change = (old, next) => (next - old) / old * 100;
  const series = (label, points, colour, dashed = false) => ({ label, points, colour, dashed });
  const guide = (x, y, label, colour = 2) => ({ x, y, label, colour });
  const bars = (items, unit = '') => ({ type: 'bars', items, unit });
  const steps = (items, parallel = false) => ({ type: 'steps', items, parallel });
  const result = (visual, metrics, takeaway) => ({ visual, metrics, takeaway });
  const range = (key, label, min, max, value, step = 1, unit = '') =>
    ({ key, label, min, max, value, step, unit });
  const choice = (key, label, options) => ({ key, label, options, value: 0 });
  const define = (ids, title, instruction, controls, evaluate) => {
    for (const id of [].concat(ids)) {
      if (models.has(id)) throw Error('Duplicate Economics lesson diagram ' + id);
      models.set(id, { title, instruction, controls, evaluate });
    }
  };
  const scenarios = (ids, title, selector, cases, parallel = false) => define(ids, title,
    'Choose a scenario and follow the diagram.', [choice('scenario', selector, cases.map(entry => entry[0]))],
    ({ scenario }) => {
      const [, items, takeaway, metrics = []] = cases[scenario];
      return result(steps(items, parallel), metrics, takeaway);
    });

  define(2864, 'Scarcity: wants and available goods', 'Compare the number of goods with the number of people who want one.',
    [range('goods', 'Goods available', 0, 24, 9), range('wants', 'People who want one', 1, 24, 15)], ({ goods, wants }) =>
      result(bars([['Goods available', goods], ['People who want one', wants], ['Unmet wants', Math.max(0, wants - goods)]], 'units'),
        [['Unmet wants', format(Math.max(0, wants - goods))]],
        wants > goods ? 'There are more wants than goods available. A decision about who receives the goods is necessary.' : 'The supply of this good covers these wants. Scarcity is the wider problem of limited resources relative to wants.'));

  define(2868, 'Allocate a fixed budget', 'Choose how much of a $100 budget to spend on each public service.',
    [range('health', 'Allocation to healthcare', 0, 100, 60, 5, '%')], ({ health }) =>
      result(bars([['Healthcare', health], ['Education', 100 - health]], '$'),
        [['Budget', '$100'], ['Healthcare', money(health)], ['Education', money(100 - health)]],
        'Within a fixed budget, giving more resources to one service leaves fewer resources for the other.'));

  scenarios(2869, 'Inputs and rewards', 'Factor of production', [
    ['Land', ['Natural resources', 'Example: farmland', 'Reward: rent'], 'Land includes resources supplied by nature.'],
    ['Labour', ['Human effort', 'Example: farm worker', 'Reward: wages'], 'Labour can be physical or mental.'],
    ['Capital', ['Produced resources', 'Example: a tractor', 'Reward: interest'], 'Capital here means a produced aid to production.'],
    ['Enterprise', ['Organises resources and bears risk', 'Example: farm owner', 'Reward: profit'], 'Profit is uncertain because the enterprise takes risks.']
  ]);

  scenarios(2870, 'Find the opportunity cost', 'Choice with one free afternoon', [
    ['First choice: revision', ['1. Revise — chosen', '2. Paid shift — forgone', '3. Sport — lower ranked'], 'The paid shift is the next-best alternative forgone.'],
    ['First choice: paid shift', ['1. Paid shift — chosen', '2. Revise — forgone', '3. Sport — lower ranked'], 'Revision is now the next-best alternative forgone.'],
    ['First choice: sport', ['1. Sport — chosen', '2. Paid shift — forgone', '3. Revise — lower ranked'], 'The paid shift ranks highest among the alternatives forgone.']
  ], true);

  function ppc(ids, shifting) {
    const controls = [
      choice('follow', 'Production point', ['Set both outputs', 'Follow the frontier']),
      range('food', 'Food output', 0, 135, 55, 5),
      { ...range('machines', 'Machine output', 0, 135, 65, 5), show: ({ follow }) => !follow }
    ];
    if (shifting) controls.push(range('capacity', 'Productive capacity', 65, 135, 115, 5, '%'));
    define(ids, shifting ? 'Move along a PPC or shift it' : 'Test a production point',
      shifting ? 'Change productive capacity to shift the frontier. Change output to move the production point.' :
        'Change food and machine output, then see whether the combination is efficient, inefficient or unattainable.',
      controls, ({ food, machines, follow, capacity = 100 }) => {
        if (follow) {
          food = Math.min(food, capacity);
          machines = Math.sqrt(capacity ** 2 - food ** 2);
        }
        const curve = max => Array.from({ length: 41 }, (_, i) => {
          const ratio = i / 40;
          return [max * ratio, max * Math.sqrt(1 - ratio ** 2)];
        });
        const ratio = Math.hypot(food, machines) / capacity;
        const position = Math.abs(ratio - 1) < .001 ? 'On the frontier' : ratio < 1 ? 'Inside the frontier' : 'Outside the frontier';
        const lines = [series(shifting ? 'Current PPC' : 'PPC', curve(capacity), 0)];
        if (shifting && capacity !== 100) lines.unshift(series('Original PPC', curve(100), 1, true));
        return result({ type: 'graph', x: 'Food', y: 'Machines', maxX: 145, maxY: 145, lines, points: [guide(food, machines, 'A')] },
          [['Point A', format(food) + ' food, ' + format(machines) + ' machines'], ['Position', position]],
          position === 'On the frontier' ? 'The combination is productively efficient.' :
            position === 'Inside the frontier' ? 'The combination is attainable with resources left unused or used inefficiently.' :
            'The combination is unattainable at the current productive capacity.');
      });
  }
  ppc(2871, false);
  ppc(2872, true);

  function market(ids, mode) {
    const labour = ['labour', 'wage', 'derived'].includes(mode);
    const currency = mode === 'currency';
    const control = ['limit', 'wage'].includes(mode);
    const tax = mode === 'tax';
    const showDemand = mode !== 'supply-only';
    const showSupply = mode !== 'demand-only';
    const individual = !showDemand || !showSupply;
    const priceName = labour ? 'Wage rate' : currency ? 'Exchange rate' : 'Price';
    const quantityName = labour ? 'Quantity of labour' : currency ? 'Quantity of currency' : 'Quantity';
    const pControl = range('price', priceName, 5, 44, 18, 1, currency ? '' : '$');
    const demandControl = range('demand', mode === 'derived' ? 'Demand for the firm’s product' : 'Demand shift', -30, 30, 0, 5);
    const supplyControl = range('supply', 'Supply shift', -30, 30, 0, 5);
    const configs = {
      buyers: [pControl, range('buyers', 'Number of identical buyers', 1, 4, 2)],
      sellers: [pControl, range('sellers', 'Number of identical sellers', 1, 4, 2)],
      'demand-only': [pControl, demandControl],
      'supply-only': [pControl, supplyControl],
      price: [pControl],
      shifts: [demandControl, supplyControl],
      limit: [choice('rule', 'Price control', ['Maximum price', 'Minimum price']), pControl],
      wage: [range('price', 'Statutory minimum wage', 5, 44, 29, 1, '$')],
      tax: [range('wedge', 'Per-unit tax (+) or subsidy (−)', -15, 15, 10, 1, '$')],
      labour: [demandControl, supplyControl],
      derived: [demandControl],
      currency: [demandControl, supplyControl]
    };
    const titles = {
      buyers: 'Add individual demand horizontally', sellers: 'Add individual supply horizontally',
      'demand-only': 'A movement versus a shift in demand', 'supply-only': 'A movement versus a shift in supply',
      price: 'Find the market-clearing price', shifts: 'Follow the equilibrium after a shift',
      limit: 'When does a price control bind?', tax: 'Trace a per-unit tax or subsidy',
      labour: 'Wages and employment after a shift', wage: 'Test a minimum wage',
      derived: 'Product demand and demand for labour', currency: 'Supply and demand for a currency'
    };
    define(ids, titles[mode], 'Change the controls and follow the marked quantities, curves and price.',
      configs[mode], ({ price = 22.5, demand = 0, supply = 0, wedge = 0, rule = 1, buyers, sellers }) => {
        const d = p => Math.max(0, 100 + demand - 2 * p);
        const s = p => Math.max(0, 10 + supply + 2 * (p - wedge));
        const equilibrium = (90 + demand - supply + 2 * wedge) / 4;
        const binding = control && (rule === 0 ? price < equilibrium : price > equilibrium);
        const plottedPrice = (mode === 'price' || individual || buyers || sellers || binding) ? price : equilibrium;
        const unit = currency ? '' : '$';
        const value = p => unit ? money(p) : format(p);
        const maxX = buyers || sellers ? 210 : 145;
        const maxY = 58;
        const points = [];
        // Plot inverse schedules against quantity so horizontal market addition and curve direction are explicit.
        const line = (label, inverse, colour, dashed) =>
          series(label, Array.from({ length: 61 }, (_, i) => [maxX * i / 60, inverse(maxX * i / 60)]), colour, dashed);
        const lines = [];
        if (buyers || sellers) {
          const count = buyers || sellers;
          const buyerSide = Boolean(buyers);
          const q = buyerSide ? Math.max(0, 50 - price) : 5 + price;
          const inverse = buyerSide ? x => 50 - x : x => x - 5;
          lines.push(line(buyerSide ? 'One buyer' : 'One seller', inverse, 1, true),
            line('Market total', x => inverse(x / count), 0));
          points.push(guide(q, price, 'Individual', 1), guide(q * count, price, 'Market', 0));
          return result({ type: 'graph', x: quantityName, y: priceName, maxX, maxY, lines, points },
            [[priceName, value(price)], ['One participant', format(q)], ['Market total', count + ' × ' + format(q) + ' = ' + format(q * count)]],
            'At a common price, add quantities across participants. A different price gives another point on each curve.');
        }
        if (showDemand) {
          if (demand) lines.push(line('Original demand', q => (100 - q) / 2, 0, true));
          lines.push(line('Demand', q => (100 + demand - q) / 2, 0));
        }
        if (showSupply) {
          if (supply || wedge) lines.push(line('Original supply', q => (q - 10) / 2, 1, true));
          lines.push(line(tax && wedge ? 'Supply with policy' : 'Supply', q => (q - 10 - supply) / 2 + wedge, 1));
        }
        const qd = d(plottedPrice), qs = s(plottedPrice);
        let metrics, takeaway;
        if (individual) {
          const q = showDemand ? qd : qs;
          points.push(guide(q, price, 'A'));
          metrics = [[priceName, value(price)], [showDemand ? 'Quantity demanded' : 'Quantity supplied', format(q)]];
          takeaway = 'The product’s own price moves point A along the curve. The shift control changes quantity at every price.';
        } else if (tax) {
          points.push(guide(d(equilibrium), equilibrium, 'Buyer'), guide(d(equilibrium), equilibrium - wedge, 'Seller', 1));
          metrics = [['Buyers pay', value(equilibrium)], ['Sellers receive', value(equilibrium - wedge)], ['Quantity traded', format(qd)]];
          takeaway = wedge === 0 ? 'Without a tax or subsidy, the prices paid and received are equal.' :
            'The vertical gap is the ' + (wedge > 0 ? 'tax' : 'subsidy') + ' per unit. The traded quantity comes from the new intersection.';
        } else {
          const shortage = qd > qs;
          points.push(guide(d(equilibrium), equilibrium, 'E'));
          if (Math.abs(qd - qs) > .001) {
            points.push(guide(qd, plottedPrice, 'Qd', 0), guide(qs, plottedPrice, 'Qs', 1));
          }
          metrics = [[priceName, value(plottedPrice)], ['Quantity demanded', format(qd)], ['Quantity supplied', format(qs)]];
          takeaway = control && !binding ? 'The legal limit is non-binding. The market stays at equilibrium.' :
            Math.abs(qd - qs) < .001 ? 'At E, quantity demanded equals quantity supplied.' :
              (shortage ? 'Shortage: ' : 'Surplus: ') + format(Math.abs(qd - qs)) + ' units. ' +
              (control ? 'The legal limit prevents adjustment to the equilibrium ' + (labour ? 'wage.' : 'price.') :
                'This creates pressure for the price to ' + (shortage ? 'rise.' : 'fall.'));
        }
        return result({ type: 'graph', x: quantityName, y: priceName, maxX, maxY, lines, points }, metrics, takeaway);
      });
  }

  market([2873, 2878, 2879], 'price');
  market(2874, 'buyers');
  market(2875, 'demand-only');
  market(2876, 'sellers');
  market(2877, 'supply-only');
  market(2880, 'shifts');
  market(2888, 'limit');
  market(2889, 'tax');
  market([2896, 2897], 'labour');
  market(2898, 'wage');
  market(2906, 'derived');
  market(2946, 'currency');

  function elasticity(id, supply, revenue = false) {
    define(id, revenue ? 'Price, quantity and total revenue' : supply ? 'Compare percentage changes for PES' : 'Compare percentage changes for PED',
      'Keep the starting values fixed and change the new price and quantity.',
      [range('price', 'New price (starting price $10)', 5, 15, 12, 1, '$'),
        range('quantity', 'New quantity (starting quantity 100)', 20, 180, supply ? 125 : 80, 5)],
      ({ price, quantity }) => {
        const priceChange = change(10, price), qtyChange = change(100, quantity);
        const coefficient = priceChange ? qtyChange / priceChange : null;
        const consistent = !priceChange || !qtyChange || (supply ? coefficient >= 0 : coefficient <= 0);
        const abs = Math.abs(coefficient);
        const type = abs === 1 ? 'Unit elastic' : abs > 1 ? 'Elastic' : abs === 0 ? 'Perfectly inelastic' : 'Inelastic';
        const value = coefficient === null ? 'Undefined (price unchanged)' : format(coefficient) + (consistent ? ' · ' + type : '');
        return result(revenue
          ? bars([['Original revenue', 1000], ['New revenue', price * quantity]], '$')
          : bars([['Change in price', priceChange], ['Change in quantity', qtyChange]], '%'),
          [[supply ? 'PES' : 'PED', value], ...(revenue ? [['New revenue', money(price * quantity)]] : [])],
          !consistent ? 'These inputs do not describe a movement along a conventional ' + (supply ? 'supply' : 'demand') + ' curve. Check the directions of the changes.' :
            revenue ? 'Total revenue is price × quantity. Whether it rises depends on the size of the quantity response.' :
              'Divide the percentage change in quantity by the percentage change in price. The magnitude shows responsiveness.');
      });
  }
  elasticity(2881, false);
  elasticity(2882, false, true);
  elasticity(2884, true);

  const modelCases = [
    [2883, 'Elasticity from three perspectives', 'Perspective', [
      ['Firm', ['Price rises', 'Compare the percentage fall in sales', 'Assess total revenue'], 'Revenue can rise when demand is inelastic because quantity falls by a smaller percentage than price rises.'],
      ['Government', ['Tax raises the price', 'Inelastic demand responds relatively little', 'Consider revenue and consumption separately'], 'The same tax can raise revenue while having a limited effect on consumption.'],
      ['Consumer', ['Price rises', 'Look for substitutes', 'Switch if suitable alternatives exist'], 'Access to substitutes usually makes demand more price elastic.']
    ]],
    [2885, 'How markets allocate resources', 'Market change', [
      ['Demand rises', ['Consumers want more', 'Price rises if supply is unchanged', 'Firms have an incentive to expand supply'], 'Prices signal changes in consumer preferences.'],
      ['Buying power is unequal', ['Households have different incomes', 'Ability to pay differs', 'Access to goods can differ'], 'A market allocates goods according to willingness and ability to pay.']
    ]],
    [2887, 'Trace an external effect', 'Example', [
      ['Factory pollution', ['Factory produces goods', 'Residents bear pollution costs', 'Social cost exceeds private cost'], 'An unpriced external cost can lead to overproduction.'],
      ['Vaccination', ['One person is vaccinated', 'Others benefit from less transmission', 'Social benefit exceeds private benefit'], 'An external benefit can lead to underconsumption.']
    ]],
    [2890, 'Choose a response to market failure', 'Policy', [
      ['Pollution limits', ['Set a legal limit', 'Monitor emissions', 'Penalise breaches'], 'Regulation targets the activity directly, but enforcement takes resources.'],
      ['Information campaign', ['Publish reliable information', 'Consumers reassess risks', 'Decisions may change'], 'Information can correct misunderstandings, although people may respond differently.'],
      ['Public provision', ['Government finances a service', 'Service is provided to users', 'Taxpayers bear the cost'], 'Public provision can improve access when market provision is insufficient.']
    ]],
    [2891, 'Who makes the allocation decision?', 'Type of provision', [
      ['Private shop', ['Households demand goods', 'Firms respond to prices', 'Market exchange'], 'Private businesses commonly use price signals.'],
      ['Public street lighting', ['Government decides where lighting is needed', 'Tax revenue pays for provision', 'Pedestrians share the benefit'], 'Public provision can operate alongside markets in a mixed economy.'],
      ['Regulated private electricity', ['Private firm supplies electricity', 'Government sets rules', 'Consumers buy the service'], 'Market provision and government intervention can apply to the same industry.']
    ]],
    [2892, 'Four jobs money performs', 'Function', [
      ['Medium of exchange', ['Buyer pays with money', 'Seller gives the good', 'No barter needed'], 'Money makes it easier to exchange goods.'],
      ['Unit of account', ['Good A: $4', 'Good B: $7', 'Compare prices in the same unit'], 'A common unit makes values comparable.'],
      ['Store of value', ['Save part of income today', 'Hold purchasing power', 'Spend later'], 'Inflation can reduce what the savings will buy.'],
      ['Standard of deferred payment', ['Borrow today', 'Agree a future repayment', 'Repay in money'], 'Money makes amounts due in the future easy to state.']
    ]],
    [2893, 'Follow a banking transaction', 'Transaction', [
      ['Household deposits money', ['Household', 'Commercial bank accepts a deposit', 'Household can access or save its funds'], 'Deposits are a commercial banking service.'],
      ['Business takes a bank loan', ['Commercial bank lends', 'Business spends or invests', 'Business repays principal and interest'], 'Commercial banks lend to households and firms.'],
      ['Policy rate changes', ['Central bank changes the policy rate', 'Commercial bank rates may respond', 'Borrowers and savers face new rates'], 'Monetary policy is a central bank function.']
    ]],
    [2899, 'Why wages differ', 'Cause', [
      ['Specialist skills', ['Training takes time', 'Qualified labour supply is limited', 'Wages may be higher'], 'Compare supply and demand for workers with that skill.'],
      ['Unpleasant or risky work', ['Fewer people are willing to do the work at a given wage', 'Recruitment is harder', 'Employers may increase pay'], 'Compensating pay can attract workers, depending on bargaining and labour supply.'],
      ['Demand for the product rises', ['Firms sell more of the product', 'They may demand more labour', 'The wage may rise'], 'Demand for labour is derived from demand for its output.']
    ]],
    [2900, 'Which barrier prevents a job move?', 'Barrier', [
      ['Skills mismatch', ['Vacancy in another occupation', 'Worker lacks the necessary skills', 'Training can improve occupational mobility'], 'Occupational mobility is movement between types of work.'],
      ['Cost of moving home', ['Vacancy in another region', 'Moving is costly', 'Relocation support can improve geographical mobility'], 'Geographical mobility is the ability to move between locations.']
    ]],
    [2902, 'Compare business ownership', 'Ownership type', [
      ['Sole trader', ['One owner', 'Owner controls decisions', 'Owner normally has unlimited liability'], 'A sole trader can make decisions quickly but usually has limited sources of finance.'],
      ['Partnership', ['Owners pool resources', 'Responsibilities are shared', 'Partners may disagree'], 'The liability of partners depends on the legal form.'],
      ['Limited company', ['Shareholders own the business', 'Business has a separate legal identity', 'Shareholders usually have limited liability'], 'A company can raise share capital, subject to its legal form.']
    ]],
    [2904, 'Which kind of merger is it?', 'Firms combining', [
      ['Two bakeries', ['Bakery A', 'Same industry and production stage', 'Bakery B'], 'A horizontal merger combines firms at the same stage.'],
      ['Bakery buys a flour mill', ['Flour supplier', 'Bakery takes control of its input supply', 'Bakery'], 'This is backward vertical integration.'],
      ['Bakery buys a bread retailer', ['Bakery', 'Bakery takes control of selling to consumers', 'Retailer'], 'This is forward vertical integration.'],
      ['Bakery buys a hotel', ['Bakery', 'Unrelated activities', 'Hotel'], 'This is a conglomerate merger.']
    ]],
    [2911, 'A firm’s objective changes its choice', 'Priority', [
      ['Profit', ['Compare revenue and costs', 'Choose an option with greater profit', 'Review whether demand supports it'], 'Higher sales alone do not guarantee higher profit.'],
      ['Survival', ['Cash flow tightens', 'Reduce avoidable costs or raise cash', 'Continue operating'], 'Survival can take priority over growth or maximum profit.'],
      ['Market share', ['Attract more buyers relative to rivals', 'Sales volume may rise', 'Check the cost of gaining share'], 'Growing market share may reduce profit in the short run.']
    ]],
    [2912, 'Competition changes a firm’s options', 'Market event', [
      ['New firms enter', ['More sellers compete', 'Buyers can switch more easily', 'Existing firms face pressure on price or quality'], 'Low entry barriers tend to make a market more competitive.'],
      ['A firm improves its product', ['Product becomes more attractive', 'Some consumers switch to it', 'Rivals may respond'], 'Firms compete through quality, service and innovation as well as price.']
    ]],
    [2913, 'Test a market with one dominant seller', 'Market conditions', [
      ['Entry barriers remain high', ['Few alternatives for customers', 'Dominant firm has market power', 'Price may be higher or choice lower'], 'The strength of market power also depends on substitutes and regulation.'],
      ['Large-scale production is cheaper', ['Large firm spreads fixed costs', 'Average cost may fall', 'Check whether savings reach consumers'], 'Economies of scale can benefit consumers if lower costs are passed on.']
    ]],
    [2914, 'Read the macroeconomic indicators', 'Objective', [
      ['Economic growth', ['Real GDP increases', 'Output is higher', 'Check GDP per head for living standards'], 'Real GDP adjusts for changes in the price level.'],
      ['Low unemployment', ['More people who want work find jobs', 'Unemployment rate falls', 'Check labour-force participation'], 'The unemployment rate uses the labour force as the denominator.'],
      ['Stable prices', ['General price level changes slowly', 'Purchasing power is easier to predict', 'Inflation remains low'], 'Price stability usually refers to low and stable inflation.'],
      ['Current-account stability', ['Compare external receipts and payments', 'Track the current-account balance', 'Assess sustainability'], 'A current-account deficit is not always a problem.']
    ]],
    [2915, 'Trace trade-offs between macro aims', 'Scenario', [
      ['Demand increases near full capacity', ['Higher spending', 'Output and jobs may rise', 'Inflation pressure also rises'], 'Growth and low unemployment can conflict with price stability.'],
      ['Interest rates rise to curb inflation', ['Borrowing becomes more expensive', 'Spending may fall', 'Output and jobs can weaken'], 'Lower inflation can come with slower growth in the short run.'],
      ['Productivity improves', ['More output from the same inputs', 'Unit costs may fall', 'Growth and price stability can improve together'], 'The same aims can be complementary when productive capacity expands.']
    ]],
    [2918, 'Follow a fiscal policy change', 'Policy', [
      ['Government spending increases', ['Government orders more goods or services', 'Total spending rises', 'Output and employment may rise'], 'The response depends on spare capacity and how quickly firms can respond.'],
      ['Income tax increases', ['Disposable income falls', 'Household spending may fall', 'Inflation pressure may ease'], 'Government receipts and the final budget balance also depend on the economy’s response.']
    ]],
    [2919, 'Follow a monetary policy change', 'Policy rate', [
      ['Increase', ['Borrowing becomes more expensive', 'Consumption and investment may fall', 'Demand-pull inflation may ease'], 'Spending and employment can weaken while inflation pressure eases.'],
      ['Decrease', ['Borrowing becomes cheaper', 'Consumption and investment may rise', 'Output and employment may rise'], 'The effect depends on confidence, spare capacity and whether banks pass on the change.']
    ]],
    [2920, 'How supply-side policies affect capacity', 'Measure', [
      ['Training', ['Workers learn new skills', 'Productivity can rise', 'Firms can produce more'], 'Training normally takes time to affect output.'],
      ['Infrastructure', ['Transport links improve', 'Distribution takes less time', 'Production costs can fall'], 'Projects may be expensive and take years to finish.'],
      ['Lower entry barriers', ['More firms can enter', 'Competition strengthens', 'Firms have incentives to improve efficiency'], 'Effects depend on whether firms enter and on how they respond.']
    ]],
    [2921, 'Connect supply-side changes to macroeconomic aims', 'Change', [
      ['Productivity improves', ['Higher output per input', 'Unit costs can fall', 'Growth with less inflation pressure'], 'Productivity growth can make domestic firms more competitive.'],
      ['Skills better match vacancies', ['Firms fill vacancies', 'Structural unemployment falls', 'Capacity can increase'], 'The policy depends on whether training matches employers’ needs.']
    ]],
    [2923, 'Two sources of economic growth', 'Source', [
      ['Higher spending with idle resources', ['Sales rise', 'Firms use idle capacity', 'Real GDP increases'], 'Growth can use resources that were previously unemployed.'],
      ['Better technology', ['Workers produce more per hour', 'Productive capacity rises', 'Real GDP can grow sustainably'], 'Technology can also displace particular occupations.']
    ]],
    [2925, 'Match growth policy to the bottleneck', 'Constraint', [
      ['Weak spending with idle capacity', ['Identify unused resources', 'Raise spending through demand-side policy', 'Firms can use idle resources'], 'Demand management is more likely to raise real output when capacity is available.'],
      ['Skills shortage or bottleneck', ['Identify the capacity constraint', 'Improve skills or infrastructure', 'Potential output rises over time'], 'Supply-side policies work with a time lag.']
    ]],
    [2927, 'Classify unemployment', 'Example', [
      ['Between jobs', ['Worker leaves one job', 'Searches briefly for another', 'Frictional unemployment'], 'Short periods of job search can happen even in a strong economy.'],
      ['Skills no longer match jobs', ['Industry declines', 'Workers’ skills do not fit vacancies', 'Structural unemployment'], 'New skills or relocation may be needed.'],
      ['Recession', ['Total spending falls', 'Firms cut output and jobs', 'Cyclical unemployment'], 'Unemployment linked to weak demand can rise in a downturn.']
    ]],
    [2928, 'Match an unemployment policy to its cause', 'Cause', [
      ['Weak demand', ['Demand-side stimulus', 'Firms get more orders', 'Cyclical unemployment may fall'], 'Stimulus may be less effective at addressing a skills mismatch.'],
      ['Skills mismatch', ['Training and education', 'Job seekers gain relevant skills', 'Structural unemployment may fall'], 'The training must match available jobs.'],
      ['Slow job search', ['Better information on vacancies', 'Workers and firms match faster', 'Frictional unemployment may fall'], 'The measure addresses information gaps.']
    ]],
    [2930, 'Explain the source of inflation', 'Shock', [
      ['Demand rises faster than output', ['Total spending rises', 'Firms cannot raise output fast enough', 'Demand-pull inflation'], 'Demand-pull inflation is stronger when spare capacity is limited.'],
      ['Production costs rise', ['Fuel or wage costs rise', 'Firms pass on some of the costs', 'Cost-push inflation'], 'Prices can rise while real output weakens.'],
      ['Prices rise faster than wages', ['Prices grow faster than pay', 'Real wages fall', 'Households can afford fewer goods'], 'It is the comparison of income and price changes that matters.']
    ]],
    [2931, 'Match an inflation policy to the cause', 'Source of inflation', [
      ['Excess demand', ['Raise interest rates or tighten fiscal policy', 'Spending may slow', 'Demand pressure may ease'], 'Lower inflation can come at the cost of weaker output or employment.'],
      ['Weak productivity or capacity bottlenecks', ['Improve skills or infrastructure', 'Capacity can rise and unit costs can fall', 'Cost pressure may ease'], 'Supply improvements take time.'],
      ['Temporary rise in imported fuel costs', ['Imported inputs cost more', 'Domestic demand restraint may slow spending', 'The foreign cost shock can persist'], 'Consider the source and likely duration of the shock when weighing the policy.']
    ]],
    [2934, 'Trace a cause of poverty', 'Starting point', [
      ['Low pay and rising prices', ['Household income grows slowly', 'Essentials cost more', 'Real purchasing power falls'], 'Being in work does not necessarily prevent poverty.'],
      ['Limited access to education', ['Fewer qualifications or skills', 'Choices of employment narrow', 'Low incomes may persist'], 'The causes of poverty can reinforce one another.'],
      ['Loss of work', ['Earned income falls', 'Savings or support cushion the loss', 'Poverty risk can rise'], 'The effect depends on household circumstances and support.']
    ]],
    [2935, 'Compare anti-poverty policies', 'Policy', [
      ['Targeted benefits', ['Eligible households receive more income', 'Basic goods become more affordable', 'Government finances the transfer'], 'Benefits can raise income quickly but depend on take-up and targeting.'],
      ['Education and training', ['Skills and qualifications improve', 'Employment opportunities can widen', 'Earnings may rise over time'], 'This is a longer-term approach.'],
      ['Improved access to healthcare', ['Health improves', 'People can work or study more reliably', 'Earning opportunities may improve'], 'Service availability and affordability matter.']
    ]],
    [2938, 'Trace a barrier to economic development', 'Barrier', [
      ['Weak infrastructure', ['Transport and power are unreliable', 'Costs rise and investment is discouraged', 'Productivity and incomes grow more slowly'], 'Infrastructure investment may help but needs funding and time.'],
      ['Low school attendance', ['Fewer skills are developed', 'Productivity and job choices are limited', 'Incomes may remain low'], 'Education is one of several interacting causes of development differences.'],
      ['Dependence on a few exports', ['Export demand or prices fall', 'Foreign earnings and incomes can fall', 'Public investment may be harder to fund'], 'Diversification can reduce reliance on one source of earnings.']
    ]],
    [2939, 'Country specialisation changes trade', 'Scenario', [
      ['Specialise and trade', ['Concentrate output in activities with a cost advantage', 'Export part of the specialised output', 'Import products from other countries'], 'Specialisation can increase total output and consumption possibilities.'],
      ['Demand shifts away from the export', ['Export sales fall', 'Foreign earnings decline', 'Jobs in the export industry may be lost'], 'Specialisation can increase exposure to changes in world markets.']
    ]],
    [2941, 'Follow a global supply chain', 'Event', [
      ['Trade and transport become cheaper', ['Firms buy inputs across borders', 'Production and markets become more connected', 'Consumers can gain more choice'], 'Lower transport or trade costs can increase global interdependence.'],
      ['An overseas factory closes', ['An input becomes scarce', 'Downstream firms face delays or higher costs', 'Effects spread across countries'], 'Interconnected production can transmit disruptions.']
    ]],
    [2942, 'Evaluate a new multinational plant', 'Outcome', [
      ['Employment and technology', ['Multinational invests in host country', 'New jobs and technology arrive', 'Local suppliers can gain orders'], 'The benefits depend on how much activity stays in the host country.'],
      ['Profit remittances and competition', ['Multinational gains sales', 'Some profits are sent overseas', 'Local firms may lose customers'], 'Foreign investment can create opportunities and costs at the same time.']
    ]],
    [2943, 'Why restrict trade?', 'Rationale', [
      ['Protect an infant industry', ['Restrict competing imports', 'Give a new industry time to develop', 'Review whether it becomes competitive'], 'Consumers may face higher prices while protection operates.'],
      ['Respond to dumping', ['Imports are sold unusually cheaply', 'Domestic producers lose sales', 'Targeted protection may be considered'], 'Evidence and the costs of protection matter.'],
      ['Protect domestic employment', ['Import competition reduces demand for local output', 'Some jobs are at risk', 'Restricting imports can protect them temporarily'], 'Retaliation and higher input costs can cost jobs elsewhere.']
    ]],
    [2947, 'Trace an exchange-rate change', 'Change', [
      ['Depreciation', ['Domestic currency buys less foreign currency', 'Imports cost more in domestic currency', 'Exports tend to become cheaper to overseas buyers'], 'Whether the current account improves depends on quantity responses and time lags.'],
      ['Appreciation', ['Domestic currency buys more foreign currency', 'Imports become cheaper', 'Exports tend to become more expensive overseas'], 'Cheaper imports can reduce inflation but export competitiveness can weaken.']
    ]],
    [2950, 'Assess policies for a current-account deficit', 'Policy', [
      ['Improve productivity', ['Domestic firms’ costs may fall', 'Exports can become more competitive', 'Net trade may improve'], 'Productivity measures can take time to work.'],
      ['Reduce domestic spending', ['Households and firms spend less', 'Import demand may fall', 'Output and jobs can weaken'], 'Import reduction may come with a cost to growth.'],
      ['Allow the currency to depreciate', ['Exports become cheaper overseas and imports cost more', 'Quantities can respond over time', 'Net trade may improve'], 'A deficit may persist if demand responds weakly or import prices rise sharply.']
    ]]
  ];
  for (const [id, title, selector, cases] of modelCases) scenarios(id, title, selector, cases);

  define(2886, 'Private, external and social values', 'Change an external cost or benefit and see how the social total changes.',
    [choice('type', 'External effect', ['Cost', 'Benefit']), range('external', 'Value to third parties', 0, 100, 25, 5, '$')],
    ({ type, external }) => {
      const name = type ? 'benefit' : 'cost';
      return result(bars([['Private ' + name, 60], ['External ' + name, external], ['Social ' + name, 60 + external]], '$'),
        [['Social ' + name, '$60 + ' + money(external) + ' = ' + money(60 + external)]],
        'The social value includes the private value and the effect on third parties.');
    });

  define(2894, 'Split income between spending and saving', 'Set spending above income to see the funding gap.',
    [range('income', 'Monthly disposable income', 500, 3000, 1800, 50, '$'), range('spend', 'Monthly spending', 0, 3500, 1400, 50, '$')],
    ({ income, spend }) => result(bars([['Income', income], ['Spending', spend], ['Income left over', income - spend]], '$'),
      [[spend > income ? 'Funding gap' : 'Available to save', money(Math.abs(income - spend))]],
      spend > income ? 'The gap must be covered by drawing down savings or by borrowing if credit is available.' :
        'Income left after spending can be saved.'));

  define(2895, 'Compare two job offers', 'Change Job B’s hourly pay and commute, then compare income after travel costs.',
    [range('pay', 'Job B hourly pay', 8, 25, 18, 1, '$'), range('travel', 'Job B weekly travel cost', 0, 140, 90, 5, '$')],
    ({ pay, travel }) => {
      const a = 15 * 35 - 25, b = pay * 35 - travel;
      return result(bars([['Job A: pay after travel', a], ['Job B: pay after travel', b]], '$'),
        [['Job A (35 hours)', money(a)], ['Job B (35 hours)', money(b)]],
        'This comparison covers pay and travel costs. Working hours, job security and job satisfaction can also affect the choice.');
    });

  define(2901, 'When specialisation is faster', 'Change the time saved through practice and the time lost in handovers.',
    [range('saving', 'Time saved through practice', 0, 20, 10, 1, 'min'), range('handoff', 'Time lost in handovers', 0, 15, 3, 1, 'min')],
    ({ saving, handoff }) => result(bars([['Without specialisation', 30], ['With specialisation', 30 - saving + handoff]], 'min'),
      [['Change in time', format(handoff - saving) + ' min']],
      'Specialisation saves time in this example only if practice saves more time than coordination and handovers cost.'));

  define(2905, 'Find economies and diseconomies of scale', 'Move along an illustrative long-run average cost curve as output changes.',
    [range('output', 'Output', 10, 150, 40, 5)], ({ output }) => {
      const cost = q => 8 + (q - 75) ** 2 / 255;
      return result({ type: 'graph', x: 'Output', y: 'Average cost ($)', maxX: 160, maxY: 36,
        lines: [series('Long-run average cost', Array.from({ length: 31 }, (_, i) => [i * 5, cost(i * 5)]), 0)],
        points: [guide(output, cost(output), 'A')] },
        [['Cost per unit', money(cost(output))]],
        output < 75 ? 'On this part of the curve, higher output is associated with lower average cost (economies of scale).' :
          output > 75 ? 'On this part of the curve, higher output is associated with higher average cost (diseconomies of scale).' :
            'At this point the illustrative average cost is lowest.');
    });

  define(2907, 'Compare labour- and capital-intensive methods', 'Compare the cost of producing the same batch when wages or machine costs change.',
    [range('wage', 'Wage per hour', 5, 50, 15, 1, '$'), range('machine', 'Machine cost per hour', 5, 80, 30, 1, '$')],
    ({ wage, machine }) => {
      const labour = 12 * wage + machine, capital = 3 * wage + 5 * machine;
      return result(bars([['Labour-intensive: 12 labour hours, 1 machine hour', labour],
        ['Capital-intensive: 3 labour hours, 5 machine hours', capital]], '$'),
        [['Labour-intensive', money(labour)], ['Capital-intensive', money(capital)]],
        labour === capital ? 'The costs are equal for this batch.' :
          (labour < capital ? 'The labour-intensive' : 'The capital-intensive') + ' method costs less for these input prices.');
    });

  define(2908, 'Separate production from productivity', 'Change employment or output and see the output per worker.',
    [range('output', 'Units produced per week', 200, 2400, 1200, 100), range('workers', 'Workers', 5, 40, 20)],
    ({ output, workers }) => result(bars([['Reference output per worker', 50], ['Current output per worker', output / workers]], 'units'),
      [['Labour productivity', format(output) + ' ÷ ' + workers + ' = ' + format(output / workers) + ' units per worker']],
      'Production is total output. Labour productivity is output per worker in this example.'));

  function firmCosts(id, mode) {
    const revenue = mode === 'revenue';
    const size = mode === 'scale';
    define(id, revenue ? 'Compare total and average revenue' : size ? 'Compare unit costs at two scales' : 'Trace fixed, variable and total cost',
      revenue ? 'Change price and sales under a constant price per unit.' : 'Change output or costs and see the effect on totals and averages.',
      [range('output', revenue ? 'Units sold' : 'Units produced', size ? 5 : 0, 200, size ? 100 : 80, 5),
        range('unit', revenue ? 'Selling price per unit' : 'Variable cost per unit', 1, 30, revenue ? 15 : 6, 1, '$'),
        ...(revenue ? [] : [range('fixed', 'Fixed cost', 0, 1000, 300, 25, '$')])], ({ output, unit, fixed }) => {
        if (revenue) return result(bars([['Half the current sales', output * unit / 2], ['Current total revenue', output * unit]], '$'),
          [['Total revenue', money(output * unit)], ['Average revenue', output ? money(unit) : 'Undefined at zero sales']],
          'Total revenue is price × quantity. Average revenue is revenue per unit, equal to the selling price in this example.');
        if (size) return result(bars([['Average cost at 50 units', fixed / 50 + unit], ['Average cost at current output', output ? fixed / output + unit : 0]], '$'),
          [['Average cost at 50', money(fixed / 50 + unit)], ['Current average cost', output ? money(fixed / output + unit) : 'Undefined at zero output']],
          'Spreading the same fixed cost over more units can lower average cost, if other costs per unit stay the same.');
        return result(bars([['Fixed cost', fixed], ['Variable cost', output * unit], ['Total cost', fixed + output * unit]], '$'),
          [['Total cost', money(fixed + output * unit)], ['Average total cost', output ? money(fixed / output + unit) : 'Undefined at zero output']],
          'Fixed cost stays the same as output changes. Variable cost rises with output in this example.');
      });
  }
  firmCosts(2903, 'scale');
  firmCosts(2909, 'cost');
  firmCosts(2910, 'revenue');

  function balance(id, government) {
    const title = government ? 'Balance a government budget' : 'Balance the current account';
    const controls = government ? [
      range('inflow', 'Government revenue', 0, 200, 120, 5),
      range('outflow', 'Government spending', 0, 200, 145, 5)
    ] : [
      range('inflow', 'Exports of goods and services', 0, 200, 85, 5),
      range('outflow', 'Imports of goods and services', 0, 200, 110, 5),
      range('income', 'Net primary income', -50, 50, 5, 5),
      range('transfers', 'Net secondary income', -50, 50, -5, 5)
    ];
    define(id, title, 'Change the flows and see which way the balance moves. Values are in billions.', controls,
      ({ inflow, outflow, income = 0, transfers = 0 }) => {
        const net = inflow - outflow + income + transfers;
        const items = government ? [['Revenue', inflow], ['Spending', outflow]] :
          [['Net trade in goods and services', inflow - outflow], ['Net primary income', income], ['Net secondary income', transfers]];
        return result(bars([...items, ['Balance', net]], 'bn'), [['Balance', (net ? (net > 0 ? 'Surplus: ' : 'Deficit: ') + format(Math.abs(net)) : 'Balanced') + ' bn']],
          government ? 'The budget balance is revenue minus spending over a period. Public debt is the amount owed at a point in time.' :
            'The current account combines net trade, net primary income and net secondary income.');
      });
  }
  balance(2916, true);
  balance([2948, 2949], false);

  define(2917, 'Compare income tax systems', 'Change income and compare average tax rates under three illustrative schedules.',
    [choice('scheme', 'Tax schedule', ['Progressive', 'Proportional', 'Regressive example']),
      range('income', 'Taxable income', 1000, 8000, 4000, 500, '$')],
    ({ scheme, income }) => {
      const tax = [n => Math.max(0, n - 1000) * .2, n => n * .15, n => Math.max(0, n * .08 + 100)][scheme];
      return result(bars([['Tax rate at $1,000', tax(1000) / 10], ['Tax rate at selected income', tax(income) / income * 100]], '%'),
        [['Tax paid', money(tax(income))], ['Average tax rate', format(tax(income) / income * 100) + '%']],
        'Compare the percentage of income paid in tax. A regressive tax can take a smaller percentage as income rises even if cash payments rise.');
    });

  define([2922, 2924], 'Read real GDP growth and contraction', 'Compare each year with the previous year. The series is already adjusted for inflation.',
    [range('year2', 'Year 2 real GDP', 70, 130, 95, 1), range('year3', 'Year 3 real GDP', 70, 130, 92, 1)],
    ({ year2, year3 }) => result(bars([['Year 1', 100], ['Year 2', year2], ['Year 3', year3]], 'bn'),
      [['Year 2 growth', format(change(100, year2)) + '%'], ['Year 3 growth', format(change(year2, year3)) + '%']],
      year3 < year2 && year2 < 100 ? 'Real GDP fell in both periods. The chart shows a sustained contraction over these periods.' :
        'Real GDP growth is the percentage change in output measured at constant prices.'));

  define(2926, 'Calculate the unemployment rate', 'Change the numbers employed, unemployed and outside the labour force.',
    [range('working', 'Employed', 100, 1000, 820, 10), range('seeking', 'Unemployed and seeking work', 0, 300, 80, 10),
      range('inactive', 'Outside the labour force', 0, 400, 100, 10)],
    ({ working, seeking, inactive }) => result(bars([['Employed', working], ['Unemployed', seeking], ['Outside the labour force', inactive]], 'people'),
      [['Labour force', format(working + seeking)], ['Unemployment rate', format(seeking / (working + seeking) * 100) + '%']],
      'Only employed people and unemployed job seekers count in the denominator.'));

  define(2929, 'Build a consumer price index', 'Change the prices of two groups and the base-year share spent on food.',
    [range('food', 'Food price index', 75, 155, 130), range('other', 'Other goods price index', 75, 155, 110),
      range('weight', 'Food weight', 0, 100, 45, 5, '%')],
    ({ food, other, weight }) => {
      const cpi = (food * weight + other * (100 - weight)) / 100;
      return result(bars([['Base-year CPI', 100], ['Food price index', food], ['Other goods price index', other], ['Weighted CPI', cpi]], 'index'),
        [['Current CPI', format(cpi)], ['Inflation since base year', format(cpi - 100) + '%']],
        'Combine the categories using their base-year spending weights. A category with a higher weight has a greater effect on the CPI.');
    });

  define([2932, 2933], 'Compare real GDP per person', 'Hold country A fixed and change country B’s real output and population.',
    [range('output', 'Country B real GDP (billions)', 20, 200, 100, 5),
      range('population', 'Country B population (millions)', 1, 20, 10)],
    ({ output, population }) => result(bars([['Country A: $60bn / 5m', 12000], ['Country B: real GDP per person', output / population * 1000]], '$'),
      [['Country A', '$12,000 per person'], ['Country B', money(output / population * 1000) + ' per person']],
      'Output per person is an average. Income distribution, health and education can differ even when averages are similar. The example assumes real GDP values are on a comparable basis.'));

  define(2936, 'Separate natural change from migration', 'Change the flows per thousand people over one year.',
    [range('birth', 'Births', 0, 45, 18), range('death', 'Deaths', 0, 30, 9), range('migration', 'Net migration', -25, 25, 3)],
    ({ birth, death, migration }) => result(bars([['Natural change', birth - death], ['Net migration', migration],
      ['Total population change', birth - death + migration]], 'per 1,000'),
      [['Total change', format(birth - death + migration) + ' per 1,000']],
      'Natural change is births minus deaths. Net migration is added to get overall population change.'));

  define(2937, 'Explore an ageing population', 'Keep the population at 100 and compare the size of its working-age and dependent age groups.',
    [range('older', 'People above working age', 0, 50, 18), range('young', 'People below working age', 0, 40, 24)],
    ({ older, young }) => result(bars([['Below working age', young], ['Working age', 100 - older - young], ['Above working age', older]], 'people'),
      [['Age dependency ratio', format((older + young) / (100 - older - young) * 100) + ' per 100 working-age people']],
      'This ratio is based on age groups. Some working-age people are out of work, and some older people still work.'));

  define([2940, 2944], 'Free trade, tariffs and import quotas', 'Change the trade barrier. Use the horizontal line to compare domestic output and consumption.',
    [choice('policy', 'Policy', ['Free trade', 'Tariff', 'Quota']), { ...range('tariff', 'Tariff per unit', 0, 15, 8, 1, '$'), show: ({ policy }) => policy === 1 },
      { ...range('quota', 'Maximum imports', 0, 60, 25, 5), show: ({ policy }) => policy === 2 }], ({ policy, tariff, quota }) => {
      const domestic = 25;
      const world = 10;
      const price = policy === 0 ? world : policy === 1 ? Math.min(domestic, world + tariff) :
        Math.max(world, (100 - quota) / 4);
      const demand = 100 - 2 * price, supply = 2 * price;
      return result({ type: 'graph', x: 'Quantity', y: 'Price ($)', maxX: 110, maxY: 55,
        lines: [series('Domestic demand', [[0, 50], [100, 0]], 0),
          series('Domestic supply', [[0, 0], [110, 55]], 1), series('Domestic price', [[0, price], [105, price]], 2, true)],
        points: [guide(supply, price, 'Qs', 1), guide(demand, price, 'Qd', 0)] },
        [['Domestic price', money(price)], ['Domestic output', format(supply)], ['Imports', format(demand - supply)]],
        policy === 2 ? 'A binding quota limits the gap between domestic demand and supply and can raise the price.' :
          'With free trade the domestic price equals the world price in this example. A tariff can raise that price and reduce imports.');
    });

  define(2945, 'Convert between two currencies', 'Set the quoted rate and choose which currency you are converting.',
    [choice('direction', 'Convert', ['Home to foreign', 'Foreign to home']),
      range('rate', 'Foreign units per 1 home unit', .5, 5, 2, .25),
      range('amount', 'Amount to convert', 5, 500, 100, 5)], ({ direction, amount, rate }) => {
        const total = direction ? amount / rate : amount * rate;
        const start = direction ? 'foreign' : 'home', end = direction ? 'home' : 'foreign';
        return result(steps([format(amount) + ' ' + start + ' units',
          (direction ? 'Divide by ' : 'Multiply by ') + format(rate), format(total) + ' ' + end + ' units']),
          [['Converted amount', format(total) + ' ' + end + ' units']],
          'The quotation states how many foreign units one home unit buys. Reverse the operation when converting the other way.');
      });

  return { get: id => models.get(id) };
})();

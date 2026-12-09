/* Original EcBiz questions. Stable IDs and seeded order keep saved attempts reproducible. */
const EconPaper1 = (() => {
  const chapters = [
    ['The basic economic problem', 'The nature of the basic economic problem', 'Factors of production', 'Opportunity cost', 'Production possibility curve (PPC) diagrams'],
    ['The allocation of resources', 'The role of markets in allocating resources', 'Demand', 'Supply', 'Price determination', 'Price changes', 'Price elasticity of demand (PED)', 'Price elasticity of supply (PES)', 'Market economic system', 'Market failure', 'Mixed economic system'],
    ['Microeconomic decision-makers', 'Money and banking', 'Households', 'Workers', 'Firms', 'Firms and production', 'Firms’ costs, revenue and objectives', 'Types of markets'],
    ['Government and the macroeconomy', 'Government macroeconomic intervention', 'Fiscal policy', 'Monetary policy', 'Supply-side policy', 'Economic growth', 'Employment and unemployment', 'Inflation'],
    ['Economic development', 'Living standards', 'Poverty', 'Population', 'Differences in economic development between countries'],
    ['International trade and globalisation', 'Specialisation and free trade', 'Globalisation and trade restrictions', 'Foreign exchange rates', 'Current account of the balance of payments']
  ];
  const letters = 'ABCD';
  const families = [];
  const choice = (q, options, why, stimulus = {}) => ({ q, options, why, ...stimulus });
  const table = (headers, rows) => ({ headers, rows });
  const paired = (q, headers, correct, why, stimulus = {}) => {
    const options = [correct, [correct[0], correct[3]], [correct[2], correct[1]], correct.slice(2)].map(row => row.slice(0, 2));
    return choice(q, options.map(row => row.join(' · ')), why, { ...stimulus, columns: headers, rows: options });
  };
  const yesNo = (q, headers, first, second, why, stimulus) => {
    const yes = 'Yes', no = 'No';
    return paired(q, headers, [first ? yes : no, second ? yes : no, first ? no : yes, second ? no : yes], why, stimulus);
  };
  const numeric = (q, values, why, stimulus, unit = '') => {
    const options = values.map(n => (Number.isInteger(n) ? n : Math.round(n * 100) / 100).toLocaleString('en-GB') + unit);
    return choice(q, options, why, stimulus);
  };
  function random(seed) {
    return () => {
      seed ^= seed << 13;
      seed ^= seed >>> 17;
      seed ^= seed << 5;
      return (seed >>> 0) / 4294967296;
    };
  }
  function shuffle(items, next) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(next() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  function family(outcome, build) {
    families.push({ outcome, build, id: families.length + 1 });
  }
  // Four parallel categories. Each entry specifies several materially different examples.
  function classify(outcomes, context, question, labels, entries) {
    const examples = entries.map(entry => entry.split(';'));
    family(outcomes, (i, next) => {
      const answer = i % 4;
      const cycle = Math.floor(i / 4);
      const example = list => list[Math.floor(next() * list.length)];
      if (cycle % 3 === 0) {
        const item = example(examples[answer]);
        return choice((context ? context + ' ' : '') + question + ' ' + item + '?', [labels[answer], ...labels.filter((_, k) => k !== answer)],
          '“' + item + '” is an example of ' + labels[answer].toLowerCase() + '.');
      }
      const options = examples.map(example);
      if (cycle % 3 === 1) return choice('Which example shows ' + labels[answer].toLowerCase() + '?',
        [options[answer], ...options.filter((_, k) => k !== answer)], '“' + options[answer] + '” is the example of ' + labels[answer].toLowerCase() + '.');
      const wrong = shuffle([0, 1, 2, 3].filter(k => k !== answer), next);
      const rows = [[options[answer], labels[answer]], ...wrong.map((k, n) => [options[k], labels[wrong[(n+1)%3]]])];
      const why = '“' + options[answer] + '” matches ' + labels[answer].toLowerCase() + '.';
      return choice('Which row correctly matches an example to its economic term?', rows.map(row => row.join(' · ')), why,
        { columns: ['Example', 'Economic term'], rows });
    });
  }
  // Groups of four independent original items. The first answer is the key.
  function authored(outcome, entries) {
    family(outcome, i => {
      const [q, correct, second, third, fourth, why] = entries[i % entries.length].split('|');
      return choice(q, [correct, second, third, fourth], why);
    });
  }
  const at = (list, i) => list[i % list.length];
  const number = (next, min, max) => min + Math.floor(next() * (max - min + 1));
  const markets = ['bicycles', 'rice', 'bus journeys', 'shirts', 'coffee', 'books', 'tomatoes', 'batteries', 'oranges', 'shoes', 'bread', 'meals', 'umbrellas', 'solar panels', 'soap', 'eggs', 'potatoes', 'desks', 'lamps', 'gloves'];
  const goods = [['School desks','Bicycles'], ['Electric buses','Laptops'], ['Medical equipment','Furniture'], ['Farm machinery','Food'], ['Wind turbines','Clothing'], ['Fishing boats','Bags'], ['Tractors','Shoes'], ['Machine tools','Books']];
  const countries = ['Lira','Doran','Ivena','Naro','Vela','Seda','Tarin','Amara','Orin','Jora','Riva','Loma','Sora','Anin','Kora','Reno'];
  const graph = (x, y, lines, points = [], rest = {}) => ({ x, y, lines, points, ...rest });
  const line = (label, points, kind = 'trend') => ({ label, points, kind });
  const point = (label, x, y) => ({ label, point: [x, y] });
  const ppf = (label, a, b) => line(label, [[0,b],[a*.25,b*.94],[a*.5,b*.8],[a*.75,b*.58],[a*.9,b*.34],[a,0]], 'capacity');
  const upward = (label, e, p, w = 8) => line(label, [[e-w,p-w],[e+w,p+w]], 'supply');
  const downward = (label, e, p, w = 8) => line(label, [[e-w,p+w],[e+w,p-w]], 'demand');

  /* content */
classify('1.1.1', '', 'Whose decision is described by', ['Consumer decision','Worker decision','Firm decision','Government decision'], [
    'a parent choosing a cheaper lunch to afford the bus fare;a shopper comparing shoes within a fixed budget;a tenant cutting subscriptions to pay rent;a family buying fruit instead of biscuits;a student choosing a second-hand bicycle;a customer postponing a holiday to replace a fridge',
    'a nurse choosing whether to work overtime;a carpenter deciding whether to leave work to study;a teacher deciding whether to accept a job farther away;a driver exchanging a paid shift for leisure;a cleaner comparing two jobs with different hours;a technician deciding whether to retrain',
    'a bakery assigning its only oven to one product;a factory choosing how to use its warehouse;a retailer choosing the number of staff on duty;a hotel comparing two investment opportunities;a grower deciding what to plant on a rented field;a café replacing a faulty oven instead of buying tables',
    'a ministry choosing between building two schools;a city reserving tax funds for flood protection;a council reallocating staff to road repairs;a town authority setting its public housing budget;a state choosing between railway and hospital spending;a county council deciding where to build a library']);
  classify('1.1.2', '', 'Which allocation decision is illustrated by', ['What to produce','How to produce','Who to produce for','Where to sell'], [
    'choosing the mix of washing machines and dryers;deciding whether to manufacture tents or sleeping bags;increasing production of school uniforms instead of coats;adding a second type of solar panel to a product range;switching a field from onions to wheat;making fewer shoes and more boots',
    'switching from hand assembly to automated assembly;using fuel-efficient ships instead of older ships;replacing paid pickers with harvesting machines;making cloth with electric looms rather than hand looms;choosing between moulding and cutting components;using drip irrigation rather than flood irrigation',
    'reserving council flats for lower-income families;designing cheap meals for low-income commuters;prioritising elderly patients for a limited supply of appointments;allocating grant-funded places to unemployed adults;selling an adapted bicycle to riders with impaired mobility;targeting winter fuel vouchers at pensioners',
    'choosing a street market instead of an online marketplace;moving a sales outlet to the town centre;offering the same product at a different shopping centre;moving a stall to the railway station;selling from a branch near the port;choosing an online store instead of a local shop']);
  family('1.1.3', i => {
    const free = ['sunlight falling on an empty field','air available to breathe in an open park','wind blowing over the open ocean','rain falling directly onto an uncultivated hillside','seawater available to a swimmer at an open beach','snow falling on an empty mountain slope','daylight entering an open courtyard','breeze entering an open window'][i % 8];
    const items = [free, at(['a jacket bought in a shop','a rented wheelchair','a purchased air filter','a packet of seeds'], i), at(['a place at a publicly funded school','a free ticket to a full concert','a donated meal prepared by paid cooks','a tax-funded vaccination'], Math.floor(i/2)), at(['bottled spring water','electricity generated from wind','water pumped to a farm','air delivered in a diving cylinder'],Math.floor(i/4))];
    if (i % 2) return choice('Which has no opportunity cost in the circumstances described?', items, 'The natural resource is freely available in these circumstances without diverting scarce resources.');
    return yesNo('Which row identifies the economic goods?', [items[2], free], true, false, 'The first uses scarce resources even if the user pays no price. The second is freely available in the stated circumstances.');
  });
  classify('1.2.1', '', 'Which factor of production is represented by', ['Land','Labour','Capital','Enterprise'], [
    'fish in a natural lake;iron ore in the ground;a plot of farmland;a natural forest;a river used for irrigation;an undeveloped mineral deposit;wind used by a turbine;a natural harbour',
    'a mechanic servicing a bus;a lifeguard on duty;a nurse treating a patient;a mason repairing a wall;a teacher giving a lesson;a driver making a delivery;a gardener pruning a hedge;a technician adjusting a machine',
    'a warehouse crane;an irrigation pump;a commercial sewing machine;a refrigerated lorry;a drilling rig;a bakery oven;a milking machine;a bottling line',
    'a founder risking their savings on a shop;an owner choosing a new line of business;a proprietor organising a new factory;an investor bearing the risk of a café opening;a business owner deciding whether to launch a product;an owner combining inputs to establish a workshop;a founder hiring staff and organising finance;a grower risking funds to enter a new market']);
  family('1.2.1', i => {
    const labels = ['Land','Labour','Capital','Enterprise'];
    const rewards = ['Rent','Wages','Interest','Profit'];
    const a = i % 4, b = (a + 1 + Math.floor(i / 4) % 3) % 4;
    const alternatives = rewards.filter((_, k) => k !== a && k !== b);
    return paired('Which row gives the rewards to the two factors of production?', [labels[a], labels[b]],
      [rewards[a], rewards[b], alternatives[0], alternatives[1]], labels[a] + ' earns ' + rewards[a].toLowerCase() + ' and ' + labels[b].toLowerCase() + ' earns ' + rewards[b].toLowerCase() + '.');
  });
  family('1.2.2', i => {
    const variants = [
      ['adults qualify to enter the workforce','employees learn to operate modern equipment','Labour','training improves skills, while new entrants increase the workforce'],
      ['extra machines are installed','older machines are upgraded without replacement','Capital','upgrades improve equipment quality, while additional machines increase its quantity'],
      ['additional farmland is reclaimed','existing fields become more fertile','Land','improving soil raises land quality, while reclamation increases the land available'],
      ['more people start businesses','existing owners improve their organisation skills','Enterprise','better organisation raises entrepreneurial quality, while more owners increase its quantity']
    ];
    const [quantity, quality, factor, why] = at(variants, i);
    const key = Math.floor(i / 4) % 4;
    const a = key < 2 ? quantity : quality;
    const additions = ['several qualified workers immigrate','an additional production line is installed','previously unused fields are brought into cultivation','new founders start trading'];
    const improvements = ['workers’ existing skills improve','new components make existing machines more efficient','soil drainage improves on existing fields','owners develop better planning skills'];
    const b = (key % 2 ? improvements : additions)[i % 4];
    return yesNo('Which changes improve the quality of ' + factor.toLowerCase() + '?', [a[0].toUpperCase()+a.slice(1), b[0].toUpperCase()+b.slice(1)], key >= 2, key % 2 === 1, why[0].toUpperCase() + why.slice(1) + '.');
  });
  family('1.3.1', (i, next) => {
    const use = at([['a household','buy a bike','replace a sofa','take a day trip'],['a farm','grow beans','plant maize','raise goats'],['a school','buy computers','equip a laboratory','repair a court'],['a council','extend a park','resurface a road','repair a bridge'],['a shop','open late','offer deliveries','sell online'],['a worker','work overtime','give a paid lesson','take an extra shift']],i);
    const smallest = number(next, 25, 70) * 10, middle = smallest + number(next, 7, 17)*10, high = middle + number(next, 2, 6)*10;
    const amounts = [smallest, middle, high], skip = Math.floor(i/6) % 3;
    const values = shuffle(amounts, next);
    const chosen = values.indexOf(amounts[skip]);
    const nextBest = Math.max(...values.filter((_,j)=>j!==chosen));
    const implied = nextBest === high ? middle : high;
    return numeric(use[0][0].toUpperCase() + use[0].slice(1) + ' chooses to ' + use[chosen+1] + '. The table gives the net benefit from each option. What is the opportunity cost ($)?',
      [nextBest, implied, values.reduce((a,b)=>a+b)-values[chosen], values[chosen]], 'The most valuable alternative given up has a net benefit of $' + nextBest + '.',
      { data: table(['Option','Net benefit ($)'], values.map((v,j)=>[use[j+1],v])) });
  });
  family('1.3.2', (i,next) => {
    const prices = [15,20,32,40,50,60,75];
    const equipment = at(['a pump','a cooker','a printer','a bicycle','a tablet','a lamp','a drill','a heater'],i);
    const p = prices[Math.floor(next()*prices.length)], t = number(next,2,8), wage = number(next,8,14);
    return numeric('A worker spends ' + t + ' hours repairing ' + equipment + ' instead of working at $' + wage + ' an hour. Materials cost $' + p + '. How much income is forgone ($)?',
      [wage*t, p, p+wage*t, wage], 'Forgone income is ' + t + ' × $' + wage + ' = $' + (wage*t) + '.');
  });
  family('1.3.2', (i,next) => {
    const firm = at(['bakery','printer','sawmill','dairy','glassworks','ceramics factory','clothing factory','furniture maker'],i);
    const hours = number(next,3,25), r = number(next,6,18), s = r + number(next,2,8);
    return numeric('A ' + firm + ' gives ' + hours + ' machine hours to a new order. The two alternatives would earn $' + r + ' or $' + s + ' per machine hour. What is the opportunity cost ($)?',
      [hours*s, hours*r, hours*(r+s), s], 'The next best order would earn ' + hours + ' × $' + s + ' = $' + (hours*s) + '.');
  });
  family('1.4.1', (i,next) => {
    const [x,y] = at(goods,i);
    const a=number(next,8,16)*10, b=number(next,6,15)*10;
    const fig = graph(x + ' (units)',y + ' (units)',[ppf('',a,b)],[],{ticks:[[a,b]]});
    const isX = Math.floor(i/8) % 2;
    return numeric('An economy allocates all its resources to ' + (isX? x:y).toLowerCase() + '. What maximum output does its production possibility curve show?',
      [isX?a:b, (isX?a:b)/2, a+b, (isX?a:b)*2], 'At the relevant axis intercept the economy produces ' + (isX?a:b) + ' units of that good and zero units of the other.', { graph:fig });
  });
  family('1.4.2', (i,next) => {
    const [x,y]=at(goods,i), a=number(next,8,15)*8, b=number(next,7,14)*10;
    const marks = [[a*.25,b*.94],[a*.5,b*.48],[a*.75,b*.79],[a*.9,b*.34]];
    const labels = shuffle(['W','X','Y','Z'],next), inside = i%2===0, target = inside ? 1 : 2;
    return choice('Which point shows an output combination ' + (inside?'with resources underused':'that cannot be produced with current resources') + '?',
      [labels[target],...labels.filter((_,k)=>k!==target)], labels[target] + ' lies ' + (inside?'inside':'outside') + ' the production possibility curve.',
      { graph:graph(x,y,[ppf('',a,b)],marks.map(([x,y],j)=>point(labels[j],x,y))) });
  });
  family('1.4.3', (i,next) => {
    const [x,y]=at(goods,i), b=number(next,8,20)*10,a=number(next,4,15)*10;
    const x0=a*.3, x1=a*.6, y0=b*.9, y1=b*.7;
    const reverse=i%2===0, deltaX=x1-x0, deltaY=y0-y1;
    const from = reverse?'B':'A', to = reverse?'A':'B';
    return choice('Production moves from ' + from + ' to ' + to + '. What output is forgone?',
      [reverse?deltaX+' '+x.toLowerCase():deltaY+' '+y.toLowerCase(),reverse?x0+' '+x.toLowerCase():y1+' '+y.toLowerCase(),
        reverse?deltaY+' '+y.toLowerCase():deltaX+' '+x.toLowerCase(),reverse?y0+' '+y.toLowerCase():x1+' '+x.toLowerCase()],
      'Output of ' + (reverse?x:y).toLowerCase() + ' falls by ' + (reverse?deltaX:deltaY) + ' units.',
      {graph:graph(x + ' (units)',y + ' (units)',[line('',[[0,b],[x0,y0],[x1,y1],[a,0]],'capacity')],[point('A',x0,y0),point('B',x1,y1)],{ticks:[[x0,y0],[x1,y1]],guides:true})});
  });
  family('1.4.4', (i,next) => {
    const [x,y] = at(goods,i), a=number(next,8,20)*10, b=number(next,8,16)*10;
    const k=Math.floor(i/8)%4, fa=k===2?1:k===1?.75:1.25, fb=k===3?1:k===1?.75:1.25;
    const changes = ['More productive resources become available in both industries.','A natural disaster destroys productive resources used by both industries.','New technology raises productivity only in the ' + y.toLowerCase() + ' industry.','New technology raises productivity only in the ' + x.toLowerCase() + ' industry.'];
    return choice('The diagram shows a shift from PPC₁ to PPC₂. What could have caused the shift?', [changes[k], ...changes.filter((_,j)=>j!==k)],
      'The change in the intercepts shows which maximum outputs changed.', {graph:graph(x,y,[ppf('PPC₁',a,b),ppf('PPC₂',a*fa,b*fb)])});
  });
  family('1.4.2', (i,next) => {
    const [x,y]=at(goods,i), a=number(next,10,25)*10, b=number(next,11,25)*10;
    const rows=[[0,b],[a*.25,b*.9],[a*.5,b*.7],[a*.75,b*.4],[a,0]];
    const k=1+Math.floor(i/8)%3, [px,py]=rows[k];
    const less=i%2===0, candidates=[[px,py+(less?-1:1)*b*.1],[px,py],[px,py+(less?1:-1)*b*.1],less?[a,b*.1]:[0,b*.6]];
    return choice('The table shows efficient production combinations. Which combination is ' + (less?'attainable but inefficient':'beyond current capacity') + '?',
      candidates.map(([x,y])=>Math.round(x)+' and '+Math.round(y)), 'At this output of ' + x.toLowerCase() + ', the frontier allows ' + Math.round(py) + ' units of ' + y.toLowerCase() + '.',
      {data:table([x+' (units)',y+' (units)'],rows.map(row=>row.map(Math.round))),columns:[x+' (units)',y+' (units)'],rows:candidates.map(row=>row.map(Math.round))});
  });


classify('2.1.1', '', 'Which participant is described by', ['Buyer of labour','Seller of labour','Buyer of a product','Seller of a product'], [
    'an employer advertising paid vacancies;a hospital paying to recruit nurses;a grower hiring a picker;a theatre hiring a stage manager;a courier firm hiring a driver',
    'a tutor offering lessons in exchange for a wage;a welder applying for a job;a waiter looking for extra shifts;a technician accepting a paid contract;a gardener offering to work for a wage',
    'a family ordering groceries;a student paying for a calculator;a passenger purchasing a train ticket;a patient buying a thermometer;a shopper placing an order for shoes',
    'a café offering lunch for $8;a wholesaler offering boxes for sale;a farmer marketing strawberries;a bookshop supplying a novel to a customer;a manufacturer offering stock to a shop']);
  classify('2.4.1', '', 'Which function of the market price is shown by', ['Rationing goods','Signalling a shortage','Giving producers an incentive','Measuring inflation'], [
    'a price rise reducing the number of shoppers able to buy tickets;a higher market price limiting purchases to people able and willing to pay;a higher price allocating available hotel rooms between buyers',
    'producers reading an unexpected price rise as evidence of insufficient supply;farmers using high grain prices to detect a shortfall;local shops treating a price spike as information about unmet demand',
    'a higher expected selling price encouraging firm entry;higher wool prices encouraging farmers to keep more sheep;higher fares encouraging companies to run additional buses',
    'a statistics office tracking a basket of consumer prices;an economist comparing the CPI for successive years;a government publishing the national rate of price growth']);
  for (const demand of [true,false]) {
    const term = demand ? 'demand' : 'supply', topic = demand ? '2.2' : '2.3';
    family(topic+'.1', (i,next) => {
      const good=at(markets,i), p=number(next,3,22), a=number(next,11,38), b=number(next,4,9), c=number(next,3,11), d=demand?-2:2;
      const rows=[-1,0,1].map(k=>[p+k,a+d*k,b+2*d*k,c+d*k]);
      const k=i%3, [price,x,y,z]=rows[k];
      return numeric('The table gives the weekly quantities ' + (demand?'buyers are willing to purchase':'firms are willing to sell') + ' in the only three parts of the market for ' + good + '. What is the market quantity at $' + price + '?',
        [x+y+z,x+y,x+z,x], 'Add the three quantities at that price: ' + x + ' + ' + y + ' + ' + z + ' = ' + (x+y+z) + '.',
        {data:table(['Price ($)','North','Central','South'],rows)});
    });
    classify(topic+'.3', '', 'What happens to ' + term + ' in the market when there is', ['An extension','A contraction','A shift to the right','A shift to the left'], demand ? [
      'a reduction in the price of the good;a fall in a retailer’s own price;a lower posted fare for the journey being studied',
      'a rise in the price of the good;an increase in the posted price of meals in the market;a rise in the fare for the journey being studied',
      'a rise in the price of a substitute;a fall in the price of a complement;more buyers entering the market;a rise in the popularity of the good',
      'a lower price for a close substitute;a rise in the price of a complement;fewer people interested in the product;a fall in income for a normal good'
    ] : [
      'an increase in the selling price of the product;a rise in the market price firms receive;a higher price on the existing supply schedule',
      'a fall in the selling price of the product;a lower market price for its output;a reduction in the price sellers receive along the same curve',
      'a fall in firms’ electricity costs;a production subsidy being introduced;an increase in the number of sellers;an improvement in production technology',
      'a rise in the cost of raw materials;an indirect tax imposed on the product;some sellers leaving the market;the removal of a production subsidy'
    ]);
    family(topic+'.2',(i,next)=>{
      const good=at(markets,i), e=number(next,18,38), p=number(next,16,32), step=number(next,3,6), rise=i%2===0;
      const dy=demand?-step:step, a=[e-step,p-dy], b=[e+step,p+dy];
      const expand=demand?!rise:rise;
      const labels=['An extension along the '+term+' curve','A contraction along the '+term+' curve', 'A rightward shift of the '+term+' curve','A leftward shift of the '+term+' curve'];
      return choice('The price of ' + good + ' ' + (rise?'rises':'falls') + ' and the market moves from ' +
        ((demand&&rise)||(!demand&&!rise)?'B to A':'A to B') + '. What does this movement show?', [labels[expand?0:1],labels[expand?1:0],...labels.slice(2)],
        'Only the product’s own price changes, so quantity changes along the existing curve.',
        {graph:graph('Quantity','Price ($)',[line(demand?'D':'S',[[e-8,p+(demand?8:-8)],[e+8,p+(demand?-8:8)]],term)],[point('A',...a),point('B',...b)],{ticks:[a,b],guides:true})});
    });
  }
  family('2.4.2',(i,next)=>{
    const p=number(next,8,30), q=number(next,22,65), a=number(next,2,6), b=number(next,2,6);
    const rows=[-2,-1,0,1,2].map(k=>[p+k,q-k*a,q+k*b]);
    const what = Math.floor(i/markets.length)%3;
    return numeric('The table shows the weekly market schedule for '+at(markets,i)+'. What is the equilibrium '+['price ($)','quantity','total expenditure ($)'][what]+'?',
      [[p,q,p*q][what], [p-1,q+a,(p-1)*(q+b)][what], [p+1,q+b,(p+1)*(q-a)][what], [p+2,q+a+b,(p+2)*q][what]],
      'Demand and supply are both '+q+' at $'+p+'. Expenditure at equilibrium is $'+(p*q)+'.',
      {data:table(['Price ($)','Quantity demanded','Quantity supplied'],rows)});
  });
  family('2.4.3',(i,next)=>{
    const e=number(next,23,65), p=number(next,14,31), d=number(next,2,7)*(i%2?1:-1), value=p+d, qd=e-d, qs=e+d;
    const [ex,other]= d<0 ? ['shortage','surplus'] : ['surplus','shortage'];
    const gap=Math.abs(qd-qs);
    return choice('The diagram shows the market for '+at(markets,i)+'. What occurs at a price of $'+value+'?',
      [gap+' unit '+ex,gap+' unit '+other,Math.min(qd,qs)+' unit '+ex,Math.min(qd,qs)+' unit '+other],
      'At this price buyers demand '+qd+' and sellers supply '+qs+'. The difference is '+gap+'.',
      {graph:graph('Quantity per week','Price ($)',[upward('S',e,p),downward('D',e,p)],[],{ticks:[[Math.min(qd,qs),value],[Math.max(qd,qs),value],[e,p]],guides:true})});
  });
  const shiftEvents = [
    ['Popularity of {good} increases.','Demand',1], ['Fewer buyers want {good} at every price.','Demand',-1],
    ['A cost-saving machine is introduced by producers of {good}.','Supply',1], ['The cost of making {good} increases.','Supply',-1],
    ['The price of a close substitute for {good} rises.','Demand',1], ['The price of a complement to {good} rises.','Demand',-1],
    ['The government subsidises production of {good}.','Supply',1], ['An indirect tax is imposed on {good}.','Supply',-1],
    ['The population of regular buyers of {good} increases.','Demand',1], ['Household income falls and {good} are normal goods.','Demand',-1],
    ['New firms enter the market for {good}.','Supply',1], ['Some suppliers of {good} leave the market.','Supply',-1]
  ];
  function marketShift(i,next,x='Quantity per week',y='Price ($)',force) {
    const [event,curve,direction]=force??at(shiftEvents,Math.floor(i/markets.length)+i);
    const p=number(next,16,29), e=number(next,22,44), d=number(next,2,4)*direction;
    const isDemand=curve==='Demand';
    const shift=2*d;
    const lines=[upward(isDemand?'S':'S₁',e,p),downward(isDemand?'D₁':'D',e,p),
      isDemand?downward('D₂',e+shift,p):upward('S₂',e+shift,p)];
    const a=[e,p], b=[e+d,p+(isDemand?d:-d)];
    return {event:event.replaceAll('{good}',at(markets,i)),curve,direction,a,b,fig:graph(x,y,lines,
      [point('E₁',...a),point('E₂',...b)],{ticks:[a,b],guides:true})};
  }
  family('2.5.1',(i,next)=>{
    const {curve,direction,fig}=marketShift(i,next);
    const options=['An increase in demand','A decrease in demand','An increase in supply','A decrease in supply'];
    const k=(curve==='Demand'?0:2)+(direction<0?1:0);
    return choice('The diagram shows a change from E₁ to E₂ in the market for '+at(markets,i)+'. What has caused the change?',
      [options[k],...options.filter((_,j)=>j!==k)], 'The '+curve.toLowerCase()+' curve shifts '+(direction>0?'right':'left')+' while the other curve remains fixed.',{graph:fig});
  });
  family('2.5.2',(i,next)=>{
    const {event,curve,direction,a,b,fig}=marketShift(i,next);
    if(i%3===0) return paired(event+' Other conditions in the market stay the same. What happens at the new equilibrium?',
      ['Price','Quantity traded'],[b[1]>a[1]?'Rises':'Falls',b[0]>a[0]?'Rises':'Falls',b[1]>a[1]?'Falls':'Rises',b[0]>a[0]?'Falls':'Rises'],
      curve+' shifts '+(direction>0?'right':'left')+'. The intersection determines the new price and quantity.');
    return numeric('The diagram shows the market for '+at(markets,i)+'. How many units are now traded each week at the new equilibrium E₂?',
      [b[0],a[0],b[1],a[0]+Math.abs(b[0]-a[0])*2], 'Read the quantity at the new intersection, '+b[0]+'.',{graph:fig});
  });
  for (const demand of [true,false]) {
    const topic = demand?'2.6':'2.7', acronym=demand?'PED':'PES', quantity=demand?'quantity demanded':'quantity supplied';
    family(topic+'.1',i=>{
      const goodsName = at(markets,i);
      return choice('An economist wants to find the '+(demand?'price elasticity of demand':'price elasticity of supply')+' for '+goodsName+'. Which percentage change should be divided by the percentage change in price?',
        ['Change in '+quantity,'Change in '+(demand?'quantity supplied':'quantity demanded'), 'Change in consumer income','Change in total expenditure'],
        acronym+' measures the responsiveness of '+quantity+' to a change in its own price.');
    });
    family(topic+'.2',(i,next)=>{
      const px=at([5,8,10,12,15,16,18,20,24,25],i), qx=number(next,2,28)*2+1;
      const originalPrice=100+number(next,1,6)*100, originalQ=100+number(next,2,14)*100, rise=i%2===0;
      const price=originalPrice*(100+(rise?px:-px))/100, newQ=originalQ*(100+(rise!==demand?qx:-qx))/100;
      return numeric('The table shows the result of a price change for '+at(markets,i)+'. What is '+(demand?'the magnitude of PED':'PES')+' to two decimal places?',
        [qx/px,px/qx,Math.abs(px-qx),(px+qx)/100],
        'Price changes by '+px+'% and '+quantity+' by '+qx+'%. Divide '+qx+' by '+px+'.',
        {data:table(['','Price ($)','Quantity'],[['Before',originalPrice,originalQ],['After',price,newQ]])});
    });
    family(topic+'.2',(i,next)=>{
      const perfect=i%2===0, p=number(next,5,28), q=number(next,9,32);
      const lines=[line(acronym,perfect?[[q,p/3],[q,p*1.5]]:[[q/4,p],[q*1.8,p]],demand?'demand':'supply')];
      return choice('The diagram shows '+(demand?'demand':'supply')+' for '+at(markets,i)+'. What is its price elasticity?',
        [perfect?'Zero':'Infinite',perfect?'Infinite':'Zero','Exactly one','Between zero and one'],
        perfect?'Quantity is unchanged when price changes.':'Any quantity in the diagram is offered or demanded at the same price.',
        {graph:graph('Quantity','Price ($)',lines)});
    });
  }
  classify('2.6.3','','Which situation is illustrated by',['Many close substitutes','Few close substitutes','A small share of income','A large share of income'],[
    'a brand competing with many similar brands;a railway facing several parallel coach services;a café surrounded by similar cafés;a soap brand facing dozens of competing brands',
    'a rare medicine with no equivalent alternatives;a unique bridge crossing with no nearby route;a specialist spare part available from only one source;a service unavailable from other providers',
    'salt costing less than one tenth of 1% of monthly income;a paper clip costing a fraction of the household budget;a pencil costing a tiny share of weekly income;a bus ticket costing 0.1% of monthly income',
    'housing costing half the household budget;a car purchase costing a year of earnings;a university fee equal to half a family’s annual income;heating taking two fifths of annual income']);
  family('2.6.4',(i,next)=>{
    const p=number(next,7,19), q=number(next,20,65), step=number(next,2,5), drop=i%2===0;
    const np=p+(drop?-step:step), nq=q+(drop?1:-1)*number(next,2,10), old=p*q, now=np*nq;
    if(now===old)return;
    return choice('The table shows sales of '+at(markets,i)+' before and after a change in price. What happened to total revenue?',
      [(now>old?'It rose by $':'It fell by $')+Math.abs(now-old),(now>old?'It fell by $':'It rose by $')+Math.abs(now-old),
      'It was unchanged at $'+old,'It was unchanged at $'+now],
      'Price × quantity gives $'+old+' before and $'+now+' after.',
      {data:table(['Period','Price ($)','Quantity sold'],[['Before',p,q],['After',np,nq]])});
  });
  family('2.6.5',(i,next)=>{
    const elastic=i%2===0, priceRise=Math.floor(i/2)%2===0, values=elastic?[1.2,1.4,1.6,1.9,2.3,2.6,3.4,4.4]:[.1,.2,.25,.35,.4,.55,.65,.8];
    const ped=at(values,Math.floor(i/4)), rise=priceRise!==elastic;
    return paired('A firm estimates the magnitude of price elasticity of demand for '+at(markets,i)+' at '+ped+'. The price '+(priceRise?'rises':'falls')+' slightly. How do total revenue and quantity demanded change?',
      ['Total revenue','Quantity demanded'],[rise?'Rises':'Falls',priceRise?'Falls':'Rises',rise?'Falls':'Rises',priceRise?'Rises':'Falls'],
      'Demand is '+(elastic?'elastic':'inelastic')+', so quantity responds proportionately '+(elastic?'more':'less')+' than price.');
  });
  classify('2.7.3','','Which factor is directly described by',['Spare capacity','Ease of storage','Time to adjust','Mobility of factors'],[
    'a factory working well below its output limit;unused production lines that can start quickly;underused machines already installed;an unused shift with machines available',
    'a supplier keeping large stocks of non-perishable canned goods;unsold grain kept in dry silos;inventory that can be held for years;spare components stored cheaply',
    'trees needing years to mature before suppliers can expand output;construction taking several years before new output is available;a crop needing a season before it is ready;a long delay before a new orchard bears fruit',
    'workers quickly transferring from one production line to another;machinery being moved easily between factories;inputs rapidly switched between competing crops;drivers immediately changing between routes']);
  classify('2.8.1','','Which feature is described by',['Private ownership','Government ownership','Market allocation','Administrative allocation'],[
    'shareholders owning a factory;families holding shares in a firm;an individual owning a restaurant;a partnership holding business assets',
    'a city council owning its buses;a ministry owning an electricity producer;the state holding all the shares in a train company;a town owning its water supplier',
    'output going to buyers willing and able to pay;a higher price reducing quantity demanded;competitive bids deciding who obtains scarce stock;prices guiding producers towards goods buyers want',
    'a ministry setting output targets for all factories;a council assigning homes using a points system;a committee allocating production quotas;a public authority issuing ration coupons']);
  authored('2.8.2',[
    'Why can the market system encourage new products?|Potential profits reward innovation.|Firms receive equal revenues.|Prices remain fixed by law.|Buyers must buy every product.|Potential profit gives firms an incentive to meet changing preferences.',
    'What is a possible disadvantage of relying on market prices to allocate healthcare?|People with low incomes may be unable to pay.|Waiting for care is always eliminated.|All healthcare becomes a public good.|Firms stop responding to consumer demand.|Prices allocate by purchasing power.',
    'Why can competition make firms use fewer inputs per unit of output?|Cost savings help them compete on price.|High costs make their goods more popular.|They can ignore the prices of rivals.|Consumers must pay their average cost.|Cost savings can reduce price or improve profits.',
    'What is likely when private producers cannot charge people for a service they can freely use?|Private provision is limited.|Price competition intensifies.|Demand becomes perfectly elastic.|Entry becomes more profitable.|The free rider problem limits incentives to supply.'
  ]);
  classify('2.9.2','','Which economic term applies to',['External cost','External benefit','Private cost','Private benefit'],[
    'hospital costs paid by neighbours harmed by a factory’s pollution;repair costs borne by residents after vibration from nearby construction;crop losses at neighbouring farms from industrial contamination;noise suffered by families living by a busy airfield;a shop losing customers because another firm blocks the pavement',
    'neighbours gaining protection when other people are vaccinated;residents enjoying the appearance of a private garden from the street;farms benefiting from a neighbour’s pollinators without paying;downstream households benefiting from restoration paid for by an upstream firm;non-paying residents enjoying cleaner air after a firm changes its equipment',
    'a traveller paying their train fare;a firm paying for its electricity;a landlord paying for repairs to their own building;a student paying course fees;a cyclist paying for a new bicycle',
    'a customer enjoying a purchased meal;a café owner earning profit from the café;a commuter saving time on a journey they paid for;a family enjoying a film they rented;a tennis player using a court they hired']);
  classify('2.9.3','','What is the source of market failure in',['Public-good characteristics','Underestimated private benefits','Underestimated private costs','Market power'],[
    'a flood barrier protecting households whether they pay or not;a local street light benefiting everyone who passes it;a warning siren that all residents can hear;a national defence system protecting people regardless of contribution',
    'patients undervaluing their own benefit from preventive screening;adults underestimating how much training will improve their skills;households understating their own benefit from insulation;people unaware that a free health check can detect illness early',
    'smokers underestimating their own long-term health risks;drivers underestimating personal risks from distracted driving;consumers unaware of the health risks of excessive sugar intake;buyers underestimating harm from a product to their own health',
    'the only network operator restricting supply to raise price;a monopolist deliberately limiting output;a sole supplier raising prices after blocking entry;a firm using dominance to exclude new competitors']);
  family('2.9.4',(i,next)=>{
    const v=at([['cigarettes','demerit good',true],['preventive dental care','merit good',false],['vaccinations with benefits to others','good with external benefits',false],['plastic bags that create litter','good with external costs',true],['alcohol misused by consumers','demerit good',true],['education with wider social benefits','good with external benefits',false],['diesel fuel with pollution costs','good with external costs',true],['health screening with underestimated benefits','merit good',false]],i);
    return paired('What problem may arise in the market for '+v[0]+'?', ['Reason','Market consumption'],
      [v[1],v[2]?'Too high':'Too low',v[2]?'merit good or external benefits':'demerit good or external costs',v[2]?'Too low':'Too high'],
      'With this type of market failure, consumers tend to purchase '+(v[2]?'more':'less')+' than the socially efficient quantity.');
  });
  family('2.9.1',(i,next)=>{
    const names=shuffle(['Fuel depot','Bottling plant','Cement plant','Freight terminal'],next), position=i%4;
    const privateCost=number(next,6,25), external=number(next,2,12);
    const context=at(['noise','water pollution','road damage','air pollution'],i);
    return numeric('A '+names[position].toLowerCase()+' pays $'+privateCost+'m to operate. '+context[0].toUpperCase()+context.slice(1)+' imposes costs of $'+external+'m on nearby residents. What is the social cost ($m)?',
      [privateCost+external,privateCost,external,Math.abs(privateCost-external)],'Social cost is the sum of private and external costs.');
  });
  classify('2.10.3','','Which type of intervention is illustrated by',['Regulation','Nationalisation','Privatisation','Direct provision'],[
    'a law requiring factories to limit harmful emissions;a ban on selling unsafe wiring;a legal maximum level of noise;a rule requiring building safety inspections',
    'the government buying a privately owned bus company;the state acquiring a privately owned electricity company;public acquisition of a private railway;a ministry taking ownership of a private water supplier',
    'the government selling a state-owned port to investors;public shares in a state-owned airline being sold to private owners;a council selling its bus company to investors;the sale of a state-owned company to private shareholders',
    'the city running a free clinic from tax revenue;a council providing library services itself;a public authority providing schooling in state schools;a town providing flood protection directly']);
  family('2.10.3',(i,next)=>{
    const e=number(next,23,65), p=number(next,14,31), delta=number(next,2,7), ceiling=i%2===0, price=p+(ceiling?-delta:delta);
    const qd=e-(price-p), qs=e+(price-p);
    const [correct,other]=ceiling?['Shortage','Surplus']:['Surplus','Shortage'];
    return paired('A '+(ceiling?'maximum':'minimum')+' price is set at $'+price+' in the market for '+at(markets,i)+'. What is the immediate result shown by the diagram?',
      ['Market outcome','Size (units)'],[correct,2*delta,other,delta],
      'At $'+price+', quantity demanded is '+qd+' and quantity supplied is '+qs+'.',
      {graph:graph('Quantity','Price ($)',[upward('S',e,p),downward('D',e,p)],[],{ticks:[[qd,price],[qs,price]],guides:true,horizontal:{value:price,label:'Price control'}})});
  });
  family('2.10.3',(i,next)=>{
    const tax=i%2===0, [event,curve,delta]=tax?['The government introduces a tax per unit.','Supply',-1]:['The government introduces a subsidy per unit.','Supply',1];
    const {a,b,fig}=marketShift(i,next,'Quantity','Price ($)',[event,curve,delta]);
    return numeric('The market for '+at(markets,i)+' moves from E₁ to E₂ after the change in policy. By how much does the price paid by consumers change ($)?',
      [Math.abs(b[1]-a[1]),2*Math.abs(b[1]-a[1]),a[1],b[1]],'The vertical axis gives the old price of $'+a[1]+' and the new price of $'+b[1]+'.',{graph:fig});
  });


classify('3.1.1','','Which function of money is illustrated by',['Medium of exchange','Store of value','Unit of account','Standard of deferred payment'],[
    'a commuter using coins to buy a ticket;a traveller paying for a hotel room with a debit card;a buyer transferring money in return for a bicycle;a customer paying cash for lunch',
    'a household holding cash to spend next month;a student putting aside money to use next year;a person retaining part of their income for later purchases;a worker keeping a cash reserve for emergencies',
    'a shop expressing the price of all goods in dollars;a household using prices in dollars to compare two bikes;a firm valuing its stock in a common currency;an accountant expressing sales and costs in a common measure',
    'a borrower agreeing to repay $500 next month;a supplier invoicing a customer in dollars payable in 30 days;a loan contract recording a future amount due;a tenancy agreement specifying next year’s rent in dollars']);
  family('3.1.2',i=>{
    const actions=['Issuing banknotes','Acting as lender of last resort','Holding government accounts','Setting the policy interest rate','Taking retail deposits','Providing personal loans','Offering a mortgage','Providing current accounts to businesses'];
    const a=i%8,b=(a+1+Math.floor(i/8)%7)%8;
    return yesNo('Which functions are normally performed by a central bank rather than a commercial bank?', [actions[a],actions[b]],a<4,b<4,
      'A central bank issues currency, serves the government and banking system, and conducts monetary policy. Commercial banks provide everyday banking to households and firms.');
  });
  classify('3.2.1','','What is the immediate influence on household behaviour in',['Disposable income','Interest rates','Consumer confidence','Cultural habits'],[
    'a family spending more after an increase in take-home pay;a worker reducing spending when their pay falls;a household using a higher pension to buy more goods;a family saving more after a rise in after-tax earnings',
    'a borrower delaying a purchase after loan rates rise;a person increasing bank savings after deposit rates rise;a family taking a new loan after borrowing rates fall;a consumer postponing a credit purchase after credit charges rise',
    'a household cutting spending because it expects a recession;a worker saving an unchanged salary because of fear of redundancy;a family postponing purchases because it expects lower future income;consumers increasing spending after becoming more optimistic about jobs',
    'a household saving regularly because thrift is traditionally encouraged;a family avoiding debt because of a long-standing community norm;a community preferring cash purchases because of tradition;families spending more at a customary annual celebration']);
  family('3.2.1',(i,next)=>{
    const income=number(next,18,65)*100, spend=number(next,8,15)*100, add=number(next,2,7)*100, cut=i%2===0;
    const now=income+(cut?-add:add), use=spend+add/2;
    if (use > now) return;
    return numeric('The table shows the monthly disposable income and spending of a household. By how much did its saving '+(cut?'fall':'rise')+' ($)?',
      [Math.abs(now-use-income+spend),add,add/4,Math.abs(now-use)],'Saving is disposable income minus spending. It changed from $'+(income-spend)+' to $'+(now-use)+'.',
      {data:table(['Month','Disposable income ($)','Spending ($)'],[['May',income,spend],['June',now,use]])});
  });
  family('3.3.1',(i,next)=>{
    const base=number(next,10,25), long=base+number(next,4,11), short=base-number(next,3,8);
    const rows=[['A',base,36,20],['B',long,36,50],['C',short,48,12],['D',base+2,30,30]];
    const criterion = i%3;
    const jobs = ['A','B','C','D'];
    const answer = ['B','C','D'][criterion];
    return choice('A worker chooses the job with the '+['highest hourly pay','shortest journey to work','shortest working week'][criterion]+'. Which job is chosen?',
      [answer,...jobs.filter(j=>j!==answer)],'Compare the relevant column for the four jobs.',{data:table(['Job','Hourly pay ($)','Hours per week','Journey (minutes)'],rows)});
  });
  family('3.3.2',(i,next)=>{
    const e=number(next,29,65), wage=number(next,14,25), d=number(next,2,7), binding=i%2===0;
    const min=wage+(binding?d:-d), news=[e-d,e+d];
    return numeric('A national minimum wage of $'+min+' an hour is introduced. How many thousand workers will firms employ in this competitive labour market?',
      [binding?news[0]:e,binding?e:news[0],news[1],2*d],
      binding?'The wage floor is above equilibrium and employment equals labour demanded at that wage.':'The legal minimum is below the equilibrium wage, so the market keeps its original employment.',
      {graph:graph('Workers (thousands)','Wage ($ per hour)',[upward('S',e,wage),downward('D',e,wage)],[point('E',e,wage)],{ticks:[[e,wage],[e-d,min],[e+d,min]],guides:true,horizontal:{value:min,label:'Minimum wage'}})});
  });
  family('3.3.2',(i,next)=>{
    const inc=i%2===0, demand=Math.floor(i/2)%2===0;
    const {a,b,fig}=marketShift(i,next,'Workers (thousands)','Hourly wage ($)',['',demand?'Demand':'Supply',inc?1:-1]);
    return paired('The labour market moves from E₁ to E₂. How do the equilibrium wage and employment change?',
      ['Wage','Employment'],[b[1]>a[1]?'Rises':'Falls',b[0]>a[0]?'Rises':'Falls',b[1]>a[1]?'Falls':'Rises',b[0]>a[0]?'Falls':'Rises'],
      'Compare the two points on the wage and employment axes.', {graph:fig});
  });
  family('3.3.3',(i,next)=>{
    const low=number(next,5,12), mid=low+number(next,4,7), high=mid+number(next,3,6), p=number(next,3,8)*1000;
    const rows=[['Primary',low,p],['Secondary',mid,p+1000],['Tertiary',high,p+2000]];
    return numeric('The table shows mean hourly wages and employment by sector. What is the difference in mean hourly pay between the primary and tertiary sectors ($)?',
      [high-low,high-mid,high+low,high], 'Subtract the primary sector wage of $'+low+' from the tertiary sector wage of $'+high+'.',
      {data:table(['Sector','Mean hourly wage ($)','Workers'],rows)});
  });
  classify('3.3.4','','Which labour-market change is illustrated by',['Higher occupational mobility','Lower occupational mobility','Higher geographical mobility','Lower geographical mobility'],[
    'a free retraining scheme allowing clerks to become technicians;recognition of qualifications across different occupations;a wider range of jobs accepting the same qualification;an apprenticeship helping workers enter a different industry',
    'a new licence taking years to obtain before a worker can change profession;skills becoming more specific to a single job;the withdrawal of training for workers wanting to change occupation;new entry requirements for workers switching careers',
    'cheaper rental housing near job vacancies;a new rail link allowing commuters to reach a jobs centre;a grant covering relocation costs for workers;improved transport between rural towns and cities',
    'higher housing costs near expanding employers;a reduction in cross-region bus services;the withdrawal of relocation assistance;a border restriction stopping workers moving to jobs elsewhere']);
  classify('3.3.5','','Which result is illustrated by',['Higher productivity','Loss of variety','Greater interdependence','Higher training efficiency'],[
    'repetition allowing each assembler to complete more units per hour;specialised workers producing more in the same time;fewer errors allowing more usable goods per shift;practice reducing the time needed per task',
    'a worker becoming bored doing one task all day;a worker missing the chance to make an entire product;an employee’s role narrowing to one repeated movement;a worker finding a repetitive job less satisfying',
    'the whole assembly line stopping when one specialist is absent;a delay at one station interrupting every later stage;a department depending on a single trained colleague;a breakdown at one stage halting downstream production',
    'new recruits learning one operation in a day rather than the whole process in a month;staff needing less instruction because their roles are narrower;a firm teaching each recruit only one operation;training time falling when new staff are assigned a single task']);
  classify('3.4.1','','Which type of firm is described by',['Primary sector firm','Secondary sector firm','Tertiary sector firm','Public sector firm'],[
    'a privately owned fishing business;a privately owned copper mine;a family-owned wheat farm;a private oil extraction company',
    'a privately owned car assembly plant;a privately owned shoe factory;a private steel mill;a bakery processing flour into bread for private sale',
    'a privately owned bus service;a private bank;a privately owned hotel;a private accountancy firm',
    'a state-owned enterprise;a council-owned enterprise;a company wholly owned by the government;a firm whose only shareholder is the state']);
  classify('3.4.2','','Which change is illustrated by',['Horizontal merger','Vertical merger','Conglomerate merger','Internal growth'],[
    'two competing cinemas combining;two rival shoe manufacturers combining;two supermarkets in the same market combining;two competing dairy processors joining',
    'a coffee roaster merging with its coffee grower;a baker buying its flour supplier;a maker of shoes merging with a retailer of its shoes;a book printer merging with a paper supplier',
    'a bicycle maker merging with an unrelated insurer;a clothes firm merging with an unrelated ferry company;a hotel group merging with an unrelated fertiliser maker;a paper mill merging with an unrelated bank',
    'a chain building a new branch itself;a firm expanding its factory without acquiring a rival;a café adding an extension from retained profit;a retailer recruiting staff for a new store it built']);
  family('3.4.3',(i,next)=>{
    const q=number(next,7,17)*10,c=number(next,6,18), k=i%2;
    const nodes=[[q*.2,c+16],[q*.5,c+7],[q,c],[q*1.4,c+5],[q*1.8,c+14]];
    return choice('The diagram shows a firm’s average total cost curve. What explains the movement from X to Y?',
      [k?'Diseconomies of scale':'Economies of scale',k?'Economies of scale':'Diseconomies of scale','Declining overall production','Rising price for the product'],
      'Output increases while average cost '+(k?'rises':'falls')+'.',
      {graph:graph('Output','Average total cost ($)',[line('ATC',nodes)],[point('X',...nodes[k?2:1]),point('Y',...nodes[k?4:2])],{ticks:[nodes[k?2:1],nodes[k?4:2]],guides:true})});
  });
  classify('3.5.1','','Which influence on the demand for labour is described by',['Higher demand for output','Lower price of a substitute input','Higher labour productivity','Lower availability of capital'],[
    'a furniture firm receiving more orders;a bakery selling twice as much bread;a courier firm serving more customers;a hotel accepting more bookings',
    'the cost of renting automated tills falling;a lower price for machines that replace pickers;a decline in the purchase price of robotic welders;a fall in the leasing price of automated mowers',
    'pickers collecting more fruit each hour;staff serving more customers per hour after training;a technician fixing more machines each week;cooks preparing more meals per shift',
    'a shortage of machinery to rent;a factory being unable to source assembly equipment;a delivery firm facing a shortage of vehicles;a grower unable to buy additional harvesting machinery']);
  family('3.5.2',(i,next)=>{
    const hours=number(next,20,65), more=number(next,5,12), cost=number(next,2,9), wage=number(next,10,16);
    return paired('Two factories make the same number of units. Which factory is more labour-intensive and which has the lower wage bill?',
      ['More labour-intensive','Lower wage bill'],['Factory Y','Factory X','Factory X','Factory Y'],
      'Factory Y employs more labour hours per unit. Factory X pays the same hourly wage for fewer hours.',
      { data:table(['Factory','Labour hours','Machine hours','Hourly wage ($)'],[['Factory X',hours,cost+more,wage],['Factory Y',hours+more,cost,wage]]) });
  });
  family('3.5.3',(i,next)=>{
    const h=number(next,8,25)*10, p=number(next,4,15), increase=i%2===0, ratio=p+(increase?2:-2), hours=h+number(next,3,12)*10;
    if (ratio*hours===p*h) return;
    return paired('The table shows how a factory’s output changed. What happened to production and labour productivity?',
      ['Production','Labour productivity'],[ratio*hours>p*h?'Rose':'Fell',increase?'Rose':'Fell',ratio*hours>p*h?'Fell':'Rose',increase?'Fell':'Rose'],
      'Output changes from '+p*h+' to '+ratio*hours+'. Output per hour changes from '+p+' to '+ratio+'.',
      {data:table(['Year','Units made','Worker-hours'],[[1,p*h,h],[2,ratio*hours,hours]])});
  });
  family('3.6.2',(i,next)=>{
    const q=number(next,5,35), f=number(next,3,18), v=number(next,2,16), k=i%6;
    const rows=[[0,q*f,0],[q,q*f,q*v],[2*q,q*f,2*q*v]], correct=[q*(f+v),f+v,q*f,f,q*v,v][k];
    return numeric('A firm produces '+q+' units. What is its '+['total cost','average total cost','fixed cost','average fixed cost','variable cost','average variable cost'][k]+' ($)?',
      [correct,...[q*(f+v),q*f,q*v,f+v,f,v].filter(n=>n!==correct).slice(0,3)],
      'At '+q+' units, fixed cost is $'+q*f+' and variable cost is $'+q*v+'. For an average, divide the relevant total by '+q+'.',
      {data:table(['Output (units)','Fixed cost ($)','Variable cost ($)'],rows)});
  });
  family('3.6.2',(i,next)=>{
    const q=number(next,8,28), v=number(next,3,12), f=number(next,4,18)*10;
    const data = [[0,f],[q,f+q*v],[q*2,f+q*v*2],[q*3,f+q*v*3]];
    return numeric('The diagram shows total cost. What are the fixed costs of production ($)?',[f,f+q*v,q*v,f+q*v*2],
      'Fixed costs remain when output is zero, so read the vertical intercept.',
      {graph:graph('Output (units)','Total cost ($)',[line('TC',data)],[],{ticks:data})});
  });
  family('3.6.4',(i,next)=>{
    const q=number(next,20,60), p=number(next,4,18), c=number(next,1,p-2), k=i%3;
    const values=[p*q,p,(p-c)*q], extras=[c*q,p*q+c*q,c];
    return numeric('A firm sells '+q+' units at $'+p+' each. Average total cost is $'+c+'. What is its '+['total revenue','average revenue','profit'][k]+' ($)?',
      [values[k],...values.filter((_,j)=>j!==k),extras[k]], 'Total revenue is price × quantity. Average revenue is revenue per unit. Profit is total revenue minus total cost.');
  });
  classify('3.6.5','','Which objective is most directly shown by',['Survival','Growth','Social welfare','Profit maximisation'],[
    'a firm reducing its operations so it can keep trading during a slump;a shop negotiating more time to avoid closure;a start-up prioritising paying its bills over expansion;a business closing a branch to remain in operation',
    'a firm reinvesting to expand its market share;a retailer opening new branches to serve more customers;a manufacturer adding capacity to increase sales volume;a local company entering foreign markets to expand',
    'a firm accepting a lower return to offer subsidised meals to poor households;a company providing free assistance to unemployed residents;a café deliberately pricing community meals below cost;a firm prioritising wider access to a useful service',
    'a firm choosing the output where revenue exceeds costs by the greatest amount;a business comparing projects solely by the highest expected profit;a firm selecting the price that yields its greatest expected profit;a retailer dropping a line to maximise the difference between revenue and cost']);
  authored('3.7.2',[
    'What gives a monopoly greater power to set prices?|Barriers make it difficult for rivals to enter.|There are many sellers of close substitutes.|Buyers switch easily to competing suppliers.|New firms can enter at little cost.|Barriers limit competition and give the single seller greater market power.',
    'What may be an advantage of having a single supplier of piped water?|It may avoid duplicating expensive networks.|It gives buyers many local suppliers.|It lowers barriers to entry for rivals.|It always increases competition on price.|A single network can avoid the cost of building several networks.',
    'What may happen when several firms enter a previously monopolised retail market?|Greater choice for buyers.|Fewer products for buyers.|Higher barriers to entry.|More power for the original firm.|Entry gives consumers alternatives and reduces the incumbent’s market power.',
    'What is likely if a single supplier faces no threat of new entry?|Less pressure to improve quality.|More pressure to lower costs.|Less control of its selling price.|More choice for customers.|Without rivals the supplier has fewer competitive incentives.'
  ]);


classify('4.1.1','','Which government aim is most directly reflected by',['Price stability','High employment','Environmental sustainability','Income redistribution'],[
    'a central bank aiming to keep inflation near two per cent;a government seeking to avoid sustained deflation;a ministry setting a target for stable consumer prices;a policy target limiting increases in the general price level',
    'a government seeking to increase the share of the workforce with jobs;a programme designed to reduce the number looking for work;a government aiming for very low cyclical unemployment;a target to increase the employment rate',
    'a government limiting depletion of fish stocks;a city targeting lower carbon emissions;a country improving the quality of its rivers;a ministry setting a target to reduce landfill',
    'a government increasing transfers to the poorest households;a government aiming to narrow the gap between high and low incomes;a budget designed to raise the after-tax share of the poorest households;a progressive transfer scheme narrowing the distribution of income']);
  family('4.1.1',i=>{
    const events=[
      ['a large rise in household demand when resources are almost fully employed','Higher employment','Lower inflation','Expansion may raise hiring but can put upward pressure on the price level.'],
      ['an increase in export demand for output from fossil-fuel plants','Economic growth','Environmental sustainability','Higher production raises real output but creates more emissions.'],
      ['an expansion in household demand met mainly by additional imports','Higher domestic spending','Current account stability','Higher import spending may worsen an existing current account deficit.'],
      ['a reduction in spending to cool demand-pull inflation','Price stability','Lower cyclical unemployment','Weaker demand reduces inflationary pressure but can cause job losses.']
    ];
    const [scenario,a,b,why]=at(events,i);
    return paired('Which effects are most likely after '+scenario+'?', ['More likely','Less likely'],[a,b,b,a],why);
  });
  family('4.2.1',(i,next)=>{
    const revenue=number(next,24,80), delta=number(next,3,18), s=i%2===0, spend=revenue+(s?-delta:delta);
    return paired('The table shows a government’s annual finances. What is its budget position?',
      ['Position','Size ($bn)'],[s?'Surplus':'Deficit',delta,s?'Deficit':'Surplus',revenue+spend],
      'Revenue minus expenditure is '+(revenue-spend)+' billion dollars.',
      {data:table(['Budget item','Value ($bn)'],[['Tax revenue',revenue-4],['Other revenue',4],['Government spending',spend]])});
  });
  classify('4.2.3','','Which tax is described by',['Progressive income tax','Proportional income tax','Regressive tax','Indirect tax on spending'],[
    'an income tax taking 30% of higher incomes and 15% of lower incomes;an income tax taking a rising share as incomes rise;an income tax with a tax-free allowance that raises the average rate as pay rises;a tax on income whose average rate rises from 10% to 25% as incomes increase',
    'an income tax taking 20% of every income;an income tax imposing the same percentage at every income level;a flat income tax with no exemptions and the same average rate for every worker;a fixed 15% applied to every dollar of household income',
    'a levy whose share of income falls as income rises;a fixed annual levy of $200 on each resident regardless of income;a head tax with an average tax rate that declines as income rises;a tax that takes 8% of low income but 2% of high income',
    'a tax collected from sales of petrol;a tax charged on restaurant purchases;a tax added to the selling price of new furniture;an excise duty paid on purchases of tobacco']);
  family('4.2.3',(i,next)=>{
    const amounts=[number(next,5,24),number(next,25,49),number(next,50,63),number(next,64,99)];
    const names=['Income tax','Company profits tax','Sales tax','Fuel duty'];
    const want=i%2===0, correct=want?amounts[2]+amounts[3]:amounts[0]+amounts[1];
    return numeric('How much revenue did the government raise from '+(want?'indirect':'direct')+' taxes ($bn)?',
      [correct,want?amounts[0]+amounts[1]:amounts[2]+amounts[3],amounts.reduce((a,b)=>a+b),amounts[1]+amounts[3]],
      want?'Sales tax and fuel duty are indirect because they are taxes on spending.':'Income tax and company profits tax are taxes on earnings.',
      {data:table(['Tax','Revenue ($bn)'],names.map((name,k)=>[name,amounts[k]]))});
  });
  family('4.2.3',(i,next)=>{
    const taxType=i%3, p=number(next,5,20), inc=number(next,4,18), ys=[p,p+(taxType===0?inc:taxType===1?0:-inc),p+(taxType===0?2*inc:taxType===1?0:-2*inc)];
    if(ys.some(n=>n<0))return;
    const labels=['Progressive','Proportional','Regressive','Zero-rated at all incomes'];
    return choice('The diagram shows the average rate of income tax at different incomes. How is the tax classified?',
      [labels[taxType],...labels.filter((_,j)=>j!==taxType)], 'The percentage of income paid '+['rises as income rises','is constant as income rises','falls as income rises'][taxType]+'.',
      {graph:graph('Annual income','Income paid in tax (%)',[line('Tax',ys.map((y,k)=>[(k+1)*40,y]))])});
  });
  family('4.2.6',i=>{
    const subjects=['education','road repairs','public housing','flood defences','public transport','state hospitals','unemployment benefits','care for the elderly','schools','coastal protection'];
    const up=i%2===0, tax=Math.floor(i/2)%2===0, use=at(subjects,i);
    const event=tax?'The government '+(up?'cuts':'raises')+' income tax.':'The government '+(up?'increases':'reduces')+' its spending on '+use+'.';
    return paired(event+' The budget is initially in deficit. The change is small and other budget items are unchanged. What are the likely effects?',
      ['Total demand','Budget deficit'],[up?'Rises':'Falls',up?'Widens':'Narrows',up?'Falls':'Rises',up?'Narrows':'Widens'],
      'A '+(up?'fiscal expansion raises total demand and increases the gap between expenditure and revenue.':'fiscal contraction reduces total demand and reduces the gap between expenditure and revenue.'));
  });
  family('4.3.2',i=>{
    const channels=[
      ['borrowing by households','Saving','Borrowing','Higher interest rates raise the reward for saving and the cost of borrowing.'],
      ['household decisions','Disposable income of borrowers with variable-rate debt','Reward for saving','Higher rates raise variable-rate loan payments while increasing returns on savings.'],
      ['investment and spending','Business investment','Spending on credit','Higher interest rates make borrowing more expensive for firms and consumers.'],
      ['borrowing by firms','Cost of borrowing','Investment funded by borrowing','Higher interest rates make borrowing more expensive and discourage loan-financed investment.']
    ];
    const k=Math.floor(i/2)%4, [context,a,b,why]=channels[k], up=i%2===0;
    const first=(k===0||k===3)===up, second=(k===1)===up;
    return paired('The central bank '+(up?'raises':'lowers')+' its policy interest rate. What are the likely effects on '+context+'?',
      [a,b],[first?'Rises':'Falls',second?'Rises':'Falls',first?'Falls':'Rises',second?'Falls':'Rises'],
      up?why:'Lower interest rates reduce loan costs and the reward for saving.');
  });
  classify('4.4.2','','Which supply-side measure is illustrated by',['Training','Infrastructure','Deregulation','Tax incentives'],[
    'a public programme teaching workers welding skills;subsidised classes in computer skills;funding apprenticeships for school leavers;retraining people for care work;workplace qualifications for technicians',
    'building a bridge to reduce shipping times;upgrading the electricity network;expanding a port to reduce delays;investing in a faster freight railway;improving rural internet connections',
    'removing an unnecessary licence requirement for firms;simplifying rules for opening a business;removing a rule preventing entry to a market;allowing new firms to enter a previously protected market;lifting rules that stop domestic firms from competing',
    'lowering profit taxes to encourage capital spending;offering tax relief for investment in machinery;cutting income tax to encourage paid work;reducing tax on new equipment through an allowance;letting firms deduct investment spending from taxable profit']);
  family('4.4.3',(i,next)=>{
    const [x,y]=at(goods,i), a=number(next,11,26)*10, b=number(next,7,26)*10, gain=number(next,2,5)*10;
    return choice('Better infrastructure allows production to move from PPC₁ to PPC₂. What does the shift show?',
      ['An increase in productive capacity','A fall in available productive resources','A movement along the original curve','A fall in maximum possible output'],
      'The new curve is outside the original. The economy can produce more with its improved infrastructure.',
      {graph:graph(x,y,[ppf('PPC₁',a,b),ppf('PPC₂',a+gain,b+gain)])});
  });
  family('4.5.2',(i,next)=>{
    const a=number(next,15,26)*100, grow=number(next,3,14), fall=number(next,2,10), b=a*(100+grow)/100, c=b*(100-fall)/100;
    return numeric('The table gives real GDP for '+at(countries,i)+'. What was the economic growth rate in year '+(i%2?2:3)+'?',
      [i%2?grow:-fall,i%2?-grow:fall,grow+fall,grow-fall],
      'Compare the year’s change in real GDP with the previous year’s real GDP.',
      {data:table(['Year','Real GDP ($m)'],[[1,a],[2,b],[3,Number(c.toFixed(2))]])},'%');
  });
  family('4.5.3',(i,next)=>{
    const v=number(next,14,38)*100, r=number(next,10,40);
    const values=[v,v+r,v+r*2,v+r*3,v+r*4];
    const order=i%3, b=order===0?values:[v,v+r,v-r,v-2*r,v], g=order!==0;
    return choice('The diagram shows real GDP over five quarters. In which interval does real GDP '+(g?'fall in both successive quarters':'rise for four successive quarters')+'?',
      [g?'Quarter 2 to quarter 4':'Quarter 1 to quarter 5',g?'Quarter 1 to quarter 3':'Quarter 1 to quarter 3',
        'Quarter 3 to quarter 5','Quarter 2 to quarter 5'],g?'Real GDP is lower in quarter 3 than quarter 2, and lower again in quarter 4.':'Real GDP rises at each step from quarter 1 to quarter 5.',
      {graph:graph('Quarter','Real GDP ($m)',[line('GDP',b.map((n,k)=>[k+1,n]))],[],{ticks:b.map((n,k)=>[k+1,n]),minY:Math.min(...b)-r})});
  });
  classify('4.6.3','','Which type of unemployment is illustrated by',['Frictional','Structural','Cyclical','Seasonal'],[
    'a worker spending two weeks searching between jobs;a graduate looking for a first job after completing a course;a worker waiting to start an already accepted job;a worker briefly looking for another job after leaving voluntarily',
    'workers lacking the digital skills needed after automation;former miners unable to do jobs in the growing service sector;typists unable to find work after their occupation declines;workers’ skills no longer matching the vacancies available',
    'factories dismissing workers during a general recession;firms laying off workers because economy-wide demand falls;workers losing their jobs during a downturn in national spending;unemployment rising because of weaker aggregate demand',
    'ski instructors laid off each summer;harvest workers without work between harvests;lifeguards out of work each winter;temporary festival staff losing work at the end of the annual season']);
  family('4.6.2',(i,next)=>{
    const unemployed=number(next,2,15), workforce=number(next,12,34)*100, people=workforce*unemployed/100, inactive=workforce/4;
    return numeric('The table shows a country’s working-age population. What is the unemployment rate?',
      [unemployed,people/(workforce+inactive)*100,100-unemployed,people/(workforce-people)*100],
      'Divide the unemployed by the labour force, which includes the employed and unemployed.',
      {data:table(['Category','People (thousands)'],[['Employed',workforce-people],['Unemployed',people],['Economically inactive',inactive]])},'%');
  });
  family('4.7.2',(i,next)=>{
    const base=number(next,8,17)*10, percent=number(next,2,15)*(i%2?1:-1), now=Number((base*(100+percent)/100).toFixed(2));
    const values=[[1,base-2],[2,base],[3,now],[4,now+3]], diff=Number((now-base).toFixed(2));
    return numeric('The diagram shows the consumer prices index for '+at(countries,i)+'. What is the percentage change in prices from year 2 to year 3?',
      [percent,-percent,diff,(now-base)/now*100], 'Use the percentage change from '+base+' to '+now+', with '+base+' as the denominator.',
      {graph:graph('Year','Consumer prices index',[line('CPI',values)],[],{ticks:values,minY:Math.min(...values.map(([,y])=>y))-7})},'%');
  });
  classify('4.7.3','','Which cause of price change is shown by',['Demand-pull inflation','Cost-push inflation','Demand-side deflation','Falling costs'],[
    'total spending rising faster than productive capacity;a credit boom raising spending at full employment;rising confidence lifting household consumption when production cannot expand quickly;stronger demand raising the general price level',
    'an oil price rise increasing costs across most industries;higher costs of imported materials raising the price level;an energy shock raising the costs of many businesses;a widespread rise in wages unmatched by productivity gains',
    'a severe fall in demand lowering the general price level;a recession reducing spending and pulling prices down;a collapse in confidence leading to falling spending and prices;households cutting expenditure sharply and the price level falling',
    'production costs falling after cheaper oil imports;new machinery lowering the cost per unit;an improvement in productivity reducing unit costs;cheaper freight reducing the cost of delivering goods']);


family('5.1.1',(i,next)=>{
    const labels=['Arin','Bela','Cato','Duna'], n=number(next,3,12), pop=shuffle([n,n+2,n+5,n+7],next);
    const values=shuffle([number(next,12,17),number(next,18,23),number(next,24,29),number(next,30,37)],next);
    const best=values.indexOf(Math.max(...values));
    const rows=labels.map((name,k)=>[name,pop[k],pop[k]*values[k]]);
    return choice('Which country has the highest real GDP per head?', [labels[best],...labels.filter((_,k)=>k!==best)],
      'Divide GDP by population for each country. '+labels[best]+' has the largest amount per person.',
      {data:table(['Country','Population (million)','Real GDP ($bn)'],rows)});
  });
  family('5.1.1',(i,next)=>{
    const keys=['Health','Education','Income'], index=i%3;
    const good=[['Life expectancy at birth','Expected years of schooling','Gross national income per head'],['Population growth rate','Literacy rate','Total nominal GDP'],['Annual number of hospital admissions','Total school enrolment','Average weekly wage']];
    const row=good[0][index];
    const extra=['Hospital beds per thousand people','Government spending on schools','Total national wealth'][index];
    return choice('Which measure is used for the '+keys[index].toLowerCase()+' dimension of the Human Development Index (HDI)?',
      [row,good[1][index],good[2][index],extra],row+' contributes to the '+keys[index].toLowerCase()+' dimension of HDI.');
  });
  family('5.1.2',(i,next)=>{
    const a=number(next,12,29), rise=number(next,2,8), p=number(next,4,16), yrs=number(next,1,4);
    const rows=[[1,a,p],[2,a+rise,p+yrs]];
    const r0=a/p,r1=(a+rise)/(p+yrs);
    if(Math.abs(r1-r0)<.001)return;
    return paired('The table shows changes in '+at(countries,i)+' between years 1 and 2. What happened to real GDP and real GDP per head?',
      ['Real GDP','Real GDP per head'],['Rose',r1>r0?'Rose':'Fell','Fell',r1>r0?'Fell':'Rose'],
      'Real GDP rose. Dividing real GDP by the population in each year shows that real GDP per head '+(r1>r0?'rose':'fell')+'.',
      {data:table(['Year','Real GDP ($bn)','Population (million)'],rows)});
  });
  family('5.1.2',(i,next)=>{
    const a=number(next,58,68), b=number(next,69,77), c=number(next,78,87);
    const ca=number(next,1,6)*5, cb=number(next,7,11)*5, cc=number(next,12,17)*5;
    const names=shuffle(['A','B','C','D'],next), pick=i%3;
    const rows=[[names[0],a,cc],[names[1],c,ca],[names[2],b,cb],[names[3],a+1,ca+3]];
    return choice(['Which country has the highest life expectancy?','Which country has the highest real GDP per person?','Which country has the lowest life expectancy?'][pick],
      [names[pick===0?1:0],...names.filter((_,k)=>k!==(pick===0?1:0))], 'Identify the relevant column and compare the four values.',
      {data:table(['Country','Life expectancy (years)','Real GDP per head ($ thousand)'],rows)});
  });
  family('5.2.1',(i,next)=>{
    const essential=number(next,4,8)*100, median=number(next,17,28)*100, threshold=median/2, kind=i%3;
    const income=kind===0?essential-number(next,1,3)*50:kind===1?essential+number(next,1,2)*20:threshold+number(next,1,4)*100;
    return yesNo('The absolute poverty line is $'+essential+' a month. Relative poverty means income below half the median of $'+median+'. How is a monthly income of $'+income+' classified?',
      ['Absolute poverty','Relative poverty'],income<essential,income<threshold,
      'Compare the household’s income with the absolute line of $'+essential+' and the relative line of $'+threshold+'.');
  });
  classify('5.2.2','','Which cause of poverty is most directly described by',['Unemployment','Low wages','Illness','Environmental damage'],[
    'a household losing its income after both earners are laid off;a worker with no earnings while looking for a job;a family losing its only salary when a job disappears;a household having no employment income after a factory closes',
    'a full-time worker paid too little to afford heating;a cleaner earning too little per hour to cover basic costs;a worker paid a wage below the cost of basic necessities;an employee with an hourly wage too low to afford housing',
    'a person unable to earn while receiving long-term medical treatment;a self-employed worker unable to work while recovering from disease;a household spending heavily on treatment after a person falls ill;an earner who must give up work due to a chronic medical condition',
    'flood damage destroying a subsistence farmer’s harvest;a drought ruining crops used for household food;a landslide destroying poor farmers’ fields;salt water contaminating farms after storm flooding']);
  family('5.2.3',(i,next)=>{
    const a=number(next,40,99), b=number(next,120,209), off=number(next,15,35), pop=number(next,2,9)*100000;
    const first=i%2===0, v=first?a:b, newV=v+(first?-off:off), p=1000+number(next,1,10)*100;
    return numeric('The table shows the number of people whose income is below the poverty line. What is the change in the number below the line in '+(first?'Area A':'Area B')+'?',
      [first?-off:off,first?off:-off,newV,v], 'Subtract the earlier number from the later number for the area named.',
      {data:table(['Area','Before income support','After income support','Population'],[['A',a,a-off,p],['B',b,b+off,pop]])});
  });
  family('5.2.3',i=>{
    const pairs=[
      ['people without the skills needed for vacancies','Subsidised vocational training','Higher indirect taxes','More import tariffs','Lower job-search assistance','Training can improve access to paid work.'],
      ['low-income families unable to afford essential food','Targeted income transfers','Higher taxes on necessities','Lower unemployment benefits','Reduced access to school','Targeted cash transfers increase the disposable income of poor families.'],
      ['medical charges preventing low-income workers from receiving treatment','Publicly funded basic treatment','Higher charges for treatment','Lower funding for public clinics','Removing subsidies for medicines','Access to treatment can reduce costs for poor households and support ability to work.'],
      ['many low-paid workers with insufficient earnings from full-time jobs','A higher minimum wage if jobs are retained','A higher income tax on low wages','Lower in-work benefits','A tax on food purchases','A higher wage floor can increase the pay of low-paid workers who keep their jobs.'],
      ['high unemployment in a remote area cut off from towns with vacancies','Better public transport links','Higher travel fares','Removal of relocation support','Closing local employment offices','Better transport lets workers reach a wider set of employers.']
    ];
    const [caseText,key,b,c,d,why]=at(pairs,i);
    return choice('Which measure would most directly address poverty among '+caseText+'?',[key,b,c,d],why);
  });
  family('5.3.1',(i,next)=>{
    const b=number(next,12,26)*50,d=number(next,5,11)*50,m=number(next,2,6)*50,r=number(next,7,13)*50;
    const data=[b,d,m,r], k=i%3, target=[b-d,m-r,b-d+m-r][k];
    return numeric('The table shows population data for '+at(countries,i)+'. What was the '+['natural increase','net migration','total change in population'][k]+'?',
      [target,...[b-d,m-r,b-d+m-r,b+d+m+r,b+d].filter(n=>n!==target).slice(0,3)],
      'Natural change is births minus deaths. Net migration is immigrants minus emigrants. Add the two balances for total change.',
      {data:table(['Event','People'],['Births','Deaths','Immigration','Emigration'].map((name,k)=>[name,data[k]]))});
  });
  family('5.3.2',(i,next)=>{
    const young=number(next,16,27), old=number(next,14,24), shift=number(next,3,9), isOld=i%2===0;
    const a=[young,100-young-old,old], b=isOld?[young,100-young-old-shift,old+shift]:[young+shift,100-young-old-shift,old];
    const age=isOld?'aged 65 and over':'under 15';
    return paired('The diagram shows how the age structure of '+at(countries,i)+' changed. Which service is likely to face higher demand and what happened to the working-age share?',
      ['Service','Working-age share'],[isOld?'Elderly care':'Primary education','Fell',isOld?'Primary education':'Elderly care','Rose'],
      'The share '+age+' increases, while the share aged 15 to 64 falls.',
      {graph:graph('Age group','Share of population (%)',[],[],{bars:{labels:['Under 15','15–64','65 and over'],series:[{label:'Year 1',values:a},{label:'Year 2',values:b}]}})});
  });
  family('5.3.2',(i,next)=>{
    const m=number(next,6,14), n=number(next,17,26), end=number(next,27,39), k=i%3;
    const rows=[[m,m*5],[n,n*7],[end,end*6]];
    return numeric('The table shows a country’s output with different population sizes. At which population shown is output per person highest (million)?',
      [n,m,end,m+n],'The optimum population maximises output per person. Of the three levels shown, '+n+' million gives the highest output per person.',
      {data:table(['Population (million)','Total output ($bn)'],rows)});
  });
  family('5.4.1',(i,next)=>{
    const v=number(next,6,22), d=number(next,4,16), x=number(next,7,22), s=i%2===0;
    const values=shuffle([[v,40,60-v],[v+d,50,50-v-d],[x,35,65-x],[x+5,20,75-x]],next);
    const know = s?0:2, candidates=values.map(row=>row[know]); if(new Set(candidates).size!==4)return;
    const max=Math.max(...candidates), answer=values[candidates.indexOf(max)], names=['Arin','Bela','Cato','Duna'];
    return choice('Which country has the highest employment share in the '+(s?'primary':'tertiary')+' sector?',
      [names[values.indexOf(answer)],...names.filter((_,j)=>j!==values.indexOf(answer))],
      'Compare the employment shares in the '+(s?'primary':'tertiary')+' sector.',{data:table(['Country','Primary (%)','Secondary (%)','Tertiary (%)'],values.map((row,k)=>[names[k],...row]))});
  });
  classify('5.4.1','','Which development indicator is directly described by',['Education','Healthcare','Investment','Productivity'],[
    'an increase in average years of schooling;more students completing secondary school;a larger share of adults having a basic qualification;a rise in expected years of schooling',
    'more people receiving treatment from medical facilities;wider access to doctors in rural areas;a country increasing vaccination coverage;lower waiting times for medical treatment',
    'a firm spending on new equipment;a country building more factories;more spending on new productive machinery;an increase in spending on new rail infrastructure',
    'output per worker rising;more units produced per hour worked;the same output being made with fewer staff hours;workers producing more each day with the same inputs']);


classify('6.1.1','','Which effect of national specialisation is illustrated by',['Economies of scale','Dependence on one export','Greater expertise','Exposure to import disruption'],[
    'a larger export industry lowering average production costs;increased output spreading fixed costs across more units;a country’s firms obtaining bulk discounts after expanding production;higher export orders lowering costs per unit',
    'a country losing most export revenue after the world price of its main crop falls;foreign earnings depending heavily on a single mineral;a country’s currency receipts relying on one export industry;one main export accounting for most trade earnings',
    'workers developing advanced skills through experience in one industry;firms becoming better at a production task with practice;a specialised industry developing technical knowledge;experienced staff making fewer errors in a repeated process',
    'a shortage of imported food after foreign suppliers stop deliveries;a country unable to obtain overseas medical supplies during a shipping strike;buyers unable to replace imports after a border closure;local factories running short of imported parts when trade is interrupted']);
  family('6.1.2',i=>{
    const changes=[
      ['cheaper imports of household goods','Consumers','Domestic producers competing with imports','Consumers pay less while producers face greater competition.'],
      ['the removal of a foreign tariff on the country’s manufactured exports','Exporters','Firms competing with these exporters abroad','Local exporters can sell abroad on better terms and foreign rivals face more competition.'],
      ['lower barriers to imported factory machinery','Domestic firms buying machinery','Domestic firms making competing machinery','An importer can purchase inputs more cheaply while local producers face foreign competition.'],
      ['the removal of an import quota on dairy products','Buyers of dairy products','Domestic producers competing with imported dairy products','A larger range of supply can benefit buyers and increase competition for domestic producers.'],
      ['cheaper imports of clothing','Clothing consumers','Domestic clothing producers','Consumers can pay lower prices while producers face increased competition.'],
      ['lower trade barriers on imported components','Local firms using imported components','Local makers of competing components','Cheaper imported inputs help firms that use them, while their domestic suppliers face more competition.']
    ];
    const [event,a,b,why]=at(changes,i);
    return paired('Which groups are most likely to gain and lose from '+event+'?', ['Likely to gain','Likely to lose'],[a,b,b,a],why);
  });
  classify('6.2.1','','What aspect of globalisation is shown by',['Trade in goods','Cross-border investment','Movement of labour','Trade in services'],[
    'a country importing machine tools;a furniture maker selling tables overseas;a farm selling wheat to foreign households;a retailer ordering clothes from abroad',
    'a manufacturer building a long-term factory overseas;a foreign company buying a controlling stake in a local firm;a corporation setting up a branch in another country;a multinational funding a new overseas distribution centre',
    'engineers moving abroad to work;a nurse taking a job in another country;farm staff migrating abroad for paid work;workers relocating to another country to take employment',
    'a consultancy selling advice to a client abroad;a foreign visitor paying for accommodation;a company paying a foreign firm to design a website;a university charging a fee to teach an overseas student online']);
  classify('6.2.2','','Which factor encouraging globalisation is described by',['Lower transport costs','Better communications','Reduced trade barriers','Improved factor mobility'],[
    'cheaper container shipping;lower air freight rates;more efficient cargo handling reducing freight charges;cheaper rail freight across borders',
    'video calls allowing project teams to collaborate across borders;faster broadband linking offices abroad;better internet making international services easier to sell;reliable digital networks connecting customers and firms',
    'a fall in tariffs on imports;the removal of import quotas;two countries removing taxes on goods traded between them;governments ending a restriction on imports',
    'countries recognising one another’s work qualifications;a regional agreement allowing people to work abroad;abolishing a restriction on workers taking jobs in neighbouring countries;making it easier for workers to obtain overseas work permits']);
  family('6.2.3',(i,next)=>{
    const host=at(countries,i), home=at(countries,i+1), jobs=number(next,3,13)*100, seed=number(next,18,49);
    return yesNo('A firm headquartered in '+home+' opens a factory in '+host+'. It creates '+jobs+' new local jobs and transfers $'+seed+'m of its profits back to its headquarters. Which economy is the host?',
      [host,home],true,false,'The host economy is where the foreign firm operates. The home economy is where it is based.');
  });
  classify('6.2.4','','Which trade restriction is illustrated by',['Tariff','Import quota','Embargo','Subsidy'],[
    'an 8% tax charged on imported shoes;a $2 tax on every imported steel bar;a customs duty charged on foreign apples;a tax on each imported tonne of wheat',
    'a ceiling on the number of foreign cars allowed in each year;a limit on how much imported rice can enter;a customs limit on imports of cheese;a fixed annual limit on the quantity of imported boats',
    'a complete ban on imports from a specified country;a prohibition on trading certain goods with a country;a government stopping all imports of a particular product from one country;a complete ban on selling a specified product to another country',
    'a payment to domestic producers for each unit made;a government grant that lowers a local firm’s costs;state payments covering part of a producer’s operating costs;a payment given to local farmers to reduce production costs']);
  family('6.2.6',(i,next)=>{
    const e=number(next,22,60), p=number(next,14,40), a=number(next,2,6), before=e+a, after=e-a;
    return numeric('The table shows the domestic market for '+at(markets,i)+'. What is the fall in the volume of imports after a tariff raises the price?',
      [3*a,4*a,a,2*a],
      'Imports are domestic demand minus domestic supply. They fall from '+(before-(e-3*a))+' to '+(after-(e-2*a))+' units.',
      {data:table(['','Domestic price ($)','Domestic demand','Domestic supply'],[['Before',p,before,e-3*a],['After',p+a,after,e-2*a]])});
  });
  family('6.3.1',(i,next)=>{
    const rate=number(next,2,7), base=number(next,11,59)*rate, reverse=i%2===0;
    const col=[base*rate,base/rate,base+rate,base-rate], correct=reverse?0:1;
    return numeric('One US dollar buys '+rate+' lira. How much is '+base+(reverse?' US dollars worth in lira?':' lira worth in US dollars?'),
      [col[correct],...col.filter((_,k)=>k!==correct)],reverse?'Multiply the dollar amount by '+rate+'.':'Divide the lira amount by '+rate+'.');
  });
  family('6.3.3',(i,next)=>{
    const up=i%2===0, demand=Math.floor(i/2)%2===0, [a,b]=at([['lira','US dollar'],['peso','euro'],['ringgit','Singapore dollar'],['baht','US dollar'],['rand','British pound']],Math.floor(i/4));
    const {fig,direction,curve}=marketShift(i,next,'Quantity of '+a,b+' per '+a,['',demand?'Demand':'Supply',up?1:-1]);
    const key=demand===up;
    return paired('The exchange rate is floating. The market for the '+a+' moves from E₁ to E₂. What happens to this currency and why?',
      ['Change in value','Initial shift'],[key?'Appreciates':'Depreciates',curve+' shifts '+(direction>0?'right':'left'),key?'Depreciates':'Appreciates',
        (demand?'Supply':'Demand')+' shifts '+(direction>0?'right':'left')],
      'The '+curve.toLowerCase()+' curve shifts '+(direction>0?'right':'left')+'. The exchange rate, measured on the vertical axis, '+(key?'rises':'falls')+'.',
      {graph:fig});
  });
  family('6.3.4',(i,next)=>{
    const a=number(next,2,8), gain=number(next,1,4), up=i%2===0, old=up?a:a+gain, now=up?a+gain:a, amt=old*now*number(next,5,40), exportPrice=i%3===0;
    const good=at(markets,i);
    if(exportPrice) {
      const price=amt/now;
      return numeric('A firm exports '+good+'. Its price stays at '+amt+' lira. The exchange rate changes from '+old+' lira per US dollar to '+now+' lira per dollar. What is the new dollar price?',
        [price,amt/old,amt*now,amt], 'Divide the price in lira by the new number of lira per dollar.');
    }
    return numeric('A shop imports '+good+' at a fixed price of $'+amt+' from the US. The exchange rate moves from '+old+' to '+now+' lira per US dollar. What is the new cost in lira?',
      [amt*now,amt*old,amt/now,amt], 'Multiply the dollar price by the new number of lira per dollar.');
  });
  classify('6.4.1','','Which current account component includes',['Trade in goods','Trade in services','Primary income','Secondary income'],[
    'a country exporting cars;a country importing crude oil;a country exporting wheat;a country importing machine parts',
    'foreign visitors paying for hotel rooms;a company selling accountancy services overseas;a foreign client paying local architects;a domestic firm purchasing overseas insurance',
    'investment dividends received from abroad;interest earned on a foreign bond;profit transferred home by a firm’s foreign subsidiary;interest paid to foreign investors',
    'workers sending personal remittances overseas;an unconditional grant sent to another government;a gift sent by a household to a relative abroad;current foreign aid received without payment in return']);
  family('6.4.2',(i,next)=>{
    const values=[number(next,5,48),number(next,5,48),number(next,3,18),number(next,3,18)];
    const k=i%4, balances=values.map((n,j)=>n*((k+j)%3===0?-1:1));
    const sum=balances.reduce((a,b)=>a+b), trade=balances[0]+balances[1];
    const want=i%2===0;
    return numeric('The table shows international transactions for '+at(countries,i)+'. What was the '+(want?'current account balance':'balance of trade in goods and services')+' ($bn)?',
      [want?sum:trade,want?trade:sum,want?-sum:-trade,balances[0]], want?'Add all four balances.':'Add the goods balance to the services balance.',
      {data:table(['Component','Balance ($bn)'],['Goods','Services','Primary income','Secondary income'].map((name,k)=>[name,balances[k]]))});
  });
  family('6.4.2',(i,next)=>{
    const b=number(next,12,26), g=number(next,5,9), loss=number(next,2,4), order=i%2===0;
    const exports=order?[b,b+g,b+2*g,b+3*g]:[b,b+g,b+g+loss,b+g];
    const imports=order?[b+g,b+g+loss,b+g*2+loss,b+2*g]:[b+g,b+g+loss,b+2*g,b+3*g];
    return choice('The chart shows the value of a country’s exports and imports. In which year is the '+(order?'trade balance in surplus':'trade deficit largest')+'?',
      [order?'Year 4':'Year 4','Year 1','Year 2','Year 3'],
      order?'Exports exceed imports only in year 4.':'Year 4 has the largest gap with imports higher than exports.',
      {graph:graph('Year','Trade ($bn)',[],[],{bars:{labels:['Year 1','Year 2','Year 3','Year 4'],series:[{label:'Exports',values:exports},{label:'Imports',values:imports}]}})});
  });
  family('6.4.2',i=>{
    const events=[
      ['households spend more on foreign holidays','Service imports increase','Goods imports increase','Service exports increase','Primary income credits increase','Spending abroad by residents is recorded as an import of services.'],
      ['more overseas tourists visit the country','Service exports increase','Goods exports increase','Service imports increase','Secondary income credits increase','Spending by overseas visitors is recorded as an export of services.'],
      ['domestic firms receive higher dividends from investments abroad','Primary income credits increase','Secondary income credits increase','Service exports increase','Goods exports increase','Dividends from foreign investments are primary income credits.'],
      ['domestic consumers switch from imported shoes to locally made shoes','Goods imports decrease','Service imports decrease','Goods exports decrease','Primary income credits decrease','Replacing purchases from abroad reduces goods imports.'],
      ['domestic incomes fall and households buy fewer foreign-made electronic goods','Goods imports decrease','Service imports decrease','Goods exports decrease','Secondary income credits decrease','Payments for foreign-made electronic goods are goods imports.'],
      ['the government makes a grant payment to another country for its current spending','Secondary income debits increase','Primary income debits increase','Service imports increase','Goods imports increase','Current transfers without payment in return are recorded in secondary income.']
    ];
    const [event,a,b,c,d,why]=at(events,i);
    return choice('What is the immediate effect on the current account when '+event+'?',[a,b,c,d],why);
  });


family('2.10.2', i => {
    const a = at(['flood defences','urban lighting','warning sirens','coastal protection','public libraries'], i);
    const b = at(['clothing shops','furniture manufacturers','restaurants','bookshops','repair firms'], Math.floor(i/5));
    return yesNo('Can these services be provided in a mixed economy?', ['Government-funded '+a,'Privately owned '+b],true,true,
      'A mixed economy uses private markets and government intervention. Both public provision and privately owned businesses can operate.');
  });
  family('2.10.1', i => {
    const a = at(['rail services','water supply','electricity','ferry services','bus services'], i);
    const b = at(['furniture','clothes','groceries','bicycles','books'], Math.floor(i/5));
    return choice('The state owns the provider of '+a+' while private firms compete to sell '+b+'. Which system is described?',
      ['Mixed economy','Pure market economy','Pure planned economy','Barter economy'],'The government and private firms both take part in allocating resources.');
  });
  family('3.6.1',i=>{
    const terms=['Fixed cost','Variable cost','Total cost','Average total cost','Average fixed cost','Average variable cost'];
    const clues=['cost unchanged when output varies in the short run','cost that changes with output','sum of fixed and variable costs','total cost per unit of output','fixed cost per unit of output','variable cost per unit of output'];
    const k=i%terms.length;
    return choice('Which term describes the '+clues[k]+'?', [terms[k],...terms.filter((_,j)=>j!==k).slice(0,3)], terms[k]+' means '+clues[k]+'.');
  });
  family('3.6.3',i=>{
    const a=i%2===0, good=at(markets,i);
    return choice('A firm calculates its '+(a?'total':'average')+' revenue from sales of '+good+'. What is it measuring?',
      [a?'Revenue from all sales':'Revenue per unit sold',a?'Revenue per unit sold':'Revenue from all sales','Cost of units sold','Profit from all sales'],
      a?'Total revenue is all the money the firm receives from selling its output.':'Average revenue is total revenue divided by the quantity sold.');
  });
  family('3.7.1',(i,next)=>{
    const a=at(['cafés','newsagents','bookshops','repair shops','market stalls','bicycle shops'],i), j=i%2;
    return paired('Many similar '+a+' enter a market previously served by one firm. Other things being equal, how are consumers likely to be affected?',
      ['Number of suppliers','Pressure on firms to improve quality'],['Rises','Rises','Falls','Falls'],
      'More sellers widen choice and give firms an incentive to improve quality.');
  });
  classify('4.2.2','','Which reason for government spending is shown by',['Public-good provision','Income redistribution','Increased productive capacity','Lower cyclical unemployment'],[
    'funding a national defence system;installing a public warning siren;paying for a local flood warning system',
    'paying means-tested transfers to low-income households;providing a cash benefit paid only to the poorest families;providing an income supplement for low-paid workers',
    'upgrading ports to allow more freight to be handled each day;financing vocational courses to raise worker skills;funding infrastructure to improve firms’ productive efficiency',
    'bringing forward purchases during a recession to raise total demand;increasing government purchases to replace lost demand in a slump;increasing spending to reverse a general fall in demand for workers']);
  classify('4.2.5','','Which measure is shown by',['Expansionary fiscal policy','Contractionary fiscal policy','Expansionary monetary policy','Contractionary monetary policy'],[
    'higher public spending at unchanged tax rates;lower income tax at unchanged expenditure;a rise in infrastructure spending with taxes held constant',
    'lower government spending at unchanged tax rates;higher income tax at unchanged expenditure;a rise in indirect tax designed to reduce spending',
    'a cut in policy interest rates to encourage borrowing;an increase in the money supply to encourage spending;cheaper central bank borrowing to stimulate demand',
    'higher policy interest rates to reduce borrowing;a reduction in the money supply to curb spending;higher interest rates designed to slow demand']);
  authored('4.2.4',[
    'What instruments does fiscal policy use?|Government spending and taxation|Interest rates and bank reserves|Import volume and export volume|Exchange rates and bank deposits|Fiscal policy changes government expenditure and taxes.',
    'Which action is an example of fiscal policy?|The government cuts spending.|Banks lend more to households.|A central bank raises interest rates.|An economy’s currency depreciates.|Changes to government expenditure are fiscal policy.'
  ]);
  authored('4.3.1',[
    'Which term describes the quantity of money available in an economy?|Money supply|Bank rate|Budget balance|National income|The money supply measures the stock of money.',
    'Which term describes a central bank changing interest rates to influence spending?|Monetary policy|Tax policy|Trade policy|Fiscal policy|Using interest rates to influence the economy is a monetary policy measure.'
  ]);
  family('4.3.3', i => {
    const reduce=i%2===0, effect=at(['Borrowing','Spending on consumer durables','Investment financed by loans','Total demand'],Math.floor(i/2));
    return paired('The central bank '+(reduce?'reduces':'raises')+' interest rates. What are the most likely effects in the short run?',
      [effect,'Demand-pull inflationary pressure'],[reduce?'Rises':'Falls',reduce?'Rises':'Falls',reduce?'Falls':'Rises',reduce?'Falls':'Rises'],
      (reduce?'Cheaper borrowing tends to increase spending and inflationary pressure.':'More expensive borrowing tends to reduce spending and inflationary pressure.'));
  });
  authored('4.4.1',[
    'What is the immediate purpose of supply-side policy?|Improve productive capacity or efficiency|Reduce lending by commercial banks|Lower demand for all imported goods|Increase economy-wide spending directly|Supply-side policy acts on how much or how efficiently the economy can produce.',
    'Which policy acts most directly on the economy’s productive capacity?|Improving workers’ skills|Lowering interest rates|Increasing unemployment benefits|Raising taxes on consumer spending|Better skills can increase output from the available labour force.'
  ]);
  family('4.5.1',(i,next)=>{
    const base=number(next,10,25)*10,k=i%4;
    const n=number(next,2,8)*10,g=number(next,2,7)*10;
    const rows=[['A',base,base+n],['B',base+n,base],['C',base+g,base+g],['D',base+g,base+g+n]];
    if(k%2===0) rows[3][2]=rows[3][1]-n;
    else rows[1][2]=rows[1][1]+n;
    return yesNo('Did these economies experience economic growth between the two years?', k%2===0?['A','D']:['B','C'],true,false,
      'Economic growth means an increase in real GDP.',
      {data:table(['Economy','Real GDP year 1 ($bn)','Real GDP year 2 ($bn)'],rows)});
  });
  family('4.5.4',(i,next)=>{
    const a=number(next,10,30)*100,g=number(next,6,22)*10;
    const rows=shuffle([['A',a,a+g,a+g*2],['B',a,a-g,a-g*2],['C',a,a-g,a+g],['D',a,a+g,a-g]],next);
    return choice('Which country experienced two consecutive quarters of falling real GDP?', ['B','A','C','D'],
      'Only B has lower output in quarter 2 than in quarter 1 and lower output again in quarter 3.',
      {data:table(['Country','Quarter 1 ($m)','Quarter 2 ($m)','Quarter 3 ($m)'],rows)});
  });
  authored('4.5.5',[
    'What can raise long-run economic growth by increasing labour productivity?|Improving relevant skills|Reducing factory maintenance|Discouraging business investment|Reducing occupational mobility|With more relevant skills workers can produce more output.',
    'An economy has substantial spare capacity. Which policy is most likely to raise real output in the short run?|Cutting income tax to raise spending|Reducing government purchases|Raising interest rates to curb demand|Reducing investment in public transport|With spare capacity, an increase in demand can raise real output.',
    'Which policy can reduce the environmental cost of economic growth?|Subsidising cleaner production methods|Reducing protection of rivers|Encouraging firms to burn more coal|Increasing subsidies for high emissions|Cleaner methods reduce damage per unit of output.'
  ]);
  family('4.6.1', i => {
    const states=['Working for pay','Seeking work and available to start','Retired and not seeking work','Studying full-time and not seeking work','Voluntarily caring for family and not seeking work','Working part-time for pay'];
    const a=i%6,b=(a+1+Math.floor(i/6)%5)%6;
    return yesNo('Which people are counted as part of the labour force?', [states[a],states[b]],a<2||a===5,b<2||b===5,
      'The labour force consists of people in employment plus people who are unemployed and actively available for work.');
  });
  family('4.6.4',i=>{
    const g=at(['textile workers','port employees','factory workers','shop assistants','hotel staff','printing workers'],i);
    return paired('Many '+g+' lose their jobs and start receiving unemployment benefits. What are the likely immediate effects?',
      ['Income tax receipts','Benefit expenditure'],['Falls','Rises','Rises','Falls'],
      'Job losses reduce taxable earnings while more people claim benefits.');
  });
  authored('4.6.5',[
    'Which policy is most directly aimed at reducing structural unemployment?|Training displaced workers for current vacancies|Discouraging investment in education|Increasing taxes to reduce national spending|Reducing information about jobs available|Retraining helps workers obtain the skills employers now need.',
    'Which policy is most directly aimed at reducing frictional unemployment?|Providing faster information about job vacancies|Increasing tariffs on imported goods|Increasing the cost of public transport|Reducing the supply of worker training|Better vacancy information helps people move into jobs sooner.',
    'Which policy could reduce cyclical unemployment during a recession?|Higher government spending on services|Higher interest rates on consumer loans|Higher income taxes on workers|Lower public purchases from firms|Public spending can raise aggregate demand when there is spare capacity.'
  ]);
  family('4.7.1',(i,next)=>{
    const a=number(next,8,16)*10,b=number(next,3,13), c=number(next,2,8);
    const k=i%2, values=k?[a,a+b,a+b-c]:[a,a+b,a+b+c];
    return yesNo('Did prices show inflation in each interval?', ['Year 1 to 2','Year 2 to 3'],true,!k,
      'Inflation means a rising general price level. A falling CPI indicates deflation.',
      {data:table(['Year','Consumer prices index'],values.map((n,j)=>[j+1,n]))});
  });
  family('4.7.4',i=>{
    const profiles=['A pension fixed in nominal terms','Cash held without interest','Pay fixed in nominal terms','An unchanged monthly cash benefit'];
    const a=at(profiles,i);
    const b=at(['A loan with a fixed nominal principal','A shop’s debt at a fixed nominal sum','A bond’s unchanged nominal face value'],Math.floor(i/4));
    return paired('The price level rises. What happens to the real purchasing power of the following fixed nominal amounts?',
      [a,b],['Falls','Falls','Rises','Rises'],'An unchanged sum buys fewer goods when the general price level rises.');
  });
  family('4.7.5',i=>{
    const c=at(countries,i);
    return choice(c+' faces high demand-pull inflation. Which change is likely to reduce it in the short run?',
      ['A rise in interest rates','A fall in income tax rates','A rise in government spending','A fall in the cost of obtaining credit'],
      'Higher interest rates discourage borrowing and spending, reducing pressure on prices.');
  });
  family('6.2.6',(i,next)=>{
    const p=number(next,10,34), k=number(next,1,5);
    return paired('A tariff raises the price of '+at(markets,i)+' from $'+p+' to $'+(p+k)+'. Demand and domestic supply curves are unchanged. What will usually happen?',
      ['Domestic quantity supplied','Domestic quantity demanded'],['Rises','Falls','Falls','Rises'],
      'A higher product price raises quantity supplied and lowers quantity demanded along the original curves.');
  });
  family('6.3.2',i=>{
    const good=at(markets,i), c=at(countries,Math.floor(i/markets.length)), shipping=i%2;
    return yesNo('Would these transactions increase demand for '+c+'’s currency in a floating market?',
      ['Overseas firms buy '+c+'’s '+good,c+(shipping?'’s tourists pay for hotels overseas':' imports '+good+' from abroad')],true,false,
      'When foreign buyers need to pay for domestic exports, demand for the exporter’s currency rises. Residents buying abroad supply domestic currency in exchange for foreign currency.');
  });
  family('6.4.4',i=>{
    const good=at(markets,i);
    return paired('A country wants to reduce a persistent current account deficit caused by low exports of '+good+'. Which policy combination would most directly improve export competitiveness?',
      ['Productivity of exporters','Production costs per unit'],['Raise','Lower','Reduce','Raise'],
      'Higher productivity and lower unit costs can allow exporters to offer more competitive prices.');
  });



  authored('6.2.5', [
    'Why might a country temporarily protect a newly established domestic industry?|To give firms time to lower their costs|To remove all competition among domestic firms|To increase imports of the same product|To reduce the industry’s sales at home|Temporary protection can allow a young industry to develop skills and scale before facing foreign competition.',
    'What is a reason for imposing an anti-dumping tariff?|To reduce harm from imports sold at unusually low prices|To ensure all firms can import more cheaply|To increase the market share of foreign firms|To make exports cheaper in foreign currencies|An anti-dumping tariff may protect domestic firms from imports dumped at low prices.'
  ]);
  authored('6.4.3', [
    'A current account deficit grows because consumers replace local goods with imports. What is the likely effect on local producers of those goods?|Demand for their products falls.|Their sales rise in foreign markets.|Their selling costs must fall.|They receive more overseas investment.|Switching to imports leaves less demand for domestic production in the affected industries.',
    'Export receipts increase and create a current account surplus. What is the likely effect in a floating exchange-rate system?|Upward pressure on the currency|Downward pressure on the currency|A legally fixed exchange rate|A sharp fall in demand for the currency|A rise in export receipts can increase demand for the domestic currency.'
  ]);
family('1.1.2',(i,next)=>{
    const [first,second]=at(goods,i), staff=number(next,2,18), machines=number(next,2,12);
    const options=['Produce '+first.toLowerCase()+' rather than '+second.toLowerCase(),
      'Use '+staff+' workers and '+machines+' machines','Sell the output to local schools','Set up a stall at a new site'];
    const k=i%3, selected=options[k];
    return choice('Which decision addresses '+['what to produce','how to produce','who to produce for'][k]+'?', [selected,...options.filter((_,j)=>j!==k)],
      ['The decision determines the product made.','The choice determines the combination of inputs.','The decision determines the group receiving the product.'][k]);
  });
  family('1.1.1',(i,next)=>{
    const scenarios=[
      ['a hospital','nurses','surgeries','urgent appointments'],['a depot','vans','deliveries','collections'],
      ['a library','staff','after-school sessions','weekend classes'],['a bakery','ovens','orders for bread','orders for cakes'],
      ['a farm','workers','fields to clear','fields to sow'],['a school','classrooms','clubs','scheduled lessons'],
      ['a town','road crews','roads to inspect','roads to repair'],['a print shop','printers','posters to print','books to print'],
      ['a rail company','trains','departures on local routes','departures on express routes'],['a theatre','rooms','rehearsals','auditions']
    ];
    const [actor,input,a,b]=at(scenarios,i), x=number(next,4,12), y=number(next,5,13), cap=Math.floor((x+y)*.7);
    return numeric('On the same morning, '+actor+' needs '+x+' '+input+' for '+a+' and '+y+' for '+b+'. Only '+cap+' '+input+' are available. How many additional '+input+' would allow it to meet both demands?',
      [x+y-cap,x+y,cap,Math.abs(x-y)], 'Total demand for the resource is '+(x+y)+'. Only '+cap+' are available, leaving a shortfall of '+(x+y-cap)+'.');
  });
  family('1.3.1',(i,next)=>{
    const [left,right]=at(goods,i), slots=number(next,4,12), a=number(next,3,14), b=number(next,4,15), k=i%2;
    const inputs=k?left:right, forgone=k?right:left, rate=k?b:a, other=k?a:b;
    return numeric('A workshop has '+slots+' machine hours. Each hour can produce '+a+' units of '+left.toLowerCase()+' or '+b+' units of '+right.toLowerCase()+'. It uses all the hours to make '+inputs.toLowerCase()+'. How many units of '+forgone.toLowerCase()+' are forgone?',
      [rate*slots,other*slots,rate,slots*(a+b)], 'The alternative uses all '+slots+' hours at '+rate+' units an hour.');
  });
  family('1.4.3',(i,next)=>{
    const [x,y]=at(goods,i), a=number(next,6,19)*5,b=number(next,13,31)*5, d=number(next,2,4)*5;
    const data=[[0,b],[a,b-d],[2*a,b-3*d],[3*a,b-6*d]];
    if(data.at(-1)[1] < 0) return;
    const k=i%3, gain=data[k+1][0]-data[k][0], lost=data[k][1]-data[k+1][1];
    return numeric('The table gives efficient production combinations. What is the opportunity cost in units of '+y.toLowerCase()+' of increasing output of '+x.toLowerCase()+' from '+data[k][0]+' to '+data[k+1][0]+'?',
      [lost,gain,d*6,data[k][1]], 'Compare the two rows. Output of '+y.toLowerCase()+' falls by '+lost+' units.',
      {data:table([x+' (units)',y+' (units)'],data)});
  });
  family('1.4.4',(i,next)=>{
    const [x,y] = at(goods,i), a=number(next,9,20)*10, b=number(next,8,16)*10;
    const k=i%4;
    const changes=['Productivity rises in both industries.','Productive capacity falls in both industries.',
      'Productivity rises only in '+x.toLowerCase()+'.','Productivity rises only in '+y.toLowerCase()+'.'];
    const shapes=[[1.25,1.25],[.75,.75],[1.25,1],[1,1.25]].map(([u,v])=>graph(x,y,[ppf('PPC₁',a,b),ppf('PPC₂',a*u,b*v)]));
    const order=[k,...[0,1,2,3].filter(j=>j!==k)];
    return choice(changes[k]+' Which diagram shows the resulting shift of the production possibility curve?',
      order.map(j=>'Diagram '+(j+1)), 'The new intercepts show how the maximum output of each good changes.',
      { optionGraphs:order.map(j=>shapes[j]) });
  });
  family('2.5.1',(i,next)=>{
    const events=['Consumers’ preference for '+at(markets,i)+' increases.','The price of a complement to '+at(markets,i)+' rises.',
      'The cost of producing '+at(markets,i)+' falls.','A tax is levied on each unit of '+at(markets,i)+' sold.'];
    const k=Math.floor(i/2)%4, step=number(next,2,4), sets=[['Demand',1],['Demand',-1],['Supply',1],['Supply',-1]];
    const p=21+i%5,e=27+i%6;
    const shapes=sets.map(([curve,direction])=>{
      const isDemand=curve==='Demand', d=step*direction;
      return graph('Quantity','Price', [upward(isDemand?'S':'S₁',e,p),downward(isDemand?'D₁':'D',e,p),
        isDemand?downward('D₂',e+2*d,p):upward('S₂',e+2*d,p)]);
    });
    const order=[k,...[0,1,2,3].filter(j=>j!==k)];
    return choice(events[k]+' Which diagram shows the change?',order.map(j=>'Diagram '+(j+1)),
      sets[k][0]+' shifts '+(sets[k][1]>0?'to the right':'to the left')+' while the other curve stays unchanged.',
      {optionGraphs:order.map(j=>shapes[j])});
  });
  family('5.1.2',(i,next)=>{
    const high=number(next,10,14)*10, fall=number(next,5,12), lower=number(next,3,7)*10;
    const items=[[1,lower,high],[2,lower-fall,high+2*fall]];
    return paired('The table shows real incomes for two households in '+at(countries,i)+'. What does the information show for these two households?',
      ['Lower-income household’s income','Gap between the two incomes'],['Fell','Widened','Rose','Narrowed'],
      'The lower income falls, while the higher income rises, increasing the gap.',
      {data:table(['Year','Lower income ($ hundred)','Higher income ($ hundred)'],items)});
  });
  family('5.2.3',(i,next)=>{
    const before=number(next,4,14)*100, inc=number(next,2,10)*100, k=i%2, a=number(next,5,11)*10;
    const b=k?before+inc:before, after=b+a;
    const threshold=before+inc/2;
    return yesNo('A poverty line is set at $'+threshold+' a month. Is household '+at(['A','B','C','D'],i)+' below the poverty line in each period?',
      ['Before the transfer','After the transfer'],b<threshold,after<threshold,
      'Compare income in each period with the same absolute poverty line.',
      {data:table(['Period','Monthly household income ($)'],[['Before transfer',b],['After transfer',after]])});
  });
  family('5.3.1',(i,next)=>{
    const p=number(next,4,19)*1000, b=number(next,5,20), d=number(next,2,4);
    const change=b-d;
    return numeric('In a population of '+p+' people, there are '+(p*b/1000)+' births and '+(p*d/1000)+' deaths in one year. What is the rate of natural increase per thousand people?',
      [change,-change,b+d,b], 'Subtract deaths from births, divide by total population, then multiply by 1,000.');
  });
  family('5.3.2',(i,next)=>{
    const start=number(next,400,720), inflow=number(next,20,46), loss=number(next,4,19), other=number(next,47,70);
    const years=[[1,start],[2,start+inflow],[3,start+inflow-loss],[4,start+inflow-loss+other]];
    return numeric('The graph shows '+at(countries,i)+'’s population. By how many thousand did the population fall from year 2 to year 3?',
      [loss,inflow,other,inflow-loss], 'Subtract the population in year 3 from the population in year 2.', { graph:graph('Year','Population (thousands)',[line('',years)],[],{ticks:years,minY:start-20}) });
  });
  family('5.4.1',(i,next)=>{
    const f=number(next,31,59), m=number(next,11,20), k=i%3;
    const values=shuffle([f,f+m,f-m,f+2*m],next), names=shuffle(countries,next).slice(0,4);
    const rows=names.map((name,j)=>[name,values[j],f+m+j,f-m+j]);
    const targets=['saving','investment','healthcare'], headings=['National saving ($bn)','Investment ($bn)','Health spending ($bn)'];
    const best=rows.reduce((a,b)=>a[k+1]>b[k+1]?a:b)[0];
    return choice('Which country recorded the highest value for '+targets[k]+'?', [best,...names.filter(n=>n!==best)],
      'Compare the numbers in the '+headings[k].split(' (')[0].toLowerCase()+' column.', {data:table(['Country',...headings],rows)});
  });


  function collect(chapter, limit = Infinity) {
    const subset = families.filter(entry => Number(entry.outcome[0]) === chapter + 1);
    const queues = subset.map(() => []);
    const unique = new Set();
    for (let cycle = 0; cycle < 220 && unique.size < limit * 2; cycle++) {
      subset.forEach(({outcome, build, id}, k) => {
        const raw = build(cycle, random(99173 + id * 67271 + cycle * 939193));
        if (!raw || new Set(raw.options).size !== 4 || raw.options.some(option => !option)) return;
        const key = JSON.stringify([raw.q, raw.data, raw.graph, raw.columns, raw.optionGraphs, [...raw.options].sort()]);
        if (unique.has(key)) return;
        unique.add(key);
        queues[k].push({ ...raw, outcome, variantKey: 'paper1-' + id });
      });
    }
    const grouped = [], order = shuffle(queues, random(chapter + 803));
    for (let i = 0; grouped.length < limit; i++) {
      const row = shuffle(order.map(queue => queue[i]).filter(Boolean), random(chapter * 443 + 5397 + i * 4559));
      if (!row.length) break;
      grouped.push(...row);
    }
    return grouped.slice(0, limit);
  }
  function format(raw, id, answer, next) {
    const order = shuffle([1,2,3], next);
    order.splice(answer, 0, 0);
    const { outcome, options, rows, optionGraphs, ...content } = raw;
    const [chapter, part] = outcome.split('.').map(Number);
    return { ...content, id, c: chapter - 1, chapter: chapters[chapter - 1][0], topic: chapter + '.' + part,
      topicName: chapters[chapter - 1][part], outcome, paper: '1', type: 'MCQ', marks: 1,
      options: optionGraphs ? order.map((_,k) => 'Diagram '+letters[k]) : order.map(k => options[k]),
      ...(rows ? { rows: order.map(k => rows[k]) } : {}),
      ...(optionGraphs ? { optionGraphs:order.map(k => optionGraphs[k]) } : {}),
      answer, scheme: 'Award 1 mark for option ' + letters[answer] + '.' };
  }
  const perMock = [5, 9, 8, 8, 5, 5];
  const count = 50;
  const dataQuestions = [2, 4, 4, 4, 4, 2];
  const hasStimulus = q => Boolean(q.data || q.graph || q.optionGraphs);
  function firstEdition() {
    const pools = perMock.map((n, c) => collect(c, 650 + n * count));
    const practice = pools.flatMap((pool, c) => {
      const next = random(14276 + c * 731);
      const keys = shuffle(Array.from({length: 500}, (_, i) => i % 4), next);
      return pool.slice(0, 500).map((item, i) => format(item, '0455-2027-P1-CH' + (c+1) + '-' + (i+1), keys[i], next));
    });
    const mockPools = pools.map(pool => {
      const unused = pool.slice(500);
      return [unused.filter(hasStimulus), unused.filter(q => !hasStimulus(q))];
    });
    const mocks = Array.from({length: count}, (_, i) => {
      const next = random(75685 + i * 997);
      const keys = shuffle(Array.from({length: 40}, (_, k) => k % 4), next);
      return mockPools.flatMap(([stimulus, other], c) => {
        const reads = dataQuestions[c], short = perMock[c] - reads;
        const items = [...stimulus.slice(i*reads, (i+1)*reads), ...other.slice(i*short, (i+1)*short)];
        if (items.length !== perMock[c]) throw new Error('Not enough questions for Paper 1 form ' + (i+1));
        return shuffle(items, next);
      })
        .map((item, k) => format(item, '0455-2027-P1-FORM-' + (i+1) + '-' + (k+1), keys[k], next));
    });
    return {practice,mocks};
  }
  const hasDiagram = q => Boolean(q.graph || q.optionGraphs);
  const isText = q => !(hasStimulus(q) || q.rows);
  const textKey = q => JSON.stringify([q.q, [...q.options].sort()]);

  function spreadMockFormats(papers) {
    const diagramCounts = papers.map(paper => paper.filter(hasDiagram).length);
    const total = diagramCounts.reduce((sum, n) => sum + n, 0);
    const each = Math.floor(total / papers.length);
    const extra = total % papers.length;
    const ranked = papers.map((_, i) => i).sort((a, b) => diagramCounts[b] - diagramCounts[a]);
    const targets = papers.map(() => each);
    for (const i of ranked.slice(0, extra)) targets[i]++;

    // Trade equal-key questions in the same chapter so both forms keep their
    // chapter mix, key distribution, and original question IDs.
    for (const [i, paper] of papers.entries()) {
      while (diagramCounts[i] < targets[i]) {
        let moved = false;
        for (const j of ranked) {
          if (diagramCounts[j] <= targets[j]) continue;
          const source = papers[j];
          const slot = paper.findIndex(item => !isText(item) && !hasDiagram(item) &&
            source.some(other => hasDiagram(other) && other.c === item.c && other.answer === item.answer));
          if (slot === -1) continue;
          const item = paper[slot];
          const donor = source.findIndex(other => hasDiagram(other) && other.c === item.c && other.answer === item.answer);
          [paper[slot], source[donor]] = [source[donor], item];
          diagramCounts[i]++;
          diagramCounts[j]--;
          moved = true;
          break;
        }
        if (!moved) throw new Error('Could not even out Paper 1 diagrams across mocks');
      }
    }
    return papers.map((paper, i) => {
      const next = random(1703 + i * 673);
      const diagrams = paper.filter(hasDiagram);
      const tables = paper.filter(q => !hasDiagram(q) && !isText(q));
      const prose = paper.filter(isText);
      const extras = new Set(shuffle([0, 1, 2, 3], next).slice(0, diagrams.length - 4));
      const masks = ['TVVTVTTVTV', 'TTVTVVTVTV', 'TVTVTTVVTV', 'TVTVTVVTTV'];
      return [0, 1, 2, 3].flatMap(block => {
        const mask = masks[Math.floor(next() * masks.length)];
        const order = next() < 0.5 ? [...mask] : [...mask].reverse();
        const diagramPositions = extras.has(block) ? [1, 3] : [1 + Math.floor(next() * 3)];
        let visualIndex = 0;
        return order.map(kind => kind === 'T' ? prose.shift() :
          diagramPositions.includes(visualIndex++) ? diagrams.shift() : tables.shift());
      });
    });
  }

  // Keep the first-edition questions addressable so saved answers and timed attempts
  // retain the exact stem, options and key that the learner originally saw.
  let cached;
  function build() {
    if (cached) return cached;
    const original = firstEdition();
    const originals = [...original.practice, ...original.mocks.flat()];
    const used = new Set(originals.filter(isText).map(textKey));
    const spares = chapters.map((_, chapter) => collect(chapter).filter(isText));
    function takeText(item, next) {
      const candidates = spares[item.c];
      const available = q => !used.has(textKey(q));
      const raw = candidates.find(q => q.outcome === item.outcome && available(q)) ?? candidates.find(available);
      if (!raw) return null;
      used.add(textKey(raw));
      return format(raw, item.id + '-TEXT', item.answer, next);
    }
    function rebalance(items, target, seed, keepCoverage = false) {
      const next = random(seed);
      const result = items.slice();
      let remaining = target - items.filter(isText).length;
      const diagrams = items.filter(hasDiagram).length;
      let diagramReplacements = Math.round(diagrams * remaining / (items.length - target));
      diagramReplacements = Math.min(Math.max(0, diagrams - 1), Math.max(0, diagramReplacements));
      const topics = new Map();
      for (const {outcome} of items) topics.set(outcome, (topics.get(outcome) ?? 0) + 1);
      const order = shuffle(items.map((_, i) => i), next);
      for (const index of [...order.filter(i => hasDiagram(items[i])), ...order.filter(i => !hasDiagram(items[i]))]) {
        if (remaining <= 0) break;
        const item = items[index];
        const diagram = hasDiagram(item);
        if (isText(item) || (diagram && diagramReplacements <= 0) || (keepCoverage && topics.get(item.outcome) <= 1)) continue;
        const replacement = takeText(item, next);
        if (!replacement) continue;
        result[index] = replacement;
        topics.set(item.outcome, topics.get(item.outcome) - 1);
        topics.set(replacement.outcome, (topics.get(replacement.outcome) ?? 0) + 1);
        remaining--;
        if (diagram) diagramReplacements--;
      }
      if (remaining !== 0) throw new Error('Could not balance the Paper 1 text and visual questions');
      return result;
    }

    const practice = chapters.flatMap((_, chapter) => {
      const items = rebalance(original.practice.filter(q => q.c === chapter), 250, 1321 + chapter * 997, true);
      const text = items.filter(isText), visual = items.filter(q => !isText(q));
      return text.flatMap((item, i) => [item, visual[i]]);
    });
    const mocks = spreadMockFormats(original.mocks.map((paper, i) => rebalance(paper, 20, 2417 + i * 997)));
    const active = [...practice, ...mocks.flat()];
    const byId = new Map([...originals, ...active].map(item => [item.id, item]));
    const currentPracticeIds = new Set(practice.map(item => item.id));
    cached = { practice, mocks, byId, currentPracticeIds };
    return cached;
  }
  function mixedPaper() {
    const {practice,mocks} = build();
    const source = mocks[Math.floor(Math.random()*mocks.length)];
    const used = new Set(), familiesUsed = new Set();
    const shape = q => [Boolean(q.graph || q.optionGraphs),Boolean(q.data),Boolean(q.rows)].join('-');
    return source.map(template => {
      const candidates = practice.filter(q=>q.c===template.c && q.answer===template.answer && !used.has(q.id));
      const pool = candidates.filter(q=>shape(q)===shape(template) && !familiesUsed.has(q.variantKey));
      const sameFormat = candidates.filter(q=>isText(q)===isText(template) && hasDiagram(q)===hasDiagram(template));
      const preferred = pool.length ? pool : sameFormat;
      const picked = preferred[Math.floor(Math.random()*preferred.length)];
      used.add(picked.id);
      familiesUsed.add(picked.variantKey);
      return picked;
    });
  }
  function topicCheck(topic) {
    return build().practice.find(q => q.topic===topic && !q.optionGraphs && q.why);
  }
  function archivedPractice(id) {
    const {byId, currentPracticeIds} = build();
    return currentPracticeIds.has(id) ? undefined : byId.get(id);
  }
  return { build, count, mixedPaper, topicCheck, isText, archivedPractice };
})();


// Fresh Class pack: Economics. Loaded by fresh-class.js only when the Class button is pressed.
window.FreshClass.register({
  id: 'economics',
  name: 'Economics',
  points: 'economics',
  theme: { bg: ['#03100a', '#0b2a1d'], accent: '#34d399', ink: '#effdf6', boss: '#f2b84b', glyph: '↗', motif: 'chart' },
  moves: ['Price Signal', 'Fiscal Stimulus', 'Invisible Hand'],
  bosses: [
    { name: 'The Stagflation Engine', attack: 'Price Spiral', look: 'machine', hp: 120, color: '#e0714f' },
    { name: 'The Asset Bubble Crystal', attack: 'Speculative Shard', look: 'crystal', hp: 170, color: '#8fd3ff' },
    { name: 'The Hyperinflation Hydra', attack: 'Wheelbarrow of Banknotes', look: 'blob', hp: 240, color: '#c9a3ff' },
  ],
  questions: [
    // The basic economic problem
    { t: 'Basic problem', q: 'What is the basic economic problem?', a: 'Wants are unlimited but resources are finite', w: ['Too much money is chasing too few goods', 'Prices are rising faster than wages', 'Governments spend more than they raise in tax'], why: 'Scarcity is the core of economics: because resources are limited and wants are not, every society must choose what to produce, how and for whom.' },
    { t: 'Basic problem', q: 'Sam revises all evening. Her next best alternative was a café shift paying $40. What is the opportunity cost of revising?', a: 'The $40 of wages forgone', w: ['Nothing, because revising is free', 'The cost of her revision books', 'The $40 plus every other activity she skipped'], why: 'Opportunity cost is the next best alternative given up, and only that one alternative, not every option missed.' },
    { t: 'Basic problem', q: 'A delivery van owned by a firm is an example of which factor of production?', a: 'Capital', w: ['Land', 'Labour', 'Enterprise'], why: 'Capital is a man-made good used to produce other goods and services, such as machinery, tools and vehicles.' },
    { t: 'Basic problem', q: 'What is the reward to the factor of production enterprise?', a: 'Profit', w: ['Rent', 'Wages', 'Interest'], why: 'Land earns rent, labour earns wages, capital earns interest and enterprise earns profit for organising the other factors and bearing risk.' },
    { t: 'Basic problem', q: 'What does a point inside a production possibility curve (PPC) show?', a: 'Some resources are unemployed or used inefficiently', w: ['Output that cannot be reached with current resources', 'All resources are fully and efficiently employed', 'The economy has just experienced economic growth'], why: 'Points on the PPC use all resources efficiently; a point inside means the economy could produce more of both goods.' },
    { t: 'Basic problem', q: 'Which would shift a country’s PPC outwards?', a: 'An improvement in technology', w: ['A rise in unemployment', 'A fall in the price of one good', 'Moving workers from one industry to another'], why: 'Better technology raises the productive capacity of the economy, so more of both goods can be made: the whole curve shifts out.' },
    { t: 'Basic problem', q: 'In a market economy, how are resources mainly allocated?', a: 'By the price mechanism', w: ['By government planners', 'By tradition and custom', 'By trade union agreements'], why: 'In a market economy, the interaction of demand and supply sets prices, and prices signal where resources should go.' },

    // Demand and supply
    { t: 'Demand & supply', q: 'What does a fall in the price of a good cause?', a: 'An extension of demand along the curve', w: ['A shift of the demand curve to the right', 'A contraction of demand along the curve', 'A shift of the supply curve to the left'], why: 'A change in the good’s own price causes a movement along the demand curve. A lower price means an extension (more is demanded).' },
    { t: 'Demand & supply', q: 'Which would shift the demand curve for tea to the right?', a: 'A rise in the price of coffee', w: ['A fall in the price of tea', 'A rise in the cost of picking tea', 'A new tax on tea producers'], why: 'Coffee is a substitute for tea, so dearer coffee pushes buyers towards tea at every price. The other options affect price or supply.' },
    { t: 'Demand & supply', q: 'Which would shift the supply curve of wheat to the left?', a: 'A drought that destroys part of the harvest', w: ['A government subsidy to wheat farmers', 'A fall in the market price of wheat', 'New, higher-yielding seed varieties'], why: 'A drought reduces how much can be supplied at every price. Subsidies and better seeds shift supply right; a price change moves along the curve.' },
    { t: 'Demand & supply', q: 'What exists when the market price is above the equilibrium price?', a: 'Excess supply (a surplus)', w: ['Excess demand (a shortage)', 'A stable equilibrium', 'A shift in demand'], why: 'Above equilibrium, sellers want to sell more than buyers want to buy, so unsold stock builds up and the price tends to fall.' },
    { t: 'Demand & supply', q: 'Demand for a good increases while supply is unchanged. What happens to equilibrium?', a: 'Price and quantity both rise', w: ['Price rises and quantity falls', 'Price falls and quantity rises', 'Price and quantity both fall'], why: 'Demand shifts right along an unchanged supply curve, so the new equilibrium is higher up: higher price and higher quantity.' },

    // Elasticity
    { t: 'Elasticity', q: 'The price of a good rises by 10% and quantity demanded falls by 25%. What is its PED?', a: '−2.5, so demand is price elastic', w: ['−0.4, so demand is price inelastic', '−1, so demand is unitary elastic', '−0.25, so demand is price inelastic'], why: 'PED = % change in quantity demanded ÷ % change in price = −25 ÷ 10 = −2.5. Ignoring the sign, it is above 1, so demand is elastic.' },
    { t: 'Elasticity', q: 'Demand for a product is price inelastic. What happens to total revenue if the firm raises its price?', a: 'Total revenue rises', w: ['Total revenue falls', 'Total revenue stays the same', 'Total revenue falls to zero'], why: 'With inelastic demand, quantity falls by a smaller percentage than price rises, so price × quantity goes up.' },
    { t: 'Elasticity', q: 'Which is likely to have the most price-elastic demand?', a: 'One particular brand of bottled water', w: ['Petrol for cars', 'Household electricity', 'Insulin for diabetics'], why: 'A single brand has many close substitutes, so buyers switch easily when its price rises. The others are necessities with few substitutes.' },
    { t: 'Elasticity', q: 'Why is the supply of fresh fruit usually price inelastic in the short run?', a: 'It takes a long time to grow more fruit', w: ['Fruit has many close substitutes', 'Consumers spend little on fruit', 'Fruit can easily be stored for years'], why: 'Supply can only respond to a higher price once new crops are grown, so in the short run quantity supplied barely changes.' },
    { t: 'Elasticity', q: 'Income rises by 10% and demand for bus travel falls by 5%. What type of good is bus travel here?', a: 'An inferior good (YED is negative)', w: ['A normal good (YED is positive)', 'A luxury good (YED is above 1)', 'A complementary good (XED is negative)'], why: 'YED = −5 ÷ 10 = −0.5. Negative income elasticity means people buy less as they get richer, which defines an inferior good.' },

    // Market failure and intervention
    { t: 'Market failure', q: 'Which is an example of a negative externality?', a: 'Noise from a nightclub disturbing nearby residents', w: ['A worker earning less than the average wage', 'A firm paying tax on its profits', 'A shopper paying a high price for a phone'], why: 'An externality is a cost or benefit to a third party outside the transaction. Residents bear the noise cost without being compensated.' },
    { t: 'Market failure', q: 'Why is street lighting a public good?', a: 'It is non-excludable and non-rival', w: ['It is always provided by private firms', 'It is both rival and excludable', 'It costs nothing at all to produce'], why: 'No one can be stopped from benefiting, and one person’s use does not reduce another’s, so private firms struggle to charge for it.' },
    { t: 'Market failure', q: 'Which is usually classed as a merit good?', a: 'Education', w: ['Cigarettes', 'Street lighting', 'Sugary drinks'], why: 'Merit goods are under-consumed in a free market because people underestimate their benefits, and they create positive externalities.' },
    { t: 'Market failure', q: 'A government sets a maximum price for rice below the equilibrium price. What is the likely result?', a: 'A shortage of rice', w: ['A surplus of rice', 'Higher revenue for rice farmers', 'An increase in rice supplied'], why: 'At a price below equilibrium, quantity demanded exceeds quantity supplied, so there is excess demand, often with queues or black markets.' },
    { t: 'Market failure', q: 'How does an indirect tax on a good affect the market diagram?', a: 'The supply curve shifts to the left', w: ['The demand curve shifts to the left', 'The supply curve shifts to the right', 'The demand curve shifts to the right'], why: 'The tax adds to producers’ costs at every output, so supply decreases, raising price and lowering quantity.' },

    // Microeconomic decision makers
    { t: 'Money & banking', q: 'Money used to compare the value of different goods is acting as a…', a: 'Unit of account', w: ['Medium of exchange', 'Store of value', 'Standard of deferred payment'], why: 'A unit of account gives a common measure of value, so a bike and a laptop can be compared in the same currency.' },
    { t: 'Money & banking', q: 'Which is a function of a central bank?', a: 'Issuing the country’s notes and coins', w: ['Giving mortgages to households', 'Running current accounts for shops', 'Selling insurance to firms'], why: 'Central banks issue currency, set interest rates, act as banker to the government and are lender of last resort. Commercial banks serve the public.' },
    { t: 'Money & banking', q: 'How does a rise in interest rates usually affect households?', a: 'They save more and borrow less', w: ['They save less and borrow more', 'They spend more on luxury goods', 'They take out more mortgages'], why: 'Higher rates increase the reward for saving and make loans more expensive, so spending tends to fall.' },
    { t: 'Workers & firms', q: 'What is collective bargaining?', a: 'A trade union negotiating pay and conditions for its members', w: ['A firm buying raw materials in bulk', 'Workers each negotiating their own pay', 'The government setting a national minimum wage'], why: 'Unions bargain on behalf of all members, giving workers more power than they would have negotiating alone.' },
    { t: 'Workers & firms', q: 'Why are surgeons usually paid more than cleaners?', a: 'Few people have the skills, so supply is low relative to demand', w: ['Surgeons work longer hours than every cleaner', 'Cleaning creates no value for the economy', 'Governments set surgeons’ pay by law'], why: 'Wages are set by demand and supply of labour. Long training limits the supply of surgeons, pushing their wage up.' },
    { t: 'Workers & firms', q: 'Which is a disadvantage of the division of labour for workers?', a: 'Work can become repetitive and boring', w: ['Workers become more skilled at their task', 'Output per worker rises', 'Less time is wasted switching between tasks'], why: 'Specialising in one small task raises productivity, but repetition can lower motivation and job satisfaction.' },
    { t: 'Workers & firms', q: 'Which is an internal economy of scale?', a: 'Bulk-buying discounts on raw materials', w: ['A new motorway built near the factory', 'Higher wages paid to all workers', 'Rising costs of managing a large firm'], why: 'Internal economies come from the firm’s own growth. Bulk buying cuts average cost; the motorway is external and the last option is a diseconomy.' },
    { t: 'Workers & firms', q: 'A firm has fixed costs of $500 and a variable cost of $5 per unit. What is the total cost of making 100 units?', a: '$1,000', w: ['$505', '$550', '$5,500'], why: 'Total cost = fixed cost + (variable cost per unit × output) = 500 + (5 × 100) = $1,000.' },
    { t: 'Workers & firms', q: 'A firm sells 200 units at $8 each. Its total costs are $1,200. What is its profit?', a: '$400', w: ['$1,600', '$800', '−$400'], why: 'Total revenue = 200 × $8 = $1,600. Profit = revenue − total cost = 1,600 − 1,200 = $400.' },
    { t: 'Workers & firms', q: 'A car maker merges with another car maker. What type of merger is this?', a: 'Horizontal', w: ['Vertical backward', 'Vertical forward', 'Conglomerate'], why: 'A horizontal merger joins two firms at the same stage of production in the same industry.' },

    // Government and the macroeconomy
    { t: 'Macroeconomy', q: 'What is inflation?', a: 'A sustained rise in the general price level', w: ['A rise in the price of one product', 'An increase in a country’s output', 'A fall in the value of exports'], why: 'Inflation is about the average level of prices over time, usually measured by a consumer price index.' },
    { t: 'Macroeconomy', q: 'A consumer price index rises from 120 to 126 in a year. What is the rate of inflation?', a: '5%', w: ['6%', '4.8%', '126%'], why: 'Inflation = (126 − 120) ÷ 120 × 100 = 6 ÷ 120 × 100 = 5%.' },
    { t: 'Macroeconomy', q: 'Which is most likely to cause cost-push inflation?', a: 'A sharp rise in world oil prices', w: ['A rise in consumer confidence', 'A cut in income tax', 'A fall in interest rates'], why: 'Dearer oil raises firms’ production costs, which they pass on as higher prices. The other options boost demand (demand-pull).' },
    { t: 'Macroeconomy', q: 'A labour force is 40 million and 2 million people are unemployed. What is the unemployment rate?', a: '5%', w: ['2%', '20%', '4.8%'], why: 'Unemployment rate = unemployed ÷ labour force × 100 = 2 ÷ 40 × 100 = 5%.' },
    { t: 'Macroeconomy', q: 'Coal miners lose their jobs as coal mining permanently declines. What type of unemployment is this?', a: 'Structural', w: ['Frictional', 'Seasonal', 'Cyclical'], why: 'Structural unemployment comes from long-term changes in the economy that leave workers’ skills mismatched with available jobs.' },
    { t: 'Macroeconomy', q: 'Which is an expansionary fiscal policy?', a: 'Cutting income tax', w: ['Raising interest rates', 'Reducing the money supply', 'Raising the rate of VAT'], why: 'Fiscal policy uses tax and government spending. Lower income tax raises disposable income and so aggregate demand.' },
    { t: 'Macroeconomy', q: 'To reduce demand-pull inflation, what would a central bank most likely do?', a: 'Raise interest rates', w: ['Cut interest rates', 'Increase government spending', 'Cut income tax'], why: 'Higher interest rates discourage borrowing and encourage saving, reducing aggregate demand and the pressure on prices.' },
    { t: 'Macroeconomy', q: 'When is a tax progressive?', a: 'When higher earners pay a higher percentage of their income', w: ['When everyone pays the same percentage of income', 'When lower earners pay a higher percentage', 'When it is charged on spending, not income'], why: 'A progressive tax takes a rising proportion of income as income rises, which helps reduce inequality.' },
    { t: 'Macroeconomy', q: 'Which is a supply-side policy?', a: 'Funding training schemes for workers', w: ['Raising interest rates', 'Cutting spending to reduce demand', 'Increasing the money supply'], why: 'Supply-side policies aim to raise the productive capacity of the economy, for example by improving workers’ skills.' },
    { t: 'Macroeconomy', q: 'What does real GDP measure?', a: 'The value of a country’s output adjusted for inflation', w: ['The value of output at current prices', 'Output divided by the population', 'The value of a country’s exports'], why: 'Real GDP removes the effect of price changes, so it shows whether the volume of output has actually grown.' },

    // Economic development
    { t: 'Development', q: 'Which three things does the Human Development Index (HDI) combine?', a: 'Life expectancy, education and income per head', w: ['GDP, inflation and unemployment', 'Exports, imports and the exchange rate', 'Population, birth rate and death rate'], why: 'HDI measures development more broadly than income alone, adding health (life expectancy) and education (years of schooling).' },
    { t: 'Development', q: 'What is absolute poverty?', a: 'Lacking enough income for basic needs such as food and shelter', w: ['Having less income than the national average', 'Earning less than the national minimum wage', 'Owning no property or savings at all'], why: 'Absolute poverty is about survival needs. Being poor compared with others in the same society is relative poverty.' },
    { t: 'Development', q: 'A country has a high birth rate and a falling death rate. What will happen to its population?', a: 'It will grow quickly', w: ['It will shrink steadily', 'It will stay roughly the same', 'It will age rapidly'], why: 'When births far exceed deaths there is a high natural increase, so the population grows quickly and stays young.' },

    // International trade
    { t: 'Trade', q: 'What is a tariff?', a: 'A tax on imported goods', w: ['A limit on the quantity of imports', 'A subsidy paid to exporters', 'A complete ban on imports'], why: 'A tariff raises the price of imports to protect domestic producers. A limit on quantity is a quota; a ban is an embargo.' },
    { t: 'Trade', q: 'The US dollar appreciates against the euro. What happens to the price of US exports in Europe?', a: 'They become more expensive in euros', w: ['They become cheaper in euros', 'Their euro price does not change', 'They become exempt from tariffs'], why: 'Each dollar now costs more euros, so European buyers pay more for US goods and may buy fewer of them.' },
    { t: 'Trade', q: 'Which is recorded under trade in goods in the current account?', a: 'A car exported to another country', w: ['A foreign tourist’s hotel bill', 'Dividends paid to foreign shareholders', 'Foreign aid given to another country'], why: 'A car is a physical good. Tourism is trade in services, dividends are primary income and aid is secondary income.' },
    { t: 'Trade', q: 'Why might a country specialise in producing a few goods?', a: 'It can produce them more efficiently and trade for the rest', w: ['It removes the need to import anything', 'It guarantees full employment', 'It protects the economy from world price changes'], why: 'Specialisation raises output and efficiency. The risk is over-dependence: a fall in world demand for those goods hits hard.' },
  ],
  activities: [
    {
      type: 'sort', title: 'Demand or supply?',
      prompt: 'Each event shifts one curve. Sort it into the curve it shifts.',
      groups: ['Shifts demand', 'Shifts supply'],
      items: [
        ['A rise in consumers’ incomes', 0], ['A successful advertising campaign', 0], ['A rise in the price of a substitute', 0],
        ['Tastes change in favour of the product', 0], ['A larger population', 0], ['A fall in the price of a complement', 0],
        ['A rise in wage costs', 1], ['New labour-saving technology', 1], ['A government subsidy to producers', 1],
        ['An indirect tax on the product', 1], ['Bad weather ruins the harvest', 1], ['More firms enter the market', 1],
      ],
    },
    {
      type: 'match', title: 'Unemployment and elasticity',
      prompt: 'Match each term to what it means.',
      items: [
        ['Frictional unemployment', 'Between jobs, searching for a new one'],
        ['Structural unemployment', 'An industry declines; skills no longer match jobs'],
        ['Seasonal unemployment', 'Work disappears at certain times of the year'],
        ['Cyclical unemployment', 'Demand falls across the economy in a recession'],
        ['PED greater than 1', 'Quantity responds more than price: elastic'],
        ['PED less than 1', 'Quantity responds less than price: inelastic'],
        ['Negative YED', 'An inferior good'],
        ['Positive XED', 'The two goods are substitutes'],
      ],
    },
    {
      type: 'order', title: 'The interest rate chain',
      prompt: 'Put the chain of events in order, from the central bank’s decision to the result.',
      items: [
        'The central bank raises interest rates',
        'Borrowing costs rise and saving pays more',
        'Households and firms cut spending and investment',
        'Aggregate demand falls',
        'Firms raise prices less quickly',
        'Inflation slows towards its target',
      ],
    },
  ],
  lesson: {
    title: 'Markets in motion: demand, supply and price',
    steps: [
      { min: 5, name: 'Do Now', what: 'Project a 5-question Do Now from Teacher tools. Students answer on mini-whiteboards; reveal the explanations one at a time.', tool: 'tools' },
      { min: 10, name: 'Teach with the live diagram', what: 'Open the Lessons on demand and supply. Use the live diagram to shift each curve while students predict the new price and quantity before you drag.', link: 'subjects/economics/index.html#economics', linkText: 'Economics lessons' },
      { min: 8, name: 'Demand or supply sort', what: 'Pairs run the Demand or supply sort. Every pair then draws one of the shifts as a labelled diagram.', tool: 'activity' },
      { min: 12, name: 'Exam practice, marked on the device', what: 'Students write one structured answer in Practice. The local AI marker gives feedback; they improve one sentence using it before moving on.', link: 'subjects/economics/index.html#practice', linkText: 'Exam practice' },
      { min: 12, name: 'Team Raid', what: 'Make teams with the group maker and run a Raid filtered to Demand & supply, then Elasticity. Teams must explain each answer before you reveal it.', tool: 'raid' },
      { min: 3, name: 'Exit ticket', what: 'Run the 3-question Exit ticket from Teacher tools and note which topic needs a recap next lesson.', tool: 'tools' },
    ],
    ideas: [
      'Diagram clinic: open Diagrams, show one shift per slide, and have students predict the effect on price and quantity before revealing it; finish with a Raid on Demand & supply.',
      'Worked examples lesson: play a Worked example on elasticity, pause before each step, then run the Elasticity Raid where every calculation must be shown on whiteboards.',
      'Policy debate: open the Policy Panic game from Games on the board, let the class vote on each policy, then use the interest rate chain order activity to explain the outcome.',
      'Mock rehearsal: set a timed section from Mocks, mark it with the on-device marker, then use the scoreboard to track which team improves its marks most on the retry.',
      'Flashcard warm-ups: start every lesson with two minutes of Flashcards or the Quick quiz, picking students with the random picker, then a short Raid on last week’s topic.',
      'Unemployment and elasticity match as a starter, then each group writes a 6-mark answer on one type of unemployment in Practice and compares local AI feedback.',
    ],
  },
});

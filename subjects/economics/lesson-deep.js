/* Go deeper: a fuller lesson for the shortest Cambridge IGCSE Economics 0455 lessons.
   Loaded only when a lesson page opens (site/app.js). Each entry:
   { steps: [paragraphs], fig: diagram spec, table: [[head…], [row…], …], ex: [title, text], not: [[Not this, Write this], …], tip }
   Diagrams are drawn by econDeepFigure() below, in the same style as the lesson's other figures. */
window.econDeepFigure = (function () {
  'use strict';
  const C = ['#304eb0', '#a34920', '#087360'];
  const FILL = ['#dbe6f3', '#f6dfd4'], LINE = ['#3d6a99', '#b4532d']; // bar charts: inline styles, so the site theme keeps them apart
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const X0 = 60, X1 = 400, Y0 = 220, Y1 = 30; // plotting box: origin bottom left
  const meet = (a, b) => { // intersection of two straight lines given as [[x1,y1],[x2,y2]]
    const [[x1, y1], [x2, y2]] = a, [[x3, y3], [x4, y4]] = b;
    const d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / d;
    return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
  };
  const atY = (l, y) => { const [[x1, y1], [x2, y2]] = l; return x1 + (y - y1) * (x2 - x1) / (y2 - y1); };
  const axes = (yl, xl) => `<path d="M${X0} ${Y1 - 10}V${Y0}H${X1 + 15}" fill="none" stroke="#394d80" stroke-width="2"/><text x="${X0 - 4}" y="${Y1 - 16}" text-anchor="end">${esc(yl)}</text><text x="${X1 + 15}" y="${Y0 + 22}" text-anchor="end">${esc(xl)}</text><text x="${X0 - 8}" y="${Y0 + 16}" text-anchor="end">0</text>`;
  const line = (l, c, label, dash) => `<path d="M${l[0][0]} ${l[0][1]}L${l[1][0]} ${l[1][1]}" fill="none" stroke="${C[c]}" stroke-width="3"${dash ? ' stroke-dasharray="7 5"' : ''}/><text x="${l[1][0] + 6}" y="${l[1][1] + (l[1][1] < 60 ? 4 : -4)}">${esc(label)}</text>`;
  const guide = ([x, y], px, qx) => `<path d="M${X0} ${y}H${x}V${Y0}" class="graph-guide"/><circle cx="${x}" cy="${y}" r="4"/>${px ? `<text x="${X0 - 6}" y="${y + 4}" text-anchor="end">${esc(px)}</text>` : ''}${qx ? `<text x="${x}" y="${Y0 + 16}" text-anchor="middle">${esc(qx)}</text>` : ''}`;
  const D = [[90, 50], [370, 205]], S = [[90, 205], [370, 50]];
  const wrap = (svg, label, title, caption) => `<figure class="econ-fig deep-fig"><svg class="figure" viewBox="0 0 450 250" role="img" aria-label="${esc(label)}">${svg}</svg><figcaption><strong>${esc(title)}</strong><p>${esc(caption)}</p></figcaption></figure>`;
  const DRAW = {
    eq: f => { const E = meet(D, S); return axes('Price', 'Quantity') + line(D, 0, 'D') + line(S, 1, 'S') + guide(E, 'Pe', 'Qe'); },
    dshift: f => {
      const D2 = [[200, 50], [400, 50 + 200 * 155 / 280]]; // D moved 110 to the right, cut at the edge of the box
      const E1 = meet(D, S), E2 = meet(D2, S);
      return axes('Price', 'Quantity') + line(D, 0, 'D₁') + line(D2, 0, 'D₂', true) + line(S, 1, 'S') + guide(E1, 'P₁', 'Q₁') + guide(E2, 'P₂', 'Q₂') +
        `<defs><marker id="deepArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#394d80"/></marker></defs><path d="M${atY(D, 68) + 10} 68H${atY(D2, 68) - 10}" stroke="#394d80" stroke-width="1.5" fill="none" marker-end="url(#deepArrow)"/>`;
    },
    maxp: f => {
      const E = meet(D, S), y = E[1] + 42, qs = atY(S, y), qd = atY(D, y);
      return axes('Price', 'Quantity') + line(D, 0, 'D') + line(S, 1, 'S') + guide(E, 'Pe', 'Qe') +
        `<path d="M${X0} ${y}H${X1}" stroke="#087360" stroke-width="2.5" fill="none"/><text x="${X1}" y="${y - 6}" text-anchor="end">Max price</text>` +
        `<path d="M${qs} ${y}V${Y0}M${qd} ${y}V${Y0}" class="graph-guide"/><text x="${qs}" y="${Y0 + 16}" text-anchor="middle">Qs</text><text x="${qd}" y="${Y0 + 16}" text-anchor="middle">Qd</text>` +
        `<path d="M${qs} ${y + 16}H${qd}" stroke="#a34920" stroke-width="2" stroke-dasharray="2 3"/><text x="${(qs + qd) / 2 + 34}" y="${y + 32}" text-anchor="middle">shortage</text>`;
    },
    minp: f => {
      const E = meet(D, S), y = E[1] - 42, qs = atY(S, y), qd = atY(D, y);
      return axes('Price', 'Quantity') + line(D, 0, 'D') + line(S, 1, 'S') + guide(E, 'Pe', 'Qe') +
        `<path d="M${X0} ${y}H${X1}" stroke="#087360" stroke-width="2.5" fill="none"/><text x="${X0 + 6}" y="${y - 6}">Min price</text>` +
        `<path d="M${qs} ${y}V${Y0}M${qd} ${y}V${Y0}" class="graph-guide"/><text x="${qd}" y="${Y0 + 16}" text-anchor="middle">Qd</text><text x="${qs}" y="${Y0 + 16}" text-anchor="middle">Qs</text>` +
        `<path d="M${qd} ${y - 14}H${qs}" stroke="#a34920" stroke-width="2" stroke-dasharray="2 3"/><text x="${(qs + qd) / 2}" y="${y - 20}" text-anchor="middle">surplus</text>`;
    },
    ped2: f => {
      // two demand curves through the same starting point; the same price rise
      const A = [200, 110], P2 = 70;
      const steep = [[175, 30], [225, 190]], flat = [[90, 70], [360, 165]];
      const fix = (l, ya, yb) => { const [[x1, y1], [x2, y2]] = l, m = (x2 - x1) / (y2 - y1), c = A[0] - m * A[1]; return [[m * ya + c, ya], [m * yb + c, yb]]; };
      const In = fix(steep, 30, 205), El = fix(flat, 62, 165), qi = atY(In, P2), qe = atY(El, P2);
      return axes('Price', 'Quantity') + line(In, 0, 'Inelastic D') + line(El, 1, 'Elastic D') +
        `<path d="M${X0} ${A[1]}H${A[0]}V${Y0}M${X0} ${P2}H${Math.max(qi, qe)}" class="graph-guide"/><circle cx="${A[0]}" cy="${A[1]}" r="4"/><circle cx="${qi}" cy="${P2}" r="4"/><circle cx="${qe}" cy="${P2}" r="4"/>` +
        `<text x="${X0 - 6}" y="${A[1] + 4}" text-anchor="end">P₁</text><text x="${X0 - 6}" y="${P2 + 4}" text-anchor="end">P₂</text>` +
        `<path d="M${qi} ${P2}V${Y0}M${qe} ${P2}V${Y0}" class="graph-guide"/><text x="${qe}" y="${Y0 + 16}" text-anchor="middle">Qe</text><text x="${qi}" y="${Y0 + 16}" text-anchor="middle">Qi</text><text x="${A[0] + 4}" y="${Y0 + 16}">Q₁</text>`;
    },
    social: f => {
      const [priv, ext] = f.v, max = (priv + ext) * 1.15, h = v => (Y0 - Y1) * v / max;
      const bar = (x, parts, label) => { let y = Y0; return parts.map(([v, c, t]) => { y -= h(v); return `<rect x="${x}" y="${y}" width="90" height="${h(v)}" style="fill:${FILL[c]};stroke:${LINE[c]};stroke-width:2"/><text x="${x + 45}" y="${y + h(v) / 2 + 4}" text-anchor="middle">${esc(t)}</text>`; }).join('') + `<text x="${x + 45}" y="${Y0 + 18}" text-anchor="middle">${esc(label)}</text>`; };
      return `<path d="M${X0} ${Y1 - 10}V${Y0}H${X1 + 15}" fill="none" stroke="#394d80" stroke-width="2"/><text x="${X0 + 6}" y="${Y1 - 12}">${esc(f.unit)}</text>` +
        bar(95, [[priv, 0, '$' + priv]], 'Private cost') + bar(215, [[ext, 1, '$' + ext]], 'External cost') + bar(335, [[priv, 0, '$' + priv], [ext, 1, '$' + ext]], 'Social cost') +
        `<text x="${335 + 45}" y="${Y0 - h(priv + ext) - 8}" text-anchor="middle">= $${priv + ext}</text>`;
    }
  };
  return f => DRAW[f.k] ? wrap(DRAW[f.k](f), f.label || f.caption, f.title, f.caption) : '';
})();

window.lessonDeep = {
  /* ---------------- 2 The allocation of resources ---------------- */
  2873: {
    steps: [
      'A market is any arrangement that lets buyers and sellers exchange a product. It can be a street market, a shop, a website or a phone call between a firm and a supplier. What matters is that buyers (demand) and sellers (supply) meet and agree a price.',
      'Each side responds to price in its own way. As price rises, buyers want less of the product (quantity demanded contracts) and sellers want to offer more (quantity supplied extends). The price at which the two plans match is the equilibrium price, and the amount traded is the equilibrium quantity.',
      'Markets answer the three basic questions without anyone planning them: what to produce (what buyers will pay for), how to produce (the cheapest methods, because firms want profit) and for whom (those willing and able to pay the price).'
    ],
    fig: { k: 'eq', title: 'Market equilibrium', caption: 'Equilibrium is where the demand curve D and the supply curve S cross: at price Pe, buyers want to buy exactly the quantity Qe that sellers want to sell.' },
    ex: ['Reading a market', 'A town has a weekly fish market. At $8 a kilogram, buyers want 300 kg but sellers bring 500 kg; at $6, buyers want 400 kg and sellers bring 400 kg. The market clears at $6: that is the equilibrium price, and 400 kg is the equilibrium quantity. At $8 there would be 200 kg left unsold.'],
    not: [['A market is a building where goods are sold.', 'A market is any arrangement where buyers and sellers exchange a product, in person or not.'], ['At equilibrium, demand equals supply, so nobody wants to buy any more.', 'At equilibrium, quantity demanded equals quantity supplied at that price: there is no shortage and no surplus.']],
    tip: 'Use the exact terms: “quantity demanded” and “quantity supplied” when price changes, “demand” and “supply” only for the whole curve. Examiners reward the distinction.'
  },
  2878: {
    steps: [
      'The price mechanism is the way changes in price allocate resources in a market economy. Price does three jobs at once.',
      'It signals: a rising price tells firms that buyers want more of the product. It gives an incentive: a higher price makes producing the product more profitable, so firms move resources (workers, machines, land) into it. It rations: a higher price reduces quantity demanded, so the limited supply goes to the buyers who are willing and able to pay most.',
      'When demand falls, the process runs the other way: price falls, the product becomes less profitable, and resources move to other uses.'
    ],
    fig: { k: 'dshift', title: 'A rise in demand', caption: 'Demand shifts right from D₁ to D₂. At the old price P₁ there is a shortage, so price rises to P₂. Quantity supplied extends along S from Q₁ to Q₂: the supply curve itself does not move.' },
    ex: ['Following the signal', 'Electric scooters become popular in a city. Demand shifts right, so at the old price there is a shortage and shops raise prices. Higher prices and profits signal to sellers that the market is worth entering, so more scooters are imported and new rental firms start. Resources have moved towards what buyers want, without a government plan.'],
    not: [['When price rises, supply increases.', 'When price rises, quantity supplied extends: a movement along the supply curve. Supply only increases (shifts right) when a non-price factor changes.'], ['The price mechanism means the government sets prices.', 'The price mechanism is how prices set by buyers and sellers allocate resources; it works without government.']],
    tip: 'In a 6-mark answer about a change in demand, name all three functions (signal, incentive, rationing) and link each one to the specific product in the question.'
  },
  2883: {
    steps: [
      'Price elasticity of demand (PED) measures how strongly quantity demanded responds to a change in price: PED = % change in quantity demanded ÷ % change in price. Ignoring the minus sign, a value above 1 is elastic and below 1 is inelastic.',
      'Firms need it to predict revenue. If demand is inelastic, a price rise loses few sales, so total revenue rises; if demand is elastic, a price rise loses many sales, so total revenue falls.',
      'Governments need it for taxes. An indirect tax on a product with inelastic demand (fuel, cigarettes) raises a lot of revenue but cuts consumption only a little. To reduce consumption sharply, the tax works best when demand is elastic. Consumers and workers are affected too: when demand is elastic, a price rise can cut sales and so reduce the number of workers firms need.'
    ],
    fig: { k: 'ped2', title: 'The same price rise, two responses', caption: 'Price rises from P₁ to P₂ on both curves. With inelastic demand, quantity falls only a little (to Qi); with elastic demand, it falls a lot (to Qe).' },
    ex: ['Using a PED figure', 'Suppose the PED for cigarettes is −0.4. A tax raises the price by 10%. Quantity demanded falls by 0.4 × 10% = 4%. If 1,000 million packs were sold, sales fall to 960 million. Because sales fall only 4% while the price rises 10%, spending on cigarettes rises and the tax raises a lot of revenue, but smoking falls only a little.'],
    not: [['Inelastic demand means quantity demanded does not change when price changes.', 'Inelastic demand means quantity demanded changes by a smaller percentage than price. Only perfectly inelastic demand (PED = 0) does not change.'], ['A price rise always increases a firm’s revenue.', 'A price rise increases total revenue only if demand is price inelastic.']],
    tip: 'When a question gives a PED value, use it: calculate the change in quantity, then state what happens to revenue or tax receipts, for whom, and why.'
  },
  2886: {
    steps: [
      'Market failure happens when the market, left to itself, allocates resources inefficiently. To explain it you need precise terms.',
      'Private costs are paid by the producer or consumer making the decision; external costs fall on third parties who are not part of the decision (pollution from a factory, noise from an airport). Social cost = private cost + external cost. In the same way, social benefit = private benefit + external benefit (for example, other people gain when you are vaccinated).',
      'Some goods are linked to market failure. Merit goods (education, healthcare) are more beneficial than people realise, so they are under-consumed. Demerit goods (cigarettes, alcohol) are more harmful than people realise, so they are over-consumed. Public goods (street lighting, flood defences) are non-excludable and non-rival, so people can benefit without paying (free riders) and a private firm may not supply them at all.'
    ],
    fig: { k: 'social', v: [40, 15], unit: 'Cost per unit', title: 'Social cost', caption: 'A factory’s private cost of making a unit is $40. Its pollution imposes an external cost of $15 on local people. The social cost of the unit is $40 + $15 = $55.' },
    ex: ['Calculating social cost', 'A chemical plant spends $2 million a year on labour, materials and energy (its private costs). Its waste damages a river, costing local fishing firms $0.5 million a year (an external cost). The social cost of the plant’s output is $2.5 million. Because the plant decides on $2 million alone, it produces more than is best for society.'],
    not: [['External costs are costs the firm pays to outside suppliers.', 'External costs fall on third parties outside the decision, and the firm does not pay them.'], ['A public good is anything provided by the government.', 'A public good is non-excludable and non-rival. Governments also provide merit goods, such as education, which are not public goods.']],
    tip: 'Define with the formula: social cost = private cost + external cost. Then name the third party in the question’s context (residents, fishing firms, other drivers).'
  },
  2888: {
    steps: [
      'A maximum price (price ceiling) is a legal upper limit. It only has an effect if it is set below the equilibrium price. A minimum price (price floor) is a legal lower limit, and only has an effect if it is set above equilibrium.',
      'Below equilibrium, a maximum price makes the product cheaper, but quantity demanded rises while quantity supplied falls. The gap is a shortage. Queues, waiting lists or illegal resale above the legal price (black markets) can follow.',
      'Above equilibrium, a minimum price raises what producers receive, but quantity supplied rises while quantity demanded falls. The gap is a surplus, which the government may have to buy and store, as with some farm price support schemes.'
    ],
    fig: { k: 'maxp', title: 'A maximum price below equilibrium', caption: 'The ceiling stops price rising to Pe. At the ceiling, quantity demanded (Qd) is greater than quantity supplied (Qs): the gap is the shortage.' },
    fig2: { k: 'minp', title: 'A minimum price above equilibrium', caption: 'The floor stops price falling to Pe. At the floor, quantity supplied (Qs) is greater than quantity demanded (Qd): the gap is the surplus.' },
    ex: ['Measuring a shortage', 'In a city, the equilibrium rent for a flat is $800 a month. The government sets a maximum rent of $600. At $600, 1,200 households want flats but landlords offer only 700. The shortage is 1,200 − 700 = 500 flats. Households who find a flat pay less, but 500 households who want one at that rent cannot get one.'],
    not: [['A maximum price is set above the equilibrium price to stop prices rising.', 'A maximum price only changes anything when it is set below equilibrium. Set above it, the market price stays at equilibrium.'], ['A minimum price causes a shortage.', 'A minimum price above equilibrium causes a surplus: quantity supplied is greater than quantity demanded.']],
    tip: 'On the diagram, draw the price line, mark Qs and Qd on the quantity axis and label the gap as “shortage” or “surplus”. Then evaluate: who gains, who loses, and what might the government do about the gap?'
  },

  /* ---------------- 3 Microeconomic decision makers ---------------- */
  2892: {
    steps: [
      'Without money, people would have to barter: swap goods directly. Barter needs a double coincidence of wants (you must find someone who has what you want and wants what you have), and it is hard to compare values or to divide goods.',
      'Money solves this through four functions. It is a medium of exchange (accepted in payment), a unit of account (prices are measured in it), a store of value (it can be saved to spend later) and a standard of deferred payment (debts can be agreed now and paid later).',
      'To do these jobs well, money should be acceptable, durable, portable, divisible, uniform (each unit the same) and limited in supply. Today most money is bank deposits rather than notes and coins.'
    ],
    table: [['Function', 'What it means', 'Example'], ['Medium of exchange', 'Accepted as payment for goods and services', 'Paying for lunch by card'], ['Unit of account', 'A common measure of value', 'Comparing two phones by their prices'], ['Store of value', 'Keeps value over time', 'Saving part of your wages'], ['Standard of deferred payment', 'Debts can be settled later', 'A loan repaid over two years']],
    ex: ['Barter’s problem', 'A farmer with rice wants shoes. The shoemaker has shoes but wants fish, not rice. Without money there is no double coincidence of wants, so no trade happens. With money, the farmer sells rice to anyone, then buys shoes.'],
    not: [['A function of money is that it is durable.', 'Durability is a characteristic of money. The functions are what money does: medium of exchange, unit of account, store of value, standard of deferred payment.'], ['Money is only notes and coins.', 'Most money today is held as bank deposits and moved electronically.']],
    tip: 'Keep functions (what money does) and characteristics (what makes something good money) separate. Questions often ask for one and penalise the other.'
  },
  2893: {
    steps: [
      'Commercial banks are private firms that aim to make a profit. They accept deposits from households and firms, lend to borrowers (loans, overdrafts, mortgages) and provide ways to pay. They profit because they charge borrowers a higher interest rate than they pay savers.',
      'A central bank is the country’s monetary authority. It issues notes and coins, acts as the government’s bank, acts as the bankers’ bank (and as lender of last resort to commercial banks in difficulty), manages foreign currency reserves, and usually sets the main interest rate as part of monetary policy.',
      'When the central bank raises its interest rate, commercial banks usually raise the rates they charge and pay. Borrowing becomes more expensive and saving more rewarding, so spending tends to fall.'
    ],
    table: [['', 'Central bank', 'Commercial bank'], ['Owned by', 'Usually the state', 'Private shareholders'], ['Main aim', 'Stable prices and a stable banking system', 'Profit'], ['Customers', 'The government and commercial banks', 'Households and firms'], ['Sets interest rates?', 'Sets the main (base) rate', 'Sets its own rates, which follow the base rate']],
    ex: ['Passing on a rate rise', 'The central bank raises its rate from 3% to 4%. A commercial bank raises its mortgage rate by about the same amount. A household with a $100,000 loan pays roughly $1,000 more in interest a year, so it has less to spend on other things.'],
    not: [['The central bank lends money to households to buy houses.', 'Commercial banks lend to households; the central bank lends to the government and to commercial banks.'], ['Commercial banks set the country’s interest rate.', 'The central bank sets the main rate; commercial banks set their own rates in response.']],
    tip: 'If asked for functions of a central bank, give the function and a short consequence: “lender of last resort, so a bank in difficulty can borrow and depositors are protected”.'
  },
  2910: {
    steps: [
      'Revenue is the money a firm receives from selling its output. Total revenue (TR) = price × quantity sold. Average revenue (AR) = total revenue ÷ quantity sold, which is simply the price when every unit sells at the same price.',
      'Revenue is not profit. Profit = total revenue − total cost. A firm can raise its revenue and still make less profit if its costs rise faster.',
      'Whether a price change raises revenue depends on price elasticity of demand: a price cut raises total revenue only if quantity sold rises by a larger percentage than price falls.'
    ],
    table: [['Price per coffee', 'Coffees sold', 'Total revenue', 'Average revenue'], ['$3.00', '400', '$1,200', '$3.00'], ['$2.70', '480', '$1,296', '$2.70'], ['$2.40', '520', '$1,248', '$2.40']],
    ex: ['Working with revenue', 'A café sells 400 coffees a day at $3.00: TR = 3.00 × 400 = $1,200. Cutting the price to $2.70 raises sales to 480: TR = $1,296, a rise of $96. A further cut to $2.40 raises sales to 520, but TR falls to $1,248. If the café’s total cost is $900 a day, its profit at $2.70 is $1,296 − $900 = $396.'],
    not: [['Revenue is the money left after paying costs.', 'That is profit. Revenue is all the money received from sales, before costs.'], ['Cutting price always increases revenue because more is sold.', 'It only increases total revenue if the percentage rise in sales is bigger than the percentage cut in price.']],
    tip: 'In calculations, write the formula first (TR = P × Q), show the substitution and give units ($). Working earns marks even if the final number slips.'
  },
  2912: {
    steps: [
      'A competitive market has many firms selling similar products to many buyers, with low barriers to entry and good information about prices. No single firm can set the market price: if one charges more, customers go to its rivals.',
      'Competition pushes firms to keep costs and prices low, improve quality and offer choice. If firms in the market make high profits, new firms are attracted in, which increases supply and pushes profits back down.',
      'There are drawbacks. Small firms may not benefit from economies of scale, so their costs can be higher than a large firm’s, and low profits leave little money for research and development.'
    ],
    table: [['Feature', 'Competitive market', 'Monopoly'], ['Number of sellers', 'Many', 'One (or one dominant firm)'], ['Barriers to entry', 'Low', 'High'], ['Products', 'Similar', 'Few or no close substitutes'], ['Control over price', 'Little: firms follow the market price', 'Price maker'], ['Long-run profits', 'Normally modest', 'Can stay high']],
    ex: ['A street of food stalls', 'Twenty stalls sell similar noodles. When one raises its price from $4 to $5, most customers walk to the next stall, so its sales collapse. To win customers, stalls compete on price, speed and taste. When a stall makes high profits, new stalls open nearby, and prices are pushed back down.'],
    not: [['In a competitive market, firms set their own prices freely.', 'A firm in a competitive market has little control over price: if it charges more than rivals, it loses customers.'], ['Competition is always better for everyone.', 'Competition usually means lower prices and more choice, but small firms may have higher costs and less money for research.']],
    tip: 'For a “discuss” question, weigh lower prices, choice and efficiency against lost economies of scale and less research, and say which matters more for the market in the question.'
  },
  2913: {
    steps: [
      'A pure monopoly is the only seller in a market. In practice a firm with a very large market share is often called a monopoly. It survives because barriers to entry keep rivals out: legal barriers (patents, licences), economies of scale that let it undercut newcomers, control of a key resource, or a strong brand.',
      'Because buyers have few or no close substitutes, a monopoly is a price maker. It can charge more and supply less than a competitive market would, offer less choice, and has less pressure to keep costs down or improve service.',
      'Monopoly can also bring benefits. Large output can bring economies of scale and lower costs per unit, high profits can fund research and development, and in some industries (water pipes, rail tracks) one network is cheaper than several competing ones: a natural monopoly.'
    ],
    ex: ['Weighing a monopoly', 'A country has one railway company. It can raise fares because most passengers have no close alternative for long journeys, and complaints about service may not cost it customers. But building a second rail network would be enormously expensive, so one firm, regulated by the government, may serve passengers at lower cost per journey.'],
    not: [['A monopoly can charge any price it likes and still sell as much.', 'A monopoly chooses its price, but demand still limits it: at a higher price it sells less.'], ['Monopolies are always bad for consumers.', 'They can mean higher prices and less choice, but economies of scale and research spending can benefit consumers.']],
    tip: 'Name a specific barrier to entry from the question’s context, then explain how it lets the firm keep prices high. Balance with at least one benefit before you conclude.'
  },

  /* ---------------- 6 International trade ---------------- */
  2944: {
    steps: [
      'Governments restrict trade to protect domestic producers. The main methods are tariffs, import quotas, subsidies to domestic producers and embargoes.',
      'A tariff is a tax on imports. It raises the price of imported goods, so buyers switch towards domestic products, and the government gains tax revenue. A quota is a limit on the quantity of a good that can be imported. A subsidy is a payment to domestic producers that lowers their costs, so they can charge less and compete with imports. An embargo bans trade in a good, or with a country, altogether.',
      'Each method helps domestic producers but usually raises prices or reduces choice for consumers, and other countries may retaliate with restrictions of their own.'
    ],
    table: [['Method', 'How it works', 'Effect on the price of imports'], ['Tariff', 'Tax on imported goods', 'Rises'], ['Import quota', 'Limit on the quantity imported', 'Tends to rise, as fewer are available'], ['Subsidy to domestic firms', 'Government payment to home producers', 'Unchanged, but home goods become cheaper'], ['Embargo', 'Complete ban', 'The good is no longer imported']],
    ex: ['A tariff at work', 'An imported bicycle sells for $500 and a similar home-made one for $560. The government puts a 20% tariff on imported bicycles. If the importer passes the whole tariff on, the imported bike now costs $600, so the $560 home-made bike becomes the cheaper choice. The government collects $100 on each imported bike still sold.'],
    not: [['A tariff is paid by the exporting country.', 'A tariff is paid to the government of the importing country, usually by the importing firm, which often passes it on to consumers.'], ['A quota is a tax on imports.', 'A quota limits the quantity imported; a tariff is the tax.']],
    tip: 'Say who gains (domestic producers and their workers, the government with a tariff) and who loses (consumers, exporters abroad, firms that use imported materials).'
  },
  2940: {
    steps: [
      'Free trade means exchanging goods and services between countries without restrictions such as tariffs or quotas.',
      'Countries benefit because each can specialise in what it produces relatively well and trade for the rest. Consumers get lower prices and more choice; firms reach larger markets, which can bring economies of scale; and competition from abroad pushes domestic firms to become more efficient.',
      'There are costs. Domestic firms that cannot compete may close, and their workers may be unemployed for a time. A country may become dependent on imports of essential goods, and new (infant) industries may struggle to grow against established foreign firms.'
    ],
    ex: ['Weighing free trade', 'Country A removes a 25% tariff on imported clothing. Shoppers pay less, and clothing retailers sell more. But some local clothing factories cannot match the prices of imports and close, and their workers must find new jobs, which may take time if they need retraining.'],
    not: [['Free trade means trade without any cost.', 'Free trade means trade without government restrictions such as tariffs and quotas; goods still have prices and transport costs.'], ['Free trade benefits everyone in a country.', 'Consumers and exporters usually gain, but firms and workers in industries that face new competition can lose.']],
    tip: 'Balance gains for consumers and exporters against losses for domestic firms and workers, then judge, for example: “in the long run free trade is likely to benefit the country, if workers can move into growing industries”.'
  },

  /* ---------------- 7 Exam technique ---------------- */
  2954: {
    steps: [
      'A multiple-choice question has one best answer. Read the stem first and decide what you expect before you look at the options, so the options do not lead you.',
      'Then test each option. Cross out any that are wrong in economics, that answer a different question, or that are true but do not explain the change in the stem. Watch for “not”, “most likely” and “always” in the stem.',
      'For calculations, work the answer out on paper and check its size and sign against the options. For diagrams, find which curve moved and in which direction before reading the options.'
    ],
    ex: ['Eliminating options', 'Question: “What is most likely to cause the supply of wheat to increase?” A: a rise in the price of wheat. B: a fall in the price of fertiliser. C: a rise in demand for bread. D: a fall in the price of wheat. A and D change the price of wheat itself, which moves along the supply curve, so they are out. C affects demand, not supply. B lowers costs, so farmers supply more at every price: the answer is B.'],
    not: [['Choose the first option that is true.', 'Choose the option that answers the question asked; several options can be true statements.'], ['Leave a question blank if unsure.', 'There is no penalty for a wrong answer, so eliminate what you can and choose from what is left.']],
    tip: 'Underline the key word in the stem (cause, effect, most likely, not). Most wrong answers come from answering a slightly different question.'
  },
  2955: {
    steps: [
      'A 2-mark question is usually “define”, “identify two” or “calculate”. It needs precision, not length: one or two sentences.',
      'For a definition, give the core meaning plus the qualifying detail that makes it exact. For “identify two”, give two clearly different points. For a calculation, show the working and the unit.'
    ],
    ex: ['A full-mark definition', 'Define “opportunity cost”. Weak: “What you give up.” Strong: “The next best alternative given up when a choice is made.” The words “next best” and “alternative” make it exact, and they are what earns the second mark.'],
    not: [['Opportunity cost is the cost of something.', 'Opportunity cost is the next best alternative forgone when a choice is made.'], ['Two answers that say the same thing in different words.', 'Two distinct points, such as “income” and “price of substitutes” for factors affecting demand.']],
    tip: 'Learn the key definitions word for word from the Key points boxes. Two marks often depend on one qualifying word.'
  },
  2956: {
    steps: [
      'A 4-mark “explain” question usually wants two points, each with a development: the point (1 mark) and why or how it leads to the result (1 mark).',
      'Develop each point with a chain: “because… so… which means…”. Keep the two points separate, ideally in two short paragraphs, and use the context in the question.'
    ],
    ex: ['Two developed reasons', 'Explain two reasons why demand for air travel may increase. (1) Incomes rise, so more households can afford holidays abroad, increasing demand at each price. (2) The price of train travel rises, so some travellers switch to flying, the substitute, increasing demand for air travel. Each reason has a point and a link to higher demand.'],
    not: [['Listing four reasons in one line.', 'Two reasons, each explained with a “so” or “because” that links it to the result.'], ['Repeating the question as the explanation.', 'Explaining the mechanism: what changes, and why that leads to the outcome.']],
    tip: 'Check each paragraph: does it name the point, and does it say why it leads to the result? If either is missing, add a “so…” sentence.'
  },
  2957: {
    steps: [
      'An “analyse” question (often 6 marks) needs a logical chain of reasoning: each step must follow from the one before, ending with the outcome in the question.',
      'Start with the change in the question, explain its first effect, then the next, then the final result. Where it helps, use a correctly labelled diagram and refer to it in your writing (“demand shifts from D₁ to D₂, so price rises from P₁ to P₂”).'
    ],
    ex: ['A complete chain', 'Analyse how a rise in the cost of flour may affect the market for bread. Flour is a cost of production for bakers, so the cost of making each loaf rises. At every price bakers are willing to supply fewer loaves, so supply shifts left. At the old price there is now a shortage, so the price of bread rises, and the equilibrium quantity of bread bought and sold falls.'],
    not: [['Flour costs rise, so bread prices rise.', 'Each step shown: costs rise, so supply falls (shifts left), so there is a shortage at the old price, so price rises and quantity falls.'], ['Drawing a diagram and not mentioning it.', 'Using the diagram in the answer: name the curves and points that change.']],
    tip: 'Use linking words between every step: “this means”, “as a result”, “therefore”. A gap in the chain is where marks are lost.'
  },
  2958: {
    steps: [
      'A “discuss” question (often 8 marks) needs both sides: why the outcome might happen and why it might not, then a judgement.',
      'Develop two or three points on each side with chains of reasoning, not one-word lists. Then conclude by answering the question directly and saying what your answer depends on: how elastic demand is, how long the time period is, how big the change is, or how the money is spent.'
    ],
    ex: ['A supported judgement', 'Discuss whether a tax on sugary drinks will reduce consumption. For: the tax raises the price, so quantity demanded contracts, especially for younger buyers with less income. Against: demand may be price inelastic because of habit, so consumption falls only a little. Judgement: the tax is likely to reduce consumption only slightly in the short run; it works better if the tax is large and healthier substitutes are cheap.'],
    not: [['A one-sided answer, however detailed.', 'Both sides, each developed, then a conclusion.'], ['Conclusion: “It depends.”', 'Conclusion: say what it depends on and which outcome is more likely in the context, and why.']],
    tip: 'Plan quickly before writing: two points for, two against, and the deciding factor. Your conclusion should not just repeat earlier points; it should weigh them.'
  }
};

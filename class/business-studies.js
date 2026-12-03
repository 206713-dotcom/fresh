// Fresh Class pack: Business Studies. Loaded by fresh-class.js only when the Class button is pressed.
window.FreshClass.register({
  id: 'business-studies',
  name: 'Business Studies',
  points: 'business-studies',
  theme: { bg: ['#101012', '#26272c'], accent: '#ff7a1a', ink: '#fff6ee', boss: '#7c8cff', glyph: '◈', motif: 'grid' },
  moves: ['Marketing Mix', 'Economies of Scale', 'Unique Selling Point'],
  bosses: [
    { name: 'The Cash-Flow Crusher', attack: 'Overdraft Squeeze', look: 'machine', hp: 120, color: '#e05a4f' },
    { name: 'The Hostile Takeover Eye', attack: 'Leveraged Gaze', look: 'eye', hp: 170, color: '#3ec6b8' },
    { name: 'The Saturation Serpent', attack: 'Price War Coil', look: 'serpent', hp: 240, color: '#b27cff' },
  ],
  questions: [
    // Understanding business activity
    { t: 'Business activity', q: 'What is added value?', a: 'Selling price minus the cost of bought-in materials', w: ['Selling price minus all of the firm’s costs', 'Total revenue minus fixed costs', 'Selling price multiplied by quantity sold'], why: 'Added value is what the business adds to its inputs through branding, convenience or quality. It is not the same as profit, which deducts all costs.' },
    { t: 'Business activity', q: 'A bank belongs to which sector of industry?', a: 'Tertiary sector', w: ['Primary sector', 'Secondary sector', 'Extractive sector'], why: 'The tertiary sector provides services. Primary extracts natural resources; secondary manufactures and builds.' },
    { t: 'Business activity', q: 'What is the main disadvantage of being a sole trader?', a: 'Unlimited liability for the business’s debts', w: ['Profits must be shared with partners', 'Accounts must be published every year', 'Decisions need the approval of shareholders'], why: 'A sole trader and the business are legally the same, so personal possessions can be taken to pay business debts.' },
    { t: 'Business activity', q: 'What can a private limited company not do?', a: 'Sell its shares to the general public on a stock exchange', w: ['Give its owners limited liability', 'Continue trading after an owner dies', 'Raise finance by selling shares privately'], why: 'Only public limited companies can sell shares on a stock exchange. A Ltd company sells shares privately, often to family and friends.' },
    { t: 'Business activity', q: 'Why is profit a poor measure of the size of a business?', a: 'A large business can make a small profit or a loss', w: ['Profit is never published by any business', 'Profit is the same thing as revenue', 'Only small firms try to make a profit'], why: 'Size is better measured by employees, capital employed or market share. Profit depends on efficiency and conditions, not size.' },
    { t: 'Business activity', q: 'Which group is an internal stakeholder?', a: 'Employees', w: ['Customers', 'Suppliers', 'The local community'], why: 'Internal stakeholders work in or own the business: employees, managers and owners. The others are outside it.' },
    { t: 'Business activity', q: 'What does a franchisee pay a franchisor for?', a: 'The right to use its brand name and business model', w: ['A share of the franchisor’s annual profits', 'A loan to start a new business', 'Ownership of the whole franchise chain'], why: 'The franchisee pays a fee and royalties in return for an established brand, products, training and support, which lowers risk.' },
    { t: 'Business activity', q: 'What is a multinational company?', a: 'A business with operations in more than one country', w: ['A business that only exports its products', 'A business owned by several governments', 'A business that sells online to other countries'], why: 'A multinational produces or provides services in several countries, not just sells to them.' },

    // People in business
    { t: 'People', q: 'In Maslow’s hierarchy of needs, which need is at the top?', a: 'Self-actualisation', w: ['Esteem', 'Social', 'Safety'], why: 'Self-actualisation means reaching your full potential. Maslow argued it motivates only once the lower needs are met.' },
    { t: 'People', q: 'According to Herzberg, which is a hygiene factor?', a: 'Pay and working conditions', w: ['Recognition for achievement', 'Being given responsibility', 'The chance of promotion'], why: 'Hygiene factors cause dissatisfaction if poor but do not motivate on their own. Recognition, responsibility and promotion are motivators.' },
    { t: 'People', q: 'Paying workers a fixed amount for each unit they produce is called…', a: 'Piece rate', w: ['Time rate', 'Salary', 'Profit sharing'], why: 'Piece rate links pay to output, which can raise productivity but may lead workers to rush and lower quality.' },
    { t: 'People', q: 'What does a wide span of control mean?', a: 'A manager directly supervises many subordinates', w: ['A business has many levels of hierarchy', 'Workers report to several managers at once', 'Decisions are made only at the top'], why: 'Span of control is the number of people a manager directly supervises. A wide span means fewer layers and a flatter structure.' },
    { t: 'People', q: 'How does an autocratic leader make decisions?', a: 'Alone, with little input from staff', w: ['By majority vote among staff', 'By letting staff decide for themselves', 'By consulting staff before deciding'], why: 'Autocratic leaders keep control, which is quick in a crisis but can demotivate skilled workers. Laissez-faire leaves decisions to staff.' },
    { t: 'People', q: 'What is internal recruitment?', a: 'Filling a vacancy with someone already employed by the business', w: ['Advertising a job in a national newspaper', 'Using an agency to find new staff', 'Hiring a family member of the owner'], why: 'Internal recruitment is quicker and cheaper and the person knows the business, but it brings no new ideas and leaves another vacancy.' },
    { t: 'People', q: 'What is induction training?', a: 'Introducing new staff to the business, its people and procedures', w: ['Teaching existing staff a new skill at work', 'Sending staff on a college course', 'Training managers to lead a team'], why: 'Induction helps new employees settle in quickly and become productive. Training on the job or off the job develops skills later.' },
    { t: 'People', q: 'Which is a barrier to effective communication?', a: 'Using technical jargon the receiver does not understand', w: ['Choosing a suitable medium', 'Asking the receiver for feedback', 'Keeping the message short and clear'], why: 'Jargon means the message is not understood. The other options all help communication succeed.' },

    // Marketing
    { t: 'Marketing', q: 'What is market segmentation?', a: 'Dividing a market into groups of customers with similar features', w: ['Selling the same product to every customer', 'Splitting a business into separate divisions', 'Sharing a market equally between competitors'], why: 'Segmenting by age, income, location or lifestyle lets a business target products and promotion more precisely.' },
    { t: 'Marketing', q: 'Which decision is part of the Place element of the marketing mix?', a: 'Choosing the distribution channel', w: ['Setting a discount price', 'Planning an advertising campaign', 'Designing the packaging'], why: 'Place is about how and where the product reaches customers: shops, online, wholesalers or direct.' },
    { t: 'Marketing', q: 'What is penetration pricing?', a: 'Setting a low price to gain market share quickly', w: ['Setting a high price when a product is launched', 'Pricing at the same level as competitors', 'Adding a fixed percentage to unit cost'], why: 'A low launch price attracts customers away from rivals; the price may be raised once the product is established.' },
    { t: 'Marketing', q: 'A new games console launches at a high price that falls over time. What pricing strategy is this?', a: 'Price skimming', w: ['Penetration pricing', 'Competitive pricing', 'Cost-plus pricing'], why: 'Skimming charges early adopters a high price for a new, unique product, then lowers it to reach more customers.' },
    { t: 'Marketing', q: 'In which stage of the product life cycle do sales rise most rapidly?', a: 'Growth', w: ['Introduction', 'Maturity', 'Decline'], why: 'In growth, the product becomes known and sales climb quickly. In maturity, sales level off at their peak.' },
    { t: 'Marketing', q: 'Which is an example of primary market research?', a: 'A questionnaire given to shoppers', w: ['Government population statistics', 'Articles in a trade magazine', 'Competitors’ published accounts'], why: 'Primary research is collected first-hand for the business’s own purpose. The others already exist, so they are secondary.' },
    { t: 'Marketing', q: 'A firm’s sales are $3 million in a market worth $12 million. What is its market share?', a: '25%', w: ['4%', '33%', '9%'], why: 'Market share = firm’s sales ÷ total market sales × 100 = 3 ÷ 12 × 100 = 25%.' },
    { t: 'Marketing', q: 'Which is an extension strategy for a product in maturity?', a: 'Relaunching it in new packaging', w: ['Withdrawing it from the market', 'Reducing its advertising budget to zero', 'Raising its price sharply'], why: 'Extension strategies such as new packaging, new markets or new uses aim to delay decline and keep sales up.' },

    // Operations management
    { t: 'Operations', q: 'Making a custom-designed wedding cake is an example of which production method?', a: 'Job production', w: ['Batch production', 'Flow production', 'Mass production'], why: 'Job production makes one unique item to a customer’s exact specification, usually by skilled workers.' },
    { t: 'Operations', q: 'A bakery makes 200 white loaves, then switches to 200 brown loaves. What production method is this?', a: 'Batch production', w: ['Job production', 'Flow production', 'Continuous production'], why: 'Batch production makes a group of identical items before the equipment is changed over to make a different batch.' },
    { t: 'Operations', q: 'What is the main benefit of just-in-time (JIT) stock control?', a: 'Less money is tied up in stock and less storage is needed', w: ['The firm can never run out of materials', 'Suppliers can deliver whenever they like', 'Large buffer stocks protect against delays'], why: 'JIT orders materials only as they are needed. It saves storage and working capital but depends on reliable suppliers.' },
    { t: 'Operations', q: 'What is kaizen?', a: 'Continuous small improvements suggested by workers', w: ['A single major change made by managers', 'Checking every finished product for faults', 'Buying stock only when it is needed'], why: 'Kaizen is part of lean production: many small, frequent improvements add up to large gains in efficiency.' },
    { t: 'Operations', q: 'How does quality assurance differ from quality control?', a: 'Quality is checked at every stage, not only at the end', w: ['Only finished products are inspected', 'Customers check quality themselves', 'Quality is checked by an outside firm only'], why: 'Quality control inspects finished products. Quality assurance builds checks into every stage so faults are prevented, cutting waste.' },
    { t: 'Operations', q: 'Fixed costs are $6,000, the selling price is $10 and the variable cost is $4 per unit. What is break-even output?', a: '1,000 units', w: ['600 units', '1,500 units', '429 units'], why: 'Break-even = fixed costs ÷ contribution per unit = 6,000 ÷ (10 − 4) = 6,000 ÷ 6 = 1,000 units.' },
    { t: 'Operations', q: 'Break-even output is 1,000 units and the firm produces 1,400 units. What is the margin of safety?', a: '400 units', w: ['1,400 units', '2,400 units', '40 units'], why: 'Margin of safety = actual output − break-even output = 1,400 − 1,000 = 400 units.' },
    { t: 'Operations', q: 'Which location factor matters most for a bakery selling fresh bread?', a: 'Being close to its customers', w: ['Being close to a port', 'Being close to cheap land far from towns', 'Being close to its raw material suppliers'], why: 'Fresh bread is perishable and bought often, so a bakery needs to be where its customers are.' },
    { t: 'Operations', q: 'Which is a purchasing economy of scale?', a: 'Bulk-buying discounts from suppliers', w: ['Cheaper loans because the firm is large', 'Spreading advertising costs over more sales', 'Using specialist managers'], why: 'Purchasing economies come from buying in large quantities. The others are financial, marketing and managerial economies.' },

    // Financial information and decisions
    { t: 'Finance', q: 'Which is an internal source of finance?', a: 'Retained profit', w: ['A bank loan', 'A bank overdraft', 'Issuing new shares'], why: 'Internal finance comes from within the business. Retained profit costs no interest, but the business must have made a profit.' },
    { t: 'Finance', q: 'Which is the best source of finance for a short-term cash-flow gap?', a: 'A bank overdraft', w: ['Issuing new shares', 'A 25-year mortgage', 'A long-term debenture'], why: 'An overdraft is flexible and only used when needed. Long-term sources are unsuitable for a temporary gap.' },
    { t: 'Finance', q: 'Opening cash balance is $2,000, cash inflows are $5,000 and cash outflows are $6,500. What is the closing balance?', a: '$500', w: ['−$500', '$3,500', '$13,500'], why: 'Net cash flow = 5,000 − 6,500 = −1,500. Closing balance = opening balance + net cash flow = 2,000 − 1,500 = $500.' },
    { t: 'Finance', q: 'Revenue is $50,000, cost of sales is $30,000 and expenses are $12,000. What is gross profit?', a: '$20,000', w: ['$8,000', '$38,000', '$62,000'], why: 'Gross profit = revenue − cost of sales = 50,000 − 30,000 = $20,000. Taking off expenses too gives profit of $8,000.' },
    { t: 'Finance', q: 'Revenue is $80,000 and gross profit is $20,000. What is the gross profit margin?', a: '25%', w: ['4%', '20%', '400%'], why: 'Gross profit margin = gross profit ÷ revenue × 100 = 20,000 ÷ 80,000 × 100 = 25%.' },
    { t: 'Finance', q: 'Current assets are $30,000 and current liabilities are $20,000. What is the current ratio?', a: '1.5', w: ['0.67', '2.5', '10,000'], why: 'Current ratio = current assets ÷ current liabilities = 30,000 ÷ 20,000 = 1.5, so the firm can cover short-term debts.' },
    { t: 'Finance', q: 'What does a statement of financial position show?', a: 'Assets and liabilities at a point in time', w: ['Revenue and costs over a year', 'Cash inflows and outflows each month', 'Forecast sales for next year'], why: 'The statement of financial position is a snapshot of what a business owns and owes. The income statement covers a period.' },

    // External influences
    { t: 'External influences', q: 'During a recession, which business is likely to suffer most?', a: 'A luxury car dealer', w: ['A discount supermarket', 'A budget clothing shop', 'A repair shop for used cars'], why: 'Luxury goods have high income elasticity, so sales fall sharply when incomes fall. Budget firms may even gain.' },
    { t: 'External influences', q: 'How does a rise in interest rates affect a business with large loans?', a: 'Its loan repayments and costs rise', w: ['Its loan repayments fall', 'Its sales automatically rise', 'Its loans no longer need repaying'], why: 'Higher interest increases the cost of borrowing, squeezing profit and making new investment less attractive.' },
    { t: 'External influences', q: 'The home currency appreciates. What happens to an exporter?', a: 'Its products cost more abroad, so they may be harder to sell', w: ['Its products cost less abroad, so sales rise', 'Its imported materials become dearer', 'Nothing, because exports are priced in the home currency only'], why: 'Remember SPICED: Strong Pound (currency), Imports Cheap, Exports Dear. A stronger currency hurts exporters’ competitiveness.' },
    { t: 'External influences', q: 'A firm switches to recycled packaging to reduce its environmental impact. What is this an example of?', a: 'Corporate social responsibility', w: ['Price discrimination', 'Vertical integration', 'Market segmentation'], why: 'CSR means acting in the interests of society and the environment beyond what the law requires, which can also improve reputation.' },
    { t: 'External influences', q: 'What is a benefit to a host country when a multinational opens a factory there?', a: 'New jobs and skills for local workers', w: ['All profits must stay in the host country', 'Local firms face less competition', 'The multinational pays no tax there'], why: 'Multinationals create jobs, train workers and may pay taxes, though profits can flow back to the home country.' },
    { t: 'External influences', q: 'Why might a government put tariffs on imports?', a: 'To protect domestic firms from foreign competition', w: ['To make imports cheaper for consumers', 'To encourage more imports', 'To help foreign exporters'], why: 'A tariff raises the price of imports, making home-produced goods relatively cheaper.' },
  ],
  activities: [
    {
      type: 'sort', title: 'Fixed or variable?',
      prompt: 'Sort each cost: does it stay the same whatever the output, or change with output?',
      groups: ['Fixed costs', 'Variable costs'],
      items: [
        ['Rent on the factory', 0], ['Managers’ salaries', 0], ['Insurance premiums', 0], ['Interest on a loan', 0],
        ['Business rates', 0], ['Website hosting fee', 0],
        ['Raw materials', 1], ['Packaging for each item', 1], ['Piece-rate wages', 1], ['Delivery fuel per order', 1],
        ['Sales commission', 1], ['Components bought per unit', 1],
      ],
    },
    {
      type: 'order', title: 'The recruitment process',
      prompt: 'Put the stages of recruitment and selection in order.',
      items: [
        'Identify the vacancy',
        'Write the job description',
        'Write the person specification',
        'Advertise the job',
        'Shortlist applicants',
        'Interview and test candidates',
        'Offer the job and agree a contract',
        'Induction training',
      ],
    },
    {
      type: 'match', title: 'Sources of finance',
      prompt: 'Match each source of finance to its key feature.',
      items: [
        ['Retained profit', 'Internal, no interest, but less for owners'],
        ['Bank overdraft', 'Flexible short-term borrowing, high interest'],
        ['Bank loan', 'Fixed sum repaid with interest over years'],
        ['Share issue', 'No repayment, but ownership is diluted'],
        ['Trade credit', 'Pay suppliers later, often within 30 days'],
        ['Leasing', 'Use equipment without buying it outright'],
        ['Crowdfunding', 'Many small investors contribute online'],
        ['Government grant', 'Money that need not be repaid, with conditions'],
      ],
    },
  ],
  lesson: {
    title: 'Costs, break-even and finance',
    steps: [
      { min: 5, name: 'Do Now', what: 'Run a 5-question Do Now from Teacher tools on last lesson’s topic. Use the random picker to choose who explains each answer.', tool: 'tools' },
      { min: 10, name: 'Interactive lesson', what: 'Open the Learn lessons and teach costs and break-even. Use the live model to change price and fixed costs while students predict the new break-even point.', link: 'subjects/business/learn/index.html#business', linkText: 'Business lessons' },
      { min: 7, name: 'Fixed or variable sort', what: 'Pairs complete the Fixed or variable sort, then calculate break-even for a made-up café using two of the costs.', tool: 'activity' },
      { min: 13, name: 'Case practice with marking', what: 'Students answer a Paper 1 case question in Practice. Compare the Instant examiner or local AI feedback, then rewrite the weakest paragraph using the AO highlights.', link: 'subjects/business/learn/index.html#practice', linkText: 'Exam practice' },
      { min: 12, name: 'Finance Raid', what: 'Split the class into teams and run a Raid filtered to Finance, then Operations. Every calculation must be shown on a whiteboard before the team answers.', tool: 'raid' },
      { min: 3, name: 'Exit ticket', what: 'Run the 3-question Exit ticket from Teacher tools. Students who miss one try the Quick Quiz on that chapter for homework.', tool: 'tools' },
    ],
    ideas: [
      'Concept video starter: play a concept video from Films, pause before the key point for predictions, then run a short Raid on that topic.',
      'Marking workshop: everyone writes the same 8-mark Paper 1 answer, the class compares local AI feedback, and you use the manual override discussion to agree a fair mark together.',
      'Paper 2 simulation: groups take one case study from the Paper 2 simulator, read the appendices, and each group writes a 12-mark recommendation timed with the countdown.',
      'Boss Battle versus Raid: run the site’s own Boss Battle as individual practice, then bring the class together for a team Raid and record team scores on the scoreboard.',
      'Key terms relay: use Key terms and Flashcards to prepare, then the Sources of finance match as a race between pairs, finishing with a Raid on Business activity.',
      'Recruitment role-play: order the recruitment process, then groups write a job description and person specification for a real local business and interview one another.',
    ],
  },
});

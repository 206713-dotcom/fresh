const fs = require('fs'), path = require('path');
const dir = 'C:/Users/jayde/Documents/GitHub/fresh/subjects/business/data/videos/fragments/';
const SPEC = [
  ['VID_U1_0303.json', 0, 'Kestrel Cycles builds forty bikes a week in one Sheffield workshop, but the order book keeps growing. The owner wants to expand. Should the firm hire more machinists, buy new equipment, or join with another business? Every choice changes the workforce. This lesson looks at why firms grow and why some stay small.'],
  ['VID_U1_0303.json', 4, 'External growth means joining with another business. A merger happens when two firms agree to combine into one. A takeover is when one firm buys control of another. Horizontal integration joins firms at the same stage of production. Vertical integration joins a supplier or a customer. Each route brings speed and risk.'],
  ['VID_U3_0303.json', 3, 'Through a retailer, the workshop sells to a shop which then sells to the public. The shop takes a margin, but it displays the stools and reaches shoppers the maker cannot. The producer loses some control over presentation. For mass-market furniture, that reach is usually worth the margin.'],
  ['VID_U3_0303.json', 4, 'A wholesaler sits between the maker and the retailer. It buys a large order, stores it, then breaks it into smaller lots for many shops. The maker saves time and storage. A wholesaler takes its own margin, and the maker sits further from the final customer.'],
  ['VID_U3_0303.json', 7, 'So how do you choose? Compare cost, control and coverage. Direct selling keeps the full margin but needs a website and delivery system. Retailers bring reach at the cost of a margin. Wholesalers help with many small shops. Agents bring local knowledge for a commission.']
];
for (const [f, i, text] of SPEC) {
  const p = path.join(dir, f);
  const v = JSON.parse(fs.readFileSync(p, 'utf8'));
  v.scenes[i].voiceover_script = text;
  v.scenes[i].word_count = text.trim().split(/\s+/).length;
  fs.writeFileSync(p, JSON.stringify(v, null, 2) + '\n');
  console.log(f + ' scene ' + (i + 1) + ' -> ' + v.scenes[i].word_count + ' words');
}

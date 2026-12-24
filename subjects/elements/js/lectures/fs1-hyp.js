/* Elements lecture: Hypothesis testing (Pearson Edexcel 9FM0, Further Statistics 1 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs1-hyp",
 "viz": [
  "bars",
  {
   "v": [
    0.1353,
    0.2707,
    0.2707,
    0.1804,
    0.0902,
    0.0361,
    0.012,
    0.0034,
    0.0009
   ],
   "l": [
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8
   ],
   "hl": [
    6,
    7,
    8
   ],
   "yl": "Po(2): critical region X ≥ 6"
  }
 ],
 "hook": "So today, we're going to test claims about rates and probabilities. Has the accident rate on a road really fallen since the speed cameras went up? Is a new machine really less likely to make a faulty part? And by the end, you'll be able to set up and carry out a test for the mean of a Poisson distribution, and for the parameter of a geometric one. The method is the one you already know. Only the distributions are new.",
 "ideas": [
  "So how do we start? With the hypotheses, always written in terms of the parameter. For a Poisson test, the null hypothesis fixes lambda at its usual value. The alternative says it has gone up, gone down, or just changed. And here's the trap. If the data cover three weeks, scale lambda to three weeks before you do anything else.",
  "Next, the critical region. That's the set of the most extreme values, whose total probability is no more than the significance level. Build it from the tail inwards. Keep adding values until one more would take you over the level. Have a look at the bars: the critical region is the little group right out at the edge.",
  "But here's the surprising part. With a discrete distribution you usually can't hit five percent exactly. The actual significance level is the true probability of landing in the critical region when the null hypothesis is true. It's usually a bit less than the level you were asked for. Questions love asking for it, so always be ready to state it.",
  "What if the alternative just says the rate has changed? Then it's a two-tailed test. Split the significance level in half, and put one half in each tail. So at five percent, each tail can hold at most two and a half percent. Find the two tails separately, then add their probabilities for the actual significance level.",
  "Now the geometric test. Say the null hypothesis is that p equals some value. If the first success comes really early, that suggests p is bigger than claimed. If you wait a long time, that suggests p is smaller. So for a long wait you need the chance of waiting at least that long. That's one minus p, to the power x minus one, because the first x minus one trials all failed.",
  "Finally, the conclusion. Compare your probability with the significance level, or your value with the critical region. Then say it in context: there is evidence that the accident rate has fallen, or there isn't. Never say the null hypothesis is proved. Not rejecting it just means the data aren't unusual enough."
 ],
 "examples": [
  {
   "q": "Accidents occurred at a rate of $2$ per week. After safety changes there is $1$ accident in $3$ weeks. Test at the $5\\%$ level whether the rate has fallen.",
   "steps": [
    "H_0: \\lambda = 6,\\quad H_1: \\lambda < 6 \\text{ (for 3 weeks)}",
    "P(X \\le 1) = e^{-6}(1 + 6) = 0.0174 < 0.05",
    "\\text{Reject } H_0: \\text{ there is evidence that the accident rate has fallen}"
   ],
   "a": "\\text{reject } H_0"
  },
  {
   "q": "Under $H_0$, $X \\sim \\text{Po}(2)$. Find the critical region for $H_1: \\lambda > 2$ at the $5\\%$ level.",
   "steps": [
    "P(X \\ge 5) = 1 - 0.9473 = 0.0527 > 0.05",
    "P(X \\ge 6) = 1 - 0.9834 = 0.0166 < 0.05",
    "X \\ge 6 \\text{, actual significance level } 1.66\\%"
   ],
   "a": "X \\ge 6"
  },
  {
   "q": "Under $H_0: p = 0.1$, a test rejects $H_0$ if the first success comes on trial $1$ or $2$. Find the actual significance level.",
   "steps": [
    "P(X \\le 2) = 1 - (0.9)^2",
    "= 0.19"
   ],
   "a": "19\\%"
  },
  {
   "q": "A machine is claimed to make a faulty item with probability $0.2$. After a service, the first faulty item is the $15$th one made. Test, at the $5\\%$ level, whether the probability has decreased.",
   "steps": [
    "H_0: p = 0.2,\\quad H_1: p < 0.2,\\quad X \\sim \\text{Geo}(0.2)",
    "P(X \\ge 15) = 0.8^{14} = 0.0440",
    "0.0440 < 0.05: \\text{ reject } H_0 \\text{; there is evidence that the probability of a fault has decreased}"
   ],
   "a": "\\text{reject } H_0",
   "say": [
    "The null hypothesis is p equals nought point two, and a long wait points to a smaller p, so the alternative is p less than nought point two.",
    "Waiting at least fifteen items means the first fourteen were all fine: nought point eight to the power fourteen, which is nought point nought four four.",
    "That's less than nought point nought five, so we reject the null hypothesis. There's evidence that the machine now makes faults less often."
   ]
  },
  {
   "q": "Under $H_0$, $X \\sim \\text{Po}(8)$. Find the critical region for a test of $H_1: \\lambda \\ne 8$ at the $5\\%$ level, and its actual significance level.",
   "steps": [
    "\\text{Lower tail: } P(X \\le 2) = 0.0138 < 0.025,\\quad P(X \\le 3) = 0.0424 > 0.025",
    "\\text{Upper tail: } P(X \\ge 14) = 0.0342 > 0.025,\\quad P(X \\ge 15) = 0.0173 < 0.025",
    "X \\le 2 \\text{ or } X \\ge 15,\\quad \\text{actual significance level } 0.0138 + 0.0173 = 0.0311"
   ],
   "a": "X \\le 2 \\text{ or } X \\ge 15",
   "say": [
    "It's two-tailed, so each tail can hold at most two and a half percent. In the lower tail, up to two is fine, but up to three goes over.",
    "In the upper tail, fourteen or more is too big, but fifteen or more fits.",
    "So the critical region is X at most two, or X at least fifteen, and the actual significance level is the two tails added: nought point nought three one one."
   ]
  }
 ]
});

/* The video, written by hand in short parts, one syllabus point each (js/vx/build.js uses it in place of the lecture's own scenes). */
(function () {
  const R = String.raw;
  const pois = (l, n) => { const out = []; let p = Math.exp(-l); for (let k = 0; k < n; k++) { out.push(+p.toFixed(4)); p = p * l / (k + 1); } return out; };
  const only = (v, keep) => v.map((x, k) => (keep(k) ? x : 0));
  const geo = (p, n) => Array.from({length: n}, (_, i) => +(Math.pow(1 - p, i) * p).toFixed(4));
  const P4 = pois(4, 15), P15 = pois(15, 31), P6 = pois(6, 17), P7 = pois(7, 19), P16 = pois(16, 31);
  const mark = (id, x, h, text, col, an) => ({id, seg: [[x, 0], [x, h]], dashed: true, color: col || 'pink', label: text, anchor: an || 'n', labelAt: 1});
  EL.lec.specs['fs1-hyp'].video = { asks: 2, scenes: [

    { part: 'The logic of a test', k: [0, 5], layout: 'split',
      figure: { view: [-0.8, 14.8, -0.012, 0.22], axes: 'x', ticks: 2 },
      beats: [
        { say: "So today, we're going to decide when a count is too big, or too small, to be just chance. And by the end, you'll be able to test a Poisson rate and a geometric probability, find critical regions, and state their actual significance levels.",
          do: [{title: 'The logic of a test'}, {draw: {id: 'pv', bars: {values: P4, x0: 0, width: 0.6}, color: 'muted'}}] },
        { say: "A help desk gets complaints at random, four a week on average. New software goes in, and the next week there are nine complaints. Has the rate gone up? Or was it just a bad week?",
          do: [{text: 'Usually $4$ a week. After the change: $9$. Real, or chance?', tone: 'accent'}, {draw: mark('obs', 9, 0.15, 'observed')}] },
        { say: "Here's the trick. We assume nothing has changed, and ask: how surprising is nine? If the rate is still four, the weekly count follows a Poisson distribution with mean four.", t: R`If nothing changed, $X \sim \text{Po}(4)$.`,
          do: [{fade: 'pv'}, {draw: {id: 'b', bars: {values: P4, x0: 0, width: 0.6}}}] },
        { say: "Nine is out here, in the tail. Not impossible, but rare. And so is anything bigger. So we add up nine or more.",
          do: [{draw: {id: 't', bars: {values: only(P4, k => k >= 9), x0: 0, width: 0.6}, color: 'orange'}}] },
        { say: "That's one minus P of X at most eight. From the tables, that's one minus nought point nine seven eight six, which is nought point nought two one four.", t: R`$P(X \ge 9) = 1 - P(X \le 8) = 1 - 0.9786 = 0.0214$`,
          do: [{math: R`P(X \ge 9) = 1 - P(X \le 8) = 0.0214`, id: 'pv'}], pause: 1.2 },
        { say: "So if nothing had changed, a week this bad would happen only about two percent of the time. That's the p-value.", do: [{highlight: 'pv'}] },
        { say: "Now we write it out properly. The null hypothesis, H nought, says lambda is four: nothing has changed. The alternative, H one, says lambda is more than four.", t: R`$H_0: \lambda = 4$, $H_1: \lambda > 4$.`,
          do: [{clear: 'board'}, {math: R`H_0: \lambda = 4 \qquad H_1: \lambda > 4`, id: 'h'}] },
        { say: "Why more than, and not just different? Because the question asks whether the rate has gone up. That makes it a one-tailed test.", do: [{math: R`\text{one-tailed: only the upper tail}`}, {highlight: 't'}] },
        { say: "At the five percent level, we reject H nought if the p-value is below nought point nought five. Ours is nought point nought two one four. So we reject H nought.", t: R`$0.0214 < 0.05$, so reject $H_0$.`,
          do: [{math: R`0.0214 < 0.05 \;\Rightarrow\; \text{reject } H_0`, id: 'dec'}] },
        { say: "And then the most important line: say it in context. There is evidence, at the five percent level, that the rate of complaints has increased.",
          do: [{text: 'There is evidence at the 5% level that the rate of complaints has increased.', id: 'ctx', tone: 'good'}, {box: 'ctx'}], pause: 1.4 },
        { say: "Notice the wording. Evidence, not proof. A test never proves anything. And if we don't reject, we don't say H nought is true. We say there isn't enough evidence that the rate has changed.",
          do: [{list: ['Reject $H_0$: evidence for $H_1$.', 'Do not reject: not enough evidence. Never "$H_0$ is true".']}] },
        { say: "Your turn. Same help desk, but this time there are eight complaints in a week. Test at the five percent level whether the rate has increased. P of X at most seven, for Poisson four, is nought point nine four eight nine.", t: R`$X = 8$. Given $P(X \le 7) = 0.9489$ for $\text{Po}(4)$.`,
          do: [{clear: 'board'}, {try: 'Pause the video and try: $8$ complaints. Test at 5%. ($P(X \\le 7) = 0.9489$)', seconds: 30}, {fade: 't'}, {animate: {id: 'obs', to: {seg: [[8, 0], [8, 0.15]]}, dur: 1.2}}] },
        { say: "P of X at least eight is one minus nought point nine four eight nine, which is nought point nought five one one. That's just above nought point nought five. So we don't reject H nought: there isn't enough evidence that the rate has increased.", t: R`$P(X \ge 8) = 0.0511 > 0.05$: do not reject $H_0$.`,
          do: [{answer: R`$P(X \ge 8) = 0.0511 > 0.05$: not enough evidence that the rate has increased.`}, {draw: [{id: 't8', bars: {values: only(P4, k => k >= 8), x0: 0, width: 0.6}, color: 'orange'}, {label: [11.5, 0.05], text: '$0.0511$', color: 'orange'}]}], pause: 1.4 },
        { say: "So close! But a test has a line, and nought point nought five one one is on the wrong side of it.", do: [{math: R`0.0511 > 0.05`, id: 'line'}, {box: 'line'}, {highlight: 't8'}] },
        { say: "The mistake that costs marks: finding P of X equals eight, the single value, instead of eight or more. The p-value is always the observed value or anything more extreme.",
          do: [{math: R`P(X = 8)`, id: 'bad'}, {strike: 'bad'}, {math: R`P(X \ge 8)`, id: 'good'}, {draw: {id: 'one8', bars: {values: only(P4, k => k === 8), x0: 0, width: 0.6}, color: 'pink'}}, {highlight: 't8', at: 2.5}] },
        { say: "So assume H nought, find how likely a result this extreme is, compare with the significance level, and conclude in context.",
          do: [{text: 'Assume $H_0$, find $P$(this extreme or more), compare, conclude in context.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Scaling the rate, and the lower tail', k: [0, 5], layout: 'split',
      figure: { view: [-0.8, 30.8, -0.008, 0.12], axes: 'x', ticks: 5 },
      beats: [
        { say: "A junction has two and a half accidents a month, on average. Speed cameras go in. Over the next six months, there are eight accidents. Is that evidence the cameras have helped?",
          do: [{title: 'Scaling the rate, and the lower tail'}, {math: R`2.5 \text{ a month}; \quad 8 \text{ in six months: fewer?}`}, {draw: mark('obs', 8, 0.07, 'observed $8$', 0, 'w')}] },
        { say: "First thing: the rate is per month, but the count is over six months. So scale lambda to match. Six times two and a half is fifteen.", t: R`Scale: $6 \times 2.5 = 15$.`,
          do: [{math: R`\lambda = 6 \times 2.5 = 15`, id: 'sc'}, {draw: {id: 'b', bars: {values: P15, x0: 0, width: 0.6}}}] },
        { say: "So under H nought, the six-month count is Poisson fifteen. And this time the question is about a decrease, so H one is lambda less than fifteen.", t: R`$H_0: \lambda = 15$, $H_1: \lambda < 15$.`,
          do: [{math: R`H_0: \lambda = 15 \qquad H_1: \lambda < 15`, id: 'h'}] },
        { say: "Now the extreme direction is small counts. So the p-value is eight or fewer: the lower tail.",
          do: [{draw: {id: 't', bars: {values: only(P15, k => k <= 8), x0: 0, width: 0.6}, color: 'orange'}}] },
        { say: "From the tables for Poisson fifteen, P of X at most eight is nought point nought three seven four.", t: R`$P(X \le 8) = 0.0374$`,
          do: [{math: R`P(X \le 8) = 0.0374 < 0.05`, id: 'pv'}], pause: 1.2 },
        { say: "That's below five percent. So reject H nought. There is evidence, at the five percent level, that the rate of accidents has gone down since the cameras went in.",
          do: [{text: 'Evidence at the 5% level that the accident rate has decreased.', id: 'ctx', tone: 'good'}, {box: 'ctx'}], pause: 1.4 },
        { say: "Careful, though. It's evidence the rate went down, not proof that the cameras caused it. Maybe the roads were quieter. Statistics can't tell you why.", do: [{math: R`\text{evidence of a decrease} \ne \text{proof of the cause}`, id: 'cause'}, {box: 'cause'}] },
        { say: "Here's the set-up in general. Hypotheses about lambda. Then, under H nought, X is Poisson with lambda scaled to the interval you observed. And the tail you use points the way H one points.",
          do: [{clear: 'board'}, {list: [R`$H_0: \lambda = \lambda_0$; $H_1: \lambda > \lambda_0$, $< \lambda_0$ or $\ne \lambda_0$`, R`Scale $\lambda_0$ to the interval observed.`, 'Use the tail that $H_1$ points to.']}, {highlight: 't'}] },
        { say: "Your turn. Typos occur at two per page on average. A new editor's eight pages contain nine typos. Test, at the five percent level, whether her rate is lower. P of X at most nine, for Poisson sixteen, is nought point nought four three three.", t: R`$8$ pages, $9$ typos. Given $P(X \le 9) = 0.0433$ for $\text{Po}(16)$.`,
          do: [{clear: 'figure'}, {try: 'Pause the video and try: $2$ per page; $8$ pages have $9$ typos. Test at 5%. ($\\text{Po}(16)$: $P(X \\le 9) = 0.0433$)', seconds: 30}, {draw: [{id: 'b16', bars: {values: P16, x0: 0, width: 0.6}, color: 'muted'}, mark('o9', 9, 0.07, 'observed $9$', 0, 'w')]}] },
        { say: "Scale: eight pages at two per page gives sixteen. H nought is lambda equals sixteen, H one is lambda less than sixteen. P of X at most nine is nought point nought four three three, below nought point nought five. So reject H nought: there is evidence her typo rate is lower.", t: R`$\lambda = 16$; $P(X \le 9) = 0.0433 < 0.05$: evidence her rate is lower.`,
          do: [{answer: R`$H_0: \lambda = 16$, $H_1: \lambda < 16$; $P(X \le 9) = 0.0433 < 0.05$: evidence her rate is lower.`}, {draw: [{id: 't16', bars: {values: only(P16, k => k <= 9), x0: 0, width: 0.6}, color: 'orange'}, {label: [4, 0.04], text: '$0.0433$', color: 'orange'}]}], pause: 1.4 },
        { say: "The slip here is forgetting to scale, and testing nine against Poisson two. The rate and the count must cover the same stretch.",
          do: [{math: R`X \sim \text{Po}(2), \ P(X \le 9)`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So scale lambda to the interval first, and use the tail that H one points to.",
          do: [{text: 'Scale $\\lambda$ to the interval; use the tail $H_1$ points to.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Critical regions and the actual significance level', k: [1, 2], layout: 'split',
      figure: { view: [-0.8, 16.8, -0.01, 0.19], axes: 'x', ticks: 2 },
      beats: [
        { say: "Sometimes you set the rule before you collect the data. Which counts would make you reject H nought? That set of counts is the critical region.",
          do: [{title: 'Critical regions'}, {text: 'Which counts would make us reject $H_0$?', tone: 'accent'}, {draw: {id: 'pv', bars: {values: P6, x0: 0, width: 0.6}, color: 'muted'}}] },
        { say: "Say H nought is lambda equals six, H one is lambda greater than six, at the five percent level. Here's Poisson six.", t: R`$H_0: \lambda = 6$, $H_1: \lambda > 6$, at 5%.`,
          do: [{math: R`H_0: \lambda = 6 \qquad H_1: \lambda > 6`}, {fade: 'pv'}, {draw: {id: 'b', bars: {values: P6, x0: 0, width: 0.6}}}] },
        { say: "We build the region from the far end, the most extreme values, adding bars one at a time. Thirteen or more: about nought point nought nought eight eight.", t: R`$P(X \ge 13) \approx 0.0088$`,
          do: [{draw: {id: 't', bars: {values: only(P6, k => k >= 13), x0: 0, width: 0.6}, color: 'orange'}}, {table: [['region', 'probability'], ['$X \\ge 13$', '$0.0088$']], id: 'tb'}] },
        { say: "Add twelve: nought point nought two zero one. Still under five percent.", t: R`$P(X \ge 12) = 0.0201$`,
          do: [{animate: {id: 't', to: {bars: {values: only(P6, k => k >= 12)}}, dur: 1}}, {math: R`P(X \ge 12) = 0.0201`}] },
        { say: "Add eleven: nought point nought four two six. Still under.", t: R`$P(X \ge 11) = 0.0426$`,
          do: [{animate: {id: 't', to: {bars: {values: only(P6, k => k >= 11)}}, dur: 1}}, {math: R`P(X \ge 11) = 0.0426`, id: 'ok'}] },
        { say: "Add ten: nought point nought eight three nine. Too much! That's over five percent, so ten can't be in the region.", t: R`$P(X \ge 10) = 0.0839$: too much.`,
          do: [{animate: {id: 't', to: {bars: {values: only(P6, k => k >= 10)}}, dur: 1}}, {math: R`P(X \ge 10) = 0.0839`, id: 'no'}, {strike: 'no'}] },
        { say: "So step back. The critical region is X at least eleven.",
          do: [{animate: {id: 't', to: {bars: {values: only(P6, k => k >= 11)}}, dur: 1}}, {math: R`\text{critical region: } X \ge 11`, id: 'cr'}, {box: 'cr'}], pause: 1.4 },
        { say: "So the rule is: the critical region is the most extreme values whose total probability is at most the significance level. The value where it starts, eleven, is the critical value.", do: [{highlight: 't'}, {draw: {id: 'cv', vector: [[13.5, 0.07], [11.1, 0.03]], color: 'yellow', label: 'critical value $11$', anchor: 'n', labelAt: 0}}] },
        { say: "Now here's a subtle point. If H nought is true, how often do we wrongly land in the critical region? Not five percent. It's nought point nought four two six, four point two six percent.", t: R`If $H_0$ is true, $P(X \ge 11) = 0.0426$, not $0.05$.`,
          do: [{clear: 'board'}, {math: R`\text{actual significance level} = P(X \ge 11) = 0.0426`, id: 'asl'}, {box: 'asl'}, {fade: 'cv'}, {highlight: 't'}], pause: 1.4 },
        { say: "That's the actual significance level: the probability of the critical region, when H nought is true.", do: [{math: R`P(X \in \text{critical region} \mid H_0 \text{ true})`}] },
        { say: "So why isn't it exactly five percent? Because the counts are whole numbers. The tail probability jumps in steps, from four point two six to eight point three nine. It never lands on five. So for a discrete test, the actual level is usually below the one you asked for.",
          do: [{text: 'Counts are whole numbers: the tail jumps in steps, so it rarely hits 5% exactly.', tone: 'muted'},
            {draw: [{id: 'st', seg: [[8.5, 0.1528], [9.5, 0.1528], [9.5, 0.0839], [10.5, 0.0839], [10.5, 0.0426], [11.5, 0.0426], [11.5, 0.0201], [12.5, 0.0201], [12.5, 0.0088], [13.5, 0.0088]], color: 'pink', label: '$P(X \\ge k)$', anchor: 'e', labelAt: 0.05},
              {id: 'l5', seg: [[8, 0.05], [16.5, 0.05]], dashed: true, color: 'white', label: '$5\\%$', anchor: 'n', labelAt: 0.95}]}] },
        { say: "Your turn. H nought is lambda equals six, H one is lambda greater than six, but now at the one percent level. Use the numbers on the board to find the critical region and its actual significance level.",
          do: [{clear: 'board'}, {table: [['$k$', '12', '13', '14'], ['$P(X \\ge k)$', '0.0201', '0.0088', '0.0036']]}, {try: 'Pause the video and try: the critical region at 1%, and its actual significance level.', seconds: 25}, {fade: 'l5'}, {draw: {id: 'l1', seg: [[8, 0.01], [16.5, 0.01]], dashed: true, color: 'white', label: '$1\\%$', anchor: 'n', labelAt: 0.95}}] },
        { say: "Twelve or more is nought point nought two, over one percent. Thirteen or more is nought point nought nought eight eight, under. So the critical region is X at least thirteen, with actual significance level nought point eight eight percent.", t: R`$X \ge 13$, actual significance level $0.0088$.`,
          do: [{answer: R`Critical region $X \ge 13$; actual significance level $0.0088$`}, {animate: {id: 't', to: {bars: {values: only(P6, k => k >= 13)}}, dur: 1.2}}], pause: 1.4 },
        { say: "A classic mistake is going one bar too far, and including the value that tips you over. Always check the total is at most the significance level.",
          do: [{math: R`X \ge 12 \ (0.0201 > 0.01)`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So the critical region is the most extreme values with total probability at most the level, and its true probability is the actual significance level.",
          do: [{text: 'Critical region: extreme values, total $\\le$ the level. Its probability is the actual significance level.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Two-tailed tests', k: [3], layout: 'split',
      figure: { view: [-0.8, 18.8, -0.01, 0.17], axes: 'x', ticks: 2 },
      beats: [
        { say: "A shop sells seven umbrellas a day on average. The manager moves the display and wants to know if sales have changed. Not up, not down. Just changed.",
          do: [{title: 'Two-tailed tests'}, {text: 'Has the rate changed, either way?', tone: 'accent'}, {draw: {id: 'b', bars: {values: P7, x0: 0, width: 0.6}}}] },
        { say: "So H one is lambda not equal to seven. Now both ends count as extreme: very few sales, or a lot.", t: R`$H_0: \lambda = 7$, $H_1: \lambda \ne 7$.`,
          do: [{math: R`H_0: \lambda = 7 \qquad H_1: \lambda \ne 7`, id: 'h'}] },
        { say: "At the ten percent level, we split it fairly: five percent for each tail. Each tail gets half.", do: [{math: R`10\% = 5\% + 5\%`, id: 'half'}, {draw: [{id: 'h1', label: [1, 0.06], text: '$5\\%$', color: 'orange'}, {id: 'h2', label: [15, 0.06], text: '$5\\%$', color: 'orange'}]}] },
        { say: "The lower tail first. Two or fewer is nought point nought two nine six. Three or fewer is nought point nought eight one eight, too much. So the lower part is X at most two.", t: R`$P(X \le 2) = 0.0296$, $P(X \le 3) = 0.0818$: lower part $X \le 2$.`,
          do: [{draw: {id: 'lo', bars: {values: only(P7, k => k <= 2), x0: 0, width: 0.6}, color: 'orange'}}, {math: R`P(X \le 2) = 0.0296, \quad P(X \le 3) = 0.0818`, id: 'l'}] },
        { say: "Now the upper tail. Twelve or more is nought point nought five three three, just too much. Thirteen or more is nought point nought two seven. So the upper part is X at least thirteen.", t: R`$P(X \ge 12) = 0.0533$, $P(X \ge 13) = 0.0270$: upper part $X \ge 13$.`,
          do: [{draw: {id: 'hi', bars: {values: only(P7, k => k >= 13), x0: 0, width: 0.6}, color: 'orange'}}, {math: R`P(X \ge 12) = 0.0533, \quad P(X \ge 13) = 0.0270`, id: 'u'}] },
        { say: "So the critical region is X at most two, or X at least thirteen.", t: R`Critical region: $X \le 2$ or $X \ge 13$.`,
          do: [{clear: 'board'}, {math: R`X \le 2 \ \text{ or } \ X \ge 13`, id: 'cr'}, {box: 'cr'}], pause: 1.4 },
        { say: "And the actual significance level is the two tails added together: nought point nought two nine six plus nought point nought two seven. That's nought point nought five six six, about five point seven percent.", t: R`$0.0296 + 0.0270 = 0.0566$`,
          do: [{math: R`\text{actual significance level} = 0.0296 + 0.0270 = 0.0566`, id: 'asl'}], pause: 1.2 },
        { say: "And with an observed count, the two-tailed test compares the tail it falls in with half the level. Say the shop sells fifteen one day. P of X at least fifteen is nought point nought nought five seven, well under nought point nought five. So there's evidence sales have changed.", t: R`$P(X \ge 15) = 0.0057 < 0.05$: evidence of a change.`,
          do: [{math: R`P(X \ge 15) = 0.0057 < 0.05`, id: 'obs'}, {fade: 'h1'}, {fade: 'h2'}, {draw: mark('m15', 15, 0.1, '$15$')}] },
        { say: "Your turn. For the same test, the shop sells three umbrellas one day. Is there evidence, at the ten percent level, that sales have changed?",
          do: [{try: 'Pause the video and try: $3$ sold. Evidence of a change at 10%?', seconds: 20}, {fade: 'm15'}, {draw: mark('m3', 3, 0.1, '$3$')}] },
        { say: "Three isn't in the critical region. Or, P of X at most three is nought point nought eight one eight, more than nought point nought five. So there isn't enough evidence that the rate of sales has changed.", t: R`$P(X \le 3) = 0.0818 > 0.05$: not enough evidence of a change.`,
          do: [{answer: R`$P(X \le 3) = 0.0818 > 0.05$: not enough evidence of a change.`}, {draw: {id: 'p3', bars: {values: only(P7, k => k === 3), x0: 0, width: 0.6}, color: 'pink'}}], pause: 1.4 },
        { say: "The trap: comparing a tail with the full ten percent. Nought point nought eight one eight is under nought point one, but in a two-tailed test each tail only gets half.",
          do: [{math: R`0.0818 < 0.10 \;\Rightarrow\; \text{reject}`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So in a two-tailed test, each tail gets half the significance level.",
          do: [{text: 'Two-tailed: half the level in each tail.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Testing a geometric probability', k: [4, 5], layout: 'split',
      figure: { view: [0, 40.8, -0.006, 0.11], axes: 'x', ticks: 5 },
      beats: [
        { say: "A scratch card game claims one card in ten is a winner. Sam keeps buying, and his first win is on his twenty-fifth card. Is the game being honest?",
          do: [{title: 'Testing a geometric probability'}, {math: R`\text{claim: } p = 0.1; \quad \text{first win on card } 25`}, {draw: mark('obs', 25, 0.08, 'first win')}] },
        { say: "Here the thing we count is a wait: the cards up to the first win. So under H nought it's geometric, with p equal to nought point one.", t: R`Under $H_0$, $X \sim \text{Geo}(0.1)$.`,
          do: [{draw: {id: 'b', bars: {values: geo(0.1, 40), x0: 1, width: 0.6}}}] },
        { say: "Now think about the direction. If wins were rarer, p smaller, you'd wait longer. So a long wait is evidence for p less than nought point one.", t: R`A long wait suggests $p < 0.1$.`,
          do: [{math: R`H_0: p = 0.1 \qquad H_1: p < 0.1`, id: 'h'}] },
        { say: "The p-value is twenty five or more. And that's easy: it means the first twenty four cards all lost. Nought point nine to the power twenty four, about nought point nought eight.", t: R`$P(X \ge 25) = 0.9^{24} \approx 0.0798$`,
          do: [{draw: {id: 't', bars: {values: geo(0.1, 40).map((v, i) => (i + 1 >= 25 ? v : 0)), x0: 1, width: 0.6}, color: 'orange'}}, {math: R`P(X \ge 25) = 0.9^{24} \approx 0.0798`, id: 'pv'}], pause: 1.2 },
        { say: "At the five percent level, nought point nought eight is too big. So don't reject H nought. There isn't enough evidence that fewer than one card in ten wins. Sam was unlucky, maybe.", t: R`$0.0798 > 0.05$: not enough evidence that $p < 0.1$.`,
          do: [{text: 'Not enough evidence at 5% that the win rate is below 0.1.', id: 'ctx', tone: 'good'}, {box: 'ctx'}], pause: 1.4 },
        { say: "And the other direction? If p were bigger, success would come quickly. So a short wait is evidence for p greater than p nought, and the p-value is P of X at most x.", t: R`A short wait suggests $p > p_0$: use $P(X \le x)$.`,
          do: [{clear: 'board'}, {table: [['$H_1$', 'evidence', 'p-value'], ['$p > p_0$', 'a short wait', '$P(X \\le x)$'], ['$p < p_0$', 'a long wait', '$P(X \\ge x)$']], id: 'tab'}], pause: 1.2 },
        { say: "We can find a critical region too. For H one, p less than nought point one, at five percent, we need nought point nine to the power c minus one to be at most nought point nought five.", t: R`Need $0.9^{c - 1} \le 0.05$.`,
          do: [{math: R`0.9^{c - 1} \le 0.05 \;\Rightarrow\; c - 1 \ge \frac{\ln 0.05}{\ln 0.9} = 28.4`, id: 'c1'}] },
        { say: "So c minus one is at least twenty nine, and the critical region is X at least thirty. Its actual significance level is nought point nine to the twenty nine, about nought point nought four seven one.", t: R`Critical region $X \ge 30$; actual significance level $0.9^{29} \approx 0.0471$.`,
          do: [{math: R`X \ge 30, \quad 0.9^{29} \approx 0.0471`, id: 'c2'}, {box: 'c2'}, {animate: {id: 't', to: {bars: {values: geo(0.1, 40).map((v, i) => (i + 1 >= 30 ? v : 0))}}, dur: 1.4}}], pause: 1.4 },
        { say: "Your turn. A factory claims five percent of its items are faulty. An inspector finds the first faulty item on the second one she checks. Test, at the ten percent level, whether the fault rate is higher.",
          do: [{clear: 'all'}, {try: 'Pause the video and try: $H_0: p = 0.05$, $H_1: p > 0.05$; first fault on item $2$. Test at 10%.', seconds: 30}, {draw: [{id: 'g5', bars: {values: geo(0.05, 40), x0: 1, width: 0.6}, color: 'muted'}, mark('o2', 2, 0.08, 'first fault')]}] },
        { say: "A short wait, so use P of X at most two: one minus nought point nine five squared, which is nought point nought nine seven five. That's below nought point one, so reject H nought: there is evidence the fault rate is higher than five percent.", t: R`$P(X \le 2) = 1 - 0.95^2 = 0.0975 < 0.1$: reject $H_0$.`,
          do: [{answer: R`$P(X \le 2) = 1 - 0.95^2 = 0.0975 < 0.10$: evidence the fault rate is above 5%.`}, {draw: {id: 'g52', bars: {values: [0.05, 0.0475], x0: 1, width: 0.6}, color: 'orange'}}], pause: 1.4 },
        { say: "The trap is pointing the tail the wrong way. A quick success is evidence that p is bigger, not smaller.",
          do: [{text: 'A long wait means $p$ is larger.', id: 'bad'}, {strike: 'bad'}, {highlight: 'g52'}] },
        { say: "So for a geometric test: a short wait points to a bigger p, a long wait to a smaller p. And always finish in context.",
          do: [{text: 'Short wait: $p$ bigger, use $P(X \\le x)$. Long wait: $p$ smaller, use $P(X \\ge x)$.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] }
  ] };
})();

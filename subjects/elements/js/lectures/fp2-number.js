/* Elements lecture: Number theory (Pearson Edexcel 9FM0, Further Pure 2 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp2-number",
 "viz": [
  "table",
  {
   "h": [
    "a",
    "b",
    "a mod b"
   ],
   "r": [
    [
     "252",
     "198",
     "54"
    ],
    [
     "198",
     "54",
     "36"
    ],
    [
     "54",
     "36",
     "18"
    ],
    [
     "36",
     "18",
     "0"
    ]
   ],
   "hl": [
    [
     3,
     1
    ]
   ]
  }
 ],
 "iv": {
  "4": [
   "table",
   {
    "h": [
     "k",
     "1",
     "2",
     "3",
     "4"
    ],
    "r": [
     [
      "4ᵏ mod 7",
      "4",
      "2",
      "1",
      "4"
     ]
    ],
    "side": true,
    "hl": [
     [
      0,
      3
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to study whole numbers: how they divide, what they leave behind, and how to count with them. And by the end, you'll be able to find the remainder of a huge power in a few lines, and solve equations where only remainders matter. You use this every day without noticing. Every time you shop online, your card details are protected by codes built on remainders and prime numbers. And the key method here, the Euclidean algorithm, is more than two thousand years old: it's in Euclid's Elements.",
 "ideas": [
  "Let's start with something you've done since primary school: division with a remainder. Divide a by b, and you get a quotient q and a remainder r. So a equals q b plus r, where r is at least nought and less than b. That's the division theorem. And here's the important bit: q and r are unique. There's only one way to do it.",
  "So how do we find the highest common factor of two big numbers? The Euclidean algorithm. Divide the larger by the smaller, and keep the remainder. Then divide the smaller number by that remainder, and so on. Have a look at the table: each row's remainder moves up to be the next divisor. When the remainder hits zero, the last non-zero remainder is the H C F.",
  "Here's something surprising. You can always write the H C F as a combination of the two numbers: a x plus b y equals the H C F, for some integers x and y. That's Bézout's identity. To find x and y, run the Euclidean algorithm backwards. Start from the line that gives the H C F, and keep substituting the remainders from the lines above.",
  "Now congruences. a is congruent to b, mod n, means a and b leave the same remainder when you divide by n. Or, put another way, n divides a minus b. Think of a clock: fifteen hundred hours is three o'clock, because fifteen is congruent to three, mod twelve. And you can add and multiply congruences just like equations.",
  "Congruences behave really nicely. Every number is congruent to itself. If a is congruent to b, then b is congruent to a. And if a matches b, and b matches c, then a matches c. You can subtract them too. But the most useful is the power law: if a is congruent to b, then a to the k is congruent to b to the k. Have a look at the table: four cubed is congruent to one, mod seven, so the powers of four repeat every three steps.",
  "Fermat's little theorem gives a shortcut for primes. If p is prime and doesn't divide a, then a to the p minus one is congruent to one, mod p. So to find a big power mod p, split the index into multiples of p minus one, plus a bit left over. The multiples all become one. You don't need to prove it, but you do need to use it.",
  "Divisibility tests are quick checks that come from congruences. Ten is congruent to nought, mod two, five and ten, so only the last digit matters for those. A hundred is divisible by four, so for four, check the last two digits. Ten is congruent to one, mod three and nine, so add up the digits. For six, test for two and three. And here's the clever one: ten is congruent to minus one, mod eleven, so take the digits with alternating signs.",
  "So when can you solve a x congruent to b, mod n? Here's the rule: there's a solution exactly when the H C F of a and n divides b. If the H C F is one, a has an inverse, mod n. Use Bézout to find it: if a x plus n y equals one, then x is the inverse. Multiply both sides by it, and you're done. If the H C F is bigger than one but divides b, divide everything through by it first.",
  "Now counting. If a task has stages, multiply the numbers of choices at each stage. That's the multiplicative principle. If the cases are separate, add their counts. And sometimes it's quicker to count everything and subtract what you don't want. Here's a neat one: each element of a set is either in a subset or out of it, so a set of n elements has two to the n subsets.",
  "For arrangements, n different objects can be lined up in n factorial ways. If some are identical, divide by the factorial of each repeated group, because swapping identical objects doesn't make a new arrangement. And for selections, where order doesn't matter, use n choose r. When there's a restriction, split it into cases and handle each one separately.",
  "So when do you use n P r, and when n C r? Ask yourself: does the order matter? If you're picking a team, and positions don't matter, it's n C r. But if each player gets a particular position, the order counts, so it's n P r. That's n factorial over n minus r, factorial. And n P r is always r factorial times n C r."
 ],
 "trap": "A congruence a x congruent to b, mod n, has no solution when the H C F of a and n doesn't divide b. Check that before you hunt for an inverse.",
 "examples": [
  {
   "q": "Solve $7x \\equiv 3 \\pmod{12}$.",
   "steps": [
    "\\gcd(7, 12) = 1, \\text{ so there is a solution}",
    "12 = 1 \\times 7 + 5,\\quad 7 = 1 \\times 5 + 2,\\quad 5 = 2 \\times 2 + 1",
    "1 = 5 - 2 \\times 2 = 3 \\times 5 - 2 \\times 7 = 3 \\times 12 - 5 \\times 7",
    "7^{-1} \\equiv -5 \\equiv 7 \\pmod{12}",
    "x \\equiv 7 \\times 3 = 21 \\equiv 9 \\pmod{12}"
   ],
   "a": "x \\equiv 9 \\pmod{12}",
   "say": [
    "The H C F of seven and twelve is one, so there's a solution.",
    "Run the Euclidean algorithm.",
    "Work backwards to write one as a combination of twelve and seven.",
    "So minus five, which is seven, mod twelve, is the inverse of seven.",
    "Multiply three by the inverse: x is congruent to nine. Check: sixty three is five twelves plus three."
   ]
  },
  {
   "q": "Show that $6x \\equiv 4 \\pmod 9$ has no solutions, and solve $6x \\equiv 3 \\pmod 9$.",
   "steps": [
    "\\gcd(6, 9) = 3 \\text{ and } 3 \\nmid 4 \\text{, so no solutions}",
    "3 \\mid 3: \\ 6x \\equiv 3 \\pmod 9 \\Rightarrow 2x \\equiv 1 \\pmod 3",
    "x \\equiv 2 \\pmod 3",
    "x \\equiv 2,\\ 5 \\text{ or } 8 \\pmod 9"
   ],
   "a": "\\text{none};\\ x \\equiv 2, 5, 8 \\pmod 9",
   "say": [
    "The H C F of six and nine is three, which doesn't divide four, so there are no solutions.",
    "Three does divide three, so divide everything, including the modulus, by three.",
    "Two times two is four, which is one, mod three. So x is two, mod three.",
    "Back in mod nine, that's three solutions: two, five and eight."
   ]
  },
  {
   "q": "How many positive integers less than $1000$ contain the digit $3$ at least once?",
   "steps": [
    "\\text{Write } 0 \\text{ to } 999 \\text{ as three digits: } 10^3 = 1000 \\text{ strings}",
    "\\text{With no } 3: \\ 9 \\times 9 \\times 9 = 729",
    "\\text{With a } 3: \\ 1000 - 729 = 271 \\ (000 \\text{ has no } 3)"
   ],
   "a": "271",
   "say": [
    "Pad every number with leading zeros, so there are a thousand three-digit strings.",
    "Count the opposite: nine choices for each digit, so seven hundred and twenty nine with no three.",
    "Subtract: two hundred and seventy one. Zero isn't positive, but it has no three, so it doesn't change the count."
   ]
  },
  {
   "q": "A team of $11$ is chosen from a squad of $21$. How many ways are there (a) if positions do not matter, (b) if each player has a different position?",
   "steps": [
    "(a)\\ {}^{21}C_{11} = \\dfrac{21!}{11!\\,10!} = 352\\,716",
    "(b)\\ {}^{21}P_{11} = \\dfrac{21!}{10!} = 1.41 \\times 10^{13}"
   ],
   "a": "352\\,716;\\ 1.41 \\times 10^{13}",
   "say": [
    "Order doesn't matter, so it's twenty one choose eleven: three hundred and fifty two thousand, seven hundred and sixteen.",
    "Now positions matter, so it's twenty one P eleven: about one point four one times ten to the thirteen. That's eleven factorial times bigger."
   ]
  },
  {
   "q": "Find the least positive residue of $4^{20}$ modulo $7$.",
   "steps": [
    "4^3 = 64 = 9 \\times 7 + 1 \\Rightarrow 4^3 \\equiv 1 \\pmod 7",
    "4^{20} = \\left(4^3\\right)^6 \\times 4^2 \\equiv 1^6 \\times 16",
    "16 \\equiv 2 \\pmod 7"
   ],
   "a": "2",
   "say": [
    "Look for a power of four that's congruent to one: four cubed is sixty four, which is one more than sixty three.",
    "Split twenty into six lots of three, plus two, and use the power law.",
    "Sixteen leaves two when you divide by seven."
   ]
  },
  {
   "q": "Without dividing, show that $25828$ is divisible by $4$ and by $11$ but not by $3$.",
   "steps": [
    "\\text{Last two digits } 28 = 4 \\times 7 \\Rightarrow 4 \\mid 25828",
    "8 - 2 + 8 - 5 + 2 = 11 \\Rightarrow 11 \\mid 25828",
    "2 + 5 + 8 + 2 + 8 = 25 \\text{, not a multiple of } 3"
   ],
   "a": "25828 = 44 \\times 587",
   "say": [
    "The last two digits are twenty eight, a multiple of four.",
    "Take the digits from the right with alternating signs: eleven, so it's divisible by eleven.",
    "The digit sum is twenty five, which isn't a multiple of three."
   ]
  },
  {
   "q": "Use the Euclidean algorithm to find $\\gcd(252, 198)$.",
   "steps": [
    "252 = 1 \\times 198 + 54",
    "198 = 3 \\times 54 + 36",
    "54 = 1 \\times 36 + 18",
    "36 = 2 \\times 18 + 0 \\Rightarrow \\gcd = 18"
   ],
   "a": "18"
  },
  {
   "q": "Find integers $x$ and $y$ with $252x + 198y = 18$.",
   "steps": [
    "18 = 54 - 36 = 54 - (198 - 3 \\times 54) = 4 \\times 54 - 198",
    "= 4(252 - 198) - 198 = 4 \\times 252 - 5 \\times 198",
    "x = 4,\\ y = -5"
   ],
   "a": "x = 4,\\ y = -5"
  },
  {
   "q": "Find the remainder when $3^{100}$ is divided by $7$.",
   "steps": [
    "3^6 \\equiv 1 \\pmod 7 \\text{ (Fermat)}",
    "3^{100} = (3^6)^{16} \\times 3^4 \\equiv 3^4 = 81",
    "81 \\equiv 4 \\pmod 7"
   ],
   "a": "4"
  },
  {
   "q": "How many different arrangements are there of the letters of the word LETTER?",
   "steps": [
    "6 \\text{ letters, with two Es and two Ts}",
    "\\dfrac{6!}{2!\\,2!} = \\dfrac{720}{4} = 180"
   ],
   "a": "180"
  }
 ]
});
/* The video, by hand: short parts, one syllabus point each */
(function () {
  const R = String.raw;
  /* a clock of n residues, 0 at the top, going clockwise */
  const at = (n, k, r) => { const t = Math.PI / 2 - 2 * Math.PI * k / n; return [+(r * Math.cos(t)).toFixed(3), +(r * Math.sin(t)).toFixed(3)]; };
  const clock = (n, pre) => [{circle: [[0, 0], 3], id: pre + 'c', color: 'muted'}].concat(
    Array.from({length: n}, (_, k) => ({point: at(n, k, 3), id: pre + k, color: 'yellow'})),
    Array.from({length: n}, (_, k) => ({label: at(n, k, 3.75), text: '$' + k + '$', id: pre + 'l' + k})));
  const chord = (n, j, k, id, color) => ({seg: [at(n, j, 2.85), at(n, k, 2.85)], arrow: true, id, color});
  /* a tree of choices: in or out for a, b and c */
  const tree = () => { const out = []; const go = (x, y, d, name) => { if (d === 3) { out.push({point: [x, y], id: 'n' + name, color: 'yellow'}); return; }
    const dx = [3.2, 1.6, 0.8][d], el = 'abc'[d];
    [[-dx, 'o'], [dx, 'i']].forEach(([s, c]) => { out.push({seg: [[x, y], [x + s, y - 1.6]], id: 't' + name + c, color: c === 'i' ? 'green' : 'muted'}); go(x + s, y - 1.6, d + 1, name + c); });
    out.push({label: [x - 0.1, y + 0.1], text: '$' + el + '$', anchor: 's', id: 'lb' + name}); };
    go(0, 3, 0, 'r'); out.push({label: [-2.2, 2.3], text: 'out', anchor: 'e', id: 'lo'}, {label: [2.2, 2.3], text: 'in', anchor: 'w', id: 'li'}); return out; };
  /* square boxes (slots or digits) of side s, bottom-left corners at xs, with labels inside */
  const boxes = (pre, xs, y, sz, texts, color = 'muted') => xs.map((x, i) => ({rect: [[x, y], sz, sz], id: pre + i, color})).concat(
    texts ? texts.map((t, i) => ({label: [xs[i] + sz / 2, y + sz / 2], text: '$' + t + '$', id: pre + 't' + i})).filter((l) => l.text !== '$$') : []);
  const under = (pre, xs, y, sz, texts, color) => texts.map((t, i) => ({label: [xs[i] + sz / 2, y], text: '$' + t + '$', id: pre + i, color: Array.isArray(color) ? color[i] : color}));
  /* Bézout chain: nodes and arrows between them, shortened at both ends */
  const NODE = {a: [0.6, 6], b: [3.8, 1.2], c: [7.6, 6], d: [11.6, 1.2]};
  const link = (u, v, id, color, label, dashed) => { const [x1, y1] = NODE[u], [x2, y2] = NODE[v], L = Math.hypot(x2 - x1, y2 - y1), k = 0.75 / L;
    return {seg: [[+(x1 + (x2 - x1) * k).toFixed(3), +(y1 + (y2 - y1) * k).toFixed(3)], [+(x2 - (x2 - x1) * k).toFixed(3), +(y2 - (y2 - y1) * k).toFixed(3)]], arrow: true, id, color, label, dashed}; };
  const DX = [1, 3.2, 5.4, 7.6], DX5 = [0.2, 2.2, 4.2, 6.2, 8.2];

  EL.lec.specs['fp2-number'].video = { asks: 2, scenes: [
    /* ---------------------------------------------------------------- Part 1 */
    { part: 'Division, and the Euclidean algorithm', k: [0, 1], layout: 'split',
      figure: { view: [-2, 21.5, -0.5, 14], axes: false, equal: true },
      beats: [
        { say: "So today, we're going to look at the whole numbers properly: how they divide, how they wrap round like a clock, and how to count arrangements. And by the end, you'll be able to find a highest common factor in a few lines, solve equations about remainders, and count without listing.",
          do: [{title: 'Division and remainders'}, {draw: [{seg: [[-0.5, 10], [21, 10]], id: 'nl', color: 'muted'}, ...[0, 5, 10, 15, 20].map((x, i) => ({point: [x, 10], id: 'm' + i, color: 'white'})), ...['0', 'b', '2b', '3b', '4b'].map((t, i) => ({label: [5 * i, 10.9], text: '$' + t + '$', id: 'ml' + i}))]}] },
        { say: "Everything starts with ordinary division. Divide a by b, and you get a quotient q and a remainder r.",
          do: [{math: R`a = qb + r, \quad 0 \le r < b`, id: 'dt'}, {draw: [{point: [17, 10], id: 'pa', color: 'pink'}, {label: [17, 12.2], text: '$a$', id: 'pal', color: 'pink'}], at: 1.5}, {draw: [{seg: [[15, 8.6], [17, 8.6]], id: 'rr', color: 'orange'}, {label: [16, 7.5], text: '$r$', id: 'rrl', color: 'orange'}], at: 3.2}] },
        { say: "Here's the key part. The remainder is at least zero, and less than b. With that rule, q and r are unique: there's exactly one way to do it.",
          do: [{box: 'dt'}], pause: 1.2 },
        { say: "Why unique? Picture the multiples of b along a number line. a lands in exactly one gap, between q b and the next multiple. The remainder is how far a is past q b.",
          do: [{text: R`$a$ sits in one gap: $qb \le a < (q + 1)b$`, tone: 'muted'}, {draw: {rect: [[15, 9.75], 5, 0.5], fill: true, id: 'gap', color: 'yellow'}, at: 1.5}, {highlight: 'pa', at: 3}] },
        { say: "Watch out with negatives. Minus seventeen divided by five is minus four, remainder three. Not minus three remainder minus two, because the remainder can't be negative.",
          t: R`$-17 = (-4)(5) + 3$, not $(-3)(5) - 2$.`,
          do: [{math: R`-17 = (-4)\times 5 + 3`, id: 'n1'}, {math: R`-17 = (-3)\times 5 - 2`, id: 'n2'}, {strike: 'n2'},
            {draw: [{seg: [[-0.5, 4], [21, 4]], id: 'nl2', color: 'muted'}, ...[0, 5, 10, 15, 20].map((x, i) => ({point: [x, 4], id: 'k' + i, color: 'white'})), ...['-20', '-15', '-10', '-5', '0'].map((t, i) => ({label: [5 * i, 4.9], text: '$' + t + '$', id: 'kl' + i}))]},
            {draw: [{point: [3, 4], id: 'pn', color: 'pink'}, {label: [3, 3.1], text: '$-17$', id: 'pnl', color: 'pink'}, {seg: [[0, 2.3], [3, 2.3]], id: 'rn', color: 'orange'}, {label: [1.5, 1.5], text: '$r = 3$', id: 'rnl', color: 'orange'}], at: 2.5}] },
        { say: "Now a puzzle. What's the biggest square tile that fits a twenty one by twelve rectangle exactly, with no gaps?",
          do: [{clear: 'all'}, {title: 'The Euclidean algorithm'}, {draw: [{rect: [[0, 0], 21, 12], id: 'big', color: 'white'}, {label: [10.5, 12.4], text: '$21$', anchor: 's', id: 'w21'}, {label: [-0.4, 6], text: '$12$', anchor: 'e', id: 'h12'}]}] },
        { say: "Cut off the biggest square you can: twelve by twelve. That leaves nine by twelve.",
          t: R`$21 = 1 \times 12 + 9$`, do: [{draw: {rect: [[0, 0], 12, 12], id: 's1', fill: true, color: 'blue'}}, {math: R`21 = 1 \times 12 + 9`, id: 'e1'}] },
        { say: "From that, cut a nine by nine square. That leaves nine by three.", t: R`$12 = 1 \times 9 + 3$`,
          do: [{draw: {rect: [[12, 0], 9, 9], id: 's2', fill: true, color: 'green'}}, {math: R`12 = 1 \times 9 + 3`, id: 'e2'}] },
        { say: "And three by three squares fit that exactly, three of them. Nothing's left over.", t: R`$9 = 3 \times 3 + 0$`,
          do: [{draw: [{rect: [[12, 9], 3, 3], id: 's3', fill: true, color: 'orange'}, {rect: [[15, 9], 3, 3], id: 's4', fill: true, color: 'orange'}, {rect: [[18, 9], 3, 3], id: 's5', fill: true, color: 'orange'}]}, {math: R`9 = 3 \times 3 + 0`, id: 'e3'}] },
        { say: "A three by three tile fits the last strip, so it fits every square before it, and so the whole rectangle. The highest common factor of twenty one and twelve is three.",
          t: R`$\gcd(21, 12) = 3$`, do: [{math: R`\gcd(21, 12) = 3`, id: 'g'}, {box: 'g'}], pause: 1.4 },
        { say: "That's the Euclidean algorithm. The highest common factor of a and b is the highest common factor of b and the remainder.",
          t: R`$\gcd(a, b) = \gcd(b, r)$`,
          do: [{clear: 'board'}, {math: R`\gcd(a, b) = \gcd(b,\ a \bmod b)`, id: 'eu'}, {box: 'eu'}], pause: 1.2 },
        { say: "So why is it true? Since r is a minus q b, anything that divides a and b also divides r. And since a is q b plus r, anything that divides b and r divides a. So the two pairs share exactly the same common factors.",
          t: R`$r = a - qb$ and $a = qb + r$: the pairs $(a, b)$ and $(b, r)$ have the same common divisors.`,
          do: [{text: R`Since $r = a - qb$, the pairs $(a, b)$ and $(b, r)$ have the same common divisors`, tone: 'muted'}, {highlight: 's3', at: 0.5}, {highlight: 's4', at: 0.5}, {highlight: 's5', at: 0.5}, {highlight: 's2', at: 4}, {highlight: 's1', at: 7}] },
        { say: "Example. Find the highest common factor of one thousand and seventy one and four hundred and sixty two.",
          t: R`Find $\gcd(1071, 462)$.`, do: [{clear: 'all'}, {title: 'Example'}, {math: R`\gcd(1071, 462)`, id: 'q'},
            {draw: [{rect: [[0, 0], 21.42, 9.24], id: 'E', color: 'white'}, {label: [10.71, 9.64], text: '$1071$', anchor: 's', id: 'El'}, {label: [-0.4, 4.62], text: '$462$', anchor: 'e', id: 'Eh'}]}] },
        { say: "Four hundred and sixty two goes in twice, leaving a hundred and forty seven.", do: [{math: R`1071 = 2 \times 462 + 147`, id: 'x1'}, {draw: [{rect: [[0, 0], 9.24, 9.24], id: 'E1', fill: true, color: 'blue'}, {rect: [[9.24, 0], 9.24, 9.24], id: 'E2', fill: true, color: 'blue'}]}] },
        { say: "A hundred and forty seven goes into four sixty two three times, leaving twenty one.", do: [{math: R`462 = 3 \times 147 + 21`, id: 'x2'}, {draw: [0, 2.94, 5.88].map((y, i) => ({rect: [[18.48, y], 2.94, 2.94], id: 'F' + i, fill: true, color: 'green'}))}] },
        { say: "And twenty one goes into a hundred and forty seven exactly seven times. The last non-zero remainder is the answer: twenty one.",
          do: [{math: R`147 = 7 \times 21 + 0`, id: 'x3'}, {draw: [{rect: [[18.48, 8.82], 2.94, 0.42], id: 'G', fill: true, color: 'orange'}, {label: [19.95, 10.4], text: '$7 \\times 21$', id: 'Gl', color: 'orange'}]}, {math: R`\gcd = 21`, id: 'x4'}, {box: 'x4'}], pause: 1.4 },
        { say: "Your turn. Use the Euclidean algorithm to find the highest common factor of two hundred and fifty two and a hundred and ninety eight.",
          t: R`Your turn: $\gcd(252, 198)$.`, do: [{clear: 'all'}, {try: R`Pause the video and try: $\gcd(252, 198)$ by the Euclidean algorithm.`, seconds: 35}, {draw: [{rect: [[0, 0], 16.8, 13.2], id: 'T', color: 'white'}, {label: [8.4, 13.6], text: '$252$', anchor: 's', id: 'Tw'}, {label: [-0.4, 6.6], text: '$198$', anchor: 'e', id: 'Th'}]}] },
        { say: "Two fifty two is one times a hundred and ninety eight plus fifty four. Then a hundred and ninety eight is three fifty fours plus thirty six. Fifty four is one thirty six plus eighteen. And thirty six is two eighteens. So it's eighteen.",
          t: R`$252 = 198 + 54$, $198 = 3(54) + 36$, $54 = 36 + 18$, $36 = 2(18)$: $\gcd = 18$.`,
          do: [{draw: {rect: [[0, 0], 13.2, 13.2], fill: true, id: 'T1', color: 'blue'}}, {draw: [0, 3.6, 7.2].map((y, i) => ({rect: [[13.2, y], 3.6, 3.6], fill: true, id: 'T2' + i, color: 'green'})), at: 1}, {draw: {rect: [[13.2, 10.8], 2.4, 2.4], fill: true, id: 'T3', color: 'orange'}, at: 2},
            {draw: [{rect: [[15.6, 10.8], 1.2, 1.2], fill: true, id: 'T4', color: 'pink'}, {rect: [[15.6, 12], 1.2, 1.2], fill: true, id: 'T5', color: 'pink'}], at: 3}, {answer: R`$\gcd(252, 198) = 18$`}], pause: 1.4 },
        { say: "The slip: giving the last remainder, which is zero, or the last divisor in the wrong line. The answer is the last remainder that isn't zero.",
          do: [{text: 'The answer is the last non-zero remainder', tone: 'accent', id: 'w'}, {clear: 'figure'},
            {draw: [...[11.55, 3.675, 0.525].map((h, i) => ({rect: [[1 + 5 * i, 1.2], 3, h], fill: true, id: 'rb' + i, color: i === 2 ? 'green' : 'muted'})), {seg: [[16, 1.2], [19, 1.2]], id: 'rb3', color: 'pink'},
              ...['462', '147', '21', '0'].map((t, i) => ({label: [2.5 + 5 * i, 0.3], text: '$' + t + '$', id: 'rbt' + i})), {label: [12.5, 2.7], text: 'the answer', id: 'rbl', color: 'green'}, {label: [17.8, 2.7], text: 'not this', id: 'rb0', color: 'pink'}]}] },
        { say: "So the line to keep. a equals q b plus r, with r from zero up to b, and the highest common factor of a and b equals that of b and r. Keep dividing until the remainder is zero.",
          do: [{text: R`$a = qb + r$, $0 \le r < b$; $\gcd(a, b) = \gcd(b, r)$ until $r = 0$.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 2 */
    { part: "Bézout's identity", k: [2], layout: 'split',
      figure: { view: [-1, 13, -3, 7], axes: false, equal: true },
      beats: [
        { say: "The Euclidean algorithm gives more than the highest common factor. Run it backwards, and it tells you how to make that factor out of a and b.",
          do: [{title: "Bézout's identity"}, {draw: [{seg: [[-0.5, 0], [12.6, 0]], id: 'L', color: 'muted'}, ...Array.from({length: 13}, (_, k) => ({point: [k, 0], id: 'P' + k, color: 'white'})), ...Array.from({length: 13}, (_, k) => ({label: [k, -0.7], text: '$' + k + '$', id: 'Q' + k}))]}] },
        { say: "Bézout's identity says there are always whole numbers x and y with a x plus b y equal to the highest common factor.",
          t: R`There are integers $x$, $y$ with $ax + by = \gcd(a, b)$.`,
          do: [{math: R`ax + by = \gcd(a, b)`, id: 'bz'}, {box: 'bz'}], pause: 1.4 },
        { say: "Here's what that means. With six litre and ten litre jugs, filling and pouring away, you can measure out exactly two litres, because two is the highest common factor. But never one litre.",
          t: R`With $6$ and $10$: $2 = 2(6) - 1(10)$, but never $1$.`,
          do: [{math: R`2 = 2 \times 6 - 1 \times 10`, id: 'j'}, {draw: {seg: [[0, 0.7], [6, 0.7]], arrow: true, id: 'j1', color: 'green', label: '$+6$', anchor: 'n'}, at: 3}, {draw: {seg: [[6, 1.5], [12, 1.5]], arrow: true, id: 'j2', color: 'green', label: '$+6$', anchor: 'n'}, at: 4.5},
            {draw: {seg: [[12, 2.3], [2, 2.3]], arrow: true, id: 'j3', color: 'pink', label: '$-10$', anchor: 'n'}, at: 6}, {highlight: 'P2', at: 8}] },
        { say: "Why never one? Any combination of six and ten is even, because two divides both. In general, the highest common factor divides every a x plus b y.",
          do: [{text: R`$\gcd(a, b)$ divides every $ax + by$`, tone: 'muted'}, {draw: [0, 2, 4, 6, 8, 10, 12].map((k) => ({point: [k, 0], id: 'E' + k, color: 'green'}))}, {draw: {label: [6, 4.2], text: '$6x + 10y$ is always even', id: 'ev', color: 'green'}, at: 2}] },
        { say: "And Bézout says the highest common factor itself can be reached. Let's find x and y, with a thousand and seventy one and four sixty two from part one.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: R`Find $x$, $y$ with $1071x + 462y = 21$`, id: 'q'},
            {draw: [['a', '1071'], ['b', '462'], ['c', '147'], ['d', '21']].map(([k, t]) => ({label: NODE[k], text: '$' + t + '$', id: 'N' + k, color: k === 'd' ? 'green' : 'white'}))}] },
        { say: "Here are the lines of the algorithm. Rewrite each one to make its remainder the subject.",
          do: [{math: R`147 = 1071 - 2 \times 462`, id: 'r1'}, {math: R`21 = 462 - 3 \times 147`, id: 'r2'},
            {draw: [link('a', 'c', 'ac', 'blue', '$1$'), link('b', 'c', 'bc', 'blue', '$-2$')], at: 1}, {draw: [link('b', 'd', 'bd', 'yellow', '$1$'), link('c', 'd', 'cd', 'yellow', '$-3$')], at: 3}] },
        { say: "Start from the last one. Twenty one is four sixty two minus three lots of a hundred and forty seven.", do: [{highlight: 'r2'}, {highlight: 'bd'}, {highlight: 'cd'}] },
        { say: "Now swap in the hundred and forty seven, using the line above. Keep the brackets.",
          do: [{math: R`21 = 462 - 3(1071 - 2 \times 462)`, id: 'b1'}, {highlight: 'ac'}, {highlight: 'bc'}] },
        { say: "Collect the four sixty twos: one plus six, seven of them. And minus three of the thousand and seventy ones.",
          do: [{replace: 'b1', math: R`21 = 7 \times 462 - 3 \times 1071`}, {box: 'b1'}, {fade: 'ac'}, {fade: 'bc'}, {fade: 'bd'}, {fade: 'cd'}, {fade: 'Nc'},
            {draw: [link('a', 'd', 'ad', 'orange'), {label: [6.5, 4.3], text: '$\\times(-3)$', id: 'adl', color: 'orange'}, link('b', 'd', 'bd2', 'orange'), {label: [7.7, 0.5], text: '$\\times 7$', id: 'bdl', color: 'orange'}], at: 1.2}], pause: 1.2 },
        { say: "So x is minus three and y is seven. Check: seven times four sixty two is three thousand two hundred and thirty four, and three times a thousand and seventy one is three thousand two hundred and thirteen. The difference is twenty one.",
          t: R`Check: $3234 - 3213 = 21$.`, do: [{math: R`3234 - 3213 = 21 \ \checkmark`, id: 'c'}, {draw: {label: [6.2, -1.6], text: '$7(462) - 3(1071) = 3234 - 3213$', id: 'chk', color: 'orange'}, at: 2}] },
        { say: "There are other answers too. Add four sixty two to x and take a thousand and seventy one from y, and the total doesn't change. Bézout's numbers are never unique.",
          do: [{math: R`x = -3 + 462t, \quad y = 7 - 1071t`, id: 'gen'}, {fade: 'chk'}, {draw: {label: [6.2, -1.6], text: '$1071 \\times 462 - 462 \\times 1071 = 0$', id: 'zero', color: 'muted'}, at: 2.5}] },
        { say: "A consequence. a x plus b y equals c has whole number solutions exactly when the highest common factor divides c. Multiply Bézout's equation up to reach c, or see that it can't be done.",
          t: R`$ax + by = c$ has integer solutions exactly when $\gcd(a, b) \mid c$.`,
          do: [{math: R`ax + by = c \text{ solvable} \iff \gcd(a, b) \mid c`, id: 'cs'}] },
        { say: "Your turn. Find whole numbers x and y with two hundred and fifty two x plus a hundred and ninety eight y equals eighteen.",
          t: R`Your turn: $252x + 198y = 18$.`,
          do: [{clear: 'all'}, {try: R`Pause the video and try: find integers $x$, $y$ with $252x + 198y = 18$.`, seconds: 50}] },
        { say: "Eighteen is fifty four minus thirty six. Thirty six is a hundred and ninety eight minus three fifty fours, so eighteen is four fifty fours minus a hundred and ninety eight. And fifty four is two fifty two minus a hundred and ninety eight. So eighteen is four times two fifty two, minus five times a hundred and ninety eight.",
          t: R`$18 = 4(54) - 198 = 4(252 - 198) - 198 = 4(252) - 5(198)$: $x = 4$, $y = -5$.`,
          do: [{draw: [['a', '252'], ['b', '198'], ['c', '54'], ['d', '18']].map(([k, t]) => ({label: NODE[k], text: '$' + t + '$', id: 'M' + k, color: k === 'd' ? 'green' : 'white'}))}, {draw: [link('c', 'd', 'cd2', 'yellow', '$4$'), link('b', 'd', 'bd4', 'yellow', '$-1$')], at: 1.5}, {fade: 'cd2', at: 5.5}, {fade: 'bd4', at: 5.5}, {fade: 'Mc', at: 5.5},
            {draw: [link('a', 'd', 'ad2', 'orange'), {label: [6.5, 4.3], text: '$\\times 4$', id: 'adl2', color: 'orange'}, link('b', 'd', 'bd3', 'orange'), {label: [7.7, 0.5], text: '$\\times(-5)$', id: 'bdl2', color: 'orange'}], at: 6}, {answer: R`$x = 4$, $y = -5$: $\ 1008 - 990 = 18$`}], pause: 1.4 },
        { say: "The usual slip is multiplying out the brackets too early, and losing track of which number is which. Keep a and b as numbers you don't multiply, until the very end.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`21 = 462 - 3(1071) + 6(462) = \ldots`, id: 'ok'}, {text: 'Collect the 462s and the 1071s; never work them out', tone: 'muted'}, {clear: 'figure'},
            {draw: [['a', '1071'], ['b', '462'], ['d', '21']].map(([k, t]) => ({label: NODE[k], text: '$' + t + '$', id: 'O' + k, color: k === 'd' ? 'green' : 'white'})), at: 1},
            {draw: [{label: [3.8, 0.2], text: '$1 + 6 = 7$', id: 'Ob', color: 'blue'}, {label: [0.6, 5.0], text: '$-3$', id: 'Oa', color: 'pink'}], at: 6}] },
        { say: "So the line to keep. Run the Euclidean algorithm backwards to write the highest common factor as a x plus b y.",
          do: [{text: R`Bézout: back-substitute to get $ax + by = \gcd(a, b)$.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 3 */
    { part: 'Modular arithmetic', k: [3, 4], layout: 'split',
      figure: { view: [-4.4, 4.4, -4.4, 4.4], axes: false, equal: true },
      beats: [
        { say: "What day of the week will it be a hundred days from a Monday? You don't count a hundred days. You count in sevens, and only the remainder matters. That's modular arithmetic.",
          do: [{title: 'Modular arithmetic'}, {draw: clock(7, 'k')}] },
        { say: "Here's a clock with seven numbers, nought to six. Counting round, ten lands on the same place as three, because ten minus three is seven.",
          do: [{draw: {point: at(7, 3, 3), id: 'h3', color: 'pink'}}, {math: R`10 \equiv 3 \pmod 7`, id: 'm1'}] },
        { say: "We say a is congruent to b mod n when n divides a minus b. They leave the same remainder.",
          t: R`$a \equiv b \pmod n$ means $n \mid (a - b)$.`,
          do: [{math: R`a \equiv b \pmod n \iff n \mid (a - b)`, id: 'def'}, {box: 'def'}], pause: 1.2 },
        { say: "So a hundred days on: a hundred is fourteen sevens plus two. That's two days after Monday. Wednesday.", t: R`$100 = 14 \times 7 + 2$, so $100 \equiv 2 \pmod 7$.`,
          do: [{math: R`100 \equiv 2 \pmod 7`, id: 'm2'}] },
        { say: "Now the useful part. Congruences can be added, subtracted and multiplied, just like equations. Why? Say a is b plus k n, and c is d plus l n.",
          t: R`If $a = b + kn$ and $c = d + ln$ ...`,
          do: [{clear: 'board'}, {math: R`a = b + kn, \quad c = d + ln`, id: 'p1'}] },
        { say: "Multiply them. You get b d, plus terms that all have a factor n. So a c is congruent to b d.",
          t: R`$ac = bd + n(bl + dk + kln)$, so $ac \equiv bd$.`,
          do: [{math: R`ac = bd + n(bl + dk + kln) \equiv bd`, id: 'p2'}, {box: 'p2'}], pause: 1.2 },
        { say: "Adding works the same way. And multiplying a congruence by itself again and again gives powers: if a is congruent to b, then a to the k is congruent to b to the k.",
          t: R`So $a \pm c \equiv b \pm d$ and $a^k \equiv b^k \pmod n$.`,
          do: [{math: R`a \pm c \equiv b \pm d, \quad a^k \equiv b^k \pmod n`, id: 'p3'}] },
        { say: "Three more facts behave like equals signs. Every number is congruent to itself. If a is congruent to b, then b is congruent to a. And if a matches b and b matches c, then a matches c.",
          t: R`$a \equiv a$; $a \equiv b \Rightarrow b \equiv a$; $a \equiv b, b \equiv c \Rightarrow a \equiv c$.`,
          do: [{list: [R`$a \equiv a$`, R`$a \equiv b \Rightarrow b \equiv a$`, R`$a \equiv b,\ b \equiv c \Rightarrow a \equiv c$`]}, {highlight: 'h3', at: 0.5}, {draw: {label: at(7, 3, 1.9), text: '$3, 10, 17$', id: 'same', color: 'pink'}, at: 4}] },
        { say: "So you can reduce at every step. Thirty eight times forty five, mod seven? Thirty eight is three, forty five is three, and three times three is nine, which is two.",
          t: R`$38 \times 45 \equiv 3 \times 3 = 9 \equiv 2 \pmod 7$`,
          do: [{clear: 'board'}, {math: R`38 \times 45 \equiv 3 \times 3 = 9 \equiv 2 \pmod 7`, id: 'r1'}] },
        { say: "Example. Find the remainder when two to the fifty is divided by seven.", t: R`Find $2^{50} \bmod 7$.`,
          do: [{title: 'Example'}, {math: R`2^{50} \bmod 7`, id: 'q'}] },
        { say: "Look for a small power that's congruent to one. Two cubed is eight, and eight is one more than seven.",
          do: [{math: R`2^3 = 8 \equiv 1 \pmod 7`, id: 'x1'}, {draw: [chord(7, 1, 2, 'a1', 'green'), chord(7, 2, 4, 'a2', 'green'), chord(7, 4, 1, 'a3', 'green')]}, {fade: 'same'}] },
        { say: "On the clock, doubling goes one, two, four, and back to one. So powers of two go round in a cycle of three.",
          do: [{highlight: 'a1', at: 0.6}, {highlight: 'a2', at: 1.6}, {highlight: 'a3', at: 2.6}, {draw: {label: [-1.2, 0.6], text: '$\\text{cycle of } 3$', id: 'cy', color: 'green'}, at: 4}] },
        { say: "Fifty is sixteen threes plus two. So two to the fifty is two cubed, to the sixteen, times two squared. That's one times four.",
          t: R`$2^{50} = (2^3)^{16} \times 2^2 \equiv 1^{16} \times 4 = 4 \pmod 7$`,
          do: [{math: R`2^{50} = (2^3)^{16} \times 2^2 \equiv 1 \times 4 = 4`, id: 'x2'}, {box: 'x2'}], pause: 1.4 },
        { say: "Your turn. Find the remainder when four to the twenty three is divided by nine.", t: R`Your turn: $4^{23} \bmod 9$.`,
          do: [{clear: 'all'}, {try: R`Pause the video and try: the remainder when $4^{23}$ is divided by $9$.`, seconds: 35}, {draw: clock(9, 'n')}] },
        { say: "Four cubed is sixty four, which is seven nines plus one. Twenty three is seven threes plus two. So it's one times four squared, sixteen, which is seven.",
          t: R`$4^3 = 64 \equiv 1$, so $4^{23} = (4^3)^7 \times 4^2 \equiv 16 \equiv 7 \pmod 9$.`,
          do: [{draw: [chord(9, 1, 4, 'b1', 'green'), chord(9, 4, 7, 'b2', 'green'), chord(9, 7, 1, 'b3', 'green')]}, {draw: {point: at(9, 7, 3), id: 'n7h', color: 'pink'}, at: 6}, {answer: R`$4^{23} \equiv 16 \equiv 7 \pmod 9$`}], pause: 1.4 },
        { say: "Now the trap. You can add, subtract and multiply, but you can't always divide. Six is congruent to two, mod four. Halve both, and three is not congruent to one.",
          t: R`$6 \equiv 2 \pmod 4$, but $3 \not\equiv 1 \pmod 4$.`,
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`6 \equiv 2 \pmod 4 \;\Rightarrow\; 3 \equiv 1 \pmod 4`, id: 'bad'}, {strike: 'bad'}, {draw: clock(4, 'w')},
            {draw: [{point: at(4, 2, 3), id: 'w2h', color: 'green'}, {label: at(4, 2, 2.1), text: '$6, 2$', id: 'w62', color: 'green'}], at: 2.5}, {draw: [{point: at(4, 3, 3), id: 'w3h', color: 'pink'}, {point: at(4, 1, 3), id: 'w1h', color: 'pink'}], at: 5}] },
        { say: "You can divide by k only when k and n have no common factor. Here two and four share a factor of two.",
          t: R`Divide by $k$ only when $\gcd(k, n) = 1$.`, do: [{math: R`\text{divide by } k \text{ only if } \gcd(k, n) = 1`, id: 'ok'}, {highlight: 'ok'}] },
        { say: "So the line to keep. a is congruent to b mod n when n divides a minus b. You can add, subtract, multiply and raise to powers, and reduce at every step.",
          do: [{text: R`$a \equiv b \pmod n \iff n \mid a - b$. Add, subtract, multiply, power; divide only by $k$ with $\gcd(k, n) = 1$.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 4 */
    { part: "Fermat's little theorem", k: [5], layout: 'split',
      figure: { view: [-4.4, 4.4, -4.4, 4.4], axes: false, equal: true },
      beats: [
        { say: "In the last part, we hunted for a power congruent to one. For a prime, there's always one, and Fermat tells you which.",
          do: [{title: "Fermat's little theorem"}, {draw: clock(7, 'f')}] },
        { say: "If p is prime and doesn't divide a, then a to the p minus one is congruent to one, mod p.",
          t: R`$p$ prime, $p \nmid a$: $a^{p-1} \equiv 1 \pmod p$.`,
          do: [{math: R`a^{p-1} \equiv 1 \pmod p`, id: 'ft'}, {box: 'ft'}], pause: 1.4 },
        { say: "Let's see why, with p equals seven and a equals three. Multiply each of one to six by three, and reduce mod seven.",
          do: [{table: [['$k$', '1', '2', '3', '4', '5', '6'], ['$3k \\bmod 7$', '3', '6', '2', '5', '1', '4']]}] },
        { say: "On the clock, each number sends an arrow to three times itself. Look where they land.",
          do: [{draw: [chord(7, 1, 3, 'c1', 'green'), chord(7, 2, 6, 'c2', 'green'), chord(7, 3, 2, 'c3', 'green'), chord(7, 4, 5, 'c4', 'green'), chord(7, 5, 1, 'c5', 'green'), chord(7, 6, 4, 'c6', 'green')]}], pause: 1 },
        { say: "Every one of one to six is hit exactly once. Multiplying by three just shuffles them.", do: [1, 2, 3, 4, 5, 6].map((k, i) => ({highlight: 'f' + k, at: 0.3 + 0.45 * i})) },
        { say: "Why? If three j and three k were congruent, seven would divide three times j minus k. Seven is prime and doesn't divide three, so it divides j minus k, and j equals k. No two land in the same place.",
          do: [{math: R`3j \equiv 3k \Rightarrow 7 \mid 3(j - k) \Rightarrow 7 \mid j - k \Rightarrow j = k`, id: 'jk'}] },
        { say: "So multiply all six of them together. On one side, three to the six, times six factorial. On the other side, the same six numbers in a different order: six factorial.",
          t: R`$(3 \cdot 1)(3 \cdot 2)\cdots(3 \cdot 6) \equiv 1 \cdot 2 \cdots 6$, so $3^6 \cdot 6! \equiv 6! \pmod 7$.`,
          do: [{clear: 'board'}, {math: R`3^6 \times 6! \equiv 6! \pmod 7`, id: 'w1'}] },
        { say: "Six factorial has no factor of seven, so we're allowed to divide by it. And three to the six is congruent to one.",
          t: R`$\gcd(6!, 7) = 1$, so $3^6 \equiv 1 \pmod 7$.`,
          do: [{math: R`3^6 \equiv 1 \pmod 7`, id: 'w2'}, {box: 'w2'}], pause: 1.2 },
        { say: "The same argument works for any prime p and any a it doesn't divide. That's Fermat's little theorem.",
          do: [{math: R`p \text{ prime}, \ p \nmid a: \ a^{p-1} \equiv 1 \pmod p`, id: 'gen'}, {box: 'gen'}] },
        { say: "Multiply both sides by a, and you get a form that works for every a, even multiples of p: a to the p is congruent to a.",
          t: R`Also $a^p \equiv a \pmod p$ for every integer $a$.`, do: [{math: R`a^p \equiv a \pmod p`, id: 'w3'}] },
        { say: "Example. Find the remainder when five to the eighty three is divided by eleven.", t: R`Find $5^{83} \bmod 11$.`,
          do: [{clear: 'all'}, {title: 'Example'}, {math: R`5^{83} \bmod 11`, id: 'q'}, ...[0, 1, 2].map((h) => ({draw: clock(11, 'e').filter((_, j) => j % 3 === h), at: 0.4}))] },
        { say: "Eleven is prime and doesn't divide five, so five to the ten is congruent to one.", do: [{math: R`5^{10} \equiv 1 \pmod{11}`, id: 'x1'}, {draw: [chord(11, 1, 5, 'g1', 'green'), chord(11, 5, 3, 'g2', 'green'), chord(11, 3, 4, 'g3', 'green'), chord(11, 4, 9, 'g4', 'green'), chord(11, 9, 1, 'g5', 'green')]}] },
        { say: "Eighty three is eight tens plus three. So five to the eighty three is one to the eight, times five cubed.",
          t: R`$5^{83} = (5^{10})^8 \times 5^3 \equiv 5^3 \pmod{11}$`, do: [{math: R`5^{83} = (5^{10})^8 \times 5^3 \equiv 125`, id: 'x2'}] },
        { say: "And a hundred and twenty five is eleven elevens plus four. So the remainder is four.", t: R`$125 = 11 \times 11 + 4$`,
          do: [{math: R`125 = 121 + 4 \equiv 4 \pmod{11}`, id: 'x3'}, {box: 'x3'}, {draw: {point: at(11, 4, 3), id: 'e4h', color: 'pink'}}, {highlight: 'e4h', at: 0.6}], pause: 1.4 },
        { say: "Your turn. Find the remainder when two to the thousand is divided by thirteen.", t: R`Your turn: $2^{1000} \bmod 13$.`,
          do: [{clear: 'all'}, {try: R`Pause the video and try: the remainder when $2^{1000}$ is divided by $13$.`, seconds: 35}, ...[0, 1, 2].map((h) => ({draw: clock(13, 'd').filter((_, j) => j % 3 === h), at: 0.4}))] },
        { say: "Two to the twelve is congruent to one. A thousand is eighty three twelves plus four. So it's two to the four, sixteen, which is three.",
          t: R`$2^{12} \equiv 1$; $1000 = 12 \times 83 + 4$; $2^4 = 16 \equiv 3 \pmod{13}$.`,
          do: [{draw: {point: at(13, 3, 3), id: 'd3h', color: 'pink'}, at: 6}, {highlight: 'd3h', at: 6.5}, {answer: R`$2^{1000} \equiv 2^4 = 16 \equiv 3 \pmod{13}$`}], pause: 1.4 },
        { say: "The slips: using the power p instead of p minus one, and using it when the modulus isn't prime. For mod ten, Fermat says nothing.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`a^p \equiv 1 \pmod p`, id: 'bad'}, {strike: 'bad'}, {text: 'Only for a prime modulus, and only if $p \\nmid a$', tone: 'muted'},
            {draw: clock(10, 't'), at: 2.5}, {draw: [chord(10, 2, 4, 't1', 'pink'), chord(10, 4, 8, 't2', 'pink'), chord(10, 8, 6, 't3', 'pink'), chord(10, 6, 2, 't4', 'pink')], at: 5}] },
        { say: "So the line to keep. For a prime p that doesn't divide a, a to the p minus one is congruent to one. Use it to cut huge powers down to size.",
          do: [{text: R`$p$ prime, $p \nmid a$: $a^{p-1} \equiv 1 \pmod p$. Reduce the power mod $p - 1$.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 5 */
    { part: 'Divisibility tests', k: [6], layout: 'split',
      figure: { view: [-0.5, 10.5, -3.5, 4.5], axes: false, equal: true },
      beats: [
        { say: "You probably know that a number is divisible by three when its digits add to a multiple of three. But why on earth should that work? Modular arithmetic explains it in one line.",
          do: [{title: 'Divisibility tests'}, {draw: boxes('D', DX, 0, 1.8, ['7', '3', '9', '2'], 'blue')}] },
        { say: "Write a number by its digits. Seven thousand three hundred and ninety two is seven thousands, three hundreds, nine tens and two.",
          t: R`$7392 = 7 \times 10^3 + 3 \times 10^2 + 9 \times 10 + 2$`, do: [{math: R`7392 = 7 \cdot 10^3 + 3 \cdot 10^2 + 9 \cdot 10 + 2`, id: 'd0'}, {draw: under('pv', DX, 2.6, 1.8, ['10^3', '10^2', '10', '1'], 'muted'), at: 1}] },
        { say: "Now, ten is congruent to one, mod nine. So every power of ten is congruent to one, and the number is congruent to the sum of its digits.",
          t: R`$10 \equiv 1 \pmod 9$, so $7392 \equiv 7 + 3 + 9 + 2 \pmod 9$.`,
          do: [{math: R`10 \equiv 1 \pmod 9 \;\Rightarrow\; 7392 \equiv 7 + 3 + 9 + 2 = 21`, id: 'd1'}, {draw: under('n9', DX, -0.7, 1.8, ['1', '1', '1', '1'], 'green'), at: 1.5}, {draw: {label: [4.7, -2.4], text: '$7 + 3 + 9 + 2 = 21$', id: 's9', color: 'green'}, at: 4}] },
        { say: "That's the test for nine, and for three as well, since ten is congruent to one mod three too.", do: [{text: 'By 3 or 9: the digit sum', tone: 'good', id: 't1'}, {highlight: 's9', at: 0.5}] },
        { say: "Now mod eleven. Ten is congruent to minus one. So the powers of ten go one, minus one, one, minus one, and the number is congruent to the alternating sum of its digits.",
          t: R`$10 \equiv -1 \pmod{11}$: use $2 - 9 + 3 - 7$.`,
          do: [{math: R`10 \equiv -1 \pmod{11} \;\Rightarrow\; 7392 \equiv 2 - 9 + 3 - 7 = -11`, id: 'd2'}, {text: 'By 11: the alternating sum of the digits', tone: 'good'},
            ...[0, 1, 2, 3].map((i) => ({fade: 'n9' + i})), {fade: 's9'}, {draw: under('n11', DX, -0.7, 1.8, ['-1', '+1', '-1', '+1'], ['pink', 'green', 'pink', 'green']), at: 1.5}, {draw: {label: [4.7, -2.4], text: '$2 - 9 + 3 - 7 = -11$', id: 's11', color: 'yellow'}, at: 4.5}] },
        { say: "And the easy ones. Ten is a multiple of two and of five, so only the last digit matters. A hundred is a multiple of four, so only the last two digits matter.",
          do: [{text: 'By 2, 5 or 10: the last digit. By 4: the last two digits.', tone: 'good'}, ...[0, 1, 2, 3].map((i) => ({fade: 'n11' + i})), {fade: 's11'},
            {draw: {rect: [[DX[3], 0], 1.8, 1.8], fill: true, id: 'ld', color: 'green'}, at: 0.8}, {draw: {rect: [[DX[2] - 0.15, -0.15], 4.1, 2.1], id: 'l2', color: 'orange'}, at: 4.5}, {draw: {label: [6.5, -1.2], text: '$92 = 4 \\times 23$', id: 'l2l', color: 'orange'}, at: 5.5}] },
        { say: "And six is two times three, which share no factor. So a number is divisible by six exactly when it passes the tests for two and for three.",
          do: [{text: 'By 6: the tests for 2 and for 3', tone: 'good'}, {fade: 'ld'}, {fade: 'l2'}, {fade: 'l2l'}, {draw: [{label: [4.7, -1.2], text: '$2 \\mid 7392 \\text{ and } 3 \\mid 7392$', id: 'six1', color: 'green'}, {label: [4.7, -2.4], text: '$\\Rightarrow 6 \\mid 7392$', id: 'six2', color: 'green'}], at: 1}] },
        { say: "So for seven three nine two: the digit sum is twenty one, so it's divisible by three but not nine. The last two digits, ninety two, are divisible by four. It's even and divisible by three, so by six. And the alternating sum is minus eleven, so it's divisible by eleven.",
          do: [{clear: 'board'}, {table: [['test', '3', '9', '4', '6', '11'], ['$7392$', 'yes', 'no', 'yes', 'yes', 'yes']]}, {fade: 'six1'}, {fade: 'six2'}, ...[0, 1, 2, 3].map((i) => ({highlight: 'D' + i, at: 1}))] },
        { say: "Check the last one: seven three nine two is eleven times six hundred and seventy two.", t: R`$7392 = 11 \times 672$`, do: [{math: R`7392 = 11 \times 672`, id: 'c'}, {draw: {label: [4.7, -1.6], text: '$7392 = 11 \\times 672$', id: 'c11', color: 'green'}}], pause: 1.2 },
        { say: "Your turn. Test fifty one thousand and eighty four for divisibility by three, four, six, nine and eleven.",
          t: R`Your turn: test $51084$ for $3$, $4$, $6$, $9$ and $11$.`,
          do: [{clear: 'all'}, {try: R`Pause the video and try: is $51084$ divisible by $3$, $4$, $6$, $9$, $11$?`, seconds: 40}, {draw: boxes('F', DX5, 0, 1.8, ['5', '1', '0', '8', '4'], 'blue')}] },
        { say: "The digit sum is eighteen, so three and nine. Eighty four is a multiple of four. Even and a multiple of three, so six. And four minus eight plus nought minus one plus five is nought, so eleven too. All five!",
          t: R`Digit sum $18$; last two $84$; alternating $4 - 8 + 0 - 1 + 5 = 0$: all five.`,
          do: [{draw: {label: [5.1, 2.7], text: '$5 + 1 + 0 + 8 + 4 = 18$', id: 'f18', color: 'green'}, at: 0.5}, {draw: {rect: [[DX5[3] - 0.15, -0.15], 3.9, 2.1], id: 'f84', color: 'orange'}, at: 2.5},
            {draw: under('fs', DX5, -0.7, 1.8, ['+', '-', '+', '-', '+'], ['green', 'pink', 'green', 'pink', 'green']), at: 6}, {draw: {label: [5.1, -2.2], text: '$4 - 8 + 0 - 1 + 5 = 0$', id: 'f0', color: 'yellow'}, at: 7}, {answer: 'Divisible by all five: $3, 4, 6, 9, 11$'}], pause: 1.4 },
        { say: "The trap: combining tests whose numbers share a factor. Divisible by four and by six does not mean divisible by twenty four. Twelve is divisible by both, but not by twenty four.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`4 \mid n,\ 6 \mid n \;\Rightarrow\; 24 \mid n`, id: 'bad'}, {strike: 'bad'}, {text: 'Combine tests only for numbers with no common factor', tone: 'muted'},
            {draw: [{seg: [[0, 2.5], [10, 2.5]], id: 'r4', color: 'muted'}, {label: [-0.2, 3.2], text: '$4$', id: 'r4l', color: 'blue'}, ...[4, 8, 12, 16, 20, 24].map((v) => ({point: [v * 0.4, 2.5], id: 'a' + v, color: 'blue'}))]},
            {draw: [{seg: [[0, 0.5], [10, 0.5]], id: 'r6', color: 'muted'}, {label: [-0.2, 1.2], text: '$6$', id: 'r6l', color: 'green'}, ...[6, 12, 18, 24].map((v) => ({point: [v * 0.4, 0.5], id: 'b' + v, color: 'green'}))], at: 1.5},
            {draw: [{seg: [[4.8, -0.3], [4.8, 3.3]], id: 'c12', color: 'pink', dashed: true}, {label: [4.8, -1.0], text: '$12$ is in both, but $12 < 24$', id: 'c12l', color: 'pink'}], at: 6}] },
        { say: "So the line to keep. Every divisibility test comes from what ten is congruent to: one for three and nine, minus one for eleven, and nought for two, five and ten.",
          do: [{text: R`$10 \equiv 1$ (3, 9): digit sum. $10 \equiv -1$ (11): alternating sum. $10 \equiv 0$ (2, 5, 10): last digit.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 6 */
    { part: 'Solving linear congruences', k: [7], layout: 'split',
      figure: { view: [-4.4, 4.4, -4.4, 4.4], axes: false, equal: true },
      beats: [
        { say: "Now let's solve equations with remainders. Can you find x with six x congruent to five, mod ten?",
          t: R`Solve $6x \equiv 5 \pmod{10}$?`,
          do: [{title: 'Linear congruences'}, {math: R`6x \equiv 5 \pmod{10}`, id: 'q0'}, {draw: clock(10, 'm')}] },
        { say: "Let's see where six x can land. Six, twelve, eighteen, twenty four... reduced, that's six, two, eight, four, nought, and round again.",
          do: [{draw: [{point: at(10, 0, 3), id: 'h0', color: 'green'}, {point: at(10, 2, 3), id: 'h2', color: 'green'}, {point: at(10, 4, 3), id: 'h4', color: 'green'}, {point: at(10, 6, 3), id: 'h6', color: 'green'}, {point: at(10, 8, 3), id: 'h8', color: 'green'}]}] },
        { say: "Only the even numbers. Six and ten share a factor of two, so six x is always even mod ten. Five can never be reached.", do: [{strike: 'q0'}] },
        { say: "In general, a x congruent to b mod n has a solution exactly when the highest common factor of a and n divides b.",
          t: R`$ax \equiv b \pmod n$ is solvable exactly when $\gcd(a, n) \mid b$.`,
          do: [{math: R`ax \equiv b \pmod n \text{ solvable} \iff \gcd(a, n) \mid b`, id: 'r'}, {box: 'r'}], pause: 1.4 },
        { say: "Why? a x congruent to b means a x minus b is k n, so a x minus k n equals b. That's Bézout's equation, and it's solvable exactly when the highest common factor divides b.",
          t: R`$ax - kn = b$ is solvable exactly when $\gcd(a, n) \mid b$.`,
          do: [{math: R`ax - kn = b`, id: 'bz'}, ...[0, 2, 4, 6, 8].map((k) => ({highlight: 'h' + k, at: 3})), {draw: {label: [0, 0], text: '$\\gcd(6, 10) = 2$', id: 'g2', color: 'green'}, at: 3}] },
        { say: "When a and n share no factor, Bézout gives a x plus n y equal to one. Mod n, that says a x is congruent to one. So x is the inverse of a.",
          t: R`If $\gcd(a, n) = 1$: $ax + ny = 1$ gives $ax \equiv 1$, so $x \equiv a^{-1}$.`,
          do: [{clear: 'all'}, {math: R`ax + ny = 1 \;\Rightarrow\; ax \equiv 1 \pmod n`, id: 'inv'}, {draw: clock(10, 'v'), at: 1}, {draw: [{point: at(10, 1, 3), id: 'v1h', color: 'green'}, {label: [0, 0], text: '$3 \\times 7 = 21 \\equiv 1$', id: 'v37', color: 'green'}], at: 6}] },
        { say: "Then the solution of a x congruent to b is x congruent to a inverse times b.", t: R`$x \equiv a^{-1}b$`, do: [{math: R`x \equiv a^{-1}b \pmod n`, id: 'inv2'}, {box: 'inv2'}] },
        { say: "Example. Solve seven x congruent to three, mod twenty six.", t: R`Solve $7x \equiv 3 \pmod{26}$.`,
          do: [{clear: 'all'}, {title: 'Example'}, {math: R`7x \equiv 3 \pmod{26}`, id: 'q'}, ...[0, 1, 2].map((h) => ({draw: [{circle: [[0, 0], 3], id: 'uc', color: 'muted'}, ...Array.from({length: 26}, (_, k) => ({point: at(26, k, 3), id: 'ud' + k, color: 'muted'})), {label: at(26, 0, 3.6), text: '$0$', id: 'u0l'}].filter((_, j) => j % 3 === h), at: 0.8}))] },
        { say: "Seven and twenty six share no factor. Run Euclid: twenty six is three sevens plus five, seven is a five plus two, and five is two twos plus one.",
          do: [{math: R`26 = 3(7) + 5, \ \ 7 = 5 + 2, \ \ 5 = 2(2) + 1`, id: 'e1'}] },
        { say: "Back substitute. One is five minus two twos, which is three fives minus two sevens, which is three twenty sixes minus eleven sevens.",
          t: R`$1 = 5 - 2(2) = 3(5) - 2(7) = 3(26) - 11(7)$`,
          do: [{math: R`1 = 3(26) - 11(7)`, id: 'e2'}] },
        { say: "So minus eleven times seven is congruent to one. The inverse of seven is minus eleven, which is fifteen, mod twenty six. Check: seven fifteens are a hundred and five, which is four twenty sixes plus one.",
          t: R`$7^{-1} \equiv -11 \equiv 15$; check $7 \times 15 = 105 = 4(26) + 1$.`,
          do: [{math: R`7^{-1} \equiv 15 \pmod{26}`, id: 'e3'}, {draw: [{point: at(26, 1, 3), id: 'u1', color: 'green'}, {label: at(26, 1, 3.6), text: '$1$', id: 'u1l', color: 'green'}, {label: [0, 0.75], text: '$7 \\times 15 = 105$', id: 'u105', color: 'green'}, {label: [0, -0.75], text: '$= 4 \\times 26 + 1$', id: 'u105b', color: 'green'}], at: 6}] },
        { say: "Then x is fifteen times three, forty five, which is nineteen. Check: seven times nineteen is a hundred and thirty three, five twenty sixes plus three.",
          t: R`$x \equiv 45 \equiv 19$; check $7 \times 19 = 133 = 5(26) + 3$.`,
          do: [{math: R`x \equiv 45 \equiv 19 \pmod{26}`, id: 'e4'}, {box: 'e4'}, {fade: 'u1'}, {fade: 'u1l'}, {fade: 'u105'}, {fade: 'u105b'},
            {draw: [{point: at(26, 3, 3), id: 'u3', color: 'pink'}, {label: at(26, 3, 3.6), text: '$3$', id: 'u3l', color: 'pink'}, {label: [0, 0.75], text: '$7 \\times 19 = 133$', id: 'u133', color: 'pink'}, {label: [0, -0.75], text: '$= 5 \\times 26 + 3$', id: 'u133b', color: 'pink'}], at: 4}], pause: 1.4 },
        { say: "And when there is a common factor that divides b? Take six x congruent to four, mod ten. Divide everything, including the ten, by two: three x congruent to two, mod five.",
          t: R`$6x \equiv 4 \pmod{10} \Rightarrow 3x \equiv 2 \pmod 5$`,
          do: [{clear: 'all'}, {math: R`6x \equiv 4 \pmod{10} \;\Rightarrow\; 3x \equiv 2 \pmod 5`, id: 'f1'}, {draw: clock(10, 'z'), at: 1}] },
        { say: "Three times four is twelve, which is two. So x is four, mod five. Mod ten, that's two answers: four and nine.",
          t: R`$x \equiv 4 \pmod 5$, so $x \equiv 4$ or $9 \pmod{10}$.`,
          do: [{math: R`x \equiv 4 \pmod 5: \quad x \equiv 4 \text{ or } 9 \pmod{10}`, id: 'f2'}, {box: 'f2'}, {draw: [{point: at(10, 4, 3), id: 'z4h', color: 'green'}, {point: at(10, 9, 3), id: 'z9h', color: 'green'}], at: 3}, {highlight: 'z4h', at: 4}, {highlight: 'z9h', at: 4}] },
        { say: "Your turn. Solve five x congruent to four, mod seventeen.", t: R`Your turn: $5x \equiv 4 \pmod{17}$.`,
          do: [{clear: 'all'}, {try: R`Pause the video and try: solve $5x \equiv 4 \pmod{17}$.`, seconds: 40}] },
        { say: "Five times seven is thirty five, which is two seventeens plus one. So the inverse of five is seven, and x is twenty eight, which is eleven. Check: fifty five is three seventeens plus four.",
          t: R`$5^{-1} \equiv 7$, $x \equiv 28 \equiv 11$; check $55 = 3(17) + 4$.`,
          do: [...[0, 1].map((h) => ({draw: [{circle: [[0, 0], 3], id: 'sc', color: 'muted'}, ...Array.from({length: 17}, (_, k) => ({point: at(17, k, 3), id: 'sd' + k, color: 'muted'})), {label: at(17, 0, 3.6), text: '$0$', id: 's0l'}].filter((_, j) => j % 2 === h), at: 0.3})),
            {draw: [{point: at(17, 11, 3), id: 's11', color: 'green'}, {label: at(17, 11, 3.75), text: '$11$', id: 's11l', color: 'green'}, {label: [0, 0.75], text: '$5 \\times 11 = 55$', id: 's55', color: 'green'}, {label: [0, -0.75], text: '$= 3 \\times 17 + 4$', id: 's55b', color: 'green'}], at: 7}, {answer: R`$x \equiv 11 \pmod{17}$`}], pause: 1.4 },
        { say: "The slip: dividing by the common factor, but forgetting to divide the modulus too. And giving one answer when there are several, mod the original n.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`6x \equiv 4 \pmod{10} \Rightarrow 3x \equiv 2 \pmod{10}`, id: 'bad'}, {strike: 'bad'}, {draw: clock(10, 'w')},
            {draw: [{point: at(10, 4, 3), id: 'w4h', color: 'green'}, {point: at(10, 9, 3), id: 'w9h', color: 'pink'}, {label: [0, 0.4], text: '$\\text{answers: } 4, 9$', id: 'w49', color: 'green'}, {label: [0, -0.6], text: '$\\text{not just } 4$', id: 'w9l', color: 'pink'}], at: 4}, {highlight: 'w9h', at: 6}] },
        { say: "So the line to keep. a x congruent to b mod n is solvable when the highest common factor of a and n divides b. With no common factor, x is the inverse of a, from Bézout, times b.",
          do: [{text: R`Solvable iff $\gcd(a, n) \mid b$. If $\gcd = 1$: $x \equiv a^{-1}b$, with $a^{-1}$ from Bézout.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 7 */
    { part: 'Counting principles', k: [8], layout: 'split',
      figure: { view: [-5, 5, -2.2, 3.6], axes: false, equal: true },
      beats: [
        { say: "Now we switch to counting. Not one, two, three, but how many ways can something happen, without listing them all.",
          do: [{title: 'Counting principles'}, {draw: boxes('S', [-3.4, -0.9, 1.6], 0.4, 1.8, null)}] },
        { say: "First principle. If a choice happens in stages, multiply the number of options at each stage. A code of one letter then two digits has twenty six times ten times ten, two thousand six hundred, possibilities.",
          t: R`Stages: multiply. $26 \times 10 \times 10 = 2600$.`,
          do: [{math: R`26 \times 10 \times 10 = 2600`, id: 'm1'}, {draw: [{label: [-2.5, 1.3], text: '$26$', id: 'S0t'}, {label: [0, 1.3], text: '$10$', id: 'S1t'}, {label: [2.5, 1.3], text: '$10$', id: 'S2t'}, {label: [-2.5, -0.2], text: '$\\text{letter}$', id: 'S0u', color: 'muted'}, {label: [0, -0.2], text: '$\\text{digit}$', id: 'S1u', color: 'muted'}, {label: [2.5, -0.2], text: '$\\text{digit}$', id: 'S2u', color: 'muted'}], at: 2}] },
        { say: "Why multiply? Every one of the twenty six letters can be followed by each of the ten digits, so the options branch like a tree.",
          do: Array.from({length: 10}, (_, i) => ({draw: [{seg: [[-2.5, -0.6], [+(-4 + 0.9 * i).toFixed(2), -1.8]], id: 'fan' + i, color: 'green'}, {point: [+(-4 + 0.9 * i).toFixed(2), -1.8], id: 'fp' + i, color: 'yellow'}], at: 0.8 + 0.15 * i})) },
        { say: "Here's a tree. How many subsets does the set a, b, c have? For each element, there are two choices: in, or out.",
          do: [{clear: 'figure'}, {draw: tree()}] },
        { say: "Three stages, two choices each. Two times two times two is eight leaves, so eight subsets, counting the empty set and the whole set.",
          t: R`$2 \times 2 \times 2 = 8$ subsets.`, do: [{math: R`2 \times 2 \times 2 = 2^3 = 8`, id: 'm2'}] },
        { say: "And in general, a set of n elements has two to the n subsets.", t: R`$n$ elements: $2^n$ subsets.`, do: [{math: R`n \text{ elements} \Rightarrow 2^n \text{ subsets}`, id: 'm3'}, {box: 'm3'}], pause: 1.2 },
        { say: "Second principle. If the outcomes split into separate cases that can't both happen, add the counts of the cases.",
          do: [{clear: 'all'}, {text: 'Separate cases: add', tone: 'good'}, {draw: [{circle: [[-2.2, 0.8], 1.3], id: 'cA', color: 'blue'}, {label: [-2.2, 0.8], text: '$m$', id: 'cAl'}, {circle: [[2.2, 0.8], 1.3], id: 'cB', color: 'pink'}, {label: [2.2, 0.8], text: '$n$', id: 'cBl'}, {label: [0, 0.8], text: '$+$', id: 'pl'}, {label: [0, -1.4], text: '$m + n$', id: 'mn', color: 'green'}]}] },
        { say: "Third principle. If what you want is awkward to count, count everything, and subtract what you don't want.",
          do: [{text: 'Awkward? Count everything, subtract what you do not want', tone: 'good'}, {clear: 'figure'},
            {draw: [{rect: [[-4, -1.6], 8, 4.8], id: 'all', color: 'white'}, {label: [-2.8, 2.7], text: '$\\text{all}$', id: 'alll'}, {rect: [[0.2, -1.2], 3.4, 3.2], fill: true, id: 'un', color: 'pink'}, {label: [1.9, 0.4], text: '$\\text{unwanted}$', id: 'unl', color: 'pink'}, {label: [-1.8, 0.4], text: '$\\text{wanted}$', id: 'wl', color: 'green'}]}] },
        { say: "Example. How many four digit PINs have at least one repeated digit?", t: R`How many $4$-digit PINs have at least one repeated digit?`,
          do: [{clear: 'all'}, {title: 'Example'}, {text: 'PINs with at least one repeated digit', id: 'q'}, {draw: boxes('A', [-4, -1.9, 0.2, 2.3], 1.4, 1.6, null)}] },
        { say: "At least one repeat is lots of cases: one pair, two pairs, three the same... So count the opposite. All PINs: ten to the four, ten thousand.",
          t: R`All PINs: $10^4 = 10000$.`, do: [{math: R`\text{all} = 10^4 = 10000`, id: 'x1'}, {draw: [-4, -1.9, 0.2, 2.3].map((x, i) => ({label: [x + 0.8, 2.2], text: '$10$', id: 'At' + i})), at: 3}] },
        { say: "No repeats: ten choices for the first digit, then nine, eight, seven. That's five thousand and forty.", t: R`$10 \times 9 \times 8 \times 7 = 5040$`,
          do: [{math: R`\text{no repeats} = 10 \times 9 \times 8 \times 7 = 5040`, id: 'x2'}, {draw: boxes('B', [-4, -1.9, 0.2, 2.3], -1.2, 1.6, ['10', '9', '8', '7'], 'green'), at: 1.5}] },
        { say: "So ten thousand minus five thousand and forty: four thousand nine hundred and sixty have a repeat.", t: R`$10000 - 5040 = 4960$`,
          do: [{math: R`10000 - 5040 = 4960`, id: 'x3'}, {box: 'x3'}, {highlight: 'B0'}, {highlight: 'B1'}, {highlight: 'B2'}, {highlight: 'B3'}], pause: 1.4 },
        { say: "Your turn. How many whole numbers from a hundred to nine hundred and ninety nine contain at least one seven?",
          t: R`Your turn: how many of $100$ to $999$ contain at least one $7$?`,
          do: [{clear: 'all'}, {try: R`Pause the video and try: how many whole numbers from $100$ to $999$ contain at least one $7$?`, seconds: 40}] },
        { say: "There are nine hundred numbers. With no seven: eight choices for the first digit, since it can't be nought or seven, then nine and nine. That's six hundred and forty eight. So nine hundred minus six forty eight, two hundred and fifty two.",
          t: R`$900 - 8 \times 9 \times 9 = 900 - 648 = 252$`,
          do: [{draw: boxes('C', [-2.9, -0.8, 1.3], 0.4, 1.6, ['8', '9', '9'], 'green'), at: 3}, {draw: {label: [0, -0.5], text: '$\\text{no } 7 \\text{: } 648$', id: 'C7', color: 'green'}, at: 6}, {answer: R`$900 - 648 = 252$`}], pause: 1.4 },
        { say: "The slip: adding when you should multiply. Stages one after another multiply; separate cases add.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`26 + 10 + 10`, id: 'bad'}, {strike: 'bad'}, {clear: 'figure'}, {draw: boxes('W', [-3.4, -0.9, 1.6], 0.4, 1.8, ['26', '10', '10'], 'green'), at: 1}, {draw: [{label: [-1.15, 1.3], text: '$\\times$', id: 'Wx1', color: 'green'}, {label: [1.35, 1.3], text: '$\\times$', id: 'Wx2', color: 'green'}, {label: [0, -0.6], text: '$\\text{stages: multiply}$', id: 'Wl', color: 'green'}], at: 2}] },
        { say: "So the line to keep. Multiply across stages, add across separate cases, or count everything and subtract. A set of n elements has two to the n subsets.",
          do: [{text: R`Stages multiply; cases add; or all minus unwanted. $n$ elements: $2^n$ subsets.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 8 */
    { part: 'Arrangements and selections', k: [9, 10], layout: 'split',
      figure: { view: [-0.5, 10.5, -1.5, 3.5], axes: false, equal: true },
      beats: [
        { say: "How many ways can five people stand in a row? Let's fill the places one at a time.",
          do: [{title: 'Arrangements and selections'}, {draw: [0, 1, 2, 3, 4].map((k) => ({rect: [[k * 2, 0], 1.6, 1.6], id: 'b' + k, color: 'muted'}))}] },
        { say: "Five choices for the first place. Then four left for the second, then three, two, and one.",
          do: [{draw: [5, 4, 3, 2, 1].map((v, k) => ({label: [k * 2 + 0.8, 0.8], text: '$' + v + '$', id: 'v' + k}))}, {math: R`5 \times 4 \times 3 \times 2 \times 1 = 5! = 120`, id: 'a1'}] },
        { say: "That's five factorial. In general, n different things can be arranged in n factorial ways.", t: R`$n$ things: $n!$ arrangements.`,
          do: [{math: R`n \text{ things in a row: } n!`, id: 'a2'}, {box: 'a2'}], pause: 1.2 },
        { say: "Now only fill some of the places. Choose a president, a secretary and a treasurer from eight people. Eight, then seven, then six: three hundred and thirty six.",
          t: R`$8 \times 7 \times 6 = 336 = {}^8P_3$`,
          do: [{clear: 'all'}, {math: R`8 \times 7 \times 6 = 336`, id: 'p1'}, {draw: boxes('R', [0, 2, 4], 0, 1.6, ['8', '7', '6']), at: 1}, {draw: under('Ru', [0, 2, 4], 2.1, 1.6, ['\\text{pres}', '\\text{sec}', '\\text{treas}'], 'blue'), at: 1.4}] },
        { say: "That's eight factorial over five factorial. The five factorial cancels the bottom of the chain. We write it n P r: ordered selections, where positions matter.",
          t: R`$\,{}^nP_r = \dfrac{n!}{(n - r)!}$`,
          do: [{math: R`{}^nP_r = \frac{n!}{(n - r)!}`, id: 'p2'}, {box: 'p2'}], pause: 1.2 },
        { say: "But now suppose it's just a committee of three, with no roles. Each committee was counted six times, once for each way of handing out the three jobs. That's three factorial.",
          t: R`Each committee appears $3! = 6$ times in the $336$.`,
          do: [{math: R`\frac{336}{3!} = \frac{336}{6} = 56`, id: 'c1'}, {draw: [{circle: [[8.2, 0.8], 1.2], id: 'cm', color: 'green'}, {point: [7.7, 1.2], id: 'cm1', color: 'green'}, {point: [8.7, 1.2], id: 'cm2', color: 'green'}, {point: [8.2, 0.3], id: 'cm3', color: 'green'}], at: 1.5}, {draw: {label: [8.2, 2.5], text: '$\\div 3!$', id: 'cmd', color: 'green'}, at: 4}] },
        { say: "So divide by r factorial. That's n C r: unordered selections, where positions don't matter.",
          t: R`$\,{}^nC_r = \dfrac{n!}{r!(n - r)!}$`,
          do: [{math: R`{}^nC_r = \binom nr = \frac{n!}{r!\,(n - r)!}`, id: 'c2'}, {box: 'c2'}], pause: 1.4 },
        { say: "So the question to ask every time is: does the order matter? Jobs, places in a race, a code: yes, use P. A team, a hand of cards, a committee: no, use C.",
          do: [{text: 'Order matters: P. Order does not matter: C.', tone: 'good', id: 'oc'}, {draw: [{label: [2.8, -0.8], text: '$P$: order matters', id: 'oP', color: 'blue'}, {label: [8.2, -0.8], text: '$C$: no order', id: 'oC', color: 'green'}], at: 0.5}, {highlight: 'R0', at: 2}, {highlight: 'R1', at: 2}, {highlight: 'R2', at: 2}, {highlight: 'cm', at: 5}] },
        { say: "Restrictions are handled case by case. Five people in a row, with two of them who must stand together. Glue them into one block.",
          do: [{clear: 'all'}, {title: 'Restrictions'}, {draw: [{rect: [[0, 0], 3.6, 1.6], id: 'blk', fill: true, color: 'orange'}, {rect: [[4, 0], 1.6, 1.6], id: 'q1', color: 'muted'}, {rect: [[6, 0], 1.6, 1.6], id: 'q2', color: 'muted'}, {rect: [[8, 0], 1.6, 1.6], id: 'q3', color: 'muted'}, {label: [1.8, 0.8], text: '$AB$', id: 'lab'}]}] },
        { say: "Now there are four things to arrange, four factorial ways, and the pair can stand two ways round inside the block. So forty eight.",
          t: R`$4! \times 2 = 48$`, do: [{math: R`4! \times 2 = 48`, id: 'r1'}] },
        { say: "And not together? Count everything and subtract: a hundred and twenty minus forty eight, seventy two.", t: R`$120 - 48 = 72$`,
          do: [{math: R`5! - 48 = 72`, id: 'r2'}, {box: 'r2'}, {draw: boxes('Y', [0, 2, 4, 6, 8], 2, 1.4, ['A', '', 'B', '', ''], 'pink'), at: 2.5}], pause: 1.2 },
        { say: "Repeated letters work the same way as the committee. BANANA has six letters, but swapping the three As or the two Ns changes nothing. So divide six factorial by three factorial and two factorial: sixty.",
          t: R`BANANA: $\dfrac{6!}{3!\,2!} = 60$`,
          do: [{math: R`\text{BANANA}: \ \frac{6!}{3!\,2!} = 60`, id: 'r3'}, {clear: 'figure'}, ...['B', 'A', 'N', 'A', 'N', 'A'].map((t, i) => ({draw: [{rect: [[0.6 + 1.6 * i, 0.8], 1.4, 1.4], id: 'Z' + i, color: t === 'A' ? 'blue' : t === 'N' ? 'green' : 'muted'}, {label: [1.3 + 1.6 * i, 1.5], text: '$' + t + '$', id: 'Zt' + i, color: t === 'A' ? 'blue' : t === 'N' ? 'green' : 'white'}], at: 0.3 + 0.2 * i})),
            {draw: [{label: [3, -0.3], text: '$\\div 3!$', id: 'ZA', color: 'blue'}, {label: [7.4, -0.3], text: '$\\div 2!$', id: 'ZN', color: 'green'}], at: 6}] },
        { say: "Your turn. A team of four is chosen from six boys and five girls. How many teams have at least two girls?",
          t: R`Your turn: teams of $4$ from $6$ boys and $5$ girls with at least $2$ girls.`,
          do: [{clear: 'all'}, {try: R`Pause the video and try: a team of $4$ from $6$ boys and $5$ girls. How many have at least $2$ girls?`, seconds: 50}] },
        { say: "Split into cases. Two girls and two boys: ten times fifteen, a hundred and fifty. Three girls and one boy: ten times six, sixty. Four girls: five. Add them: two hundred and fifteen.",
          t: R`$\binom52\binom62 + \binom53\binom61 + \binom54 = 150 + 60 + 5 = 215$`,
          do: [{draw: [...[1.5, 0.6, 0.05].map((h, i) => ({rect: [[0.5 + 3.5 * i, 0], 2.2, h], fill: true, id: 'cs' + i, color: 'green'})), ...['2G\\,2B', '3G\\,1B', '4G'].map((t, i) => ({label: [1.6 + 3.5 * i, -0.6], text: '$' + t + '$', id: 'cst' + i, color: 'muted'}))], at: 2},
            {draw: [{label: [1.6, 1.95], text: '$15 \\times 10 = 150$', id: 'cs1'}, {label: [5.1, 1.05], text: '$60$', id: 'cs2'}, {label: [8.6, 0.5], text: '$5$', id: 'cs3'}], at: 4}, {answer: R`$150 + 60 + 5 = 215$`}], pause: 1.4 },
        { say: "And here's the trap in that question. Choosing two girls first, then any two of the other nine people, gives ten times thirty six, three hundred and sixty. Too many! A team with three girls gets counted three times.",
          t: R`$\binom52\binom92 = 360$ counts some teams more than once.`,
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`\binom52\binom92 = 360`, id: 'bad'}, {strike: 'bad'}, {text: 'At least: split into separate cases, or use all minus unwanted', tone: 'muted'}, {clear: 'figure'},
            {draw: ['G_1', 'G_2', 'G_3', 'B'].map((t, i) => ({label: [1 + i, 3.1], text: '$' + t + '$', id: 'H' + i, color: 'muted'})), at: 4},
            ...[[0, 1], [0, 2], [1, 2]].map((pr, r) => ({draw: [0, 1, 2, 3].map((i) => ({point: [1 + i, 2.2 - 1.1 * r], id: 'V' + r + i, color: pr.includes(i) ? 'pink' : 'white'})), at: 5 + 0.8 * r})),
            {draw: [{label: [7.5, 1.5], text: '$\\text{one team}$', id: 'Vl1', color: 'pink'}, {label: [7.5, 0.6], text: '$\\text{counted } 3 \\text{ times}$', id: 'Vl2', color: 'pink'}], at: 8}] },
        { say: "So the line to keep. n things in a row: n factorial. Ordered selections: n P r. Unordered selections: n C r. Restrictions: glue, split into cases, or subtract.",
          do: [{text: R`$n!$ arrangements; $\,{}^nP_r = \frac{n!}{(n - r)!}$ if order matters; $\,{}^nC_r = \frac{n!}{r!(n - r)!}$ if not.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] }
  ] };
})();

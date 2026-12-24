// Official past papers for every competition Vertex covers: where each organiser keeps them, and a link per
// year where the archive has one page per paper. Nothing is copied here: the papers belong to their organisers.
// The MAA's own site keeps no free archive, so AMC, AIME and USA(J)MO years link to the Art of Problem Solving
// wiki, which has every problem with solutions. Pure data, no DOM.

const AOPS = 'https://artofproblemsolving.com/wiki/index.php/';
const range = (a, b) => Array.from({length: b - a + 1}, (_, i) => b - i);   // newest first

/** AMC 10/12 papers in a year: A and B; 2021 had a spring and an autumn pair. */
function amcPapers(level) {
  const out = [];
  for (const y of range(2002, 2026)) {
    if (y === 2021) out.push({year: '2021 autumn', links: ['A', 'B'].map(s => ({label: s, href: `${AOPS}2021_Fall_AMC_${level}${s}_Problems`}))});
    out.push({year: String(y), links: ['A', 'B'].map(s => ({label: s, href: `${AOPS}${y}_AMC_${level}${s}_Problems`}))});
  }
  return out;
}

export const PAST_PAPERS = [
  {id: 'amc', name: 'AMC 8, 10 and 12', org: 'Mathematical Association of America (MAA)', cost: 'free',
    note: 'Every problem with worked solutions, on the Art of Problem Solving wiki.',
    archives: [{label: 'All AMC 8 papers', href: `${AOPS}AMC_8_Problems_and_Solutions`}, {label: 'All AMC 10 papers', href: `${AOPS}AMC_10_Problems_and_Solutions`}, {label: 'All AMC 12 papers', href: `${AOPS}AMC_12_Problems_and_Solutions`}],
    series: [
      {name: 'AMC 8', papers: range(1999, 2026).filter(y => y !== 2021).map(y => ({year: String(y), links: [{label: 'Paper', href: `${AOPS}${y}_AMC_8_Problems`}]}))},
      {name: 'AMC 10', papers: amcPapers(10)},
      {name: 'AMC 12', papers: amcPapers(12)}
    ]},
  {id: 'aime', name: 'AIME', org: 'Mathematical Association of America (MAA)', cost: 'free',
    note: 'Two papers a year (I and II) since 2000, with solutions, on the Art of Problem Solving wiki.',
    archives: [{label: 'All AIME papers', href: `${AOPS}AIME_Problems_and_Solutions`}],
    series: [{name: 'AIME', papers: range(2000, 2026).map(y => ({year: String(y), links: ['I', 'II'].map(s => ({label: s, href: `${AOPS}${y}_AIME_${s}_Problems`}))}))}]},
  {id: 'usamo', name: 'USAJMO and USAMO', org: 'Mathematical Association of America (MAA)', cost: 'free',
    note: 'Six proof problems a year, with solutions and discussion, on the Art of Problem Solving wiki.',
    archives: [{label: 'All USAJMO papers', href: `${AOPS}USAJMO_Problems_and_Solutions`}, {label: 'All USAMO papers', href: `${AOPS}USAMO_Problems_and_Solutions`}],
    series: [
      {name: 'USAJMO', papers: range(2010, 2026).map(y => ({year: String(y), links: [{label: 'Paper', href: `${AOPS}${y}_USAJMO_Problems`}]}))},
      {name: 'USAMO', papers: range(1972, 2026).map(y => ({year: String(y), links: [{label: 'Paper', href: `${AOPS}${y}_USAMO_Problems`}]}))}
    ]},
  {id: 'ukmt', name: 'UKMT Challenges and Olympiads', org: 'United Kingdom Mathematics Trust (UKMT)', cost: 'free',
    note: 'UKMT publishes recent papers with full solutions for the Junior, Intermediate and Senior Challenges, the Kangaroos and the olympiads.',
    archives: [{label: 'UKMT past papers', href: 'https://ukmt.org.uk/competition-papers'}, {label: 'BMO papers and solutions', href: 'https://bmos.ukmt.org.uk/'}],
    series: []},
  {id: 'kangaroo', name: 'Math Kangaroo', org: 'Kangourou Sans Frontières and national organisers', cost: 'some',
    note: 'Each country runs its own Kangaroo. Sample questions are free; full past papers are sold by some national organisers. In the UK, UKMT’s Kangaroo papers are free with its other papers.',
    archives: [{label: 'Kangourou Sans Frontières', href: 'https://www.aksf.org/'}, {label: 'Math Kangaroo USA sample questions', href: 'https://mathkangaroo.org/mks/practice/free-question-samples/'}, {label: 'UKMT Kangaroo papers', href: 'https://ukmt.org.uk/competition-papers'}],
    series: []},
  {id: 'euclid', name: 'Euclid', org: 'Centre for Education in Mathematics and Computing (CEMC), University of Waterloo', cost: 'free',
    note: 'Every Euclid paper since 1998 with full solutions, and the results, free from the CEMC.',
    archives: [{label: 'CEMC past contests', href: 'https://cemc.uwaterloo.ca/resources/past-contests'}],
    series: []},
  {id: 'australian', name: 'Australian Mathematics Competition', org: 'Australian Maths Trust (AMT)', cost: 'paid',
    note: 'The AMT sells past papers and solution books; they are not free online.',
    archives: [{label: 'AMT past papers', href: 'https://amt.edu.au/department/past-papers'}],
    series: []},
  {id: 'imo', name: 'International Mathematical Olympiad', org: 'IMO Board', cost: 'free',
    note: 'Every IMO paper since 1959 in many languages, from the official IMO site.',
    archives: [{label: 'All IMO problems', href: 'https://www.imo-official.org/problems/'}],
    series: [{name: 'IMO', papers: range(1959, 2026).filter(y => y !== 1980).map(y => ({year: String(y), links: [{label: 'Paper', href: `https://www.imo-official.org/problems/${y}/`}]}))}]}
];

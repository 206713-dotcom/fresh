// Case study: the Haiti earthquake, 12 January 2010 (4.4.3 An earthquake)
GEO.cases['quake-haiti-2010'] = {
  facts: [
    { k: 'Date', v: 'Tuesday 12 January 2010, 21:53 UTC (16:53 local time)', s: [0] },
    { k: 'Magnitude', v: '7.0 (USGS)', s: [0] },
    { k: 'Epicentre and depth', v: '10 km south-east of Léogâne, about 13 km deep (shallow)', s: [0] },
    { k: 'Plate boundary', v: 'Caribbean and North American plates sliding past each other (strike-slip), in the Enriquillo–Plantain Garden fault zone', s: [0, 1] },
    { k: 'Deaths', v: 'estimates range from 46,000–85,000 (a draft report for USAID, May 2011, which the US government said had internal inconsistencies) to 316,000 (the Haitian government’s official figure); the government’s PDNA (March 2010) said over 200,000', s: [3, 4, 19] },
    { k: 'Injured', v: 'over 300,000 (GFDRR summary of the PDNA)', s: [5] },
    { k: 'Homes', v: 'about 105,000 destroyed and over 208,000 damaged; about 1.3 million people made homeless', s: [5, 19] },
    { k: 'Cost', v: 'US$7.8 billion of damage (US$4.3 billion) and losses (US$3.5 billion), about 120% of Haiti’s 2009 GDP (PDNA)', s: [5, 19] },
    { k: 'In camps', v: 'about 1.5 million displaced at the peak in 2010 (IOM); about 32,800 still in 22 sites in January 2020 (IOM estimate reported by IDMC)', s: [20, 13] }
  ],
  parts: [
    { h: 'The causes and impacts of an earthquake on a named country/area', items: [
      { t: '<b>Cause:</b> Haiti lies on the boundary where the Caribbean plate and the North American plate slide past each other. The USGS says the earthquake was caused by shallow strike-slip faulting on this boundary, at a depth of about 13 km, 10 km south-east of Léogâne and close to the capital, Port-au-Prince.', s: [0] },
      { t: '<b>Which fault:</b> scientists first linked it to the Enriquillo–Plantain Garden fault zone. A later study found that it broke a fault nobody had mapped, now called the Léogâne fault, so the main Enriquillo fault is still a threat to Port-au-Prince.', s: [1] },
      { t: '<b>Deaths:</b> no one knows the exact toll. The Haitian government’s official figure is 316,000, the government’s PDNA in March 2010 said over 200,000, and a draft report for USAID (May 2011) put it at 46,000–85,000 (the US government said the draft had internal inconsistencies). Over 300,000 people were injured.', s: [3, 4, 5, 19] },
      { t: '<b>Why so deadly:</b> Haiti had no building codes in force, and only people with money could afford concrete reinforced with steel, so most ordinary buildings were weak. Poverty made people far more vulnerable than in Chile, where a much stronger earthquake (magnitude 8.8) a few weeks later, in a richer country with modern infrastructure, caused far less destruction.', s: [15, 16] },
      { t: '<b>Homes:</b> about 105,000 homes were destroyed and over 208,000 damaged. About 1.3 million people were made homeless, and the number displaced peaked at about 1.5 million (IOM).', s: [5, 19, 20] },
      { t: '<b>Economic:</b> damage and losses were US$7.8 billion, about 120% of Haiti’s GDP in 2009, in one of the poorest countries in the world (an LIC).', s: [5, 19] },
      { t: '<b>Cholera (long term):</b> in October 2010 cholera broke out, linked by investigations to sewage from a base of UN peacekeepers from Nepal. By late 2016 it had made about 800,000 people ill and killed about 9,000 (reports range from 9,100 to over 9,300).', s: [18, 9, 10] }
    ] },
    { h: 'The responses to the earthquake', items: [
      { t: '<b>Primary:</b> US Air Force special operations teams restored flights at Port-au-Prince airport within 48 hours so that aid flights could land. US search and rescue teams, working with teams from other countries, pulled 136 survivors alive from the rubble.', s: [17] },
      { t: '<b>Shelter:</b> people who had lost their homes lived in tent camps. About 1.5 million people were displaced in 2010 (IOM), and about 32,800 were still in 22 sites in January 2020 (IOM estimate reported by IDMC).', s: [20, 13] },
      { t: '<b>Secondary:</b> at a UN donors’ conference in New York on 31 March 2010, donors pledged about US$9.9 billion, almost US$10 billion. The Interim Haiti Recovery Commission, co-chaired by Bill Clinton and Prime Minister Jean-Max Bellerive, was set up to direct the money.', s: [7] },
      { t: '<b>Slow aid:</b> by the end of 2010 donors had paid out US$1.28 billion (about 64%) of the US$2.01 billion pledged for that year, not counting debt relief, according to the UN special envoy’s office.', s: [8] },
      { t: '<b>Cholera response:</b> in December 2016 the UN Secretary-General, Ban Ki-moon, said the UN was “profoundly sorry” for its role and admitted that it “simply did not do enough” about the outbreak.', s: [9] },
      { t: '<b>Evaluation:</b> the emergency response saved some lives, but rebuilding was slow, much of the money promised arrived late, and tens of thousands of people were still in camps ten years later. The cholera outbreak, linked to UN peacekeepers, killed thousands more.', s: [8, 13, 10] }
    ] },
    { h: 'The strategies and techniques used to manage the impacts of earthquakes', items: [
      { t: '<b>Building safer:</b> reinforced concrete needs enough steel to resist shaking from all directions. In Haiti steel is expensive, so it was often left out, and such buildings crumbled.', s: [15] },
      { t: '<b>Training builders:</b> the engineering firm Miyamoto says that after the earthquake it trained 700 engineers and 7,000 masons and checked about 400,000 buildings for safety (its founder’s own account gives over 430,000). The firm says simple changes can cut the chance of a one- or two-storey building collapsing from over 50% to under 25%.', s: [14] },
      { t: '<b>Checking builders:</b> about ten years later a Miyamoto survey of masons found that fewer than 40% had formal construction training, so safer building had not reached most builders.', s: [14] },
      { t: '<b>Needs assessment:</b> the government’s Post Disaster Needs Assessment (PDNA) put the cost of recovery and reconstruction at about US$11.5 billion over three years, giving donors a plan to fund.', s: [5] },
      { t: '<b>Emergency logistics:</b> opening the airport quickly let rescue teams and aid fly in, and teams from many countries pulled trapped people out alive. Quick access for rescue teams matters most in the first few days.', s: [17] },
      { t: '<b>Evaluation:</b> safer building is the strategy that would save most lives, but in an LIC most homes are built by their owners and builders without training, so change is slow. The main Enriquillo–Plantain Garden fault has not yet released its stress, so Port-au-Prince is still at risk.', s: [14, 1] }
    ] }
  ],
  recall: [
    { q: 'What was the magnitude of the Haiti earthquake?', a: '7.0 (USGS)', s: [0] },
    { q: 'Which two plates meet at Haiti?', a: 'The Caribbean plate and the North American plate (sliding past each other)', s: [0] },
    { q: 'Give the range of death-toll estimates and who made them.', a: '46,000–85,000 (draft report for USAID) to 316,000 (Haitian government); over 200,000 in the PDNA (March 2010)', s: [3, 4, 19] },
    { q: 'What was the cost of damage and losses as a share of GDP?', a: 'US$7.8 billion, about 120% of Haiti’s 2009 GDP', s: [5, 19] },
    { q: 'At its peak, how many people were displaced (IOM)?', a: 'About 1.5 million', s: [20] },
    { q: 'How much did donors pledge in March 2010?', a: 'About US$9.9 billion, almost US$10 billion (UN conference in New York)', s: [7] },
    { q: 'What disease broke out in October 2010?', a: 'Cholera, linked to a base of UN peacekeepers from Nepal; about 9,000 deaths by late 2016', s: [18, 9, 10] },
    { q: 'How many masons did Miyamoto train after the earthquake?', a: 'About 7,000 (and 700 engineers)', s: [14] }
  ],
  exam: {
    q: 'For a named example of an earthquake, describe its impacts and evaluate the responses to it. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Named and located earthquake. Detailed social and economic impacts with place-specific figures (and the uncertainty in them), and an evaluation of the short- and long-term responses that says what worked, what did not and for whom.'],
      ['Level 2 (3–5 marks)', 'Developed points about the impacts or responses with some place detail, but limited evaluation.'],
      ['Level 1 (1–2 marks)', 'Simple statements (buildings fell, people died, aid was sent) that could be about any earthquake.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'On 12 January 2010 a magnitude 7.0 earthquake struck Haiti, 10 km south-east of Léogâne and close to the capital, Port-au-Prince. It happened where the Caribbean and North American plates slide past each other, at a shallow depth of about 13 km. The death toll is uncertain: the Haitian government’s official figure is 316,000, the government’s PDNA said over 200,000, and a draft report for USAID suggested 46,000–85,000. Over 300,000 people were injured. So many died because Haiti had no building codes in force and most concrete buildings had little or no steel, in one of the poorest countries in the world. About 105,000 homes were destroyed and about 1.5 million people were displaced. Damage and losses were US$7.8 billion, about 120% of GDP, a huge blow for an LIC. In response, US forces reopened the airport within 48 hours and rescue teams pulled 136 people alive from the rubble, which saved lives in the first days. In March 2010 donors pledged about US$9.9 billion. However, the response was less successful in the long term. By the end of 2010 donors had paid out US$1.28 billion of the US$2.01 billion pledged for that year, and about 32,800 people were still in camps ten years later. Worse, cholera linked to UN peacekeepers broke out in October 2010 and killed about 9,000 people, so the poorest, living in camps without clean water, suffered most. Overall, the emergency phase helped, but slow rebuilding left Haitians vulnerable for years.'
  },
  sources: [
    { t: 'M 7.0 - 10 km SE of Léogâne, Haiti', org: 'USGS', url: 'https://earthquake.usgs.gov/earthquakes/eventpage/usp000h60h', date: '2010-01' },
    { t: 'Transpressional rupture of an unmapped fault during the 2010 Haiti earthquake (Calais and others)', org: 'Nature Geoscience', url: 'https://www.nature.com/articles/ngeo992', date: '2010' },
    { t: 'Haiti gives conflicting counts for quake deaths', org: 'NBC News (AP)', url: 'https://www.nbcnews.com/id/wbna35334751', date: '2010-02' },
    { t: 'USAID report questions Haitian quake death toll', org: 'KFF', url: 'https://www.kff.org/5e85aed', date: '2011-05' },
    { t: 'Haiti quake toll doubted in new report', org: 'RNZ', url: 'https://www.rnz.co.nz/news/world/76409/haiti-quake-toll-doubted-new-report', date: '2011-05' },
    { t: 'Haiti 2010 PDNA: estimated earthquake impacts equivalent to 120% of GDP', org: 'GFDRR (World Bank)', url: 'https://www.gfdrr.org/en/haiti-2010-pdna-estimated-earthquake-impacts-equivalent-120-gdp', date: '' },
    { t: 'Rebuilding Haitian infrastructure and institutions', org: 'World Bank', url: 'https://www.worldbank.org/en/results/2019/05/03/rebuilding-haitian-infrastructure-and-institutions', date: '2019-05' },
    { t: 'International Donors’ Conference towards a New Future for Haiti', org: 'United Nations', url: 'https://press.un.org/en/2010/100331_donors.doc.htm', date: '2010-03' },
    { t: 'Haiti reconstruction pledges fall short', org: 'PBS NewsHour', url: 'https://www.pbs.org/newshour/politics/haiti-reconstruction-pledges-fall-short', date: '2011-01' },
    { t: 'U.N. finally apologizes for cholera in Haiti ... but omits one point', org: 'NPR', url: 'https://www.npr.org/sections/goatsandsoda/2016/12/02/504173541/u-n-finally-apologizes-for-cholera-in-haiti-but-omits-one-point', date: '2016-12' },
    { t: 'U.N. chief sorry for world body’s role in Haiti cholera outbreak', org: 'Reuters (Yahoo News)', url: 'https://news.yahoo.com/u-n-chief-sorry-world-bodys-role-haiti-010426605.html', date: '2016-12' },
    { t: 'Haiti’s homeless population still above half million almost two years after quake', org: 'IOM', url: 'https://www.iom.int/news/haitis-homeless-population-still-above-half-million-almost-two-years-after-quake', date: '2011' },
    { t: '2016 Global Report on Internal Displacement: Haiti’s earthquake IDPs', org: 'IDMC (via UNHCR Refworld)', url: 'https://webarchive.archive.unhcr.org/20221001172752mp_/https://www.refworld.org/country,,,,HTI,,57a98bf815,0.html', date: '2016' },
    { t: 'Almost 35,000 Haitians still living in camps 10 years after earthquake', org: 'IDMC (via ReliefWeb)', url: 'https://m.reliefweb.int/report/3473158?lang=fr', date: '2020-01' },
    { t: 'Has Haiti built back better? 11 years after the devastating earthquake', org: 'PreventionWeb (UNDRR)', url: 'https://www.preventionweb.net/news/has-haiti-built-back-better-11-years-after-devastating-earthquake', date: '2021-01' },
    { t: 'Haiti’s buildings weren’t fit to withstand quakes', org: 'NPR', url: 'https://www.npr.org/2010/01/14/122547242/haitis-buildings-werent-fit-to-withstand-quakes', date: '2010-01' },
    { t: 'The 2010 Haitian earthquake aftermath', org: 'Florida International University, Extreme Events Institute', url: 'https://eei.fiu.edu/case_study/haiti-vs-chile/', date: '' },
    { t: 'United States Government Haiti earthquake disaster response', org: 'The White House (archive)', url: 'https://obamawhitehouse.archives.gov/the-press-office/united-states-government-haiti-earthquake-disaster-response', date: '2010-01' },
    { t: 'U.N. admits role in Haiti cholera outbreak that has killed thousands', org: 'NPR', url: 'https://www.npr.org/sections/thetwo-way/2016/08/18/490468640/u-n-admits-role-in-haiti-cholera-outbreak-that-has-killed-thousands', date: '2016-08' },
    { t: 'Haiti Earthquake PDNA: Assessment of damage, losses, general and sectoral needs', org: 'Government of the Republic of Haiti (World Bank)', url: 'https://documents1.worldbank.org/curated/en/355571468251125062/pdf/701020ESW0P1190R0Haiti0PDNA020100EN.pdf', date: '2010-03' },
    { t: 'Haiti Displacement Tracking Matrix shows 87 per cent decrease in internally displaced households since 2010 earthquake', org: 'IOM', url: 'https://www.iom.int/news/haiti-displacement-tracking-matrix-shows-87-cent-decrease-internally-displaced-households-2010-earthquake' }
  ],
  checked: 'Checked 2026-12-14: 36 claims checked; 13 km depth and Léogâne fault confirmed; 316,000 no longer dated January 2011; Chile toll of 562 removed (sources give about 500 to 711); US$1.28bn put against the US$2.01bn pledged for 2010; ‘59 donors’ removed; unsourced Miyamoto mason test (45 teams, 97%, 80%) and MTPTC guidelines removed; 1.5 million displaced now cites IOM; cholera range corrected to 9,100–9,300+.'
};

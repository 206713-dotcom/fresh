// Case study: Singapore, from "Stop at Two" to encouraging births (6.2.3, a population policy)
GEO.cases['population-singapore'] = {
  facts: [
    { k: 'Total population', v: '6.21 million in June 2026 (3.68 million citizens, 0.55 million permanent residents, 1.98 million non-residents)', s: [3] },
    { k: 'Fertility', v: 'Resident total fertility rate 0.87 in 2025 (preliminary), a record low', s: [1, 2] },
    { k: 'Fertility a year earlier', v: '0.97 in 2024, the same as in 2023', s: [0] },
    { k: 'Births', v: '27,259 resident live-births in 2025 (preliminary), 10.6% fewer than in 2024; later registration data gave 27,393, the first year below 30,000 births in total since independence', s: [1, 14] },
    { k: 'Ageing', v: '21.4% of citizens aged 65 or over in 2026, so Singapore is a “super-aged” society', s: [3] },
    { k: 'Policy', v: 'Anti-natalist “Stop at Two” in the 1970s; pro-natalist “Have Three or More if you can afford it” from 1987', s: [5] },
    { k: 'Newest incentive', v: 'SG Child Support Package (announced August 2026): up to $62,000 for every Singapore Citizen child, paid from April 2027', s: [8, 9] }
  ],
  parts: [
    { h: 'Reasons for population growth or decline', items: [
      { t: 'In the 1960s births were high. Family planning helped the birth rate fall to 22.1 per 1,000 by the early 1970s, from 29.5 in 1966 (the National Library’s figures; another study gives 28.6 in 1966 to 22.1 in 1970).', s: [4, 15] },
      { t: 'The anti-natalist “Stop at Two” campaign of the 1970s worked so well that by the mid-1980s fertility was below the level needed to replace the population.', s: [5] },
      { t: 'Today fertility is among the lowest in the world: the resident total fertility rate fell from 0.97 in 2024 to 0.87 in 2025.', s: [0, 1] },
      { t: 'In government surveys, married couples most often name the financial cost of children, the stress of raising them and the difficulty of balancing work and family as reasons for not having more.', s: [11] },
      { t: 'People are marrying and having children later, and families are smaller.', s: [0] },
      { t: 'Singapore’s total population still grows because of immigration: it rose 1.6% to 6.21 million in 2026, mainly because the non-resident population grew 3.7% to 1.98 million.', s: [3, 16] },
      { t: 'The government has warned that the number of citizens could start to fall by the early 2040s.', s: [2] }
    ] },
    { h: 'The impacts of a population policy (pro or anti-natalist)', items: [
      { t: '<b>Anti-natalist, 1970s:</b> “Stop at Two” cut births so far that the policy had to be reversed. In 1987 the government changed to the pro-natalist slogan “Have Three or More if you can afford it”.', s: [5] },
      { t: 'The Baby Bonus gives parents a cash gift and a Child Development Account, where the government matches each dollar the family saves for the child, up to a cap.', s: [12] },
      { t: 'Parental leave has grown: mothers get 16 weeks of paid maternity leave, fathers 4 weeks of paid paternity leave, and from 1 April 2026 parents share another 10 weeks.', s: [10] },
      { t: 'The Large Families Scheme (Budget 2025) gives about $16,000 more for a third or later child born from 18 February 2025, including a $5,000 MediSave grant for the mother.', s: [6, 7] },
      { t: 'At the 2026 National Day Rally the government announced the SG Child Support Package: up to $62,000 for every Singapore Citizen child, replacing the Baby Bonus and Large Families Scheme, with payouts from April 2027.', s: [8, 9] },
      { t: '<b>Evaluation:</b> the incentives have not raised fertility. The rate fell to a record 0.87 in 2025, far below the 2.1 needed to replace the population, and the government has warned the number of citizens could start to fall by the early 2040s. It is now looking beyond cash bonuses.', s: [2, 13] },
      { t: 'The low birth rate means a fast-ageing society: 21.4% of citizens were 65 or over in 2026, up from 13.7% in 2016.', s: [3] },
      { t: 'To keep its workforce, Singapore relies on people from abroad: non-residents made up 1.98 million of the 6.21 million people in 2026.', s: [3] }
    ] }
  ],
  recall: [
    { q: 'What was the slogan of the 1970s anti-natalist campaign?', a: '“Stop at Two”.', s: [5] },
    { q: 'What slogan replaced it in 1987?', a: '“Have Three or More if you can afford it”.', s: [5] },
    { q: 'What was Singapore’s resident total fertility rate in 2025?', a: '0.87 (preliminary), a record low; it was 0.97 in 2024.', s: [0, 1] },
    { q: 'How much extra does the Large Families Scheme give for a third child?', a: 'About $16,000, for a third or later child born from 18 February 2025.', s: [6, 7] },
    { q: 'How much shared parental leave can parents take from April 2026?', a: '10 weeks, on top of 16 weeks of maternity and 4 weeks of paternity leave.', s: [10] },
    { q: 'What will the SG Child Support Package give?', a: 'Up to $62,000 for every Singapore Citizen child, from April 2027.', s: [8, 9] },
    { q: 'What share of citizens were 65 or over in 2026?', a: '21.4% (a “super-aged” society).', s: [3] }
  ],
  exam: {
    q: 'For a named example of a country with a population policy, explain why its population is changing and evaluate the impacts of the policy. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer: several developed reasons for the change with figures, and impacts of the policy that are explained and evaluated (what worked, what did not, for whom). Named country throughout.'],
      ['Level 2 (3–5 marks)', 'Developed points on reasons and impacts with some place detail, but evaluation is limited or one side (reasons or impacts) is thin.'],
      ['Level 1 (1–2 marks)', 'Simple statements, such as “the government gives money for babies”, with little or no place detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Singapore is an example. In the 1960s births were high, so in the 1970s the government ran the anti-natalist “Stop at Two” campaign. It worked too well: by the mid-1980s fertility was below replacement level, so in 1987 the policy was reversed to the pro-natalist “Have Three or More if you can afford it”.<p>Since then the government has added many incentives. The Baby Bonus gives a cash gift and matches parents’ savings in a Child Development Account. Mothers get 16 weeks of paid leave, fathers 4 weeks, and from April 2026 parents share another 10 weeks. The Large Families Scheme adds about $16,000 for a third child, and from April 2027 the SG Child Support Package will give up to $62,000 for every citizen child.</p><p>However, the impact on births has been small. The resident fertility rate fell from 0.97 in 2024 to a record 0.87 in 2025, and there were only about 27,300 resident births. Couples say children cost too much, are stressful to raise and are hard to fit around work, and people are marrying later. The cash helps families who already want children, but does not change these deeper causes.</p><p>As a result the population is ageing fast: 21.4% of citizens were 65 or over in 2026. Total population still grew to 6.21 million, but mainly through 1.98 million non-residents. So the pro-natalist policy has failed to raise fertility, and Singapore depends on immigration to keep its workforce.</p>'
  },
  sources: [
    { t: 'Population in Brief 2025', org: 'Strategy Group, Prime Minister’s Office, Singapore', url: 'https://www.strategygroup.gov.sg/files/population_in_brief_2025.pdf', date: '2025-09' },
    { t: 'Births and Fertility: Latest Data', org: 'Department of Statistics Singapore (SingStat)', url: 'https://www.singstat.gov.sg/find-data/explore-data-themes/population/births-and-fertility/latest-news-data', date: '2026' },
    { t: 'Singapore’s fertility rate sinks to new low of 0.87, citizen population could shrink by early 2040s', org: 'The Star (The Straits Times)', url: 'https://www.thestar.com.my/aseanplus/aseanplus-news/2026/02/27/singapores-fertility-rate-sinks-to-new-low-of-087-citizen-population-could-shrink-by-early-2040s', date: '2026-02' },
    { t: 'Singapore now “super-aged” society as population hits 6.21 million', org: 'Malay Mail', url: 'https://www.malaymail.com/news/singapore/2026/09/25/singapore-now-super-aged-society-as-population-hits-621-million/236465', date: '2026-09' },
    { t: 'The Early Days of Family Planning in Singapore', org: 'BiblioAsia, National Library Board Singapore', url: 'https://biblioasia.nlb.gov.sg/vol-18/issue-3/oct-dec-2022/family-planning-singapore/', date: '2022-10' },
    { t: 'From “Stop at two!” to “Have three if you can afford it!”: Singapore’s Population Policy', org: 'Norbert Wagner, Internationales Asienforum vol. 21 (Heidelberg University)', url: 'https://hasp.ub.uni-heidelberg.de/journals/iaf/article/view/1771', date: '1990' },
    { t: 'Large Families Scheme', org: 'Ministry of Social and Family Development, Singapore', url: 'https://www.msf.gov.sg/what-we-do/support-families-and-parents/article/programmes/large-families-scheme', date: '2026' },
    { t: 'Strengthening Support for Large Families', org: 'Strategy Group, Prime Minister’s Office, Singapore', url: 'https://www.population.gov.sg/strengthening-support-for-large-families/', date: '2025-02' },
    { t: 'NDR 2026: Strengthening Our Families', org: 'Government of Singapore (gov.sg)', url: 'https://www.gov.sg/ndr2026/families/', date: '2026-08' },
    { t: 'Marriage & Parenthood Measures at National Day Rally 2026', org: 'Strategy Group, Prime Minister’s Office, Singapore', url: 'https://www.population.gov.sg/marriage-parenthood-measures-at-national-day-rally-2026/', date: '2026-08' },
    { t: '10 Weeks of Shared Parental Leave from 1 April 2026', org: 'Ministry of Social and Family Development, Singapore', url: 'https://www.msf.gov.sg/media-room/article/10-weeks-of-shared-parental-leave-from-1-april-2026', date: '2026' },
    { t: 'Speech by Minister Indranee Rajah on Population at the Committee of Supply Debate 2026', org: 'Strategy Group, Prime Minister’s Office, Singapore', url: 'https://www.population.gov.sg/speech-by-minister-indranee-rajah-on-population-at-the-committee-of-supply-debate-2026/', date: '2026-03' },
    { t: 'Baby Bonus Scheme', org: 'LifeSG, Government of Singapore', url: 'https://www.life.gov.sg/family-parenting/benefits-support/baby-bonus-scheme', date: '2026' },
    { t: 'Singapore looks beyond baby bonuses as fertility hits record low', org: 'South China Morning Post', url: 'https://www.scmp.com/news/asia/southeast-asia/article/3356465/singapore-looks-beyond-baby-bonuses-fertility-hits-record-low', date: '2026' },
    { t: 'Babies born in 2025 fall below 30,000 for the first time since Singapore’s independence', org: 'The Star (The Straits Times)', url: 'https://www.thestar.com.my/aseanplus/aseanplus-news/2026/07/27/babies-born-in-2025-fall-below-30000-for-the-first-time-since-singapores-independence', date: '2026-07' },
    { t: 'Disincentives to fertility: the Singapore program', org: 'PubMed (US National Library of Medicine)', url: 'https://www.ncbi.nlm.nih.gov/pubmed/12276881', date: '' },
    { t: 'Singapore population hits 6.21 million as non-resident numbers climb', org: 'New Straits Times', url: 'https://www.nst.com.my/amp/world/region/2026/09/1541144/singapore-population-hits-621-million-non-resident-numbers-climb', date: '2026-09' }
  ],
  checked: 'Checked 2026-12-13: 8 claims checked; 16 weeks maternity, 4 weeks paternity and 10 weeks shared leave, 0.97 in 2023 and 2024, survey reasons, Baby Bonus cash gift and CDA matching and the early-2040s warning confirmed; nothing needed changing; final leftovers checked 2026-12-13 (the Internationales Asienforum paper’s title confirmed, author and 1990 date added)'
};

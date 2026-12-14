// Case study: China, from the one-child policy to three children (6.2.3, a population policy)
GEO.cases['population-china'] = {
  facts: [
    { k: 'Population', v: 'About 1,405 million (1,404.89 million) at the end of 2025, 3.39 million fewer than at the end of 2024', s: [0] },
    { k: 'Births', v: '7.92 million in 2025, a birth rate of 5.63 per 1,000', s: [0] },
    { k: 'Deaths', v: '11.31 million in 2025, a death rate of 8.04 per 1,000; natural change −2.41 per 1,000', s: [0] },
    { k: 'Aged 60 and over', v: '323.38 million, 23.0% of the population, at the end of 2025', s: [0] },
    { k: 'Aged 65 and over', v: '223.65 million, 15.9% of the population, at the end of 2025', s: [0] },
    { k: 'Fertility', v: 'Total fertility rate 1.3 children per woman in 2020 (census)', s: [1, 16] },
    { k: 'Sex ratio at birth', v: '111.3 boys per 100 girls in 2020, down from 118.1 in 2010', s: [1, 17] },
    { k: 'Policy timeline', v: 'One child from 1980; two children from January 2016; three children from 2021', s: [7, 5, 4] },
    { k: 'Childcare subsidy', v: '3,600 yuan a year for each child under 3, for children born from 1 January 2025', s: [2] },
    { k: 'UN projection', v: 'About 633 million people by 2100 (UN World Population Prospects 2024)', s: [11] }
  ],
  parts: [
    { h: 'Reasons for population growth or decline', items: [
      { t: 'China’s leaders feared that fast population growth would hold back development. In an open letter of 25 September 1980 the Communist Party asked its members to limit their families, starting the one-child policy.', s: [7] },
      { t: 'China’s population is now <b>declining</b>: it fell for the fourth year in a row in 2025, to about 1,405 million, because deaths (11.31 million) were higher than births (7.92 million).', s: [0, 12] },
      { t: 'Fertility is very low. The 2020 census gave a total fertility rate of 1.3, far below the 2.1 needed to keep the population stable.', s: [1, 16, 9] },
      { t: 'Births fell by 17%, from 9.54 million in 2024 to 7.92 million in 2025; the birth rate of 5.63 per 1,000 was the lowest since records began in 1949.', s: [0, 12, 9] },
      { t: 'Families say the costs and pressure of raising a child in a very competitive society put them off.', s: [9] },
      { t: 'The population is ageing, so deaths are rising: 23.0% of people were aged 60 or over at the end of 2025, up from 18.7% in 2020.', s: [0, 1, 16] }
    ] },
    { h: 'The impacts of a population policy (pro or anti-natalist)', items: [
      { t: '<b>Anti-natalist, 1980–2015:</b> most couples could have only one child. Families who broke the limit paid fines called “social maintenance fees”, and many women were forcibly sterilised.', s: [4, 13, 20] },
      { t: 'There were exceptions. From 1984 rural couples with “practical difficulties” could have a second child, and by 1995, 18 of China’s 30 provinces and regions let rural couples whose first child was a girl have another. Ethnic minorities had looser limits.', s: [6] },
      { t: 'The government says the policy prevented about 400 million births, but researchers dispute this: Martin Whyte argues that most of the fall in fertility after 1980 was caused by factors other than the policy.', s: [8] },
      { t: 'A strong preference for sons led to a <b>gender imbalance</b>. The sex ratio at birth was 118.1 in 2010 and 111.3 in 2020; a US congressional commission says the birth limits made the imbalance worse.', s: [1, 17, 4] },
      { t: 'Fewer children has led to rapid <b>ageing</b>. To keep enough workers, China began raising the retirement age on 1 January 2025, over 15 years: men from 60 to 63, and women from 55 to 58 or from 50 to 55.', s: [10] },
      { t: '<b>Pro-natalist, from 2016:</b> all couples could have two children. Births rose 7.9% to 17.86 million in 2016, but fell again in 2017, by 3.5% to 17.23 million.', s: [5, 18] },
      { t: 'In August 2021 the law was changed to allow three children and the fines (social maintenance fees) were abolished. From 2025 parents get 3,600 yuan a year for each child under 3, with about 90 billion yuan budgeted in 2025, and from autumn 2025 fees for the final year of public kindergarten were waived.', s: [19, 4, 2, 3, 15] },
      { t: '<b>Evaluation:</b> the pro-natalist policies have not stopped the decline. Births fell to 7.92 million in 2025, and the UN projects only about 633 million people by 2100. A study for INED (the French Institute for Demographic Studies) expected the three-child policy to do little to raise fertility in the short term.', s: [0, 11, 14] }
    ] }
  ],
  recall: [
    { q: 'When did the one-child policy start?', a: '1980 (the Communist Party’s open letter of 25 September 1980).', s: [7] },
    { q: 'When could all couples have two children?', a: 'From the start of 2016.', s: [5] },
    { q: 'When was the three-child policy made law?', a: 'In 2021 (the law was amended on 20 August 2021).', s: [19, 4] },
    { q: 'How many babies were born in China in 2025?', a: '7.92 million, a birth rate of 5.63 per 1,000.', s: [0] },
    { q: 'By how much did China’s population fall in 2025?', a: 'By 3.39 million, to about 1,405 million.', s: [0] },
    { q: 'What was the sex ratio at birth in 2020?', a: '111.3 boys per 100 girls (118.1 in 2010).', s: [1, 17] },
    { q: 'What childcare subsidy began in 2025?', a: '3,600 yuan a year for each child under 3.', s: [2] },
    { q: 'What share of China’s people were 60 or over at the end of 2025?', a: '23.0% (323.38 million).', s: [0] }
  ],
  exam: {
    q: 'For a named example of a country with a population policy, explain why its population is changing and evaluate the impacts of the policy. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer: several developed reasons for the change with figures (births, deaths, fertility), and impacts of the policy that are explained and evaluated (what worked, what did not, for whom). Named country throughout.'],
      ['Level 2 (4–5 marks)', 'Developed points on reasons and impacts with some place detail, but evaluation is limited or one side (reasons or impacts) is thin.'],
      ['Level 1 (1–3 marks)', 'Simple statements, such as “people had fewer children” or “there are more old people”, with little or no place detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'China is an example. In 1980 the government began the anti-natalist one-child policy because it feared rapid growth would slow development. Couples who broke the limit paid fines, and many women were forcibly sterilised. The policy did lower births, although researchers such as Martin Whyte argue that most of the fall in fertility after 1980 had other causes, so the official claim of 400 million births prevented is disputed.<p>The policy had serious side effects. A preference for sons raised the sex ratio at birth to 118 boys per 100 girls in 2010 (111 in 2020). Fewer children has also made the population age quickly: by the end of 2025, 23% of people were 60 or over, so the government began raising the retirement age in 2025.</p><p>China then turned pro-natalist. A two-child policy from 2016 raised births by 7.9% to 17.86 million in that year, but births fell again the next year. Three children were allowed from 2021, and since 2025 parents receive 3,600 yuan a year per child under three. Yet births fell to 7.92 million in 2025 while deaths reached 11.31 million, so the population shrank by 3.39 million, the fourth fall in a row. Families say raising children is too costly in a competitive society.</p><p>Overall, the anti-natalist policy worked too well: it cut growth but left an ageing, unbalanced population, and the newer incentives have so far been too small to change people’s choices. The UN projects China could fall to about 633 million by 2100.</p>'
  },
  sources: [
    { t: 'Statistical Communiqué of the People’s Republic of China on the 2025 National Economic and Social Development', org: 'National Bureau of Statistics of China', url: 'https://www.stats.gov.cn/english/PressRelease/202602/t20260228_1962661.html', date: '2026-02' },
    { t: 'Main Data of the Seventh National Population Census', org: 'National Bureau of Statistics of China', url: 'https://www.stats.gov.cn/english/PressRelease/202105/t20210510_1817185.html', date: '2021-05' },
    { t: 'Childcare subsidy to benefit tens of millions of Chinese families: official', org: 'National Health Commission of the People’s Republic of China', url: 'https://en.nhc.gov.cn/2025-07/31/c_86502.htm', date: '2025-07' },
    { t: 'BOFIT Weekly Review 32/2025', org: 'Bank of Finland Institute for Emerging Economies (BOFIT)', url: 'https://www.bofit.fi/en/monitoring/weekly/2025/vw202532_2/', date: '2025-08' },
    { t: '2022 Annual Report: Population Control', org: 'Congressional-Executive Commission on China (US)', url: 'https://www.cecc.gov/sites/evo-subsites/cecc.house.gov/files/documents/2022AR_9_PopulationControl.pdf', date: '2022' },
    { t: 'China new “Two Child” policy increases births by 7.9 percent, government says', org: 'CBS News', url: 'https://www.cbsnews.com/amp/news/china-new-two-child-policy-increases-births-7-percent-government-says', date: '2017-01' },
    { t: 'One-Child Policy Update', org: 'Immigration and Refugee Board of Canada (via Refworld)', url: 'https://www.refworld.org/reference/countryrep/irbc/1995/96817', date: '1995' },
    { t: 'Formulation of the One-Child Policy in China', org: 'Library of Congress, In Custodia Legis', url: 'https://blogs.loc.gov/law/2013/11/formulation-of-the-one-child-policy-in-china/', date: '2013-11' },
    { t: 'Challenging Myths About China’s One-Child Policy', org: 'Martin K. Whyte et al., The China Journal (PubMed record)', url: 'https://pubmed.ncbi.nlm.nih.gov/31431804/', date: '2015' },
    { t: 'China’s population falls again as birth rate drops to lowest since 1949', org: 'PBS NewsHour (Associated Press)', url: 'https://www.pbs.org/newshour/world/chinas-population-falls-again-as-birth-rate-drops-to-lowest-since-1949', date: '2026-01' },
    { t: 'China starts gradually raising the statutory retirement age', org: 'China Daily', url: 'https://www.chinadaily.com.cn/a/202501/02/WS6775f515a310f1265a1d88c2.html', date: '2025-01' },
    { t: 'World population expected to peak in 2080: United Nations report', org: 'NBC New York (Associated Press)', url: 'https://www.nbcnewyork.com/news/national-international/world-population-expected-to-peak-in-2080-united-nations-report/', date: '2024-07' },
    { t: 'China’s population falls for a fourth straight year, with births at lowest in decades', org: 'NBC News', url: 'https://www.nbcnews.com/news/amp/rcna254757', date: '2026-01' },
    { t: 'China’s one-child policy is over, but sterilized women bear a lingering cost', org: 'FiveThirtyEight', url: 'https://fivethirtyeight.com/features/chinas-one-child-policy-is-over-but-sterilized-women-bear-a-lingering-cost', date: '' },
    { t: 'China’s New Three-Child Policy: What Effects Can We Expect?', org: 'INED (French Institute for Demographic Studies), Population & Societies', url: 'https://www.ined.fr/en/publications/editions/population-and-societies/china-new-three-child-policy-what-effects-can-we', date: '2022-01' },
    { t: 'China’s free final-year kindergarten policy benefits 24m children: ministry', org: 'Henan Provincial People’s Government (Xinhua)', url: 'https://english.henan.gov.cn/2026/08-21/3401444.html', date: '2026-08' },
    { t: 'China population: census confirms increase to 1.412 billion in 2020, but births fall again', org: 'South China Morning Post', url: 'https://amp.scmp.com/economy/china-economy/article/3132980/china-population-latest-census-confirms-increase-1412-billion', date: '2021-05' },
    { t: 'China releases 7th population census data', org: 'China Daily', url: 'https://govt.chinadaily.com.cn/s/202105/12/WS609b4345498e7a02c6f6b932/china-releases-7th-population-census-data_2.html', date: '2021-05' },
    { t: 'Births fell by 3.5% last year on mainland', org: 'National Health Commission of the People’s Republic of China', url: 'https://en.nhc.gov.cn/2018-01/19/c_72955.htm', date: '2018-01' },
    { t: 'Third-child policy introduced', org: 'National Health Commission of the People’s Republic of China', url: 'https://en.nhc.gov.cn/2021-08/23/c_85004.htm', date: '2021-08' },
    { t: 'How to Fix China’s Population Crisis: Say Sorry to Women', org: 'Human Rights Watch', url: 'https://www.hrw.org/news/2022/07/05/how-fix-chinas-population-crisis-say-sorry-women', date: '2022-07' }
  ],
  checked: 'Checked 2026-12-13: 34 claims checked; replaced the Caixin, CNN and History.com sources with BOFIT, CBS and a 1995 IRB Canada report, rewrote the one-child exceptions (rural couples, 18 of 30 provinces), narrowed “kindergarten fees waived” to the final year from autumn 2025, removed the unsourced UN demographer quote and “most since 2000”, made the 1949 record about the birth rate, added census, 2017 births and 2021 law sources; final leftovers checked 2026-12-13'
};

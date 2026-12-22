// Case study: Japan, an ageing and shrinking population (6.2.3, a population policy)
GEO.cases['population-japan'] = {
  facts: [
    { k: 'Population', v: '122.97 million on 1 October 2025 (census), 2.5% fewer than in 2020 (the first, preliminary count was 123.05 million)', s: [1, 11] },
    { k: 'Births', v: '671,236 babies born to Japanese citizens in Japan in 2025, a record low for the tenth year running', s: [0] },
    { k: 'Fertility', v: 'Total fertility rate 1.14 in 2025, a record low', s: [0] },
    { k: 'Natural decrease', v: '1,589,489 deaths in 2025, so deaths outnumbered births by 918,253', s: [0] },
    { k: 'Aged 65 and over', v: '29.4% of the population in 2025, up from 28.5% in 2020', s: [1] },
    { k: 'Foreign residents', v: '3.84 million in 2025, up 39.8% since 2020', s: [1] },
    { k: 'Foreign workers', v: '2.57 million in October 2025, a record', s: [6, 12] },
    { k: 'Empty homes', v: '9.0 million vacant homes in 2023, 13.8% of all homes', s: [7, 13] }
  ],
  parts: [
    { h: 'Reasons for population growth or decline', items: [
      { t: 'Japan’s fertility has been low for a long time. In 1989 the rate fell to 1.57, a shock to the government at the time, and it kept falling to 1.26 in 2005.', s: [8] },
      { t: 'In 2025 the total fertility rate was a record low of 1.14. The health ministry linked the fall to fewer young women, later marriage and later childbirth.', s: [0] },
      { t: 'Fertility is lowest in the big cities: Tokyo’s rate was 0.96 in 2025, while Okinawa’s was 1.52.', s: [0] },
      { t: 'Many people live to old age, so the population is very old: 29.4% were 65 or over in 2025. This means many deaths each year.', s: [1] },
      { t: 'Deaths (1,589,489) were far higher than births (671,236) in 2025, a natural decrease of 918,253 people in one year.', s: [0] },
      { t: 'Immigration has been low, so it does not make up the loss. The number of Japanese citizens fell 3.5% between 2020 and 2025, even though foreign residents rose to a record 3.84 million.', s: [1, 11] }
    ] },
    { h: 'The impacts of a population policy (pro or anti-natalist)', items: [
      { t: '<b>Pro-natalist:</b> after the “1.57 shock” the government made the Angel Plan in 1994 to make it easier for couples to raise children. Fertility still fell to 1.26 by 2005.', s: [8] },
      { t: 'In April 2023 Japan set up the Children and Families Agency to lead policy on children and the falling birth rate.', s: [3] },
      { t: 'The Children’s Future Strategy (December 2023) plans to raise spending on children by about ¥3.6 trillion a year by 2026.', s: [2] },
      { t: 'From October 2024 the child allowance was paid until the end of high school with no income limit, and families get ¥30,000 a month for a third or later child.', s: [4, 5] },
      { t: '<b>Evaluation:</b> births have kept falling. There were 671,236 births in 2025 and fertility was 1.14, although the fall in births slowed to 2.2% (14,937 fewer than in 2024).', s: [0] },
      { t: 'To cope with fewer workers, a law in force from April 2021 asks employers to make efforts to offer work up to age 70. By 2024 only 31.9% of employers had such measures (up from 25.6% in 2021).', s: [9, 10] },
      { t: 'Japan now relies more on workers from abroad: there were a record 2.57 million in October 2025, up 11.7% in a year, most of all from Vietnam.', s: [6, 12] },
      { t: 'Homes are left empty as more older people live alone and die: Japan had a record 9.0 million vacant homes in 2023, 13.8% of all homes.', s: [7, 13] }
    ] }
  ],
  recall: [
    { q: 'How many babies were born to Japanese citizens in Japan in 2025?', a: '671,236, a record low.', s: [0] },
    { q: 'What was Japan’s total fertility rate in 2025?', a: '1.14.', s: [0] },
    { q: 'What share of Japan’s population was 65 or over in 2025?', a: '29.4%.', s: [1] },
    { q: 'What was the “1.57 shock”?', a: 'Japan’s fertility rate fell to a record 1.57 in 1989, which alarmed the government.', s: [8] },
    { q: 'When was the Angel Plan made?', a: '1994.', s: [8] },
    { q: 'When was the Children and Families Agency set up?', a: 'April 2023.', s: [3] },
    { q: 'How many foreign workers were in Japan in October 2025?', a: 'About 2.57 million, a record.', s: [6] },
    { q: 'How many homes stood empty in 2023?', a: 'About 9.0 million (13.8% of all homes).', s: [7] }
  ],
  exam: {
    q: 'For a named example of a country with a population policy, explain why its population is changing and evaluate the impacts of the policy. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer: several developed reasons for the change with figures, and impacts of the policy that are explained and evaluated (what worked, what did not, for whom). Named country throughout.'],
      ['Level 2 (3–5 marks)', 'Developed points on reasons and impacts with some place detail, but evaluation is limited or one side (reasons or impacts) is thin.'],
      ['Level 1 (1–2 marks)', 'Simple statements, such as “there are many old people”, with little or no place detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Japan’s population is ageing and shrinking. At the 2025 census it was 122.97 million, 2.5% fewer than in 2020, and 29.4% of people were 65 or over. In 2025 only 671,236 babies were born to Japanese citizens, while 1,589,489 people died, a natural decrease of 918,253.<p>Fertility is very low, at 1.14 in 2025 and only 0.96 in Tokyo. The government links this to fewer young women, later marriage and later childbirth. Long life expectancy means many old people, so deaths are high, and immigration has been low.</p><p>Japan has had a pro-natalist policy since the “1.57 shock” of 1989. The Angel Plan of 1994 aimed to make raising children easier, but fertility still fell to 1.26 by 2005. In 2023 the government set up the Children and Families Agency and planned about ¥3.6 trillion more a year for children. Since October 2024 the child allowance has been paid until the end of high school, with ¥30,000 a month for a third child.</p><p>These policies help families with children, but they have not raised the birth rate: births fell for the tenth year in a row in 2025. So Japan is also adapting. A 2021 law asks firms to offer work up to 70, and foreign workers reached a record 2.57 million in 2025. Empty homes show the cost: there were 9 million in 2023. Overall, the policy has not reversed the decline, and managing an older, smaller population has become as important as raising births.</p>'
  },
  sources: [
    { t: 'Japan 2025 Births Hit Record Low of 671,000', org: 'Nippon.com (Jiji Press)', url: 'https://www.nippon.com/en/news/yjj2026060300610/', date: '2026-06' },
    { t: 'Japan’s Population Falls 2.5 Pct in 2025 from 2020', org: 'Nippon.com (Jiji Press)', url: 'https://www.nippon.com/en/news/yjj2026092900645/', date: '2026-09' },
    { t: '総合的な少子化対策の推進 (Promoting comprehensive measures against the falling birth rate)', org: 'Liberal Democratic Party of Japan', url: 'https://www.jimin.jp/policy/jfile/detail_462.html', date: '' },
    { t: 'Children and Families Agency launch', org: 'The Japan Times', url: 'https://www.japantimes.co.jp/news/2023/04/01/national/children-and-families-agency-launch/', date: '2023-04' },
    { t: 'Japan approves plan to “substantially” boost child allowances to tackle falling birth rate', org: 'South China Morning Post', url: 'https://www.scmp.com/news/asia/east-asia/article/3252245/japan-approves-plan-substantially-boost-child-allowances-tackle-falling-birth-rate', date: '2024' },
    { t: 'Child Allowance (from October 2024)', org: 'Kanazawa City', url: 'https://www4.city.kanazawa.lg.jp/material/files/group/6/R6_jidoteate_english.pdf', date: '2024' },
    { t: 'Foreign Workers in Japan Hit Record 2.57 M.', org: 'Nippon.com (Jiji Press)', url: 'https://www.nippon.com/en/news/yjj2026013000531', date: '2026-01' },
    { t: 'Vacant homes in Japan at record 9 mil., with single elderly on rise', org: 'Kyodo News (via Nordot)', url: 'https://nordot.app/1158009803081744505', date: '2024-04' },
    { t: 'Japan’s Demographic Future', org: 'Population Reference Bureau', url: 'https://www.prb.org/resources/japans-demographic-future/', date: '' },
    { t: 'Japan to amend laws so elderly can work until 70', org: 'The Japan Times', url: 'https://japantimes.co.jp/news/2020/02/04/national/japan-amend-laws-elderly-work-until-70', date: '2020-02' },
    { t: 'Japan Labor Issues: employment of older people', org: 'Japan Institute for Labour Policy and Training', url: 'https://www.jil.go.jp/english/jli/documents/2025/053-03.pdf', date: '2025' },
    { t: 'Japan’s population falls 2.5 pct from 2020 to 2025', org: 'People’s Daily Online (Xinhua)', url: 'https://en.people.cn/n3/2026/0930/c90000-20505136.html', date: '2026-09' },
    { t: 'Japan’s foreign worker population hits record 2.57 million', org: 'Japan Today', url: 'https://japantoday.com/category/national/japan%27s-foreign-worker-population-hits-record-2.57-million', date: '2026-01' },
    { t: 'Vacant homes in Japan hit record 9 mln', org: 'Xinhua', url: 'https://english.news.cn/20240501/829f26e972b64eae85f7524f17cbc6aa/c.html', date: '2024-05' }
  ],
  checked: 'Checked 2026-12-13: 8 claims checked; all confirmed (1.57 shock 1989, Angel Plan 1994, 1.26 in 2005, Children and Families Agency April 2023, age-70 effort duty from April 2021 with 31.9% of employers in 2024, 2.2% fall in births in 2025); detail added to the last two.'
};

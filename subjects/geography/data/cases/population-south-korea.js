// Case study: South Korea, from family planning to the world's lowest birth rate (6.2.3, a population policy)
GEO.cases['population-south-korea'] = {
  facts: [
    { k: 'Fertility', v: 'Total fertility rate 0.80 in 2025, up from 0.75 in 2024; still the world’s lowest', s: [0, 1] },
    { k: 'Record low', v: '0.72 in 2023, the world’s lowest', s: [1, 14] },
    { k: 'Births', v: 'About 254,300 in 2025, 6.7% more than in 2024 (final figures, August 2026)', s: [0] },
    { k: 'In 1960', v: 'About six children per woman', s: [2, 5] },
    { k: 'Ageing', v: '10.24 million people aged 65 or over in December 2024, a fifth of the population: a “super-aged” society', s: [4, 10] },
    { k: 'Policy', v: 'Anti-natalist family planning from 1962; pro-natalist plans from 2006; a “national demographic emergency” declared in June 2024', s: [2, 3, 7] },
    { k: 'Spending', v: 'About 380 trillion won on low birth rate and ageing plans from 2006 to 2020 (Board of Audit and Inspection; spent and planned budgets together)', s: [3] },
    { k: 'Lowest region', v: 'Seoul, total fertility rate 0.63 in 2025', s: [0, 1] }
  ],
  parts: [
    { h: 'Reasons for population growth or decline', items: [
      { t: 'In the early 1960s South Korea was poor and women had about six children each, so the population grew fast.', s: [2, 5] },
      { t: 'The family planning programme from 1962 gave information, health care and contraception. The total fertility rate fell to 4.5 by 1970 and to 1.74 by 1984, below the 2.1 needed to replace the population.', s: [2] },
      { t: 'Fertility kept falling, to 1.08 in 2005 and a world record low of 0.72 in 2023.', s: [13, 14] },
      { t: '<b>Cost of children:</b> parents pay for private lessons (hagwons) from a young age in a very competitive school system, and housing is expensive. Seoul, with the highest housing costs, has the lowest fertility (0.63 in 2025).', s: [5, 6, 0] },
      { t: '<b>Work and gender:</b> long working hours make it hard to combine jobs and children, and many women feel they must choose between a career and a family because they still do most of the childcare and housework.', s: [5, 6] },
      { t: 'People are marrying and having children later: the average age of mothers giving birth was 33.8 in 2025.', s: [0, 5] },
      { t: 'Births rose in 2024 and 2025 because marriages delayed by the pandemic rebounded (up 14.8% in 2024 and 8.1% in 2025) and there were more women in their early thirties.', s: [1, 9] },
      { t: 'In the 2025 census the working-age population (15–64) fell by 393,000 to 35.87 million. The total rose slightly only because foreign residents grew by about 66,000 while Korean nationals fell by about 54,000.', s: [11, 15] }
    ] },
    { h: 'The impacts of a population policy (pro or anti-natalist)', items: [
      { t: '<b>Anti-natalist, 1962 to the 1990s:</b> posters showed poor large families beside happy two-child families. A 1974 poster said “Sons or daughters, let’s have two children and raise them well”, and in 1981 the government set a two-child target with economic incentives.', s: [2] },
      { t: 'The anti-natalist policy worked faster than planned: fertility was below replacement by the mid-1980s, yet the programme was not formally replaced until 1996, so it went on cutting births for more than a decade.', s: [2, 13] },
      { t: '<b>Pro-natalist, from 2006:</b> the government has run national plans for the low birth rate and ageing society, with childcare support, cash for parents and housing help. The Board of Audit and Inspection counted about 380 trillion won spent or planned for these plans from 2006 to 2020.', s: [3, 14] },
      { t: 'In June 2024 President Yoon declared a “national demographic emergency”. Parental leave pay was raised (a cap of 2.5 million won a month for the first three months, up from 1.5 million), paternity leave went from 10 to 20 days, and the aim was for half of fathers to take parental leave, up from 6.8%.', s: [7, 8] },
      { t: '<b>Evaluation:</b> for almost twenty years the spending did not stop the fall, because it did not change the deeper causes: housing, education costs, work culture and women’s double burden. Fertility rose from 0.72 to 0.80 by 2025, but this owed much to delayed weddings after the pandemic, and it is still far below 2.1.', s: [1, 9, 14, 5] },
      { t: 'The result is fast ageing: 20% of people were 65 or over by December 2024, and Statistics Korea projected 40.1% by 2050. Fewer workers will have to support more pensioners and pay for their health care.', s: [4, 10] },
      { t: 'The workforce is shrinking: in 2025 the working-age population fell by 393,000, and the total population grew only because of foreign residents.', s: [11, 15] }
    ] }
  ],
  recall: [
    { q: 'When did South Korea’s national family planning programme begin?', a: '1962.', s: [2] },
    { q: 'What was the total fertility rate in 2023?', a: '0.72, the world’s lowest.', s: [1, 14] },
    { q: 'What was the total fertility rate in 2025?', a: '0.80 (up from 0.75 in 2024).', s: [0, 1] },
    { q: 'How many babies were born in 2025?', a: 'About 254,300, 6.7% more than in 2024.', s: [0] },
    { q: 'How much did the Board of Audit and Inspection say was spent on low birth rate and ageing plans, 2006–2020?', a: 'About 380 trillion won.', s: [3] },
    { q: 'When did South Korea become a “super-aged” society?', a: 'December 2024, when people aged 65 or over passed 20% (10.24 million).', s: [4, 10] },
    { q: 'What did the government declare in June 2024?', a: 'A “national demographic emergency”.', s: [7] },
    { q: 'Which region had the lowest fertility in 2025?', a: 'Seoul, 0.63.', s: [0, 1] }
  ],
  exam: {
    q: 'For a named example of a country with a population policy, explain why its population is changing and evaluate the impacts of the policy. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer: several developed reasons for the change with figures, and impacts of the policy that are explained and evaluated (what worked, what did not, for whom). Named country throughout.'],
      ['Level 2 (3–5 marks)', 'Developed points on reasons and impacts with some place detail, but evaluation is limited or one side (reasons or impacts) is thin.'],
      ['Level 1 (1–2 marks)', 'Simple statements, such as “people cannot afford children”, with little or no place detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'South Korea is an example. In 1960 women had about six children each, so from 1962 the government ran an anti-natalist family planning programme, with contraception and posters such as “let’s have two children and raise them well”. It worked: fertility fell to 1.74 by 1984, below replacement, but the programme was not formally replaced until 1996.<p>Fertility kept falling, to a world record low of 0.72 in 2023. Children are expensive: parents pay for private lessons in a very competitive school system and housing is costly, so Seoul has the lowest rate, 0.63. Long working hours and women doing most of the childcare make many women choose between a career and a family, and people marry later.</p><p>Since 2006 the policy has been pro-natalist. The Board of Audit counted about 380 trillion won spent on low birth rate and ageing plans from 2006 to 2020, and in 2024 the President declared a “national demographic emergency”, raising parental leave pay to up to 2.5 million won a month and doubling paternity leave to 20 days.</p><p>The impact has been limited. Fertility rose only to 0.80 in 2025, partly because weddings delayed by the pandemic came back, and it is still far below 2.1. Cash does not change housing costs, education pressure or work culture. As a result 20% of people were 65 or over by 2024, and the working-age population fell by 393,000 in 2025. So the anti-natalist policy worked too well, and the pro-natalist one has so far failed to reverse it.</p>'
  },
  sources: [
    { t: 'Korea’s births rise 6.7% to 254,300 in 2025', org: 'The Korea Times', url: 'https://koreatimes.co.kr/southkorea/society/20260826/koreas-births-rise-67-to-254300-in-2025', date: '2026-08' },
    { t: 'South Korea’s birthrate, the world’s lowest, rises again amid signs of easing demographic crisis', org: 'The Star (Associated Press)', url: 'https://www.thestar.com.my/aseanplus/aseanplus-news/2026/02/25/south-korea039s-birthrate-the-world039s-lowest-rises-again-amid-signs-of-easing-demographic-crisis', date: '2026-02' },
    { t: 'Did South Korea’s Population Policy Work Too Well?', org: 'Population Reference Bureau', url: 'https://www.prb.org/resources/did-south-koreas-population-policy-work-too-well/', date: '' },
    { t: 'Flaws in the 380 Trillion Won Budget for Low Birthrate and Aging Caught by the Board of Audit and Inspection Radar', org: 'Asia Economy', url: 'https://www.asiae.co.kr/en/article/2021081313594120510', date: '2021-08' },
    { t: 'Korea becomes super-aged society', org: 'The Korea Times', url: 'https://www.koreatimes.co.kr/southkorea/society/20241224/korea-becomes-super-aged-society', date: '2024-12' },
    { t: 'Unpacking declining fertility in Korea (Exploring Korea’s Fertility, Work and Family Policy Trends)', org: 'OECD', url: 'https://www.oecd.org/en/publications/exploring-korea-s-fertility-work-and-family-policy-trends_1155864e-en/full-report/unpacking-declining-fertility-in-korea_410fce68.html', date: '2025' },
    { t: 'South Korea to China: Why is East Asia producing so few babies?', org: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2024/3/15/south-korea-to-china-why-is-east-asia-producing-so-few-babies', date: '2024-03' },
    { t: 'Yoon declares “demographic national emergency,” vows all-out efforts to tackle low birthrate', org: 'The Korea Times', url: 'https://www.koreatimes.co.kr/amp/southkorea/society/20240619/korean-presidentyoon-declares-demographic-national-emergency-vows-all-out-efforts-to-tackle-low-birthrate', date: '2024-06' },
    { t: 'Government Mobilizes All Measures to Support Low Birthrate… “National Population Emergency” (Comprehensive)', org: 'Asia Economy', url: 'https://www.asiae.co.kr/en/article/2024062009462693144', date: '2024-06' },
    { t: 'South Korea birthrate rises for the first time in nine years', org: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2025/2/26/south-korea-birthrate-rises-for-the-first-time-in-nine-years', date: '2025-02' },
    { t: 'South Korea now “super-aged” society as 20% of population over 65, faces demographic challenges', org: 'South China Morning Post', url: 'https://www.scmp.com/news/asia/east-asia/article/3292160/south-korea-becomes-super-aged-society-20-population-now-65-or-older', date: '2024-12' },
    { t: 'Elderly population exceeded 20%', org: 'UPI', url: 'https://www.upi.com/Top_News/World-News/2026/08/03/elderly-population-exceeded-20/6731785279866/', date: '2026-08' },
    { t: 'Era of too many babies', org: 'The Korea Times (Andrei Lankov)', url: 'https://www.koreatimes.co.kr/opinion/columns/columnists/andrei-lankov/20170917/era-of-too-many-babies', date: '2017-09' },
    { t: 'Population policy in Korea (extended paper)', org: 'Nam-Hoon Cho, IUSSP', url: 'https://iussp.org/sites/default/files/event_call_for_papers/Extended_paper_Nam-Hoon_CHO.pdf', date: '' },
    { t: 'South Korea sets new record for world’s lowest fertility rate despite spending billions to stem population slide', org: 'South China Morning Post', url: 'https://m.scmp.com/news/asia/east-asia/article/3253465/south-korea-sets-new-record-worlds-lowest-fertility-rate-despite-spending-billions-stem-population', date: '2024-02' },
    { t: 'Korea’s population slightly up in 2025 on immigration: census', org: 'The Korea Times', url: 'https://www.koreatimes.co.kr/southkorea/20260728/koreas-population-slightly-up-in-2025-on-immigration-census', date: '2026-07' }
  ],
  checked: 'Checked 2026-12-14: 34 claims checked; 2025 census foreign/Korean changes corrected (66,000 and 54,000), 1960 fertility changed to about six, unsourced 0.78 (2022) removed, “lowest in the OECD” changed to world’s lowest, 380 trillion won marked as spent and planned budgets, census source added.'
};

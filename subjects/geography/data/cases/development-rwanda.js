// Case study: Rwanda, a low-income country rebuilding after 1994 (8.3.4, development in an MIC or LIC)
GEO.cases['development-rwanda'] = {
  facts: [
    { k: 'Income group', v: 'Low-income country (LIC) in the World Bank’s 2026–27 classification; GDP per capita about US$1,000 in 2024 (World Bank)', s: [23, 4] },
    { k: 'HDI', v: '0.578 for 2023, ranked 159th (UNDP Human Development Report 2025)', s: [0, 1] },
    { k: 'Life expectancy', v: 'About 68 years in 2023', s: [0, 3] },
    { k: 'Poverty', v: 'About half: 52% lived on less than US$2.15 a day (2017 prices) and 78% on less than US$3.65 (Sida poverty analysis, 2024)', s: [21] },
    { k: 'Growth', v: 'GDP grew 8.9% in 2024, up from 8.2% in 2023', s: [2, 19] },
    { k: 'Genocide', v: 'More than 800,000 people, overwhelmingly Tutsi, murdered in about 100 days from 7 April 1994 (UN)', s: [5, 6, 22] },
    { k: 'Tourism', v: 'About US$647 million earned in 2024, including about US$200 million from gorilla tourism', s: [14] },
    { k: 'Target', v: 'Vision 2050: upper-middle income by 2035 and high income by 2050', s: [7] }
  ],
  parts: [
    { h: 'The reasons for its current level of development', items: [
      { t: '<b>Genocide and civil war:</b> more than 800,000 people, overwhelmingly Tutsi but also moderate Hutu and others who opposed the genocide, were murdered in about 100 days from 7 April 1994 (UN). The killings and the civil war around them destroyed lives, skills, institutions and the economy, so Rwanda had to rebuild almost from nothing.', s: [5, 6, 22, 7] },
      { t: '<b>Low incomes:</b> GDP per capita was only about US$1,000 in 2024 (World Bank), and a 2024 Sida analysis put 52% of people below US$2.15 a day.', s: [4, 21] },
            { t: '<b>Human development is still low:</b> an HDI of 0.578 for 2023 placed Rwanda 159th in the world, with life expectancy of about 68 years.', s: [0, 1, 3] },
      { t: '<b>Recent progress:</b> since the genocide the economy has grown fast; GDP grew 8.9% in 2024, led by services and industry, with a rebound in farming.', s: [2, 19] }
    ] },
    { h: 'The strategies and techniques used to try to raise its level of economic development, quality of life and standard of living', items: [
      { t: '<b>Vision 2020 and Vision 2050:</b> Vision 2020 set out to rebuild Rwanda after the war and genocide. Its successor, Vision 2050, aims for upper-middle income by 2035 (GDP per capita over US$4,036) and high income by 2050 (over US$12,476).', s: [7] },
      { t: '<b>Evaluation of Vision 2050:</b> reaching these targets is widely discussed in Rwanda as needing double-digit growth (The New Times); Growth of 8.9% in 2024 was fast but below that.', s: [8, 19] },
      { t: '<b>Community health workers:</b> Rwanda trained about 45,000 community health workers to give basic care in every village, and since 2000 its community-based health insurance, Mutuelle de Santé, has helped poor families afford care.', s: [9, 10] },
      { t: '<b>Evaluation:</b> maternal deaths fell from 1,020 per 100,000 live births in 2000 to 290 in 2015, linked to more births with skilled attendants, more contraception and the work of community health workers. Cheap and local, it improves quality of life even where incomes are low.', s: [10, 9] },
      { t: '<b>Umuganda:</b> on the last Saturday of each month, everyone aged 18 to 65 must do about three hours of community work, such as building roads, planting trees and clearing drains. The Ministry of Local Government said it saved the country over Rwf106 billion between 2007 and 2016, but it is compulsory and backed by fines (Rwf5,000), so it is not truly voluntary.', s: [11, 12, 13, 20] },
      { t: '<b>Tourism:</b> tourism earned about US$647 million in 2024 (4.3% more than in 2023), including about US$200 million from gorilla tourism. Through revenue sharing, which sends 10% of park tourism revenue to nearby communities, 105 community projects worth more than Rwf3.2 billion were funded in 2024.', s: [14, 15] },
      { t: 'Rwandans and other East African citizens pay a promotional rate of US$200 for a gorilla trekking permit, extended to the end of 2026, which encourages tourism from within the region.', s: [18] },
      { t: '<b>ICT:</b> a US$200 million Digital Acceleration Project (US$100 million each from the World Bank and the Asian Infrastructure Investment Bank) aims to increase access to broadband and digital public services, because the World Bank found only modest progress in their uptake.', s: [16, 17] }
    ] }
  ],
  recall: [
    { q: 'What was Rwanda’s HDI for 2023, and its rank?', a: '0.578, 159th (UNDP, 2025 report).', s: [0, 1] },
    { q: 'What was Rwanda’s GDP per capita in 2024?', a: 'About US$1,000 (World Bank).', s: [4] },
    { q: 'How many people were murdered in the 1994 genocide against the Tutsi?', a: 'More than 800,000 (UN), in about 100 days.', s: [5, 6, 22] },
    { q: 'What does Vision 2050 aim for?', a: 'Upper-middle income by 2035 and high income by 2050.', s: [7] },
    { q: 'How many community health workers did Rwanda train?', a: 'About 45,000.', s: [9] },
    { q: 'What is Umuganda?', a: 'Compulsory community work on the last Saturday of each month, for people aged 18–65.', s: [11] },
    { q: 'How much did tourism earn in 2024?', a: 'About US$647 million (about US$200 million from gorillas).', s: [14] },
    { q: 'How far did maternal mortality fall between 2000 and 2015?', a: 'From 1,020 to 290 deaths per 100,000 live births.', s: [10] }
  ],
  exam: {
    q: 'For a named example of an LIC or MIC, explain the reasons for its current level of development and evaluate the strategies used to raise it. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer: several developed reasons with figures, and strategies that are explained and evaluated (what worked, what did not, for whom). Named country throughout.'],
      ['Level 2 (3–5 marks)', 'Developed points on reasons and strategies with some place detail, but evaluation is limited or one side is thin.'],
      ['Level 1 (1–2 marks)', 'Simple statements, such as “there was a war” or “they built hospitals”, with little or no place detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Rwanda is a low-income country. GDP per capita was only about US$1,000 in 2024, its HDI was 0.578 (159th), and about half of people (52%) lived on less than US$2.15 a day.<p>The main reason is its history: in 1994 more than 800,000 people were murdered in about 100 days, destroying lives, skills and the economy.</p><p>Vision 2020 aimed to rebuild the country, and Vision 2050 aims for upper-middle income by 2035 and high income by 2050. Growth has been fast, 8.9% in 2024, but reaching the targets is thought to need double-digit growth, so they may be too ambitious.</p><p>Some strategies have clearly raised quality of life. About 45,000 community health workers and the Mutuelle de Santé insurance scheme helped cut maternal deaths from 1,020 to 290 per 100,000 births between 2000 and 2015, a cheap approach that reaches poor rural families. Umuganda, monthly community work, saved the country over Rwf106 billion between 2007 and 2016, the government said, but it is compulsory, with fines.</p><p>Tourism earned about US$647 million in 2024, including about US$200 million from gorillas, and revenue sharing paid for 105 community projects near the parks, so some benefits reach local people. A US$200 million Digital Acceleration Project aims to widen broadband and online services, because the World Bank found their uptake was still low. Overall the strategies have raised living standards, but Rwanda remains poor and far from its 2050 goals.</p>'
  },
  sources: [
    { t: 'BTI 2026 Country Report: Rwanda', org: 'Bertelsmann Stiftung', url: 'https://bti-project.org/fileadmin/api/content/en/downloads/reports/country_report_2026_RWA.pdf', date: '2026' },
    { t: 'Human Development Report 2025, Statistical Annex: HDI table', org: 'UNDP', url: 'https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Statistical_Annex_HDI_Table.pdf', date: '2025-05' },
    { t: 'The World Bank in Rwanda: Overview', org: 'World Bank', url: 'https://www.worldbank.org/en/country/rwanda/overview', date: '2025' },
    { t: 'Macro Poverty Outlook: Rwanda', org: 'World Bank', url: 'https://thedocs.worldbank.org/en/doc/abe5cf51a0ac4ec940e2d297f8937a5f-0140012025/original/Rwanda.pdf', date: '2025' },
    { t: 'Rwanda: country data (GDP per capita, current US$)', org: 'World Bank Open Data', url: 'https://data.worldbank.org/country/رواندا', date: '2025' },
    { t: 'Outreach Programme on the 1994 Genocide against the Tutsi in Rwanda: historical background', org: 'United Nations', url: 'https://static.un.org/en/preventgenocide/rwanda/historical-background.shtml', date: '' },
    { t: 'World Bank Country and Lending Groups', org: 'World Bank (Data Help Desk)', url: 'https://datahelpdesk.worldbank.org/knowledgebase/articles/906519', date: '2026-07' },
    { t: 'Rwanda: Massacre of the Tutsi minority', org: 'United States Holocaust Memorial Museum', url: 'https://www.ushmm.org/en/genocide-prevention/countries/rwanda/massacre-of-the-tutsi-minority', date: '' },
    { t: 'Vision 2050 (abridged version)', org: 'Republic of Rwanda (Rwanda Development Board)', url: 'https://lmis.rdb.rw/media/resources/English-Vision_2050_Abridged_version_WEB_Final.pdf', date: '2020' },
    { t: 'What must change to unlock double-digit economic growth', org: 'The New Times (Rwanda)', url: 'https://www.newtimes.co.rw/article/32117/news/economy/what-must-change-to-unlock-double-digit-economic-growth', date: '' },
    { t: 'Rwanda’s Success in Improving Maternal Health', org: 'Population Reference Bureau', url: 'https://prb.org/rwandas-success-in-improving-maternal/', date: '' },
    { t: 'From local action to national results: how community health workers are helping to improve maternal health in Rwanda', org: 'Maternal Health Task Force, Harvard T.H. Chan School of Public Health', url: 'https://hsph.harvard.edu/maternal-health-task-force/news/from-local-action-to-national-results-how-community-health-workers-are-helping-to-improve-maternal-health-in-rwanda', date: '' },
    { t: 'Hundreds join end-of-year community work in Rwanda', org: 'Anadolu Agency', url: 'https://aa.com.tr/en/africa/hundreds-join-end-of-year-community-work-in-rwanda/1686813', date: '' },
    { t: 'In Rwanda, one good deed required by law deserves another', org: 'Global Sisters Report (National Catholic Reporter)', url: 'https://www.globalsistersreport.org/news/equality/rwanda-one-good-deed-required-law-deserves-another-46366', date: '' },
    { t: 'How Rwanda tidied up its streets (and the rest of the country, too)', org: 'NPR', url: 'https://www.npr.org/sections/goatsandsoda/2018/07/18/628364015/how-rwanda-tidied-up-its-streets-and-the-rest-of-the-country-too', date: '2018-07' },
    { t: 'Rwanda’s tourism generates $647m in 2024, eyes over $700m in 2025', org: 'The New Times (Rwanda)', url: 'https://www.newtimes.co.rw/article/25665/news/economy/rwandas-tourism-generates-647m-in-2024-eyes-over-700m-in-2025/amp', date: '2025' },
    { t: 'Rwanda’s Travel & Tourism Sector Broke all Records in 2024, reveals WTTC', org: 'World Travel & Tourism Council', url: 'https://wttc.org/news/rwandas-travel-tourism-sector-broke-all-records-in-2024', date: '2025' },
    { t: 'Project Information Document: Rwanda Digital Acceleration Project (P173373)', org: 'World Bank', url: 'https://documents1.worldbank.org/curated/en/502801626372978386/pdf/Project-Information-Document-Rwanda-Digital-Acceleration-Project-P173373.pdf', date: '2021' },
    { t: 'Rwanda: CRF Digital Acceleration Project (P000462)', org: 'Asian Infrastructure Investment Bank', url: 'https://www.aiib.org/en/projects/details/2021/_download/rwanda/AIIB-P000462-Rwanda-CRF-Digital-Acceleration-Project.pdf', date: '2021' },
    { t: 'Promotional rates for gorilla trekking extended', org: 'The New Times (Rwanda)', url: 'https://www.newtimes.co.rw/article/32426/news/tourism/promotional-rates-for-gorilla-trekking-extended', date: '2026-01' },
    { t: 'Rwanda’s economy registers robust growth in 2024 despite global challenges', org: 'World Bank (press release)', url: 'https://www.worldbank.org/en/news/press-release/2025/04/01/rwandas-afe-economy-registers-robust-growth-in-2024-despite-global-challenges', date: '2025-04' },
    { t: 'Rwandans brace first Umuganda of 2017', org: 'KT Press', url: 'https://www.ktpress.rw/2017/01/rwandans-brace-first-umuganda-of-2017/', date: '2017-01' },
    { t: 'MDPA Rwanda 2023 (multidimensional poverty analysis, final, May 2024)', org: 'Sida (Swedish International Development Cooperation Agency)', url: 'https://cdn.sida.se/app/uploads/2024/08/12150441/MDPA-Rwanda-2023_final-May2024.pdf', date: '2024-05' },
    { t: 'Outreach Programme on the 1994 Genocide against the Tutsi in Rwanda: Secretary-General’s message, 2019 commemoration', org: 'United Nations', url: 'https://static.un.org/en/preventgenocide/rwanda/commemorations-2019-sg-message.shtml', date: '2019-04' }
  ],
  checked: 'Checked 2026-12-14: 32 claims checked; unconfirmed 47.6% poverty replaced by 52% below US$2.15 (Sida, 2024), genocide toll changed from about one million to more than 800,000 (UN), unsupported landlocked/undersea-cable, mobile-coverage superlative, digital ID and RDB growth claims removed with their ITU and Africa Renewal sources, Umuganda Rwf106 billion re-sourced to KT Press, revenue-sharing 10% and ICT funding split added; GDP per capita, HDI, growth, Vision 2050 thresholds, maternal mortality, tourism and gorilla permit figures confirmed.'
};

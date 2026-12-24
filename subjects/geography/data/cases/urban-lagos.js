// Case study: Lagos, Nigeria (7.3.2, an urban area)
GEO.cases['urban-lagos'] = {
  facts: [
    { k: 'Place', v: 'Lagos, a coastal megacity in Nigeria, West Africa, and the country’s main port and business centre', s: [15, 0] },
    { k: 'Population', v: 'About 17.2 million in 2025 (UN estimate); estimates differ widely, and a 2026 World Bank report put it at about 12.8 million', s: [24, 26] },
    { k: 'Growing shortage', v: 'The housing deficit grew about 15%, from about 2.95 million homes in 2016 to 3.4 million in 2025 (State of Lagos Housing Market Report)', s: [23] },
    { k: 'Housing shortage', v: 'About 3.3 million homes (World Bank) to 3.4 million (2025 report); over 70% of residents rent', s: [1, 2] },
    { k: 'Informal housing', v: '50–75% of the population live in informal housing; over 140 slums identified (World Bank)', s: [2] },
    { k: 'Forced evictions', v: 'More than 30,000 people evicted from Otodo-Gbame waterfront, November 2016 – April 2017 (Amnesty International)', s: [3] },
    { k: 'Bus Rapid Transit', v: 'Africa’s first BRT, opened 17 March 2008; 9.7 million passengers in its first 100 days', s: [7, 8] },
    { k: 'Blue Line rail', v: 'Commercial service from 4 September 2023; about 3.5 million passengers in 2025, about 15,000 a day', s: [5, 6] },
    { k: 'Flood risk', v: 'Over 1.4 million people at direct risk from flooding (Lagos climate adaptation plan analysis)', s: [12] }
  ],
  parts: [
    { h: 'Causes of urban growth', items: [
      { t: '<b>Rural–urban migration:</b> the Lagos State government names rapid urbanisation as the main driver of demand for housing and infrastructure; as people keep arriving, the housing deficit grew from about 2.95 million homes in 2016 to 3.4 million in 2025.', s: [0, 23] },
      { t: '<b>Pull – jobs and business:</b> Lagos is the centre of Nigeria’s private sector. Most migrants come from within Nigeria, looking for better jobs and a better standard of living.', s: [15, 16] },
      { t: '<b>Pull – the ports:</b> Nigeria’s main working ports are in Lagos, so firms locate there. In early 2025 about 86% of Nigeria’s exports by value passed through Apapa Port.', s: [15, 25] },
      { t: '<b>Growth without enough formal jobs:</b> researchers describe Lagos as a case of urbanisation without structural transformation: the city has grown faster than its factories and formal jobs, so many newcomers work in the informal sector.', s: [16, 17] }
    ] },
    { h: 'Challenges and opportunities brought about by urban growth', items: [
      { t: '<b>Opportunity – jobs and income:</b> Lagos offers far more paid work and chances to start a business than rural Nigeria, which is why people keep arriving.', s: [15, 16] },
      { t: '<b>Opportunity – informal economy:</b> many residents earn a living in the informal sector, for example in trading and in minibus (danfo) transport, which gives newcomers a way in even without formal jobs.', s: [17, 9] },
      { t: '<b>Challenge – housing:</b> the housing shortage is about 3.3–3.4 million homes. The World Bank found 87% of the need is among low- and very-low-income households, and 50–75% of people live in informal housing in over 140 slums.', s: [1, 2] },
      { t: '<b>Challenge – services:</b> the World Bank said urban public goods and services are not being delivered well enough to meet the needs of Lagos’s fast-growing population.', s: [2] },
      { t: '<b>Challenge – flooding:</b> over 1.4 million people face direct risk from flooding, and informal settlements have grown on flood-prone land.', s: [12, 13] },
      { t: '<b>Challenge – waste:</b> refuse dumped in drains blocks them and makes floods worse, and rubbish has piled up in the city when collection falls behind.', s: [18, 19] },
      { t: '<b>Challenge – evictions:</b> slum clearance has left poor residents homeless. Amnesty International said more than 30,000 people were forcibly evicted from Otodo-Gbame between November 2016 and April 2017, despite a court order. In December 2025 – February 2026 thousands more were displaced from Makoko.', s: [3, 4] }
    ] },
    { h: 'The strategies and techniques used to manage urban growth; including sustainable', items: [
      { t: '<b>Bus Rapid Transit (sustainable):</b> Africa’s first BRT opened on 17 March 2008 with buses in their own lanes, and carried 9.7 million passengers in its first 100 days. It is sustainable because one bus replaces many cars and minibuses, cutting congestion and air pollution. With wider transport reforms, travel times fell by up to one-third, but it is a “BRT-Lite” system covering only some routes.', s: [7, 8, 9, 20] },
      { t: '<b>Blue Line rail (sustainable):</b> an electric metro line began commercial service on 4 September 2023 and carried about 3.5 million passengers in 2025. It is low-carbon and avoids road traffic, but at about 15,000 passengers a day it serves only a small part of the city so far.', s: [5, 6, 21] },
      { t: '<b>Slum clearance:</b> the state government has demolished waterfront settlements such as Otodo-Gbame (2016–17) and parts of Makoko (2025–26). It clears land, but Amnesty says the evictions were forced and left people homeless, which moves the problem rather than solving it.', s: [3, 4] },
      { t: '<b>Eko Atlantic:</b> a new city on land reclaimed from the sea, planned for 250,000 residents and protected by a sea wall. It adds land, but critics call it a new island for the rich, and say its wall could make things worse for neighbouring areas that it does not protect.', s: [10, 11, 22] },
      { t: '<b>Climate planning (sustainable):</b> Lagos has a Climate Action Plan for 2020–2025 aiming for net zero by 2050, and a Climate Adaptation and Resilience Plan (2024) to reduce flood risk. Green infrastructure such as protecting wetlands is sustainable because it absorbs floodwater naturally; how well it is carried out remains to be seen.', s: [12, 13, 14] },
      { t: '<b>Waste:</b> in 2025 the state government said it would close major landfills such as Olusosun and open new sites, to make the city cleaner and reduce flooding; while the change was under way, uncollected rubbish piled up, which the state blamed on the closing of Olusosun.', s: [18, 19] },
      { t: '<b>Evaluation:</b> transport projects have helped commuters and are the most sustainable strategies, but they reach only part of the city. Housing has not kept up: the shortage grew from about 2.95 million (2016) to 3.4 million homes (2025), and the poorest have gained least, often losing their homes to evictions.', s: [23, 3, 6, 9] }
    ] }
  ],
  recall: [
    { q: 'About how many people lived in Lagos in 2025, by the UN estimate?', a: 'About 17.2 million (other estimates differ widely).', s: [24] },
    { q: 'How did Lagos’s housing deficit change from 2016 to 2025?', a: 'It grew about 15%, from about 2.95 million to 3.4 million homes.', s: [23] },
    { q: 'How large is Lagos’s housing shortage?', a: 'About 3.3–3.4 million homes.', s: [1, 2] },
    { q: 'What share of Lagos’s population live in informal housing, according to the World Bank?', a: '50–75% (over 140 slums).', s: [2] },
    { q: 'When did Africa’s first Bus Rapid Transit open in Lagos?', a: '17 March 2008.', s: [8] },
    { q: 'When did the Lagos Blue Line rail start commercial service?', a: '4 September 2023.', s: [5] },
    { q: 'How many people were evicted from Otodo-Gbame in 2016–17?', a: 'More than 30,000 (Amnesty International).', s: [3] },
    { q: 'For how many residents is Eko Atlantic planned?', a: '250,000.', s: [10] }
  ],
  exam: {
    q: 'For a named example of an urban area, describe the challenges caused by its rapid growth and evaluate the strategies used to manage it. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer: several developed challenges with figures; strategies explained and evaluated (what worked, what did not, for whom), including a sustainable one.'],
      ['Level 2 (3–5 marks)', 'Developed points on challenges and strategies with some place detail, but evaluation is limited or one-sided.'],
      ['Level 1 (1–2 marks)', 'Simple statements, such as “there are slums” or “they built a railway”, with little or no place detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Lagos in Nigeria is growing fast: the UN estimated about 17.2 million people in 2025, and it keeps growing as rural–urban migrants arrive looking for work.<p>Growth has brought serious challenges. The housing shortage is about 3.4 million homes, and the World Bank estimates that 50–75% of people live in informal housing in over 140 slums. Many of these settlements are on flood-prone land, and over 1.4 million people face direct flood risk. Refuse blocks drains and roads, and the World Bank says services do not meet the needs of the growing population.</p><p>The most sustainable strategy has been public transport. Africa’s first Bus Rapid Transit opened in 2008 and carried 9.7 million passengers in its first 100 days; with other reforms it cut travel times by up to a third and reduces car use and pollution. The electric Blue Line rail opened in 2023 and carried 3.5 million passengers in 2025, though at about 15,000 a day it reaches only part of the city. Other strategies have been less successful for the poor. Slum clearance at Otodo-Gbame forcibly evicted more than 30,000 people in 2016–17, moving the problem rather than solving it. Eko Atlantic adds land for 250,000 residents, but critics call it an island for the rich and say its sea wall may make things worse for neighbouring areas.</p><p>Overall, transport has improved, but housing and services have not kept up with growth, and the poorest have benefited least.</p>'
  },
  sources: [
    { t: 'Lagos government highlights soaring urbanisation and urgent housing needs', org: 'Africa Housing News (Lagos State Ministry of Housing)', url: 'https://www.africahousingnews.com/lagos-government-highlights-soaring-urbanisation-and-urgent-housing-needs', date: '' },
    { t: 'Lagos housing deficit hits 3.4m, over 70% residents remain renters', org: 'The Guardian (Nigeria)', url: 'https://guardian.ng/property/lagos-housing-deficit-hits-3-4m-over-70-residents-remain-renters/', date: '2025' },
    { t: 'Lagos urban diagnostic (P175031)', org: 'World Bank', url: 'https://documents1.worldbank.org/curated/en/099062123034023646/txt/P1750310c8d0390000afa70e5c583aa3b87.txt', date: '2023-06' },
    { t: 'Nigeria: Deadly mass forced evictions make life misery for waterfront communities', org: 'Amnesty International', url: 'https://www.amnesty.org/en/latest/press-release/2017/11/nigeria-deadly-mass-forced-evictions-make-life-misery-for-waterfront-communities/', date: '2017-11' },
    { t: '‘Colonial-era classism’: Residents decry demolitions in Nigeria’s Makoko', org: 'Al Jazeera', url: 'https://www.aljazeera.com/features/2026/2/12/colonial-era-classism-residents-decry-demolitions-in-nigerias-makoko', date: '2026-02' },
    { t: 'Blue Line moved 583,000 passengers between September 4, 2023 and January 4, 2024 – LAMATA', org: 'Nairametrics', url: 'https://nairametrics.com/2024/01/18/blue-line-moved-583000-passengers-between-september-4-2023-and-january-4-2024-lamata', date: '2024-01' },
    { t: 'Nigeria: Lagos Blue Line Records 3.5 Million Passengers in One Year As Daily Ridership Hits 15,000', org: 'allAfrica', url: 'https://allafrica.com/stories/202605130058.html', date: '2026-05' },
    { t: 'Africa’s first bus rapid transit scheme: the Lagos BRT-Lite system', org: 'World Bank', url: 'https://documents.worldbank.org/en/publication/documents-reports/documentdetail/874551467990345646/africas-first-bus-rapid-transit-scheme-the-lagos-brt-lite-system', date: '2009' },
    { t: 'Africa’s first BRT scheme: the Lagos BRT-Lite system (Discussion Paper 9)', org: 'Africa Transport Policy Program (SSATP), World Bank', url: 'https://ssatp.org/sites/default/files/publication/DP09-Lagos-BRT.pdf', date: '2009' },
    { t: 'The BRT and the danfo: a case study of Lagos’ transport reforms from 1999–2019', org: 'Blavatnik School of Government, University of Oxford / International Growth Centre', url: 'https://www.bsg.ox.ac.uk/research/publications/brt-and-danfo-case-study-lagos-transport-reforms-1999-2019', date: '2019' },
    { t: 'A new coastal city built on reclaimed land from the sea (Eko Atlantic)', org: 'Royal HaskoningDHV', url: 'https://www.haskoning.com/en/projects/a-new-coastal-city-built-on-reclaimed-land-from-the-sea', date: '' },
    { t: 'A 5-mile island built to save Lagos’s economy has a worrying design flaw', org: 'Quartz', url: 'https://qz.com/923142/the-flaw-in-the-construction-of-eko-atlantic-island-in-lagos/', date: '2017' },
    { t: 'Lagos State Climate Adaptation and Resilience Plan (LCARP)', org: 'FSD Africa', url: 'https://fsdafrica.org/publication/lagos-state-climate-adaptation-and-resilience-plan-lcarp/', date: '2025-01' },
    { t: 'Green infrastructure is needed to tackle flooding in Lagos', org: 'Africa at LSE, London School of Economics', url: 'https://blogs.lse.ac.uk/africaatlse/2024/06/06/green-infrastructure-is-needed-to-tackle-flooding-in-lagos/', date: '2024-06' },
    { t: 'Lagos Climate Action Plan', org: 'Lagos State Government (hosted by LAMATA)', url: 'https://www.lamata-ng.com/wp-content/uploads/2025/04/Lagos-Climate-Action-Plan.pdf', date: '' },
    { t: 'How Lagos became the beating heart of Nigeria’s private sector', org: 'BusinessDay (Nigeria)', url: 'https://businessday.ng/pro/article/how-lagos-became-the-beating-heart-of-nigerias-private-sector/', date: '' },
    { t: 'Urbanization without structural transformation: Lagos, Nigeria (WIDER Working Paper 2024/69)', org: 'UNU-WIDER', url: 'https://wider.unu.edu/sites/default/files/Publications/Working-paper/PDF/wp2024-69-urbanization-without-structural-transformation-Lagos-Nigeria.pdf', date: '2024' },
    { t: 'Lagos’ informal sector', org: 'BudgIT / Heinrich Böll Stiftung Nigeria', url: 'https://ng.boell.org/sites/default/files/uploads/2017/02/budgit_final_report_30.1.17.pdf', date: '2017-01' },
    { t: 'Nigeria: Lagos Govt to Decommission Major Landfills in Push for Cleaner, Flood-Free City', org: 'allAfrica', url: 'https://allafrica.com/stories/202510230439.html', date: '2025-10' },
    { t: 'Lagos explains waste accumulation, cites Olusosun landfill decommissioning, outlines enforcement and evacuation measures', org: 'Arise News', url: 'https://www.arise.tv/lagos-explains-waste-accumulation-cites-olusosun-landfill-decommissioning-outlines-enforcement-and-evacuation-measures', date: '' },
    { t: 'Lagos’ Bus Rapid Transit System: Decongesting and Depolluting Mega-Cities', org: 'World Bank Blogs', url: 'https://blogs.worldbank.org/en/transport/lagos-bus-rapid-transit-system-decongesting-and-depolluting-mega-cities-0', date: '' },
    { t: 'Lagos to increase trips to 76 daily on electrified Blue Line', org: 'Nairametrics', url: 'https://nairametrics.com/2023/12/02/lagos-to-increase-trips-to-76-daily-on-electrified-blue-line/', date: '2023-12' },
    { t: 'New islands for the rich', org: 'D+C Development and Cooperation', url: 'https://www.dandc.eu/en/article/though-sea-level-set-rise-lagos-growing-out-atlantic-ocean', date: '' },
    { t: 'Lagos Housing Deficit Increases 15%, Real Estate Prices Rise 12%, Says New Report', org: 'ThisDay (Nigeria)', url: 'https://www.thisdaylive.com/2025/07/09/lagos-housing-deficit-increases-15-real-estate-prices-rise-12-says-new-report', date: '2025-07' },
    { t: 'Top 10 largest cities in Africa by population 2025', org: 'Nairametrics (UN World Urbanization Prospects figures)', url: 'https://nairametrics.com/2025/05/14/top-10-largest-cities-in-africa-by-population-2025/', date: '2025-05' },
    { t: 'Apapa Port accounted for 71.6% of Nigeria’s total trade value in Q1 2025 and 86.12% of total exports', org: 'Intelpoint', url: 'https://intelpoint.co/insights/port-activity-in-nigeria', date: '2025' },
    { t: 'World Bank projects Luanda could overtake Lagos as sub-Saharan Africa’s most populous city by 2050', org: 'Nairametrics', url: 'https://nairametrics.com/2026/10/30/world-bank-projects-luanda-could-overtake-lagos-as-sub-saharan-africas-most-populous-city-by-2050/', date: '2026-10' }
  ],
  checked: 'Checked 2026-12-13: 14 claims checked; population changed from the state’s unconfirmed 20–23m to the UN’s about 17.2m (2025) with the World Bank’s 12.8m, Apapa export share corrected from 92% (2024) to about 86% (Q1 2025), unsupported GDP share removed, waste wording tied to the Olusosun landfill closure (Sun source replaced); Otodo-Gbame 30,000, Makoko, 1.4m flood risk, LCARP 2024, Climate Action Plan 2020–25 and net zero 2050, Eko Atlantic 250,000 confirmed.'
};

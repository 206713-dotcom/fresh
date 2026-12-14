// Case study: tourism in Thailand (9.3.5), 2000 to today.
GEO.cases['tourism-thailand'] = {
  facts: [
    { k: 'Foreign visitors', v: '35.5 million international tourists in 2024, up 26.3% on 2023', s: [0] },
    { k: 'Record year', v: '39.9 million international visitors in 2019, before COVID-19', s: [0] },
    { k: 'Share of GDP', v: 'Tourism directly made up 5.5% of GDP in 2024 (OECD)', s: [0] },
    { k: 'Jobs', v: 'About 12% of all employment in 2024 (OECD)', s: [0] },
    { k: 'Exports', v: 'Travel was 58.8% of service exports in 2024', s: [0] },
    { k: 'Visa-free entry', v: 'From 15 July 2024, visitors from 93 countries and territories (up from 57) could stay up to 60 days without a visa', s: [1, 2] },
    { k: 'Maya Bay', v: 'Closed from June 2018 to January 2022 to let its coral and beach recover', s: [3, 4] },
    { k: 'Marine park closures', v: 'Similan and Surin Islands closed every year for about five months, e.g. 16 May to 14 October 2025', s: [8, 13, 14, 15] }
  ],
  parts: [
    {
      h: 'Reasons for the growth of tourism',
      items: [
        { t: '<b>Physical attractions:</b> warm seas, beaches, islands and coral reefs, many protected in marine national parks such as the Similan and Surin Islands.', s: [13, 14, 15] },
        { t: '<b>Fame from film and media:</b> Maya Bay on Phi Phi Leh became world famous through the film <i>The Beach</i>, starring Leonardo DiCaprio.', s: [4, 6, 7] },
        { t: '<b>Easy entry:</b> on 15 July 2024 the government widened visa-free entry from 57 to 93 countries and territories, with stays of up to 60 days, to revive tourism after the pandemic and encourage longer stays.', s: [1, 2] },
        { t: '<b>Government planning and promotion:</b> the Ministry of Tourism and Sports leads policy, with a national tourism budget of THB 12.0 billion in 2024, guided by the 3rd National Tourism Development Plan (2023–2027).', s: [0] },
        { t: '<b>Recovery after COVID-19:</b> arrivals rose 26.3% to 35.5 million in 2024, but stayed below the 2019 record of 39.9 million.', s: [0] }
      ]
    },
    {
      h: 'The benefits and problems caused by tourism',
      items: [
        { t: '<b>Economic benefit:</b> the OECD puts tourism’s direct share of GDP at 5.5% in 2024, and travel brought in 58.8% of service exports, a large source of foreign currency.', s: [0] },
        { t: '<b>Jobs:</b> tourism directly provided about 12% of all employment in 2024, in hotels, restaurants, boat trips, guiding and transport.', s: [0] },
        { t: '<b>Coral damage at Maya Bay:</b> The Guardian reported in 2018 that more than 80% of the coral around the bay had been destroyed by pollution from litter, boats and sunscreen; boat anchors and propellers also damaged the sea floor.', s: [22, 6] },
        { t: '<b>Water shortage on Phi Phi:</b> in 2018 Kasetsart University researchers found a severe shortage of clean fresh water. Many businesses pumped groundwater from shallow wells instead of paying for piped water, and the researchers warned that lowering the water table could let seawater in and make the water undrinkable.', s: [10, 12] },
        { t: '<b>Wastewater:</b> officials reported that about 83% of wastewater on Phi Phi Don flowed into the sea untreated, polluting the water that attracts visitors.', s: [9] },
        { t: '<b>Pressure on Phuket:</b> in January 2026 the Phuket Tourist Association said the number of visitors is growing faster than the island’s roads and water supply can cope with, and it has pressed the government for transport and water projects.', s: [11] },
        { t: '<b>Coral bleaching from chemicals:</b> the national parks department says some sunscreen chemicals damage coral, kill coral larvae and cause bleaching.', s: [16, 17] }
      ]
    },
    {
      h: 'The strategies and techniques used to sustainably manage tourism in the named country or area',
      items: [
        { t: '<b>Closing Maya Bay (2018–2022):</b> the bay was shut from June 2018 to January 2022 and more than 30,000 coral fragments were planted. It is sustainable because the reef is allowed to recover so it can still support tourism in future. Blacktip reef sharks returned, but experts say the ecosystem may take decades to recover fully.', s: [3, 6, 7] },
        { t: '<b>Visitor caps and rules at Maya Bay:</b> since 2022 swimming is banned, and numbers on the beach are limited at any one time (reports differ: 300 or 375 visitors), with only eight speedboats allowed to dock at once.', s: [4, 5, 7] },
        { t: '<b>Seasonal closure of marine parks:</b> the Similan and Surin Islands close for about five months every year (16 May to 14 October in 2025) so coral and sea life can recover from tourism. No tourism is allowed there in those months, but the reefs stay attractive for the rest of the year.', s: [8, 13, 14, 15] },
        { t: '<b>Sunscreen ban:</b> since August 2021, sunscreens containing oxybenzone, octinoxate, 4-methylbenzylidene camphor or butylparaben are banned in marine national parks, with fines of up to 100,000 baht. Officials did not say at first how they would enforce it, and it does not apply outside the parks; the parks department announced it again in October 2025.', s: [16, 17] },
        { t: '<b>A tourism fee:</b> a fee of 300 baht for foreign air arrivals was planned to pay for tourist insurance and infrastructure, but it was delayed several times as arrivals fell. In 2026 a 450-baht fee for all foreign visitors was proposed and put to a public hearing; the ministry said collection could begin around June or July 2027 at the earliest. This shows the conflict between protecting places and keeping tourists coming.', s: [18, 19, 20, 21, 23] },
        { t: '<b>Spreading the benefits:</b> the government’s “Equitable Tourism” approach and the 20-year Tourism Master Plan aim to spread tourism’s benefits more evenly across the country and to use tourism to reduce inequality.', s: [0] }
      ]
    }
  ],
  recall: [
    { q: 'How many international tourists visited Thailand in 2024?', a: '35.5 million (the record was 39.9 million in 2019).', s: [0] },
    { q: 'What share of all jobs did tourism directly provide in 2024?', a: 'About 12%.', s: [0] },
    { q: 'When was Maya Bay closed, and when did it reopen?', a: 'June 2018 to January 2022.', s: [3, 4] },
    { q: 'How much of the coral around Maya Bay had been destroyed by 2018, according to The Guardian?', a: 'More than 80%.', s: [22] },
    { q: 'How many coral fragments were planted at Maya Bay during the closure?', a: 'More than 30,000.', s: [6] },
    { q: 'From July 2024, citizens of how many countries and territories could enter Thailand without a visa, and for how long?', a: '93; up to 60 days.', s: [1, 2] },
    { q: 'What fine can a visitor get for using banned sunscreen in a Thai marine park?', a: 'Up to 100,000 baht.', s: [16, 17] },
    { q: 'What share of Phi Phi Don’s wastewater was reported to flow into the sea untreated?', a: 'About 83%.', s: [9] }
  ],
  exam: {
    q: 'For a named country or area you have studied, describe the benefits and problems caused by tourism and evaluate the strategies used to manage tourism sustainably. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive description of benefits and problems, with place-specific detail (named sites, dates, figures), and a clear evaluation of how well the strategies work and for whom.'],
      ['Level 2 (4–5 marks)', 'Developed points on benefits, problems and strategies, with some reference to the named country. Evaluation is limited or one-sided.'],
      ['Level 1 (1–3 marks)', 'Simple statements such as “tourism creates jobs” or “tourists damage coral”. Little or no place-specific detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Thailand received 35.5 million international tourists in 2024. The benefits are mainly economic: the OECD says tourism directly made up 5.5% of GDP and about 12% of all jobs, and travel earned 58.8% of service exports. However, tourism causes problems. At Maya Bay, made famous by the film The Beach, The Guardian reported that more than 80% of the coral had been destroyed by litter, boats and sunscreen. On nearby Phi Phi Don, researchers found a severe shortage of fresh water and warned that over-pumped wells could let seawater in, and officials said about 83% of wastewater went into the sea untreated. In Phuket, visitor growth is outpacing roads and water supply. To manage tourism sustainably, Maya Bay was closed from 2018 to 2022 and more than 30,000 coral fragments were planted. Blacktip reef sharks returned, so the closure worked for the environment, and it now reopens with a ban on swimming and a limit on visitors at one time, so the reef can keep supporting tourism. However, experts say full recovery may take decades. The Similan and Surin Islands close for about five months each year, which protects reefs but stops tourism there for those months. Since 2021 coral-damaging sunscreens have been banned in marine parks with fines of up to 100,000 baht, but officials did not at first say how it would be enforced. A tourist fee to pay for infrastructure has been delayed repeatedly because arrivals fell, showing the conflict between protecting places and keeping tourists coming. Overall, the strategies protect the most fragile sites, but busy places such as Phuket still face strain.'
  },
  sources: [
    { t: 'OECD Tourism Trends and Policies 2026: Thailand', org: 'OECD', url: 'https://www.oecd.org/en/publications/oecd-tourism-trends-and-policies-2026_3fd3cd75-en/full-report/thailand_1937c391.html', date: '2026-06' },
    { t: 'Visa Exemption and Visa on Arrival, July 2024', org: 'Ministry of Foreign Affairs of Thailand', url: 'https://image.mfa.go.th/mfa/0/YLjhuT4Hho/Consular_Service/Visa_Exemption_and_VOA_July_2024.pdf', date: '2024-07' },
    { t: 'Visitors from 93 countries will now be able to enjoy visa-free entry to Thailand', org: 'Tourism Authority of Thailand', url: 'https://tourismthailand.org/Articles/visa-free-entry-to-thailand-en', date: '2024' },
    { t: 'Rejuvenated Maya Bay open for business', org: 'The Thaiger', url: 'https://thethaiger.com/news/phuket/rejuvenated-maya-bay-open-for-busniness', date: '2022-01' },
    { t: 'Thailand: Leo’s beach paradise has reopened after 4 years but tourists can’t swim', org: 'Euronews', url: 'https://www.euronews.com/2022/01/06/thailand-leo-s-beach-paradise-has-reopened-after-4-years-but-tourists-can-t-swim', date: '2022-01' },
    { t: 'Maya Bay is welcoming back tourists but there’s a catch', org: 'Time Out Bangkok', url: 'https://www.timeout.com/bangkok/news/maya-bay-is-welcoming-back-tourists-but-theres-a-catch-010522', date: '2022-01' },
    { t: 'Tourism killed Thailand’s most famous bay. Here’s how it was brought back to life', org: 'CTV News', url: 'https://www.ctvnews.ca/climate-and-environment/article/tourism-killed-thailands-most-famous-bay-heres-how-it-was-brought-back-to-life/', date: '' },
    { t: 'World-famous beach reopens but bans swimming', org: 'Yahoo News UK', url: 'https://uk.news.yahoo.com/world-famous-beach-reopens-bans-105509100.html', date: '2022-01' },
    { t: 'Similan Islands close for 5 months to allow ecosystem recovery', org: 'The Nation (Thailand)', url: 'https://www.nationthailand.com/news/tourism/40050202', date: '2025-05' },
    { t: 'Phi Phi Island releases 83% wastewater untreated', org: 'The Thaiger', url: 'https://thethaiger.com/news/phuket/Phi-Phi-Island-releases-83-wastewater-untreated', date: '' },
    { t: 'Thailand’s Phi Phi Islands are running out of drinking water because of too many tourists', org: 'Time', url: 'https://time.com/5470057/thailand-phi-phi-islands-drinking-water-crisis', date: '2018-12' },
    { t: 'Phuket tourism surge outpaces island’s infrastructure', org: 'The Nation (Thailand)', url: 'https://www.nationthailand.com/news/general/40060674', date: '2026-01' },
    { t: 'Thailand’s Phi Phi Islands face drinking water crisis, and too many tourists are to blame', org: 'South China Morning Post', url: 'https://www.scmp.com/magazines/post-magazine/travel/article/2177360/thailands-phi-phi-islands-face-drinking-water-crisis', date: '2018-11' },
    { t: 'Similan, Surin, Lanta parks to close for regeneration', org: 'Bangkok Post', url: 'https://www.bangkokpost.com/travel/2310350/similan-surin-lanta-parks-to-close-for-regeneration', date: '2022-05' },
    { t: 'Similan Islands and Surin Islands to be temporarily closed from 16 May to 14 Oct 2025', org: 'Government Public Relations Department of Thailand', url: 'https://thailand.prd.go.th/en/content/category/detail/id/2078/iid/389350', date: '2025-05' },
    { t: 'Thailand closes Similan Islands for 5 months to restore nature', org: 'Khaosod English', url: 'https://www.khaosodenglish.com/tourism/2025/05/15/thailand-closes-similan-islands-for-5-months-to-restore-nature/', date: '2025-05' },
    { t: 'Govt bans coral-damaging sunscreens', org: 'Bangkok Post', url: 'https://bangkokpost.com/thailand/general/2159991/govt-bans-coral-damaging-sunscreens', date: '2021-08' },
    { t: 'Thailand bans coral-damaging sunscreens in marine parks', org: 'AFP (via Yahoo News)', url: 'https://news.yahoo.com/thailand-bans-coral-damaging-sunscreens-063650139.html', date: '2021-08' },
    { t: 'Thailand delays tourist entry fee until 2026 as arrivals dip and economy falters', org: 'Euronews', url: 'https://www.euronews.com/2025/07/15/thailand-delays-tourist-entry-fee-until-2026-as-arrivals-dip-and-economy-falters', date: '2025-07' },
    { t: 'Thailand to Launch $9 Tourist Entry Fee Under New Government', org: 'The Nation (Thailand)', url: 'https://www.nationthailand.com/news/policy/40064316', date: '2026-03' },
    { t: 'Thailand plans $13 tourist entry fee starting 2027', org: 'VnExpress International', url: 'https://e.vnexpress.net/news/travel/thailand-plans-13-tourist-entry-fee-starting-2027-5110869.html', date: '2026-08' },
    { t: 'Thailand Mulls $14 Entry Fee for Foreigners for Infrastructure', org: 'Bloomberg Government', url: 'https://news.bgov.com/daily-tax-report-international/thailand-mulls-14-entry-fee-for-foreigners-for-infrastructure', date: '2026-08' },
    { t: 'Thailand is closing its iconic bay from ‘The Beach’ indefinitely to repair destruction by tourists', org: 'World Economic Forum', url: 'https://weforum.org/agenda/2018/10/thailand-is-closing-its-iconic-bay-from-the-beach-after-a-temporary-pause-in-visitors-wasnt-enough-to-repair-destruction-by-tourists', date: '2018-10' },
    { t: 'Flying to Thailand? A $13 tourist entry fee could be coming in 2027', org: 'Khaosod English', url: 'https://www.khaosodenglish.com/featured/2026/11/11/flying-to-thailand-a-13-tourist-entry-fee-could-be-coming-in-2027/', date: '2026-11' }
  ],
  checked: 'Checked 2026-12-14: 34 claims checked; Maya Bay coral loss corrected from up to 50% to more than 80% (The Guardian, via WEF), Phi Phi seawater intrusion made a warned risk, entry fee updated to the 450-baht proposal (mid-2027 at the earliest), unsourced Phuket link removed, two sources with unverified titles replaced.'
};

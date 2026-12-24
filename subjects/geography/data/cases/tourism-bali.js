// Case study: tourism in Bali, Indonesia (9.3.5, tourism in a country or area).
GEO.cases['tourism-bali'] = {
  facts: [
    { k: 'Place', v: 'Bali, an island province of Indonesia (an MIC)', s: [0] },
    { k: 'Foreign visitors', v: 'About 6.3 million in 2024, a record, up 19.5% on 2023', s: [0, 1, 2] },
    { k: 'Before the pandemic', v: 'About 6.2 million foreign visitors a year', s: [5, 2] },
    { k: 'Tourism in the economy', v: 'Estimates range from more than half (2020) to 60–80% (2023) of Bali’s economy', s: [29, 30] },
    { k: 'Pandemic shock', v: 'Bali’s economy shrank by 9.31% in 2020, Statistics Indonesia (BPS) reported', s: [7] },
    { k: 'Tourist levy', v: 'Rp150,000 per foreign visitor from 14 February 2024; in 2025 about 2.4 million of 7.0 million foreign visitors (about 34%) paid it, raising Rp369 billion', s: [10, 11] },
    { k: 'Water', v: 'About 65% of the island’s water is used by tourism, the environmental group IDEP estimated (2019)', s: [13] },
    { k: 'Subak', v: 'Bali’s traditional rice-field irrigation system, a UNESCO World Heritage cultural landscape since 2012, now short of water', s: [14, 32] },
    { k: 'Floods of September 2025', v: '18 people died, 12 of them in Denpasar (BNPB, when the search ended on 16 September)', s: [31] }
  ],
  parts: [
    { h: 'Reasons for the growth of tourism', items: [
      { t: '<b>Record numbers.</b> About 6.3 million foreign tourists visited in 2024, up 19.5% on 2023 and above the 6.2 million a year who came before the pandemic; about 7.0 million came in 2025.', s: [0, 1, 5, 11] },
      { t: '<b>Easy to reach by air.</b> Bali’s Ngurah Rai international airport recorded a jump in passengers in the third quarter of 2024.', s: [4] },
      { t: '<b>Close to big markets.</b> Australia sends the most foreign visitors, followed by India and China.', s: [1, 2, 3] },
      { t: '<b>Culture and landscape.</b> Bali’s culture, traditional villages such as Penglipuran and the rice terraces of the subak system attract visitors.', s: [14, 25, 26] },
      { t: '<b>A world stage.</b> Bali hosted the G20 summit in November 2022, which put the island in the news as its tourism recovered after the pandemic.', s: [5, 6] }
    ] },
    { h: 'The benefits and problems caused by tourism', items: [
      { t: '<b>Benefit: income and jobs (economic).</b> Tourism is Bali’s main industry: estimates of its share of the economy range from more than half to 60–80%.', s: [29, 30] },
      { t: '<b>Problem: depending on one industry (economic).</b> When foreign visitors almost stopped in 2020, Bali’s economy shrank by 9.31%, one of the worst falls in Indonesia, and more than 92,000 people working in tourism lost their jobs.', s: [7, 8, 9, 5, 6] },
      { t: '<b>Problem: water (environmental).</b> The group IDEP estimated in 2019 that 65% of the island’s water was used by tourism, and groundwater is being used up. Shortages now affect the subak rice fields, and some fields have been turned into tourist developments.', s: [13, 14, 15] },
      { t: '<b>Problem: building on farmland and floods (environmental and social).</b> In September 2025 floods hit Denpasar and much of Bali, and 18 people died, 12 of them in Denpasar. Environmental damage and the conversion of farmland worsened the floods, and many Balinese blamed tourism development.', s: [16, 27, 28, 18, 31] },
      { t: '<b>Problem: waste (environmental).</b> In 2025 the governor said nearly all of Bali’s landfill sites were full, mostly with single-use plastic, especially water bottles.', s: [20] },
      { t: '<b>Problem: badly behaved visitors (social).</b> Foreigners are deported, often for overstaying visas or working illegally: 378 had been deported from Bali by September 2024.', s: [23, 24] },
      { t: '<b>Benefit: keeping traditions alive (social).</b> Penglipuran, a traditional village, was named one of UN Tourism’s Best Tourism Villages in 2023, a scheme for villages that use tourism to empower local people and preserve their heritage.', s: [25, 26] }
    ] },
    { h: 'The strategies and techniques used to sustainably manage tourism in the named country or area', items: [
      { t: '<b>A tourist levy.</b> Since 14 February 2024 foreign visitors must pay Rp150,000 once per trip, and the money is meant to protect Bali’s culture and environment. But many visitors did not pay, so police began checking visitors at top attractions, and in 2025 only about 34% paid (2.4 million people, raising Rp369 billion).', s: [10, 11, 12] },
      { t: '<b>Sustainable: banning small plastic bottles.</b> A 2025 circular from the governor bans producing drinking water in single-use plastic bottles under one litre and limits other single-use plastics in hotels, restaurants and shops. It is sustainable because it cuts waste at the source instead of filling landfill, but businesses have struggled to adapt.', s: [20, 21, 22] },
      { t: '<b>Sustainable: no new hotels on farmland.</b> After the 2025 floods, the governor promised a moratorium on turning productive land, such as rice fields, into hotels and villas.', s: [17, 19] },
      { t: '<b>Sustainable: community-based tourism.</b> In villages such as Penglipuran, tourism is built around the village’s own traditions; UN Tourism named it a Best Tourism Village in 2023, a scheme that rewards villages that empower local people and preserve their heritage. It is sustainable because local people can earn from visitors while keeping their culture and village.', s: [25, 26] },
      { t: '<b>The subak under threat.</b> Water shortages and land sales still threaten the subak rice fields, so protecting them needs water and farmland to be protected too.', s: [14, 15] },
      { t: '<b>Controlling visitor behaviour.</b> Immigration officers have deported more foreigners who overstay visas or work illegally, with 378 deported by September 2024.', s: [24, 23] },
      { t: '<b>Evaluation.</b> The levy raised money but most visitors did not pay, and the plastic ban and moratorium came only after landfill was full and floods had killed people. Tourism brings jobs and income for many Balinese, but farmers and residents short of water have borne much of the cost.', s: [11, 20, 19, 13] }
    ] }
  ],
  recall: [
    { q: 'How many foreign tourists visited Bali in 2024?', a: 'About 6.3 million, a record.', s: [0, 1] },
    { q: 'Which country sends the most foreign visitors to Bali?', a: 'Australia (then India and China, in 2024).', s: [1, 2] },
    { q: 'By how much did Bali’s economy shrink in 2020?', a: '9.31%.', s: [7] },
    { q: 'How much is Bali’s tourist levy, and when did it start?', a: 'Rp150,000 per foreign visitor, from 14 February 2024.', s: [10] },
    { q: 'What share of foreign visitors paid the levy in 2025?', a: 'About 34% (2.4 million people), raising Rp369 billion.', s: [11] },
    { q: 'What share of Bali’s water is used by tourism, according to IDEP?', a: 'About 65%.', s: [13] },
    { q: 'What is the subak?', a: 'Bali’s traditional rice-field irrigation system, on UNESCO’s World Heritage List since 2012.', s: [14, 32] },
    { q: 'Which Balinese village was named a Best Tourism Village by UN Tourism in 2023?', a: 'Penglipuran.', s: [25, 26] }
  ],
  exam: {
    q: 'For a named example of a country or area where tourism has grown, describe the problems caused by tourism and evaluate the strategies used to manage tourism sustainably. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer: problems are developed with figures, and strategies are evaluated (what worked, what did not, and for whom), with clear reasons why they are sustainable.'],
      ['Level 2 (3–5 marks)', 'Developed points on problems and strategies with some detail of the named area, but evaluation is limited or one-sided.'],
      ['Level 1 (1–2 marks)', 'Simple statements that could apply to any tourist area; no real evaluation.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Bali, in Indonesia, had a record 6.3 million foreign visitors in 2024. Tourism is estimated to make up more than half of its economy, which makes Bali vulnerable: in 2020, when visitors stopped, its economy shrank by 9.31% and over 92,000 tourism workers lost their jobs. Tourism also strains the environment. The group IDEP estimated that 65% of the island’s water is used by tourism, so groundwater is falling and the subak rice fields are short of water. Hotels and villas have been built on farmland, and this worsened the floods of September 2025, which killed 18 people. Nearly all landfill sites are full, mostly with plastic bottles.<br><br>Since February 2024 foreign visitors must pay a Rp150,000 levy to protect culture and the environment, but only about 34% paid in 2025, so it has raised less than hoped. In 2025 the governor banned small single-use plastic water bottles, which is sustainable because it cuts waste at its source, although businesses have struggled. After the floods he promised a moratorium on building hotels on productive farmland, protecting land and water for the future, although it came only after deadly floods. Community-based tourism in villages such as Penglipuran, a UN Tourism Best Tourism Village in 2023, lets local people earn while keeping their traditions. Overall, the strategies are moving in the right direction, but many came late and farmers and local residents still bear much of the cost.'
  },
  sources: [
    { t: 'Asia’s most beautiful island welcomes 6.3 million foreign tourists in 2024', org: 'VnExpress International', url: 'https://e.vnexpress.net/news/travel/places/asia-s-most-beautiful-island-welcomes-6-3-million-foreign-tourists-in-2024-4835172.html', date: '2025-01' },
    { t: '6.3 million foreign tourists visited Bali in 2024, most from Australia', org: 'Databoks (Katadata), from BPS data', url: 'https://databoks.katadata.co.id/en/tourist/statistics/67a1bf342d014/63-million-foreign-tourists-visited-bali-in-2024-most-from-australia', date: '2025-02' },
    { t: 'Bali Sees Record 6.3 Million Visitors In 2024; India Among Countries With Highest International Arrivals', org: 'Curly Tales', url: 'https://curlytales.com/bali-sees-record-6-3-million-visitors-in-2024-india-among-countries-with-highest-international-arrivals', date: '2025' },
    { t: 'Tourism Overview in Bali Province December 2024', org: 'BPS-Statistics Indonesia, Bali Province', url: 'https://bali.bps.go.id/en/pressrelease/2025/02/03/717939/-tourism-overview-in-bali-province-december-2024.html', date: '2025-02' },
    { t: 'Bali airport records jump in passengers in third quarter', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/indonesia/2024/10/19/bali-airport-records-jump-in-passengers-in-third-quarter', date: '2024-10' },
    { t: 'G20 summit spotlights Bali tourism industry’s rise again after collapse', org: 'South China Morning Post', url: 'https://www.scmp.com/news/asia/southeast-asia/article/3199495/g20-summit-spotlights-bali-tourism-industrys-rise-again-collapse', date: '2022-11' },
    { t: 'G-20 summit casts spotlight on Bali’s tourism revival', org: 'New Zealand Herald (AP)', url: 'https://nzherald.co.nz/travel/g-20-summit-casts-spotlight-on-balis-tourism-revival/TQQ25O4I7BHGFKVDUWK2JCLLBE', date: '2022-11' },
    { t: 'Bali economy shrank by 9.31 percent in 2020', org: 'Coconuts Bali', url: 'https://coconuts.co/bali/news/bali-economy-shrank-by-9-31-percent-in-2020', date: '2021-02' },
    { t: 'Pandemic; Bali economy among Indonesia’s worst-hit', org: 'Tempo', url: 'https://en.tempo.co/amp/1344168/pandemic-bali-economy-among-indonesias-worst-hit', date: '2020' },
    { t: 'Bali sees almost 100 percent drop in foreign tourists', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/travel/2020/04/25/bali-sees-almost-100-percent-drop-in-foreign-tourists', date: '2020-04' },
    { t: 'Bali’s Rp 150,000 tourist tax comes into force', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/business/2024/02/14/balis-rp-150000-tourist-tax-comes-into-force', date: '2024-02' },
    { t: 'Greetings from the Governor of Bali', org: 'Bali Provincial Government', url: 'https://www.baliprov.go.id/web/wp-content/uploads/2026/05/Greetings-GUB_compressed.pdf', date: '2026-05' },
    { t: 'Why Bali police will stop tourists', org: 'Yahoo News Australia', url: 'https://au.news.yahoo.com/why-bali-police-stop-tourists-034800619.html', date: '2024' },
    { t: 'Bali: The tropical Indonesian island that is running out of water', org: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2019/12/1/bali-the-tropical-indonesian-island-that-is-running-out-of-water', date: '2019-12' },
    { t: 'Water crisis threatens Indonesia’s Bali', org: 'VOA Learning English', url: 'https://learningenglish.voanews.com/a/water-crisis-threatens-indonesia-s-bali/6875137.html', date: '2022-12' },
    { t: 'Bali water crisis threatens local culture', org: 'Phys.org', url: 'https://phys.org/news/2022-12-bali-crisis-threatens-local-culture.pdf', date: '2022-12' },
    { t: 'After deadly floods in Bali, its people want answers; many are blaming tourism', org: 'RNZ', url: 'https://www.rnz.co.nz/news/world/573532/after-deadly-floods-in-bali-its-people-want-answers-many-are-blaming-tourism', date: '2025-09' },
    { t: 'Bali to issue regulation banning villa and hotel construction on agricultural land', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/indonesia/2025/09/17/bali-to-issue-regulationbanning-villa-and-hotel-construction-on-agricultural-land', date: '2025-09' },
    { t: 'Floods a reckoning for Bali on overdevelopment, waste management', org: 'The Star', url: 'https://www.thestar.com.my/aseanplus/aseanplus-news/2025/10/20/floods-a-reckoning-for-bali-on-overdevelopment-waste-management', date: '2025-10' },
    { t: 'Bali moratorium alih fungsi lahan usai banjir terparah', org: 'Mongabay Indonesia', url: 'https://mongabay.co.id/2025/09/26/bali-moratorium-alih-fungsi-lahan-usaibanjir-terparah/', date: '2025-09' },
    { t: 'Bali to ban production of bottled water under 1 liter', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/indonesia/2025/05/31/bali-to-ban-production-of-bottled-water-under-1-liter', date: '2025-05' },
    { t: 'Bali bans small plastic bottles to tackle waste crisis', org: 'South China Morning Post', url: 'https://www.scmp.com/week-asia/health-environment/article/3311415/bali-bans-small-plastic-bottles-tackle-waste-crisis-and-microplastics-urgent-matter', date: '2025' },
    { t: 'Businesses grapple with Bali’s single-use plastics ban', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/indonesia/2025/06/11/businesses-grapple-with-balis-single-use-plastics-ban', date: '2025-06' },
    { t: 'Bali presses for tough measures against problem-causing foreigners', org: 'Antara', url: 'https://en.antaranews.com/news/315987/bali-presses-for-tough-measures-against-problem-causing-foreigners', date: '2024' },
    { t: 'Masuk kuartal III tahun 2024, 378 WNA dideportasi dari Bali', org: 'Directorate General of Immigration, Indonesia', url: 'https://imigrasi.go.id/siaran_pers/2024/09/12/masuk-kuartal-iii-tahun-2024-378-wna-dideportasi-dari-bali', date: '2024-09' },
    { t: 'Penglipuran village wins UNWTO 2023 awards', org: 'Love Bali (Bali Provincial Government)', url: 'https://lovebali.baliprov.go.id/article/detail/1700194585565/penglipuran-village-wins-unwto-2023-awards', date: '2023-11' },
    { t: 'Penglipuran, Bali Province, Indonesia (Best Tourism Villages)', org: 'UN Tourism', url: 'https://tourism-villages.unwto.org/en/villages/penglipuran/', date: '2023' },
    { t: 'A paradise lost', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/opinion/2025/09/20/a-paradise-lost', date: '2025-09' },
    { t: 'Lingkungan rusak dan alih fungsi lahan perparah dampak banjir Bali', org: 'Mongabay Indonesia', url: 'https://mongabay.co.id/2025/09/16/lingkungan-rusak-dan-alih-fungsi-lahan-perparah-dampak-banjir-bali/', date: '2025-09' },
    { t: 'Pandemic pops Bali’s tourism bubble', org: 'Sun Sentinel (via PressReader)', url: 'https://www.pressreader.com/usa/sun-sentinel-broward-edition/20200729/281964610049181', date: '2020-07' },
    { t: 'Fired during COVID, Bali’s low paid now demand double the pay', org: 'Al Jazeera', url: 'https://www.aljazeera.com/economy/2023/1/2/bali-workers-fired-during-pandemic-demand-better-pay', date: '2023-01' },
    { t: 'Bali floods kill 18, thousands affected: BNPB', org: 'Antara', url: 'https://en.antaranews.com/news/380497/bali-floods-kill-18-thousands-affected-bnpb', date: '2025-09' },
    { t: 'Cultural Landscape of Bali Province: the Subak System as a Manifestation of the Tri Hita Karana Philosophy', org: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1194', date: '' }
  ],
  checked: 'Checked 2026-12-13: 20 claims checked; unconfirmed airport figures, 2022–23 deportation numbers, 40% levy share, Walhi quote and governor’s short-term remark removed; subak UNESCO 2012 date removed in that pass; Bali Sun source replaced; 19.5%, India and China, IDEP 65%, landfill and plastic-bottle ban confirmed; final leftovers checked 2026-12-13 (subak’s 2012 UNESCO World Heritage listing confirmed on UNESCO’s own page and restored)'
};

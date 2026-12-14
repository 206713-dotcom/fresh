// Case study: Jakarta, Indonesia, the world's largest urban area (7.3.2, an urban area)
GEO.cases['urban-jakarta'] = {
  facts: [
    { k: 'Urban area', v: 'About 42 million people in Greater Jakarta in 2025, the world’s most populous city (UN World Urbanization Prospects 2025)', s: [4, 5] },
    { k: 'City', v: 'About 11.3 million registered residents in Jakarta itself in mid-2024', s: [22] },
    { k: 'Sinking', v: 'Average 3.5 cm a year (BRIN); North Jakarta has sunk up to 4 m over four decades, leaving about 40% of it below sea level', s: [0] },
    { k: 'Floods', v: 'At least 53 deaths in the floods of early January 2020; up to 397,000 people displaced', s: [12, 13] },
    { k: 'MRT', v: 'First line (about 16 km, Lebak Bulus to Bundaran HI) opened 24 March 2019; 46.45 million passengers in 2025', s: [7, 9, 10] },
    { k: 'Water', v: 'Piped water reached about 64–65% of residents around 2020–2022 and nearly 80% by early 2026', s: [11, 20, 21] },
    { k: 'New capital', v: 'Move to Nusantara, East Kalimantan, announced in August 2019; now planned as the “political capital” by 2028', s: [17, 18] }
  ],
  parts: [
    { h: 'Causes of urban growth', items: [
      { t: 'Greater Jakarta has about 42 million people. The UN’s 2025 figures made it the world’s most populous city, ahead of Dhaka and Tokyo.', s: [4, 5] },
      { t: 'Much of the growth is urban sprawl: the city has spread into the surrounding towns and districts, while Jakarta itself has about 11 million registered residents.', s: [3, 22] },
      { t: 'Rural–urban migration from poorer parts of Indonesia has brought people looking for work and a better life; many could only find homes in crowded informal kampungs.', s: [6] },
      { t: 'As the capital, Jakarta draws people from across the country. President Joko Widodo said in 2019 that Jakarta and Java could not be burdened any more with population density, congestion, pollution and water demand.', s: [17] }
    ] },
    { h: 'Challenges and opportunities brought about by urban growth', items: [
      { t: '<b>Land subsidence:</b> pumping groundwater, the weight of buildings and soft young soils make the city sink, typically 3–10 cm a year (1974–2010 measurements) and fastest in North Jakarta. BRIN estimated an average of 3.5 cm a year; North Jakarta has sunk by up to 4 m in four decades, and about 40% of it is now below sea level.', s: [0, 1, 2] },
      { t: 'Groundwater is pumped because the piped supply does not reach everyone: about 64% of people were covered in a 2022 study.', s: [21] },
      { t: '<b>Flooding:</b> sinking land, rivers and heavy rain cause frequent floods. In early January 2020 floods and landslides killed at least 53 people and at one point displaced 397,000.', s: [12, 13] },
      { t: '<b>Traffic:</b> jams are severe. A 2019 government study by the national planning agency, Bappenas, put the economic losses of Greater Jakarta’s congestion at about Rp 100 trillion (about US$6 billion) a year.', s: [23] },
      { t: '<b>Kampungs:</b> many poor residents live in dense, self-built kampungs with insecure land rights. Human Rights Watch reported forced evictions for development and flood control, which the government called relocation to modern apartments.', s: [6] },
      { t: '<b>Opportunities:</b> the growing city has built Indonesia’s first metro, the MRT; work on a second phase, from Bundaran HI to Kota, was launched when the first opened in 2019.', s: [7] },
      { t: '<b>Opportunities:</b> better services as the city grows: the water company says piped water now reaches nearly 80% of residents, up from 65% in 2020.', s: [20, 11] }
    ] },
    { h: 'The strategies and techniques used to manage urban growth; including sustainable', items: [
      { t: '<b>MRT Jakarta (sustainable):</b> the first line, about 16 km from Lebak Bulus to Bundaran HI, opened in March 2019. It is sustainable because it moves people by electric rail instead of cars and motorbikes, cutting congestion and air pollution.', s: [7, 8, 9] },
      { t: '<b>Evaluation:</b> the MRT carried 46.45 million passengers in 2025, about 127,000 a day, but this is small for a city of 42 million, and experts said it would not ease traffic quickly because habits are hard to change.', s: [10, 9] },
      { t: '<b>Groundwater rules (sustainable):</b> the city banned groundwater pumping in areas with piped water, starting with industrial areas and main streets, and tightened the rule in 2026. This tackles a cause of sinking rather than its effects.', s: [20, 11] },
      { t: '<b>Evaluation:</b> experts warned a ban will not work without a full overhaul of the water supply, because people still pump where pipes do not reach.', s: [11] },
      { t: '<b>Giant Sea Wall:</b> President Prabowo plans a sea wall along the north coast of Java, estimated at up to US$80 billion; he said a first phase in Jakarta Bay would cost US$8–10 billion and take 8–10 years. A new authority was set up in August 2025 to run it.', s: [14, 15, 24] },
      { t: '<b>Evaluation:</b> a wall can hold back the sea but does not stop the land sinking. Fishing communities and environmental groups say it harms fisheries and coastal ecosystems.', s: [14, 16] },
      { t: '<b>Moving the capital:</b> in August 2019 the government chose a site in East Kalimantan, Nusantara, to take pressure off crowded, sinking Jakarta. By 2026 it was behind schedule and its state funding had been reduced. A regulation now aims to make Nusantara the “political capital” by 2028.', s: [17, 18, 19] },
      { t: '<b>Overall:</b> the most sustainable strategies tackle causes (public transport, piped water), but they reach only part of a city of 42 million. Moving the capital and building walls cost far more and do little for the poorest residents of North Jakarta.', s: [5, 10, 14, 20] }
    ] }
  ],
  recall: [
    { q: 'How many people live in Greater Jakarta (UN, 2025)?', a: 'About 42 million, the world’s most populous city.', s: [4, 5] },
    { q: 'What is BRIN’s estimate of Jakarta’s average rate of sinking?', a: '3.5 cm a year (faster in North Jakarta).', s: [0] },
    { q: 'What share of North Jakarta is below sea level?', a: 'About 40%.', s: [0] },
    { q: 'When did the first MRT line open, and how long is it?', a: '24 March 2019; about 16 km, from Lebak Bulus to Bundaran HI.', s: [7, 9] },
    { q: 'How many passengers used the MRT in 2025?', a: '46.45 million (about 127,000 a day).', s: [10] },
    { q: 'How many people died in the January 2020 floods?', a: 'At least 53.', s: [13] },
    { q: 'What is the estimated cost of the whole Java sea wall?', a: 'Up to about US$80 billion (US$8–10 billion for the Jakarta Bay phase).', s: [14, 15, 24] },
    { q: 'What is Nusantara meant to become by 2028?', a: 'Indonesia’s “political capital”.', s: [18] }
  ],
  exam: {
    q: 'For a named example of an urban area, describe the challenges caused by its growth and evaluate the strategies used to manage them. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer: several developed challenges with figures, and strategies that are explained and evaluated (what worked, what did not, for whom), including a sustainable one. Named urban area throughout.'],
      ['Level 2 (4–5 marks)', 'Developed points on challenges and strategies with some place detail, but evaluation is limited or one side is thin.'],
      ['Level 1 (1–3 marks)', 'Simple statements, such as “there is traffic” or “they built a railway”, with little or no place detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Jakarta, Indonesia, is an example. Greater Jakarta has about 42 million people, the most of any city in the world, and much of its growth is sprawl into surrounding towns.<p>The biggest challenge is land subsidence. Because piped water reached only about 64% of people, groundwater is pumped, and the city sinks by an average of 3.5 cm a year, faster in North Jakarta, where about 40% of the land is now below sea level. This makes floods worse: in January 2020 floods killed at least 53 people and displaced up to 397,000. Traffic is another challenge, estimated by a 2019 government study to cost about Rp 100 trillion (US$6 billion) a year, and many poor residents live in kampungs with insecure land rights, at risk of eviction.</p><p>The MRT is a sustainable strategy: the first line, about 16 km long, opened in 2019 and carried 46.45 million passengers in 2025, replacing car trips. But at about 127,000 a day it is small for 42 million people. Banning groundwater pumping where pipes reach is sustainable because it tackles the cause of sinking, and piped water now reaches nearly 80% of residents, but experts say it needs a full overhaul of water supply to work.</p><p>Other strategies are less successful. A giant sea wall, costing US$8–10 billion for Jakarta Bay, may hold back the sea but does not stop the land sinking, and fishermen say it harms their livelihoods. Moving the capital to Nusantara is delayed and underfunded. Overall, the strategies that tackle causes are the most sustainable, but none yet reaches all residents, especially the poorest.</p>'
  },
  sources: [
    { t: 'Jakarta sinks deeper as subsidence worsens flood risks', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/indonesia/2026/01/13/jakarta-sinks-deeper-as-subsidence-worsens-flood-risks', date: '2026-01' },
    { t: 'Study on the risk and impacts of land subsidence in Jakarta (Abidin et al., Proc. IAHS 372)', org: 'Copernicus Publications (PIAHS)', url: 'https://piahs.copernicus.org/articles/372/115/2015/', date: '2015' },
    { t: 'Jakarta sinking fast — experts', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/news/2018/12/05/jakarta-sinking-fast-experts-subsidence', date: '2018-12' },
    { t: 'Greater Jakarta becomes world’s most populous megacity', org: 'The Star', url: 'https://www.thestar.com.my/aseanplus/aseanplus-news/2025/11/29/greater-jakarta-becomes-worlds-most-populous-megacity', date: '2025-11' },
    { t: 'Indonesia’s Jakarta now the world’s largest city, Tokyo falls to third: UN', org: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2025/11/26/indonesias-jakarta-now-the-worlds-largest-city-tokyo-falls-to-third-un', date: '2025-11' },
    { t: 'Cities are home to 45 per cent of the global population, with megacities continuing to grow, UN report finds', org: 'United Nations (UN DESA)', url: 'https://www.un.org/sustainabledevelopment/blog/2025/11/press-release-wup2025/', date: '2025-11' },
    { t: 'Condemned Communities: Forced Evictions in Jakarta', org: 'Human Rights Watch', url: 'https://www.hrw.org/report/2006/09/05/condemned-communities/forced-evictions-jakarta', date: '2006-09' },
    { t: 'President Jokowi Inaugurates Indonesia’s First MRT', org: 'Cabinet Secretariat of the Republic of Indonesia', url: 'https://setkab.go.id/en/president-jokowi-inaugurates-indonesias-first-mrt/', date: '2019-03' },
    { t: 'Indonesia’s first subway opens in traffic-choked Jakarta', org: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2019/03/indonesia-subway-opens-traffic-choked-jakarta-190324085142078.html', date: '2019-03' },
    { t: 'First Subway Opens in Indonesia’s Gridlocked Capital', org: 'VOA (Associated Press)', url: 'https://www.voanews.com/a/first-subway-opens-in-indonesia-s-gridlocked-capital/4845713.html', date: '2019-03' },
    { t: 'January 2026 Reaches 4.1 Million Passengers, MRT Jakarta Records 159 Thousand Customers per Workday', org: 'VOI', url: 'https://voi.id/en/news/558461', date: '2026-02' },
    { t: 'Jakarta plans to ban some groundwater extraction. Not so fast, experts say', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/news/2021/10/13/jakarta-plans-to-ban-some-groundwater-extraction-not-so-fast-experts-say', date: '2021-10' },
    { t: 'Indonesia capital floods leave 43 dead and 397,000 displaced', org: 'PBS NewsHour (Associated Press)', url: 'https://www.pbs.org/newshour/world/indonesia-capital-floods-leave-43-dead-and-397000-displaced', date: '2020-01' },
    { t: 'Death toll from Jakarta flooding rises to 53, nearly 175,000 displaced', org: 'The Japan Times', url: 'https://www.japantimes.co.jp/news/2020/01/04/asia-pacific/death-toll-jakarta-flooding-rises-53-nearly-175000-displaced', date: '2020-01' },
    { t: 'Indonesia’s giant Java seawall plan sparks criticism, calls for alternatives', org: 'Mongabay', url: 'https://news.mongabay.com/2025/09/indonesias-giant-java-seawall-plan-sparks-criticism-calls-for-alternatives/', date: '2025-09' },
    { t: 'President Prabowo Reiterates Commitment to Launch Java Sea Wall Project', org: 'Cabinet Secretariat of the Republic of Indonesia', url: 'https://setkab.go.id/en/president-prabowo-reiterates-commitment-to-launch-java-sea-wall-project', date: '2025' },
    { t: 'North Java Sea Wall Project Raises Concerns over Coastal Ecosystems', org: 'Universitas Gadjah Mada', url: 'https://ugm.ac.id/en/news/north-java-sea-wall-project-raises-concerns-over-coastal-ecosystems/', date: '2025' },
    { t: 'Jakarta Is Crowded And Sinking, So Indonesia Is Moving Its Capital To Borneo', org: 'NPR', url: 'https://www.npr.org/2019/08/26/754291131/indonesia-plans-to-move-capital-to-borneo-from-jakarta', date: '2019-08' },
    { t: 'Indonesia’s Nusantara capital project faces fresh doubts', org: 'The Star', url: 'https://www.thestar.com.my/aseanplus/aseanplus-news/2026/11/27/indonesias-nusantara-capital-project-faces-fresh-doubts', date: '2026-11' },
    { t: 'Indonesia’s capital of the future faces doubts in the present', org: 'NPR (via KPBS)', url: 'https://www.kpbs.org/news/international/2026/04/16/indonesias-capital-of-the-future-faces-doubts-in-the-present', date: '2026-04' },
    { t: 'Jakarta tightens groundwater rule to curb subsidence', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/indonesia/2026/02/09/jakarta-tightens-groundwater-rule-to-curb-subsidence', date: '2026-02' },
    { t: 'Spatial Analysis of Groundwater Abstraction and Land Subsidence for Planning the Piped Water Supply in Jakarta, Indonesia (Water 14(20), 3197)', org: 'MDPI', url: 'https://mdpi.com/2073-4441/14/20/3197', date: '2022-10' },
    { t: '29% of Jakarta’s population resides in East Jakarta as of mid-2024', org: 'Databoks (Katadata), from Dukcapil data', url: 'https://databoks.katadata.co.id/en/demographics/statistics/a3a99d1fa4222a7/29-of-jakartas-population-resides-in-east-jakarta-as-of-mid-2024', date: '2024' },
    { t: 'Time is money: The Rp 100 trillion price tag on Jakarta’s congestion', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/business/2025/11/08/time-is-money-the-rp-100-trillion-price-tag-on-jakartas-congestion', date: '2025-11' },
    { t: 'Will Indonesia’s US$80 billion sea wall hold firm against environmental critics?', org: 'South China Morning Post', url: 'https://www.scmp.com/week-asia/health-environment/article/3325361/will-indonesias-us80-billion-sea-wall-hold-firm-against-environmental-critics', date: '2025' }
  ],
  checked: 'Checked 2026-12-14: 30 claims checked; MRT line given as about 16 km (15.7 km and 13 stations unconfirmed), unsupported US$6.5 billion traffic forecast removed and the Rp 100 trillion 2019 Bappenas figure re-sourced, unsupported court cases and “still the legal capital” removed; 42 million (UN), 11.3 million (Dukcapil mid-2024), 3.5 cm a year, nearly 80% piped water and the 2026 groundwater rule, 46.45 million MRT passengers, sea wall costs and Nusantara 2028 confirmed.'
};

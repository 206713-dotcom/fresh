// Case study: pollution of the Yangtze River, China (1.3.9, a polluted river)
GEO.cases['pollution-yangtze'] = {
  facts: [
    { k: 'River', v: 'The Yangtze (Yangzi, or Chang Jiang), about 6,300 km, from the Tibetan Plateau to the East China Sea near Shanghai', s: [2, 0] },
    { k: 'People', v: 'About 400 million people rely on it for water', s: [0, 1] },
    { k: 'Wastewater', v: 'More than 30 billion tonnes a year into the rivers and lakes along it, over half from industry (China Water Risk)', s: [3] },
    { k: 'Plastic', v: 'About 330,000 tonnes a year to the sea in one 2017 study; another 2017 study gave up to 1.5 million tonnes', s: [9, 10] },
    { k: 'Low-oxygen zone', v: '11,150 km² off the river’s mouth in August 2013', s: [8] },
    { k: 'Law', v: 'The Yangtze River Protection Law, from 1 March 2021; fines of up to 5 million yuan', s: [15, 16] },
    { k: 'Water quality', v: 'Good-quality water (Grades I to III) in the Yangtze River Economic Belt: 67% in 2015, 96.5% in 2025 (official figures)', s: [18] },
    { k: 'Finless porpoises', v: '1,012 in 2017; 1,249 in 2022; 1,426 in 2025', s: [14, 13] }
  ],
  parts: [
    { h: 'The causes and impacts of pollution in a named river', items: [
      { t: '<b>Cause: industry.</b> More than 30 billion tonnes of wastewater a year has entered the rivers and lakes along the Yangtze, over half of it from industry. In the city of Yichang, 134 chemical plants stood within 1 km of the river, and those closest used it as a dumping ground for wastewater and solid waste.', s: [3, 4] },
      { t: '<b>Cause: sewage from towns and cities.</b> Some places grew without enough sewers and treatment works. In 2024 inspectors found over 10,000 tonnes of household wastewater had gone straight into the Gunzi River in Xiaogan, Hubei, because the sewer network was not finished.', s: [20] },
      { t: '<b>Cause: farming.</b> Heavy use of fertiliser is the main human source of the nitrogen and phosphorus in the river basin. Rain washes them off the fields. The nitrogen in the water near the mouth rose about six times between 1960 and 2010.', s: [7] },
      { t: '<b>Cause: plastic waste.</b> A 2017 study estimated that the Yangtze carried about 330,000 tonnes of plastic a year, more than any other river. Another study that year put it as high as 1.5 million tonnes. These are estimates from models, not measurements.', s: [9, 10] },
      { t: '<b>Impact on people.</b> In May 2014 the city of Jingjiang cut off its tap water for a time after a pungent smell was found in the river. Reports put the number affected at 500,000 to 680,000, and people rushed to buy bottled water. The reports did not name a cause.', s: [11, 12] },
      { t: '<b>Impact on the sea.</b> Nutrients feed algal blooms. When the algae die and rot, the oxygen in the water is used up (eutrophication). In August 2013 an area of 11,150 km² off the river’s mouth was short of oxygen.', s: [7, 8] },
      { t: '<b>Impact on wildlife.</b> The Yangtze finless porpoise fell to 1,012 animals by 2017. Pollution was one cause, along with fishing nets, sand mining and the loss of its habitat.', s: [13, 14] }
    ] },
    { h: 'The strategies and techniques used to manage pollution levels in the river; including sustainable', items: [
      { t: '<b>Laws and fines.</b> The Yangtze River Protection Law began on 1 March 2021, China’s first law for a whole river basin. It bans new chemical plants within 1 km of the river and its main tributaries, with fines of up to 5 million yuan. One law covers the whole river, so a factory cannot just move to a place with weaker rules.', s: [15, 16] },
      { t: '<b>Closing and moving chemical plants.</b> Yichang planned to close, move or change all 134 plants near its river, and 25 had closed by the end of 2017. It cut pollution at the source, but the plants had employed 52,500 people, and the city’s economic growth fell to 2.4% in 2017. It recovered to 7.7% in 2018, so the cost did not last.', s: [4, 5, 6] },
      { t: '<b>Finding and fixing sewage outlets.</b> A survey that began in 2019, using drones with heat cameras, found 60,292 outlets on the Yangtze, about 30 times the number on record. This showed where the pollution was coming from, but each outlet still has to be checked and its water treated.', s: [17] },
      { t: '<b>Sustainable: less pollution from farms and small towns.</b> In 2023 the World Bank lent US$200 million for a five-year programme in Hubei. It improves how animal manure and wastewater are managed, recycles plastic and protects soil, so fewer nutrients wash into the river. It is sustainable because it stops pollution where it starts and farmers can keep farming.', s: [24] },
      { t: '<b>A ten-year fishing ban.</b> From 2021 fishing was banned in the river’s natural waters to let wildlife recover. It does not clean the water. From 2021 to 2025, 351 native fish species were recorded, 43 more than before. But officials expected more than 300,000 fishers to lose their work; the ministry says 142,000 who could and wanted to work had new jobs by September 2025.', s: [21, 22, 23] },
      { t: '<b>Has it worked?</b> Officials say the main river has met Grade II, a good standard, for six years in a row, and good-quality water in the region rose from 67% in 2015 to 96.5% in 2025. But in July 2026 the government said pollution in small tributaries and ponds had become a bigger problem, and in 2024 inspectors still found raw sewage being released. Most of these figures come from the government itself.', s: [18, 19, 20] }
    ] }
  ],
  recall: [
    { q: 'How many people rely on the Yangtze for water?', a: 'About 400 million.', s: [0, 1] },
    { q: 'How much of the wastewater came from industry?', a: 'Over half (of more than 30 billion tonnes a year).', s: [3] },
    { q: 'How many chemical plants stood within 1 km of the river in Yichang?', a: '134.', s: [4] },
    { q: 'What happened in Jingjiang in May 2014?', a: 'Its tap water was cut off after a pungent smell was found in the river.', s: [11] },
    { q: 'How big was the low-oxygen zone off the river’s mouth in August 2013?', a: '11,150 km².', s: [8] },
    { q: 'When did the Yangtze River Protection Law begin, and what is the largest fine?', a: '1 March 2021; 5 million yuan.', s: [15] },
    { q: 'How did good-quality water in the region change from 2015 to 2025?', a: 'From 67% to 96.5% (official figures).', s: [18] },
    { q: 'How many finless porpoises were counted in 2017 and in 2025?', a: '1,012, then 1,426.', s: [14] }
  ],
  exam: {
    q: 'For a named example of a polluted river, describe the causes and impacts of the pollution and evaluate the strategies used to manage pollution levels. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer. Causes and impacts are developed with accurate detail (figures, places), and strategies are evaluated: what worked, what did not, and for whom. A sustainable strategy is identified and explained.'],
      ['Level 2 (3–5 marks)', 'Developed points on causes, impacts and strategies, with some place detail, but evaluation is limited or one part is thin.'],
      ['Level 1 (1–2 marks)', 'Simple statements about causes, impacts or strategies that could apply to any river; no named place or detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'The Yangtze in China is about 6,300 km long, and about 400 million people rely on it for water. More than 30 billion tonnes of wastewater have entered the rivers and lakes along it in a year, over half of it from industry. In Yichang, 134 chemical plants stood within 1 km of the river, and some used it to dump wastewater and solid waste. Fertiliser washed off farmland adds nitrogen, and one study estimated that the river carried about 330,000 tonnes of plastic to the sea each year. In May 2014 the city of Jingjiang had to cut off its tap water after a pungent smell was found in the river. Where the river meets the East China Sea, nutrients feed algal blooms that use up oxygen when they rot, and in August 2013 an area of 11,150 km² had too little oxygen for most sea life. The finless porpoise fell to 1,012 animals by 2017. China has since acted strongly. The Yangtze River Protection Law of 2021 bans new chemical plants within 1 km of the bank, with fines of up to 5 million yuan. This worked for the main river, which officials say has met Grade II, a good standard, for six years, and good-quality water in the region rose from 67% in 2015 to 96.5% in 2025. But it had a cost: as plants closed, Yichang’s economic growth fell to 2.4% in 2017, before recovering the next year. Sewage is a weaker point, because in 2024 inspectors still found untreated household sewage flowing into tributaries such as the Gunzi River. The most sustainable strategy is cutting pollution at its source on farms and in small towns, as a World Bank programme in Hubei does by managing animal manure better so that fewer nutrients wash into the river. A ten-year fishing ban from 2021 also gives wildlife time to recover, and there were 1,426 porpoises in 2025, although many fishers had to give up their jobs. Overall, strict laws have cleaned the main river quickly, but the small tributaries are still polluted, and most of the figures come from the government itself.'
  },
  sources: [
    { t: 'Charting an eco-future for the Yangtze and China (Stephen Groff)', org: 'Asian Development Bank', url: 'https://www.adb.org/news/op-ed/charting-eco-future-yangtze-and-china-stephen-groff' },
    { t: 'Citizens battle to save China’s sickly ‘mother river’', org: 'AFP, on Phys.org', url: 'https://phys.org/news/2020-01-citizens-china-sickly-mother-river.html', date: '2020-01' },
    { t: 'Yangtze River (6,300km)', org: 'Asian Geographic', url: 'https://www.pressreader.com/australia/asian-geographic/20201101/287694096990089', date: '2020-11' },
    { t: 'Yangtze Flows: Pollution & Heavy Metals', org: 'China Water Risk', url: 'https://cwrrr.org/~chinawater?p=43979' },
    { t: 'Shutdown provides green catalyst', org: 'China Daily', url: 'https://www.chinadaily.com.cn/a/201806/08/WS5b19bd59a31001b82571eca4.html', date: '2018-06' },
    { t: 'Yangtze conservation paying off', org: 'China Daily', url: 'https://www.chinadaily.com.cn/a/201903/20/WS5c9185a0a3104842260b1778.html', date: '2019-03' },
    { t: 'Yangtze witnesses a green renaissance', org: 'China Daily', url: 'https://www.chinadaily.com.cn/a/202101/05/WS5ff3a5d5a31024ad0baa067a_3.html', date: '2021-01' },
    { t: 'Coupling and Decoupling of High Biomass Phytoplankton Production and Hypoxia in a Highly Dynamic Coastal System: The Changjiang (Yangtze River) Estuary', org: 'Frontiers in Marine Science', url: 'https://frontiersin.org/article/10.3389/fmars.2020.00259/full', date: '2020' },
    { t: 'Hypoxia off the Changjiang (Yangtze River) Estuary and in the adjacent East China Sea (Zhu and others)', org: 'Marine Pollution Bulletin, on PubMed', url: 'https://www.pubmed.gov/28802659/', date: '2017' },
    { t: 'River plastic emissions to the world’s oceans (Lebreton and others)', org: 'Nature Communications, on PubMed Central', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5467230', date: '2017' },
    { t: 'Stemming the Plastic Tide: 10 Rivers Contribute Most of the Plastic in the Oceans', org: 'Scientific American', url: 'https://www.scientificamerican.com/article/stemming-the-plastic-tide-10-rivers-contribute-most-of-the-plastic-in-the-oceans/', date: '2018' },
    { t: '‘Pungent smell’ suspends city’s water supply near Yangtze River', org: 'China Daily', url: 'https://www.chinadaily.com.cn/cndy/2014-05/10/content_17497878.htm', date: '2014-05' },
    { t: 'Chinese authorities cut tap water to city of 500,000 on pollution fears', org: 'PBS NewsHour', url: 'https://www.pbs.org/newshour/nation/chinese-authorities-cut-tap-water-city-500000-pollution-fears', date: '2014-05' },
    { t: 'First ever population boost for Yangtze finless porpoise', org: 'WWF', url: 'https://myaction.wwf.org.uk/?p=42216' },
    { t: 'Report on the 2025 count of Yangtze finless porpoises', org: 'China Daily', url: 'https://www.chinadaily.com.cn/a/202601/31/WS697d3fa5a310d6866eb36b4a.html', date: '2026-01' },
    { t: 'China Passes Landmark Law to Protect ‘Mother River’ Yangtze', org: 'Sixth Tone', url: 'https://www.sixthtone.com/news/1006634', date: '2020-12' },
    { t: 'China seeks better protection of Yangtze river with landmark law', org: 'Reuters, on Yahoo News', url: 'https://sg.news.yahoo.com/china-seeks-better-protection-yangtze-031329128.html', date: '2021' },
    { t: 'Press briefing on sewage outlets along the Yangtze', org: 'State Council of China', url: 'https://english.www.gov.cn/news/pressbriefings/202204/03/content_WS6248f570c6d02e5335328b52.html', date: '2022-04' },
    { t: 'China holds press conference on Yangtze River Economic Belt', org: 'CGTN', url: 'https://news.cgtn.com/news/2026-01-05/China-holds-press-conference-on-Yangtze-River-Economic-Belt-1JG8qu26BwY/p.html', date: '2026-01' },
    { t: 'China shifts pollution fight to smaller water bodies', org: 'China Daily', url: 'https://www.chinadaily.com.cn/a/202607/16/WS6a5883d5a310986e2b4659f6.html', date: '2026-07' },
    { t: 'Report on central inspections along the Yangtze, 28 May 2024', org: 'China Daily', url: 'https://www.chinadaily.com.cn/a/202405/28/WS66551dc3a31082fc043c9714.html', date: '2024-05' },
    { t: 'China achieves key results in 10-year fishing ban on Yangtze River', org: 'People’s Daily Online', url: 'https://en.people.cn/n3/2025/1211/c90000-20400836.html', date: '2025-12' },
    { t: 'Generations of fishers say goodbye to way of life as China tries to revive the Yangtze', org: 'South China Morning Post', url: 'https://www.scmp.com/news/china/society/article/3094652/generations-fishers-say-goodbye-way-life-china-tries-revive', date: '2020' },
    { t: 'Toward mega-river basin restoration: mid-term evidence and lessons from China’s Yangtze ten-year fishing ban', org: 'Fudan University', url: 'https://fddi.fudan.edu.cn/fddien/15/e9/c19513a792041/page.htm' },
    { t: 'Deepening Ecological Protection and Water Pollution Control in China’s Yangtze River Basin', org: 'World Bank', url: 'https://www.worldbank.org/en/news/press-release/2023/03/30/deepening-ecological-protection-and-water-pollution-control-in-china-s-yangtze-river-basin', date: '2023-03' }
  ],
  checked: 'Checked 2027-01-01: main figures looked up a second time, from search extracts of the sources. Plastic given as two studies’ estimates because they differ widely; porpoise counts confirmed for 2017, 2022 and 2025; the cause of the Jingjiang water cut left open because reports did not name one; water-quality and job figures marked as official; unconfirmed shares of China’s wastewater and chemical plants left out.'
};

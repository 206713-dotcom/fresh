// Case study: pollution of the Citarum River, West Java, Indonesia, and the Citarum Harum programme (1.3.9, a polluted river).
GEO.cases['pollution-citarum'] = {
  facts: [
    { k: 'River', v: 'The Citarum, West Java, Indonesia (an MIC); it rises at Cisanti Lake on the slopes of Mount Wayang', s: [1] },
    { k: 'People', v: 'The basin supports about 28 million people (ADB)', s: [2] },
    { k: 'Importance', v: 'About 20% of Indonesia’s GDP and 80% of Jakarta’s surface water supply come from the basin (ADB)', s: [2] },
    { k: 'Dams', v: 'Three reservoirs: Saguling, Cirata and Jatiluhur; Jatiluhur’s canals irrigate about 227,000 hectares', s: [3] },
    { k: 'Main source', v: 'Household waste: about 83.5% of the pollution load in one study, industry about 6.6%', s: [4] },
    { k: 'Clean-up', v: 'Citarum Harum, set up by Presidential Regulation 15/2018 (March 2018), a seven-year programme to 2025', s: [5, 6] },
    { k: 'Water quality index', v: '33.43 points in 2018 (heavily polluted), 55 in 2020, said the West Java governor', s: [7] },
    { k: 'Rubbish, 2024', v: 'A floating mass of rubbish 3 km long, over 100 tonnes, near Batujajar (June 2024)', s: [8] }
  ],
  parts: [
    { h: 'The causes and impacts of pollution in a named river', items: [
      { t: '<b>Cause: household waste and sewage.</b> Millions of people live along the river, and many homes have no proper sewage treatment. One study found about 83.5% of the pollution load came from domestic waste.', s: [4, 2] },
      { t: '<b>Cause: factories.</b> Hundreds of textile factories line the river around Bandung. In 2018 Kompas reported that only 47% of factories had wastewater treatment, and the rest poured waste containing toxic heavy metals into the river.', s: [9, 10] },
      { t: '<b>Cause: farming.</b> In Pangalengan district, dairy farmers with up to 8,000 cows were reported to throw about 200 tonnes of cow manure into the Cisangkuy and Citarum each day. Upstream, vegetables are grown on slopes of over 45 degrees, so soil erodes into the river.', s: [10, 11] },
      { t: '<b>Cause: rubbish.</b> In June 2024 a floating mass of rubbish 3 km long and 60 m wide, weighing over 100 tonnes, built up near Batujajar. The acting governor blamed residents’ habit of throwing household waste into the river.', s: [8] },
      { t: '<b>Impact: health (social).</b> People in Majalaya who wash in the river report skin irritation and dermatitis. Heavy metals such as lead have been found in the water.', s: [12, 13] },
      { t: '<b>Impact: wildlife and farming (environmental and economic).</b> Researchers found about 10 kinds of fish upstream but only two or three in industrial Majalaya. Farmers have reported smaller rice harvests from polluted irrigation water.', s: [12, 13] },
      { t: '<b>Impact: reservoirs and supply (long term).</b> Soil washed off farmland silts up the Saguling reservoir, whose expected life was cut to 25–50 years, against the 67 years it was designed for. Jakarta depends on the river for most of its surface water.', s: [11, 2] }
    ] },
    { h: 'The strategies and techniques used to manage pollution levels in the river; including sustainable', items: [
      { t: '<b>Citarum Harum (2018).</b> Presidential Regulation 15/2018 created a task force, coordinated by a cabinet minister, to clean the river within seven years, with a goal of making the water drinkable by 2025.', s: [5, 6, 14] },
      { t: '<b>Using the army.</b> The river was split into 23 sectors, each run by the military, and soldiers removed rubbish and checked factories. This brought quick action, but in 2018 one officer with six men was responsible for 102 factories in his sector.', s: [15, 14] },
      { t: '<b>Controlling factories.</b> Factories were checked for wastewater treatment plants, and those found dumping waste could be sanctioned. But in 2022 waste from textile and garment factories was still reported flowing into tributaries near Bandung.', s: [16, 14] },
      { t: '<b>Cleaning rubbish.</b> In July 2024, 215 soldiers, police, government workers and local people cleared rubbish at the BBS bridge in Batujajar. This removes waste but does not stop people throwing more in.', s: [17, 8] },
      { t: '<b>Sustainable: replanting the upper basin.</b> Bare slopes around Cisanti Lake, the source, are being replanted; one nursery grew 116,025 plants for this in 2018. Trees hold the soil, so less sediment and farm waste reach the river, and it treats a cause rather than cleaning up afterwards.', s: [1, 11] },
      { t: '<b>Sustainable: involving communities.</b> Local groups have been mobilised to keep the river clean and manage waste, because the programme was due to end in 2025 and lasting change depends on households changing how they handle waste.', s: [14] },
      { t: '<b>Evaluation.</b> The West Java government said the water quality index rose from 33.43 in 2018 to 55 in 2020, and the task force says the river has been “lightly polluted” since 2021. But a 2025 study of the upper river found it moderately to heavily polluted depending on the method, and a 2025 IPB University thesis found water quality in 2024 and 2025 ranged from lightly to heavily polluted. The river was not drinkable by 2025 as planned.', s: [7, 18, 19, 0] }
    ] }
  ],
  recall: [
    { q: 'How many people does the Citarum basin support?', a: 'About 28 million (ADB).', s: [2] },
    { q: 'What share of Jakarta’s surface water comes from the Citarum basin?', a: 'About 80% (ADB).', s: [2] },
    { q: 'What was the clean-up programme called, and which law set it up?', a: 'Citarum Harum; Presidential Regulation 15/2018.', s: [5, 6] },
    { q: 'What was the target of Citarum Harum?', a: 'Water clean enough to drink by 2025, within seven years.', s: [14] },
    { q: 'Into how many sectors was the river divided for the military clean-up?', a: '23.', s: [15] },
    { q: 'What was the water quality index in 2018 and 2020?', a: '33.43 in 2018, 55 in 2020.', s: [7] },
    { q: 'Which is the biggest source of the pollution load, according to one study?', a: 'Household (domestic) waste, about 83.5%.', s: [4] },
    { q: 'Name the three reservoirs on the Citarum.', a: 'Saguling, Cirata and Jatiluhur.', s: [3] }
  ],
  exam: {
    q: 'For a named example of a polluted river, describe the causes and impacts of the pollution and evaluate the strategies used to manage it. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer: causes and impacts are developed with figures and named places, and strategies are evaluated (what worked, what did not, and for whom), including a sustainable strategy.'],
      ['Level 2 (4–5 marks)', 'Developed points on causes, impacts and strategies with some detail of the named river, but evaluation is limited or one-sided.'],
      ['Level 1 (1–3 marks)', 'Simple statements that could apply to any river; no real evaluation.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'The Citarum River in West Java, Indonesia, an MIC, supports about 28 million people and supplies about 80% of Jakarta’s surface water. The biggest cause of pollution is household waste: one study found about 83.5% of the pollution load is domestic. Textile factories around Bandung add toxic waste; in 2018 only 47% had wastewater treatment. Dairy farmers in Pangalengan put about 200 tonnes of manure a day into the river, and rubbish builds up, such as a 3 km floating mass near Batujajar in 2024. People in Majalaya who wash in the river suffer skin diseases, fish species there fell to two or three, and farmers report poorer rice harvests.<br><br>In 2018 the government started Citarum Harum under Presidential Regulation 15/2018, aiming for drinkable water by 2025. The army ran 23 sectors, removed rubbish and checked factories. This brought fast action, but there were too few soldiers to watch every factory, and textile waste was still reported in 2022. A more sustainable strategy is replanting the bare slopes near the source, which holds the soil and cuts sediment reaching the Saguling reservoir, and mobilising communities to manage waste, which can last after the programme ends.<br><br>The water quality index rose from 33.43 in 2018 to 55 in 2020, so the strategies helped. However, a 2025 study still found the upper river moderately to heavily polluted, and the 2025 drinking-water goal was missed. The army clean-up treated symptoms; lasting success depends on sewage treatment and households changing how they dispose of waste.'
  },
  sources: [
    { t: 'Thesis on the Citarum Harum programme and water quality (IPB University repository)', org: 'IPB University', url: 'https://repository.ipb.ac.id/handle/123456789/171866', date: '2025' },
    { t: 'Rehabilitation of Citarum River Begins at Cisanti Lake', org: 'Kompas', url: 'https://www.kompas.id/baca/english/2018/02/03/rehabilitation-of-citarum-river-begins-at-cisanti-lake', date: '2018-02' },
    { t: 'A clean future for the world’s dirtiest river', org: 'Asian Development Bank', url: 'https://www.adb.org/news/clean-future-worlds-dirtiest-river', date: '' },
    { t: 'Citarum cascade reservoirs operation: support to water supply, drinking water and irrigation', org: 'Asian Development Bank (Development Asia)', url: 'https://events.development.asia/sites/default/files/materials/2013/12/201312-citarum-cascade-reservoirs-operation-support-water-supply-drinking-water-irrigation-and.pdf', date: '2013-12' },
    { t: 'Pollution Load Allocation on Water Pollution Control in the Citarum River', org: 'Journal of Engineering and Technological Sciences, Institut Teknologi Bandung', url: 'https://journals.itb.ac.id/index.php/jets/article/view/13646', date: '' },
    { t: 'Gov’t Issues Presidential Regulation on Funding to Tackle Pollution at Citarum River', org: 'Cabinet Secretariat of the Republic of Indonesia', url: 'https://setkab.go.id/en/govt-issues-presidential-regulation-on-funding-to-tackle-pollution-at-citarum-river/', date: '' },
    { t: 'Saving Citarum', org: 'Tempo', url: 'https://en.tempo.co/amp/918061/saving-citarum', date: '' },
    { t: 'Citarum water is safe for fish cultivation, irrigation: governor', org: 'Antara News', url: 'https://en.antaranews.com/news/197453/citarum-water-is-safe-for-fish-cultivation-irrigation-governor', date: '2021' },
    { t: 'Citarum back in spotlight for new ocean garbage', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/indonesia/2024/06/13/citarum-back-in-spotlight-for-new-ocean-garbage', date: '2024-06' },
    { t: 'Indonesia’s Citarum: the world’s most polluted river', org: 'The Diplomat', url: 'https://thediplomat.com/2018/04/indonesias-citarum-the-worlds-most-polluted', date: '2018-04' },
    { t: 'Citarum Increasingly Damaged', org: 'Kompas', url: 'https://www.kompas.id/baca/english/2018/01/04/citarum-increasingly-damaged', date: '2018-01' },
    { t: 'W. Java start restoring Citarum River upstream section', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/news/2013/11/12/w-java-start-restoring-citarum-river-upstream-section', date: '2013-11' },
    { t: 'Pollution flows freely in Indonesia’s rivers', org: 'Al Jazeera', url: 'https://www.aljazeera.com/amp/features/2013/11/21/pollution-flows-freely-in-indonesias-rivers', date: '2013-11' },
    { t: 'Toxic water: A river slowly poisoned by pollution', org: 'Yahoo News', url: 'https://news.yahoo.com/toxic-water-river-slowly-poisoned-080848936.html', date: '' },
    { t: 'Java communities rally as clock ticks on cleanup of world’s dirtiest river', org: 'Mongabay', url: 'https://news.mongabay.com/2022/08/java-communities-rally-as-clock-ticks-on-cleanup-of-worlds-dirtiest-river/', date: '2022-08' },
    { t: 'Indonesia cleaning the Citarum, the world’s dirtiest river', org: 'South China Morning Post (Post Magazine)', url: 'https://cdn4.i-scmp.com/magazines/post-magazine/long-reads/article/2180655/indonesia-cleaning-citarum-worlds-dirtiest-river', date: '2018' },
    { t: 'Govt steps up efforts to contain pollution', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/news/2018/01/13/govt-steps-efforts-contain-pollution', date: '2018-01' },
    { t: 'Garbage Cleaning in the BBS Batujajar Bridge Area Completed', org: 'West Java Provincial Government', url: 'https://jabarprov.go.id/en/berita/pembersihan-sampah-di-kawasan-jembatan-bbs-batujajar-tuntas-14451', date: '2024-07' },
    { t: 'Citarum Harum (programme book)', org: 'Satgas Citarum (Citarum Harum task force)', url: 'https://issuu.com/satgascitarum/docs/buku_citarum_harum_eng-final', date: '' },
    { t: 'The water quality of the Upper Citarum: applying the overall index of pollution, Said-WQI, and pollution index methods', org: 'PubMed Central (US National Library of Medicine)', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11787455/', date: '2025' }
  ],
  checked: ''
};

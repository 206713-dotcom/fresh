// Case study: pollution of the Citarum River, West Java, Indonesia, and the Citarum Harum programme (1.3.9, a polluted river).
GEO.cases['pollution-citarum'] = {
  facts: [
    { k: 'River', v: 'The Citarum, West Java, Indonesia (an MIC); it rises at Cisanti Lake on the slopes of Mount Wayang', s: [1] },
    { k: 'People', v: 'The basin supports about 28 million people (ADB)', s: [2] },
    { k: 'Importance', v: 'About 20% of Indonesia’s GDP and 80% of Jakarta’s surface water supply come from the basin (ADB)', s: [2] },
    { k: 'Dams', v: 'Three reservoirs in a cascade: Saguling, Cirata and Jatiluhur', s: [3] },
    { k: 'Main source', v: 'Household waste: about 83.5% of the pollution load in one study, industry about 6.6%', s: [4] },
    { k: 'Clean-up', v: 'Citarum Harum, set up by Presidential Regulation 15/2018 (March 2018), a seven-year programme to 2025', s: [5, 6] },
    { k: 'Water quality index', v: '33.43 points in 2018 (heavily polluted), 55 in 2020, said the West Java governor', s: [7] },
    { k: 'Rubbish, 2024', v: 'A floating mass of rubbish 3 km long, over 100 tonnes, near Batujajar (June 2024)', s: [8] }
  ],
  parts: [
    { h: 'The causes and impacts of pollution in a named river', items: [
      { t: '<b>Cause: household waste and sewage.</b> Millions of people live along the river, and many homes have no proper sewage treatment. One study found about 83.5% of the pollution load came from domestic waste.', s: [4, 2] },
      { t: '<b>Cause: factories.</b> In 2018 Kompas reported about 2,700 factories along the river, some 1,500 of them in and around Bandung, producing up to 2,800 tonnes of waste a day. Weak pollution controls let textile and other factories discharge toxic waste into the river.', s: [10, 12] },
      { t: '<b>Cause: farming.</b> In Pangalengan, many dairy farmers throw their cows’ waste into the Cisangkuy and Citarum rivers. In the upper basin, forest has been cleared for farming on steep slopes, and heavy rain erodes the soil into the river.', s: [10, 11] },
      { t: '<b>Cause: rubbish.</b> In June 2024 a floating mass of rubbish 3 km long and 60 m wide, weighing over 100 tonnes, built up near Batujajar. The acting governor blamed residents’ habit of throwing household waste into the river.', s: [8] },
      { t: '<b>Impact: health (social).</b> Skin irritation and breathing problems were reported to be widespread among people in Majalaya, the textile town on the upper river (2013).', s: [12] },
      { t: '<b>Impact: wildlife and farming (environmental and economic).</b> A professor’s research found that more than half of the 26 fish species recorded in the river in the 1980s had died out. In 2018 a rice farmer near Majalaya said his harvest had fallen sharply and that the polluted water left his rice grains hollow.', s: [13, 9] },
      { t: '<b>Impact: reservoirs and supply (long term).</b> Soil washed off farmland in the upper basin silts up the Saguling reservoir, shortening its working life. Jakarta depends on the basin for about 80% of its surface water.', s: [11, 2] }
    ] },
    { h: 'The strategies and techniques used to manage pollution levels in the river; including sustainable', items: [
      { t: '<b>Citarum Harum (2018).</b> Presidential Regulation 15/2018 created a task force, coordinated by a cabinet minister, to clean the river within seven years, with a goal of making the water drinkable by 2025.', s: [5, 6, 14] },
      { t: '<b>Using the army.</b> The river was split into sectors (23 in most reports), each run by the military, and soldiers removed rubbish and checked factories. This brought quick action, but in 2018 one colonel and his six men had 102 factories in their sector to watch, so many went long periods without a visit.', s: [13, 15] },
      { t: '<b>Controlling factories.</b> Factories were checked for wastewater treatment plants, and those found dumping waste could be sanctioned. But in 2022 waste from textile and garment factories was still reported flowing into tributaries near Bandung.', s: [16, 14] },
      { t: '<b>Cleaning rubbish.</b> In July 2024, 215 soldiers, police, government workers and local people cleared rubbish at the BBS bridge in Batujajar. This removes waste but does not stop people throwing more in.', s: [17, 8] },
      { t: '<b>Sustainable: replanting the upper basin.</b> Rehabilitation of the river began in 2018 at Cisanti Lake, the source, where bare slopes are being replanted. Trees hold the soil, so less sediment and farm waste reach the river, and it treats a cause rather than cleaning up afterwards.', s: [1] },
      { t: '<b>Sustainable: involving communities.</b> Local groups have been mobilised to keep the river clean and manage waste, because the programme was due to end in 2025 and lasting change depends on households changing how they handle waste.', s: [14] },
      { t: '<b>Evaluation.</b> The West Java government said the water quality index rose from 33.43 in 2018 to 55 in 2020, and the task force says the river has been “lightly polluted” since 2021. But a 2025 study of the upper river found it moderately to heavily polluted depending on the method, and a 2025 IPB University thesis found water quality in 2024 and 2025 ranged from lightly to heavily polluted. That is still far from the goal of drinkable water by 2025.', s: [7, 18, 19, 0] }
    ] }
  ],
  recall: [
    { q: 'How many people does the Citarum basin support?', a: 'About 28 million (ADB).', s: [2] },
    { q: 'What share of Jakarta’s surface water comes from the Citarum basin?', a: 'About 80% (ADB).', s: [2] },
    { q: 'What was the clean-up programme called, and which law set it up?', a: 'Citarum Harum; Presidential Regulation 15/2018.', s: [5, 6] },
    { q: 'What was the target of Citarum Harum?', a: 'Water clean enough to drink by 2025, within seven years.', s: [14] },
    { q: 'Into how many sectors was the river divided for the military clean-up?', a: '23 (in most reports).', s: [13] },
    { q: 'What was the water quality index in 2018 and 2020?', a: '33.43 in 2018, 55 in 2020.', s: [7] },
    { q: 'Which is the biggest source of the pollution load, according to one study?', a: 'Household (domestic) waste, about 83.5%.', s: [4] },
    { q: 'Name the three reservoirs on the Citarum.', a: 'Saguling, Cirata and Jatiluhur.', s: [3] }
  ],
  exam: {
    q: 'For a named example of a polluted river, describe the causes and impacts of the pollution and evaluate the strategies used to manage it. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer: causes and impacts are developed with figures and named places, and strategies are evaluated (what worked, what did not, and for whom), including a sustainable strategy.'],
      ['Level 2 (3–5 marks)', 'Developed points on causes, impacts and strategies with some detail of the named river, but evaluation is limited or one-sided.'],
      ['Level 1 (1–2 marks)', 'Simple statements that could apply to any river; no real evaluation.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'The Citarum River in West Java, Indonesia, an MIC, supports about 28 million people and supplies about 80% of Jakarta’s surface water. The biggest cause of pollution is household waste: one study found about 83.5% of the pollution load is domestic. About 2,700 factories line the river, some 1,500 around Bandung, and textile factories add toxic waste. Dairy farmers in Pangalengan throw cow waste into the river, and rubbish builds up, such as a 3 km floating mass near Batujajar in 2024. Skin irritation is widespread in Majalaya, more than half the river’s 26 fish species of the 1980s have died out, and farmers report poorer rice harvests.<br><br>In 2018 the government started Citarum Harum under Presidential Regulation 15/2018, aiming for drinkable water by 2025. The army ran 23 sectors, removed rubbish and checked factories. This brought fast action, but there were too few soldiers to watch every factory (one team of seven had 102), and textile waste was still reported in 2022. A more sustainable strategy is replanting the bare slopes near the source, which holds the soil and cuts sediment reaching the Saguling reservoir, and mobilising communities to manage waste, which can last after the programme ends.<br><br>The water quality index rose from 33.43 in 2018 to 55 in 2020, so the strategies helped. However, a 2025 study still found the upper river moderately to heavily polluted, far from the goal of drinkable water by 2025. The army clean-up treated symptoms; lasting success depends on sewage treatment and households changing how they dispose of waste.'
  },
  sources: [
    { t: 'Thesis on the Citarum Harum programme and water quality (IPB University repository)', org: 'IPB University', url: 'https://repository.ipb.ac.id/handle/123456789/171866', date: '2025' },
    { t: 'Rehabilitation of Citarum River Begins at Cisanti Lake', org: 'Kompas', url: 'https://www.kompas.id/baca/english/2018/02/03/rehabilitation-of-citarum-river-begins-at-cisanti-lake', date: '2018-02' },
    { t: 'A clean future for the world’s dirtiest river', org: 'Asian Development Bank', url: 'https://www.adb.org/news/clean-future-worlds-dirtiest-river', date: '2008-12' },
    { t: 'Citarum cascade reservoirs operation: support to water supply, drinking water and irrigation', org: 'Asian Development Bank (Development Asia)', url: 'https://events.development.asia/sites/default/files/materials/2013/12/201312-citarum-cascade-reservoirs-operation-support-water-supply-drinking-water-irrigation-and.pdf', date: '2013-12' },
    { t: 'Pollution Load Allocation on Water Pollution Control in the Citarum River', org: 'Journal of Engineering and Technological Sciences, Institut Teknologi Bandung', url: 'https://journals.itb.ac.id/index.php/jets/article/view/13646', date: '' },
    { t: 'Gov’t Issues Presidential Regulation on Funding to Tackle Pollution at Citarum River', org: 'Cabinet Secretariat of the Republic of Indonesia', url: 'https://setkab.go.id/en/govt-issues-presidential-regulation-on-funding-to-tackle-pollution-at-citarum-river/', date: '' },
    { t: 'Saving Citarum', org: 'Tempo', url: 'https://en.tempo.co/amp/918061/saving-citarum', date: '' },
    { t: 'Citarum water is safe for fish cultivation, irrigation: governor', org: 'Antara News', url: 'https://en.antaranews.com/news/197453/citarum-water-is-safe-for-fish-cultivation-irrigation-governor', date: '2021' },
    { t: 'Citarum back in spotlight for new ocean garbage', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/indonesia/2024/06/13/citarum-back-in-spotlight-for-new-ocean-garbage', date: '2024-06' },
    { t: 'Indonesia scrubbing the ‘world’s dirtiest river’', org: 'ABS-CBN News (AFP)', url: 'https://news.abs-cbn.com/overseas/03/02/18/indonesia-scrubbing-the-worlds-dirtiest-river', date: '2018-03' },
    { t: 'Citarum Increasingly Damaged', org: 'Kompas', url: 'https://www.kompas.id/baca/english/2018/01/04/citarum-increasingly-damaged', date: '2018-01' },
    { t: 'Erosi dan Sedimentasi di Daerah Aliran Sungai (DAS) Citarum Hulu dan Umur Operasional PLTA Saguling (Erosion and sedimentation in the upper Citarum basin and the working life of the Saguling hydropower plant)', org: 'Universitas Padjadjaran', url: 'https://journals.unpad.ac.id/bsc/article/download/8289/3836', date: '2013' },
    { t: 'Pollution flows freely in Indonesia’s rivers', org: 'Al Jazeera', url: 'https://www.aljazeera.com/amp/features/2013/11/21/pollution-flows-freely-in-indonesias-rivers', date: '2013-11' },
    { t: 'Toxic water: A river slowly poisoned by pollution', org: 'Yahoo News', url: 'https://news.yahoo.com/toxic-water-river-slowly-poisoned-080848936.html', date: '' },
    { t: 'Java communities rally as clock ticks on cleanup of world’s dirtiest river', org: 'Mongabay', url: 'https://news.mongabay.com/2022/08/java-communities-rally-as-clock-ticks-on-cleanup-of-worlds-dirtiest-river/', date: '2022-08' },
    { t: 'Indonesia cleaning the Citarum, the world’s dirtiest river', org: 'South China Morning Post (Post Magazine)', url: 'https://cdn4.i-scmp.com/magazines/post-magazine/long-reads/article/2180655/indonesia-cleaning-citarum-worlds-dirtiest-river', date: '2018' },
    { t: 'Govt steps up efforts to contain pollution', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/news/2018/01/13/govt-steps-efforts-contain-pollution', date: '2018-01' },
    { t: 'Garbage Cleaning in the BBS Batujajar Bridge Area Completed', org: 'West Java Provincial Government', url: 'https://jabarprov.go.id/en/berita/pembersihan-sampah-di-kawasan-jembatan-bbs-batujajar-tuntas-14451', date: '2024-07' },
    { t: 'Citarum Harum (programme book)', org: 'Satgas Citarum (Citarum Harum task force)', url: 'https://issuu.com/satgascitarum/docs/buku_citarum_harum_eng-final', date: '' },
    { t: 'The water quality of the Upper Citarum: applying the overall index of pollution, Said-WQI, and pollution index methods', org: 'PubMed Central (US National Library of Medicine)', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11787455/', date: '2025' }
  ],
  checked: 'Checked 2026-12-13: 34 claims checked; removed unsupported figures (47% of factories treated waste, 8,000 cows and 200 t of manure a day, 45-degree slopes, Saguling life 25–50 years, 116,025 plants, 227,000 ha, lead in the water, 10 to 2–3 fish species); fish loss restated as over half of 26 species (Yahoo); rice harvest re-sourced to AFP; 102-factory sector re-pointed to Yahoo; replaced two unverified sources; dated the ADB release.'
};

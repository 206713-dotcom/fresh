// Case study: the Netherlands, climate change in a low-lying delta country (an HIC), today (5.3.3)
GEO.cases['climate-netherlands'] = {
  facts: [
    { k: 'Where', v: 'A low-lying country on the North Sea, on the deltas of the Rhine and the Meuse', s: [0, 5] },
    { k: 'Below sea level', v: 'About 26% of the country (AFP, 2015)', s: [0] },
    { k: 'At risk of flooding', v: 'About 60% of the land (AFP, 2015)', s: [0] },
    { k: 'Sea level by 2100', v: '26–73 cm higher than at the start of this century with low emissions, 59–124 cm with high emissions (KNMI, 2023); up to 2.5 m cannot be fully ruled out if the Antarctic ice sheet becomes unstable, though KNMI calls this very unlikely', s: [2, 1] },
    { k: 'Weather', v: 'Wetter winters, drier summers and heavier downpours expected (KNMI, 2023)', s: [2] },
    { k: 'Limburg floods', v: 'July 2021; damage estimated at €350–600 million, mostly in the Geul valley (TU Delft-led study)', s: [11] },
    { k: 'Delta Programme cost', v: 'About €38 billion (give or take €4 billion) of measures needed 2015–2050, against a budget of about €29 billion (Delta Programme 2026); the Delta Fund page gives €30.8 billion needed and €27.4 billion available to 2050', s: [3, 19] },
    { k: 'Emissions target', v: 'At least 55% below 1990 levels by 2030 (raised from 49% in 2023) and net zero by 2050 (Climate Act)', s: [15] },
    { k: 'Room for the River', v: 'Measures at 34 places along the rivers, 2006–2019, costing €2.3 billion (Rijkswaterstaat)', s: [6] }
  ],
  parts: [
    { h: 'The impacts of climate change', items: [
      { t: '<b>A country below the sea.</b> About 26% of the Netherlands is below sea level and about 60% of its land is at risk of flooding, so a higher sea and bigger river floods threaten most of its people and its economy.', s: [0] },
      { t: '<b>Rising sea level.</b> The sea is rising while the land is sinking. KNMI’s 2023 scenarios show the sea along the Dutch coast rising by 59–124 cm by 2100 with high emissions (26–73 cm with low emissions), and KNMI said a rise of up to 2.5 m cannot be fully ruled out if the Antarctic ice sheet becomes unstable, though it is very unlikely.', s: [1, 2] },
      { t: '<b>More extreme weather.</b> KNMI’s 2023 scenarios expect wetter winters, drier summers and more intense downpours, so the country must cope with both too much and too little water.', s: [2] },
      { t: '<b>River floods (July 2021).</b> Extreme rain flooded the Geul and Meuse valleys in Limburg. A TU Delft-led study estimated the damage at €350–600 million. In Valkenburg about 2,300 homes were damaged and about 700 families needed somewhere else to live.', s: [11, 12] },
      { t: '<b>Drought (2018).</b> By 1 July 2018 the rainfall shortage had reached 155 mm, putting 2018 among the driest 5% of years since records began in 1906. The damage across all sectors was estimated by Ecorys at €450 million to €2.08 billion.', s: [14, 13] },
      { t: '<b>Rising costs.</b> In 2026 the Delta Commissioner warned that spending on flood defences, fresh water and climate-proofing, about 1% of GDP (just over €11 billion a year), needs to rise to at least 2%.', s: [4] }
    ] },
    { h: 'The responses to climate change', items: [
      { t: '<b>The Delta Programme.</b> A national programme, paid for by the Delta Fund, plans flood safety, fresh water supply and spatial adaptation (making towns and land use cope with heat, drought and heavy rain) for the decades ahead.', s: [18, 3] },
      { t: '<b>Planning with scenarios.</b> The KNMI’s 2023 climate scenarios, from low to high emissions, are used so that defences can be planned for a range of futures, including a fast rise in sea level.', s: [2, 1] },
      { t: '<b>Paying for it.</b> The Delta Programme 2026 estimated the measures will cost about €38 billion between 2015 and 2050 (give or take €4 billion), but only about €29 billion is budgeted. The government’s Delta Fund page gives a smaller gap: €30.8 billion needed and €27.4 billion available to 2050.', s: [3, 19] },
      { t: '<b>Cutting emissions by law.</b> The Climate Act of 2019 sets targets; in 2023 the 2030 target was raised from 49% to 55% below 1990 levels, with net zero greenhouse gas emissions by 2050.', s: [15] },
      { t: '<b>The courts.</b> In the Urgenda case the Supreme Court ruled on 20 December 2019 that the government must cut emissions by at least 25% below 1990 levels by the end of 2020.', s: [16] },
      { t: '<b>Rivers.</b> After high river levels in the 1990s, the Room for the River programme gave the rivers more space at 34 places along the Rhine branches (IJssel, Waal, Lower Rhine and Lek) between 2006 and 2019.', s: [6, 11] }
    ] },
    { h: 'The strategies and techniques being used to manage climate change; including sustainable', items: [
      { t: '<b>Storm surge barrier (hard engineering).</b> The Maeslantkering, part of the Delta Works, guards Rotterdam. It closes automatically when a surge of 3 m above normal sea level is expected, and it is built to withstand a surge of 5 m above NAP (about average sea level). It first closed for a storm on 8 November 2007 and is tested every year.', s: [5] },
      { t: '<b>Evaluation of hard engineering.</b> Barriers and dykes give a very high level of safety to cities and ports, but they are expensive to build and keep up. The Delta Programme 2026 put the gap between what is needed and what is budgeted to 2050 at about €9 billion.', s: [3, 4] },
      { t: '<b>Room for the River (sustainable).</b> Instead of only building higher dykes, dykes were moved back, side channels dug and floodplains lowered so floodwater has space. At Nijmegen the dyke was moved 350 m inland to make a side channel of the Waal, lowering high-water levels at Nijmegen by about 35 cm (the design aim was about 27 cm). It is sustainable because it works with the river’s natural floodplain instead of only fighting it with ever higher walls. The whole programme cost €2.3 billion.', s: [6, 7] },
      { t: '<b>Evaluation of Room for the River.</b> It lowered flood levels in the places it was built, but it covers the main rivers, not small streams such as the Geul, which flooded badly in 2021.', s: [7, 11] },
      { t: '<b>The Sand Motor (sustainable).</b> In 2011, 21.5 million m³ of sand was placed on the coast just south of The Hague. Waves and currents spread it along the coast, building up the shore to the north and south. It is a “building with nature” method: waves and currents do the work instead of machines.', s: [8, 9, 10] },
      { t: '<b>Evaluation of the Sand Motor.</b> One big deposit replaces many small ones (the coast otherwise needs 300,000 to 500,000 m³ of sand a year), but its builders say that, for flood protection alone, regular small nourishments might cost less. It is a trial, so its long-term value is still being measured.', s: [10] },
      { t: '<b>Mitigation and its evaluation.</b> The Urgenda ruling forced cuts, and the 25% target for 2020 was met, but activists said this was partly a coincidence caused by the COVID-19 pandemic. The Climate Act’s stronger 2030 target of 55% shows rising ambition, but meeting it still depends on future policies.', s: [17, 15] }
    ] }
  ],
  recall: [
    { q: 'What share of the Netherlands is below sea level?', a: 'About 26% (about 60% is at risk of flooding).', s: [0] },
    { q: 'How much higher could the sea be along the Dutch coast by 2100 with high emissions (KNMI, 2023)?', a: '59–124 cm (up to 2.5 m cannot be fully ruled out if the Antarctic ice sheet becomes unstable).', s: [2] },
    { q: 'At what expected surge does the Maeslantkering close?', a: '3 m above normal sea level at Rotterdam.', s: [5] },
    { q: 'How much did Room for the River cost, and at how many places?', a: '€2.3 billion at 34 places (2006–2019).', s: [6] },
    { q: 'How much sand went into the Sand Motor in 2011?', a: '21.5 million m³.', s: [8, 9] },
    { q: 'What was the estimated damage of the July 2021 Limburg floods?', a: '€350–600 million.', s: [11] },
    { q: 'What is the 2030 emissions target in the Climate Act?', a: 'At least 55% below 1990 levels (net zero by 2050).', s: [15] },
    { q: 'What did the Supreme Court order in the Urgenda case (December 2019)?', a: 'A cut of at least 25% below 1990 levels by the end of 2020.', s: [16] }
  ],
  exam: {
    q: 'For a named country or region, describe the responses to climate change and evaluate the strategies and techniques being used to manage it. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer. Responses and strategies are developed with accurate detail, and evaluated: what worked, what did not, and for whom. A sustainable strategy is identified and explained.'],
      ['Level 2 (4–5 marks)', 'Developed points on responses and strategies, with some place detail, but evaluation is limited or one part is thin.'],
      ['Level 1 (1–3 marks)', 'Simple statements about managing climate change that could apply anywhere; no named place or detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'In the Netherlands about 26% of the land is below sea level and about 60% is at risk of flooding. KNMI says the sea could be 59–124 cm higher by 2100 with high emissions, with wetter winters and drier summers. The government responds through the Delta Programme, paid for by the Delta Fund, which plans flood safety, fresh water and adaptation. Hard engineering protects the cities: the Maeslantkering barrier closes automatically when a surge of 3 m is expected at Rotterdam. It gives a very high level of safety to the port, but such defences are costly, and the Delta Programme 2026 says measures to 2050 need about €38 billion while only about €29 billion is budgeted. More sustainable methods work with nature. Room for the River gave rivers space at 34 places for €2.3 billion; at Nijmegen the dyke moved 350 m inland, lowering flood levels by about 35 cm. It worked on the big rivers, but small streams such as the Geul still flooded in 2021, causing €350–600 million of damage. The Sand Motor of 2011 placed 21.5 million m³ of sand that waves spread along the coast, building up the shore, though regular small nourishments might be cheaper for flood safety alone. For mitigation, the Climate Act aims for a 55% cut by 2030 and net zero by 2050, and the Urgenda court case forced a 25% cut by 2020. That target was met, but partly because of the pandemic. Overall the Netherlands is well protected, but the rising cost is the main weakness.'
  },
  sources: [
    { t: 'The Netherlands: the safest delta in the world', org: 'Phys.org (AFP)', url: 'https://phys.org/news/2015-10-netherlands-safest-delta-world.amp', date: '2015-10' },
    { t: 'What’s happening with sea level rise?', org: 'Delta Programme (Government of the Netherlands)', url: 'https://english.deltaprogramma.nl/delta-programme/question-and-answer/what-is-the-situation-regarding-the-rising-sea-level' },
    { t: 'Nieuwe KNMI-klimaatscenario’s: ‘Nederland moet zich voorbereiden op zwaardere weersextremen’', org: 'KNMI (Royal Netherlands Meteorological Institute)', url: 'https://www.knmi.nl/over-het-knmi/nieuws/knmi23klimaatscenario-s', date: '2023-10' },
    { t: 'Delta Programme 2026', org: 'Delta Commissioner (Government of the Netherlands)', url: 'https://dp2026.deltaprogramma.nl/en', date: '2025-09' },
    { t: 'Netherlands must double water spending, Delta Commissioner warns', org: 'DutchNews.nl', url: 'https://www.dutchnews.nl/2026/09/netherlands-must-double-water-spending-delta-commissioner-warns/', date: '2026-09' },
    { t: 'Maeslant Barrier', org: 'Rijkswaterstaat', url: 'https://www.rijkswaterstaat.nl/en/projects/iconic-structures/maeslant-barrier' },
    { t: 'Room for the River', org: 'Rijkswaterstaat', url: 'https://www.rijkswaterstaat.nl/english/about-us/gems-of-rijkswaterstaat/room-for-the-river' },
    { t: 'Room for the River Waal: protecting the city of Nijmegen', org: 'Climate-ADAPT (European Environment Agency)', url: 'https://climate-adapt.eea.europa.eu/en/metadata/case-studies/room-for-the-river-waal-2013-protecting-the-city-of-nijmegen' },
    { t: 'Sand Motor: building with nature solution to improve coastal protection along Delfland coast', org: 'Climate-ADAPT (European Environment Agency)', url: 'https://climate-adapt.eea.europa.eu/en/metadata/case-studies/sand-motor-2013-building-with-nature-solution-to-improve-coastal-protection-along-delfland-coast-the-netherlands' },
    { t: 'Earth Surface Dynamics, volume 7, page 129 (2019)', org: 'Copernicus Publications (European Geosciences Union)', url: 'https://esurf.copernicus.org/articles/7/129/2019/', date: '2019' },
    { t: 'Sand Motor – Delfland', org: 'EcoShape (Building with Nature)', url: 'https://www.ecoshape.org/en/?p=3408' },
    { t: 'High water in Limburg during the summer of 2021 more drastic than river floods in 1993 and 1995', org: 'TU Delft', url: 'https://www.tudelft.nl/en/2021/citg/high-water-limburg-summer-2021-more-drastic-than-river-floods-in-1993-and-1995', date: '2021' },
    { t: 'Flood damage in Valkenburg estimated at €400 million; 700 families displaced', org: 'NL Times', url: 'https://nltimes.nl/2021/07/21/flood-damage-valkenburg-estimated-eu400-million-700-families-displaced', date: '2021-07' },
    { t: 'Environmental Research Letters article (2020) citing the Ecorys (2018) estimate of 2018 drought damage in the Netherlands', org: 'IOP Publishing', url: 'https://iopscience.iop.org/article/10.1088/1748-9326/ab97ca', date: '2020' },
    { t: '2018 in top 5 pct of Netherlands’ driest years', org: 'NL Times', url: 'https://nltimes.nl/2018/07/02/2018-top-5-pct-netherlands-driest-years', date: '2018-07' },
    { t: 'Nationale afspraken en wetgeving klimaatmitigatie', org: 'IPLO (Government of the Netherlands information point)', url: 'https://iplo.nl/thema/klimaatverandering/klimaatwetgeving/nationale-afspraken-wetgeving-klimaatmitigatie/' },
    { t: 'Supreme Court upholds Urgenda ruling: Dutch state must cut pollution', org: 'DutchNews.nl', url: 'https://www.dutchnews.nl/2019/12/supreme-court-upholds-urgenda-ruling-dutch-state-must-cut-pollution', date: '2019-12' },
    { t: 'Court-ordered climate goal reached; coincidence due to pandemic, activists say', org: 'NL Times', url: 'https://nltimes.nl/node/56910' },
    { t: 'Delta Programme', org: 'Government of the Netherlands', url: 'https://www.government.nl/topics/delta-programme' },
    { t: 'Delta Fund', org: 'Delta Programme (Government of the Netherlands)', url: 'https://english.deltaprogramma.nl/delta-programme/delta-fund' }
  ],
  checked: ''
};

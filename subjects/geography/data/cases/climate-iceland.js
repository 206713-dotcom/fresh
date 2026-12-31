// Case study: Iceland, climate change on a warming island of glaciers (an HIC), today (5.3.3)
GEO.cases['climate-iceland'] = {
  facts: [
    { k: 'Where', v: 'An HIC island in the North Atlantic, just south of the Arctic Circle; glaciers cover about a tenth of it', s: [4] },
    { k: 'Warming', v: 'About 1 °C per century since the early 1900s, but 0.47 °C per decade from 1980 to the late 2010s, almost three times the global average (the Met Office’s 2018 report says about half of that was natural variation). 2025 was the warmest year on record', s: [2, 3, 39] },
    { k: 'Glaciers', v: 'About 10,400 km² in 2019: about 750 km² lost since 2000 and over 2,200 km² since the late 1800s', s: [0] },
    { k: 'Small glaciers gone', v: 'About 70 since 2000', s: [1] },
    { k: 'Land rising', v: 'About 1 cm a year near Vatnajökull, because the ice pressing it down is melting', s: [2, 5] },
    { k: 'Seyðisfjörður, December 2020', v: '569 mm of rain in five days, a record for Iceland, then landslides that damaged or destroyed more than 10 buildings', s: [6] },
    { k: 'Emissions targets', v: 'A 41% cut by 2030 and 50–55% by 2035 (from 2005 levels, in sectors such as transport, farming, fishing and waste), and carbon neutral by 2040', s: [7, 8] },
    { k: 'Clean energy', v: 'Virtually all electricity comes from hydropower and geothermal energy, and about 90% of home heating is geothermal', s: [9, 10] }
  ],
  parts: [
    { h: 'The impacts of climate change', items: [
      { t: '<b>Melting glaciers (environmental).</b> Iceland’s glaciers lost about 750 km², about 7% of their area, between 2000 and 2019, and about 70 small glaciers have gone since 2000. Okjökull lost its glacier status in 2014, and a memorial plaque was put up in 2019. In about 200 years only small ice caps may be left on the highest mountains.', s: [0, 11, 1, 37, 4] },
      { t: '<b>Rising land (economic).</b> As the heavy ice melts, the land under it rises (isostatic rebound), by about 1 cm a year near the Vatnajökull ice cap. At the fishing town of Höfn less seawater now flows in and out of the harbour to flush out sediment, so the channel is getting shallower and harder for boats to use.', s: [2, 5, 12] },
      { t: '<b>Landslides and floods (social).</b> Heavy downpours and thawing permafrost raise the risk of landslides. In December 2020, 569 mm of rain fell on Seyðisfjörður in five days. Landslides damaged or destroyed more than 10 buildings and 581 people, most of the town, had to leave their homes, but nobody was killed. One storm cannot be blamed on climate change alone, but scientists say this risk is growing.', s: [6, 36, 13, 2] },
      { t: '<b>Changing fisheries (economic).</b> Since the early 2000s capelin, one of Iceland’s most valuable fish exports, have moved their feeding grounds from north of Iceland towards East Greenland, and scientists say changing sea conditions helped cause this. A good capelin season is worth ISK 20–50 billion in exports, so a poor one hurts fishing towns.', s: [14, 15, 16] },
      { t: '<b>Some benefits.</b> Warmer seas have helped bring mackerel into Icelandic waters, more land is warm enough to grow barley, and extra meltwater gives hydropower stations more water for now.', s: [17, 18, 19] }
    ] },
    { h: 'The responses to climate change', items: [
      { t: '<b>Law and targets.</b> The Climate Act says Iceland must be carbon neutral by 2040. In September 2025 the government set a 2030 target of a 41% cut and a 2035 target of 50–55%, both from 2005 levels.', s: [7, 8] },
      { t: '<b>Climate Action Plan (2024).</b> The government’s plan for cutting emissions has 150 actions: 92 climate actions and 58 related projects.', s: [20, 21] },
      { t: '<b>Adaptation plan (2025).</b> Iceland published its first national plan for adapting to climate change in late 2025. It covers monitoring, responding to and assessing the effects on nature, society and infrastructure.', s: [22, 23] },
      { t: '<b>After the 2020 landslides.</b> 581 people were moved out of their homes in Seyðisfjörður. Instruments on the slopes now measure ground movement and water pressure, so that people can be warned and evacuated in time.', s: [36, 24] },
      { t: '<b>Clean energy.</b> Iceland had already moved its electricity and district heating to renewable energy before 2005, so its cuts now have to come from harder areas such as transport, fishing and farming.', s: [8, 25] }
    ] },
    { h: 'The strategies and techniques being used to manage climate change; including sustainable', items: [
      { t: '<b>Renewable energy (sustainable mitigation).</b> Hydropower and geothermal energy give virtually all of Iceland’s electricity, and geothermal water heats about 90% of homes. It is sustainable because the energy is renewable and replaces fossil fuels.', s: [9, 10] },
      { t: '<b>Turning CO₂ into stone (Carbfix).</b> At the Hellisheiði geothermal power station, CO₂ is dissolved in water and pumped into basalt rock. In the 2012 trial over 95% turned to stone within two years. It stores about 12,000 tonnes a year from the power station, about 30% of the station’s CO₂.', s: [26, 27] },
      { t: '<b>Evaluation of carbon capture.</b> The storage is permanent, but it is small: 12,000 tonnes is under 1% of the 1.83 million tonnes Iceland aims to emit in its target sectors in 2030. The Mammoth plant, opened in 2024 to take up to 36,000 tonnes a year from the air, had captured only about 750 tonnes in its first ten months according to its owner, and about 105 tonnes according to the Icelandic newspaper Heimildin, which used the independent checker’s data.', s: [27, 7, 28, 29, 30] },
      { t: '<b>Restoring wetlands (sustainable).</b> Over 33,000 km of ditches were dug to drain wetlands, and the drained peat gives off CO₂. Filling the ditches keeps the carbon in the ground and brings back habitats. A programme on five state-owned farms will restore 225 hectares.', s: [31, 32] },
      { t: '<b>Evaluation of wetland restoration.</b> It stores carbon and helps wildlife at the same time, but it is far too slow: only about 0.5% of damaged wetlands had been restored by 2025, against a government aim of 1.9% by 2026.', s: [31] },
      { t: '<b>Adapting hydropower.</b> The national power company checks its climate trends every five years and plans for more meltwater. The design of its new underground station, Búrfell II (opened 2018), was raised from 70 MW to 100 MW. This makes good use of the extra water, but the meltwater is expected to peak later this century and then fall as the glaciers shrink.', s: [19, 33, 18, 38] },
      { t: '<b>Barriers (hard engineering).</b> Three large avalanche barriers were built above the north side of Seyðisfjörður between 2022 and 2026. They protect homes there, but work on the debris-flow (landslide) defences for the southern side is only hoped to start in 2027.', s: [34, 35] },
      { t: '<b>Evaluation of the adaptation plan.</b> Iceland’s Climate Council called it a step in the right direction, but said it is mostly about research and monitoring and does too little to make communities less vulnerable.', s: [40] },
      { t: '<b>Overall evaluation.</b> Iceland’s electricity and heating are almost completely clean, but it is not on track: the government’s own forecast in 2025 was a 28% cut by 2030, not 41%. It also cannot save its glaciers alone, because their future depends on the whole world’s emissions.', s: [7, 9, 10] }
    ] }
  ],
  recall: [
    { q: 'How much glacier area did Iceland lose between 2000 and 2019?', a: 'About 750 km² (about 7%).', s: [0, 11] },
    { q: 'How fast is the land rising near Vatnajökull, and why?', a: 'About 1 cm a year, because the melting ice no longer presses it down.', s: [2, 5] },
    { q: 'What happened at Seyðisfjörður in December 2020?', a: '569 mm of rain in five days, then landslides that damaged or destroyed more than 10 buildings. 581 people were evacuated and nobody was killed.', s: [6, 36] },
    { q: 'By when must Iceland be carbon neutral?', a: '2040.', s: [8] },
    { q: 'What is the 2030 emissions target, and what does the government forecast?', a: 'A 41% cut from 2005 levels; the forecast is only 28%.', s: [7] },
    { q: 'What does Carbfix do at Hellisheiði?', a: 'Dissolves CO₂ in water and pumps it into basalt, where it turns to stone (over 95% within two years in the 2012 trial).', s: [26] },
    { q: 'What share of damaged wetlands had been restored by 2025, against what aim for 2026?', a: 'About 0.5%, against 1.9%.', s: [31] },
    { q: 'Name one benefit of warming for Iceland.', a: 'Mackerel in its waters, more land for barley, or more meltwater for hydropower (for now).', s: [17, 18, 19] }
  ],
  exam: {
    q: 'For a named country or region, describe the impacts of climate change and evaluate the strategies and techniques being used to manage it. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer. Impacts and strategies are developed with accurate detail, and evaluated: what works, what does not, and why. A sustainable strategy is identified and explained.'],
      ['Level 2 (3–5 marks)', 'Developed points on impacts and strategies, with some place detail, but evaluation is limited or one part is thin.'],
      ['Level 1 (1–2 marks)', 'Simple statements such as “the ice is melting” that could apply anywhere; no named place or detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Iceland, an HIC in the North Atlantic, has warmed quickly since 1980, and 2025 was its warmest year on record. Its glaciers lost about 750 km² between 2000 and 2019, and about 70 small glaciers have disappeared. As the ice melts, the land near Vatnajökull rises by about 1 cm a year, so the harbour at the fishing town of Höfn is getting shallower. Heavy rain also brings landslides: in December 2020, 569 mm fell on Seyðisfjörður in five days and more than 10 buildings were damaged or destroyed. The most successful strategy is renewable energy. Hydropower and geothermal energy provide virtually all electricity, and about 90% of homes are heated by geothermal water. This is sustainable because it replaces fossil fuels and will not run out. At Hellisheiði, Carbfix pumps CO₂ into basalt, where it turns to stone. The storage is permanent, but at about 12,000 tonnes a year it is too small to make a big difference. Restoring drained wetlands is also sustainable, because it keeps carbon in the ground and brings back habitats, but only about 0.5% of damaged wetlands had been restored by 2025, against an aim of 1.9% by 2026. To adapt, three avalanche barriers were built above the north side of Seyðisfjörður by 2026, but the southern side is still waiting for its landslide defences. Overall Iceland has clean electricity and heating, but transport, fishing and farming are harder to change: it aims to cut emissions by 41% by 2030, yet its own forecast is only 28%. Even if it succeeds, its glaciers depend on what the rest of the world does.'
  },
  sources: [
    { t: 'A national glacier inventory and variations in glacier extent in Iceland from the Little Ice Age maximum to 2019', org: 'Jökull (Iceland Glaciological Society)', url: 'https://jokull.jorfi.is/articles/jokull2020.70/jokull2020.70.001.pdf', date: '2020' },
    { t: 'Glacier melting: why Iceland is becoming a glacier graveyard', org: 'SWI swissinfo.ch', url: 'https://www.swissinfo.ch/eng/climate-solutions/iceland-is-becoming-a-glacier-graveyard/89399206', date: '2025' },
    { t: 'Recent climate change in Iceland (EGU24-17206)', org: 'European Geosciences Union', url: 'https://meetingorganizer.copernicus.org/EGU24/EGU24-17206.html', date: '2024' },
    { t: 'Climate Report', org: 'Icelandic Meteorological Office', url: 'https://en.vedur.is/climatology/iceland/climate-report', date: '2018' },
    { t: 'Melting glaciers', org: 'Vatnajökull National Park', url: 'https://www.vatnajokulsthjodgardur.is/en/melting-glaciers/um-horfandi-jokla' },
    { t: 'Land Rising Due to Melting Glaciers', org: 'Iceland Review', url: 'https://www.icelandreview.com/news/land-rising-due-to-melting-glaciers/' },
    { t: 'The landslide in Seyðisfjörður is the largest landslide to have damaged an urban area in Iceland', org: 'Icelandic Meteorological Office', url: 'https://en.vedur.is/about-imo/news/the-landslide-in-seydisfjordur-is-the-largest-landslide-to-have-damaged-an-urban-area-in-iceland', date: '2020-12' },
    { t: 'Revision of Iceland’s 2030 Nationally Determined Contribution', org: 'Government of Iceland (UNFCCC)', url: 'https://unfccc.int/sites/default/files/2025-09/Icelands%20NDC%202030%20-%20Revision.pdf', date: '2025-09' },
    { t: 'Iceland’s 2035 Nationally Determined Contribution', org: 'Government of Iceland (UNFCCC)', url: 'https://unfccc.int/sites/default/files/2025-09/Iceland%27s%202035%20NDC.pdf', date: '2025-09' },
    { t: 'OECD Economic Surveys: Iceland 2025, Powering the electricity sector in the face of climate change', org: 'OECD', url: 'https://www.oecd.org/en/publications/oecd-economic-surveys-iceland-2025_890dbe05-en/full-report/powering-the-electricity-sector-in-the-face-of-climate-change_d6d2a4b9.html', date: '2025' },
    { t: 'Renewable energy sources: Iceland', org: 'European Environment Agency', url: 'https://www.eea.europa.eu/en/europe-environment-2025/countries/iceland/renewable-energy-sources/', date: '2025' },
    { t: 'Iceland’s glaciers lose 750 km² in 20 years', org: 'Phys.org (AFP)', url: 'https://phys.org/news/2021-05-iceland-glaciers-km2-years.pdf', date: '2021-05' },
    { t: 'As glaciers melt, ‘Land of Fire and Ice’ watches its history seep away', org: 'Malay Mail', url: 'https://www.malaymail.com/news/life/2017/08/10/as-glaciers-melt-land-of-fire-and-ice-watches-its-history-seep-away/1439741', date: '2017-08' },
    { t: '“We Must Adapt”: authors of Iceland’s new climate report', org: 'Iceland Review', url: 'https://www.icelandreview.com/news/we-must-adapt-authors-of-icelands-new-climate-report/', date: '2023' },
    { t: 'Altered capelin behaviour because of climate change', org: 'Marine and Freshwater Research Institute, Iceland', url: 'https://www.hafogvatn.is/en/about/news-announcements/altered-capelin-behaviour-because-of-climate-change' },
    { t: 'Climate driven response of the Iceland–East Greenland–Jan Mayen capelin distribution', org: 'Fisheries Oceanography (DTU)', url: 'https://orbit.dtu.dk/en/publications/climate-driven-response-of-the-iceland-east-greenland-jan-mayen-c/', date: '2025' },
    { t: 'Icelandic fisheries risk zero capelin catch for the second year in a row', org: 'Nordic Labour Journal', url: 'https://www.nordiclabourjournal.org/icelandic-fisheries-risk-zero-capelin-catch-for-the-second-year-in-a-row/', date: '2025' },
    { t: 'The Fish That Ate an Agreement: How Migrating Mackerel Undermine International Fisheries Cooperation', org: 'Carnegie Endowment for International Peace', url: 'https://carnegieendowment.org/research/2023/07/the-fish-that-ate-an-agreement-how-migrating-mackerel-undermine-international-fisheries-cooperation', date: '2023-07' },
    { t: 'Iceland’s Sixth National Communication and First Biennial Report', org: 'Government of Iceland (UNFCCC)', url: 'https://unfccc.int/sites/default/files/resource/nc6_br1_isl.pdf', date: '2014' },
    { t: 'Hydropower expansion and improved management in response to increased glacier melt in Iceland', org: 'Climate-ADAPT (European Environment Agency)', url: 'https://climate-adapt.eea.europa.eu/en/metadata/case-studies/hydropower-expansion-and-improved-management-in-response-to-increased-glacier-melt-in-iceland' },
    { t: 'Climate Change', org: 'Government of Iceland', url: 'https://www.government.is/topics/environment-climate-and-nature-protection/climate-change/' },
    { t: 'Óskað eftir umsögnum við uppfærða aðgerðaáætlun í loftslagsmálum', org: 'Government of Iceland', url: 'https://www.stjornarradid.is/efst-a-baugi/frettir/stok-frett/2024/08/26/Oskad-eftir-umsognum-vid-uppfaerda-adgerdaaaetlun-i-loftslagsmalum/', date: '2024-08' },
    { t: 'Climate plans', org: 'Loftslagsráð (Icelandic Climate Council)', url: 'https://loftslagsrad.is/climate-action-plans/' },
    { t: 'Agricultural Policy Monitoring and Evaluation 2026: Iceland', org: 'OECD', url: 'https://www.oecd.org/en/publications/agricultural-policy-monitoring-and-evaluation-2026_2c7f3be1-en/full-report/iceland_fab5522f.html', date: '2026' },
    { t: 'Risk of Landslides Returns to Seyðisfjörður', org: 'Iceland Review', url: 'https://www.icelandreview.com/news/society/risk-of-landslides-returns-to-seydisfjordur/' },
    { t: 'Iceland Aims to Cut Emissions by Over 50% by 2035', org: 'Iceland Review', url: 'https://www.icelandreview.com/news/iceland-aims-to-cut-emissions-by-over-50-by-2035/', date: '2025' },
    { t: 'Proven', org: 'Carbfix', url: 'https://www.carbfix.com/proven' },
    { t: 'Silverstone: mimicking nature to transform CO₂ into stone', org: 'European Climate, Infrastructure and Environment Executive Agency', url: 'https://cinea.ec.europa.eu/featured-projects/silverstone-mimicking-nature-transform-co2-stone_en' },
    { t: 'Climeworks switches on world’s largest direct air capture plant', org: 'Climeworks', url: 'https://climeworks.com/press-release/climeworks-switches-on-worlds-largest-direct-air-capture-plant-mammoth', date: '2024-05' },
    { t: 'Why Swiss carbon-removal start-up Climeworks faces serious headwinds', org: 'SWI swissinfo.ch', url: 'https://www.swissinfo.ch/eng/climate-solutions/why-swiss-carbon-removal-start-up-climeworks-faces-serious-headwinds/89386618', date: '2025' },
    { t: 'Climeworks’ capture fails to cover its own emissions', org: 'Heimildin', url: 'https://heimildin.is/grein/24581/climeworks-capture-fails-to-cover-its-own-emissions/', date: '2025-05' },
    { t: 'Climate Report Calls for Urgent Action to Restore Iceland’s Wetlands', org: 'Iceland Review', url: 'https://www.icelandreview.com/news/climate-report-calls-for-urgent-action-to-restore-icelands-wetlands/' },
    { t: 'Iceland Begins Restoring 225 Hectares of State-Owned Wetlands', org: 'Iceland Review', url: 'https://www.icelandreview.com/news/iceland-restores-225-hectares-state-wetlands/', date: '2026' },
    { t: 'Búrfell II Power Station', org: 'Landsvirkjun (National Power Company of Iceland)', url: 'https://www.landsvirkjun.com/powerstations/burfell-ii/information' },
    { t: 'Third Avalanche Barrier Completed Above Seyðisfjörður', org: 'Iceland Review', url: 'https://www.icelandreview.com/news/seydisfjordur-third-avalanche-barrier-completed-2026/', date: '2026-11' },
    { t: 'Seyðisfjörður completes northern phase of landslide barrier work', org: 'Daily Northern', url: 'https://www.dailynorthern.com/38161/seydisfjordur-completes-northern-phase-of-landslide-barrier-work/', date: '2026' },
    { t: 'Seyðisfjörður Mudslides: Hundreds Displaced, Hope to Return By Christmas', org: 'Iceland Review', url: 'https://www.icelandreview.com/news/society/seydisfjordur-mudslides-hundreds-displaced-hope-to-return-by-christmas/', date: '2020-12' },
    { t: 'Iceland commemorates glacier lost to climate change', org: 'RTÉ', url: 'https://www.rte.ie/news/world/2019/0818/1069516-iceland-lost-glacier/', date: '2019-08' },
    { t: 'Green Energy Is Getting a Boost from Iceland’s Melting Ice', org: 'Scientific American', url: 'https://www.scientificamerican.com/article/green-energy-is-getting-a-boost-from-icelands-melting-ice/' },
    { t: 'The weather in Iceland in 2025', org: 'Icelandic Meteorological Office', url: 'https://en.vedur.is/about-imo/news/the-weather-in-iceland-in-2025', date: '2026' },
    { t: 'Álit Loftslagsráðs á aðlögunaráætlun (opinion on the adaptation plan)', org: 'Loftslagsráð (Icelandic Climate Council)', url: 'https://loftslagsrad.is/alit-loftslagsrads-a-adlogunaraaetlun/' }
  ],
  checked: 'Checked 2026-12-31: main claims looked up a second time through web search, as most source sites could not be opened directly; corrected the Seyðisfjörður evacuation to 581 people, the meltwater peak to later this century (sources differ on when), and Mammoth’s output to show both published figures; warming rate dated and its natural share added; northern barriers described as avalanche barriers.'
};

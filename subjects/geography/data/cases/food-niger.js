// Case study: food insecurity in Niger, the Sahel (10.3.6), 2000 to today.
GEO.cases['food-niger'] = {
  facts: [
    { k: 'Acutely food insecure', v: 'About 1.86 million people (7% of those analysed), October–December 2025', s: [0] },
    { k: 'Lean season 2025', v: 'About 2.22 million people projected in Cadre Harmonisé Phase 3 or worse, June–August 2025', s: [0] },
    { k: '2010 crisis', v: 'A food and nutrition crisis threatened more than 7 million people', s: [1] },
    { k: 'Stunting', v: '47% of children under 5 (national nutrition survey, 2022)', s: [6, 20] },
    { k: 'Fertility', v: 'About 6.6 children per woman (6.64, CIA World Factbook 2024 estimate), the highest in its world ranking', s: [7] },
    { k: 'Displacement', v: 'Over 1 million forcibly displaced people for the first time in 2025', s: [8] },
    { k: 'Re-greening', v: 'Farmer-managed natural regeneration on about 5 million ha of farmland; about 200 million trees', s: [3, 4] },
    { k: 'Irrigation', v: 'Only about 3% of irrigable land was irrigated (2018)', s: [11] }
  ],
  parts: [
    { h: 'Factors affecting food supply', items: [
      { t: 'Climate: about three-quarters of Niger is desert in the north; farming is rain-fed in the Sahel zone in the south, so the harvest depends on one short rainy season.', s: [15] },
      { t: 'Soil and land: land cleared of trees loses soil to wind and water erosion; in the 1970s a government tree-planting effort planted 60 million trees, but fewer than 20% survived.', s: [5] },
      { t: 'Water: only about 3% of land that could be irrigated was irrigated in 2018, so few farmers can grow food in the dry season.', s: [11] },
      { t: 'Conflict: armed groups in Tillabéri, Tahoua and Diffa stop farmers reaching their fields and markets; FAO names civil insecurity as the main driver of food insecurity, especially in Tillabéri and Diffa.', s: [0, 16] },
      { t: 'Trade: Niger is landlocked, and Nigeria and Benin are the main sources of its imported food, so border closures cut supply quickly.', s: [9] }
    ] },
    { h: 'Causes of food insecurity', items: [
      { t: 'Drought: in 2010 a prolonged drought left up to 8 million people with severe food shortages, WFP said.', s: [2] },
      { t: 'A poor 2021 rainy season left a 2021 harvest of about 3.4 million tonnes of cereals, a deficit of nearly 700,000 tonnes (FEWS NET, June 2022).', s: [14] },
      { t: 'Rapid population growth: with about 6.6 children per woman (2024 estimate), the highest fertility in the world, the number of mouths to feed grows faster than harvests.', s: [7] },
      { t: 'Conflict and displacement: in 2025 the number of forcibly displaced people passed 1 million for the first time; displaced families cannot farm and depend on aid.', s: [8] },
      { t: 'Political shocks: after the July 2023 coup, ECOWAS sanctions closed borders; by late August 2023 WFP said rice prices had risen by 21% and sorghum by 14% since the sanctions were announced.', s: [21, 10] },
      { t: 'Poverty: high food prices limit poor households’ access to basic food (FEWS NET, 2023), and hunger peaks every lean season (June–August) before the harvest.', s: [19, 0] }
    ] },
    { h: 'Problems caused by food insecurity', items: [
      { t: 'Malnutrition: a 2022 national survey found 47% of children under 5 stunted (too short for their age), and UNICEF data give 11% wasted (too thin for their height) in 2022.', s: [6, 20] },
      { t: 'Little progress: UNICEF rates Niger’s progress on stunting as very weak, so a large share of each generation is harmed in growth and learning.', s: [20] },
      { t: 'Lost assets: in the 2010 crisis farmers and herders said it was as serious as the crises of 1973 and 1984, with lasting damage to household assets and savings.', s: [17] },
      { t: 'Dependence on aid: in 2010 WFP gave emergency food to more than 5 million people, and FAO gave animal feed and seed.', s: [1] },
      { t: 'In 2023 food and aid piled up at the closed borders as sanctions hit, so supplies could not reach people who needed them.', s: [18] }
    ] },
    { h: 'Strategies and techniques used to increase food supply', items: [
      { t: '<b>Farmer-managed natural regeneration (FMNR)</b>: farmers protect and prune trees that regrow from old roots and stumps. In Zinder, Maradi and Tahoua it covers about 5 million ha, with about 200 million trees.', s: [3, 4, 5] },
      { t: 'FMNR is sustainable because it is cheap, uses native trees and is run by farmers themselves; the trees cut wind erosion and improve soil, and the USGS links it to more than 500,000 extra tonnes of cereals a year. It worked better than the 1970s planting, where fewer than 20% of trees survived.', s: [3, 5] },
      { t: '<b>Half-moons and zai pits</b>: WFP’s resilience programme, begun in 2014, digs these to catch rainwater on degraded land; UN News reported more than 233,000 ha rehabilitated by 2023. It is sustainable as it restores land for future harvests, but it needs years of funding.', s: [13] },
      { t: '<b>3N Initiative</b> (“Nigeriens Nourish Nigeriens”): the government’s strategy to help smallholders raise cereal yields, irrigate more land and diversify production.', s: [12] },
      { t: 'Reuters reported in 2018 that the 3N Initiative was credited with halving the number of hungry people since 2011, and it won a UN-backed award for policies against desertification. But only about 3% of irrigable land was irrigated, and later conflict and the 2023 sanctions pushed food insecurity up again.', s: [11, 0] },
      { t: 'Emergency food aid fills gaps: after the 2010 drought a good rainy season raised cereal production by 60%, and aid had averted the worst effects. It saves lives but does not fix the causes.', s: [1] }
    ] }
  ],
  recall: [
    { q: 'How many people did the 2010 food crisis threaten?', a: 'More than 7 million.', s: [1] },
    { q: 'What percentage of children under 5 were stunted in 2022?', a: '47%.', s: [6, 20] },
    { q: 'About how many hectares are under farmer-managed natural regeneration?', a: 'About 5 million hectares (about 200 million trees).', s: [3, 4] },
    { q: 'How many people were projected to be in Phase 3 or worse in the 2025 lean season?', a: 'About 2.22 million.', s: [0] },
    { q: 'What does 3N stand for?', a: 'Nigeriens Nourish Nigeriens (Les Nigériens Nourrissent les Nigériens).', s: [12] },
    { q: 'By how much did rice prices rise in the first weeks after the 2023 sanctions?', a: 'About 21% (sorghum 14%), WFP said in August 2023.', s: [21] },
    { q: 'What share of irrigable land was irrigated in 2018?', a: 'About 3%.', s: [11] }
  ],
  exam: {
    q: 'For a named country or area which suffers from food insecurity, describe the causes of food insecurity and evaluate the strategies used to increase food supply. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive description of causes and strategies, with place-specific detail (named regions, dates, figures) and a clear evaluation of how well the strategies have worked and for whom.'],
      ['Level 2 (4–5 marks)', 'Developed points on causes and strategies, with some reference to the named country. Evaluation is limited or one-sided.'],
      ['Level 1 (1–3 marks)', 'Simple statements about causes of food shortage or ways to grow more food. Little or no place-specific detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Niger is a landlocked country in the Sahel where most land is desert and farming is mainly rain-fed, so harvests depend on one short rainy season. Drought is the main natural cause: in 2010 a prolonged drought threatened more than 7 million people, and the poor 2021 rains left a cereal deficit of nearly 700,000 tonnes. Population growth adds pressure, as Niger has the world’s highest fertility, about 6.6 children per woman. Conflict in Tillabéri and Diffa stops farming, and by 2025 over 1 million people were forcibly displaced. After the 2023 coup, ECOWAS closed borders and rice prices rose by 21%. As a result, 47% of children under 5 were stunted in 2022. One strategy is farmer-managed natural regeneration, where farmers protect trees that regrow from old roots. It now covers about 5 million hectares in Maradi and Zinder, and is linked to over 500,000 extra tonnes of cereal a year. It is sustainable because it is cheap, run by farmers and improves the soil, and it worked far better than 1970s tree planting, where under 20% of trees survived. WFP also builds half-moons and zai pits to catch rainwater, rehabilitating over 233,000 hectares by 2023, but this depends on donor money. The government’s 3N Initiative aims to irrigate more land, yet only about 3% of irrigable land was irrigated in 2018. Overall, re-greening has helped farmers in the south, but conflict and sanctions mean about 2.2 million people still faced crisis in the 2025 lean season.'
  },
  sources: [
    { t: 'GIEWS Country Brief: Niger', org: 'FAO Global Information and Early Warning System', url: 'https://fao.org/giews/countrybrief/country.jsp?code=NER', date: '2026-01' },
    { t: 'Millions in Niger need help to avoid another food crisis, warn UN agencies', org: 'UN News', url: 'https://news.un.org/en/story/2011/01/364582', date: '2011-01' },
    { t: 'UN agency stepping up operations to feed millions of hungry people in Niger', org: 'UN News', url: 'https://news.un.org/en/story/2010/07/345262', date: '2010-07' },
    { t: 'Landscape Restoration and Re-greening', org: 'US Geological Survey', url: 'https://www.usgs.gov/centers/eros/science/landscape-restoration-and-re-greening', date: '2020' },
    { t: 'Farmer Managed Natural Regeneration', org: 'UN Department of Economic and Social Affairs, SDG partnerships', url: 'https://sdgs.un.org/partnerships/farmer-managed-natural-regeneration', date: '2015' },
    { t: 'How farmers in Earth’s least developed country grew 200 million trees', org: 'National Geographic', url: 'https://www.nationalgeographic.com/environment/article/how-farmers-in-earths-least-developed-country-grew-200-million-trees', date: '2021' },
    { t: 'Nutrition', org: 'UNICEF Niger', url: 'https://www.unicef.org/niger/nutrition', date: '2023' },
    { t: 'Total fertility rate: country comparison (2024)', org: 'CIA World Factbook', url: 'https://www.cia.gov/the-world-factbook/about/archives/2024/field/total-fertility-rate/country-comparison', date: '2024' },
    { t: 'UNHCR Annual Results Report 2025: Niger', org: 'UNHCR', url: 'https://www.unhcr.org/sites/default/files/2026-06/unhcr-annual-results-report-2025-niger.pdf', date: '2026-06' },
    { t: 'Socio-economic impacts of the political crisis, ECOWAS and WAEMU sanctions and disruptions', org: 'World Food Programme', url: 'https://www.wfp.org/publications/socio-economic-impacts-political-crisis-ecowas-and-waemu-sanctions-and-disruptions', date: '2023-10' },
    { t: 'Food prices soar after sanctions on coup-hit Niger', org: 'The Star (Reuters)', url: 'https://thestar.com.my/news/world/2023/08/04/food-prices-soar-after-sanctions-on-coup-hit-niger', date: '2023-08' },
    { t: 'Arid Niger a model for Africa as desert blooms', org: 'Malay Mail (Thomson Reuters Foundation)', url: 'https://www.malaymail.com/news/life/2018/09/17/arid-niger-a-model-for-africa-as-desert-blooms/1673330', date: '2018-09' },
    { t: 'Integrated Production and Pest Management: Niger', org: 'Food and Agriculture Organization of the UN', url: 'https://www.fao.org/agriculture/ippm/projects/niger/en/', date: '2020' },
    { t: 'Combating drought, one garden at a time', org: 'UN News', url: 'https://news.un.org/en/story/2023/06/1137762', date: '2023-06' },
    { t: 'Niger Food Security Outlook, June 2022', org: 'FEWS NET', url: 'https://fews.net/west-africa/niger/food-security-outlook/june-2022', date: '2022-06' },
    { t: 'Building Forward Better: Niger, about the country', org: 'Food and Agriculture Organization of the UN', url: 'https://www.fao.org/in-action/building-forward-better/countries/niger/about-the-country/en', date: '2023' },
    { t: 'UNHCR Niger Annual Results Report 2024', org: 'UNHCR', url: 'https://www.unhcr.org/ie/sites/en-ie/files/2025-06/Niger%20ARR%202024_7.pdf', date: '2025-06' },
    { t: 'FAO/WFP crop and food security assessment mission to Niger (GIEWS special report)', org: 'Food and Agriculture Organization of the UN', url: 'https://www.fao.org/4/al974e/al974e00.htm', date: '2010' },
    { t: 'Food and aid pile up at Niger border as sanctions bite', org: 'The Canberra Times (Reuters)', url: 'https://www.canberratimes.com.au/story/8322276/food-and-aid-pile-up-at-niger-border-as-sanctions-bite/', date: '2023-08' },
    { t: 'Niger Key Message Update: high food prices limit poor households’ access to basic food, September 2023', org: 'FEWS NET (via ReliefWeb)', url: 'https://reliefweb.int/report/niger/niger-key-message-update-high-food-prices-limit-poor-households-access-basic-food-september-2023', date: '2023-09' },
    { t: 'Sustainable Development Goals for Niger', org: 'UNICEF Data', url: 'https://data.unicef.org/sdgs/country/ner/', date: '' },
    { t: 'ECOWAS sanctions paralyse Niger’s Malanville border', org: 'BusinessLIVE', url: 'https://www.businesslive.co.za/bd/world/africa/2023-08-24-ecowas-sanctions-paralyse-nigers-malanville-border/', date: '2023-08' }
  ],
  checked: ''
};

// Case study: development in Ethiopia, an LIC (8.3.4), from 2000 to today.
GEO.cases['development-ethiopia'] = {
  facts: [
    { k: 'Population', v: 'About 132 million (2024), the second largest in Africa', s: [0] },
    { k: 'Location', v: 'Landlocked, in the Horn of Africa; borders six countries: Eritrea, Djibouti, Somalia, Kenya, South Sudan and Sudan', s: [0, 17] },
    { k: 'HDI', v: '0.497 in 2023, 180th of 193 (low human development)', s: [3] },
    { k: 'Poverty falling', v: '30% in 2011 to 24% in 2016 (national poverty line, World Bank)', s: [2] },
    { k: 'Poverty rising', v: '33% in 2016 to 39% in 2021 (US$3 a day, World Bank); projected 43% in 2025', s: [14] },
    { k: 'Growth', v: 'One of the fastest-growing economies in the world from 2004, though growth has since slowed', s: [1] },
    { k: 'Safety net', v: 'Productive Safety Net Programme from 2005; 7.7 million people in 2011', s: [4] },
    { k: 'Renaissance Dam', v: 'Inaugurated 9 September 2025; up to 5,150 MW when all 13 turbines run; Africa’s largest hydropower project', s: [5, 6, 13] },
    { k: 'IMF support', v: 'US$3.4 billion, four-year loan approved 29 July 2024, after the birr was floated', s: [7, 8] }
  ],
  parts: [
    { h: 'The reasons for its current level of development', items: [
      { t: 'Location: Ethiopia is landlocked, so its trade must cross other countries to reach the sea, and it borders six countries: Eritrea, Djibouti, Somalia, Kenya, South Sudan and Sudan.', s: [0, 17] },
      { t: 'Population: about 132 million people (2024), the second largest in Africa, so services and jobs must grow fast just to keep up.', s: [0] },
      { t: 'Food insecurity: many rural households are vulnerable to food shortages and other shocks, which is why the Productive Safety Net Programme was set up in 2005 to replace an emergency-based public works scheme.', s: [4] },
      { t: 'Conflict: the war in northern Ethiopia, and the US suspension of Ethiopia’s trade preferences (AGOA) in 2022 that followed, hit its new factories and exports.', s: [9, 10] },
      { t: 'Growth has slowed: the World Bank says Ethiopia was one of the fastest-growing economies from 2004, but growth rates later fell and the shift from farming to industry stalled.', s: [1] },
      { t: 'Poverty rose again after 2016: the World Bank says the share of people living on under US$3 a day went from 33% (2016) to 39% (2021), and it projected 43% for 2025.', s: [14] },
      { t: 'Result: an HDI of 0.497 in 2023, 180th of 193 countries, one of the lowest in the world.', s: [3] }
    ] },
    { h: 'The strategies and techniques used to try to raise its level of economic development, quality of life and standard of living', items: [
      { t: 'Fast economic growth: Ethiopia was one of the world’s fastest-growing economies from 2004, and poverty at the national poverty line fell from 30% in 2011 to 24% in 2016 (World Bank).', s: [1, 2] },
      { t: 'Productive Safety Net Programme (from 2005): run by the government with donors, it gives poor households regular transfers, mostly in return for work on public works, plus nutrition support; it reached 7.7 million people in 318 districts in 2011. It is more sustainable than emergency aid because it aims to build households’ resilience to crises, not just feed them for a season.', s: [4] },
      { t: 'Industrial parks for export manufacturing: Hawassa Industrial Park employed about 35,000 workers at its peak (IndustriALL Global Union), many of them young women making clothes.', s: [16, 11] },
      { t: 'Grand Ethiopian Renaissance Dam: inaugurated on 9 September 2025 at a cost of about US$5 billion, with a capacity of up to 5,150 MW when all its turbines run; neighbouring countries plan to import its electricity. Hydroelectric power is renewable, but Egypt fears for its share of Nile water.', s: [5, 6, 12] },
      { t: 'Economic reform with the IMF: on 29 July 2024 the IMF approved a four-year US$3.4 billion loan to support reforms after the central bank floated the birr, which fell about 30% against the dollar.', s: [7, 8] },
      { t: '<b>Evaluation (what worked):</b> fast growth and the safety net helped cut poverty from 30% in 2011 to 24% in 2016, and the PSNP has protected millions of rural people from hunger.', s: [2, 4] },
      { t: '<b>Evaluation (what did not, and for whom):</b> export factories proved fragile. After the 2022 suspension of US trade preferences close to 11,500 industrial-park jobs were lost, many held by young women, and 18 foreign firms closed, a National Bank of Ethiopia report said.', s: [15, 9] },
      { t: '<b>Evaluation (overall):</b> poverty at US$3 a day rose from 33% in 2016 to 39% in 2021 and the HDI is still low, so the strategies have not yet lasted through conflict and shocks.', s: [14, 3] }
    ] }
  ],
  recall: [
    { q: 'What was Ethiopia’s population in 2024?', a: 'About 132 million, the second largest in Africa', s: [0] },
    { q: 'What was Ethiopia’s HDI in 2023, and its rank?', a: '0.497, 180th of 193', s: [3] },
    { q: 'How did poverty change between 2011 and 2016, and between 2016 and 2021?', a: 'It fell from 30% to 24% (national line), then rose from 33% to 39% (US$3 a day)', s: [2, 14] },
    { q: 'When did the Productive Safety Net Programme begin?', a: '2005', s: [4] },
    { q: 'When was the Grand Ethiopian Renaissance Dam inaugurated?', a: '9 September 2025', s: [5] },
    { q: 'How large was the IMF loan approved in July 2024?', a: 'US$3.4 billion over four years', s: [7] },
    { q: 'How many jobs were lost after the US suspended Ethiopia’s trade preferences in 2022?', a: 'Close to 11,500 in industrial parks, and 18 foreign firms closed', s: [15] }
  ],
  exam: {
    q: 'For a named example of a country that is an MIC or LIC, explain the reasons for its current level of development and evaluate the strategies used to raise its level of economic development, quality of life and standard of living. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Developed explanation of several reasons and several strategies, with place-specific detail (dates, figures, names) and a clear evaluation: what worked, what did not, and for whom.'],
      ['Level 2 (4–5 marks)', 'Some developed points about reasons and strategies, with some detail about the named country; evaluation is brief or one-sided.'],
      ['Level 1 (1–3 marks)', 'Simple statements about why the country is poor or what was done, with little or no detail about the place and no evaluation.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Ethiopia is an LIC with an HDI of 0.497 in 2023, 180th of 193 countries. It is landlocked, so its trade must cross other countries, and it borders six countries. Its population of about 132 million is the second largest in Africa, so jobs and services must grow quickly. Many rural households are vulnerable to food shortages, and the war in northern Ethiopia damaged the economy. Ethiopia was one of the fastest-growing economies from 2004, and poverty at the national line fell from 30% in 2011 to 24% in 2016. The Productive Safety Net Programme, from 2005, gives poor households regular transfers, mostly in return for work on public works, reaching 7.7 million people in 2011; this is more sustainable than emergency aid because it builds resilience to crises. Industrial parks such as Hawassa employed about 35,000 people at their peak, and the Grand Ethiopian Renaissance Dam, opened in September 2025, can add up to 5,150 MW of renewable electricity, some for export. However, the strategies have been fragile. When the USA suspended Ethiopia’s trade preferences in 2022, close to 11,500 industrial-park jobs, many held by young women, were lost. The World Bank says poverty at US$3 a day rose from 33% in 2016 to 39% in 2021. In 2024 Ethiopia needed a US$3.4 billion IMF loan and floated the birr, which fell about 30% against the dollar. So the strategies cut poverty for a time, but conflict and shocks have reversed some gains, especially for the rural poor.'
  },
  sources: [
    { t: 'The World Bank in Ethiopia: overview', org: 'World Bank', url: 'https://www.worldbank.org/en/country/ethiopia/overview', date: '2026' },
    { t: 'World Bank Group engagement in Ethiopia, fiscal years 2013–23: background and context', org: 'World Bank Independent Evaluation Group', url: 'https://ieg.worldbankgroup.org/evaluations/world-bank-group-ethiopia-fiscal-years-2013-23/chapter-1-background-and-context', date: '2024' },
    { t: 'Ethiopia Poverty Assessment: poverty rate declines despite challenges', org: 'World Bank', url: 'https://www.worldbank.org/en/country/ethiopia/publication/ethiopia-poverty-assessment-poverty-rate-declines-despite-challenges', date: '2020-04' },
    { t: 'Human Development Report 2025, Statistical Annex, Table 1: Human Development Index', org: 'UNDP', url: 'https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Statistical_Annex_HDI_Table.pdf', date: '2025-05' },
    { t: 'Productive Safety Net Programme (PSNP), Ethiopia', org: 'European Commission (Capacity4dev)', url: 'https://capacity4dev.europa.eu/projects/project_psnp_ethiopia', date: '2014' },
    { t: 'Ethiopia inaugurates $5B Renaissance Dam, Africa’s largest hydropower project', org: 'Engineering News-Record', url: 'https://www.enr.com/articles/61317-ethiopia-inaugurates-5b-renaissance-dam-africas-largest-hydropower-project', date: '2025-09' },
    { t: 'Ethiopia launches Africa’s largest dam as neighbors eye power imports', org: 'NBC News (Associated Press)', url: 'https://www.nbcnews.com/world/africa/ethiopia-launches-africas-largest-dam-neighbors-eye-power-imports-rcna230035', date: '2025-09' },
    { t: 'IMF Executive Board approves four-year US$3.4 billion Extended Credit Facility arrangement for Ethiopia', org: 'International Monetary Fund', url: 'https://www.imf.org/en/News/Articles/2024/07/29/pr24291-ethiopia-imf-exec-board-approves-4yr-us3b-ecf-arr', date: '2024-07' },
    { t: 'Ethiopia’s currency dives by 30% as IMF-backed reforms to stabilize the economy take effect', org: 'ABC News (Associated Press)', url: 'https://abcnews.go.com/Business/wireStory/ethiopias-currency-dives-30-imf-backed-reforms-stabilize-112398915', date: '2024-07' },
    { t: 'Ethiopia: AGOA suspension and US tariffs', org: 'International Growth Centre', url: 'https://www.theigc.org/blogs/ethiopia-agoa-suspension-us-tariffs', date: '2025' },
    { t: 'Ethiopia’s industrial hopes dwindle as conflict, sanctions take toll', org: 'Voice of America', url: 'https://www.voanews.com/a/ethiopia-s-industrial-hopes-dwindle-as-conflict-sanctions-take-toll/6739509.html', date: '2022-09' },
    { t: 'Ethiopia’s industrial parks leave workers to the fate of global shocks', org: 'LSE Africa at LSE blog', url: 'https://blogs.lse.ac.uk/africaatlse/2024/01/30/ethiopias-industrial-parks-leave-workers-to-the-fate-of-global-shocks', date: '2024-01' },
    { t: 'Ethiopia’s dam of dreams, and Egypt’s existential fear', org: 'CBC News', url: 'https://www.cbc.ca/lite/story/1.7629171', date: '2025-09' },
    { t: 'Ethiopia inaugurates 5,150 MW GERD and aims for regional power export leadership', org: 'Powerline', url: 'https://powerline.net.in/2025/09/18/ethiopia-inaugurates-5150-mw-gerd-and-aims-for-regional-power-export-leadership/', date: '2025-09' },
    { t: 'World Bank says Ethiopia’s poverty rate expected to climb to 43% in 2025, reversing years of progress', org: 'AllAfrica', url: 'https://allafrica.com/stories/202510130317.html', date: '2025-10' },
    { t: 'Ethiopia loses 11,500 jobs, 18 foreign companies following AGOA suspension', org: 'The Reporter (Ethiopia)', url: 'https://www.thereporterethiopia.com/43838/', date: '' },
    { t: 'Job losses wreck livelihoods in Ethiopia’s garment industry', org: 'IndustriALL Global Union', url: 'https://www.industriall-union.org/job-losses-wreck-livelihoods-in-ethiopias-garment-industry', date: '' },
    { t: 'Which Countries Border Ethiopia?', org: 'WorldAtlas', url: 'https://www.worldatlas.com/articles/what-countries-border-ethiopia.html' }
  ],
  checked: 'Checked 2026-12-13: 7 claims checked; "mostly fragile" neighbours removed (not found), the six neighbours named; 132 million (2024), PSNP 2005, 7.7 million in 318 districts (2011), IMF loan and 30% birr fall confirmed'
};

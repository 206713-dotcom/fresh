// Case study: Typhoon Haiyan (Yolanda) and the Leyte coast, Philippines, 2013 to today (2.3.7)
GEO.cases['coast-philippines'] = {
  facts: [
    { k: 'Storm', v: 'Super Typhoon Haiyan (called Yolanda in the Philippines), one of the strongest tropical cyclones ever recorded at landfall', s: [1, 21] },
    { k: 'When', v: '8 November 2013; it crossed Eastern Samar and Leyte in the Eastern Visayas', s: [21, 1] },
    { k: 'Storm surge', v: 'Surveys found the surge reached about 4.6–7 m in Tacloban, Leyte’s main city', s: [20, 1] },
    { k: 'Deaths', v: '6,300 dead, 1,061 missing and 28,689 injured (government disaster agency, NDRRMC)', s: [0] },
    { k: 'People hit', v: 'More than 16 million affected and about 4 million left homeless', s: [1] },
    { k: 'Damage', v: 'About 89.5 billion pesos (NDRRMC); the government’s rebuilding plan was costed at about 361 billion pesos (about US$8.2 billion)', s: [0, 12] },
    { k: 'Sea wall', v: 'The Leyte Tide Embankment, about 27 km from Tacloban to Tanauan, first due in 2019 and still unfinished in 2023', s: [18, 5, 19] },
    { k: 'Mangroves', v: 'The Philippines had about 450,000 ha of mangroves in 1918 and has lost more than half, mostly to fishponds', s: [11, 16] }
  ],
  parts: [
    { h: 'The causes and impacts of coastal erosion', items: [
      { t: '<b>Physical cause: storm surge and waves.</b> Haiyan’s winds pushed sea water onto the low coast of Leyte Gulf. At Tolosa on Leyte and Dolores on Samar, scientists measured beach ridges cut back by waves and flooding, with the sand washed inland as washover deposits.', s: [13] },
      { t: '<b>How far the sand went.</b> On the north-west shores of Leyte Gulf, near Tanauan, storm deposits were carried up to 1.7 km inland. Thick sand sheets formed only where flooding was strongest; smaller washover fans formed where waves broke over or through beach ridges.', s: [15, 14] },
      { t: '<b>Human cause: loss of mangroves.</b> Mangroves trap sediment and break waves, but the Philippines has lost more than half of its mangroves since 1918, mainly to fishponds and coastal development. Studies after Haiyan found that villages with more mangrove cover suffered less damage.', s: [11, 16, 10] },
      { t: '<b>Natural recovery.</b> Beaches at the study sites rebuilt themselves over the following years as waves brought sand back, and most damaged mangroves recovered within about 18 months, except where the storm hit hardest in Eastern Samar.', s: [13, 9] },
      { t: '<b>Social impacts.</b> 6,300 people died, most of them by drowning in the surge. About 4 million people were left homeless.', s: [0, 21, 1] },
      { t: '<b>Economic impacts.</b> The disaster agency put the damage at about 89.5 billion pesos. The government’s rebuilding plan was costed at about 361 billion pesos, nearly half of it for shelter and resettlement.', s: [0, 12] },
      { t: '<b>Environmental impacts.</b> Mangroves were damaged most where Haiyan first made landfall in Samar, less further west. Sand and salt water were spread over coastal land up to 1.7 km inland.', s: [9, 15] }
    ] },
    { h: 'The strategies and techniques used to protect the coast from tropical storms and manage erosion; including sustainable', items: [
      { t: '<b>No-build zone.</b> After Haiyan the government declared a 40 m no-build zone along the coasts of Leyte and Eastern Samar. Tacloban’s mayor warned it gave the wrong message that people beyond 40 m were safe, and it was later changed to “no-dwelling” zones where shops and businesses may still be built.', s: [3, 2] },
      { t: '<b>Resettlement.</b> Families from the coastal zone were moved to new housing in Tacloban North, away from the surge. Evaluation: it moved people out of danger, but many waited years in temporary housing, some sites lacked water, and farmers who had worked the land there lost their livelihoods.', s: [2, 4, 3] },
      { t: '<b>Leyte Tide Embankment (hard engineering).</b> The public works department is building a raised road and sea wall about 27 km long from Tacloban to Tanauan to hold back storm surges. Evaluation: it should protect the city, but the cost has risen several times, completion first set for 2019 keeps slipping, and delays have been blamed on buying land, rising material prices and design changes.', s: [18, 5, 19, 6] },
      { t: '<b>Mangrove planting (sustainable).</b> The national government planned about 1 billion pesos for mangrove planting in Haiyan-hit areas. Mangroves are sustainable because they regrow after storms (most damaged ones recovered within about 18 months), trap sediment and support fishing, at far lower cost than a sea wall.', s: [23, 9, 11] },
      { t: '<b>Evaluation of mangrove planting.</b> Much planting failed. A review found long-term survival in Philippine mangrove planting of only 10–20%, because the easy-to-grow Rhizophora was planted on exposed sandy shores where it does not grow naturally. In one Haiyan-hit town only 30% of 238,000 seedlings survived. Restoring old fishponds to mangroves works better.', s: [17, 8, 16] },
      { t: '<b>Conflict between strategies.</b> In Tacloban, a planned causeway threatened mangroves that fishers had planted as a typhoon shield in Cancabato Bay, showing how hard engineering can work against sustainable defences.', s: [7] },
      { t: '<b>Build Back Better.</b> The government’s rebuilding plan (RAY) promised to rebuild homes, roads and schools to stronger standards and away from the most dangerous places. Its largest share, about 183 billion pesos, was for shelter and resettlement.', s: [12, 22] }
    ] }
  ],
  recall: [
    { q: 'What is Typhoon Haiyan called in the Philippines?', a: 'Yolanda.', s: [21] },
    { q: 'When did Haiyan strike?', a: '8 November 2013.', s: [21] },
    { q: 'How many people died?', a: '6,300 (with 1,061 missing).', s: [0] },
    { q: 'How many people were left homeless?', a: 'About 4 million.', s: [1] },
    { q: 'How high did the storm surge reach in Tacloban?', a: 'About 4.6–7 m (survey results).', s: [20] },
    { q: 'How wide was the no-build zone declared along the coast?', a: '40 m.', s: [3] },
    { q: 'How long is the Leyte Tide Embankment?', a: 'About 27 km, from Tacloban to Tanauan.', s: [18] },
    { q: 'What share of seedlings survived in one Haiyan mangrove project?', a: 'About 30% (of 238,000).', s: [8] }
  ],
  exam: {
    q: 'For a named example of a coastline affected by tropical storms, describe the causes and impacts of coastal erosion and evaluate the strategies used to protect the coast. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer. Causes and a range of impacts of erosion are developed with accurate detail, and strategies are evaluated: what worked, what did not, and for whom. A sustainable strategy is identified and explained.'],
      ['Level 2 (4–5 marks)', 'Developed points on causes, impacts and strategies, with some place detail, but evaluation is limited or one part is thin.'],
      ['Level 1 (1–3 marks)', 'Simple statements about erosion or coastal protection that could apply to any coast; no named place or detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'On 8 November 2013 Super Typhoon Haiyan, one of the strongest storms ever recorded at landfall, crossed Eastern Samar and Leyte in the Philippines, an MIC. Its winds drove a storm surge of about 4.6–7 m into Tacloban. Waves and flooding cut back beach ridges, for example at Tolosa, and carried sand up to 1.7 km inland near Tanauan. The coast was more exposed because the Philippines has lost over half its mangroves since 1918, mostly to fishponds. The impacts were severe: 6,300 people died, most drowned by the surge, about 4 million were left homeless, and damage was about 89.5 billion pesos. Afterwards the government declared a 40 m no-build zone and moved coastal families to Tacloban North. This kept people out of danger, but many waited years in temporary housing, and farmers at the new sites lost their land, so the poorest gained least. The 27 km Leyte Tide Embankment should hold back future surges, but its cost has risen and it was still unfinished in 2023, years after its 2019 target. Mangrove planting is the most sustainable strategy because mangroves regrow, trap sediment and support fishing cheaply, and villages with more mangroves suffered less in Haiyan. However, much planting failed because the wrong species was planted on exposed sandy shores; in one project only 30% of seedlings survived. Overall, hard and soft defences together, with the right species planted in the right places, give the best protection.'
  },
  sources: [
    { t: '‘Yolanda’ toll now at 6,300 – NDRRMC', org: 'Philippine Daily Inquirer', url: 'https://newsinfo.inquirer.net/595039/yolanda-toll-now-at-6300-ndrrmc/amp', date: '2014-04' },
    { t: '2013 State of the Climate: record-breaking Super Typhoon Haiyan', org: 'NOAA Climate.gov', url: 'https://www.climate.gov/news-features/understanding-climate/2013-state-climate-record-breaking-super-typhoon-haiyan', date: '2014' },
    { t: 'Resettlement in the wake of Typhoon Haiyan in the Philippines', org: 'Brookings Institution', url: 'https://www.brookings.edu/research/resettlement-in-the-wake-of-typhoon-haiyan-in-the-philippines-', date: '2015' },
    { t: 'No-build zones confusion delays resettlement of Haiyan survivors', org: 'The New Humanitarian', url: 'https://www.thenewhumanitarian.org/report/100368/no-build-zones-confusion-delays-resettlement-of-haiyan-survivors', date: '2014' },
    { t: 'Recovering from Typhoon Haiyan: planned resettlement displaces farming communities', org: 'Stockholm Environment Institute', url: 'https://www.sei.org/features/recovering-from-typhoon-haiyan-planned-resettlement-displaces-farming-communities/' },
    { t: 'DPWH eyes completion of Leyte Embankment Project in 2019', org: 'Department of Public Works and Highways (Philippines)', url: 'https://dpwh.gov.ph/dpwh/news/14096' },
    { t: '10 years after Haiyan, are mangroves protecting Philippine coastal areas?', org: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2023/11/22/10-years-after-haiyan-are-mangroves-protecting-philippine-coastal-areas', date: '2023-11' },
    { t: 'Causeway threatens mangroves that Philippine fishers planted as typhoon shield', org: 'Mongabay', url: 'https://news.mongabay.com/2023/12/causeway-threatens-mangroves-that-philippine-fishers-planted-as-typhoon-shield/', date: '2023-12' },
    { t: 'A Philippines NGO project aimed to protect villages from typhoons. What went wrong?', org: 'Mongabay', url: 'https://news.mongabay.com/2023/09/a-philippines-ngo-project-aimed-to-protect-villages-from-typhoons-what-went-wrong', date: '2023-09' },
    { t: 'Damage and recovery assessment of the Philippines’ mangroves following Super Typhoon Haiyan', org: 'US Geological Survey', url: 'https://www.usgs.gov/publications/damage-and-recovery-assessment-philippines-mangroves-following-super-typhoon-haiyan' },
    { t: 'Yolanda’s unlikely heroes', org: 'Philippine Daily Inquirer', url: 'https://newsinfo.inquirer.net/1360747/yolandas-unlikely-heroes' },
    { t: 'Oceana, scientists, other civil society groups push for immediate reversion of unproductive fishponds to mangroves', org: 'Oceana Philippines', url: 'https://ph.oceana.org/?p=14518' },
    { t: 'Philippines launches $8.17B Haiyan rebuilding plan', org: 'Philippine Daily Inquirer', url: 'https://newsinfo.inquirer.net/?p=548509', date: '2013-12' },
    { t: 'Erdkunde: Typhoon Haiyan erosion, washover and beach recovery at Tolosa (Leyte) and Dolores (Samar)', org: 'University of Bonn (Erdkunde journal)', url: 'https://www.erdkunde.uni-bonn.de/article/download/3127/3026/3336', date: '2025' },
    { t: 'Natural Hazards and Earth System Sciences, volume 16, page 2799 (2016): Typhoon Haiyan’s sedimentary record', org: 'European Geosciences Union (Copernicus Publications)', url: 'https://nhess.copernicus.org/articles/16/2799/2016/nhess-16-2799-2016.html', date: '2016' },
    { t: 'Overwash sediments of Typhoon Haiyan in Leyte Gulf (Pilarczyk and others)', org: 'Simon Fraser University', url: 'https://www.sfu.ca/chrg/publications/pilarczyk/pilarczyk2016.pdf', date: '2016' },
    { t: 'Scaling science-based mangrove restoration in the Philippines', org: 'Wetlands International', url: 'https://www.wetlands.org/case-study/scaling-science-based-mangrove-restoration-in-the-philippines/' },
    { t: 'Mangrove rehabilitation in the Philippines (Wetlands Ecology and Management)', org: 'Springer Nature', url: 'https://link.springer.com/doi/10.1007/s11273-008-9101-y', date: '2008' },
    { t: 'Fact check: media did not report Leyte Tide Embankment Project', org: 'Rappler', url: 'https://www.rappler.com/newsbreak/fact-check/media-did-not-report-leyte-tide-embankment-project' },
    { t: 'Leyte’s surge protection wall halfway complete', org: 'Daily Tribune', url: 'https://tribune.net.ph/2023/10/31/leytes-surge-protection-wall-halfway-complete', date: '2023-10' },
    { t: 'Super Typhoon Haiyan storm surge survey finds high water marks of 46 feet', org: 'Weather Underground', url: 'https://www.wunderground.com/blog/JeffMasters/super-typhoon-haiyan-storm-surge-survey-finds-high-water-marks-46-feet.html', date: '2013' },
    { t: 'What went before: Supertyphoon ‘Yolanda’', org: 'Philippine Daily Inquirer', url: 'https://newsinfo.inquirer.net/831528/what-went-before-supertyphoon-yolanda' },
    { t: 'Reconstruction Assistance on Yolanda (RAY)', org: 'ReliefWeb (UN OCHA), from the Philippine government', url: 'https://reliefweb.int/report/philippines/reconstruction-assistance-yolanda-ray', date: '2013-12' },
    { t: 'Stop seafront planting of bakhaw propagules', org: 'Philippine Daily Inquirer', url: 'https://business.inquirer.net/?p=187523' }
  ],
  checked: ''
};

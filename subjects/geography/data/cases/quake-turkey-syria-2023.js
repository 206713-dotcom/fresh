// Case study: the Turkey–Syria (Kahramanmaraş) earthquakes, 6 February 2023 (4.4.3 An earthquake)
GEO.cases['quake-turkey-syria-2023'] = {
  facts: [
    { k: 'Date', v: '6 February 2023: a magnitude 7.8 earthquake at 01:17 UTC (04:17 local time), then a magnitude 7.5 earthquake about nine hours later', s: [0] },
    { k: 'Magnitude', v: '7.8 (USGS); reported locally as 7.7', s: [0, 1] },
    { k: 'Fault', v: 'East Anatolian Fault, a strike-slip plate boundary; the two earthquakes broke the ground along more than 500 km of faults, about 345 km of it on the East Anatolian Fault (USGS mapping)', s: [0, 1, 22] },
    { k: 'Deaths in Türkiye', v: '44,218 by 24 February 2023 (AFAD); 53,537 in the official count given in February 2024', s: [2, 3] },
    { k: 'Deaths in Syria', v: '5,914 by 24 February 2023 (about 5,900)', s: [2] },
    { k: 'People affected', v: 'about 9.1 million in 11 provinces of Türkiye and 8.8 million in Syria (UN, February 2023)', s: [8, 9] },
    { k: 'Buildings', v: '232,632 buildings in Türkiye collapsed, severely damaged or due for immediate demolition (March 2023)', s: [7] },
    { k: 'Damage in Türkiye', v: '$34.2 billion direct damage (World Bank, February 2023); about $103.6 billion total cost (Turkish government, March 2023)', s: [4, 6] },
    { k: 'Damage in Syria', v: 'about $5.1 billion direct damage, with a range of $2.7–7.9 billion (World Bank, February 2023)', s: [5] },
    { k: 'Homeless', v: 'about 1.25 million people in Türkiye made temporarily homeless (World Bank, February 2023)', s: [4] }
  ],
  parts: [
    { h: 'The causes and impacts of an earthquake on a named country/area', items: [
      { t: 'The first earthquake, magnitude 7.8, struck southern Türkiye near the Syrian border at 04:17 local time on 6 February 2023, when most people were asleep indoors. A magnitude 7.5 earthquake followed about nine hours later, 95 km away.', s: [0] },
      { t: '<b>Cause:</b> both earthquakes were on the East Anatolian fault system, a strike-slip boundary where the Anatolian plate (Türkiye) is pushed sideways towards the west as the Arabian plate moves north. USGS mapping found that the two earthquakes broke the ground surface along more than 500 km of faults, about 345 km of it on the East Anatolian Fault.', s: [0, 1, 22] },
      { t: '<b>Social:</b> Türkiye’s disaster agency AFAD counted 44,218 deaths by 24 February 2023, and the official count reached 53,537 by February 2024. Syria reported 5,914 deaths by the same date, so the total for both countries passed 50,000.', s: [2, 3] },
      { t: '<b>Buildings:</b> by 7 March 2023 the Turkish government had found 232,632 buildings, holding 651,416 separate homes and units, that had collapsed, were severely damaged or had to be demolished at once. The World Bank estimated that about 1.25 million people were left temporarily homeless.', s: [4, 7] },
      { t: '<b>Economic (Türkiye):</b> the World Bank put direct physical damage at about $34.2 billion, about 4% of Türkiye’s 2021 GDP: $18 billion to homes, $9.7 billion to other buildings and $6.4 billion to infrastructure. It said recovery could cost twice as much. The Turkish government’s own estimate of the total cost was about 2 trillion lira (about $103.6 billion).', s: [4, 6] },
      { t: '<b>Syria:</b> the World Bank estimated $5.1 billion of direct damage, in areas already damaged by a long war. Aleppo governorate had 45% of the damage, Idlib 37% and Latakia 11%. The UN said 8.8 million people in Syria were affected.', s: [5, 9] },
      { t: '<b>Long term:</b> the UN said at least 9.1 million people in the 11 hardest-hit provinces of Türkiye were directly affected. The handover of new permanent homes only began a year later, in February 2024.', s: [8, 14] }
    ] },
    { h: 'The responses to the earthquake', items: [
      { t: '<b>Primary (Türkiye):</b> search and rescue teams from more than 65 countries joined Turkish rescuers, and NATO said more than 1,400 emergency workers from over 20 member and partner countries were deploying.', s: [12, 13] },
      { t: '<b>UN appeals:</b> the UN asked for $1 billion to help 5.2 million people in Türkiye, and $397.6 million to help 4.9 million people in Syria for three months. By 23 March 2023 the appeal for Türkiye was only 18.8% funded.', s: [8, 9, 15] },
      { t: '<b>Syria:</b> aid from Türkiye to rebel-held north-west Syria could only use one UN-approved crossing, Bab al-Hawa. The first UN convoy, six trucks of shelter and other supplies, crossed on 9 February, three days after the earthquake, and on 12 February the UN’s aid chief, Martin Griffiths, wrote: ‘We have so far failed the people in north-west Syria.’', s: [10, 11, 26] },
      { t: '<b>Accountability:</b> anger grew at buildings that collapsed because building rules had not been followed. By 12 February officials had detained or issued arrest warrants for about 130 people, and by 25 February the justice minister said at least 184 people, mostly building contractors, had been detained.', s: [16, 17, 23, 24] },
      { t: '<b>Secondary (rebuilding):</b> President Erdoğan promised 319,000 new homes within a year. The government only began handing over keys in February 2024, planning 200,000 homes that year, well short of the pledge. By late December 2025 it had handed over its 455,000th new home.', s: [14, 25] },
      { t: '<b>Evaluation:</b> the response in Türkiye was large and fast, but survivors in north-west Syria waited days for UN help because of war and border limits. Poorer, conflict-hit areas recovered more slowly than richer ones.', s: [10, 11, 13] }
    ] },
    { h: 'The strategies and techniques used to manage the impacts of earthquakes', items: [
      { t: '<b>Building codes:</b> Türkiye has modern earthquake building rules, but enforcement was weak. A 2018 construction amnesty legalised hundreds of thousands of buildings that broke planning and safety rules, including earthquake rules. Engineers blamed this for many collapses.', s: [16, 17, 18] },
      { t: '<b>Evaluation of codes:</b> building codes are the best way to save lives, because collapsing buildings kill people, not the shaking itself. They only work if they are enforced and older buildings are strengthened, which costs money and time.', s: [16, 18] },
      { t: '<b>Insurance:</b> Türkiye has compulsory earthquake insurance for homes (DASK), which pays to repair or rebuild after an earthquake. But in August 2026, 42% of homes in Türkiye still had none, so many families must rely on the government.', s: [19, 20] },
      { t: '<b>Damage assessment:</b> by 23 February 2023 government engineers had inspected about 1.25 million buildings in 11 cities, so that unsafe buildings could be pulled down and people kept out of them.', s: [21] },
      { t: '<b>Rebuilding to a higher standard (sustainable):</b> rebuilding homes to the earthquake rules is a sustainable strategy, because it protects people in future earthquakes and saves the cost of rebuilding again. The World Bank warned that meeting stricter rules makes rebuilding cost more.', s: [4, 14] },
      { t: '<b>Evaluation:</b> strategies worked best for people in Türkiye with new homes and insurance. They did least for renters, the uninsured and people in north-west Syria, where war meant no strong government could enforce rules or rebuild.', s: [5, 10, 19] }
    ] }
  ],
  recall: [
    { q: 'What was the magnitude of the first earthquake (USGS)?', a: '7.8', s: [0] },
    { q: 'On which fault did the earthquakes happen?', a: 'The East Anatolian Fault (a strike-slip boundary)', s: [0, 1] },
    { q: 'What was the official death toll in Türkiye given in February 2024?', a: '53,537', s: [3] },
    { q: 'How much direct damage did the World Bank estimate for Türkiye?', a: 'About $34.2 billion (February 2023)', s: [4] },
    { q: 'How much direct damage did the World Bank estimate for Syria?', a: 'About $5.1 billion', s: [5] },
    { q: 'How many people did the World Bank estimate were made temporarily homeless in Türkiye?', a: 'About 1.25 million', s: [4] },
    { q: 'What was the only UN-approved crossing for aid into north-west Syria?', a: 'Bab al-Hawa', s: [10, 11] },
    { q: 'How many people did the UN say were directly affected in Türkiye?', a: 'About 9.1 million, in 11 provinces', s: [8] }
  ],
  exam: {
    q: 'For a named example of an earthquake, describe its impacts and evaluate the strategies used to reduce the impacts of earthquakes. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Detailed description of social and economic impacts, with place-specific figures (deaths, buildings, cost), and a clear evaluation of at least two strategies saying what worked, what did not and for whom. The example is named and located.'],
      ['Level 2 (3–5 marks)', 'Developed points about impacts and strategies, with some place detail, but evaluation is limited or one side only.'],
      ['Level 1 (1–2 marks)', 'Simple statements about impacts or strategies (buildings fell down, people died, build stronger houses), which could be about any earthquake.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'On 6 February 2023 a magnitude 7.8 earthquake struck southern Türkiye near the Syrian border, on the East Anatolian Fault, followed nine hours later by a magnitude 7.5 earthquake. It struck at 04:17, when people were asleep indoors. Türkiye’s official death toll reached 53,537, and Syria reported about 5,900 deaths. By March 2023, 232,632 buildings in Türkiye had collapsed or needed demolition, and the World Bank estimated that 1.25 million people were made temporarily homeless. Direct damage was about $34.2 billion in Türkiye, around 4% of its GDP, and $5.1 billion in Syria, in areas already damaged by war. The UN said 9.1 million people in Türkiye and 8.8 million in Syria were affected. Türkiye had modern earthquake building rules, but they were poorly enforced, and a 2018 construction amnesty legalised hundreds of thousands of unsafe buildings. This shows that building codes, the most effective strategy, fail without enforcement. Compulsory earthquake insurance (DASK) helps owners rebuild, but in 2026 42% of homes still had none, so poorer and uninsured families depend on the state. Rebuilding to the earthquake rules is sustainable because it protects people in future earthquakes, but the handover of new homes only began in February 2024, a year later, and about 455,000 had been handed over by December 2025. Overall, strategies worked best for insured homeowners in Türkiye and worst for people in north-west Syria, where war and a single aid crossing delayed help for days.'
  },
  sources: [
    { t: 'M 7.8 - Pazarcik earthquake, Kahramanmaras earthquake sequence', org: 'USGS', url: 'https://earthquake.usgs.gov/earthquakes/eventpage/us6000jllz', date: '2023-02' },
    { t: 'Frequently Asked Questions about 2023 Earthquakes in Türkiye', org: 'USGS', url: 'https://www.usgs.gov/programs/earthquake-hazards/science/frequently-asked-questions-about-2023-earthquakes-turkiye', date: '2023' },
    { t: 'Death toll climbs above 50,000 after Turkey, Syria earthquakes', org: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2023/2/25/death-toll-climbs-above-50000-after-turkey-syria-earthquakes', date: '2023-02' },
    { t: 'Türkiye remembers 53,537 lives lost in Feb. 6 quake: Minister', org: 'Daily Sabah', url: 'https://www.dailysabah.com/turkiye/turkiye-remembers-53537-lives-lost-in-feb-6-quakeminister/news', date: '2024-02' },
    { t: 'Earthquake damage in Türkiye estimated to exceed $34 billion: World Bank disaster assessment report', org: 'World Bank', url: 'https://www.worldbank.org/en/news/press-release/2023/02/27/earthquake-damage-in-turkiye-estimated-to-exceed-34-billion-world-bank-disaster-assessment-report', date: '2023-02' },
    { t: 'Earthquake direct damage in Syria estimated at $5.1 billion in areas already severely ravaged by long conflict and displacement', org: 'World Bank', url: 'https://www.worldbank.org/en/news/press-release/2023/02/28/earthquake-direct-damage-in-syria-estimated-at-5-1-billion-in-areas-already-severely-ravaged-by-long-conflict-and-displa', date: '2023-02' },
    { t: 'Quakes’ cost estimated at 2 trillion Turkish Liras', org: 'Hürriyet Daily News', url: 'https://hurriyetdailynews.com/quakes-cost-estimated-at-2-trillion-turkish-liras-182411', date: '2023-03' },
    { t: 'Over 232,000 buildings damaged in Türkiye’s quake-hit zone', org: 'Daily Sabah', url: 'https://www.dailysabah.com/turkiye/over-232000-buildings-damaged-in-turkiyes-quake-hit-zone/news', date: '2023-03' },
    { t: 'Flash Appeal: Türkiye Earthquake (February – May 2023)', org: 'UN OCHA (ReliefWeb)', url: 'https://reliefweb.int/report/turkiye/flash-appeal-turkiye-earthquake-february-may-2023-entr', date: '2023-02' },
    { t: 'Flash Appeal: Syrian Arab Republic Earthquake (February - May 2023)', org: 'United Nations in Syria', url: 'https://syria.un.org/en/node/220126', date: '2023-02' },
    { t: 'Rescuers denounce aid ‘failure’ in Syria’s devastated northwest', org: 'Al Jazeera', url: 'https://www.aljazeera.com/amp/news/2023/2/12/white-helmets-critical-of-lack-of-un-aid-in-syrias-northwest', date: '2023-02' },
    { t: 'After earthquake, residents of war-torn Syria struggle to get aid and rebuild', org: 'PBS NewsHour (AP)', url: 'https://www.pbs.org/newshour/world/after-earthquake-residents-of-war-torn-syria-struggle-to-get-aid-and-rebuild', date: '2023-02' },
    { t: 'Rescue teams from across world rush to offer Türkiye aid after major quakes', org: 'Hürriyet Daily News', url: 'https://www.hurriyetdailynews.com/rescue-teams-across-world-rush-to-offer-turkiye-aid-after-major-quakes-180698', date: '2023-02' },
    { t: 'NATO Allies and partners come to Türkiye’s aid following devastating earthquakes', org: 'NATO', url: 'https://www.nato.int/cps/en/natohq/news_211490.htm', date: '2023-02' },
    { t: 'Turkey completes new homes in area hit by devastating earthquake', org: 'The Star (Reuters)', url: 'https://www.thestar.com.my/news/world/2024/02/04/turkey-completes-new-homes-in-area-hit-by-devastating-earthquake', date: '2024-02' },
    { t: 'Türkiye 2023 Earthquakes Situation Report No. 11, 23 March 2023', org: 'UN OCHA (ReliefWeb)', url: 'https://reliefweb.int/report/turkiye/turkiye-2023-earthquakes-situation-report-no-11-23-march-2023-entr', date: '2023-03' },
    { t: 'Turkey’s government scrambles to respond to anger over lax building rules', org: 'NPR', url: 'https://www.npr.org/2023/02/14/1156723298/turkeys-government-scrambles-to-respond-to-anger-over-lax-building-rules', date: '2023-02' },
    { t: 'As Turkey’s earthquake death toll grows, so does anger at government', org: 'NBC News', url: 'https://www.nbcnews.com/news/world/turkey-earthquakes-death-toll-anger-erdogan-ak-party-amnesty-rcna71400', date: '2023-02' },
    { t: 'Engineers blame building amnesty for Turkey quake’s high toll', org: 'Voice of America', url: 'https://www.voanews.com/a/engineers-blame-building-amnesty-for-turkey-quake-s-high-toll/6995406.html', date: '2023-02' },
    { t: '42% of Türkiye’s homes remain without earthquake insurance', org: 'Daily Sabah', url: 'https://www.dailysabah.com/turkiye/42-of-turkiyes-homes-remain-without-earthquake-insurance/news', date: '2026-08' },
    { t: 'About the TCIP', org: 'Turkish Catastrophe Insurance Pool (DASK)', url: 'https://dask.gov.tr/en/about-the-tcip', date: '2026' },
    { t: 'Minister: Earthquakes left over 164,000 buildings collapsed, severely damaged in Türkiye', org: 'Bianet', url: 'https://bianet.org/haber/minister-earthquakes-left-over-164-000-buildings-collapsed-severely-damaged-in-turkiye-274703?bia_source=rss', date: '2023-02' },
    { t: 'Rapid surface rupture mapping from satellite data: The 2023 Kahramanmaraş, Turkey (Türkiye), earthquake sequence', org: 'USGS', url: 'https://pubs.usgs.gov/publication/70249953', date: '2023' },
    { t: 'Turkey detains building contractors as quake deaths pass 33K', org: 'WJLA (Associated Press)', url: 'https://wjla.com/news/nation-world/turkey-detains-building-contractors-as-quake-deaths-pass-33k-02-12-2023', date: '2023-02' },
    { t: 'Turkey detains 184, including mayor, over collapsed buildings', org: 'MIA (North Macedonia)', url: 'https://mia.mk/en/story/turkey-detains-184-including-mayor-over-collapsed-buildings', date: '2023-02' },
    { t: 'Turkish president hails largest reconstruction mobilization as 455,000th disaster home delivered', org: 'Anadolu Agency', url: 'https://www.aa.com.tr/en/turkiye/turkish-president-hails-largest-reconstruction-mobilization-as-455-000th-disaster-home-delivered/3782673', date: '2025-12' },
    { t: 'First UN convoy since quake enters northwest Syria from Turkey', org: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2023/2/9/un-aid-convoy-syria-turkey-earthquake', date: '2023-02' }
  ],
  checked: 'Checked 2026-12-13: 32 claims checked; death tolls confirmed (AFAD 44,218 and Syria 5,914 on 24 Feb 2023; 53,537 in Feb 2024); unsupported "230+ arrests" replaced by about 130 (12 Feb) and at least 184 (25 Feb); unsupported 354 km and 3 m slip replaced by USGS rupture mapping (>500 km, ~345 km on the East Anatolian Fault); Griffiths quoted exactly; unconfirmed 680,000/390,000 housing figures removed and housing progress (455,000 by Dec 2025) added.; leftovers checked 2026-12-13; final leftovers checked 2026-12-13 (the World Bank Syria URL ending ‘and-displa’ is the press release’s own address as search engines index it, not a cut-off copy: kept)'
};

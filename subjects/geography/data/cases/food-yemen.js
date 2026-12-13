// Case study: food insecurity in Yemen, the Arabian Peninsula (10.3.6), 2015 to today.
GEO.cases['food-yemen'] = {
  facts: [
    { k: 'Acutely food insecure', v: 'about 18.1 million people (IPC Phase 3 or worse), projected from September 2025 (to February 2026, WFP), about half the population', s: [0, 1, 24] },
    { k: 'Emergency and famine', v: '5.5 million in IPC Phase 4 (Emergency) and about 41,000 in Phase 5 (Catastrophe), in areas run by the Houthi (Ansar Allah) authorities (projection from September 2025)', s: [0, 1, 24] },
    { k: 'Food imports', v: 'about 90% of Yemen’s food is imported (IRC); wheat import needs forecast at about 3.8 million tonnes for 2024/25 (FAO)', s: [4, 5] },
    { k: 'Water', v: 'farming takes about 90% of water withdrawals, and about 30% of withdrawals go to qat (FAO)', s: [6] },
    { k: 'Child malnutrition', v: 'about 1 in 2 children under 5 acutely malnourished, over 537,000 severely (UNICEF, March 2025); 49% of under-fives stunted (2022–23 survey)', s: [11, 12, 27] },
    { k: 'Currency', v: 'the rial fell to a record low of about 2,905 per US dollar in Aden in mid-July 2025 (World Bank)', s: [8] },
    { k: 'Cholera', v: 'over 1 million suspected cases by December 2017 (WHO)', s: [13] },
    { k: 'Floods 2024', v: 'about 99,000 ha of farmland hit, mostly in Al Hodeidah and Hajjah (FAO, August 2024)', s: [18] }
  ],
  parts: [
    { h: 'Factors affecting food supply', items: [
      { t: '<b>Water shortage:</b> Yemen is very dry. Farming takes about 90% of the water withdrawn, and groundwater is being pumped about a third faster than it is replaced, leaving a deficit of about 1.4 billion cubic metres a year (FAO).', s: [6] },
      { t: '<b>Qat:</b> about 30% of water withdrawals go to growing qat, a mild stimulant leaf chewed in Yemen, not to food crops.', s: [6, 7] },
      { t: '<b>Extreme weather:</b> farmers face both drought and flash floods. Floods in August 2024 hit about 99,000 ha of farmland, 77,362 ha of it in Al Hodeidah, and affected about 279,000 sheep and goats.', s: [7, 18] },
      { t: '<b>Dependence on imports:</b> Yemen imports about 90% of its food, so supply depends on ports, shipping, fuel and foreign currency. FAO forecast its wheat import needs at about 3.8 million tonnes for 2024/25.', s: [4, 5] },
      { t: '<b>Damaged ports:</b> the northern ports of Al Hodeidah and Ras Isa were attacked in April and May 2025; US strikes on Ras Isa in April destroyed fuel tanks and much of the port, and port operations stayed limited for weeks.', s: [24, 26] }
    ] },
    { h: 'Causes of food insecurity', items: [
      { t: '<b>Conflict:</b> by March 2025 Yemen had been in conflict for ten years. The country is split between the internationally recognised government and the Houthi (Ansar Allah) authorities in the north, which run what the World Bank calls two separate economies.', s: [8, 10, 11] },
      { t: '<b>Economic collapse:</b> because most food is imported, a weak rial makes food dearer. In mid-July 2025 the rial hit about 2,905 per US dollar in Aden. The World Bank said the cost of a basic food basket was up 26% on a year earlier.', s: [5, 8] },
      { t: '<b>Poverty:</b> many families cannot afford enough food. The World Bank reported that more than 60% of households in both parts of the country did not have enough to eat (November 2025).', s: [8] },
      { t: '<b>Cuts in aid:</b> WFP paused general food aid in the Houthi-run north in December 2023, because of a lack of funding and disagreements with the Houthi authorities. In early 2026 it began shutting down its northern operations after restrictions and harassment by the Houthi authorities.', s: [15, 16, 17] },
      { t: '<b>Natural hazards:</b> floods and droughts destroy crops and livestock, as in 2024, adding to a crisis caused mainly by conflict and the economy.', s: [7, 18] }
    ] },
    { h: 'Problems caused by food insecurity', items: [
      { t: '<b>Malnutrition:</b> UNICEF said in March 2025 that 1 in 2 children under five were acutely malnourished, over 537,000 of them severely, which can kill without treatment.', s: [11] },
      { t: '<b>Stunting:</b> 49% of children under five are stunted (too short for their age), according to a 2022–23 national survey cited by UNICEF, which harms learning and health for life.', s: [12, 27] },
      { t: '<b>Famine risk:</b> about 41,000 people were projected to face catastrophic hunger (IPC Phase 5) from September 2025, in areas run by the Houthi authorities.', s: [0, 1, 24] },
      { t: '<b>Disease:</b> hungry people get sick more easily. Yemen’s cholera outbreak passed 500,000 suspected cases by August 2017 and 1 million by December 2017, when most people lacked enough food, fuel, clean water and health care.', s: [13, 14] },
      { t: '<b>Dependence on aid:</b> millions rely on food aid, so cuts and pauses, such as WFP’s in the north, quickly push more people into hunger.', s: [2, 3, 15] }
    ] },
    { h: 'Strategies and techniques used to increase food supply', items: [
      { t: '<b>Emergency food aid:</b> WFP gives food and cash to millions. It saves lives in the short term but adds no lasting supply, and it has been cut by lack of money and by restrictions in the north.', s: [2, 15, 17] },
      { t: '<b>Water harvesting and irrigation (sustainable):</b> the Food Security Response and Resilience Project (funded through the World Bank and run with UNDP) builds rainwater tanks and canals. By early 2026 it had given 22,594 farmers better access to water and brought 13,192 ha under irrigation. This is sustainable because it uses rain that would otherwise run off, instead of draining groundwater.', s: [19, 20] },
      { t: '<b>Cash for work:</b> the same project employed 43,154 people to build and repair farm assets. In Al-Gharegah village a new 360 m canal brought 110 ha of farmland back into use for 280 farmers.', s: [19, 22] },
      { t: '<b>Solar irrigation (sustainable):</b> FAO, with EU and Swedish funding, gave farmers solar-powered pumps and drip irrigation; 106 households now irrigate 98.8 ha while using less groundwater.', s: [21] },
      { t: '<b>Evaluation:</b> these projects work where they reach, but they are small for the size of the crisis. UNDP’s part of the World Bank project works in 50 districts, the World Bank rated the project’s overall risk as high (December 2024), and farmers in Al-Gharegah said more canals and wells still needed repair.', s: [22, 23, 25] },
      { t: '<b>Overall:</b> increasing food supply cannot end hunger while conflict, a falling currency and damaged ports keep food too dear for most families. Peace, a stable economy and steady aid funding matter more than any single farming technique.', s: [5, 8, 9] }
    ] }
  ],
  recall: [
    { q: 'How many people were projected to be acutely food insecure from September 2025?', a: 'About 18.1 million, about half the population', s: [0, 1] },
    { q: 'What share of Yemen’s food is imported?', a: 'About 90%', s: [5] },
    { q: 'What share of water withdrawals goes to qat?', a: 'About 30%', s: [6] },
    { q: 'What share of under-fives were acutely malnourished in March 2025?', a: 'About 1 in 2 (over 537,000 severely)', s: [11] },
    { q: 'What was the rial’s record low in Aden in July 2025?', a: 'About 2,905 per US dollar', s: [8] },
    { q: 'When did WFP pause general food aid in the Houthi-run north, and why?', a: 'December 2023, for lack of funding and because of disagreements with the Houthi authorities', s: [15, 16] },
    { q: 'How many cholera cases were suspected by December 2017?', a: 'Over 1 million', s: [13] },
    { q: 'How many farmers had better water access through the FSRRP by early 2026?', a: '22,594', s: [19] }
  ],
  exam: {
    q: 'For a named country or area, explain the causes of food insecurity and evaluate the strategies used to increase food supply. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Clear, place-specific causes linked to food insecurity (conflict, economy, water, hazards), and an evaluation of named strategies that says what worked, what did not and for whom, with figures. The country is named.'],
      ['Level 2 (4–5 marks)', 'Developed causes or strategies with some place detail, but limited evaluation.'],
      ['Level 1 (1–3 marks)', 'Simple statements (there is war, it is dry, aid is given) that could be about any country.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Yemen has one of the worst food crises in the world: about 18.1 million people, half the population, were projected to be acutely food insecure from September 2025, and about 41,000 faced catastrophic hunger in Houthi-run areas. The main cause is conflict. After ten years of war the country is split between the government and the Houthi authorities, and ports and energy infrastructure have been damaged. Because Yemen imports about 90% of its food, a falling currency makes food dearer: the rial hit about 2,905 per dollar in Aden in July 2025, and over 60% of households did not have enough to eat. Physical factors add to this. Yemen is very dry, farming uses about 90% of water withdrawals, about 30% goes to qat, and floods in 2024 hit about 99,000 ha of farmland. Strategies have had mixed success. WFP food aid saves lives but adds no lasting supply, and it was paused in the north in December 2023 for lack of funding. The Food Security Response and Resilience Project builds rainwater tanks and canals; it gave 22,594 farmers better water access and irrigated 13,192 ha, which is sustainable because it uses rain instead of draining groundwater. FAO’s solar pumps and drip irrigation also save groundwater. However, these projects reach only part of the country (UNDP’s part of the World Bank project works in 50 districts), so they help some farming families but cannot end hunger while conflict and a weak economy keep food unaffordable.'
  },
  sources: [
    { t: 'Yemen – Famine, IPC (ECHO Daily Flash of 1 July 2025)', org: 'ReliefWeb (European Commission DG ECHO)', url: 'https://reliefweb.int/report/yemen/yemen-famine-dg-echo-ipc-integrated-food-security-phase-classification-echo-daily-flash-1-july-2025', date: '2025-07' },
    { t: 'Yemen joint monitoring report, issue 11', org: 'ACAPS', url: 'https://www.acaps.org/fileadmin/Data_Product/Main_media/20251114_ACAPS_Yemen_joint_monitoring_report_issue_11.pdf', date: '2025-11' },
    { t: 'Yemen emergency', org: 'World Food Programme', url: 'https://www.wfp.org/yemen-emergency', date: '2025' },
    { t: 'Nearly half of the population in government-controlled areas of Yemen face acute food insecurity as humanitarian support sharply declines', org: 'FAO', url: 'https://www.fao.org/neareast/news/details/nearly-half-of-the-population-in-government-controlled-areas-of-yemen-face-acute-food-insecurity-as-humanitarian-support-sharply-declines/en', date: '2025-06' },
    { t: 'GIEWS country brief: Yemen', org: 'FAO', url: 'https://www.fao.org/giews/countrybrief/country/YEM/pdf/YEM.pdf', date: '2025' },
    { t: 'Yemen: currency devalues to historic lows, exacerbating hunger needs, warns IRC', org: 'International Rescue Committee', url: 'https://www.rescue.org/press-release/yemen-currency-devalues-historic-lows-exacerbating-hunger-needs-warns-irc', date: '2021' },
    { t: 'FAO Yemen: Supporting efficient water use for agrifood systems transformation in Yemen', org: 'FAO (United Nations Yemen)', url: 'https://yemen.un.org/en/node/249626', date: '2023' },
    { t: 'UNDP Yemen: When water is hard to reach and climate change intensifies', org: 'UNDP (United Nations Yemen)', url: 'https://yemen.un.org/en/node/303299', date: '2025' },
    { t: 'Economic hardship deepens in Yemen', org: 'World Bank', url: 'https://www.worldbank.org/en/news/press-release/2025/11/17/economic-hardship-deepens-in-yemen', date: '2025-11' },
    { t: 'Yemen key message update, July 2025', org: 'FEWS NET', url: 'https://fews.net/middle-east-and-asia/yemen/key-message-update/july-2025', date: '2025-07' },
    { t: 'Economic consequences of the war in Yemen: from macroeconomic shocks to microeconomic pain', org: 'World Bank (blog)', url: 'https://blogs.worldbank.org/en/arabvoices/economic-consequences-war-yemen-macroeconomic-shocks-microeconomic-pain', date: '2021' },
    { t: 'Geneva Palais briefing note on the situation for children in Yemen after 10 years of conflict', org: 'UNICEF', url: 'https://www.unicef.org/press-releases/geneva-palais-briefing-note-situation-children-yemen-after-10-years-conflict', date: '2025-03' },
    { t: 'Alarming rates of stunting threaten nearly half Yemen’s children', org: 'UNICEF Yemen', url: 'https://www.unicef.org/yemen/stories/alarming-rates-stunting-threaten-nearly-half-yemens-children', date: '2025' },
    { t: 'Suspected cholera cases in Yemen surpass one million, reports UN health agency', org: 'UN News', url: 'https://news.un.org/en/story/2017/12/640331-suspected-cholera-cases-yemen-surpass-one-million-reports-un-health-agency', date: '2017-12' },
    { t: 'Cholera count reaches 500 000 in Yemen', org: 'World Health Organization', url: 'https://www.who.int/news/item/14-08-2017-cholera-count-reaches-500-000-in-yemen', date: '2017-08' },
    { t: 'WFP pauses food distributions in northern areas of Yemen', org: 'World Food Programme', url: 'https://www.wfp.org/news/wfp-pauses-food-distributions-northern-areas-yemen', date: '2023-12' },
    { t: 'WFP suspends food distribution in Houthi-controlled areas of Yemen', org: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2023/12/5/wfp-suspends-food-distribution-in-houthi-controlled-areas-of-yemen', date: '2023-12' },
    { t: 'World Food Programme terminates all staff contracts in rebel-held Yemen, UN says', org: 'Euronews', url: 'https://euronews.com/2026/01/29/world-food-programme-terminates-all-staff-contracts-in-rebel-held-yemen-un-says', date: '2026-01' },
    { t: 'Rapid assessment of flood impacts on Yemeni agriculture, August 2024', org: 'FAO (ReliefWeb)', url: 'https://reliefweb.int/report/yemen/rapid-assessment-flood-impacts-yemeni-agriculture-august-2024', date: '2024-09' },
    { t: 'Food Security Response and Resilience Project (FSRRP) fact sheet, Q1 2026', org: 'UNDP', url: 'https://www.undp.org/sites/g/files/zskgke326/files/2026-05/2026-q1-fsrrp-fact-sheet-en.pdf', date: '2026-05' },
    { t: 'Yemen Food Security Response and Resilience Project (P176129)', org: 'World Bank', url: 'https://projects.worldbank.org/en/projects-operations/project-detail/P176129', date: '2026' },
    { t: 'Supporting livelihoods, resilience and climate adaptation in Yemen', org: 'FAO', url: 'https://www.fao.org/neareast/news/stories/details/supporting-livelihoods-resilience-and-climate-adaptation-in-yemen/en', date: '2025' },
    { t: 'From barren to bountiful: Reviving farmlands in Al-Gharegah Village, Yemen', org: 'UNDP', url: 'https://www.undp.org/node/579151', date: '2025' },
    { t: 'Implementation Status and Results Report: Yemen Food Security Response and Resilience Project (P176129)', org: 'World Bank', url: 'https://documents1.worldbank.org/curated/en/099121324160024682/text/P176129-1385ec01-a2f8-44e1-8bab-015728d09538.txt', date: '2024-12' },
    { t: 'WFP Yemen situation report #5, 27 June 2025', org: 'World Food Programme (ReliefWeb)', url: 'https://reliefweb.int/report/yemen/wfp-yemen-situation-report-5-27-june-2025-enar', date: '2025-06' },
    { t: 'Yemen Food Security Response and Resilience Project (FSRRP)', org: 'UNDP Yemen', url: 'https://www.undp.org/yemen/projects/yemen-food-security-response-and-resilience-project-fsrrp', date: '2026' },
    { t: 'Yemen: US strikes on port an apparent war crime', org: 'Human Rights Watch', url: 'https://www.hrw.org/news/2025/06/04/yemen-us-strikes-on-port-an-apparent-war-crime', date: '2025-06' },
    { t: '9 years into the conflict in Yemen, millions of children are malnourished and stunted', org: 'UNICEF', url: 'https://www.unicef.org/press-releases/9-years-conflict-yemen-millions-children-are-malnourished-and-stunted', date: '2024-03' }
  ],
  checked: 'Checked 2026-12-13: 16 claims checked; wheat 3.8 Mt reworded as FAO’s forecast import need, unconfirmed FEWS NET 38% basket rise replaced by the World Bank’s 26%, unconfirmed 9.5 million (WFP pause) and FAO seeds for 9,000 farmers removed, ports item rewritten to the confirmed April–May 2025 Hodeidah and Ras Isa strikes, stunting set to 49% (MICS 2022–23); floods 99,000 ha / 77,362 ha / 279,000 animals, rial 2,905, WFP 2026 shutdown, cholera 500k and 1m, FAO solar 106 households / 98.8 ha and Al-Gharegah figures confirmed.'
};

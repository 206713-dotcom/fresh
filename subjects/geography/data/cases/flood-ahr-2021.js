// Case study: the Ahr valley floods, Germany, July 2021 (1.3.8, a river flood)
GEO.cases['flood-ahr-2021'] = {
  facts: [
    { k: 'River', v: 'The Ahr, a tributary of the Rhine in the Eifel hills, Rhineland-Palatinate, western Germany (an HIC)', s: [0] },
    { k: 'When', v: '14–15 July 2021; the river peaked at Altenahr between midnight and 1 a.m. on 15 July', s: [0] },
    { k: 'Rainfall', v: 'About 115 mm in 72 hours averaged over the Ahr catchment (12–15 July), and more than 150 mm in places, from the low-pressure system “Bernd”, falling on saturated soils', s: [0, 22] },
    { k: 'Peak flow', v: 'Reconstructed at about 750–1,100 m³/s at Altenahr; estimates vary because the gauge was destroyed, so it could not be measured', s: [0] },
    { k: 'Deaths', v: '134 in the Ahr valley, of 190 flood deaths in Germany', s: [0] },
    { k: 'Bridges', v: '62 of the 112 bridges along the flooded 40 km of the Ahr were destroyed', s: [2] },
    { k: 'Cost', v: 'About €33 billion of damage in Germany (Munich Re estimate); insured losses about €7 billion (German insurers’ association GDV, August 2021), later raised to €8.2 billion', s: [6, 19, 20] },
    { k: 'Climate change', v: 'Made such rain 1.2 to 9 times more likely and 3–19% heavier in a day (World Weather Attribution, August 2021)', s: [3, 4] },
    { k: 'Rebuilding fund', v: 'Up to €30 billion for the whole flood area, shared by the federal government and the states (2021)', s: [5] }
  ],
  parts: [
    { h: 'The causes and impacts of a flood for a named river', items: [
      { t: '<b>Physical cause: extreme rain.</b> The low-pressure system Bernd stalled over the Eifel and dropped about 115 mm of rain in 72 hours on average over the Ahr catchment, and more than 150 mm in places, onto soils that were already saturated, so most of it became surface runoff.', s: [0, 22] },
      { t: '<b>Physical cause: the shape of the valley.</b> The Ahr flows through a steep, narrow valley with narrow floodplains, so the runoff reached the river fast and the water could not spread out. Upstream at Müsch the river began rising between 8 and 10 a.m. on 14 July and peaked that evening.', s: [0] },
      { t: '<b>Human cause: bridges and debris.</b> Floating debris, much of it wood, jammed at bridges, especially those with gaps of 10 m or less between piers, and acted like dams. Studies found this clogging raised the water level behind the bridges.', s: [14] },
      { t: '<b>Human cause: underestimated risk.</b> A flood of similar size had happened in 1804, but the official hazard map in July 2021 greatly underestimated the area that could be flooded, so many homes stood in places thought to be safe.', s: [0] },
      { t: '<b>Climate change.</b> World Weather Attribution found that a warmer climate made one-day rainfall like this 1.2 to 9 times more likely and 3–19% heavier in Western Europe.', s: [3, 4] },
      { t: '<b>Social impacts.</b> 134 people died in the Ahr valley. At a Lebenshilfe home for disabled people in Sinzig, 12 residents drowned. A survey found that 29% of people asked in Rhineland-Palatinate received no warning at all.', s: [0, 15, 1] },
      { t: '<b>Economic impacts.</b> Munich Re put damage in Germany at about €33 billion; German insurers first estimated insured losses at about €7 billion, later €8.2 billion, so most of the damage was not insured. Of 112 bridges on the flooded 40 km of the Ahr, 62 were destroyed, and about 12.5 of the 18 miles of the Ahr valley railway from Remagen to Ahrbrück were wrecked, with all seven of its bridges.', s: [19, 6, 20, 2, 16] },
      { t: '<b>Environmental impacts.</b> The flood eroded and carried away large volumes of sediment from the river banks and valley floor, most where the peak flow was high and the valley floor narrow. Bridges that were destroyed affected how much was lost.', s: [17] }
    ] },
    { h: 'The strategies and techniques used to manage the flooding of the river; including sustainable', items: [
      { t: '<b>Warnings in 2021.</b> The Ahrweiler district issued a flood warning on the afternoon of 14 July, but a state of emergency was declared and people within 50 m on either side of the river were told to leave only at 23:09, when the water was already rising fast. Evaluation: warnings were given, but turning them into clear, early action failed.', s: [0] },
      { t: '<b>New warnings: Cell Broadcast.</b> After the flood Germany introduced Cell Broadcast, which sends alerts to every phone in an area. It started on 23 February 2023 after a first national test on 8 December 2022. It reaches people even if they have no warning app.', s: [7, 8, 1] },
      { t: '<b>Land-use zoning.</b> New flood zone maps show where new building is no longer allowed. Under the new zones in the Ahr valley, nothing new may be built in the red zone, new buildings in the yellow zone must stand on stilts, and in the green zone they may not have basements. This is sustainable because it keeps people and property out of harm’s way at little cost.', s: [9, 10] },
      { t: '<b>Evaluation of rebuilding.</b> Only 34 damaged homes were barred from being rebuilt because of flood risk, and the state government allowed most destroyed houses to be rebuilt where they stood. Critics say this will not stop a repeat: it suited owners who wanted to stay but leaves many at risk.', s: [9, 11, 21] },
      { t: '<b>Rebuilt bridges.</b> Bridges are being replaced with designs that meet new flood-protection rules, such as the new Heppinger Bridge, which replaces a stone bridge almost entirely destroyed in 2021. Bridges with narrow gaps between piers trapped the most debris in 2021, so wider openings lower the risk of a bridge acting as a dam.', s: [13, 14] },
      { t: '<b>Storing water upstream.</b> Researchers screened the valley for places to hold back floodwater. Because the valley is so steep, only about 31 km², roughly 3% of the catchment, is gently sloping land outside towns, so big retention basins and dams are hard to fit in.', s: [12] },
      { t: '<b>Paying for recovery.</b> A rebuilding fund of up to €30 billion, shared equally by the federal government and the states, pays up to 80% of damage to households, firms and public bodies. Research projects such as KAHR study how to rebuild in a sustainable, flood-resilient way.', s: [5, 18] }
    ] }
  ],
  recall: [
    { q: 'How many people died in the Ahr valley in July 2021?', a: '134 (of 190 flood deaths in Germany).', s: [0] },
    { q: 'How much rain fell on average over the Ahr catchment in 72 hours?', a: 'About 115 mm (more than 150 mm in places).', s: [0, 22] },
    { q: 'What was the name of the low-pressure system?', a: 'Bernd.', s: [0, 3] },
    { q: 'How many of the 112 bridges on the flooded stretch of the Ahr were destroyed?', a: '62.', s: [2] },
    { q: 'How large is Germany’s rebuilding fund?', a: 'Up to €30 billion.', s: [5] },
    { q: 'At what time on 14 July was a state of emergency declared and people within 50 m of the river told to leave?', a: '23:09.', s: [0] },
    { q: 'When did Germany’s Cell Broadcast warning system start?', a: '23 February 2023.', s: [7] },
    { q: 'How many damaged homes were barred from being rebuilt?', a: '34.', s: [9, 21] }
  ],
  exam: {
    q: 'For a named example of a river flood, describe its causes and impacts and evaluate the strategies used to manage the flooding. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer. Physical and human causes and a range of impacts are developed with accurate detail, and strategies are evaluated: what worked, what did not, and for whom. A sustainable strategy is identified and explained.'],
      ['Level 2 (4–5 marks)', 'Developed points on causes, impacts and strategies, with some place detail, but evaluation is limited or one part is thin.'],
      ['Level 1 (1–3 marks)', 'Simple statements about causes, impacts or strategies that could apply to any flood; no named place or detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'In July 2021 the River Ahr in western Germany flooded. A low-pressure system, Bernd, dropped about 115 mm of rain in 72 hours on average over the Ahr catchment, and more than 150 mm in places, onto saturated soils, so most of it ran off. The Ahr’s valley is steep and narrow, so the water rose fast and could not spread out. Debris jammed against bridges and acted as dams, raising the water further. Climate change made such rain up to 19% heavier. The impacts were severe for an HIC. 134 people died in the valley, including 12 residents of a care home in Sinzig. 62 of the 112 bridges on the flooded stretch were destroyed and most of the valley railway was wrecked. Damage in Germany was about €33 billion, but insured losses were only about €7–8 billion. Management before the flood failed. A flood warning was issued that afternoon, but the evacuation order for people within 50 m of the river came only at 23:09 on 14 July, and 29% of people surveyed got no warning. Afterwards Germany introduced Cell Broadcast alerts to every phone from February 2023, which should reach more people next time. New flood zone maps ban new building in the most dangerous areas and require new buildings to stand on stilts in others. This is sustainable because it keeps people out of harm’s way cheaply. However, only 34 homes were barred from rebuilding, so many people remain at risk. Large retention basins are hard to build in such a steep valley. A €30 billion fund pays for rebuilding, but it mostly restores what was there before.'
  },
  sources: [
    { t: 'Natural Hazards and Earth System Sciences, volume 25, page 581 (2025): study of the July 2021 Ahr flood (Rhein and Kreibich)', org: 'European Geosciences Union (Copernicus Publications)', url: 'https://nhess.copernicus.org/articles/25/581/2025/', date: '2025' },
    { t: 'Performance of the flood warning system in Germany in July 2021 – insights from affected residents (Thieken and others, Natural Hazards and Earth System Sciences 23, 973)', org: 'European Geosciences Union (Copernicus Publications)', url: 'https://nhess.copernicus.org/articles/23/973/2023/nhess-23-973-2023.html', date: '2023' },
    { t: 'Brief communication: Critical infrastructure impacts of the 2021 mid-July western European flood event (Natural Hazards and Earth System Sciences 22, 3831)', org: 'European Geosciences Union (Copernicus Publications)', url: 'https://nhess.copernicus.org/articles/22/3831/2022/', date: '2022' },
    { t: 'Heavy rainfall which led to severe flooding in Western Europe made more likely by climate change', org: 'World Weather Attribution', url: 'https://www.worldweatherattribution.org/heavy-rainfall-which-led-to-severe-flooding-in-western-europe-made-more-likely-by-climate-change', date: '2021-08' },
    { t: 'Climate change made floods in Western Europe more likely', org: 'World Meteorological Organization', url: 'https://wmo.int/node/14172', date: '2021-08' },
    { t: 'Flood assistance', org: 'The Federal Government of Germany', url: 'https://www.bundesregierung.de/breg-en/news/flood-aid-1952030', date: '2021' },
    { t: 'Insured Damage From Germany’s Deadly July Floods Estimated at €7B', org: 'Insurance Journal', url: 'https://www.insurancejournal.com/news/international/2021/08/27/629134.htm', date: '2021-08' },
    { t: 'Cell Broadcast: Neues Warnsystem für Katastrophen in Deutschland', org: 'Verbraucherzentrale (German consumer advice centre)', url: 'https://www.verbraucherzentrale.de/wissen/digitale-welt/mobilfunk-und-festnetz/cell-broadcast-neues-warnsystem-fuer-katastrophen-in-deutschland-77578' },
    { t: 'Cell Broadcast: BBK introduces all-clear messages', org: 'heise online', url: 'https://heise.de/-11093382' },
    { t: 'Germany: Building back sustainably after a flood', org: 'PreventionWeb (UN Office for Disaster Risk Reduction), from Deutsche Welle', url: 'https://www.preventionweb.net/news/germany-building-back-sustainably-after-flood' },
    { t: 'Ein Jahr nach dem Ahrtal-Hochwasser', org: 'taz', url: 'https://taz.de/Ein-Jahr-nach-dem-Ahrtal-Hochwasser/!5863831', date: '2022-07' },
    { t: 'Germany’s 2021 floods and rebuilding', org: 'Clean Energy Wire', url: 'https://www.cleanenergywire.org/node/9697' },
    { t: 'EGU23-16327 (Wingen and others): retention potential in the Ahr catchment', org: 'European Geosciences Union General Assembly 2023', url: 'https://meetingorganizer.copernicus.org/EGU23/EGU23-16327.html', date: '2023' },
    { t: 'Progress in the reconstruction of the Heppinger Bridge in the Ahr valley', org: 'schlaich bergermann partner', url: 'https://www.sbp.de/en/news/fortschritt-beim-wiederaufbau-der-heppinger-bruecke-im-ahrtal/', date: '2025-06' },
    { t: 'Bridge Clogging in Belgium and Germany During the 2021 Floods (Poppema and others, Water Resources Research)', org: 'University of Liège repository (ORBi)', url: 'https://orbi.uliege.be/bitstream/2268/324128/1/Water%20Resources%20Research%20-%202025%20-%20Poppema%20-%20Bridge%20Clogging%20in%20Belgium%20and%20Germany%20During%20the%202021%20Floods.pdf', date: '2025' },
    { t: 'Zwölf Tote bei Flutkatastrophe an der Ahr: Lebenshilfe bangt heute um Zukunft', org: 't-online', url: 'https://www.t-online.de/nachrichten/panorama/katastrophen/id_92357598/zwoelf-tote-bei-flutkatastrophe-an-der-ahr-lebenshilfe-bangt-heute-um-zukunft.html', date: '2022-07' },
    { t: 'Floods close rail lines in Europe for months or longer', org: 'Trains', url: 'https://trains.com/?p=104543', date: '2021-07' },
    { t: 'Environmental Sciences Europe (2025): river and valley change in the 2021 Ahr flood', org: 'Springer Nature', url: 'https://link.springer.com/10.1186/s12302-025-01130-9', date: '2025' },
    { t: 'Flood resilience: Research on sustainable reconstruction', org: 'University of Stuttgart', url: 'https://www.uni-stuttgart.de/en/university/news/all/Flood-resilience-Research-on-sustainable-reconstruction/', date: '2024-06' },
    { t: 'German Floods Cost a Record $40 Billion, Munich Re Estimates', org: 'Bloomberg', url: 'https://www.bloomberg.com/news/articles/2022-01-10/german-floods-cost-a-record-40-billion-munich-re-estimates', date: '2022-01' },
    { t: '2021 the costliest year of natural catastrophes in Germany, says the GDV', org: 'Reinsurance News', url: 'https://www.reinsurancene.ws/2021-the-costliest-year-of-natural-catastrophes-in-germany-says-the-gdv/', date: '2022' },
    { t: 'Nach der Flut an der Ahr 2021', org: 'Bundeszentrale für politische Bildung (German Federal Agency for Civic Education)', url: 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/522893/nach-der-flut-an-der-ahr-2021/' },
    { t: 'More than heavy rain turning into fast-flowing water – a landscape perspective on the 2021 Eifel floods (Dietze and others, Natural Hazards and Earth System Sciences 22, 1845)', org: 'European Geosciences Union (Copernicus Publications)', url: 'https://nhess.copernicus.org/articles/22/1845/2022/nhess-22-1845-2022.html', date: '2022' }
  ],
  checked: 'Checked 2026-12-13: 30 claims checked; insured losses corrected (GDV, not Munich Re: €7 billion first, later €8.2 billion); state-of-emergency question corrected from Altenahr to the Ahrweiler district; zoning rules no longer pinned to Walporzheim; real titles given for the NHESS papers (two in full, the 2025 study described); sources added for Munich Re, GDV and the 34 barred homes; leftovers checked 2026-12-13; final leftovers checked 2026-12-13 (rainfall now about 115 mm in 72 hours averaged over the Ahr catchment, more than 150 mm in places, with Dietze and others added)'
};

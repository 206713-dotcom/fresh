// Case study: pollution of the River Rhine, from the 1986 Sandoz spill to today (1.3.9, a polluted river)
GEO.cases['pollution-rhine'] = {
  facts: [
    { k: 'River', v: 'The Rhine, about 1,233 km from the Swiss Alps to the North Sea through Switzerland, France, Germany and the Netherlands (all HICs); its basin is shared by nine states', s: [11, 12] },
    { k: 'People', v: 'About 58–60 million people live in the Rhine basin (ICPR figures, which differ by date)', s: [12, 10] },
    { k: 'Sandoz fire', v: '1 November 1986, at a Sandoz chemical warehouse in Schweizerhalle near Basel, Switzerland', s: [0, 5] },
    { k: 'Chemicals', v: 'About 1,350 tonnes stored in the warehouse; around 20 tonnes of insecticides, fungicides and herbicides were washed into the river by firefighting water', s: [1, 2] },
    { k: 'Fish killed', v: 'Almost all eels from Schweizerhalle to the Loreley rock, about 400 km downstream', s: [0] },
    { k: 'Drinking water', v: 'Water works stopped taking water along about 900 km of the river, down to the Netherlands', s: [3] },
    { k: 'Rhine Action Programme', v: '1987–2000; aims included salmon back in the Rhine by 2000 and a 50–70% cut in dangerous substances between 1985 and 1995', s: [6] },
    { k: 'Sewage treatment', v: 'Over 96% of people in the basin connected to wastewater treatment plants (ICPR)', s: [12] },
    { k: 'Today’s target', v: 'Rhine 2040 (adopted 2020): cut micropollutant inputs by at least 30% by 2040, compared with 2016–2018', s: [13, 15] }
  ],
  parts: [
    { h: 'The causes and impacts of pollution in a named river', items: [
      { t: '<b>Cause: industry and towns along the river.</b> The Rhine flows past big chemical works and cities. The International Commission for the Protection of the Rhine (ICPR) was set up in 1950 because the river was being used as an open sewer; water quality only began to improve slightly from the mid-1970s, when the first wastewater treatment plants opened.', s: [11, 19] },
      { t: '<b>Cause: an accident, the Sandoz fire.</b> On 1 November 1986 a fire broke out in a Sandoz chemical warehouse at Schweizerhalle near Basel, which held about 1,350 tonnes of chemicals, including insecticides, herbicides and mercury compounds. Water used to fight the fire washed around 20 tonnes of farm chemicals into the Rhine.', s: [0, 1, 2] },
      { t: '<b>Impact on wildlife.</b> The river turned red. Almost all the eels were killed between Schweizerhalle and the Loreley rock, about 400 km downstream, and there were large kills of other fish, especially salmon and trout species, and of the small animals living on the river bed.', s: [0, 5] },
      { t: '<b>Impact on people.</b> Water works along about 900 km of the river, as far as the Netherlands, stopped taking in water; raw-water intake was stopped from 9 to 18 November. About 25,000 people in one Middle Rhine area had drinking water brought by tanker lorries.', s: [3, 4] },
      { t: '<b>Economic impact.</b> Sandoz (which later merged into Novartis) paid about 43 million Swiss francs in damages to people in Switzerland, France, Germany and the Netherlands.', s: [2] },
      { t: '<b>Long-term impact.</b> A scientific review 23 years later found that the river recovered, and judged the disaster’s effects, seen over the long term, to be positive.', s: [5] },
      { t: '<b>Today’s cause: micropollutants.</b> Traces of medicines, pesticides and industrial chemicals pass through sewage works into the river. In 2025 the ICPR found that some were falling but four, such as the antibiotic sulfamethoxazole, were rising.', s: [13, 14] }
    ] },
    { h: 'The strategies and techniques used to manage pollution levels in the river; including sustainable', items: [
      { t: '<b>International co-operation: the Rhine Action Programme (1987–2000).</b> After Sandoz, the Rhine countries agreed to cut inputs of dangerous substances by 50–70% between 1985 and 1995 and to bring salmon back by 2000. The ICPR says the programme largely achieved or passed its targets. This works because a river shared by nine states can only be cleaned if all of them act.', s: [6, 12] },
      { t: '<b>Warning and Alarm Plan.</b> The ICPR set up a warning plan so that a spill is reported at once to every country downstream, and monitoring stations test the water constantly; the station at Basel has sampled round the clock since 1993 for about 380 parameters. The number of reported incidents has fallen considerably, and Germany’s environment agency says accidental pollution was down by over 99% by 1999 compared with the 1970s and 1980s.', s: [3, 20, 18] },
      { t: '<b>Sewage treatment.</b> Over 96% of the basin’s people are now connected to wastewater treatment plants, and inputs of heavy metals, already cut sharply between 1987 and 2000, have been kept low.', s: [12, 19] },
      { t: '<b>Salmon 2000 and fish passes.</b> Fish passes were built at weirs, such as the one at Iffezheim that opened in 2000, so salmon can swim upstream. In 2020 a record number of returning salmon was counted at Gambsheim. Evaluation: salmon are back, but an evaluation of the programme found that a self-sustaining population had not been achieved.', s: [8, 9, 7] },
      { t: '<b>A fourth treatment stage (sustainable).</b> Since 2016 Switzerland has been upgrading about 100 of its 700 or so sewage works with an extra stage (ozone or activated carbon) that removes medicines and pesticides. It is paid for by a charge of 9 Swiss francs per connected resident a year until 2040, towards about 1.4 billion francs in all. It is sustainable because it cuts pollution at source for the long term, and the people who produce the wastewater pay.', s: [17, 16, 14] },
      { t: '<b>Rhine 2040.</b> Adopted in 2020, it aims to cut micropollutant inputs by at least 30% by 2040 compared with 2016–2018. The 2025 interim report found significant falls for 8 of 21 indicator substances, but said industry and farming must also do more.', s: [13, 14, 15] },
      { t: '<b>Overall evaluation.</b> The Rhine is far cleaner than in the 1970s and 1980s and accidents are rarer, which helps the 58–60 million people who depend on it. But new pollutants such as medicines are harder to remove, and upgrading sewage works is expensive.', s: [18, 14, 12] }
    ] }
  ],
  recall: [
    { q: 'When and where did the Sandoz fire happen?', a: '1 November 1986, at Schweizerhalle near Basel, Switzerland.', s: [0] },
    { q: 'How far downstream were almost all the eels killed?', a: 'About 400 km, to the Loreley rock.', s: [0] },
    { q: 'Along how much of the river did water works stop taking in water?', a: 'About 900 km, down to the Netherlands.', s: [3] },
    { q: 'When did the Rhine Action Programme run, and what did it aim to cut dangerous substances by?', a: '1987–2000; by 50–70% between 1985 and 1995.', s: [6] },
    { q: 'When was the ICPR founded?', a: '1950.', s: [11] },
    { q: 'What is the Rhine 2040 target for micropollutants?', a: 'A cut of at least 30% by 2040, compared with 2016–2018.', s: [13] },
    { q: 'What fee pays for Switzerland’s upgraded sewage works?', a: '9 Swiss francs per connected resident a year, until 2040.', s: [17] }
  ],
  exam: {
    q: 'For a named example of a polluted river, describe the causes and impacts of the pollution and evaluate the strategies used to manage pollution levels. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer. Causes and a range of impacts are developed with accurate detail, and strategies are evaluated: what worked, what did not, and for whom. A sustainable strategy is identified and explained.'],
      ['Level 2 (4–5 marks)', 'Developed points on causes, impacts and strategies, with some place detail, but evaluation is limited or one part is thin.'],
      ['Level 1 (1–3 marks)', 'Simple statements about causes, impacts or strategies that could apply to any river; no named place or detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'The River Rhine flows about 1,233 km from the Swiss Alps to the North Sea, past large chemical works and cities. For decades sewage and industrial waste made it so polluted that it was used as an open sewer. On 1 November 1986 a fire at the Sandoz chemical warehouse at Schweizerhalle near Basel washed around 20 tonnes of pesticides into the river with the firefighting water. Almost all the eels were killed for about 400 km downstream, and water works along about 900 km stopped taking water, so about 25,000 people had water brought by tanker. Today the main problem is micropollutants such as medicines and pesticides that pass through sewage works. Because the river is shared by nine states, the countries worked together through the ICPR. The Rhine Action Programme (1987–2000) aimed to cut dangerous substances by 50–70% and bring salmon back by 2000, and the ICPR says it largely met its targets. A Warning and Alarm Plan now alerts every country downstream at once, and accidental pollution fell by over 99% by 1999. Over 96% of people in the basin are connected to sewage treatment. Fish passes such as the one at Iffezheim let salmon return, but a study found the population was not yet self-sustaining. The most sustainable strategy is Switzerland’s fourth treatment stage, which removes medicines at about 100 sewage works and is paid for by a charge of 9 francs per connected resident a year, so the people who make the wastewater pay and pollution is cut at source. However, the Rhine 2040 target of a 30% cut is not yet met, and some substances are rising.'
  },
  sources: [
    { t: 'Schweizerhalle: a fire sparks action on major accident prevention', org: 'Swiss Federal Office for the Environment (FOEN/BAFU)', url: 'https://www.bafu.admin.ch/en/schweizerhalle-a-fire-sparks-action-on-major-accident-prevention' },
    { t: 'River Rhine washes away traces of disaster', org: 'swissinfo.ch', url: 'https://swissinfo.ch/eng/river-rhine-washes-away-traces-of-disaster/5534892' },
    { t: 'Schweizerhalle still casts shadow 20 years on', org: 'swissinfo.ch', url: 'https://www.swissinfo.ch/eng/schweizerhalle-still-casts-shadow-20-years-on/9147666', date: '2006' },
    { t: 'Prevention of accidents', org: 'International Commission for the Protection of the Rhine (ICPR)', url: 'https://www.iksr.org/en/topics/pollution/prevention-of-accidents' },
    { t: '30 years after Sandoz: background', org: 'International Commission for the Protection of the Rhine (ICPR)', url: 'https://www.iksr.org/fileadmin/user_upload/Dokumente_en/Press_Releases/30_Jahre_nach_SANDOZ_Hintergrund.docx_de-DE_en-GB.pdf', date: '2016' },
    { t: 'The Rhine red, the fish dead—the 1986 Schweizerhalle disaster, a retrospect and long-term impact assessment (Giger)', org: 'RERO DOC (Environmental Science and Pollution Research)', url: 'https://doc.rero.ch/record/317970?ln=en', date: '2009' },
    { t: 'Rhine Action Programme', org: 'International Commission for the Protection of the Rhine (ICPR)', url: 'https://www.iksr.org/en/icpr/predecessor-programmes/rhine-action-programme' },
    { t: 'Evaluation of the salmon rehabilitation in the River Rhine (Cazemier and others)', org: 'Flanders Marine Institute (VLIZ) repository', url: 'https://www.vliz.be/imisdocs/publications/ocrd/275670.pdf' },
    { t: 'Salmon 2020', org: 'International Commission for the Protection of the Rhine (ICPR)', url: 'https://www.iksr.org/en/icpr/rhine-2020/salmon-2020' },
    { t: 'Adult salmon returns 2020', org: 'International Commission for the Protection of the Rhine (ICPR)', url: 'https://www.iksr.org/fileadmin/user_upload/DKDM/Dokumente/Daten-Statistiken/EN/stat_En_Adult_salmon_2020.pdf', date: '2020' },
    { t: 'The Rhine', org: 'International Commission for the Protection of the Rhine (ICPR)', url: 'https://iksr.org/en/topics/rhine' },
    { t: 'The Rhine for everyone', org: 'International Commission for the Protection of the Rhine (ICPR)', url: 'https://iksr.org/fileadmin/user_upload/DKDM/Dokumente/Broschueren/EN/bro_En_2017_Rhine_for_everyone.pdf', date: '2017' },
    { t: 'Internationally coordinated management plan for the Rhine: summary', org: 'International Commission for the Protection of the Rhine (ICPR)', url: 'https://www.iksr.org/fileadmin/user_upload/Dokumente_en/Inventory_Parts/bwp_kurzfassung-en.pdf', date: '2009' },
    { t: 'Micropollutants', org: 'International Commission for the Protection of the Rhine (ICPR)', url: 'https://www.iksr.org/en/topics/pollution/micropollutants' },
    { t: 'Interim report shows first positive developments regarding micropollutants in the Rhine', org: 'International Commission for the Protection of the Rhine (ICPR)', url: 'https://www.iksr.org/en/press/press-releases/press-releases-individual-presentation/interim-report-shows-first-positive-developments-regarding-micropollutants-in-the-rhine', date: '2025-12' },
    { t: 'Rhine 2040: water quality', org: 'International Commission for the Protection of the Rhine (ICPR)', url: 'https://www.iksr.org/en/icpr/rhine-2040/water-quality' },
    { t: 'Implementation of measures to reduce micropollutants in wastewater', org: 'Swiss Federal Audit Office', url: 'https://www.efk.admin.ch/en/audit/implementation-of-measures-to-reduce-micropollutants-in-wastewater-federal-office-for-the-environment/' },
    { t: '100 Water Treatment Plants must be Upgraded – Eawag Info day 2015', org: 'Swiss Federal Government (admin.ch)', url: 'https://admin.ch/gov/en/start/documentation/media-releases.msg-id-58567.html', date: '2015' },
    { t: 'Risk management in river basins', org: 'German Environment Agency (Umweltbundesamt)', url: 'https://www.umweltbundesamt.de/en/topics/economics-consumption/plant-safety/risk-management-in-river-basins' },
    { t: 'Water quality', org: 'International Commission for the Protection of the Rhine (ICPR)', url: 'https://www.iksr.org/en/topics/water-quality' },
    { t: 'International monitoring network records environmental transgressions', org: 'Swiss Federal Office for the Environment (FOEN/BAFU)', url: 'https://www.bafu.admin.ch/en/international-monitoring-network-records-environmental-transgressions' }
  ],
  checked: ''
};

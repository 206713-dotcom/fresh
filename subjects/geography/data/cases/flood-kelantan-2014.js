// Case study: the Kelantan River floods, Malaysia, December 2014 (1.3.8, a river flood)
GEO.cases['flood-kelantan-2014'] = {
  facts: [
    { k: 'River', v: 'The Kelantan River (Sungai Kelantan) and its basin, north-east Peninsular Malaysia (an MIC)', s: [1, 2] },
    { k: 'When', v: 'Two waves in December 2014: 14–17 December and 20–24 December', s: [2] },
    { k: 'Name', v: '“Bah Kuning”, the yellow flood, because the water carried so much mud', s: [0] },
    { k: 'Rainfall', v: 'More than 1,000 mm at places such as Kuala Krai between 11 and 25 December 2014; a normal month on the east coast brings 500–600 mm', s: [1] },
    { k: 'Deaths', v: '13–14 in Kelantan, by different counts; 21 in Malaysia as a whole', s: [0, 19] },
    { k: 'Displaced', v: 'Counts vary: about 158,000 people in Kelantan by the National Security Council’s count (31 December 2014), and about 202,000 in a 2015 medical journal article', s: [19, 0] },
    { k: 'Damage', v: 'For the floods across Malaysia, estimates range from close to RM1 billion (about US$284 million, January 2015, not counting farming losses) to more than US$700 million', s: [7, 8] },
    { k: 'Scale', v: 'The largest flood recorded in Kelantan’s history, and the worst on record for depth and extent of flooding', s: [0, 3] }
  ],
  parts: [
    { h: 'The causes and impacts of a flood for a named river', items: [
      { t: '<b>Physical cause: monsoon rain.</b> The north-east monsoon, which blows from November to March, brought extremely heavy and long-lasting rain. More than 1,000 mm fell at places such as Kuala Krai between 11 and 25 December 2014, about double a normal month’s rain on the east coast.', s: [1, 4] },
      { t: '<b>Physical cause: two waves of rain.</b> The flood came in two phases, 14–17 December and 20–24 December, so the river was already high when the second, larger burst of rain arrived.', s: [2] },
      { t: '<b>Human cause: land-use change (disputed).</b> Logging and clearing of forest for farming upstream, around Gua Musang, have been named as possible causes because bare ground lets rain run off faster. A federal minister said he had proof of illegal logging there, but the Kelantan state government denied that logging caused the floods.', s: [3, 5, 6, 18] },
      { t: '<b>Social impacts.</b> About 158,000 to 202,000 people were displaced in Kelantan, by different counts, and 13 to 14 people died there (21 in Malaysia as a whole). On 21 December alone, 21,328 people were already in 84 relief centres. Hospital Universiti Sains Malaysia was the only fully working hospital in the state.', s: [0, 19, 14] },
      { t: '<b>Economic impacts.</b> Estimates of damage for the floods across Malaysia range from close to RM1 billion (about US$284 million, an early figure that left out losses to rubber, oil palm and other farming) to more than US$700 million, much of it damage to infrastructure.', s: [7, 8] },
      { t: '<b>Long-term impacts.</b> A year later many victims were still waiting for new homes, and a government audit later found that 40% of the homes for 2014 flood victims were not ready, with some families still living in tents.', s: [10, 9] },
      { t: '<b>Environmental impacts.</b> The floodwater carried huge amounts of mud, which gave the flood its name and covered land and buildings with sediment.', s: [0] }
    ] },
    { h: 'The strategies and techniques used to manage the flooding of the river; including sustainable', items: [
      { t: '<b>Relief and evacuation.</b> Relief centres sheltered tens of thousands of people during the flood. On 21 December 21,328 people were already in 84 centres, before the second wave peaked, and volunteers began arriving on 28 December. Evaluation: few people died for such a huge flood, but help from outside came late.', s: [0, 14] },
      { t: '<b>Rebuilding homes.</b> The federal government funded permanent houses for victims, but by the end of 2015 only a small share had been finished, mainly because of problems getting land. Charities and foundations also built houses; for example, 31 families received new homes in June 2016.', s: [10, 15, 9, 16] },
      { t: '<b>Phase 1 of the Sungai Kelantan river basin project.</b> This project, begun in 2018, has three parts: flood mitigation, a living-river part and environmentally friendly drainage, with a contract cost of RM699 million (a May 2025 Bernama report gives RM669 million). In 2023 it was due to be finished that October, but it was delayed by Covid-19 and by problems buying land: it was 94% complete in August 2024 and 96% in May 2025, when full completion was expected by September 2026. Projects like this take years, and people stay at risk while they wait.', s: [11, 20, 21, 22] },
      { t: '<b>Phase 2: flood defences for Kota Bharu.</b> This phase, costed at about RM1.06 billion in 2024, adds flood diversion channels along Sungai Lubok Mulong and Sungai Seribong and a floodwall along a 40 km stretch. Floodwalls protect the city but are expensive and can push water elsewhere.', s: [12] },
      { t: '<b>Phase 3: a dam on the Lebir.</b> A third phase, costed at RM3.6 billion in 2024, would build the Lebir dam to hold back water from a major tributary. A dam could store floodwater, but it is the most expensive option and would take many years to build.', s: [12] },
      { t: '<b>Protecting key buildings.</b> In 2022 Raja Perempuan Zainab II Hospital in Kota Bharu became the first government facility to carry out its own flood mitigation project, so hospital care can continue during floods.', s: [13] },
      { t: '<b>Sustainable: managing the upstream forest.</b> Protecting and replanting forest in the upper basin would slow runoff, and it is sustainable because it works with nature and protects the forest that Orang Asli communities depend on. But because the state denied that logging played a part, land clearing in Gua Musang continued to be reported after 2014.', s: [5, 6, 17] }
    ] }
  ],
  recall: [
    { q: 'What was the 2014 Kelantan flood called, and why?', a: '“Bah Kuning”, the yellow flood, because the water carried so much mud.', s: [0] },
    { q: 'About how many people were displaced in Kelantan?', a: 'About 158,000 to 202,000, by different counts.', s: [19, 0] },
    { q: 'How many deaths were recorded in Kelantan?', a: '13 to 14, by different counts (21 in Malaysia).', s: [0, 19] },
    { q: 'How much rain fell at places such as Kuala Krai from 11 to 25 December 2014?', a: 'More than 1,000 mm.', s: [1] },
    { q: 'Which monsoon brought the rain?', a: 'The north-east monsoon (November to March).', s: [4] },
    { q: 'How long is the floodwall planned in Phase 2 of the Sungai Kelantan project?', a: 'About 40 km.', s: [12] },
    { q: 'Which dam is planned in Phase 3?', a: 'The Lebir dam (about RM3.6 billion, 2024 estimate).', s: [12] }
  ],
  exam: {
    q: 'For a named example of a river flood, describe its causes and impacts and evaluate the strategies used to manage the flooding. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer. Causes and impacts are developed with accurate detail, and strategies are evaluated: what worked, what did not, and for whom. A sustainable strategy is identified and explained.'],
      ['Level 2 (4–5 marks)', 'Developed points on causes, impacts and strategies, with some place detail, but evaluation is limited or one part is thin.'],
      ['Level 1 (1–3 marks)', 'Simple statements about causes, impacts or strategies that could apply to any flood; no named place or detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'In December 2014 the Kelantan River in Malaysia had its largest flood on record, called Bah Kuning, the yellow flood, because of its mud. The north-east monsoon brought more than 1,000 mm of rain to places such as Kuala Krai in two weeks, about double a normal month. The rain came in two waves, so the river was already full when the second, bigger wave arrived. Logging and forest clearance around Gua Musang may have made runoff faster, although the state government denied this. About 158,000 to 202,000 people were displaced and 13 to 14 died in Kelantan. Only one hospital in the state kept fully working. Damage estimates for Malaysia range from about US$284 million to over US$700 million, and a year later many families still had no permanent home; an audit found 40% of new homes were not ready. Relief centres sheltered tens of thousands of people and few died for such a large flood, but rebuilding was slow because of land problems. The government is now building the Sungai Kelantan river basin project. Phase 1 (RM699 million) includes a living-river part and environmentally friendly drainage, but it was due in 2023 and was still only 96% complete in May 2025, with completion then expected by September 2026. Phase 2 will add diversion channels and a 40 km floodwall to protect Kota Bharu, which helps the city but costs about RM1.06 billion. A Lebir dam would cost RM3.6 billion and take years. The most sustainable strategy would be protecting and replanting the upstream forest to slow runoff, which also helps Orang Asli communities, but it has been held back by disagreement over logging.'
  },
  sources: [
    { t: 'Research paper on the 2014 Kelantan flood and Hospital Universiti Sains Malaysia', org: 'PubMed Central (US National Library of Medicine)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4438086', date: '2015' },
    { t: 'Rainfall analysis of the Kelantan big yellow flood 2014', org: 'Jurnal Teknologi (Universiti Teknologi Malaysia)', url: 'https://journals.utm.my/jurnalteknologi/article/view/9701' },
    { t: 'Book chapter on the December 2014 Kelantan flood', org: 'Springer', url: 'https://link.springer.com/chapter/10.1007/978-981-10-0500-8_2' },
    { t: 'Geomorphology and hydrology of 2014 Kelantan flood', org: 'Springer', url: 'https://link.springer.com/10.1007/978-981-10-3650-7_56' },
    { t: 'Phenomena of “Full Moon”, Heavy Rains And Strong Winds Resulted In Severe Flooding', org: 'Universiti Kebangsaan Malaysia', url: 'https://ukm.my/news/?p=198' },
    { t: 'Illegal logging contributed to deadly Malaysian floods, according to government minister', org: 'Mongabay', url: 'https://news.mongabay.com/2015/02/illegal-logging-contributed-to-deadly-malaysian-floods-according-to-government-minister', date: '2015-02' },
    { t: 'Kelantan floods came from pristine forest, not logging areas, deputy MB claims', org: 'Malay Mail', url: 'https://www.malaymail.com/amp/news/malaysia/2015/01/22/kelantan-floods-came-from-pristine-forest-not-logging-areas-deputy-mb-claim/825145', date: '2015-01' },
    { t: 'Damage due to Malaysia flood close to $284M', org: 'Inquirer News (AFP)', url: 'https://newsinfo.inquirer.net/662008/damage-due-to-malaysia-flood-close-to-284m', date: '2015-01' },
    { t: 'The ASEAN Magazine: disaster management in ASEAN', org: 'ASEAN Secretariat', url: 'https://theaseanmagazine.asean.org/?p=3953' },
    { t: 'Audit: 40pct of homes for 2014 flood victims not ready, some still in tents', org: 'Malaysiakini', url: 'https://malaysiakini.com/news/341946', date: '2016' },
    { t: 'Victims still wait for homes, a year after the floods', org: 'Malaysiakini', url: 'https://www.malaysiakini.com/news/322529', date: '2015-12' },
    { t: 'Phase 1 of Sungai Kelantan river basin project to be completed in October, says Nik Nazmi', org: 'The Star', url: 'https://thestar.com.my/news/nation/2023/06/17/phase-1-of-sungai-kelantan-river-basin-project-to-be-completed-in-october-says-nik-nazmi', date: '2023-06' },
    { t: 'Report on the phases and costs of the Sungai Kelantan river basin project (state statement)', org: 'Bernama (Malaysian National News Agency)', url: 'https://www.bernama.com/en/news.php?id=2447412', date: '2024-06' },
    { t: 'Kelantan’s Raja Perempuan Zainab Hospital II the first govt facility to implement flood mitigation project', org: 'Malay Mail', url: 'https://www.malaymail.com/news/malaysia/2022/12/13/kelantans-raja-perempuan-zainab-hospital-ii-the-first-govt-facility-to-implement-flood-mitigation-project/45019', date: '2022-12' },
    { t: 'Flood situation worsens in Kelantan, more than 21,000 evacuated', org: 'Bernama, on Yahoo News Malaysia', url: 'https://my.news.yahoo.com/flood-situation-worsens-kelantan-more-21-000-evacuated-043413785.html', date: '2014-12' },
    { t: 'Satisfaction of residents on the redevelopment of natural disaster area. Case study: Kuala Krai, Kelantan, Malaysia', org: 'Planning Malaysia Journal (IIUM)', url: 'https://journals.iium.edu.my/pmr/index.php/pmj/article/view/500' },
    { t: 'New homes for 31 families after 2014 Kelantan flood', org: 'Free Malaysia Today', url: 'https://www.freemalaysiatoday.com/category/nation/2016/06/19/new-homes-for-31-families-after-2014-kelantan-flood', date: '2016-06' },
    { t: 'Malaysia’s indigenous hit hard by deforestation', org: 'Al Jazeera', url: 'https://www.aljazeera.com/features/2015/4/2/malaysias-indigenous-hit-hard-by-deforestation', date: '2015-04' },
    { t: 'Ku Li says high chance Kelantan floods were caused by logging, land clearing', org: 'Malay Mail', url: 'https://www.malaymail.com/news/malaysia/2015/02/22/ku-li-says-high-chance-kelantan-floods-were-caused-by-logging-land-clearing/845985', date: '2015-02' },
    { t: 'Floods kill 21 in Malaysia, waters recede', org: 'AFP, on SpaceDaily', url: 'https://www.spacedaily.com/reports/Floods_kill_21_in_Malaysia_waters_recede_999.html', date: '2014-12' },
    { t: 'PLSB Sungai Kelantan Fasa Satu, babitkan kos keseluruhan RM699 juta', org: 'Berita RTM (Radio Televisyen Malaysia)', url: 'https://berita.rtm.gov.my/nasional/senarai-berita-nasional/senarai-artikel/plsb-kota-bharu-babitkan-kos-keseluruhan-rm699-juta/' },
    { t: 'Phase 1 Sungai Kelantan PLSB nears completion, 94 per cent', org: 'New Straits Times', url: 'https://master.nst.com.my/amp/news/nation/2024/08/1086156/phase-1-sungai-kelantan-plsb-nears-completion-94-cent', date: '2024-08' },
    { t: 'Report on Phase 1 progress of the Sungai Kelantan PLSB (96%, due September 2026)', org: 'Bernama (Malaysian National News Agency)', url: 'https://www.bernama.com/en/news.php?id=2426543', date: '2025-05-24' }
  ],
  checked: 'Checked 2026-12-13: 26 claims checked; deaths 13–14 in Kelantan (21 nationally) and displaced 158,000–202,000 given as ranges; damage estimates marked as Malaysia-wide; Phase 1 updated (begun 2018, RM699 million, due October 2023, 94% in August 2024) with new sources; Phase 2/3 costs and 40 km floodwall confirmed (Bernama, June 2024); leftovers checked 2026-12-13 (Phase 1 96% in May 2025, due September 2026; no report of completion found); final leftovers checked 2026-12-13 (Phase 1 cost kept at RM699 million, given by RTM, and by The Star and Malay Mail in 2023–2024, with Bernama’s RM669 million of May 2025 noted; Bernama May 2025 report confirmed and dated 24 May 2025, its headline not found, URL kept)'
};

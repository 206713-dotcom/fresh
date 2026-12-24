// Case study: the Great Barrier Reef, Australia (coral reef, 2.3.8).
GEO.cases['reef-great-barrier'] = {
  facts: [
    { k: 'Length', v: 'About 2,300 km along the coast of Queensland', s: [0] },
    { k: 'Marine Park area', v: '344,400 km²', s: [1] },
    { k: 'Reefs', v: 'About 2,900 to 3,000 separate coral reefs', s: [0, 1] },
    { k: 'Wildlife', v: 'About 1,625 species of fish; six of the world’s seven species of marine turtle', s: [2] },
    { k: 'World Heritage', v: 'Listed by UNESCO in 1981', s: [3] },
    { k: 'Value to Australia', v: 'A$6.4 billion and over 64,000 jobs a year (2015–16, Deloitte estimate)', s: [4] },
    { k: 'Visitors', v: 'Millions a year (Reef Authority)', s: [0, 5] },
    { k: 'No-take green zones', v: 'Over 33% of the Marine Park since 2004 (under 5% before)', s: [6, 7] },
    { k: 'Coral cover, 2024 to 2025', v: 'Northern reef 39.8% to 30.0%; southern reef 38.9% to 26.9% (AIMS)', s: [8] }
  ],
  parts: [
    { h: 'Why the coral reef is important', items: [
      { t: 'It is the world’s largest coral reef system: about 2,300 km long, with about 3,000 reefs in a Marine Park of 344,400 km².', s: [0, 1] },
      { t: 'It is very rich in wildlife: about 1,625 species of fish, and six of the world’s seven species of marine turtle.', s: [2] },
      { t: 'It brings money and work to an HIC economy. Deloitte Access Economics estimated it added A$6.4 billion and over 64,000 jobs to Australia in 2015–16.', s: [4] },
      { t: 'Millions of tourists visit each year for diving, snorkelling and boat trips, which supports coastal towns in Queensland.', s: [5] },
      { t: 'Deloitte valued the reef as an asset at A$56 billion, counting its iconic and social value as well as its use for tourism, fishing and recreation.', s: [4] },
      { t: 'It was made a World Heritage Site in 1981, so it is valued as heritage for the whole world, not only Australia.', s: [3] }
    ] },
    { h: 'Threats to the coral reef', items: [
      { t: 'The Reef Authority’s Outlook Report 2024 says climate change is the greatest threat, and rates the reef’s long-term outlook as very poor.', s: [9] },
      { t: 'Warmer sea water causes coral bleaching. After the mass bleaching of 2024, AIMS recorded the largest yearly fall in coral cover ever measured in the north (39.8% to 30.0%) and the south (38.9% to 26.9%).', s: [8] },
      { t: 'AIMS called the 2025 summer the sixth mass bleaching event. Early aerial surveys found medium to high bleaching on 41% of inshore and mid-shelf reefs in the north and centre.', s: [8] },
      { t: 'Land-based run-off is a main threat: rivers carry sediment and nitrogen from farms into the reef’s waters.', s: [9, 10] },
      { t: 'Outbreaks of crown-of-thorns starfish eat coral, and tropical cyclones break it. AIMS names both, with heat stress, as causes of coral loss.', s: [8, 11] },
      { t: 'Recovery is fragile. In AIMS’s 2025–26 surveys (reported August 2026), coral cover rose a little in the north and centre, helped by a late monsoon that cooled the water, but fell again in the south.', s: [17] },
      { t: 'Coastal development and direct human use, such as illegal fishing, are also named as main threats.', s: [9] }
    ] },
    { h: 'The strategies and techniques used to protect and manage the coral reef; including sustainable', items: [
      { t: '<b>Zoning (sustainable).</b> Since 1 July 2004, over 33% of the Marine Park has been no-take green zones, where fishing is banned; before, it was under 5%. Other zones still allow fishing and tourism, so the reef is used without being used up. AIMS says its monitoring has shown the benefits of no-take zones for protecting the Marine Park.', s: [6, 7] },
      { t: '<b>Crown-of-thorns starfish control.</b> Divers inject the starfish with vinegar or bile salts. In 2024–25 the programme culled 73,881 starfish across 232 reefs (Reef Authority dashboard; one news report gave 234 reefs). It protects coral on chosen high-value reefs, but it is slow, costly and cannot cover the whole reef.', s: [11] },
      { t: '<b>Cutting farm run-off.</b> Under the Reef 2050 Water Quality Improvement Plan, farmers changed how they use fertiliser and manage land. The final report card on the 2025 targets (2023–2025, released August 2026) found that four of the five targets were missed: only about 54% of the nitrogen cut and 71% of the sediment cut aimed for had been made.', s: [10, 12] },
      { t: '<b>The Reef 2050 Plan.</b> Since 2015, the Australian and Queensland governments have managed the reef under one long-term plan. In 2022 the Australian Government committed A$1.2 billion to protect the reef up to 2030.', s: [13, 14] },
      { t: '<b>Users pay (sustainable).</b> Tourists on commercial trips pay an Environmental Management Charge for each day or part day in the Marine Park, collected by tour operators. The Reef Authority says all of it goes directly to managing the Marine Park.', s: [15] },
      { t: '<b>World Heritage pressure.</b> In July 2026 UNESCO’s World Heritage Committee decided not to list the reef as “in danger”, but kept it under watch: Australia must speed up work on water quality and report back on its progress.', s: [3, 16] },
      { t: '<b>Evaluation.</b> Zoning and starfish control work well locally and help reefs recover, but they cannot stop sea water warming. Only global cuts in greenhouse gas emissions can do that, so the reef’s future depends on other countries as well as Australia.', s: [6, 9, 16] }
    ] }
  ],
  recall: [
    { q: 'How long is the Great Barrier Reef?', a: 'About 2,300 km.', s: [0] },
    { q: 'How much did the reef add to Australia’s economy in 2015–16?', a: 'About A$6.4 billion and over 64,000 jobs (Deloitte).', s: [4] },
    { q: 'What share of the Marine Park became no-take green zones in 2004?', a: 'Over 33% (from under 5%).', s: [6] },
    { q: 'What does the Outlook Report 2024 name as the greatest threat?', a: 'Climate change.', s: [9] },
    { q: 'How far did coral cover fall on the southern reef after the 2024 bleaching?', a: 'From 38.9% to 26.9%, the largest yearly fall recorded there.', s: [8] },
    { q: 'How many crown-of-thorns starfish were culled in 2024–25?', a: '73,881, across 232 reefs.', s: [11] },
    { q: 'When was the reef made a World Heritage Site?', a: '1981.', s: [3] },
    { q: 'How much did the Australian Government commit in 2022 to protect the reef to 2030?', a: 'A$1.2 billion.', s: [14] }
  ],
  exam: {
    q: 'For a named example of a coral reef, describe the threats to the reef and evaluate the strategies used to protect and manage it. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Detailed, place-specific threats and strategies, with figures and names from the example, and a clear evaluation of how well the strategies work (what succeeds, what does not, and why), including a sustainable strategy.'],
      ['Level 2 (3–5 marks)', 'Developed points about threats and strategies, with some reference to the named reef, and some evaluation, though it may be one-sided or general.'],
      ['Level 1 (1–2 marks)', 'Simple statements about threats or strategies that could apply to any reef; no real evaluation.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'The Great Barrier Reef in Australia stretches about 2,300 km along the coast of Queensland. The Reef Authority’s Outlook Report 2024 says its greatest threat is climate change. Warm sea water causes coral bleaching: after the 2024 mass bleaching, coral cover on the southern reef fell from 38.9% to 26.9%, the largest yearly fall recorded there. Run-off from farms carries sediment and nitrogen into the sea, crown-of-thorns starfish eat coral, and cyclones break it.<br><br>Zoning is the main sustainable strategy. Since 2004 over 33% of the Marine Park has been no-take green zones, while other zones still allow fishing and tourism. AIMS says its monitoring shows the benefits of no-take zones, so this works well locally. Divers also cull crown-of-thorns starfish with vinegar injections: 73,881 were removed from 232 reefs in 2024–25. This saves coral on key reefs but is slow and costly, so it cannot protect the whole reef. Farmers have been helped to reduce run-off under the Reef 2050 plan, but by 2025 only about 54% of the nitrogen cut aimed for had been made, so this has been only partly successful. Tourists also pay a daily charge that goes directly to managing the Marine Park.<br><br>Overall, local management helps the reef recover from damage, but it cannot stop the sea warming. Because climate change is the biggest threat, the reef will only be protected if the world cuts greenhouse gas emissions, which Australia cannot do alone.'
  },
  sources: [
    { t: 'Reef facts', org: 'Great Barrier Reef Marine Park Authority', url: 'https://www.gbrmpa.gov.au/learn/reef-facts', date: '' },
    { t: 'Great Barrier Reef Marine Park area statement', org: 'Great Barrier Reef Marine Park Authority', url: 'https://elibrary.gbrmpa.gov.au/server/api/core/bitstreams/5754c84a-b5b0-4c23-9dfe-b9ab4ff85aec/content', date: '' },
    { t: 'Animals on the reef', org: 'Great Barrier Reef Marine Park Authority', url: 'https://www.gbrmpa.gov.au/learn/animals/animals-on-the-reef', date: '' },
    { t: 'Great Barrier Reef World Heritage listing', org: 'Queensland Government', url: 'https://www.qld.gov.au/environment/coasts-waterways/reef/great-barrier-reef-world-heritage-listing', date: '' },
    { t: 'At what price? The economic, social and icon value of the Great Barrier Reef (executive summary)', org: 'Deloitte Access Economics', url: 'https://www.deloitte.com/content/dam/assets-zone1/au/en/docs/services/economics/deloitte-au-economics-great-barrier-reef-executive-summary-130717.pdf', date: '2017-06' },
    { t: 'Tourism visitation data', org: 'Great Barrier Reef Marine Park Authority', url: 'https://www.gbrmpa.gov.au/help/tourism-visitation-data', date: '' },
    { t: '20 years building resilience in the Great Barrier Reef Marine Park', org: 'Great Barrier Reef Marine Park Authority', url: 'https://www2.gbrmpa.gov.au/news/20-years-building-resilience-great-barrier-reef-marine-park', date: '2024' },
    { t: 'Great Barrier Reef Marine Park rezoning: 20 years', org: 'Australian Institute of Marine Science', url: 'https://www.aims.gov.au/about/aims-impact/great-barrier-reef-marine-park-rezoning-20-years', date: '' },
    { t: 'Great Barrier Reef condition summary 2024–25', org: 'Australian Institute of Marine Science', url: 'https://www.aims.gov.au/monitoring-great-barrier-reef/gbr-condition-summary-2024-25', date: '2025-08' },
    { t: 'Outlook Report 2024', org: 'Great Barrier Reef Marine Park Authority', url: 'https://www.gbrmpa.gov.au/our-work/outlook-report-2024', date: '2024' },
    { t: 'Barrier reef waters still loaded with farm pollutants', org: 'AAP', url: 'https://aapnews.aap.com.au/news/barrier-reef-waters-still-loaded-with-farm-pollutants', date: '' },
    { t: 'Crown-of-thorns starfish control program dashboard', org: 'Great Barrier Reef Marine Park Authority', url: 'https://www.gbrmpa.gov.au/our-work/programs-and-projects/crown-thorns-starfish-management/crown-thorns-starfish-control-program-dashboard', date: '' },
    { t: 'Media release (Fight For Our Reef) on the 2023–2025 Reef Water Quality Report Card', org: 'Australian Marine Conservation Society', url: 'https://www.marineconservation.org.au/?p=979931', date: '2026-08' },
    { t: 'Reef 2050 Plan', org: 'Australian Government, Department of Climate Change, Energy, the Environment and Water', url: 'https://www.dcceew.gov.au/parks-heritage/great-barrier-reef/protecting/reef-2050-plan', date: '' },
    { t: 'Joint media release: Record Budget boost to protect Great Barrier Reef', org: 'Australian Government, Minister for the Environment and Water', url: 'https://minister.dcceew.gov.au/plibersek/media-releases/joint-media-release-record-budget-boost-protect-great-barrier-reef', date: '2022-10' },
    { t: 'Environmental Management Charge', org: 'Great Barrier Reef Marine Park Authority', url: 'https://www.gbrmpa.gov.au/access/environmental-management-charge', date: '' },
    { t: 'World Heritage Committee decision on the Great Barrier Reef', org: 'Great Barrier Reef Marine Park Authority', url: 'https://www.gbrmpa.gov.au/news/world-heritage-committee-decision-great-barrier-reef', date: '2026-07' },
    { t: 'Great Barrier Reef condition summary 2025–26', org: 'Australian Institute of Marine Science', url: 'https://aims.gov.au/monitoring-great-barrier-reef/gbr-condition-summary-2025-26', date: '2026-08' }
  ],
  checked: 'Checked 2026-12-13: 38 claims checked; unsupported claim that the EMC funds about 20% of the Reef Authority removed, July 2026 UNESCO decision reworded to what sources say, 2025 water quality result reworded (four of five targets missed), AIMS 2025–26 survey added, report card source title corrected; leftovers checked 2026-12-13'
};

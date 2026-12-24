// Case study: the Somerset Levels floods, England, winter 2013–14 (1.3.8, a river flood)
GEO.cases['flood-somerset-2014'] = {
  facts: [
    { k: 'Rivers', v: 'The Parrett and its tributary the Tone, on the Somerset Levels and Moors, south-west England, UK (an HIC)', s: [0, 7] },
    { k: 'When', v: 'Winter 2013–14; the rivers spilled over their banks from early January 2014 and parts of the Levels stayed under water for weeks, into February', s: [0, 1] },
    { k: 'Rainfall', v: 'Wettest winter in the England and Wales series that starts in 1766: about 435 mm from 1 December to 24 February (Met Office figure reported on 27 February 2014), beating 423 mm set in winter 1914–15', s: [3] },
    { k: 'Area flooded', v: 'About 17,000 hectares (66 square miles) by mid-February 2014 (NASA estimate)', s: [0] },
    { k: 'Homes flooded', v: 'About 150–165 homes (NASA gave 150, Somerset Council 165), mostly on the Levels and Moors, many for weeks', s: [0, 1] },
    { k: 'Roads closed', v: 'More than 80 roads (Somerset Rivers Authority)', s: [5] },
    { k: 'Cost to Somerset', v: 'Up to £147.5 million (Somerset Rivers Authority economic impact report)', s: [5] },
    { k: 'Dredging', v: '8 km of the Parrett and Tone dredged from 31 March to October 2014, at a cost of about £6 million', s: [21, 8, 9] },
    { k: 'New body', v: 'Somerset Rivers Authority, launched January 2015 to carry out the 20 Year Flood Action Plan', s: [19] }
  ],
  parts: [
    { h: 'The causes and impacts of a flood for a named river', items: [
      { t: '<b>Physical cause: record rain.</b> Winter 2013–14 was the wettest in the England and Wales series, which starts in 1766: about 435 mm fell from 1 December to 24 February, beating the 423 mm of winter 1914–15.', s: [3] },
      { t: '<b>Physical cause: a run of storms.</b> The Met Office found the rain came from persistently very low air pressure over the North East Atlantic, which sent storm after storm across the UK. It said climate change likely made a contribution.', s: [2] },
      { t: '<b>Physical cause: tides and flat land.</b> The Parrett and the Tone spilled over their banks onto the flat, low-lying Levels from January. High tides in the Parrett’s estuary held back the floodwater in the rivers, making the river flooding worse.', s: [0, 4] },
      { t: '<b>Human cause (disputed): river maintenance.</b> After floods in 2012 the Environment Agency was already under pressure from local people to dredge the Parrett and Tone. Many blamed silted channels; the Environment Agency and conservation groups argued that dredging could lower levels locally but could not have prevented a flood this large.', s: [4, 10, 8] },
      { t: '<b>Social impacts.</b> About 150–165 homes were flooded, many for weeks. Villages such as Muchelney were cut off by water, so people travelled by boat; Muchelney had already been cut off for four days by 6 January 2014, and stayed cut off for about ten weeks.', s: [0, 1, 22, 17] },
      { t: '<b>Economic impacts.</b> The floods cost Somerset up to £147.5 million, including up to £21.3 million for the railway. More than 80 roads were closed, costing the local economy up to £15 million. Across England and Wales the winter’s floods cost about £1.3 billion (best estimate).', s: [5, 6] },
      { t: '<b>Environmental impacts.</b> Large areas of the Levels, mostly farmland, were under water for weeks: NASA estimated about 17,000 hectares by mid-February 2014, so the land could not be farmed while it was flooded.', s: [0, 1] }
    ] },
    { h: 'The strategies and techniques used to manage the flooding of the river; including sustainable', items: [
      { t: '<b>Emergency pumping.</b> The Environment Agency brought in 13 high-capacity pumps from the Netherlands to move water off the Levels. At full capacity they could pump about 7.3 million m³ of water a day. Evaluation: a short-term fix that removed water already on the land; it could not stop more arriving.', s: [11, 12] },
      { t: '<b>The 20 Year Flood Action Plan.</b> Unveiled on 6 March 2014 for the Somerset Levels and Moors, it set out actions such as dredging, upstream land management and protection for roads and homes. In 2015 it was widened to the whole of Somerset.', s: [7] },
      { t: '<b>Dredging.</b> 8 km of the Parrett and Tone were dredged from 31 March 2014 and finished by 31 October 2014, at a cost of about £6 million. Evaluation: popular with residents, but the Environment Agency said flooding on the Levels can never be prevented altogether, and dredging can harm river wildlife.', s: [21, 8, 9, 10] },
      { t: '<b>Raising a road (hard engineering).</b> A half-kilometre stretch of road into Muchelney was raised so it can stay open in a flood as big as 2013–14. Work began in September 2014, took five months, and the road reopened in February 2015. Evaluation: the village, cut off for about ten weeks in 2014, should no longer be cut off by a flood of that size, but it protects only one village.', s: [17, 18] },
      { t: '<b>Hills to Levels (sustainable).</b> This natural flood management project works with more than 100 farms upstream: by 2018 it had built 453 schemes, including leaky ponds holding about 25,000 m³ of water and 232 woody structures, and it won the 2018 River Prize. It is sustainable because it works with nature: it slows water where the rain falls and creates wildlife habitat. But each scheme stores only a small amount of water, so it lowers peaks rather than stopping floods.', s: [16] },
      { t: '<b>Somerset Rivers Authority.</b> Launched in January 2015, it pays for extra flood work. Its first full year (2015–16) had interim funding of £2.7 million from Defra, Somerset’s councils and drainage boards. Since 2016–17 it has been funded by an extra amount on Somerset’s council tax, equal to 1.25% of the 2016–17 council tax, which raised about £2.76 million that year. Evaluation: steady local funding, but paid for by local households.', s: [19] },
      { t: '<b>Bridgwater Tidal Barrier.</b> A barrier across the Parrett at Bridgwater will close against high tides and is meant to reduce tidal flood risk for about 11,300 homes and 1,500 businesses. Building began in 2023; in June 2026 the Environment Agency and Somerset Council gave Kier a £101 million contract for the next phase of building alone. Evaluation: it protects many more homes than river work on the Levels, but it is costly and not yet finished.', s: [15, 13] }
    ] }
  ],
  recall: [
    { q: 'Which two rivers flooded the Somerset Levels in winter 2013–14?', a: 'The Parrett and the Tone.', s: [0] },
    { q: 'How much rain fell in England and Wales in winter 2013–14, and what record did it beat?', a: 'About 435 mm (1 December to 24 February), beating 423 mm from winter 1914–15; the wettest winter in a series starting in 1766.', s: [3] },
    { q: 'How large an area was flooded by mid-February 2014, according to NASA?', a: 'About 17,000 hectares (66 square miles).', s: [0] },
    { q: 'How much did the floods cost Somerset?', a: 'Up to £147.5 million.', s: [5] },
    { q: 'How much of the Parrett and Tone was dredged in 2014, and at what cost?', a: '8 km, for about £6 million.', s: [9, 8] },
    { q: 'How many pumps came from the Netherlands, and how much water could they move a day?', a: '13 pumps; about 7.3 million m³ a day at full capacity.', s: [11, 12] },
    { q: 'When was the Somerset Rivers Authority launched?', a: 'January 2015.', s: [19] },
    { q: 'How many schemes had the Hills to Levels project built by 2018?', a: '453.', s: [16] }
  ],
  exam: {
    q: 'For a named example of a river flood, describe its causes and impacts and evaluate the strategies used to manage the flooding. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer. Physical and human causes and a range of impacts are developed with accurate detail, and strategies are evaluated: what worked, what did not, and for whom. A sustainable strategy is identified and explained.'],
      ['Level 2 (3–5 marks)', 'Developed points on causes, impacts and strategies, with some place detail, but evaluation is limited or one part is thin.'],
      ['Level 1 (1–2 marks)', 'Simple statements about causes, impacts or strategies that could apply to any flood; no named place or detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'In winter 2013–14 the Rivers Parrett and Tone flooded the Somerset Levels in south-west England. Persistent low pressure over the North Atlantic sent storm after storm, and England and Wales had about 435 mm of rain from 1 December to 24 February, the wettest winter since records began in 1766. The Levels are flat and low-lying, and high tides held water back in the rivers, so they spilled over from January. Many residents also blamed the lack of dredging. About 17,000 hectares, mostly farmland, were under water for weeks. About 150–165 homes were flooded, and villages such as Muchelney were cut off for about ten weeks, so people used boats. More than 80 roads closed, and the floods cost Somerset up to £147.5 million. In the short term the Environment Agency brought 13 pumps from the Netherlands, which could move about 7.3 million m³ of water a day. A 20 Year Flood Action Plan followed. 8 km of the Parrett and Tone were dredged in 2014 for about £6 million. This pleased residents, but the Environment Agency said flooding there can never be prevented altogether. The road into Muchelney was raised by 2015 so the village should not be cut off again. The most sustainable strategy is Hills to Levels: over 100 farms upstream have built 453 schemes such as leaky ponds that store water and slow its flow, which is cheap and helps wildlife, though each stores little. A Bridgwater tidal barrier to cut tidal flood risk for about 11,300 homes and 1,500 businesses is being built; a £101 million contract for just its next phase was let in 2026, so it is costly.'
  },
  sources: [
    { t: 'Somerset Levels Swamped', org: 'NASA Earth Observatory', url: 'https://www.earthobservatory.nasa.gov/images/83157/somerset-levels-swamped', date: '2014-02' },
    { t: 'Flood anniversary: flood resilience and adaptation a key part of Somerset’s future', org: 'Somerset Council', url: 'https://www.somerset.gov.uk/news/flood-anniversary-flood-resilience-and-adaptation-a-key-part-of-somersets-future/' },
    { t: 'What caused the record UK winter rainfall of 2013-14?', org: 'Met Office', url: 'https://www.metoffice.gov.uk/about-us/news-and-media/media-centre/weather-and-climate-news/2017/record-uk-winter-rainfall-of-2013-14', date: '2017' },
    { t: 'Wettest Winter in England and Wales for Almost 250 Years', org: 'Scientific American', url: 'https://www.scientificamerican.com/article/wettest-winter-in-england-and-wales-for-almost-250-years/', date: '2014' },
    { t: 'Briefing for the Secretary of State’s visit to Somerset', org: 'UK Government (Defra and Environment Agency)', url: 'https://assets.publishing.service.gov.uk/media/5a7cd7aee5274a2ae6eeb1c1/Briefing_SoS_visit_to_Somerset__v2__140126.pdf', date: '2014-01' },
    { t: 'Floods cost Somerset up to £147.5 million, report reveals', org: 'Somerset Rivers Authority', url: 'https://www.somersetriversauthority.org.uk/floods-cost-somerset-up-to-147-5-million-report-reveals/' },
    { t: 'The costs and impacts of the winter 2013 to 2014 floods – summary', org: 'Environment Agency', url: 'https://assets.publishing.service.gov.uk/media/60354956d3bf7f0ab6856b56/The_costs_and_impacts_of_the_winter_2013_to_2014_floods_-_summary.pdf' },
    { t: 'New action plan to protect Somerset from flooding', org: 'UK Government (GOV.UK)', url: 'https://www.gov.uk/government/news/new-action-plan-to-protect-somerset-from-flooding', date: '2014' },
    { t: 'Environment Agency keeps promise to complete Somerset dredge', org: 'UK Government (GOV.UK)', url: 'https://www.gov.uk/government/news/environment-agency-keeps-promise-to-complete-somerset-dredge', date: '2014' },
    { t: 'Dredging the Somerset Levels: the site supervisor’s story', org: 'Environment Agency blog', url: 'https://environmentagency.blog.gov.uk/2014/04/03/dredging-the-somerset-levels-the-site-supervisors-story', date: '2014-04' },
    { t: 'Floods and Dredging – A Reality Check', org: 'The Wildlife Trusts', url: 'https://www.wildlifetrusts.org/sites/default/files/2018-03/Floods%20and%20Dredging%20-%20A%20Reality%20Check%20%28Report%29.pdf' },
    { t: 'Dutch pumps in use at Somerset Levels', org: 'RNZ (Radio New Zealand)', url: 'https://www.rnz.co.nz/news/world/236168/dutch-pumps-in-use-at-somerset-levels', date: '2014-02' },
    { t: 'Van Heck gets spectacular line-up of Dutch pumps operational on Somerset Levels', org: 'Dutch Water Sector', url: 'https://www.dutchwatersector.com/node/616', date: '2014' },
    { t: '13,000 homes to be protected from floods thanks to new tidal barrier', org: 'UK Government (GOV.UK)', url: 'https://www.gov.uk/government/news/13000-homes-to-be-protected-from-floods-thanks-to-new-tidal-barrier' },
    { t: 'Bridgwater Tidal Barrier Scheme – your questions answered', org: 'Somerset Council', url: 'https://www.somerset.gov.uk/beaches-ports-and-flooding/bridgwater-tidal-barrier-scheme/bridgwater-tidal-barrier-scheme-your-questions-answered/' },
    { t: 'Kier awarded next construction phase of Bridgwater Tidal Barrier Scheme', org: 'Kier Group', url: 'https://www.kier.co.uk/news-and-events/newsroom/press-releases/kier-awarded-next-construction-phase-of-bridgwater-tidal-barrier-scheme/', date: '2026-06' },
    { t: 'Winning solutions for river success in Somerset', org: 'Natural England blog', url: 'https://naturalengland.blog.gov.uk/2018/09/27/winning-solutions-for-river-success-in-somerset/', date: '2018-09' },
    { t: 'Muchelney villagers celebrate momentous opening of raised road', org: 'Somerset Rivers Authority', url: 'https://www.somersetriversauthority.org.uk/muchelney-villagers-celebrate-momentous-opening-of-raised-road/' },
    { t: 'More national acclaim for Muchelney road-raising scheme', org: 'Somerset Rivers Authority', url: 'https://www.somersetriversauthority.org.uk/more-national-acclaim-for-muchelney-road-raising-scheme/' },
    { t: 'Somerset Rivers Authority’s purpose, history and funding', org: 'Somerset Rivers Authority', url: 'https://www.somersetriversauthority.org.uk/about-somerset-rivers-authority/' },
    { t: 'Key road over Somerset Levels “at risk” of being lost to future flooding', org: 'Hello Rayo (Greatest Hits Radio Somerset)', url: 'https://www.hellorayo.co.uk/greatest-hits/somerset/news/key-road-over-somerset-levels-at-risk-of-being-lost-to-future-flooding' },
    { t: 'Dredging begins in flooded areas of Somerset', org: 'ITV News', url: 'https://itv.com/news/update/2014-03-31/dredging-begins-in-flooded-areas-of-somerset', date: '2014-03' },
    { t: 'Village of Muchelney trapped by floodwaters', org: 'ITV News West Country', url: 'https://www.itv.com/news/westcountry/2014-01-06/village-of-muchelney-trapped-by-floodwaters', date: '2014-01' },
    { t: 'Bridgwater Tidal Barrier Scheme', org: 'UK Government (GOV.UK) policy paper', url: 'https://www.gov.uk/government/publications/bridgwater-tidal-barrier-scheme/bridgwater-tidal-barrier-scheme', date: '2026-03' },
    { t: 'About the Bridgwater Tidal Barrier Scheme', org: 'Somerset Council', url: 'https://www.somerset.gov.uk/beaches-ports-and-flooding/bridgwater-tidal-barrier-scheme/about-the-bridgwater-tidal-barrier-scheme/' }
  ],
  checked: 'Checked 2026-12-14: 34 claims checked; rainfall dated to 1 Dec–24 Feb (423 mm was winter 1914–15); removed the unsourced 65 km² area, £20m homes figure, Hello Rayo causeway warning, barrier’s £100m first cost and 2028 date; SRA funding corrected (£2.7m was 2015–16 interim funding, 1.25% precept raised £2.757m); Muchelney cut off about ten weeks; road reopened February 2015; barrier source index fixed.'
};

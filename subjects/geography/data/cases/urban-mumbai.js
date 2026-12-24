// Case study: urban growth in Mumbai, India (7.3.2, an urban area).
GEO.cases['urban-mumbai'] = {
  facts: [
    { k: 'City', v: 'Mumbai (Greater Mumbai), Maharashtra, India (an MIC): 12.4 million people at the 2011 census', s: [0] },
    { k: 'Metropolitan region', v: 'About 22.8 million people in the Mumbai Metropolitan Region (Urban Design Research Institute, from the draft Regional Plan)', s: [5] },
    { k: 'Living in slums', v: 'About 6.5 million people (6,534,460), just over half of the city’s population, at the 2011 census', s: [0, 20] },
    { k: 'Role', v: 'India’s financial hub', s: [1] },
    { k: 'Suburban trains', v: 'More than 7.8 million (78 lakh) commuters a day (Deccan Herald)', s: [22] },
    { k: 'Deaths on suburban railway tracks', v: '2,590 in 2023, Government Railway Police figures', s: [10] },
    { k: 'Dharavi redevelopment', v: 'Won by the Adani group with a bid of ₹5,069 crore (about ₹50.7 billion) in November 2022', s: [11] },
    { k: 'Flood of 26 July 2005', v: 'About 944 mm of rain in 24 hours at Santacruz (942 mm in NASA’s figure), a record for the city', s: [8, 21] },
    { k: 'Climate Action Plan', v: 'Launched by the city corporation (BMC) in 2022, with a target of net zero emissions by 2050', s: [9] }
  ],
  parts: [
    { h: 'Causes of urban growth', items: [
      { t: '<b>Pull factor: jobs.</b> Mumbai is India’s financial hub, so it draws people from all over the country looking for work and higher wages.', s: [1] },
      { t: '<b>Rural–urban migration from poorer states.</b> When trains restarted after the 2020 lockdown, more than half of the passengers leaving Mumbai (373,287 people) went to Uttar Pradesh and about a fifth (131,283) to Bihar. This shows where many of the city’s migrant workers come from.', s: [2, 3] },
      { t: '<b>Work in the informal sector.</b> Newcomers who cannot find formal jobs can find work in places such as Dharavi, where recycling, leather and other workshops have a turnover of about $1 billion a year, by some estimates (Reuters, 2016).', s: [6] },
      { t: '<b>Growth spreading into the region.</b> The Mumbai Metropolitan Region has about 22.8 million people. In 2017 the regional planning authority (MMRDA) projected that Greater Mumbai’s own population would fall by about 1.8 million by 2041 as people move to satellite towns around it.', s: [5, 4] }
    ] },
    { h: 'Challenges and opportunities brought about by urban growth', items: [
      { t: '<b>Challenge: housing.</b> At the 2011 census about 6.5 million of Greater Mumbai’s 12.4 million people, just over half, lived in slum areas.', s: [0, 20] },
      { t: '<b>Challenge: crowded transport.</b> More than 7.8 million people use the suburban trains each day. In 2023, 2,590 people died on the suburban railway, 1,227 of them while crossing the tracks (Government Railway Police figures).', s: [22, 10, 19] },
      { t: '<b>Challenge: flooding.</b> On 26 July 2005 about 944 mm of rain fell in 24 hours. A study published by India’s National Institute of Disaster Management says more than 419 people in the city area were killed by floods and landslides, and about 216 more died of illnesses linked to the floods; other reports give higher tolls, such as 914.', s: [8, 7, 21] },
      { t: '<b>Challenge: flood risk today.</b> The city’s 2022 Climate Action Plan found that over 35% of the population lives within 250 m of a flooding hotspot reported by the city corporation.', s: [9] },
      { t: '<b>Challenge: insecure work.</b> Many migrants work for a daily wage. In April 2020, during the lockdown, more than a thousand migrant labourers, mainly from West Bengal, Uttar Pradesh and Bihar, gathered at Bandra station hoping to get trains home.', s: [3, 2] },
      { t: '<b>Opportunity: jobs and recycling in Dharavi.</b> Dharavi’s workshops give work to many people and recycle the city’s waste, for example by grinding used plastic into pellets to be made into new goods.', s: [6] },
      { t: '<b>Opportunity: a growing economy.</b> As India’s financial hub, the growing city offers jobs and services that attract investment and people from across India.', s: [1] }
    ] },
    { h: 'The strategies and techniques used to manage urban growth; including sustainable', items: [
      { t: '<b>Redeveloping Dharavi.</b> In November 2022 the Adani group won the contract to redevelop Dharavi with a bid of ₹5,069 crore. Families who can prove they lived there before 1 January 2000 are to get a free 350 sq ft flat in Dharavi, and construction of 10,432 homes for eligible residents began in October 2026.', s: [11, 12, 14] },
      { t: '<b>Evaluation of Dharavi.</b> Many residents who arrived later are not eligible for a free flat, and in 2024 Reuters reported the project had not yet secured the extra land it needed. Workshop owners fear for their businesses: the Dharavi Redevelopment Authority said new commercial space is for “formal, legitimate” firms.', s: [12, 13, 6] },
      { t: '<b>A sea bridge to spread growth.</b> The 21.8 km Mumbai Trans Harbour Link (Atal Setu), about 16.5 km of it over the sea, was opened by the Prime Minister on 12 January 2024 (to traffic the next day). It links Mumbai to Navi Mumbai, so new homes and jobs can grow across the harbour instead of in the crowded city.', s: [15, 16] },
      { t: '<b>Sustainable: an underground metro.</b> Metro Line 3 (the Aqua Line) runs 33.5 km underground and had carried more than 40 million (4 crore) passengers by April 2026. Mass transit is more sustainable than cars because it moves many people with less congestion and lower emissions per person.', s: [17] },
      { t: '<b>Sustainable: the Mumbai Climate Action Plan (2022).</b> It aims for net zero emissions by 2050 and works in six areas, including sustainable transport, waste, urban greening and flood and water management. It is sustainable because it cuts emissions while preparing the city for floods and heat.', s: [9] },
      { t: '<b>Evaluation: who gains.</b> Rail deaths fell to about 2,470 in 2024 (2,468–2,477 in police-based reports) but remain very high, and most slum dwellers are still waiting for better homes. The new bridge and metro help commuters, but the poorest people, in slums and informal jobs, have gained least so far.', s: [18, 19, 13, 0] }
    ] }
  ],
  recall: [
    { q: 'What was the population of Greater Mumbai at the 2011 census?', a: 'About 12.4 million (12,442,373).', s: [0] },
    { q: 'About how many people lived in Mumbai’s slums in 2011?', a: 'About 6.5 million, just over half the population.', s: [0] },
    { q: 'Which company won the Dharavi redevelopment contract, and when?', a: 'The Adani group, in November 2022, with a bid of ₹5,069 crore.', s: [11] },
    { q: 'Who is eligible for a free flat in Dharavi?', a: 'Residents who can prove they lived there before 2000.', s: [12] },
    { q: 'How long is the Mumbai Trans Harbour Link, and when did it open?', a: '21.8 km; it opened on 12 January 2024.', s: [15] },
    { q: 'How many people died on Mumbai’s suburban railway in 2023?', a: '2,590.', s: [10] },
    { q: 'How much rain fell on Mumbai on 26 July 2005?', a: 'About 944 mm in 24 hours (at Santacruz).', s: [8, 21] },
    { q: 'What is the target of the 2022 Mumbai Climate Action Plan?', a: 'Net zero emissions by 2050.', s: [9] }
  ],
  exam: {
    q: 'For a named example of an urban area, describe the challenges caused by its growth and evaluate the strategies used to manage them. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer: several challenges are developed with figures, and strategies are evaluated (what worked, what did not, and for whom), including a sustainable strategy.'],
      ['Level 2 (3–5 marks)', 'Developed points on challenges and strategies with some detail of the named city, but evaluation is limited or one-sided.'],
      ['Level 1 (1–2 marks)', 'Simple statements that could apply to any city; no real evaluation.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Mumbai, India’s financial hub, had 12.4 million people at the 2011 census, and its metropolitan region has about 22.8 million. Many migrants come from poorer states such as Uttar Pradesh and Bihar. Growth has caused serious challenges. About 6.5 million people, just over half the city, lived in slums in 2011. The suburban trains carry more than 7.8 million people a day and are so crowded that 2,590 people died on the railway in 2023, 1,227 of them crossing the tracks. Flooding is a risk: in July 2005 about 944 mm of rain fell in 24 hours and hundreds died, and in 2022 over 35% of people lived near a flooding hotspot.<br><br>In 2022 the Adani group won the contract to redevelop Dharavi, and building of 10,432 homes began in 2026. Families there before 2000 get a free flat, but later arrivals do not, and workshop owners fear losing their businesses, so the poorest may gain least. The 21.8 km Atal Setu, opened in 2024, links Mumbai to Navi Mumbai, spreading growth across the harbour. More sustainably, the 33.5 km underground Aqua Line had carried over 40 million passengers by 2026, cutting road traffic and emissions per person, and the 2022 Climate Action Plan aims for net zero by 2050 while preparing for floods. Overall, transport has improved for commuters, but housing for slum dwellers is slow, so the strategies have only partly worked.'
  },
  sources: [
    { t: 'Does Dharavi have a million residents?', org: 'Hindustan Times', url: 'https://www.pressreader.com/india/hindustan-times-st-mumbai/20181203/281547996960541', date: '2018-12' },
    { t: 'How Covid Upended 20 Million Lives in India’s Finance Hub', org: 'Bloomberg', url: 'https://www.bloomberg.com/news/articles/2020-06-08/how-coronavirus-upended-20-million-lives-in-india-s-finance-hub', date: '2020-06' },
    { t: 'This map shows where Mumbai’s migrant workers headed after trains finally started again', org: 'Scroll.in', url: 'https://scroll.in/article/969350/this-map-shows-where-mumbais-migrant-workers-headed-after-trains-finally-started-again', date: '2020' },
    { t: 'Labourers in Mumbai defy coronavirus lockdown as desperation peaks', org: 'Business Standard', url: 'https://business-standard.com/amp/article/current-affairs/labourers-in-mumbai-defy-coronavirus-lockdown-as-desperation-peaks-120041500079_1.html', date: '2020-04' },
    { t: 'Mumbai to have 1.8 mn fewer people by 2041: MMRDA', org: 'The Asian Age', url: 'https://www.asianage.com/mumbai/mumbai-have-18mn-fewer-people-2041-mmrda-559', date: '2017-06' },
    { t: 'Brief on the MMRDA draft Regional Plan for the Mumbai Metropolitan Region', org: 'Urban Design Research Institute', url: 'https://udri.org/?p=16978', date: '' },
    { t: 'What’s a slum? In India, Dharavi’s thriving informal economy defies the label', org: 'Reuters (via Yahoo News)', url: 'https://news.yahoo.com/whats-slum-india-dharavis-thriving-informal-economy-defies-172605684.html', date: '2016-10' },
    { t: 'Mumbai floods 2005 (Disaster and Development journal)', org: 'National Institute of Disaster Management, India', url: 'https://nidm.gov.in/journal/PDF/Journal/Journal20092/Journal20092b.pdf', date: '2009' },
    { t: 'Record rainfall over Bombay', org: 'NASA Earth Observatory', url: 'https://science.nasa.gov/earth/earth-observatory/record-rainfall-over-bombay-5711', date: '2005-07' },
    { t: 'Mumbai Climate Action Plan: Summary for Policymakers', org: 'Municipal Corporation of Greater Mumbai (BMC)', url: 'https://portal.mcgm.gov.in/irj/go/km/docs/documents/Environment/Climate/MCAP%20Summary%20for%20Policymakers.pdf', date: '2022-03' },
    { t: 'Increase in deaths on railway tracks: 2,590 in 2023', org: 'Free Press Journal', url: 'https://www.freepressjournal.in/mumbai/mumbai-news-increase-in-deaths-on-railway-tracks-2590-in-2023', date: '2024-01' },
    { t: 'Adani Properties bags Rs 5,069 crore Dharavi redevelopment project', org: 'Business Standard', url: 'https://business-standard.com/article/companies/adani-properties-bags-rs-5-069-crore-dharavi-redevelopment-project-122112900969_1.html', date: '2022-11' },
    { t: 'Adani to start data collection for Mumbai slum redevelopment in February', org: 'Business Standard (Reuters)', url: 'https://business-standard.com/india-news/adani-to-start-data-collection-for-mumbai-slum-redevelopment-in-february-124012600966_1.html', date: '2024-01' },
    { t: 'Billionaire Adani’s Mumbai slum revamp struggles to secure land in potential setback', org: 'ThePrint (Reuters)', url: 'https://theprint.in/india/billionaire-adanis-mumbai-slum-revamp-struggles-to-secure-land-in-potential-setback/2237621', date: '2024-08' },
    { t: 'Adani begins construction of 10,432 Dharavi homes in Mumbai', org: 'Business Today', url: 'https://www.businesstoday.in/india/story/adani-begins-construction-of-10432-dharavi-homes-in-mumbai-when-will-residents-get-their-keys-561142-2026-10-12', date: '2026-10' },
    { t: 'PM inaugurates Atal Bihari Vajpayee Sewri–Nhava Sheva Atal Setu', org: 'Press Information Bureau, Government of India', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1995650', date: '2024-01' },
    { t: 'Prime Minister inaugurates JICA-funded Mumbai Trans-Harbour Link, India’s longest sea bridge', org: 'Japan International Cooperation Agency (JICA)', url: 'https://www.jica.go.jp/english/overseas/india/information/press/2023/20240112.html', date: '2024-01' },
    { t: 'Mumbai Metro 3: Aqua Line ridership crosses 4 crore mark on 33.5-km underground corridor', org: 'Free Press Journal', url: 'https://www.freepressjournal.in/mumbai/mumbai-metro-3-aqua-line-achieves-mega-milestone-as-ridership-crosses-4-crore-mark-on-335-km-underground-corridor', date: '2026-04' },
    { t: 'Mumbai suburban railway fatalities decline in 2024, injuries rise', org: 'Mumbai Live', url: 'https://www.mumbailive.com/en/civic/mumbai-suburban-railway-fatalities-decline-in-2024-injuries-rise-87459', date: '2025' },
    { t: 'Mumbai: GRP Data Reveals Fewer Fatalities But More Injuries On Suburban Rail Tracks In 2024', org: 'Free Press Journal', url: 'https://www.freepressjournal.in/mumbai/mumbai-grp-data-reveals-fewer-fatalities-but-more-injuries-on-suburban-rail-tracks-in-2024', date: '2025' },
    { t: 'Census FAQ & Answer (ward-wise 2011 census population and slum population)', org: 'Municipal Corporation of Greater Mumbai (BMC), Public Health Department', url: 'https://portal.mcgm.gov.in/irj/go/km/docs/documents/MCGM%20Department%20List/Public%20Health%20Department/Docs/Census%20FAQ%20%26%20Answer.pdf', date: '' },
    { t: 'Mumbai 26 July 2005 floods: when city was submerged with 944 mm of rain in 24 hours, leaving 914 dead, thousands displaced', org: 'Free Press Journal', url: 'https://www.freepressjournal.in/mumbai/mumbai-26-july-2005-floods-when-city-was-submerged-with-944-mm-of-rain-in-24-hours-leaving-914-dead-thousands-displaced', date: '' },
    { t: 'Life on the lines: mounting risks of travel in Mumbai', org: 'Deccan Herald', url: 'https://www.deccanherald.com/india/maharashtra/life-on-the-lines-mounting-risks-of-travel-in-mumbai-3586351', date: '' }
  ],
  checked: 'Checked 2026-12-13: 10 claims checked; train riders corrected to more than 7.8 million (78 lakh) a day (Deccan Herald added, Lokmat source dropped), 22.8 million MMR figure no longer dated 2011 and re-pointed to the UDRI brief that gives it, Dharavi eligibility dated 1 January 2000 and building start October 2026; MMRDA, UP/Bihar, US$1 billion and Climate Action Plan figures confirmed; final leftovers checked 2026-12-13 (udri.org/?p=16978 confirmed by search to give 22.8 million for the region and 12.4 million for Greater Mumbai in connection with the Regional Plan; its real title was not shown by any search, so the descriptive title and the URL are kept).'
};

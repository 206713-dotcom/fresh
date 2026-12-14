// Case study: urban growth in Kuala Lumpur, Malaysia (7.3.2, an urban area).
GEO.cases['urban-kuala-lumpur'] = {
  facts: [
    { k: 'City', v: 'Kuala Lumpur, capital of Malaysia (an MIC): about 1.98 million people at the 2020 census', s: [1] },
    { k: 'Malaysia’s urban population', v: '75.1% in 2020, up from 28.4% in 1970', s: [0] },
    { k: 'Next door', v: 'Petaling district in Selangor, beside Kuala Lumpur, was the only district in Malaysia with over 2 million people in 2020', s: [3] },
    { k: 'Wealth', v: 'GDP per head of RM131,038 in 2023 (with Putrajaya), the highest in Malaysia; the national figure was RM54,612', s: [4] },
    { k: 'MRT Putrajaya Line', v: '57.7 km and 36 stations; fully opened on 16 March 2023', s: [13, 14] },
    { k: 'Public transport', v: 'Its share of trips was 25.9%; the 13th Malaysia Plan aims for 40% by 2030', s: [16] },
    { k: 'SMART Tunnel', v: 'A 9.7 km tunnel that carries both traffic and flood water', s: [17] },
    { k: 'Flash-flood hotspots', v: 'Down from over 30 in 2022 to 14 in 2026, the government said', s: [19, 24] },
    { k: 'Climate plan', v: 'Kuala Lumpur Climate Action Plan 2050, launched in December 2021, aims for carbon neutrality by 2050', s: [21, 22] }
  ],
  parts: [
    { h: 'Causes of urban growth', items: [
      { t: '<b>Urbanisation across Malaysia.</b> The 2020 census found 75.1% of Malaysians lived in urban areas, up from 28.4% in 1970, so the share almost tripled in 50 years.', s: [0, 1] },
      { t: '<b>Internal migration.</b> The Department of Statistics (DOSM) says most migrants who move to the cities come to study in higher education or to find work in industry and services (the secondary and tertiary sectors).', s: [2] },
      { t: '<b>Pull factor: wealth and jobs.</b> In 2023 Kuala Lumpur’s GDP per head was RM131,038, more than twice the national figure of RM54,612. Its economy is driven mainly by services.', s: [4, 5, 6] },
      { t: '<b>Growth spreading outwards.</b> The city has grown into the surrounding state of Selangor. In 2020 Petaling district, next to Kuala Lumpur, was the only district in Malaysia with more than 2 million people.', s: [3] }
    ] },
    { h: 'Challenges and opportunities brought about by urban growth', items: [
      { t: '<b>Challenge: the cost of housing.</b> Homes are costly for many families. Khazanah Research Institute found homes in the affordable price range were affordable in 2024 only for households in Kuala Lumpur, Putrajaya and Selangor.', s: [12] },
      { t: '<b>Challenge: squatters still need homes.</b> In September 2025 squatters evicted from Taman Jinjang Baru said they had applied for low-cost public flats without a reply, and their MP said the flats around Kepong were already full.', s: [8, 9] },
      { t: '<b>Challenge: pressure on public housing.</b> In 2026 City Hall took action against 602 public housing and People’s Housing Programme (PPR) units for breaking tenancy rules, and 323 were vacated.', s: [10] },
      { t: '<b>Challenge: traffic and car use.</b> Only about a quarter of trips are made by public transport: The Sun reported a share of 25.9%, against a 13th Malaysia Plan target of 40% by 2030.', s: [16] },
      { t: '<b>Challenge: flash floods.</b> Heavy rain falls on concrete and roads, so more water runs off quickly into drains that are too small in some places. In 2026 the city said rainfall was more and more often going beyond what older drains were designed for.', s: [20] },
      { t: '<b>Opportunity: jobs and high incomes.</b> Kuala Lumpur has the highest GDP per head in Malaysia (RM131,038 in 2023), and its economy, mostly services, grew by 3.7% in 2023, faster than Malaysia’s 3.6%, giving jobs to people who move there.', s: [4, 25] },
      { t: '<b>Opportunity: education.</b> Many people move to the city for higher education, which builds a skilled workforce for the economy.', s: [2] }
    ] },
    { h: 'The strategies and techniques used to manage urban growth; including sustainable', items: [
      { t: '<b>Low-cost rented flats (PPR).</b> City Hall rents People’s Housing Programme flats to low-income families, including families moved from squatter areas, after strict checks on who is eligible. But the flats in some areas, such as Kepong, are full, and evicted squatters are still waiting.', s: [7, 8, 9] },
      { t: '<b>Affordable homes schemes.</b> Schemes such as RUMAWIP, PR1MA and PPA1M paid developers to build affordable homes. An article published by the World Economic Forum in 2023 said this led to an oversupply of homes that did not match what buyers needed, so housing did not become more affordable.', s: [11] },
      { t: '<b>Sustainable: the MRT.</b> The 57.7 km MRT Putrajaya Line, with 36 stations, fully opened on 16 March 2023 and carried about 130,000 passengers a day by December 2023. Moving people by rail instead of by car reduces congestion and emissions, which makes it more sustainable.', s: [13, 14, 15] },
      { t: '<b>The SMART Tunnel.</b> A 9.7 km tunnel built under the city both carries traffic and diverts flood water away from the city centre. In big storms the road part is closed and filled with water.', s: [17, 18] },
      { t: '<b>Clearing flood hotspots.</b> City Hall says better drains and other works cut the number of flash-flood hotspots from over 30 in 2022 to 14 in 2026, and it aimed for 10 by the end of 2026. Floods still happen, for example in Sentul in November 2026, when blocked drains were blamed.', s: [19, 24, 23] },
      { t: '<b>Sustainable: the Climate Action Plan 2050.</b> Launched in December 2021, it aims to make Kuala Lumpur carbon neutral by 2050, with strategies for transport, energy-efficient buildings and adapting the city to heat and floods. It is sustainable because it plans for the long term and protects the environment for future generations.', s: [21, 22] },
      { t: '<b>Evaluation.</b> The MRT and flood works have helped commuters and people in flood hotspots, but public transport is still well short of the 40% target, and the poorest families, such as evicted squatters, still struggle to find homes they can afford.', s: [16, 19, 8, 11] }
    ] }
  ],
  recall: [
    { q: 'What was Kuala Lumpur’s population at the 2020 census?', a: 'About 1.98 million (1,982,112).', s: [1] },
    { q: 'What share of Malaysians lived in urban areas in 2020, and in 1970?', a: '75.1% in 2020; 28.4% in 1970.', s: [0] },
    { q: 'What was Kuala Lumpur’s GDP per head in 2023?', a: 'RM131,038, the highest in Malaysia (national figure RM54,612).', s: [4] },
    { q: 'How long is the MRT Putrajaya Line, and when did it fully open?', a: '57.7 km; 16 March 2023.', s: [13, 14] },
    { q: 'What share of trips should be made by public transport by 2030, and what was it?', a: '40% by 2030 (13th Malaysia Plan); it was 25.9%.', s: [16] },
    { q: 'How long is the SMART Tunnel, and what two jobs does it do?', a: '9.7 km; it carries traffic and diverts flood water.', s: [17] },
    { q: 'How many flash-flood hotspots did Kuala Lumpur have in 2022 and in 2026?', a: 'Over 30 in 2022; 14 in 2026.', s: [19, 24] },
    { q: 'What is the aim of the Kuala Lumpur Climate Action Plan 2050?', a: 'To make the city carbon neutral by 2050.', s: [21, 22] }
  ],
  exam: {
    q: 'For a named example of an urban area, explain the causes of its growth and evaluate the strategies used to manage the growth. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer: causes are explained with figures, and strategies are evaluated (what worked, what did not, and for whom), including a sustainable strategy.'],
      ['Level 2 (4–5 marks)', 'Developed points on causes and strategies with some detail of the named city, but evaluation is limited or one-sided.'],
      ['Level 1 (1–3 marks)', 'Simple statements that could apply to any city; no real evaluation.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Kuala Lumpur, capital of Malaysia, had about 1.98 million people at the 2020 census, and it has spread into Selangor, where Petaling district passed 2 million. Malaysia’s urban population rose from 28.4% in 1970 to 75.1% in 2020. People migrate to the city to study and to find jobs in industry and services: in 2023 its GDP per head was RM131,038, more than twice the national RM54,612.<br><br>Growth has brought traffic, flash floods and costly housing, and several strategies have been used. The 57.7 km MRT Putrajaya Line opened fully in 2023 and carried about 130,000 passengers a day by December 2023. It is sustainable because rail moves many people with less congestion and lower emissions than cars. However, public transport still makes up only about a quarter of trips (25.9%), against a target of 40% by 2030. The 9.7 km SMART Tunnel diverts flood water from the centre, and better drains cut flash-flood hotspots from over 30 in 2022 to 14 in 2026, although floods still happen when drains are blocked. Low-cost PPR flats house low-income families and former squatters, but in areas such as Kepong they are full, and affordable-housing schemes built homes that did not match demand. The Climate Action Plan 2050 aims for carbon neutrality. Overall, transport and flooding have improved for many, but the poorest still find it hardest to get a home.'
  },
  sources: [
    { t: 'Urbanisation rate tripled from 28.4% to 75.1% in last 50 years, census shows', org: 'The Star', url: 'https://thestar.com.my/news/nation/2022/12/23/urbanisation-rate-tripled-from-284-to-751-in-last-50-years-census-shows', date: '2022-12' },
    { t: 'Kawasanku: W.P. Kuala Lumpur', org: 'Department of Statistics Malaysia (OpenDOSM)', url: 'https://open.dosm.gov.my/ms-MY/dashboard/kawasanku/W.P.%20Kuala%20Lumpur', date: '2020' },
    { t: 'DOSM newsletter BPPD 4/2020, Series 62 (migration)', org: 'Department of Statistics Malaysia', url: 'https://dosm.gov.my/v1/uploads/files/6_Newsletter/Newsletter%202020/DOSM_BPPD_4-2020_Series-62.pdf', date: '2020' },
    { t: 'Key findings, Population and Housing Census of Malaysia 2020: administrative district', org: 'Department of Statistics Malaysia', url: 'https://www.dosm.gov.my/portal-main/release-content/key-findings-population-and-housing-census-of-malaysia-2020-administrative-district', date: '2022' },
    { t: '5 states registered higher GDP per capita than the national average in 2023', org: 'New Straits Times', url: 'https://www.nst.com.my/amp/business/economy/2024/07/1071761/5-states-registered-higher-gdp-capita-national-average-2023-bttv', date: '2024-07' },
    { t: 'DOSM: Selangor top contributor to Malaysia’s 2023 GDP', org: 'Malay Mail', url: 'https://www.malaymail.com/news/malaysia/2024/07/02/dosm-selangor-top-contributor-to-malaysias-2023-gdp/142535', date: '2024-07' },
    { t: 'Gross Domestic Product by State 2023', org: 'Department of Statistics Malaysia', url: 'https://www.dosm.gov.my/portal-main/release-content/gross-domestic-product-gdp-by-state-20232023', date: '2024-07' },
    { t: 'After Taman Manggis fiasco, questions over who is eligible for PPR units', org: 'Free Malaysia Today', url: 'https://freemalaysiatoday.com/category/nation/2019/03/10/after-taman-manggis-fiasco-questions-over-who-is-eligible-for-ppr-units', date: '2019-03' },
    { t: 'Evicted Jinjang Baru squatters plead for govt housing', org: 'The Star', url: 'https://www.thestar.com.my/metro/metro-news/2025/09/18/evicted-jinjang-baru-squatters-plead-for-govt-housing', date: '2025-09' },
    { t: 'Eviction delay at Taman Jinjang Baru highlights KL’s housing crunch', org: 'The Star', url: 'https://www.thestar.com.my/metro/metro-news/2025/09/24/eviction-delay-at-taman-jinjang-baru-highlights-kls-housing-crunch', date: '2025-09' },
    { t: 'DBKL acts against errant public housing, PPR tenants, 323 units vacated', org: 'The Star', url: 'https://www.thestar.com.my/news/nation/2026/11/05/dbkl-acts-against-errant-public-housing-ppr-tenants-323-units-vacated', date: '2026-11' },
    { t: 'Why is building affordable housing actually failing to make housing more affordable in Malaysia?', org: 'World Economic Forum', url: 'https://weforum.org/agenda/2023/06/why-is-building-affordable-housing-failing-to-make-housing-more-affordable-in-malaysia', date: '2023-06' },
    { t: 'Can Malaysians really pay for their housing? Khazanah report', org: 'Business Today Malaysia', url: 'https://www.businesstoday.com.my/2026/11/01/can-malaysians-really-pay-for-their-housing-khazanah-report/', date: '2026-11' },
    { t: 'Putrajaya Line', org: 'MRT Corp (Mass Rapid Transit Corporation)', url: 'https://www.mymrt.com.my/putrajaya-line/', date: '' },
    { t: 'Urban rail network a reality after almost a decade', org: 'The Star', url: 'https://www.thestar.com.my/news/nation/2023/03/17/urban-rail-network-a-reality--after-almost-a-decade', date: '2023-03' },
    { t: 'Boost for public transport in Putrajaya with MRT launch', org: 'The Star', url: 'https://www.thestar.com.my/metro/metro-news/2023/12/23/boost-for-public-transport-in-putrajaya-with-mrt-launch', date: '2023-12' },
    { t: '13MP outlines four strategies to boost public transport efficiency in Malaysia', org: 'The Sun (Malaysia)', url: 'https://thesun.my/news/malaysia-news/13mp-outlines-four-strategies-to-boost-public-transport-efficiency-in-malaysia-ki14586194/', date: '' },
    { t: 'Stormwater management and road tunnel', org: 'Institution of Civil Engineers', url: 'https://www.ice.org.uk/what-is-civil-engineering/infrastructure-projects/stormwater-management-and-road-tunnel', date: '' },
    { t: 'A road when it’s dry, a river when it pours: how KL’s SMART Tunnel switches from highway to flood channel', org: 'Malay Mail', url: 'https://malaymail.com/news/malaysia/2026/10/29/a-road-when-its-dry-a-river-when-it-pours-how-kls-smart-tunnel-switches-from-highway-to-flood-channel/240340', date: '2026-10' },
    { t: 'KL has 14 flash flood hotspots; the FT department wants to bring that down to 10 by end 2026', org: 'Malay Mail', url: 'https://www.malaymail.com/amp/news/malaysia/2026/10/28/kl-has-14-flash-flood-hotspots-the-ft-dept-wants-to-bring-that-down-to-10-by-end-2026/240959', date: '2026-10' },
    { t: 'KL steps up flood defences as rainfall overwhelms older drainage design limits', org: 'Malay Mail', url: 'https://www.malaymail.com/amp/news/malaysia/2026/05/19/kl-steps-up-flood-defences-as-rainfall-overwhelms-older-drainage-design-limits/220490', date: '2026-05' },
    { t: 'KL’s carbon neutral blueprint launched', org: 'The Star', url: 'https://www.thestar.com.my/metro/metro-news/2021/12/10/kls-carbon-neutral-blueprint-launched', date: '2021-12' },
    { t: 'Kuala Lumpur Climate Action Plan 2050', org: 'Kuala Lumpur City Hall (DBKL)', url: 'https://www.dbkl.gov.my/en/penerbitan-dan-laporan/kuala-lumpur-climate-action-plan-2050', date: '2021' },
    { t: 'Blocked drainage behind Sentul flash floods, says KL mayor', org: 'The Star', url: 'https://www.thestar.com.my/metro/metro-news/2026/11/29/blocked-drainage-behind-sentul-flash-floods-says-kl-mayor', date: '2026-11' },
    { t: 'KL aims to reduce flood hotspots to 10 by year-end', org: 'New Straits Times', url: 'https://www.nst.com.my/amp/news/nation/2026/11/1581371/kl-aims-reduce-flood-hotspots-10-year-end', date: '2026-11' },
    { t: 'All states resilient with some exceeding GDP growth of 3.6% last year: DOSM', org: 'Business Today Malaysia', url: 'https://www.businesstoday.com.my/2024/07/02/all-states-resilient-with-some-exceeding-gdp-growth-of-3-6-last-year-dosm/', date: '2024-07' }
  ],
  checked: 'Checked 2026-12-13: 7 claims checked; unsupported GDP total (RM249.3 billion) removed, 3.7% growth corrected from the services sector to the whole economy (new Business Today source); SMART Tunnel 9.7 km, Climate Action Plan (December 2021), 602 PPR units and Khazanah finding confirmed.'
};

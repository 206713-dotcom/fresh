// Case study: the rainforests of Costa Rica, 1980s to today (3.4.4 A tropical rainforest)
GEO.cases['rainforest-costa-rica'] = {
  facts: [
    { k: 'Country', v: 'Costa Rica, Central America (MIC); land area about 5.1 million hectares', s: [5] },
    { k: 'Forest cover, 1950', v: 'more than half of the country', s: [0] },
    { k: 'Lowest forest cover', v: 'about 21–25% in the 1980s and 1990s (estimates differ: 25% in 1980 (IDB), 25% by 1995 (UNFCCC), a low of about 21% (FAO))', s: [0, 1, 2] },
    { k: 'Forest cover today', v: 'more than half of the country; over 53% (UNEP, 2019)', s: [3, 5] },
    { k: 'Protected areas', v: 'about 26% of the land; over 160 protected areas, 26 of them national parks (World Bank)', s: [8] },
    { k: 'Payments for environmental services (PSA)', v: 'began in 1997, run by FONAFIFO under the Forest Law 7575 of 1996', s: [0, 1] },
    { k: 'Land under PSA contracts', v: 'about 1.16–1.3 million hectares in total, with about US$524–565 million paid (estimates differ)', s: [0, 1] },
    { k: 'Target', v: 'forest cover of 60% by 2050 (National Decarbonization Plan)', s: [3] },
    { k: 'Biodiversity', v: 'an estimated 5–6% of the world’s known species', s: [12] }
  ],
  parts: [
    { h: 'Threats to the tropical rainforest ecosystem', items: [
      { t: '<b>Clearing for farming:</b> Costa Rica had one of the highest rates of deforestation in the world in the 1970s and 1980s. Forests covered more than half the country in 1950, but only about a quarter by 1995.', s: [0, 4] },
      { t: '<b>Cattle pasture:</b> much of the cleared forest became pasture for beef cattle. A 2016 study found that when meat exports later fell, pastures shrank, freeing land equal to about 80% of the area that has since been reforested.', s: [4] },
      { t: '<b>Pineapple plantations:</b> a 2015 study found that pineapple farming has spread quickly and concentrates land, labour and money. It turns the farmland between forest patches into one uniform crop, which is likely to harm biodiversity.', s: [11] },
      { t: '<b>Less money to protect forest:</b> the PSA scheme depends on public money, and the State of the Nation report found that the area newly contracted under PSA fell by 75.7% in one year, so less land is paid to stay forested.', s: [13] }
    ] },
    { h: 'Impacts of the destruction and deforestation of the tropical rainforest ecosystem', items: [
      { t: '<b>Loss of biodiversity:</b> Costa Rica holds an estimated 5–6% of the world’s known species, so clearing its forests destroyed the habitat of a great many plants and animals.', s: [12] },
      { t: '<b>Loss of ecosystem services:</b> forests store carbon, protect water supplies, shelter wildlife and give scenic beauty. The Forest Law of 1996 named these four services and set up payments to landowners to keep them.', s: [0, 14] },
      { t: '<b>Carbon emissions:</b> cutting and burning forest releases carbon dioxide. Reducing deforestation and degradation cut emissions by 3.28 million tonnes of carbon in 2018–2019, for which the World Bank’s Forest Carbon Partnership Facility paid Costa Rica US$16.4 million.', s: [6] },
      { t: '<b>Economic:</b> pasture on cleared land paid only while beef prices were high. When meat exports fell, much of it was abandoned, and forest grew back on it.', s: [4] },
      { t: '<b>Tourism at risk:</b> nature tourism depends on forest and wildlife. Tourism gave 6.3% of Costa Rica’s GDP directly and about 183,000 direct jobs in 2024, income that would be lost if the forests went.', s: [9] }
    ] },
    { h: 'The strategies and techniques used to manage the tropical rainforest ecosystem; including sustainable', items: [
      { t: '<b>Payments for environmental services (sustainable):</b> since 1997 FONAFIFO has paid landowners to protect forest, replant trees or plant trees among crops. It is funded mainly by a share (now 3.5%) of the fuel tax. It is sustainable because owners earn money from forest that is left standing, so they have a reason to keep it for the future.', s: [0, 1, 13] },
      { t: '<b>Scale of PSA:</b> between 1997 and 2004 about US$200 million protected over 460,000 hectares. By the 2020s about 1.16–1.3 million hectares had been under contract, with about US$524–565 million paid.', s: [0, 1, 14] },
      { t: '<b>National parks and protected areas:</b> about 26% of Costa Rica’s land is protected, in over 160 protected areas, 26 of them national parks, run by the National System of Conservation Areas (SINAC).', s: [8] },
      { t: '<b>Ecotourism (sustainable):</b> visitors pay to see the forests and wildlife, so protected forest earns money and gives local jobs. Tourism earned about US$5.5 billion in travel exports in 2024.', s: [9] },
      { t: '<b>Carbon finance:</b> under a 2020 agreement the World Bank’s carbon fund can pay up to US$60 million for cutting emissions from forests. It paid US$16.4 million in 2022 and US$17.5 million later, shared out through the PSA scheme with a focus on Indigenous territories.', s: [6, 7] },
      { t: '<b>Evaluation, what worked:</b> forest cover rose from about a quarter to more than half of the country, and the World Bank calls Costa Rica the first tropical country to reverse deforestation. In 2019 the UN made Costa Rica a Champion of the Earth, and its plan aims for 60% forest cover by 2050.', s: [3, 5] },
      { t: '<b>Evaluation, what is less clear:</b> some researchers credit PSA with cutting deforestation to below zero by the early 2000s, but a 2023 study found no significant effect on forest cover. Much regrowth came because falling beef exports left pasture empty, so the economy did part of the work.', s: [10, 14, 4] },
      { t: '<b>Who benefits:</b> landowners with forest and tourism businesses gain most. PSA money depends on the government budget, and new contracts can fall sharply when funding is cut.', s: [13, 9] }
    ] }
  ],
  recall: [
    { q: 'What share of Costa Rica was forest in 1950?', a: 'More than half', s: [0] },
    { q: 'About how low did forest cover fall in the 1980s and 1990s?', a: 'About 21–25% (estimates differ)', s: [0, 1, 2] },
    { q: 'What is forest cover today?', a: 'More than half the country (over 53%, UNEP 2019)', s: [3, 5] },
    { q: 'Which organisation runs Costa Rica’s payments for environmental services?', a: 'FONAFIFO (the National Forestry Financing Fund), since 1997', s: [0, 1] },
    { q: 'What tax pays for most of the PSA scheme?', a: 'A share (3.5%) of the fuel tax', s: [13] },
    { q: 'What share of Costa Rica’s land is protected?', a: 'About 26%', s: [8] },
    { q: 'How much did the World Bank’s forest carbon fund first pay Costa Rica, and when?', a: 'US$16.4 million, in 2022', s: [6] },
    { q: 'What forest cover does Costa Rica aim for by 2050?', a: '60%', s: [3] }
  ],
  exam: {
    q: 'For a named example of a tropical rainforest, describe the threats to it and evaluate the strategies used to manage it. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Named and located rainforest. Threats are explained with place-specific detail (causes of clearing, figures for forest loss). Several strategies are described with figures, at least one is shown to be sustainable, and they are evaluated: what worked, what did not and for whom.'],
      ['Level 2 (4–5 marks)', 'Developed points about threats or strategies with some place detail, but evaluation is limited or one side.'],
      ['Level 1 (1–3 marks)', 'Simple statements (trees are cut down, parks protect forest) that could be about any rainforest.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Costa Rica, in Central America, had one of the highest rates of deforestation in the world in the 1970s and 1980s. Forests covered more than half the country in 1950 but only about a quarter by 1995. The main threat was clearing for cattle pasture to raise beef for export, and today pineapple plantations are spreading between forest patches, which harms biodiversity in a country with about 5–6% of the world’s known species. To manage the forest, the Forest Law of 1996 set up payments for environmental services, run by FONAFIFO from 1997. Landowners are paid to keep or replant forest, funded mainly by 3.5% of the fuel tax, and about 1.2–1.3 million hectares have been under contract. This is sustainable because the forest earns money while it is left standing. About 26% of the land is protected in national parks and other areas, and ecotourism makes these forests pay: tourism gave 6.3% of GDP directly in 2024. The World Bank has also paid US$16.4 million for reduced forest emissions. These strategies have largely worked: forest cover is now more than half the country, and the UN named Costa Rica a Champion of the Earth in 2019. However, the success is not all due to the payments. A 2023 study found no clear effect of PSA on forest cover, and much forest grew back on pasture abandoned when beef exports fell. Landowners and tourism businesses gain most, and the scheme depends on government money, so new contracts can fall when funding is cut.'
  },
  sources: [
    { t: 'Payments for Environmental Services Program | Costa Rica', org: 'UNFCCC', url: 'https://unfccc.int/es/node/256478', date: '' },
    { t: 'Payment for Ecosystem Services in Costa Rica: Evaluation of a Country-wide Program', org: 'Inter-American Development Bank', url: 'https://publications.iadb.org/publications/english/document/Payment-for-Ecosystem-Services-in-Costa-Rica-Evaluation-of-a-Country-wide-Program.pdf', date: '' },
    { t: 'FAO document C0180e: Costa Rica’s forest recovery', org: 'FAO', url: 'https://www.fao.org/3/C0180e/C0180e.pdf', date: '' },
    { t: 'Costa Rica named ‘UN Champion of the Earth’ for pioneering role in fighting climate change', org: 'UNEP', url: 'https://www.unep.org/news-and-stories/press-release/costa-rica-named-un-champion-earth-pioneering-role-fighting-climate', date: '2019-09' },
    { t: 'Jadin, Meyfroidt and Lambin (2016): study of Costa Rica’s forest transition and international trade', org: 'Environmental Research Letters (DOAJ)', url: 'https://doaj.org/article/d4644d75c2ba4666a7e44173f80511f8', date: '2016-01' },
    { t: 'Costa Rica’s forest conservation pays off', org: 'World Bank', url: 'https://www.worldbank.org/en/news/feature/2022/11/16/costa-rica-s-forest-conservation-pays-off', date: '2022-11' },
    { t: 'Costa Rica receives first emission reductions payment from Forest Carbon Partnership Facility', org: 'World Bank', url: 'https://www.worldbank.org/en/news/press-release/2022/08/16/costa-rica-receives-first-emission-reductions-payment-from-forest-carbon-partnership-facility', date: '2022-08' },
    { t: 'Proteger bosques, fortalecer comunidades: Costa Rica', org: 'World Bank', url: 'https://www.worldbank.org/en/news/feature/2025/03/21/proteger-bosques-fortalecer-comunidades-costa-rica', date: '2025-03' },
    { t: 'Costa Rica REDD+ Emission Reductions Program Project', org: 'World Bank', url: 'https://documents1.worldbank.org/curated/en/724721596748163898/pdf/Costa-Rica-REDD-Emission-Reductions-Program-Project.pdf', date: '2020' },
    { t: 'OECD Tourism Trends and Policies 2026: Costa Rica', org: 'OECD', url: 'https://www.oecd.org/en/publications/oecd-tourism-trends-and-policies-2026_3fd3cd75-en/full-report/costa-rica_203ff139.html', date: '2026-06' },
    { t: 'Payment for ecosystem services in Costa Rica (Ordoñez, job market paper)', org: 'University of Illinois, ACE', url: 'https://ace.illinois.edu/sites/default/files/2023-11/JMP_Ordonez_2023_Costa_Rica_PES.pdf', date: '2023-11' },
    { t: 'Pineapple expansion in Costa Rica (Sanfiorenzo, Shaver, Waits and others, Global Environmental Change)', org: 'CIFOR-ICRAF', url: 'https://cifor-icraf.org/knowledge/publication/32038', date: '2015' },
    { t: 'BIOFIN Costa Rica', org: 'UNDP Biodiversity Finance Initiative', url: 'https://www.biofin.org/?p=148', date: '' },
    { t: 'Área contratada bajo pagos por servicios ambientales cayó 75,7% en un año, revela Estado de la Nación', org: 'El Observador (Costa Rica)', url: 'https://observador.cr/area-contratada-bajo-pagos-por-servicios-ambientales-cayo-757-en-un-ano-revela-estado-de-la-nacion/', date: '' },
    { t: 'Costa Rica: payments for environmental services (technical note)', org: 'Convention on Biological Diversity', url: 'https://www.cbd.int/financial/pes/costarica-pestechnical.pdf', date: '' }
  ],
  checked: ''
};

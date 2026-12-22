// Case study: the Congo Basin rainforest in the Democratic Republic of the Congo (DRC), a tropical rainforest (3.4.4), 2000 to today.
GEO.cases['rainforest-congo'] = {
  facts: [
    { k: 'Share of the basin', v: 'The DRC holds about 60% of the Congo Basin’s forest, more than any other country; the basin is the world’s second-largest tropical rainforest', s: [3, 22] },
    { k: 'Primary forest loss, 2024', v: 'About 590,000 ha, a record (530,000 ha in 2023, 510,000 ha in 2022; Global Forest Watch)', s: [0, 1] },
    { k: 'Main driver', v: '84% of forest disturbance in the Congo Basin (2000–2014) was small-scale clearing for farming', s: [2] },
    { k: 'Peatlands', v: 'Cuvette Centrale peat about 145,500 km², storing about 30 billion tonnes of carbon (2017 estimate; shared with the Republic of the Congo)', s: [4] },
    { k: 'Grauer’s gorilla', v: 'Fell from about 16,900 (1994–95) to about 3,800 (2016), a 77% decline; critically endangered', s: [12, 13] },
    { k: 'Fuel', v: 'For more than 90% of the DRC’s people, charcoal or fuelwood is the main cooking fuel; Kinshasa alone uses about 4.8 million m³ of fuelwood and charcoal a year (WRI, citing CIFOR)', s: [10] },
    { k: 'Oil blocks', v: '30 oil and gas blocks auctioned in July 2022; the round for 27 oil blocks was cancelled in October 2024', s: [6, 8] },
    { k: 'Kivu–Kinshasa Green Corridor', v: 'Community reserve of about 544,270 km² created by decree on 15 January 2025', s: [16] }
  ],
  parts: [
    { h: 'Threats to the tropical rainforest ecosystem', items: [
      { t: '<b>Shifting cultivation (slash-and-burn):</b> small farmers clear forest for crops; this caused 84% of forest disturbance in the Congo Basin in 2000–2014, and clearing for farming doubled over that time as the population grew.', s: [2] },
      { t: 'Global Forest Watch data show the DRC lost a record 590,000 ha of primary forest in 2024; WRI’s DRC manager named shifting cultivation as the main driver.', s: [0, 1] },
      { t: '<b>Charcoal (makala):</b> for more than 90% of the DRC’s people, charcoal or fuelwood is the main cooking fuel, and Kinshasa alone uses about 4.8 million m³ of it a year, so forests around the capital are cut faster than they regrow.', s: [10, 11] },
      { t: '<b>Commercial logging:</b> selective logging caused about 10% of forest disturbance in the basin; an audit found at least 18 logging concessions had been illegally allocated despite a ban on new ones that had lasted nearly 20 years.', s: [2, 15] },
      { t: '<b>Oil and gas:</b> in July 2022 the government put 30 oil and gas blocks covering about 278,000 km² up for auction; Greenpeace said at least 13 overlapped protected areas and three overlapped the carbon-rich Cuvette Centrale peatlands, while the oil ministry said none lay inside World Heritage sites.', s: [6, 7, 23] },
      { t: '<b>Mining and hunting:</b> artisanal mining for coltan and other minerals spread into gorilla forest in eastern DRC, and armed groups in mining camps hunted bushmeat, including gorillas.', s: [12] }
    ] },
    { h: 'Impacts of the destruction and deforestation of the tropical rainforest ecosystem', items: [
      { t: '<b>Loss of biodiversity:</b> Grauer’s gorilla fell by 77%, from about 16,900 to about 3,800, between the mid-1990s and 2016, and was listed as critically endangered.', s: [12, 13] },
      { t: '<b>Climate change:</b> the Cuvette Centrale peatlands hold about 30 billion tonnes of carbon below ground, which would be released if they were drained or the climate became drier.', s: [4, 5] },
      { t: '<b>Livelihoods (short term):</b> charcoal is a vital income: around Kinshasa, woodfuel makes up about 75% of the income of charcoal-making households, so cutting the forest feeds families now.', s: [11] },
      { t: '<b>Livelihoods (long term):</b> demand for woodfuel is outrunning supply as the forests around Kinshasa are used up, threatening the fuel and income of the families who rely on them.', s: [11, 10] },
      { t: '<b>Pressure grows with population:</b> the basin’s population is expected to grow about fivefold by 2100, so smallholder clearing is likely to keep rising unless farming changes.', s: [2] },
      { t: '<b>Record losses:</b> primary forest loss rose each year from 510,000 ha (2022) to 590,000 ha (2024), and wildfire became a growing concern in 2024.', s: [0] }
    ] },
    { h: 'The strategies and techniques used to manage the tropical rainforest ecosystem; including sustainable', items: [
      { t: '<b>International funding (CAFI):</b> at COP26 on 2 November 2021 the DRC and the Central African Forest Initiative agreed a deal of up to US$500 million, linked to targets such as reviewing logging concessions and cancelling illegal ones.', s: [14, 15] },
      { t: '<b>Kivu–Kinshasa Green Corridor (2025):</b> a community reserve of about 544,270 km², stretching from Kivu in the east to Kinshasa along the Congo River, created by decree on 15 January 2025 to protect forest while local communities keep using it.', s: [16, 17] },
      { t: '<b>Community forest concessions:</b> since 2018 communities can hold legal title to their forests and manage them; by January 2026 there were 227 concessions covering more than 4.48 million ha. This is sustainable because local people use the forest for farming, food and fuel while keeping it.', s: [19, 20] },
      { t: '<b>Cutting charcoal demand in Virunga:</b> in eastern DRC the Virunga Alliance builds small hydroelectric plants and planned to give rural families 12,000 electric cookers, so fewer trees are cut for charcoal; in a 2022 trial in Goma, 1,000 households received free electric pressure cookers. This is sustainable because renewable power replaces wood fuel and creates jobs.', s: [21, 24] },
      { t: '<b>Stopping oil blocks:</b> in October 2024 the government cancelled the auction of 27 oil blocks, citing late and irregular bids, but said a new round would follow.', s: [8, 9] },
      { t: '<b>Evaluation (what worked):</b> community forests give local people a legal reason and right to protect the forest, and the oil auction did not go ahead in 2024.', s: [20, 8] },
      { t: '<b>Evaluation (what did not, and for whom):</b> primary forest loss still hit a record in 2024, because the strategies do little for poor farmers who need new land and fuel. The Green Corridor was criticised for being created without the free, prior and informed consent of Indigenous peoples, Greenpeace urged the president to stop extractive projects spreading into it, and new mining and oil rounds remain a threat.', s: [0, 18, 25, 26, 9, 20] }
    ] }
  ],
  recall: [
    { q: 'How much primary forest did the DRC lose in 2024?', a: 'About 590,000 hectares, a record', s: [0] },
    { q: 'What share of Congo Basin forest disturbance in 2000–2014 was small-scale clearing for farming?', a: '84%', s: [2] },
    { q: 'How large are the Cuvette Centrale peatlands, and how much carbon do they store?', a: 'About 145,500 km²; about 30 billion tonnes of carbon', s: [4] },
    { q: 'By how much did Grauer’s gorilla numbers fall, and to how many?', a: 'By 77%, to about 3,800 (2016)', s: [12] },
    { q: 'How many oil and gas blocks did the DRC put up for auction in 2022?', a: '30 (covering about 278,000 km²)', s: [6] },
    { q: 'How much money did the 2021 CAFI deal promise?', a: 'Up to US$500 million', s: [14] },
    { q: 'How large is the Kivu–Kinshasa Green Corridor, and when was it created?', a: 'About 544,270 km²; January 2025', s: [16] },
    { q: 'For about what share of the DRC’s people is charcoal or fuelwood the main cooking fuel?', a: 'More than 90%', s: [10] }
  ],
  exam: {
    q: 'For a named example of a tropical rainforest, explain the threats to the ecosystem and evaluate the strategies and techniques used to manage it. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Developed explanation of several threats and several strategies, with place-specific detail (names, dates, figures) and a clear evaluation of how far the strategies are sustainable and successful, and for whom.'],
      ['Level 2 (3–5 marks)', 'Some developed points about threats and strategies, with some detail about the named rainforest; evaluation is brief or one-sided.'],
      ['Level 1 (1–2 marks)', 'Simple statements about threats (e.g. farming, logging) or strategies (e.g. protected areas), with little or no detail about the place and no evaluation.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'The Democratic Republic of the Congo holds about 60% of the Congo Basin rainforest. The main threat is shifting cultivation: small farmers clear and burn forest for crops, which caused 84% of forest disturbance in the basin in 2000–2014, and clearing doubled as the population grew. Charcoal is another threat, because for more than 90% of the DRC’s people charcoal or fuelwood is the main cooking fuel, and Kinshasa alone uses about 4.8 million m³ a year, so forest near the city is cut faster than it regrows. Logging, mining for coltan and hunting add pressure; Grauer’s gorilla fell by 77% to about 3,800. In 2022 the government also put 30 oil and gas blocks up for auction, some over peatlands that store about 30 billion tonnes of carbon. As a result the DRC lost a record 590,000 ha of primary forest in 2024. Several strategies are used. A 2021 deal with CAFI promised up to US$500 million to protect the forest. Since 2018 communities can own and manage their forests; by 2026 there were 227 community concessions covering 4.48 million ha. This is sustainable because people keep using the forest for food and fuel without clearing it. In 2025 the 544,270 km² Kivu–Kinshasa Green Corridor was created, and in 2024 the auction of 27 oil blocks was cancelled. However, these strategies have not yet slowed loss, which reached a record in 2024, because poor farmers still need land and fuel. The Green Corridor was criticised for not gaining the consent of Indigenous peoples, and a new oil round is planned. Community forests appear most successful, because they benefit local people directly.'
  },
  sources: [
    { t: 'DRC hit by record deforestation in 2024, satellite data show', org: 'Mongabay', url: 'https://news.mongabay.com/2025/11/drc-hit-by-record-deforestation-in-2024-satellite-data-show/', date: '2025-11' },
    { t: 'RELEASE: Global forest loss shatters records in 2024, fueled by massive fires', org: 'World Resources Institute (WRI)', url: 'https://wri.org/news/release-global-forest-loss-shatters-records-2024-fueled-massive-fires', date: '2025-05' },
    { t: 'Congo Basin forest loss dominated by increasing smallholder clearing', org: 'Science Advances (Tyukavina et al.), via PubMed Central', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6221539', date: '2018-11' },
    { t: 'Reshaping the forests around Kisangani', org: 'NASA Earth Observatory', url: 'https://science.nasa.gov/earth/earth-observatory/reshaping-the-forests-around-kisangani-154817/', date: '2025' },
    { t: 'Age, extent and carbon storage of the central Congo Basin peatland complex', org: 'Nature (Dargie et al.), via University of St Andrews', url: 'https://research-portal.st-andrews.ac.uk/en/publications/age-extent-and-carbon-storage-of-the-central-congo-basin-peatland/', date: '2017' },
    { t: 'Inside the search for Africa’s carbon time bomb', org: 'National Geographic', url: 'https://www.nationalgeographic.com/science/article/inside-search-for-africa-carbon-time-bomb-peatland', date: '2019-09' },
    { t: 'Congo oil auction draws warnings of environmental catastrophe', org: 'NBC News', url: 'https://www.nbcnews.com/news/world/congo-oil-auction-draws-warnings-environmental-catastrophe-rcna40406', date: '2022-07' },
    { t: 'We’ll keep our forests, you keep your dollars: report documents Congolese communities’ pledge to resist oil and gas auction', org: 'Greenpeace Africa', url: 'https://www.greenpeace.org/africa/en/press/52368/well-keep-our-forests-you-keep-your-dollars-report-documents-congolese-communities-pledge-to-resist-oil-and-gas-auction/', date: '2022' },
    { t: 'DRC cancels auction of 27 oil blocks', org: 'Africanews', url: 'https://www.africanews.com/2024/10/15/drc-cancels-auction-of-27-oil-blocks/', date: '2024-10' },
    { t: 'DR Congo’s plans for oil and gas auction unclear', org: 'Human Rights Watch', url: 'https://www.hrw.org/news/2024/10/30/dr-congos-plans-oil-and-gas-auction-unclear', date: '2024-10' },
    { t: 'How the charcoal industry threatens DRC’s forests', org: 'World Resources Institute (WRI)', url: 'https://www.wri.org/insights/how-charcoal-industry-threatens-drcs-forests', date: '2023' },
    { t: 'Woodfuel in the DRC: Kinshasa and Kisangani (InfoBrief)', org: 'CIFOR', url: 'https://cifor-icraf.org/publications/pdf_files/infobrief/3678-brief.pdf', date: '2011' },
    { t: 'New report documents shocking collapse of gorilla subspecies during 20 years of civil unrest', org: 'Wildlife Conservation Society (WCS)', url: 'https://newsroom.wcs.org/News-Releases/articleType/ArticleView/articleId/8675/New-Report-Documents-Shocking-Collapse-of-Gorilla-Subspecies-During-20-Years-of-Civil-Unrest.aspx', date: '2016-04' },
    { t: 'World’s largest ape is added to critically endangered list', org: 'NPR', url: 'https://www.npr.org/sections/thetwo-way/2016/09/04/492622726/worlds-largest-ape-is-added-to-critically-endangered-list', date: '2016-09' },
    { t: 'Landmark US$500 million agreement launched at COP26 to protect the DR Congo’s forest', org: 'UNDP', url: 'https://www.undp.org/africa/press-releases/landmark-us500-million-agreement-launched-cop26-protect-dr-congos-forest', date: '2021-11' },
    { t: '‘Lawless logging’ in DRC raises concerns over $500m forests deal', org: 'The Guardian (via PressReader)', url: 'https://www.pressreader.com/usa/the-guardian-usa/20220419/281698323295191', date: '2022-04' },
    { t: 'Décret n° 25/01 du 15 janvier 2025 portant création de l’aire protégée Couloir vert Kivu-Kinshasa', org: 'FAOLEX (Food and Agriculture Organization)', url: 'https://faolex.fao.org/en/documents/LEX-FAOC232221/decret-n-25-01-du-15-janvier-2025-portant-creation-de-l-aire-cod-2025', date: '2025-01' },
    { t: 'The Kivu–Kinshasa Green Corridor', org: 'World Economic Forum', url: 'https://www.weforum.org/stories/nature-and-biodiversity/congo-kivu-kinshasa-green-corridor/', date: '2025-01' },
    { t: 'DRC creates vast green corridor without consulting Indigenous Pygmy peoples', org: 'ICCA Consortium', url: 'https://www.iccaconsortium.org/2026/07/28/drc-creates-vast-green-corridor-without-consulting-indigenous-pygmy-peoples/', date: '2026-07' },
    { t: 'In a first, DRC communities gain legal rights to forests', org: 'Mongabay', url: 'https://news.mongabay.com/2018/10/in-a-first-drc-communities-gain-legal-rights-to-forests/', date: '2018-10' },
    { t: 'In the race for DRC’s critical minerals, community forests stand on the frontline', org: 'Mongabay', url: 'https://news.mongabay.com/2026/01/in-the-race-for-drcs-critical-minerals-community-forests-stand-on-the-frontline/', date: '2026-01' },
    { t: 'In Africa’s oldest park, seeking solutions to a destructive charcoal trade', org: 'Yale Environment 360', url: 'https://e360.yale.edu/features/in-africas-oldest-park-seeking-solutions-to-a-destructive-charcoal-trade', date: '2019' },
    { t: 'Democratic Republic of Congo', org: 'Forest Policy risk tool (forestpolicy.org)', url: 'https://forestpolicy.org/risk-tool/country/democratic-republic-congo', date: '2024-07' },
    { t: 'Congo’s oil ministry greenwashing exposed: new oil blocks overlap protected areas, maps reveal', org: 'Greenpeace Africa', url: 'https://www.greenpeace.org/africa/en/press/51567/congos-oil-ministry-greenwashing-exposed-new-oil-blocks-overlap-protected-areas-maps-reveal/', date: '2022-07' },
    { t: 'Protecting Virunga’s Forests through Sustainable Cooking', org: 'Virunga National Park', url: 'https://virunga.org/news/protecting-virunga-forests-through-sustainable-cooking/', date: '' },
    { t: 'DRC’s huge Green Corridor project lacks buy-in from forest communities', org: 'Climate Home News', url: 'https://www.climatechangenews.com/2025/02/14/drcs-huge-green-corridor-project-lacks-buy-in-from-forest-communities/', date: '2025-02' },
    { t: 'Ahead of UN General Assembly, President Tshisekedi urged to halt expansion of extractive projects in Kivu-Kinshasa Green Corridor', org: 'Greenpeace Africa', url: 'https://www.greenpeace.org/africa/en/press/61663/ahead-of-un-general-assembly-president-tshisekedi-urged-to-halt-expansion-of-extractive-projects-in-kivu-kinshasa-green-corridor/', date: '2026-09' }
  ],
  checked: 'Checked 2026-12-13: 30 claims checked; DRC share corrected from two-thirds to about 60%; unconfirmed 95,399 ha fire figure removed; unconfirmed Green Corridor details (ICCN management, 31 million people, 100,000 km² intact forest) removed; oil blocks worded as put up for auction, with Greenpeace and ministry views attributed; Virunga cooker plan marked as a plan and the 2022 Goma trial added; Green Corridor criticism sourced further.; leftovers checked 2026-12-13 (90% charcoal figure corrected from Kinshasa to the whole DRC, Kinshasa’s 4.8 million m³ a year added; gorilla, peat and 84% figures confirmed); final leftovers checked 2026-12-13 (CAFI US$500 million deal of 2 November 2021 confirmed by UNDP; Forest Policy profile dated July 2024 and Greenpeace corridor letter September 2026; Virunga article date not found, left undated)'
};

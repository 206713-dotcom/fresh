// Case study: the Amazon rainforest in Brazil, a tropical rainforest (3.4.4), 2000 to today.
GEO.cases['rainforest-amazon'] = {
  facts: [
    { k: 'Peak deforestation', v: '27,772 km² cleared in one year in 2004 (INPE PRODES)', s: [2] },
    { k: 'Deforestation in 2026', v: 'About 3,335 km² from August 2025 to July 2026, the lowest since records began in 1988 (preliminary PRODES figure, October 2026)', s: [0, 1] },
    { k: 'Forest lost, 1985–2024', v: '49.1 million ha of forest in Brazil’s Amazon (MapBiomas)', s: [5] },
    { k: 'Pasture', v: 'Pasture grew by 43.8 million ha in Brazil’s Amazon from 1985 to 2024', s: [5] },
    { k: 'Main driver', v: 'Cattle ranching: about 78% of deforestation in 2017–2022, cropland about 22%', s: [4] },
    { k: 'Roads', v: 'Nearly 95% of deforestation within 5.5 km of a road or 1 km of a river (2014 study)', s: [6] },
    { k: 'Fires, 2024', v: '38,266 fire hotspots in the Amazon in August 2024, more than double August 2023 (INPE)', s: [19] },
    { k: 'Illegal gold mining', v: 'About 20,000 illegal miners on Yanomami land, Roraima, when Brazil declared a health emergency in 2023', s: [12] }
  ],
  parts: [
    { h: 'Threats to the tropical rainforest ecosystem', items: [
      { t: '<b>Cattle ranching:</b> the biggest threat. About 78% of deforestation in 2017–2022 was for cattle, and pasture in Brazil’s Amazon grew by 43.8 million ha between 1985 and 2024.', s: [4, 5] },
      { t: '<b>Commercial farming (soy):</b> before 2006 about 30% of new soy fields were on newly cleared forest; it is now a smaller driver in the Amazon itself.', s: [8, 5] },
      { t: '<b>Roads:</b> roads open the forest to loggers, ranchers and settlers; a 2014 study found nearly 95% of deforestation lay within 5.5 km of a road or 1 km of a river, and counted over 190,000 km of unofficial roads.', s: [6] },
      { t: '<b>Large landowners:</b> in 2004–2011 properties over 500 ha accounted for 48% of deforestation and smallholders (under 100 ha) for 12%.', s: [2] },
      { t: '<b>Illegal gold mining:</b> about 20,000 illegal miners were working on Yanomami land in Roraima in early 2023, clearing forest and polluting rivers with mercury.', s: [12] },
      { t: '<b>Fire and drought:</b> fires set to clear land spread into standing forest in dry years; drought from mid-2023, linked to El Niño and warming, helped make 2024 the year with the most fires in about two decades.', s: [15, 20] }
    ] },
    { h: 'Impacts of the destruction and deforestation of the tropical rainforest ecosystem', items: [
      { t: '<b>Loss of forest and habitat:</b> 49.1 million ha of forest were lost in Brazil’s Amazon between 1985 and 2024, mostly replaced by pasture (MapBiomas).', s: [5] },
      { t: '<b>Climate change:</b> aircraft measurements from 2010 to 2018 showed that south-eastern Amazonia had become a net source of carbon, not a sink, mainly because of fires and deforestation; its dry season has warmed by up to about 0.6 °C per decade.', s: [14] },
      { t: '<b>Tipping point:</b> MapBiomas warns that the Amazon is nearing the 20–25% forest loss that scientists predict could turn large parts of it into drier, savanna-like land.', s: [5] },
      { t: '<b>Indigenous people:</b> on Yanomami land, mercury used by miners polluted rivers, game became scarce, and malaria and hunger spread; Brazil declared a health emergency in early 2023 after deaths of children from malnutrition.', s: [12, 13] },
      { t: '<b>Fires and degraded forest:</b> the area burned from January to mid-October 2024 was 846% more than in the same period of 2023; burnt forest is left degraded even where it is not cleared.', s: [16] },
      { t: '<b>Economic gains:</b> clearing makes room for cattle and soy, which earn money for ranchers and farm exporters; most clearing has been by large landowners, not small farmers.', s: [2, 4] }
    ] },
    { h: 'The strategies and techniques used to manage the tropical rainforest ecosystem; including sustainable', items: [
      { t: '<b>Monitoring and enforcement (PPCDAm, 2004):</b> a federal action plan brought government ministries together to monitor and control deforestation; deforestation fell by about 80% between 2004 and 2012.', s: [3, 2] },
      { t: '<b>Soy Moratorium (2006):</b> traders agreed not to buy soy grown on newly cleared Amazon land. A 2020 study found it cut deforestation in soy-growing areas by about 35% and spared about 18,000 km² of forest in 2006–2016. It is sustainable because farming carries on, on land already cleared.', s: [7, 8] },
      { t: '<b>Forest Code:</b> landowners in the Amazon must keep 80% of their land as forest (legal reserve) and register it in the Rural Environmental Registry (CAR), so breaking the rule can be traced; the 2012 revision weakened it and gave some past clearing an amnesty.', s: [17, 18] },
      { t: '<b>Indigenous lands and protected areas:</b> MapBiomas found Brazil’s indigenous lands lost less than 1% of their native vegetation from 1985 to 2023, compared with 28% on private land; near roads and rivers, protected areas had 10.9% deforestation against 43.6% outside them. This is sustainable because people use the forest without clearing it.', s: [11, 6] },
      { t: '<b>Amazon Fund:</b> donations mainly from Norway and Germany pay for forest protection and sustainable projects; it was frozen in 2019 and restarted in 2023 with about US$1.1 billion available.', s: [9, 10] },
      { t: '<b>Removing illegal miners:</b> from 2023 federal police and the environment agency Ibama drove miners off Yanomami land, but some came back when military support was scaled back.', s: [13, 12] },
      { t: '<b>Evaluation (what worked):</b> enforcement and markets can work: deforestation fell from 27,772 km² (2004) to about 3,335 km² (2026), a record low.', s: [2, 0] },
      { t: '<b>Evaluation (what did not, and for whom):</b> gains depend on politics: deforestation rose again after 2012, and fires hit a 20-year high in 2024 even as clearing fell. Indigenous people gain most where their land rights are enforced; enforcement often lags.', s: [3, 20, 13] }
    ] }
  ],
  recall: [
    { q: 'In which year did annual deforestation in Brazil’s Amazon peak, and at what figure?', a: '2004; 27,772 km²', s: [2] },
    { q: 'What was the preliminary PRODES figure for August 2025–July 2026?', a: 'About 3,335 km², the lowest since 1988', s: [0, 1] },
    { q: 'What share of deforestation in 2017–2022 was for cattle ranching?', a: 'About 78%', s: [4] },
    { q: 'How much forest did Brazil’s Amazon lose between 1985 and 2024?', a: '49.1 million hectares (MapBiomas)', s: [5] },
    { q: 'What share of deforestation lies within 5.5 km of a road or 1 km of a river?', a: 'Nearly 95%', s: [6] },
    { q: 'When did the Soy Moratorium start, and how much forest did it spare by 2016?', a: '2006; about 18,000 km²', s: [7] },
    { q: 'What share of a property in the Amazon must be kept as forest under the Forest Code?', a: '80% (the legal reserve)', s: [17] },
    { q: 'About how many illegal miners were on Yanomami land in 2023?', a: 'About 20,000', s: [12] }
  ],
  exam: {
    q: 'For a named example of a tropical rainforest, describe the impacts of its deforestation and evaluate the strategies used to manage it, including sustainable ones. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Developed description of several impacts (social, economic, environmental) and several strategies, with place-specific detail (names, dates, figures) and a clear evaluation of how far the strategies are sustainable and successful, and for whom.'],
      ['Level 2 (4–5 marks)', 'Some developed points about impacts and strategies, with some detail about the named rainforest; evaluation is brief or one-sided.'],
      ['Level 1 (1–3 marks)', 'Simple statements about impacts (e.g. loss of habitat) or strategies (e.g. protected areas), with little or no detail about the place and no evaluation.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'In Brazil’s Amazon, 49.1 million ha of forest were lost between 1985 and 2024, mainly for cattle: ranching caused about 78% of deforestation in 2017–2022, and pasture grew by 43.8 million ha. Nearly 95% of clearing lies within 5.5 km of a road or 1 km of a river. The impacts are severe. Habitat is lost and broken up. South-eastern Amazonia has become a net source of carbon rather than a sink, because of fires and deforestation, adding to climate change. Scientists warn that losing 20–25% of the forest could turn parts of it into savanna. Indigenous people suffer too: about 20,000 illegal gold miners on Yanomami land polluted rivers with mercury, and Brazil declared a health emergency in 2023. Meanwhile ranchers and soy exporters gain income. Brazil has used several strategies. Under the PPCDAm action plan from 2004, monitoring and enforcement cut deforestation by about 80% by 2012, from a peak of 27,772 km² in 2004. The Soy Moratorium of 2006 stops traders buying soy from newly cleared land; it spared about 18,000 km² by 2016 and is sustainable because farming continues on cleared land. Indigenous lands lost less than 1% of their vegetation from 1985 to 2023, against 28% on private land, showing that forest peoples’ land rights protect the forest. These strategies work when enforced: deforestation fell to about 3,335 km² in 2026, a record low. However, they depend on politics, as clearing rose again after 2012, and record fires in 2024 show that drought and climate change still threaten the forest.'
  },
  sources: [
    { t: 'Amazon deforestation falls 42% to a record low', org: 'Mongabay', url: 'https://news.mongabay.com/short-article/2026/10/amazon-deforestation-falls-42-to-a-record-low/', date: '2026-10' },
    { t: 'Brazil’s Amazon, Cerrado biomes see record-low deforestation in 2026: govt data', org: 'Carbon Pulse', url: 'https://carbon-pulse.com/561624/?site=lac', date: '2026-10' },
    { t: 'Actor-specific contributions to the deforestation slowdown in the Brazilian Amazon', org: 'PNAS (Godar et al.), via PubMed Central', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4217460', date: '2014' },
    { t: 'Brazil’s conservation reform and the reduction of deforestation in Amazonia (PPCDAm), preprint', org: 'INPA (West and Fearnside)', url: 'https://philip.inpa.gov.br/publ_livres/Preprints/2020/West_&_Fearnside-PPCDAM-preprint.pdf', date: '2020' },
    { t: 'Deforestation drivers in the Brazilian Amazon (research paper)', org: 'Chalmers University of Technology', url: 'https://research.chalmers.se/publication/544829/file/544829_Fulltext.pdf', date: '2025' },
    { t: 'Amazon lost almost 50 million hectares of forest in the last 40 years', org: 'MapBiomas Brasil', url: 'https://brasil.mapbiomas.org/en/2025/09/15/amazonia-perdeu-quase-50-milhoes-de-hectares-de-florestas-nos-ultimos-40-anos/', date: '2025-09' },
    { t: 'Roads, deforestation, and the mitigating effect of protected areas in the Amazon', org: 'Biological Conservation (Barber et al.), via Imazon', url: 'https://imazon.org.br/en/publicacoes/roads-deforestation-and-the-mitigating-effect-of-protected-areas-in-the-amazon/amp', date: '2014' },
    { t: 'Brazil’s Amazon Soy Moratorium reduced deforestation', org: 'Nature Food (Heilmayr et al.)', url: 'https://www.nature.com/articles/s43016-020-00194-5', date: '2020' },
    { t: 'Study shows Brazil’s soy moratorium still needed to preserve Amazon', org: 'University of Wisconsin–Madison', url: 'https://news.wisc.edu/study-shows-brazils-soy-moratorium-still-needed-to-preserve-amazon', date: '2015' },
    { t: 'Boosted with fresh donations, Amazon Fund reboots stalled projects', org: 'Mongabay', url: 'https://news.mongabay.com/2023/06/boosted-with-fresh-donations-amazon-fund-reboots-stalled-projects/', date: '2023-06' },
    { t: 'The return of the Amazon Fund and Lula’s race to cut deforestation', org: 'Wilson Center', url: 'https://wilsoncenter.org/article/return-amazon-fund-and-lulas-race-cut-deforestation', date: '2023' },
    { t: 'Brazil has lost 33% of its natural areas, 1985–2023', org: 'Agência Brasil', url: 'https://agenciabrasil.ebc.com.br/en/geral/noticia/2024-08/brazil-has-lost-33-its-natural-areas-1985-2023', date: '2024-08' },
    { t: 'Yanomami health crisis in Brazil can only be solved by expelling miners, official says (Reuters)', org: 'The Star (Reuters)', url: 'https://thestar.com.my/news/world/2023/02/08/yanomami-health-crisis-in-brazil-can-only-be-solved-by-expelling-miners-official-says', date: '2023-02' },
    { t: 'Brazil rooting out last of gold miners on Yanomami lands', org: 'Yale Environment 360', url: 'https://e360.yale.edu/digest/brazil-yanomami-miners-removed', date: '2023' },
    { t: 'Brazil’s Amazon is now a carbon source, unprecedented study reveals', org: 'Mongabay', url: 'https://news.mongabay.com/2021/07/brazils-amazon-is-now-a-carbon-source-unprecedented-study-reveals/amp/', date: '2021-07' },
    { t: 'Fires rage along Brazil’s deforestation frontier', org: 'NASA Earth Observatory', url: 'https://science.nasa.gov/earth/earth-observatory/fires-rage-along-brazils-deforestation-frontier-153175', date: '2024' },
    { t: 'As record acreage burns in Brazil’s Amazon, criminals are exploiting rainforest to clear land', org: 'PBS NewsHour (AP)', url: 'https://www.pbs.org/newshour/world/as-record-acreage-burns-in-brazils-amazon-criminals-are-exploiting-rainforest-to-clear-land', date: '2024' },
    { t: 'Challenges of meeting Brazil’s NDC in the Amazon biome', org: 'CEBRI', url: 'https://cebri.org/revista/en/artigo/63/desafios-do-cumprimento-da-ndc-brasileira-no-bioma-amazonia', date: '2022' },
    { t: 'Revised Brazilian forest code puts Amazon forests at risk, critics warn', org: 'Yale Environment 360', url: 'https://e360.yale.edu/digest/revised_brazilian_forest_code_puts_amazon_forests_at_risk_critics_warn', date: '2012' },
    { t: 'Brazil’s Amazon rainforest fires in August reach 14-year high (Reuters)', org: 'The Star (Reuters)', url: 'https://thestar.com.my/news/world/2024/09/01/brazil039s-amazon-rainforest-fires-in-august-reach-14-year-high', date: '2024-09' },
    { t: 'Amazon on fire: 2024 sees highest number of fires in 20 years', org: 'Rainforest Foundation US', url: 'https://rainforestfoundation.org/amazon-on-fire-2024-sees-highest-number-of-fires-in-20-years/', date: '2024' }
  ],
  checked: ''
};

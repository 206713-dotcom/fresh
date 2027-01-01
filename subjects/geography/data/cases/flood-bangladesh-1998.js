// Case study: the 1998 Brahmaputra (Jamuna) floods, Bangladesh (1.3.8, a river flood)
GEO.cases['flood-bangladesh-1998'] = {
  facts: [
    { k: 'River', v: 'The Brahmaputra, called the Jamuna in Bangladesh; the Ganges and the Meghna flooded at the same time', s: [6, 2] },
    { k: 'When', v: 'July to September 1998, for more than two months', s: [3, 0] },
    { k: 'Area flooded', v: 'More than two-thirds of Bangladesh, about 100,000 km² (the IMF said three-quarters at the worst point)', s: [0, 1, 9] },
    { k: 'Peak flow', v: 'About 105,000 m³/s at Bahadurabad in September 1998, the highest daily flow recorded there from 1972 to 2012', s: [5] },
    { k: 'Deaths', v: '918 in the official count of 4 October 1998', s: [1] },
    { k: 'People affected', v: 'About 31 million (October 1998)', s: [1] },
    { k: 'Rice lost', v: 'About 2.04 million tonnes, 10.45% of the target for 1998/99', s: [0] },
    { k: 'Roads and embankments', v: '15,927 km of roads and 4,528 km of embankments damaged', s: [1] }
  ],
  parts: [
    { h: 'The causes and impacts of a flood for a named river', items: [
      { t: '<b>Cause: heavy monsoon rain over a huge basin.</b> The Brahmaputra drains about 583,000 km², and only about 47,000 km² of that (8%) is in Bangladesh. A study of its floods found that rain spread widely over the whole basin was the main driver in 1998, so most of the water came from upstream, where Bangladesh has no control.', s: [6, 4] },
      { t: '<b>Cause: three rivers peaked together.</b> In 1998 the peaks of the Brahmaputra, Ganges and Meghna came at the same time, so their water met in the middle of the country and could not drain quickly.', s: [2] },
      { t: '<b>Cause: the sea held the water back.</b> High water in the Bay of Bengal, from spring tides or a long monsoon, slows the rivers draining into it. This made the 1998 flood last longer.', s: [3] },
      { t: '<b>Cause: people live on the floodplain.</b> A study of the Jamuna found that the better protected an area was, the faster its population density had grown, with more property in the way of the water. This does not make the river higher, but it makes a flood do more harm.', s: [12] },
      { t: '<b>Social impacts.</b> The official count on 4 October was 918 deaths and about 31 million people affected, with 980,571 homesteads affected.', s: [1] },
      { t: '<b>Health impacts.</b> In Dhaka, cholera cases were almost six times higher than expected and other diarrhoea cases about twice as high. Poorer families and those with poor sanitation were most at risk.', s: [8, 7] },
      { t: '<b>Economic impacts.</b> About 2.04 million tonnes of rice were lost. 15,927 km of roads were damaged and 26,564 cattle were killed. The IMF’s first estimate was that lost taxes, relief and repairs would cost the government budget 1.6% of GDP in 1998/99.', s: [0, 1, 9] },
      { t: '<b>A famine was avoided.</b> Traders could import rice from India, which kept prices steady, and the government and NGOs gave food. But many poor families got through by borrowing money.', s: [0] }
    ] },
    { h: 'The strategies and techniques used to manage the flooding of the river; including sustainable', items: [
      { t: '<b>Hard engineering: the Brahmaputra Right Embankment.</b> This earth bank, about 220 km long, was built in the 1960s to protect the farmland of the north-west. The river keeps eroding its bank, so the embankment has been breached in many places. In September 2024 a 70 m section in Sirajganj collapsed.', s: [10, 11] },
      { t: '<b>The problem with embankments.</b> A study of the 2017 flood found that death rates were lower in areas with less protection. Embankments can make people feel safe, so more of them live behind the bank and fewer are prepared when it fails.', s: [12] },
      { t: '<b>River bank protection.</b> Erosion displaces about 100,000 people a year in Bangladesh. With money from the Asian Development Bank and the Netherlands, banks along the Jamuna and Padma are being strengthened. The river shifts, so the work has to be checked and extended again and again.', s: [20] },
      { t: '<b>Flood forecasting and warning.</b> In the 1990s forecasts looked about two days ahead. After 1998 they were extended, and the national centre now gives a forecast for five days and a less certain one for ten. This gives people time to move animals, food and family, but it does not stop the water.', s: [13, 14] },
      { t: '<b>Cash before the flood.</b> In July 2024 the World Food Programme used the forecast to send money to families along the Jamuna before the peak. An evaluation found that this helped them clearly more than the same amount sent one or two months later.', s: [15] },
      { t: '<b>Flood shelters.</b> In 2022 the World Bank approved US$500 million for more than 500 shelters in 14 districts, used as primary schools in normal times, to help over 1.25 million people. In November 2024 the Bank said the project was on track but needed to go faster.', s: [16, 17] },
      { t: '<b>Sustainable: raised homes on the chars.</b> Chars are the low sand islands in the river. From 2004 to 2014 a programme raised over 153,000 households on earth plinths (platforms), about 60 cm above the highest known flood. It is sustainable because it uses local earth, costs little to run and lets people live with the river. In the July 2012 flood about 65% of plinths stayed intact, but whole chars can be eroded, so many families later had to move.', s: [18, 19] }
    ] }
  ],
  recall: [
    { q: 'How much of Bangladesh was flooded in 1998?', a: 'More than two-thirds, about 100,000 km².', s: [0, 1] },
    { q: 'How many people were affected?', a: 'About 31 million.', s: [1] },
    { q: 'How many people died, by the official count in October 1998?', a: '918.', s: [1] },
    { q: 'What happened to the peaks of the three big rivers?', a: 'The Brahmaputra, Ganges and Meghna peaked at the same time.', s: [2] },
    { q: 'How much of the Brahmaputra’s drainage basin is inside Bangladesh?', a: 'About 8% (47,000 of 583,000 km²).', s: [6] },
    { q: 'How much rice was lost?', a: 'About 2.04 million tonnes.', s: [0] },
    { q: 'How long is the Brahmaputra Right Embankment, and when was it built?', a: 'About 220 km, in the 1960s.', s: [10] },
    { q: 'How high are homes on the chars raised?', a: 'About 60 cm above the highest known flood level.', s: [19] }
  ],
  exam: {
    q: 'For a named example of a river flood, describe its causes and impacts and evaluate the strategies used to manage the flooding. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer. Causes and impacts are developed with accurate detail (figures, places), and strategies are evaluated: what worked, what did not, and for whom. A sustainable strategy is identified and explained.'],
      ['Level 2 (3–5 marks)', 'Developed points on causes, impacts and strategies, with some place detail, but evaluation is limited or one part is thin.'],
      ['Level 1 (1–2 marks)', 'Simple statements about causes, impacts or strategies that could apply to any flood; no named place or detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'In 1998 the Brahmaputra, called the Jamuna in Bangladesh, flooded for more than two months. Very heavy monsoon rain fell across its huge drainage basin, about 92% of which is outside Bangladesh, and the river reached its highest recorded daily flow, about 105,000 m³/s, in September. Its peak came at the same time as the peaks of the Ganges and the Meghna, and high water in the Bay of Bengal slowed the water draining to the sea. More than two-thirds of the country was covered by water. An official count in October listed 918 deaths and about 31 million people affected. About 2 million tonnes of rice were lost, nearly 16,000 km of roads were damaged, and cholera cases in Dhaka were almost six times higher than expected. Management has had mixed results. The Brahmaputra Right Embankment, about 220 km long, was built in the 1960s to protect farmland, but the river erodes its bank and it has breached many times. A study of the 2017 flood even found lower death rates where there was less protection, because embankments encourage more people to live behind them and feel safe. Warnings have improved more: after 1998 the forecast was extended from about two days to five, with a ten-day outlook, so families can move in time. In 2024 cash was sent to families before the flood peak, and it helped them more than the same amount sent afterwards. The most sustainable strategy is raising homes on earth plinths about 60 cm above the highest known flood, because people can live with the river. Over 153,000 households were raised between 2004 and 2014, but only about 65% of the plinths stayed intact in the 2012 flood and erosion can wash away whole islands. Overall, no wall can hold back such a large, shifting river everywhere, so warning people and adapting homes are better long-term answers than embankments alone.'
  },
  sources: [
    { t: 'The 1998 Floods in Bangladesh: Disaster Impacts, Household Coping Strategies, and Response (del Ninno and others, Research Report 122)', org: 'International Food Policy Research Institute', url: 'https://ageconsearch.umn.edu/record/16542/files/rr010122.pdf', date: '2001' },
    { t: 'Losses and Damages Caused by Flood as of October 4, 1998', org: 'Government damage summary, copy at the University of Michigan', url: 'https://public.websites.umich.edu/~csfound/545/1998/lgarvin/FloodInfo/damage.html', date: '1998-10' },
    { t: 'An Assessment of Flood Forecasting in Bangladesh: The Experience of the 1998 Flood', org: 'Natural Hazards (Springer)', url: 'https://link.springer.com/article/10.1023/A%3A1008151023157', date: '2000' },
    { t: 'Book chapter on floods in Bangladesh (ISBN 978-3-319-71093-8, chapter 8)', org: 'Springer', url: 'https://link.springer.com/10.1007/978-3-319-71093-8_8', date: '2018' },
    { t: 'Hydrometeorology of Brahmaputra floods in Bangladesh (preprint hess-2019-286)', org: 'Hydrology and Earth System Sciences', url: 'https://hess.copernicus.org/preprints/hess-2019-286/hess-2019-286.pdf', date: '2019' },
    { t: 'Hydrology of the Brahmaputra', org: 'Joint Rivers Commission, Bangladesh', url: 'https://jrcb.portal.gov.bd/site/page/93d6ed97-3955-4073-bd8e-909b0fa05eb9' },
    { t: 'Brahmaputra-Jamuna River System', org: 'Banglapedia (Asiatic Society of Bangladesh)', url: 'https://en.banglapedia.org/index.php/Brahmaputra-Jamuna_River_System' },
    { t: '1998 – Bangladesh: disease outbreak news, 30 September 1998', org: 'World Health Organization', url: 'https://www.who.int/emergencies/disease-outbreak-news/item/1998_09_30-en', date: '1998-09' },
    { t: 'Factors determining vulnerability to diarrhoea during and after severe floods in Bangladesh (Hashizume and others)', org: 'London School of Hygiene & Tropical Medicine', url: 'https://researchonline.lshtm.ac.uk/6598', date: '2008' },
    { t: 'IMF press release 98/52: emergency assistance for Bangladesh after the floods', org: 'International Monetary Fund', url: 'https://www.imf.org/en/News/Articles/2015/09/14/01/49/pr9852', date: '1998' },
    { t: 'River Management Improvement Program, Phase I (P149734): project document', org: 'World Bank, hosted by the Early Warning System', url: 'https://ewsdata.rightsindevelopment.org/files/documents/34/WB-P149734_C7NvdRz.pdf', date: '2015' },
    { t: 'Erosion hits Jamuna embankment in Sirajganj', org: 'Dhaka Tribune', url: 'https://www.dhakatribune.com/bangladesh/358612/erosion-hits-jamuna-embankment-in-sirajganj', date: '2024-09' },
    { t: 'The interplay between structural flood protection, population density, and flood mortality along the Jamuna River, Bangladesh', org: 'Regional Environmental Change (Springer)', url: 'https://link.springer.com/article/10.1007/s10113-020-01600-1', date: '2020' },
    { t: 'Flood Forecasting and Warning in Bangladesh', org: 'World Meteorological Organization', url: 'https://wmo.int/node/25420' },
    { t: 'Reinforcing Community Resilience through Lead Flood Forecasting in Bangladesh', org: 'Integrated Research on Disaster Risk', url: 'https://irdrinternational.org/news/201' },
    { t: 'Bangladesh: anticipatory action impact evaluation', org: 'World Food Programme', url: 'https://www.wfp.org/publications/bangladesh-anticipatory-action-impact-evaluation', date: '2025' },
    { t: '$500 Million World Bank Financing to Help Bangladesh Improve Disaster Preparedness for Floods', org: 'World Bank', url: 'https://www.worldbank.org/en/news/press-release/2022/07/15/-500-million-world-bank-financing-to-help-bangladesh-improve-disaster-preparedness-for-floods', date: '2022-07' },
    { t: 'RIVER project (P173312): implementation support mission', org: 'World Bank', url: 'https://documents1.worldbank.org/curated/en/099122224015512481/text/P173312-afc79aa0-9c68-4cca-a011-bb87a80490ed.txt', date: '2024-12' },
    { t: 'A study to assess the performance of CLP raised plinths, low-cost latrines and access to clean water during the July 2012 flood', org: 'Chars Livelihoods Programme (UK Government research outputs)', url: 'https://assets.publishing.service.gov.uk/media/57a08a7840f0b649740005f0/post-flood-assessment-july-2012.pdf', date: '2012' },
    { t: 'Plinth Performance Review (brief)', org: 'Chars Livelihoods Programme (UK Government research outputs)', url: 'https://assets.publishing.service.gov.uk/media/57a08995ed915d622c0002bb/Brief-Plinth-Performance-Feb-1st-2015.pdf', date: '2015-02' },
    { t: 'Helping Poor People by Managing Flood and Erosion', org: 'Asian Development Bank', url: 'https://www.adb.org/multimedia/partnership-report2023/story-archives/helping-the-poor-by-managing-flood-and-erosion/', date: '2023' }
  ],
  checked: 'Checked 2027-01-01: main figures looked up a second time, from search extracts of the sources. Area given as more than two-thirds (IFPRI, and 100,000 km² in the October 1998 summary); deaths given as the official count of 4 October 1998, not the 360 and 730 of earlier reports; snowmelt, deforestation and a US$ total for damage left out because no source found supports them; forecast, cash and shelter claims kept to what WMO, WFP and the World Bank say.'
};

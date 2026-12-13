// Case study: pollution of the River Ganga (Ganges), India, and the Namami Gange programme (1.3.9, a polluted river).
GEO.cases['pollution-ganges'] = {
  facts: [
    { k: 'River and country', v: 'The Ganga (Ganges), northern India, an MIC; the World Bank calls its basin the world’s most populous river basin', s: [0] },
    { k: 'Basin area', v: 'About 860,000 km² in India (World Bank, 2015)', s: [0] },
    { k: 'Economy', v: 'Over 40% of India’s GDP is generated in the basin (World Bank, 2020)', s: [1] },
    { k: 'Sewage', v: 'About 2,955 million litres a day (MLD) from the 97 towns on the main river (2022)', s: [2] },
    { k: 'Bathing standard', v: 'Faecal coliform bacteria no more than 2,500 MPN per 100 ml', s: [3] },
    { k: 'Main strategy', v: 'Namami Gange, launched June 2014 with ₹20,000 crore to March 2021', s: [4, 5] },
    { k: 'Phase II', v: '₹22,500 crore approved in 2023, to March 2026', s: [5, 6] },
    { k: 'Progress', v: '355 of 524 sanctioned projects (68%) complete by February 2026', s: [4] }
  ],
  parts: [
    { h: 'The causes and impacts of pollution in a named river', items: [
      { t: '<b>Cause: untreated sewage.</b> The 97 towns on the main Ganga produce about 2,955 MLD of sewage (2022), with West Bengal (about 1,414 MLD) and Uttar Pradesh (about 962 MLD) producing the most. Much of it has reached the river through open drains.', s: [2, 8] },
      { t: '<b>Cause: cities that cannot treat their sewage.</b> Kanpur was estimated in 2017 to produce about 450 MLD of sewage but able to treat only about 160–170 MLD, so the rest flowed into the river.', s: [7] },
      { t: '<b>Cause: industry.</b> Kanpur’s tanneries, at Jajmau, use chromium to tan leather. The National Mission for Clean Ganga told the National Green Tribunal that about 350 tanneries operate in the Jajmau cluster.', s: [7, 9] },
      { t: '<b>Cause: crowds of bathers.</b> During the Maha Kumbh at Prayagraj in 2025, the Central Pollution Control Board (CPCB) linked a rise in faecal bacteria to the huge numbers bathing on festival days.', s: [10] },
      { t: '<b>Impact: unsafe for bathing (social).</b> A 2013 CPCB study found faecal coliform bacteria, which come from human and animal excreta, along the whole length of the river. Millions of people bathe in it for religious reasons, so they are exposed to water that can fail the bathing standard.', s: [8, 3] },
      { t: '<b>Impact: low oxygen (environmental).</b> Organic waste raises the biochemical oxygen demand (BOD). In 2026 the government said BOD still did not meet the bathing standard in parts of the river.', s: [4, 8] },
      { t: '<b>Impact: economic.</b> Over 40% of India’s GDP is generated in the basin, so polluted water affects farming, industry and the tourism and pilgrimage economy, and the cost of cleaning it has run into tens of thousands of crore rupees.', s: [1, 5] }
    ] },
    { h: 'The strategies and techniques used to manage pollution levels in the river; including sustainable', items: [
      { t: '<b>An earlier failure: the Ganga Action Plan (1985).</b> Sewage treatment plants were built, but many did not work properly because of poor planning, frequent power cuts and plants too small for the sewage. Namami Gange was meant to avoid these mistakes.', s: [11] },
      { t: '<b>Namami Gange (2014).</b> A national programme run by the National Mission for Clean Ganga, approved in June 2014 with ₹20,000 crore. Phase II added ₹22,500 crore to March 2026. It builds sewers and sewage treatment plants (STPs), treats industrial waste and cleans the river front.', s: [5, 6] },
      { t: '<b>Paying for plants that keep working (hybrid annuity model).</b> Approved in January 2016: a private company builds the STP and the government pays about 40% of the cost during building, then the rest over years only if the plant keeps working. This answers the Ganga Action Plan’s problem of plants left idle.', s: [12] },
      { t: '<b>Controlling industry.</b> Grossly polluting industries are inspected every year by independent institutes, and online monitors report their effluent. A news report of government figures said their BOD load fell from about 26 to 10.75 tonnes a day between 2017 and 2024. At Jajmau a shared chrome recovery unit (700 kilolitres a day) recovers chromium from tannery waste.', s: [13, 14, 9] },
      { t: '<b>Sustainable: Arth Ganga and Ganga Praharis.</b> Arth Ganga (2023) links the river to local livelihoods, such as markets on the ghats, and trained local volunteers called Ganga Praharis watch over the river and raise awareness. This is sustainable because local people gain from a cleaner river and so have a reason to keep protecting it after the building work ends.', s: [15] },
      { t: '<b>Evaluation: some success.</b> At Assi Ghat in Varanasi, median faecal coliform fell from 2,500 MPN/100 ml in 2014 to 790 in 2025, and near Haridwar it was 135–140. By 2026 the river met the faecal coliform bathing standard along its whole length in Uttarakhand and Jharkhand.', s: [4] },
      { t: '<b>Evaluation: problems remain.</b> In 2025 the national auditor (CAG) found 21 STPs in seven Uttarakhand towns that were not connected to households, and nearly a third of plants there let untreated sewage into the river. Only 68% of sanctioned projects were complete by February 2026.', s: [16, 4] },
      { t: '<b>Evaluation: who benefits?</b> Upstream pilgrims at Haridwar now bathe in cleaner water, but people in big downstream cities such as Kanpur and Prayagraj still face high bacteria at times. In 2025 the CPCB first reported unsafe levels at the Maha Kumbh, then said the river was fit for bathing, so data are also disputed.', s: [4, 10, 17] }
    ] }
  ],
  recall: [
    { q: 'How much sewage do the 97 towns on the main Ganga produce?', a: 'About 2,955 million litres a day (2022).', s: [2] },
    { q: 'When was Namami Gange launched, and with what budget?', a: 'June 2014, ₹20,000 crore (to March 2021).', s: [5] },
    { q: 'What budget did Phase II of Namami Gange get?', a: '₹22,500 crore, to March 2026.', s: [6] },
    { q: 'What is the faecal coliform limit for bathing water in India?', a: '2,500 MPN per 100 ml.', s: [3] },
    { q: 'What was median faecal coliform at Assi Ghat, Varanasi, in 2014 and in 2025?', a: '2,500 in 2014; 790 in 2025 (MPN/100 ml).', s: [4] },
    { q: 'Which industry pollutes the Ganga at Kanpur, and with which metal?', a: 'Tanneries at Jajmau; chromium.', s: [7, 9] },
    { q: 'What model pays STP builders over time only if plants keep working?', a: 'The hybrid annuity model (approved January 2016).', s: [12] },
    { q: 'What are Ganga Praharis?', a: 'Trained local volunteers who watch over the river and raise awareness.', s: [15] }
  ],
  exam: {
    q: 'For a named example of a polluted river, describe the causes of the pollution and evaluate the strategies used to manage it. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer: causes are developed with figures and named places, and strategies are evaluated (what worked, what did not, and for whom), including a sustainable strategy.'],
      ['Level 2 (4–5 marks)', 'Developed points on causes and strategies with some detail of the named river, but evaluation is limited or one-sided.'],
      ['Level 1 (1–3 marks)', 'Simple statements about causes or strategies that could apply to any river; no real evaluation.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'The River Ganga in India, an MIC, flows through a basin the World Bank calls the most populous in the world. Its main cause of pollution is sewage: the 97 towns on the main river produce about 2,955 million litres a day, and for years much of it entered the river untreated. Kanpur, for example, could treat only about 160–170 of its 450 MLD in 2017. Industry adds to this, especially about 350 leather tanneries at Jajmau, Kanpur, which use chromium. Huge crowds bathing at festivals such as the 2025 Maha Kumbh also raise faecal bacteria.<br><br>The earlier Ganga Action Plan (1985) failed because treatment plants suffered power cuts and were too small. Namami Gange, launched in 2014 with ₹20,000 crore and a further ₹22,500 crore to 2026, builds sewers and treatment plants. Its hybrid annuity model pays builders over many years only if plants keep working, which tackles the old problem of idle plants. Industries are inspected yearly and monitored online. A sustainable part is Arth Ganga and the Ganga Praharis, local volunteers who gain livelihoods and protect the river.<br><br>There has been some success: at Assi Ghat in Varanasi faecal coliform fell from 2,500 to 790 MPN/100 ml between 2014 and 2025. However, only 68% of projects were complete by 2026, and auditors found plants in Uttarakhand not connected to homes. Upstream pilgrims benefit most, while big cities downstream still have polluted water at times, so the strategy has only partly worked.'
  },
  sources: [
    { t: 'India: The National Ganga River Basin Project', org: 'World Bank', url: 'https://www.worldbank.org/en/news/feature/2015/03/23/india-the-national-ganga-river-basin-project', date: '2015-03' },
    { t: 'Enhancing support for rejuvenating the Ganga', org: 'World Bank', url: 'https://www.worldbank.org/en/news/video/2020/06/25/enhancing-support-for-rejuvenating-the-ganga', date: '2020-06' },
    { t: 'Sewage generated in towns along the main stem of the Ganga', org: 'Press Information Bureau, Ministry of Jal Shakti', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1842728', date: '2022-07' },
    { t: 'Rajya Sabha answer on bathing water quality criteria', org: 'Rajya Sabha, Parliament of India', url: 'https://rsdebate.nic.in/bitstream/123456789/737939/1/PQ_259_27032023_U2964_p251_p269.pdf', date: '2023-03' },
    { t: 'Water quality of the Ganga and progress of Namami Gange', org: 'Press Information Bureau, Ministry of Jal Shakti', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2244007', date: '2026-02' },
    { t: 'Namami Gange Programme', org: 'Drishti IAS (summary of government releases)', url: 'https://www.drishtiias.com/daily-updates/daily-news-analysis/namami-gange-programme-2', date: '2025-03' },
    { t: 'Budgetary outlay for Namami Gange Mission-II Rs 22,500 cr till 2026', org: 'Lokmat Times', url: 'https://www.lokmattimes.com/politics/budgetary-outlay-for-namami-gange-mission-ii-rs-22500-cr-till-2026', date: '2023-02' },
    { t: 'Ganga: an unholy mess at Kanpur', org: 'Dialogue Earth', url: 'https://dialogue.earth/en/pollution/ganga-an-unholy-mess-at-kanpur/', date: '2017-01' },
    { t: 'Can we save Ganga?', org: 'Down To Earth', url: 'https://www.downtoearth.org.in/water/can-we-save-ganga--45282', date: '' },
    { t: 'Affidavit by NMCG in O.A. No. 985 of 2019: water pollution by tanneries at Jajmau, Kanpur', org: 'National Green Tribunal', url: 'https://www.greentribunal.gov.in/sites/default/files/news_updates/AFFIDAVIT%20BY%20NMCG%20IN%20O.A.%20NO.%20985%20of%202019%20WATER%20POLLUTION%20BY%20TANNERIES%20AT%20JAJMAU,%20KANPUR,%20UP.pdf', date: '' },
    { t: 'High faecal coliform levels in Prayagraj during Maha Kumbh: CPCB report to NGT', org: 'Deccan Herald', url: 'https://www.deccanherald.com/india/uttar-pradesh/high-faecal-coliform-levels-in-prayagraj-during-maha-kumbh-cpcb-report-to-ngt-3409562', date: '2025-02' },
    { t: 'Ganga Action Plan: how poorly planned sewage treatment plants led to overall plan failure', org: 'Swarajya', url: 'https://swarajyamag.com/amp/story/politics/ganga-action-plan-how-poorly-planned-sewage-treatment-plants-led-to-overall-plan-failure', date: '' },
    { t: 'India: Clean Ganga public-private partnership brief', org: 'International Finance Corporation (World Bank Group)', url: 'https://ifc.org/content/dam/ifc/doc/2010/2018-india-clean-ganga-ppp-brief.pdf', date: '2018' },
    { t: 'Lok Sabha answer on grossly polluting industries in the Ganga basin', org: 'Lok Sabha, Parliament of India', url: 'https://eparlib.sansad.in/bitstream/123456789/2986205/1/AS293_bIsLhM.pdf', date: '' },
    { t: 'Namami Gange: industrial pollution flowing into Ganga down nearly 60 per cent since 2017', org: 'inkl (news report)', url: 'https://www.inkl.com/news/namami-gange-industrial-pollution-flowing-into-ganga-down-nearly-60-per-cent-since-2017', date: '' },
    { t: 'Arth Ganga under Namami Gange', org: 'Press Information Bureau, Ministry of Jal Shakti', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1910080', date: '2023-03' },
    { t: 'Nearly a third of STPs discharge untreated sewage into Ganga in Uttarakhand despite Rs 1,000 crore spend: CAG report', org: 'Down To Earth', url: 'https://www.downtoearth.org.in/water/nearly-a-third-of-stps-discharge-untreated-sewage-into-ganga-in-uttarakhand-despite-rs-1000-crore-spend-cag-report', date: '2025' },
    { t: 'CPCB takes U-turn on Maha Kumbh water quality', org: 'The Tribune', url: 'https://www.tribuneindia.com/news/india/cpcb-takes-u-turn-on-maha-kumbh-water-quality', date: '2025-03' }
  ],
  checked: ''
};

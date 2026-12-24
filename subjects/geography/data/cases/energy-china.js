// Case study: China's energy (10.6.4), 2000 to today: coal giant and renewables leader.
GEO.cases['energy-china'] = {
  facts: [
    { k: 'Coal in electricity', v: '58% of electricity (5,864 TWh) in 2024, against a world average of 34% (Ember)', s: [0] },
    { k: 'Wind and solar', v: 'A record 18% of electricity (1,826 TWh) in 2024', s: [0, 1] },
    { k: 'Hydropower', v: 'About 13.5% of electricity (1,356 TWh) in 2024, the largest clean source', s: [0] },
    { k: 'Coal in total energy', v: 'About 62% of all primary energy used in 2023 (US EIA)', s: [2] },
    { k: 'Solar capacity', v: 'About 887 GW at the end of 2024, after a record 277 GW added that year', s: [5] },
    { k: 'Wind capacity', v: 'About 521 GW at the end of 2024 (80 GW added in 2024)', s: [5] },
    { k: 'New coal plants', v: 'Construction began on 94.5 GW of coal power in 2024, the most in 10 years', s: [7] },
    { k: 'Three Gorges Dam', v: 'On the Yangtze; about 1.3 million people were moved to build it', s: [3] },
    { k: 'Climate targets', v: 'CO<sub>2</sub> to peak before 2030 and carbon neutrality before 2060; emissions 7–10% below the peak by 2035', s: [8] }
  ],
  parts: [
    { h: 'The energy mix', items: [
      { t: 'China, an MIC, is the world’s largest energy user, and coal is still its main fuel: the US EIA says coal gave about 62% of all the energy China consumed in 2023.', s: [2] },
      { t: 'In electricity, coal gave 58% (5,864 TWh) in 2024, well above the world average of 34% (Ember).', s: [0] },
      { t: 'Wind and solar together gave a record 18% of electricity (1,826 TWh) in 2024; wind and solar output rose by 25% in 2024 alone.', s: [0, 1] },
      { t: 'Hydropower gave about 13.5% of electricity (1,356 TWh) in 2024, the largest clean source, led by huge dams on the Yangtze such as the Three Gorges Dam. The rest came from other sources such as nuclear, gas and bioenergy.', s: [0, 3] },
      { t: 'The mix is changing fast: solar capacity reached about 887 GW by the end of 2024 and wind about 521 GW. In 2025 China added about 315 GW of solar (National Energy Administration data; Mercom reported 311 GW) and about 119 GW of wind.', s: [5, 12, 17] }
    ] },
    { h: 'The impacts of the different types of energy being used', items: [
      { t: '<b>Coal and air pollution:</b> burning coal fills cities with smog. A study estimated that premature deaths linked to long-term PM2.5 exposure were about 1.2 million in 2013, falling to about 1.0 million in 2017 as pollution was cut.', s: [4] },
      { t: '<b>Coal and climate:</b> because so much electricity comes from coal, China is the world’s largest emitter of CO<sub>2</sub>, and in 2024 it still began building 94.5 GW of new coal plants, the most in ten years.', s: [7, 9] },
      { t: '<b>Hydropower:</b> the Three Gorges Dam gives clean electricity, but about 1.3 million people were moved to build it. In 2012 officials reported a 70% rise in landslides and other geological hazards since the reservoir reached its full level, and said another 100,000 people might have to be moved within three to five years.', s: [3] },
      { t: '<b>Wind and solar:</b> they cut pollution and the need for imported fuel, but many are built in the thinly populated north-west, far from the cities that need the power.', s: [5, 10] },
      { t: '<b>Wasted power (curtailment):</b> when the grid cannot take it, wind and solar power is thrown away. In 2016 about 17% of wind power was curtailed nationally (National Energy Administration figure; some sources give 19–20%), and about 43% in Gansu. The problem returned as building sped up: in the first half of 2025 the curtailment rates for solar and wind were 5.7% and 6.6%, roughly double a year earlier (reports differ on which rate was solar and which was wind).', s: [11, 13, 14, 15, 16] }
    ] },
    { h: 'The strategies and techniques used to manage energy supplies; including sustainable', items: [
      { t: '<b>Massive renewable building:</b> in 2020 Xi Jinping set a target of 1,200 GW of wind and solar by 2030. Official data published in August 2024 showed China had passed it, about six years early. This is sustainable because wind and sun do not run out and give almost no CO<sub>2</sub>.', s: [5, 6] },
      { t: '<b>Climate targets:</b> CO<sub>2</sub> emissions are to peak before 2030 and China is to be carbon neutral before 2060. Its 2035 pledge is to cut net emissions 7–10% below the peak and raise non-fossil fuels to over 30% of energy use. Evaluation: the Climate Action Tracker calls this conservative and says it is not in line with 1.5°C.', s: [8, 9] },
      { t: '<b>Air Pollution Action Plan (2013):</b> it cut coal burning in the most polluted regions. By 2017 a study estimated that deaths linked to PM2.5 had fallen from about 1.2 million (2013) to about 1.0 million a year, a clear success for people’s health, though the authors said further cuts in emissions are still needed.', s: [4] },
      { t: '<b>Large hydropower:</b> dams such as the Three Gorges give steady low-carbon power, but they move people and damage river environments, so they are less sustainable than they first seem.', s: [3] },
      { t: '<b>Ultra-high voltage (UHV) lines:</b> State Grid has built very long power lines to carry electricity from the west and north to cities in the east and south. This lets more renewable power be used, but not enough lines have been built to keep up with new wind and solar.', s: [10, 11] },
      { t: '<b>Keeping coal for energy security:</b> new coal plants are still approved to guard against blackouts. This keeps the lights on, but analysts say it undercuts the clean energy push and risks locking in emissions.', s: [7] }
    ] }
  ],
  recall: [
    { q: 'What share of China’s electricity came from coal in 2024?', a: '58% (Ember).', s: [0] },
    { q: 'What share of China’s electricity came from wind and solar in 2024?', a: '18%, a record.', s: [0] },
    { q: 'How much solar capacity did China add in 2024?', a: 'About 277 GW (to about 887 GW).', s: [5] },
    { q: 'How much new coal-power capacity began construction in China in 2024?', a: '94.5 GW, the most in 10 years.', s: [7] },
    { q: 'About how many people were moved to build the Three Gorges Dam?', a: 'About 1.3 million.', s: [3] },
    { q: 'By when does China aim to be carbon neutral?', a: 'Before 2060 (CO<sub>2</sub> to peak before 2030).', s: [8] },
    { q: 'How did deaths linked to PM2.5 change in China between 2013 and 2017?', a: 'They fell from about 1.2 million to about 1.0 million a year.', s: [4] },
    { q: 'What wind and solar target did China reach about six years early, in 2024?', a: '1,200 GW (set for 2030).', s: [5, 6] }
  ],
  exam: {
    q: 'For a named country you have studied, describe the impacts of the different types of energy it uses and evaluate the strategies used to manage its energy supplies. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive description of the impacts of several energy types, with place-specific detail (named schemes, dates, figures), and a clear evaluation of the strategies, including how sustainable they are.'],
      ['Level 2 (3–5 marks)', 'Developed points on impacts and strategies, with some reference to the named country. Evaluation is limited or one-sided.'],
      ['Level 1 (1–2 marks)', 'Simple statements such as “coal causes air pollution” or “they built solar panels”. Little or no place-specific detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'China, an MIC, still depends on coal, which gave 58% of its electricity in 2024, compared with a world average of 34%. Burning coal causes smog and makes China the world’s largest CO<sub>2</sub> emitter. Hydropower gave about 13.5%: the Three Gorges Dam gives clean power, but about 1.3 million people were moved and landslides increased around the reservoir. Wind and solar gave a record 18%, but many farms are in the north-west far from cities, so power is wasted; in the first half of 2025 about 6% of wind and solar output was curtailed, roughly double a year earlier. To manage supplies, China has built renewables on a huge scale. It passed its target of 1,200 GW of wind and solar in 2024, six years early, adding 277 GW of solar that year. This is sustainable because it cuts emissions and fuel imports, and it is working well. The 2013 air pollution action plan cut coal use near cities, and deaths linked to PM2.5 fell from about 1.2 million in 2013 to about 1.0 million a year by 2017, which shows strong benefits for people. Ultra-high voltage lines carry western power to eastern cities, but too few have been built, so curtailment continues. However, China also began building 94.5 GW of new coal plants in 2024 for energy security. This keeps the lights on but locks in emissions, and analysts call its pledge to cut emissions 7–10% below the peak by 2035 conservative. Overall, China leads the world in clean energy, but coal still dominates, so its strategies are only partly sustainable.'
  },
  sources: [
    { t: 'Global Electricity Review 2025: major countries and regions', org: 'Ember', url: 'https://ember-energy.org/latest-insights/global-electricity-review-2025/major-countries-and-regions/', date: '2025-04' },
    { t: 'China Energy Transition Review 2025', org: 'Ember', url: 'https://ember-energy.org/latest-insights/china-energy-transition-review-2025/', date: '2025' },
    { t: 'Country analysis: China', org: 'US Energy Information Administration', url: 'https://www.eia.gov/international/analysis/country/CHN', date: '2025' },
    { t: 'Thousands being moved from China’s Three Gorges — again', org: 'Eco-Business (Reuters)', url: 'https://www.eco-business.com/news/thousands-being-moved-from-chinas-three-gorges-again/', date: '2012' },
    { t: 'Rapid improvement of PM2.5 pollution and associated health benefits in China during 2013–2017', org: 'Science China Earth Sciences (Springer)', url: 'https://link.springer.com/doi/10.1007/s11430-018-9348-2', date: '2019' },
    { t: 'China installed a record-breaking amount of solar and wind in 2024', org: 'Electrek (citing National Energy Administration data)', url: 'https://electrek.co/2025/01/21/china-solar-wind-2024/', date: '2025-01' },
    { t: 'China plans to tighten climate commitments in the run-up to COP29', org: 'S&P Global Commodity Insights', url: 'https://www.spglobal.com/energy/en/news-research/latest-news/energy-transition/082924-china-plans-to-tighten-climate-commitments-in-the-run-up-to-cop29', date: '2024-08' },
    { t: 'China’s construction of new coal-power plants ‘reached 10-year high’ in 2024', org: 'Carbon Brief', url: 'https://www.carbonbrief.org/chinas-construction-of-new-coal-power-plants-reached-10-year-high-in-2024/', date: '2025-02' },
    { t: 'China: 2035 NDC', org: 'Climate Action Tracker', url: 'https://climateactiontracker.org/countries/china/2035-ndc/', date: '2025' },
    { t: 'Q&A: What does China’s new Paris Agreement pledge mean for climate action?', org: 'Carbon Brief', url: 'https://www.carbonbrief.org/qa-what-does-chinas-new-paris-agreement-pledge-mean-for-climate-action/', date: '2025-09' },
    { t: 'From West to East: the charged challenge of delivering electricity', org: 'US-China Business Council', url: 'https://www.uschina.org/articles/from-west-to-east-the-charged-challenge-of-delivering-electricity/', date: '2025' },
    { t: 'China’s record renewables buildout is wasting power as grid lags', org: 'Bloomberg', url: 'https://www.bloomberg.com/news/articles/2025-08-05/china-s-record-renewables-buildout-is-wasting-power-as-grid-lags', date: '2025-08' },
    { t: 'China installed 1.2 TW of solar, 650 GW of wind capacity as of February 2026', org: 'Mercom India', url: 'https://www.mercomindia.com/china-installed-1-2-tw-of-solar-650-gw-of-wind-capacity-as-of-february-2026', date: '2026-03' },
    { t: 'Green power curtailment in China', org: 'Physics World', url: 'https://physicsworld.com/a/green-power-curtailment-in-china/', date: '2019' },
    { t: 'China struggles to transmit renewable electricity as curtailment doubles this year', org: 'oEnergetice.cz', url: 'https://oenergetice.cz/en/renewable-energy/china-struggles-to-transmit-renewable-electricity-as-curtailment-doubles-this-year', date: '2025' },
    { t: 'Fixing wind curtailment with electric power system reform in China', org: 'Brookings Institution', url: 'https://www.brookings.edu/articles/fixing-wind-curtailment-with-electric-power-system-reform-in-china', date: '2018-04' },
    { t: '2016 northwest wind and PV output and curtailment statistics', org: 'China Energy Portal (translation of National Energy Administration data)', url: 'https://chinaenergyportal.org/en/2016-northwest-wind-and-pv-output-and-curtailment-statistics/', date: '' },
    { t: 'China adds 315 GW of solar in 2025', org: 'pv magazine', url: 'https://www.pv-magazine.com/2026/01/28/china-adds-315-gw-of-solar-in-2025/', date: '2026-01' }
  ],
  checked: 'Checked 2026-12-13: 11 claims checked; 2016 wind curtailment corrected to about 17% (NEA; some sources 19–20%), Gansu 43% sourced; 2025 solar additions corrected to about 315 GW (NEA; Mercom 311 GW), wind 119 GW confirmed; PM2.5 study given its real title; removed the unconfirmed PM2.5 67.4 to 45.5 µg/m³ (−32%) figures, the 25% Beijing–Tianjin–Hebei target, Three Gorges 22.5 GW and the 9% wind and solar share in 2020; 2035 pledge and CAT verdict confirmed.'
};

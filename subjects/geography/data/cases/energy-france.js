// Case study: a country's energy (10.6.4), France, 1974 to today.
GEO.cases['energy-france'] = {
  facts: [
    { k: 'Nuclear electricity', v: '373 TWh in 2025, about 68% of the electricity generated (RTE)', s: [0, 3] },
    { k: 'Low-carbon electricity', v: '95.2% of electricity generated in mainland France in 2025 (521.1 TWh), a record', s: [0, 4] },
    { k: 'Renewable electricity', v: 'About 156 TWh in 2025: hydro 62.4 TWh, wind 49.6 TWh, solar 32.9 TWh', s: [1] },
    { k: 'Exports', v: 'Record net electricity exports of 92.3 TWh in 2025 (about 17% of production)', s: [2, 3] },
    { k: 'Primary energy', v: 'Nuclear was 73% of France’s primary energy production in 2024; renewables were 15.8% of primary energy consumption', s: [5] },
    { k: 'Energy independence', v: '61% in 2024; almost all fossil fuels used are imported', s: [5, 6] },
    { k: 'Messmer plan', v: 'Announced in March 1974 by Prime Minister Pierre Messmer after the 1973 oil crisis, to make most of France’s electricity nuclear', s: [7, 8] },
    { k: 'New reactors', v: 'Six EPR2 reactors at Penly, Gravelines and Bugey, estimated at €72.8 billion (2020 euros); first due at Penly in 2038', s: [11, 12] },
    { k: '2022 crisis', v: 'Nuclear output fell to about 279–282 TWh (sources differ) and France was a net importer of electricity for the first time since 1980', s: [8, 9] }
  ],
  parts: [
    {
      h: 'The energy mix',
      items: [
        { t: '<b>Electricity:</b> in 2025 nuclear power produced 373 TWh, about 68% of the electricity generated. Low-carbon sources (nuclear and renewables) made a record 95.2%.', s: [0, 3, 4] },
        { t: '<b>Renewables in electricity:</b> about 156 TWh in 2025, led by hydro (62.4 TWh), then wind (49.6 TWh) and solar (32.9 TWh).', s: [1] },
        { t: '<b>Fossil fuels in electricity:</b> output from fossil-fuel power stations fell to its lowest level in 75 years in 2025.', s: [3] },
        { t: '<b>All energy, not just electricity:</b> nuclear was 73% of France’s primary energy production in 2024, but renewables were only 15.8% of primary energy consumption, and almost all the fossil fuels France uses are imported.', s: [5, 6] },
        { t: '<b>How it came about:</b> the Messmer plan of 1974 answered the 1973 oil crisis, when France depended heavily on imported oil, with a large, state-led programme of standard reactor designs.', s: [7, 8] }
      ]
    },
    {
      h: 'The impacts of the different types of energy being used',
      items: [
        { t: '<b>Nuclear, positive:</b> it keeps France’s electricity low-carbon (95.2% in 2025) and a record net export of 92.3 TWh, which RTE valued at about €5.4 billion.', s: [0, 2, 3] },
        { t: '<b>Nuclear, risk of relying on one source:</b> in 2022 stress corrosion found in some reactors (discovered in autumn 2021) forced long shutdowns. Output fell to about 279–282 TWh and France became a net importer for the first time since 1980; the Banque de France said the crisis came at the worst possible time.', s: [8, 9, 10] },
        { t: '<b>Nuclear, waste:</b> high-level radioactive waste is planned to go to Cigéo, a deep geological store at Bure. Andra’s 2025 estimate put its cost at €26.1–37.5 billion (2012 prices), and the regulator gave its opinion on the application in November 2025.', s: [18, 19] },
        { t: '<b>Nuclear, cost and delay:</b> the Flamanville 3 EPR was connected to the grid on 21 December 2024, about 12 years late. The Cour des comptes put its full cost at €23.7 billion (2023 euros), against a first estimate of €3.3 billion.', s: [13, 14] },
        { t: '<b>Fossil fuels:</b> France imports almost all the fossil fuels it uses, so their prices and supply depend on other countries.', s: [6, 5] },
        { t: '<b>Renewables:</b> wind and solar reached a record 79 TWh in 2025. Hydro output varies with rainfall: it fell sharply in 2025 from the high level of 2024, returning to its historical average.', s: [1, 17] }
      ]
    },
    {
      h: 'The strategies and techniques used to manage energy supplies; including sustainable',
      items: [
        { t: '<b>New nuclear (EPR2):</b> in December 2026 EDF approved six EPR2 reactors at Penly, Gravelines and Bugey, estimated at €72.8 billion (2020 euros), with studies for eight more. Nuclear is low-carbon, but the first reactor is not due until 2038 and the Cour des comptes warned that risks could lead to the programme failing.', s: [11, 12, 13] },
        { t: '<b>Renewables targets (PPE3):</b> the energy plan adopted by decree on 12 February 2026 aims for 48 GW of solar by 2030 and 55–80 GW by 2035, 35–40 GW of onshore wind and 15 GW of offshore wind by 2035. This is sustainable because the energy is renewable and low-carbon, but the solar target is lower than in earlier drafts.', s: [15, 16, 17] },
        { t: '<b>Doubling wind and solar:</b> the plan would take wind and solar from 79 TWh in 2025 to about 141 TWh in 2030.', s: [17] },
        { t: '<b>Ending coal:</b> EDF decided to close its Cordemais coal power station for good by 2027, and a law allows the Saint-Avold coal plant to be converted to run on gas and biogas.', s: [20, 21, 22] },
        { t: '<b>Energy efficiency:</b> MaPrimeRénov’ grants pay for home insulation and heating upgrades. About 91,900 homes had a major renovation with it in 2024, up 28% on 2023, but the total number of homes helped fell as single-measure grants dropped.', s: [23, 24] },
        { t: '<b>Managing waste:</b> Cigéo is designed to store the most radioactive waste deep underground for the long term, but it is costly and still awaits permission to be built.', s: [18, 19] }
      ]
    }
  ],
  recall: [
    { q: 'What share of France’s electricity came from nuclear power in 2025?', a: 'About 68% (373 TWh).', s: [0, 3] },
    { q: 'What share of France’s electricity was low-carbon in 2025?', a: '95.2%.', s: [0, 4] },
    { q: 'What was the Messmer plan, and when was it announced?', a: 'A large nuclear power programme announced in March 1974, after the 1973 oil crisis.', s: [7, 8] },
    { q: 'Why did France become a net importer of electricity in 2022?', a: 'Stress corrosion forced long reactor shutdowns, cutting nuclear output to about 279–282 TWh.', s: [8, 9, 10] },
    { q: 'Where will the first six EPR2 reactors be built, and when is the first due?', a: 'Penly, Gravelines and Bugey; the first at Penly in 2038.', s: [11, 12] },
    { q: 'What did the Cour des comptes put as the full cost of Flamanville 3?', a: '€23.7 billion (2023 euros), against a first estimate of €3.3 billion.', s: [13] },
    { q: 'What solar capacity does PPE3 target for 2030?', a: '48 GW.', s: [15, 16] },
    { q: 'What was France’s net electricity export in 2025?', a: 'A record 92.3 TWh.', s: [2, 3] }
  ],
  exam: {
    q: 'For a named country you have studied, describe its energy mix and evaluate the strategies used to manage its energy supplies, including sustainable strategies. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive description of the energy mix with figures, and a clear evaluation of several strategies, including sustainable ones, with place-specific detail (named plants, dates, targets) and who gains or loses.'],
      ['Level 2 (4–5 marks)', 'Developed points on the energy mix and strategies, with some reference to the named country. Evaluation is limited or one-sided.'],
      ['Level 1 (1–3 marks)', 'Simple statements such as “France uses nuclear power” or “they build wind farms”. Little or no place-specific detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'France’s electricity is dominated by nuclear power, which produced 373 TWh, about 68% of generation, in 2025. Hydro, wind and solar added about 156 TWh, so 95.2% of electricity was low-carbon, and fossil-fuel generation was the lowest for 75 years. However, for all energy the mix is different: renewables were only 15.8% of primary energy consumption in 2024, and France still imports almost all the fossil fuels it uses. This mix began with the Messmer plan of 1974, a response to the 1973 oil crisis. The strategies have mixed success. Nuclear gives low-carbon power and record net exports of 92.3 TWh in 2025, but relying on it is risky: in 2022 corrosion problems cut output so much that France imported electricity for the first time since 1980. New nuclear is planned, with six EPR2 reactors at Penly, Gravelines and Bugey costing an estimated €72.8 billion, but the first is not due until 2038, and Flamanville 3 cost €23.7 billion and was 12 years late. The PPE3 plan of 2026 is more sustainable, aiming for 48 GW of solar by 2030 and 15 GW of offshore wind by 2035, but its solar target was cut from earlier drafts. Closing the Cordemais coal plant by 2027 cuts emissions, and MaPrimeRénov’ paid for about 91,900 major home renovations in 2024, though fewer homes were helped overall. Overall, France has low-carbon electricity, but cutting imported oil and gas is the bigger challenge.'
  },
  sources: [
    { t: 'Annual electricity review 2025: key findings', org: 'RTE', url: 'https://analysesetdonnees.rte-france.com/en/annual-review-2025/keyfindings', date: '2026-02' },
    { t: 'Annual electricity review 2025: generation', org: 'RTE', url: 'https://analysesetdonnees.rte-france.com/en/annual-review-2025/generation', date: '2026-02' },
    { t: 'Annual electricity review 2025: trade', org: 'RTE', url: 'https://analysesetdonnees.rte-france.com/en/annual-review-2025/trade', date: '2026-02' },
    { t: 'RTE reports annual 2025 balance: France’s fossil output hits 75-year low', org: 'Enerdata', url: 'https://www.enerdata.net/publications/daily-energy-news/rte-reports-annual-2025-balance-frances-fossil-output-hits-75-year-low.html', date: '2026-02' },
    { t: '95,2 % d’électricité bas carbone en 2025', org: 'Connaissance des Énergies', url: 'https://www.connaissancedesenergies.org/la-production-electrique-bas-carbone-de-la-france-atteint-un-maximum-historique-en-2025', date: '2026-02' },
    { t: 'Bilan énergétique de la France en 2024 : synthèse', org: 'SDES, French Ministry for Ecological Transition', url: 'https://www.statistiques.developpement-durable.gouv.fr/bilan-energetique-de-la-france-en-2024-synthese', date: '2025' },
    { t: 'Chiffres clés de l’énergie, édition 2025', org: 'SDES, French Ministry for Ecological Transition', url: 'https://www.statistiques.developpement-durable.gouv.fr/chiffres-cles-de-lenergie-edition-2025', date: '2025' },
    { t: 'How did France revolutionise its energy mix in the 1970s?', org: 'Paris School of Economics', url: 'https://www.parisschoolofeconomics.eu/en/economics-for-everybody/archives/5-papers-in-5-minutes/december-2021/how-did-france-revolutionise-its-energy-mix-in-the-1970s', date: '2021-12' },
    { t: 'Nuclear Power in France', org: 'World Nuclear Association', url: 'https://world-nuclear.org/information-library/country-profiles/countries-a-f/france.aspx', date: '2026' },
    { t: 'Bilan électrique 2022 : synthèse', org: 'RTE', url: 'https://assets.rte-france.com/analyse-et-donnees/2023-08/Bilan%20%C3%A9lectrique%202022%20synth%C3%A8se%20GB_version_finale%20(1).pdf', date: '2023' },
    { t: 'Energy balance in 2022: the crisis in nuclear power generation came at the worst possible time', org: 'Banque de France', url: 'https://banque-france.fr/en/publications-and-statistics/publications/energy-balance-2022-crisis-nuclear-power-generation-came-worst-possible-time', date: '2023-11' },
    { t: 'The EDF Board of Directors authorises the final investment decision for the first 6 reactors of the EPR2 programme and the launch of studies for 8 additional reactors', org: 'EDF', url: 'https://www.edf.fr/en/the-edf-group/dedicated-sections/journalists/all-press-releases/the-edf-board-of-directors-authorises-the-final-investment-decision-for-the-first-6-reactors-of-the-epr2-programme-and-the-launch-of-studies-for-8-additional-reactors', date: '2026-12' },
    { t: 'EDF takes EPR2 programme final investment decision', org: 'World Nuclear News', url: 'https://world-nuclear-news.org/articles/edf-takes-epr2-programme-final-investment-decision', date: '2026-12' },
    { t: 'Nucléaire : la filière EPR face à des risques persistants', org: 'Vie publique (French government)', url: 'https://www.vie-publique.fr/en-bref/296850-nucleaire-la-filiere-epr-face-des-risques-persistants', date: '2025-01' },
    { t: 'Flamanville 3: Europe’s hard-won nuclear milestone', org: 'POWER Magazine', url: 'https://www.powermag.com/flamanville-3-europes-hard-won-nuclear-milestone/', date: '2025' },
    { t: 'France’s 2026–2035 energy roadmap', org: 'DLA Piper', url: 'https://www.dlapiper.com/en/insights/publications/2026/03/france-s-2026-2035-energy-roadmap', date: '2026-03' },
    { t: 'France set to launch 2.9 GW of PV tenders despite lower solar target', org: 'pv magazine', url: 'https://www.pv-magazine.com/2026/02/13/france-set-to-launch-2-9-gw-of-pv-tenders-despite-lower-solar-target', date: '2026-02' },
    { t: 'France unveils PPE3 energy roadmap for 650 TWh carbon-free power by 2035', org: 'S&P Global', url: 'https://www.spglobal.com/energy/en/news-research/latest-news/electric-power/021226-france-unveils-ppe3-energy-roadmap-for-650-twh-carbon-free-power-by-2035', date: '2026-02' },
    { t: 'Andra updates French repository cost estimate', org: 'World Nuclear News', url: 'https://world-nuclear-news.org/articles/andra-updates-french-repository-cost-estimate', date: '2025' },
    { t: 'French regulator backs Cigéo repository licence', org: 'Nuclear Engineering International', url: 'https://www.neimagazine.com/news/french-regulator-backs-cigeo-repository-licence/', date: '2025-11' },
    { t: 'EDF decides to definitively shut down the Cordemais thermal power plant and confirms plans to launch a new industrial activity on the site', org: 'EDF', url: 'https://www.edf.fr/en/the-edf-group/dedicated-sections/journalists/all-press-releases/edf-decides-to-definitively-shutdown-the-cordemais-thermal-power-plant-and-confirms-plans-to-launch-a-new-industrial-activity-on-the-site', date: '2025' },
    { t: 'EDF announces final Cordemais coal plant shutdown', org: 'Argus Media', url: 'https://www.argusmedia.com/news-and-insights/latest-market-news/2693488-edf-announces-final-cordemais-coal-plant-shutdown', date: '2025' },
    { t: 'Proposition de loi Saint-Avold : conversion des centrales à charbon', org: 'Vie publique (French government)', url: 'https://www.vie-publique.fr/loi/297888-proposition-de-loi-saint-avold-conversion-des-centrales-charbon', date: '2025' },
    { t: 'Les rénovations énergétiques d’ampleur aidées par l’Anah en 2024', org: 'SDES, French Ministry for Ecological Transition', url: 'https://www.statistiques.developpement-durable.gouv.fr/les-renovations-energetiques-dampleur-aidees-par-lanah-en-2024', date: '2025' },
    { t: 'MaPrimeRénov’ 2024 : 91 900 logements rénovés, en hausse de 28 %', org: 'Empruntis', url: 'https://www.empruntis.com/financement/actualites/2026/maprimerenov-2024-91-900-logements-renoves-hausse-28-21148/', date: '2026' }
  ],
  checked: ''
};

// Case study: a country's energy (10.6.4), France, 1974 to today.
GEO.cases['energy-france'] = {
  facts: [
    { k: 'Nuclear electricity', v: '373 TWh in 2025, 68.1% of the electricity generated (RTE)', s: [0, 4] },
    { k: 'Low-carbon electricity', v: '95.2% of electricity generated in mainland France in 2025 (521.1 TWh), a record', s: [0, 4] },
    { k: 'Wind and solar', v: 'Wind 49.6 TWh (9.1% of generation) and solar 32.9 TWh (about 6%) in 2025', s: [4, 1] },
    { k: 'Exports', v: 'Record net electricity exports of 92.3 TWh in 2025 (about 17% of production)', s: [2, 0] },
    { k: 'Energy independence', v: '61% in 2024, then a record (SDES); most of the fossil fuels used are imported', s: [5, 6, 24] },
    { k: 'Messmer plan', v: 'Decided on 6 March 1974 by Pierre Messmer’s government after the 1973 oil crisis, to speed up the building of nuclear power stations', s: [26, 7] },
    { k: 'New reactors', v: 'Six EPR2 reactors at Penly, Gravelines and Bugey, estimated at €72.8 billion (2020 euros); first due at Penly in 2038', s: [10, 11] },
    { k: '2022 crisis', v: 'Nuclear output fell to 279 TWh, the lowest since 1988, and France was a net importer of electricity (16.5 TWh)', s: [8] }
  ],
  parts: [
    {
      h: 'The energy mix',
      items: [
        { t: '<b>Electricity:</b> in 2025 nuclear power produced 373 TWh, 68.1% of the electricity generated. Low-carbon sources (nuclear and renewables) made a record 95.2% (521.1 TWh).', s: [0, 4] },
        { t: '<b>Renewables in electricity:</b> in 2025 wind produced 49.6 TWh (9.1% of generation) and solar 32.9 TWh (about 6%), alongside hydro.', s: [4, 1] },
        { t: '<b>Fossil fuels in electricity:</b> output from fossil-fuel power stations fell to its lowest level in 75 years in 2025.', s: [3] },
        { t: '<b>All energy, not just electricity:</b> France’s energy independence rate was 61% in 2024, then a record, but most of the fossil fuels it uses are imported.', s: [5, 6, 24] },
        { t: '<b>How it came about:</b> the Messmer plan, decided on 6 March 1974, answered the 1973 oil crisis by speeding up the building of nuclear power stations: six 1,000 MW units were to be started in 1974 and seven in 1975.', s: [26, 7] }
      ]
    },
    {
      h: 'The impacts of the different types of energy being used',
      items: [
        { t: '<b>Nuclear, positive:</b> it keeps France’s electricity low-carbon (95.2% in 2025) and gave a record net export of 92.3 TWh in 2025.', s: [0, 2] },
        { t: '<b>Nuclear, risk of relying on one source:</b> in 2022 stress corrosion found in some reactors forced long shutdowns. Output fell to 279 TWh, the lowest since 1988, and France became a net importer of electricity (16.5 TWh); the Banque de France said the crisis in nuclear power generation came at the worst possible time.', s: [8, 9] },
        { t: '<b>Nuclear, waste:</b> high-level radioactive waste is planned to go to Cigéo, a deep geological store at Bure. Andra, the waste agency, updated its cost estimate in 2025, and in November 2025 the nuclear safety regulator (ASNR) gave a favourable opinion on its licence application.', s: [17, 18] },
        { t: '<b>Nuclear, cost and delay:</b> the Flamanville 3 EPR was connected to the grid on 21 December 2024, about 12 years late. The Cour des comptes put its full cost at €23.7 billion (2023 euros), against a first estimate of €3.3 billion.', s: [12, 13] },
        { t: '<b>Fossil fuels:</b> France imports most of the fossil fuels it uses, depending on foreign suppliers for crude oil, petroleum products and natural gas, so their prices and supply depend on other countries.', s: [6, 24] },
        { t: '<b>Renewables:</b> wind and solar together produced about 82.5 TWh in 2025, about 15% of generation.', s: [4, 1] }
      ]
    },
    {
      h: 'The strategies and techniques used to manage energy supplies; including sustainable',
      items: [
        { t: '<b>New nuclear (EPR2):</b> in December 2026 EDF’s board approved six EPR2 reactors at Penly, Gravelines and Bugey, estimated at €72.8 billion (2020 euros), subject to European Commission approval of state aid, with studies for eight more. Nuclear is low-carbon, but the first reactor is not due until 2038 and the Cour des comptes warned that risks could lead to the programme failing.', s: [10, 11, 12] },
        { t: '<b>Renewables targets (PPE3):</b> the energy plan adopted by decree on 12 February 2026 aims for about 48 GW of solar by 2030 and 55–80 GW by 2035, and aims for 31 GW of onshore wind by 2030 (35–40 GW by 2035) and 15 GW of offshore wind by 2035. This is sustainable because the energy is renewable and low-carbon, but its targets are lower than in the March 2025 draft, and the offshore wind target for 2035 was cut from 18 GW to 15 GW.', s: [14, 15, 16] },
        { t: '<b>Ending coal:</b> EDF decided to close the last two units of its Cordemais coal power station for good from 31 March 2027, and a law of 14 April 2025 allows France’s other remaining coal power station, Saint-Avold in Moselle, to be converted to run on gas.', s: [19, 20, 21, 25] },
        { t: '<b>Energy efficiency:</b> grants from the housing agency Anah, mainly MaPrimeRénov’, pay for energy renovations of homes. In 2024 they helped pay for major renovations of 91,900 homes (€2.4 billion in grants), up 28% on 2023.', s: [22, 23] },
        { t: '<b>Managing waste:</b> Cigéo is designed to store the most radioactive waste deep underground for the long term, but it is costly and, at the end of 2025, it was still waiting for permission to be built.', s: [17, 18] }
      ]
    }
  ],
  recall: [
    { q: 'What share of France’s electricity came from nuclear power in 2025?', a: 'About 68% (373 TWh).', s: [0, 4] },
    { q: 'What share of France’s electricity was low-carbon in 2025?', a: '95.2%.', s: [0, 4] },
    { q: 'What was the Messmer plan, and when was it decided?', a: 'A decision on 6 March 1974, after the 1973 oil crisis, to speed up the building of nuclear power stations.', s: [26, 7] },
    { q: 'Why did France become a net importer of electricity in 2022?', a: 'Stress corrosion forced long reactor shutdowns, cutting nuclear output to 279 TWh, the lowest since 1988.', s: [8, 9] },
    { q: 'Where will the first six EPR2 reactors be built, and when is the first due?', a: 'Penly, Gravelines and Bugey; the first at Penly in 2038.', s: [10, 11] },
    { q: 'What did the Cour des comptes put as the full cost of Flamanville 3?', a: '€23.7 billion (2023 euros), against a first estimate of €3.3 billion.', s: [12] },
    { q: 'What solar capacity does PPE3 target for 2030?', a: 'About 48 GW.', s: [14, 15] },
    { q: 'What was France’s net electricity export in 2025?', a: 'A record 92.3 TWh.', s: [2, 0] }
  ],
  exam: {
    q: 'For a named country you have studied, describe its energy mix and evaluate the strategies used to manage its energy supplies, including sustainable strategies. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive description of the energy mix with figures, and a clear evaluation of several strategies, including sustainable ones, with place-specific detail (named plants, dates, targets) and who gains or loses.'],
      ['Level 2 (3–5 marks)', 'Developed points on the energy mix and strategies, with some reference to the named country. Evaluation is limited or one-sided.'],
      ['Level 1 (1–2 marks)', 'Simple statements such as “France uses nuclear power” or “they build wind farms”. Little or no place-specific detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'France’s electricity is dominated by nuclear power, which produced 373 TWh, about 68% of generation, in 2025. With hydro, wind (49.6 TWh) and solar (32.9 TWh), 95.2% of electricity was low-carbon. However, for all energy the picture is different: France’s energy independence was 61% in 2024, because it still imports most of the fossil fuels it uses. This mix began with the Messmer plan of March 1974, a response to the 1973 oil crisis. The strategies have mixed success. Nuclear gives low-carbon power and record net exports of 92.3 TWh in 2025, but relying on it is risky: in 2022 corrosion problems cut nuclear output to 279 TWh, so France was a net importer of electricity (16.5 TWh) that year. New nuclear is planned, with six EPR2 reactors at Penly, Gravelines and Bugey costing an estimated €72.8 billion, but the first is not due until 2038, and Flamanville 3 cost €23.7 billion and was 12 years late. The PPE3 plan of 2026 is more sustainable, with about 48 GW of solar by 2030 and 15 GW of offshore wind by 2035, but its targets are lower than in earlier drafts. Closing the Cordemais coal plant from March 2027 cuts emissions, and Anah grants such as MaPrimeRénov’ helped pay for about 91,900 major home renovations in 2024, up 28%. Overall, France has low-carbon electricity, but cutting imported oil and gas is the bigger challenge.'
  },
  sources: [
    { t: 'Bilan électrique 2025 : principaux résultats', org: 'RTE', url: 'https://assets.rte-france.com/prod/public/2026-02/Bilan-electrique-2025-principaux-resultats.pdf', date: '2026-02' },
    { t: 'Bilan électrique 2025 : rapport complet', org: 'RTE', url: 'https://assets.rte-france.com/analyse-et-donnees/2026-03/BE2025%20-%20Rapport%20Complet.pdf', date: '2026-03' },
    { t: 'Exportations d’électricité : la France bat un record en 2025 (92 TWh nets)', org: 'Les énergies renouvelables', url: 'https://www.les-energies-renouvelables.eu/article/actualites/energies/exportations-delectricite-la-france-bat-un-record-en-2025-92-twh-nets-226/', date: '2026' },
    { t: 'RTE reports annual 2025 balance: France’s fossil output hits 75-year low', org: 'Enerdata', url: 'https://www.enerdata.net/publications/daily-energy-news/rte-reports-annual-2025-balance-frances-fossil-output-hits-75-year-low.html', date: '2026-02' },
    { t: '95,2 % d’électricité bas carbone en 2025', org: 'Connaissance des Énergies', url: 'https://www.connaissancedesenergies.org/la-production-electrique-bas-carbone-de-la-france-atteint-un-maximum-historique-en-2025', date: '2026-02' },
    { t: 'Bilan énergétique de la France en 2024 : synthèse', org: 'SDES, French Ministry for Ecological Transition', url: 'https://www.statistiques.developpement-durable.gouv.fr/bilan-energetique-de-la-france-en-2024-synthese', date: '2025' },
    { t: 'France Oil Security Policy', org: 'IEA', url: 'https://www.iea.org/articles/france-oil-security-policy', date: '' },
    { t: 'Nuclear Power in France', org: 'World Nuclear Association', url: 'https://world-nuclear.org/information-library/country-profiles/countries-a-f/france.aspx', date: '2026' },
    { t: 'Bilan électrique 2022 : rapport', org: 'RTE', url: 'https://assets.rte-france.com/analyse-et-donnees/2023-03/Bilan%20e%CC%81lectrique%202022%20rapport.pdf', date: '2023-03' },
    { t: 'Energy balance in 2022: the crisis in nuclear power generation came at the worst possible time', org: 'Banque de France', url: 'https://www.banque-france.fr/en/publications-and-statistics/publications/energy-balance-2022-crisis-nuclear-power-generation-came-worst-possible-time', date: '2023-11' },
    { t: 'The EDF Board of Directors authorises the final investment decision for the first 6 reactors of the EPR2 programme and the launch of studies for 8 additional reactors', org: 'EDF', url: 'https://www.edf.fr/en/the-edf-group/dedicated-sections/journalists/all-press-releases/the-edf-board-of-directors-authorises-the-final-investment-decision-for-the-first-6-reactors-of-the-epr2-programme-and-the-launch-of-studies-for-8-additional-reactors', date: '2026-12' },
    { t: 'EDF takes EPR2 programme final investment decision', org: 'World Nuclear News', url: 'https://world-nuclear-news.org/articles/edf-takes-epr2-programme-final-investment-decision', date: '2026-12' },
    { t: 'Nucléaire : la filière EPR face à des risques persistants', org: 'Vie publique (French government)', url: 'https://www.vie-publique.fr/en-bref/296850-nucleaire-la-filiere-epr-face-des-risques-persistants', date: '2025-01' },
    { t: 'Flamanville 3 Reactor Online in France After 12-Year Delay', org: 'POWER Magazine', url: 'https://www.powermag.com/flamanville-3-reactor-online-in-france-after-12-year-delay/', date: '2024-12' },
    { t: 'France’s 2026–2035 energy roadmap', org: 'DLA Piper', url: 'https://www.dlapiper.com/en/insights/publications/2026/03/france-s-2026-2035-energy-roadmap', date: '2026-03' },
    { t: 'France set to launch 2.9 GW of PV tenders despite lower solar target', org: 'pv magazine', url: 'https://www.pv-magazine.com/2026/02/13/france-set-to-launch-2-9-gw-of-pv-tenders-despite-lower-solar-target', date: '2026-02' },
    { t: 'France unveils PPE3 energy roadmap for 650 TWh carbon-free power by 2035', org: 'S&P Global', url: 'https://www.spglobal.com/energy/en/news-research/latest-news/electric-power/021226-france-unveils-ppe3-energy-roadmap-for-650-twh-carbon-free-power-by-2035', date: '2026-02' },
    { t: 'Andra updates French repository cost estimate', org: 'World Nuclear News', url: 'https://world-nuclear-news.org/articles/andra-updates-french-repository-cost-estimate', date: '2025' },
    { t: 'French regulator backs Cigéo repository licence', org: 'Nuclear Engineering International', url: 'https://www.neimagazine.com/news/french-regulator-backs-cigeo-repository-licence/', date: '2025-11' },
    { t: 'EDF decides to definitively shut down the Cordemais thermal power plant and confirms plans to launch a new industrial activity on the site', org: 'EDF', url: 'https://www.edf.fr/en/the-edf-group/dedicated-sections/journalists/all-press-releases/edf-decides-to-definitively-shutdown-the-cordemais-thermal-power-plant-and-confirms-plans-to-launch-a-new-industrial-activity-on-the-site', date: '2025' },
    { t: 'EDF announces final Cordemais coal plant shutdown', org: 'Argus Media', url: 'https://www.argusmedia.com/news-and-insights/latest-market-news/2693488-edf-announces-final-cordemais-coal-plant-shutdown', date: '2025' },
    { t: 'Proposition de loi Saint-Avold : conversion des centrales à charbon', org: 'Vie publique (French government)', url: 'https://www.vie-publique.fr/loi/297888-proposition-de-loi-saint-avold-conversion-des-centrales-charbon', date: '2025' },
    { t: 'Les rénovations énergétiques d’ampleur aidées par l’Anah en 2024', org: 'SDES, French Ministry for Ecological Transition', url: 'https://www.statistiques.developpement-durable.gouv.fr/les-renovations-energetiques-dampleur-aidees-par-lanah-en-2024', date: '2025' },
    { t: 'Infographie « Aides de l’Anah à la rénovation d’ampleur en 2024 »', org: 'SDES, French Ministry for Ecological Transition', url: 'https://www.statistiques.developpement-durable.gouv.fr/infographies/9630', date: '2025' },
    { t: 'France Country Commercial Guide: Energy', org: 'International Trade Administration (US)', url: 'https://www.trade.gov/country-commercial-guides/france-energy-eng', date: '' },
    { t: 'Conversion des centrales à charbon : la loi est parue', org: 'Banque des Territoires', url: 'https://www.banquedesterritoires.fr/conversion-des-centrales-charbon-la-loi-est-parue', date: '2025-04' },
    { t: 'Journal de l’année : productions (1975)', org: 'Larousse', url: 'https://www.larousse.fr/archives/journaux_annee/1975/26/productions', date: '1975' }
  ],
  checked: 'Checked 2026-12-14: 30 claims checked; Messmer plan reworded as the 6 March 1974 decision to speed up nuclear building (Larousse), unconfirmed 54% availability and hydro comparison removed, fossil imports changed from almost all to most (IEA, US trade guide), Saint-Avold law corrected to conversion to gas, PPE3 solar wording and Flamanville source fixed; Flamanville date and delay, Cordemais 31 March 2027, Anah 91,900 homes, EPR2, Cigéo, 2022 crisis and exports confirmed.'
};

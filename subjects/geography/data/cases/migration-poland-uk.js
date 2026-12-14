// Case study: migration from Poland to the UK after EU enlargement in 2004 (6.3.5, an international migration)
GEO.cases['migration-poland-uk'] = {
  facts: [
    { k: 'Trigger', v: 'Poland joined the EU on 1 May 2004; the UK, Ireland and Sweden were the only EU countries to open their job markets to the new members at once', s: [2, 3] },
    { k: 'Peak', v: 'About 1 million Polish nationals in the UK in 2017, the most common non-British nationality; Poland was also the most common non-UK country of birth (922,000 people)', s: [0] },
    { k: 'Language', v: 'Polish was the main language of 546,000 people in England and Wales in 2011 (1.0%), the most common “other” main language', s: [5] },
    { k: 'Registration', v: 'Worker Registration Scheme for workers from the new member states, 2004 to 30 April 2011', s: [4] },
    { k: 'After Brexit', v: '1,208,030 applications from Polish nationals to the EU Settlement Scheme by June 2023, the second most after Romanians', s: [6] },
    { k: 'Leaving Poland', v: 'Poles staying abroad temporarily rose from about 1 million (end of 2004) to about 2.3 million (end of 2007) (estimate)', s: [14] },
    { k: 'Taxes', v: 'Immigrants from the 2004 accession countries who arrived since 2000 made a net fiscal contribution of almost £5 billion up to 2011 (UCL estimate)', s: [8] }
  ],
  parts: [
    { h: 'Push and pull factors of a named international migration (named to include the country of origin and destination country)', items: [
      { t: '<b>Push (Poland):</b> when Poland joined the EU in 2004 its labour market was still difficult, with high unemployment.', s: [15] },
      { t: '<b>Pull (UK):</b> after Poland joined the EU in May 2004 the UK gave Poles full access to its job market straight away, while most EU countries kept temporary limits.', s: [2, 3] },
      { t: 'Because only the UK, Ireland and Sweden opened their markets, the flow of Polish workers that could have spread across fifteen countries was directed to these three.', s: [2] },
      { t: 'The UK had jobs to fill: researchers point to UK employers’ demand for workers as one reason so many came.', s: [2] },
    ] },
    { h: 'The impacts of the migration (on the migrants, their country of origin and the destination country)', items: [
      { t: '<b>Migrants:</b> many worked below their skills: Prospect, quoting the ONS, said roughly 40% of migrants from all the 2004 accession countries (not only Poland) were overqualified for their jobs.', s: [12] },
      { t: '<b>Migrants:</b> after the June 2016 referendum many faced hostility: Human Rights Watch reported a sharp rise in hate crimes after the vote, with Polish people among those targeted.', s: [11] },
      { t: '<b>Poland:</b> the number of Poles staying abroad temporarily rose from about 1 million to about 2.3 million between 2004 and 2007. In 2008 Polish employers reported shortages of skilled workers, most of all graduates (58% of responses) and people with specialist secondary qualifications (50%), though the researchers who wrote the Warsaw country report think emigration’s effect on the labour market is probably overstated.', s: [14, 9] },
      { t: '<b>Poland:</b> to limit the effects of the brain drain and attract new staff, Polish companies raised pay (60% of those surveyed) and offered more benefits (54%).', s: [9] },
      { t: '<b>UK, economic:</b> UCL economists estimated that immigrants from the 2004 accession countries who arrived since 2000 paid almost £5 billion more in taxes than they received in benefits and services, up to 2011.', s: [8] },
      { t: '<b>UK, social:</b> Polish communities grew across the country; by 2011 Polish was the main language of 546,000 people in England and Wales, the most common “other” main language.', s: [5] },
      { t: 'By 2017 there were about 1 million Polish nationals in the UK and Poland was the most common country of birth for people born abroad.', s: [0] }
    ] },
    { h: 'How the migration is managed; including sustainable', items: [
      { t: '<b>Worker Registration Scheme (2004–2011):</b> workers from the new member states had to register their job. It let the government track the flow, but the self-employed did not have to register and workers were not penalised for failing to register, so it undercounted.', s: [4] },
      { t: 'The scheme ended on 30 April 2011, after which Poles had the same right to work in the UK as other EU citizens.', s: [4] },
      { t: '<b>Brexit:</b> after the 2016 vote to leave the EU, EU migration to the UK fell sharply, and from 2022 more EU citizens left the UK than arrived (about 162,000 more between mid-2021 and 2025).', s: [1] },
      { t: '<b>EU Settlement Scheme:</b> EU citizens already living in the UK could apply for settled or pre-settled status. Polish nationals made 1,208,030 applications by June 2023, the second most after Romanians.', s: [6] },
      { t: '<b>Sustainable:</b> the EU Settlement Scheme gives people who have built lives in the UK a secure right to stay, work and use services, so families are not forced to leave and the UK keeps workers it relies on. But it only protects people already living in the UK: it does not bring new workers, and EU net migration has been negative since 2022.', s: [6, 1] },
      { t: '<b>Poland:</b> the government’s 2012 migration policy aimed to reduce the harm of emigration, with help for people returning home.', s: [3] },
      { t: '<b>Evaluation:</b> many Poles have since returned, citing Brexit, the pandemic and a less welcoming climate, and more Polish citizens now leave the UK than arrive. This helps Poland regain workers, while UK employers get fewer workers from the EU.', s: [10, 13, 1] }
    ] }
  ],
  recall: [
    { q: 'When did Poland join the EU?', a: '1 May 2004.', s: [3, 4] },
    { q: 'Which three EU countries opened their job markets to Poles at once in 2004?', a: 'The UK, Ireland and Sweden.', s: [2] },
    { q: 'About how many Polish nationals lived in the UK at the peak in 2017?', a: 'About 1 million.', s: [0] },
    { q: 'How many people in England and Wales had Polish as their main language in 2011?', a: '546,000 (1.0% of people), the most common “other” main language.', s: [5] },
    { q: 'When did the Worker Registration Scheme end?', a: '30 April 2011.', s: [4] },
    { q: 'How many EU Settlement Scheme applications had Polish nationals made by June 2023?', a: '1,208,030.', s: [6] },
    { q: 'What net contribution did UCL estimate for 2004-accession immigrants who arrived since 2000 (to 2011)?', a: 'Almost £5 billion more paid in taxes than received.', s: [8] }
  ],
  exam: {
    q: 'For a named example of an international migration, describe its impacts and evaluate how the migration has been managed. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer: impacts on the migrants, the origin country and the destination country, with figures, and management strategies that are explained and evaluated (what worked, what did not, for whom). Named origin and destination throughout.'],
      ['Level 2 (4–5 marks)', 'Developed points on impacts and management with some place detail, but evaluation is limited or one side is thin, or only one or two groups are covered.'],
      ['Level 1 (1–3 marks)', 'Simple statements, such as “migrants find jobs” or “the government controls migration”, with little or no place detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Poland to the UK after Poland joined the EU in May 2004 is an example. The UK, Ireland and Sweden were the only EU countries to open their job markets at once, so many Poles came to work. By 2017 about 1 million Polish nationals lived in the UK.<p>Many migrants worked below their skills: Prospect, quoting the ONS, said about 40% of migrants from the 2004 accession countries were overqualified. After the 2016 referendum some faced hostility, with a sharp rise in hate crimes. Poland lost many young workers: Poles abroad rose from about 1 million to 2.3 million between 2004 and 2007, and Polish employers reported shortages of skilled workers and raised pay to limit the brain drain. The UK gained workers and taxes: UCL estimated these migrants paid almost £5 billion more than they received, and by 2011 Polish was the main language of 546,000 people in England and Wales.</p><p>At first the UK managed the flow with the Worker Registration Scheme (2004–2011). It recorded workers, but the self-employed were exempt and no one de-registered, so it undercounted. After Brexit, the EU Settlement Scheme let EU citizens already in the UK stay; Polish nationals made over 1.2 million applications by June 2023. This is sustainable because settled families keep a secure right to live and work, but it brings no new workers. Since Brexit more Poles leave than arrive. This helps Poland, which since 2012 has supported returnees, but leaves some UK employers short of staff. So the management has protected those who stayed but ended the open flow.</p>'
  },
  sources: [
    { t: 'Population of the UK by country of birth and nationality: 2017', org: 'Office for National Statistics', url: 'https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/ukpopulationbycountryofbirthandnationality/2017', date: '2018-05' },
    { t: 'EU migration to and from the UK', org: 'The Migration Observatory, University of Oxford', url: 'https://migrationobservatory.ox.ac.uk/resources/briefings/eu-migration-to-and-from-the-uk/', date: '2026' },
    { t: 'Polish Emigration to the UK after 2004; Why Did So Many Come?', org: 'Central and Eastern European Migration Review (University of Warsaw)', url: 'https://www.ceemr.uw.edu.pl/node/203', date: '2014' },
    { t: 'Poland’s perspective on the intra-European movement of Poles: implications and governance responses', org: 'Springer (in Between Mobility and Migration, ed. Scholten and van Ostaijen)', url: 'https://link.springer.com/chapter/10.1007/978-3-319-77991-1_10', date: '2018' },
    { t: 'Worker Registration Scheme (data sources and limitations)', org: 'The Migration Observatory, University of Oxford', url: 'https://migrationobservatory.ox.ac.uk/about/data-sources-limitations/worker-registration-scheme/', date: '' },
    { t: 'Language in England and Wales: 2011', org: 'Office for National Statistics', url: 'https://ons.gov.uk/peoplepopulationandcommunity/culturalidentity/language/articles/languageinenglandandwales/2013-03-04', date: '2013-03' },
    { t: 'EU Settlement Scheme quarterly statistics, June 2023', org: 'Home Office, GOV.UK', url: 'https://Www.Gov.uk/government/statistics/eu-settlement-scheme-quarterly-statistics-june-2023/eu-settlement-scheme-quarterly-statistics-june-2023', date: '2023-08' },
    { t: 'Evidence that proves the true effect of immigration on the UK', org: 'University College London', url: 'https://www.ucl.ac.uk/impact/case-studies/2022/apr/evidence-proves-true-effect-immigration-uk', date: '2022-04' },
    { t: 'Positive economic impact of UK immigration from the European Union: new evidence', org: 'University College London', url: 'https://www.ucl.ac.uk/news/2014/nov/positive-economic-impact-uk-immigration-european-union-new-evidence', date: '2014-11' },
    { t: 'Impact of emigration on labour supply and the domestic labour market', org: 'Eurofound', url: 'https://www.eurofound.europa.eu/en/publications/all/impact-emigration-labour-supply-domestic-labour-market', date: '2008' },
    { t: '“Brexit was the final push”: the Poles returning home', org: 'Notes from Poland', url: 'https://notesfrompoland.com/2021/10/06/brexit-was-the-final-push-the-poles-returning-home/', date: '2021-10' },
    { t: 'Britain’s Brexit hate crime problem', org: 'Human Rights Watch', url: 'https://www.hrw.org/news/2016/09/05/britains-brexit-hate-crime-problem', date: '2016-09' },
    { t: '“Brexit gave them the courage”: for Polish women in the UK, the British dream of the 2000s has died', org: 'Prospect', url: 'https://prospectmagazine.co.uk/politics/39950/brexit-gave-them-the-courage-for-polish-women-in-the-uk-the-british-dream-of-the-2000s-has-died', date: '2020-03' },
    { t: 'More Poles are leaving the UK than arriving, Polish institute says', org: 'Polskie Radio', url: 'https://www.polskieradio.pl/395/7789/Artykul/3621176,more-poles-are-leaving-the-uk-than-arriving-polish-institute-says', date: '' },
    { t: 'Labour mobility within the EU in the context of enlargement: country report Poland (Fihel, Kaczmarczyk, Mackiewicz-Łyziak and Okólski)', org: 'Centre of Migration Research, University of Warsaw (hosted by IAB)', url: 'https://doku.iab.de/grauepap/2009/LM_PL.pdf', date: '2009' },
    { t: 'Polish labour market and EU membership', org: 'Eurofound', url: 'https://www.eurofound.europa.eu/en/publications/all/polish-labour-market-and-eu-membership', date: '2004-07' }
  ],
  checked: 'Checked 2026-12-14: 30 claims checked; 2.3 million and £5 billion reworded to match GUS/IAB and UCL, 40% overqualified attributed to Prospect quoting the ONS (all 2004 accession migrants), unsupported 3,000 hate crimes, higher wages, selectivity, 1.1 million grants and WRS de-registration claims removed, Springer chapter title corrected, Raconteur and UCL sources replaced, Eurofound source added for push factors; doubts re-checked 2026-12-14: Warsaw (CMR) country report title corrected, worker-shortage claim reworded to Eurofound’s 2008 survey with the report’s caveat, unsupported population-ageing claim and the bpb source removed.'
};

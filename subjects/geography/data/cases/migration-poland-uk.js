// Case study: migration from Poland to the UK after EU enlargement in 2004 (6.3.5, an international migration)
GEO.cases['migration-poland-uk'] = {
  facts: [
    { k: 'Trigger', v: 'Poland joined the EU on 1 May 2004; the UK, Ireland and Sweden were the only EU countries to open their job markets to the new members at once', s: [2, 3] },
    { k: 'Peak', v: 'About 1 million Polish nationals in the UK in 2017; Poland was the most common non-UK country of birth', s: [0] },
    { k: 'Language', v: 'Polish was the main language of 546,000 people in England and Wales in 2011 (1.0%), the most common after English', s: [5] },
    { k: 'Registration', v: 'Worker Registration Scheme for workers from the new member states, 2004 to 30 April 2011', s: [4] },
    { k: 'After Brexit', v: '1,208,030 applications from Polish nationals to the EU Settlement Scheme by June 2023, the second most after Romanians', s: [6] },
    { k: 'Leaving Poland', v: 'Poles abroad for more than two months rose from about 1 million to 2.3 million between 2004 and 2007 (estimate)', s: [15] },
    { k: 'Taxes', v: 'Immigrants from the 2004 accession countries who arrived 2000–2011 paid about £5 billion more in taxes than they received (UCL estimate)', s: [7, 8] }
  ],
  parts: [
    { h: 'Push and pull factors of a named international migration (named to include the country of origin and destination country)', items: [
      { t: '<b>Push (Poland):</b> since the early 1990s Poland had structural unemployment, widening wage gaps and unstable work, and average pay was far lower than in older EU members.', s: [3] },
      { t: '<b>Pull (UK):</b> after Poland joined the EU in May 2004 the UK gave Poles full access to its job market straight away, while most EU countries kept temporary limits.', s: [2, 3] },
      { t: 'Because only the UK, Ireland and Sweden opened their markets, the flow of Polish workers that could have spread across fifteen countries was directed to these three.', s: [2] },
      { t: 'The UK had jobs to fill: researchers point to UK employers’ demand for workers as one reason so many came.', s: [2] },
      { t: 'Migrants were mostly young and many were educated: the migration from Poland after 2004 was strongly selective.', s: [3, 15] }
    ] },
    { h: 'The impacts of the migration (on the migrants, their country of origin and the destination country)', items: [
      { t: '<b>Migrants:</b> they earned higher wages, but many worked below their skills: the ONS found about 40% of migrants from the 2004 accession countries were overqualified for their jobs.', s: [13] },
      { t: '<b>Migrants:</b> after the 2016 referendum many faced hostility; more than 3,000 hate crimes were reported to police in the weeks around the vote, and Polish people were among those targeted.', s: [12] },
      { t: '<b>Poland:</b> the number of Poles abroad for more than two months rose from about 1 million to 2.3 million between 2004 and 2007, which caused shortages of factory and skilled technical workers.', s: [15, 9] },
      { t: '<b>Poland:</b> losing many young and educated people raised worries about a brain drain and made the population age faster.', s: [10] },
      { t: '<b>UK, economic:</b> UCL economists estimated that immigrants from the 2004 accession countries who arrived 2000–2011 paid about £5 billion more in taxes than they received in benefits and services.', s: [7, 8] },
      { t: '<b>UK, social:</b> Polish communities grew across the country; by 2011 Polish was the main language of 546,000 people in England and Wales, the most common after English.', s: [5] },
      { t: 'By 2017 there were about 1 million Polish nationals in the UK and Poland was the most common country of birth for people born abroad.', s: [0] }
    ] },
    { h: 'How the migration is managed; including sustainable', items: [
      { t: '<b>Worker Registration Scheme (2004–2011):</b> workers from the new member states had to register their job. It let the government track the flow, but the self-employed did not have to register and nobody de-registered on leaving, so it undercounted and could not show how many stayed.', s: [4] },
      { t: 'The scheme ended on 30 April 2011, after which Poles had the same right to work in the UK as other EU citizens.', s: [4] },
      { t: '<b>Brexit:</b> after the 2016 vote to leave the EU, EU migration to the UK fell sharply, and from 2022 more EU citizens left the UK than arrived (about 162,000 more between mid-2021 and 2025).', s: [1] },
      { t: '<b>EU Settlement Scheme (from March 2019):</b> EU citizens already living in the UK could apply for settled or pre-settled status. Polish nationals made 1,208,030 applications by June 2023, and about 1.1 million had been granted status by December 2023.', s: [6, 16] },
      { t: '<b>Sustainable:</b> the EU Settlement Scheme gives people who have built lives in the UK a secure right to stay, work and use services, so families are not forced to leave and the UK keeps workers it relies on. But it only protects people already living in the UK: it does not bring new workers, and EU net migration has been negative since 2022.', s: [6, 1] },
      { t: '<b>Poland:</b> the government’s 2012 migration policy aimed to reduce the harm of emigration, with help for people returning home.', s: [3] },
      { t: '<b>Evaluation:</b> many Poles have since returned, citing Brexit, the pandemic and a less welcoming climate, and more Polish citizens now leave the UK than arrive. This helps Poland regain workers, while UK employers get fewer workers from the EU.', s: [11, 14, 1] }
    ] }
  ],
  recall: [
    { q: 'When did Poland join the EU?', a: '1 May 2004.', s: [3] },
    { q: 'Which three EU countries opened their job markets to Poles at once in 2004?', a: 'The UK, Ireland and Sweden.', s: [2] },
    { q: 'About how many Polish nationals lived in the UK at the peak in 2017?', a: 'About 1 million.', s: [0] },
    { q: 'How many people in England and Wales had Polish as their main language in 2011?', a: '546,000 (1.0% of people), the most common after English.', s: [5] },
    { q: 'When did the Worker Registration Scheme end?', a: '30 April 2011.', s: [4] },
    { q: 'How many EU Settlement Scheme applications had Polish nationals made by June 2023?', a: '1,208,030.', s: [6] },
    { q: 'What net contribution did UCL estimate for 2004-accession immigrants arriving 2000–2011?', a: 'About £5 billion more paid in taxes than received.', s: [7] }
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
    model: 'Poland to the UK after Poland joined the EU in May 2004 is an example. The UK, Ireland and Sweden were the only EU countries to open their job markets at once, so many Poles came for higher wages. By 2017 about 1 million Polish nationals lived in the UK.<p>The migrants earned more, but many worked below their skills: the ONS found about 40% of migrants from the 2004 accession countries were overqualified. After the 2016 referendum some faced hostility, with more than 3,000 hate crimes reported around the vote. Poland lost many young workers: Poles abroad rose from about 1 million to 2.3 million between 2004 and 2007, causing shortages of skilled workers and worries about a brain drain. The UK gained workers and taxes: UCL estimated these migrants paid about £5 billion more than they received, and by 2011 Polish was the main language of 546,000 people in England and Wales.</p><p>At first the UK managed the flow with the Worker Registration Scheme (2004–2011). It recorded workers, but the self-employed were exempt and no one de-registered, so it undercounted. After Brexit, the EU Settlement Scheme let EU citizens already in the UK stay; Polish nationals made over 1.2 million applications by June 2023. This is sustainable because settled families keep a secure right to live and work, but it brings no new workers. Since Brexit more Poles leave than arrive. This helps Poland, which since 2012 has supported returnees, but leaves some UK employers short of staff. So the management has protected those who stayed but ended the open flow.</p>'
  },
  sources: [
    { t: 'Population of the UK by country of birth and nationality: 2017', org: 'Office for National Statistics', url: 'https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/ukpopulationbycountryofbirthandnationality/2017', date: '2018-05' },
    { t: 'EU migration to and from the UK', org: 'The Migration Observatory, University of Oxford', url: 'https://migrationobservatory.ox.ac.uk/resources/briefings/eu-migration-to-and-from-the-uk/', date: '2026' },
    { t: 'Polish Emigration to the UK after 2004; Why Did So Many Come?', org: 'Central and Eastern European Migration Review (University of Warsaw)', url: 'https://www.ceemr.uw.edu.pl/node/203', date: '2014' },
    { t: '1 Introduction', org: 'Springer (book chapter on Polish emigration and migration policy)', url: 'https://link.springer.com/chapter/10.1007/978-3-319-77991-1_10', date: '2018' },
    { t: 'Worker Registration Scheme (data sources and limitations)', org: 'The Migration Observatory, University of Oxford', url: 'https://migrationobservatory.ox.ac.uk/about/data-sources-limitations/worker-registration-scheme/', date: '' },
    { t: 'Language in England and Wales: 2011', org: 'Office for National Statistics', url: 'https://ons.gov.uk/peoplepopulationandcommunity/culturalidentity/language/articles/languageinenglandandwales/2013-03-04', date: '2013-03' },
    { t: 'EU Settlement Scheme quarterly statistics, June 2023', org: 'Home Office, GOV.UK', url: 'https://Www.Gov.uk/government/statistics/eu-settlement-scheme-quarterly-statistics-june-2023/eu-settlement-scheme-quarterly-statistics-june-2023', date: '2023-08' },
    { t: 'Evidence that proves the true effect of immigration on the UK', org: 'University College London', url: 'https://www.ucl.ac.uk/impact/case-studies/2022/apr/evidence-proves-true-effect-immigration-uk', date: '2022-04' },
    { t: 'UK gains £20bn from European migrants', org: 'University College London', url: 'https://www.ucl.ac.uk/news/headlines/2014/nov/uk-gains-ps20bn-european-migrants', date: '2014-11' },
    { t: 'Impact of emigration on labour supply and the domestic labour market', org: 'Eurofound', url: 'https://www.eurofound.europa.eu/en/publications/all/impact-emigration-labour-supply-domestic-labour-market', date: '2008' },
    { t: 'Polens Wandel zum Zuwanderungsland', org: 'Bundeszentrale für politische Bildung (bpb)', url: 'https://www.bpb.de/themen/europa/polen/542447/polens-wandel-zum-zuwanderungsland/', date: '' },
    { t: '“Brexit was the final push”: the Poles returning home', org: 'Notes from Poland', url: 'https://notesfrompoland.com/2021/10/06/brexit-was-the-final-push-the-poles-returning-home/', date: '2021-10' },
    { t: 'Poles apart: the new face of British prejudice', org: 'Raconteur', url: 'https://www.raconteur.net/poles-apart-the-new-face-of-british-prejudice', date: '' },
    { t: '“Brexit gave them the courage”: for Polish women in the UK, the British dream of the 2000s has died', org: 'Prospect', url: 'https://prospectmagazine.co.uk/politics/39950/brexit-gave-them-the-courage-for-polish-women-in-the-uk-the-british-dream-of-the-2000s-has-died', date: '' },
    { t: 'More Poles are leaving the UK than arriving, Polish institute says', org: 'Polskie Radio', url: 'https://www.polskieradio.pl/395/7789/Artykul/3621176,more-poles-are-leaving-the-uk-than-arriving-polish-institute-says', date: '' },
    { t: 'Poland: labour markets and migration (country report, LM_PL)', org: 'Centre of Migration Research, Warsaw, for IAB', url: 'https://doku.iab.de/grauepap/2009/LM_PL.pdf', date: '2009' },
    { t: 'EU Settlement Scheme quarterly statistics, December 2023', org: 'Home Office, GOV.UK', url: 'https://Www.Gov.uk/government/statistics/eu-settlement-scheme-quarterly-statistics-december-2023/eu-settlement-scheme-quarterly-statistics-december-2023', date: '2024-02' }
  ],
  checked: ''
};

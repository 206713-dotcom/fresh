// Case study: migration from Mexico to the USA (6.3.5, an international migration)
GEO.cases['migration-mexico-usa'] = {
  facts: [
    { k: 'Type of migration', v: 'Voluntary, international, mainly economic: from Mexico (origin) to the USA (destination), both legal and unauthorized', s: [0, 2] },
    { k: 'Mexican immigrants in the USA', v: 'The largest immigrant group: 22% of the 50.2 million immigrants in the USA in 2024 (about 11.1 million people)', s: [0] },
    { k: 'Where they live', v: '35% in California and 22% in Texas (2020–24)', s: [0] },
    { k: 'Unauthorized immigrants', v: 'A record 14 million in the USA in 2023. Mexico is still the largest country of birth, but most of the recent growth came from elsewhere: those born outside Mexico rose from 6.4 million (2021) to 9.7 million (2023)', s: [2] },
    { k: 'Flow reversed', v: '2009–2014: about 1 million Mexicans and their families left the USA for Mexico and 870,000 arrived, a net loss of 140,000', s: [1] },
    { k: 'Remittances', v: 'A record US$64.7 billion in 2024, falling 4.6% to about US$61.8 billion in 2025', s: [3] },
    { k: 'Deaths', v: '686 migrant deaths and disappearances on the US–Mexico border in 2022, the world’s deadliest land migration route (IOM)', s: [5] },
    { k: 'Border arrests', v: 'About 237,500 Border Patrol apprehensions at the south-west border in the 2025 fiscal year (237,565 in the government’s first figures, 237,538 in a later House committee count), the fewest since 1970', s: [6, 15] },
    { k: 'Legal farm work', v: 'About 315,000 H-2A farm-work visas issued in 2024; Mexicans received about 285,800 of them (90.6%)', s: [9] }
  ],
  parts: [
    { h: 'Push and pull factors of a named international migration (named to include the country of origin and destination country)', items: [
      { t: '<b>Push (Mexico):</b> rising cartel violence. In 2023 Reuters reported that violence was driving record numbers of Mexican families to the US border, for example from towns in Chiapas caught in a turf war between two of Mexico’s most powerful cartels.', s: [4] },
      { t: '<b>Push:</b> in parts of Michoacán, such as Aguililla, organised crime has made life so unsafe that whole families have left, and the Catholic Church (the Diocese of Apatzingán) and local government wrote letters for residents to show US immigration authorities when claiming asylum.', s: [14] },
      { t: '<b>Pull (USA):</b> work. US farms rely on Mexican labour: the number of H-2A temporary farm-work visas more than quadrupled from about 74,000 in 2013 to about 310,000 in 2023, and in 2024 Mexicans received 90.6% of them.', s: [8, 9] },
      { t: '<b>Pull:</b> family and friends already there. Mexicans are the largest immigrant group in the USA (22% of all immigrants in 2024), most of them in California and Texas, so new migrants have networks to help them.', s: [0] },
      { t: '<b>Pull:</b> a short land journey. The two countries share a long border, so many migrants cross it by land, although it is dangerous.', s: [5] },
      { t: '<b>Changing factors:</b> from 2009 to 2014 more Mexicans left the USA than arrived (a net loss of 140,000). Pew linked this to the slow US recovery after the 2008 recession, tougher border enforcement and families reuniting in Mexico.', s: [1] },
      { t: 'After several years near zero, emigration from Mexico rose again after 2020 and was again outpacing returns by 2024, according to the Migration Policy Institute.', s: [10] }
    ] },
    { h: 'The impacts of the migration (on the migrants, their country of origin and the destination country)', items: [
      { t: '<b>Migrants:</b> the journey can kill. The IOM recorded 686 deaths and disappearances on the US–Mexico border in 2022, 307 of them in the Sonoran and Chihuahuan deserts, and said the true number is probably higher.', s: [5] },
      { t: '<b>Migrants:</b> many Mexicans live in the USA without legal status; Mexico was still the largest country of birth among the record 14 million unauthorized immigrants in 2023. Without papers they risk deportation, and Mexicans fleeing cartel violence rarely win asylum.', s: [2, 4] },
      { t: '<b>Migrants:</b> since January 2025 many have been sent back. By 2026 Mexico’s Interior Ministry (Segob) said more than 203,000 repatriated Mexicans had been received under its México te abraza programme.', s: [11] },
      { t: '<b>Origin (Mexico):</b> remittances are a lifeline. Migrants sent a record US$64.7 billion home in 2024, the 11th year of growth in a row.', s: [3] },
      { t: '<b>Origin:</b> Mexico depends on this money, so it is exposed when migration falls. Remittances fell 4.6% in 2025, the biggest fall since 2009, as fewer migrants moved to the USA.', s: [3] },
      { t: '<b>Origin:</b> Mexico has also become a transit country. With stricter US border policies, migrants from other countries are increasingly forced to stay in Mexico.', s: [10] },
      { t: '<b>Destination (USA):</b> Mexican workers fill jobs, especially on farms: about 285,800 Mexicans received H-2A farm-work visas in 2024.', s: [9] },
      { t: '<b>Destination:</b> the unauthorized population reached a record 14 million in 2023 after two years of record growth, though most of the growth came from countries other than Mexico. This put border control at the centre of US politics.', s: [2, 6] }
    ] },
    { h: 'How the migration is managed; including sustainable', items: [
      { t: '<b>Border enforcement (USA):</b> more Border Patrol and stricter rules cut crossings sharply. Apprehensions fell to about 237,500 in the 2025 fiscal year, the fewest since 1970. This reduced unauthorized entry, but it does not remove the push factors, and crossings that do happen are often more dangerous.', s: [6, 5] },
      { t: '<b>Remain in Mexico:</b> under this policy about 70,000 asylum seekers were made to wait in Mexico for US court hearings in Trump’s first term, and in January 2025 the new administration moved to bring it back. It needs Mexico’s cooperation and leaves people waiting in border cities.', s: [13, 7] },
      { t: '<b>CBP One app:</b> under President Biden it let migrants book appointments at border crossings; nearly 1 million people entered legally with it. It was switched off on 20 January 2025 and booked appointments were cancelled.', s: [7] },
      { t: '<b>H-2A temporary visas (sustainable):</b> Mexicans can work legally on US farms for a season and then return home. This is sustainable because it meets US labour needs, is safer than crossing the desert, and keeps money flowing to Mexican families without people losing their legal status. But it only covers seasonal farm work.', s: [8, 9] },
      { t: '<b>México te abraza (Mexico):</b> since January 2025 Mexico has met returning deportees at airports and border crossings with transport, registration for social security and a support card worth 2,000 pesos. It helps people restart, but it deals with the results of deportation, not its causes.', s: [11, 12] },
      { t: '<b>Evaluation:</b> enforcement has worked for the US government’s aim of fewer crossings, but not for migrants who die in the desert or are deported, nor for Mexican families who lost remittances in 2025. Legal routes such as H-2A work best for both countries, but they are too narrow to replace unauthorized migration.', s: [3, 5, 6, 8] }
    ] }
  ],
  recall: [
    { q: 'What share of all immigrants in the USA were Mexican in 2024?', a: '22% (of 50.2 million), the largest group.', s: [0] },
    { q: 'Which two US states have the most Mexican immigrants?', a: 'California (35%) and Texas (22%).', s: [0] },
    { q: 'What was the net flow of Mexicans between the USA and Mexico from 2009 to 2014?', a: 'A net loss of 140,000 from the USA: more left than arrived.', s: [1] },
    { q: 'How much did migrants send home to Mexico in remittances in 2024?', a: 'A record of about US$64.7 billion.', s: [3] },
    { q: 'How many migrant deaths and disappearances did the IOM record on the US–Mexico border in 2022?', a: '686, the deadliest land route in the world.', s: [5] },
    { q: 'How many unauthorized immigrants lived in the USA in 2023, and where did most of the recent growth come from?', a: 'A record 14 million; most of the growth came from countries other than Mexico.', s: [2] },
    { q: 'What share of H-2A farm-work visas went to Mexicans in 2024?', a: 'About 90.6%.', s: [9] },
    { q: 'How many Border Patrol apprehensions were there at the south-west border in the 2025 fiscal year?', a: 'About 237,500, the fewest since 1970.', s: [6, 15] }
  ],
  exam: {
    q: 'For a named example of an international migration, describe the push and pull factors and evaluate how the migration has been managed. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer: named origin and destination; push and pull factors developed with detail; several strategies explained and evaluated (what worked, what did not, for whom), including a sustainable one.'],
      ['Level 2 (4–5 marks)', 'Developed points on the factors and on management with some place detail, but evaluation is limited or only one side of the migration is covered.'],
      ['Level 1 (1–3 marks)', 'Simple statements, such as “they want jobs” or “they built a wall”, with little or no place detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Many Mexicans migrate from Mexico to the USA, where they are the largest immigrant group, 22% of all immigrants in 2024, most living in California and Texas.<p>A major push factor is cartel violence: Reuters reported in 2023 that turf wars between cartels, for example in Chiapas, drove record numbers of families to the border. The main pull factor is work, especially on farms; H-2A farm-work visas rose from about 74,000 in 2013 to about 310,000 in 2023, and Mexicans received about 90.6% of them in 2024. Family networks already in the USA also attract migrants. When the pull weakened after the 2008 recession, the flow reversed: from 2009 to 2014 there was a net loss of 140,000 Mexicans from the USA.</p><p>The USA manages the migration mainly by enforcement. Border apprehensions fell to about 237,500 in the 2025 fiscal year, the fewest since 1970, which met the government’s aim. However, it does not remove the push factors, and the border remains dangerous: the IOM recorded 686 deaths there in 2022. Policies such as Remain in Mexico leave asylum seekers waiting in unsafe border cities. A more sustainable strategy is the H-2A temporary visa, which lets workers earn legally on US farms and return home, meeting US labour needs and supporting Mexican families safely. Its weakness is that it only covers seasonal farm work. Mexico supports returning deportees through México te abraza, with transport and a small support payment.</p><p>Overall, enforcement has cut crossings, but legal routes work better for both countries and for the migrants.</p>'
  },
  sources: [
    { t: 'Mexican Immigrants in the United States', org: 'Migration Policy Institute', url: 'https://www.migrationpolicy.org/article/mexican-immigrants-united-states', date: '2026' },
    { t: 'More Mexicans Leaving Than Coming to the U.S.', org: 'Pew Research Center', url: 'https://www.pewresearch.org/race-and-ethnicity/2015/11/19/more-mexicans-leaving-than-coming-to-the-u-s/', date: '2015-11' },
    { t: 'U.S. Unauthorized Immigrant Population Reached a Record 14 Million in 2023', org: 'Pew Research Center', url: 'https://www.pewresearch.org/race-and-ethnicity/2025/08/21/u-s-unauthorized-immigrant-population-reached-a-record-14-million-in-2023/', date: '2025-08' },
    { t: 'Remittances to Mexico post biggest decline in 16 years (Banco de México figures)', org: 'Mexico News Daily', url: 'https://mexiconewsdaily.com/news/remittance-biggest-decline-in-16-years/', date: '2026-02' },
    { t: 'Rise in Mexican cartel violence drives record migration to the US', org: 'The Star (Reuters)', url: 'https://thestar.com.my/news/world/2023/12/15/rise-in-mexican-cartel-violence-drives-record-migration-to-the-us', date: '2023-12' },
    { t: 'US-Mexico Border World’s Deadliest Migration Land Route', org: 'International Organization for Migration (IOM)', url: 'https://www.iom.int/news/us-mexico-border-worlds-deadliest-migration-land-route', date: '2023-09' },
    { t: 'Trump admin announces fewest border apprehensions since 1970', org: 'Fox News (CBP figures)', url: 'https://www.foxnews.com/us/trump-admin-announces-fewest-border-apprehensions-since-1970', date: '2025-10' },
    { t: 'Trump ends CBP One, a Biden-era border app that gave legal entry to nearly 1 million migrants', org: 'NBC Chicago (Associated Press)', url: 'https://www.nbcchicago.com/news/national-international/trump-ends-cbp-one-a-biden-era-border-app-that-gave-legal-entry-to-nearly-1-million-migrants/3651499/', date: '2025-01' },
    { t: 'H-2A Visa Program report (GAO-25-106389)', org: 'US Government Accountability Office', url: 'https://www.gao.gov/products/GAO-25-106389', date: '2025' },
    { t: 'H-2A visa category explainer', org: 'USAFacts (US State Department figures)', url: 'https://usafacts.org/explainers/what-is-a-visa/visa-category/h-2a/', date: '2025' },
    { t: 'Mexico at a Crossroads Once More: Emigration Levels Off as Transit Migration and Immigration Rise', org: 'Migration Policy Institute', url: 'https://www.migrationpolicy.org/journal/country-profile/mexico-crossroads-once-more-emigration-levels-transit-migration-and', date: '2024-05' },
    { t: 'Segob: más de 203 mil repatriados con ‘México te Abraza’', org: 'Vanguardia (Mexican Interior Ministry figures)', url: 'https://vanguardia.com.mx/noticias/mexico/segob-mas-de-203-mil-repatriados-con-mexico-te-abraza-GL20093005', date: '2026' },
    { t: 'México da apoyos de 2,000 pesos, chips de internet y afilia a IMSS a repatriados', org: 'Expansión Política', url: 'https://politica.expansion.mx/mexico/2025/05/09/mexico-da-apoyos-de-2-000-pesos-chips-de-internet-y-afilia-a-imss-a-repatriados', date: '2025-05' },
    { t: 'Trump is bringing back his ‘Remain in Mexico’ policy', org: 'NPR', url: 'https://www.npr.org/2025/01/20/g-s1-43814/trump-is-bringing-back-his-remain-in-mexico-policy', date: '2025-01' },
    { t: 'Exodus from Aguililla', org: 'Mexico News Daily', url: 'https://mexiconewsdaily.com/news/exodus-from-aguililla/', date: '' },
    { t: 'Sep 25 Border Brief', org: 'House Committee on Homeland Security', url: 'https://homeland.house.gov/wp-content/uploads/2025/11/Sep-25-Border-Brief.pdf', date: '2025-11' }
  ],
  checked: 'Checked 2026-12-13: 24 claims checked; removed the unsourced 11.7 million peak, 4.3 million unauthorized Mexicans, 92% Mexican and 97% male H-2A shares and India remittance ranking; apprehensions given as about 237,500 (237,538–237,565); Segob repatriation total reworded to more than 203,000; added the House Homeland Security border brief.; leftovers checked 2026-12-13 (Reuters Chiapas and MPI claims confirmed; Aguililla letters kept without the unconfirmed 2025 date)'
};

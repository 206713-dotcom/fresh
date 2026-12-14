// Case study: Tubbataha Reefs Natural Park, Philippines (coral reef, 2.3.8).
GEO.cases['reef-tubbataha'] = {
  facts: [
    { k: 'Location', v: 'Two atolls and Jessie Beazley Reef in the middle of the Sulu Sea, Palawan province, Philippines', s: [3, 4] },
    { k: 'Area', v: '97,030 hectares, all a no-take zone (Republic Act 10067, 2010)', s: [3, 4] },
    { k: 'World Heritage', v: 'Listed by UNESCO in 1993; extended in 2009', s: [0, 4] },
    { k: 'Coral', v: 'About 360 species, almost 90% of the coral species found in the Philippines', s: [1, 2] },
    { k: 'Fish', v: 'Estimates range from about 600 to 700 species', s: [1, 2] },
    { k: 'Other wildlife', v: 'Nesting green and hawksbill turtles; seven breeding seabird species', s: [1, 2] },
    { k: 'Diving season', v: 'About mid-March to mid-June, by liveaboard boat only', s: [6] },
    { k: 'Bleaching, 2024', v: 'Bleached hard coral cover from 0.04% to 43% per site (5–7 m deep)', s: [1] }
  ],
  parts: [
    { h: 'Why the coral reef is important', items: [
      { t: 'It is one of the richest reefs in the Philippines, an MIC: about 360 coral species (almost 90% of the country’s total) and an estimated 600 to 700 species of fish.', s: [1, 2] },
      { t: 'Green turtles (endangered) and hawksbill turtles (critically endangered) nest and feed there, and it is the only site in the Philippines of global importance for seabirds, with seven breeding species.', s: [1, 2] },
      { t: 'It sits in the middle of the Sulu Sea, so currents carry fish and other larvae from its reefs across the whole sea. UNESCO says this helps support fisheries outside the park.', s: [0, 2] },
      { t: 'It is a scientific benchmark. After over 25 years without fishing, IUCN says its reef biomass per area is higher than any other reef in the Philippines.', s: [1] },
      { t: 'A study of Philippine marine protected areas found fish biomass inside local reserves was only about 20% of Tubbataha’s level, and about 11% outside them.', s: [9] },
      { t: 'It earns money from diving tourism: visitors pay a conservation fee, which helps pay for the park’s management.', s: [6] }
    ] },
    { h: 'Threats to the coral reef', items: [
      { t: 'Rising sea temperatures cause bleaching. In 2024 bleached hard coral cover ranged from 0.04% to 43% at different sites (5–7 m deep), and IUCN’s 2025 assessment rates the threats to the site as a high concern.', s: [1] },
      { t: 'Illegal fishing by people from mainland Palawan and the Visayas still happens, mostly on the park’s outer edges, where surveillance is difficult. IUCN says illegal fishing by foreign vessels is potentially more serious.', s: [1] },
      { t: 'On 8 April 2013 the Chinese fishing vessel Min Long Yu ran aground on the reef carrying the carcasses of pangolins. Twelve Chinese fishermen were convicted in August 2014.', s: [7, 8] },
      { t: 'In January 2013 the US Navy minesweeper USS Guardian ran aground, damaging about 2,345 m² of reef. In 2015 the United States paid the Philippines PhP 87 million (about US$1.97 million).', s: [5, 10, 13] },
      { t: 'Floating rubbish and debris from ships in the Sulu Sea wash into the park.', s: [1] }
    ] },
    { h: 'The strategies and techniques used to protect and manage the coral reef; including sustainable', items: [
      { t: '<b>A no-take marine park (sustainable).</b> The Tubbataha Reefs Natural Park Act (Republic Act 10067, April 2010) protects all 97,030 hectares, gave the park a permanent management board and steeper penalties. Because the reef is left to recover, its larvae restock fisheries across the Sulu Sea.', s: [0, 3, 4] },
      { t: '<b>Rangers and patrols.</b> Park rangers patrol the reef, partly paid for by visitor fees. The site is remote, so surveillance of its outer edges is difficult and illegal fishing there continues.', s: [1, 6] },
      { t: '<b>User fees (sustainable).</b> Divers pay a conservation fee (PhP 3,000, with half off for repeat visits, in the Ramsar case study; the current rate may differ). The money pays for law enforcement, education and ranger training, so tourism funds the reef’s protection.', s: [6] },
      { t: '<b>Sharing benefits.</b> A share of the conservation fees (10%, according to the Ramsar case study) goes to livelihood projects in the municipality of Cagayancillo, so local people gain from protection.', s: [6, 11] },
      { t: '<b>Fines for damage.</b> The law sets fines for each square metre of reef damaged. This is why the US paid for the USS Guardian grounding and why the Min Long Yu crew were prosecuted.', s: [5, 8, 10] },
      { t: '<b>Banning single-use plastics.</b> In 2019 the park’s management board banned single-use plastics such as bottles, straws and polystyrene cups, the first such ban in a nationally protected marine area in the Philippines.', s: [12] },
      { t: '<b>Evaluation.</b> Protection has worked well: fish biomass is the highest of any Philippine reef, and IUCN rates the outlook as good with some concerns. But fees and patrols cannot stop sea water warming, so bleaching remains the greatest risk.', s: [1, 9] }
    ] }
  ],
  recall: [
    { q: 'How large is Tubbataha Reefs Natural Park?', a: '97,030 hectares.', s: [3, 4] },
    { q: 'Which law protects the park, and when was it signed?', a: 'Republic Act 10067, the Tubbataha Reefs Natural Park Act, April 2010.', s: [3, 4] },
    { q: 'When did it become a World Heritage Site?', a: '1993 (extended in 2009).', s: [0, 4] },
    { q: 'How many coral species does it have?', a: 'About 360, almost 90% of the Philippines’ coral species.', s: [1, 2] },
    { q: 'Which ship ran aground on the reef in 2013 and how much did the US pay?', a: 'USS Guardian; PhP 87 million, about US$1.97 million (2015).', s: [5, 10, 13] },
    { q: 'What range of bleached hard coral cover was found in 2024?', a: '0.04% to 43% per site.', s: [1] },
    { q: 'When did the park ban single-use plastics?', a: '2019.', s: [12] }
  ],
  exam: {
    q: 'For a named example of a coral reef, explain why it is important and evaluate the strategies used to protect and manage it. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Detailed, place-specific reasons and strategies, with figures and names from the example, and a clear evaluation of how well the strategies work (what succeeds, what does not, and why), including a sustainable strategy.'],
      ['Level 2 (4–5 marks)', 'Developed points about importance and strategies, with some reference to the named reef, and some evaluation, though it may be one-sided or general.'],
      ['Level 1 (1–3 marks)', 'Simple statements about importance or strategies that could apply to any reef; no real evaluation.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Tubbataha Reefs Natural Park lies in the middle of the Sulu Sea in the Philippines, an MIC. It is important because it has about 360 coral species, almost 90% of the country’s total, and an estimated 600 to 700 fish species. Endangered green turtles and critically endangered hawksbill turtles nest there. Because it is central in the Sulu Sea, currents carry its fish larvae across the sea, which UNESCO says helps support fisheries beyond the park. It has been a World Heritage Site since 1993.<br><br>The main strategy is a no-take zone. The 2010 Tubbataha Reefs Natural Park Act protects all 97,030 hectares and set heavy fines for damage. This is sustainable because the reef recovers while the fish it produces restock fishing grounds elsewhere. It has worked: IUCN says its reef biomass is higher than any other reef in the Philippines. Rangers patrol it, paid for partly by divers’ conservation fees, so tourism funds protection, and a share of the fees (10%) goes to livelihood projects in the municipality of Cagayancillo. Fines also work: the US paid about US$1.97 million after USS Guardian ran aground in 2013. The park also banned single-use plastics in 2019.<br><br>However, the strategies have limits. The reef is remote, so illegal fishing still happens on its edges, and fees and patrols cannot stop warming seas. In 2024 bleached coral cover reached 43% at some sites, so climate change remains the biggest threat.'
  },
  sources: [
    { t: 'Tubbataha Reefs Natural Park', org: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/653/', date: '2009' },
    { t: 'Tubbataha Reefs Natural Park: Conservation Outlook Assessment', org: 'IUCN World Heritage Outlook', url: 'https://worldheritageoutlook.iucn.org/node/1062', date: '2025' },
    { t: 'Tubbataha Reefs Natural Park: nomination for extension', org: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/uploads/nominations/653bis.pdf', date: '2009' },
    { t: 'New law protects Tubbataha', org: 'The Philippine Star', url: 'https://www.philstar.com/other-sections/the-good-news/2010/04/11/565046/new-law-protects-tubbataha', date: '2010-04' },
    { t: 'In The Know: Tubbataha Reefs', org: 'Philippine Daily Inquirer', url: 'https://globalnation.inquirer.net/?p=61825', date: '' },
    { t: 'U.S. Pays the Philippines Nearly $2 Million in Damages Over USS Guardian Grounding', org: 'gCaptain', url: 'https://gcaptain.com/navy-fined-damage-protected-reef/', date: '' },
    { t: 'A Ramsar Case Study on Tourism and Wetlands: Tubbataha Reefs Natural Park', org: 'Ramsar Convention Secretariat', url: 'https://www.ramsar.org/sites/default/files/documents/pdf/case_studies_tourism/Philippines/Philippines_Tubbataha_EN-.pdf', date: '' },
    { t: 'Chinese boat ‘damaged’ Philippine coral reef', org: 'Al Jazeera', url: 'https://www.aljazeera.com/amp/news/2013/5/4/chinese-boat-damaged-philippine-coral-reef', date: '2013-05' },
    { t: '12 Chinese poachers get up to 12 years', org: 'The Philippine Star', url: 'https://www.philstar.com/headlines/2014/08/06/1354353/12-chinese-poachers-get-12-years', date: '2014-08' },
    { t: 'Effectiveness of small locally-managed marine protected areas for coral reef fisheries management in the Philippines', org: 'De La Salle University', url: 'https://animorepository.dlsu.edu.ph/faculty_research/11475', date: '' },
    { t: 'US pays P87 M for Tubbataha damage', org: 'The Philippine Star', url: 'https://www.philstar.com/headlines/2015/02/19/1425359/us-pays-p87-m-tubbataha-damage', date: '2015-02' },
    { t: 'Philippines: user fees for Tubbataha Reefs Natural Park', org: 'Convention on Biological Diversity', url: 'https://www.cbd.int/financial/fiscalenviron/philippines-fiscalfee.pdf', date: '' },
    { t: 'Oceana lauds single-use plastic ban in Tubbataha Natural Park', org: 'Philippine Daily Inquirer', url: 'https://newsinfo.inquirer.net/1842167/for-posting-edited-oceana-lauds-single-use-plastic-ban-in-tubbataha-reefs-natural-park', date: '2023-10' },
    { t: 'Statement on US government compensation for Tubbataha Reef', org: 'Department of Foreign Affairs, Republic of the Philippines', url: 'https://dfa.gov.ph/index.php/newsroom/dfa-releases/5418-statement-on-us-government-compensation-for-tubbataha-reef', date: '2015' }
  ],
  checked: 'Checked 2026-12-13: 34 claims checked; USS Guardian damage corrected to about 2,345 m² and payment to PhP 87 million (DFA source added), Cagayancillo share corrected from 7% to 10% (Ramsar), hawksbill corrected to critically endangered, IUCN threat wording and plastic-ban source title corrected.; leftovers checked 2026-12-13'
};

// Case study: the coral reefs of Raja Ampat, Indonesia (2.3.8, a coral reef)
GEO.cases['reef-raja-ampat'] = {
  facts: [
    { k: 'Place', v: 'Raja Ampat, an archipelago off the Bird’s Head of New Guinea in eastern Indonesia (an MIC), in the Coral Triangle; main islands Waigeo, Batanta, Salawati and Misool', s: [0, 23] },
    { k: 'Corals', v: 'About 600 species of hard coral in the Bird’s Head Seascape, roughly 75% of the world’s known species (WWF); surveys in Raja Ampat itself have recorded 574', s: [0, 1] },
    { k: 'Fish', v: 'More than 1,700 species of reef fish, according to marine biologist Mark Erdmann (2026)', s: [2] },
    { k: 'Protected areas', v: 'A marine protected area network of about 2 million hectares; the whole regency declared a shark and ray sanctuary in 2012', s: [7, 6] },
    { k: 'Cruise ship', v: 'The Caledonian Sky ran aground on 4 March 2017, damaging 18,882 m² of reef, 13,270 m² of it destroyed (Indonesian government)', s: [3, 4] },
    { k: 'Entry fee', v: 'An environmental service fee for every visitor, first set at Rp 1,000,000 for foreigners and Rp 500,000 for Indonesians, valid for a year', s: [13] },
    { k: 'Nickel mining', v: 'Four of five nickel mining permits revoked on 10 June 2025; Gag Island’s mine kept its permit', s: [17, 18] },
    { k: 'UNESCO', v: 'UNESCO Global Geopark from May 2023; UNESCO biosphere reserve from 2025', s: [23, 24] }
  ],
  parts: [
    { h: 'Why the coral reef is important', items: [
      { t: '<b>Biodiversity.</b> Raja Ampat lies in the Coral Triangle, the area with the richest marine life on Earth. The Bird’s Head Seascape around it has about 600 species of hard coral, roughly 75% of all known species, and Raja Ampat has more than 1,700 species of reef fish.', s: [0, 2] },
      { t: '<b>Manta rays and sharks.</b> Its waters are home to reef manta rays: almost all their known feeding and cleaning sites lie inside the protected area network, and their numbers rose by up to 10.7% a year from 2009 to 2019.', s: [7, 8] },
      { t: '<b>Food and income for local people.</b> Most villages are small coastal communities that fish the reefs, and customary rules (sasi) decide when and where each area can be fished.', s: [10, 12] },
      { t: '<b>Tourism.</b> The reefs draw divers and snorkellers from around the world, and every visitor pays an environmental service fee that helps pay for conservation; the area was made a UNESCO Global Geopark in 2023.', s: [13, 23] },
      { t: '<b>A possible refuge.</b> Coral cover has stayed fairly steady for two decades and the reefs escaped the worst bleaching that hit other Indo-Pacific reefs, so scientists are testing which of its corals best survive heat.', s: [22] }
    ] },
    { h: 'Threats to the coral reef', items: [
      { t: '<b>Destructive fishing and overfishing.</b> Overfishing and destructive methods are named as the main threats. Outside fishers, some working with local people, have used bombs, poison (potassium cyanide) and compressor diving.', s: [12, 10] },
      { t: '<b>Ship groundings.</b> On 4 March 2017 the cruise ship Caledonian Sky ran aground on Crossover Reef at low tide. The Indonesian government said 18,882 m² of reef was damaged, 13,270 m² of it totally destroyed, twelve times the first estimate.', s: [3, 4] },
      { t: '<b>Mining.</b> Nickel mining on small islands threatens the reefs around them. Greenpeace said it had already cleared more than 500 hectares of forest and native plants on Gag, Kawe and Manuran islands before most permits were revoked in June 2025.', s: [17, 18] },
      { t: '<b>Warmer seas.</b> In December 2024 a significant bleaching event hit parts of Raja Ampat, especially in the north, while other areas were barely touched.', s: [21, 22] },
      { t: '<b>Tourism itself.</b> More boats, divers and anchors put pressure on popular reefs, and the 2017 grounding showed how much damage one ship can do.', s: [3, 16] }
    ] },
    { h: 'The strategies and techniques used to protect and manage the coral reef; including sustainable', items: [
      { t: '<b>Marine protected areas.</b> A network of about 2 million hectares has zones where fishing is banned or limited. Results: reef manta rays increased by up to 10.7% a year from 2009 to 2019 in Dampier Strait and South East Misool, and fish biomass at Misool rose by an average of 250% after 2007.', s: [7, 8, 9] },
      { t: '<b>Shark and ray sanctuary.</b> In 2012 the whole regency was declared a shark and ray sanctuary, banning all shark and ray fishing.', s: [6] },
      { t: '<b>Community management: sasi (sustainable).</b> Villages close areas to fishing for a set time and limit the size and number of animals caught, so stocks can recover. It is sustainable because local people manage their own reefs and keep both the fish and their food supply. Evaluation: where people are involved they uphold the rules, but small canoes cannot stop outsiders in faster boats.', s: [10, 12] },
      { t: '<b>Visitor fees (sustainable).</b> Every tourist pays an environmental service fee, first set at Rp 1,000,000 for foreigners and Rp 500,000 for Indonesians, and fees were raised again in 2026 to support conservation and communities. Evaluation: income collapsed when tourists stopped coming: in 2021 only 1,050 foreign and 618 Indonesian visitors came, paying 985 million rupiah, and critics say the benefits are not shared fairly.', s: [13, 14, 15] },
      { t: '<b>A trust fund.</b> In February 2017 the Blue Abadi Fund raised US$23 million for the Bird’s Head Seascape, to give about US$1.4 million a year in grants to local groups once fully funded, so conservation does not depend only on tourists.', s: [19, 20] },
      { t: '<b>Penalties and laws.</b> After the grounding Indonesia sought compensation from the ship’s operator, but reef restoration was held up while talks with its insurer went on. In June 2025 the government revoked four of five nickel mining permits after a public outcry, though Gag Island’s mine continues.', s: [5, 17, 18] }
    ] }
  ],
  recall: [
    { q: 'About what share of the world’s known hard coral species are found in the Bird’s Head Seascape?', a: 'About 75% (about 600 species).', s: [0] },
    { q: 'How large is Raja Ampat’s marine protected area network?', a: 'About 2 million hectares.', s: [7] },
    { q: 'When was Raja Ampat declared a shark and ray sanctuary?', a: '2012.', s: [6] },
    { q: 'Which cruise ship ran aground in March 2017, and how much reef was damaged?', a: 'The Caledonian Sky; 18,882 m², of which 13,270 m² was destroyed.', s: [3, 4] },
    { q: 'How fast did reef manta ray numbers grow from 2009 to 2019?', a: 'By up to 10.7% a year.', s: [7] },
    { q: 'How much did the Blue Abadi Fund raise in 2017?', a: 'US$23 million.', s: [19] },
    { q: 'How many nickel mining permits were revoked in June 2025?', a: 'Four of five.', s: [17] }
  ],
  exam: {
    q: 'For a named example of a coral reef, explain why it is important, describe the threats to it and evaluate the strategies used to protect and manage it. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer. Importance and threats are developed with accurate detail, and strategies are evaluated: what worked, what did not, and for whom. A sustainable strategy is identified and explained.'],
      ['Level 2 (4–5 marks)', 'Developed points on importance, threats and strategies, with some place detail, but evaluation is limited or one part is thin.'],
      ['Level 1 (1–3 marks)', 'Simple statements about reefs that could apply anywhere; no named place or detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Raja Ampat in eastern Indonesia lies in the Coral Triangle. The Bird’s Head Seascape around it has about 600 species of hard coral, roughly 75% of the world’s known species, and Raja Ampat has more than 1,700 species of reef fish and important manta ray sites. Local villages depend on the reefs for fish, and divers from around the world bring income. The reefs face several threats. Outside fishers have used bombs and cyanide. In 2017 the cruise ship Caledonian Sky ran aground and damaged 18,882 m² of reef. Nickel mining cleared more than 500 hectares of forest on islands such as Gag and Kawe, and in December 2024 parts of the reefs bleached in warm water. To protect them, a network of marine protected areas of about 2 million hectares bans or limits fishing, and in 2012 the whole regency became a shark and ray sanctuary. This has worked: manta numbers rose by up to 10.7% a year between 2009 and 2019, and fish biomass at Misool rose by about 250%. Villages also use sasi, closing areas to fishing for a time so stocks recover. This is sustainable because local people manage the reefs and keep their food supply, but they struggle to stop outsiders in faster boats. Every tourist pays an environmental service fee to fund conservation, but in 2021 only about 1,700 visitors came, so this money is unreliable; the US$23 million Blue Abadi Fund gives steadier funding. In 2025 four of five nickel permits were revoked, but the Gag Island mine continues, so mining is still a risk.'
  },
  sources: [
    { t: 'Raja Ampat, Indonesia', org: 'WWF', url: 'https://wwf.panda.org/knowledge_hub/where_we_work/coraltriangle/coraltrianglefacts/places/rajaampatindonesia' },
    { t: 'Integrated management plan, Raja Ampat (reef resilience case study)', org: 'Reef Resilience Network (The Nature Conservancy)', url: 'https://www.reefresilience.org/pdf/IMP-RajaAmpat-Sep11.pdf', date: '2011-09' },
    { t: 'Ocean protections clash with mining pressure in Indonesia’s most diverse marine ecosystem', org: 'Associated Press (via WTOP)', url: 'https://wtop.com/animals-pets/2026/04/ocean-protections-clash-with-mining-pressure-in-indonesias-most-diverse-marine-ecosystem/', date: '2026-04' },
    { t: 'Cruise ship wrecks one of Indonesia’s best coral reefs', org: 'Mongabay', url: 'https://news.mongabay.com/2017/03/cruise-ship-wrecks-one-of-indonesias-best-coral-reefs/', date: '2017-03' },
    { t: 'Damage to Raja Ampat 12 times higher than previously thought', org: 'Mongabay', url: 'https://news.mongabay.com/2017/03/damage-to-raja-ampat-12-times-higher-than-previously-thought/', date: '2017-03' },
    { t: 'Restoration of shattered coral reef at Raja Ampat on hold', org: 'Mongabay', url: 'https://news.mongabay.com/2017/06/restoration-of-shattered-coral-reef-at-raja-ampat-on-hold/', date: '2017-06' },
    { t: 'Coral Reefs (2020): study of sharks and rays in Raja Ampat after the 2012 sanctuary', org: 'Springer Nature (Coral Reefs journal)', url: 'https://link.springer.com/article/10.1007/s00338-020-02020-7', date: '2020' },
    { t: 'Reef manta rays are in decline globally, but new research finds one place in Indonesia where these charismatic rays are thriving', org: 'The Conversation', url: 'https://theconversation.com/reef-manta-rays-are-in-decline-globally-but-new-research-finds-one-place-in-indonesia-where-these-charismatic-rays-are-thriving-194366', date: '2022-11' },
    { t: 'Strong marine protected areas credited with manta ray surge in Indonesia', org: 'Mongabay', url: 'https://news.mongabay.com/2022/12/strong-marine-protected-areas-credited-with-manta-ray-surge-in-indonesia/', date: '2022-12' },
    { t: 'Raja Ampat, Indonesia', org: 'CNN Travel', url: 'https://amp.cnn.com/cnn/travel/article/raja-ampat-indonesia-cmd' },
    { t: 'Women and sasi', org: 'The Nature Conservancy', url: 'https://www.nature.org/en-us/about-us/where-we-work/asia-pacific/indonesia/stories-in-indonesia/women-and-sasi/' },
    { t: 'Destructive fishing and sasi in Raja Ampat (Jurnal Manajemen Hutan Tropika)', org: 'IPB University', url: 'https://journal.ipb.ac.id/index.php/jmht/article/download/8446/6712', date: '2014' },
    { t: 'Innovative Study Examines Whether Marine-Protected Areas Can Save Fishermen as Well as Fish', org: 'Scientific American', url: 'https://www.scientificamerican.com/article/innovative-study-examines-marine-protected-arears-can-save-fisherman/' },
    { t: 'Raja Ampat environmental service fee for tourists', org: 'Antara News', url: 'https://en.antaranews.com/news/110639/homepage-v2.html' },
    { t: 'Raja Ampat raises tourism fees to support conservation and communities', org: 'TTG Asia', url: 'https://www.ttgasia.com/2026/01/20/raja-ampat-raises-tourism-fees-to-support-conservation-and-communities/', date: '2026-01' },
    { t: 'Finding the balance', org: 'Bangkok Post (via PressReader)', url: 'https://www.pressreader.com/thailand/bangkok-post/20220509/282501482217506', date: '2022-05' },
    { t: 'Financing marine conservation tourism: governing entrance fees in Raja Ampat, Indonesia', org: 'Wageningen University and Research', url: 'https://research.wur.nl/en/publications/financing-marine-conservation-tourism-governing-entrance-fees-in-/', date: '2017' },
    { t: 'Indonesia halts most nickel mining in Raja Ampat but allows one controversial permit', org: 'Mongabay', url: 'https://news.mongabay.com/2025/06/indonesia-halts-most-nickel-mining-in-raja-ampat-but-allows-one-controversial-permit/', date: '2025-06' },
    { t: 'Indonesia revokes nickel mining permits in Raja Ampat', org: 'Fortune', url: 'https://fortune.com/asia/2025/06/10/indonesia-revokes-nickel-mining-permits-raja-ampat/', date: '2025-06' },
    { t: 'Indonesia raises US$23 million to conserve Bird’s Head Seascape', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/news/2017/02/24/indonesia-raises-us23-million-to-conserve-birds-head-seascape', date: '2017-02' },
    { t: 'Blue Abadi: what it funds', org: 'Bird’s Head Seascape', url: 'https://birdsheadseascape.com/blue-abadi/what-it-funds' },
    { t: 'Warming waters trigger coral bleaching in areas of Raja Ampat', org: 'Bird’s Head Seascape', url: 'https://birdsheadseascape.com/diving/warming-waters-trigger-coral-bleaching-in-areas-of-raja-ampat/' },
    { t: 'Stress-Testing Corals to Find Raja Ampat’s Most Resilient Reefs', org: 'The Nature Conservancy blog', url: 'https://blog.nature.org/2026/01/04/stress-testing-corals-to-find-raja-ampats-most-resilient-reefs/', date: '2026-01' },
    { t: 'UNESCO tetapkan Kabupaten Raja Ampat sebagai Global Geopark', org: 'Antara News Papua Barat', url: 'https://papuabarat.antaranews.com/berita/33591/unesco-tetapkan-kabupaten-raja-ampat-sebagai-global-geopark', date: '2023' },
    { t: 'Just as Raja Ampat fetches UNESCO biosphere reserve title, nickel mining looms', org: 'Mongabay', url: 'https://news.mongabay.com/2025/10/just-as-raja-ampat-fetches-unesco-biosphere-reserve-title-nickel-mining-looms/', date: '2025-10' }
  ],
  checked: ''
};

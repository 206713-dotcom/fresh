// Case study: the coral reefs of Raja Ampat, Indonesia (2.3.8, a coral reef)
GEO.cases['reef-raja-ampat'] = {
  facts: [
    { k: 'Place', v: 'Raja Ampat, an archipelago off the Bird’s Head of New Guinea in eastern Indonesia (an MIC), in the Coral Triangle; main islands Waigeo, Batanta, Salawati and Misool', s: [0, 19] },
    { k: 'Corals', v: 'About 600 species of hard coral in the Bird’s Head Seascape, roughly 75% of the world’s known species (WWF)', s: [0] },
    { k: 'Fish', v: 'More than 1,700 species of fish, according to marine biologist Mark Erdmann (2026)', s: [2] },
    { k: 'Protected areas', v: 'A marine protected area network of about 2 million hectares, including 45% of Raja Ampat’s reefs, seagrass beds and mangroves; a 2012 regency law made all its 46,000 km² of sea a shark and manta ray sanctuary', s: [1, 6] },
    { k: 'Cruise ship', v: 'The Caledonian Sky ran aground on 4 March 2017, damaging 18,882 m² of reef, 13,270 m² of it totally destroyed (joint survey by the Indonesian government and the insurer)', s: [3, 4] },
    { k: 'Entry fee', v: 'Every visitor pays fees that fund conservation: provincial and national charges came to 700,000 rupiah for foreigners and 425,000 rupiah for Indonesians in January 2026, when the regency raised its own fee on top of them', s: [12] },
    { k: 'Nickel mining', v: 'Four of five nickel mining permits revoked on 10 June 2025; Gag Island’s mine kept its permit', s: [13, 14] },
    { k: 'UNESCO', v: 'UNESCO Global Geopark from May 2023; UNESCO biosphere reserve from September 2025', s: [19, 20] }
  ],
  parts: [
    { h: 'Why the coral reef is important', items: [
      { t: '<b>Biodiversity.</b> Raja Ampat lies in the Coral Triangle, the area with the richest marine life on Earth. The Bird’s Head Seascape around it has about 600 species of hard coral, roughly 75% of all known species, and Raja Ampat has more than 1,700 species of fish.', s: [0, 2] },
      { t: '<b>Manta rays.</b> Its waters are home to reef manta rays, a species listed as Vulnerable: from 2009 to 2019 their numbers rose by 3.9% a year in Dampier Strait and 10.7% a year in South East Misool.', s: [7, 8] },
      { t: '<b>Food and income for local people.</b> Coastal villages fish the reefs, and a customary practice (sasi) opens and closes areas to fishing.', s: [9, 10] },
      { t: '<b>Tourism.</b> The reefs draw divers and snorkellers from around the world, and every visitor pays an environmental service fee that helps pay for conservation and communities; the area was made a UNESCO Global Geopark in 2023.', s: [12, 19] },
      { t: '<b>A possible refuge.</b> Coral cover has stayed fairly steady for two decades and the reefs escaped the worst bleaching that hit other Indo-Pacific reefs, so scientists are testing which of its corals best survive heat.', s: [18] }
    ] },
    { h: 'Threats to the coral reef', items: [
      { t: '<b>Destructive fishing and overfishing.</b> Studies name overfishing and destructive methods as the main threats. Outside fishers, some working with local people, have used bombs, poisons such as potassium, and diving compressors.', s: [10] },
      { t: '<b>Ship groundings.</b> On 4 March 2017 the cruise ship Caledonian Sky ran aground on a reef at low tide. A joint survey by the Indonesian government and the ship’s insurer found 18,882 m² of reef damaged, 13,270 m² of it totally destroyed: about twelve times the first estimate.', s: [3, 4] },
      { t: '<b>Mining.</b> Nickel mining on small islands threatens the reefs around them. Greenpeace said it had already cleared more than 500 hectares of forest and native plants on Gag, Kawe and Manuran islands before most permits were revoked in June 2025.', s: [13, 14] },
      { t: '<b>Warmer seas.</b> In December 2024 a significant bleaching event hit parts of Raja Ampat, especially in the north, while other areas were barely touched.', s: [17, 18] },
    ] },
    { h: 'The strategies and techniques used to protect and manage the coral reef; including sustainable', items: [
      { t: '<b>Marine protected areas.</b> A network of about 2 million hectares, including 45% of Raja Ampat’s reefs, seagrass beds and mangroves, has zones where fishing is banned or limited. Results: from 2009 to 2019 reef manta rays increased by 3.9% a year in Dampier Strait and 10.7% a year in South East Misool, and a 2024 Misool Foundation report found fish biomass in its Misool reserve had risen by 109%.', s: [7, 8, 1] },
      { t: '<b>Shark and ray sanctuary.</b> A 2012 regency law made all of Raja Ampat’s 46,000 km² of sea a shark and manta ray sanctuary, banning the catching of sharks and manta rays.', s: [6] },
      { t: '<b>Community management: sasi (sustainable).</b> Villages close areas to fishing for a set time, then open them again, so stocks can recover. It is sustainable because local people manage their own reefs and keep both the fish and their food supply. Evaluation: it depends on villagers enforcing the rules, and outsiders, sometimes working with local people, have still used destructive methods.', s: [9, 10] },
      { t: '<b>Visitor fees (sustainable).</b> Every tourist pays an environmental service fee. In January 2026 the regency raised its own fee, on top of provincial and national charges of 700,000 rupiah for foreigners and 425,000 rupiah for Indonesians, to support conservation and communities. Evaluation: the money comes from the people who use the reef, but it rises and falls with tourist numbers, so it cannot be the only source of funding.', s: [12] },
      { t: '<b>A trust fund.</b> In February 2017 the Indonesian government and conservation groups announced US$23 million for the Blue Abadi Fund for the Bird’s Head Seascape, which is expected to give about US$1.4 million a year in grants to local partners once fully funded, so conservation does not depend only on tourists.', s: [15, 16] },
      { t: '<b>Penalties and laws.</b> After the grounding Indonesia sought compensation, and reef restoration was put on hold until talks with the ship operator’s insurer were over. On 10 June 2025 the government revoked four of five nickel mining permits after a public outcry, though Gag Island’s mine continues.', s: [5, 13, 14] }
    ] }
  ],
  recall: [
    { q: 'About what share of the world’s known hard coral species are found in the Bird’s Head Seascape?', a: 'About 75% (about 600 species).', s: [0] },
    { q: 'How large is Raja Ampat’s marine protected area network?', a: 'About 2 million hectares.', s: [1] },
    { q: 'When was Raja Ampat declared a shark and ray sanctuary?', a: '2012.', s: [6] },
    { q: 'Which cruise ship ran aground in March 2017, and how much reef was damaged?', a: 'The Caledonian Sky; 18,882 m², of which 13,270 m² was destroyed.', s: [3, 4] },
    { q: 'How fast did reef manta ray numbers grow from 2009 to 2019?', a: 'By 3.9% a year in Dampier Strait and 10.7% a year in South East Misool.', s: [7, 8] },
    { q: 'How much was announced for the Blue Abadi Fund in 2017?', a: 'US$23 million.', s: [15] },
    { q: 'How many nickel mining permits were revoked in June 2025?', a: 'Four of five.', s: [13] }
  ],
  exam: {
    q: 'For a named example of a coral reef, explain why it is important, describe the threats to it and evaluate the strategies used to protect and manage it. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer. Importance and threats are developed with accurate detail, and strategies are evaluated: what worked, what did not, and for whom. A sustainable strategy is identified and explained.'],
      ['Level 2 (3–5 marks)', 'Developed points on importance, threats and strategies, with some place detail, but evaluation is limited or one part is thin.'],
      ['Level 1 (1–2 marks)', 'Simple statements about reefs that could apply anywhere; no named place or detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Raja Ampat in eastern Indonesia lies in the Coral Triangle. The Bird’s Head Seascape around it has about 600 species of hard coral, roughly 75% of the world’s known species, and Raja Ampat has more than 1,700 species of fish and important manta ray sites. Local villages depend on the reefs for fish, and divers from around the world bring income. The reefs face several threats. Outside fishers have used bombs and poison. In 2017 the cruise ship Caledonian Sky ran aground and damaged 18,882 m² of reef. Greenpeace said nickel mining cleared more than 500 hectares of forest on islands such as Gag and Kawe, and in December 2024 parts of the reefs bleached in warm water. To protect them, a network of marine protected areas of about 2 million hectares bans or limits fishing, and in 2012 the whole regency became a shark and ray sanctuary. This has worked: manta numbers in South East Misool rose by 10.7% a year between 2009 and 2019, and fish biomass in the Misool reserve rose by 109%. Villages also use sasi, closing areas to fishing for a time so stocks recover. This is sustainable because local people manage the reefs and keep their food supply, but it depends on villagers enforcing the rules against outsiders. Every tourist pays fees that fund conservation, but this money rises and falls with tourist numbers; the Blue Abadi Fund, launched with US$23 million in 2017, gives steadier funding. In 2025 four of five nickel permits were revoked, but the Gag Island mine continues, so mining is still a risk.'
  },
  sources: [
    { t: 'Raja Ampat, Indonesia', org: 'WWF', url: 'https://wwf.panda.org/knowledge_hub/where_we_work/coraltriangle/coraltrianglefacts/places/rajaampatindonesia' },
    { t: 'A marine Eden at a tipping point', org: 'The Star (Malaysia)', url: 'https://www.thestar.com.my/aseanplus/aseanplus-news/2026/05/02/a-marine-eden-at-a-tipping-point', date: '2026-05' },
    { t: 'Ocean protections clash with mining pressure in Indonesia’s most diverse marine ecosystem', org: 'Associated Press (via WTOP)', url: 'https://wtop.com/animals-pets/2026/04/ocean-protections-clash-with-mining-pressure-in-indonesias-most-diverse-marine-ecosystem/', date: '2026-04' },
    { t: 'Cruise ship wrecks one of Indonesia’s best coral reefs', org: 'Mongabay', url: 'https://news.mongabay.com/2017/03/cruise-ship-wrecks-one-of-indonesias-best-coral-reefs/', date: '2017-03' },
    { t: 'Damage to Raja Ampat 12 times higher than previously thought', org: 'Mongabay', url: 'https://news.mongabay.com/2017/03/damage-to-raja-ampat-12-times-higher-than-previously-thought/', date: '2017-03' },
    { t: 'Restoration of shattered coral reef at Raja Ampat on hold', org: 'Mongabay', url: 'https://news.mongabay.com/2017/06/restoration-of-shattered-coral-reef-at-raja-ampat-on-hold/', date: '2017-06' },
    { t: 'Raja Ampat Tetapkan 46.000 Kilometer Persegi Jadi Kawasan Perlindungan Hiu & Pari Manta', org: 'Mongabay Indonesia', url: 'https://mongabay.co.id/2013/02/21/raja-ampat-tetapkan-46-000-kilometer-persegi-jadi-kawasan-perlindungan-hiu-pari-manta/', date: '2013-02' },
    { t: 'Reef manta rays are in decline globally, but new research finds one place in Indonesia where these charismatic rays are thriving', org: 'The Conversation', url: 'https://theconversation.com/reef-manta-rays-are-in-decline-globally-but-new-research-finds-one-place-in-indonesia-where-these-charismatic-rays-are-thriving-194366', date: '2022-11' },
    { t: 'Strong marine protected areas credited with manta ray surge in Indonesia', org: 'Mongabay', url: 'https://news.mongabay.com/2022/12/strong-marine-protected-areas-credited-with-manta-ray-surge-in-indonesia/', date: '2022-12' },
    { t: 'Women and sasi', org: 'The Nature Conservancy', url: 'https://www.nature.org/en-us/about-us/where-we-work/asia-pacific/indonesia/stories-in-indonesia/women-and-sasi/' },
    { t: 'Destructive fishing and sasi in Raja Ampat (Jurnal Manajemen Hutan Tropika)', org: 'IPB University', url: 'https://journal.ipb.ac.id/index.php/jmht/article/download/8446/6712', date: '2014' },
    { t: 'Innovative Study Examines Whether Marine-Protected Areas Can Save Fishermen as Well as Fish', org: 'Scientific American', url: 'https://www.scientificamerican.com/article/innovative-study-examines-marine-protected-arears-can-save-fisherman/' },
    { t: 'Raja Ampat raises tourism fees to support conservation and communities', org: 'TTG Asia', url: 'https://www.ttgasia.com/2026/01/20/raja-ampat-raises-tourism-fees-to-support-conservation-and-communities/', date: '2026-01' },
    { t: 'Indonesia halts most nickel mining in Raja Ampat but allows one controversial permit', org: 'Mongabay', url: 'https://news.mongabay.com/2025/06/indonesia-halts-most-nickel-mining-in-raja-ampat-but-allows-one-controversial-permit/', date: '2025-06' },
    { t: 'Indonesia revokes nickel mining permits in Raja Ampat', org: 'Fortune', url: 'https://fortune.com/asia/2025/06/10/indonesia-revokes-nickel-mining-permits-raja-ampat/', date: '2025-06' },
    { t: 'Indonesia raises US$23 million to conserve Bird’s Head Seascape', org: 'The Jakarta Post', url: 'https://www.thejakartapost.com/news/2017/02/24/indonesia-raises-us23-million-to-conserve-birds-head-seascape', date: '2017-02' },
    { t: 'Blue Abadi: what it funds', org: 'Bird’s Head Seascape', url: 'https://birdsheadseascape.com/blue-abadi/what-it-funds' },
    { t: 'Warming waters trigger coral bleaching in areas of Raja Ampat', org: 'Bird’s Head Seascape', url: 'https://birdsheadseascape.com/diving/warming-waters-trigger-coral-bleaching-in-areas-of-raja-ampat/' },
    { t: 'Stress-Testing Corals to Find Raja Ampat’s Most Resilient Reefs', org: 'The Nature Conservancy blog', url: 'https://blog.nature.org/2026/01/04/stress-testing-corals-to-find-raja-ampats-most-resilient-reefs/', date: '2026-01' },
    { t: 'UNESCO tetapkan Kabupaten Raja Ampat sebagai Global Geopark', org: 'Antara News Papua Barat', url: 'https://papuabarat.antaranews.com/berita/33591/unesco-tetapkan-kabupaten-raja-ampat-sebagai-global-geopark', date: '2023' },
    { t: 'Just as Raja Ampat fetches UNESCO biosphere reserve title, nickel mining looms', org: 'Mongabay', url: 'https://news.mongabay.com/2025/10/just-as-raja-ampat-fetches-unesco-biosphere-reserve-title-nickel-mining-looms/', date: '2025-10' }
  ],
  checked: 'Checked 2026-12-14: 30 claims checked; removed the 574 coral species figure and the unsourced 2026 fee amounts (now provincial and national charges of 700,000/425,000 rupiah, January 2026); 1,700 fish species (not reef fish only); shark and manta sanctuary is a 2012 regency law over 46,000 km² (source replaced); 2 million ha and Misool 109% now cite The Star (2026); biosphere reserve dated September 2025; Blue Abadi wording matched its sources; unsourced Crossover Reef name, manta-site claim and sasi details removed.'
};

// Case study: the Louisiana coast, USA, land loss and hurricanes, 2005 to today (2.3.7)
GEO.cases['coast-louisiana'] = {
  facts: [
    { k: 'Where', v: 'The Mississippi River delta and coastal wetlands of Louisiana, on the Gulf of Mexico, USA (an HIC)', s: [0, 4] },
    { k: 'Land lost', v: 'About 4,833 km² (nearly 1,900 square miles; the state rounds it to about 2,000) from 1932 to 2016 (USGS); by 2010 about 25% of the 1932 land area had gone', s: [0, 1, 29] },
    { k: 'Rate', v: 'At recent rates, a US football field’s worth of wetland every 100 minutes; once as fast as one every 34 minutes', s: [1] },
    { k: '2005 hurricanes', v: 'Katrina and Rita turned about 217 square miles (about 560 km²) of coastal land into water', s: [5, 6] },
    { k: 'Katrina in New Orleans', v: '29 August 2005; about 80% of the city flooded, mainly because levees and floodwalls failed; about 1,400 deaths in all (1,392, National Hurricane Center, 2023)', s: [7, 23, 27] },
    { k: 'New levee system', v: 'About US$14.5 billion, completed in 2022; it held in Hurricane Ida (2021)', s: [11, 12] },
    { k: 'Master Plan', v: '2023 Coastal Master Plan: about US$50 billion of projects over 50 years (not money already set aside)', s: [8, 9] },
    { k: 'Isle de Jean Charles', v: 'Shrank from more than 22,000 acres to about 320 acres (about 98% lost); US$48.3 million federal grant to resettle its people', s: [21, 20] }
  ],
  parts: [
    { h: 'The causes and impacts of coastal erosion', items: [
      { t: '<b>Physical cause: subsidence.</b> The soft delta sediments compact and sink. A USGS scientist called subsidence the main geological process behind the land loss, and one USGS study found it averaging about 10 mm a year, against about 3 mm a year of sea level rise.', s: [2, 3] },
      { t: '<b>Human cause: levees and dams.</b> Levees along the Mississippi stop the river flooding over the delta, and dams upstream trap sediment, so the wetlands no longer get the new mud they need to keep up with subsidence and rising sea level. An LSU study found that levees now cause a growing share of the land loss.', s: [0, 4] },
      { t: '<b>Human cause: canals and oil and gas.</b> Canals were dredged through the marshes for oil and gas wells and pipelines. They let salt water in, which kills marsh plants, and pumping out oil, gas and water from underground speeds up subsidence.', s: [0, 3] },
      { t: '<b>Physical cause: hurricanes.</b> Storm surges and waves tear up marsh and wash away barrier islands. After Katrina and Rita in 2005, USGS satellite maps showed about 217 square miles of land had become water.', s: [5, 6] },
      { t: '<b>Social impacts.</b> Communities are losing the land they live on. Isle de Jean Charles, home to a Native American community, shrank from more than 22,000 acres to about 320 acres, so its people had to move.', s: [20, 21] },
      { t: '<b>Wetlands as a storm buffer.</b> Marshes and barrier islands weaken storm surges before they reach towns. As they disappear, hurricanes reach places like New Orleans with more force: in Katrina about 80% of the city flooded and, by the National Hurricane Center’s revised count of 2023, about 1,400 people (1,392) died.', s: [8, 23, 22, 27] },
      { t: '<b>Economic impacts.</b> The state’s planners expect flood damage to keep rising as land is lost: they say the 2023 Master Plan’s projects would cut expected damage by up to US$15 billion a year compared with doing nothing. Fisheries such as oysters and shrimp also depend on the right mix of salt and fresh water in the marshes.', s: [28, 18] }
    ] },
    { h: 'The strategies and techniques used to protect the coast from tropical storms and manage erosion; including sustainable', items: [
      { t: '<b>Levees and floodwalls (hard engineering).</b> After Katrina, the US Army Corps of Engineers rebuilt the Greater New Orleans Hurricane and Storm Damage Risk Reduction System, about 350 miles of levees, floodwalls and gates, for about US$14.5 billion. It was designed for a storm with a 1% chance each year and was completed in 2022.', s: [11] },
      { t: '<b>Evaluation of the levees.</b> In Hurricane Ida (2021) the system held and New Orleans escaped major flooding. But places outside it were hit hard: storm surge flooded Lafitte and LaPlace, winds wrecked homes in Houma, and about half the properties on Grand Isle were heavily damaged or destroyed. The levees protect the city, not the wider coast, and do nothing to stop land loss.', s: [12, 13, 14] },
      { t: '<b>Beach and dune restoration (soft engineering).</b> At Caminada Headland, sand dredged from Ship Shoal, about 27 miles offshore (the first time Ship Shoal sand was used), was used to restore over 13 miles of beach and dunes. Evaluation: it gives new barrier protection and habitat, but hurricanes keep washing sand from the headland into the marshes behind, so it needs topping up.', s: [15, 16, 26] },
      { t: '<b>The 2023 Coastal Master Plan.</b> It lists about US$50 billion of projects over 50 years: about half for restoring land, about US$14 billion for structures such as levees and about US$11 billion for non-structural work such as raising homes. The state says it would restore and keep hundreds of square miles of wetland and cut expected yearly damage by up to US$15 billion. Evaluation: the US$50 billion is a plan, not money set aside, so not all of it has been found.', s: [8, 9, 10, 28] },
      { t: '<b>Sediment diversion (planned as sustainable).</b> The Mid-Barataria Sediment Diversion would have let the Mississippi carry sediment into the wetlands again, rebuilding land the natural way, as the delta was built. It was cancelled in July 2025, when its cost had reached about US$3 billion, partly because the fresh water would have harmed oysters and brown shrimp. Oyster fishers welcomed the decision; environmental groups said it was a setback.', s: [17, 18, 19, 25] },
      { t: '<b>Managed retreat.</b> With US$48.3 million from the federal government, the state built The New Isle on 515 acres near Schriever, about 40 miles inland, for the people of Isle de Jean Charles. By May 2023, 34 of 37 families had moved. It is sustainable in that people move out of harm’s way for good, but it means leaving a home and a community’s land.', s: [20, 24] }
    ] }
  ],
  recall: [
    { q: 'How much land did coastal Louisiana lose from 1932 to 2016?', a: 'About 4,833 km² (nearly 1,900 square miles, often rounded to 2,000), around a quarter of its 1932 land.', s: [0, 1, 29] },
    { q: 'At recent rates, how often is a football field’s worth of wetland lost?', a: 'Every 100 minutes.', s: [1] },
    { q: 'How much land became water after Katrina and Rita in 2005?', a: 'About 217 square miles.', s: [5] },
    { q: 'What share of New Orleans flooded in Katrina?', a: 'About 80%.', s: [23] },
    { q: 'How much did the new New Orleans levee system cost?', a: 'About US$14.5 billion.', s: [11] },
    { q: 'How much are the projects in the 2023 Coastal Master Plan worth, and over how long?', a: 'About US$50 billion over 50 years.', s: [8] },
    { q: 'When was the Mid-Barataria Sediment Diversion cancelled?', a: 'July 2025.', s: [17, 18] },
    { q: 'How much has Isle de Jean Charles shrunk?', a: 'From more than 22,000 acres to about 320 acres, a loss of about 98%.', s: [21] }
  ],
  exam: {
    q: 'For a named example of a coastline affected by tropical storms, describe the causes and impacts of coastal erosion and evaluate the strategies used to manage it. [7]',
    m: 7,
    levels: [
      ['Level 3 (6–7 marks)', 'Comprehensive, place-specific answer. Causes and a range of impacts of erosion are developed with accurate detail, and strategies are evaluated: what worked, what did not, and for whom. A sustainable strategy is identified and explained.'],
      ['Level 2 (4–5 marks)', 'Developed points on causes, impacts and strategies, with some place detail, but evaluation is limited or one part is thin.'],
      ['Level 1 (1–3 marks)', 'Simple statements about erosion or coastal protection that could apply to any coast; no named place or detail.'],
      ['0 marks', 'No creditable content.']
    ],
    model: 'Coastal Louisiana in the USA, an HIC, lost about 4,833 km² of land (nearly 1,900 square miles) between 1932 and 2016, around a quarter of its 1932 area. The soft delta is subsiding, by about 10 mm a year in one USGS study, faster than the sea is rising. Levees on the Mississippi and dams upstream stop new sediment reaching the marshes, and canals dug for oil and gas let in salt water that kills marsh plants. Hurricanes speed this up: after Katrina and Rita in 2005, about 217 square miles of land had become water. The impacts are severe. Isle de Jean Charles has shrunk from more than 22,000 acres to about 320, so its community had to move. With fewer marshes to weaken storm surges, about 80% of New Orleans flooded in Katrina and about 1,400 people died. After Katrina a US$14.5 billion system of levees and floodwalls was built around New Orleans. It worked in Hurricane Ida in 2021, but towns outside it such as Lafitte flooded, so it protects the city, not the wider coast. Soft engineering such as rebuilding 13 miles of beach and dunes at Caminada Headland helps, but storms keep moving the sand. The most sustainable idea, the Mid-Barataria Sediment Diversion, would have used the river’s own sediment to rebuild land, but it was cancelled in 2025, when its cost had reached about US$3 billion, because of harm to oysters, which pleased fishers but not environmental groups. Resettling Isle de Jean Charles to The New Isle is sustainable but costly for the community. Overall, the city is better protected, but land loss continues.'
  },
  sources: [
    { t: 'Land area change in coastal Louisiana (1932 to 2016), Scientific Investigations Map 3381', org: 'US Geological Survey', url: 'https://pubs.usgs.gov/publication/sim3381', date: '2017' },
    { t: 'USGS: Louisiana’s rate of coastal wetland loss continues to slow', org: 'US Geological Survey', url: 'https://www.usgs.gov/news/national-news-release/usgs-louisianas-rate-coastal-wetland-loss-continues-slow', date: '2017' },
    { t: 'Statement of S. Jeffress Williams, coastal marine geologist, USGS Woods Hole Science Center', org: 'US Geological Survey', url: 'https://www.usgs.gov/congressional/statement-s-jeffress-williams-coastal-marine-geologist-usgs-woods-hole-science-center' },
    { t: 'A synoptic examination of causes of land loss in southern Louisiana as related to the exploitation of subsurface geologic resources', org: 'US Geological Survey', url: 'https://www.usgs.gov/publications/a-synoptic-examination-causes-land-loss-southern-louisiana-related-exploitation' },
    { t: 'New study compares human contributions to Mississippi River Delta land loss, hints at solutions', org: 'Louisiana State University', url: 'https://www.lsu.edu/mediacenter/news/2023/03/06ored_twilley_bentley_landloss_nature.php', date: '2023-03' },
    { t: 'Using Landsat, USGS reports post-Katrina and Rita land change estimates for Louisiana coast', org: 'NASA Landsat Science', url: 'https://landsat.gsfc.nasa.gov/article/using-landsat-usgs-reports-post-katrina-and-rita-land-change-estimates-for-louisiana-coast' },
    { t: 'Land area changes in coastal Louisiana after Hurricanes Katrina and Rita', org: 'US Geological Survey', url: 'https://www.usgs.gov/publications/land-area-changes-coastal-louisiana-after-hurricanes-katrina-and-rita' },
    { t: 'Hurricane Katrina anniversary', org: 'US National Weather Service, New Orleans/Baton Rouge', url: 'https://www.weather.gov/lix/katrina_anniversary' },
    { t: 'Louisiana will be at less risk from flooding in 50 years under new $50 billion coastal plan', org: 'Coastal Protection and Restoration Authority of Louisiana', url: 'https://coastal.la.gov/news/louisiana-will-be-at-less-risk-from-flooding-in-50-years-under-new-50-billion-coastal-plan', date: '2023' },
    { t: 'CPRA approve final version of 50-year, $50B plan to protect Louisiana’s eroding coastline', org: 'WWNO (New Orleans Public Radio)', url: 'https://www.wwno.org/coastal-desk/2023-04-19/cpra-approve-final-version-of-50-year-50b-plan-to-protect-louisianas-eroding-coastline', date: '2023-04' },
    { t: 'Louisiana coastal restoration set for $50B investment over 50 years', org: 'Engineering News-Record', url: 'https://www.enr.com/articles/56698-louisiana-coastal-restoration-set-for-50b-investment-over-50-years', date: '2023' },
    { t: 'Gov. Edwards joins CPRA, Army Corps to celebrate completion of the Greater New Orleans hurricane system', org: 'Coastal Protection and Restoration Authority of Louisiana', url: 'https://coastal.la.gov/news/gov-edwards-joins-cpra-army-corps-to-celebrate-completion-of-the-greater-new-orleans-hurricane-system/', date: '2022-05' },
    { t: 'New Orleans levees passed Hurricane Ida’s test, but some suburbs flooded', org: 'NPR', url: 'https://www.npr.org/2021/08/31/1032804634/new-orleans-levees-hurricane-ida-flooding', date: '2021-08' },
    { t: 'Post-Katrina levee system weathers Ida’s fierce winds, surge', org: 'Engineering News-Record', url: 'https://enr.com/articles/52321-post-katrina-levee-system-weathers-idas-fierce-winds-surge', date: '2021-08' },
    { t: 'Small Louisiana communities bear brunt of Hurricane Ida', org: 'PBS NewsHour (Associated Press)', url: 'https://www.pbs.org/newshour/nation/small-louisiana-communities-bear-brunt-of-hurricane-ida', date: '2021-08' },
    { t: 'Caminada Headland beach and dune restoration', org: 'Coastal Protection and Restoration Authority of Louisiana', url: 'https://coastal.la.gov/project/caminada-headland-beach-and-dune-restoration' },
    { t: 'Caminada Headland beach and dune restoration: construction', org: 'National Fish and Wildlife Foundation', url: 'https://www.nfwf.org/sites/default/files/2020-07/la-caminada-construction-14.pdf', date: '2020' },
    { t: 'Coastal wetlands restoration project halted in Louisiana', org: 'NPR', url: 'https://www.npr.org/2025/08/04/nx-s1-5484929/coastal-wetlands-restoration-project-halted-in-louisiana', date: '2025-08' },
    { t: 'Environmentalists lament, while oystermen celebrate, demise of Mid-Barataria diversion', org: 'Louisiana Illuminator', url: 'https://lailluminator.com/2025/07/18/environmentalists-lament-while-oystermen-celebrate-demise-of-mid-barataria-diversion/', date: '2025-07' },
    { t: 'Louisiana cancels $3 billion Deepwater Horizon-funded coastal restoration project', org: 'Fortune (Associated Press)', url: 'https://fortune.com/2025/07/17/louisiana-deepwater-horizon-3-billion-coastal-restoration-oysters/', date: '2025-07' },
    { t: 'Isle de Jean Charles Resettlement', org: 'Louisiana Office of Community Development', url: 'https://locd.la.gov/programs/isle-de-jean-charles-resettlement-project' },
    { t: 'Rising sea levels force U.S. to resettle Native American tribe', org: 'PBS NewsHour', url: 'https://www.pbs.org/newshour/nation/rising-sea-levels-force-u-s-to-resettle-native-american-tribe' },
    { t: 'Hurricane Katrina by the numbers, 20 years later', org: 'UPI', url: 'https://www.upi.com/Top_News/US/2025/08/20/Hurricane-Katrina-by-the-numbers-20-years-later/9501755710973/', date: '2025-08' },
    { t: 'How levee failures made Hurricane Katrina a bigger disaster', org: 'History.com', url: 'https://www.history.com/articles/hurricane-katrina-levee-failures' },
    { t: 'HUD smooths regulatory path for Louisiana’s climate resettlement pilot', org: 'Sabin Center for Climate Change Law, Columbia University', url: 'https://climate.law.columbia.edu/content/hud-smooths-regulatory-path-loisianas-climate-resettlement-pilot' },
    { t: 'Louisiana pulls plug on $3B sediment diversion project', org: 'Engineering News-Record', url: 'https://www.enr.com/articles/61064-louisiana-pulls-plug-on-3b-sediment-diversion-project', date: '2025-07' },
    { t: 'Caminada Headland back barrier marsh creation (BA-171) project fact sheet', org: 'LaCoast (Coastal Wetlands Planning, Protection and Restoration Act)', url: 'https://www.lacoast.gov/reports/gpfs/BA-171.pdf' },
    { t: 'Hurricane Katrina death toll drops, Hurricane Maria fatalities rise in updated federal reports', org: 'FOX Weather', url: 'https://www.foxweather.com/extreme-weather/hurricane-katrina-maria-death-toll-adjustment', date: '2023-01' },
    { t: '2023 draft coastal master plan available for review', org: 'Coastal Protection and Restoration Authority of Louisiana', url: 'https://coastal.la.gov/news/2023-draft-coastal-master-plan-available-for-review/', date: '2023-01' },
    { t: 'Land area change in coastal Louisiana from 1932 to 2010, Scientific Investigations Map 3164', org: 'US Geological Survey', url: 'https://pubs.usgs.gov/publication/sim3164', date: '2011' }
  ],
  checked: ''
};

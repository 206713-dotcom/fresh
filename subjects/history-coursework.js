const syllabusHome = 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-history-0470/';
const syllabusFiles = {
  '2026': ['2024–2026', '649636-2024-2026-syllabus.pdf'],
  '2027': ['2027–2028', '721327-2027-2028-syllabus.pdf'],
  '2028': ['2027–2028', '721327-2027-2028-syllabus.pdf'],
  '2029': ['2029–2030', '764279-2029-2030-syllabus.pdf'],
  '2030': ['2029–2030', '764279-2029-2030-syllabus.pdf']
};

export const examYears = Object.keys(syllabusFiles);

export function courseworkSyllabus(year) {
  const entry = syllabusFiles[year];
  return entry
    ? { title: 'Cambridge ' + entry[0] + ' syllabus', url: 'https://www.cambridgeinternational.org/Images/' + entry[1] }
    : { title: 'Find your exam-year syllabus on Cambridge International', url: syllabusHome };
}

// Revision prompts adapted from the 2025–7 IGCSE History Overview.
export const overviewPrompts = {
  versailles: [
    ['Why did the victors leave Versailles with different levels of satisfaction?', 'Compare French security and reparations aims with Wilson’s plans for collective security and Lloyd George’s interest in a workable European balance. Use a treaty term to show where each leader compromised.'],
    ['How much of Germany’s crisis by 1923 can be attributed to the treaty?', 'Trace the link from reparations disputes to the Ruhr occupation and passive resistance. Weigh that pressure against wartime debt and domestic decisions about taxation and money creation.']
  ],
  league: [
    ['Did the League become weaker, or did the crises become harder?', 'Compare the 1921 Åland Islands settlement with the Manchurian crisis. Weigh the cooperation of the states involved against structural limits such as dependence on member governments for enforcement.'],
    ['How did the Depression affect collective security?', 'Explain how unemployment and financial pressure reduced governments’ willingness to sustain sanctions or confront aggressors. Use Abyssinia to weigh economic incentives alongside strategic concerns about Italy.']
  ],
  'outbreak-1939': [
    ['How much did the Nazi–Soviet Pact change the timing of the war?', 'Explain how the pact reduced Germany’s immediate risk of Soviet opposition when it invaded Poland. Compare that short-term condition with German expansion, appeasement and the British and French guarantees to Poland.'],
    ['Could appeasement be justified when it was pursued?', 'Weigh the time Britain gained for rearmament and the fear of another war against what the Munich settlement cost Czechoslovakia. Use the occupation of Prague to explain how later events changed assessments of Hitler’s aims.']
  ],
  'eastern-europe': [
    ['Why did the USSR intervene in both Hungary and Czechoslovakia?', 'Compare Hungary’s proposed exit from the Warsaw Pact in 1956 with the Prague Spring reforms in 1968. Explain why each threatened Soviet authority and distinguish the scale and aftermath of the two interventions.'],
    ['How significant was Solidarity in weakening Soviet control?', 'Trace the movement from the 1980 strikes to the 1989 Round Table talks and partly free elections. Weigh the survival of organised opposition against changes in Soviet policy under Gorbachev.']
  ],
  usa: [
    ['Who gained from the 1920s boom, and who was left out?', 'Compare growth in automobile manufacture and consumer credit with farmers’ exposure to falling prices and debt. Explain why national growth figures can hide differences between groups.'],
    ['How far did social change in the 1920s reach beyond large cities?', 'Compare new opportunities for some women and expanding mass entertainment with the pressures behind Prohibition and the persistence of racial discrimination. Distinguish visible changes from changes in everyday power and opportunity.'],
    ['How far did the Crash explain Roosevelt’s victory in 1932?', 'Distinguish speculation and the stock-market collapse from bank failures, unemployment and the wider Depression. Assess how hardship and perceptions of Hoover’s response helped make Roosevelt’s promise of change attractive.']
  ]
};

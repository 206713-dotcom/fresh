export const history = {
  code:'History · 0470', title:'Archive and source desk', home:'../subjects/history.html',
  intro:'Read a source closely, compare it with another and build a judgment you can defend.',
  resume:'../subjects/history.html#history-review', exam:'../subjects/history.html#history-practice',
  resources:[
    ['Timeline topics','../subjects/history.html#history-topics'], ['Coursework research log','../subjects/history.html#history-coursework'],
    ['Original documents · German History in Documents and Images','https://germanhistorydocs.org/en/forging-an-empire-bismarckian-germany-1866-1890/original-and-edited-versions-of-the-ems-dispatch-july-13-1870.pdf']
  ],
  groups:[
    { id:'paper2',title:'Paper 2 source desk', tool:'history-sources', intro:'Choose a document pack. Annotate paragraphs, pin sources and cite the evidence in your response.' },
    { id:'archive',title:'Archival document viewer', tool:'archive', intro:'Read a searchable treaty extract and open the archive record for the original document.' },
    { id:'provenance',title:'Provenance and corroboration',
      sources:[
        {id:'A',title:'Article 10, Covenant of the League of Nations · adaptation',text:'Members undertook to respect and preserve the territorial integrity and political independence of League members against external aggression.'},
        {id:'B',title:'Abyssinia, 1935–36 · historical context',text:'League members imposed some sanctions on Italy, but did not include oil and did not close the Suez Canal.'}
      ], prompt:'What can source A establish about the League’s intentions? How does source B qualify what we can infer about enforcement?',
      examples:[['Before corroboration','The Covenant establishes a public commitment to collective security. Its wording alone cannot show whether members would act.'],['After corroboration','The sanctions in B show that members took some action, while the gaps indicate that the response was limited. A commitment in principle and enforcement in practice are different questions.']] },
    { id:'timeline', title:'Parallel timeline and map', tool:'history-timeline', intro:'Follow the crisis in Europe across diplomacy, territorial changes and domestic decisions.' },
    { id:'causes',title:'Causation and significance board',tool:'rank',intro:'Rank the three factors. Justify your order and explain whether it changes if you focus on the final months before war.',
      factors:['Appeasement and earlier concessions','Hitler’s expansionist decisions','The Nazi–Soviet Pact'],
      prompt:'Which factor was most important in turning a crisis into war? Use evidence to weigh two alternatives.' },
    { id:'interpretations',title:'Competing interpretations',
      sources:[
        {id:'A',title:'Interpretation A · institutional weakness',text:'The League’s dependence on member cooperation made its response especially vulnerable when powerful governments declined to enforce collective measures.'},
        {id:'B',title:'Interpretation B · choices of governments',text:'The League had mechanisms for cooperating, but Britain and France sometimes preferred strategic relationships to effective sanctions.'}
      ], prompt:'How far are these interpretations compatible? Identify evidence that would help distinguish their explanations.',
      examples:[['Qualified reading','Both arguments recognise that states mattered. A makes dependence the main cause; B points to specific decisions. Evidence that the same institutions worked with willing states would help test B.']] },
    { id:'evidence',title:'Evidence library and flashcards',tool:'history-evidence',intro:'Search examples by topic, save evidence and practise retrieving it.' },
    { id:'answers',title:'Answer ladders · Papers 1, 2 and 4',
      notes:[
        ['Paper 1 · explain a cause','Statement: sanctions were limited. Explanation: excluding oil reduced pressure on Italy. Judgment: the choice mattered because a sanction’s effectiveness depended on broad participation.'],
        ['Paper 2 · evaluate usefulness','Statement: the source is public. Explanation: its audience helps explain the emphasis. Judgment: it is useful for assessing how the author justified a policy, while private correspondence may be better evidence of their motive.'],
        ['Paper 4 · assess significance','Statement: bank reopening mattered. Explanation: supervision helped restore confidence. Judgment: the reform did more to stabilise banks than to end unemployment, so its significance depends on the outcome being assessed.']
      ], prompt:'Take a relevant statement and develop it into a supported judgment using one limitation.' },
    { id:'synthesis',title:'Group evidence and test an exception',
      sources:[
        {id:'A',title:'Supporting evidence · adaptation',text:'Britain and France accepted German annexation of the Sudetenland in the Munich Agreement.'},
        {id:'B',title:'Supporting evidence · adaptation',text:'Germany had remilitarised the Rhineland in 1936 without military opposition from Britain or France.'},
        {id:'C',title:'Counterpoint · adaptation',text:'Britain guaranteed Polish independence in 1939 and declared war after the German invasion.'}
      ], prompt:'Group A–C by the position they support. Explain how one exception affects a claim that Britain consistently accepted German expansion.' },
    { id:'series',title:'Exam-series coverage calendar',tool:'history-series',intro:'Find the prescribed topic and see which source packs this workspace carries.' },
    { id:'argument',title:'Coursework argument map',tool:'argument',intro:'Build a chain from each claim to supporting evidence, counterevidence and a source citation.' }
  ]
};

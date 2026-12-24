export const pe = {
  code: 'Physical Education · AQA 8582', title: 'Performance workshop', home: '../subjects/physical-education/index.html',
  intro: 'Analyse a movement, plan training or decide what a test result actually shows.',
  resume: '../subjects/physical-education/index.html#/review', exam: '../subjects/physical-education/index.html#/mock',
  resources: [
    ['Topics and notes','../subjects/physical-education/index.html#/p1'], ['Exam guide and NEA','../subjects/physical-education/index.html#/guide'],
    ['Formulas and data','../subjects/physical-education/index.html#/formulas']
  ],
  groups: [
    { id:'movement', title:'Movement analysis', tool:'movement', intro:'Pause at each phase and compare the joint positions in the two schematic traces.' },
    { id:'levers', title:'Biomechanics board', tool:'levers', intro:'Move the effort, load and pivot to build all three classes of lever.' },
    { id:'training', title:'Build a training session', tool:'training', intro:'Plan a repeat-effort session for a badminton player who fades in long rallies.' },
    { id:'fitness', title:'Fitness test selector', intro:'Select a test, then justify it for the sporting demands.',
      checks:[
        ['A netball player needs to change direction quickly. Which test fits?', ['Sit-and-reach', 'Illinois agility test', 'Vertical jump'], 1, 'Agility tests evaluate controlled changes of direction. The vertical jump primarily measures explosive power.'],
        ['A rower wants an aerobic endurance measure. Which is most relevant?', ['Grip dynamometer', 'Multi-stage fitness test', '30 m sprint'], 1, 'The multi-stage test estimates aerobic fitness. Keep protocol and conditions consistent on the retest.'],
        ['Which control makes a repeat vertical-jump test more comparable?', ['Switch the measurement device', 'Change the warm-up', 'Use the same surface and warm-up'], 2, 'Keep conditions stable so they are less likely to explain any change.']
      ], prompt:'Choose one test and explain what it measures and what it does not tell you.' },
    { id:'data', title:'Investigate performance data', intro:'Use evidence from more than one measurement before recommending a change.',
      table:[['Athlete','First 20 m','Second 20 m','Third 20 m','Trial condition'],['A','3.4 s','3.0 s','3.4 s','Dry'],['B','3.6 s','3.0 s','3.1 s','Dry'],['A, second trial','3.3 s','3.0 s','3.6 s','Wet']],
      checks:[
        ['Who was faster over the first two splits on the dry surface?', ['A','B','Equal'], 0, 'A recorded 6.4 s and B recorded 6.6 s.'],
        ['Is the wet trial good evidence that A lost fitness?', ['Yes, the last split was slower','No, the surface changed','Yes, the first split changed'], 1, 'Surface and grip are confounding factors. Retest under the same conditions before making a judgment.']
      ], prompt:'Quote a split from the table and propose one control for the next trial.',
      examples:[['Evidence-led answer','A slowed from 3.0 to 3.4 seconds across the last two dry splits. Repeating the run on the same surface would help test whether that pattern is consistent.']] },
    { id:'coaching', title:'Coaching decisions', intro:'Different responses can be defensible when they address different evidence.',
      notes:[
        ['Adaptive sport','A wheelchair basketball beginner reaches the right place but struggles to turn under pressure. Compare a controlled turn drill with a small-sided game that makes the decision explicit.'],
        ['Feedback','A swimmer improves their split time but loses an efficient wall position. Compare giving a technique cue with giving the result and asking the athlete to diagnose the change.'],
        ['Arousal','A normally accurate archer rushes before competition. Consider a pre-shot routine and how the coach might tell whether it helps.'],
        ['Participation','Students miss training because they cannot get home. Compare moving the time with arranging transport. Which evidence will tell the club whether either change improved access?']
      ], prompt:'Choose one athlete or club. Explain what you would try first and name the evidence that could change your decision.' },
    { id:'nea', title:'NEA: analyse and evaluate a performance', intro:'Plan the written part of the AQA non-exam assessment for one of your activities.',
      notes:[
        ['Strengths and weaknesses','Pick two strengths and two weaknesses from your own performance. Link each one to theory: a component of fitness, a skill, or a psychological factor.'],
        ['Evidence','Back each point with evidence: a fitness test result, match statistics, or feedback from a coach or teammate.'],
        ['Action plan','For one weakness, plan a training method with the principles of training (SPORT and FITT), a timescale and a way to measure improvement.']
      ], prompt:'Name your activity, one weakness and the evidence for it. Then write the first step of your action plan.' },
    { id:'mock', title:'AQA mock papers', tool:'pe-mock', intro:'A new 78-mark Paper 1 or Paper 2 mock each time, marked with the mark scheme.' },
    { id:'atlas', title:'Diagram atlas', tool:'atlas', intro:'Review a diagram, hide its labels, and check the answer from memory.' }
  ]
};

import { extraLabPassages, extraNotebookExercises } from './expanded-bank.mjs';

const originals = [
  {
    id: 'lab-tide-clock', title: 'The tide clock',
    source: 'At six, Mara climbed the iron stairs to the tide clock. The fog had swallowed the end of the pier. A bell sounded from somewhere beyond the railing, then the harbour fell quiet again. On clear mornings Mara could read the water from halfway up the stairs. Today she had to stop twice to listen for something that would tell her where the water ended and the empty air began. Below, a loose rope touched the ladder at uneven intervals. She waited until it stopped moving before she climbed the final step.\n\nThe clock’s hand was stuck two marks above low tide. Mara tapped the glass, although she knew the fault was behind it. She checked the water against the ladder below. Only the bottom rung was wet. The mark on the clock was clear enough to read. That was exactly what made it dangerous. A visitor following the marks would have no reason to distrust them, especially on a morning when there was almost nothing else to see. Mara read the hand again from the other side, then followed the rail back to where she could check the ladder a second time.\n\nShe tied a strip of red cloth to the railing and walked back to the ticket office. By the time the first passengers arrived, her handwritten warning was pinned over the timetable.',
    questions: [
      ['What is the actual tide likely to be doing? Use a detail from paragraph 2.', 'The water is likely near low tide. “Only the bottom rung was wet” suggests that the water level is low, despite the clock reading.'],
      ['How does “swallowed” make the fog seem threatening?', 'It makes the fog seem capable of consuming the pier, suggesting that even a solid landmark can disappear into it.'],
      ['What do two of Mara’s actions suggest about how she responds to problems?', 'She checks the ladder independently and pins a warning over the timetable. She verifies the fault and then acts to stop passengers relying on misleading information.'],
    ],
  },
  {
    id: 'lab-seed-library', title: 'A library of seeds',
    source: 'The seed library started with one drawer at the back of a café. Visitors could take a packet for free if they wrote its name in a ledger. Those whose plants set seed were asked to return a few seeds in autumn. The rules took less than a page in the ledger. Next to each entry people began to write where they were planting: a shared bed behind the flats, a sunny step or a row of old tins on a balcony. People who had no place for a full garden still had somewhere to start.\n\nThe first summer was so dry that several volunteers brought back empty envelopes. Instead of closing the project, the organisers arranged a demonstration on saving water. They also set aside some of the original packets for the following year. A volunteer drew two columns in the ledger for what had survived and what people were willing to try again. Some plants had failed on a balcony and flourished in a sheltered bed. The difference gave the organisers something to discuss with a visitor beyond simply telling them that the summer had been unusually dry.\n\nBy March the drawer hardly shut. The returned envelopes did not match: one was folded from a concert programme, and another had a planting date written in pencil across a picture of a cat.',
    questions: [
      ['In your own words, describe the two things visitors were asked to do.', 'They recorded what they took and, if the plants produced seed, shared some with the project later in the year.'],
      ['Which two decisions helped the project recover after the dry summer?', 'The organisers taught people how to use less water and kept some of the original stock for the next growing season.'],
      ['What do the envelopes in paragraph 3 reveal about the project?', 'The crowded drawer shows that people are contributing again. The homemade envelopes suggest an informal project shaped by many different participants.'],
    ],
  },
  {
    id: 'lab-bus-detour', title: 'The Saturday detour',
    source: 'When roadworks closed the high street, Saturday buses stopped at the sports hall. The operator called the detour a success because the buses arrived on time more often. Several drivers welcomed the wider turning space. Their report recorded minutes gained on each trip. At the sports hall, passengers waited between a stack of sports cones and the old entrance to the car park. The report did not follow anyone beyond the point where they stepped off the bus.\n\nShopkeeper Leena printed a map from the temporary stop to her shop. At first she called it “a ten-minute walk, if you have ten minutes to spare”. Then she watched a customer using a walking frame try to cross the road where the pavement narrowed. She took the map down. When the next customer asked for directions, Leena drew two routes instead of one. The longer route used a crossing further down the road. It added time, but at least it did not require someone to stand on the edge of a narrow pavement while the traffic came round the bend.\n\nAt the next council meeting she asked for the stop to move beside the pedestrian crossing. She accepted that the buses could not return to the high street yet, but asked councillors to walk the new route before extending the detour.',
    questions: [
      ['Which two changes helped the bus service during the detour?', 'Buses kept time more often, and drivers had more room to turn.'],
      ['How does Leena’s attitude develop in paragraph 2?', 'She begins with a practical, mildly sceptical response, then sees that the route is unsafe for some customers. Taking down the map signals that she no longer wants to recommend it.'],
      ['Explain one limit of the operator’s evidence that the detour was a success.', 'Punctuality measures the buses, but it does not show whether passengers can safely reach their destinations from the new stop.'],
    ],
  },
];

const notebookOriginals = [
  { skill: 'R2', title: 'Support an inference', excerpt: 'Jules is worried.', question: 'Jules folds the unopened letter and slips it under a plate when footsteps approach. Revise the inference using one of these actions as evidence.', example: 'Jules seems anxious about someone seeing the letter. Hiding it under a plate as the footsteps approach suggests a deliberate attempt to conceal it.' },
  { skill: 'R4', title: 'Explain a word choice', excerpt: '“Nibbled” is personification and creates an image.', question: 'In “the waves nibbled at the steps”, explain what “nibbled” suggests about how the water moves.', example: '“Nibbled” suggests small, repeated bites. The waves reach the steps in brief touches, gradually wearing at the edge.' },
  { skill: 'R5', title: 'Keep a summary selective', excerpt: 'The bus was blue, the windows rattled, the driver waited for a spare tyre and a tree blocked the road.', question: 'Rewrite the sentence to include only why the journey was delayed.', example: 'The bus was delayed while the driver waited for a replacement tyre and by a fallen tree blocking the road.' },
  { skill: 'W2', title: 'Organise a description', excerpt: 'There was a clock. There were empty chairs. There was rain.', question: 'Rewrite the description so the reader’s attention moves from the room to something outside it.', example: 'Above the empty chairs, the clock ticked. At the far window, rain rattled against the glass and blurred the houses across the street.' },
  { skill: 'W4', title: 'Adapt the tone to the audience', excerpt: 'Hi council, this crossing is a total mess and you have to do something.', question: 'Rewrite this opening for a formal letter asking the council to improve a crossing.', example: 'I am writing to request a review of the crossing on Mill Road, where the poor sightline makes it difficult for pedestrians to see approaching traffic.' },
  { skill: 'W5', title: 'Repair a comma splice', excerpt: 'The lights went out, nobody moved.', question: 'Correct the punctuation. How does your choice affect the pace?', example: '“The lights went out. Nobody moved.” The full stop gives each action a distinct beat and emphasises the stillness after the blackout.' },
];

export const labPassages = [...originals, ...extraLabPassages];
export const notebookExercises = [...notebookOriginals, ...extraNotebookExercises];

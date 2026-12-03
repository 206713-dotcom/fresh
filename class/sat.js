// Fresh Class pack: SAT. Loaded by fresh-class.js only when the Class button is pressed.
// Passages and sentences are original. American spelling, as on the test.
window.FreshClass.register({
  id: 'sat',
  name: 'SAT',
  points: 'sat',
  theme: { bg: ['#040b2a', '#12276b'], accent: '#38d6ff', ink: '#f2f7ff', boss: '#ff5c8a', glyph: 'SAT', motif: 'stars' },
  moves: ['Process of Elimination', 'Desmos Strike', 'Perfect 1600'],
  bosses: [
    { name: 'The Comma Splice Crystal', attack: 'Run-on Shard', look: 'crystal', hp: 120, color: '#7ee0ff' },
    { name: 'The Eye of the Distractor', attack: 'Tempting Wrong Answer', look: 'eye', hp: 170, color: '#ffb547' },
    { name: 'The Module Two Blob', attack: 'Adaptive Ooze', look: 'blob', hp: 240, color: '#b07cff' },
  ],
  questions: [
    // Words in context
    { t: 'Words in context', q: 'Although the critic praised the acting, she found the plot ______: every twist was easy to predict.', a: 'formulaic', w: ['ingenious', 'harrowing', 'ambiguous'], why: 'The colon explains the blank: twists that are easy to predict mean the plot follows a familiar formula.' },
    { t: 'Words in context', q: 'The policy was meant to be temporary, but it proved remarkably ______, staying in place for decades.', a: 'durable', w: ['fleeting', 'contentious', 'obscure'], why: '"But" signals a contrast with "temporary," and "staying in place for decades" confirms the word means long-lasting.' },
    { t: 'Words in context', q: 'The historian’s account is ______: she cites letters, diaries, and tax records for nearly every claim.', a: 'meticulous', w: ['speculative', 'cursory', 'sentimental'], why: 'Citing evidence for nearly every claim shows great care and precision. "Cursory" and "speculative" suggest the opposite.' },
    { t: 'Words in context', q: '"Doctors hope the new drug will arrest the spread of the infection." As used here, "arrest" most nearly means…', a: 'halt', w: ['capture', 'detain', 'attract'], why: 'A spread cannot be captured or detained like a person. In context, to arrest a process means to stop it.' },
    { t: 'Words in context', q: 'Rather than ______ the evidence, the team reported every result, including those that contradicted their hypothesis.', a: 'cherry-pick', w: ['replicate', 'quantify', 'document'], why: '"Rather than" sets up a contrast with reporting every result, so the blank must mean choosing only the favorable results.' },

    // Transitions
    { t: 'Transitions', q: 'Solar panels have become far cheaper. ______, home installations have tripled in a decade.', a: 'Consequently', w: ['Nevertheless', 'For instance', 'Similarly'], why: 'Falling prices cause the rise in installations, so a cause-and-effect transition fits.' },
    { t: 'Transitions', q: 'Most desert plants store water in thick stems. Some, ______, survive by sending roots more than 20 meters deep.', a: 'however', w: ['therefore', 'for example', 'in addition'], why: 'Deep roots are a different strategy from storing water in stems, so the sentence contrasts with the first one.' },
    { t: 'Transitions', q: 'The museum is free on Sundays. ______, it is often crowded on that day.', a: 'As a result', w: ['In contrast', 'Even so', 'Likewise'], why: 'Free entry explains the crowds, so the second sentence is a result of the first.' },
    { t: 'Transitions', q: 'Octopuses can solve puzzles and open jars. ______, some have been seen escaping from their tanks at night.', a: 'Moreover', w: ['Instead', 'Nonetheless', 'In contrast'], why: 'Escaping tanks is further evidence of the same cleverness, so the sentence adds a point in the same direction.' },
    { t: 'Transitions', q: 'Many analysts expected the merger to raise prices. ______, prices fell by 8% in the first year.', a: 'Instead', w: ['Accordingly', 'Similarly', 'For example'], why: 'What happened was the opposite of what was expected, so a transition that replaces the expectation is needed.' },

    // Boundaries
    { t: 'Boundaries', q: 'Which sentence joins the two clauses correctly?', a: 'The team tested the prototype; it failed under heavy load.', w: ['The team tested the prototype, it failed under heavy load.', 'The team tested the prototype it failed under heavy load.', 'The team tested the prototype; and it failed under heavy load.'], why: 'A semicolon joins two complete sentences on its own. A comma alone makes a comma splice, and "; and" doubles the join.' },
    { t: 'Boundaries', q: 'Which sentence introduces the list correctly?', a: 'She packed three tools: a hammer, a saw, and a drill.', w: ['She packed three tools; a hammer, a saw, and a drill.', 'She packed: three tools a hammer, a saw, and a drill.', 'She packed three tools, a hammer: a saw, and a drill.'], why: 'A colon introduces a list after a complete sentence. A semicolon needs a complete sentence on both sides.' },
    { t: 'Boundaries', q: 'Which sentence punctuates the description of Maya Chen correctly?', a: 'Maya Chen, a former nurse, wrote the report.', w: ['Maya Chen, a former nurse wrote the report.', 'Maya Chen a former nurse, wrote the report.', 'Maya Chen; a former nurse, wrote the report.'], why: 'Extra information in the middle of a sentence needs matching punctuation on both sides: two commas.' },
    { t: 'Boundaries', q: 'Which sentence about the scientist is punctuated correctly?', a: 'The scientist who led the study is based in Lima.', w: ['The scientist, who led the study is based in Lima.', 'The scientist who led the study, is based in Lima.', 'The scientist who led the study; is based in Lima.'], why: 'Never separate a subject from its verb with a single comma or semicolon. "Who led the study" identifies which scientist, so no commas are needed.' },
    { t: 'Boundaries', q: 'Which sentence uses apostrophes correctly?', a: 'The company’s profits rose, but its shares fell.', w: ['The companys’ profits rose, but it’s shares fell.', 'The company’s profits rose, but it’s shares fell.', 'The companies profits rose, but its’ shares fell.'], why: 'One company owns the profits, so "company’s." The possessive of "it" is "its"; "it’s" means "it is."' },

    // Form, structure, and sense
    { t: 'Form & sense', q: 'The collection of rare maps ______ displayed in the east wing.', a: 'is', w: ['are', 'were', 'have been'], why: 'The subject is "collection," which is singular. "Of rare maps" is a prepositional phrase and does not change the verb.' },
    { t: 'Form & sense', q: 'Neither of the bridges has reached ______ full capacity.', a: 'its', w: ['their', 'it’s', 'there'], why: '"Neither" is singular, as the verb "has" shows, so the pronoun must be singular too: "its."' },
    { t: 'Form & sense', q: 'By the time the rescue team arrived, the storm ______.', a: 'had already passed', w: ['has already passed', 'will have passed', 'already passes'], why: 'The storm passed before another past event (the team arriving), so the past perfect "had passed" is needed.' },
    { t: 'Form & sense', q: 'Which sentence has no dangling modifier?', a: 'Walking to school, Leo noticed a fox in the park.', w: ['Walking to school, a fox was noticed by Leo.', 'Walking to school, the park had a fox in it.', 'Walking to school, a fox caught Leo’s eye.'], why: 'The person doing the walking must come straight after the comma. Only Leo can be walking to school.' },

    // Information and ideas
    { t: 'Information & ideas', q: '"Many assume ancient roads were built for armies. Yet Lena Ortiz found that the oldest roads in one valley link farms to markets and predate any military use by centuries." Main idea?', a: 'Some ancient roads were built first for trade, not war.', w: ['Armies built most of the roads in the valley.', 'Farms in the valley were defended by forts.', 'Roads in the valley were built quite recently.'], why: '"Yet" introduces Ortiz’s finding, which challenges the assumption: these roads served trade long before any army.' },
    { t: 'Information & ideas', q: '"Seedlings grown under blue light had shorter, sturdier stems than those under red light. Growers who need compact seedlings for shipping might therefore ______."', a: 'favor blue light for those seedlings', w: ['avoid using artificial light at all', 'grow their seedlings only outdoors', 'use red light to keep stems short'], why: 'Blue light produced short, sturdy stems, which is what compact shipped seedlings need. Red light produced the opposite.' },
    { t: 'Information & ideas', q: 'Town rainfall: 40 cm in 2021, 55 cm in 2022, 70 cm in 2023. Which claim does the data support?', a: 'Rainfall rose each year from 2021 to 2023.', w: ['Rainfall doubled between 2021 and 2023.', 'Rainfall fell between 2021 and 2022.', 'Rainfall was equal in 2022 and 2023.'], why: '40 to 55 to 70 rises every year. Doubling from 40 would need 80 cm, so that claim goes too far.' },
    { t: 'Information & ideas', q: '"Most people picture glaciers as slow. Yet one Greenland glacier has moved more than 15 km in a single year." What does the second sentence do?', a: 'It gives an example that challenges a common belief.', w: ['It restates the belief in the first sentence.', 'It explains why glaciers move slowly.', 'It predicts how glaciers will change.'], why: '"Yet" signals a challenge, and the fast-moving glacier is a specific example against the idea that glaciers are slow.' },
    { t: 'Information & ideas', q: 'A researcher claims a reading app raises test scores. Which finding would most weaken the claim?', a: 'Students who did not use the app improved just as much.', w: ['Students who used the app enjoyed reading more.', 'The app was used by students in three schools.', 'Students used the app for about 20 minutes a day.'], why: 'If non-users improved equally, something other than the app explains the rise, which undercuts the claim directly.' },

    // Algebra
    { t: 'Algebra', q: 'If 3x + 7 = 22, what is the value of x?', a: '5', w: ['3', '7', '29/3'], why: 'Subtract 7 from both sides: 3x = 15. Divide by 3: x = 5.' },
    { t: 'Algebra', q: 'What is the slope of the line through (1, 2) and (4, 11)?', a: '3', w: ['1/3', '9', '2'], why: 'Slope = change in y ÷ change in x = (11 − 2) ÷ (4 − 1) = 9 ÷ 3 = 3.' },
    { t: 'Algebra', q: 'If x + y = 10 and x − y = 4, what is the value of x?', a: '7', w: ['3', '6', '14'], why: 'Add the equations: 2x = 14, so x = 7 (and y = 3). Check: 7 + 3 = 10 and 7 − 3 = 4.' },
    { t: 'Algebra', q: 'A plumber charges a $45 call-out fee plus $30 per hour. Which gives the total cost C for h hours?', a: 'C = 45 + 30h', w: ['C = 30 + 45h', 'C = 75h', 'C = 45h − 30'], why: 'The fixed fee is the constant (45), and the hourly rate multiplies the hours (30h).' },
    { t: 'Algebra', q: 'Which value of x satisfies 2x − 5 > 9?', a: '8', w: ['7', '5', '2'], why: 'Add 5: 2x > 14. Divide by 2: x > 7. Only 8 is greater than 7; 7 itself does not work because the inequality is strict.' },
    { t: 'Algebra', q: 'For what value of k does the system 2x + 3y = 6 and 4x + ky = 12 have infinitely many solutions?', a: '6', w: ['3', '12', '−6'], why: 'Infinitely many solutions means the equations are the same line. Doubling the first gives 4x + 6y = 12, so k = 6.' },

    // Advanced math
    { t: 'Advanced math', q: 'What are the solutions of x² − 5x + 6 = 0?', a: 'x = 2 and x = 3', w: ['x = −2 and x = −3', 'x = 1 and x = 6', 'x = −1 and x = 6'], why: 'Factor: (x − 2)(x − 3) = 0, so x = 2 or x = 3. Check: 2 + 3 = 5 and 2 × 3 = 6.' },
    { t: 'Advanced math', q: 'If f(x) = 2x² − 3, what is f(−2)?', a: '5', w: ['−11', '11', '1'], why: 'f(−2) = 2(−2)² − 3 = 2(4) − 3 = 5. Square first: (−2)² is positive 4.' },
    { t: 'Advanced math', q: 'Which expression is equivalent to (x³)² · x?', a: 'x⁷', w: ['x⁶', 'x⁹', 'x⁵'], why: 'A power of a power multiplies exponents: (x³)² = x⁶. Multiplying by x adds 1: x⁶ · x¹ = x⁷.' },
    { t: 'Advanced math', q: 'A colony of 500 bacteria doubles every 3 hours. How many bacteria are there after 9 hours?', a: '4,000', w: ['1,500', '3,000', '13,500'], why: '9 hours is 3 doubling periods, so 500 × 2³ = 500 × 8 = 4,000.' },
    { t: 'Advanced math', q: 'What is the minimum value of f(x) = (x − 4)² + 3?', a: '3', w: ['4', '−4', '7'], why: 'A square is never negative, so the smallest value is when (x − 4)² = 0, at x = 4. Then f(x) = 3.' },
    { t: 'Advanced math', q: 'How many real solutions does x² + 4x + 5 = 0 have?', a: 'None', w: ['One', 'Two', 'Infinitely many'], why: 'The discriminant b² − 4ac = 16 − 20 = −4 is negative, so there are no real solutions.' },

    // Problem solving and data analysis
    { t: 'Data & problem solving', q: 'An $80 jacket is discounted by 25%. What is the sale price?', a: '$60', w: ['$20', '$55', '$64'], why: '25% of 80 is 20, so the price is 80 − 20 = $60. Faster: 80 × 0.75 = 60.' },
    { t: 'Data & problem solving', q: 'A price rises from $40 to $50. What is the percent increase?', a: '25%', w: ['20%', '10%', '50%'], why: 'Percent change = change ÷ original × 100 = 10 ÷ 40 × 100 = 25%. Dividing by the new value (50) gives the trap answer 20%.' },
    { t: 'Data & problem solving', q: 'The ratio of red to blue marbles in a bag is 3 : 5. There are 40 marbles. How many are red?', a: '15', w: ['24', '8', '12'], why: 'There are 3 + 5 = 8 parts, so each part is 40 ÷ 8 = 5 marbles. Red is 3 parts: 3 × 5 = 15.' },
    { t: 'Data & problem solving', q: 'What is the mean of 4, 8, 10, and 14?', a: '9', w: ['8', '10', '36'], why: 'Sum = 36 and there are 4 values, so the mean is 36 ÷ 4 = 9.' },
    { t: 'Data & problem solving', q: 'In the data set 3, 5, 7, 9, 41, the value 41 is replaced by 11. What happens?', a: 'The mean decreases and the median stays 7.', w: ['The mean and median both decrease.', 'The median decreases and the mean stays the same.', 'The mean and median both stay the same.'], why: 'The middle value is still 7, so the median is unchanged. The total falls by 30, so the mean drops from 13 to 7.' },
    { t: 'Data & problem solving', q: 'In a survey, 30 of 120 students walk to school. What is the probability that a randomly chosen student walks?', a: '1/4', w: ['1/3', '1/30', '3/4'], why: 'Probability = favorable ÷ total = 30 ÷ 120 = 1/4.' },
    { t: 'Data & problem solving', q: 'A car travels 150 miles in 2.5 hours. What is its average speed?', a: '60 miles per hour', w: ['55 miles per hour', '62.5 miles per hour', '375 miles per hour'], why: 'Speed = distance ÷ time = 150 ÷ 2.5 = 60 miles per hour.' },

    // Geometry and trigonometry
    { t: 'Geometry & trig', q: 'A right triangle has legs of length 6 and 8. What is the length of the hypotenuse?', a: '10', w: ['14', '12', '√28'], why: 'Pythagorean theorem: 6² + 8² = 36 + 64 = 100, so the hypotenuse is √100 = 10.' },
    { t: 'Geometry & trig', q: 'A circle has a circumference of 10π. What is its area?', a: '25π', w: ['100π', '10π', '5π'], why: 'C = 2πr = 10π, so r = 5. Area = πr² = 25π.' },
    { t: 'Geometry & trig', q: 'In right triangle ABC, sin A = 3/5. What is cos A?', a: '4/5', w: ['3/4', '5/3', '5/4'], why: 'Opposite = 3 and hypotenuse = 5, so the adjacent side is 4 (a 3-4-5 triangle). cos A = adjacent ÷ hypotenuse = 4/5.' },
    { t: 'Geometry & trig', q: 'Two angles of a triangle measure 48° and 67°. What is the third angle?', a: '65°', w: ['75°', '55°', '245°'], why: 'Angles in a triangle add to 180°: 180 − 48 − 67 = 65°.' },
    { t: 'Geometry & trig', q: 'What are the center and radius of the circle (x − 2)² + (y + 3)² = 16?', a: 'Center (2, −3), radius 4', w: ['Center (−2, 3), radius 4', 'Center (2, −3), radius 16', 'Center (−2, 3), radius 16'], why: 'The form (x − h)² + (y − k)² = r² gives h = 2 and k = −3. The radius is √16 = 4.' },
    { t: 'Geometry & trig', q: 'Two similar triangles have corresponding sides of 4 and 10. The smaller triangle has area 8. What is the area of the larger one?', a: '50', w: ['20', '40', '100'], why: 'The scale factor is 10 ÷ 4 = 2.5, so areas scale by 2.5² = 6.25. 8 × 6.25 = 50.' },
  ],
  activities: [
    {
      type: 'match', title: 'Transition logic',
      prompt: 'Match each transition to the relationship it signals.',
      items: [
        ['However', 'Contrast'],
        ['Therefore', 'Cause and effect'],
        ['For example', 'Illustration'],
        ['Moreover', 'Addition'],
        ['Similarly', 'Comparison'],
        ['Meanwhile', 'Happening at the same time'],
        ['In other words', 'Restatement'],
        ['Finally', 'Last step in a sequence'],
      ],
    },
    {
      type: 'sort', title: 'Boundaries: right or wrong?',
      prompt: 'Sort each sentence by whether its punctuation follows Standard English conventions.',
      groups: ['Correct', 'Incorrect'],
      items: [
        ['The rain stopped; the game resumed.', 0], ['The rain stopped, the game resumed.', 1],
        ['The rain stopped, and the game resumed.', 0], ['The rain stopped and, the game resumed.', 1],
        ['She needed one thing: time.', 0], ['She needed: one thing, time.', 1],
        ['My sister, a pilot, flies to Oslo.', 0], ['My sister, a pilot flies to Oslo.', 1],
        ['The dog wagged its tail.', 0], ['The dog wagged it’s tail.', 1],
        ['Researchers who study bees agree.', 0], ['Researchers, who study bees agree.', 1],
      ],
    },
    {
      type: 'order', title: 'Solve a system by substitution',
      prompt: 'Put the steps for solving a system of two linear equations in order.',
      items: [
        'Write both equations clearly',
        'Solve one equation for one variable',
        'Substitute that expression into the other equation',
        'Solve for the remaining variable',
        'Substitute back to find the first variable',
        'Check both values in both original equations',
      ],
    },
  ],
  lesson: {
    title: 'Standard English conventions: the fastest points on the test',
    steps: [
      { min: 5, name: 'Do Now', what: 'Project a 5-question Do Now from Teacher tools. Students commit to an answer before you reveal each one.', tool: 'tools' },
      { min: 10, name: 'Teach the rules', what: 'Open the Reading and Writing toolkit and walk through the boundaries table: period and semicolon, comma plus FANBOYS, colon, and paired commas.', link: 'subjects/sat/index.html#toolkit', linkText: 'R&W toolkit' },
      { min: 7, name: 'Right or wrong sort', what: 'Pairs complete the Boundaries sort. For each incorrect sentence they write the fix on a whiteboard.', tool: 'activity' },
      { min: 10, name: 'Timed drill', what: 'Students take the ten-minute Quick quiz at test pace (about 71 seconds per Reading and Writing question) and note the skill they missed most.', link: 'subjects/sat/index.html#module', linkText: 'Quick quiz' },
      { min: 15, name: 'Team Raid', what: 'Make teams and run a Raid filtered to Boundaries, then Transitions and Form & sense. Teams must name the rule before answering.', tool: 'raid' },
      { min: 3, name: 'Exit ticket', what: 'Run the 3-question Exit ticket. Students write the one rule they will use on test day.', tool: 'tools' },
    ],
    ideas: [
      'Video then drill: play the Fresh lesson film for one skill from the Lessons videos, pause on the worked example, then run a Raid filtered to that skill.',
      'Adaptive mock debrief: students sit a mock section at home; in class, use the random picker to choose who explains a missed question, then a Raid on the weakest domain.',
      'Desmos math lesson: project the Test-day strategy section, show how graphing solves systems and quadratics, then run the substitution order activity and an Algebra Raid.',
      'Vocabulary warm-up: two minutes of Vocabulary flashcards projected for the class, then a Words in context Raid where teams must name the clue word in the sentence.',
      'Games tournament: pairs play the grammar and formula games from the Games section, record best scores on the scoreboard, and the top pair leads the final team Raid.',
      'Transitions starter: run the Transition logic match, then students rewrite a paragraph using three different transitions before a Raid on Transitions.',
    ],
  },
});

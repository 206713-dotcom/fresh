// Fresh Game pack: SAT. Loaded by fresh-class.js only when the Game button is pressed.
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
    { t: 'Data & problem solving', q: 'The ratio of red to blue marbles in a bag is 3 : 5. There are 40 marbles. How many are red?', a: '15', w: ['24', '8', '25'], why: 'There are 3 + 5 = 8 parts, so each part is 40 ÷ 8 = 5 marbles. Red is 3 parts: 3 × 5 = 15. (24 treats 3 : 5 as the fraction 3/5; 25 is blue.)' },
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

    // Common traps
    { t: 'Words in context', mix: 1, q: '"The senator’s proposal met with qualified approval." As used here, "qualified" most nearly means…', a: 'limited', w: ['certified', 'skilled', 'eligible'], why: 'The common meaning (having credentials) does not fit approval. Qualified approval is approval with reservations.' },
    { t: 'Words in context', mix: 1, q: '"The data were sound, but the conclusions drawn from them were not." As used here, "sound" most nearly means…', a: 'reliable', w: ['audible', 'noisy', 'asleep'], why: 'Data cannot be heard. The contrast with flawed conclusions shows "sound" means valid or reliable.' },
    { t: 'Transitions', mix: 1, q: 'Some birds use tools. ______, New Caledonian crows bend twigs into hooks to pull out insects.', a: 'For instance', w: ['However', 'As a result', 'Instead'], why: 'The second sentence is a specific case of the general claim, so an example transition fits; nothing contrasts or follows as a result.' },
    { t: 'Transitions', mix: 1, q: 'Coral reefs cover less than 1% of the ocean floor. ______, they support about a quarter of all marine species.', a: 'Yet', w: ['Thus', 'For example', 'Similarly'], why: 'A tiny area supporting so many species is surprising, so a contrast is needed. "Thus" wrongly makes the small area a cause.' },
    { t: 'Transitions', mix: 1, q: 'The city’s budget is stretched thin. ______, there is almost no money left for new projects.', a: 'In other words', w: ['However', 'For example', 'Nevertheless'], why: 'The second sentence restates the first in plainer terms; it does not contrast with it or give a separate example.' },
    { t: 'Transitions', mix: 1, q: 'The new drug reduced symptoms in most patients. ______, it caused severe side effects in a quarter of them.', a: 'However', w: ['Therefore', 'In addition', 'For example'], why: 'Side effects are a drawback set against the benefit, so contrast fits. "In addition" treats them as another plus.' },
    { t: 'Boundaries', mix: 1, q: 'Which sentence is punctuated correctly?', a: 'The bridge closed; as a result, drivers used the ferry.', w: ['The bridge closed, as a result, drivers used the ferry.', 'The bridge closed, as a result drivers used the ferry.', 'The bridge closed as a result; drivers used the ferry.'], why: '"As a result" is not a conjunction, so it cannot join two sentences with commas alone; that is a comma splice.' },
    { t: 'Boundaries', mix: 1, q: 'Which sentence joins the clauses with standard punctuation?', a: 'The lab was small, but its results were widely cited.', w: ['The lab was small but, its results were widely cited.', 'The lab was small, its results were widely cited.', 'The lab was small; but its results were widely cited.'], why: 'A comma plus a coordinating conjunction (but) joins two sentences, with the comma before "but." A comma alone is a splice.' },
    { t: 'Boundaries', mix: 1, q: 'The ______ uniforms were washed after the game. (The uniforms belong to all the players.)', a: 'players’', w: ['player’s', 'players', 'players’s'], why: 'Plural owners ending in s take only an apostrophe. "Player’s" means one player; "players" with no apostrophe is not possessive.' },
    { t: 'Boundaries', mix: 1, q: 'The committee announced that ______ next meeting would be held online.', a: 'its', w: ['it’s', 'their', 'its’'], why: '"Committee" is a singular noun, so its possessive pronoun is "its." "It’s" means "it is," and "its’" is never correct.' },
    { t: 'Boundaries', mix: 1, q: '______ likely that the comet will be visible again in 2061.', a: 'It’s', w: ['Its', 'Its’', 'It'], why: 'The sentence needs "it is," which contracts to "it’s." "Its" is possessive, and "It likely that" has no verb.' },
    { t: 'Form & sense', mix: 1, q: 'The results of the survey, which included over 2,000 adults, ______ that most people sleep too little.', a: 'suggest', w: ['suggests', 'is suggesting', 'has suggested'], why: 'The subject is "results," which is plural. Skip the phrases in between; "survey" and "adults" are not the subject.' },
    { t: 'Form & sense', mix: 1, q: 'Each of the paintings in the east galleries ______ been restored.', a: 'has', w: ['have', 'are', 'were'], why: '"Each" is singular, so it takes "has." "Paintings" and "galleries" sit inside prepositional phrases and do not control the verb.' },
    { t: 'Form & sense', mix: 1, q: 'Neither the coach nor the players ______ ready for the early start.', a: 'were', w: ['was', 'is', 'has been'], why: 'With "neither…nor," the verb agrees with the nearer subject, "players," which is plural.' },
    { t: 'Form & sense', mix: 1, q: 'Along the riverbank ______ dozens of nesting herons.', a: 'stand', w: ['stands', 'has stood', 'is standing'], why: 'The subject comes after the verb here: "dozens of herons stand." "Riverbank" is in a prepositional phrase, not the subject.' },
    { t: 'Form & sense', mix: 1, q: 'The program teaches students to code, to design, and ______.', a: 'to test their work', w: ['testing their work', 'they test their work', 'tested their work'], why: 'Items in a list must be parallel. The first two items are "to" verbs, so the third must be too.' },
    { t: 'Form & sense', mix: 1, q: 'The population of Tokyo is larger than ______.', a: 'that of Paris', w: ['Paris', 'those of Paris', 'the city Paris'], why: 'Compare like with like: a population with a population. "Paris" compares a population to a city; "those" is plural.' },
    { t: 'Information & ideas', mix: 1, q: '"Bees exposed to the pesticide visited 30% fewer flowers than unexposed bees." Which claim does this support?', a: 'Exposed bees in the study visited fewer flowers.', w: ['The pesticide kills 30% of the bees exposed.', 'The pesticide is the main cause of bee decline.', 'Farmers should stop using the pesticide now.'], why: 'The text only reports fewer flower visits. Deaths, a main cause, and what farmers should do all go beyond what it states.' },
    { t: 'Information & ideas', mix: 1, q: '"A library extended its hours. Visits rose 40%, but the number of new library cards stayed the same." Best inference?', a: 'Existing members probably visited more often.', w: ['Longer hours attracted many new members.', 'Visits rose because new books arrived.', 'The library will extend its hours again.'], why: 'New cards did not rise, so new members do not explain the extra visits. The text says nothing about books or future plans.' },
    { t: 'Information & ideas', mix: 1, q: 'Support for a plan rose from 40% to 50% of voters. Which statement is accurate?', a: 'Support rose by 10 percentage points.', w: ['Support rose by 10 percent.', 'Support rose by 50 percent.', 'Support doubled over the period.'], why: '50 − 40 is 10 percentage points, but as a percent change it is 10 ÷ 40 = 25%, not 10%.' },
    { t: 'Information & ideas', mix: 1, q: 'In an observational study, students who ate breakfast earned higher grades. Which conclusion is best supported?', a: 'Breakfast and higher grades are associated.', w: ['Eating breakfast causes higher grades.', 'Higher grades cause students to eat breakfast.', 'Skipping breakfast lowers every student’s grades.'], why: 'Without random assignment, a study shows only an association; other factors could explain both.' },
    { t: 'Algebra', mix: 1, q: 'Taxi cost: C = 2.5m + 4, where m is miles. What does 2.5 represent?', a: 'The cost per mile, in dollars', w: ['The fixed starting fee, in dollars', 'The total cost of a 1-mile trip', 'The number of miles traveled'], why: 'The coefficient of m is the rate of change: dollars per mile. The constant 4 is the fixed fee, and a 1-mile trip costs $6.50.' },
    { t: 'Algebra', mix: 1, q: 'Water in a tank: W = 120 − 8t, in liters after t minutes. What does 120 represent?', a: 'The water in the tank at the start', w: ['The water lost each minute', 'The minutes until the tank is empty', 'The water left after 8 minutes'], why: 'At t = 0, W = 120, so it is the starting amount. The −8 is the change per minute.' },
    { t: 'Algebra', mix: 1, q: 'If 2(x + 3) = 14, what is the value of x?', a: '4', w: ['5.5', '11', '10'], why: 'Divide by 2: x + 3 = 7, so x = 4. 5.5 multiplies only x by 2; 11 ignores the 2; 10 adds 3 instead of subtracting.' },
    { t: 'Algebra', mix: 1, q: 'If 3x = 12, what is the value of 6x + 1?', a: '25', w: ['4', '24', '13'], why: '6x is 2 × 3x = 24, so 6x + 1 = 25. 4 is x, which answers a different question.' },
    { t: 'Algebra', mix: 1, q: 'For what value of k do y = 3x + 2 and y = kx − 5 have no solution?', a: '3', w: ['−1/3', '−3', '2'], why: 'No solution means parallel lines: the same slope and different intercepts, so k = 3. −1/3 makes them perpendicular.' },
    { t: 'Algebra', mix: 1, q: 'What is the slope of the line 2x + 3y = 12?', a: '−2/3', w: ['2/3', '2', '−3/2'], why: 'Solve for y: y = −(2/3)x + 4. The 2 is not the slope until you divide by 3, and the sign flips when 2x moves across.' },
    { t: 'Advanced math', mix: 1, q: 'Which situation is best modeled by an exponential function?', a: 'A town grows by 5% each year.', w: ['A town grows by 500 people each year.', 'A tank drains 3 liters each minute.', 'A savings account gains $50 a month.'], why: 'A constant percent change multiplies each step, which is exponential. A constant amount each step is linear.' },
    { t: 'Advanced math', mix: 1, q: 'When x = 0, 1, 2, 3, y = 5, 10, 20, 40. Which model fits?', a: 'Exponential, as y doubles each step', w: ['Linear, as y rises each step', 'Linear, with a slope of 5', 'Quadratic, as y rises faster'], why: 'The differences (5, 10, 20) are not constant, but the ratio is always 2, which is exponential: y = 5(2)ˣ.' },
    { t: 'Advanced math', mix: 1, q: 'Which expression is equivalent to (2x)³?', a: '8x³', w: ['2x³', '6x³', '8x'], why: 'The cube applies to both factors: 2³ · x³ = 8x³. 2x³ cubes only x; 6x³ multiplies 2 by 3.' },
    { t: 'Advanced math', mix: 1, q: 'If x² = 9 + 16 and x > 0, what is x?', a: '5', w: ['7', '25', '12.5'], why: 'x² = 25, so x = 5. 7 takes √9 + √16, but a square root does not split over addition.' },
    { t: 'Data & problem solving', mix: 1, q: 'A stock falls 20% and then rises 20%. Overall, how has its value changed?', a: 'It is down 4%.', w: ['It is back where it started.', 'It is up 4%.', 'It is down 20%.'], why: '0.8 × 1.2 = 0.96, so it is down 4%. The rise is 20% of a smaller value, so it does not cancel the fall.' },
    { t: 'Data & problem solving', mix: 1, q: 'After a 25% discount, a shirt costs $45. What was the original price?', a: '$60', w: ['$56.25', '$33.75', '$70'], why: '$45 is 75% of the original, so 45 ÷ 0.75 = $60. $56.25 adds 25% of the sale price, not of the original.' },
    { t: 'Data & problem solving', mix: 1, q: '30 is what percent of 120?', a: '25%', w: ['400%', '300%', '90%'], why: 'Part ÷ whole × 100 = 30 ÷ 120 × 100 = 25%. 400% divides the wrong way; 300% is how much more 120 is than 30.' },
    { t: 'Data & problem solving', mix: 1, q: 'A survey of 200 members of one gym finds 80% exercise weekly. The result applies best to…', a: 'members of that gym', w: ['all adults in the city', 'all people who exercise', 'all gyms in the country'], why: 'A sample can only be generalized to the population it was drawn from, which here is that gym’s members.' },
    { t: 'Geometry & trig', mix: 1, q: 'The side length of a square is doubled. What happens to its area?', a: 'It is multiplied by 4.', w: ['It doubles.', 'It is multiplied by 8.', 'It increases by 4.'], why: 'Area scales by the square of the length factor: 2² = 4. Multiplying by 8 is the rule for volume.' },
    { t: 'Geometry & trig', mix: 1, q: 'One yard is 3 feet. How many square feet are in 1 square yard?', a: '9', w: ['3', '6', '27'], why: 'A square yard is 3 ft by 3 ft, so 9 ft². 3 converts only one side; 27 is cubic feet in a cubic yard.' },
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
});

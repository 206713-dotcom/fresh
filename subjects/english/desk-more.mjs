/* More Practice Desk tasks (desk-bank.mjs joins them on, each after the older tasks of its question part, so the
   numbers students already know stay the same). Same format and rules as desk-bank.mjs; texts in desk-texts.mjs. */
export const more = (P, CHECK) => [
  /* ================= Paper 1 · Q1 · Comprehension (Text A) ================= */
  { id: 'comprehension-ferry', part: 'p1q1', text: 'ferry', checklist: CHECK.short,
    parts: [
      { q: 'Give two things that the Marianne carries besides passengers, according to paragraph 1. [2]', m: 2, a: 'Onions and roof tiles.',
        pts: [P('Onions.', 'onion'), P('Roof tiles.', 'tile'), P('The post.', 'post|mail|letter|parcel')] },
      { q: 'What does the woman at the harbour office suggest by her remark in paragraph 2? [1]', m: 1, a: 'She thinks the writer is making an odd choice, because the plane is the sensible way to go.',
        pts: [P('That it is a strange or unwise choice: the plane is the sensible way to go.', 'odd|strange|foolish|unwise|silly|mistake|mad|crazy|sensible|better|easier|faster|quicker|surpris|should fly|should take|should go by|puzzl|unusual|does not understand|doesn’t understand|waste of time')] },
      { q: 'Using your own words, explain what the writer means by saying that he walked the deck “feeling as though I had lost a tooth” (paragraph 3). [2]', m: 2, avoid: ['lost', 'tooth'],
        a: 'Something he was used to having with him had gone, and he could not stop noticing the gap, which made him uneasy.',
        pts: [P('Something familiar was missing.', 'missing|gone|without|not having|did not have|gap|absen|not there|no longer|used to having|part of him|rely|relie|disappear|taken away'),
          P('He kept noticing it, and it bothered him.', 'notic|bother|uneasy|uncomfort|aware|kept thinking|thinking about|think about it|distract|restless|annoy|strange|unsettl|irritat|anxious|odd|wrong')] },
      { q: 'Explain how the other passengers in paragraph 3 behave differently from the writer. [3]', m: 3,
        a: 'The writer turns to his phone and is restless when it stops working, but the others are not bothered. They simply carry on with everyday jobs: the teacher does her marking, and the brothers look after a door they are taking to their mother.',
        pts: [P('The writer relies on his phone and is restless without it.', 'phone|signal|restless|bored|nothing to do|lost without'),
          P('The others are calm; they are not troubled.', 'not bothered|not troubled|calm|untroubled|relax|content|unconcern|did not mind|do not mind|don’t|didn’t|not worried|at ease|patient|unbothered'),
          P('They carry on with ordinary, useful jobs: marking, caring for the door, washing.', 'marking|marks|teacher|door|brothers|tea towel|washing|jobs|everyday|ordinary|busy|occupied')] },
      { q: 'Explain why the writer describes the boat as “a shop, a postman and a newspaper” (paragraph 4). [3]', m: 3,
        a: 'It brings goods that the islanders cannot buy at home, such as cement and spectacles. It delivers parcels to particular people, like the old man’s medicine. It also spreads news from one island to the next, because the captain tells people what has happened elsewhere.',
        pts: [P('It brings goods the islanders need.', 'goods|cement|spectacles|glasses|supplies|buy|products|items|things they need|cake|food'),
          P('It delivers to particular people, like the post.', 'deliver|parcel|medicine|packet|letter|order'),
          P('It carries news from island to island.', 'news=|gossip|informat|captain tells|what has happened|babies|baby|stories')] },
      { q: 'What do the captain’s words and actions in paragraphs 4 and 5 suggest about her? [4]', m: 4,
        a: 'She waits while an old man reads his medicine label, although she has forty crates to unload, which suggests she is patient and puts people before the timetable. She shelters until the sea improves, so she will not take risks with safety. When the writer asks how long it will be, she repeats herself without apologising, which shows she is blunt and sure of her decision.',
        pts: [P('She waits for the old man even though there is work to do.', 'old man|label|forty crates|waits while|waited while|medicine'),
          P('So she is patient and caring; people come before the timetable.', 'patient|caring|kind|consider|thoughtful|people before|puts people|compassion|respect'),
          P('She shelters: she will not risk the boat or the passengers.', 'shelter|safe|risk|careful|cautious|responsib|headland'),
          P('She gives no apology or guess: blunt, honest and confident.', 'blunt|direct|honest|confiden|sure of|firm|no apology|without apolog|no nonsense|in charge|authority|matter of fact|decisive|certain'),
          P('She knows everyone’s news: she is part of the islands’ life.', 'part of|community|knows every|knows the|connect|trusted')] },
      { q: 'How do the writer’s feelings about the delay change in paragraph 5, and why? [2]', m: 2,
        a: 'At first he is impatient and asks how long it will last, but he becomes calm because there is nobody to blame and he is enjoying the company of the other passengers.',
        pts: [P('From impatience to calm acceptance.', 'calm|accept|relax|content|peace|stopped wanting|no longer|patient|at ease|did not mind|didn’t mind|enjoy'),
          P('Because nobody is to blame, or because of the company.', 'blame|fault|nobody to be|no one to be|weather|company|card|teacher|passengers|friend')] },
      { q: 'Explain what the writer gained by going slowly that the people on the plane did not (paragraph 6). [3]', m: 3,
        a: 'The passengers on the plane could see every island at once, but only from far away. He saw much less, yet he came to know the people who lived there and small details of their lives. He valued this so much that he had no wish to fly home.',
        pts: [P('The plane shows everything, but only from a distance.', 'far away|distance|from above|from the sky|saw all|see all|high up|whole chain|all at once|every island|at once|from the air|view'),
          P('He got to know the islanders and their lives.', 'know the|got to know|came to know|met=|people who|islanders|lives|lunch|personal|close|details|connect|door'),
          P('He valued it: he did not want to fly home.', 'not want|no wish|said no|not fly|won’t fly|fly home|valu|prefer|refus|enjoy|by boat|appreciat|worth')] },
    ] },

  { id: 'comprehension-tuner', part: 'p1q1', text: 'tuner', checklist: CHECK.short,
    parts: [
      { q: 'Give two reasons why the writer went to work with her father on Saturdays. [2]', m: 2, a: 'Her mother was at work, and she was too young to stay at home alone.',
        pts: [P('Her mother worked.', 'mother|mum'), P('She was too young to be left alone.', 'young|little|alone|by herself|left|on her own')] },
      { q: 'Using your own words, explain what the writer means when she says that her father knew his customers “not by their addresses but by their pianos” (paragraph 2). [2]', m: 2, avoid: ['address', 'knew'],
        a: 'He did not remember each place by its street or house. What he remembered was the instrument inside it and what was special or faulty about it.',
        pts: [P('Not by street, house or location.', 'street|house|location|where|road|place|number'),
          P('By the instrument and its particular faults or story.', 'instrument|fault|problem|characteristic|wrong with|special about|feature|story|condition|quirk')] },
      { q: 'Explain how the writer’s father tuned a piano (paragraph 3). [3]', m: 3,
        a: 'He struck two strings together and listened for a wobble in the sound where they did not agree. Then he moved his lever by a tiny amount until the wobble slowed down and disappeared.',
        pts: [P('He struck two strings together.', 'two strings|two notes|both strings|together|at the same time|pair'),
          P('He listened for the wobble where they did not match.', 'wobble|listen|by ear|clash|differ|not match|not agree|out of tune|quarrel|disagree'),
          P('He adjusted the lever very slightly until it stopped.', 'lever|slight|tiny|small amount|adjust|gently|little by little|hair')] },
      { q: 'What do the last two sentences of paragraph 3 suggest about how the writer felt as she watched her father? [2]', m: 2,
        a: 'She was fascinated, because she never became bored however often she saw it. She also found it satisfying and calming to see something put right.',
        pts: [P('Fascinated: she was never bored by it.', 'fascinat|never bored|never became bored|not bored|absorb|captivat|enjoy|loved|interest|wonder|delight|admir|amaz'),
          P('She found it soothing or satisfying, like something being put right.', 'sooth|calm|satisf|peace|relax|comfort|put right|perfect|order|neat|gentle')] },
      { q: 'Explain what the writer’s father means by “Half of it’s the piano” (paragraph 4). [2]', m: 2,
        a: 'He means that repairing the instrument is only part of his job. The other part is listening to people who need someone to talk to.',
        pts: [P('Tuning is only part of the job.', 'only part|part of|only half|not all|more than|not just|not only|other half|other part'),
          P('The rest is listening to people who need to talk.', 'listen|talk|lonel|company|someone to|comfort|support|problems|feelings|hear')] },
      { q: 'What does paragraph 5 suggest about the attitudes of the writer’s father and mother to money? [4]', m: 4,
        a: 'Her father goes back to the chapel although it has not paid, which suggests he cares more about helping people than about being paid. He is happy to take eggs or plums instead. Her mother does the accounts and “had opinions about this”, which suggests she is more practical, and frustrated because the family needs the money.',
        pts: [P('Her father goes on working for people who have not paid.', 'chapel|goes back|went back|not paid|without pay|unpaid|owed|free|third visit'),
          P('So he is generous: people matter more than payment.', 'generous|kind|cares more|matter more|more important|helping|not greedy|charit|trust'),
          P('He accepts eggs or plums as payment.', 'eggs|plums|gift|instead of money|food|in return'),
          P('Her mother disapproves or is frustrated.', 'disapprov|frustrat|annoy|critic|disagree|irritat|unhappy|did not like|opinions|cross|complain'),
          P('She is practical: she does the accounts and knows what the family needs.', 'practical|realis|accounts|needs the money|need the money|bills|afford|sensible|worr')] },
      { q: 'According to the writer’s father, why would she not make a piano tuner? [1]', m: 1, a: 'She did not have the patience.',
        pts: [P('She was not patient enough.', 'patien')] },
      { q: 'Explain how the last paragraph shows that the writer’s father has influenced the way she works as a doctor. Give two ways. [4]', m: 4,
        a: 'Like her father, she lets people talk, because she has noticed that her patients have often waited a long time and have things they need to say. She also tells young doctors to be as gentle as he was with his lever, touching the place that hurts “by no more than the width of a hair”. This shows she thinks of healing as careful listening, just as he thought of tuning.',
        pts: [P('She lets people talk, as he did.', 'lets people|let people|listen|let them talk|allow'),
          P('Because patients, like his customers, have waited and have things to say.', 'waited|waiting|saving up|need to say|want to say|things to say|like his customers|same as his customers'),
          P('She teaches doctors to be gentle and precise.', 'gentle|careful|lightly|width of a hair|precise|delicate|softly'),
          P('This copies how he used his lever.', 'lever|as he was|like his|tuning|when he tuned|same way|as he did|copies'),
          P('She passes his lessons on to the young doctors she trains.', 'young doctors|pass|teach|trains')] },
    ] },

  { id: 'comprehension-sounds', part: 'p1q1', text: 'sounds', checklist: CHECK.short,
    parts: [
      { q: 'Give two things that can be heard on the recording “of nothing at all” (paragraph 1). [2]', m: 2, a: 'A clock and somebody turning a page.',
        pts: [P('A clock.', 'clock|tick'), P('A fire settling.', 'fire'), P('Somebody turning a page.', 'page|book')] },
      { q: 'Using your own words, explain why Hana Weiss is always “in a hurry” (paragraph 2). [2]', m: 2, avoid: ['hurry', 'leave nothing behind', 'gone by lunchtime', 'unlike teapots'],
        a: 'Once a machine is no longer used, its noise disappears immediately. It cannot be found later, as an old object can, so she must record it before that happens.',
        pts: [P('A sound disappears at once when the thing making it stops.', 'disappear|vanish|dies|lost|immediate|straight away|at once|stops|no longer|same day'),
          P('It cannot be recovered later, as an object can.', 'cannot be|can’t be|never be|no second chance|too late|before that|before it|object|recover|forever|for ever|permanent')] },
      { q: 'Explain how Weiss’s recording of the telephone exchange led to her career (paragraph 3). [3]', m: 3,
        a: 'She recorded the switchboards for her mother during a holiday job, and soon afterwards they were scrapped, so her tape became the only one left. A film company paid her for a copy. She spent the money on a better microphone and began contacting factories to record more.',
        pts: [P('She recorded the switchboards during a holiday job, just before they went.', 'holiday job|for her mother|switchboard|scrapped|replaced|soon after'),
          P('Hers was the only recording left, so a film company bought a copy.', 'only one|only record|film company|bought|paid'),
          P('She used the money for a better microphone and wrote to factories.', 'microphone|factories|factory|equipment')] },
      { q: 'Using your own words, explain what is meant by saying that Weiss’s job is “half detective story, half diplomacy” (paragraph 4). [2]', m: 2, avoid: ['detective', 'diploma'],
        a: 'She has to search for clues about which noises are about to disappear, and she has to be tactful so that people agree to let her record.',
        pts: [P('She searches for clues to what is about to close or change.', 'clue|search|investigat|find out|track|look for|hunt|discover|evidence|looks for|research'),
          P('She has to win people over tactfully.', 'tact|persua|win over|win them|polite|convinc|agree|charm|negotiat|careful with people|permission|trust')] },
      { q: 'Give one reason why people are unwilling to let Weiss record at first (paragraph 4). [1]', m: 1, a: 'They are suspicious of a stranger with a microphone.',
        pts: [P('They are busy, puzzled or suspicious, or think that she is checking on their noise.', 'suspic|busy|puzzl|stranger|confus|council|noise dep|complain|not understand|trust')] },
      { q: 'Explain why people can be deeply moved when they hear the recording of their own workplace (paragraph 4). [3]', m: 3,
        a: 'They have heard the noise every day for years, so they no longer notice it. The headphones make them pay attention to it again, and they realise that it has been part of their lives and may soon be gone.',
        pts: [P('They had heard it so often that they no longer noticed it.', 'no longer notic|stopped notic|stopped hearing|used to it|every day|for years|thirty years|ignore|background|take it for granted|taken it for granted'),
          P('The headphones make them really listen again.', 'headphones|attention|really listen|listen properly|hear it again|hear it properly|fresh|first time|focus'),
          P('They realise that it has been part of their lives, or that it will be lost.', 'part of their|their lives|memor|realis|soon be|about to|lost|gone|miss it|past|years of their|matters|means')] },
      { q: 'Explain how Weiss changed the councillor’s mind (paragraph 5). [4]', m: 4,
        a: 'He doubted that the archive was worth its cost. Instead of arguing, she invited him to watch her play the doors at a home for older people. He saw a woman who hardly spoke begin to describe her past in detail, which showed that the sounds could bring back memories. Now he wants to find a sound from his own childhood.',
        pts: [P('He doubted that the archive was worth the money.', 'cost|money|worth|doubt|waste|needed|expens|sceptic'),
          P('She showed him instead of arguing: she took him to the home.', 'instead of arguing|instead of writing|invited|took him|showed him|visit|home for|did not argue|with her'),
          P('A woman who hardly spoke began to talk.', 'woman|hardly spoke|barely spoke|rarely spoke|began to talk|began to describe|started to'),
          P('This proved that sounds bring back memories and help people.', 'memor|past|proved|benefit|help people|recall|remember|value|brings back|unlock'),
          P('He now looks for his own grandmother’s gate.', 'gate|grandmother|childhood|his own|headphones')] },
      { q: 'What do Weiss’s newest recordings, and the recording she makes of the writer, suggest about the way she thinks? [3]', m: 3,
        a: 'She thinks ahead: she wants to save sounds before they disappear, not afterwards. She values ordinary things that everyone else ignores, and she sees that the present will be the past one day, which is why she dates the recording of the corridor.',
        pts: [P('She thinks ahead: she wants to save sounds before they are gone.', 'ahead|before|in advance|future|early|get there first|prepar|plan'),
          P('She values ordinary sounds that others ignore.', 'ordinary|everyday|common|ignore|not notice|value|unnoticed|overlook|normal|importan'),
          P('She sees that the present will one day be history.', 'one day|present|today will|history|will be the past|become the past|date|nothing lasts|temporary|change')] },
    ] },

  /* ================= Paper 1 · Q2(a) · Summary (Text B) ================= */
  { id: 'summary-garden', part: 'p1q2a', text: 'garden', levels: ['sumR', 'sumW'], target: [0, 120], checklist: CHECK.summary,
    prompt: 'Summarise the ways in which the garden has been good for the school and for the people in it, as described in Text B. Write your summary in continuous prose, in your own words as far as possible, and in no more than 120 words. [15]',
    points: [
      P('Fresh produce for school lunches.', 'fresh|produce|salad|canteen|lunch'),
      P('Students eat vegetables that they grew themselves.', 'eat|willing|refused|healthier'),
      P('Selling the rest pays for things such as benches.', 'sell|sale|surplus|fund|money|income|profit'),
      P('Lessons use real examples (biology, maths).', 'lesson|biology|science|math|practical'),
      P('A calm refuge from a noisy school.', 'calm|quiet|peace|refuge|restful|escape'),
      P('New students make friends without needing much English.', 'friend|newcomer|english|language'),
      P('Students who are rarely trusted learn responsibility.', 'responsib|trust|reliab'),
      P('Older local people visit and share their knowledge.', 'older|grandparent|elder|resident|expertise|knowledge|communit'),
      P('Those visitors find company.', 'company|lonel|social'),
      P('Kitchen waste is composted.', 'compost|waste|scraps|peelings|recycl'),
      P('Rain drains away: less flooding.', 'flood|drain|rain'),
      P('More wildlife.', 'wildlife|butterfl|insect|nature'),
      P('It teaches perseverance and a realistic view of success.', 'persever|persist|resilien|patien|realis|keep going|setback|failure'),
    ],
    model: 'The garden supplies the canteen with fresh produce, and pupils willingly eat vegetables that they once refused because they have raised them. Selling the surplus funds improvements. Lessons benefit too, since science and mathematics can be studied through real examples. It offers a peaceful refuge to those who dislike crowds, helps newcomers to form friendships without fluent English, and lets students who are rarely trusted prove themselves reliable. Older residents now visit, passing on their expertise and enjoying company in return. The site itself has improved: scraps are composted, heavy rain drains away instead of flooding classrooms, and insects have returned. Finally, its setbacks teach young people realism and persistence.' },

  { id: 'summary-station', part: 'p1q2a', text: 'station', levels: ['sumR', 'sumW'], target: [0, 120], checklist: CHECK.summary,
    prompt: 'Summarise the difficulties of living and working at the weather station, according to Text B. Write your summary in continuous prose, in your own words as far as possible, and in no more than 120 words. [15]',
    points: [
      P('Supplies come only twice a year, so fresh food runs out.', 'supplies|food|twice a year|deliver'),
      P('Water is limited, so washing is too.', 'water|washing|shower|wash'),
      P('The wind is always loud.', 'wind+constant|never|always|loud|roar|noise|noisy'),
      P('Going out is dangerous, and sometimes not allowed.', 'danger|hazard|unsafe|risk|indoors|trap|confin|rope'),
      P('Weeks of winter darkness.', 'dark|daylight|sunlight|no sun'),
      P('People cannot sleep properly.', 'sleep|insomnia|awake'),
      P('Readings must be taken day and night in any weather.', 'around the clock|day and night|every three|reading|measurement|at night|all hours'),
      P('Broken equipment must be mended with whatever is there.', 'repair|mend|broken|fix|improvis'),
      P('There is no doctor.', 'doctor|medical|dentist|ill|injur'),
      P('No privacy: colleagues get on each other’s nerves.', 'privacy|irritat|alone|annoy|closely|same people'),
      P('Contact with home is unreliable.', 'internet|contact|communicat|connection|unreliable'),
      P('Missing important family events.', 'birthday|family|occasion|celebration|miss'),
      P('It is bitterly cold, indoors and out.', 'cold|freez|froz|temperature|icy'),
    ],
    model: 'With supplies arriving only twice a year, fresh food soon disappears, and washing is restricted because water is scarce. The cold is severe, and the wind roars constantly, makes every outdoor trip hazardous and sometimes traps everyone inside. For weeks in winter there is almost no daylight, and people struggle to sleep. The work never pauses: measurements must be taken around the clock, whatever the conditions. Broken equipment has to be repaired with anything available, and there is no trained medical help if someone is hurt. Living so closely with a handful of colleagues, without privacy, causes irritation. Contact with home is unreliable, and missing important family events is painful.' },

  { id: 'summary-saturday', part: 'p1q2a', text: 'saturday', levels: ['sumR', 'sumW'], target: [0, 120], checklist: CHECK.summary,
    prompt: 'Summarise what young people can gain from having a part-time job, according to Text B. Write your summary in continuous prose, in your own words as far as possible, and in no more than 120 words. [15]',
    points: [
      P('Money of their own.', 'money|income|earn|wage|independen'),
      P('An understanding of what things really cost.', 'value|cost|worth|price|careful'),
      P('Confidence in talking to anyone.', 'confiden|talk to|strangers|communicat|shy'),
      P('Staying calm with difficult people.', 'calm|temper|rude|difficult|self-control|patien'),
      P('Reliability: others depend on you.', 'reliab|depend|colleagues|punctual|responsib|absent'),
      P('Initiative: seeing what needs doing.', 'initiative|without being told|instruct|proactive'),
      P('Using time well, which can improve school work.', 'time|organis|efficien'),
      P('Meeting people of other ages and backgrounds.', 'background|different ages|other ages|people of|meet|mix'),
      P('Ideas for a future career.', 'career|future|profession|ideas'),
      P('Finding out what work would not suit them.', 'not suit|would not|dislike|not want|avoid|unsuit'),
      P('Something memorable to talk about at interviews.', 'interview|application|applying|employer'),
    ],
    model: 'A part-time job gives young people money of their own and teaches them its true value. Serving the public builds the confidence to talk to strangers and the self-control to stay calm when others are rude. Because colleagues suffer if someone is absent, workers become reliable, and they learn to use their initiative rather than wait for instructions. Fitting employment around schoolwork encourages better use of time. A job also introduces teenagers to people of different ages and backgrounds, whose experience can suggest possible careers, while revealing which kinds of work would not suit them. Finally, it supplies memorable examples that can set them apart at interviews.' },

  /* ================= Paper 1 · Q2(b) · Writer's attitude (Text B) ================= */
  { id: 'attitude-garden', part: 'p1q2b', text: 'garden', levels: ['att5'], checklist: CHECK.attitude, quotesOk: true,
    prompt: 'What is the speaker’s attitude towards the doubts and difficulties that the garden has faced? Support your answer with details from Text B. [5]',
    points: [
      P('Good-humoured, not bitter, about the doubters.', 'humour|humor|amus|joke|good-natured|not bitter|teas|light-hearted|playful'),
      P('Quietly triumphant: the garden has proved them wrong.', 'proud|pride|triumph|proved|proves|wrong|satisf|vindicat|confident|show them'),
      P('Honest about failures instead of hiding them.', 'honest|open|frank|admit|realis|not hide|paradise'),
      P('Hints at how hard and lonely it sometimes was.', 'lonel|only me|discourag|hard|disappoint|alone'),
      P('Values setbacks as part of what the garden teaches.', 'value|lesson|teach|learn|part of it|truthful|worth'),
    ],
    model: 'The speaker is good-humoured about the difficulties and quietly proud of having overcome them. Repeating the governor’s remark that the garden was “a charming way to lose a hundred pounds”, with his permission, teases him without bitterness, because the garden has proved him wrong; the final “show them this” sounds triumphant. The speaker is also honest. There is no claim that it is “paradise”, and problems are treated as a joke, such as the slugs’ “professional interest in the lettuces”. The admission that there were “weeks when it was only me” is more serious and hints at lonely, discouraging times. Yet the speaker has come to value these setbacks: a garden teaches young people “more truthfully” than easy promises do.' },

  { id: 'attitude-station', part: 'p1q2b', text: 'station', levels: ['att5'], checklist: CHECK.attitude, quotesOk: true,
    prompt: 'What is Ros’s attitude towards her life on the island? Support your answer with details from Text B. [5]',
    points: [
      P('Humorous about the hardships.', 'humour|humor|joke|wry|amus|laugh|cheerful'),
      P('Honest: it is not romantic, and she cannot recommend it.', 'honest|truth|recommend|frank|open|not romantic|realis'),
      P('Homesick or sad at times.', 'homesick|sad|miss|flattened|lonel|hurt|painful'),
      P('Exasperated by, but fond of, the others.', 'fond|trust|affection|irritat|exasperat|annoy|toast'),
      P('Filled with wonder by the stars.', 'wonder|awe|stars|beaut|amaz|moved'),
      P('Proud to be part of a long tradition; she chooses to stay.', 'proud|pride|belong|part of|stay|second year|tradition|commit'),
    ],
    model: 'Ros’s attitude is mixed: she is honest about how hard life is, yet deeply attached to it. She treats discomfort as comedy, describing the roof “thinking about leaving” and signing off as “slightly smelly”, which shows cheerful resilience. The humour drops when she misses her father’s birthday: it “flattened” her, a blunt word that reveals real homesickness. She is exasperated by her colleagues and the way they “eat toast”, but would trust any of them with her life. Finally, wonder and pride win. The stars were so many that “it looked like a mistake”, and seeing her own number beneath “eighty years of other people’s numbers” makes her feel that she belongs, so she chooses to stay.' },

  { id: 'attitude-saturday', part: 'p1q2b', text: 'saturday', levels: ['att5'], checklist: CHECK.attitude, quotesOk: true,
    prompt: 'What is the speaker’s attitude towards Mr Petrakis? Support your answer with details from Text B. [5]',
    points: [
      P('Critical: she admits that he was a bad manager.', 'critic|terrible|bad manager|faults|harsh|unfair|strict'),
      P('Amused by him: his faults are told as jokes.', 'amus|humour|humor|joke|comic|funny|teas|exaggerat'),
      P('Grateful for what he did when her father was ill.', 'grateful|gratitude|thank|appreciat|hospital|ill'),
      P('Admiring: his kindness was silent and modest.', 'admir|respect|kind|modest|quiet|saying nothing|generous|envelope'),
      P('Regret at not thanking him.', 'regret|never thanked|guilt|sorry|wish'),
      P('She understands him now: he would have hated thanks.', 'understand|hated|knows him|affection|fond'),
    ],
    model: 'The speaker is openly critical of Mr Petrakis but remembers him with great affection and respect. She calls him “a terrible manager” and lists his faults in short, comic sentences: he “shouted” and called everyone “you”. The exaggeration is amused, not angry. The tone then changes. When her father was ill he drove her to the hospital every evening, “saying nothing whatever”, and left her full wages “as if it had simply grown there”. These details show that she admires a kindness which tried not to be noticed. There is regret too, in “I never thanked him properly”, but also understanding, since “he would have hated it” shows how well she came to know him.' },

  /* ================= Paper 1 · Q3(a)–(c) · Short language questions (Text C) ================= */
  { id: 'short-language-swarm', part: 'p1q3abc', text: 'swarm', checklist: CHECK.short,
    parts: [
      { q: '(a) Give two details from paragraph 1 which suggest that Aunt Safiya is not worried about the swarm. [2]', m: 2, a: 'She finishes her toast before she leaves, and she lets her niece carry the box.',
        pts: [P('She finishes her toast first.', 'toast|breakfast|eat'), P('She makes a joke about “at once”.', 'joke|at once|phrase'), P('She lets her niece, who has no experience, carry the box.', 'carry|box|niece|narrator')] },
      { q: '(b) Using your own words, explain what the writer means by each of the words in italics: (i) The head teacher *hovered* by the bins (paragraph 3) (ii) the *stragglers* pattered past my veil (paragraph 6) (iii) walked in under the flap, *unhurried* (paragraph 6). [3]', m: 3, avoid: ['hover', 'straggl', 'unhurried', 'hurr'],
        a: '(i) He waited nervously nearby, not sure what to do. (ii) The last few bees, which had been left behind by the rest. (iii) Calmly taking their time.',
        pts: [P('(i) Waited nearby, uncertain what to do.', 'nervous|not sure|unsure|uncertain|nearby|hesita|hung about|hung around|lingered|did not know what|anxious'),
          P('(ii) The last ones, left behind by the rest.', 'last|left behind|behind the rest|slowest|remaining|separated|late|behind the others'),
          P('(iii) Taking their time; not rushing.', 'taking their time|not rush|without rush|slow|leisurely|no rush|relaxed|steady pace|calmly')] },
      { q: '(c) Explain what the narrator’s thoughts, words and actions in paragraph 4 suggest about her feelings, and how they change. Use two details from the paragraph. [5]', m: 5,
        a: 'She works out “how long it would take me to reach the car”, which shows that she is frightened and wants to escape. She is honest enough to admit that she was not brave. Her question “What if I drop it?” suggests that she is afraid of failing as well as of the bees. Her aunt’s calm answer takes the fear away, and by the end she lifts the box above her head, which shows new courage and trust in her aunt.',
        pts: [P('She works out how long it would take to reach the car.', 'car|how long'),
          P('She is frightened and wants to escape.', 'fright|afraid|scared|fear|escape|run away|terrif|nervous|panic'),
          P('“What if I drop it?”: she is afraid of failing.', 'drop|fail|mistake|let her aunt down|not trust herself|doubt|responsib'),
          P('Her aunt’s simple answer calms her.', 'calm|reassur|answer|nothing to lean|aunt’s reply|aunt’s words|takes the fear|took away'),
          P('She lifts the box: she finds courage, or trusts her aunt.', 'lift|courage|brave|trust|determin|overcome|confiden'),
          P('She is honest about herself.', 'honest|admit|truthful')] },
    ] },

  { id: 'short-language-dust', part: 'p1q3abc', text: 'dust', checklist: CHECK.short,
    parts: [
      { q: '(a) Give two details from paragraph 1 which suggest that the journey had been uneventful so far. [2]', m: 2, a: 'The passengers were asleep, and there was nothing but desert to look at.',
        pts: [P('Passengers were asleep.', 'asleep|sleep|slept'), P('There was nothing but desert to see.', 'desert|nothing to see|nothing to look|scenery|outside|view'), P('Nothing had gone wrong by noon.', 'gone wrong|noon|no problems'), P('A baby was calmly chewing a strap.', 'baby|strap|chew')] },
      { q: '(b) Using your own words, explain what the writer means by each of the words in italics: (i) a flock of birds, low and *ragged* (paragraph 2) (ii) Sand hissed along the metal, *hunting* for a way in (paragraph 4) (iii) without any *ceremony*, there was the road (paragraph 6). [3]', m: 3, avoid: ['ragged', 'hunt', 'ceremony'],
        a: '(i) Uneven and out of order, not flying in a neat group. (ii) Searching hard and not giving up. (iii) Quite simply, with no fuss or announcement.',
        pts: [P('(i) Uneven, untidy, out of formation.', 'uneven|untidy|disorder|out of order|not neat|messy|irregular|scatter|disorganis|broken up|no order'),
          P('(ii) Searching determinedly.', 'search|look|seek|trying to find|determin|probing|exploring'),
          P('(iii) With no fuss, drama or warning.', 'fuss|drama|announce|warning|simply|show|big moment|celebrat|notice')] },
      { q: '(c) Explain what Mr Idris’s words and actions in paragraph 3 suggest about him. Use two details from the paragraph. [5]', m: 5,
        a: 'He slows down although a passenger is begging him to speed up, which suggests that he stays calm under pressure and trusts his own experience. He turns off the lights so that a lorry will not follow them off the road, which shows that he knows exactly what the dangers are. He explains this honestly, and jokes that he is “bored of it already”, which shows he understands that frightened people need to be reassured.',
        pts: [P('He slows down, although he is begged to go faster.', 'slow|begg|speed up|faster|pressure'),
          P('He is calm and trusts his own judgement.', 'calm|composed|not panic|judgement|judgment|confiden|steady|in control|own experience'),
          P('He turns off the lights because of the lorry.', 'lights|lorry'),
          P('He is experienced and knows the dangers.', 'experien|knows|nineteen|knowledge|dangers|expert|safety'),
          P('He jokes that he is bored.', 'joke|bored|humour|humor'),
          P('He understands people’s fear and reassures them.', 'reassur|understands|comfort|calm them|calms|frightened|leader|settle')] },
    ] },

  { id: 'short-language-understudy', part: 'p1q3abc', text: 'understudy', checklist: CHECK.short,
    parts: [
      { q: '(a) Give two details from paragraph 1 which suggest why Daniel was chosen to play the King. [2]', m: 2, a: 'He has a powerful voice, and the way he stands makes people look at him.',
        pts: [P('His voice is like a church organ: powerful.', 'voice|organ|loud'), P('He has a commanding way of standing.', 'stand|stood|posture|presence|scenery'), P('He is never ill: reliable.', 'never ill|cold|reliab|healthy')] },
      { q: '(b) Using your own words, explain what the writer means by each of the words in italics: (i) makes the work *bearable* (paragraph 1) (ii) stepped away from me, quite *deliberately* (paragraph 4) (iii) He was *generous* about it (paragraph 7). [3]', m: 3, avoid: ['bear', 'deliberat', 'generous', 'generos'],
        a: '(i) Possible to put up with. (ii) On purpose, having decided to do it. (iii) Kind about it, instead of being jealous.',
        pts: [P('(i) Possible to put up with.', 'put up with|tolera|endur|cope|manage|not so bad|accept|possible to'),
          P('(ii) On purpose.', 'on purpose|intention|meant to|decided|planned|not by accident|purpose'),
          P('(iii) Kind and fair, not jealous.', 'kind|not jealous|without jealousy|instead of being jealous|good-natured|nice|fair|praise|unselfish|gracious|big-hearted|supportive')] },
      { q: '(c) Explain what Ms Adeyemi’s words and actions in paragraph 4 suggest about her. Use two details from the paragraph. [5]', m: 5,
        a: 'She admits that “Nobody ever can” remember the beginning, which is honest and makes Theo feel that his fear is normal. She then asks what the King is doing, which is clever, because it gives him a simple action to think about instead of his lines. She uses her programme to make the crown fit, so she is practical and quick. Finally she steps away, which shows that she trusts him to manage alone.',
        pts: [P('She admits that nobody can remember the beginning.', 'nobody|admit|honest|does not pretend|truth'),
          P('This reassures him: his fear is normal.', 'normal|reassur|comfort|not alone|everyone feels|understand'),
          P('She asks what the King is doing, to give him an action to think about.', 'asks|ring=|action=|something to do|what the king|focus|distract'),
          P('She makes the crown fit: practical and observant.', 'crown|programme|practical|observ|resourceful|quick|notice'),
          P('She steps away: she trusts him.', 'steps away|stepped away|steps back|trust|independ|confiden|faith|believes in'),
          P('She stays calm.', 'calm|whisper|composed|not panic')] },
    ] },

  /* ================= Paper 1 · Q3(d) · Writer's use of language (Text C) ================= */
  { id: 'language-swarm', part: 'p1q3d', text: 'swarm', levels: ['eff10'], target: [200, 250], paras: [2, 5], need: 6, checklist: CHECK.effects, quotesOk: true,
    prompt: 'Re-read paragraphs 2 and 5. Explain how the writer uses language to convey the narrator’s first sight of the swarm and what it was like to stand underneath it. Choose three examples of words and phrases from each paragraph, including imagery, to support your answer. Write about 200–250 words. [10]',
    model: `In paragraph 2 the swarm is alarming because it seems to be a single living thing. Its surface “crawled and glittered like boiling treacle”: treacle is thick, dark and slow, but “boiling” makes it violent, so the bees look both rich and dangerous. The image of the tree having “grown a dark heart” is stranger still, as if something hidden inside the body were hanging in the open, beating, where nobody should see it. Even the air is “stitched with bees”, which turns their flight into thread drawn tight and suggests that the whole scene is being sewn up around the narrator.

In paragraph 5 she is inside the experience instead of looking at it. The hum “closed over me like water”, so the sound becomes something she could drown in, surrounding her completely and cutting her off. Yet the bees on her sleeves are “light as eyelashes, reading me”: eyelashes are delicate and intimate, and “reading” makes the insects seem curious rather than hostile, so we feel her terror start to turn into wonder. Finally the box “woke up in my hands and sang”. What was a cardboard box is suddenly alive, and “sang” replaces the earlier “furious” noise with something close to joy. Together the images carry us from horror at a monstrous object to an astonished closeness with it.` },

  { id: 'language-dust', part: 'p1q3d', text: 'dust', levels: ['eff10'], target: [200, 250], paras: [2, 4], need: 6, checklist: CHECK.effects, quotesOk: true,
    prompt: 'Re-read paragraphs 2 and 4. Explain how the writer uses language to convey the approach of the dust storm and the experience of being trapped inside it. Choose three examples of words and phrases from each paragraph, including imagery, to support your answer. Write about 200–250 words. [10]',
    model: `In paragraph 2 the storm is frightening because it is so calm. The pylons “walked into it one by one”, as if they were obedient victims giving themselves up; the storm does not need to chase anything. The sun shrinks to a coin and “somebody pocketed it”, which turns the loss of daylight into a casual theft, quick and beyond anyone’s control. The birds are “like scraps of burnt paper running from their own fire”: scraps are helpless and already ruined, so their panic suggests that escape is impossible.

In paragraph 4 the calm turns into an attack. The sand is “hunting for a way in”, like a predator that has caught the scent of the people inside, and the hiss of it makes the threat seem deliberate. The darkness is “a brown sack pulled over our heads”, an image from a kidnapping, which is rough, stifling and close to the skin; we almost struggle for breath with the narrator. Most sinister of all is the wind “trying the door, patiently, like someone going through a bunch of keys”. A burglar who is in no hurry is more disturbing than one who kicks the door, because he expects to succeed. Together the images give the storm a mind of its own, so that the passengers seem not just caught in bad weather but chosen as its prey.` },

  { id: 'language-understudy', part: 'p1q3d', text: 'understudy', levels: ['eff10'], target: [200, 250], paras: [3, 5], need: 6, checklist: CHECK.effects, quotesOk: true,
    prompt: 'Re-read paragraphs 3 and 5. Explain how the writer uses language to convey Theo’s fear before the play and what happens to him on the stage. Choose three examples of words and phrases from each paragraph, including imagery, to support your answer. Write about 200–250 words. [10]',
    model: `In paragraph 3 Theo feels too small for what is being asked of him. In the King’s coat he is “like a candle in a barn”, a weak, flickering light in a huge dark space, so we see both how little of the costume he fills and how easily his courage could go out. His lines were stacked like plates, but now he feels “the whole cupboard tilt”: we wait for a crash that would be loud, sudden and impossible to repair. His blood is “marching up and down in my ears with nowhere to go”, like a soldier trapped before a battle, which makes his fear restless and noisy.

In paragraph 5 the stage first seems dangerous. The light breaks over him “like a hot white wave”, overwhelming and dazzling, as if he might be swept off his feet. The silence “tightened until you could have plucked it”, like a string on an instrument, and the tension is almost painful because we expect it to snap. Then it is released. The laugh runs along the rows “like a lit fuse”, which is quick, bright and full of energy: a fuse usually leads to destruction, but here it sets off his success, as though the audience had caught fire with him. The images move from things that are fragile and about to break to something powerful that he has set alight himself.` },

  /* ================= Paper 1 · Q4 · Extended response (Text C) ================= */
  { id: 'extended-swarm', part: 'p1q4', text: 'swarm', levels: ['extR', 'extW'], target: [250, 300], form: 'journal', checklist: CHECK.extended,
    prompt: 'You are Aunt Safiya. That evening you write an entry in your journal. In your journal entry you should: describe what you found at the school and how you dealt with it; explain how your niece has behaved since she came to stay, and how she behaved today; give your thoughts about your niece and what you hope will happen next. Base your journal entry on what you have read in Text C, but be careful to use your own words. Address each of the bullet points. Write about 250–300 words. [20]',
    bullets: ['What you found at the school and how you dealt with it', 'How your niece has behaved, before today and today', 'Your thoughts about her, and your hopes'],
    points: [
      { ...P('A swarm hanging from the lime tree by the gate.', 'lime|tree|branch|gate'), b: 1 },
      { ...P('Children watching from the hall.', 'children|window|faces|pupils'), b: 1 },
      { ...P('The head teacher had fly spray: he was frightened.', 'spray|head teacher|headmaster|headteacher'), b: 1 },
      { ...P('Swarming bees are homeless and gentle.', 'homeless|no home|gentle|harmless|nothing to defend|nowhere to live'), b: 1 },
      { ...P('She shook the branch and the bees fell into the box.', 'shook|shake|box'), b: 1 },
      { ...P('The rest followed the queen.', 'queen|followed|the rest|the others'), b: 1 },
      { ...P('The niece claimed not to be afraid but kept away from the hives.', 'excuse|avoid|other end|kept away|pretend|claim|far end'), b: 2 },
      { ...P('She wanted to run, and asked what would happen if she dropped it.', 'drop|run|car|bolt'), b: 2 },
      { ...P('She held the box, trembling, and did not drop it.', 'trembl|shak|held|steady|did not let go|eyes shut'), b: 2 },
      { ...P('She used her aunt’s words to the head teacher.', 'my own words|my words|repeated|told him|explained to'), b: 2 },
      { ...P('She had nowhere else to go: like the bees.', 'nowhere else|like the bees|swarm herself|between homes|sent here|sent to me|unwanted'), b: 3 },
      { ...P('Proud, though she would not say so.', 'proud|pride|impress|admire|brave'), b: 3 },
      { ...P('The empty hive: something of her own to look after.', 'hive|look after|her own|responsib'), b: 3 },
      { ...P('She hopes that the girl will stay longer than the summer.', 'stay|longer than|after the summer|autumn|september|belong|home here'), b: 3 },
    ],
    model: `Tuesday

A swarm, and a beauty. It had settled in the lime tree by the school gate, as big as a pillow, with the whole school gaping at it through the hall windows. The poor head teacher was guarding the bins, armed with insect spray. I explained that swarming bees have nothing to defend and are never better-tempered, but I don’t think he heard a word until I had taken the can away. After that it was simple: ladder, one good shake, and down they came into the apple box. The rest followed their queen inside within the hour.

It wasn’t the bees I was watching, though. For eleven days that girl has told me she doesn’t mind the hives, and for eleven days she has discovered urgent business at the far end of the garden. I never argued. I just gave her the box. She went the colour of milk, and I could see her measuring the distance to the car. She asked what would happen if she dropped it. I said we would pick it up, and up went her arms. They trembled the whole time, and her eyes were screwed shut, but she held on. Afterwards I heard her calmly telling the head teacher what I had told him, as if she had kept bees for years.

I ought to have said how proud I was. She was sent here because nobody knew where else to send her, and I think she knows it. No wonder she understood them: turned out of one home and waiting for the next.

So I mentioned the spare hive instead. She said that she would think about it. She was hugging that box as she said it. A colony needs looking after well into the winter. I do hope she has noticed.` },

  { id: 'extended-dust', part: 'p1q4', text: 'dust', levels: ['extR', 'extW'], target: [250, 300], form: 'news', checklist: CHECK.extended,
    prompt: 'You are a journalist. The next day you interview Mr Idris and some of his passengers, and write a report for your newspaper. In your newspaper report you should: describe what happened when the storm reached the bus; explain what the driver did, and why; explain how the passengers reacted, and what others could learn from what happened. Base your newspaper report on what you have read in Text C, but be careful to use your own words. Address each of the bullet points. Write about 250–300 words. [20]',
    bullets: ['What happened when the storm reached the bus', 'What the driver did, and why', 'How the passengers reacted, and what others could learn'],
    points: [
      { ...P('The storm appeared without a sound on the horizon.', 'silent|without a sound|no warning|horizon|wall'), b: 1 },
      { ...P('Daylight disappeared.', 'dark|daylight|sun|black'), b: 1 },
      { ...P('The bus was rocked by the wind.', 'rock|shook|shak|sway|wind'), b: 1 },
      { ...P('Sand got inside and covered everyone.', 'sand|dust|coated|covered'), b: 1 },
      { ...P('It lasted over half an hour.', 'half an hour|thirty|forty minutes|two thousand|lasted'), b: 1 },
      { ...P('He slowed down and left the road.', 'slow|off the road|pulled|left the road'), b: 2 },
      { ...P('He turned off the lights so that nobody would follow them into the bus.', 'lights|headlights|lorry|follow'), b: 2 },
      { ...P('He told people to close vents and breathe through wet cloth.', 'vent|wet|damp|cloth|breath'), b: 2 },
      { ...P('He joked and reassured them.', 'joke|calm|reassur|humour|bored|laugh'), b: 2 },
      { ...P('He took water to every row, and sheltered the baby with his cardigan.', 'cardigan|baby|torch|every row|each row'), b: 2 },
      { ...P('Strangers held hands and counted aloud together.', 'count|held hands|holding hands|hand'), b: 3 },
      { ...P('Everyone helped to dig the bus out.', 'dig|dug|shovel|wheels'), b: 3 },
      { ...P('One passenger dug with a folder of certificates.', 'folder|certificate|student|interview'), b: 3 },
      { ...P('Lessons: stop, lights off, carry water and cloth, stay together.', 'lesson|advice|learn|carry|never try|do not try|remember|should'), b: 3 },
    ],
    model: `“BORED OF IT ALREADY”: DRIVER’S CALM SAVES FORTY IN DUST STORM

Forty passengers travelling from Kessa to the coast yesterday reached safety last night, five hours late and covered in dust, after a violent storm swallowed their bus in open desert.

It gave almost no warning. “It was completely silent,” said the young mother who saw it first. “It looked like a wall.” Within minutes the daylight had gone. The wind rocked the bus from side to side, and sand forced its way through gaps too small to see, coating everyone on board. The darkness lasted for more than half an hour.

Passengers believe they owe their safety to the driver, Mr Idris, who refused to race the storm. Instead he slowed down, parked well away from the road and switched off every light. “If a lorry sees your lights, it thinks you are the road,” he explained. He told passengers to shut the vents and breathe through damp cloth, then carried water to each row, and even turned his own cardigan into a shelter for a baby. It was, he said, his twentieth storm.

Not everyone was so calm. A refrigerator salesman admitted that he had pleaded with the driver to go faster. In the dark he took the hand of the teenager in front and began to count. Soon the whole bus was counting with him. Afterwards everybody helped to free the wheels; one student, on her way to a college interview, dug with a folder that held her certificates.

The lesson for travellers is simple. Do not try to outrun a storm: leave the road, turn off your lights, and always carry water and a cloth. Mr Idris would add one more piece of advice. “Talk to the person next to you,” he said. “It passes more quickly.”` },

  { id: 'extended-understudy', part: 'p1q4', text: 'understudy', levels: ['extR', 'extW'], target: [250, 300], form: 'interview', checklist: CHECK.extended,
    prompt: 'You are Ms Adeyemi, the director of the play. After the last night you are interviewed for the school website. The interviewer asks you these three questions: What happened before the curtain went up on the night of Daniel’s accident, and what was going through your mind? How did you help Theo, and how did he cope on the stage? What do you think that Theo, Daniel and the rest of the cast have learned? Write the words of the interview. Base it on what you have read in Text C, but be careful to use your own words. Address each of the questions. Write about 250–300 words. [20]',
    bullets: ['Before the curtain went up: what happened, and your thoughts', 'How you helped Theo, and how he coped', 'What the cast have learned'],
    points: [
      { ...P('Daniel hurt his wrist falling off his bicycle.', 'wrist|bike|bicycle'), b: 1 },
      { ...P('The audience was already arriving.', 'audience|arriving|seats|coming in|full'), b: 1 },
      { ...P('She hid her own worry and did not run.', 'walk|run|panic|terrified|worried|nervous|hid'), b: 1 },
      { ...P('She never offered to cancel.', 'cancel|call it off|send everyone home'), b: 1 },
      { ...P('Theo knew every line but had never expected to go on.', 'every line|knew the|by heart|understudy|script|rehears'), b: 1 },
      { ...P('The costume was too big for him.', 'coat|crown|too big|costume'), b: 2 },
      { ...P('She made the crown fit with her programme.', 'programme|folded|paper'), b: 2 },
      { ...P('She told him to look for the ring instead of worrying about the words.', 'ring|looking for|something to do'), b: 2 },
      { ...P('There was a long silence before the first line.', 'silence|pause|first line'), b: 2 },
      { ...P('His King was different: smaller, crosser, funnier.', 'different|his own|crosser|bad-tempered|funny|laugh|smaller|suspicious'), b: 2 },
      { ...P('He skipped half a page, and Priya rescued him.', 'priya|half a page|skipped|jumped|missed'), b: 3 },
      { ...P('Daniel was generous, and saw the King in a new way.', 'daniel+generous|kind|new way|frightened|differently|praise|jealous'), b: 3 },
      { ...P('Daniel was nervous for the first time.', 'nervous|nerves'), b: 3 },
      { ...P('Theo learned that he need not copy anyone; nobody is “only” an understudy.', 'copy|believe|confiden|only an understudy|himself|imitat'), b: 3 },
      { ...P('The mints.', 'mint'), b: 2 },
    ],
    model: `Interviewer: What happened before the curtain went up on the night of Daniel’s accident, and what was going through your mind?

Ms Adeyemi: The hospital rang at half past six: Daniel had hurt his wrist falling off his bike. The hall was already filling up. I was terrified, but I made myself walk to find Theo, because if a director runs, everyone panics. He had sat through every rehearsal and he knew every line. I could see him waiting for me to call it off. So I never mentioned the possibility.

Interviewer: How did you help Theo, and how did he cope on the stage?

Ms Adeyemi: Mostly by not telling him it would be fine! He was lost inside that enormous coat and convinced that his mind was empty. You can’t order somebody to remember. You can give him something to do, so I told him to go out and look for the King’s ring. I padded the crown with my programme and then made myself step back. There was a pause before his first line that took years off my life. I ate all his mints. But the King who finally spoke wasn’t a copy of Daniel’s. He was smaller, crosser and much funnier, and the audience adored him.

Interviewer: What do you think that Theo, Daniel and the rest of the cast have learned?

Ms Adeyemi: That a play belongs to everybody in it. When Theo lost half a page, Priya led him back so neatly that nobody noticed. Daniel came to watch, which can’t have been easy, and admitted he had seen something new in a part he thought he knew. I’m told he was nervous on the last night. Good! And Theo? I hope he will never again describe himself as “only the understudy”.` },

  /* ================= Paper 2 · Q1(a) · The reading question ================= */
  { id: 'evaluation-trips', part: 'p2q1a', texts: ['trips-a', 'trips-b'], levels: ['att5'], checklist: CHECK.reading, quotesOk: true,
    prompt: 'Explain how the writer’s choice of words in Text B shows how students feel when they cannot afford to go on the trip. Use evidence from Text B. [5]',
    points: [
      P('They hide their disappointment: “pretend we aren’t interested”.', 'pretend|hide|hidden|cover|excuse|mask|lie'),
      P('Embarrassment at asking for help: “imagine asking”.', 'embarrass|asham|shame|humiliat|asking|pride|awkward'),
      P('Guilt about what parents would give up.', 'guilt|gone without|parents|sacrific|burden'),
      P('Left out, and reminded of it daily by the photograph.', 'left out|exclu|photograph|every day|remind|reminder|jokes'),
      P('Bitterness: “the half that went”.', 'half that went|bitter|resent|divid|split|sarcas|iron|angry'),
    ],
    model: 'The writer shows that these students feel ashamed as well as disappointed. They “pretend we aren’t interested”, and “pretend” reveals that the indifference is an act to protect their pride. The short sentence “I would like the people who organise it to imagine asking” makes asking for the fund sound humiliating, something the organisers have never considered. There is guilt too, because the writer would have known “exactly what they had gone without”. The week leaves a lasting sense of exclusion: “I walk past it every day” turns the photograph into a daily reminder. Finally, “It brought together the half that went” repeats the school’s own claim and quietly corrects it, which sounds bitter.' },

  { id: 'evaluation-cash', part: 'p2q1a', texts: ['cash-a', 'cash-b'], levels: ['att5'], checklist: CHECK.reading, quotesOk: true,
    prompt: 'What is the letter-writer’s attitude towards the owner of the café in Text B? Support your answer with details from Text B. [5]',
    points: [
      P('Fair: he does not blame her personally.', 'fair|not blame|do not blame|reasonable|balanced'),
      P('He respects her: “hard-working”.', 'respect|hard-working|admir|praise'),
      P('He sympathises: burgled, and deserted by the banks.', 'sympath|burgled|understand|banks|deserted|problem'),
      P('He is still hurt or shocked at being refused.', 'hurt|shock|refused|offend|upset|surpris|humiliat|never before'),
      P('He disagrees with her: he challenges “fewer than one in ten”.', 'disagree|challeng|one in ten|not nobody|critic|reject|argue'),
      P('He is polite, with a mild rebuke about manners.', 'polite|manners|rebuke|gentle|courteous|hint|question'),
    ],
    model: 'The letter-writer is fair, even sympathetic, towards the owner, but he firmly disagrees with her. He says directly that he does “not blame the café”, calls her “a hard-working young woman” and explains that the banks “left her with a problem that she did not make”, so he sees her as a victim as well. However, he is hurt by what happened. Being refused a cup of tea at seventy-four is made to sound shocking, although he admits that it was done “very pleasantly”. He also takes her own phrase, “fewer than one in ten”, and answers that it “is not nobody”. The closing remark about “good manners” is a gentle rebuke: he thinks that she has been thoughtless, not unkind.' },

  { id: 'evaluation-hours', part: 'p2q1a', texts: ['hours-a', 'hours-b'], levels: ['att5'], checklist: CHECK.reading, quotesOk: true,
    prompt: 'Explain how the speaker in Text A uses the story of Kieran to support his argument. Use evidence from Text A. [5]',
    points: [
      P('Kieran begins unwilling, so he stands for the doubters.', 'unwilling|reluctan|moon|court|did not want|made him|forced'),
      P('The humour makes the speaker likeable and the story believable.', 'humour|humor|comic|funny|joke|amus|exaggerat'),
      P('The chess defeat is the turning point.', 'chess|eleven moves|ninety|turning point|beat'),
      P('He changes: he runs the tournament and still goes.', 'tournament|still goes|running|two years|chang|transform'),
      P('The conclusion: he had to be “put in the room” first.', 'put in the room|room|before he could|find out|discover'),
      P('It answers the objection that you cannot force people to be kind.', 'objection|force|answer|counter|critics|kind'),
      P('One example does not prove the case for everyone.', 'one example|only one|single|prove|everyone'),
    ],
    model: 'Kieran is chosen because he begins as the last person anyone would expect to volunteer. He came because “a court had told him to” and would “rather have been sent to the moon”, a comic exaggeration that makes his reluctance vivid and wins over listeners who have doubts. The turning point is a surprise: a man of ninety beats him “in eleven moves”, which shows that the old have something to offer the young. The result is lasting change, since he “still goes” when nobody makes him. The speaker then draws out his point: Kieran “had to be put in the room before he could find out”. This prepares his answer to people who say that kindness cannot be forced.' },

  /* ================= Paper 2 · Q1(b) · Directed writing ================= */
  { id: 'directed-trips', part: 'p2q1b', texts: ['trips-a', 'trips-b'], levels: ['dirR', 'dirW'], target: [250, 350], form: 'article', checklist: CHECK.directed,
    prompt: 'Write an article for your school magazine with the title “Are school trips abroad worth it?” In your article you should evaluate the views given in both texts and give your own view, based on what you have read. Base your article on what you have read in both texts, but be careful to use your own words. Write about 250–350 words. [35]',
    points: [
      { ...P('Students use a language for real.', 'language|spanish|speak'), b: 'A' },
      { ...P('They become more independent away from home.', 'independen|away from home|washing|alarm|grow up'), b: 'A' },
      { ...P('They make unexpected friends.', 'friend|share a room|get on|mix'), b: 'A' },
      { ...P('There is a fund for families who ask.', 'fund|help with the cost|financial'), b: 'A' },
      { ...P('Coach and train instead of flying.', 'coach|train|fly|flight|environment|fuel'), b: 'A' },
      { ...P('Only five days are missed.', 'five days|lessons|catch up|missed'), b: 'A' },
      { ...P('The memories last; a screen cannot replace them.', 'memor|remember|screen|video'), b: 'A' },
      { ...P('Cost, and the embarrassment of asking.', 'embarrass|ask|cost|price|afford|expens'), b: 'B' },
      { ...P('Those who stay behind have a wasted week.', 'stay behind|stayed behind|left behind|film|wasted|volcano'), b: 'B' },
      { ...P('It divides the year group.', 'divid|split|half|exclu|left out'), b: 'B' },
      { ...P('Local trips are cheap and include everybody.', 'river|local|nearby|farmer|bus'), b: 'B' },
      { ...P('Students abroad may only mix with each other.', 'burger|hostel|each other|other school'), b: 'B' },
      { ...P('Different lives can be found close to home.', 'care home|next street|doorstep|close to home'), b: 'B' },
      { ...P('One trip each, planned early and priced for all.', 'one trip|once|planned|everyone can|everybody can|save'), b: 'B' },
    ],
    model: `Are school trips abroad worth it?

Ask anyone who came home from Barcelona last year and you will get an immediate yes, probably followed by a joke that you had to be there to understand. That is exactly the problem. Half of us weren’t.

Let’s be fair to the trips first. The teacher who runs them argues that a language only comes alive when you need it, and his story of a silent student who managed to order lunch for a whole table is hard to resist. I also believe him when he says that a week of washing your own shirts teaches a kind of independence no assembly ever will. He has even dealt with the question of flying by switching to coaches and trains.

He is less convincing about money. Yes, there is a fund. But a fund you have to ask for only helps people who can bear to ask, and as one Year 11 blogger points out, many would rather claim that they aren’t interested. An organiser may honestly believe that nobody is excluded and never discover who was. Nor is it true that little is lost at home, if those left behind spend the week watching old films because nobody wants to start a new topic.

Does that mean we should give up and visit the river instead? The blogger’s day there clearly worked: it was cheap, useful and open to everyone. But I’m not persuaded that it does the same job. A local farmer can teach you about floods; he can’t make you find your way around a foreign city. And if students abroad only talk to each other, that is a reason to plan the week better, not to cancel it.

So my answer is yes, but not like this. Run one trip for each year group during its time here, and stop there. Announce it two years ahead so that families can save, and give the help automatically, in private, so nobody has to put up a hand. A trip that brings a year group together has to start by taking all of it.` },

  { id: 'directed-cash', part: 'p2q1b', texts: ['cash-a', 'cash-b'], levels: ['dirR', 'dirW'], target: [250, 350], form: 'letter', checklist: CHECK.directed,
    prompt: 'The shops on your local high street are deciding whether to stop taking cash. Write a letter to the chair of the traders’ association in which you evaluate the views given in both texts and give your own view on what the shops should do. Base your letter on what you have read in both texts, but be careful to use your own words. Write about 250–350 words. [35]',
    points: [
      { ...P('Handling cash takes hours each week.', 'hours|time|counting|sorting'), b: 'A' },
      { ...P('The nearest bank is far away.', 'bank'), b: 'A' },
      { ...P('Safety: break-ins and young staff.', 'burgl|break-in|broken into|safe|robb|staff|thie'), b: 'A' },
      { ...P('Cards are quicker, and queues are shorter.', 'queue|quick|fast|speed'), b: 'A' },
      { ...P('Staff will teach customers to use a card.', 'show|teach|help customers|learn'), b: 'A' },
      { ...P('Fewer than one in ten still pays in cash.', 'one in ten|ten per cent|minority|small number|few customers'), b: 'A' },
      { ...P('Cash helps people to budget.', 'budget|envelope|control|spending|debt'), b: 'B' },
      { ...P('Some people have no bank account.', 'no bank account|no account|without an account|without a bank|without bank'), b: 'B' },
      { ...P('Some need privacy from a controlling partner.', 'partner|husband|watch|privacy|controlling|vulnerable'), b: 'B' },
      { ...P('Children learn with coins.', 'child|coin|sweets'), b: 'B' },
      { ...P('Networks fail; cash still works.', 'network|fail|power cut|backup|back-up|system'), b: 'B' },
      { ...P('The banks, not the owner, caused the problem.', 'banks|closed|branch|not the fault|blame'), b: 'B' },
      { ...P('A compromise: one till, or cash until noon.', 'one till|noon|midday|morning|compromise|shared'), b: 'B' },
    ],
    model: `Dear Ms Lim,

I understand that your members will vote next month on whether our high street should stop taking cash. I would like to ask them not to, although I can see why they are tempted.

The owner of The Copper Kettle makes a strong practical case. Since the last bank branch closed, paying in the day’s takings has swallowed hours that a small business cannot spare. More seriously, she has been burgled twice, and nobody could blame her for wanting to be sure that teenage staff are not locking up beside a full till. Safety is the argument that I find hardest to answer.

Her other reasons are weaker. A faster queue is pleasant, but it is a convenience, whereas for some people cash is a necessity. She offers to teach customers how to use a card, as though the only obstacle were confusion. The pensioner who wrote to the newspaper used to repair machines for a living. He chooses cash because it stops him from overspending. Others have no choice: he describes meeting people without bank accounts, and a woman whose partner checks every payment. No friendly lesson at the counter will solve that.

He is also right that a small percentage can be a large number of people. If fewer than one customer in ten uses cash, that could still be hundreds of our neighbours. And when the network failed last November, it was the shop with an old-fashioned till that kept the town going.

His suggested compromise deserves a trial. Could each shop accept cash until midday, so that nothing valuable is left on the premises at night? Members might also share one weekly trip to the bank and divide the cost, which would remove most of the wasted time. Clear signs on every door would then warn both customers and burglars what to expect.

A high street is not just a row of businesses. It is one of the few places that still belongs to everybody, and I hope that your members will vote to keep it that way.

Yours sincerely,
Amira Hassan` },

  { id: 'directed-hours', part: 'p2q1b', texts: ['hours-a', 'hours-b'], levels: ['dirR', 'dirW'], target: [250, 350], form: 'speech', checklist: CHECK.directed,
    prompt: 'Your school is holding a debate on the statement “Every sixteen-year-old should have to do fifty hours of voluntary work.” Write the words of your speech. In your speech you should evaluate the views given in both texts and give your own view, based on what you have read. Base your speech on what you have read in both texts, but be careful to use your own words. Write about 250–350 words. [35]',
    points: [
      { ...P('People may only discover that they enjoy it if they are made to try.', 'kieran|try|discover|find out|made to'), b: 'A' },
      { ...P('School subjects are compulsory because they matter.', 'math|lesson|subject|compulsory'), b: 'A' },
      { ...P('Charities need more help.', 'charit|food bank|lunch club|short of|helpers|hands'), b: 'A' },
      { ...P('Generations would mix.', 'generation|older|elderly|old people|ninety'), b: 'A' },
      { ...P('Young people gain skills that employers want.', 'skill|employer|punctual|job|useful'), b: 'A' },
      { ...P('Fairness: everyone gets the chance, not only the well-off.', 'fair|everyone|parents can drive|privileged|well-off|opportunit|chance'), b: 'A' },
      { ...P('Fifty hours is not much.', 'hour a week|fifty hours|screen|not much'), b: 'A' },
      { ...P('If it is forced, it is not volunteering.', 'forced|not volunteer|choice|choose|unpaid|chosen'), b: 'B' },
      { ...P('Unwilling helpers are a burden to charities.', 'phone|burden|supervis|train|shelter|pat='), b: 'B' },
      { ...P('It costs money to train and insure them.', 'insur|cost|pay for|fund'), b: 'B' },
      { ...P('Some teenagers already have family duties or jobs.', 'brother|sister|sibling|caring|carer|shelves|works nights|already'), b: 'B' },
      { ...P('Being forced can put people off for life.', 'put off|puts people off|for life|resent|never again'), b: 'B' },
      { ...P('Make it easy: information, bus fares, taster afternoons.', 'bus fare|fares|afternoon|taster|information|easy|easier'), b: 'B' },
    ],
    model: `Good afternoon. Put up your hand if somebody has ever made you do something that you ended up enjoying. Now keep them up if somebody has ever made you do something and you’ve hated it ever since. That, in one school hall, is today’s debate.

Those who support the fifty hours have a good story to tell. We’ve heard about Kieran, sent to a lunch club against his will, thrashed at chess by a man of ninety, and still going back two years later. I don’t doubt it, and I agree that some people must be pushed through a door before they know they like the room. I also agree that at the moment volunteering is easiest for those with time, money and a parent with a car. That isn’t fair.

But one Kieran does not make a law. The student who works at the animal shelter saw what happened when twelve people arrived because they needed the hours: three were a gift, and nine had to be looked after like the animals. We’re told that charities are desperate for hands. They are not desperate for hands holding phones.

We’re told, too, that maths is compulsory, so why not this? Because maths comes with a teacher, a classroom and a budget. Nobody has explained who would train and insure hundreds of thousands of us. And what about people here who already get younger brothers and sisters to school, or work until ten at night to help with the rent? They are giving far more than fifty hours. We simply don’t give them a certificate.

So I ask you to oppose the statement, but not to go home and forget about it. Let’s make the first step compulsory, not the whole journey: one afternoon a term, in school time, with the bus fare paid, when everybody tries something. After that, leave it to us. Some of you will never go back. But I think a lot of you will, and when you do, a charity will be getting something no law can supply: somebody who wants to be there. Thank you.` },

  /* ================= Paper 2 · Composition · Descriptive ================= */
  { id: 'descriptive-empty-school', title: 'The empty school', part: 'p2desc', levels: ['compC', 'compS'], target: [350, 450], checklist: CHECK.descriptive,
    prompt: 'Describe a place that is usually crowded, at a time when it is empty. [40]',
    plan: ['Choose a place you know well when it is full, so that you can write what is missing.', 'Viewpoint: one person allowed in when nobody else is there; time: a few minutes.', 'Open with a small sound that would normally be drowned.', 'Move through the place, corridor to classroom to hall, and let each part remember its crowd.', 'Use the light and the dust to give the emptiness something to do.', 'End with a sign that the crowd will come back.'],
    modelNote: 'A full model answer.',
    model: `In August, the school can hear itself.

It is a building made for noise, and without any it does not know what to do. The corridor lights are off. A long tongue of sun lies along the floor from the far door, and in it the dust goes up and down as slowly as if it were on duty. Somewhere behind the walls a pipe ticks. In term time that pipe must tick all day, and I have never once heard it.

The lockers stand open in rows, a hundred small dark mouths. In one there is a single sock; in another, a sticker of a tiger has been picked at until only the eyes are left. The noticeboard has been stripped, but its ghosts remain, pale rectangles where posters kept the sun off the paint, and a constellation of drawing pins that nobody has thought to join up.

In Room 12 the chairs are on the tables with their legs in the air. They look faintly embarrassed. On the whiteboard, under the hopeful half-circle of somebody’s sleeve, the last lesson of the year is still just legible: a date, a title, the word because. Because what? The room smells of warm plastic and pencils. A wasp is explaining something, over and over, to the window.

The canteen is worse. Its shutter is down, its floor so clean that it reflects the strip lights, and the silence here has a shape: the shape of three hundred people. I know exactly where they sit. I could draw a map of them, the loud table, the careful table, the bench by the bins where nobody admits to sitting on purpose. Without them it is just furniture. I scrape one chair back, only to hear it, and the sound goes round the walls like a dropped tray and comes back to me with nobody’s laughter on the end.

Out in the yard, the painted lines are waiting. Grass has pushed up through the penalty spot, one thin green blade, astonished by its own success. The goalposts have no net. A crisp packet, silver, faded almost to white, turns over in the breeze, considers its options and turns back again.

I lock the side door behind me. As the key goes round there is a click overhead, and then, on the dot of ten to nine, with no one in the world to obey it, the bell begins to ring.` },

  { id: 'descriptive-noodles', title: 'The noodle maker', part: 'p2desc', levels: ['compC', 'compS'], target: [350, 450], checklist: CHECK.descriptive,
    prompt: 'Describe a person who is completely absorbed in their work. [40]',
    plan: ['Choose skilled work you can picture movement by movement.', 'Viewpoint: a customer watching across a counter, for as long as one order takes.', 'Start with the hands, not the face.', 'Set the noise and impatience of the surroundings against the worker’s calm.', 'Let one or two details suggest a whole life: a scar, a habit, a radio.', 'End when the spell breaks: the order is finished, and the worker looks up.'],
    modelNote: 'A full model answer.',
    model: `His hands are older than the rest of him. They are broad and pale with flour, with a shiny scar across one thumb, and they have started before he seems to have told them to.

The dough lies on the steel like something asleep. He wakes it with the heel of his palm: push, fold, turn, push, fold, turn. Each push travels up through his shoulders and rocks him on to his toes, so that he looks less like a cook than a man rowing steadily away from a shore. Behind him the pots mutter. The fan above them has a loose blade and complains about it once in every circle. He does not hear it. He does not hear the motorbikes, either, or the woman at the front of the queue who has said “Excuse me” twice.

Now he lifts. The dough hangs between his fists like a skipping rope, thick and soft; he swings it, once, and it slaps the counter with a crack that makes a child jump. He brings his hands together. One rope becomes two. He swings, slaps, folds, and there are four, then eight, and here my eyes give up, because what was a lump a moment ago is now a curtain, a fall of pale threads swaying between his fingers, each no thicker than a bootlace and not one of them broken.

His face, all this time, is perfectly empty. It isn’t boredom. It is the look of somebody listening to a very quiet instruction. A bead of sweat sets out from beneath his paper hat, takes the long way round his eyebrow and hangs from his jaw, and he tilts his head a fraction to let it fall on the floor and not the food. That is the only sign that he knows he has a head at all.

Steam rolls over the counter, tasting of star anise and bones. He drops the noodles into the boiling water without a splash and counts, his lips just moving. A flick of the wrist; a basket lifted, shaken twice; broth, greens, a scatter of spring onion like green confetti. He wipes a single drip from the rim of the bowl with the corner of his cloth. No one would have noticed the drip.

Then he sets it down, and looks up, and the street comes back into his eyes. He blinks at us, the whole long, hungry line, as if we had only just arrived.

“Next,” he says, and reaches for the flour.` },

  { id: 'descriptive-rooftop', title: 'The city from the roof', part: 'p2desc', levels: ['compC', 'compS'], target: [350, 450], checklist: CHECK.descriptive,
    prompt: 'Describe the view from a high place as evening falls. [40]',
    plan: ['Fix the place and the time: a flat roof, the half hour either side of sunset.', 'Begin with the last of the daylight and the far distance.', 'Bring the eye closer: rooftops, windows, a street.', 'Use sound that rises from below, separated from what makes it.', 'Let the colours change from paragraph to paragraph.', 'Finish in darkness, with one light or window that matters.'],
    modelNote: 'A full model answer.',
    model: `From the roof of our building, the city looks as if somebody has emptied it out of a drawer.

It is half past six, and the sun has found a gap between two towers and is pouring everything it has left through it. For a few minutes even the ugly things are gold: the water tanks, the satellite dishes all craning the same way like a congregation, the washing that Mrs Tan has pegged along the wall, where three enormous shirts are breathing in and out. Beyond them the roofs go on and on, tin and tile and concrete, to the edge of the plain, and there, where the haze begins, the hills have been cut out of blue paper and propped against the sky.

Sounds climb up here without their owners. A bus sighs. Someone is practising the same four bars on a trumpet, always stumbling on the same step. A ball bounces, a mother calls a name, a shutter comes rattling down like a long throat being cleared; and beneath them all is the sound you stop hearing when you live here, the low, unbroken breath of the traffic.

Then the gap between the towers closes. The gold slides up the walls, storey by storey, hesitates on the highest aerials, and is gone. What it leaves behind is not darkness yet but a kind of violet pause. The swifts go in and the bats come out, so exactly on time that they might be the same creatures changing coats.

Now the lights. One, by the river; then three; then whole streets at a stroke, as though a finger had been run along a keyboard. Traffic that was only noise becomes two ribbons, one red, one white, forever being pulled in opposite directions. In the block across the road the windows fill, and each is a tiny stage. A man stirs a pot. Two children are fighting for the good end of a sofa. A girl stands with her forehead against the glass, looking out, and for a second I wonder whether I am in her view as she is in mine, one more small shape on one more roof.

The air has cooled. The wall is still warm under my palms, giving back the afternoon a little at a time. Below me the trumpet player begins again: one bar, two, three. He gets to the step where he always falls, and the whole dark city seems to lean in, and this time he goes over it, clean and high, and into the rest of the tune.` },

  { id: 'descriptive-low-tide', title: 'Low tide', part: 'p2desc', levels: ['compC', 'compS'], target: [350, 450], checklist: CHECK.descriptive,
    prompt: 'Write a description with the title “Low Tide”. [40]',
    plan: ['Decide what the title gives you: a place that exists only for a few hours.', 'Viewpoint: someone walking out towards the water’s edge and back.', 'Wide first: the size and emptiness. Then very small: one rock pool.', 'Give the scene a figure or two in the distance, doing something quiet.', 'Use the turning of the tide as the change that shapes the piece.', 'End with the water covering what you have described.'],
    modelNote: 'A full model answer.',
    model: `The sea has gone out and left the door open.

Where there were waves this morning there is now a mile of wet brown light. The sand is ribbed like the roof of a mouth, and each ridge holds back its own thin strip of sky, so that to walk across it is to tread on one cloud after another. There is no wind. The boats, which nodded so politely at their ropes all night, have been set down anyhow in the mud and lean on their elbows, showing their weedy undersides to anyone who cares to look.

It smells of salt and iron and things that would prefer to be underwater. Every few steps the ground clicks and spits. A thousand worms have signed their names in coils of sand. Far out, small as commas, two women with buckets are bent double, digging for cockles; now and then one straightens, presses a hand to her back, says something, and the laugh arrives a moment after her mouth has closed.

Among the rocks the sea has forgotten some of itself. I crouch beside a pool no bigger than a sink. At first there’s nothing in it but my own face. Then the face settles, and through it I begin to see a whole town going about its business: a crab the size of a shirt button, moving house; a shrimp made of glass and nerves; red anemones, shut tight as fists until a drifting speck brushes one, and it opens, finger by finger, like someone deciding to trust you. My shadow slides across. Everything stops. I lean back, and one by one they forgive me.

I don’t notice the change so much as feel it, a coolness about the ankles of the afternoon. The boats notice it too. A rope creaks. In the channels between the sandbanks the water, which has been lying as still as a dropped ribbon, has begun to move, and it is moving the wrong way. It makes no fuss. It fills a footprint, thinks, and fills the next. The women have shouldered their buckets and are walking in, not hurrying, not stopping, with the bright line following a polite distance behind.

By the time I reach the steps, the first of the boats has given a small shrug and stood up. I look back for my pool. There’s the rock, and then there’s the top of the rock; then a crease in the water that could be anything. Out past the harbour wall, in an ordinary grey sea, a town has had its roof put back on, and is getting on with the evening.` },

  /* ================= Paper 2 · Composition · Narrative ================= */
  { id: 'narrative-footprints', title: 'The second set of footprints', part: 'p2narr', levels: ['compC', 'compS'], target: [350, 450], checklist: CHECK.narrative,
    prompt: 'Write a story which includes the words “… and that was when I saw the second set of footprints”. [40]',
    plan: ['Decide what the footprints will turn out to mean before you write a word.', 'Cast: the narrator, and one person who seems not to need anyone.', 'Place the given words near the middle, so that they change the story’s direction.', 'Build tension with short sentences, then let the answer be kind instead of frightening.', 'Plant a detail early (here, the bread) that makes sense only at the end.', 'Finish on an action, not an explanation.'],
    modelNote: 'A full model answer.',
    model: `My grandfather had not spoken to Mr Orlov next door for nineteen years. It was something to do with a fence. By the time I was old enough to ask, I don’t think that either of them could have told you which side of it had been wrong.

That winter the snow came up to the windowsills. I was staying with Grandad because he’d had a fall, though we weren’t allowed to call it that. “I sat down quickly,” he said. Every morning I cleared the path to the gate, and every morning, on the step, there was a loaf of bread in a clean cloth, still warm.

“The baker’s boy,” said Grandad, not looking up from his paper. “He brings it round.”

“In this?”

“He’s a good boy.”

It was a Thursday when I woke too early. It was still dark, and it had only just stopped snowing. I pulled on my boots, thinking that I’d catch the baker’s boy and thank him. The loaf was there already. I looked for tracks coming up from the road, and there weren’t any. The gate was buried to its latch. Nobody had come through it.

I felt my neck prickle. I held up the torch. There were my own prints from the night before, softened to dimples. I followed them round the side of the house, past the log pile, and that was when I saw the second set of footprints.

They were small, close together and very deep, and beside each one was the round hole of a walking stick. They came from the fence. At the place where the prints began, two planks had been taken out and leaned neatly against a post. On the other side the tracks went on, across a white garden, to a lit kitchen window. There was flour on the glass.

I stood there until I’d stopped feeling my feet. Then I went in and put the kettle on.

“Grandad,” I said, “the baker’s boy must be about eighty.”

The newspaper did not move. Behind it there was a long silence. “Eighty-two,” he said at last. “In March.”

“Does he know you know?”

“Certainly not,” said Grandad. “We’re not speaking.”

He folded the paper, and folded it again. Then he reached down the good cups, the ones with the gold rim, and looked at them for a while. He set out one for me. He set out one for himself. He got up, holding on to the table, and took down a third.

“It’s a disgrace, the state of that path,” he said. “Somebody might sit down quickly. Go and see to it, would you? Start from the fence.”` },

  { id: 'narrative-lie', title: 'The lie that grew', part: 'p2narr', levels: ['compC', 'compS'], target: [350, 450], checklist: CHECK.narrative,
    prompt: 'Write a story about a small lie that gets out of control. [40]',
    plan: ['Make the lie small, quick and understandable: we should have told it too.', 'Raise the stakes in clear steps: one person, a class, a whole school.', 'Choose a single object that stands for the lie.', 'The turning point is a choice: tell the truth, or let someone else pay for it.', 'Keep the telling short and honest; resist a lecture.', 'End with a consequence that surprises the narrator.'],
    modelNote: 'A full model answer.',
    model: `All I said was, “My dog died.”

It was ten past nine, I had no essay, and Mr Banerjee was holding out his hand for it. I don’t know where the words came from. I have never owned a dog.

He took his hand back as if he’d touched a stove. “Oh, Maya,” he said. “I am so sorry. What was he called?”

There was a poster of the Solar System behind him. “Neptune,” I said.

By break, people I had never spoken to were being gentle with me. By lunch there was a card. It had a paw print on the front and forty-one signatures inside, and Ines, my best friend, had written, “Why didn’t you TELL me?” Good question. Ines had been to my flat every Friday for six years, and must have wondered where we’d kept him.

“He lived with my dad,” I told her. That was the second lie, and it was heavier than the first.

On Wednesday, Year 7 held a cake sale. On Thursday, in assembly, the head teacher announced that they had raised eighty-six pounds for the animal shelter, in memory of Neptune, and asked me to come up on the stage and say a few words. I looked out at six hundred kind faces. In the front row was a very small boy with icing on his tie, holding a drawing of a brown dog among the stars. He had got the stars exactly right.

I could have done it. I had the words ready; I’d discovered that I always did. “He was a good dog.” Everyone would have clapped.

“There wasn’t a dog,” I said.

The microphone made it enormous. I heard it hit the back wall. I said that I hadn’t done my essay, that I had made Neptune up, and that they had all been so nice about it that I hadn’t known how to stop. I said that I was sorry. Then I’d run out of true things to say, and I walked back to my seat past six hundred faces that weren’t kind any more. It is a surprisingly long hall.

Ines didn’t speak to me for eleven days. I wrote the essay. I wrote a longer one to Year 7. On Saturdays I started going to the shelter to clean out the kennels, because the eighty-six pounds was real, and somebody ought to be able to look it in the eye.

They’ve got a new one in, a brown stray with one ear up and a worried expression. He came with no name. The woman at the desk asked if I had any ideas.

I told her no. I said that she’d better ask someone else.` },

  { id: 'narrative-coat', title: 'The Borrowed Coat', part: 'p2narr', levels: ['compC', 'compS'], target: [350, 450], checklist: CHECK.narrative,
    prompt: 'Write a story with the title “The Borrowed Coat”. [40]',
    plan: ['Ask why the coat has to be borrowed, and what is at risk if it is.', 'Two people: the one who borrows, the one who lends.', 'Put something in a pocket. It is the turning point.', 'Keep to one afternoon.', 'Show the narrator’s change through what they do with the coat.', 'Echo the opening in the last lines.'],
    modelNote: 'A full model answer.',
    model: `“It’s a coat,” said my sister, “not a kidney. Bring it back clean.”

It was more than a coat. It was dark green wool with a collar that stood up by itself, and Noor had saved for it for seven months. My own jacket had a zip that worked on alternate days. I had an interview at three o’clock for a place at the music school across the river, and in the mirror, in Noor’s coat, I looked like somebody who might get in.

“Hands out of the pockets,” she called down the stairs. “You’ll stretch them.”

I lasted until the bridge. The wind was coming up the river like a train, and my fingers were turning blue, and I needed my fingers. I put them in the pockets. In the left one was a bus ticket. In the right was a letter, folded small, and soft along the creases from being opened and shut.

I shouldn’t have read it. I read it.

“Dear Miss Rahimi, we are delighted to offer you a place …” It was from the college of design, in the capital. It was dated the April before last. “Please reply by the 30th.” Along the bottom, in Noor’s square handwriting, was a sum. Fees, rent, trains. She had added it up twice, and drawn a line beneath it, and under the line she’d written “K’s violin”, and a number, and ticked it.

K is me.

I stood in the middle of the bridge while people walked round me. The April before last, Noor had told us that the college had turned her down. She’d been quite funny about it. In May she had started at the bank, and in June there was a violin case on my bed with a ribbon round it. “They were having a sale,” she’d said.

I remember almost nothing about the interview. They asked me why I wanted to play, and I had prepared an answer about discipline. “Somebody thinks I should,” I said instead, and then I played, and I have never played like that before, not one note of it for me.

Noor was in the kitchen when I got home, pretending to read. “Well?”

“They’ll write,” I said.

I hung the coat on the back of her chair and smoothed the shoulders. I’d put the letter back exactly as I had found it, folded small, on the right. But in the left pocket, with the bus ticket, there was something new: the college’s address, tonight’s date and three words. “Ask them again.”

She put her hand on the collar, and it stood up by itself.

“You had your hands in the pockets,” said my sister. “I can tell.”` },

  { id: 'narrative-lift', title: 'The lift', part: 'p2narr', levels: ['compC', 'compS'], target: [350, 450], checklist: CHECK.narrative,
    prompt: 'Write a story that begins with the words: “Nobody had used the lift for years.” [40]',
    plan: ['Use the given sentence exactly, then answer the question it raises: why not?', 'Decide the kind of story: a mystery with a human answer works better than a monster.', 'Two characters, one small space, one problem.', 'Slow the most tense minute down with short sentences and sounds.', 'Let the danger make the two characters talk honestly.', 'End with the lift, changed by what has happened.'],
    modelNote: 'A full model answer.',
    model: `Nobody had used the lift for years. There was a sign on it that said OUT OF ORDER, and under that, in different handwriting, a sign that said STILL. So on the morning that its doors slid open in front of me with a cheerful ping, I should have taken the stairs.

But I had a bicycle on my shoulder and lived on the ninth floor. I got in. At the second floor the doors opened again, and there was Mrs Achterberg from 9B, with two bags of shopping and an expression like a locked gate. She had complained about my music fourteen times. We looked at each other.

“Is it safe?” she said.

“It’s working,” I said, which isn’t the same thing.

She got in. The doors closed. We rose, humming, past three, past four, past five. Then there was a bang above us, as if someone had dropped a piano; the floor jerked; the light went out.

Nobody screamed. I noticed that. There was only the creak of the cable, going slowly to and fro in the dark, and an orange rolling somewhere near my feet. I pressed every button. I had no signal. I shouted until my voice cracked, and when I stopped I could hear a thin, quick, scratching sound, and realised that it was Mrs Achterberg trying to breathe.

“My husband,” she said, in pieces. “It was this lift. His heart. They took forty minutes.”

I hadn’t known. In fourteen complaints I had never once asked her anything.

I found her hand. It was like holding a bird. “Tell me about him,” I said.

“He was noisy,” said Mrs Achterberg.

It took them forty minutes to reach us, too. By then I knew that his name was Wim, that he’d played the accordion, badly, at all hours, and that when he died the flat went so quiet that she used to run the taps. I knew that my music came through the wall at nine o’clock, exactly when his used to begin. “I’d bang,” she said, “and for a moment I’d think, there, he’s stopped. He’ll come through in a minute and put the kettle on.” We ate the oranges. When the torches came down through the roof she was teaching me the words of something Dutch and extremely rude.

They have fixed it properly now. There’s a certificate. We still take the stairs, the two of us, and rest on the fifth floor, where I put down her shopping and she criticises my shoes.

And at nine o’clock each night I turn my music up, just a little, and wait. Three bangs on the wall. I bang back.` },
];

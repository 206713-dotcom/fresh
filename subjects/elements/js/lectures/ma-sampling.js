/* Elements lecture: Data collection (Pearson Edexcel 9MA0, Statistics Year 1 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-sampling",
 "viz": [
  "table",
  {
   "h": [
    "group",
    "size",
    "sample of 30"
   ],
   "r": [
    [
     "Year 12",
     "120",
     "15"
    ],
    [
     "Year 13",
     "80",
     "10"
    ],
    [
     "Staff",
     "40",
     "5"
    ]
   ],
   "side": true,
   "hl": [
    [
     0,
     2
    ],
    [
     1,
     2
    ],
    [
     2,
     2
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "scatter",
   {
    "r": 0,
    "n": 40,
    "seed": 3
   }
  ],
  "5": [
   "bars",
   {
    "v": [
     7,
     12,
     9,
     4
    ],
    "l": [
     "red",
     "blue",
     "green",
     "other"
    ],
    "show": true
   }
  ]
 },
 "hook": "So today, we're going to work out how to choose who to ask. Because the way you collect your data decides whether your answer can be trusted. And by the end, you'll be able to pick the right sampling method for a problem, and spot when a sample is going to mislead you. Here's a famous one. In 1936, an American magazine called the Literary Digest polled more than two million people about the presidential election, and predicted Alf Landon would win easily. Franklin Roosevelt won by a landslide. Their names came from lists like telephone directories and car registrations, and that's where the trouble started.",
 "ideas": [
  "So should we just ask everybody? Well, that's called a census, and it does give you the whole population. But it's slow and expensive, and sometimes it's impossible, like testing every light bulb until it breaks. A sample asks only some of the population. It's quicker and cheaper, but it's only useful if it represents the population fairly.",
  "Now, a couple of words the exam loves. Each individual member you could pick is a sampling unit. And the list of all of them is the sampling frame. Here's the catch: if your frame leaves people out, your sample can never include them. That's exactly what went wrong in 1936.",
  "Have a look at the two families of methods. Random ones give every member a fair chance of being picked: simple random, systematic and stratified sampling. Non-random ones are quota and opportunity sampling. They're easier to run, but they risk bias.",
  "So what does a stratified sample actually do? It splits the population into groups, called strata, and samples each one in proportion to its size. Have a look at the table. Divide the group's size by the population, then multiply by the sample size. That way no group ends up over-represented or under-represented.",
  "Let's pin down the other three. Systematic sampling takes every k th member from a random start, where k is the population size divided by the sample size. In quota sampling, the interviewer fills a quota for each group, but chooses who to ask, so it isn't random. And opportunity sampling just takes whoever happens to be around. That feels pretty convenient, and it is, but it's the most likely to be biased.",
  "What kind of data have you got? Qualitative data are descriptions, like colours or favourite sports. Quantitative data are numbers. And numbers come in two sorts: discrete data are counted, like goals scored, while continuous data are measured, like height or time.",
  "But here's the surprising part. Take two different random samples from the same population, and you'll get two slightly different answers. So a sample only lets you make informal inferences about the population, never certain ones. In the exam, you'll be asked to choose a method, or criticise one, in context. Think about cost, time, bias, and whether a sampling frame even exists.",
  "Edexcel also expects you to know its large data set. That's the weather data from stations in the UK and around the world. Know its variables, their units, and the codes for missing data, such as tr for a trace of rain. And know what it can't tell you, too."
 ],
 "examples": [
  {
   "q": "A college has $120$ Year 12 students, $80$ Year 13 students and $40$ staff. Find the numbers in a stratified sample of $30$.",
   "steps": [
    "\\text{total} = 240",
    "\\text{Year 12: } \\tfrac{120}{240} \\times 30 = 15",
    "\\text{Year 13: } \\tfrac{80}{240} \\times 30 = 10,\\quad \\text{staff: } \\tfrac{40}{240} \\times 30 = 5"
   ],
   "a": "15,\\ 10,\\ 5",
   "say": [
    "First, add up the whole population: a hundred and twenty, plus eighty, plus forty, makes two hundred and forty.",
    "Year 12 is a hundred and twenty out of two hundred and forty, which is a half, and half of thirty is fifteen.",
    "Do the same for the others: Year 13 gets ten and the staff get five. And fifteen plus ten plus five is thirty, so it checks."
   ]
  },
  {
   "q": "Describe how to take a systematic sample of $20$ from a list of $400$ names.",
   "steps": [
    "400 \\div 20 = 20",
    "\\text{Choose a random start between 1 and 20}",
    "\\text{Then take every 20th name after it}"
   ],
   "a": "\\text{every 20th name from a random start}",
   "say": [
    "Four hundred names and we want twenty, so we'll take one name in every twenty.",
    "Pick a random start between one and twenty, using a random number generator.",
    "Then take every twentieth name after that, all the way down the list."
   ]
  },
  {
   "q": "Give one advantage and one disadvantage of opportunity sampling.",
   "steps": [
    "\\text{Advantage: quick, easy and cheap}",
    "\\text{Disadvantage: not random, so likely to be unrepresentative}"
   ],
   "a": "\\text{quick, but likely to be biased}",
   "say": [
    "The good news: it's quick, easy and cheap. You just ask whoever's there.",
    "The catch: it isn't random, so the people you happen to meet probably don't represent the population."
   ]
  },
  {
   "q": "A council wants residents' views on a new park. It interviews the first $50$ people it meets in the town centre on a Monday morning. Name the sampling method and give two reasons the sample may be biased.",
   "steps": [
    "\\text{Opportunity sampling: whoever is available}",
    "\\text{It misses people at work or school on a Monday morning}",
    "\\text{It misses residents who rarely visit the town centre}"
   ],
   "a": "\\text{opportunity sampling, likely to be biased}",
   "say": [
    "They just asked whoever walked past, so that's opportunity sampling.",
    "Who's not in the town centre on a Monday morning? Most people at work or at school.",
    "And residents who rarely go into town can't be picked at all, so the sample probably won't represent everyone."
   ]
  },
  {
   "q": "A gym has $300$ members. Explain why a sampling frame is needed for a simple random sample of $30$ members, and describe how to take it.",
   "steps": [
    "\\text{Every member must have an equal chance, so we need a list of all } 300",
    "\\text{Number the members } 1 \\text{ to } 300",
    "\\text{Use a random number generator to pick } 30 \\text{ different numbers}"
   ],
   "a": "\\text{list, number, choose 30 at random}",
   "say": [
    "For every member to have the same chance, we need the full list of all three hundred. That list is the sampling frame.",
    "Give each member a number, from one to three hundred.",
    "Then let a random number generator choose thirty different numbers, ignoring any repeats."
   ]
  }
 ]
});

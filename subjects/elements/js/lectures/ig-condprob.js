/* Elements lecture: Conditional probability (Cambridge IGCSE 0580, E8.4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-condprob",
 "viz": [
  "venn",
  {
   "l": [
    "chess",
    "go"
   ],
   "n": [
    7,
    5,
    4,
    14
   ]
  }
 ],
 "iv": {
  "2": [
   "tree",
   {
    "p": [
     0.6,
     0.5,
     0.75
    ],
    "l": [
     "R",
     "B",
     "R",
     "B"
    ]
   }
  ]
 },
 "hook": "Sometimes you already know part of what happened. Conditional probability updates the chances using that information: given that something is true, how likely is something else?",
 "ideas": [
  "Given that B has happened, the only outcomes that matter now are those in B. Restrict your attention to B, then ask what fraction of it is also A.",
  "From a two-way table, the probability of A given B is the number in both A and B, divided by the total of B. Read the denominator from the row or column you were given.",
  "On a tree diagram, the second set of branches already assumes the first event happened. Those branch probabilities are conditional probabilities.",
  "For example, of thirty students, twelve play chess and five of those also play go. Given that a student plays chess, the probability they play go is five out of twelve, not five out of thirty."
 ],
 "examples": [
  {
   "q": "Of $30$ students, $12$ play chess, and $5$ of those also play go. A chess player is chosen at random. Find the probability that they play go.",
   "steps": [
    "\\text{Restrict to the } 12 \\text{ chess players}",
    "P(\\text{go given chess}) = \\tfrac{5}{12}"
   ],
   "a": "\\tfrac5{12}"
  },
  {
   "q": "In a survey, $18$ of $22$ women and $8$ of $18$ men own a cat. A cat owner is chosen at random. Find the probability that they are a woman.",
   "steps": [
    "\\text{cat owners} = 18 + 8 = 26",
    "P(\\text{woman given cat}) = \\tfrac{18}{26} = \\tfrac{9}{13}"
   ],
   "a": "\\tfrac9{13}"
  },
  {
   "q": "Two cards are taken without replacement from $3$ red and $2$ black cards. Given that the first is red, find the probability that the second is red.",
   "steps": [
    "\\text{After a red is taken, } 2 \\text{ red and } 2 \\text{ black remain}",
    "P = \\tfrac24 = \\tfrac12"
   ],
   "a": "\\tfrac12"
  }
 ]
});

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
 "hook": "So today, we're going to update probabilities when we learn something new. And by the end, you'll be able to find the probability of one thing given that another has happened, from a Venn diagram, a table or a tree diagram. Think about a medical test. Knowing that a test came back positive changes how likely it is that someone has the illness. That updated chance is a conditional probability, and it's often surprising.",
 "ideas": [
  "What does given that actually mean? It means you already know something has happened, so some outcomes are ruled out. Given that B has happened, the only outcomes that matter now are the ones in B. So restrict your attention to B, and ask what fraction of B is also A. Have a look at the Venn diagram on the board. Given chess, you only look inside the chess circle.",
  "Two-way tables make this very clear. The probability of A given B is the number in both A and B, divided by the total of B. So the denominator comes from the row or the column you were given. If eight of the eighteen men own a cat, then given that someone is a man, the probability they own a cat is eight eighteenths. The rest of the table doesn't matter at all.",
  "On a tree diagram, you've been using conditional probability all along. The second set of branches assumes the first event has already happened. So those branch probabilities are conditional probabilities. That's exactly why they change when you pick without replacement: they're the probabilities given what came first.",
  "Let's put numbers on it. Of thirty students, twelve play chess, and five of those also play go. Given that a student plays chess, the probability they play go is five out of twelve. It's not five out of thirty, because we're only choosing from the chess players now. And here's the twist: the probability that a go player plays chess has a different denominator, the number who play go."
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

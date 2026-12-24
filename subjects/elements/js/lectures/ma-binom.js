/* Elements lecture: Statistical distributions (Pearson Edexcel 9MA0, Statistics Year 1 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-binom",
 "viz": [
  "bars",
  {
   "v": [
    0.028,
    0.121,
    0.233,
    0.267,
    0.2,
    0.103,
    0.037,
    0.009,
    0.001,
    0,
    0
   ],
   "l": [
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10
   ],
   "hl": 3,
   "yl": "P(X = r) for B(10, 0.3)"
  }
 ],
 "hook": "So today, we're going to find the chance of getting exactly a certain number of successes. Like exactly three sixes in ten rolls, or at most two faulty phones in a box of twenty. And by the end, you'll be able to tell when the binomial distribution fits a situation, and use it, cumulative probabilities and all. Have a look at the bar chart on the board. It's the chance of each number of successes when the probability of success is nought point three. See how it bunches up around three? There's a good reason for that.",
 "ideas": [
  "So what is a probability distribution? It's a list of every value the random variable can take, with its probability. And because something has to happen, the probabilities always add up to one. If a question gives you a distribution with an unknown, k, that's usually how you find it.",
  "The simplest one of all is the discrete uniform distribution. Every value is equally likely. A fair die is the classic example: one to six, each with probability one sixth. With n equally likely values, each one has probability one over n.",
  "Now the star of the show. X follows a binomial distribution, B n p, when there's a fixed number of trials, n. Each trial has just two outcomes, success or failure. The trials are independent. And the probability of success, p, stays the same every time.",
  "So what's the chance of exactly r successes? It's n choose r, times p to the power r, times one minus p, to the power n minus r. Why n choose r? Because that's how many different orders the r successes can come in, and each order has the same probability.",
  "For at most, use the cumulative probability, P of X less than or equal to r, from your calculator. But here's the surprising part. For at least r, you need one minus P of X less than or equal to r minus one, not r. Because at least five includes five itself, so you only take away up to four.",
  "And don't just assume the binomial fits. Ask whether each condition really holds in the context. If you draw cards without replacement, the probability changes from one draw to the next. If one person's answer affects another's, the trials aren't independent. Say which condition fails, and why."
 ],
 "examples": [
  {
   "q": "$X \\sim B(10, 0.3)$. Find $P(X = 3)$.",
   "steps": [
    "P(X = 3) = \\binom{10}{3}(0.3)^3(0.7)^7",
    "= 120 \\times 0.027 \\times 0.0823543 = 0.267"
   ],
   "a": "0.267",
   "say": [
    "Use the formula: ten choose three, times nought point three cubed, times nought point seven to the power seven.",
    "That's a hundred and twenty, times nought point nought two seven, times about nought point nought eight two four, which gives about nought point two six seven."
   ]
  },
  {
   "q": "$X \\sim B(20, 0.4)$ and $P(X \\le 9) = 0.7553$. Find $P(X \\ge 10)$.",
   "steps": [
    "P(X \\ge 10) = 1 - P(X \\le 9)",
    "= 1 - 0.7553 = 0.2447"
   ],
   "a": "0.2447",
   "say": [
    "At least ten is everything except nine or fewer.",
    "So it's one minus nought point seven five five three, which is nought point two four four seven."
   ]
  },
  {
   "q": "A fair coin is thrown $8$ times. Explain why the number of heads, $X$, is binomial.",
   "steps": [
    "\\text{A fixed number of trials: } 8",
    "\\text{Two outcomes each time, and the throws are independent}",
    "P(\\text{head}) = 0.5 \\text{ every time, so } X \\sim B(8, 0.5)"
   ],
   "a": "X \\sim B(8, 0.5)",
   "say": [
    "There's a fixed number of trials: eight throws.",
    "Each throw is a head or a tail, and the throws are independent.",
    "And the probability of a head is always a half, so X is B eight, nought point five."
   ]
  },
  {
   "q": "$X \\sim B(12, 0.25)$. Find $P(X = 0)$.",
   "steps": [
    "P(X = 0) = 0.75^{12}",
    "= 0.0317"
   ],
   "a": "0.0317",
   "say": [
    "Zero successes means every one of the twelve is a failure.",
    "So it's nought point seven five to the power twelve, which is about nought point nought three one seven."
   ]
  },
  {
   "q": "$X \\sim B(15, 0.2)$. Find $P(X \\ge 1)$.",
   "steps": [
    "P(X \\ge 1) = 1 - P(X = 0)",
    "= 1 - 0.8^{15} = 1 - 0.0352",
    "= 0.9648"
   ],
   "a": "0.9648",
   "say": [
    "At least one is the complement of none at all.",
    "P of none is nought point eight to the power fifteen, about nought point nought three five two.",
    "So at least one is one minus that, nought point nine six four eight."
   ]
  },
  {
   "q": "A fair dice is rolled $6$ times. Find the probability of exactly two sixes.",
   "steps": [
    "X \\sim B\\left(6, \\tfrac16\\right)",
    "P(X = 2) = \\binom62\\left(\\tfrac16\\right)^2\\left(\\tfrac56\\right)^4",
    "= 15 \\times \\tfrac{1}{36} \\times \\tfrac{625}{1296} = 0.2009"
   ],
   "a": "0.2009",
   "say": [
    "X is B six, one sixth, counting the sixes.",
    "Six choose two is fifteen, times one sixth squared, times five sixths to the power four.",
    "That comes to about nought point two nought nought nine."
   ]
  },
  {
   "q": "$X \\sim B(20, 0.4)$ and $P(X \\le 5) = 0.1256$. Find $P(X > 5)$.",
   "steps": [
    "P(X > 5) = 1 - P(X \\le 5)",
    "= 1 - 0.1256 = 0.8744"
   ],
   "a": "0.8744",
   "say": [
    "More than five is the same as at least six, so it's everything except five or fewer.",
    "One minus nought point one two five six is nought point eight seven four four."
   ]
  },
  {
   "q": "The random variable $X$ has $P(X = x) = kx$ for $x = 1, 2, 3, 4$. Find $k$, and $P(X \\ge 3)$.",
   "steps": [
    "k + 2k + 3k + 4k = 1",
    "10k = 1 \\Rightarrow k = 0.1",
    "P(X \\ge 3) = 0.3 + 0.4 = 0.7"
   ],
   "a": "k = 0.1,\\ 0.7",
   "say": [
    "The probabilities have to add up to one: k, plus two k, plus three k, plus four k.",
    "That's ten k equals one, so k is nought point one.",
    "Then three or more is nought point three plus nought point four, which is nought point seven."
   ]
  },
  {
   "q": "$X$ is the score on a fair spinner numbered $1$ to $8$. Name the distribution and find $P(X > 5)$.",
   "steps": [
    "\\text{Discrete uniform: } P(X = x) = \\tfrac18 \\text{ for } x = 1, \\ldots, 8",
    "X > 5 \\text{ means } 6, 7, 8",
    "P(X > 5) = \\tfrac38"
   ],
   "a": "\\tfrac38",
   "say": [
    "All eight scores are equally likely, so it's a discrete uniform distribution, each with probability one eighth.",
    "More than five means six, seven or eight.",
    "That's three values, so the probability is three eighths."
   ]
  },
  {
   "q": "Twenty cards are dealt from a standard pack without replacement, and $X$ is the number of hearts. Explain why $B(20, 0.25)$ is not a suitable model.",
   "steps": [
    "P(\\text{heart}) = \\tfrac{13}{52} = 0.25 \\text{ only for the first card}",
    "\\text{Without replacement, each draw changes the next probability}",
    "\\text{The trials are not independent and } p \\text{ is not constant}"
   ],
   "a": "\\text{not independent; } p \\text{ changes}",
   "say": [
    "The first card is a heart with probability thirteen out of fifty-two, which is nought point two five.",
    "But we don't put the cards back, so every draw changes what's left.",
    "So the trials aren't independent and p isn't constant. The binomial model doesn't fit."
   ]
  }
 ]
});

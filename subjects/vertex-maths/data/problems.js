// Vertex Maths contest directory and problem bank (carried over from Vertex Maths v1, ids unchanged so
// saved progress and GIS Points claims still match). Each problem links to the v2 topic that teaches its idea.
import {PROBLEMS_NUMBER_ALGEBRA} from './problems-na.js';
import {PROBLEMS_COMB_GEOM} from './problems-cg.js';
import {PROBLEMS_JUNIOR} from './problems-jk.js';
import {PROBLEMS_OLYMPIAD} from './problems-ol.js';
import {PROBLEMS_TOPIC_PRACTICE} from './problems-tp.js';
import {PROBLEMS_MORE_PRACTICE} from './problems-tq.js';
export const AREAS = {
 "algebra": {
  "name": "Algebra",
  "symbol": "ƒ",
  "tone": "lime",
  "skill": "Identities, inequalities and polynomials"
 },
 "combinatorics": {
  "name": "Combinatorics",
  "symbol": "▦",
  "tone": "peach",
  "skill": "Counting, invariants and constructions"
 },
 "geometry": {
  "name": "Geometry",
  "symbol": "△",
  "tone": "lilac",
  "skill": "Angle chasing, similarity and circles"
 },
 "number": {
  "name": "Number theory",
  "symbol": "≡",
  "tone": "sky",
  "skill": "Divisibility, congruences and descent"
 }
};

export const CONTESTS = [
 {
  "id": "amc",
  "name": "AMC",
  "full": "American Mathematics Competitions",
  "region": "US",
  "tone": "lime",
  "symbol": "∑",
  "summary": "Multiple-choice problem solving, from AMC 8 to AMC 12.",
  "description": "The MAA’s AMC 8, AMC 10 and AMC 12 are multiple-choice contests. Start at the level that fits your background and work up to the later questions as your speed improves.",
  "facts": [
   [
    "Papers",
    "AMC 8, AMC 10 and AMC 12"
   ],
   [
    "Questions",
    "25 per paper"
   ],
   [
    "Time",
    "40 min for AMC 8 · 75 min for AMC 10/12"
   ]
  ],
  "approach": "Start with arithmetic, ratios and basic geometry for AMC 8. For AMC 10 and 12, add more algebra, counting and number theory. Practise finding a clean method before looking at the choices.",
  "source": [
   "MAA competition guide",
   "https://maa.org/student-programs/amc/"
  ],
  "papers": [
   "MAA practice resources",
   "https://maa.org/student-programs/amc/information-for-students-and-parents/"
  ]
 },
 {
  "id": "aime",
  "name": "AIME",
  "full": "American Invitational Mathematics Examination",
  "region": "US",
  "tone": "peach",
  "symbol": "≡",
  "summary": "Integer-answer problems for qualifying AMC 10 and 12 students.",
  "description": "AIME is an invitational round for students who earn a qualifying AMC 10 or AMC 12 score. Every answer is an integer from 0 to 999.",
  "facts": [
   [
    "Entry",
    "By AMC 10/12 qualification"
   ],
   [
    "Questions",
    "15"
   ],
   [
    "Answer format",
    "Integer from 0 to 999"
   ]
  ],
  "approach": "Work without answer choices. Write down your intermediate results and check that your answer fits the requested format before moving on.",
  "source": [
   "MAA invitational competitions",
   "https://maa.org/maa-invitational-competitions/"
  ],
  "papers": [
   "MAA practice resources",
   "https://maa.org/student-programs/amc/information-for-students-and-parents/"
  ]
 },
 {
  "id": "ukmt",
  "name": "UKMT",
  "full": "United Kingdom Mathematics Trust",
  "region": "UK",
  "tone": "lilac",
  "symbol": "△",
  "summary": "Junior, Intermediate and Senior Challenges, plus olympiad rounds.",
  "description": "UKMT runs Junior, Intermediate and Senior Mathematical Challenges. Its follow-on events include Kangaroos and written olympiads, including the British Mathematical Olympiad.",
  "facts": [
   [
    "Challenge levels",
    "Junior, Intermediate and Senior"
   ],
   [
    "Challenge format",
    "Multiple choice"
   ],
   [
    "Other rounds",
    "Kangaroos and olympiads"
   ]
  ],
  "approach": "Try a past paper for your level. Review any guesses alongside your misses, then try a written olympiad problem to practise explaining your reasoning.",
  "source": [
   "UKMT competitions",
   "https://ukmt.org.uk/competitions"
  ],
  "papers": [
   "UKMT papers and solutions",
   "https://ukmt.org.uk/competition-papers"
  ]
 },
 {
  "id": "imo",
  "name": "IMO",
  "full": "International Mathematical Olympiad",
  "region": "International",
  "tone": "sky",
  "symbol": "✦",
  "summary": "Proof-based training across the four main olympiad topics.",
  "description": "The International Mathematical Olympiad is a proof competition for secondary-school students selected by their country. It covers algebra, combinatorics, geometry and number theory.",
  "facts": [
   [
    "Questions",
    "6 proofs across two days"
   ],
   [
    "Time",
    "4 hours 30 minutes per day"
   ],
   [
    "Scoring",
    "7 points per problem"
   ]
  ],
  "approach": "Develop proof techniques by topic. Write out complete arguments and compare them with solutions before attempting official papers under timed conditions.",
  "source": [
   "Official IMO format",
   "https://www.imo-official.org/about/?language=en"
  ],
  "papers": [
   "Official IMO problem archive",
   "https://www.imo-official.org/problems/"
  ]
 },
 {
  "id": "kangaroo",
  "name": "Math Kangaroo",
  "full": "Kangourou Sans Frontières",
  "region": "International",
  "tone": "pink",
  "symbol": "✳",
  "summary": "Visual puzzles and clever reasoning for a wide range of ages.",
  "description": "Math Kangaroo is an international competition coordinated by Kangourou Sans Frontières. National organizers run events for different age groups.",
  "facts": [
   [
    "Format",
    "Multiple choice"
   ],
   [
    "Entry",
    "Through a national organizer"
   ],
   [
    "Focus",
    "Logic, patterns and spatial reasoning"
   ]
  ],
  "approach": "Draw what the question describes, look for symmetry and test a small case before committing to an answer.",
  "source": [
   "Kangourou Sans Frontières",
   "https://www.aksf.org/"
  ],
  "papers": [
   "Math Kangaroo sample problems",
   "https://mathkangaroo.org/mks/practice/free-question-samples/"
  ]
 },
 {
  "id": "euclid",
  "name": "Euclid",
  "full": "University of Waterloo · CEMC",
  "region": "Canada",
  "tone": "yellow",
  "symbol": "π",
  "summary": "Senior secondary maths with short answers and full solutions.",
  "description": "Waterloo’s Euclid Contest combines short-answer questions with problems that ask for a complete written solution.",
  "facts": [
   [
    "Questions",
    "10"
   ],
   [
    "Time",
    "2 hours 30 minutes"
   ],
   [
    "Format",
    "Short answers and full solutions"
   ]
  ],
  "approach": "Practise putting every assumption and intermediate step on the page. Later questions reward a clear setup even when you cannot complete the solution.",
  "source": [
   "CEMC Euclid contest guide",
   "https://cemc.uwaterloo.ca/contests/euclid"
  ],
  "papers": [
   "CEMC past contests and solutions",
   "https://cemc.uwaterloo.ca/resources/past-contests"
  ]
 },
 {
  "id": "australian",
  "name": "Australian AMC",
  "full": "Australian Mathematics Competition",
  "region": "Australia",
  "tone": "mint",
  "symbol": "⌗",
  "summary": "A problem-solving contest with year-level divisions.",
  "description": "The Australian Maths Trust’s AMC is a separate contest from the American AMC. Its divisions span primary and secondary school, with multiple-choice and integer-answer questions.",
  "facts": [
   [
    "Questions",
    "30"
   ],
   [
    "Format",
    "Multiple choice and integers"
   ],
   [
    "Divisions",
    "Primary through senior secondary"
   ]
  ],
  "approach": "Use the early problems to build accuracy, then spend time on the last integer-answer questions. Explore alternate methods after each attempt.",
  "source": [
   "Australian Maths Trust contest guide",
   "https://amt.edu.au/amc"
  ],
  "papers": [
   "Australian Maths Trust past papers",
   "https://amt.edu.au/department/past-papers"
  ]
 },
 {
  "id": "usamo",
  "name": "USAJMO & USAMO",
  "full": "USA Junior and USA Mathematical Olympiads",
  "region": "US",
  "tone": "lilac",
  "symbol": "∠",
  "summary": "The proof-writing rounds in the MAA competition pathway.",
  "description": "These invitational olympiads follow AMC 10/12 and AIME in the MAA pathway. Both ask students to write proofs over two days.",
  "facts": [
   [
    "Entry",
    "By MAA invitation"
   ],
   [
    "Questions",
    "6 proofs"
   ],
   [
    "Format",
    "Two days"
   ]
  ],
  "approach": "Practise turning a promising observation into a complete proof. Record where you use each assumption and check that you cover all possible cases.",
  "source": [
   "MAA olympiad information",
   "https://maa.org/maa-invitational-competitions/"
  ]
 }
];


const V1_PROBLEMS = [
 {
  "id": "amc-stickers",
  "contest": "amc",
  "track": "AMC 8",
  "topic": "algebra",
  "skill": "ratios",
  "level": "Warm-up",
  "format": "choice",
  "title": "The sticker swap",
  "prompt": "Maya gives away one third of her stickers. She then gives away a quarter of what remains. If she has 18 stickers left, how many did she start with?",
  "choices": [
   "24",
   "30",
   "32",
   "36",
   "48"
  ],
  "answer": 3,
  "hints": [
   "What fraction of the original stickers does Maya keep after both rounds?"
  ],
  "solution": [
   "After the first round, Maya has 2/3 of her stickers. She keeps 3/4 of that amount in the second round.",
   "The fraction left is (2/3)(3/4) = 1/2. Since 18 is half the original total, she started with 36."
  ],
  "lesson": "ratios",
  "topicId": "al-ratios"
 },
 {
  "id": "amc-border",
  "contest": "amc",
  "track": "AMC 8",
  "topic": "geometry",
  "skill": "circles",
  "level": "Warm-up",
  "format": "choice",
  "title": "Around the edges",
  "prompt": "A 9 × 7 rectangle is made from unit squares. Every unit square sharing an edge with the outside of the rectangle is shaded. How many squares are shaded?",
  "choices": [
   "24",
   "26",
   "28",
   "30",
   "32"
  ],
  "answer": 2,
  "hints": [
   "Count the unshaded interior and subtract it from the whole rectangle."
  ],
  "solution": [
   "Removing a one-square border shortens each dimension by 2. The unshaded rectangle is therefore 7 × 5.",
   "There are 9 × 7 − 7 × 5 = 63 − 35 = 28 shaded squares."
  ],
  "lesson": "circles",
  "topicId": "ge-areas"
 },
 {
  "id": "amc-pairs",
  "contest": "amc",
  "track": "AMC 10",
  "topic": "combinatorics",
  "skill": "probability",
  "level": "Intermediate",
  "format": "choice",
  "title": "A multiple of three",
  "prompt": "Two distinct integers are chosen uniformly at random from 1 through 10. What is the probability that their sum is a multiple of 3?",
  "choices": [
   "1/3",
   "4/11",
   "2/5",
   "7/15",
   "1/2"
  ],
  "answer": 0,
  "hints": [
   "Group the numbers by their remainders on division by 3. Which pairs of remainders add to a multiple of 3?"
  ],
  "solution": [
   "There are 3 numbers with remainder 0, 4 with remainder 1, and 3 with remainder 2. A successful pair has either two zero remainders or one each of 1 and 2.",
   "The number of successful pairs is 3 + 4 × 3 = 15. There are 10 × 9 / 2 = 45 unordered pairs in total, so the probability is 15/45 = 1/3."
  ],
  "lesson": "probability",
  "topicId": "co-probability"
 },
 {
  "id": "amc-squares",
  "contest": "amc",
  "track": "AMC 10",
  "topic": "algebra",
  "skill": "polynomials",
  "level": "Intermediate",
  "format": "choice",
  "title": "The missing difference",
  "prompt": "Positive real numbers x and y satisfy x + y = 10 and x² + y² = 58. What is |x − y|?",
  "choices": [
   "1",
   "2",
   "3",
   "4",
   "6"
  ],
  "answer": 3,
  "hints": [
   "Expand (x + y)² and (x − y)². What happens when you add them?"
  ],
  "solution": [
   "The identity (x − y)² + (x + y)² = 2(x² + y²) follows by expansion.",
   "Thus (x − y)² = 2 × 58 − 10² = 16, so |x − y| = 4."
  ],
  "lesson": "polynomials",
  "topicId": "al-polynomials"
 },
 {
  "id": "amc-remainder",
  "contest": "amc",
  "track": "AMC 12",
  "topic": "number",
  "skill": "modular",
  "level": "Intermediate",
  "format": "choice",
  "title": "The last two digits",
  "prompt": "What is the remainder when 7<sup>2026</sup> is divided by 100?",
  "choices": [
   "43",
   "49",
   "57",
   "71",
   "93"
  ],
  "answer": 1,
  "hints": [
   "Compute 7⁴ and look at its last two digits."
  ],
  "solution": [
   "Since 7⁴ = 2401, every power of 7⁴ is congruent to 1 modulo 100.",
   "Write 2026 = 4 × 506 + 2. The desired remainder is therefore the remainder of 7² = 49."
  ],
  "lesson": "modular",
  "topicId": "nt-modular"
 },
 {
  "id": "aime-multiples",
  "contest": "aime",
  "track": "AIME",
  "topic": "number",
  "skill": "divisibility",
  "level": "Intermediate",
  "format": "integer",
  "title": "Digits and divisibility",
  "prompt": "How many three-digit positive integers are divisible by 7 and have a digit sum divisible by 3?",
  "answer": 43,
  "hints": [
   "An integer and its digit sum have the same remainder modulo 3.",
   "The numbers you want are the three-digit multiples of a single integer."
  ],
  "solution": [
   "The digit-sum condition is equivalent to divisibility by 3. Because 3 and 7 are coprime, the integers we want are exactly the multiples of 21.",
   "There are ⌊999/21⌋ = 47 positive multiples of 21 up to 999. Of these, ⌊99/21⌋ = 4 have fewer than three digits. The answer is 47 − 4 = 43, written 043 in AIME format."
  ],
  "lesson": "divisibility",
  "topicId": "nt-factors"
 },
 {
  "id": "aime-paths",
  "contest": "aime",
  "track": "AIME",
  "topic": "combinatorics",
  "skill": "counting",
  "level": "Intermediate",
  "format": "integer",
  "title": "A grid with a detour",
  "prompt": "A path goes from (0, 0) to (6, 4) using unit steps right or up. How many such paths avoid the point (2, 2)?",
  "figure": {"view": [-1, 7, -0.8, 4.8], "equal": true, "items": [{"seg": [[0, 0], [0, 4]], "color": "muted"}, {"seg": [[1, 0], [1, 4]], "color": "muted"}, {"seg": [[2, 0], [2, 4]], "color": "muted"}, {"seg": [[3, 0], [3, 4]], "color": "muted"}, {"seg": [[4, 0], [4, 4]], "color": "muted"}, {"seg": [[5, 0], [5, 4]], "color": "muted"}, {"seg": [[6, 0], [6, 4]], "color": "muted"}, {"seg": [[0, 0], [6, 0]], "color": "muted"}, {"seg": [[0, 1], [6, 1]], "color": "muted"}, {"seg": [[0, 2], [6, 2]], "color": "muted"}, {"seg": [[0, 3], [6, 3]], "color": "muted"}, {"seg": [[0, 4], [6, 4]], "color": "muted"}, {"point": [0, 0], "label": "$(0,0)$", "anchor": "sw", "color": "green"}, {"point": [6, 4], "label": "$(6,4)$", "anchor": "ne", "color": "green"}, {"point": [2, 2], "label": "$(2,2)$", "anchor": "ne", "color": "orange"}]},
  "answer": 120,
  "hints": [
   "Count all paths first, then subtract paths that pass through (2, 2).",
   "A path through (2, 2) splits into two independently chosen paths."
  ],
  "solution": [
   "Every path has 10 steps, 4 of which are up, so there are C(10, 4) = 210 paths in total.",
   "There are C(4, 2) = 6 ways to reach (2, 2) and C(6, 2) = 15 ways to continue on to (6, 4). Therefore 6 × 15 = 90 paths pass through that point.",
   "The number that avoid it is 210 − 90 = 120."
  ],
  "lesson": "counting",
  "topicId": "co-counting"
 },
 {
  "id": "aime-inradius",
  "contest": "aime",
  "track": "AIME",
  "topic": "geometry",
  "skill": "circles",
  "level": "Challenge",
  "format": "integer",
  "title": "The inscribed circle",
  "prompt": "A right triangle has hypotenuse 65 and inradius 12. What is the area of the triangle?",
  "figure": {"view": [-6, 62, -6, 39], "equal": true, "items": [{"poly": [[0, 33], [56, 0], [0, 0]], "color": "blue"}, {"circle": [[12, 12], 12], "color": "green"}, {"angle": [[0, 33], [0, 0], [56, 0]], "right": true, "color": "muted"}, {"seg": [[0, 33], [56, 0]], "color": "blue", "label": "$65$", "anchor": "ne"}, {"seg": [[12, 12], [12, 0]], "color": "yellow", "label": "$12$", "anchor": "e"}, {"point": [12, 12], "color": "white"}]},
  "answer": 924,
  "hints": [
   "The area of any triangle is its inradius times its semiperimeter.",
   "Use equal tangent lengths from each vertex and the right angle to show that the sum of the legs is 65 + 2 × 12."
  ],
  "solution": [
   "The two tangency points on the legs sit 12 units from the right-angle vertex. From each of the other vertices, the two tangent segments to the incircle have equal length. So the sum of the legs is 2 × 12 + 65 = 89.",
   "The semiperimeter is (89 + 65)/2 = 77. Splitting the triangle into three triangles with bases along the sides and height 12 shows that its area is 12 × 77 = 924."
  ],
  "lesson": "circles",
  "topicId": "ge-centres"
 },
 {
  "id": "aime-cubes",
  "contest": "aime",
  "track": "AIME",
  "topic": "algebra",
  "skill": "polynomials",
  "level": "Challenge",
  "format": "integer",
  "title": "A symmetric identity",
  "prompt": "Real numbers x, y and z satisfy x + y + z = 13, xy + yz + zx = 46 and x³ + y³ + z³ = 547. Find xyz.",
  "answer": 48,
  "hints": [
   "Expand (x + y + z)(xy + yz + zx) and compare the mixed terms with those in (x + y + z)³."
  ],
  "solution": [
   "Expansion gives x³ + y³ + z³ = (x + y + z)³ − 3(x + y + z)(xy + yz + zx) + 3xyz.",
   "Substituting the given values gives 547 = 2197 − 1794 + 3xyz = 403 + 3xyz. Therefore xyz = 48."
  ],
  "lesson": "polynomials",
  "topicId": "al-polynomials"
 },
 {
  "id": "ukmt-clock",
  "contest": "ukmt",
  "track": "UKMT Junior",
  "topic": "geometry",
  "skill": "similarity",
  "level": "Warm-up",
  "format": "choice",
  "title": "Forty past three",
  "prompt": "An analogue clock shows 3:40. What is the smaller angle between its hour and minute hands?",
  "figure": {"view": [-1.12, 1.12, -1.12, 1.12], "equal": true, "items": [{"circle": [[0, 0], 1], "color": "white"}, {"seg": [[0, 0.88], [0, 1]], "color": "muted"}, {"seg": [[0.44, 0.762], [0.5, 0.866]], "color": "muted"}, {"seg": [[0.762, 0.44], [0.866, 0.5]], "color": "muted"}, {"seg": [[0.88, 0], [1, 0]], "color": "muted"}, {"seg": [[0.762, -0.44], [0.866, -0.5]], "color": "muted"}, {"seg": [[0.44, -0.762], [0.5, -0.866]], "color": "muted"}, {"seg": [[0, -0.88], [0, -1]], "color": "muted"}, {"seg": [[-0.44, -0.762], [-0.5, -0.866]], "color": "muted"}, {"seg": [[-0.762, -0.44], [-0.866, -0.5]], "color": "muted"}, {"seg": [[-0.88, 0], [-1, 0]], "color": "muted"}, {"seg": [[-0.762, 0.44], [-0.866, 0.5]], "color": "muted"}, {"seg": [[-0.44, 0.762], [-0.5, 0.866]], "color": "muted"}, {"label": [0, 0.74], "text": "$12$", "color": "muted"}, {"label": [0.74, 0], "text": "$3$", "color": "muted"}, {"label": [0, -0.74], "text": "$6$", "color": "muted"}, {"label": [-0.74, 0], "text": "$9$", "color": "muted"}, {"seg": [[0, 0], [0.47, -0.171]], "color": "blue"}, {"seg": [[0, 0], [-0.693, -0.4]], "color": "green"}, {"point": [0, 0], "color": "white"}]},
  "choices": [
   "110°",
   "120°",
   "130°",
   "140°",
   "150°"
  ],
  "answer": 2,
  "hints": [
   "The hour hand moves between 3 and 4 as the minutes pass."
  ],
  "solution": [
   "The minute hand is 40 × 6° = 240° clockwise from 12. The hour hand has moved through 3 hours and 40 minutes. Its position is 3 × 30° + (40/60) × 30° = 110°.",
   "Their angular difference is 240° − 110° = 130°, which is the smaller angle."
  ],
  "lesson": "similarity",
  "topicId": "ge-angles"
 },
 {
  "id": "ukmt-jug",
  "contest": "ukmt",
  "track": "UKMT Intermediate",
  "topic": "algebra",
  "skill": "ratios",
  "level": "Warm-up",
  "format": "choice",
  "title": "Diluting the mixture",
  "prompt": "A jug holds 2 litres of a drink that is 30% concentrate by volume. After adding 500 mL of water, what percentage of the drink is concentrate?",
  "choices": [
   "24%",
   "25%",
   "26%",
   "28%",
   "30%"
  ],
  "answer": 0,
  "hints": [
   "The volume of concentrate stays fixed when you add water."
  ],
  "solution": [
   "The amount of concentrate is 0.30 × 2 = 0.6 litres. The total volume after adding the water is 2.5 litres.",
   "The fraction that is concentrate is 0.6/2.5 = 0.24, or 24%."
  ],
  "lesson": "ratios",
  "topicId": "al-ratios"
 },
 {
  "id": "ukmt-residues",
  "contest": "ukmt",
  "track": "UKMT Senior",
  "topic": "number",
  "skill": "modular",
  "level": "Intermediate",
  "format": "choice",
  "title": "Counting the residues",
  "prompt": "How many positive integers n less than 100 make n(n + 1) divisible by 12?",
  "choices": [
   "24",
   "25",
   "32",
   "33",
   "34"
  ],
  "answer": 3,
  "hints": [
   "Find the residues modulo 12 for which the product is divisible by both 3 and 4."
  ],
  "solution": [
   "One of n and n + 1 must be a multiple of 4, since one of them is odd. This gives n ≡ 0 or 3 modulo 4. Divisibility by 3 likewise requires n ≡ 0 or 2 modulo 3.",
   "The residues modulo 12 that satisfy both conditions are 0, 3, 8 and 11. From 0 through 95 there are 8 full blocks of 12. That gives 32 values, including 0. Then 96 and 99 contribute two more, so the count is 32 − 1 + 2 = 33."
  ],
  "lesson": "modular",
  "topicId": "nt-modular"
 },
 {
  "id": "ukmt-reciprocals",
  "contest": "ukmt",
  "track": "British Mathematical Olympiad",
  "topic": "number",
  "skill": "divisibility",
  "level": "Intermediate",
  "format": "proof",
  "title": "A reciprocal equation",
  "prompt": "Find all positive integer pairs (a, b) with a ≤ b and 1/a + 1/b = 1/6. Prove your list is complete.",
  "hints": [
   "Both a and b must exceed 6. Clear the denominators and look for a factorization.",
   "Rewrite the equation as (a − 6)(b − 6) = 36."
  ],
  "solution": [
   "Because both reciprocals are positive, each is less than 1/6. Hence a, b > 6.",
   "Multiplying by 6ab gives 6a + 6b = ab, or (a − 6)(b − 6) = 36. Since a ≤ b, the positive factor a − 6 is at most 6. The possible divisors are 1, 2, 3, 4 and 6.",
   "The corresponding pairs are (7, 42), (8, 24), (9, 18), (10, 15) and (12, 12). Each satisfies the factored equation, which is equivalent to the original equation for these positive values."
  ],
  "lesson": "divisibility",
  "topicId": "nt-diophantine"
 },
 {
  "id": "imo-inequality",
  "contest": "imo",
  "track": "IMO Prep",
  "topic": "algebra",
  "skill": "inequalities",
  "level": "Warm-up",
  "format": "proof",
  "title": "Three factors",
  "prompt": "Let a, b and c be positive real numbers with abc = 1. Prove that (1 + a)(1 + b)(1 + c) ≥ 8 and determine when equality holds.",
  "hints": [
   "Use the arithmetic–geometric mean inequality on 1 and each variable.",
   "Multiplication turns the three square roots into √(abc)."
  ],
  "solution": [
   "For every positive t, (√t − 1)² ≥ 0 gives 1 + t ≥ 2√t, with equality exactly when t = 1.",
   "Multiplying the inequalities for t = a, b and c gives (1 + a)(1 + b)(1 + c) ≥ 8√(abc) = 8.",
   "All factors are positive, so equality requires equality in every factor. This occurs exactly when a = b = c = 1."
  ],
  "lesson": "inequalities",
  "topicId": "al-inequalities"
 },
 {
  "id": "imo-polynomial",
  "contest": "imo",
  "track": "IMO Prep",
  "topic": "algebra",
  "skill": "polynomials",
  "level": "Challenge",
  "format": "proof",
  "title": "A polynomial identity",
  "prompt": "Let P be a real polynomial with P(1) = 1 and P(x²) = P(x)² for every real x. Prove that P(x) = x<sup>k</sup> for some nonnegative integer k.",
  "hints": [
   "Factor out the lowest power of x in P. The remaining polynomial has a nonzero constant term.",
   "After cancelling that power, compare the lowest nonconstant coefficient on the two sides."
  ],
  "solution": [
   "Since P(1) = 1, P is nonzero. Write P(x) = xᵏQ(x), where Q(0) ≠ 0. The identity gives Q(x²) = Q(x)² for all nonzero x and therefore for all x, since the expressions are polynomials.",
   "At x = 0, Q(0) = Q(0)². Thus Q(0) = 1.",
   "If Q is nonconstant, let m > 0 be its smallest exponent with nonzero coefficient d. Then Q(x)² has coefficient 2d at xᵐ, while Q(x²) has no term of degree m because its first positive exponent is 2m. This is a contradiction. Therefore Q is the constant 1 and P(x) = xᵏ."
  ],
  "lesson": "polynomials",
  "topicId": "al-polynomials"
 },
 {
  "id": "imo-board",
  "contest": "imo",
  "track": "IMO Prep",
  "topic": "combinatorics",
  "skill": "invariants",
  "level": "Warm-up",
  "format": "proof",
  "title": "A board that keeps its parity",
  "prompt": "Every square of a 5 × 5 board is white. A move reverses the colours of all squares in a single row or column. Prove that no sequence of moves can leave exactly one black square.",
  "hints": [
   "Look at the number of black squares inside a fixed 2 × 2 block.",
   "Any move changes either zero or two squares in the block."
  ],
  "solution": [
   "Fix any 2 × 2 block of adjacent squares. A row or column reversal flips either zero or two of its squares. Flipping two changes the number of black squares by −2, 0 or 2, so the parity stays even.",
   "Each 2 × 2 block starts with zero black squares. If the final board had just one black square, a 2 × 2 block containing it would have an odd number of black squares, a contradiction."
  ],
  "lesson": "invariants",
  "topicId": "pr-invariants"
 },
 {
  "id": "imo-tournament",
  "contest": "imo",
  "track": "IMO Prep",
  "topic": "combinatorics",
  "skill": "proof",
  "level": "Challenge",
  "format": "proof",
  "title": "Ordering the tournament",
  "prompt": "In a tournament, each pair of players plays exactly once, with no draws. Prove that the players can be listed so that each player except the last beat the player immediately after them.",
  "hints": [
   "Use induction. Set one player aside and order the others first.",
   "Insert the new player just before the first player they beat. What happens if they beat nobody?"
  ],
  "solution": [
   "The claim holds for one player. Suppose it holds for n players, and consider a tournament with n + 1 players. Set aside one player X and order the other n by induction.",
   "If X beat no one in the list, append X. Otherwise, insert X directly before the first player X beat. If this insertion has a predecessor, X did not beat that predecessor, so the predecessor beat X.",
   "All adjoining pairs meet the condition, since all other adjacencies are unchanged. The result follows by induction."
  ],
  "lesson": "proof",
  "topicId": "pr-induction"
 },
 {
  "id": "imo-altitudes",
  "contest": "imo",
  "track": "IMO Prep",
  "topic": "geometry",
  "skill": "similarity",
  "level": "Intermediate",
  "format": "proof",
  "title": "A smaller similar triangle",
  "prompt": "In an acute triangle ABC, let D and E be the feet of the altitudes from B and C respectively. Prove that triangles ADE and ABC are similar and that DE = BC · cos ∠BAC.",
  "figure": {"view": [-0.6, 5.6, -0.6, 4.6], "equal": true, "items": [{"poly": [[1.4, 4], [0, 0], [5, 0]], "color": "blue"}, {"seg": [[0, 0], [2.762, 2.486]], "color": "muted", "dashed": true}, {"seg": [[5, 0], [0.546, 1.559]], "color": "muted", "dashed": true}, {"angle": [[0, 0], [2.762, 2.486], [5, 0]], "right": true, "color": "muted"}, {"angle": [[5, 0], [0.546, 1.559], [0, 0]], "right": true, "color": "muted"}, {"seg": [[2.762, 2.486], [0.546, 1.559]], "color": "yellow"}, {"point": [1.4, 4], "label": "$A$", "anchor": "n", "color": "white"}, {"point": [0, 0], "label": "$B$", "anchor": "sw", "color": "white"}, {"point": [5, 0], "label": "$C$", "anchor": "se", "color": "white"}, {"point": [2.762, 2.486], "label": "$D$", "anchor": "ne", "color": "yellow"}, {"point": [0.546, 1.559], "label": "$E$", "anchor": "w", "color": "yellow"}]},
  "hints": [
   "Express AD using the right triangle ABD and AE using the right triangle ACE.",
   "Compare AD/AB with AE/AC, and check the angle between those sides."
  ],
  "solution": [
   "D lies on AC and E lies on AB. In the two right triangles, AD = AB · cos ∠BAC and AE = AC · cos ∠BAC.",
   "Since AD/AB = AE/AC and the included angle at A is the same, triangles ADE and ABC are similar by side–angle–side, with D corresponding to B and E to C.",
   "The scale factor is cos ∠BAC, so DE = BC · cos ∠BAC."
  ],
  "lesson": "similarity",
  "topicId": "ge-similarity"
 },
 {
  "id": "imo-reflection",
  "contest": "imo",
  "track": "IMO Prep",
  "topic": "geometry",
  "skill": "circles",
  "level": "Challenge",
  "format": "proof",
  "title": "Reflecting the orthocentre",
  "prompt": "Let H be the orthocentre of an acute triangle ABC. Reflect H across the line BC to obtain H′. Prove that H′ lies on the circumcircle of ABC.",
  "figure": {"view": [-0.903, 5.903, -1.928, 4.878], "equal": true, "items": [{"circle": [[2.5, 1.475], 2.903], "color": "green"}, {"poly": [[1.5, 4.2], [0, 0], [5, 0]], "color": "blue"}, {"seg": [[1.5, 4.2], [1.5, -1.25]], "color": "muted", "dashed": true}, {"seg": [[0, 0], [2.951, 2.459]], "color": "muted", "dashed": true}, {"seg": [[5, 0], [0.566, 1.584]], "color": "muted", "dashed": true}, {"angle": [[5, 0], [1.5, 0], [1.5, 4.2]], "right": true, "color": "muted"}, {"point": [1.5, 4.2], "label": "$A$", "anchor": "n", "color": "white"}, {"point": [0, 0], "label": "$B$", "anchor": "w", "color": "white"}, {"point": [5, 0], "label": "$C$", "anchor": "e", "color": "white"}, {"point": [1.5, 1.25], "label": "$H$", "anchor": "e", "color": "yellow"}, {"point": [1.5, -1.25], "label": "$H'$", "anchor": "e", "color": "yellow"}]},
  "hints": [
   "Use the perpendicular altitudes to show that ∠BHC = 180° − ∠BAC.",
   "Reflection preserves the angle at H. Where are H′ and A relative to BC?"
  ],
  "solution": [
   "Let D and E be the feet of the altitudes from B and C. The angles at D and E in quadrilateral ADHE are right angles, so ∠DHE = 180° − ∠BAC.",
   "Since the triangle is acute, H lies between B and D and between C and E. Therefore ∠BHC = ∠DHE. Reflecting across BC gives ∠BH′C = 180° − ∠BAC.",
   "A and H′ lie on opposite sides of BC, so the opposite angles ∠BAC and ∠BH′C being supplementary makes quadrilateral ABH′C cyclic. Thus H′ lies on the circumcircle of ABC."
  ],
  "lesson": "circles",
  "topicId": "ge-centres"
 },
 {
  "id": "imo-divisibility",
  "contest": "imo",
  "track": "IMO Prep",
  "topic": "number",
  "skill": "modular",
  "level": "Warm-up",
  "format": "proof",
  "title": "Divisible by thirty",
  "prompt": "Prove that n⁵ − n is divisible by 30 for every integer n.",
  "hints": [
   "Factor n⁵ − n and look for three consecutive integers.",
   "For divisibility by 5, consider the residues 0, ±1 and ±2."
  ],
  "solution": [
   "Factor n⁵ − n = n(n − 1)(n + 1)(n² + 1). Among the three consecutive integers n − 1, n and n + 1, at least one is even and one is divisible by 3. Thus the product is divisible by 6.",
   "Modulo 5, if n is 0, 1 or −1, one of the three consecutive factors is divisible by 5. If n is 2 or −2, then n² + 1 is divisible by 5.",
   "Since 5 and 6 are coprime, the product is divisible by 30."
  ],
  "lesson": "modular",
  "topicId": "nt-modular"
 },
 {
  "id": "imo-descent",
  "contest": "imo",
  "track": "IMO Prep",
  "topic": "number",
  "skill": "modular",
  "level": "Intermediate",
  "format": "proof",
  "title": "An equation with no solutions",
  "prompt": "Prove that x² + y² = 3xy has no solution in positive integers x and y.",
  "hints": [
   "A square is congruent to either 0 or 1 modulo 3.",
   "Assume a solution exists and choose one that minimizes x + y."
  ],
  "solution": [
   "Suppose a positive integer solution exists and choose one with the smallest x + y. Modulo 3, each square is 0 or 1 and their sum is 0. Hence both squares are 0 modulo 3, so both x and y are divisible by 3.",
   "Write x = 3u and y = 3v. Dividing the original equation by 9 gives u² + v² = 3uv. The positive pair (u, v) is another solution with a smaller sum. This contradicts minimality."
  ],
  "lesson": "modular",
  "topicId": "nt-modular"
 },
 {
  "id": "imo-order",
  "contest": "imo",
  "track": "IMO Prep",
  "topic": "number",
  "skill": "modular",
  "level": "Challenge",
  "format": "proof",
  "title": "A prime in the right residue class",
  "prompt": "Let p > 3 be a prime divisor of n² + n + 1 for an integer n. Prove that p ≡ 1 (mod 3).",
  "hints": [
   "Use (n − 1)(n² + n + 1) = n³ − 1. Show n is congruent to neither 0 nor 1 modulo p.",
   "If p ≡ 2 modulo 3, combine Fermat’s little theorem with n³ ≡ 1."
  ],
  "solution": [
   "The factorization gives n³ ≡ 1 modulo p. Also n ≢ 0 modulo p, since then n² + n + 1 ≡ 1. And n ≢ 1 modulo p, since then p would divide 3.",
   "Because p > 3, it is congruent to 1 or 2 modulo 3. If p = 3k + 2, then n<sup>p−1</sup> = (n³)ᵏn ≡ n modulo p. Fermat’s little theorem also gives n<sup>p−1</sup> ≡ 1 modulo p. This would imply n ≡ 1, which is impossible.",
   "Therefore p ≡ 1 modulo 3."
  ],
  "lesson": "modular",
  "topicId": "nt-olympiad"
 },
 {
  "id": "kangaroo-fold",
  "contest": "kangaroo",
  "track": "Math Kangaroo",
  "topic": "geometry",
  "skill": "coordinates",
  "level": "Warm-up",
  "format": "choice",
  "title": "Fold, punch, unfold",
  "prompt": "A square sheet of paper is folded in half along a vertical midline, then in half along a horizontal midline. A single hole is punched through all layers, strictly inside the folded square. How many holes are visible when the sheet is fully unfolded?",
  "figure": {"view": [-0.4, 8.4, -0.5, 4.4], "equal": true, "items": [{"rect": [[0, 0], 4, 4], "color": "blue"}, {"seg": [[2, 0], [2, 4]], "color": "muted", "dashed": true}, {"seg": [[0, 2], [4, 2]], "color": "muted", "dashed": true}, {"vector": [[4.6, 2], [5.6, 2]], "color": "muted"}, {"rect": [[6, 1], 2, 2], "color": "blue", "fill": true}, {"point": [6.65, 2.4], "color": "orange"}]},
  "choices": [
   "1",
   "2",
   "3",
   "4",
   "5"
  ],
  "answer": 3,
  "hints": [
   "Think about how the number of visible holes changes when you undo each fold."
  ],
  "solution": [
   "The first unfold reflects the hole across the horizontal fold, giving two holes. The second unfold reflects both across the vertical fold. Since the punch was strictly inside the folded square, none of the holes coincide. There are 4 holes."
  ],
  "lesson": "coordinates",
  "topicId": "ge-transform"
 },
 {
  "id": "kangaroo-cards",
  "contest": "kangaroo",
  "track": "Math Kangaroo",
  "topic": "combinatorics",
  "skill": "counting",
  "level": "Warm-up",
  "format": "choice",
  "title": "Cards that add to twelve",
  "prompt": "Six cards are labelled 1 through 6. How many different sets of three cards have labels that add up to 12?",
  "choices": [
   "2",
   "3",
   "4",
   "5",
   "6"
  ],
  "answer": 1,
  "hints": [
   "Sort each triple from smallest to largest and work through the possible smallest cards."
  ],
  "solution": [
   "If the smallest is 1, the remaining pair must sum to 11, giving {1, 5, 6}. If it is 2, the remaining pair sums to 10, giving {2, 4, 6}. If it is 3, the remaining pair sums to 9, giving {3, 4, 5}.",
   "A smallest card of 4 or more would give a sum of at least 4 + 5 + 6 = 15. So exactly three sets work."
  ],
  "lesson": "counting",
  "topicId": "co-counting"
 },
 {
  "id": "euclid-roots",
  "contest": "euclid",
  "track": "Euclid",
  "topic": "algebra",
  "skill": "polynomials",
  "level": "Intermediate",
  "format": "integer",
  "title": "Roots three apart",
  "prompt": "The two real roots of x² − 9x + c = 0 differ by 3. Find c.",
  "answer": 18,
  "hints": [
   "By Viète’s relations the roots sum to 9 and multiply to c."
  ],
  "solution": [
   "If the smaller root is r, the larger is r + 3. Their sum is 9, so 2r + 3 = 9 and r = 3. The roots are 3 and 6.",
   "Their product is the constant term, so c = 3 × 6 = 18."
  ],
  "lesson": "polynomials",
  "topicId": "al-quadratics"
 },
 {
  "id": "euclid-circles",
  "contest": "euclid",
  "track": "Euclid",
  "topic": "geometry",
  "skill": "coordinates",
  "level": "Intermediate",
  "format": "integer",
  "title": "A quadrilateral from two circles",
  "prompt": "Two circles with radius 5 have centres A = (0, 0) and B = (8, 0). The circles intersect at P and Q. Find the area of quadrilateral APBQ.",
  "figure": {"view": [-5.8, 13.8, -5.8, 5.8], "equal": true, "items": [{"circle": [[0, 0], 5], "color": "blue"}, {"circle": [[8, 0], 5], "color": "green"}, {"poly": [[0, 0], [4, 3], [8, 0], [4, -3]], "color": "yellow", "fill": true}, {"seg": [[0, 0], [4, 3]], "color": "white", "label": "$5$", "anchor": "nw"}, {"point": [0, 0], "label": "$A$", "anchor": "w", "color": "white"}, {"point": [8, 0], "label": "$B$", "anchor": "e", "color": "white"}, {"point": [4, 3], "label": "$P$", "anchor": "n", "color": "white"}, {"point": [4, -3], "label": "$Q$", "anchor": "s", "color": "white"}]},
  "answer": 24,
  "hints": [
   "The intersection points are equally far from A and B, so they lie on the line x = 4."
  ],
  "solution": [
   "Every common point is equidistant from A and B and therefore lies on their perpendicular bisector x = 4. The equation 4² + y² = 5² gives y = ±3.",
   "The diagonals AB and PQ are perpendicular and have lengths 8 and 6. The area is (1/2) × 8 × 6 = 24."
  ],
  "lesson": "coordinates",
  "topicId": "ge-coordinates"
 },
 {
  "id": "euclid-odds",
  "contest": "euclid",
  "track": "Euclid",
  "topic": "algebra",
  "skill": "sequences",
  "level": "Warm-up",
  "format": "proof",
  "title": "Adding the odd numbers",
  "prompt": "Prove that 1 + 3 + 5 + ⋯ + (2n − 1) = n² for every positive integer n.",
  "hints": [
   "Pair each term with the corresponding term from the end of the sum.",
   "You can also compare n² with (n − 1)²."
  ],
  "solution": [
   "Let S be the sum of the first n positive odd integers. Write the sum once in ascending order and again in descending order and add the two expressions term by term.",
   "The kth pair sums to (2k − 1) + (2(n + 1 − k) − 1) = 2n. There are n pairs, so 2S = 2n². Therefore S = n²."
  ],
  "lesson": "sequences",
  "topicId": "al-sequences"
 },
 {
  "id": "aus-seats",
  "contest": "australian",
  "track": "Australian AMC",
  "topic": "algebra",
  "skill": "ratios",
  "level": "Warm-up",
  "format": "choice",
  "title": "Seats at the cinema",
  "prompt": "A cinema has 120 seats. For every 5 occupied seats there are 3 empty seats. How many seats are empty?",
  "choices": [
   "24",
   "30",
   "40",
   "45",
   "75"
  ],
  "answer": 3,
  "hints": [
   "Think of the seats as 8 equal parts, with 3 parts empty."
  ],
  "solution": [
   "The ratio has 5 + 3 = 8 parts. Each part represents 120/8 = 15 seats, so 3 × 15 = 45 seats are empty."
  ],
  "lesson": "ratios",
  "topicId": "al-ratios"
 },
 {
  "id": "aus-cube",
  "contest": "australian",
  "track": "Australian AMC",
  "topic": "geometry",
  "skill": "counting",
  "level": "Intermediate",
  "format": "choice",
  "title": "The painted cube",
  "prompt": "A cube is painted on all six faces and cut into 4 × 4 × 4 equal small cubes. How many small cubes have exactly two painted faces?",
  "figure": {"view": [-3.964, 3.964, -4.5, 4.5], "equal": true, "items": [{"poly": [[3.464, -2], [0, -4], [0, 0], [3.464, 2]], "color": "blue", "fill": true}, {"poly": [[-3.464, -2], [0, -4], [0, 0], [-3.464, 2]], "color": "blue", "fill": true}, {"poly": [[0, 4], [3.464, 2], [0, 0], [-3.464, 2]], "color": "green", "fill": true}, {"seg": [[2.598, -2.5], [2.598, 1.5]], "color": "blue"}, {"seg": [[3.464, -1], [0, -3]], "color": "blue"}, {"seg": [[-2.598, -2.5], [-2.598, 1.5]], "color": "blue"}, {"seg": [[-3.464, -1], [0, -3]], "color": "blue"}, {"seg": [[0.866, 3.5], [-2.598, 1.5]], "color": "green"}, {"seg": [[-0.866, 3.5], [2.598, 1.5]], "color": "green"}, {"seg": [[1.732, -3], [1.732, 1]], "color": "blue"}, {"seg": [[3.464, 0], [0, -2]], "color": "blue"}, {"seg": [[-1.732, -3], [-1.732, 1]], "color": "blue"}, {"seg": [[-3.464, 0], [0, -2]], "color": "blue"}, {"seg": [[1.732, 3], [-1.732, 1]], "color": "green"}, {"seg": [[-1.732, 3], [1.732, 1]], "color": "green"}, {"seg": [[0.866, -3.5], [0.866, 0.5]], "color": "blue"}, {"seg": [[3.464, 1], [0, -1]], "color": "blue"}, {"seg": [[-0.866, -3.5], [-0.866, 0.5]], "color": "blue"}, {"seg": [[-3.464, 1], [0, -1]], "color": "blue"}, {"seg": [[2.598, 2.5], [-0.866, 0.5]], "color": "green"}, {"seg": [[-2.598, 2.5], [0.866, 0.5]], "color": "green"}]},
  "choices": [
   "12",
   "16",
   "24",
   "36",
   "48"
  ],
  "answer": 2,
  "hints": [
   "Which small cubes lie on an edge but away from both corners?"
  ],
  "solution": [
   "A cube with exactly two painted faces lies on an edge of the large cube, away from its corners. There are 4 − 2 = 2 such cubes per edge.",
   "The large cube has 12 edges, giving 12 × 2 = 24 small cubes."
  ],
  "lesson": "counting",
  "topicId": "ge-3d"
 },
 {
  "id": "aus-remainders",
  "contest": "australian",
  "track": "Australian AMC",
  "topic": "number",
  "skill": "modular",
  "level": "Warm-up",
  "format": "integer",
  "title": "Matching two remainders",
  "prompt": "An integer leaves remainder 2 when divided by 5 and remainder 3 when divided by 7. What is the least positive integer with this property?",
  "answer": 17,
  "hints": [
   "List the positive integers with remainder 3 modulo 7 and check them modulo 5 in order."
  ],
  "solution": [
   "Numbers with remainder 3 modulo 7 start 3, 10, 17, 24, … . Their first three remainders modulo 5 are 3, 0 and 2.",
   "Thus 17 is the first positive integer satisfying both conditions."
  ],
  "lesson": "modular",
  "topicId": "nt-modular"
 },
 {
  "id": "usamo-oddparts",
  "contest": "usamo",
  "track": "USAJMO / USAMO Prep",
  "topic": "combinatorics",
  "skill": "counting",
  "level": "Intermediate",
  "format": "proof",
  "title": "One divides another",
  "prompt": "Eleven distinct integers are chosen from 1 through 20. Prove that one of the chosen integers divides another.",
  "hints": [
   "Divide each chosen number by 2 repeatedly until it is odd.",
   "There are only ten possible odd parts. What does sharing an odd part say about two numbers?"
  ],
  "solution": [
   "Write each chosen integer uniquely as 2ᵏm, where m is odd. The odd part m belongs to {1, 3, …, 19}, a set of ten values.",
   "By the pigeonhole principle, two of the eleven integers have the same odd part. Write them as 2ᵃm and 2ᵇm, with a < b since the integers are distinct. The second is 2<sup>b−a</sup> times the first, so the first divides the second."
  ],
  "lesson": "counting",
  "topicId": "co-pigeonhole"
 },
 {
  "id": "usamo-reciprocals",
  "contest": "usamo",
  "track": "USAJMO / USAMO Prep",
  "topic": "algebra",
  "skill": "inequalities",
  "level": "Intermediate",
  "format": "proof",
  "title": "Products of reciprocal sums",
  "prompt": "Let a, b and c be positive real numbers. Prove that (a + b + c)(1/a + 1/b + 1/c) ≥ 9, and determine the equality case.",
  "hints": [
   "Expand the product and group each ratio with its reciprocal.",
   "For positive t, t + 1/t ≥ 2 with equality only at t = 1."
  ],
  "solution": [
   "The product expands to 3 + (a/b + b/a) + (a/c + c/a) + (b/c + c/b). For positive u and v, u/v + v/u − 2 = (u − v)²/(uv) ≥ 0.",
   "Thus the product is at least 3 + 2 + 2 + 2 = 9. Equality holds exactly when a = b = c, since every squared difference must vanish."
  ],
  "lesson": "inequalities",
  "topicId": "al-inequalities"
 },
 {
  "id": "usamo-equilateral",
  "contest": "usamo",
  "track": "USAJMO / USAMO Prep",
  "topic": "geometry",
  "skill": "circles",
  "level": "Intermediate",
  "format": "proof",
  "title": "Three distances",
  "prompt": "A point P lies inside an equilateral triangle ABC of altitude h. Prove that the sum of the perpendicular distances from P to the three sides is h.",
  "figure": {"view": [-0.6, 6.6, -0.6, 5.8], "equal": true, "items": [{"poly": [[3, 5.196], [0, 0], [6, 0]], "color": "blue"}, {"seg": [[3, 5.196], [3, 0]], "color": "muted", "dashed": true, "label": "$h$", "anchor": "w"}, {"seg": [[3.9, 1.4], [3.9, 0]], "color": "yellow"}, {"seg": [[3.9, 1.4], [4.869, 1.959]], "color": "yellow"}, {"seg": [[3.9, 1.4], [1.581, 2.739]], "color": "yellow"}, {"angle": [[6, 0], [3.9, 0], [3.9, 1.4]], "right": true, "color": "muted"}, {"angle": [[3, 5.196], [4.869, 1.959], [3.9, 1.4]], "right": true, "color": "muted"}, {"angle": [[0, 0], [1.581, 2.739], [3.9, 1.4]], "right": true, "color": "muted"}, {"point": [3, 5.196], "label": "$A$", "anchor": "n", "color": "white"}, {"point": [0, 0], "label": "$B$", "anchor": "sw", "color": "white"}, {"point": [6, 0], "label": "$C$", "anchor": "se", "color": "white"}, {"point": [3.9, 1.4], "label": "$P$", "anchor": "sw", "color": "yellow"}]},
  "hints": [
   "Join P to the three vertices and compare the areas of the resulting triangles."
  ],
  "solution": [
   "Let s be the side length, and let d₁, d₂ and d₃ be the distances from P to the three sides. The three triangles PAB, PBC and PCA partition ABC. Using their sides of length s as bases, their areas sum to (s/2)(d₁ + d₂ + d₃).",
   "The area of ABC is also (s/2)h. Cancelling the positive factor s/2 gives d₁ + d₂ + d₃ = h."
  ],
  "lesson": "circles",
  "topicId": "ge-areas"
 },
 {
  "id": "ratios-drink",
  "contest": "amc",
  "track": "AMC 8",
  "topic": "algebra",
  "skill": "ratios",
  "level": "Warm-up",
  "format": "choice",
  "title": "Mixing a fruit drink",
  "prompt": "A recipe uses 3 parts concentrate to 7 parts water. How many millilitres of concentrate are needed to make 2.5 litres of the drink?",
  "choices": [
   "450",
   "600",
   "750",
   "875",
   "1050"
  ],
  "answer": 2,
  "hints": [
   "Find the amount of drink represented by one part of the ratio."
  ],
  "solution": [
   "There are 3 + 7 = 10 parts altogether. The total is 2500 mL, so each part is 250 mL.",
   "Concentrate accounts for three parts, or 3 × 250 = 750 mL."
  ],
  "lesson": "ratios",
  "topicId": "al-ratios"
 },
 {
  "id": "ratios-sale",
  "contest": "ukmt",
  "track": "UKMT Intermediate",
  "topic": "algebra",
  "skill": "ratios",
  "level": "Intermediate",
  "format": "choice",
  "title": "Two price changes",
  "prompt": "A shop reduces a price by 20%. Later it increases the reduced price by 15%. By what percentage is the final price below the original?",
  "choices": [
   "5%",
   "8%",
   "10%",
   "15%",
   "20%"
  ],
  "answer": 1,
  "hints": [
   "Take £100 as the original price, or multiply two scale factors."
  ],
  "solution": [
   "The reduction multiplies the price by 0.80. The increase multiplies that result by 1.15.",
   "The final price is 0.80 × 1.15 = 0.92 times the original, so it is 8% lower."
  ],
  "lesson": "ratios",
  "topicId": "al-ratios"
 },
 {
  "id": "ratios-solution",
  "contest": "australian",
  "track": "Australian AMC",
  "topic": "algebra",
  "skill": "ratios",
  "level": "Intermediate",
  "format": "integer",
  "title": "Dilute to nine percent",
  "prompt": "A 240 mL liquid mixture is 15% concentrate by volume. How many millilitres of water must be added to make the mixture 9% concentrate? Assume the volumes add.",
  "answer": 160,
  "hints": [
   "The volume of concentrate stays fixed while the total volume changes."
  ],
  "solution": [
   "The mixture contains 0.15 × 240 = 36 mL of concentrate. If that is 9% of the final volume, the final volume is 36/0.09 = 400 mL.",
   "The water added is 400 − 240 = 160 mL."
  ],
  "lesson": "ratios",
  "topicId": "al-ratios"
 },
 {
  "id": "divisibility-tiles",
  "contest": "amc",
  "track": "AMC 8",
  "topic": "number",
  "skill": "divisibility",
  "level": "Warm-up",
  "format": "choice",
  "title": "The biggest square tiles",
  "prompt": "A rectangular patio is 84 cm by 126 cm. It will be covered with identical square tiles with integer side lengths, laid in rows without gaps or cutting. What is the greatest possible side length of a tile, in centimetres?",
  "choices": [
   "6",
   "14",
   "21",
   "28",
   "42"
  ],
  "answer": 4,
  "hints": [
   "The tile side length must divide both dimensions of the patio."
  ],
  "solution": [
   "We need the greatest common divisor of 84 and 126. Subtracting gives 126 − 84 = 42, so any common divisor must divide 42.",
   "Since 84 = 2 × 42 and 126 = 3 × 42, the largest possible tile side is 42 cm."
  ],
  "lesson": "divisibility",
  "topicId": "nt-factors"
 },
 {
  "id": "divisibility-flashes",
  "contest": "kangaroo",
  "track": "Math Kangaroo",
  "topic": "number",
  "skill": "divisibility",
  "level": "Warm-up",
  "format": "choice",
  "title": "Two flashing lights",
  "prompt": "Two lights flash together at time 0. One flashes every 6 seconds and the other every 8 seconds. How many times do they flash together after time 0 and within the first 100 seconds?",
  "choices": [
   "2",
   "3",
   "4",
   "5",
   "6"
  ],
  "answer": 2,
  "hints": [
   "Find the least positive time that is both a multiple of 6 and a multiple of 8."
  ],
  "solution": [
   "The least common multiple of 6 and 8 is 24. The lights flash together at 24, 48, 72 and 96 seconds before the time limit.",
   "There are 4 simultaneous flashes after the initial flash."
  ],
  "lesson": "divisibility",
  "topicId": "nt-factors"
 },
 {
  "id": "divisibility-square",
  "contest": "aime",
  "track": "AIME",
  "topic": "number",
  "skill": "divisibility",
  "level": "Intermediate",
  "format": "integer",
  "title": "Complete the square factorisation",
  "prompt": "Find the smallest positive integer m such that 540m is a perfect square.",
  "answer": 15,
  "hints": [
   "In the prime factorisation of a perfect square, every exponent is even."
  ],
  "solution": [
   "Prime factorisation gives 540 = 2² × 3³ × 5. The powers of 3 and 5 have odd exponents.",
   "The least multiplier that makes both exponents even is 3 × 5 = 15. Indeed, 540 × 15 = 8100 = 90²."
  ],
  "lesson": "divisibility",
  "topicId": "nt-factors"
 },
 {
  "id": "equations-tickets",
  "contest": "amc",
  "track": "AMC 8",
  "topic": "algebra",
  "skill": "equations",
  "level": "Warm-up",
  "format": "choice",
  "title": "Tickets at the gate",
  "prompt": "A group buys 18 tickets. Adult tickets cost $8 and student tickets cost $5. The total is $111. How many adult tickets did the group buy?",
  "choices": [
   "6",
   "7",
   "8",
   "9",
   "11"
  ],
  "answer": 1,
  "hints": [
   "Start with the price of 18 student tickets. How much does each adult ticket add?"
  ],
  "solution": [
   "If all the tickets were student tickets, the total would be 18 × $5 = $90. Each adult ticket adds $3 to that total.",
   "The extra amount is $111 − $90 = $21, so there are 21/3 = 7 adult tickets."
  ],
  "lesson": "equations",
  "topicId": "al-equations"
 },
 {
  "id": "equations-even",
  "contest": "ukmt",
  "track": "UKMT Junior",
  "topic": "algebra",
  "skill": "equations",
  "level": "Warm-up",
  "format": "choice",
  "title": "Three even neighbours",
  "prompt": "Three consecutive even integers sum to 78. What is the largest of the three?",
  "choices": [
   "22",
   "24",
   "26",
   "28",
   "30"
  ],
  "answer": 3,
  "hints": [
   "Write the integers using x for the middle one."
  ],
  "solution": [
   "The numbers are x − 2, x and x + 2. Their sum is 3x, so x = 78/3 = 26.",
   "The greatest is x + 2 = 28."
  ],
  "lesson": "equations",
  "topicId": "al-equations"
 },
 {
  "id": "equations-ages",
  "contest": "euclid",
  "track": "Euclid",
  "topic": "algebra",
  "skill": "equations",
  "level": "Intermediate",
  "format": "integer",
  "title": "Six years either way",
  "prompt": "In six years Ana will be twice Ben’s age. Six years ago Ana was four times Ben’s age. How old is Ana now?",
  "answer": 30,
  "hints": [
   "Use A and B for their current ages. Write a separate equation for each time."
  ],
  "solution": [
   "The future ages give A + 6 = 2(B + 6), so A = 2B + 6. The earlier ages give A − 6 = 4(B − 6), so A = 4B − 18.",
   "Equating the expressions gives 2B + 6 = 4B − 18, so B = 12 and A = 30."
  ],
  "lesson": "equations",
  "topicId": "al-equations"
 },
 {
  "id": "similarity-angles",
  "contest": "kangaroo",
  "track": "Math Kangaroo",
  "topic": "geometry",
  "skill": "similarity",
  "level": "Warm-up",
  "format": "choice",
  "title": "Angles in proportion",
  "prompt": "The angles of a triangle are in the ratio 2 : 3 : 4. What is the largest angle?",
  "choices": [
   "70°",
   "75°",
   "80°",
   "90°",
   "100°"
  ],
  "answer": 2,
  "hints": [
   "The three angles have a fixed sum, so find the size of one part."
  ],
  "solution": [
   "A triangle has 180° in total, and the ratio has 2 + 3 + 4 = 9 parts. One part is 20°.",
   "The largest angle has four parts, so it measures 80°."
  ],
  "lesson": "similarity",
  "topicId": "ge-angles"
 },
 {
  "id": "similarity-shadow",
  "contest": "amc",
  "track": "AMC 10",
  "topic": "geometry",
  "skill": "similarity",
  "level": "Warm-up",
  "format": "choice",
  "title": "The flagpole’s shadow",
  "prompt": "On level ground at the same time of day, a 1.2 m vertical stick casts a 0.9 m shadow and a vertical flagpole casts a 7.5 m shadow. How tall is the flagpole?",
  "choices": [
   "7.5 m",
   "9 m",
   "10 m",
   "11.25 m",
   "12 m"
  ],
  "answer": 2,
  "hints": [
   "The sun’s angle is the same, so the stick and flagpole form similar right triangles."
  ],
  "solution": [
   "Both right triangles have the same angle between a sun ray and the ground. The ratio of height to shadow length is therefore 1.2/0.9 = 4/3.",
   "The flagpole is 7.5 × 4/3 = 10 m tall."
  ],
  "lesson": "similarity",
  "topicId": "ge-similarity"
 },
 {
  "id": "similarity-parallel",
  "contest": "ukmt",
  "track": "UKMT Senior",
  "topic": "geometry",
  "skill": "similarity",
  "level": "Intermediate",
  "format": "choice",
  "title": "A slice of a triangle",
  "prompt": "In triangle ABC, D lies on AB and E lies on AC, with DE parallel to BC. The ratio AD : DB is 2 : 3 and the area of triangle ADE is 24. What is the area of quadrilateral DBCE?",
  "figure": {"view": [-0.7, 7.2, -0.7, 5.7], "equal": true, "items": [{"poly": [[1.8, 5], [1.08, 3], [3.68, 3]], "color": "blue", "fill": true, "label": "$24$"}, {"poly": [[1.8, 5], [0, 0], [6.5, 0]], "color": "white"}, {"seg": [[1.08, 3], [3.68, 3]], "color": "blue"}, {"point": [1.8, 5], "label": "$A$", "anchor": "n", "color": "white"}, {"point": [0, 0], "label": "$B$", "anchor": "sw", "color": "white"}, {"point": [6.5, 0], "label": "$C$", "anchor": "se", "color": "white"}, {"point": [1.08, 3], "label": "$D$", "anchor": "w", "color": "white"}, {"point": [3.68, 3], "label": "$E$", "anchor": "e", "color": "white"}]},
  "choices": [
   "36",
   "60",
   "96",
   "126",
   "150"
  ],
  "answer": 3,
  "hints": [
   "The side ratio AD/AB is 2/5. What is the area ratio of the two similar triangles?"
  ],
  "solution": [
   "Triangles ADE and ABC are similar since DE is parallel to BC. The side scale factor from ABC to ADE is 2/5, so the area scale factor is (2/5)² = 4/25.",
   "Triangle ABC has area 24 × 25/4 = 150. Subtracting triangle ADE leaves 150 − 24 = 126."
  ],
  "lesson": "similarity",
  "topicId": "ge-similarity"
 },
 {
  "id": "sequences-rows",
  "contest": "australian",
  "track": "Australian AMC",
  "topic": "algebra",
  "skill": "sequences",
  "level": "Warm-up",
  "format": "choice",
  "title": "Seats in the last row",
  "prompt": "The first row of a theatre has 7 seats. Each following row has 3 more seats than the row before it. How many seats are in the twelfth row?",
  "choices": [
   "33",
   "36",
   "37",
   "40",
   "43"
  ],
  "answer": 3,
  "hints": [
   "How many increases occur between the first row and the twelfth row?"
  ],
  "solution": [
   "There are 11 increases of 3 seats between the first and twelfth rows. The twelfth row has 7 + 11 × 3 = 40 seats."
  ],
  "lesson": "sequences",
  "topicId": "al-sequences"
 },
 {
  "id": "sequences-sum",
  "contest": "amc",
  "track": "AMC 10",
  "topic": "algebra",
  "skill": "sequences",
  "level": "Intermediate",
  "format": "choice",
  "title": "Add every third number",
  "prompt": "What is the sum of the first 20 positive integers that leave remainder 2 when divided by 3?",
  "choices": [
   "590",
   "600",
   "610",
   "620",
   "630"
  ],
  "answer": 2,
  "hints": [
   "The first number is 2 and the common difference is 3. Pair the terms from opposite ends."
  ],
  "solution": [
   "The last of these 20 numbers is 2 + 19 × 3 = 59. When we pair the first with the last, the second with the next-to-last, and so on, each pair sums to 61.",
   "Ten such pairs give a sum of 610."
  ],
  "lesson": "sequences",
  "topicId": "al-sequences"
 },
 {
  "id": "sequences-geometric",
  "contest": "aime",
  "track": "AIME",
  "topic": "algebra",
  "skill": "sequences",
  "level": "Intermediate",
  "format": "integer",
  "title": "Recover a geometric sequence",
  "prompt": "A geometric sequence of positive numbers has second term 6 and fifth term 162. Find the sum of its first five terms.",
  "answer": 242,
  "hints": [
   "The fifth term is three multiplications by the common ratio after the second term."
  ],
  "solution": [
   "The common ratio r satisfies 6r³ = 162, so r³ = 27 and r = 3.",
   "The terms are 2, 6, 18, 54 and 162. Their sum is 242."
  ],
  "lesson": "sequences",
  "topicId": "al-sequences"
 },
 {
  "id": "modular-weekday",
  "contest": "amc",
  "track": "AMC 8",
  "topic": "number",
  "skill": "modular",
  "level": "Warm-up",
  "format": "choice",
  "title": "A hundred days from now",
  "prompt": "Today is Wednesday. What day of the week will it be 100 days from today?",
  "choices": [
   "Thursday",
   "Friday",
   "Saturday",
   "Sunday",
   "Monday"
  ],
  "answer": 1,
  "hints": [
   "Every full group of seven days brings you back to Wednesday."
  ],
  "solution": [
   "Since 100 = 14 × 7 + 2, fourteen weeks bring us back to Wednesday and two more days bring us to Friday."
  ],
  "lesson": "modular",
  "topicId": "nt-modular"
 },
 {
  "id": "modular-digits",
  "contest": "aime",
  "track": "AIME",
  "topic": "number",
  "skill": "modular",
  "level": "Challenge",
  "format": "integer",
  "title": "The end of a large power",
  "prompt": "Find the integer formed by the last two digits of 3<sup>77</sup>.",
  "answer": 63,
  "hints": [
   "Work modulo 100. Compute 3⁵, 3<sup>10</sup> and 3<sup>20</sup> modulo 100."
  ],
  "solution": [
   "The remainders of 3⁵ and 3<sup>10</sup> are 43 and 43² ≡ 49 (mod 100). Thus 3<sup>20</sup> ≡ 49² ≡ 1 (mod 100).",
   "Since 77 = 3 × 20 + 17, we only need 3<sup>17</sup>. That has the same remainder as 49 × 43 × 9. As 49 × 43 ≡ 7, the final remainder is 63."
  ],
  "lesson": "modular",
  "topicId": "nt-modular"
 },
 {
  "id": "modular-seven",
  "contest": "imo",
  "track": "IMO Prep",
  "topic": "number",
  "skill": "modular",
  "level": "Intermediate",
  "format": "proof",
  "title": "Two squares modulo seven",
  "prompt": "Let a and b be integers. Prove that if 7 divides a² + b², then 7 divides both a and b.",
  "hints": [
   "List the possible remainders of a square modulo 7.",
   "Which square remainders can add to 0 modulo 7?"
  ],
  "solution": [
   "Squaring residues 0, ±1, ±2 and ±3 modulo 7 gives the possible square residues 0, 1, 4 and 2 respectively.",
   "The additive inverses of 1, 2 and 4 modulo 7 are 6, 5 and 3, none of which is a square residue. Thus a² + b² can be 0 modulo 7 only when both squares are 0 modulo 7.",
   "Since 7 is prime, it divides each of a and b."
  ],
  "lesson": "modular",
  "topicId": "nt-modular"
 },
 {
  "id": "circles-sector",
  "contest": "ukmt",
  "track": "UKMT Intermediate",
  "topic": "geometry",
  "skill": "circles",
  "level": "Warm-up",
  "format": "choice",
  "title": "A sixth of a circle",
  "prompt": "A circle has radius 6 cm. What is the area in square centimetres of a sector with central angle 60°?",
  "choices": [
   "3π",
   "6π",
   "9π",
   "12π",
   "18π"
  ],
  "answer": 1,
  "hints": [
   "The 60° sector is a fraction of the whole 360° circle."
  ],
  "solution": [
   "The circle has area π × 6² = 36π. The sector occupies 60/360 = 1/6 of the circle, so it has area 6π."
  ],
  "lesson": "circles",
  "topicId": "ge-areas"
 },
 {
  "id": "circles-ring",
  "contest": "australian",
  "track": "Australian AMC",
  "topic": "geometry",
  "skill": "circles",
  "level": "Intermediate",
  "format": "integer",
  "title": "The ring between two circles",
  "prompt": "Two circles with a common centre have circumferences 26π and 10π. The area between them is kπ. Find k.",
  "answer": 144,
  "hints": [
   "Use the circumferences to find the radii, then subtract the two circle areas."
  ],
  "solution": [
   "Circumference equals 2πr, so the radii are 13 and 5.",
   "The ring has area π(13² − 5²) = 144π, hence k = 144."
  ],
  "lesson": "circles",
  "topicId": "ge-areas"
 },
 {
  "id": "circles-tangent",
  "contest": "euclid",
  "track": "Euclid",
  "topic": "geometry",
  "skill": "circles",
  "level": "Challenge",
  "format": "integer",
  "title": "The common tangent",
  "prompt": "Circles with radii 8 and 5 touch externally. A line touches both circles at P and Q, and both centres lie on the same side of the line. Find PQ².",
  "figure": {"view": [-9, 19, -2, 17], "equal": true, "items": [{"line": [[0, 0], [1, 0]], "color": "muted"}, {"circle": [[0, 8], 8], "color": "blue"}, {"circle": [[12.649, 5], 5], "color": "green"}, {"seg": [[0, 8], [12.649, 5]], "color": "white", "dashed": true}, {"point": [0, 0], "label": "$P$", "anchor": "s"}, {"point": [12.649, 0], "label": "$Q$", "anchor": "s"}, {"seg": [[0, 8], [0, 0]], "color": "blue", "label": "$8$", "anchor": "w"}, {"seg": [[12.649, 5], [12.649, 0]], "color": "green", "label": "$5$", "anchor": "e"}, {"point": [0, 8], "color": "white"}, {"point": [12.649, 5], "color": "white"}]},
  "answer": 160,
  "hints": [
   "The radii to P and Q are perpendicular to the line. The centres are 13 apart."
  ],
  "solution": [
   "The two centres are 13 apart because the circles touch externally. Along the direction perpendicular to the tangent, their distances from the line differ by 8 − 5 = 3.",
   "Along the tangent direction, their separation is PQ. The Pythagorean theorem gives PQ² + 3² = 13², so PQ² = 160."
  ],
  "lesson": "circles",
  "topicId": "ge-circles"
 },
 {
  "id": "counting-friends",
  "contest": "kangaroo",
  "track": "Math Kangaroo",
  "topic": "combinatorics",
  "skill": "counting",
  "level": "Warm-up",
  "format": "choice",
  "title": "Friends side by side",
  "prompt": "Four different friends line up for a photograph. In how many lineups are Alice and Ben next to each other?",
  "choices": [
   "6",
   "8",
   "10",
   "12",
   "24"
  ],
  "answer": 3,
  "hints": [
   "Treat Alice and Ben as a single block, then count their orders inside that block."
  ],
  "solution": [
   "There are three objects to arrange, the block and the two other friends, giving 3! = 6 orders.",
   "Within the block Alice can stand before or after Ben, so there are 6 × 2 = 12 lineups."
  ],
  "lesson": "counting",
  "topicId": "co-counting"
 },
 {
  "id": "counting-schools",
  "contest": "amc",
  "track": "AMC 10",
  "topic": "combinatorics",
  "skill": "counting",
  "level": "Intermediate",
  "format": "choice",
  "title": "A team from both schools",
  "prompt": "Five students from one school and four students from another are available for a team of three. How many teams can be chosen with at least one student from each school?",
  "choices": [
   "56",
   "60",
   "64",
   "70",
   "84"
  ],
  "answer": 3,
  "hints": [
   "Count all three-person teams, then subtract the teams drawn entirely from one school."
  ],
  "solution": [
   "There are C(9, 3) = 84 teams of three. Of these, C(5, 3) = 10 come solely from the first school and C(4, 3) = 4 solely from the second school.",
   "Subtracting gives 84 − 10 − 4 = 70."
  ],
  "lesson": "counting",
  "topicId": "co-counting"
 },
 {
  "id": "counting-five",
  "contest": "aime",
  "track": "AIME",
  "topic": "combinatorics",
  "skill": "counting",
  "level": "Challenge",
  "format": "integer",
  "title": "A four-digit multiple of five",
  "prompt": "How many four-digit positive integers divisible by 5 can be formed using the digits 0 through 6 with no digit repeated?",
  "answer": 220,
  "hints": [
   "The last digit is either 0 or 5. The two cases have different choices for the first digit."
  ],
  "solution": [
   "For a last digit of 0, choose any of the six nonzero digits first, then pick the two middle digits in 5 × 4 ways. This gives 120 numbers.",
   "For a last digit of 5, there are five nonzero choices for the first digit, then 5 × 4 choices for the middle digits. This gives 100 numbers.",
   "The cases are disjoint, so the total is 220."
  ],
  "lesson": "counting",
  "topicId": "co-counting"
 },
 {
  "id": "probability-marbles",
  "contest": "amc",
  "track": "AMC 8",
  "topic": "combinatorics",
  "skill": "probability",
  "level": "Warm-up",
  "format": "choice",
  "title": "Two red marbles",
  "prompt": "A bag holds 4 red and 3 blue marbles. Two marbles are drawn at random without replacement. What is the probability both are red?",
  "choices": [
   "1/7",
   "2/7",
   "3/7",
   "4/7",
   "5/7"
  ],
  "answer": 1,
  "hints": [
   "After a red first draw, how many red marbles and total marbles remain?"
  ],
  "solution": [
   "The probability of red on the first draw is 4/7. Given that result, the chance of another red is 3/6.",
   "Multiplying the conditional probabilities gives (4/7)(3/6) = 2/7."
  ],
  "lesson": "probability",
  "topicId": "co-probability"
 },
 {
  "id": "probability-dice",
  "contest": "amc",
  "track": "AMC 10",
  "topic": "combinatorics",
  "skill": "probability",
  "level": "Intermediate",
  "format": "choice",
  "title": "A six, given a nine",
  "prompt": "Two fair six-sided dice are rolled. Given that their sum is 9, what is the probability that at least one shows a 6?",
  "choices": [
   "1/6",
   "1/4",
   "1/3",
   "1/2",
   "2/3"
  ],
  "answer": 3,
  "hints": [
   "The condition limits the sample space to ordered pairs whose entries sum to 9."
  ],
  "solution": [
   "The outcomes consistent with the sum are (3, 6), (4, 5), (5, 4) and (6, 3). They are equally likely, and exactly two contain a 6.",
   "The conditional probability is 2/4 = 1/2."
  ],
  "lesson": "probability",
  "topicId": "co-probability"
 },
 {
  "id": "probability-coins",
  "contest": "aime",
  "track": "AIME",
  "topic": "combinatorics",
  "skill": "probability",
  "level": "Challenge",
  "format": "integer",
  "title": "Heads with space between",
  "prompt": "A fair coin is flipped six times independently. The probability that no two heads are consecutive equals m/n in lowest terms. Find m + n.",
  "answer": 85,
  "hints": [
   "Count valid strings ending in T and those ending in H separately.",
   "A valid string ending in H is either the single letter H or ends in TH."
  ],
  "solution": [
   "Let f(k) count valid strings of k flips. Those ending in T can extend any valid string of length k − 1. Those ending in H must end in TH, and the first k − 2 flips can be any valid string.",
   "Thus f(k) = f(k − 1) + f(k − 2), with f(0) = 1 and f(1) = 2. The next counts are 3, 5, 8, 13 and 21.",
   "There are 64 equally likely outcomes, so the reduced probability is 21/64 and m + n = 85."
  ],
  "lesson": "probability",
  "topicId": "co-recursion"
 },
 {
  "id": "coordinates-distance",
  "contest": "amc",
  "track": "AMC 8",
  "topic": "geometry",
  "skill": "coordinates",
  "level": "Warm-up",
  "format": "choice",
  "title": "Across the grid",
  "prompt": "What is the distance between the points (−2, 1) and (4, 9)?",
  "choices": [
   "6",
   "8",
   "10",
   "12",
   "14"
  ],
  "answer": 2,
  "hints": [
   "Use the horizontal and vertical changes as the legs of a right triangle."
  ],
  "solution": [
   "The horizontal change is 4 − (−2) = 6. The vertical change is 9 − 1 = 8.",
   "The Pythagorean theorem gives the distance √(6² + 8²) = 10."
  ],
  "lesson": "coordinates",
  "topicId": "ge-coordinates"
 },
 {
  "id": "coordinates-crossing",
  "contest": "euclid",
  "track": "Euclid",
  "topic": "geometry",
  "skill": "coordinates",
  "level": "Intermediate",
  "format": "integer",
  "title": "Where the line crosses",
  "prompt": "The line through (−2, 3) and (4, 6) crosses the x-axis at (k, 0). Find k.",
  "answer": -8,
  "hints": [
   "Find the slope and work out how far left you must go from (−2, 3) to get down to height 0."
  ],
  "solution": [
   "The slope is (6 − 3)/(4 − (−2)) = 1/2. A decrease of 3 in y therefore means a decrease of 6 in x.",
   "Starting at x = −2 gives k = −2 − 6 = −8."
  ],
  "lesson": "coordinates",
  "topicId": "ge-coordinates"
 },
 {
  "id": "coordinates-lattice",
  "contest": "aime",
  "track": "AIME",
  "topic": "geometry",
  "skill": "coordinates",
  "level": "Challenge",
  "format": "integer",
  "title": "Integer points inside a circle",
  "prompt": "How many points with integer coordinates lie strictly inside the circle with centre (0, 0) and radius 5?",
  "answer": 69,
  "hints": [
   "For each possible x, count integers y with x² + y² < 25.",
   "Use symmetry between x and −x. Points on the circle must be excluded."
  ],
  "solution": [
   "For x = 0, ±1 or ±2, the possible y values run from −4 to 4, so each such column has 9 points.",
   "For x = ±3, y² < 16, giving 7 points in each column. For x = ±4, y² < 9, giving 5 points in each column. No other integer x is possible.",
   "The total is 5 × 9 + 2 × 7 + 2 × 5 = 69."
  ],
  "lesson": "coordinates",
  "topicId": "ge-coordinates"
 },
 {
  "id": "polynomials-reciprocals",
  "contest": "amc",
  "track": "AMC 12",
  "topic": "algebra",
  "skill": "polynomials",
  "level": "Intermediate",
  "format": "choice",
  "title": "Reciprocals of the roots",
  "prompt": "Let r and s be the roots of x² − 7x + 10 = 0. What is 1/r + 1/s?",
  "choices": [
   "3/10",
   "1/2",
   "7/10",
   "1",
   "10/7"
  ],
  "answer": 2,
  "hints": [
   "Use the sum and product of the roots to combine the two fractions."
  ],
  "solution": [
   "By Viète’s relations, r + s = 7 and rs = 10. In particular, both roots are nonzero.",
   "The reciprocal sum is (r + s)/(rs) = 7/10."
  ],
  "lesson": "polynomials",
  "topicId": "al-quadratics"
 },
 {
  "id": "polynomials-cubes",
  "contest": "aime",
  "track": "AIME",
  "topic": "algebra",
  "skill": "polynomials",
  "level": "Challenge",
  "format": "integer",
  "title": "A difference of cubes",
  "prompt": "Positive real numbers x and y satisfy x − y = 5 and x³ − y³ = 665. Find xy.",
  "answer": 36,
  "hints": [
   "Factor x³ − y³. Express the second factor in terms of (x − y)² and xy."
  ],
  "solution": [
   "We have x³ − y³ = (x − y)(x² + xy + y²) = (x − y)((x − y)² + 3xy).",
   "Substitution gives 665 = 5(25 + 3xy). Thus 133 − 25 = 3xy and xy = 36."
  ],
  "lesson": "polynomials",
  "topicId": "al-polynomials"
 },
 {
  "id": "polynomials-difference",
  "contest": "imo",
  "track": "IMO Prep",
  "topic": "algebra",
  "skill": "polynomials",
  "level": "Challenge",
  "format": "proof",
  "title": "A polynomial from its differences",
  "prompt": "A real polynomial P satisfies P(x + 1) − P(x) = 2x + 1 for every real x. Prove that P(x) = x² + c for some constant c.",
  "hints": [
   "The polynomial x² already has the required difference. Subtract it.",
   "A nonconstant polynomial has a nonzero leading term in Q(x + 1) − Q(x)."
  ],
  "solution": [
   "Let Q(x) = P(x) − x². Because (x + 1)² − x² = 2x + 1, we get Q(x + 1) − Q(x) = 0 for every x.",
   "If Q has degree d ≥ 1 and leading coefficient a ≠ 0, the binomial expansion shows Q(x + 1) − Q(x) has x<sup>d−1</sup> coefficient ad. Terms of degree less than d in Q contribute only to degrees below d − 1 after subtraction.",
   "The coefficient ad is nonzero, which contradicts the zero difference. Hence Q is constant and P(x) = x² + c."
  ],
  "lesson": "polynomials",
  "topicId": "al-polynomials"
 },
 {
  "id": "inequalities-product",
  "contest": "amc",
  "track": "AMC 12",
  "topic": "algebra",
  "skill": "inequalities",
  "level": "Intermediate",
  "format": "choice",
  "title": "The largest product",
  "prompt": "Positive real numbers x and y satisfy x + y = 20. What is the largest possible value of xy?",
  "choices": [
   "80",
   "90",
   "99",
   "100",
   "200"
  ],
  "answer": 3,
  "hints": [
   "Compare (x + y)² with 4xy by subtracting one from the other."
  ],
  "solution": [
   "The identity (x + y)² − 4xy = (x − y)² ≥ 0 gives 4xy ≤ 400, so xy ≤ 100.",
   "The value 100 is achieved at x = y = 10."
  ],
  "lesson": "inequalities",
  "topicId": "al-inequalities"
 },
 {
  "id": "inequalities-fractions",
  "contest": "imo",
  "track": "IMO Prep",
  "topic": "algebra",
  "skill": "inequalities",
  "level": "Intermediate",
  "format": "proof",
  "title": "Three fractions with a common pattern",
  "prompt": "For positive real numbers a, b and c, prove that a/(b + c) + b/(c + a) + c/(a + b) ≥ 3/2. Determine when equality holds.",
  "hints": [
   "Let S = a + b + c and rewrite a/(b + c) as S/(b + c) − 1.",
   "For positive x and y, x/y + y/x ≥ 2 follows from (x − y)² ≥ 0."
  ],
  "solution": [
   "For positive x, y and z, expand (x + y + z)(1/x + 1/y + 1/z). It is 3 plus three pairs of reciprocal ratios. Each pair is at least 2 by (x − y)² ≥ 0 and its analogues, so the product is at least 9, with equality exactly when x = y = z.",
   "Let S = a + b + c and set x = b + c, y = c + a and z = a + b. Their sum is 2S. Therefore S(1/x + 1/y + 1/z) ≥ 9/2.",
   "The sum in the question equals S(1/x + 1/y + 1/z) − 3, so it is at least 3/2. Equality is equivalent to x = y = z, or a = b = c."
  ],
  "lesson": "inequalities",
  "topicId": "al-inequalities"
 },
 {
  "id": "inequalities-order",
  "contest": "imo",
  "track": "IMO Prep",
  "topic": "algebra",
  "skill": "inequalities",
  "level": "Challenge",
  "format": "proof",
  "title": "A symmetric cubic inequality",
  "prompt": "For positive real numbers a, b and c, prove that a³ + b³ + c³ + 3abc ≥ a²b + a²c + b²a + b²c + c²a + c²b. Determine when equality holds.",
  "hints": [
   "The expression is symmetric, so you can assume a ≥ b ≥ c.",
   "Write the difference between the sides as a(a − b)(a − c) + b(b − a)(b − c) + c(c − a)(c − b)."
  ],
  "solution": [
   "The expression is symmetric, so assume a ≥ b ≥ c. The difference between the left and right sides is a(a − b)(a − c) + b(b − a)(b − c) + c(c − a)(c − b).",
   "The first two terms combine to (a − b)²(a + b − c), which is nonnegative. The third term is also nonnegative because both differences in it are nonpositive.",
   "Since a + b − c > 0, equality implies a = b. The third term is then c(c − a)², so equality requires c = a as well. Conversely, a = b = c gives equality."
  ],
  "lesson": "inequalities",
  "topicId": "al-inequalities"
 },
 {
  "id": "invariants-lamps",
  "contest": "kangaroo",
  "track": "Math Kangaroo",
  "topic": "combinatorics",
  "skill": "invariants",
  "level": "Warm-up",
  "format": "choice",
  "title": "Switches in pairs",
  "prompt": "Seven lamps are initially off. In one move you toggle exactly two different lamps, turning each on if it was off and off if it was on. Which number of lamps on is impossible to reach?",
  "choices": [
   "0",
   "2",
   "3",
   "4",
   "6"
  ],
  "answer": 2,
  "hints": [
   "A move changes the number of lamps on by −2, 0 or 2."
  ],
  "solution": [
   "The number of lamps on is initially even. Every move preserves its parity, since the change is −2, 0 or 2.",
   "Each listed even number can be reached by turning on pairs of lamps, using no moves for 0. The impossible number is 3."
  ],
  "lesson": "invariants",
  "topicId": "pr-invariants"
 },
 {
  "id": "invariants-board",
  "contest": "usamo",
  "track": "USAJMO / USAMO Prep",
  "topic": "combinatorics",
  "skill": "invariants",
  "level": "Intermediate",
  "format": "proof",
  "title": "The last number on the board",
  "prompt": "The numbers 1 through 10 are written on a board. Each move replaces any two numbers a and b with the single number |a − b|. Prove that the final number is odd.",
  "hints": [
   "Compare a + b and |a − b| modulo 2."
  ],
  "solution": [
   "The two quantities a + b and |a − b| differ by twice the smaller number, so they have the same parity. Therefore every move preserves the parity of the sum on the board.",
   "The original sum is 55, which is odd. When only one number remains, it equals the current sum, so that number is odd."
  ],
  "lesson": "invariants",
  "topicId": "pr-invariants"
 },
 {
  "id": "invariants-colours",
  "contest": "imo",
  "track": "IMO Prep",
  "topic": "combinatorics",
  "skill": "invariants",
  "level": "Challenge",
  "format": "proof",
  "title": "A checkerboard balance",
  "prompt": "Every cell of a 4 × 4 grid starts at 0. In one move, choose two cells that share an edge and add 1 to each. Prove it is impossible to end with 2 in every cell except one cell that contains 4.",
  "hints": [
   "Colour the grid like a checkerboard.",
   "Compare the sum on the black squares with the sum on the white squares after each move."
  ],
  "solution": [
   "Any cells sharing an edge have opposite colours. Each move therefore adds 1 to the black-square sum and 1 to the white-square sum, preserving the difference between the two sums.",
   "The sums start equal. A grid of all 2s would have both sums equal to 16, but raising one entry from 2 to 4 would make one sum 18 and leave the other 16.",
   "That target has unequal sums, so no sequence of moves reaches it."
  ],
  "lesson": "invariants",
  "topicId": "pr-invariants"
 },
 {
  "id": "proof-square-sum",
  "contest": "euclid",
  "track": "Euclid",
  "topic": "algebra",
  "skill": "proof",
  "level": "Intermediate",
  "format": "proof",
  "title": "The sum of the first squares",
  "prompt": "Prove that 1² + 2² + ⋯ + n² = n(n + 1)(2n + 1)/6 for every positive integer n.",
  "hints": [
   "Start at n = 1. In the induction step, add (k + 1)² to the formula you assumed for k."
  ],
  "solution": [
   "For n = 1 the formula gives 1 × 2 × 3/6 = 1. Suppose it holds at n = k.",
   "After adding (k + 1)², the sum is (k + 1)[k(2k + 1) + 6(k + 1)]/6.",
   "The bracket simplifies to 2k² + 7k + 6 = (k + 2)(2k + 3), so the result is (k + 1)(k + 2)(2k + 3)/6. This is the claimed expression for n = k + 1, completing the induction."
  ],
  "lesson": "proof",
  "topicId": "pr-induction"
 },
 {
  "id": "proof-steps",
  "contest": "imo",
  "track": "IMO Prep",
  "topic": "number",
  "skill": "proof",
  "level": "Intermediate",
  "format": "proof",
  "title": "Build every total with fours and fives",
  "prompt": "Prove that every integer n ≥ 12 can be written as 4a + 5b for nonnegative integers a and b.",
  "hints": [
   "Adding one more 4 preserves representability.",
   "Find four consecutive starting totals, then use strong induction."
  ],
  "solution": [
   "The four starting totals are 12 = 3 × 4, 13 = 2 × 4 + 5, 14 = 4 + 2 × 5, and 15 = 3 × 5.",
   "For n ≥ 16, assume all totals from 12 through n − 1 can be written in the required form. Since n − 4 ≥ 12, we have n − 4 = 4a + 5b for nonnegative integers a and b.",
   "Then n = 4(a + 1) + 5b, which completes the strong induction."
  ],
  "lesson": "proof",
  "topicId": "pr-induction"
 },
 {
  "id": "proof-tiling",
  "contest": "usamo",
  "track": "USAJMO / USAMO Prep",
  "topic": "combinatorics",
  "skill": "proof",
  "level": "Challenge",
  "format": "proof",
  "title": "A square board with a missing cell",
  "prompt": "For every positive integer n, prove that a 2<sup>n</sup> × 2<sup>n</sup> board with any one cell removed can be tiled by L-shaped trominoes. Each tromino covers three cells of a 2 × 2 square and may be rotated.",
  "figure": {"view": [-0.4, 7.9, -0.4, 4.4], "equal": true, "items": [{"rect": [[1, 2], 1, 1], "color": "muted", "fill": true}, {"seg": [[0, 0], [0, 4]], "color": "white"}, {"seg": [[0, 0], [4, 0]], "color": "white"}, {"seg": [[1, 0], [1, 4]], "color": "white"}, {"seg": [[0, 1], [4, 1]], "color": "white"}, {"seg": [[2, 0], [2, 4]], "color": "white"}, {"seg": [[0, 2], [4, 2]], "color": "white"}, {"seg": [[3, 0], [3, 4]], "color": "white"}, {"seg": [[0, 3], [4, 3]], "color": "white"}, {"seg": [[4, 0], [4, 4]], "color": "white"}, {"seg": [[0, 4], [4, 4]], "color": "white"}, {"poly": [[5.5, 1], [7.5, 1], [7.5, 2], [6.5, 2], [6.5, 3], [5.5, 3]], "color": "blue", "fill": true}, {"seg": [[6.5, 1], [6.5, 2]], "color": "blue"}, {"seg": [[5.5, 2], [6.5, 2]], "color": "blue"}]},
  "hints": [
   "Divide the board into four equally sized quadrants.",
   "Place one tromino at the centre so that every quadrant has one unavailable cell."
  ],
  "solution": [
   "For n = 1, the three remaining cells of the 2 × 2 board form one L-shaped tromino.",
   "Assume the result for side length 2<sup>n</sup>. Split a board of side length 2<sup>n+1</sup> into four quadrants. The removed cell lies in one quadrant. Cover the other three quadrants’ innermost cells with one central tromino.",
   "Every quadrant now has exactly one unavailable cell. The induction hypothesis tiles the rest of each quadrant. These tilings and the central tromino cover precisely the cells required."
  ],
  "lesson": "proof",
  "topicId": "pr-induction"
 }
];

/** Every problem: v1's (ids unchanged) and the v2 additions. */
export const PROBLEMS = [...V1_PROBLEMS, ...PROBLEMS_NUMBER_ALGEBRA, ...PROBLEMS_COMB_GEOM, ...PROBLEMS_JUNIOR, ...PROBLEMS_OLYMPIAD, ...PROBLEMS_TOPIC_PRACTICE, ...PROBLEMS_MORE_PRACTICE];

# Writing Fresh Sociology lectures

Every lecture lives in a plain text file in `src/`. The page reads these files with `js/parse.js`, and the check script reads them in exactly the same way:

```sh
node scripts/sociology-check.mjs src/i1.txt   # check one file
node scripts/sociology-check.mjs              # check everything
node scripts/sociology-check.mjs --write      # check, then refresh the counts in data/tree.json
```

The lecture list (stages, topics, ids, titles, one-line blurbs) is in `data/tree.json`. A lecture's text must start with `== <id>` using the id from that file.

## The parts of a lecture

| Line | What it is |
| --- | --- |
| `== si-1-3` | Starts a lecture. Use the id from `tree.json`. |
| `S: …` | **First look**: the whole lecture in two or three plain sentences. |
| `<<<` … `>>>` | **Notes**: the teaching. The blocks you can use are listed below. |
| `W: …` | **Watch out**: one mistake students often make, and the correct idea. |
| `M: prompt :: wording` | **What earns the marks**: the wording a mark scheme rewards. Put the scoring words in `**bold**`. |
| `C: [1] question \| option \| *option \| option \| option \| explanation` | **Multiple choice**. Exactly four options; put `*` before the one right answer. The explanation is shown after the student answers. |
| `Q: [4] question` | **Short written answer**, auto-marked. Follow it with one `+ point :: keys` line per marking point, then `A: model answer`. |
| `E: [14] question` | **Extended answer** (essay). Follow it with `+ plan point` lines (no keys) and `A: a model opening paragraph`. Not auto-marked: the page shows the plan and the levels. |

Keep each line on one line. A blank line is fine anywhere.

### Blocks inside the notes

| Block | Shows as |
| --- | --- |
| `## Heading` | A numbered concept. Use 4–7 per lecture. |
| `### Subheading` | A smaller heading. |
| Plain line | A paragraph. `**bold**` and `*italic*` work. |
| `- item` lines | A bullet list. `1. item` lines make a numbered list. |
| `\| a \| b \|` lines | A table. The first row is the header. Start the first cell empty (`\| \| A \| B \|`) for a table with row headings. Every row needs the same number of cells. |
| `!def Term \| definition` | A definition card. These also appear on the Definitions and Flashcards pages. |
| `!study Surname (Year) \| Short title \| What they did and found \| How it is used or criticised` | A key study card. These also appear on the Key Studies page. |
| `!flow Title \| step \| step \| step` | An arrow diagram, left to right. 3–6 steps. |
| `!cycle Title \| stage \| stage \| stage \| stage` | A circular diagram where the last stage leads back to the first. 3–6 stages. |
| `!pyramid Title \| top layer \| … \| bottom layer` | A layered pyramid, top first. |
| `!scale Title \| left end \| right end \| item @ 10 \| item @ 85` | A spectrum with items placed from 0 (left) to 100 (right). |
| `!bar Title \| unit \| label: 40 \| label: 25` | A small bar chart. Only use made-up exam-style data (say "Example data" in the title) or well-known figures you are sure of, with the source and year in the title. |
| `!quote short phrase \| who said it` | A pull quote. Only very short, famous phrases you are certain of (for example "the opium of the people" \| Karl Marx). |
| `!key …` | Key idea |
| `!exam …` | Exam tip |
| `!warn …` | Watch out (inside the notes) |
| `!eg …` | Real-world example |
| `!think …` | Debate it: a question for the student to think about |
| `!analogy …` | Picture it |
| `!note …` | Note |

### Marking keys for `Q:` questions

Each `+ point :: keys` line is one mark. The keys decide whether a student's answer earns it:

- `keyword` matches anywhere (so `random` also matches `randomly`)
- `a|b|c` matches any one of the alternatives
- `a & b` needs both
- `=word` matches the whole word only (use it for short words such as `=age`)
- `!word` means the word must *not* be there

Write keys that accept the different ways a student might say the right thing, but that do not give the mark for just copying the question. The check script fails a question if the model answer does not score full marks, or if copying the question scores anything.

## Standards

- **Accurate.** Only real sociologists, real studies and real dates. If you are not sure of a year or a finding, leave it out rather than guess. No invented statistics. No made-up quotes.
- **Original.** Write everything in your own words. Do not copy textbooks, revision sites or mark schemes.
- **Exam-focused.** Use the concepts and wording the Cambridge syllabus uses. Every IGCSE, AS and A Level lecture teaches evaluation as well as knowledge: strengths and limitations, a criticism for every view, and what the evidence shows.
- **Global.** Cambridge students sit these exams all over the world. Use examples from different societies (Malaysia, India, Japan, Nigeria, Brazil, the UK, the USA and others), not only Britain.
- **Plain English.** Short sentences. British spelling. Explain every term the first time you use it. KS3 is for 11–14 year olds.
- **Visual.** Every lecture has at least one diagram block (`!flow`, `!cycle`, `!pyramid`, `!scale` or `!bar`) and at least one table.

### What each lecture contains

| | KS3 | IGCSE | AS and A Level |
| --- | --- | --- | --- |
| Notes sections (`##`) | 3–5 | 4–6 | 5–7 |
| Definitions | 2+ | 3+ | 3+ |
| Key studies | 0–2, simplified | 2+ | 3+ |
| Diagram blocks | 1+ | 1–2 | 1–2 |
| Evaluation table | optional | yes | yes, with theory and evidence |
| Watch outs | 3 | 3–5 | 3–5 |
| Mark wording (`M:`) | 3–4 | 4–6 | 5–7 |
| Multiple choice | 5 | 5 | 5 |
| Short written (`Q:`) | 2, worth 2–4 | 2, worth 2–6 | 2, worth 4–8 |
| Extended (`E:`) | none | 1, worth 10 for research methods and 14 for the other topics (as on 0495 Paper 1 Question 1(d) and part (f)) | 1, worth 26 (AS topics and A Level Education, as on 9699 Papers 1–3); 35 for A Level Globalisation, Media and Religion (Paper 4) |

## A complete example

```
== si-1-3
S: Sociologists can almost never study everyone they are interested in, so they study a sample. The way the sample is chosen decides whether the findings can be generalised to the whole group.
<<<
## Populations, samples and sampling frames
The **research population** is everyone the researcher wants to find out about, for example every Year 11 student in Malaysia. A **sample** is the smaller group actually studied.
!def Sampling frame | A complete list of the members of the research population, from which a sample is drawn, such as a school register or an electoral roll.
!def Representative sample | A sample with the same characteristics as the research population, in the same proportions, so findings can be generalised.
!flow From population to findings | Define the research population | Find a sampling frame | Choose a sampling method | Study the sample | Generalise to the population

## Random and systematic sampling
| Method | How it works | Strength | Limitation |
| Simple random | every member has an equal chance, for example names drawn by a computer | no researcher bias in who is chosen | a small random sample can still be unrepresentative by chance |
| Systematic | every *n*th name on the sampling frame | quick and easy | a hidden pattern in the list can bias the sample |
!exam For an "explain one strength" question, say what the strength is and then why it matters: no bias in who is picked, **so** the sample is more likely to be representative.

## Stratified and quota sampling
**Stratified random sampling** divides the sampling frame into groups (strata) such as gender or age, then takes a random sample from each in the same proportions as the population. **Quota sampling** sets the same kind of targets, but the researcher picks people to fill each quota, often in the street.
!scale How representative? | least likely | most likely | Snowball @ 12 | Opportunity @ 20 | Quota @ 55 | Simple random @ 70 | Stratified random @ 88

## Samples for hard-to-reach groups
When there is no sampling frame, for example for gang members or people who use illegal drugs, researchers use **snowball sampling**: one participant introduces the next.
!study Venkatesh (2008) | Gang Leader for a Day | Spent several years with a gang in a Chicago housing project, meeting members through one leader who introduced him to others. | Shows how snowball access works for hidden groups, but his sample depended on one gatekeeper, so it may not represent other gangs.
!think Why might a snowball sample of teenagers who skip school be made up mostly of friends with similar views?
>>>
W: A big sample is not automatically representative. A sample of 5,000 people chosen in one shopping centre can still be biased.
W: Quota sampling is not random: the researcher chooses who fills each quota.
W: Stratified sampling is random within each group. Do not confuse it with quota sampling.
M: Definition of a representative sample :: has the **same characteristics** as the **research population**, so findings can be **generalised**
M: Why snowball sampling is used :: there is **no sampling frame** for a **hidden or hard-to-reach** group
M: Stratified sampling :: divide the frame into **strata**, then **randomly** sample each in the **same proportions** as the population
M: Limitation of opportunity sampling :: people who happen to be available are unlikely to be **representative**
C: [1] What is a sampling frame? | the people who agree to take part | *a list of everyone in the research population | the questions in a survey | the place where research is done | A sampling frame is the list a sample is drawn from, such as a register.
C: [1] A researcher picks every 10th name from a school register. Which method is this? | snowball | quota | *systematic | opportunity | Choosing every nth name from a list is systematic sampling.
C: [1] Which method is best for studying people who sell drugs? | *snowball | stratified random | systematic | simple random | There is no list of drug sellers, so each participant introduces the next.
C: [1] Which method chooses people at random from each group in proportion to the population? | quota | *stratified random | opportunity | snowball | Stratified random samples each stratum at random, in the right proportions.
C: [1] Why might a quota sample be unrepresentative? | it is always too small | *the researcher chooses who fills each quota | it uses a sampling frame | it is chosen by computer | The researcher's own choices can bias who is selected.
Q: [2] Explain what is meant by a representative sample.
+ it has the same characteristics as the research population :: same|similar|reflect|mirror|proportion|characteristics
+ so findings can be generalised to the wider population :: generalis|apply to the|whole population|wider population
A: A representative sample has the same characteristics, such as age and gender, as the research population, so the findings can be generalised to the whole population.
Q: [4] Describe two problems a researcher might face in getting a representative sample of street children.
+ there is no sampling frame or list of street children :: no sampling frame|no list|no register|not listed|no record
+ so snowball or opportunity sampling must be used, which is not random :: snowball|opportunity|not random|non random|introduc
+ street children may distrust adults or researchers and refuse :: distrust|trust|suspicio|refuse|afraid|fear|scared
+ so those who agree may be different from those who refuse :: different|unrepresentative|not representative|bias|only some
A: First, there is no sampling frame, as no register lists street children, so the researcher has to use a snowball or opportunity sample that is not random. Second, many street children distrust adults and refuse to take part, so those who agree may be different from those who refuse, which biases the sample.
E: [10] To what extent is it possible for sociologists to obtain a representative sample?
+ Define a representative sample and why positivists value generalisation
+ For: random and stratified sampling from a good sampling frame can produce a representative sample
+ Against: sampling frames are often incomplete or out of date
+ Against: non-response means those who take part may differ from those who refuse
+ Against: hidden groups have no sampling frame, so snowball samples are used
+ Interpretivists may not see representativeness as the main goal: validity matters more
+ Conclusion: possible for some groups and topics, much harder for others
A: A representative sample shares the key characteristics of the research population in the same proportions, which lets positivist researchers generalise their findings. With a complete sampling frame and stratified random sampling this is achievable, but in practice incomplete frames, non-response and hidden populations often get in the way, so how possible it is depends on the group being studied.
```

## Mock papers

The IGCSE mock papers are text files in `src/mocks/`, one per paper, shown and marked by `js/mock.js` (the format is at the top of that file). `sociology-check.mjs` checks them too: the marks add up to the 0495 format, every model answer earns full marks, copying the question earns none, and every lecture link exists. To add a paper, write its file and list it in `PAPERS`.

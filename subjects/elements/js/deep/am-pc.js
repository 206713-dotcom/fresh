/* Elements — Think first, Formulas taken apart and Solved in full: Additional Mathematics 0606 · Permutations and combinations. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'am-perm': {
      tw: { q: R`In how many different orders can 4 different books stand on a shelf?`,
        h: R`How many choices are there for the first place? Then the second?`,
        a: R`24`,
        y: R`4 choices for the first place, then 3, then 2, then 1: $4 \times 3 \times 2 \times 1 = 4! = 24$.` },
      tl: { q: R`From 5 people, how many ways are there to choose a captain and a vice-captain? And to choose two people to go to a meeting?`,
        h: R`In which case does the order matter?`,
        a: R`20 \text{ and } 10`,
        y: R`Captain and vice-captain are different jobs: $5 \times 4 = 20$. For a pair the order does not matter, so each pair was counted twice: $20 \div 2 = 10$.` },
      f: [
        { n: 'Arrangements: order matters', f: R`{}^{\pa{n}}P_{\pb{r}} = \dfrac{\pa{n}!}{(\pa{n} - \pb{r})!}`,
          p: [[R`n`, R`how many different objects there are`], [R`r`, R`how many of them you arrange`]],
          d: R`There are $n$ choices for the first place, $n - 1$ for the second, and so on down to $n - r + 1$ for the $r$th: $n(n - 1)\cdots(n - r + 1) = \frac{n!}{(n - r)!}$.`,
          u: R`When order matters: arranging, ranking, or giving out different jobs.` },
        { n: 'Selections: order does not matter', f: R`{}^{\pa{n}}C_{\pb{r}} = \dfrac{\pa{n}!}{\pb{r}!\,(\pa{n} - \pb{r})!}`,
          p: [[R`n`, R`how many objects there are to choose from`], [R`r`, R`how many you choose`]],
          d: R`Each selection of $r$ objects can be arranged in $r!$ orders, so there are $r!$ times fewer selections than arrangements: $^nC_r = \frac{{}^nP_r}{r!}$.`,
          u: R`When order does not matter: committees, teams, hands of cards.` }
      ],
      s: { q: R`The six letters of the word ORANGE are arranged in a line. How many arrangements are there (a) with no restriction, (b) with the three vowels together, (c) that begin and end with a consonant?`,
        st: [[R`6! = 720`, R`Six different letters in six places.`],
          [R`[OAE],\ R,\ N,\ G: \quad 4! = 24`, R`(b) Glue the vowels O, A and E into one block, leaving 4 things to arrange.`],
          [R`3! = 6 \text{ orders inside the block}`, R`The vowels can be in any order inside it.`],
          [R`24 \times 6 = 144`, R`Every order of the block goes with every arrangement of the four units.`],
          [R`3 \times 2 = 6 \text{ ways to fill the two ends}`, R`(c) 3 consonants for the first place, then 2 for the last.`],
          [R`6 \times 4! = 144`, R`The 4 letters left fill the middle in $4!$ ways.`]],
        a: R`\text{(a) } 720 \quad \text{(b) } 144 \quad \text{(c) } 144` }
    }
  });
})();

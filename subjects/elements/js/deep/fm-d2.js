/* Elements — Think first, Formulas taken apart and Solved in full: Further Mathematics · Decision Mathematics 2. Format in js/el-deep.js. */
(function () {
  const R = String.raw;
  EL.deep.add({
    'd2-transport': {
      tw: { q: R`Three factories can supply 100 units in total, and four shops want 90. What could you add to the table so that supply and demand balance?`,
        h: R`Where would the 10 spare units "go"?`,
        a: R`\text{a dummy shop with demand } 10`,
        y: R`Add a dummy column with demand 10 and zero costs. Units sent to it are simply not sent anywhere, and the methods need supply to equal demand.` },
      tl: { q: R`A transportation table has 3 rows and 4 columns. How many cells does a non-degenerate solution use?`,
        h: R`$m + n - 1$.`,
        a: R`6`,
        y: R`$3 + 4 - 1 = 6$. With fewer, the shadow costs cannot all be found, so put a zero in an empty cell to make up the number.` },
      f: [
        { n: 'Shadow costs', f: R`\pa{R_i} + \pb{K_j} = \pc{C_{ij}} \ \text{ in every used cell}`,
          p: [[R`R_i`, R`the shadow cost of row $i$; start with $R_1 = 0$`], [R`K_j`, R`the shadow cost of column $j$`], [R`C_{ij}`, R`the cost of sending one unit from $i$ to $j$`]],
          d: R`The used cells fix the shadow costs, one equation each; with $m + n - 1$ used cells there is exactly enough to find all $m + n$ values once one is chosen.`,
          u: R`Before working out improvement indices.` },
        { n: 'Improvement index', f: R`\pa{I_{ij}} = \pb{C_{ij}} - \pc{R_i} - \pc{K_j}`,
          p: [[R`I_{ij}`, R`the change in total cost for each unit moved into the empty cell $(i, j)$`], [R`C_{ij}`, R`the cost of that cell`], [R`R_i, \ K_j`, R`the shadow costs of its row and column`]],
          d: R`Moving a unit into the empty cell means shifting units round a cycle of used cells; the shadow costs add up exactly what that cycle saves.`,
          u: R`Testing for optimality: if every index is at least 0, the solution is optimal; otherwise bring in the most negative cell by the stepping-stone method.` }
      ],
      s: { q: R`Depots $A$ and $B$ supply 30 and 40 units. Shops $X$, $Y$ and $Z$ need 20, 25 and 25. The costs per unit are $A$: 4, 6, 8 and $B$: 5, 3, 7 to $X$, $Y$, $Z$. Use the north-west corner method, then improve the solution until it is optimal.`,
        st: [[R`AX\ 20, \ AY\ 10, \ BY\ 15, \ BZ\ 25: \quad \text{cost } 360`, R`North-west corner: fill from the top left, moving right or down as each supply or demand runs out. $2 + 3 - 1 = 4$ cells.`],
          [R`R_A = 0, \ K_X = 4, \ K_Y = 6, \ R_B = -3, \ K_Z = 10`, R`$R_i + K_j = C_{ij}$ in the used cells $AX$, $AY$, $BY$ and $BZ$.`],
          [R`I_{AZ} = 8 - 0 - 10 = -2, \qquad I_{BX} = 5 + 3 - 4 = 4`, R`Improvement indices for the empty cells; $AZ$ is negative, so cost can fall.`],
          [R`AZ\ (+), \ BZ\ (-), \ BY\ (+), \ AY\ (-); \quad \theta = \min(25, 10) = 10`, R`The stepping-stone cycle; move as much as the smallest "minus" cell allows. $AY$ empties.`],
          [R`AX\ 20, \ AZ\ 10, \ BY\ 25, \ BZ\ 15: \quad \text{cost } 360 - 2 \times 10 = 340`, R`Each of the 10 units saves 2.`],
          [R`R_A = 0, \ K_X = 4, \ K_Z = 8, \ R_B = -1, \ K_Y = 4; \quad I_{AY} = 2, \ I_{BX} = 2`, R`New shadow costs; both indices are positive, so the solution is optimal.`]],
        a: R`AX\ 20, \ AZ\ 10, \ BY\ 25, \ BZ\ 15; \quad \text{cost } 340` }
    },

    'd2-alloc': {
      tw: { q: R`Three workers do three jobs, one each, and a table gives the cost of each worker doing each job. If you subtract 5 from every cost in one worker's row, does the best allocation change?`,
        h: R`Every allocation uses exactly one cell from that row.`,
        a: R`\text{No}`,
        y: R`Every allocation's total drops by exactly 5, so the best one stays the best. That is why the Hungarian algorithm can reduce rows and columns freely.` },
      tl: { q: R`The Hungarian algorithm finds the least total. How can you use it to find the greatest total profit?`,
        h: R`Turn large profits into small numbers.`,
        a: R`\text{subtract every entry from the largest entry}`,
        y: R`Subtracting each profit from the largest turns the largest profit into the smallest "cost", so minimising the new table maximises the profit.` },
      f: [
        { n: 'Reducing the table', f: R`\pa{c_{ij}} - \pb{r_i} - \pc{k_j}`,
          p: [[R`c_{ij}`, R`the original cost`], [R`r_i`, R`the least entry in row $i$`], [R`k_j`, R`the least entry in column $j$ after the rows are reduced`]],
          d: R`Subtracting a constant from a whole row or column changes every allocation's total by the same amount, so the optimal allocation is unchanged; the reductions create zeros.`,
          u: R`The first step of the Hungarian algorithm.` },
        { n: 'Adjusting the table', f: R`\text{uncovered } - \pa{m}, \qquad \text{covered twice } + \pa{m}`,
          p: [[R`m`, R`the least uncovered entry`]],
          d: R`It is the same as subtracting $m$ from the uncovered rows and adding $m$ to the covered columns, so again no allocation is favoured; it makes a new zero.`,
          u: R`When the zeros can be covered by fewer than $n$ lines.` }
      ],
      s: { q: R`Workers $A$, $B$, $C$ are to do tasks 1, 2, 3, one each. The costs are $\begin{pmatrix} 9 & 2 & 7 \\ 5 & 5 & 3 \\ 10 & 3 & 4 \end{pmatrix}$, with rows $A$, $B$, $C$ and columns tasks 1, 2, 3. Use the Hungarian algorithm to find the allocation with the least total cost.`,
        st: [[R`\begin{pmatrix} 7 & 0 & 5 \\ 2 & 2 & 0 \\ 7 & 0 & 1 \end{pmatrix}`, R`Subtract each row's least entry: 2, 3 and 3.`],
          [R`\begin{pmatrix} 5 & 0 & 5 \\ 0 & 2 & 0 \\ 5 & 0 & 1 \end{pmatrix}`, R`Subtract each column's least entry: 2 from column 1; columns 2 and 3 already have zeros.`],
          [R`\text{2 lines (column 2, row } B\text{)} \lt 3`, R`The zeros can all be covered by two lines, so an allocation is not yet possible.`],
          [R`\begin{pmatrix} 4 & 0 & 4 \\ 0 & 3 & 0 \\ 4 & 0 & 0 \end{pmatrix}`, R`The least uncovered entry is 1: subtract it from the uncovered entries and add it where the lines cross.`],
          [R`A \to 2, \quad C \to 3, \quad B \to 1`, R`Now 3 lines are needed. $A$ has only one zero, so $A$ does task 2; then $C$ takes task 3 and $B$ task 1.`],
          [R`2 + 4 + 5 = 11`, R`Read the costs from the original table, not the reduced one.`]],
        a: R`A\text{–}2, \ B\text{–}1, \ C\text{–}3; \quad \text{cost } 11` }
    },

    'd2-flows1': {
      tw: { q: R`Water flows from a reservoir to a town through a network of pipes. You draw a line across the network separating the reservoir from the town. Can the flow be more than the total capacity of the pipes your line crosses?`,
        h: R`Every drop must cross your line somewhere.`,
        a: R`\text{No}`,
        y: R`All the flow passes through the pipes that cross the cut, so it cannot exceed their capacity. The smallest such cut is the bottleneck: maximum flow equals minimum cut.` },
      tl: { q: R`A cut is crossed by two arcs from the source side to the sink side, with capacities 7 and 5, and by one arc from the sink side back to the source side, with capacity 4. What is the capacity of the cut?`,
        h: R`Only arcs going from the source side to the sink side count.`,
        a: R`12`,
        y: R`$7 + 5 = 12$; the arc crossing back counts zero, because flow along it would only return to the source side.` },
      f: [
        { n: 'Capacity of a cut', f: R`\text{capacity} = \sum_{\pa{\text{forward}}} \pb{c}`,
          p: [[R`\text{forward}`, R`the arcs crossing from the source side to the sink side`], [R`c`, R`the capacity of each of those arcs`]],
          d: R`Every unit of flow must cross from the source side to the sink side along a forward arc; arcs crossing back add nothing.`,
          u: R`Upper bounds on the flow.` },
        { n: 'Maximum flow–minimum cut theorem', f: R`\pa{\text{maximum flow}} = \pb{\text{minimum cut}}`,
          p: [[R`\text{maximum flow}`, R`the largest flow the network can carry`], [R`\text{minimum cut}`, R`the smallest capacity of any cut`]],
          d: R`Every flow is at most every cut, and when no flow-augmenting route remains, the saturated arcs form a cut equal to the flow.`,
          u: R`Proving that a flow is maximal: find a cut with the same value.` }
      ],
      s: { q: R`A network has source $S$, sink $T$ and arcs $SA = 10$, $SB = 8$, $AB = 4$, $AT = 6$, $BT = 9$ (capacities). (a) Find the capacities of the cuts $\{S\}\,|\,\{A, B, T\}$ and $\{S, A, B\}\,|\,\{T\}$. (b) Find a flow of 15. (c) Explain why 15 is the maximum flow.`,
        st: [[R`\{S\}\,|\,\{A, B, T\}: \quad 10 + 8 = 18`, R`(a) The arcs leaving $S$ cross this cut.`],
          [R`\{S, A, B\}\,|\,\{T\}: \quad 6 + 9 = 15`, R`The arcs into $T$ cross this cut.`],
          [R`SA\ 10, \ AT\ 6, \ AB\ 4, \ SB\ 5, \ BT\ 9`, R`(b) Send all of $SA$ on: 6 to $T$ and 4 to $B$; then $B$ can take 5 more from $S$.`],
          [R`A\!: 10 = 6 + 4, \qquad B\!: 4 + 5 = 9`, R`Flow is conserved at $A$ and $B$, and no arc is over capacity. The flow is $10 + 5 = 15$.`],
          [R`\text{flow} = 15 = \text{cut } \{S, A, B\}\,|\,\{T\}`, R`(c) No flow can exceed any cut, so a flow equal to a cut is a maximum flow.`]],
        a: R`18 \text{ and } 15; \quad \text{maximum flow } 15` }
    },

    'd2-flows2': {
      tw: { q: R`Two factories supply goods through one network. The flow algorithms use one source and one sink. How could you handle two sources?`,
        h: R`Invent a new vertex.`,
        a: R`\text{add a supersource joined to both}`,
        y: R`Add a supersource $S$ with an arc to each factory, of capacity at least what that factory can send. The problem then has one source again.` },
      tl: { q: R`A junction can handle at most 12 units, whatever the roads into it carry. How can you show that limit in a network?`,
        h: R`Only arcs have capacities.`,
        a: R`\text{split it into two vertices joined by an arc of capacity } 12`,
        y: R`Replace the junction $V$ by $V_1$ and $V_2$, with every arc in going to $V_1$, every arc out leaving $V_2$, and an arc $V_1V_2$ of capacity 12.` },
      f: [
        { n: 'Capacity of a cut with lower capacities', f: R`\text{capacity} = \sum_{\pa{\text{forward}}} \pb{u} - \sum_{\pc{\text{backward}}} \pd{l}`,
          p: [[R`\text{forward}`, R`arcs from the source side to the sink side`], [R`u`, R`their upper capacities`], [R`\text{backward}`, R`arcs from the sink side to the source side`], [R`l`, R`their lower capacities: they must carry at least this much back`]],
          d: R`The most that can cross forwards is $\sum u$, and each backward arc must return at least $l$ to the source side.`,
          u: R`Cuts in networks where arcs have lower as well as upper capacities.` },
        { n: 'Vertex capacity', f: R`V \;\to\; V_1 \xrightarrow{\ \pa{c}\ } V_2`,
          p: [[R`c`, R`the most the vertex can handle`]],
          d: R`All flow through $V$ must use the new arc, so its capacity limits the vertex.`,
          u: R`Junctions, stations or machines with a limited throughput.` }
      ],
      s: { q: R`Sources $S_1$ and $S_2$ send flow to sink $T$ along arcs $S_1A = 8$, $S_2A = 5$, $S_2B = 7$, $AT = 13$, $BT = 9$ (capacities). Vertex $A$ can handle at most 11 units. Find the maximum flow, proving it is maximal.`,
        st: [[R`S \to S_1\ (8), \quad S \to S_2\ (12)`, R`Add a supersource; each new arc's capacity is the total that source can send out: 8 and $5 + 7$.`],
          [R`A \;\to\; A_1 \xrightarrow{\ 11\ } A_2`, R`Split $A$: arcs from $S_1$ and $S_2$ go into $A_1$, and $AT$ leaves from $A_2$.`],
          [R`S_1A\ 8, \ S_2A\ 3, \ A_1A_2\ 11, \ AT\ 11`, R`Fill $A$ to its limit of 11.`],
          [R`S_2B\ 7, \ BT\ 7`, R`$S_2$ sends 3 to $A$ and 7 to $B$, which is within its 12. Flow $= 11 + 7 = 18$.`],
          [R`\text{cut through } A_1A_2 \text{ and } S_2B\!: \ 11 + 7 = 18`, R`With $S$, $S_1$, $S_2$, $A_1$ on the source side, only these two arcs cross forwards.`],
          [R`\text{flow} = \text{cut} = 18`, R`So 18 is the maximum flow.`]],
        a: R`18` }
    },

    'd2-dp': {
      tw: { q: R`The shortest route from $A$ to $Z$ passes through $M$. Must the part of it from $M$ to $Z$ be the shortest route from $M$ to $Z$?`,
        h: R`What if a shorter route from $M$ to $Z$ existed?`,
        a: R`\text{Yes}`,
        y: R`Otherwise you could swap in the shorter $M$-to-$Z$ route and beat the "shortest" route. That is Bellman's principle of optimality, and it lets you solve the problem backwards, stage by stage.` },
      tl: { q: R`In a minimax problem, a route uses arcs of 5, 9 and 3. What is the value of the route?`,
        h: R`Minimax looks at the worst single arc, not the total.`,
        a: R`9`,
        y: R`The value of a route is its largest arc, 9; a minimax route makes that largest arc as small as possible, as when a lorry wants to avoid the steepest hill.` },
      f: [
        { n: "Bellman's principle in a table", f: R`\pa{V(s)} = \min_{\text{arcs}}\left(\pb{w} + \pc{V(\text{next})}\right)`,
          p: [[R`V(s)`, R`the best value from state $s$ to the end`], [R`w`, R`the value of the arc used`], [R`V(\text{next})`, R`the best value from the state that arc leads to`]],
          d: R`Any part of an optimal route is optimal, so the best from $s$ is the best first arc plus the best from where it leads.`,
          u: R`Shortest routes; use max for longest routes, and record the arc that gives each value.` },
        { n: 'Minimax', f: R`\pa{V(s)} = \min_{\text{arcs}} \max\left(\pb{w}, \ \pc{V(\text{next})}\right)`,
          p: [[R`V(s)`, R`the best value from state $s$`], [R`w`, R`the arc's value`], [R`V(\text{next})`, R`the best value from where it leads`]],
          d: R`A route is only as good as its worst arc, so combine with max instead of adding.`,
          u: R`Minimax and, with min and max swapped, maximin problems.` }
      ],
      s: { q: R`A staged network has arcs $SA = 3$, $SB = 5$, $AC = 6$, $AD = 4$, $BC = 2$, $BD = 7$, $CT = 5$, $DT = 3$. Use dynamic programming to find (a) the shortest route from $S$ to $T$, (b) the minimax route from $S$ to $T$.`,
        st: [[R`V(C) = 5, \qquad V(D) = 3`, R`(a) Start at the end: one arc from each of $C$ and $D$ to $T$.`],
          [R`V(A) = \min(6 + 5, \ 4 + 3) = 7 \ (D), \qquad V(B) = \min(2 + 5, \ 7 + 3) = 7 \ (C)`, R`Work back one stage, recording the best choice.`],
          [R`V(S) = \min(3 + 7, \ 5 + 7) = 10 \ (A)`, R`So the shortest route is $S$–$A$–$D$–$T$, length 10.`],
          [R`V(A) = \min\left(\max(6, 5), \ \max(4, 3)\right) = 4, \qquad V(B) = \min\left(\max(2, 5), \ \max(7, 3)\right) = 5`, R`(b) Now combine with max instead of adding.`],
          [R`V(S) = \min\left(\max(3, 4), \ \max(5, 5)\right) = 4 \ (A)`, R`So the minimax route is $S$–$A$–$D$–$T$, whose largest arc is 4.`]],
        a: R`SADT, \ 10; \quad SADT, \ \text{largest arc } 4` }
    },

    'd2-games': {
      tw: { q: R`In a game, you choose a row and your opponent chooses a column, and the entry is what you win. If you want to play safe, how should you pick your row?`,
        h: R`Assume the worst will happen.`,
        a: R`\text{the row whose smallest entry is largest}`,
        y: R`Playing safe, you look at the worst outcome of each row and pick the best of those: the maximin. Your opponent does the same with the column maxima: the minimax.` },
      tl: { q: R`The row maximin equals the column minimax. What does that tell you?`,
        h: R`Would either player gain by changing on their own?`,
        a: R`\text{a stable solution (saddle point)}`,
        y: R`Neither player can do better by changing alone, so both play safe for ever. When the two differ, the best strategies are mixed.` },
      f: [
        { n: 'Play-safe strategies', f: R`\pa{\max_{\text{rows}} \left(\text{row minimum}\right)} \quad \text{and} \quad \pb{\min_{\text{columns}} \left(\text{column maximum}\right)}`,
          p: [[R`\max_{\text{rows}}\left(\text{row minimum}\right)`, R`the row player's maximin`], [R`\min_{\text{columns}}\left(\text{column maximum}\right)`, R`the column player's minimax`]],
          d: R`Each player guards against the worst the other can do.`,
          u: R`Checking for a stable solution: it exists when the two values are equal.` },
        { n: 'Expected gain with a mixed strategy', f: R`E = \pa{p}\,\pb{a_1} + (1 - \pa{p})\,\pb{a_2}`,
          p: [[R`p`, R`the probability of playing the first row`], [R`a_1, \ a_2`, R`the entries in the column the opponent plays`]],
          d: R`Each column gives a straight line in $p$; the row player wants the highest point of the lowest line.`,
          u: R`Optimal mixed strategies for $2 \times n$ games, found where the lines cross.` }
      ],
      s: { q: R`In a zero-sum game, the pay-offs to player $A$ are $\begin{pmatrix} 3 & -1 & 4 \\ -2 & 4 & 3 \end{pmatrix}$, with rows $A_1$, $A_2$ and columns $B_1$, $B_2$, $B_3$. (a) Show that there is no stable solution. (b) Find $A$'s optimal mixed strategy and the value of the game.`,
        st: [[R`\text{row minima } -1, \ -2 \Rightarrow \text{maximin } -1; \quad \text{column maxima } 3, \ 4, \ 4 \Rightarrow \text{minimax } 3`, R`(a) Play-safe values for both players.`],
          [R`-1 \ne 3`, R`They differ, so there is no stable solution.`],
          [R`B_1 \text{ dominates } B_3: \ 3 \le 4, \ -2 \le 3`, R`(b) $B$ wants $A$ to win as little as possible, and $B_1$ always gives $A$ less than $B_3$, so remove $B_3$.`],
          [R`\text{against } B_1\!: 3p - 2(1 - p) = 5p - 2; \qquad \text{against } B_2\!: -p + 4(1 - p) = 4 - 5p`, R`$A$ plays $A_1$ with probability $p$.`],
          [R`5p - 2 = 4 - 5p \;\Rightarrow\; p = 0.6`, R`The best $p$ is where the two lines cross.`],
          [R`\text{value} = 5(0.6) - 2 = 1`, R`$A$ expects to win 1 per game, whatever $B$ does.`]],
        a: R`A_1 \text{ with } 0.6, \ A_2 \text{ with } 0.4; \quad \text{value } 1` }
    },

    'd2-recur': {
      tw: { q: R`A loan grows by 5% each month, and you repay 100 at the end of each month. Write a rule giving next month's balance $u_{n+1}$ from this month's $u_n$.`,
        h: R`First add the interest, then take off the repayment.`,
        a: R`u_{n+1} = 1.05u_n - 100`,
        y: R`Interest multiplies the balance by 1.05, then 100 is taken off. A rule linking each term to the one before is a recurrence relation.` },
      tl: { q: R`If $u_{n+1} = 3u_n$ and $u_0 = 2$, what is $u_n$?`,
        h: R`Write out $u_1$, $u_2$, $u_3$.`,
        a: R`u_n = 2 \times 3^n`,
        y: R`Each term is three times the last: $2, 6, 18, 54, \ldots$, so $u_n = 2 \times 3^n$. Second-order relations work the same way, with powers of the roots of the auxiliary equation.` },
      f: [
        { n: 'First-order linear recurrence', f: R`u_{n+1} = \pb{a}u_n + \pc{b} \;\Rightarrow\; u_n = \pa{A}\,\pb{a}^n + \dfrac{\pc{b}}{1 - \pb{a}}`,
          p: [[R`A`, R`a constant, fixed by the first term`], [R`a`, R`the multiplier, with $a \ne 1$`], [R`b`, R`the constant added each time`]],
          d: R`The constant $\frac{b}{1 - a}$ is the value that stays fixed, $c = ac + b$; the difference from it is multiplied by $a$ each step.`,
          u: R`Loans, savings and populations with a constant change each period.` },
        { n: 'Second-order linear recurrence', f: R`u_n = \pa{A}\,\pb{\alpha}^n + \pa{B}\,\pc{\beta}^n`,
          p: [[R`A, \ B`, R`constants, fixed by the first two terms`], [R`\alpha`, R`one root of the auxiliary equation`], [R`\beta`, R`the other root`]],
          d: R`Trying $u_n = r^n$ in $u_{n+2} = pu_{n+1} + qu_n$ gives the auxiliary equation $r^2 = pr + q$. With a repeated root $\alpha$, use $(A + Bn)\alpha^n$.`,
          u: R`Relations where each term depends on the two before. Add a particular solution of the same form as any extra term.` }
      ],
      s: { q: R`Solve the recurrence relation $u_{n+2} - 5u_{n+1} + 6u_n = 4$, given that $u_0 = 1$ and $u_1 = 4$.`,
        st: [[R`r^2 - 5r + 6 = 0 \;\Rightarrow\; (r - 2)(r - 3) = 0`, R`The auxiliary equation; its roots are 2 and 3.`],
          [R`A \cdot 2^n + B \cdot 3^n`, R`The complementary function.`],
          [R`u_n = c: \quad c - 5c + 6c = 4 \;\Rightarrow\; c = 2`, R`The extra term is a constant, so try a constant particular solution.`],
          [R`u_n = A \cdot 2^n + B \cdot 3^n + 2`, R`The general solution.`],
          [R`A + B + 2 = 1, \quad 2A + 3B + 2 = 4 \;\Rightarrow\; A = -5, \ B = 4`, R`Use $u_0 = 1$ and $u_1 = 4$.`],
          [R`u_n = 4 \cdot 3^n - 5 \cdot 2^n + 2`, R`Check: the relation gives $u_2 = 5(4) - 6(1) + 4 = 18$, and the formula gives $36 - 20 + 2 = 18$.`]],
        a: R`u_n = 4 \cdot 3^n - 5 \cdot 2^n + 2` }
    },

    'd2-decision': {
      tw: { q: R`It costs 5 to play a game in which you win 20 with probability 0.2, and otherwise nothing. On average, is playing worth it?`,
        h: R`Find the average winnings per game.`,
        a: R`\text{No: an average of } -1 \text{ per game}`,
        y: R`The expected winnings are $0.2 \times 20 = 4$, so after paying 5 you lose 1 per game on average. That is the expected monetary value, EMV.` },
      tl: { q: R`Why are decision trees worked from right to left?`,
        h: R`What does a decision depend on?`,
        a: R`\text{Each decision needs the values of what follows it}`,
        y: R`You can only choose well at a decision node once you know what each branch is worth, so start at the payoffs and work back: expected values at chance nodes, best options at decision nodes.` },
      f: [
        { n: 'Expected monetary value', f: R`\text{EMV} = \sum \pa{p} \times \pb{\text{payoff}}`,
          p: [[R`p`, R`the probability of each outcome at a chance node`], [R`\text{payoff}`, R`the value of that outcome`]],
          d: R`The long-run average value if the same situation were repeated many times.`,
          u: R`Chance nodes in decision trees. At a decision node, take the best branch and record which it is.` },
        { n: 'Utility', f: R`\text{expected utility} = \sum \pa{p} \times \pb{u(\text{payoff})}`,
          p: [[R`p`, R`the probability of each outcome`], [R`u(\text{payoff})`, R`how much the decision-maker values that payoff`]],
          d: R`A cautious person values avoiding a large loss more than the EMV suggests; a utility function builds that attitude to risk into the calculation.`,
          u: R`Decisions where the size of a possible loss matters as well as the average.` }
      ],
      s: { q: R`A company can launch a product now (success with probability 0.6, profit 50; failure, loss 30), sell the idea for 15, or test the market first at a cost of 4. The test is positive with probability 0.6; after a positive test the chance of success is 0.8, and after a negative test it is 0.3. After the test, the company can still launch or sell. All values are in thousands of pounds. Find the best strategy and its EMV.`,
        st: [[R`\text{launch now: } 0.6(50) + 0.4(-30) = 18`, R`The EMV of the chance node.`],
          [R`\text{positive test: launch } = 0.8(50) + 0.2(-30) = 34 \gt 15`, R`After a positive test, launching beats selling.`],
          [R`\text{negative test: launch } = 0.3(50) + 0.7(-30) = -6 \lt 15`, R`After a negative test, selling is better.`],
          [R`\text{test: } 0.6(34) + 0.4(15) - 4 = 22.4`, R`The chance node for the test result, minus the cost of the test.`],
          [R`22.4 \gt 18 \gt 15`, R`Test first; launch if the test is positive, sell if it is negative.`]],
        a: R`\text{test, then launch or sell}; \quad \text{EMV } 22.4 \text{ thousand pounds}` }
    }
  });
})();

// Original calibration anchors. Entries contain independently assigned rubric placements
// and marks. They are not transcriptions of Cambridge scripts or examiner comments.
export const examples = {
  'p1-describe': {
    prompt: 'Describe the military restrictions imposed on Germany at Versailles.',
    bands: [
      [0, 'Germany signed an armistice in 1918.'],
      [1, 'Germany could only have 100,000 soldiers in the army.'],
      [2, 'The army was limited to 100,000 and Germany had to abolish conscription.'],
      [3, 'The treaty limited the army to 100,000. Germany could not use conscription or maintain a military air force.'],
      [4, 'The army was capped at 100,000 men. Conscription was abolished. Germany could not have an air force, and it was forbidden to keep submarines.']
    ]
  },
  'p1-explain': {
    prompt: 'Why did the Berlin Blockade fail?',
    bands: [
      [0, 'The wall fell during the French Revolution.'],
      [1, 'Berlin was divided between the Allies after the war.'],
      [2, 'The Western Allies used an airlift.'],
      [3, 'The Allies organised an airlift. Stalin did not attack the planes. West Berliners kept cooperating with the Western powers.'],
      [4, 'The airlift kept the city supplied. The shortage Stalin wanted to create therefore did not force the Western powers to leave.'],
      [5, 'Planes brought fuel and food through the agreed air corridors into West Berlin, replacing the supply routes Stalin had closed. This allowed the Western Allies to remain without opening a ground route by force.'],
      [6, 'The airlift used the agreed corridors to bring essentials such as coal and food into West Berlin. Closing roads and railways therefore failed to force the Western Allies out. Also, shooting down aircraft in the agreed corridors could turn a blockade into a direct war with the USA, so Stalin was unwilling to stop the flights by force.']
    ]
  },
  'p1-evaluate': {
    prompt: 'Was the invasion of the Ruhr the main cause of German hyperinflation in 1923?',
    bands: [
      [0, 'There were twenty shillings in a pound.'],
      [1, 'German money lost much of its value in 1923.'],
      [2, 'French and Belgian forces occupied the Ruhr.'],
      [3, 'The Ruhr occupation led to passive resistance, and Germany had debts left over from the war.'],
      [4, 'The occupation led to a strike. Officials kept paying workers while plants stopped producing, so they printed money to cover spending and prices rose faster.'],
      [5, 'Passive resistance cut tax receipts because mines and factories stopped working. Separately the state paid striking workers with newly issued money, increasing the amount spent on fewer goods. Both revenue losses and new spending made financing the occupation harder.'],
      [6, 'Occupation lowered industrial production through passive resistance, so normal tax receipts fell. The state issued money to pay striking workers, increasing spending without a matching supply of goods. The occupation also undermined confidence in the mark: people rushed to exchange it for foreign currency or goods, making its exchange value fall further.'],
      [7, 'When France and Belgium occupied the Ruhr, Berlin paid striking workers by printing money. More money was available while production fell, pushing prices up. However, the mark already faced trouble because war borrowing left the government with debts which had to be serviced without adequate tax income.'],
      [8, 'Occupation reduced output after the government called for strikes. Paying strike wages with newly printed money further raised spending relative to goods. Yet Germany had also financed much of the war by borrowing, so ongoing debt costs already put pressure on a budget that could not meet them through taxes.'],
      [9, 'Passive resistance shut factories and reduced tax receipts. Berlin printed money to sustain wage support for workers, which made inflation accelerate. War borrowing already imposed high debt costs, while lost confidence made households rush to swap marks for goods and foreign currency, feeding an inflationary cycle. There were both earlier pressures and consequences of the occupation.'],
      [10, 'Passive resistance in the occupied Ruhr caused factories to stop and made revenue fall, while the government paid strikers with newly issued money. This made inflation accelerate. War debts and an existing reliance on money creation had already put the mark under strain, so occupation did not start the problem. I give the occupation more weight for the timing of the extreme rise in 1923, because it added a sudden loss of income and a new cost to the existing deficit.']
    ]
  },
  'p2-compare': {
    prompt: 'How far do the French February promise of work and November constitution agree on public responsibility for work?',
    bands: [
      [0, 'The Soviets blockaded Berlin.'],
      [1, 'I think the two sources disagree.'],
      [2, 'The constitution came later than the declaration.'],
      [3, 'The declaration says the government should provide work. The constitution also mentions work for the needy.'],
      [4, 'Both expect the state to help people get work. The constitution discusses this in relation to people who are in need.'],
      [5, 'Both make finding work a public duty, but the declaration makes a general guarantee while the constitution limits work to what its budget or resources allow.'],
      [6, 'They share the idea of state responsibility for unemployment. The declaration promises work broadly, whereas the constitution gives it to people who need help and only if resources allow. The difference is about how far the promise extends.'],
      [7, 'Both sources reject leaving all unemployment to the individual. The February government commits itself to a broad guarantee, including association for workers. November retains a public duty but places it alongside family responsibility, property and a limit based on public resources. The basic principle survived, but in November it was a conditional form of assistance rather than the broad guarantee offered in February.']
    ]
  },
  'p2-purpose': {
    prompt: 'Why did East Germany announce that it would restrict crossings into West Berlin in August 1961?',
    bands: [
      [0, 'Berlin had an airport after reunification.'],
      [1, 'The announcement was about travel.'],
      [2, 'East Germans were leaving through Berlin.'],
      [3, 'The statement presents the restrictions as protection from hostile activity.'],
      [4, 'By 1961 departures through Berlin had become a serious problem, which explains the timing of the restriction.'],
      [5, 'The government wanted people to think the restrictions defended East Germany. The announcement calls the border a security issue.'],
      [6, 'Officials wanted the public to accept the crossing restrictions, so the decision presented them as protection from interference by the West.'],
      [7, 'The government called the restrictions a defence against the West to win acceptance at home. It was closing the route people had used to leave East Germany, so a security explanation made the decision look more defensible.'],
      [8, 'The East German leadership wanted its citizens to accept a sharp restriction of movement. By blaming hostile activity from the West, it turned a politically embarrassing problem—the continuing departure of workers through Berlin in 1961—into a claim about protecting the state. Announcing controlled crossings also signalled to the public and to Western governments that the route would now be policed while West Berlin itself would remain outside East German control.']
    ]
  },
  'p2-crosscheck': {
    prompt: 'Does the original Ems telegram make Bismarck’s edited version surprising?',
    bands: [
      [0, 'France was an ally of the USSR.'],
      [1, 'I was surprised the message was edited.'],
      [2, 'One was a telegram and the other was published.'],
      [3, 'The original describes the ambassador asking for a promise from the king.'],
      [4, 'The edited version sounds like a rebuff by saying the king would not receive the ambassador again.'],
      [5, 'Both have the king refusing the guarantee requested by the ambassador, but one gives more detail about the meeting.'],
      [6, 'The original shows that an aide was sent after confirmation that the candidacy had been withdrawn. The edited version leaves out the intervening details so the refusal sounds sharper.'],
      [7, 'The basic events agree, but the omission makes the encounter seem less polite. Bismarck released it publicly while Prussia and France were disputing the candidacy, so the difference makes sense in the context.'],
      [8, 'It is unsurprising that the facts of the refusal survive: both versions have the ambassador seeking a permanent assurance and the king refusing. What is striking is that the editor cuts the explanation that the withdrawal had been confirmed, leaving an abrupt account of the king not receiving the ambassador. The original was an internal report and the edit was released to the press during a confrontation with France. This makes selective sharpening unsurprising because an apparent insult could harden public opinion in France and support a defensive presentation of Prussia’s conduct.']
    ]
  },
  'p2-utility': {
    prompt: 'How useful is the American Anti-Imperialist League’s platform for judging American opinion about annexing the Philippines?',
    bands: [
      [0, 'The French ruled Algeria.'],
      [1, 'It is useful because it is about annexation.'],
      [2, 'The source says government should have the consent of the people.'],
      [3, 'It shows some Americans thought annexation was wrong because Filipinos did not consent.'],
      [4, 'The American organisation rejects governing the islands without consent, so the source tells us there was organised opposition based on US republican ideas.'],
      [5, 'It is useful for showing why activists opposed annexation. Because it was the platform of an opposition group, it tells us more about its supporters than about the rest of the population.'],
      [6, 'It gives a clear example of the argument against taking the islands without consent, but it was written to recruit support and cannot tell us how common that view was.'],
      [7, 'Its own status as an organisation’s platform is evidence of coordinated opposition. Its consent argument is useful for judging the movement’s reasons, but a platform is designed to persuade, so it cannot establish how representative the movement was.'],
      [8, 'It is useful for showing both the existence and reasoning of organised opposition: an American political group appealed to consent of the governed and asked for the fighting to end. But its purpose was to win support for a cause, so it tells us little about the distribution of opinion. McKinley’s defence of US government shows that a contrasting position also existed, though that is not a poll either. The platform is strong evidence of one strand of opinion and weak evidence of what most Americans believed.']
    ]
  },
  'p2-synthesis': {
    prompt: 'How far do the documents suggest Soviet control of Eastern Europe rested on coercion?',
    bands: [
      [0, 'The Roman Empire expanded for centuries.'],
      [1, 'The USSR was a major power in Eastern Europe.'],
      [2, 'Source B is a border order and Source E is a speech by Gorbachev.'],
      [3, 'The border order supports the claim because it requires permission to cross, so the government relied on enforced restrictions.'],
      [4, 'Source B supports it because its controlled crossing rules kept people from leaving freely. Source A also supports it when read against what happened next: Hungary’s neutrality demand was answered with Soviet military intervention.'],
      [5, 'B restricts movement and shows control was enforced rather than freely accepted. A records Hungary’s independent choice of neutrality, which military intervention reversed. The reform programme in C also did not survive the 1968 invasion, suggesting Moscow ultimately relied on force when governments diverged.'],
      [6, 'Source B supports the claim because crossings were forcibly restricted. But E says peoples should be able to choose their own future, which suggests that by 1988 Soviet policy did not have to rest on force.'],
      [7, 'B shows coercion in the restriction of travel, and A shows a demand for neutrality that Soviet force defeated. E challenges the idea that coercion was inevitable by announcing military reductions and freedom of choice.'],
      [8, 'B’s crossing restrictions imposed control over civilians, and Hungary’s demand for neutrality in A met military intervention. But C presents reform within socialism, suggesting that political allegiance and Soviet membership were separable from loyalty to every Soviet policy. E shows that the Soviet leadership itself shifted away from threats of military force.'],
      [9, 'Source B uses security language to justify restricted travel, but the restrictions themselves show coercion. Source A asks for neutrality and Source C proposes reform within socialism; the Soviet invasions that followed show force was decisive when independent action challenged the bloc. Yet C suggests some local commitment to socialism, and E publicly renounces force and announces withdrawals. E is a speech to an international audience, so it shows a declared policy rather than a guarantee. Taken together the documents show coercion was an important last resort, not the sole basis of control throughout the period.']
    ]
  },
  'p4-account': {
    prompt: 'Write an account of the establishment of the Weimar Republic.',
    bands: [
      [0, 'Germany was reunited in 1990.'],
      [3, 'The Kaiser stopped ruling and there was a republic. Ebert was a politician.'],
      [8, 'In 1918 sailors and workers began to revolt, and the Kaiser gave up power. A republic was proclaimed. Ebert took charge, and an assembly met at Weimar to agree a constitution.'],
      [15, 'As German defeat approached in 1918, sailors at Kiel mutinied and soldiers’ and workers’ councils spread. On 9 November Wilhelm II’s abdication was announced and Philipp Scheidemann proclaimed a republic. Ebert took over as chancellor and cooperated with army leaders as the new government confronted competing revolutionary demands. In January 1919 the Spartacist uprising was defeated and elections gave a constituent assembly a mandate. It assembled at Weimar, elected Ebert president and drew up a constitution. The new system included a directly elected president, a proportionally elected Reichstag and universal adult suffrage. The constitution entered into force in August 1919.']
    ]
  },
  'p4-discuss': {
    prompt: 'Discuss the importance of the New Deal for people out of work.',
    bands: [
      [0, 'The US joined the First World War in 1917.'],
      [3, 'The Depression made many people lose jobs. Roosevelt made the New Deal.'],
      [8, 'The New Deal was important because it helped people with work and gave them hope. Not everyone got work though.'],
      [13, 'The Works Progress Administration paid people to work on public projects. Unlike ordinary business investment, this reached people who had no job when demand was still weak. Their wages supported households that otherwise relied on relief. There were limits too.'],
      [18, 'The WPA and CCC gave unemployed people wages at a time when private firms were not employing enough people. Building schools and conservation work also left public benefits. The Social Security Act introduced insurance against later unemployment, so the reform mattered after the initial emergency. However, some occupations were initially excluded and joblessness rose again during the 1937–38 downturn.'],
      [25, 'The New Deal mattered immediately because direct work relief replaced income lost when private employers laid people off. The CCC hired young men for conservation work and the WPA paid workers on construction and cultural projects, helping their families as well as improving public facilities. Its significance went beyond relief: the 1935 Social Security Act helped establish unemployment insurance, changing what workers could expect in later recessions. These benefits were uneven, including because some agricultural and domestic workers were left out of initial protections. Persistent unemployment, especially in the 1937–38 downturn, shows that work relief could not create lasting recovery on its own. Direct job provision had the greatest immediate significance for people already out of work, while establishing insurance had the greater long-term significance because it changed the response to future unemployment.']
    ]
  }
};

// New responses written to exercise the common errors described in the June 2024
// examiner report and the examiner-annotated response booklets. Marks below are
// our own annotations; no protected exam scripts are included.
export const examinerCases = {
  'p1-describe': ['Describe measures taken by the French Provisional Government in 1848.', 2,
    'It declared a republic and widened the vote to all adult men. A later development was that Napoleon III took the imperial title.'],
  'p1-explain': ['Why did Tsar Nicholas II lose his throne in 1917?', 2,
    'Petrograd soldiers mutinied. In 1918 the Bolsheviks signed a peace treaty with Germany.'],
  'p1-evaluate': ['Was armed force the main reason the revolutions of 1848 were defeated?', 4,
    'In Hungary Russian intervention gave the Habsburgs much greater military strength. The revolutionaries were unable to withstand the two armies and had to surrender. Revolutionaries and princes had other disagreements too.'],
  'p2-compare': ['Compare two documents on why the German delegation resisted the peace terms in 1919.', 2,
    'One document is written by the German delegates. The second is the Allied reply written a little later.'],
  'p2-purpose': ['Why did Wilson make his Fourteen Points speech in January 1918?', 3,
    'He was setting out a message of international cooperation, proposing that an association should defend the independence of both large and small states.'],
  'p2-crosscheck': ['Does the Czechoslovak reform programme make the Polish strikers’ demands surprising?', 4,
    'The Czechoslovak programme wanted wider public debate, so a wish for more open discussion in Eastern Europe would not itself be unusual.'],
  'p2-utility': ['How useful is Gorbachev’s 1988 United Nations speech for understanding the decline of Soviet control?', 2,
    'It is a speech by Gorbachev to the United Nations. It says troops will be withdrawn from several countries.'],
  'p2-synthesis': ['How far do the documents show the Treaty of Versailles aimed to provide security?', 2,
    'A sets out Wilson’s proposals and C gives the Allies’ view. D gives the army limit.'],
  'p4-account': ['Write an account of the Ruhr crisis in 1923.', 3,
    'Germany had inflation and France wanted payments. Mines were occupied. Later Germans had another currency.'],
  'p4-discuss': ['Discuss the importance of the Berlin Airlift for the Western Allies.', 8,
    'The airlift was a really important success. The West stayed in Berlin. Relations also became worse. The supplies and the reputation of the West were important.']
};

// Extra anchors cover every raw mark in the wider Paper 4 bands. The deliberate
// omissions in the accounts and the differences in explained facets are the
// grading signal; word count by itself is never used by the grader.
const account = {
  1: 'Germany became a republic after a war.',
  2: 'The Kaiser abdicated in 1918.',
  4: 'The Kaiser abdicated in November 1918. Ebert was an important politician in the new government and the constitution was written at Weimar.',
  5: 'Germany was defeated, there were soldiers’ councils, the Kaiser left and the constitution was written in 1919. Ebert was elected president.',
  6: 'Germany suffered defeat, so the Kaiser lost his authority and a republic was declared. Political leaders next prepared a constitution.',
  7: 'A revolt began among sailors in 1918. The Kaiser left and the republic was declared in November. Ebert headed the new government, then an assembly prepared a constitution.',
  9: 'Rebellion spread from sailors at Kiel to workers and soldiers elsewhere. The Kaiser abdicated and a republic was proclaimed in November 1918. Ebert headed the provisional government. Elections produced an assembly which met at Weimar to write a constitution.',
  10: 'Mutiny at Kiel and the spread of councils undermined the old regime. The Kaiser left power in November 1918 and Germany became a republic. Ebert took office as chancellor and secured army support. Elections in January 1919 produced a constituent assembly and it met at Weimar to agree how the republic should be governed.',
  11: 'The Kiel mutiny spread as soldiers’ and workers’ councils took power in some towns. On 9 November 1918 the Kaiser’s abdication was announced and a republic proclaimed. Ebert headed the new government. Following the January election the National Assembly met at Weimar and created a constitution, with a president and a parliament elected by the people.',
  12: 'Naval mutiny at Kiel spread to towns, putting the imperial government under pressure as defeat approached. The Kaiser’s abdication was announced on 9 November and Scheidemann declared a republic. Ebert formed a government and sought the army’s backing. Elections in January produced the Weimar assembly, which elected Ebert president and agreed a system with an elected president and an elected Reichstag.',
  13: 'The Kiel mutiny helped begin a revolution in autumn 1918. Councils spread and the Kaiser’s abdication was announced on 9 November. Scheidemann proclaimed a republic and Ebert took over as chancellor. Ebert secured cooperation from the army. After the Spartacist unrest the January elections chose a constituent assembly, which gathered at Weimar and elected Ebert president. Its constitution provided for a Reichstag elected by proportional representation and gave the president emergency powers.',
  14: 'In late 1918 mutiny at Kiel spread into wider revolt through workers’ and soldiers’ councils. The Kaiser’s abdication was announced on 9 November. Scheidemann proclaimed a republic and Ebert, heading the new government, reached an understanding with army leaders. After the Spartacist uprising was suppressed in Berlin, the elected National Assembly convened at Weimar and elected Ebert president. Its constitution provided for universal adult suffrage, proportional representation in the Reichstag and a president with emergency powers. The constitutional framework came into force in August 1919.'
};

const relief = 'The WPA employed jobless people on construction and other public projects. Pay gave families an income even when private employers were not hiring.';
const insurance = 'The Social Security Act also helped establish unemployment insurance, giving some workers protection when future downturns cost them their jobs.';
const limit = 'These benefits did not reach everyone. For example, many agricultural and domestic workers were excluded from early protections, and unemployment rose again in 1937–38.';
const discuss = {
  1: 'Lots of people had no jobs.',
  2: 'Roosevelt took office during high unemployment.',
  4: 'Roosevelt started the CCC. The length of the Depression meant people needed work. The Social Security Act came later.',
  5: 'There were unemployed families needing money. There were public projects through the WPA and conservation jobs through the CCC.',
  6: 'The work schemes were important to people with no jobs.',
  7: 'The New Deal helped unemployed people by setting up work programmes. There was still unemployment.',
  9: 'The CCC and WPA mattered for jobs, and unemployment insurance was important too. More could have been done because many people were still out of work.',
  10: 'The CCC and WPA gave people projects to work on, and Social Security offered protection. Those policies mattered both for jobs and the future, although unemployment remained a problem and access varied.',
  11: relief,
  12: relief + ' Some relief paid for schools and roads.',
  14: relief + ' This was especially significant for a worker with no other income because wages paid for essentials without waiting for the wider economy to recover. There was a system of insurance as well.',
  15: relief + ' The CCC did something similar for young men on conservation work, so work relief reached a group with few openings. These examples show why direct help mattered more immediately than waiting for employers to hire. The longer-term programme also mattered.',
  16: relief + ' ' + insurance,
  17: relief + ' The projects also provided public facilities. ' + insurance,
  19: relief + ' ' + insurance + ' ' + limit + ' I think the work programmes mattered most.',
  20: relief + ' The directness of this approach was important for families who could not wait for new private investment. ' + insurance + ' ' + limit + ' The insurance was useful, but the immediate job provision reached people already out of work.',
  21: relief + ' ' + insurance + ' In the immediate Depression emergency I would rate the jobs as more significant, because prevention of future hardship did not replace income for someone already unemployed.',
  22: relief + ' ' + insurance + ' ' + limit + ' Work relief mattered most while private jobs were scarce because it put wages in households right away. Insurance mattered on a longer timescale because it supported some people at the point of losing a future job.',
  23: relief + ' The relief also sustained some local spending when demand was weak. ' + insurance + ' ' + limit + ' I give the jobs first place in the short term because they directly met the needs of people already out of work. I give insurance greater lasting significance because it changed the response to job loss rather than relying on emergency projects.',
  24: relief + ' The CCC also offered young men paid conservation work. Both schemes reached some people before private-sector employment recovered. ' + insurance + ' ' + limit + ' The work schemes were the most significant immediate help because they replaced wages and stimulated local demand. Insurance mattered longer because it made unemployment a risk covered by public policy. Neither ended the shortage of jobs for people who could not claim a benefit or find a project.'
};
for (const [type, additions] of [['p4-account', account], ['p4-discuss', discuss]]) {
  examples[type].bands.push(...Object.entries(additions).map(([mark, answer]) => [Number(mark), answer]));
  examples[type].bands.sort(([a], [b]) => a - b);
}

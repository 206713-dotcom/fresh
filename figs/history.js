/* Fresh figures: History (subjects/history.html). Facts agree with subjects/history-lessons; other numbers are named with their source where they are used. */
(root => {
  const D = root.FreshFig.def;
  // a lesson on a History topic page: the figure goes under the section's story
  const at = (topic, n) => [['history-topic-' + topic, '', { sel: `.history-note-section[data-lesson="${n}"] .history-story` }]];

  D('hi-1848', { t: '1848: the year of revolutions, month by month', k: 'sim', h: 330, at: at('revolutions', 0),
    c: 'Move through the months. A sketch map: places are roughly where they were, not to scale.',
    draw(f) {
      const { C } = f, M = ['Jan 1848', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan 1849', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug 1849'];
      const P = [['Palermo', 262, 300, 0, 16, 'e'], ['Paris', 92, 128, 1, 5], ['Berlin', 262, 62, 2, 10], ['Vienna', 318, 146, 2, 9], ['Milan', 192, 186, 2, 7, 'w'], ['Venice', 246, 192, 2, 19], ['Budapest', 378, 160, 2, 19], ['Prague', 288, 108, 5, 5], ['Frankfurt', 176, 106, 4, 17], ['Rome', 240, 246, 13, 18]];
      const NOTE = { 0: 'Palermo rises first. Ferdinand II is forced to grant a constitution.', 1: 'Louis-Philippe abdicates in Paris and the Second Republic is proclaimed.', 2: 'The news spreads: Metternich falls in Vienna, there is fighting in Berlin, and Milan and Venice throw out the Austrians.', 3: 'The April Laws give Hungary its own government.', 4: 'The Frankfurt Parliament opens in St Paul’s Church.', 5: 'The tide turns: the June Days in Paris and the Prague rising are crushed.', 6: 'Radetzky defeats Charles Albert at Custoza.', 7: 'Austria is back in control of Milan.', 8: 'Jelačić invades Hungary.', 9: 'Imperial troops retake Vienna.', 10: 'Prussian troops return to Berlin.', 11: 'Louis-Napoleon is elected president of France. Franz Joseph becomes emperor of Austria.', 12: 'Hungary, Venice and Frankfurt hold on.', 13: 'The Roman Republic is proclaimed.', 14: 'Charles Albert is defeated at Novara and abdicates.', 15: 'Frederick William IV refuses the crown Frankfurt offers him.', 16: 'Royal troops regain control of Palermo.', 17: 'The last of the Frankfurt delegates are dispersed.', 18: 'French troops end the Roman Republic.', 19: 'Hungary surrenders after Russia steps in, and Venice falls. The old rulers are back.' };
      f.path(f.smooth([[24, 120], [60, 70], [130, 60], [190, 36], [280, 26], [390, 40], [452, 110], [440, 210], [380, 226], [310, 190], [282, 210], [318, 268], [300, 290], [250, 268], [206, 214], [160, 216], [110, 226], [50, 210]], true), { fill: '#efe9dc', stroke: '#d9cfb8' });
      f.path(f.smooth([[226, 304], [280, 294], [272, 318], [240, 318]], true), { fill: '#efe9dc', stroke: '#d9cfb8' });
      const dots = P.map(p => { const c = f.circle(p[1], p[2], 8, {}); const r = p[5] !== 'w'; f.text(p[1] + (r ? 13 : -13), p[2] + 5, p[0], { al: r ? 'start' : 'end', cls: 'halo' }); return c; });
      f.circle(28, 262, 7, { fill: C.red, stroke: '#fff' }); f.text(41, 267, 'in revolt', { cls: 'sm' }); f.circle(28, 284, 7, { fill: C.grey, stroke: '#fff' }); f.text(41, 289, 'put down', { cls: 'sm' }); f.circle(28, 306, 7, { fill: '#fff' }); f.text(41, 311, 'quiet', { cls: 'sm' });
      f.slider({ l: 'Month', min: 0, max: 19, v: 2, fmt: v => M[v], on: go }); go(2);
      function go(m) { P.forEach((p, i) => { const on = m >= p[3] && m < p[4] || (m === p[3] && m === p[4]), done = m >= p[4] && !on; f.set(dots[i], { fill: on ? C.red : done ? C.grey : '#fff', stroke: on ? '#fff' : done ? '#fff' : C.ink3, r: on ? 10 : 7 }); }); f.out(`<b>${M[m]}.</b> ${NOTE[m]}`); }
    } });

  D('hi-italy', { t: 'How Italy was put together, 1859–70', k: 'dia', h: 360, at: at('italy', 2), c: 'A sketch, not an exact map. Step through and see which piece joins, and who made it happen.',
    draw(f) {
      const { C } = f, R = [
        ['Piedmont', [[60, 60], [118, 48], [130, 96], [104, 124], [62, 112]], 0, 88, 92], ['Sardinia', [[60, 220], [92, 214], [98, 290], [66, 296]], 0, 79, 258], ['Lombardy', [[118, 48], [190, 44], [186, 88], [130, 96]], 1, 156, 73],
        ['Central\nItaly', [[130, 96], [186, 88], [232, 104], [236, 152], [196, 178], [166, 160], [142, 124]], 2, 188, 128], ['The South', [[262, 194], [306, 186], [352, 226], [396, 250], [388, 268], [348, 254], [352, 292], [326, 320], [312, 300], [322, 270], [286, 236], [250, 226]], 3, 312, 218],
        ['Sicily', [[230, 318], [306, 312], [296, 348], [254, 344]], 3, 268, 335], ['Umbria, Marche', [[236, 152], [268, 164], [306, 186], [262, 194], [240, 178], [212, 184], [196, 178]], 3, 330, 160], ['Venetia', [[190, 44], [262, 40], [262, 74], [232, 104], [186, 88]], 4, 236, 72], ['Rome', [[212, 184], [240, 178], [262, 194], [250, 226], [222, 208]], 5, 178, 214]];
      const el = R.map(r => f.poly(r[1], { stroke: '#fff', 'stroke-width': 2 }));
      R.forEach(r => f.text(r[3], r[4], r[0], { al: 'middle', cls: 'sm halo' }));
      const lost = f.g(); f.poly([[20, 60], [60, 60], [62, 112], [40, 140], [24, 110]], { fill: C.greyL, stroke: '#fff', 'stroke-width': 2 }, lost); f.text(16, 168, 'Savoy and Nice\nto France', { cls: 'sm' }, lost);
      f.steps([['Before 1859.', 'Piedmont-Sardinia is the one Italian state with a constitution and an army ready to act. Austria holds Lombardy and Venetia.'], ['1859: Lombardy.', 'Cavour brings in Napoleon III. After Magenta and Solferino, Piedmont gains Lombardy, but the Villafranca armistice leaves Venetia Austrian.'], ['March 1860: central Italy.', 'Plebiscites vote to join Piedmont. Savoy and Nice are the price paid to France.'], ['1860: the South.', 'Garibaldi’s Thousand take Sicily and Naples. Piedmont’s army marches through Umbria and the Marche to meet him, and he hands over the South.'], ['1866: Venetia.', 'Italy allies with Prussia. Prussia’s defeat of Austria brings Venetia.'], ['1870: Rome.', 'French troops leave to fight Prussia, and Italian troops enter through the breach at Porta Pia.']],
        i => { el.forEach((e, k) => f.set(e, { fill: R[k][2] < i ? '#a9cdb6' : R[k][2] === i ? C.green : '#e9e4d8' })); lost.style.opacity = i >= 2 ? 1 : 0; });
    } });

  D('hi-bismarck', { t: 'Bismarck’s three wars', k: 'dia', h: 250, at: at('german-unification', 3), c: 'Choose a war. Each one follows the same pattern: a dispute, an enemy left on its own, a quick victory, a gain.',
    draw(f) {
      const { C } = f, W = [
        ['The dispute', 'Denmark ties Schleswig\ncloser to its kingdom', 'Who runs Schleswig\nand Holstein', 'The Hohenzollern candidate\nand the Ems Dispatch'],
        ['Left alone', 'Austria fights beside\nPrussia, not against it', 'Italy allied to Prussia;\nFrance stays out', 'Austria stays neutral; the\nsouthern states join Prussia'],
        ['Turning point', 'Denmark gives up\nthe duchies', 'Königgrätz,\n3 July 1866', 'Sedan,\n2 September 1870'],
        ['Prussia gains', 'A share of the duchies,\nand a future quarrel', 'Austria is out: the North\nGerman Confederation', 'The German Empire,\n18 January 1871']];
      const cols = [C.goldL, C.orangeL, C.redL, C.greenL], T = W.map((w, i) => { const y = 14 + i * 58; f.text(8, y + 28, w[0], { cls: 'b sm' }); if (i) f.arrow(320, y - 10, 320, y - 1, { stroke: C.ink3 }); return f.tile(172, y, 300, 46, '', { fill: cols[i], stroke: 'none' }); });
      const say = ['Prussia and Austria win together. Sharing the duchies gives Bismarck an argument with Austria whenever he wants one.', 'Mild terms, with no land taken from Austria itself, keep it from seeking revenge in 1870.', 'A French declaration of war makes Prussia look like the victim, so the southern states honour their secret alliances.'];
      const go = i => { T.forEach((t, k) => t.say(W[k][i + 1])); f.out(say[i]); }; f.choice({ l: '', o: ['Denmark 1864', 'Austria 1866', 'France 1870–71'], on: go }); go(0);
    } });

  D('hi-scramble', { t: 'Africa under European control', k: 'dia', h: 260, at: at('empires', 1), c: 'Each square is one hundredth of the continent. Shares are approximate.',
    draw(f) {
      const { C } = f, S = []; for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) S.push(f.rect(20 + c * 23, 14 + r * 23, 20, 20, { rx: 4, stroke: 'none' }));
      const n = f.text(272, 86, '', { cls: 'xl' }), t = f.text(272, 116, '', { cls: 'sm' });
      const go = i => { const k = [10, 90][i]; S.forEach((s, j) => f.set(s, { fill: j < k ? C.orange : C.greyL })); f.say(n, i ? 'About 90%' : 'About 10%'); f.say(t, i ? 'Nearly everywhere. Only\nLiberia and Abyssinia\n(Ethiopia) are independent.' : 'Mostly ports and strips\nof land near the coast.'); f.out(i ? 'It took little more than thirty years. The Berlin Conference of 1884–85 set rules for claiming land, and no African ruler was invited.' : 'In the 1870s African rulers still governed almost all of the continent.'); };
      f.choice({ l: 'Year', o: ['The 1870s', '1914'], on: go }); go(0);
    } });

  D('hi-north-south', { t: 'Union and Confederacy: who had what in 1861?', k: 'dia', h: 270, at: at('civil-war', 2), c: 'US National Park Service figures. The border states, which had 3 million people, are not counted on either side.',
    draw(f) {
      const { C } = f, R = [['Free people', 18.5, 5.5, ' m'], ['Enslaved people', 0, 3.5, ' m'], ['Factories', 101, 21, ',000'], ['Factory workers', 1100, 111, ',000'], ['Railway miles', 20, 9, ',000']];
      f.text(96, 20, 'Union', { cls: 'b', fill: C.blue }); f.text(384, 20, 'Confederacy', { cls: 'b', fill: C.red, al: 'end' });
      R.forEach((r, i) => { const y = 38 + i * 46, m = Math.max(r[1], r[2]), g = f.g({ cls: 'tap', tabindex: 0, role: 'button', 'aria-label': r[0] }); f.rect(0, y - 6, 480, 44, { fill: 'transparent', stroke: 'none' }, g); f.text(240, y + 8, r[0], { al: 'middle', cls: 'sm' }, g);
        f.rect(236 - r[1] / m * 168, y + 14, r[1] / m * 168, 16, { fill: C.blue, stroke: 'none', rx: 3 }, g); f.rect(244, y + 14, r[2] / m * 168, 16, { fill: C.red, stroke: 'none', rx: 3 }, g);
        const show = v => (v === 1100 ? '1.1 m' : v ? v + r[3] : 'none*'); f.text(230 - r[1] / m * 168, y + 27, show(r[1]), { al: 'end', cls: 'sm' }, g); f.text(250 + r[2] / m * 168, y + 27, show(r[2]), { cls: 'sm' }, g);
        const say = () => f.out(['The Union could replace its losses. Lee could not replace his.', 'Enslaved people did much of the Confederacy’s work, but many escaped to Union lines and about 180,000 Black soldiers served the Union. *The source lists none for the Union states.', 'The Union made its own guns, boots and uniforms. The Confederacy had to import many, through a blockade.', 'About ten factory workers in the Union for each one in the Confederacy.', 'Railways moved Union troops and supplies. The South’s lines wore out and could not easily be repaired.'][i]);
        g.addEventListener('click', say); g.addEventListener('keydown', e => { if (e.key === 'Enter') say(); }); });
      f.out('<span class="ffg-hint">Tap a row to see why it mattered. Resources do not win a war alone: leadership, tactics and will counted too.</span>');
    } });

  D('hi-july-crisis', { t: 'The July Crisis: how one murder pulled in five powers', k: 'dia', h: 330, at: at('ww1-origins', 3), c: 'Step through. Blue lines are the Triple Entente and Russia’s support for Serbia; orange lines are the Triple Alliance partners who fought.',
    draw(f) {
      const { C } = f, N = { S: [240, 288, 'Serbia'], A: [372, 206, 'Austria-\nHungary'], G: [372, 74, 'Germany'], R: [108, 206, 'Russia'], F: [108, 74, 'France'], B: [240, 34, 'Britain'], L: [240, 134, 'Belgium'] };
      const ln = (a, b, c) => f.line(N[a][0], N[a][1], N[b][0], N[b][1], { stroke: c, 'stroke-width': 2, 'stroke-dasharray': '4 5' });
      ln('G', 'A', C.orange); ln('R', 'F', C.blue); ln('F', 'B', C.blue); ln('R', 'S', C.blue);
      const wars = {}; const war = (a, b, s) => { const [x1, y1] = N[a], [x2, y2] = N[b], d = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / d, v = (y2 - y1) / d; wars[s] = wars[s] || f.g(); f.arrow(x1 + u * 52, y1 + v * 32, x2 - u * 54, y2 - v * 34, { stroke: C.red, 'stroke-width': 4 }, wars[s]); };
      war('A', 'S', 2); war('G', 'R', 4); war('G', 'F', 4); war('G', 'L', 5); war('B', 'G', 5);
      const T = {}; for (const k in N) T[k] = f.tile(N[k][0] - 46, N[k][1] - 22, 92, 44, N[k][2], { fill: '#fff' });
      const IN = [['S', 'A'], ['A', 'G'], ['A', 'S'], ['R'], ['G', 'R', 'F'], ['G', 'L', 'B', 'F']];
      f.steps([['28 June: Sarajevo.', 'Gavrilo Princip, a Bosnian Serb, kills Archduke Franz Ferdinand. Austria-Hungary blames Serbia.'], ['5–6 July: the blank cheque.', 'Germany promises Austria-Hungary its support whatever it does.'], ['23–28 July: ultimatum and war.', 'Serbia accepts most of the demands. Austria-Hungary declares war anyway.'], ['30 July: Russia mobilises.', 'Russia supports Serbia and orders general mobilisation.'], ['1–3 August: Germany acts.', 'German plans need a fast attack in the west first, so war on Russia means war on France too.'], ['4 August: Belgium and Britain.', 'Germany invades neutral Belgium, and Britain declares war on Germany.']],
        i => { for (const k in T) f.set(T[k].r, { fill: IN[i].includes(k) ? C.goldL : '#fff', stroke: IN[i].includes(k) ? C.gold : C.line }); for (const s in wars) wars[s].style.opacity = i >= s ? 1 : 0; });
    } });

  D('hi-trench', { t: 'Inside a front-line trench', k: 'dia', h: 300, at: at('ww1', 0), c: 'A simplified cross-section. The enemy is to the right.',
    draw(f) {
      const { C } = f;
      f.rect(0, 0, 480, 300, { fill: '#e8eef2', stroke: 'none' });
      f.path('M0 120H120L132 262H262L270 214H300L308 112H480V300H0Z', { fill: '#a98a63', stroke: '#8a6d49' });
      f.path('M132 262H262V252H134Z', { fill: '#7a5c3a', stroke: '#5f4528' }); for (let x = 144; x < 262; x += 14) f.line(x, 252, x, 262, { stroke: '#5f4528' });
      f.path('M268 214h33v8h-34z', { fill: '#7a5c3a', stroke: '#5f4528' });
      for (const [x, y] of [[310, 102], [330, 102], [320, 90], [92, 110], [72, 110], [82, 98]]) f.rect(x - 11, y - 6, 22, 12, { rx: 6, fill: '#d8c79f', stroke: '#a8946a' });
      f.path('M58 262V212H122V262Z', { fill: '#3f3021', stroke: '#2b2015' }); f.path('M122 212V262', { stroke: '#7a5c3a', 'stroke-width': 4 });
      f.g({}); for (let i = 0; i < 3; i++) { const x = 396 + i * 28; f.line(x, 112, x, 80, { stroke: '#5f4528', 'stroke-width': 3 }); } f.path('M384 88q8 -12 16 0t16 0t16 0t16 0t16 0M384 100q8 -12 16 0t16 0t16 0t16 0t16 0', { stroke: '#59626b' });
      f.circle(284, 124, 9, { fill: '#6d7a4f', stroke: '#495235' }); f.path('M276 134h17l3 44h-6l-2 36h-14z', { fill: '#6d7a4f', stroke: '#495235' }); f.line(288, 130, 346, 118, { stroke: '#3a2c1c', 'stroke-width': 4 });
      f.label(320, 88, 'Parapet', { at: [306, 60], al: 'middle', d: 'sandbags facing the enemy, to stop bullets and shell splinters.' });
      f.label(82, 96, 'Parados', { at: [70, 66], al: 'middle', d: 'the raised bank behind, protecting against blasts from the rear.' });
      f.label(284, 218, 'Fire step', { at: [322, 242], d: 'a ledge soldiers stood on to see and shoot over the top.' });
      f.label(196, 256, 'Duckboards', { at: [196, 280], al: 'middle', d: 'wooden planks over the mud. Wet feet led to trench foot.' });
      f.label(90, 238, 'Dugout', { at: [40, 200], al: 'middle', d: 'a shelter cut into the side for rest and cover from shelling.' });
      f.label(424, 92, 'Barbed wire', { at: [424, 60], al: 'middle', d: 'held up attackers in front of the machine guns.' });
      f.label(440, 116, 'No man’s land', { at: [404, 142], al: 'middle', d: 'the open ground between the two front lines, swept by machine-gun fire.' });
    } });

  D('hi-treaty', { t: 'What the Treaty of Versailles did to Germany', k: 'dia', h: 250, at: at('versailles', 1), c: 'Land and people: about 13 per cent of German territory in Europe and about 10 per cent of the population.',
    draw(f) {
      const { C } = f, V = [['Land', 13, 'About 13% of its land in Europe', 'Alsace-Lorraine to France, West Prussia and Posen to Poland, Northern Schleswig to Denmark, Eupen-Malmédy to Belgium.'], ['People', 10, 'About 10% of its people', 'Many of them German speakers now living in Poland, which Hitler later used as a grievance.'], ['Colonies', 100, 'All of its colonies', 'Handed over as League of Nations mandates, run mainly by Britain, France and Japan.'], ['Air force', 100, 'No military aircraft at all', 'Submarines and tanks were banned as well.']];
      const cx = 120, cy = 125, r = 92; f.circle(cx, cy, r, { fill: C.blueL, stroke: C.blue }); const slice = f.path('', { fill: C.red, stroke: 'none' });
      const n = f.text(240, 88, '', { cls: 'xl' }), t = f.text(240, 118, '', { cls: 'b' }); f.text(240, 160, 'Also: 100,000 soldiers,\n6 battleships, no conscription,\nno troops in the Rhineland.', { cls: 'sm mute' });
      const go = i => { const p = V[i][1] / 100, a = p * Math.PI * 2 - Math.PI / 2; f.set(slice, { d: p === 1 ? `M${cx} ${cy - r}A${r} ${r} 0 1 1 ${cx - .1} ${cy - r}Z` : `M${cx} ${cy}V${cy - r}A${r} ${r} 0 0 1 ${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}Z` }); f.say(n, V[i][1] + '%'); f.say(t, 'lost: ' + V[i][0].toLowerCase()); f.out(`<b>${V[i][2]}.</b> ${V[i][3]}`); };
      f.choice({ l: '', o: V.map(v => v[0]), on: go }); go(0);
    } });

  D('hi-league-vote', { t: 'Could the League Council act?', k: 'sim', h: 270, at: at('league', 0), c: 'A model of the rule with the Council’s eight members of 1920, not a real vote. Decisions usually needed every member to agree.',
    draw(f) {
      const { C } = f, M = ['Britain', 'France', 'Italy', 'Japan', 'Elected\nmember', 'Elected\nmember', 'Elected\nmember', 'Elected\nmember'], yes = M.map(() => true);
      f.tile(178, 104, 124, 58, 'The Council\nvotes to act', { fill: C.goldL, stroke: C.gold });
      const T = M.map((m, i) => { const a = -Math.PI / 2 + i * Math.PI / 4, x = 240 + 186 * Math.cos(a), y = 133 + 104 * Math.sin(a), g = f.g({ cls: 'tap', tabindex: 0, role: 'button', 'aria-label': m.replace('\n', ' ') }), t = f.tile(x - 44, y - 21, 88, 42, m, {}, g); const flip = () => { yes[i] = !yes[i]; show(); }; g.addEventListener('click', flip); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } }); return t; });
      f.btn('Japan in 1931', () => { yes.fill(true); yes[3] = false; show('Japan’s army had just occupied Manchuria. Japan sat on the Council that was judging it. '); }); f.btn('Everyone agrees', () => { yes.fill(true); show(); });
      function show(s) { T.forEach((t, i) => f.set(t.r, { fill: yes[i] ? C.greenL : C.redL, stroke: yes[i] ? C.green : C.red })); const no = yes.filter(y => !y).length; f.out((s || '') + (no ? `<b>No action.</b> ${no === 1 ? 'One member says' : no + ' members say'} no, and that is enough to block it.` : '<b>The Council can act</b>: a warning, then trade sanctions. It still has no army of its own. Tap a member to change its vote.')); }
      show();
    } });

  D('hi-road-to-war', { t: 'Hitler’s steps to war, and the answer each one got', k: 'dia', h: 270, at: at('outbreak-1939', 3), c: 'Ask at each step: what did Hitler learn from the reply?',
    draw(f) {
      const { C } = f, S = [['1935', 'Conscription', 'Protests, then a naval agreement', 'Britain signs the Anglo-German Naval Agreement, which accepts a bigger German navy than Versailles allowed.'], ['1936', 'Rhineland', 'No action', 'German troops enter the demilitarised zone. France will not move without Britain.'], ['Mar 1938', 'Austria', 'Protests only', 'The Anschluss breaks the Treaty of Versailles, but few in Britain will fight to stop Germans joining Germans.'], ['Sep 1938', 'Sudetenland', 'Given at Munich', 'Britain, France and Italy agree to the transfer. Czechoslovakia is not invited.'], ['Mar 1939', 'Prague', 'A promise to Poland', 'This is land with few Germans. Appeasement loses support, and Britain and France guarantee Poland’s independence.'], ['Sep 1939', 'Poland', 'War', 'The Nazi–Soviet Pact has removed the danger of a war on two fronts. Britain and France declare war on 3 September.']];
      const G = S.map((s, i) => { const x = 8 + i * 78, y = 200 - i * 32, g = f.g(); f.rect(x, y, 74, 254 - y, { fill: C.redL, stroke: 'none', rx: 4 }, g); f.text(x + 37, 230, s[0].replace(' ', '\n'), { al: 'middle', cls: 'sm' }, g); return g; });
      const t = f.text(14, 40, '', { cls: 'lg' }), r = f.text(14, 68, '', {}), line = f.text(14, 92, '', { cls: 'sm mute' });
      f.steps(S.map(s => [s[2] + '.', s[3]]), i => { G.forEach((g, k) => { g.style.opacity = k <= i ? 1 : .28; f.set(g.firstChild, { fill: k === i ? C.red : C.redL }); f.set(g.lastChild, {}); g.lastChild.style.fill = k === i ? '#fff' : ''; }); f.say(t, S[i][1]); f.say(r, 'The reply: ' + S[i][2].toLowerCase()); f.say(line, S[i][0]); });
    } });

  D('hi-reichstag', { t: 'Unemployment and the Nazi vote', k: 'sim', h: 310, at: at('germany', 1), c: 'Reichstag seats won by the Nazis, with official unemployment that month, in millions (rounded).',
    draw(f) {
      const { C } = f, E = [['May 1928', 12, 491, 1.2, 'Few people want an extreme party while the economy is growing.'], ['Sep 1930', 107, 577, 3.0, 'After the Wall Street Crash, American loans stop and jobs go. The Nazis become the second-largest party.'], ['Jul 1932', 230, 608, 5.4, 'The largest party, but still not a majority.'], ['Nov 1932', 196, 584, 5.4, 'They lose 34 seats. Support was falling when Hitler was offered power.'], ['Mar 1933', 288, 647, 5.6, 'Hitler is already chancellor, and there is terror on the streets. Even so, the Nazis win about 44 per cent, not half.']];
      const g = f.graph({ x: 48, y: 40, w: 380, h: 200, x0: 0, x1: 5, y0: 0, y1: 300, yt: [0, 100, 200, 300], yl: 'Nazi seats', lx: 40 });
      const bars = E.map((e, i) => { const b = f.rect(g.X(i) + 14, g.Y(e[1]), 48, 240 - g.Y(e[1]), { fill: C.brown, stroke: 'none', rx: 3 }); f.text(g.X(i) + 38, 260, e[0].slice(0, 3) + '\n' + e[0].slice(4), { al: 'middle', cls: 'sm' }); return b; });
      const y = v => 240 - v / 6 * 200, P = E.map((e, i) => [g.X(i) + 38, y(e[3])]); f.polyline(P, { stroke: C.blue, 'stroke-width': 2.6 }); const dots = P.map(p => f.circle(p[0], p[1], 5, { fill: '#fff', stroke: C.blue, 'stroke-width': 2.6 }));
      f.text(472, 30, 'Unemployed', { cls: 'sm b', al: 'end', fill: C.blue }); [2, 4, 6].forEach(v => f.text(434, y(v) + 5, v + ' m', { cls: 'sm', fill: C.blue }));
      const go = i => { bars.forEach((b, k) => f.set(b, { fill: k === i ? C.brown : '#d9c8b4' })); dots.forEach((d, k) => f.set(d, { r: k === i ? 8 : 5 })); const e = E[i]; f.out(`<b>${e[0]}:</b> ${e[1]} of ${e[2]} seats, with about ${f.fx(e[3], 1)} million out of work. ${e[4]}`); };
      f.slider({ l: 'Election', min: 0, max: 4, v: 1, fmt: v => E[v][0], on: go }); go(1);
    } });

  D('hi-inflation', { t: 'Hyperinflation: what are your savings worth?', k: 'sim', h: 230, at: at('germany', 0), c: 'Marks needed to buy one US dollar, approximate. Each step up the scale is ten times more, so the real climb is far steeper than it looks.',
    draw(f) {
      const { C } = f, R = [['1914', 4.2], ['Late 1919', 48], ['Early 1921', 90], ['Early 1922', 320], ['Dec 1922', 7400], ['Nov 1923', 4.2e12]], names = v => v >= 1e12 ? f.fx(v / 1e12, 1) + ' trillion' : f.fx(v, v < 10 ? 1 : 0);
      const g = f.graph({ x: 74, y: 30, w: 390, h: 150, x0: 0, x1: 5, y0: 0, y1: 13, yt: [0, 3, 6, 9, 12], yf: v => ['1', '1,000', '1 million', '1 billion', '1 trillion'][v / 3], yl: 'Marks for $1', lx: 68 });
      g.line(R.map((r, i) => [i, Math.log10(r[1])]), { stroke: C.red }); const d = f.circle(0, 0, 8, { fill: C.red, stroke: '#fff' }), lab = f.text(0, 210, '', { al: 'middle', cls: 'b' });
      const go = i => { const [n, v] = R[i], x = g.X(i), usd = 10000 / v; f.set(d, { cx: x, cy: g.Y(Math.log10(v)) }); f.set(lab, { x: f.clamp(x, 100, 440) }); f.say(lab, n); f.out(`<b>One dollar costs ${names(v)} marks.</b> Savings of 10,000 marks would buy ${usd > 1 ? 'about $' + f.fx(usd, usd < 10 ? 2 : 0) : 'far less than one cent'}. ${i === 5 ? 'Savers and pensioners lost everything. People who owed money could pay it back with almost nothing.' : ''}`); };
      f.slider({ l: 'Date', min: 0, max: 5, v: 0, fmt: v => R[v][0], on: go }); go(0);
    } });

  D('hi-five-year', { t: 'Soviet industry under the Five-Year Plans', k: 'dia', h: 260, at: at('russia', 3), c: 'Official Soviet figures, which historians think were exaggerated. Output in million tonnes; electricity in thousand million kilowatt-hours.',
    draw(f) {
      const { C } = f, V = [['Coal', 35, 64, 128, ' m'], ['Steel', 4, 6, 18, ' m'], ['Oil', 12, 21, 47, ' m'], ['Electricity', 5, 13, 36, '']], Y = ['1927', '1933', '1937'];
      const B = Y.map((y, i) => { f.text(70 + i * 128 + 36, 246, y, { al: 'middle' }); return [f.rect(70 + i * 128, 0, 72, 0, { fill: [C.greyL, C.orange, C.red][i], stroke: 'none', rx: 4 }), f.text(106 + i * 128, 0, '', { al: 'middle', cls: 'b' })]; }); f.line(40, 226, 440, 226);
      const go = k => { const v = V[k]; B.forEach((b, i) => { const h = v[i + 1] / v[3] * 180; f.set(b[0], { y: 226 - h, height: h }); f.set(b[1], { y: 218 - h }); f.say(b[1], v[i + 1] + v[4]); }); f.out(`${v[0]}: about <b>${f.fx(v[3] / v[1], 1)} times</b> as much in ten years. The figures leave out the cost: forced labour, poor quality, crowded housing and the famine of 1932–33.`); };
      f.choice({ l: '', o: V.map(v => v[0]), on: go }); go(0);
    } });

  D('hi-margin', { t: 'Buying shares on margin', k: 'sim', h: 240, at: at('usa', 2), c: 'A model. In 1929 many buyers paid a small part of the price and borrowed the rest from a broker.',
    draw(f) {
      const { C } = f; let own = 10, ch = 10; const y0 = 178, k = 1.05;
      f.line(20, y0, 460, y0, { stroke: C.ink2 }); const bar = (x, c) => f.rect(x, 0, 90, 0, { fill: c, stroke: 'none', rx: 3 });
      const l = bar(60, C.grey), o = bar(60, C.blue), v = bar(196, C.green), res = bar(332, C.green); ['You paid\n$1,000', 'Shares are\nnow worth', 'You are\nleft with'].forEach((s, i) => f.text(105 + i * 136, 200, s, { al: 'middle', cls: 'sm' })); const tl = f.text(105, 0, '', { al: 'middle', cls: 'sm' }), tv = f.text(241, 0, '', { al: 'middle', cls: 'b' }), tr = f.text(377, 0, '', { al: 'middle', cls: 'b' });
      const go = () => { const loan = 100 - own, val = 100 + ch, left = val - loan; f.set(l, { y: y0 - loan * k, height: loan * k }); f.set(o, { y: y0 - 100 * k, height: own * k }); f.set(v, { y: y0 - val * k, height: val * k, fill: ch < 0 ? C.orange : C.green }); f.set(res, { y: y0 - Math.max(left, 1) * k, height: Math.max(left, 1) * k, fill: left <= 0 ? C.red : C.green });
        f.set(tl, { y: y0 - loan * k / 2 + 4 }); f.say(tl, 'borrowed'); f.set(tv, { y: y0 - val * k - 8 }); f.say(tv, '$' + f.fx(val * 10)); f.set(tr, { y: y0 - Math.max(left, 1) * k - 8 }); f.say(tr, left < 0 ? 'debt: $' + f.fx(-left * 10) : '$' + f.fx(left * 10));
        const p = (left - own) / own * 100; f.out(`You put in $${own * 10} and borrowed $${loan * 10}. Prices ${ch < 0 ? 'fall' : 'rise'} ${Math.abs(ch)}%: you ${left < 0 ? `<b>lose everything and still owe $${f.fx(-left * 10)}</b>. Brokers demand their money, so people sell, and prices fall further.` : left === 0 ? '<b>lose everything you put in</b>.' : `have <b>${p < 0 ? 'lost' : 'gained'} ${f.fx(Math.abs(p))}%</b> of your own money.`}`); };
      f.slider({ l: 'Your own money', min: 10, max: 100, step: 10, v: 10, u: '%', on: x => { own = x; go(); } }); f.slider({ l: 'Change in share price', min: -40, max: 40, step: 5, v: 10, fmt: x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x) + '%', on: x => { ch = x; go(); } }); go();
    } });

  D('hi-airlift', { t: 'Run the Berlin Airlift', k: 'sim', h: 260, at: at('cold-war', 2), c: 'West Berlin, with about two million people, needed about 4,500 tons of supplies a day. A C-47 carried about 3 tons and a C-54 about 10. The rest is a model.',
    draw(f) {
      const { C } = f; let n = 400, big = 0;
      f.rect(0, 190, 480, 70, { fill: '#e6eadf', stroke: 'none' }); f.rect(330, 176, 120, 16, { fill: '#7c8590', stroke: 'none' }); for (let i = 0; i < 6; i++) f.rect(340 + i * 18, 176 - [26, 40, 20, 34, 24, 30][i], 15, [26, 40, 20, 34, 24, 30][i], { fill: '#a9b2bc', stroke: 'none' }); f.text(390, 212, 'West Berlin', { al: 'middle' }); f.text(10, 212, 'Western zones');
      f.rect(30, 230, 420, 16, { rx: 8, fill: '#fff', stroke: C.line }); const fill = f.rect(30, 230, 0, 16, { rx: 8, stroke: 'none' }); f.line(310, 224, 310, 252, { stroke: C.ink, 'stroke-width': 2 });
      const planes = Array.from({ length: 5 }, () => { const g = f.g(); f.path('M0 0l30 -3q9 3 0 6l-30 1zM10 0l6 -13h5l0 13zM10 1l4 12h6l1 -12zM0 0l-4 -9h5l4 8z', { fill: C.ink2, stroke: 'none' }, g); return g; });
      const go = () => { const t = n * (big ? 10 : 3); f.set(fill, { width: Math.min(420, t / 4500 * 280), fill: t < 4500 ? C.red : C.green }); f.out(`<b>${f.fx(t)} tons a day.</b> ${t < 3000 ? 'Far too little. The city runs short of coal within weeks.' : t < 4500 ? 'Not enough yet. The black line marks what the city needs.' : t < 9000 ? 'Enough. The blockade is failing.' : 'More than enough. The real record, at Easter 1949, was about 13,000 tons in a day.'} A plane lands every ${f.fx(1440 / n, 1)} minutes, day and night.`); };
      f.slider({ l: 'Flights a day', min: 100, max: 1400, step: 50, v: 400, on: v => { n = v; go(); } }); f.choice({ l: 'Aircraft', o: ['C-47', 'C-54'], on: i => { big = i; go(); } }); go();
      f.loop(t => planes.forEach((p, i) => { const u = (t * (.05 + n / 9000) + i / 5) % 1, x = -20 + u * 400, y = 150 - Math.sin(u * Math.PI) * (70 + i * 8); f.set(p, { transform: `translate(${x} ${y}) scale(${big ? 1.25 : .9})` }); }));
    } });

  D('hi-cuba', { t: 'The Cuban Missile Crisis: how close to war?', k: 'dia', h: 230, at: at('containment', 1), c: 'The height of the line is a judgement about danger, not a measurement. Would you draw it differently?',
    draw(f) {
      const { C } = f, S = [['14 Oct', 3, 'A U-2 finds the missile sites.', 'The photographs show Soviet missiles in Cuba, about 90 miles from Florida.'], ['16–21 Oct', 5, 'Kennedy’s advisers argue.', 'Some want air strikes or an invasion. Kennedy chooses a naval blockade, which he calls a quarantine.'], ['22 Oct', 7, 'Kennedy tells the world.', 'He announces the quarantine on television and demands that the missiles go.'], ['24 Oct', 6, 'Soviet ships stop or turn back.', 'The first clash is avoided, but work on the missile sites goes on.'], ['27 Oct', 10, 'A U-2 is shot down.', 'The most dangerous day. Kennedy accepts Khrushchev’s first offer in public, and privately agrees to remove US missiles from Turkey.'], ['28 Oct', 2, 'Khrushchev agrees.', 'The missiles will leave Cuba. The US promises not to invade.']];
      const g = f.graph({ x: 30, y: 26, w: 430, h: 150, x0: 0, x1: 5, y0: 0, y1: 11 }); f.text(16, 18, 'Danger of war', { cls: 'sm b' }); g.line(S.map((s, i) => [i, s[1]]), { stroke: C.line }); const p = g.line([], { stroke: C.red, 'stroke-width': 3.4 }), d = f.circle(0, 0, 9, { fill: C.red, stroke: '#fff' }), t = f.text(0, 200, '', { al: 'middle', cls: 'b' });
      f.steps(S.map(s => [s[2], s[3]]), i => { f.set(p, { d: g.path(S.slice(0, i + 1).map((s, k) => [k, s[1]])) }); f.set(d, { cx: g.X(i), cy: g.Y(S[i][1]) }); f.set(t, { x: f.clamp(g.X(i), 46, 444) }); f.say(t, S[i][0]); });
    } });

  D('hi-satellites', { t: 'Hungary, Czechoslovakia, Poland: what was different?', k: 'dia', at: at('eastern-europe', 3), c: 'A 10-mark question often asks you to compare. Pick a row to compare all three.',
    draw(f) {
      const H = ['', 'Hungary 1956', 'Czechoslovakia 1968', 'Poland 1980–81'], R = [['Who led it', 'Students and workers; Nagy as prime minister', 'Dubček, the communist leader', 'Lech Wałęsa and the Solidarity trade union'], ['What they wanted', 'Several parties, Soviet troops out', '“Socialism with a human face”: less censorship', 'Free trade unions, better pay and conditions'], ['The Warsaw Pact', 'Nagy announced Hungary would leave', 'Dubček promised to stay', 'Solidarity did not demand to leave'], ['How it was stopped', 'Soviet tanks, 4 November', 'Warsaw Pact invasion, 20–21 August', 'Martial law under Jaruzelski, December 1981'], ['Resistance', 'Armed fighting; about 2,500 Hungarians killed', 'Mostly peaceful protest', 'Solidarity carried on underground'], ['Why it ended that way', 'Leaving the Pact was a step too far for Khrushchev', 'Brezhnev feared the ideas would spread', 'By 1989 Gorbachev would not send troops, and Solidarity won at the polls']];
      const o = f.el('div'); const go = i => { o.innerHTML = `<div class="lbl">${R[i][0]}</div><div class="two">${[1, 2, 3].map(k => `<div class="card"><b>${H[k]}</b><br>${R[i][k]}</div>`).join('')}</div>`; f.out(['Leadership came from below in Hungary and Poland, from inside the party in Czechoslovakia.', 'Hungary asked for the most.', 'This is the key difference between 1956 and 1968.', 'Only in Poland was the crackdown done by the country’s own army.', 'Hungarians fought; Czechs and Slovaks argued with the soldiers.', 'A strong conclusion: what changed by 1989 was Moscow.'][i]); };
      f.choice({ l: '', o: R.map(r => r[0]), on: go }); go(0);
    } });

  D('hi-aircraft', { t: 'Who could build more aircraft?', k: 'sim', h: 280, at: at('ww2', 3), c: 'All types of military aircraft built each year, rounded to the nearest hundred. Figures from John Ellis, The World War II Databook.',
    draw(f) {
      const { C } = f, Y = [1939, 1940, 1941, 1942, 1943, 1944], V = [['USA', [2.1, 6.1, 26.3, 47.8, 85.9, 96.3]], ['USSR', [10.4, 10.6, 15.7, 25.4, 34.2, 40.2]], ['Britain', [7.9, 15.0, 20.1, 23.7, 26.3, 26.5]], ['Germany', [8.3, 10.8, 11.8, 15.6, 25.5, 39.8]], ['Japan', [4.5, 4.8, 5.1, 8.9, 16.7, 28.2]]];
      const B = V.map((v, i) => { const y = 16 + i * 50 + (i > 2 ? 14 : 0); f.text(6, y + 22, v[0]); return [f.rect(92, y, 0, 34, { fill: i < 3 ? C.blue : C.orange, stroke: 'none', rx: 4 }), f.text(0, y + 22, '', {})]; });
      const go = y => { V.forEach((v, i) => { const x = v[1][y], w = Math.max(3, x / 97 * 306); f.set(B[i][0], { width: w }); f.set(B[i][1], { x: 100 + w }); f.say(B[i][1], f.fx(x * 1000)); }); const s = a => a.reduce((n, v) => n + v[1][y], 0), a = s(V.slice(0, 3)), b = s(V.slice(3)); f.out(`<b>${Y[y]}:</b> these three Allies built about <b>${f.fx(a / b, 1)} times</b> as many aircraft as Germany and Japan together. ${y < 2 ? 'The USA is not yet at war.' : y === 2 ? 'The USSR joins in June and the USA in December.' : 'American factories, out of reach of bombers, make the difference.'}`); };
      f.slider({ l: 'Year', min: 0, max: 5, v: 0, fmt: v => Y[v], on: go }); go(0);
    } });
})(typeof window !== 'undefined' ? window : globalThis);

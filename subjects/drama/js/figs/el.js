/* Fresh Drama figures: elements of practical drama (format in js/fig.js). */
(function (F) {
  'use strict';
  F.def('el-curve', { t: 'Shape the tension of The Last Ferry', k: 'sim', h: 330,
    c: 'Drag the five points up and down to decide how tense each stage should feel. A model to think with, not a rule: many great plays break this shape.',
    draw(f) {
      const C = f.C, N = ['Exposition', 'Rising\naction', 'Climax', 'Falling\naction', 'Resolution'], L = ['Nell waits', 'Idris arrives', 'The truth', 'The ticket', 'The clock'], v = [2, 5, 9.5, 6, 3], X = i => 80 + i * 122, Y = t => 236 - t * 19;
      f.rect(0, 0, 640, 330, { fill: C.paper, stroke: 'none' });
      [0, 5, 10].forEach(t => f.line(44, Y(t), 612, Y(t), { stroke: C.faint }));
      f.text(44, 30, 'Tension', { cls: 'sm mute' });
      const area = f.path('', { fill: 'rgba(240,166,58,.22)', stroke: 'none' }), line = f.path('', { stroke: C.plum, 'stroke-width': 3.5 });
      N.forEach((n, i) => { f.text(X(i), 262, n, { al: 'middle', cls: 'sm b' }); f.text(X(i), 312, L[i], { al: 'middle', cls: 'sm mute' }); });
      const say = () => {
        const top = v.indexOf(Math.max(...v)), flat = Math.max(...v) - Math.min(...v) < 2.5;
        f.out(flat ? '<b>Flat.</b> With so little change, the audience has nothing to wait for. Add contrast.' : v[0] > 7 ? '<b>A very tense opening.</b> Exciting, but there is little room left to build. You would need a release early on.' : top === 2 ? '<b>A classic shape.</b> It climbs to the climax and then lets the audience breathe.' : top === 4 ? '<b>It ends at its highest point.</b> That is a cliffhanger: the audience leaves with the question.' : top === 0 ? '<b>The best is over first.</b> Interest will fall unless something new is discovered.' : top === 1 ? '<b>An early peak.</b> The climax will feel smaller than what came before it.' : '<b>A late peak.</b> The surprise comes after the argument, when the clock’s secret is told. That can work well here.');
      };
      const upd = () => { const P = v.map((t, i) => [X(i), Y(t)]), d = f.smooth(P); f.set(line, { d }); f.set(area, { d: d + `L${X(4)} ${Y(0)}L${X(0)} ${Y(0)}Z` }); dots.forEach((e, i) => f.set(e, { cx: X(i), cy: Y(v[i]) })); say(); };
      const dots = v.map((t, i) => { const e = f.circle(0, 0, 13, { fill: C.amber, stroke: '#fff', 'stroke-width': 3 }); f.drag(e, { label: 'Tension at the ' + N[i].replace('\n', ' '), on: (x, y) => { v[i] = f.clamp((236 - y) / 19, 0, 10); upd(); }, key: (dx, dy) => { v[i] = f.clamp(v[i] - dy * .5, 0, 10); upd(); } }); return e; });
      upd();
    } });

  F.def('el-status', { t: 'Status: change the body, change the power', k: 'sim', h: 330,
    c: 'Set each person’s status from 1 (lowest) to 10 (highest). Watch the spine, the head, the feet and the space they take.',
    draw(f) {
      const st = [8, 3], L = f.lerp; f.room(262, 'e');
      const g = f.g(), tag = [f.text(190, 318, '', { al: 'middle', cls: 'b w' }), f.text(450, 318, '', { al: 'middle', cls: 'b w' })];
      const body = (k, x, d, s, o) => k.man(x, Object.assign({ y: 292, s: 1.45, d, p: { t: L(32, -8, s), h: L(38, -12, s), a: s > .62 ? [[-46, 34], [-42, 40]] : s < .38 ? [[34, 84], [40, 92]] : [[-6, 6], [8, 14]], l: [[L(2, -14, s), L(-16, -12, s)], [L(20, 16, s), L(-10, 12, s)]] } }, o));
      const upd = () => {
        f.scene(g, k => { k.beam(200, 200, 90, k.K.cream, .16 + st[0] * .03, 292); k.beam(440, 440, 90, k.K.cream, .16 + st[1] * .03, 292); body(k, 190, 1, (st[0] - 1) / 9, { top: k.K.red, leg: k.K.dark, skin: k.K.skin[1] }); body(k, 450, -1, (st[1] - 1) / 9, { top: k.K.teal, leg: '#1f343a', skin: k.K.skin[3], cut: 'bob' }); }); f.say(tag[0], 'A · ' + st[0]); f.say(tag[1], 'B · ' + st[1]);
        const d = st[0] - st[1], hi = d > 0 ? 'A' : 'B', lo = d > 0 ? 'B' : 'A';
        f.out(Math.abs(d) <= 1 ? (st[0] > 6 ? '<b>Equals, both high.</b> Nobody will give way. This is the start of a fight, or a deal.' : st[0] < 4 ? '<b>Equals, both low.</b> Each waits for the other. This can be tender, or very funny.' : '<b>Equals.</b> They can be honest with each other.') : Math.abs(d) >= 6 ? `<b>${hi} dominates.</b> ${hi} takes up space with a lifted chest; ${lo} folds in and looks down. If ${lo} suddenly straightens up, the whole audience will notice.` : `<b>${hi} has the edge.</b> ${lo} has given away a little height and a little space, and could win it back with one good line.`);
      };
      ['A', 'B'].forEach((n, i) => f.slider({ l: 'Status of ' + n, min: 1, max: 10, v: st[i], on: v => { st[i] = v; upd(); } })); upd();
    } });

  F.def('el-prox', { t: 'Proxemics: move them apart, bring them close', k: 'sim', h: 270,
    c: 'Drag the figure in teal. The distances are Edward T. Hall’s four zones, as approximate averages; comfortable distance varies between cultures.',
    draw(f) {
      const C = f.C, x0 = 110, K = 108; let d = 2.4, face = 0;   // K px a metre
      f.rect(0, 0, 640, 270, { fill: C.wall, stroke: 'none' });
      [[3.6, 5, '#e6d9ea', 'Public'], [1.2, 3.6, '#dcc7e3', 'Social'], [.45, 1.2, '#cfa9d6', 'Personal'], [0, .45, '#c98aa6', 'Intimate']].forEach(z => { f.rect(x0 + z[0] * K, 205, (z[1] - z[0]) * K, 26, { fill: z[2], stroke: '#fff' }); });
      [['Intimate', -.05, 256], ['Personal', .95, 256], ['Social', 2.4, 256], ['Public', 4.2, 256]].forEach(z => f.text(x0 + z[1] * K, z[2], z[0], { al: 'middle', cls: 'sm b' }));
      const A = f.g(), Bg = f.g(), Bf = f.g({}, Bg); f.rect(-34, 40, 68, 170, { fill: 'transparent', stroke: 'none' }, Bg);
      f.scene(A, k => k.man(x0 - 16, { pose: 'still', y: 204, s: .98, top: k.K.plum, leg: k.K.dark, skin: k.K.skin[1], cut: 'bun' })); const B = { g: Bg }, turn = () => f.scene(Bf, k => k.man(0, { pose: 'still', d: face ? 1 : -1, y: 204, s: .98, top: k.K.teal, leg: '#1f343a', skin: k.K.skin[3] })), ln = f.line(0, 48, 0, 48, { stroke: C.ink2, 'stroke-dasharray': '4 4' }), tx = f.text(0, 38, '', { al: 'middle', cls: 'b' });
      const S = [['Intimate zone', 'They love each other, or one of them is threatening the other. The face and the hands decide which.', 'So close, and one has turned away. The audience will want to know why.'], ['Personal zone', 'Friends, or people who trust each other. Easy conversation.', 'Near enough to touch, but one of them will not look. Something is being kept back.'], ['Social zone', 'Colleagues or strangers. For a brother and sister this distance already says that something is wrong.', 'Polite distance, turned away: one of them has decided the conversation is over.'], ['Public zone', 'One of them is making a speech, or they can hardly bear to share the room.', 'As far apart as the stage allows. The empty floor between them becomes the subject of the scene.']];
      const upd = () => { const x = x0 + d * K + 19; f.set(B.g, { transform: `translate(${x} 0)` }); f.set(ln, { x1: x0, x2: x - 19 }); f.set(tx, { x: f.clamp((x0 + x - 19) / 2, 60, 560) }); f.say(tx, f.fx(d, 1) + ' m'); const z = S[d <= .45 ? 0 : d <= 1.2 ? 1 : d <= 3.6 ? 2 : 3]; f.out(`<b>${z[0]}.</b> ${z[1 + face]}`); };
      f.drag(B.g, { label: 'Distance between them', on: x => { d = f.clamp((x - 19 - x0) / K, 0, 4.6); upd(); }, key: dx => { d = f.clamp(d + dx * .1, 0, 4.6); upd(); } });
      f.choice({ l: 'The figure in teal', o: ['faces them', 'faces away'], on: i => { face = i; turn(); upd(); } }); turn(); upd();
    } });

  F.def('el-subtext', { t: 'Two words, five meanings', k: 'sim', h: 330,
    c: 'The line never changes. Choose what the speaker is really thinking, then say it aloud that way yourself.',
    draw(f) {
      f.room(262, 'e'); const g = f.g(), C = f.C, tx = f.text(320, 40, '“Go, then.”', { al: 'middle', cls: 'lg w' }), th = f.text(320, 68, '', { al: 'middle', cls: 'w' });
      const M = [['Please stay', '(Please do not leave me.)', 'low', 'back', 'Quiet, with a <b>pause</b> before “then”. The eyes go to the floor, not the door. We hear permission and see a plea.'],
        ['I am furious', '(You always do this.)', 'point', 'back', 'Clipped and <b>hard on “Go”</b>. The arm shoots out to the door. The other person is pushed out by the voice.'],
        ['I am happy for you', '(You will be brilliant.)', 'open', 'stand', 'Warm, <b>rising</b> on “then”, with open arms. The same words are now a blessing.'],
        ['I dare you', '(You will not get past the gate.)', 'proud', 'back', 'Slow and amused. The chin lifts, and the speaker <b>does not move</b> out of the way.'],
        ['I do not care', '(I care so much that I cannot look.)', 'fold', 'plead', 'Flat, with <b>no colour at all</b>, already turning away. The audience does not believe a word of it.']];
      const upd = i => { const m = M[i]; f.say(th, m[1]); f.scene(g, k => { k.beam(250, 250, 110, k.K.cream, .34, 292); k.man(236, { pose: m[2], d: i === 4 ? -1 : 1, y: 290, s: 1.25, top: k.K.red, leg: k.K.dark, skin: k.K.skin[1] }); k.man(430, { pose: m[3], d: -1, y: 290, s: 1.25, top: k.K.teal, leg: '#1f343a', skin: k.K.skin[3], cut: 'bob' }); }); f.out(`<b>${m[0]}.</b> ${m[4]}`); };
      f.choice({ l: 'Really thinking', o: M.map(m => m[0]), on: upd }); upd(0);
    } });

  F.def('el-body', { t: 'Build a body', k: 'sim', h: 340,
    c: 'Three controls change the whole person. Find someone who has just had bad news, then someone who thinks they own the building.',
    draw(f) {
      f.room(276, 'e'); const g = f.g(), v = { s: 60, a: 45, w: 30 }; const L = f.lerp;
      const upd = () => { const s = v.s / 100, a = v.a / 100, w = v.w / 100, t = L(34, -9, s);
        f.scene(g, k => { k.beam(320, 320, 120, k.K.amber, .36, 304); k.man(320, { y: 304, s: 1.7, top: k.K.red, leg: k.K.dark, skin: k.K.skin[2], p: { t, h: L(38, -12, s), a: [[L(20, -96, a), L(100, -124, a)], [L(24, 96, a), L(112, 124, a)]], l: [[L(4, -34, w) - (1 - s) * 2, L(-14, -36, w)], [L(6, 34, w) + (1 - s) * 12, L(-10, 30, w) - (1 - s) * 10]] } }); });
        const spine = s < .35 ? 'collapsed' : s > .75 ? 'lifted' : 'neutral', arm = a < .3 ? 'closed' : a > .7 ? 'open' : 'loose', st = w < .3 ? 'narrow' : w > .65 ? 'wide' : 'easy';
        f.out(`<b>${s < .35 && a < .3 ? 'Protecting themselves.' : s > .75 && a > .7 ? 'Owns the room.' : s > .75 && a < .3 ? 'Proud, and hiding something.' : s < .35 && a > .7 ? 'Asking for help, or giving up.' : s < .35 ? 'Tired, old or ashamed.' : s > .75 && w > .65 ? 'Ready for a fight, or for applause.' : w > .65 ? 'Settled. This person will not be moved.' : w < .3 && s > .75 ? 'Formal, and trying to be correct.' : 'An everyday body. Now change one thing.'}</b> In exam words: a ${spine} spine, ${arm} arms and ${st === 'easy' ? 'an' : 'a'} ${st} stance.`); };
      f.slider({ l: 'Spine', min: 0, max: 100, v: v.s, fmt: x => x < 35 ? 'collapsed' : x > 75 ? 'lifted' : 'neutral', on: x => { v.s = x; upd(); } });
      f.slider({ l: 'Arms', min: 0, max: 100, v: v.a, fmt: x => x < 30 ? 'closed' : x > 70 ? 'open' : 'loose', on: x => { v.a = x; upd(); } });
      f.slider({ l: 'Stance', min: 0, max: 100, v: v.w, fmt: x => x < 30 ? 'narrow' : x > 65 ? 'wide' : 'easy', on: x => { v.w = x; upd(); } }); upd();
    } });

  F.def('el-pace', { t: 'Set the pace of five lines', k: 'sim', h: 300,
    c: 'Five lines from <em>The Last Ferry</em> (60 to 66). Change how fast the cues are picked up, and where the one long pause goes. Press Play to run them.',
    draw(f) {
      const C = f.C, L = [['NELL', 'Where is it?', 1.1], ['IDRIS', 'I gave up everything to...', 1.9], ['NELL', 'Finish it.', .9], ['IDRIS', 'No.', .6], ['NELL', 'You gave up everything.', 1.7]]; let gap = .6, at = 2; f.rect(0, 0, 640, 300, { fill: C.paper, stroke: 'none' });
      const g = f.g(), head = f.line(0, 16, 0, 270, { stroke: C.bad, 'stroke-width': 2.5 }), big = f.text(320, 288, '', { al: 'middle', cls: 'b' }); let T = [], tot = 1, X = t => 30 + t / tot * 580;
      const upd = () => { let t = 0; T = L.map((l, i) => { if (i) t += i === at ? 2.5 : gap; const a = t; t += l[2]; return [a, t]; }); tot = t; f.clear(g);
        L.forEach((l, i) => { const y = 24 + i * 48, a = X(T[i][0]), b = X(T[i][1]); if (i) { const p = X(T[i - 1][1]); f.rect(p, y - 10, a - p, 44, { fill: i === at ? 'rgba(240,166,58,.35)' : C.faint, stroke: 'none' }, g); if (i === at) f.text((p + a) / 2, y + 18, 'pause', { al: 'middle', cls: 'sm b' }, g); }
          f.rect(a, y, b - a, 26, { fill: l[0] === 'NELL' ? C.teal : C.plum, stroke: 'none', rx: 5 }, g); f.text(a > 330 ? b : b + 8, a > 330 ? y + 43 : y + 18, l[1], { al: a > 330 ? 'end' : 'start', cls: 'sm' }, g); });
        f.out(`<b>${f.fx(tot, 1)} seconds.</b> ${gap < .25 && at ? 'Tight cues, then one held silence: the pause lands like a blow, because nothing else waits.' : gap < .25 ? 'Fast all the way. Exciting for a moment, but the audience is given no time to understand.' : gap > 1.2 ? 'Every line waits, so no single pause means anything. This is what “dragging” feels like.' : at === 1 ? 'The pause falls before “I gave up everything to...”. We watch Idris decide to say it.' : at === 2 ? 'The pause falls where the script puts it, after he stops. We finish the sentence for him before Nell speaks.' : at === 3 ? 'He takes a long time to refuse. For a moment we think he will tell her.' : at === 4 ? 'Nell takes in his “No” before she answers. The next line will be quieter, or much louder.' : 'An even rhythm: clear, but nothing stands out yet.'}`); };
      f.slider({ l: 'Gap between lines', min: 0, max: 1.6, step: .1, v: gap, u: 's', on: v => { gap = v; upd(); } }); f.choice({ l: 'Long pause before', o: ['none', 'line 2', 'line 3', 'line 4', 'line 5'], v: at, on: i => { at = i; upd(); } }); upd();
      f.loop(t => { const q = t % (tot + 1.2), i = T.findIndex(x => q >= x[0] && q <= x[1]); f.set(head, { x1: X(Math.min(q, tot)), x2: X(Math.min(q, tot)) }); f.say(big, i < 0 ? (q > tot ? '' : '...') : `${L[i][0]}: ${L[i][1]}`); });
    } });

  F.def('el-focus', { t: 'Pull the audience’s eye', k: 'sim', h: 320,
    c: 'Tap anyone to make them the one the audience should watch, then choose how they differ from the rest.',
    draw(f) {
      f.room(214, 'e'); const g = f.g(), hit = f.g(), X = [70, 154, 238, 322, 406, 490, 574]; let who = 4, how = 0, sp = null;
      const H = [['Still', 'Everybody moves and one person stops. <b>Stillness</b> is the cheapest spotlight there is.'], ['Moving', 'Everybody freezes and one person moves. The eye cannot help following.'], ['Higher', 'A <b>level</b> of their own. Standing on a block, they own the picture.'], ['Turned away', 'The only back in a row of faces. We want to know why.'], ['Lit', 'A special picks them out. It works, but it needs a lantern. Which of the others needs nothing?'], ['No contrast', 'Everyone is the same, so the eye wanders. <b>Nobody has focus.</b>']];
      const upd = () => { f.scene(g, k => X.forEach((x, i) => { const me = i === who && how < 5, y = 262 + (i % 2) * 22; if (me && how === 4) k.beam(x, x, 44, k.K.cream, .62, y + 2); if (me && how === 2) k.block(x - 26, y - 42, 52, 46, '#8a4a63', 10);
          k.man(x, { y: me && how === 2 ? y - 44 : y, s: 1, d: me && how === 3 ? -1 : 1, pose: how === 0 ? (me ? 'still' : i % 2 ? 'run' : 'walk') : how === 1 ? (me ? 'run' : 'still') : 'still', top: me ? k.K.amber : ['#7b5469', '#6d4a5e'][i % 2], leg: me ? '#6b3f12' : '#3a2434', skin: k.K.skin[i % 5] }); }));
        const p = who === 3 ? ' In the centre they are stronger still.' : who === 0 || who === 6 ? ' At the edge the contrast has to work harder.' : ''; f.out(`<b>${H[how][0]}.</b> ${H[how][1]}${how < 5 ? p : ''}`); };
      X.forEach((x, i) => { const r = f.rect(x - 40, 110, 80, 200, { fill: 'transparent', stroke: 'none', tabindex: 0, role: 'button', 'aria-label': 'Person ' + (i + 1) }, hit); r.style.cursor = 'pointer'; const go = () => { who = i; upd(); }; r.addEventListener('click', go); r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); });
      f.choice({ l: 'The one is', o: H.map(h => h[0].toLowerCase()), on: i => { how = i; upd(); } }); upd();
    } });

  F.def('el-tension', { t: 'One door, four kinds of tension', k: 'sim', h: 330,
    c: 'The set is the same each time: a person and a door. Only what the audience knows has changed.',
    draw(f) {
      f.room(262, 'e'); const g = f.g();
      const M = [['Task', 'The door is locked, the water is rising, and there are nine keys on the ring.', 'A job to do and a chance of failing. Build it with <b>time</b>: a clock, a count, a hand that slips.', 0],
        ['Relationships', 'The person on the other side is her brother. They have not spoken for six years.', 'It lives <b>between</b> people. Build it with distance, silence and what they avoid saying.', 1],
        ['Surprise', 'She laughs, reaches for the handle, and it opens before she touches it.', 'A sudden shock. Build it with <b>calm just before</b>; it is strong, but it fades fast.', 2],
        ['Mystery', 'Every night at this time, somebody knocks three times. There is never anybody there.', 'A question with no answer yet. Build it with <b>hints</b>, and give the answer late.', 3]];
      const upd = i => { const m = M[i]; f.scene(g, k => { const K = k.K; k.rect(400, 74, 104, 190, '#1a0c18', 2); if (i === 2) { k.path('M414 84h76v180h-76z', K.amber); k.path('M414 84L380 70V278L414 264Z', '#5b2b30'); k.path('M414 264h76L380 330H230Z', K.amber, 'opacity=".4"'); } else { k.rect(410, 84, 84, 180, '#5b2b30', 2); k.dot(422, 178, 4, K.gold); if (i === 3) k.line('M410 263H494', K.cream, 4); if (i === 0) { k.path('M340 292Q440 280 640 290V330H300Z', K.blue, 'opacity=".55"'); k.path('M414 262h76l60 34H380z', K.blue, 'opacity=".5"'); } }
          if (i === 1) k.man(556, { pose: 'plead', d: -1, y: 296, s: 1.3, top: K.leaf, leg: '#33401f', skin: K.skin[1] }); k.beam(260, 280, 80, K.cream, .3, 298);
          k.man(i === 1 ? 236 : i === 3 ? 262 : 322, { pose: ['reach', 'fold', 'back', 'still'][i], d: i === 1 ? -1 : 1, y: 296, s: 1.3, top: K.red, leg: K.dark, skin: K.skin[3], cut: 'bob', skirt: 1, held: i ? null : p => `<circle cx="${p[0] + 6}" cy="${p[1] + 9}" r="7" fill="none" stroke="${K.gold}" stroke-width="2.4"/><path d="M${p[0] + 4} ${p[1] + 16}v11M${p[0] + 9} ${p[1] + 16}l4 10" stroke="${K.gold}" stroke-width="3"/>` }); if (i === 3) [0, 1, 2].forEach(n => k.line(`M${520 + n * 14} ${150 - n * 10}q8 ${16 + n * 8} 0 ${32 + n * 18}`, K.amber, 4)); });
        f.out(`<b>Tension of ${['the task', 'relationships', 'surprise', 'mystery'][i]}.</b> ${m[1]}<br>${m[2]}`); };
      f.choice({ l: 'Tension of', o: ['the task', 'relationships', 'surprise', 'mystery'], on: upd }); upd(0);
    } });

  F.def('el-style', { t: 'One moment, five styles', k: 'sim', h: 330,
    c: 'The moment: a soldier comes home and finds the house empty. The story is the same each time. The rules of the stage are not.',
    draw(f) {
      f.room(262, 'e'); const g = f.g();
      const M = [['Naturalism', 'A real kitchen. He puts down his bag, touches a cold teapot and says nothing. <b>We watch as if through a missing wall.</b>'], ['Epic theatre', 'A placard reads THE WAR IS OVER. NOBODY TOLD THE HOUSE. He turns and asks us who should pay. <b>We are kept thinking.</b>'], ['Melodrama', 'Music swells. He falls to his knees, arms wide, while the villain laughs in the doorway. <b>Feeling is huge and clear.</b>'], ['Farce', 'He is in the wrong house. Three doors, two hiding neighbours and a goat. <b>Speed and panic.</b>'], ['Physical theatre', 'No set. Three bodies are the table, the door and the empty bed, and they fall apart when he touches them. <b>Bodies tell it.</b>']];
      const sol = { top: '#6f7a4a', leg: '#4d5533', hat: 'cap', hatc: '#4d5533' };
      const upd = i => { f.scene(g, k => { const K = k.K, man = (x, o) => k.man(x, Object.assign({ y: 298, s: 1.25 }, o)); if (i !== 4) k.beam(300, 300, 130, i === 2 ? K.red : K.cream, .34, 298);
          if (i === 0) { k.rect(400, 96, 90, 80, '#0f1830', 2); k.line('M400 96h90v80h-90zM445 96v80M400 136h90', K.wood2, 6); k.table(430, 170, '#a06b42', 62, 298); k.path('M400 231q-2 -24 20 -24t20 24zM440 218q14 -4 16 6M400 222l-14 -8', K.teal, `stroke="${K.teal}" stroke-width="5"`); k.dot(420, 204, 3.6, K.teal); man(250, Object.assign({}, sol, { pose: 'hold', p: { h: 14 } })); k.path('M180 298q-2 -26 26 -26t26 26z', '#4d5533'); }
          if (i === 1) { man(270, Object.assign({}, sol, { pose: 'open' })); k.line('M430 298V120', K.wood, 6); k.rect(352, 78, 170, 72, K.white, 3); k.line('M368 98h138M368 114h120M368 130h84', K.red, 6); man(470, { pose: 'fold', d: -1, top: K.dark, leg: K.dark, skin: K.skin[4] }); }
          if (i === 2) { k.rect(440, 84, 100, 180, '#1a0c18', 2); man(270, Object.assign({}, sol, { pose: 'kneel', p: { t: -8, h: -22, a: [[-80, -110], [100, 124]] } })); k.man(492, { pose: 'proud', d: -1, y: 280, s: 1.25, top: K.dark, leg: K.dark, skin: K.skin[0], hat: 'bowler' }); k.path('M476 170L452 280H526L506 170Z', '#7a2231', 'opacity=".85"'); }
          if (i === 3) { [90, 270, 450].forEach((x, n) => { k.rect(x, 90, 92, 174, ['#c8414f', '#3fa3a6', '#d9a441'][n], 2); k.dot(x + 78, 180, 4, K.white); }); k.path('M96 96h40v168H96z', '#1a0c18'); k.man(124, { pose: 'still', y: 266, s: 1.1, top: K.plum, leg: K.dark, skin: K.skin[3], cut: 'bun', shade: false }); man(330, Object.assign({}, sol, { pose: 'run' })); k.man(500, { pose: 'curl', d: -1, y: 298, s: 1.1, top: K.white, leg: K.blue, skin: K.skin[1] }); k.path('M404 298v-22h-6l-8 -14l8 -8l10 6h36l6 -6v44h-6v-20h-30v20z', '#efe6d8'); }
          if (i === 4) { k.beam(320, 320, 220, K.blue, .3, 298); man(286, Object.assign({}, sol, { pose: 'reach', p: { h: 10 } })); man(400, { pose: 'fours', top: K.white, leg: '#c9b8c4', skin: K.skin[2], sw: 40 }); man(500, { pose: 'arch', d: -1, top: K.white, leg: '#c9b8c4', skin: K.skin[4] }); man(150, { pose: 'curl', top: K.white, leg: '#c9b8c4', skin: K.skin[0], cut: 'bun' }); } });
        f.out(`<b>${M[i][0]}.</b> ${M[i][1]}`); };
      f.choice({ l: 'Play it as', o: M.map(m => m[0]), on: upd }); upd(0);
    } });

  F.def('el-limits', { t: 'Solve it with what you have', k: 'sim', h: 200,
    c: 'Four real constraints. Choose an answer to each and see what it gives the audience.',
    draw(f) {
      const g = f.room(152, 'e'), pic = f.g(); let p = 0, a = 0;
      const P = [['Three actors, nine roles', [['Cut six roles', 'You save trouble and lose the crowd that made the hero lonely. Cut only what the story can spare.'], ['Multi-role', 'A hat, a voice and a walk for each. <b>The audience enjoys the change</b>, and nobody is confused if each has one clear sign.'], ['Read the others aloud', 'A voice from offstage can work for one role. For six it becomes radio.']]],
        ['No theatre lights', [['Leave it as it is', 'Then nothing is hidden and nothing is chosen. You can do better for free.'], ['Torches and a lamp', 'Hand-held light, moved by the cast. <b>Shadows, focus and mood</b>, with the actors in control.'], ['Paint the shadows on', 'Expressionist, if the whole piece is. Odd if it is the only painted thing.']]],
        ['A flood on stage', [['Real water', 'Wet floor, live cables, a slipping cast. <b>Unsafe</b>, and hard to dry before the next scene.'], ['Describe it', 'Cheap and possible, but the audience is told and does not feel it.'], ['Blue cloth and sound', 'Long silk pulled by two people, with a rising roar. <b>Everyone sees a flood</b>, and it folds away in seconds.']]],
        ['Audience on three sides', [['Play to the front', 'Two thirds of the audience watch the side of your head.'], ['Keep turning', 'Better, but turning with no reason looks like a fashion show.'], ['Move for a reason, on diagonals', 'Diagonals open a face to most of the seats. <b>Give each move a motive</b> and nobody notices the technique.']]]];
      const upd = () => { f.scene(pic, k => { const K = k.K, m = (x, o) => k.man(x, Object.assign({ y: 186, s: .92 }, o)); k.beam(320, 320, 170, p === 1 && a === 0 ? '#777777' : K.cream, .3, 186);
            if (p === 0) { [230, 320, 410].forEach((x, i) => m(x, { pose: ['proud', 'low', 'open'][i], top: [K.red, K.teal, K.amber][i], skin: K.skin[i], hat: a === 1 ? ['crown', 'bowler', 'cap'][i] : null })); if (a === 1) k.fade(.4, () => [176, 275, 364, 465].forEach((x, i) => m(x, { pose: 'stand', shadow: '#1a0c18', shade: false }))); }
            if (p === 1) { m(320, { pose: 'still', top: K.white, skin: K.skin[1] }); if (a === 1) { [-1, 1].forEach(d => { k.path(`M${320 + d * 112} 118L${320 + d * 10} 60V170Z`, K.amber, 'opacity=".5"'); m(320 + d * 132, { pose: 'reach', d: -d, top: K.dark, skin: K.skin[3] }); }); } if (a === 2) k.path('M330 186L470 60L520 60L400 186Z', '#160a16'); }
            if (p === 2) { m(320, { pose: 'up', top: K.red, skin: K.skin[2] }); if (a === 0) k.path('M120 176Q230 164 320 174T520 172V200H120Z', K.blue, 'opacity=".75"'); if (a === 1) k.bubble(360, 20, 110, 44, K.white, 1, 2); if (a === 2) { m(150, { pose: 'pull', top: K.white, skin: K.skin[0] }); m(490, { pose: 'pull', d: -1, top: K.white, skin: K.skin[4] }); k.path('M176 142Q250 110 320 138T464 142L470 188Q380 172 320 186T170 188Z', K.blue); } }
            if (p === 3) { m(320, { pose: a === 0 ? 'stand' : a === 1 ? 'back' : 'walk', top: K.leaf, skin: K.skin[1] }); [[150, 0], [170, 24], [490, 0], [470, 24]].forEach(q => { k.dot(q[0], 142 + q[1], 9, '#1a0c18'); k.oval(q[0], 160 + q[1], 14, 10, '#1a0c18'); }); if (a === 2) k.line('M250 192L390 170', K.amber, 4, 'stroke-dasharray="2 10"'); } });
        const q = P[p][1][a]; f.out(`<b>${q[0]}.</b> ${q[1]}`); };
      f.choice({ l: 'Problem', o: P.map(x => x[0]), on: i => { p = i; sol.el.querySelectorAll('button').forEach((b, n) => { b.textContent = P[p][1][n][0]; }); sol.set(0); } });
      const sol = f.choice({ l: 'Solution', o: P[0][1].map(x => x[0]), on: i => { a = i; upd(); } }); upd();
    } });
})(typeof window !== 'undefined' ? window.DramaFig : globalThis.DramaFig);

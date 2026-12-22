/* Fresh Drama figures: performance skills (format in js/fig.js). The voice is the device's own (speechSynthesis), and speaks only when Say it is pressed. */
(function (F) {
  'use strict';
  F.def('pf-voice', { t: 'One line, many meanings', k: 'sim', h: 250,
    c: 'Change the controls, then press Say it to hear a rough version in your device’s voice. A machine cannot act: listen for the pace, pitch and pause, then say it better yourself.',
    draw(f) {
      const C = f.C, words = ['You', 'let', 'her', 'miss', 'it']; let pitch = 5, pace = 5, vol = 7, pause = 0, em = 3;
      f.rect(0, 0, 640, 250, { fill: C.paper, stroke: 'none' }); const g = f.g();
      const upd = () => {
        f.clear(g); const step = 66 + (10 - pace) * 5.5, gap = pause * 26, tot = step * 4 + gap, x0 = 320 - tot / 2;
        words.forEach((w, i) => { const x = x0 + i * step + (i >= 3 ? gap : 0), big = i === em, h = (12 + vol * 7) * (big ? 1.35 : 1), y = 158 - pitch * 9 - (big ? 10 : 0);
          f.rect(x - 24, y - h / 2, 48, h, { fill: big ? C.amber : '#d9c3e2', stroke: 'none', rx: 14 }, g); f.text(x, 222, w, { al: 'middle', cls: big ? 'lg b' : 'lg' }, g);
          if (i === 3 && pause) f.text(x - step / 2 - gap / 2, 222, pause > 2 ? '//' : '/', { al: 'middle', cls: 'lg', fill: C.rose }, g); });
        f.text(20, 26, 'High', { cls: 'sm mute' }, g); f.text(20, 196, 'Low', { cls: 'sm mute' }, g);
        const who = ['“You” points the finger: not the weather, not bad luck.', '“Let” is the accusation. You could have stopped it.', '“Her” thinks of the mother first.', '“Miss” is the loss itself.', '“It” is flat and cold, as if naming the boat were too much.'][em];
        const how = pace < 4 && vol < 5 ? 'Slow and quiet: shock, or anger held tightly in.' : pace > 7 && vol > 6 ? 'Fast and loud: it bursts out before she can think.' : pitch > 7 ? 'High: close to tears.' : pitch < 3 ? 'Low: controlled, and more dangerous.' : 'Even: she is still taking it in.';
        f.out(`<b>Stress on “${words[em]}”.</b> ${who} ${how}${pause ? ' The pause makes the audience wait for the word.' : ''}`);
      };
      f.slider({ l: 'Pitch', min: 1, max: 10, v: pitch, on: v => { pitch = v; upd(); } }); f.slider({ l: 'Pace', min: 1, max: 10, v: pace, on: v => { pace = v; upd(); } });
      f.slider({ l: 'Volume', min: 1, max: 10, v: vol, on: v => { vol = v; upd(); } }); f.slider({ l: 'Pause before “miss”', min: 0, max: 4, v: pause, on: v => { pause = v; upd(); }, fmt: v => v ? v * .5 + ' s' : 'none' });
      f.choice({ l: 'Stress', o: words, v: em, on: i => { em = i; upd(); } });
      const sp = window.speechSynthesis; let t = 0;
      if (sp && window.SpeechSynthesisUtterance) {
        f.btn('Say it', () => { sp.cancel(); clearTimeout(t); const say = s => { const u = new SpeechSynthesisUtterance(s); u.lang = 'en-GB'; u.rate = .5 + pace * .11; u.pitch = .35 + pitch * .14; u.volume = .25 + vol * .075; sp.speak(u); };
          say(words.slice(0, 3).join(' ')); if (pause) t = setTimeout(() => say('miss it'), 900 + (10 - pace) * 60 + pause * 500); else { sp.cancel(); say(words.join(' ')); } });
        f.done(() => { clearTimeout(t); sp.cancel(); });
      }
      upd();
    } });

  F.def('pf-effort', { t: 'Eight ways to move', k: 'sim', h: 330,
    c: 'Rudolf Laban described every action by its weight, its timing and its path. Set the three, see which of his eight efforts you have made, then do it with your whole arm.',
    draw(f) {
      f.room(262, 'p'); const g = f.g(), nm = f.text(490, 60, '', { al: 'middle', cls: 'lg w' }), v = [1, 1, 1];   // strong, sudden, direct
      const E = { '111': ['Punch', 'an order, a slammed door, a decision'], '101': ['Press', 'pushing a car, or holding back anger'], '110': ['Slash', 'losing control, sweeping a table clear'], '100': ['Wring', 'grief, pain, a body twisted by worry'], '011': ['Dab', 'a neat, precise person, or nerves'], '001': ['Glide', 'calm, grace, somebody with total control'], '010': ['Flick', 'brushing off a comment, showing off'], '000': ['Float', 'a dream, a ghost, a person who is not listening'] };
      const upd = () => { const e = E[v.join('')]; f.say(nm, e[0]); f.out(`<b>${e[0]}: ${v[0] ? 'strong' : 'light'}, ${v[1] ? 'sudden' : 'sustained'}, ${v[2] ? 'direct' : 'indirect'}.</b> It could show ${e[1]}.`); };
      const frame = t => { const T = v[1] ? 1.5 : 4, q = (t % T) / T, s = v[1] ? (q < .55 ? 0 : q < .68 ? (q - .55) / .13 : q < .85 ? 1 : 1 - (q - .85) / .15) : (1 - Math.cos(q * 6.283)) / 2, wob = v[2] ? 0 : Math.sin(q * 12.566) * (v[1] ? 26 : 34);
        const up = f.lerp(-30, 92, s) + wob, fo = f.lerp(110, 92, s) + wob * 1.4, str = v[0]; const K = window.DramaScene ? 1 : 0; if (!K) return;
        f.scene(g, k => { k.beam(260, 260, 130, str ? k.K.amber : k.K.blue, .36, 292); k.man(250, { y: 292, s: 1.55, top: str ? k.K.red : '#c9d6ee', leg: str ? k.K.dark : '#4a5a80', skin: k.K.skin[2], p: { t: str ? f.lerp(-6, 16, s) : f.lerp(-2, 5, s), h: str ? 4 : -8, a: [[str ? f.lerp(40, -34, s) : -30 + wob * .5, str ? f.lerp(110, -10, s) : -46 - wob * .5], [up, fo]], l: str ? [[-26, -34], [34, f.lerp(-14, 6, s)]] : [[-8, -8], [12, 4]] } }); }); };
      f.choice({ l: 'Weight', o: ['strong', 'light'], on: i => { v[0] = 1 - i; upd(); frame(.9); } }); f.choice({ l: 'Time', o: ['sudden', 'sustained'], on: i => { v[1] = 1 - i; upd(); frame(.9); } }); f.choice({ l: 'Path', o: ['direct', 'indirect'], on: i => { v[2] = 1 - i; upd(); frame(.9); } }); upd();
      f.loop(t => frame(f.RM && !t ? 1.1 : t));
    } });

  F.def('pf-wall', { t: 'Role on the wall: Idris', k: 'sim', h: 400,
    c: 'Inside the outline goes what he thinks and feels. Outside goes what other people see and say. Sort each card, then do the same for your own character.',
    draw(f) {
      const C = f.C; f.rect(0, 0, 640, 400, { fill: '#efe0cb', stroke: 'none' }); const g = f.g(), Q = f.text(320, 372, '', { al: 'middle', cls: 'b' });
      f.scene(g, k => { k.man(320, { pose: 'proud', shadow: '#8c4a2c', s: 2.25, y: 342, shade: false }); k.man(320, { pose: 'proud', shadow: '#fffaf0', s: 2.12, y: 336, shade: false }); });
      const D = [['“You forgot your sandwiches”', 0, 'It is what he says out loud, so it goes outside.'], ['Afraid of being left alone', 1, 'He never says it. It drives everything he does.'], ['Soaked and out of breath', 0, 'Anyone can see it.'], ['Ashamed about the ticket', 1, 'We only guess it, when he looks at the floor.'], ['Brought Nell up from nine', 0, 'A fact that everyone on the island knows.'], ['Proud of her', 1, 'It comes out only when he talks about her waving at boats.'], ['Wants one more day', 1, 'His objective. He says it at last, near the end.'], ['Mara thinks he worries too much', 0, 'Another person’s opinion belongs outside.']];
      const out = [[16, 60], [16, 120], [452, 60], [452, 120]], ins = [150, 182, 214, 246]; let i = 0, a = 0, b = 0, ok = 0;
      const wrap = s => { const w = s.split(' '); let l = '', r = []; w.forEach(x => { if ((l + ' ' + x).length > 19 && l) { r.push(l); l = x; } else l = l ? l + ' ' + x : x; }); r.push(l); return r.join('\n'); };
      const show = () => { f.say(Q, i < D.length ? D[i][0] : 'The wall is full. Look at the gap between inside and outside: that is where the acting is.'); };
      const put = side => { if (i >= D.length) return; const d = D[i], right = d[1] === side; if (right) ok++; if (d[1]) { b++; f.rect(452, 190 + (b - 1) * 38, 178, 32, { fill: '#fffaf0', stroke: C.clay, rx: 6 }); f.text(541, 211 + (b - 1) * 38, d[0], { al: 'middle', cls: 'sm' }); f.line(452, 206 + (b - 1) * 38, 350, 150 + (b - 1) * 34, { stroke: C.clay, 'stroke-dasharray': '3 4' }); }
        else { f.rect(10, 40 + a * 62, 190, 48, { fill: '#fff', stroke: C.teal, rx: 6 }); f.text(105, 60 + a * 62, wrap(d[0]), { al: 'middle', cls: 'sm' }); a++; }
        i++; show(); f.out(`<b>${right ? 'Yes' : 'Not quite'}: ${d[1] ? 'inside' : 'outside'}.</b> ${d[2]}${i === D.length ? ` <b>${ok} of ${D.length} right.</b>` : ''}`); };
      f.text(105, 26, 'Outside', { al: 'middle', cls: 'b' }); f.text(541, 178, 'Inside', { al: 'middle', cls: 'b' });
      f.btn('Inside: he thinks or feels it', () => put(1)); f.btn('Outside: others see or say it', () => put(0)); show();
    } });

  F.def('pf-recover', { t: 'Something has gone wrong', k: 'sim', h: 330,
    c: 'Four things that happen in real performances. Choose what to do before you read what it costs.',
    draw(f) {
      f.room(262, 'p'); const g = f.g(); let p = 0, a = -1;
      const P = [['The chair breaks', 'You sit, and the chair collapses under you.', [['Laugh and say sorry', 'The character has gone and it is hard to bring them back. The audience now waits for the next accident.'], ['Use it, in role', '<b>Best.</b> Your character has sat on a broken chair. What would they do? A proud one pretends it was planned.'], ['Pretend nothing happened', 'Everybody saw it. If you do not react, they stop believing the rest.']]],
        ['Your mind goes blank', 'It is your line. You have no idea what it is.', [['Look at the teacher', 'Your eyes leave the scene and so does the audience.'], ['Hold the thought', '<b>Best.</b> Stay in role, breathe, keep the intention. What did you want from the other person? Say that in your own words.'], ['Whisper “line!”', 'Fine in rehearsal. In a performance it stops the play.']]],
        ['Somebody giggles', 'Your partner has started to laugh in the saddest scene.', [['Laugh with them', 'Two people out of role are worse than one.'], ['Glare at them', 'Now the audience is watching a quarrel between actors.'], ['Give them something to play', '<b>Best.</b> Turn them upstage, take their hand, speak your line straight to them. An action pulls a person back.']]],
        ['Nobody comes on', 'Your scene partner has missed their entrance.', [['Fill it with a truthful action', '<b>Best.</b> Look at the clock, straighten the table, go to the door. Waiting is something a character can do.'], ['Say their lines too', 'Quick, but the audience has no idea who is speaking.'], ['Walk off to find them', 'An empty stage, and noises from the wings.']]]];
      const upd = () => { f.scene(g, k => { const K = k.K, m = (x, o) => k.man(x, Object.assign({ y: 294, s: 1.35 }, o)); k.beam(320, 320, 150, K.cream, .34, 294);
          if (p === 0) { k.line('M330 294l40 -8M344 294l-10 -30M376 288l22 -34M398 254l4 40', K.wood, 7); m(270, { pose: a === 1 ? 'proud' : 'curl', p: a === 1 ? null : { t: -24, h: -10, a: [[-60, -30], [60, 100]], l: [[74, 84], [58, 30]] }, top: K.red, leg: K.dark, skin: K.skin[1] }); }
          if (p === 1) { m(280, { pose: a === 0 ? 'back' : a === 2 ? 'low' : 'hold', top: K.amber, leg: '#5b3a14', skin: K.skin[3], cut: 'bob' }); m(400, { pose: 'plead', d: -1, top: K.teal, leg: '#1f343a', skin: K.skin[4] }); k.bubble(236, 34, 92, 44, K.white, 1); k.dot(262, 57, 4, K.grey); k.dot(281, 57, 4, K.grey); k.dot(300, 57, 4, K.grey); }
          if (p === 2) { m(280, { pose: a === 2 ? 'plead' : a === 1 ? 'proud' : 'stand', top: K.dark, leg: '#2c2430', skin: K.skin[2] }); m(a === 2 ? 356 : 400, { pose: 'low', d: -1, p: { t: 16, h: 30, a: [[60, 150], [66, 156]] }, top: K.rose, leg: '#4a2233', skin: K.skin[0], cut: 'bun' }); }
          if (p === 3) { k.rect(470, 90, 90, 174, '#1a0c18', 2); m(290, { pose: a === 0 ? 'reach' : 'still', top: K.leaf, leg: '#33401f', skin: K.skin[1], cut: 'long' }); k.dot(180, 80, 24, K.white); k.line('M180 80V64M180 80l11 5', K.dark, 3); } });
        f.out(a < 0 ? `<b>${P[p][1]}</b> What do you do?` : `<b>${P[p][2][a][0]}.</b> ${P[p][2][a][1]}`); };
      f.choice({ l: 'Problem', o: P.map(x => x[0]), on: i => { p = i; a = -1; bs.forEach((b, n) => { b.textContent = P[p][2][n][0]; }); upd(); } });
      const bs = [0, 1, 2].map(n => f.btn(P[0][2][n][0], () => { a = n; upd(); })); upd();
    } });

  F.def('pf-open', { t: 'Can they see your face?', k: 'sim', h: 330,
    c: 'The stage from above. Turn the actor and change the seating. A seat lights up when the person in it can see at least a profile. A model: real sightlines also depend on height and set.',
    draw(f) {
      const C = f.C; f.rect(0, 0, 640, 330, { fill: '#2b1720', stroke: 'none' }); const st = f.g(), seats = f.g(), me = f.g(); let ang = 0, kind = 0, S = []; const cx = 320, cy = 128;
      const build = () => { f.clear(st); S = []; const add = (x, y) => S.push([x, y]);
        if (kind === 0) { f.rect(150, 40, 340, 150, { fill: C.floor, stroke: 'none', rx: 4 }, st); for (let r = 0; r < 3; r++) for (let i = 0; i < 11; i++) add(170 + i * 30, 222 + r * 32); }
        if (kind === 1) { f.rect(230, 20, 180, 200, { fill: C.floor, stroke: 'none', rx: 4 }, st); for (let r = 0; r < 2; r++) { for (let i = 0; i < 6; i++) { add(196 - r * 32, 50 + i * 30); add(444 + r * 32, 50 + i * 30); } for (let i = 0; i < 6; i++) add(245 + i * 30, 250 + r * 32); } }
        if (kind === 2) { f.circle(cx, 160, 84, { fill: C.floor, stroke: 'none' }, st); for (let i = 0; i < 24; i++) add(cx + Math.cos(i * 15 * Math.PI / 180) * 116, 160 + Math.sin(i * 15 * Math.PI / 180) * 116); }
        upd(); };
      const upd = () => { const y0 = kind === 2 ? 160 : cy, a = ang * Math.PI / 180, dx = Math.sin(a), dy = Math.cos(a); f.clear(seats); f.clear(me); let n = 0;
        S.forEach(q => { const vx = q[0] - cx, vy = q[1] - y0, l = Math.hypot(vx, vy), see = (vx * dx + vy * dy) / l > -.02; if (see) n++; f.circle(q[0], q[1], 10, { fill: see ? C.amber : '#5b3d3f', stroke: 'none' }, seats); });
        f.path(`M${cx} ${y0}L${cx + Math.sin(a - .9) * 70} ${y0 + Math.cos(a - .9) * 70}L${cx + Math.sin(a + .9) * 70} ${y0 + Math.cos(a + .9) * 70}Z`, { fill: C.sun, 'fill-opacity': .35, stroke: 'none' }, me); const b = f.g({ transform: `translate(${cx} ${y0}) rotate(${-ang})` }, me);
        f.path('M-24 -4Q-24 -14 0 -14T24 -4Q24 8 0 8T-24 -4Z', { fill: C.plum, stroke: 'none' }, b); f.circle(0, 0, 12, { fill: C.skin, stroke: 'none' }, b); f.path('M-11 -4A12 12 0 0 1 11 -4Q0 2 -11 -4Z', { fill: C.ink, stroke: 'none' }, b); f.path('M-3 11L0 17L3 11Z', { fill: C.skin, stroke: 'none' }, b);
        const pc = Math.round(n / S.length * 100); f.out(`<b>${pc}% of the audience can see your face.</b> ${kind === 2 ? 'In the round it is about half, whatever you do. So move, and let your <b>back</b> act too.' : pc === 100 ? (Math.abs(ang) < 12 ? 'Everybody, but straight out front can look like a speech.' : 'Everybody, and you can still be talking to the person beside you. This is “opening out”.') : pc > 60 ? 'Most people. Turn your downstage foot out a little and you will win the rest.' : 'You are speaking to the back wall. Do it only on purpose, for a moment.'}`); };
      f.choice({ l: 'Seating', o: ['end-on', 'thrust', 'in the round'], on: i => { kind = i; build(); } }); f.slider({ l: 'Turn', min: -180, max: 180, step: 5, v: 0, u: '°', on: v => { ang = v; upd(); } }); build();
    } });

  F.def('pf-tableau', { t: 'Build a stage picture', k: 'sim', h: 340,
    c: 'Tap a person, then choose their pose. Try to make one clear picture with three heights and one place to look.',
    draw(f) {
      f.room(262, 'p'); const g = f.g(), hit = f.g(), X = [130, 220, 320, 420, 510], P = [['stand', 'stand', 2], ['proud', 'proud', 2], ['reach', 'reach up', 3, 'up'], ['plead', 'plead', 2], ['kneel', 'kneel', 1], ['curl', 'curl up', 0], ['away', 'turn away', 2]], st = [0, 0, 0, 0, 0]; let me = 2;
      const upd = () => { f.scene(g, k => { const K = k.K; k.beam(320, 320, 230, K.cream, .3, 292); k.oval(X[me], 312, 40, 8, K.amber, 'opacity=".8"'); X.forEach((x, i) => { const p = P[st[i]], d = p[0] === 'away' ? (x < 320 ? -1 : 1) : x > 320 || (x === 320 && me !== 2) ? -1 : 1; k.man(x, { pose: p[0] === 'away' ? 'fold' : p[0] === 'reach' ? 'up' : p[0], d, y: 292 + (i % 2) * 14, s: 1.25, top: [K.red, K.teal, K.amber, K.plum, K.leaf][i], leg: K.dark, skin: K.skin[i], cut: ['short', 'bob', 'bun', 'short', 'long'][i] }); }); });
        const lv = new Set(st.map(i => P[i][2])).size, count = {}; st.forEach(i => { count[i] = (count[i] || 0) + 1; }); const odd = Object.keys(count).filter(k => count[k] === 1), same = Math.max(...Object.values(count));
        f.out(same === 5 ? '<b>A queue.</b> Five people doing the same thing: no levels, no story. Change one.' : odd.length === 1 && same === 4 ? `<b>One against four.</b> The eye goes straight to the person who is different. A clear story of an outsider${st.includes(6) ? ', and the turned back makes us ask why' : ''}.` : lv >= 3 ? `<b>${lv} levels.</b> A strong shape, and the eye travels through it. Now ask: who is the last person we look at? That is your focus.` : lv === 2 ? '<b>Two levels.</b> There is a relationship here. A third height, very low or very high, would make it a picture.' : '<b>All one height.</b> Different poses, but flat. Bring somebody down, or reach somebody up.'); };
      X.forEach((x, i) => { const r = f.rect(x - 42, 90, 84, 230, { fill: 'transparent', stroke: 'none', tabindex: 0, role: 'button', 'aria-label': 'Person ' + (i + 1) }, hit); r.style.cursor = 'pointer'; const go = () => { me = i; ch.el.querySelectorAll('button').forEach((b, n) => b.setAttribute('aria-pressed', String(n === st[me]))); upd(); }; r.addEventListener('click', go); r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); });
      const ch = f.choice({ l: 'Pose', o: P.map(p => p[1]), on: i => { st[me] = i; upd(); } }); upd();
    } });

  F.def('pf-plan', { t: 'Ten hours to the performance', k: 'sim', h: 290,
    c: 'Share out ten hours of rehearsal. The advice comes from what usually goes wrong, not from a rule.',
    draw(f) {
      const C = f.C, N = ['Explore', 'Block it', 'Detail', 'Ending', 'Runs', 'Tech'], W = ['Finding the characters and the story', 'Who stands where, and why', 'Voice, pauses, reactions', 'The last third of the piece', 'Start to finish, without stopping', 'Light, sound, costume, props'], v = [2, 3, 3, 0, 1, 0], col = [C.plum, C.teal, C.amber, C.rose, C.leaf, C.blue];
      f.rect(0, 0, 640, 290, { fill: C.paper, stroke: 'none' }); const g = f.g(); let sl = [];
      const upd = () => { f.clear(g); const tot = v.reduce((a, b) => a + b, 0); let x = 20; f.text(20, 26, `${tot} of 10 hours used`, { cls: 'b', fill: tot > 10 ? C.bad : C.ink }, g); f.rect(20, 38, 600, 34, { fill: C.faint, stroke: 'none', rx: 6 }, g);
        v.forEach((h, i) => { const w = Math.min(h * 60, 620 - x); if (w > 0) f.rect(x, 38, w, 34, { fill: col[i], stroke: '#fff' }, g); x += w; f.rect(20, 92 + i * 32, 14, 14, { fill: col[i], stroke: 'none', rx: 3 }, g); f.text(44, 104 + i * 32, N[i], { cls: 'b' }, g); f.text(130, 104 + i * 32, W[i], { cls: 'sm mute' }, g); f.text(616, 104 + i * 32, h + ' h', { al: 'end', cls: 'b' }, g); });
        f.out(tot > 10 ? '<b>Too many hours.</b> Something has to go. What could you do faster?' : v[3] === 0 ? '<b>Nobody has rehearsed the ending.</b> It is the part the audience remembers most, and the part most groups have never run properly.' : v[4] < 2 ? '<b>Hardly any full runs.</b> You will know every scene and not know the play. Transitions and pace only appear in a run.' : v[5] === 0 ? '<b>No technical rehearsal.</b> The first time you use the torch will be in front of an audience.' : v[0] > 4 ? '<b>A lot of exploring.</b> Good ideas, and not enough time to make them clear.' : v[2] < 2 ? '<b>Blocked but not detailed.</b> People will stand in the right place and say the lines. The marks are in the detail.' : tot < 10 ? `<b>${10 - tot} spare.</b> Give it to whichever part you like least.` : '<b>A plan that works.</b> Everything has had time, and the end has had as much care as the beginning.'); };
      sl = N.map((n, i) => f.slider({ l: n, min: 0, max: 6, v: v[i], u: 'h', on: x => { v[i] = x; upd(); } })); upd();
    } });
})(typeof window !== 'undefined' ? window.DramaFig : globalThis.DramaFig);

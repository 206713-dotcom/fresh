/* Elements — past-paper style papers. Each paper is built fresh from the exam questions written for its topics, to the
   length, marks and time of the real Cambridge paper: easier questions first, and on a non-calculator paper only
   questions meant for one. Lessons are listed by the paper they belong to, from any course (the Cambridge A Level
   papers draw on lessons from A Level, Further and Additional Maths). */
(function () {
  const EL = (window.EL = window.EL || {});
  const all = (b) => () => EL.ofBook(b).map((t) => t.id);
  const list = (ids) => () => ids.filter((id) => EL.byId[id]);
  /* how often each level appears: Easy, Medium, Hard */
  const IG = [0.3, 0.45, 0.25], AL = [0.15, 0.5, 0.35];
  EL.papers = [
    { id: 'ig-p2', b: 'ig', code: '0580 Paper 2', name: 'Extended, non-calculator', mins: 120, marks: 100, calc: false, mix: IG, ids: all('ig') },
    { id: 'ig-p4', b: 'ig', code: '0580 Paper 4', name: 'Extended, calculator', mins: 120, marks: 100, calc: true, mix: [0.15, 0.45, 0.4], ids: all('ig') },
    { id: 'ic-p1', b: 'ic', code: '0580 Paper 1', name: 'Core, non-calculator', mins: 90, marks: 80, calc: false, mix: [0.35, 0.45, 0.2], ids: all('ic') },
    { id: 'ic-p3', b: 'ic', code: '0580 Paper 3', name: 'Core, calculator', mins: 90, marks: 80, calc: true, mix: [0.25, 0.45, 0.3], ids: all('ic') },
    { id: 'am-p1', b: 'am', code: '0606 Paper 1', name: 'Non-calculator', mins: 120, marks: 80, calc: false, mix: AL, ids: all('am') },
    { id: 'am-p2', b: 'am', code: '0606 Paper 2', name: 'Calculator', mins: 120, marks: 80, calc: true, mix: AL, ids: all('am') },
    { id: 'al-p1', b: 'ma', code: '9709 Paper 1', name: 'Pure Mathematics 1', mins: 110, marks: 75, calc: true, mix: AL,
      ids: list(['ma-quad', 'ma-functions', 'ma-coord', 'ma-circles', 'ma-radians', 'ma-trig1', 'ma-graphs', 'ma-binomial', 'ma-series', 'ma-diff1', 'ma-int1', 'ma-ineq']) },
    { id: 'al-p3', b: 'ma', code: '9709 Paper 3', name: 'Pure Mathematics 3', mins: 110, marks: 75, calc: true, mix: AL,
      ids: list(['ma-poly', 'ma-partial', 'ma-explog', 'ma-trigfun', 'ma-trig2', 'ma-diff2', 'ma-param', 'ma-int2', 'ma-numeric', 'ma-vectors3d', 'ma-binomial2', 'fm-complex1', 'fm-argand', 'fm-de']) },
    { id: 'al-p4', b: 'ma', code: '9709 Paper 4', name: 'Mechanics', mins: 75, marks: 50, calc: true, mix: AL,
      ids: list(['ma-kinematics', 'ma-varacc', 'ma-forces', 'ma-appforces', 'ma-friction', 'ma-furtherkin', 'fm1-momentum', 'fm1-work']) },
    { id: 'al-p5', b: 'ma', code: '9709 Paper 5', name: 'Probability and Statistics 1', mins: 75, marks: 50, calc: true, mix: AL,
      ids: list(['ma-repr', 'ma-spread', 'am-perm', 'ma-prob', 'ma-condprob', 'fs1-drv', 'ma-binom', 'fs1-geom', 'ma-normal']) },
    { id: 'al-p6', b: 'ma', code: '9709 Paper 6', name: 'Probability and Statistics 2', mins: 75, marks: 50, calc: true, mix: AL,
      ids: list(['fs1-poisson', 'fs2-combo', 'fs2-cont', 'fs2-est', 'fs1-clt', 'ma-hyp', 'fs1-hyp', 'fs2-hyp']) },
    { id: 'fm-p1', b: 'fm', code: '9231 Paper 1', name: 'Further Pure Mathematics 1', mins: 120, marks: 75, calc: true, mix: AL,
      ids: list(['fm-roots', 'fm-series', 'fm-matrices', 'fm-lintrans', 'fm-polar', 'fm-vectors', 'fp1-ineq', 'fm-volumes']) },
    { id: 'fm-p2', b: 'fm', code: '9231 Paper 2', name: 'Further Pure Mathematics 2', mins: 120, marks: 75, calc: true, mix: AL,
      ids: list(['fm-hyper', 'fp2-matrix', 'fm-maclaurin', 'fp1-taylor', 'fm-calc', 'fp2-integ', 'fm-complex2', 'fp2-complex', 'fm-de', 'fm-demodel', 'fm-volumes2']) },
    { id: 'fm-p3', b: 'fm', code: '9231 Paper 3', name: 'Further Mechanics', mins: 90, marks: 50, calc: true, mix: AL,
      ids: list(['ma-projectiles', 'fm2-circular', 'ma-moments', 'fm2-com1', 'fm2-com2', 'fm1-elastic', 'fm2-dyn', 'fm1-coll1', 'fm1-coll2']) },
    { id: 'fm-p4', b: 'fm', code: '9231 Paper 4', name: 'Further Probability and Statistics', mins: 90, marks: 50, calc: true, mix: AL,
      ids: list(['fs2-cont', 'fs2-t', 'fs1-chi', 'fs1-pgf', 'fs2-est']) }
  ];
  EL.paperById = (id) => EL.papers.find((p) => p.id === id);

  /* one paper, written now: a question from one topic after another until the marks are reached */
  EL.buildPaper = async function (P) {
    const ids = P.ids().filter((id) => EL.xq.at(id, 2, 0) || EL.xq.at(id, 1, 0));
    if (!ids.length) return [];
    await EL.bank.load(ids);
    const lvl = () => { const r = Math.random(); return r < P.mix[0] ? 1 : r < P.mix[0] + P.mix[1] ? 2 : 3; };
    const out = []; let marks = 0;
    const order = (a) => a.map((v) => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
    for (let round = 0; marks < P.marks - 2 && round < 12; round++) {
      for (const id of order(ids)) {
        if (marks >= P.marks - 2) break;
        for (let tries = 0; tries < 6; tries++) {
          const it = EL.xq.at(id, lvl()); if (!it || out.some((o) => o.q === it.q)) continue;
          await EL.itemReady(it); const x = EL.qOf(it);
          if (!x || (!P.calc && x.c !== 0) || marks + x.tm > P.marks + 3) continue;
          out.push(it); marks += x.tm; break;
        }
      }
    }
    const lv = (it) => EL.qOf(it).d, pos = (it) => ids.indexOf(EL.itemLesson(it));
    return out.sort((a, b) => lv(a) - lv(b) || pos(a) - pos(b));
  };
})();

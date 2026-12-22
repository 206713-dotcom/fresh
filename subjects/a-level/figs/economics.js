/* Fresh A Level: the drawings for Economics, placed by `!fig <id>` in src/economics/. The pens are in js/pen.js; plain curves are
   written in the lessons with `!plot`, and only diagrams with shaded areas or flows are here. */
(() => {
  'use strict';
  const F = (window.AL_FIGS = window.AL_FIGS || {}).economics = {}, { svg, t, p, o, r, lab, arrow, TIP, rep } = window.AL_PEN;
  // axes of a price and quantity diagram with its origin at x, y
  const axes = (x, y, w, h, a = 'price', b = 'quantity') => p(`M${x} ${y - h}V${y}H${x + w}`, 'ln nof') + t(x, y - h - 8, a, 'middle', 's') + t(x + w, y + 18, b, 'end', 's');

  F.surplus = () => svg(300, 'Consumer and producer surplus', p('M70 40L230 150H70Z', 'f2') + p('M70 260L230 150H70Z', 'g1') + axes(70, 270, 330, 240) + p('M70 40L390 260', 'la') + p('M70 260L390 40', 'lb') + p('M70 150H230V270', 'nof dash')
    + t(116, 118, 'consumer\nsurplus', 'middle', 's') + t(116, 186, 'producer\nsurplus', 'middle', 's') + t(396, 262, 'D', 'start', 'b') + t(396, 44, 'S', 'start', 'b') + t(62, 155, 'P', 'end') + t(230, 288, 'Q', 'middle'));

  F.tax = () => svg(320, 'Incidence of a specific tax', p('M70 129.5H187V163H70Z', 'f2') + p('M70 163H187V196.5H70Z', 'g1') + axes(70, 280, 330, 250) + p('M80 54L390 268', 'la') + p('M80 270L390 56', 'lb') + p('M168 142.5L340 23.5', 'lb') + p('M70 129.5H187V280M70 163H236M187 196.5H70', 'nof dash')
    + t(394, 270, 'D', 'start', 'b') + t(394, 60, 'S', 'start', 'b') + t(344, 22, 'S + tax', 'start', 'b') + t(62, 134, 'new P', 'end', 's') + t(62, 167, 'old P', 'end', 's') + t(74, 151, 'paid by buyers', 'start', 's') + t(74, 184, 'paid by sellers', 'start', 's') + t(187, 297, 'new Q', 'middle', 's') + p('M236 163V280', 'nof dash') + t(238, 297, 'old Q', 'middle', 's'));

  F.pricecaps = () => { const one = (x, max) => axes(x, 220, 175, 180) + p(`M${x + 10} 56L${x + 165} 204`, 'la') + p(`M${x + 10} 204L${x + 165} 56`, 'lb') + t(x + 168, 210, 'D', 'start', 'b') + t(x + 168, 58, 'S', 'start', 'b')
      + (max ? p(`M${x} 168H${x + 172}`, 'hv1') + t(x + 87, 189, 'shortage', 'middle', 's') + p(`M${x + 47.7} 168V220M${x + 127.3} 168V220`, 'nof dash') + t(x + 87, 260, 'maximum price', 'middle', 'b') : p(`M${x} 92H${x + 172}`, 'hv1') + t(x + 87, 82, 'surplus', 'middle', 's') + p(`M${x + 47.7} 92V220M${x + 127.3} 92V220`, 'nof dash') + t(x + 87, 260, 'minimum price', 'middle', 'b')); return svg(272, 'A maximum price below equilibrium and a minimum price above it', one(24, true) + one(256, false)); };

  F.circular = () => { const box = (x, y, w, a, b = '', c = 'f1 ln') => r(x - w / 2, y - 22, w, 44, c, 10) + t(x, y + (b ? -3 : 5), a, 'middle', 'b') + (b ? t(x, y + 14, b, 'middle', 's') : '');
    return svg(330, 'Circular flow of income with injections and leakages', TIP + box(230, 40, 150, 'Households', '', 'f2 ln') + box(230, 290, 150, 'Firms', '', 'f2 ln') + arrow('M176 266V66') + arrow('M284 66V266') + t(170, 158, 'factor\nincomes', 'end', 's') + t(278, 166, 'spending', 'end', 's')
      + r(330, 74, 124, 74, 'g1', 10) + t(392, 94, 'Leakages', 'middle', 'b') + t(392, 111, 'savings', 'middle', 's') + t(392, 126, 'taxes', 'middle', 's') + t(392, 141, 'imports', 'middle', 's') + r(330, 192, 124, 74, 'g1', 10) + t(392, 212, 'Injections', 'middle', 'b') + t(392, 229, 'investment', 'middle', 's') + t(392, 244, 'government', 'middle', 's') + t(392, 259, 'exports', 'middle', 's') + arrow('M286 110H326') + arrow('M328 230H288')); };

  F.tariff = () => svg(342, 'Effect of a tariff on imports', p('M166 200H291V240H166Z', 'g1') + axes(70, 280, 330, 250) + p('M80 48L386 268', 'la') + p('M80 262L386 42', 'lb') + p('M70 240H400M70 200H400M110.6 240V280M166 200V280M291 200V280M347 240V280', 'nof dash') + t(404, 245, 'Pw', 'start') + t(404, 205, 'Pw + t', 'start')
    + t(228, 217, 'revenue', 'middle', 's') + t(390, 274, 'D', 'start', 'b') + t(390, 46, 'S', 'start', 'b') + p('M168 291H289M168 286V296M289 286V296M112 317H345M112 312V322M345 312V322', 'ln') + t(228, 307, 'imports after', 'middle', 's') + t(228, 333, 'imports before', 'middle', 's'));

  F.externality = () => svg(320, 'Negative externality of production with its welfare loss', p('M205.6 133.6L246.5 165.2V103.9Z', 'g3') + axes(70, 280, 330, 250) + p('M84 40L380 268', 'la') + p('M84 270L366 88', 'lb') + p('M84 222L340 36', 'lb')
    + p('M246.5 165V280M205.6 134V280', 'nof dash') + t(322, 210, 'MPB = MSB', 'start', 'b') + t(370, 88, 'MPC', 'start', 'b') + t(344, 36, 'MSC', 'start', 'b') + lab(236, 134, 290, 146, 'welfare loss') + t(248, 298, 'Q market', 'start', 's') + t(206, 298, 'Q best', 'end', 's'));

  F.indiff = () => svg(312, 'Indifference curves and a budget line', axes(70, 270, 330, 240, 'good Y', 'good X') + p('M70 70L350 270', 'lb') + p('M106 50Q150 127.1 190 155.7Q240 191.4 360 206', 'la') + p('M136 40Q176 157 390 172', 'la') + p('M84 100Q92 226 260 246', 'la') + '<circle cx="190" cy="155.7" r="5" class="ink"/>'
    + t(394, 177, 'I3', 'start') + t(364, 211, 'I2', 'start') + t(266, 250, 'I1', 'start') + lab(300, 234, 336, 246, 'budget line'));

  F.monopoly = () => svg(330, 'A monopoly making supernormal profit', p('M70 121.5H204V171.5H70Z', 'g1') + axes(70, 290, 330, 260) + p('M70 48L380 218', 'la') + p('M70 48L280 278', 'la dash') + p('M96 246Q190 226 330 90', 'lb') + p('M96 130Q200 214 380 130', 'lb') + p('M204 121.5V290M70 121.5H204M70 171.5H204', 'nof dash')
    + t(384, 224, 'AR', 'start', 'b') + t(284, 282, 'MR', 'start', 'b') + t(334, 88, 'MC', 'start', 'b') + t(384, 130, 'AC', 'start', 'b') + t(62, 127, 'Pm', 'end') + t(62, 177, 'C', 'end') + t(204, 308, 'Qm', 'middle') + t(75, 164, 'profit', 'start', 's'));

  F.kinked = () => svg(330, 'Kinked demand curve of an oligopoly', axes(70, 290, 330, 260) + p('M70 70L220 120L380 243', 'la') + p('M70 70L220 170', 'lb') + p('M220 235L253 286', 'lb') + p('M70 120H220V290M220 170V235', 'nof dash') + p('M110 236Q200 220 290 130', 'lb') + t(384, 248, 'AR', 'start', 's') + t(258, 286, 'MR', 'start', 'b') + t(294, 128, 'MC', 'start', 'b') + t(62, 125, 'P', 'end') + t(220, 308, 'Q', 'middle')
    + t(150, 84, 'elastic', 'start', 's') + t(306, 172, 'inelastic', 'start', 's'));

  F.monopsony = () => svg(330, 'A labour market with one dominant employer', axes(70, 290, 330, 260, 'wage', 'workers') + p('M80 60L370 260', 'la') + p('M80 250L380 100', 'lb') + p('M80 250L300 30', 'lb') + p('M192.4 137.6V290M70 193.8H192.4M239.7 170.1V290M70 170.1H239.7', 'nof dash') + t(62, 175, 'Wc', 'end') + t(62, 199, 'Wm', 'end') + t(192, 308, 'Qm', 'middle') + t(240, 308, 'Qc', 'middle')
    + t(374, 266, 'MRP', 'start', 'b') + t(384, 100, 'S = AC', 'start', 'b') + t(304, 32, 'MC', 'start', 'b'));

  F.keynes = () => svg(330, 'Keynesian cross with a deflationary gap', axes(70, 290, 330, 260, 'spending', 'income, Y') + p('M70 290L320 40', 'ln') + p('M70 210L390 82', 'la') + p('M203.3 156.7V290M280 80V290', 'nof dash') + p('M280 80V126', 'lb') + t(326, 40, 'AD = Y', 'start', 'b') + t(394, 84, 'AE', 'start', 'b') + t(203, 308, 'Ye', 'middle') + t(280, 308, 'Yf', 'middle') + lab(284, 104, 318, 150, 'deflationary\ngap') + t(96, 284, '45°', 'start', 's'));

  F.fixedrate = () => svg(312, 'Defending a fixed exchange rate', axes(70, 270, 330, 240, 'value of the currency', 'quantity of the currency') + p('M80 50L380 250', 'la') + p('M80 230L300 40', 'lb') + p('M160 250L380 60', 'lb') + p('M70 128H400', 'hv1') + t(384, 254, 'D', 'start', 'b') + t(304, 40, 'S1', 'start', 'b') + t(384, 62, 'S2', 'start', 'b') + p('M201 136V270M301 136V270', 'nof dash') + t(251, 120, 'bank buys', 'middle', 's') + t(404, 133, 'fixed', 'start', 's'));

  F.lorenz = () => svg(330, 'Lorenz curve', p('M90 280L340 30Q310 240 90 280Z', 'f2') + p('M90 280Q310 240 340 30V280Z', 'g1') + p('M90 280H340V30', 'ln nof') + p('M90 280V30', 'ln nof') + p('M90 280L340 30', 'ln') + p('M90 280Q310 240 340 30', 'la') + t(238, 172, 'A', 'middle', 'b') + t(306, 250, 'B', 'middle', 'b') + t(196, 150, 'line of equality', 'end', 's') + t(82, 26, '% of income', 'start', 's') + t(340, 300, '% of population, poorest first', 'end', 's') + t(82, 284, '0', 'end', 's') + t(82, 40, '100', 'end', 's'));
})();

/* Fresh A Level: the drawings for Business, placed by `!fig <id>` in src/business/. The pens are in js/pen.js. */
(() => {
  'use strict';
  const F = (window.AL_FIGS = window.AL_FIGS || {}).business = {}, { svg, t, p, o, r, lab, arrow, TIP } = window.AL_PEN;
  const four = (h, name, rows, side, foot) => svg(h, name, rows.map(([a, b, c], i) => { const x = 84 + i % 2 * 188, y = 14 + (i >> 1) * 116;
    return r(x, y, 182, 110, i % 3 ? 'f1 ln' : 'f2 ln', 8) + t(x + 91, y + (c ? 42 : 50), a, 'middle', 'b') + t(x + 91, y + (c ? 62 : 72), c ? `${b}\n${c}` : b, 'middle', 's'); }).join('') + side + foot);

  F.maslow = () => svg(296, 'Maslow\'s hierarchy of needs', [['self-actualisation', 'challenging work'], ['esteem', 'praise, promotion'], ['social', 'friendly teams'], ['safety', 'secure job, safe site'], ['physical', 'pay for food and rent']].map(([a, b], i) => {
    const y = 14 + i * 54, half = k => 12 + k * 25, c = 145;
    return p(`M${c - half(i)} ${y}H${c + half(i)}L${c + half(i + 1)} ${y + 50}H${c - half(i + 1)}Z`, i % 2 ? 'f1 ln' : 'f2 ln') + (i ? t(c, y + 31, a, 'middle', 'b') + t(300, y + 31, b, 'start', 's') : lab(c + 14, y + 30, 196, y + 18, a) + t(200, y + 42, b, 'start', 's')); }).join(''));

  F.lifecycle = () => svg(268, 'Product life cycle with an extension strategy',
    p('M40 24V220H446', 'nof ln') + t(40, 16, 'sales', 'start', 's') + t(446, 260, 'time', 'end', 's') +
    [126, 214, 326].map(x => p(`M${x} 40V220`, 'nof dash')).join('') + p('M40 218C100 214 118 200 146 150C174 95 212 74 268 72C326 72 366 110 424 190', 'la nof') +
    p('M294 73C326 62 376 52 428 58', 'lb nof') + t(446, 44, 'with an extension strategy', 'end', 'hot') +
    [[83, 'introduction'], [170, 'growth'], [270, 'maturity'], [386, 'decline']].map(([x, w]) => t(x, 239, w, 'middle', 'b')).join(''));

  F.boston = () => four(284, 'The Boston Matrix', [['Star', 'high share', 'fast growth'], ['Question mark', 'low share', 'fast growth'], ['Cash cow', 'high share', 'slow growth'], ['Dog', 'low share', 'slow growth']],
    t(74, 60, 'fast', 'end', 's') + t(74, 122, 'market\ngrowth', 'end', 'b') + t(74, 196, 'slow', 'end', 's'), t(175, 262, 'high', 'middle', 's') + t(269, 262, 'market share', 'middle', 'b') + t(363, 262, 'low', 'middle', 's'));

  F.ansoff = () => four(284, 'The Ansoff matrix', [['Market penetration', 'sell more', 'lowest risk'], ['Product development', 'new product', 'to present buyers'], ['Market development', 'new places', 'or new groups'], ['Diversification', 'new to both', 'highest risk']],
    t(74, 60, 'existing', 'end', 's') + t(74, 130, 'markets', 'end', 'b') + t(74, 196, 'new', 'end', 's'), t(175, 262, 'existing', 'middle', 's') + t(269, 262, 'products', 'middle', 'b') + t(363, 262, 'new', 'middle', 's'));

  F.inventory = () => { const X = d => 84 + d * 21, Y = q => 222 - q * 1.8; return svg(278, 'Inventory control chart',
    p('M84 24V222H446', 'nof ln') + t(84, 16, 'units held', 'middle', 's') + t(446, 242, 'time', 'end', 's') + [[100, 'maximum'], [50, 're-order'], [20, 'buffer']].map(([q, w]) => p(`M84 ${Y(q)}H440`, 'nof dash') + t(78, Y(q) + 4, w, 'end', 's')).join('') +
    p(`M${X(0)} ${Y(100)}L${X(8)} ${Y(20)}V${Y(100)}L${X(16)} ${Y(20)}V${Y(100)}`, 'la nof') + p(`M${X(5)} ${Y(50)}V244M${X(8)} ${Y(20)}V244`, 'nof dash') + p(`M${X(5)} 248H${X(8)}M${X(5)} 243V253M${X(8)} 243V253`, 'nof ln') + t(X(6.5), 268, 'lead time', 'middle', 'b') + o(X(5), Y(50), 4.5, 4.5, 'g3') + t(X(5) + 8, Y(50) - 8, 'order', 'start', 'b') + t(X(8) + 7, Y(34), 'delivery', 'start', 'b')); };

  // price $10, variable cost $4, fixed costs $1 200: break-even at 200 units, $2 000
  F.breakeven = () => { const X = u => 58 + u * 1.02, Y = d => 262 - d * .062; return svg(306, 'Break-even chart',
    p(`M${X(200)} ${Y(2000)}L${X(320)} ${Y(3200)}V${Y(2480)}Z`, 'f2') + p(`M${X(0)} 22V${Y(0)}H446`, 'nof ln') + t(X(0), 16, '$', 'middle', 's') + p(`M${X(0)} ${Y(1200)}H${X(350)}`, 'nof dash') + p(`M${X(0)} ${Y(1200)}L${X(350)} ${Y(2600)}`, 'lb nof') + p(`M${X(0)} ${Y(0)}L${X(350)} ${Y(3500)}`, 'la nof') +
    p(`M${X(200)} ${Y(2000)}V${Y(0)}M${X(320)} ${Y(3200)}V${Y(0)}`, 'nof dash') + o(X(200), Y(2000), 5, 5, 'ink') + t(X(350) - 8, Y(3500) - 4, 'revenue', 'end', 'b') + t(446, Y(2300), 'total cost', 'end', 'hot') + t(X(250), Y(1000) + 4, 'fixed cost', 'middle', 's') + lab(X(308), Y(2800), X(334), Y(2720), 'profit') + t(X(52), Y(850), 'loss', 'middle', 's') +
    t(X(200), 279, '200', 'middle', 'b') + t(X(320), 279, '320', 'middle', 'b') + t(X(0), 279, '0', 'middle', 's') + p(`M${X(200)} 286H${X(320)}M${X(200)} 282V290M${X(320)} 282V290`, 'nof ln') + t(X(260), 302, 'margin of safety', 'middle', 's') + t(X(192), Y(2000) - 8, 'break-even', 'end', 'b')); };

  // A 4, B 3 after A, C 6 after A, D 5 after B, E 2 after C and D: critical path A-B-D-E = 14
  F.network = () => { const N = { 1: [34, 120, 0, 0], 2: [130, 120, 4, 4], 3: [226, 56, 7, 7], 4: [322, 120, 12, 12], 5: [424, 120, 14, 14] };
    const go = (a, b, w, hot) => { const [x1, y1] = N[a], [x2, y2] = N[b], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d; return arrow(`M${x1 + ux * 27} ${y1 + uy * 27}L${x2 - ux * 29} ${y2 - uy * 29}`, hot ? 'ar' : 'nof dash') + t((x1 + x2) / 2 - (uy < 0 ? 12 : uy > 0 ? -12 : 0), (y1 + y2) / 2 - (uy ? 8 : 13), w, uy < 0 ? 'end' : uy > 0 ? 'start' : 'middle', hot ? 'b' : 's'); };
    return svg(232, 'Network diagram with the critical path A, B, D, E of 14 days', TIP + go(1, 2, 'A 4', 1) + go(2, 3, 'B 3', 1) + go(3, 4, 'D 5', 1) + go(4, 5, 'E 2', 1) + arrow('M146 141Q226 214 304 144', 'nof dash') + t(226, 200, 'C 6', 'middle', 's') +
      Object.entries(N).map(([n, [x, y, e, l]]) => o(x, y, 26, 26, 'f1 ln') + p(`M${x} ${y - 26}V${y + 26}M${x} ${y}H${x + 26}`, 'nof ln') + t(x - 13, y + 5, n, 'middle', 'b') + t(x + 12, y - 6, e, 'middle', 's') + t(x + 12, y + 17, l, 'middle', 's')).join('') + t(10, 24, 'top right: EST', 'start', 's') + t(10, 42, 'bottom right: LFT', 'start', 's')); };

  F.tree = () => svg(250, 'Decision tree: expected value of two options',
    r(14, 108, 30, 30, 'f2 ln') + p('M44 118L170 62M44 128L170 186', 'nof ln') + o(186, 60, 16, 16, 'f1 ln') + o(186, 188, 16, 16, 'f1 ln') + p('M201 54L330 28M201 66L330 94M201 182L330 156M201 194L330 222', 'nof ln') +
    t(104, 72, 'launch', 'end', 'b') + t(100, 52, '−$40 000', 'end', 's') + t(100, 178, 'improve', 'end', 'b') + t(100, 196, '−$10 000', 'end', 's') +
    [[28, '0.6', '$100 000'], [94, '0.4', '$20 000'], [156, '0.8', '$50 000'], [222, '0.2', '$30 000']].map(([y, a, b], i) => t(264, y + (i % 2 ? 3 : 1), a, 'middle', 'b') + t(338, y + 5, b, 'start', 's')).join(''));
})();

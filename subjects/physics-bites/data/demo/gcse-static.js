(window.PB_DEMO = window.PB_DEMO || {})['gcse-static'] = [
  { after: 3, sim: 'efield', title: 'Seeing an electric field', steps: [
    { do: [{ choose: 'pm' }], say: 'Here are two small charges: plus 5 nanocoulombs on the left and minus 5 on the right. Each little arrow shows which way a positive charge would be pushed at that spot.', note: '+5 nC and −5 nC · arrows: the push on a + charge' },
    { say: 'Follow the arrows: they leave the positive charge and curve round into the negative one, just like field lines. Close to the charges the arrows are brighter, because the field is stronger there.', note: 'From + to −, strongest close to the charges' },
    { say: 'The small test charge at the top is positive. Its orange arrow points to the right: pushed away from the plus and pulled towards the minus. The readout gives the field there as 3600 newtons per coulomb.', note: 'Test charge: away from +, towards − · field 3600 N/C' },
    { say: 'An electron in the same spot would be pushed the other way, to the left, because it is negative. The arrows always show the push on a positive charge.', note: 'An electron is pushed against the arrows' },
    { say: 'Now I will make both charges positive. Predict: what happens to the arrows halfway between them?', note: 'Predict: two + charges. What happens in the middle?' },
    { do: [{ choose: 'pp' }], wait: 2, say: 'Every arrow now points away from both charges. Halfway between them the arrows almost vanish: each charge pushes away from itself, equally hard and in opposite directions, so the two pushes cancel.', note: '+ and +: the field cancels at the midpoint' },
    { say: 'The test charge is now pushed straight up, with 3800 newtons per coulomb. The sideways parts of the two pushes cancel, and the upward parts add.', note: 'Sideways parts cancel, upward parts add → 3800 N/C up' }
  ] },
  { after: 4, sim: 'plot', title: 'How big a voltage makes a spark?', spec: {
      x: [0, 20], y: [0, 70], xl: 'length of the spark (mm)', yl: 'voltage needed (kV)',
      curves: [{ f: '3*x', c: 'orange', label: 'about 3 kV for every mm of air' }],
      trace: 0, xn: 'gap', xu: 'mm', yn: 'V', yu: 'kV', dots: [{ x: '10', y: '30', label: '1 cm spark: 30 kV' }] },
    steps: [
      { say: 'Air is an insulator until the push on its electrons is strong enough to tear them off the air molecules. That happens at about 3 thousand volts for every millimetre of air.', note: 'Air breaks down at about 3 kV per mm (3 million V per m)' },
      { say: 'So the voltage needed for a spark grows in a straight line with the gap. Watch the yellow dot read it off as it climbs.', note: 'Longer gap → bigger voltage needed' },
      { say: 'A one centimetre spark from a door handle, 10 millimetres, needs about 30 thousand volts. Walking across a nylon carpet on a dry day can charge your body that much.', note: '1 cm spark: 10 × 3 = 30 kV' },
      { say: 'On a damp day the same carpet gives no spark. A thin film of water on surfaces lets the charge leak away before the voltage can build up this far.', note: 'Damp air: the charge leaks away first' },
      { say: 'That is the idea behind earthing a fuel tanker. The earth wire drains the charge away long before the voltage is big enough to jump a gap as a spark into the fuel vapour.', note: 'Earthing drains the charge before a spark can form' }
    ] }
];

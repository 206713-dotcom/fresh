(window.PB_DEMO = window.PB_DEMO || {})['gcse-induction'] = [
  { after: 0, sim: 'induction', title: 'When does the needle move?', steps: [
    { do: [{ set: { 'Speed': 0.5 } }], say: 'A bar magnet, north pole first, is lined up with a coil. The coil is joined to a centre-zero meter that shows the induced e.m.f. in millivolts.', note: 'Magnet, N pole first · coil · centre-zero meter (mV)' },
    { say: 'Before it moves, predict: will the needle move while the magnet is moving, or while it sits inside the coil?', note: 'Predict: when does the needle move?' },
    { do: [{ press: 'Push in' }], wait: 1, say: 'As the north pole enters the coil, the needle flicks to plus. The readout shows a peak of about 25 millivolts.', note: 'Push in: the needle flicks + (peak about 25 mV)' },
    { say: 'Now the magnet sits still inside the coil, and the needle is back on zero. A strong field inside the coil is not enough: the field through it has to be changing.', note: 'Magnet still → e.m.f. = 0' },
    { do: [{ press: 'Pull out' }], wait: 1, say: 'Pull it out and the needle flicks the other way. The field through the coil is now getting weaker instead of stronger, so the e.m.f. is reversed.', note: 'Pull out: the needle flicks − (the field is getting weaker)' },
    { say: 'So an e.m.f. is induced only while the turns of the coil are cutting through field lines. No change, no e.m.f.', note: 'e.m.f. only while the field through the coil changes' }
  ] },
  { after: 1, sim: 'induction', title: 'Faster means a bigger e.m.f.', steps: [
    { do: [{ set: { 'Speed': 0.2 }, secs: 0 }, { press: 'Push in' }], wait: 2, say: 'First, push the magnet in slowly, at 0.2 metres per second.', note: 'Slow push: 0.2 m/s' },
    { say: 'The needle barely moves: a peak of about 10 millivolts.', note: 'Peak about 10 mV' },
    { do: [{ press: 'Pull out' }], wait: 2, say: 'Pull it back out at the same slow speed: the same small flick, the other way.', note: 'Slow pull: a small flick the other way' },
    { say: 'Now predict: what will happen if I push it in five times faster?', note: 'Predict: 1.0 m/s, five times faster' },
    { do: [{ set: { 'Speed': 1 }, secs: 0 }, { press: 'Push in' }], wait: 1, say: 'The needle swings much further: a peak of about 45 millivolts, nearly five times as much. The field through the coil changes five times as fast, so the e.m.f. is about five times as big.', note: 'Peak about 45 mV: nearly 5 times as much' },
    { say: 'The magnet travels the same distance either way. A slow push gives a small e.m.f. for a long time; a fast push gives a big e.m.f. for a short time.', note: 'Slow: small e.m.f. for longer · fast: big e.m.f., briefly' },
    { say: 'A stronger magnet, or a coil with more turns, would also give a bigger e.m.f.: more field lines to cut, or more turns cutting them, each adding its own share.', note: 'Also bigger: stronger magnet, more turns' }
  ] },
  { after: 3, sim: 'plot', title: 'The output of an a.c. generator', spec: {
      x: [0, 0.2], y: [-12, 12], xl: 'time (s)', yl: 'e.m.f. (V)',
      params: [{ n: 'f', label: 'Turns per second', min: 5, max: 50, step: 5, v: 25, unit: '' }],
      curves: [{ f: '0.2*f*sin(2*PI*f*x)', c: 'blue', label: 'e.m.f. from the spinning coil' }],
      ghost: true, read: [{ label: 'Peak e.m.f.', f: '0.2*f', unit: 'V', d: 1 }, { label: 'Frequency', f: 'f', unit: 'Hz', d: 0 }] },
    steps: [
      { say: 'A coil spins 25 times a second between the poles of a magnet. This is the e.m.f. it makes, over a fifth of a second.', note: 'A coil turning 25 times a second' },
      { say: 'The e.m.f. rises, falls through zero and reverses, again and again: alternating. There is one cycle for every turn, so 25 cycles a second, 25 hertz.', note: 'One cycle per turn → 25 Hz' },
      { say: 'The peaks come when the coil lies flat along the field: its sides move straight across the field lines, cutting them fastest. The zeros come when it is upright and its sides slide along the lines, cutting none.', note: 'Flat: cutting fastest → peak · upright: cutting none → 0' },
      { say: 'If I spin it twice as fast, what happens to the wave? Think about its height and its spacing. Predict.', note: 'Predict: 50 turns a second' },
      { do: [{ set: { 'Turns per second': 50 } }], wait: 1, say: 'Twice as many cycles fit in, 50 hertz, and the peaks are twice as high, 10 volts instead of 5, because the sides now cut the field lines twice as fast.', note: '50 turns a second: 50 Hz and a 10 V peak' },
      { say: 'That is why a bicycle lamp run by a dynamo glows brighter the faster you pedal.', note: 'Faster turning → higher frequency and bigger e.m.f.' }
    ] }
];

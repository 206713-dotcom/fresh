(window.PB_DEMO = window.PB_DEMO || {})['gcse-forces'] = [
  { after: 0, sim: 'spring', title: 'Double the load, double the extension', steps: [
      { do: [{ set: { 'Damping': 1, 'Mass': 0.5, 'Spring constant': 20 } }], say: 'A 0.5 kilogram mass hangs on a spring with a spring constant of 20 newtons per metre. Its weight, about 4.9 newtons, stretches the spring.', note: 'm = 0.5 kg → load F = 4.9 N · k = 20 N/m' },
      { say: 'Read the extension under the picture: 24.5 centimetres. That is the load divided by the spring constant, 4.9 divided by 20, which is 0.245 metres.', note: 'x = F ÷ k = 4.9 ÷ 20 = 0.245 m = 24.5 cm' },
      { say: 'Predict: if I double the mass to 1 kilogram, what will the extension be?', note: 'Predict: double the load?' },
      { do: [{ set: { 'Mass': 1 } }], wait: 1, say: 'The extension doubles, to 49 centimetres. Twice the load, twice the stretch: that is what proportional means.', note: 'F = 9.8 N → x = 49.0 cm: doubled' },
      { say: 'It is the extension that doubles, not the length of the spring. A spring that starts 15 centimetres long does not end up twice as long.', note: 'Extension doubles, total length does not' },
      { do: [{ set: { 'Spring constant': 40 } }], wait: 1, say: 'Now swap in a stiffer spring, 40 newtons per metre, with the same 1 kilogram. The extension halves, back to 24.5 centimetres: a stiffer spring needs more force for each metre of stretch.', note: 'k = 40 N/m: x = 9.8 ÷ 40 = 24.5 cm' },
      { say: 'This model spring obeys Hooke’s law all the way. A real spring would stop doing so once it was stretched past its limit of proportionality.', note: 'Real springs: only up to the limit of proportionality' }
    ] },
  { after: 2, sim: 'forces', title: 'Force, mass and acceleration', steps: [
      { do: [{ press: 'Reset' }], say: 'A 2 kilogram trolley is pushed with 10 newtons, with no air resistance. The readout gives an acceleration of 5 metres per second squared: 10 divided by 2.', note: 'a = F ÷ m = 10 ÷ 2 = 5 m/s²' },
      { say: 'Look at the speed graph: a straight line. The same resultant force adds the same 5 metres per second every second.', note: 'Constant force → straight speed–time line' },
      { say: 'Predict: if I double the mass to 4 kilograms with the same push, what will the acceleration be?', note: 'Predict: double the mass?' },
      { do: [{ press: 'Reset' }, { set: { 'Mass': 4 }, secs: 0 }], wait: 1, say: 'It halves, to 2.5 metres per second squared, and the speed line is half as steep. The same push has twice as much mass to get moving.', note: 'a = 10 ÷ 4 = 2.5 m/s²' },
      { do: [{ press: 'Reset' }, { set: { 'Push force': 20 }, secs: 0 }], wait: 1, say: 'Double the push to 20 newtons as well, and the acceleration is back to 5: 20 divided by 4. What matters is the force for each kilogram.', note: 'a = 20 ÷ 4 = 5 m/s²' },
      { say: 'One newton is the resultant force that gives each kilogram an acceleration of 1 metre per second squared. Here 20 newtons on 4 kilograms is 5 for each kilogram.', note: '1 N gives 1 kg an acceleration of 1 m/s²' }
    ] },
  { after: 3, sim: 'forces', title: 'Drag grows until the forces balance', steps: [
      { do: [{ choose: 'on' }, { set: { 'Push force': 10, 'Mass': 2 }, secs: 0 }, { press: 'Reset' }], say: 'Now air resistance is on. The same 2 kilogram trolley is pushed with 10 newtons.', note: 'Push 10 N, m = 2 kg, with air resistance' },
      { wait: 1, say: 'Watch the red drag arrow. At first the trolley is slow and the drag is tiny, so almost all of the push is resultant force, and it speeds up quickly.', note: 'Slow → little drag → big resultant' },
      { say: 'As it speeds up, the drag grows, so the purple resultant arrow shrinks and the speed graph bends over.', note: 'Faster → more drag → smaller resultant' },
      { say: 'Once the drag reaches 10 newtons, equal to the push, the resultant is zero. The trolley keeps moving at a steady terminal speed, 4.5 metres per second, on the red dashed line.', note: 'Drag = push → resultant 0 → terminal speed 4.5 m/s' },
      { say: 'Predict: with a bigger push of 20 newtons, will the terminal speed be higher or lower?', note: 'Predict: push 20 N?' },
      { do: [{ press: 'Reset' }, { set: { 'Push force': 20 }, secs: 0 }], wait: 3, say: 'Higher. The drag now has to grow to 20 newtons before it balances the push, so the trolley must go faster first: 6.3 metres per second.', note: 'Push 20 N → terminal speed 6.3 m/s' },
      { say: 'A falling skydiver is the same story, with her weight in place of the push: she speeds up until the drag on her equals her weight.', note: 'Skydiver: drag grows until it equals her weight' }
    ] }
];

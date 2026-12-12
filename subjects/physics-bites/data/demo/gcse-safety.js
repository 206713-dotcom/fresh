(window.PB_DEMO = window.PB_DEMO || {})['gcse-safety'] = [
  { after: 1, sim: 'plot', title: 'Live and neutral: what the wires really do', spec: {
      x: [0, 60], y: [-400, 400], xl: 'time (ms)', yl: 'voltage (V)',
      curves: [{ f: '325*sin(2*PI*50*x/1000)', c: 'orange', label: 'live (brown)' }, { f: '0', c: 'blue', label: 'neutral (blue)' }],
      marks: [{ y: '230', label: '230 V (r.m.s.)', c: 'green' }],
      trace: 0, xn: 't', xu: 'ms', yn: 'V', yu: 'V' },
    steps: [
      { say: 'This is the voltage of the live wire and of the neutral wire in a UK socket, over 60 thousandths of a second.', note: 'Live and neutral voltages, over 60 ms' },
      { say: 'The live wire swings from plus 325 volts to minus 325 volts and back, 50 times every second. The neutral stays close to zero all the time.', note: 'Live: swings ±325 V, 50 times a second · neutral ≈ 0 V' },
      { say: 'So the danger is in the live wire. Touch it while you are in contact with the ground, and a current flows through you, whichever way the voltage is swinging at that moment.', note: 'The live wire is the dangerous one' },
      { say: 'Why is it called 230 volts, then? Because this swinging voltage heats things exactly as much as a steady 230 volts would. That is the green line.', note: '230 V is the r.m.s. value: the same heating as a steady 230 V' },
      { say: 'This is why switches and fuses always go in the live wire. Break the live, and nothing inside the appliance is left connected to these swings.', note: 'Switch and fuse in the live: off really means disconnected' }
    ] },
  { after: 2, sim: 'plot', title: 'Choosing the right fuse', spec: {
      x: [0, 3000], y: [0, 16], xl: 'power of the appliance (W)', yl: 'current drawn (A)',
      params: [{ n: 'V', label: 'Mains voltage', min: 110, max: 240, step: 10, v: 230, unit: 'V' }],
      curves: [{ f: 'x/V', c: 'blue', label: 'I = P ÷ V' }],
      marks: [{ y: '3', label: '3 A fuse', c: 'green' }, { y: '5', label: '5 A fuse', c: 'yellow' }, { y: '13', label: '13 A fuse', c: 'red' }],
      dots: [{ x: '60', y: '60/V', label: 'lamp' }, { x: '1000', y: '1000/V', label: 'iron' }, { x: '2500', y: '2500/V', label: 'kettle' }],
      ghost: true },
    steps: [
      { say: 'The current an appliance draws is its power divided by the mains voltage, 230 volts. The dashed lines are the three UK plug fuses: 3, 5 and 13 amps.', note: 'I = P ÷ V · plug fuses: 3 A, 5 A, 13 A' },
      { say: 'A 60 watt lamp draws only 0.26 amps, far below the lowest line, so a 3 amp fuse is enough.', note: 'Lamp: 60 ÷ 230 = 0.26 A → 3 A fuse' },
      { say: 'A 1 kilowatt iron draws 4.3 amps. That is above 3, so it needs the 5 amp fuse.', note: 'Iron: 1000 ÷ 230 = 4.3 A → 5 A fuse' },
      { say: 'A 2.5 kilowatt kettle draws 10.9 amps, so it needs 13 amps. The rule is the lowest fuse that is above the normal current.', note: 'Kettle: 2500 ÷ 230 = 10.9 A → 13 A fuse' },
      { say: 'Why not fit 13 amps everywhere? The lamp has a thin cable. A fault could send 10 amps through it, enough to overheat it, without ever melting a 13 amp fuse.', note: 'Too big a fuse: a fault can overheat the cable first' },
      { say: 'Some countries use mains of about 120 volts. Predict what happens to the current for the same kettle.', note: 'Predict: 120 V mains' },
      { do: [{ set: { 'Mains voltage': 120 } }], wait: 1, say: 'The line is almost twice as steep. The kettle would draw nearly 21 amps, right off the top of the graph, so it needs thicker cables. The same power at a lower voltage means a bigger current.', note: '120 V: kettle draws 2500 ÷ 120 ≈ 21 A' }
    ] },
  { after: 4, sim: 'plot', title: 'Why a fuse cannot save you', spec: {
      x: [0, 120], y: [0, 300], xl: 'resistance of your body (kΩ)', yl: 'current through you (mA)',
      curves: [{ f: '230/x', c: 'red', label: 'I = 230 V ÷ R' }],
      marks: [{ y: '30', label: 'an RCD trips at 30 mA', c: 'green' }],
      dots: [{ x: '1', y: '230', label: 'wet skin, about 1 kΩ' }, { x: '100', y: '2.3', label: 'dry skin' }],
      trace: 0, xn: 'R', xu: 'kΩ', yn: 'I', yu: 'mA' },
    steps: [
      { say: 'How much current flows through a person who touches the live wire? Ohm\'s law: 230 volts divided by the resistance of their body.', note: 'Current through the body: I = V ÷ R' },
      { say: 'With dry skin, about 100 kilohms, only 2.3 milliamps flows: a nasty tingle.', note: 'Dry: 230 V ÷ 100 kΩ = 2.3 mA' },
      { say: 'With wet skin the resistance can fall to about 1 kilohm, and the current shoots up to 230 milliamps, several times enough to stop a heart.', note: 'Wet: 230 V ÷ 1 kΩ = 230 mA' },
      { say: 'The green line is 30 milliamps, where an RCD trips. It notices that 30 milliamps less is coming back along the neutral than went out along the live, and cuts the supply within a few hundredths of a second.', note: 'RCD: live and neutral differ by 30 mA → off' },
      { say: 'Where would a 13 amp fuse sit on this graph? At 13 thousand milliamps, more than 40 times higher than the top. A fuse protects the cable, not you.', note: 'A 13 A fuse needs 13 000 mA: a shock never blows it' }
    ] }
];

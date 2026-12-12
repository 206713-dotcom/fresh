(window.PB_DEMO = window.PB_DEMO || {})['gcse-earth-moon'] = [
  { after: 1, sim: 'plot', title: 'Day length through the year', spec: {
      x: [0, 365], y: [0, 24], xl: 'day of the year (from 1 January)', yl: 'hours of daylight',
      params: [{ n: 'L', label: 'Latitude', min: 0, max: 60, step: 0.5, v: 51.5, unit: '° north' }],
      curves: [{ f: '2*acos(-tan(L*PI/180)*tan(23.4*PI/180*sin(2*PI*(x-80)/365)))*180/PI/15', c: 'orange', label: 'hours of daylight' }],
      marks: [{ x: '172', label: 'June', c: 'yellow' }, { x: '355', label: 'Dec', c: 'teal' }],
      trace: 0, ghost: true, xn: 'day', xu: '', yn: 'daylight', yu: 'h',
      read: [{ label: 'Midday Sun in June', f: '90 - abs(L - 23.4)', unit: '° up', d: 0 }, { label: 'in December', f: '90 - abs(L + 23.4)', unit: '° up', d: 0 }] },
    steps: [
      { say: 'This graph shows the hours of daylight through the year in London, 51 and a half degrees north of the equator.', note: 'Daylight through the year in London (51.5° N)' },
      { say: 'In June the northern half of the Earth is tilted towards the Sun, and London gets over 16 hours of daylight. In December it is tilted away, and the day shrinks to under 8 hours.', note: 'June: about 16.4 h · December: about 7.6 h' },
      { say: 'The Sun also climbs higher. The readout shows the midday Sun 62 degrees above the horizon in June, but only 15 in December, so winter sunlight hits the ground at a low slant and is spread thin.', note: 'Midday Sun: 62° up in June, 15° in December' },
      { say: 'Now move to Kuala Lumpur, 3 degrees north of the equator. Predict the shape of the graph.', note: 'Predict: latitude 3° N' },
      { do: [{ set: { 'Latitude': 3 } }], wait: 1, say: 'It is almost flat, close to 12 hours all year, and the midday Sun is high in every month: 70 degrees up in June and 64 in December. No real summer or winter.', note: '3° N: about 12 h all year · midday Sun 70° and 64°' },
      { say: 'So the seasons come from the tilt, not from the distance to the Sun. The Earth is actually closest to the Sun in early January, in the middle of London\'s winter.', note: 'The tilt makes the seasons, not the distance' }
    ] },
  { after: 2, sim: 'plot', title: 'How much of the Moon we see lit', spec: {
      x: [0, 29.5], y: [0, 100], xl: 'days after new Moon', yl: 'how much of the disc we see lit (%)',
      curves: [{ f: '50*(1 - cos(2*PI*x/29.5))', c: 'yellow', label: 'lit part of the disc' }],
      dots: [{ x: '7.375', y: '50', label: 'first quarter', c: 'teal' }, { x: '14.75', y: '100', label: 'full', c: 'teal' }, { x: '22.125', y: '50', label: 'last quarter', c: 'teal' }],
      trace: 0, xn: 'day', xu: '', yn: 'lit', yu: '%' },
    steps: [
      { say: 'The Sun always lights exactly half of the Moon. This graph shows how much of the Moon\'s disc we see lit, through one cycle of 29.5 days.', note: 'The lit part of the disc, through one 29.5-day cycle' },
      { say: 'At new Moon, day 0, the Moon is between the Earth and the Sun, and its lit half faces away from us. We see nothing.', note: 'New Moon: the lit half faces away → 0%' },
      { say: 'As the Moon moves round its orbit we see more and more of its lit half. After about 7 and a half days, a quarter of the way round, half the disc is lit: the first quarter.', note: 'First quarter: ¼ of the way round, ½ the disc lit' },
      { say: 'At about day 15 the Moon is on the far side of the Earth from the Sun, and the whole of its lit half faces us: full Moon. Then the lit part shrinks again.', note: 'Full Moon: opposite the Sun → 100%' },
      { say: 'The Earth\'s shadow plays no part in any of this. The phase is simply how much of the sunlit half is turned towards us.', note: 'Phases are not the Earth\'s shadow' }
    ] },
  { after: 4, sim: 'plot', title: 'Why the phases take 29.5 days, not 27.3', spec: {
      x: [0, 35], y: [0, 600], xl: 'days', yl: 'angle turned (degrees)',
      curves: [{ f: '360*x/27.3', c: 'blue', label: 'Moon round the Earth (against the stars)' }, { f: '360 + 360*x/365.25', c: 'orange', label: 'where it must reach to line up with the Sun again' }],
      marks: [{ x: '27.3', label: '27.3', c: 'blue' }, { x: '29.5', label: '29.5', c: 'orange' }],
      trace: 0, xn: 'day', xu: '', yn: 'Moon has turned', yu: '°' },
    steps: [
      { say: 'The blue line is the angle the Moon has gone round the Earth, measured against the stars. It reaches 360 degrees, one full orbit, after 27.3 days.', note: 'One orbit against the stars: 27.3 days' },
      { say: 'But the phases depend on where the Sun is. Because the Earth is moving round the Sun, the Sun\'s direction slowly moves too. The orange line is where the Moon must reach to line up with the Sun again: 360 degrees, plus that extra.', note: 'To repeat a phase: 360° plus the Sun\'s drift' },
      { say: 'In 27.3 days the Sun\'s direction moves on by about 27 degrees, so the Moon still has to catch up. How much longer will that take? Predict.', note: 'Predict: how long to catch up 27°?' },
      { say: 'The Moon covers about 13 degrees a day, so it needs about two more days. The lines cross at 29.5 days: the next new Moon.', note: 'Lines cross at 29.5 days: the next new Moon' },
      { say: 'It is like the minute hand of a clock, which needs more than an hour to catch the hour hand again, because the hour hand has moved on.', note: 'Like the clock\'s minute hand catching the hour hand' }
    ] }
];

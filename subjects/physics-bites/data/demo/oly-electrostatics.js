(window.PB_DEMO = window.PB_DEMO || {})['oly-electrostatics'] = [
  { after: 1, sim: 'plot', title: 'Field of a charged ball and of a shell', spec: {
      x: [0, 10], y: [0, 25], xl: 'distance from the centre r (cm)', yl: 'field E (kN/C), for Q = 1 nC',
      params: [{ n: 'R', label: 'Radius R', min: 2, max: 5, step: 0.5, v: 4, unit: 'cm' }],
      curves: [{ f: 'x < R ? 90*x/(R*R*R) : 90/(x*x)', c: 'blue', label: 'solid ball' },
               { f: 'x < R ? 0 : 90/(x*x)', c: 'orange', dash: true, label: 'thin shell' }],
      marks: [{ x: 'R', c: 'yellow' }],
      read: [{ label: 'Field at the surface', f: '90/(R*R)', unit: 'kN/C', d: 1 }, { label: 'Field at 6 cm', f: '90/36', unit: 'kN/C', d: 1 }],
      ghost: true },
    steps: [
      { say: 'The same charge, 1 nanocoulomb, spread evenly through a solid ball, in blue, or on a thin shell, in orange, both of radius 4 centimetres. Outside, the two lines are one: the field there depends only on the charge enclosed.', note: 'Outside: E = kQ/r² for both, only Q<sub>enc</sub> matters' },
      { say: 'Inside the ball the field rises in a straight line. A Gauss sphere of radius r encloses charge growing as r cubed, but spreads its flux over an area growing only as r squared, so the field goes as r.', note: 'Inside the ball: Q<sub>enc</sub> ∝ r³, area ∝ r² → E ∝ r' },
      { say: 'Inside the shell the field is exactly zero. From any point inside, a small cone picks out a near patch and a far patch of the shell. The far patch is bigger by the square of the distance, and its pull weaker by the same square, so they cancel.', note: 'Inside the shell: near and far patches cancel, E = 0' },
      { say: 'Now predict. If I squeeze the same charge into a ball of radius 2 centimetres, what happens to the field 6 centimetres from the centre?', note: 'Predict: R from 4 cm to 2 cm. E at 6 cm?' },
      { do: [{ set: { 'Radius': 2 }, secs: 2 }], say: 'Nothing at all: it stays at 2.5 kilonewtons per coulomb, and outside 4 centimetres the line lies on its old dashed copy. But the field at the surface quadruples, from 5.6 to 22.5, because the surface is twice as close to the centre.', note: 'E at 6 cm stays 2.5 kN/C; surface 5.6 → 22.5 kN/C' },
      { say: 'And at the very centre the field is zero for every size of ball: by symmetry there is no direction for it to point.', note: 'E = 0 at the centre, by symmetry' }
    ] },
  { after: 3, sim: 'plot', title: 'Potential inside a ball and a shell', spec: {
      x: [0, 10], y: [0, 700], xl: 'distance from the centre r (cm)', yl: 'potential V (V), for Q = 1 nC',
      params: [{ n: 'R', label: 'Radius R', min: 2, max: 5, step: 0.5, v: 3, unit: 'cm' }],
      curves: [{ f: 'x < R ? 450*(3 - x*x/(R*R))/R : 900/x', c: 'blue', label: 'solid ball' },
               { f: 'x < R ? 900/R : 900/x', c: 'orange', dash: true, label: 'thin shell' }],
      marks: [{ x: 'R', c: 'yellow' }],
      read: [{ label: 'Surface', f: '900/R', unit: 'V', d: 0 }, { label: 'Centre of the ball', f: '1350/R', unit: 'V', d: 0 }, { label: 'At 5 cm', f: '900/5', unit: 'V', d: 0 }],
      ghost: true },
    steps: [
      { say: 'The same nanocoulomb, now on a ball and a shell of radius 3 centimetres, and this time the potential. Outside, both fall as 1 over r, from 300 volts at the surface.', note: 'Outside: V = kQ/r, 300 V at the surface' },
      { say: 'Read the slopes: the field is minus the gradient of the potential. Inside the shell the orange line is flat, because the field there is zero, so moving a charge around inside costs no work.', note: 'E = −dV/dr: flat V inside the shell, E = 0' },
      { say: 'Inside the solid ball the field is not zero, so the potential keeps climbing as you go in. It climbs ever more gently, because the field shrinks towards the centre, and the top of the curve is flat where the field vanishes.', note: 'Inside the ball: E ≠ 0, so V keeps rising, flat at r = 0' },
      { say: 'The centre is at 450 volts, one and a half times the surface. The extra half is the work done against the field inside, the area under its straight line from the surface to the centre.', note: 'V(0) = 450 V = 1.5 × V(R): extra = ∫E dr inside' },
      { say: 'Before I squeeze the ball to 2 centimetres, predict the potential 5 centimetres from the centre.', note: 'Predict: R → 2 cm. V at 5 cm?' },
      { do: [{ set: { 'Radius': 2 }, secs: 2 }], say: 'Still 180 volts, because outside only the total charge matters. But the surface rises to 450 volts and the centre to 675: the same charge packed smaller sits at a higher potential and stores more energy, which goes as 1 over R.', note: 'V(5 cm) = 180 V; surface 450 V, centre 675 V; U ∝ 1/R' }
    ] },
  { after: 4, sim: 'efield', title: 'The image charge behind a metal plate', steps: [
    { do: [{ choose: 'pm' }], say: 'A positive charge and a negative one, 18 centimetres apart. Look at the vertical line exactly halfway between them, where the small test charge sits.', note: '+5 nC and −5 nC, 18 cm apart; look at the middle line' },
    { say: 'Every point on that line is the same distance from both charges, so their potentials, one positive and one negative, cancel exactly. The whole line sits at zero volts, just like an earthed metal plate.', note: 'Middle line: V = kq/r − kq/r = 0, an equipotential' },
    { say: 'The orange arrow on the test charge points straight across the line, at right angles to it. A field always meets an equipotential at right angles, and the surface of a metal is one.', note: 'The field crosses it at 90°, as at a metal surface' },
    { say: 'So cover the right half with an earthed plate. On the left nothing has changed: the same real charge and the same zero volt boundary, so by the uniqueness theorem the same field. The negative charge was never there. It is the image.', note: 'Same charge + same boundary → same field (uniqueness)' },
    { say: 'Here the field at the plate is 3600 newtons per coulomb. It is strongest right opposite the charge, where the arrows are darkest, and that is where the induced negative charge on the plate is densest.', note: 'E at the plate 3600 N/C; σ = ε₀E is largest opposite q' },
    { do: [{ choose: 'pp' }], say: 'Compare two equal positive charges. Now the arrow on the middle line points along the line, not across it, so that line is not an equipotential and no flat plate could replace it.', note: '+ and +: field runs along the line, not an equipotential' },
    { do: [{ choose: 'pm' }], say: 'Back to the plate. The force on the real charge is the pull of its image, twice as far away, but the work to remove it is only half that for two real charges: as it leaves, the image leaves too, and the field fills only the space in front of the plate.', note: 'F = q²/(16πε₀d²); work = half that for two real charges' }
  ] }
];

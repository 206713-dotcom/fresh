/* How each piece of apparatus is really used in a school lab: shown in the 3D lab when you walk up to it. */
export const USAGE = {
  beaker: { steps: [
    'Pick a beaker big enough that the liquid fills no more than about two thirds of it.',
    'Pour liquid in slowly down a glass rod or down the inside wall to stop splashing.',
    'To heat it, stand it in the middle of a gauze on a tripod and stir with a glass rod.',
    'Let it cool on a heat-proof mat, then pour out from the spout.'
  ], care: 'Hot glass looks exactly like cold glass, so always leave a heated beaker to cool before you pick it up.' },
  conical: { steps: [
    'Rinse the flask with distilled water only. It does not need to be dry.',
    'Run the measured solution in from the pipette, then add two or three drops of indicator.',
    'Stand it on a white tile with the burette tip just inside the neck.',
    'Swirl with one hand all the time while your other hand controls the burette tap.',
    'Near the end-point, wash any drops on the inside wall down with a little distilled water.'
  ], care: 'Never rinse the flask with the solution you are about to pipette into it, because the extra left inside changes the amount in the flask and gives a wrong titre.' },
  testtube: { steps: [
    'Stand the tube in a rack and add only a few cm³ of liquid, so it is less than a third full.',
    'Add the second reagent a few drops at a time and watch for any change.',
    'Mix by flicking the bottom of the tube gently with a finger. Never put your thumb over the top.',
    'To heat it, grip it in a holder, hold it at an angle and keep it moving in the flame.'
  ], care: 'Never look down into a test tube, and smell a gas only by wafting a little of it towards your nose with your hand.' },
  boilingtube: { steps: [
    'Fill the tube no more than about a third full.',
    'Add a few anti-bumping granules if you are going to boil the liquid.',
    'Hold it at an angle in a holder, or clamp it near the top, with the mouth pointing away from people.',
    'Heat gently near the top of the liquid and keep the tube moving so it boils smoothly.',
    'Stand it in a rack to cool before you touch the glass.'
  ], care: 'A liquid heated only at the very bottom can boil suddenly and shoot out of the tube, which is called bumping.' },
  rbf: { steps: [
    'Fill the flask no more than half full and add a few anti-bumping granules.',
    'Clamp it firmly at the neck so it cannot tip or fall.',
    'Fit the condenser or still head before you start heating.',
    'Heat it evenly with a heating mantle or a water bath and raise the temperature slowly.',
    'Let it cool fully before you unclamp it or take the apparatus apart.'
  ], care: 'Never heat a flask that is completely sealed, because the pressure inside can burst the glass.' },
  basin: { steps: [
    'Pour in the solution until the basin is no more than half full.',
    'Stand it on a gauze on a tripod, or over a beaker of boiling water for gentler heating.',
    'Heat gently and stop as soon as crystals start to appear at the edge of the liquid.',
    'Leave it to cool slowly, then filter off the crystals and dry them between filter papers.'
  ], care: 'Do not boil the solution dry, because the hot solid spits out of the basin and some salts break down when overheated.' },
  crucible: { steps: [
    'Weigh the clean, dry crucible with its lid, then weigh it again with the solid inside.',
    'Sit it on a pipeclay triangle on a tripod and heat gently at first, then strongly.',
    'Leave it to cool with the lid on, then weigh it again.',
    'Heat, cool and weigh again until two readings are the same. This is heating to constant mass.'
  ], care: 'Weighing the crucible while it is still warm gives a wrong mass, so let it cool completely first and move it only with tongs.' },
  watch: { steps: [
    'Rest it on top of a beaker, curved side down, to keep dust out and stop splashes.',
    'To grow crystals, put a few drops of solution on it and leave it somewhere warm.',
    'Hold it by the edge so your fingers do not touch the sample.',
    'You can also use it to carry or weigh a small amount of a solid.'
  ], care: 'Do not heat a watch glass directly in a flame, because the thin glass cracks easily.' },
  cylinder: { steps: [
    'Choose the smallest cylinder that will hold the volume you need.',
    'Stand it on a flat bench. Do not hold it in your hand while you read it.',
    'Pour in liquid to just below the level you want, then add the last part with a dropping pipette.',
    'Bend down so your eye is level with the liquid and read the bottom of the meniscus.',
    'When you pour the liquid out, let the cylinder drain for a few seconds.'
  ], care: 'Reading the scale from above or below the liquid level (a parallax error) makes the volume look larger or smaller than it is.' },
  burette: { steps: [
    'Rinse the burette with a little of the solution that will go in it and let it run out through the tap.',
    'Clamp it vertically, close the tap and fill it to above the zero mark through a small funnel.',
    'Take the funnel out, then run some solution through the tap to fill the jet and push out air bubbles.',
    'Read the bottom of the meniscus at eye level, to the nearest 0.05 cm³, before and after you titrate.',
    'Add the solution quickly at first, then drop by drop near the end-point while you swirl the flask.'
  ], care: 'An air bubble in the jet that comes out during the titration makes your titre larger than the volume really added.' },
  pipette: { steps: [
    'Rinse the pipette with a little of the solution you are going to measure.',
    'With the filler on, keep the tip well below the surface and draw liquid up to just above the mark.',
    'Let liquid out slowly until the bottom of the meniscus sits exactly on the mark at eye level.',
    'Run the liquid into the conical flask with the tip touching the inside wall.',
    'When it stops flowing, keep the tip on the wall for a few seconds and then take it away.'
  ], care: 'Do not blow or shake out the last drop in the tip, because the pipette is made to deliver the right volume with that drop left behind.' },
  syringe: { steps: [
    'Check that the plunger slides freely, then push it right in so the reading starts at zero.',
    'Clamp the syringe horizontally. Tighten the clamp gently so it does not squeeze the barrel.',
    'Join it to the reaction flask with a bung and tube, and check that every joint is airtight.',
    'Add the reactant, push the bung in at once and start the stop clock.',
    'Read the volume at regular times until it stops changing.'
  ], care: 'Some gas escapes before the bung goes in, so fit the bung as fast as you can and never make more gas than the syringe can hold.' },
  thermometer: { steps: [
    'Check that the liquid thread inside has no gaps before you use it.',
    'Hold it so the bulb is in the middle of the liquid, not touching the bottom or sides.',
    'Stir gently and wait until the reading stops changing.',
    'Read the scale at eye level while the bulb is still in the liquid.',
    'Record the reading to the nearest half of a scale division, with the unit °C.'
  ], care: 'Lifting the thermometer out of the liquid to read it gives a wrong value, because the reading starts to change at once.' },
  balance: { steps: [
    'Check that the balance is on a flat surface away from draughts and that the pan is clean and dry.',
    'Wait for it to show zero, then put the empty container on the pan and press Tare.',
    'Add the solid a little at a time with a spatula until you reach the mass you need.',
    'Wait for the reading to settle, then write down every digit shown on the display.'
  ], care: 'Do not weigh anything that is still warm, because the rising warm air makes the reading unsteady and too low.' },
  dropper: { steps: [
    'Squeeze the teat before the tip goes into the liquid, then release it slowly to draw liquid up.',
    'Hold the pipette upright so liquid never runs back into the rubber teat.',
    'Squeeze gently to add one drop at a time and swirl after each drop.',
    'Rinse it with distilled water before you use it for a different liquid.'
  ], care: 'Putting a used dropper into a different bottle contaminates the whole bottle, so use a clean one for each liquid.' },
  funnel: { steps: [
    'Fold a filter paper in half and in half again, then open one layer to make a cone.',
    'Sit the cone in the funnel and wet it with a little distilled water so it sticks to the glass.',
    'Support the funnel in the neck of a conical flask or in a clamp ring over a beaker.',
    'Pour the mixture slowly down a glass rod. Keep the liquid level below the top of the paper.',
    'Wash the residue with a little distilled water, then leave the paper to dry.'
  ], care: 'If the liquid rises above the edge of the filter paper, solid slips down the outside of the paper into the filtrate.' },
  rod: { steps: [
    'Stir gently in circles without knocking the sides or bottom of the container.',
    'To pour neatly, hold the rod against the spout so the liquid runs down it into the next container.',
    'Use the tip to carry one drop of solution onto a piece of indicator paper.',
    'Rinse it with distilled water and dry it before you use it in another solution.'
  ], care: 'Do not use a glass rod to crush lumps of solid, because it can snap or punch through the bottom of a test tube.' },
  spatula: { steps: [
    'Start with a clean, dry spatula.',
    'Take a small amount of solid from the jar and put the lid back on the jar straight away.',
    'Tap the spatula gently with a finger to add the solid a little at a time.',
    'Wash and dry the spatula before you use it for a different chemical.'
  ], care: 'Never put spare solid back into the jar, because it may contaminate the whole stock.' },
  washbottle: { steps: [
    'Check that the bottle is labelled distilled water or deionised water.',
    'Point the nozzle where you want the water and squeeze the bottle gently.',
    'Rinse every trace of solution from a beaker, rod or funnel into your flask.',
    'Use it to wash drops down the inside wall of a titration flask.',
    'Near a graduation mark, stop and add the last drops with a dropping pipette instead.'
  ], care: 'Do not let the nozzle touch any solution, or the water inside the bottle will no longer be pure.' },
  bunsen: { steps: [
    'Tie back long hair, put on eye protection and stand the burner on a heat-proof mat.',
    'Check the rubber tube for cracks and push it firmly onto the gas tap.',
    'Close the air hole and light a match or splint. Then turn on the gas and light it at the top.',
    'Open the air hole for the blue flame when heating. The hottest part is just above the inner blue cone.',
    'Turn the gas off at the tap when you finish and leave the burner to cool.'
  ], care: 'Never leave a lit Bunsen burner unattended, and turn the gas off at the tap at once if the flame goes out.' },
  tripod: { steps: [
    'Stand the tripod on a heat-proof mat and check that it does not wobble.',
    'Put a gauze on top, or a pipeclay triangle if you are heating a crucible.',
    'Place the container in the centre so it cannot slide off.',
    'Light the Bunsen burner beside the tripod, then slide it underneath.',
    'After heating, move the burner out first and leave everything to cool.'
  ], care: 'Move the burner away before you reach over the tripod, because both the flame and the hot metal can burn you.' },
  gauze: { steps: [
    'Check that the gauze is flat and has no holes burnt through it.',
    'Lay it centrally on the tripod before you put anything on top.',
    'Stand a flat-bottomed container, such as a beaker, in the middle of the gauze.',
    'After heating, leave it to cool or lift it off with tongs.'
  ], care: 'A gauze stays hot for several minutes after the flame is out and looks no different, so never pick it up with your fingers.' },
  clamp: { steps: [
    'Stand the base flat on the bench so the apparatus will hang over the base, not beside it.',
    'Fix the boss to the rod, fit the clamp into the boss and tighten both screws.',
    'Grip the glassware in the padded jaws until it is held firmly but not squeezed. Clamp a flask at its neck.',
    'Check from the front and from the side that a burette is vertical.'
  ], care: 'If the weight of the apparatus is not above the base, the whole stand can topple over and break the glassware.' },
  rack: { steps: [
    'Stand the rack on a flat part of the bench, away from the edge.',
    'Put the empty tubes in the rack before you pour anything into them.',
    'Label the tubes or keep them in a fixed order so you know what is in each one.',
    'Stand heated tubes in the rack to cool instead of laying them on the bench.'
  ], care: 'Unlabelled tubes are easy to mix up, so label them before you add any chemicals.' },
  volflask: { steps: [
    'Weigh the solid accurately and dissolve it in a beaker with a little distilled water.',
    'Pour the solution into the flask through a funnel, down a glass rod.',
    'Rinse the beaker, rod and funnel several times with distilled water and add all the rinsings.',
    'Add distilled water to just below the mark, then use a dropping pipette to reach the mark exactly.',
    'Put the stopper in and turn the flask upside down several times to mix.'
  ], care: 'If you go over the mark you cannot fix it by taking liquid out, so you must start again.' },
  gasjar: { steps: [
    'Choose the method. Collect over water if the gas does not dissolve much, such as hydrogen or oxygen.',
    'For a gas that is denser than air, stand the jar upright and lead the delivery tube to the bottom.',
    'For a gas that is less dense than air, such as ammonia, hold the jar upside down over the tube.',
    'When the jar is full, slide the greased cover across the mouth before you move it.',
    'Keep a jar of a gas that is less dense than air upside down until you test it.'
  ], care: 'Test the gas soon after you collect it, because it slowly mixes with air even under a cover.' },
  polycup: { steps: [
    'Stand the cup inside a beaker so it cannot fall over.',
    'Measure the first solution into the cup and record its steady temperature.',
    'Add the second reactant, put the lid on and stir gently.',
    'Record the highest temperature reached, or the lowest if the mixture gets colder.',
    'For better results, record the temperature at regular times and plot a graph to allow for heat loss.'
  ], care: 'Some heat is always exchanged with the air, so the temperature change you measure is a little smaller than the true value.' },
  coppercan: { steps: [
    'Measure a known volume of cold water into the can with a measuring cylinder.',
    'Clamp the can a small, fixed distance above the wick of the spirit burner.',
    'Stir the water and record its starting temperature.',
    'Light the burner, keep stirring and heat until the temperature has risen by a set amount.',
    'Put out the flame, keep stirring and record the highest temperature reached.'
  ], care: 'Most of the error comes from heat lost to the air, so shield the flame from draughts and keep the gap the same every time.' },
  filler: { steps: [
    'Hold the pipette near its top and push it gently into the filler with a slight twist.',
    'Squeeze the air out of the bulb before the pipette tip goes into the liquid.',
    'Draw the liquid up slowly until it is just above the mark.',
    'Release liquid gently to bring the meniscus down to the mark, and then to empty the pipette.',
    'Never let liquid rise into the filler. If it does, tell your teacher so it can be cleaned.'
  ], care: 'Hold the pipette close to the top when you push the filler on, because a pipette held low down can snap and cut your hand.' },
  stopclock: { steps: [
    'Reset the clock to zero before each run.',
    'Get everything ready so you can start the clock at the exact moment the reactants mix.',
    'Leave the clock running and read it at the set times. Do not stop it between readings.',
    'Stop it at the agreed end, such as when the cross can no longer be seen.',
    'Write the time down in seconds straight away.'
  ], care: 'A display of 1:30 means 1 minute 30 seconds, which is 90 s and not 1.30 minutes.' },
  phmeter: { steps: [
    'Rinse the probe with distilled water and gently blot it dry with tissue.',
    'Calibrate the meter using buffer solutions of known pH.',
    'Dip the glass bulb fully into the test solution and swirl gently.',
    'Wait until the reading is steady, then record it.',
    'Rinse the probe again and put it back in its storage solution.'
  ], care: 'The glass bulb is thin and fragile, and a probe that has not been calibrated or has dried out gives wrong pH values.' },
  mortar: { steps: [
    'Put in only a small amount of solid at a time.',
    'Hold the mortar steady on the bench with one hand.',
    'Press down with the pestle and grind with a firm circular movement.',
    'Scrape the powder out with a clean spatula.',
    'Wash and dry the mortar and pestle before you grind anything else.'
  ], care: 'Hammering with the pestle throws bits of solid out and can chip the mortar, so always press and twist instead.' },
  tongs: { steps: [
    'Check that the tongs are clean and that the jaws close properly.',
    'Grip the crucible or basin firmly with the jaws.',
    'Lift it straight up and carry it only a short way to a heat-proof mat placed close by.',
    'To lift a crucible lid, grip its knob or edge with the tips of the tongs.'
  ], care: 'Tongs are not made for test tubes or for beakers full of liquid, which can slip out and spill.' },
  ttholder: { steps: [
    'Clip the holder around the tube just below the rim.',
    'Hold the tube at an angle with its mouth pointing away from you and other people.',
    'Move the tube in and out of the flame so the contents warm evenly.',
    'When you finish, stand the tube in a rack and then take the holder off.'
  ], care: 'Do not squeeze the handles while you are heating, because that opens the jaws and the hot tube falls out.' },
  spirit: { steps: [
    'Weigh the burner with its cap on and record the mass.',
    'Stand it on a heat-proof mat under the calorimeter, take off the cap and light the wick.',
    'When the water has warmed enough, put the cap back on to put out the flame.',
    'Weigh the burner with its cap again straight away.',
    'Subtract the second mass from the first to find the mass of fuel burned.'
  ], care: 'Never carry or refill a burner while it is alight, because spilled fuel catches fire very easily.' },
  waterbath: { steps: [
    'Fill the bath so the water level is above the level of the liquid in your tube or flask.',
    'Set the temperature you need and wait for the bath to reach it.',
    'Check the real temperature with a thermometer in the water.',
    'Stand the tube or flask in the water and give the contents a few minutes to warm up.',
    'For a simple bath, use a beaker of hot water from a kettle and add hot or cold water to adjust it.'
  ], care: 'When you warm a flammable liquid, make sure there are no flames anywhere nearby, because the vapour can travel and catch fire.' },
  mat: { steps: [
    'Put the mat on a flat, clear part of the bench, away from the edge and from paper and books.',
    'Stand the Bunsen burner and tripod on it before you light the gas.',
    'Put hot crucibles, gauzes and glassware on it to cool.',
    'Let the mat itself cool before you put it away.'
  ], care: 'The mat stays hot where something has been heated, so do not rest your hand or your notes on it.' },
  triangle: { steps: [
    'Check that none of the clay tubes on the wires is cracked or missing.',
    'Lay the triangle on the tripod so its wires rest securely across the top.',
    'Sit the crucible in the triangle so it is held firmly and cannot fall through.',
    'Heat the crucible directly with the flame, then let it cool before you lift it with tongs.'
  ], care: 'Make sure the crucible sits securely before you light the burner, because a crucible that tips will spill very hot solid.' },
  tile: { steps: [
    'Wipe the tile so it is clean, white and dry.',
    'Put it on the base of the clamp stand, directly under the burette tip.',
    'Stand the conical flask on it and watch the colour against the white surface as you swirl.',
    'You can also lay indicator paper on it and test drops of solution there.'
  ], care: 'A stained or coloured background makes it easy to miss the first permanent colour change and add too much from the burette.' },
  bung: { steps: [
    'Choose a bung that fits about half way into the neck.',
    'Hold the glass close to the neck and push the bung in with a gentle twist.',
    'Check that it is airtight if you are collecting or measuring a gas.',
    'To take it out, hold the neck and twist the bung gently. Do not pull it sideways.'
  ], care: 'Never heat a container that is sealed with a solid bung, because the pressure can blow the bung out or burst the glass.' },
  delivery: { steps: [
    'Push the bung end firmly into the flask or tube where the gas is made.',
    'Put the other end where the gas is collected, such as under an upturned jar in a trough.',
    'Let the first bubbles escape, because they are mostly air pushed out of the apparatus.',
    'Collect the gas and check that none is leaking from around the bung.',
    'If you are heating, lift the tube out of the water before you take the heat away.'
  ], care: 'If you stop heating while the tube is still under water, cold water is sucked back into the hot tube and can crack it.' },
  trough: { steps: [
    'Half fill the trough with water and put a beehive shelf in it if you have one.',
    'Fill the jar or measuring cylinder to the brim with water and cover its mouth.',
    'Turn it upside down in the trough and uncover it under the water so no air gets in.',
    'Put the end of the delivery tube under the mouth of the jar and collect the gas.',
    'Cover the jar under water before you lift it out.'
  ], care: 'An air bubble in the upturned cylinder at the start makes the gas volume you read too large.' },
  cotton: { steps: [
    'Pull off a small piece and shape it into a loose plug.',
    'Add the reactants to the flask on the balance, then put the plug in the neck at once.',
    'Start the stop clock and record the mass at regular times.',
    'Carry on until the mass stops changing.'
  ], care: 'The plug must be loose enough for gas to escape, because a tight plug traps the gas and the mass does not fall properly.' },
  sepfunnel: { steps: [
    'Check that the tap is closed, support the funnel in a ring or clamp and put a beaker underneath.',
    'Pour in the mixture through the top and put the stopper in.',
    'To shake it, hold the stopper in, turn it upside down and open the tap often to let gas out.',
    'Stand it upright again and wait until the two layers have separated completely.',
    'Take the stopper out, run off the lower layer, then collect the upper layer in a clean container.'
  ], care: 'The liquid will not run out smoothly unless you take the stopper out first, because air must be able to get in at the top.' },
  condenser: { steps: [
    'Clamp the condenser at its middle so it slopes gently downwards from the still head.',
    'Connect the lower water inlet to the cold tap and lead the tube from the upper outlet to the sink.',
    'Turn the water on to a slow, steady flow before you start heating.',
    'Put a clean container under the open end to collect the distillate.',
    'Keep the water running until heating has stopped and the apparatus has cooled.'
  ], care: 'The collecting end must stay open to the air, because heating a completely sealed apparatus can make it burst.' },
  fraccol: { steps: [
    'Fit the column upright between the flask and the still head.',
    'Heat the flask gently so the temperature at the top of the column rises slowly.',
    'Collect the first fraction while the thermometer reading stays steady.',
    'Change the collecting container when the temperature starts to rise again.',
    'Label each fraction with the temperature range at which it was collected.'
  ], care: 'Heating too strongly pushes both liquids up the column together, so the fractions are not pure.' },
  chroma: { steps: [
    'Rule a pencil line near the bottom of the paper and mark where each spot will go.',
    'Put a small spot of each sample on the line and let it dry.',
    'Hang the paper in a container with a little solvent, with the pencil line above the solvent surface.',
    'Cover the container and leave it still until the solvent is near the top of the paper.',
    'Take the paper out, mark the solvent front in pencil straight away and leave it to dry.'
  ], care: 'If you do not mark the solvent front before it dries, you cannot measure the distance you need for the Rf value.' },
  capillary: { steps: [
    'Dip the end of the tube into the sample so a little liquid rises inside it.',
    'Touch the end briefly onto the pencil line to leave a very small spot.',
    'Let the spot dry, then touch again in the same place if it needs to be darker.',
    'Use a new tube for each sample.'
  ], care: 'Capillary tubes break very easily, so handle them gently and put used ones in the broken glass bin.' },
  indpaper: { steps: [
    'Tear off a small piece and place it on a clean white tile.',
    'For a solution, carry one drop onto the paper with a clean glass rod.',
    'For a gas, damp the paper with distilled water and hold it in the mouth of the tube, not touching the glass.',
    'Compare universal indicator paper with its colour chart straight away.'
  ], care: 'Never dip the paper into the stock bottle, because dye from the paper contaminates the solution.' },
  splint: { steps: [
    'Collect the gas in a test tube and keep it closed with a bung or your thumb until you are ready.',
    'For hydrogen, light the splint and hold the flame at the mouth of the tube as you open it.',
    'For oxygen, light the splint, blow the flame out so the tip glows, then push it into the tube.',
    'Put the used splint on a heat-proof mat or in water, not straight into the bin.'
  ], care: 'Only test a small test tube of gas, and never bring a flame near the apparatus where hydrogen is being made.' },
  nichrome: { steps: [
    'Dip the loop in hydrochloric acid and hold it in a blue flame. Repeat until it gives no colour.',
    'Dip the clean loop in the acid again and then into the solid so a little sticks to it.',
    'Hold the loop in the edge of the blue Bunsen flame.',
    'Note the first colour you see, then clean the loop before the next sample.'
  ], care: 'A tiny trace of sodium gives a strong yellow flame that hides other colours, so clean the wire until it gives no colour.' },
  powerpack: { steps: [
    'Check that the power supply is switched off before you connect anything.',
    'Set it to a low voltage and use the d.c. terminals.',
    'Connect the red positive terminal and the black negative terminal to the circuit with leads.',
    'Check the whole circuit, then switch on.',
    'Switch off before you change the circuit or lift the electrodes out.'
  ], care: 'Keep the power supply and its mains lead away from spilled solutions, and switch it off before you touch the circuit.' },
  electrode: { steps: [
    'Clean the electrodes. Rub metal ones with emery paper to remove any coating.',
    'Fix them in the beaker so they are apart and cannot touch each other.',
    'Dip both into the electrolyte to the same depth and connect them to the power supply.',
    'Switch on and watch each electrode for bubbles, a solid coating or a colour change.',
    'To find a change in mass, weigh the dry electrode first, then rinse, dry and weigh it again afterwards.'
  ], care: 'If the two electrodes touch, the current takes a short cut through them and no electrolysis happens.' },
  bulb: { steps: [
    'Connect the bulb in series with the power supply and the two electrodes.',
    'Touch the electrodes together for a moment to check that the bulb lights.',
    'Dip the electrodes into the substance without letting them touch.',
    'Note whether the bulb lights and how bright it is.',
    'Rinse and dry the electrodes before you test the next substance.'
  ], care: 'A bulb that stays dark does not prove there is no current, because a weak conductor may pass too little current to light it.' },
  ammeter: { steps: [
    'Switch the power supply off before you connect the meter.',
    'Connect it in series, with its positive terminal towards the positive terminal of the supply.',
    'Switch on and wait for the reading to settle.',
    'Record the current with its unit, the amp (A).',
    'During electrolysis, check the reading regularly and keep the current constant.'
  ], care: 'Never connect an ammeter straight across the power supply, because a very large current flows through it and can damage it.' },
  hotplate: { steps: [
    'Stand the hot plate on a flat, dry surface and check that the top is clean.',
    'Put the beaker or flask in the centre of the plate.',
    'If you are stirring, drop in the stirrer bar and turn the speed up slowly from the lowest setting.',
    'Turn the heat control up a little at a time and watch the liquid.',
    'Switch off after use and leave the plate to cool.'
  ], care: 'A hot plate looks the same hot or cold and stays hot long after it is switched off, so never touch the top.' },
  mantle: { steps: [
    'Clamp the flask at the neck so that it sits snugly in the mantle.',
    'Add anti-bumping granules while the liquid is still cold.',
    'Start on a low setting and turn the heat up gradually.',
    'To stop heating quickly, switch off and lower the mantle away from the flask.'
  ], care: 'Never add anti-bumping granules to a liquid that is already hot, because it can boil over violently.' },
  icebath: { steps: [
    'Fill a beaker or bowl with crushed ice and add a little cold water.',
    'Stand the tube or flask in it so the icy water comes above the level of the liquid inside.',
    'Clamp or hold the container so it cannot float or tip over.',
    'Check the temperature with a thermometer and add more ice as it melts.'
  ], care: 'Ice on its own touches the glass in only a few places and cools poorly, so always add some water to the ice.' },
  reflux: { steps: [
    'Put the mixture and anti-bumping granules in the flask. It should be no more than half full.',
    'Fit the condenser upright on top of the flask and clamp the flask at its neck.',
    'Connect the water so it enters at the bottom and leaves at the top, then turn it on.',
    'Heat gently so the vapour condenses and drips back from the lower part of the condenser.',
    'When the time is up, stop heating but keep the water running until the flask is cool.'
  ], care: 'Turn the cooling water on before you start heating, or hot flammable vapour will escape from the open top.' },
  stillhead: { steps: [
    'Fit the still head into the neck of the distillation flask.',
    'Push the thermometer in until its bulb is level with the side arm.',
    'Join the side arm to the condenser and check that every joint fits tightly.',
    'Heat the flask and record the steady temperature while liquid is distilling over.'
  ], care: 'A loose joint lets hot flammable vapour leak out near the heater, so check every joint before you heat.' },
  dropfun: { steps: [
    'Check that the tap is closed before you put any liquid in.',
    'Fit the funnel into the neck of the reaction flask and pour the liquid into it.',
    'Open the tap a little so the liquid drips in slowly, and swirl or stir the flask.',
    'Watch the temperature and close the tap if the reaction gets too fast.'
  ], care: 'Running the liquid in too quickly can make an exothermic reaction boil over, so always add it drop by drop.' },
  buchner: { steps: [
    'Clamp the flask and join its side arm to the suction pump with thick-walled tubing.',
    'Lay a filter paper flat in the funnel so it covers all the holes, and damp it with solvent.',
    'Turn on the suction, then pour the mixture into the middle of the paper.',
    'Wash the crystals with a little ice-cold solvent and keep the suction on to pull air through them.',
    'Pull the tubing off the flask before you turn the pump off.'
  ], care: 'If you turn off a water pump while the tubing is still attached, water can be sucked back into the flask and spoil the filtrate.' },
  cuvette: { steps: [
    'Rinse the cuvette with a little of the solution you are going to measure.',
    'Fill it about three quarters full and tap it gently to remove air bubbles.',
    'Wipe the clear sides with a soft tissue.',
    'Place it in the colorimeter with the clear sides in the path of the light.'
  ], care: 'Fingerprints, scratches or drops on the clear sides block some light and make the absorbance reading too high.' },
  colorimeter: { steps: [
    'Switch it on and fit the filter that lets through the colour the solution absorbs most strongly.',
    'Put in a cuvette of distilled water (the blank) and set the reading to zero.',
    'Swap in the cuvette of your sample, close the lid and record the absorbance.',
    'Measure solutions of known concentration and plot a calibration curve.',
    'Read the concentration of your unknown solution from the curve.'
  ], care: 'Zero the colorimeter with the blank again each time you change the filter, and always close the lid so no stray light gets in.' },
  mpapp: { steps: [
    'Make sure the solid is completely dry, then crush a little into a fine powder.',
    'Push the open end of a capillary tube into the powder, then tap the sealed end on the bench to pack it.',
    'Put the tube in the apparatus next to the thermometer.',
    'Heat quickly at first, then very slowly as you get near the melting point.',
    'Record the temperature when the solid first starts to melt and when it has all become liquid.'
  ], care: 'A damp or impure sample melts at a lower temperature and over a wider range, so dry the solid fully before you test it.' },
  weighbottle: { steps: [
    'Put roughly the amount of solid you need into the weighing bottle.',
    'Weigh the bottle with the solid in it and record the mass.',
    'Tip the solid into your beaker or flask. Do not try to wash or scrape out the last traces.',
    'Weigh the bottle again with anything that is left inside it.',
    'Subtract the second mass from the first to find the mass you transferred.'
  ], care: 'Use the same balance for both weighings, because two balances may not read exactly the same.' },
  voltmeter: { steps: [
    'Set up the two half-cells and join the two solutions with a salt bridge.',
    'Connect each electrode to the voltmeter with a lead and a crocodile clip.',
    'If the reading is negative, swap the two leads so the positive terminal is on the positive electrode.',
    'Record the steady voltage in volts.',
    'To compare with standard values, use solutions of 1.0 mol/dm³ at 25 °C.'
  ], care: 'Clean metal electrodes with emery paper first, because an oxide layer on the surface gives a wrong voltage.' },
  saltbridge: { steps: [
    'Cut a strip of filter paper long enough to reach from one beaker to the other.',
    'Soak it in saturated potassium nitrate solution.',
    'Lift it out with tweezers and let the extra solution drip off.',
    'Lay it so one end dips into each solution.',
    'Use a fresh strip for every new cell.'
  ], care: 'Do not reuse a salt bridge, because it carries ions from the old solutions into the new cell and changes the voltage.' },
  autoclave: { steps: [
    'Load the reactants and the catalyst, then bolt the lid shut so the vessel is sealed.',
    'Raise the pressure and the temperature slowly to the chosen conditions.',
    'Watch the pressure gauge and the temperature all through the reaction.',
    'Let the vessel cool, then release the pressure slowly before it is opened.'
  ], care: 'A vessel under high pressure must never be opened, and real ones are run by trained staff in industry, never in a school lab.' },
  reagent: { steps: [
    'Read the label and the hazard symbols before you open the bottle.',
    'Hold the bottle with the label against your palm so drips do not run over the label.',
    'Keep the stopper in your hand, or put it upside down on the bench.',
    'Pour only what you need into a clean beaker, or take a solid with a clean spatula.',
    'Put the stopper back straight away and wipe up any spills.'
  ], care: 'Never return unused chemical to the bottle and never put a pipette or dropper straight into it, because that contaminates the stock.' }
};

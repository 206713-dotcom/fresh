import {ellipsePoint,orbitPhysics,solveKepler} from './astronomy-math.js';
const turn=2*Math.PI;
// Compressed radial distances retain the heliocentric direction and inclination.
export const mapRadius=au=>au===0?0:38+133*Math.log1p(au);
export function orbitalSample(elements,mean){
 return ellipsePoint(elements,solveKepler(mean,elements[1]));
}
export function moonPhase(body,elapsedDays,initial=0){
 return initial+(body.id==='triton'?-1:1)*turn*(elapsedDays%body.periodDays)/body.periodDays;
}
// Synthetic comet. A chosen epoch makes the inbound leg visible in the demo.
export const cometElements=[5.4,.872,39,0,125,34];
const cometPeriod=orbitPhysics(cometElements[0]).periodDays;
export const cometAt=(days,epoch)=>orbitalSample(cometElements,turn*(days-epoch-150)/cometPeriod);


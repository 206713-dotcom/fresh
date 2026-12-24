// SI units, except explicitly named GeV / keV / AU inputs.
import {G,C,AU,SUN_MASS,DAY,solveKepler} from './astronomy-math.js';
export const ELECTRON_MASS=9.1093837139e-31, ELEMENTARY_CHARGE=1.602176634e-19;
const positive=(x,name)=>{if(!Number.isFinite(x)||x<=0)throw new RangeError(name+' must be positive');};
export function blackHole(massSolar=10,radiusRs=4){
 positive(massSolar,'Mass');if(!Number.isFinite(radiusRs)||radiusRs<=1)throw new RangeError('A static clock must be outside the horizon');
 const horizon=2*G*massSolar*SUN_MASS/C**2;
 return {horizonKm:horizon/1000,photonKm:1.5*horizon/1000,iscoKm:3*horizon/1000,clockRate:Math.sqrt(1-1/radiusRs),redshift:1/Math.sqrt(1-1/radiusRs)-1,crossingSeconds:horizon/C};
}
export function pulsar(periodSeconds=.7,tiltDeg=35,viewDeg=40,phase=0,widthDeg=10){
 positive(periodSeconds,'Period');positive(widthDeg,'Beam width');
 const a=tiltDeg*Math.PI/180,z=viewDeg*Math.PI/180,w=widthDeg*Math.PI/180;
 const c=Math.max(-1,Math.min(1,Math.cos(a)*Math.cos(z)+Math.sin(a)*Math.sin(z)*Math.cos(phase*2*Math.PI)));
 const separation=Math.acos(c),other=Math.PI-separation;
 return {frequency:1/periodSeconds,lightCylinderKm:C*periodSeconds/(2*Math.PI)/1000,intensity:Math.exp(-.5*(separation/w)**2)+Math.exp(-.5*(other/w)**2),separationDeg:separation*180/Math.PI};
}
export function electronGyro(energyKeV=5,fieldMicroTesla=50,pitchDeg=45){
 positive(energyKeV,'Energy');positive(fieldMicroTesla,'Field');
 if(!Number.isFinite(pitchDeg)||pitchDeg<0||pitchDeg>90)throw new RangeError('Pitch angle must be between 0 and 90 degrees');
 const kinetic=energyKeV*1000*ELEMENTARY_CHARGE,rest=ELECTRON_MASS*C**2,gamma=1+kinetic/rest;
 const momentum=Math.sqrt(kinetic*(kinetic+2*rest))/C,beta=Math.sqrt(1-1/gamma**2),B=fieldMicroTesla*1e-6;
 return {gamma,beta,radiusMetres:momentum*Math.sin(pitchDeg*Math.PI/180)/(ELEMENTARY_CHARGE*B),frequencyHz:ELEMENTARY_CHARGE*B/(2*Math.PI*gamma*ELECTRON_MASS),speedKmS:beta*C/1000};
}
export function cometOrbit(aAU=3,e=.75,phase=0){
 positive(aAU,'Semimajor axis');if(!Number.isFinite(e)||e<0||e>=1)throw new RangeError('Elliptical eccentricity required');
 const E=solveKepler(2*Math.PI*phase,e),x=aAU*(Math.cos(E)-e),z=aAU*Math.sqrt(1-e*e)*Math.sin(E),r=aAU*(1-e*Math.cos(E)),mu=G*SUN_MASS;
 const n=Math.sqrt(mu/(aAU*AU)**3),vx=-aAU*AU*n*Math.sin(E)/(1-e*Math.cos(E)),vz=aAU*AU*n*Math.sqrt(1-e*e)*Math.cos(E)/(1-e*Math.cos(E));
 return {x,z,rAU:r,vx,vz,speedKmS:Math.sqrt(mu*(2/(r*AU)-1/(aAU*AU)))/1000,periodDays:2*Math.PI/n/DAY,perihelionAU:aAU*(1-e),aphelionAU:aAU*(1+e),tail:[x/r,0,z/r]};
}

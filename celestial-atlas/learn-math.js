// Numbers behind the Learn chapter. SI units unless the name says otherwise.
import {AU,C,DAY,SOLAR_LUMINOSITY,STEFAN_BOLTZMANN,orbitPhysics} from './astronomy-math.js';

const RAD=Math.PI/180,TAU=2*Math.PI;
export const TILT=23.44,YEAR=365.25,SYNODIC=29.53;
export const LIGHT_YEAR=9.46e15,PARSEC=3.0857e16,SUN_RADIUS=6.957e8;
export const HUBBLE=2.2e-18; // per second, the value Cambridge IGCSE 0625 quotes
const PLANCK=6.62607015e-34,BOLTZMANN=1.380649e-23,WIEN=2.897771955e-3;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));

// Days are counted from the March equinox on a circular orbit.
export function season(day,latitude){
 const declination=Math.asin(Math.sin(TILT*RAD)*Math.sin(day/YEAR*TAU))/RAD;
 const x=-Math.tan(latitude*RAD)*Math.tan(declination*RAD);
 const daylight=x<=-1?24:x>=1?0:Math.acos(x)/Math.PI*24;
 return {declination,daylight,noonAltitude:Math.max(0,90-Math.abs(latitude-declination))};
}
const MONTH_STARTS=[31,28,31,30,31,30,31,31,30,31,30,31];
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
export function dateLabel(day){
 let n=(Math.floor(day)+31+28+20)%365; // day 0 is 21 March
 for(let i=0;i<12;i++){if(n<MONTH_STARTS[i])return n+1+' '+MONTHS[i];n-=MONTH_STARTS[i];}
}
export function moonPhase(day){
 const d=((day%SYNODIC)+SYNODIC)%SYNODIC,q=SYNODIC/4;
 const lit=(1-Math.cos(d/SYNODIC*TAU))/2;
 const names=['New moon','First quarter','Full moon','Last quarter'];
 for(let i=0;i<=4;i++)if(Math.abs(d-i*q)<=1)return {name:names[i%4],lit,day:d};
 return {name:['Waxing crescent','Waxing gibbous','Waning gibbous','Waning crescent'][Math.floor(d/q)],lit,day:d};
}
export function circularOrbit(radiusAU){
 const {periodDays}=orbitPhysics(radiusAU);
 const r=radiusAU*AU,T=periodDays*DAY;
 return {r,T,periodDays,speed:TAU*r/T,lightSeconds:r/C};
}
export const speedAt=(aAU,rAU)=>orbitPhysics(aAU,rAU).speed*1000;
export const lightYearsToMetres=ly=>ly*LIGHT_YEAR;

export function flux(luminosity,distance){
 if(!(luminosity>0)||!(distance>0))throw new RangeError('Positive luminosity and distance required');
 return luminosity/(4*Math.PI*distance**2);
}
export const distanceFromFlux=(luminosity,f)=>Math.sqrt(luminosity/(4*Math.PI*f));
export const peakWavelength=T=>WIEN/T;
export const temperatureFromPeak=(lambda,refLambda,refT)=>refT*refLambda/lambda;
export function starLuminosity(radius,T){return 4*Math.PI*STEFAN_BOLTZMANN*radius**2*T**4;}
export const starRadius=(luminosity,T)=>Math.sqrt(luminosity/(4*Math.PI*STEFAN_BOLTZMANN*T**4));
export const inSuns=luminosity=>luminosity/SOLAR_LUMINOSITY;
export function planck(lambda,T){
 return 2*PLANCK*C**2/lambda**5/Math.expm1(PLANCK*C/(lambda*BOLTZMANN*T));
}
// Colour of a black body for display, after Tanner Helland's fit.
export function starColour(T){
 const t=clamp(T,1000,40000)/100;
 const r=t<=66?255:329.698727446*(t-60)**-.1332047592;
 const g=t<=66?99.4708025861*Math.log(t)-161.1195681661:288.1221695283*(t-60)**-.0755148492;
 const b=t>=66?255:t<=19?0:138.5177312231*Math.log(t-10)-305.0447927307;
 return [r,g,b].map(x=>clamp(x,0,255)/255);
}
// Low-speed redshift, the approximation both syllabuses use.
export function redshift(distance,hubble=HUBBLE){
 const speed=hubble*distance,z=speed/C;
 return {speed,z,observed:lambda=>lambda*(1+z)};
}
export const hubbleSI=kmPerSecPerMpc=>kmPerSecPerMpc*1000/(PARSEC*1e6);
export const universeAgeYears=hubble=>1/hubble/(YEAR*DAY);

// Approximate global figures from the NASA Planetary Fact Sheet.
export const PLANET_DATA=[
 ['mercury','Mercury',57.9,88,5429,167,3.7],
 ['venus','Venus',108.2,224.7,5243,464,8.9],
 ['earth','Earth',149.6,365.2,5514,15,9.8],
 ['mars','Mars',228,687,3934,-65,3.7],
 ['jupiter','Jupiter',778.5,4331,1326,-110,23.1],
 ['saturn','Saturn',1432,10747,687,-140,9],
 ['uranus','Uranus',2867,30589,1270,-195,8.7],
 ['neptune','Neptune',4515,59800,1638,-200,11],
].map(([id,name,distance,period,density,temperature,gravity])=>({id,name,distance,period,density,temperature,gravity,
 speed:TAU*distance*1e6/(period*DAY)}));

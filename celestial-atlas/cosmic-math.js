import {AU,C,DAY,SOLAR_LUMINOSITY,STEFAN_BOLTZMANN} from './astronomy-math.js';

export const LIGHT_YEAR=C*DAY*365.25;
export const SOLAR_RADIUS_AU=695700000/AU;
// A deliberately sparse teaching scenario, not a computed solar evolution track.
export const FUTURE_TRACK=[
 {years:0,mass:1,radius:1,luminosity:1},
 {years:1e9,mass:1,radius:1.1,luminosity:1.1},
 {years:5e9,mass:1,radius:1.6,luminosity:2},
 {years:6.5e9,mass:.95,radius:10,luminosity:25},
 {years:7.5e9,mass:.7,radius:250,luminosity:2000},
 {years:8e9,mass:.54,radius:.013,luminosity:.01},
 {years:20e9,mass:.54,radius:.013,luminosity:.0001},
 {years:100e9,mass:.54,radius:.013,luminosity:.000001}
];
// Illustrative close-up of a short transition. The placement against the
// eight-billion-year keyframe is a storytelling choice, not a prediction.
export const NEBULA_START=8e9-30000, NEBULA_END=8e9;
export const nebulaPhase=y=>Math.min(1,Math.max(0,(y-NEBULA_START)/(NEBULA_END-NEBULA_START)));
export const TIME_STOPS=[[0,0],[.06,1e6],[.18,1e9],[.35,5e9],[.46,6.5e9],[.58,7.5e9],[.69,NEBULA_START],[.84,NEBULA_END],[.92,20e9],[1,100e9]];
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function yearsFromProgress(progress){
 const p=clamp(progress,0,1),exact=TIME_STOPS.find(s=>Math.abs(s[0]-p)<1e-12);if(exact)return exact[1];const i=TIME_STOPS.findIndex((s,j)=>j&&s[0]>=p),a=TIME_STOPS[Math.max(0,i-1)],b=TIME_STOPS[i<0?TIME_STOPS.length-1:i];
 if(a[0]===b[0])return a[1];const t=(p-a[0])/(b[0]-a[0]);return a[1]===NEBULA_START?a[1]+(b[1]-a[1])*t:Math.expm1(Math.log1p(a[1])*(1-t)+Math.log1p(b[1])*t);
}
export function progressFromYears(years){
 const y=clamp(years,0,1e11),i=TIME_STOPS.findIndex((s,j)=>j&&s[1]>=y),a=TIME_STOPS[Math.max(0,i-1)],b=TIME_STOPS[i<0?TIME_STOPS.length-1:i];
 if(a[1]===NEBULA_START)return a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]);
 return a[0]+(b[0]-a[0])*(Math.log1p(y)-Math.log1p(a[1]))/(Math.log1p(b[1])-Math.log1p(a[1]));
}
export function futureSun(years){
 const y=clamp(years,0,1e11),i=FUTURE_TRACK.findIndex((s,j)=>j&&s.years>=y),a=FUTURE_TRACK[Math.max(0,i-1)],b=FUTURE_TRACK[i<0?FUTURE_TRACK.length-1:i],t=a.years===b.years?0:(y-a.years)/(b.years-a.years);
 const blend=k=>Math.exp(Math.log(a[k])*(1-t)+Math.log(b[k])*t);
 return {years:y,mass:blend('mass'),radius:blend('radius'),luminosity:blend('luminosity')};
}
export function futureOrbit(aAU,sun,albedo=.3){
 if(!(aAU>0)||!(sun.mass>0)||!(sun.luminosity>=0)||!(albedo>=0&&albedo<=1))throw new RangeError('Invalid evolution inputs');
 const radiusAU=aAU/sun.mass,periodYears=Math.sqrt(radiusAU**3/sun.mass),flux=SOLAR_LUMINOSITY*sun.luminosity/(4*Math.PI*(radiusAU*AU)**2),temperature=(flux*(1-albedo)/(4*STEFAN_BOLTZMANN))**.25;
 return {radiusAU,periodYears,flux,temperature,stellarRadiusAU:sun.radius*SOLAR_RADIUS_AU};
}
export function travelLightYears(distanceLy,speedFraction){
 if(!(distanceLy>=0)||!(speedFraction>0&&speedFraction<1))throw new RangeError('Use a positive speed below light speed');
 const gamma=1/Math.sqrt(1-speedFraction**2),earthYears=distanceLy/speedFraction;return {gamma,earthYears,travellerYears:earthYears/gamma};
}
export function formatYears(years){return years<1?'Now':years>=1e9?(years/1e9).toLocaleString('en',{maximumFractionDigits:2})+' billion years':years>=1e6?(years/1e6).toLocaleString('en',{maximumFractionDigits:2})+' million years':Math.round(years).toLocaleString('en')+' years';}
export const COSMOLOGY={H0:67.4,matter:.315,radiation:.000092};
function adaptiveSimpson(fn,a,b,tolerance=1e-9){
 const simpson=(l,r,fl,fm,fr)=>(r-l)*(fl+4*fm+fr)/6;
 const fl=fn(a),fm=fn((a+b)/2),fr=fn(b);
 function integrate(l,r,fa,fc,fb,whole,eps,depth){const c=(l+r)/2,d=(l+c)/2,e=(c+r)/2,fd=fn(d),fe=fn(e),left=simpson(l,c,fa,fd,fc),right=simpson(c,r,fc,fe,fb),delta=left+right-whole;if(depth===0||Math.abs(delta)<=15*eps)return left+right+delta/15;return integrate(l,c,fa,fd,fc,left,eps/2,depth-1)+integrate(c,r,fc,fe,fb,right,eps/2,depth-1);}
 return a===b?0:integrate(a,b,fl,fm,fr,simpson(a,b,fl,fm,fr),tolerance,20);
}
// Flat ΛCDM, with a fixed radiation approximation; no massive-neutrino evolution.
export function cosmologicalDistances(redshift,model=COSMOLOGY){
 if(!Number.isFinite(redshift)||redshift<0||redshift>1100)throw new RangeError('Redshift must be 0–1100');
 const {H0,matter,radiation}=model,lambda=1-matter-radiation;if(!(H0>0&&matter>0&&radiation>0&&lambda>=0))throw new RangeError('Use a flat positive-density model');
 const a=1/(1+redshift),denom=x=>Math.sqrt(radiation+matter*x+lambda*x**4),MPC=3.085677581491367e22,hubbleSeconds=MPC/(H0*1000),secondsPerYear=DAY*365.25;
 const age=x=>adaptiveSimpson(t=>t/denom(t),0,x)*hubbleSeconds/secondsPerYear,ageNow=age(1),ageThen=age(a),comovingMpc=adaptiveSimpson(t=>1/denom(t),a,1)*C/(H0*1000);
 return {redshift,scaleFactor:a,ageNowYears:ageNow,ageThenYears:ageThen,lookbackYears:ageNow-ageThen,comovingMpc,luminosityMpc:comovingMpc*(1+redshift),angularMpc:comovingMpc/(1+redshift),hubbleKmPerSecMpc:H0*Math.sqrt(radiation/a**4+matter/a**3+lambda)};
}
export function galacticOrbitPeriod(radiusLy=26000,speedKmPerSec=220){if(!(radiusLy>0&&speedKmPerSec>0))throw new RangeError('Positive radius and speed required');return 2*Math.PI*radiusLy*LIGHT_YEAR/(speedKmPerSec*1000)/(DAY*365.25);}

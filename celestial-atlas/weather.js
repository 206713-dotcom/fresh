// The field is evaluated on the sphere, so high and low cloud decks stay
// registered through a camera rotation and across the texture seam.
// All winds and storm phases are illustrative, in compressed time.
export const atmosphereGLSL=`
mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec3 jet(vec3 p,float phase){
 float zonal=sin(p.y*(kind==5?51.:kind==6?68.:33.)+sin(15.*p.y));
 p.xz=spin(phase*.0018+.043*sin(.105*phase+.93*zonal)*zonal)*p.xz;
 return p;
}
// Local tangent coordinates relative to the moving weather features.
vec2 oval(vec3 p){
 float u=kind==5?.370833:.566667;
 float a=u*6.2831853;
 vec3 axis=vec3(-cos(a),0.,sin(a));
 float x=dot(p,vec3(sin(a),0.,cos(a)));
 float y=p.y+(kind==5?.358368:.374607);
 return vec2(x+2.*(1.-smoothstep(-.04,.25,dot(p,axis))),y*1.62)/(kind==5?.132:.158);
}
float sixSides(vec3 p){
 float angle=atan(p.z,p.x);
 float side=cos(mod(angle+.523599,1.047198)-.523599);
 return length(p.xz)*side-.198;
}
vec3 displacedCloud(vec3 p,float seconds){
 vec3 q=jet(p,seconds);
 if(kind==5||kind==8){
  vec2 xy=oval(p);
  float r=length(xy);
  float rate=(kind==5?-.155:.12)*seconds+.48*sin(.29*seconds+2.5*r);
  vec2 eddy=spin(rate)*xy-xy;
  vec3 east=vec3(p.z,0.,-p.x)/max(.05,length(p.xz));
  q=mix(q,normalize(p+.13*eddy.x*east+vec3(0.,.08*eddy.y,0.)),1.-smoothstep(.75,1.85,r));
 }
 if(kind==6&&p.y>.85){
  q=p;
  q.xz=spin(seconds*(.012+.12*exp(-length(p.xz)*23.)))*p.xz;
 }
 if(kind==2&&p.y<-.8)q.xz=spin(-.12*seconds-1.5*exp(-length(p.xz)*8.))*q.xz;
 return q;
}
float highCloud(vec3 p,float timeOffset){
 vec3 q=displacedCloud(p,timeOffset);
 float stretch=kind==5?2.25:kind==2?1.3:4.2;
 vec3 f=q*vec3(51.,51.*stretch,51.);
 float bend=noise3(f*.58+5.);
 float vapor=noise3(f+2.7*bend)+.5*noise3(f*2.85-4.5*bend)+.25*noise3(f*7.+5.*bend);
 float w=smoothstep(.92,1.45,vapor);
 if(kind==8||kind==5){
  vec2 v=oval(p);float r=length(v);
  float rim=1.-smoothstep(.03,.32,abs(r-1.08));
  w=w*(.36+.64*smoothstep(.4,1.,r))+rim*(.16+.46*w);
  if(kind==8)w+=.65*exp(-12.*pow(abs(v.y+.94),2.)-v.x*v.x*2.);
 }
 if(kind==6&&p.y>.93)w+=.38*exp(-abs(sixSides(p))*160.);
 return clamp(w,0.,1.);
}
`;
export const weatherColour=`
vec3 atmosphere(vec3 d,vec2 uv,vec3 baseLight){
 vec3 q=displacedCloud(d,time);
 float pole=smoothstep(.76,.99,abs(d.y));
 float k=fbm3(q*24.+vec3(.018*time,0.,0.));
 vec3 f=q*vec3(68.,mix(kind==5?157.:286.,77.,pole),68.);
 float fold=fbm3(f+4.6*k);
 float thread=fbm3(f*3.7+vec3(fold*5.,k*6.,fold*3.));
 float fine=noise3(f*13.+6.*thread);
 float tint=(fold-.5)*.63+(thread-.5)*.68+(fine-.5)*.12;
 float belt=sin(110.*d.y+3.*k+1.6*fold);
 vec2 tex=uv+vec2(.0017*(thread-.5),.0013*(fold-.5));
 vec3 a=texture2D(albedo,tex).rgb;
 if(kind==5){
  float r=length(oval(d))+.11*(fold-.5);
  float eye=1.-smoothstep(.7,1.11,r);
  float swirl=.5+.5*sin(37.*r+4.*k+5.*thread);
  vec3 red=mix(vec3(.36,.056,.017),vec3(.94,.47,.19),.39+swirl*.16+tint);
  a=mix(max(vec3(.02),(a-.25)*1.22+.25)*vec3(1.04,.92,.81),red,.58*eye);
  a+=.12*exp(-abs(r-1.09)*22.);
  if(d.y<-.93){
   // Schematic circumpolar cyclone group, with a central storm.
   float theta=mod(atan(d.z,d.x)+.6283185,1.256637)-.6283185;
   vec2 xy=length(d.xz)*vec2(cos(theta),sin(theta))-vec2(.128,0.);
   if(length(d.xz)<length(xy))xy=d.xz;
   float radius=length(xy)+.007*(fold-.5);
   float curl=sin(2.*atan(xy.y,xy.x)+radius*260.-time*.55+4.*thread);
   vec3 bands=mix(vec3(.084,.094,.116),vec3(.61,.45,.28),.48+.24*curl+tint);
   bands*=.54+.46*smoothstep(0.,.016,radius);
   a=mix(a,bands,1.-smoothstep(.045,.081,radius));
  }
 }else if(kind==6){
  a=a*vec3(.93,.89,.8)*(.92+.09*belt);
  if(d.y>.9){
   float boundary=sixSides(d)+.007*(fold-.5);
   float disk=length(d.xz);
   float wave=.5+.5*cos(198.*mix(disk-.221,boundary,smoothstep(.088,.2,disk))+4.*fold+2.*k);
   vec3 cap=mix(vec3(.106,.165,.17),vec3(.53,.39,.22),.23+.33*wave+tint*.64);
   cap=mix(cap,vec3(.65,.48,.26)*(.88+.23*wave),smoothstep(-.009,.012,boundary));
   cap+=.29*exp(-abs(boundary)*166.);
   cap*=.28+.72*smoothstep(.009,.032,disk);
   cap+=vec3(.23,.12,.04)*exp(-abs(disk-.033)*245.);
   a=mix(a,cap,smoothstep(.9,.953,d.y));
  }
 }else if(kind==7){
  float haze=smoothstep(.65,.94,d.y+.026*(fold-.5));
  a=mix(a,vec3(.15,.52,.6),.5)*(.89+.05*belt+.065*sin(34.*d.y+2.*k));
  a=mix(a,vec3(.56,.78,.79),.63*haze);
  a+=vec3(.11,.16,.17)*exp(-abs(d.y-.76+.006*k)*58.);
 }else if(kind==8){
  float r=length(oval(d))+.13*(fold-.5);
  a=mix(a,vec3(.038,.16,.43),.42)*(.85+.079*belt+.14*sin(44.*d.y+2.*k));
  a*=1.-.67*(1.-smoothstep(.64,1.05,r));
  a+=vec3(.09,.14,.22)*exp(-abs(r-1.04)*18.);
 }else{
  a=mix(a,vec3(.86,.58,.29),.32);
  float spiral=atan(q.z,q.x)*2.+length(q.xz)*52.+k*4.;
  float polar=smoothstep(.9,.998,-d.y);
  a*=1.+polar*(.28*sin(spiral+2.*thread)-.19);
  a*=1.-.36*exp(-length(d.xz)*27.);
 }
 a*=1.+tint*(kind==7?.43:kind==6?.67:1.);
 // Shadow from the raised, independently moving cloud deck.
 if(veil>.5){
  float occlusion=highCloud(normalize(d+.0058*baseLight),time*1.23);
  a*=1.-(kind==7?.19:.36)*occlusion;
 }
 return max(vec3(.001),a);
}`;


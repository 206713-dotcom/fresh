import * as THREE from 'three';

// Trace rays in their orbital plane in units of Rs. The intersections with
// the equatorial disk are separated by pi, independent of ray curvature.
// This is a non-spinning teaching model, with illustrative gas emission.
export function accretion(){
 return new THREE.ShaderMaterial({
  uniforms:{time:{value:0},light:{value:0}},
  side:THREE.BackSide,transparent:true,depthWrite:false,
  vertexShader:`varying vec3 world;
   void main(){ world=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.); }`,
  fragmentShader:`
   varying vec3 world;
   uniform float time,light;
   float hash(vec2 p){vec3 v=fract(p.xyx*vec3(.1031,.1137,.0973));v+=dot(v,v.yzx+19.19);return fract((v.x+v.y)*v.z);}
   float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
   }
   vec3 gas(float r,vec3 hit,float l){
    float f=clamp((r-3.)/4.75,0.,1.);
    float a=atan(hit.z,hit.x);
    // Keep eddies coherent without winding the outer disk into fine aliases.
    float rot=pow(3./r,1.5)*time*2.4;
    vec2 p=vec2(cos(a-rot),sin(a-rot))*3.;
    float clump=noise(p+vec2(r*3.,0.));
    float N=.47*noise(vec2(r*7.+clump,p.x*2.+p.y))+.31*noise(vec2(r*21.+clump,p.y*4.))+.22*noise(vec2(r*53.,p.x*8.));
    float lane=.5+.5*cos(r*42.+5.*clump+sin(4.*a-time*3.));
    float edge=smoothstep(3.,3.14,r)*(1.-smoothstep(6.35,7.75,r));
    float dop=clamp(sqrt(1.-1.5/r)/(1.-l*inversesqrt(2.*r*r*r)),.35,1.65);
    float heat=pow(3./r,.92)*dop;
    vec3 c=mix(vec3(1.,.21,.04),vec3(1.,.74,.38),smoothstep(.2,.9,heat));
    c=mix(c,vec3(.86,.97,1.),smoothstep(.94,1.38,heat));
    return c*edge*(.24+N*N*2.4+.18*lane)*(.42+1.45*heat*heat);
   }
   void main(){
    vec3 dir=normalize(world-cameraPosition);
    vec3 e=normalize(cameraPosition);
    float u=20./length(cameraPosition);
    float ca=-dot(dir,e);
    if(ca<=0.)discard;
    vec3 tangent=dir+ca*e;
    float si=max(1e-6,length(tangent));
    vec3 t=tangent/si;
    float b=si/(u*sqrt(1.-u));
    if(b>8.45)discard;
    float v=ca/b;
    float ang=atan(-e.y,t.y);
    if(ang<.00001)ang+=3.14159265;
    vec3 hit=cos(ang)*e+sin(ang)*t;
    float l=b*cross(e,t).y;
    float critical=2.59807621;
    float delta=abs(b-critical);
    vec3 colour=vec3(0.);float alpha=0.;
    // Velocity Verlet for u''=1.5u²-u. Take the last step exactly to the plane.
    for(int image=0;image<2;image++){
     float h=ang/36.;
     for(int j=0;j<36;j++){
      v+=.5*h*u*(1.5*u-1.);
      u+=h*v;
      v+=.5*h*u*(1.5*u-1.);
      if(u<=0.||u>=1.)break;
     }
     if(u<=0.||u>=1.)break;
     float r=1./u;
     if(r>3.&&r<7.75){
      colour+=gas(r,hit,l)*(image==0?1.:.72);
      alpha=max(alpha,(1.-smoothstep(6.35,7.75,r))*smoothstep(3.,3.14,r));
      if(alpha>.98)break;
     }
     hit=-hit;ang=3.14159265;
    }
    // A soft unresolved contribution from higher image orders.
    float ring=exp(-delta*54.)*1.45+.2*exp(-delta*8.);
    colour+=vec3(1.,.72,.42)*ring;
    float haze=.13*exp(-abs(b-3.)*.65)*smoothstep(2.55,3.,b);
    colour+=vec3(1.,.39,.09)*haze;
    alpha=max(alpha,max(1.-smoothstep(2.59,2.61,b),min(1.,ring*3.+haze*1.5)));
    if(alpha<.002)discard;
    colour=1.-exp(-colour*1.45);
    gl_FragColor=vec4(colour*mix(1.,.76,light),alpha);
   }`
 });
}

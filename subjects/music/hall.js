// The home page's opening picture: a concert hall in the evening. A grand piano and an orchestra on a lit stage, gold boxes, a
// chandelier, and the velvet curtain drawn back to the left where the words stand. The keyboard under it plays (hub.js): each note
// leaves the piano, takes its place on a grand staff in the air above the stage and moves along with the music, and the players bow.
//   SRHALL.html()        the picture           SRHALL.mount(el)      starts it (again on every visit to the page)
//   SRHALL.play(midi)    one note              SRHALL.show(on)       runs or rests it
// One world for every window: the piano stands at x 1000 on the floor at y 690; place() says which part of the world is seen.
const SRHALL=(()=>{
const {p,l,c,el,r,g,N}=SRART.pen,F=690;
const lg=(id,stops,v=1)=>'<linearGradient id="'+id+'"'+(v?' x2="0" y2="1"':'')+'>'+stops.map(([o,k,a])=>'<stop offset="'+o+'" stop-color="'+k+'"'+(a!=null?' stop-opacity="'+a+'"':'')+'/>').join('')+'</linearGradient>';
const GOLD='#e9b04a',GOLDH='#ffe3a0',GOLDD='#99601a',INK='#120d18';

/* ---------- the hall behind and around the stage */
function room(){
 let s=r(-1200,-900,3800,1700,'#2a0a18')+r(-1200,-900,3800,1700,'url(#hWall)');
 // the ceiling: a painted dome with a gold rim, seen in tall windows
 s+=el(1000,-560,900,330,'#5a1a2c')+el(1000,-566,820,286,'#1c2452')+el(1000,-580,700,226,'#27316b')+el(1000,-566,820,286,'none','stroke="'+GOLD+'" stroke-width="9"')+el(1000,-566,840,303,'none','stroke="'+GOLDD+'" stroke-width="4"')+
  N(26,i=>{const a=Math.PI*(i+.5)/26;return c((1000+830*Math.cos(a)).toFixed(1),(-566+294*Math.sin(a)).toFixed(1),5,GOLDH);})+N(11,i=>{const a=Math.PI*(i+.5)/11;return l('M'+(1000+240*Math.cos(a)).toFixed(0)+' '+(-590+74*Math.sin(a)).toFixed(0)+'L'+(1000+800*Math.cos(a)).toFixed(0)+' '+(-568+278*Math.sin(a)).toFixed(0),GOLD,3,'opacity=".45"');})+N(60,i=>c(620+(i*137.5)%760,-600+(i*61.8)%200,i%4?1.6:2.6,'#cdd6ff','opacity=".7"'));
 // three floors of boxes at each side of the stage
 for(const side of [-1,1])for(let k=0;k<4;k++){const y=-250+k*232;for(let i=0;i<5;i++){const w=112+i*20,x0=1000+side*(500+i*122+i*i*9),x=side<0?x0-w:x0,t=y+(4-k)*0+i*(k-1.6)*17;s+=box(x,t,w,k);}
  const a=[1000+side*498,y+150-.0],b=[1000+side*1290,y+150+5*(k-1.6)*20];s+=rail(a,b);}
 return s;
}
// one box: dark inside, a lamp, two people, a red curtain
function box(x,y,w,k){
 const m=x+w/2;
 return p('M'+(x+8)+' '+(y+160)+'V'+(y+40)+'Q'+m+' '+(y-26)+' '+(x+w-8)+' '+(y+40)+'V'+(y+160)+'Z','#1a0610')+p('M'+(x+8)+' '+(y+150)+'V'+(y+40)+'Q'+m+' '+(y-26)+' '+(x+w-8)+' '+(y+40)+'V'+(y+150)+'Z','url(#hBox)')+
  p('M'+(x+8)+' '+(y+110)+'V'+(y+40)+'Q'+m+' '+(y-26)+' '+m+' '+(y+7)+'Q'+(x+w*.36)+' '+(y+34)+' '+(x+8)+' '+(y+110)+'Z','#8c1f35')+p('M'+(x+w-8)+' '+(y+110)+'V'+(y+40)+'Q'+m+' '+(y-26)+' '+m+' '+(y+7)+'Q'+(x+w*.64)+' '+(y+34)+' '+(x+w-8)+' '+(y+110)+'Z','#741629')+
  [.36,.64].map((f,i)=>c(x+w*f,y+104,12.5,['#3a1a1c','#5a2f22','#2a1420'][(k+i+Math.round(x/50))%3])+p('M'+(x+w*f-22)+' '+(y+156)+'q2 -36 22 -38q20 2 22 38Z',['#25102a','#141a36','#3b0f1f'][(i+k)%3])).join('')+
  r(x-7,y-30,14,196,'url(#hCol)')+r(x-11,y-34,22,9,GOLDH,2);
}
function rail(a,b){                                   // the gold front of a floor of boxes, with its lamps
 const n=9,at=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],q=(t0,t1,d0,d1,f)=>{const u=at(t0),v=at(t1);return p('M'+u[0]+' '+(u[1]+d0)+'L'+v[0]+' '+(v[1]+d0*1.25)+'V'+(v[1]+d1*1.25)+'L'+u[0]+' '+(u[1]+d1)+'Z',f);};
 return q(0,1,0,62,'url(#hRail)')+q(0,1,0,7,GOLDH)+q(0,1,7,11,GOLDD)+q(0,1,50,56,GOLDD)+q(0,1,56,62,GOLD)+q(0,1,62,74,'#1a0610')+N(n,i=>{const [x,y]=at((i+.5)/n),k=1+.25*(i+.5)/n;return l('M'+(x-26)+' '+(y+20*k)+'q26 34 52 0',GOLDD,3.4)+c(x,y+31*k,7.6*k,'#b87a22')+c(x,y+31*k,5.6*k,'#fff3cf');});
}
/* ---------- the stage: warm wooden walls that fan out from the middle, an organ, steps */
function stage(){
 const top=60,X=[1000-440,1000+440];let s=p('M'+X[0]+' '+(F+20)+'V'+(top+190)+'Q'+X[0]+' '+(top-60)+' 1000 '+(top-60)+'T'+X[1]+' '+(top+190)+'V'+(F+20)+'Z','#7c3a1c');
 s='<clipPath id="hStage"><path d="M'+X[0]+' '+(F+40)+'V'+(top+190)+'Q'+X[0]+' '+(top-60)+' 1000 '+(top-60)+'T'+X[1]+' '+(top+190)+'V'+(F+40)+'Z"/></clipPath>'+s+'<g clip-path="url(#hStage)">';
 const n=18;for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,f=t=>1000+(t-.5)*940*(1+.0),h=t=>1000+(t-.5)*560;s+=p('M'+f(u)+' -40L'+f(v)+' -40L'+h(v)+' 500H'+h(u)+'Z',i%2?'#a2562a':'#8f4822')+l('M'+f(u)+' -40L'+h(u)+' 500','#5f2a12',2.4,'opacity=".7"');}
 s+=r(540,-40,920,560,'url(#hGlow)');
 // the organ
 const pipe=(x,w,y0,y1,k)=>r(x,y0,w,y1-y0,'url(#hPipe)',w*.3)+p('M'+(x+w*.2)+' '+(y1-34)+'h'+w*.6+'l'+(-w*.3)+' 13Z','#3b2411')+r(x+w*.2,y1-30,w*.6,4,'#fff4d6',1,'opacity=".6"');
 for(const sgn of [-1,1]){for(let i=0;i<7;i++){const w=17,x=1000+sgn*(32+i*20)-w/2,h=[176,196,214,206,186,166,150][i];s+=pipe(x,w,356-h,356);}for(let i=0;i<4;i++){const w=22,x=1000+sgn*(194+i*26)-w/2;s+=pipe(x,w,356-[214,240,226,198][i],356);}s+=r(1000+sgn*236-60,350,120,14,GOLD,3)+r(1000+sgn*236-60,350,120,4,GOLDH,2);}
 s+=pipe(986,28,120,356)+r(836,350,328,16,GOLD,3)+r(836,350,328,4,GOLDH,2)+r(700,364,600,150,'#6d3015')+N(12,i=>r(708+i*50,376,40,120,'#7f3c1c',3)+r(714+i*50,382,28,108,'#6a2e14',2));
 // floor and steps
 s+=p('M480 505Q1000 455 1520 505V760H480Z','#b06a34')+p('M480 505Q1000 455 1520 505V516Q1000 466 480 516Z','#ffcf8a')+p('M480 516Q1000 466 1520 516V534Q1000 486 480 534Z','#7d431d')+
  p('M440 566Q1000 520 1560 566V760H440Z','#bd7439')+p('M440 566Q1000 520 1560 566V577Q1000 531 440 577Z','#ffd695')+p('M440 577Q1000 531 1560 577V594Q1000 549 440 594Z','#854a21')+
  p('M380 620Q1000 590 1620 620V800H380Z','url(#hFloor)')+N(22,i=>l('M'+(1000+(i-10.5)*46)+' 612L'+(1000+(i-10.5)*92)+' 800','#7a4117',2,'opacity=".45"'))+'</g>';
 // the gold arch round the stage
 const arch=(d,w,k)=>l('M'+(X[0]-d)+' '+(F+60)+'V'+(top+190)+'Q'+(X[0]-d)+' '+(top-60-d)+' 1000 '+(top-60-d)+'T'+(X[1]+d)+' '+(top+190)+'V'+(F+60),k,w,'stroke-linecap="butt"');
 s+=arch(20,46,GOLDD)+arch(20,38,'url(#hArch)')+arch(5,5,GOLDH)+arch(36,5,GOLDH)+arch(20,3,GOLDD);
 const B=(x0,y0,x1,y1,x2,y2,t)=>[(1-t)*(1-t)*x0+2*t*(1-t)*x1+t*t*x2,(1-t)*(1-t)*y0+2*t*(1-t)*y1+t*t*y2];
 for(let i=0;i<8;i++)for(const x of [X[0]-20,X[1]+20])s+=c(x,F-26-i*52,8.5,'#b87a22')+c(x,F-26-i*52,6,'#fff3cf');
 for(let i=0;i<10;i++)for(const q of [B(X[0]-20,250,X[0]-20,-20,1000,-20,i/10),B(1000,-20,X[1]+20,-20,X[1]+20,250,(i+1)/10)])s+=c(q[0].toFixed(1),q[1].toFixed(1),8.5,'#b87a22')+c(q[0].toFixed(1),q[1].toFixed(1),6,'#fff3cf');
 // the crest at the top
 s+=g(1000,-24,1,0,p('M-92 14Q-60 -46 0 -52Q60 -46 92 14Q46 -8 0 -8T-92 14Z','url(#hArch)')+l('M-92 14Q-60 -46 0 -52Q60 -46 92 14',GOLDH,4)+c(0,-26,17,GOLDD)+c(0,-26,13,GOLDH)+'<text class="clef" x="-7" y="-15" font-size="27" fill="#6b3d0c">\u{1D11E}</text>');
 return s;
}
/* ---------- the players, seated, facing us. Feet at 0, about 172 tall */
const SKIN=['#f2c7a0','#d99a6c','#a9683f','#f6d3b3','#7d4a2c','#e6b088'],HAIR=['#2a1712','#120d10','#6b3b1c','#c79349','#3b2a28','#8a8178'];
function person(i,{dress=0}={}){
 const k=SKIN[(i*5+1)%6],h=HAIR[(i*7+2)%6],long=i%3===1,b=dress?['#3a1030','#1c1230'][i%2]:'#17131f',b2=dress?'#5a1c48':'#2d2638';
 return l('M-22 -58L-25 -4M22 -58L25 -4','#4a3a2e',4)+(long?p('M-17 -166q17 -16 34 0q6 26 2 42h-38q-4 -16 2 -42Z',h):'')+
  p('M-22 -64L-27 -6h15L-7 -46H7L12 -6h15L22 -64Z','#100c16')+el(-20,-3,10,4,'#08060b')+el(20,-3,10,4,'#08060b')+
  p('M-28 -120Q-31 -78 -24 -54H24Q31 -78 28 -120Q20 -136 0 -137Q-20 -136 -28 -120Z',b)+p('M-28 -120Q-31 -78 -24 -54H-14Q-22 -90 -14 -134Q-24 -130 -28 -120Z',b2)+
  (dress?'':p('M-8 -137L0 -104L8 -137Z','#fff')+p('M-6 -134l6 4l6 -4v7l-6 -3l-6 3Z','#0c0910'))+r(-5.500,-146,11,13,k,4)+el(0,-157,12.5,15,k)+p('M-13.500 -156Q-16 -175 0 -176Q16 -175 13.500 -156Q10 -166 0 -167Q-10 -166 -13.500 -156Z',h);
}
const arm=(d,k,x='')=>l(d,'#0d0a13',12,x)+l(d,k||'#2d2638',4,x+' opacity=".7"'),hand=(x,y,i)=>c(x,y,5.6,SKIN[(i*5+1)%6]);
const fid=(s,o='')=>g(0,0,s,0,p('M0 -20C11 -20 12 -9 8 -3C13 3 15 20 0 21C-15 20 -13 3 -8 -3C-12 -9 -11 -20 0 -20Z','#a8501c')+p('M0 -20C-11 -20 -12 -9 -8 -3C-13 3 -14 17 -5 20C-9 6 -6 -8 0 -20Z','#e0914a','opacity=".8"')+r(-1.8,-46,3.6,46,'#1b1017')+c(0,-48,3,'#7c3412')+r(-3,4,6,2,'#f3dcae'));
const bowOf=(x,y,a,n,d)=>'<g transform="translate('+x+' '+y+') rotate('+a+')"><g class="hb" style="--d:'+d+'s">'+l('M-'+n+' 0H'+n,'#5a2f16',2.6)+l('M-'+(n-2)+' 3H'+(n-3),'#fff5e0',1.2);
const PLAYER={
 violin:i=>person(i,{dress:i%2})+arm('M25 -120L38 -98L48 -116')+g(27,-131,.86,62,fid(1))+hand(50,-119,i)+bowOf(18,-126,-26,34,-(i%4)*.13)+'</g></g>'+'<g class="hb" style="--d:'+(-(i%4)*.13)+'s">'+arm('M-25 -120L-34 -92L-10 -108')+hand(-9,-110,i)+'</g>',
 cello:i=>person(i,{dress:(i+1)%2})+l('M0 -20V0','#c9cede',3)+g(2,-62,2.15,-4,fid(1))+arm('M25 -120L38 -110L10 -140')+hand(8,-142,i)+'<g class="hb" style="--d:'+(-(i%4)*.13)+'s">'+l('M-52 -50L44 -58','#5a2f16',3)+l('M-50 -46.500L42 -54.500','#fff5e0',1.3)+arm('M-25 -120L-48 -88L-46 -52')+hand(-46,-50,i)+'</g>',
 wind:i=>person(i,{dress:i%2})+l('M0 -148L-1 -84','#1b1017',5.4)+l('M1.200 -146L.2 -86','#b9c2d4',1.4)+arm('M-25 -120L-32 -96L-3 -112')+arm('M25 -120L32 -90L3 -96')+hand(-3,-112,i)+hand(3,-96,i),
 flute:i=>person(i,{dress:(i+1)%2})+l('M-6 -149L56 -144','#cfd7e4',5)+l('M-6 -150.500L56 -145.500','#fff',1.4)+arm('M-25 -120L-20 -104L16 -140')+arm('M25 -120L46 -112L42 -138')+hand(17,-143,i)+hand(41,-140,i),
 horn:i=>person(i)+arm('M-25 -120L-40 -92L-26 -84')+arm('M25 -120L34 -92L14 -96')+c(-6,-94,21,'none','stroke="'+GOLDD+'" stroke-width="9"')+c(-6,-94,21,'none','stroke="'+GOLD+'" stroke-width="6"')+c(-6,-94,12,'none','stroke="'+GOLD+'" stroke-width="3"')+el(-32,-76,13,16,GOLD)+el(-33,-76,8.500,11,GOLDD)+l('M0 -148L4 -114',GOLD,3.4)+hand(14,-97,i),
 trumpet:i=>person(i)+arm('M-25 -120L-34 -104L-8 -132')+arm('M25 -120L34 -106L8 -132')+c(0,-140,15,GOLDD)+c(0,-140,13,GOLD)+c(0,-140,8,'#6b3d0c')+c(-3.500,-144,3,GOLDH)+r(-14,-134,28,5,GOLD,2)+hand(-10,-131,i)+hand(10,-131,i),
};
const desk=(w=46)=>l('M0 0V-78',INK,3.4)+l('M0 -8L-14 0M0 -8L14 0',INK,3)+p('M'+(-w/2)+' -110H'+w/2+'L'+(w/2-3)+' -76H'+(3-w/2)+'Z','#231b2c')+l('M'+(-w/2)+' -110H'+w/2,'#fff5e0',2.6);
function orchestra(){
 const put=(k,i,x,y,s)=>g(x,y,s,0,el(0,0,34,6,'#3a1a08','opacity=".4"')+PLAYER[k](i)),st=(x,y,s)=>g(x,y,s,0,desk());
 let s='',i=0;
 // back row: harp, timpani, brass
 s+=g(716,512,.6,0,SRART.harp())+[790,842].map((x,j)=>g(x,506,.5,0,SRART.timp(64-j*6))).join('');
 [['trumpet',900],['trumpet',958],['horn',1070],['horn',1128],['horn',1186],['trumpet',1244]].forEach(([k,x])=>{s+=put(k,i++,x,496+Math.abs(x-1000)*.03,.7);});
 // the woodwind
 [['flute',724],['wind',786],['flute',848],['wind',910],['wind',1098],['wind',1160],['wind',1222],['wind',1284]].forEach(([k,x])=>{const y=560+Math.abs(x-1000)*.045;s+=put(k,i++,x,y,.72)+st(x-(k==='flute'?14:0),y+12,.62);});
 // strings at the sides of the piano
 [[610,628],[690,622]].forEach(([x,y])=>{s+=put('violin',i++,x,y,.88);});[[1296,620],[1376,628]].forEach(([x,y])=>{s+=put('cello',i++,x,y,.88);});
 s+=st(650,644,.8)+st(1336,642,.8);
 [[572,694],[664,690]].forEach(([x,y])=>{s+=put('violin',i++,x,y,1);});[[1322,690],[1418,696]].forEach(([x,y])=>{s+=put('cello',i++,x,y,1);});
 s+=st(618,712,.92)+st(1370,712,.92);
 return s;
}
/* ---------- the piano and the pianist, side on */
function pianist(){
 const k=SKIN[3],coat='#15111c',edge='#3a3148';
 return el(0,2,66,8,'#2a1206','opacity=".5"')+l('M-40 -56L-44 0M30 -56L34 0',INK,6)+r(-52,-68,96,14,'#8c1f35',5)+r(-52,-68,96,5,'#c23a52',3)+
  p('M-8 -70L56 -76Q70 -76 70 -62L74 -10H56L50 -50L-14 -46Z','#0c0911')+p('M54 -12h26q12 4 14 12H52Z','#050408')+
  p('M-34 -66C-44 -110 -36 -158 -2 -170C22 -172 34 -150 30 -120C28 -96 30 -80 22 -64Z',coat)+p('M-34 -66C-44 -110 -36 -158 -2 -170C-22 -150 -28 -110 -18 -66Z',edge)+p('M-30 -72L-50 -14L-30 -20L-22 -12L-10 -66Z',coat)+
  p('M14 -170L30 -150L26 -128L10 -166Z','#fff')+r(4,-184,17,20,k,6)+g(0,0,1,0,'<g class="hn">'+el(19,-200,17,20,k)+p('M33 -204l8 7l-7 4Z',k)+p('M4 -188C-6 -214 2 -228 20 -227C34 -226 40 -216 34 -208C24 -212 14 -210 12 -196C12 -190 8 -186 4 -188Z','#3a2118')+'</g>')+
  '<g class="ha">'+l('M4 -152L30 -112L76 -104','#0d0a13',19)+l('M2 -155L27 -117L70 -109',edge,5)+r(72,-111,12,13,'#fff',3)+p('M82 -110q22 -2 26 10q-12 6 -26 3Z',k)+'</g>';
}
function chandelier(){
 let s=l('M0 -900V-60',GOLDD,5)+l('M0 -900V-60',GOLD,2.4);const drop=(x,y,h)=>l('M'+x+' '+y+'v'+h,'#fff7e0',1.6,'opacity=".7"')+p('M'+x+' '+(y+h)+'l4 7l-4 9l-4 -9Z','#fffbe8');
 const tier=(y,R,n,h)=>{let b='',f='';for(let i=0;i<n;i++){const a=Math.PI*2*(i+.5)/n,x=R*Math.cos(a),z=R*.2*Math.sin(a),t=r((x-3).toFixed(1),(y+z-24).toFixed(1),6,20,'#fff6dc',1)+p('M'+x.toFixed(1)+' '+(y+z-42).toFixed(1)+'q7 11 0 18q-7 -7 0 -18Z','#ffd873')+p('M'+x.toFixed(1)+' '+(y+z-35).toFixed(1)+'q3 6 0 10q-3 -4 0 -10Z','#fff')+drop(+x.toFixed(1),+(y+z+4).toFixed(1),h);if(z<0)b+=t;else f+=t;}
  return b+el(0,y,R,R*.2,'none','stroke="'+GOLDD+'" stroke-width="10"')+el(0,y-1.500,R,R*.2,'none','stroke="'+GOLD+'" stroke-width="6"')+el(0,y-3,R,R*.2,'none','stroke="'+GOLDH+'" stroke-width="1.6"')+f;};
 const chain=(x,y0,y1)=>'<path d="M0 '+y0+'Q'+x*.3+' '+(y1-6)+' '+x+' '+y1+'" fill="none" stroke="#fff3cf" stroke-width="3" stroke-dasharray=".1 7" stroke-linecap="round"/>';
 s+=c(0,-56,13,GOLD)+c(-4,-60,4,GOLDH);for(const x of [-92,-54,54,92])s+=chain(x,-50,8);s+=tier(8,92,12,14);for(const x of [-160,-110,-40,40,110,160])s+=chain(x*.9+x*.1,14,68);s+=tier(68,162,18,20);for(const x of [-150,-90,-30,30,90,150])s+='<path d="M'+x+' 92Q'+x*.5+' 136 0 142" fill="none" stroke="#fff3cf" stroke-width="3" stroke-dasharray=".1 7" stroke-linecap="round"/>';
 return s+c(0,144,11,GOLD)+c(-3,140,3.500,GOLDH)+p('M0 153l7 13l-7 17l-7 -17Z','#fffbe8');
}
function curtain(){
 // folds hang from the top and are gathered to a cord at the left; the lower part falls straight again
 let s='';const n=15;
 const X=(i,y)=>{const t=i/n,wide=-640+t*1292,u=Math.max(0,Math.min(1,(y+40)/606)),q=u*u*(3-2*u)*.96,tie=-560+t*1062;return wide+(tie-wide)*q;};
 const strip=(a,b,f,o)=>{let d='M'+X(a,-900).toFixed(1)+' -900';const Y=[-900,-300,0,140,260,360,440,510,566];for(const y of Y)d+='L'+X(a,y).toFixed(1)+' '+y;for(const y of [...Y].reverse())d+='L'+X(b,y).toFixed(1)+' '+y;return p(d+'Z',f,o||'');};
 for(let i=0;i<n;i++){s+=strip(i,i+1.02,'#7d142b')+strip(i,i+.42,'#8f1b36')+strip(i+.1,i+.24,'#a52a47')+strip(i+.66,i+1.02,'#650e22')+strip(i+.84,i+1.02,'#520a1a');}
 // below the cord
 for(let i=0;i<n;i++){const a=X(i,566),b=X(i+1.02,566),A=-640+i*(1090/n),B=-640+(i+1.02)*(1090/n),m=(f,x0,x1)=>p('M'+(a+(b-a)*x0)+' 566C'+(a+(b-a)*x0)+' 640 '+(A+(B-A)*x0)+' 700 '+(A+(B-A)*x0)+' 860H'+(A+(B-A)*x1)+'C'+(A+(B-A)*x1)+' 700 '+(a+(b-a)*x1)+' 640 '+(a+(b-a)*x1)+' 566Z',f);s+=m('#7d142b',0,1.02)+m('#8f1b36',0,.42)+m('#650e22',.66,1.02);}
 let e='';for(const y of [-900,-300,0,140,260,360,440,510,566])e+=(e?'L':'M')+X(n,y).toFixed(1)+' '+y;
 s+=l(e,GOLDD,15)+l(e,GOLD,10)+l(e,GOLDH,2.6,'transform="translate(-3 0)"')+'<path d="'+e+'" fill="none" stroke="'+GOLDD+'" stroke-width="16" stroke-dasharray="2 7" transform="translate(9 0)" opacity=".9"/>';
 // the cord and its tassel
 const cd='M-640 596Q-80 640 '+(X(n,566)+4).toFixed(0)+' 560';s+=l(cd,GOLDD,24)+l(cd,GOLD,18)+'<path d="'+cd+'" fill="none" stroke="'+GOLDD+'" stroke-width="18" stroke-dasharray="3 11" opacity=".75"/>'+l(cd,GOLDH,3,'transform="translate(0 -5)"');
 const tx=X(n,566)+6;return s+c(tx,562,19,GOLDD)+c(tx,562,15,GOLD)+c(tx-5,557,5,GOLDH)+p('M'+(tx-15)+' 578h30l9 96h-48Z',GOLD)+N(9,i=>l('M'+(tx-13+i*3.3)+' 580L'+(tx-21+i*5.300)+' 672',GOLDD,1.8))+r(tx-18,574,36,12,GOLDD,5)+r(tx-18,574,36,5,GOLDH,3);
}
const DEFS='<defs>'+lg('hWall',[[0,'#14051a'],[.45,'#4d1428'],[1,'#6d1a30']])+lg('hBox',[[0,'#35101c'],[1,'#7a3a22']])+lg('hCol',[[0,'#b77c2a'],[.35,'#ffe9b4'],[1,'#a06a20']],0)+lg('hRail',[[0,'#f7e0ae'],[.5,'#e2b45c'],[1,'#b57a2a']])+lg('hPipe',[[0,'#8f6a34'],[.3,'#fff0c4'],[.62,'#d9a648'],[1,'#7c501c']],0)+lg('hArch',[[0,'#ffdf94'],[.5,'#dca03c'],[1,'#b97a26']])+lg('hFloor',[[0,'#e09a52'],[1,'#a55f2a']])+
 '<radialGradient id="hGlow" cx=".5" cy=".62" r=".62"><stop offset="0" stop-color="#ffdf9c" stop-opacity=".62"/><stop offset=".5" stop-color="#ff9d4a" stop-opacity=".2"/><stop offset="1" stop-color="#2a0a18" stop-opacity=".62"/></radialGradient></defs>';
let made=null;
function html(){
 made||=[DEFS+room()+stage()+orchestra()+el(1000,F+15,320,17,'#fff0c4','opacity=".42"')+el(1016,F+12,230,11,'#3a1a08','opacity=".5"')+g(1022,F+12,1.36,0,SRART.grand())+g(746,F+14,1.2,0,pianist()),chandelier(),curtain()];
 const sv=(cls,s)=>'<svg class="'+cls+'" aria-hidden="true" focusable="false">'+s+'</svg>';
 return '<div class="hw">'+sv('hw-back',made[0])+'<div class="hw-beams"><i></i><i></i><i></i></div><div class="hw-shade"></div>'+sv('hw-lamp','<g>'+made[1]+'</g>')+'<canvas></canvas>'+sv('hw-curt',made[2])+'</div>';
}
/* ---------- the notes in the air, and the gold dust in the light */
let S=null,raf=0,last=0,run=true;
function place(){
 const e=S.el,W=e.offsetWidth,H=e.offsetHeight,wide=!matchMedia('(max-width:860px) and (orientation:portrait),(max-width:620px)').matches,k=wide?Math.max(H/700,W/1960):Math.max(W/900,H/1160),cx=wide?.685:.5,x0=1000-cx*W/k,y0=704-H/k;
 S.W=W;S.H=H;S.k=k;S.x0=x0;S.y0=y0;S.wide=wide;const b=x0+' '+y0+' '+W/k+' '+H/k;e.classList.toggle('is-tall',!wide);
 for(const v of e.querySelectorAll('svg'))v.setAttribute('viewBox',b);
 e.querySelector('.hw-lamp g').setAttribute('transform',wide?'translate(1000 92) scale(.8)':'translate('+(x0+W/k*.77).toFixed(0)+' '+(y0+190).toFixed(0)+') scale(1.12)');
 const q=e.querySelector('.hw-beams');q.style.cssText='--x:'+((1000-x0)*k)+'px;--u:'+k+'px;--y:'+((-60-y0)*k)+'px';
 S.px=Math.min(1.5,devicePixelRatio||1);if(W*S.px>2600)S.px=2600/W;const c=S.cv;c.width=Math.round(W*S.px);c.height=Math.round(H*S.px);
 // the staff in the air: middle C at y, one step d, from x to x2
 S.st=wide?{y:252,d:12,x:610,x2:1420}:{y:378,d:10.5,x:Math.max(560,x0+30),x2:Math.min(1440,x0+W/k-30)};
}
function mount(root){
 S={el:root.querySelector('.hw'),notes:[],on:0,t:0,still:matchMedia('(prefers-reduced-motion: reduce)').matches};S.cv=S.el.querySelector('canvas');
 S.dust=N0(34,i=>({x:700+Math.random()*600,y:Math.random()*640,v:5+Math.random()*9,a:Math.random()*6,r:1+Math.random()*1.7}));
 place();draw(0);new ResizeObserver(()=>{if(S.el.isConnected&&(S.el.offsetWidth!==S.W||S.el.offsetHeight!==S.H)){place();draw(0);}}).observe(S.el);show(true);
}
const N0=(n,f)=>Array.from({length:n},(_,i)=>f(i));
function show(on){run=on;if(on&&S&&!raf&&(!S.still||S.notes.length)){last=performance.now();raf=requestAnimationFrame(tick);}}
function tick(now){raf=0;if(!run||!S||!S.el.isConnected)return;if(S.still&&!S.notes.length&&S.on<=0){draw(0);return;}raf=requestAnimationFrame(tick);if(now-last<28)return;const dt=Math.min(.06,(now-last)/1000);last=now;draw(dt);}
function play(midi){
 if(!S||!S.el.isConnected)return;const sp=SR.spell(midi);S.notes.push({step:sp.step,acc:sp.acc,t:0,k:['#ffe08a','#ffffff','#ffc36b','#ffb3c1'][S.notes.length%4],sw:Math.random()*6});if(S.notes.length>40)S.notes.shift();S.idle=0;
 S.el.classList.add('is-playing');clearTimeout(S.stop);S.stop=setTimeout(()=>S&&S.el.classList.remove('is-playing'),1700);show(true);
}
function head(g,x,y,d,n,a){                       // one note: head, stem, accidental, ledger lines
 const up=n.step<34&&n.step>=28||n.step<22;g.globalAlpha=a;g.fillStyle=g.strokeStyle=n.k;g.save();g.translate(x,y);g.rotate(-.32);g.beginPath();g.ellipse(0,0,d*1.36,d*.96,0,0,7);g.fill();g.restore();
 g.lineWidth=d*.26;g.beginPath();g.moveTo(x+(up?d*1.18:-d*1.18),y);g.lineTo(x+(up?d*1.18:-d*1.18),y+(up?-1:1)*d*6.6);g.stroke();if(n.acc){g.font='500 '+d*3.4+'px "Noto Music",Jost,serif';g.textBaseline='middle';g.fillText(n.acc,x-d*3.6,y);}
}
function draw(dt){
 const g=S.cv.getContext('2d'),m=S.k*S.px,q=S.st;S.t+=dt;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,S.cv.width,S.cv.height);g.setTransform(m,0,0,m,-S.x0*m,-S.y0*m);
 g.fillStyle='#ffe9b8';for(const p of S.dust){p.y-=p.v*dt;p.x+=Math.sin(S.t*.6+p.a)*dt*7;if(p.y<0){p.y=640;p.x=700+Math.random()*600;}g.globalAlpha=(.25+.3*Math.sin(S.t*1.3+p.a))*Math.min(1,p.y/90)*Math.min(1,(660-p.y)/120);if(g.globalAlpha>0){g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill();}}
 // the candles of the chandelier flicker a little
 S.idle=(S.idle||0)+dt;const want=S.notes.length&&S.idle<5?1:0;S.on+=(want-S.on)*Math.min(1,dt*3.2);if(!want&&S.on<.02)S.on=0;
 const wave=x=>S.still?0:Math.sin(x*.0062+S.t*1.1)*7,Y=(s,x)=>q.y-(s-28)*q.d+wave(x),fade=x=>Math.max(0,Math.min(1,(x-q.x)/90,(q.x2-x)/90));
 if(S.on>0){
  const lg=g.createLinearGradient(q.x,0,q.x2,0);lg.addColorStop(0,'rgba(255,236,190,0)');lg.addColorStop(.12,'rgba(255,240,205,.95)');lg.addColorStop(.88,'rgba(255,240,205,.95)');lg.addColorStop(1,'rgba(255,236,190,0)');
  g.globalAlpha=S.on*.5;g.fillStyle='#1a0610';g.beginPath();for(let x=q.x;x<=q.x2;x+=20)g.lineTo(x,Y(40,x));for(let x=q.x2;x>=q.x;x-=20)g.lineTo(x,Y(16,x));const sh=g.createLinearGradient(q.x,0,q.x2,0);sh.addColorStop(0,'rgba(26,6,16,0)');sh.addColorStop(.14,'rgba(26,6,16,1)');sh.addColorStop(.86,'rgba(26,6,16,1)');sh.addColorStop(1,'rgba(26,6,16,0)');g.fillStyle=sh;g.fill();
  g.globalAlpha=S.on;g.strokeStyle=lg;g.lineWidth=2;for(const s of [18,20,22,24,26,30,32,34,36,38]){g.beginPath();for(let x=q.x;x<=q.x2;x+=20)g.lineTo(x,Y(s,x));g.stroke();}
  g.fillStyle='#ffe9b8';g.textBaseline='alphabetic';const cx=q.x+64;g.font=q.d*8.84+'px ScoreClefs';g.fillText('\u{1D11E}',cx,Y(38,cx)+q.d*8.34);g.fillText('\u{1D122}',cx,Y(26,cx)+q.d*7.74);
 }
 const v=S.wide?96:80,xs=q.x+(q.x2-q.x)*.78;
 for(const n of S.notes){n.t+=dt;const e=Math.min(1,n.t/.7),z=1-Math.pow(1-e,3),x1=xs-Math.max(0,n.t-.35)*v,x0=1010,y0=470,x=x0+(x1-x0)*z,y=y0+(Y(n.step,x1)-y0)*z-Math.sin(e*Math.PI)*46;n.x=x1;
  if(e===1&&S.on>.3){g.strokeStyle='#ffe9b8';g.globalAlpha=fade(x)*S.on;g.lineWidth=2;for(const s of n.step>=40?N0(((n.step-38)/2)|0,i=>40+2*i):n.step===28?[28]:n.step<=16?[16]:[]){g.beginPath();g.moveTo(x-q.d*2.1,Y(s,x));g.lineTo(x+q.d*2.1,Y(s,x));g.stroke();}}
  head(g,x,y,q.d,n,Math.min(1,n.t*6)*(e<1?1:fade(x))*Math.max(S.on,e<1?1:0));}
 S.notes=S.notes.filter(n=>n.x>q.x-20&&(S.on>0||n.t<1));g.globalAlpha=1;
}
return {html,mount,play,show};
})();
window.WOW?.on(on=>SRHALL.show(on));

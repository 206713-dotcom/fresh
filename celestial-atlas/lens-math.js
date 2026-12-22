// Map frame is equirectangular, with north at the top of the texture.
export const wrap=u=>u-Math.floor(u);
export function surfaceUV(hit,turn){return [wrap(hit.x-turn),Math.min(1,Math.max(0,hit.y))];}
export function coords(u,v){
 const format=(n,a,b)=>Math.abs(n).toFixed(1)+'° '+(n<0?b:a);
 return format((v-.5)*180,'N','S')+'   '+format((wrap(u)-.5)*360,'E','W');
}
export const targets={
 earth:[['Himalayas',28,86.9],['Andes',-18,-69],['Nile Delta',30.7,31],['Japan',36,138]],
 mars:[['Olympus Mons',18.6,-133.8],['Valles Marineris',-13.9,-59],['Hellas Basin',-42,70],['North cap',84,30]],
 mercury:[['Caloris Basin',30.5,162.7],['Southern craters',-33,88],['Polar terrain',78,-10],['Highlands',-8,-43]],
 venus:[['Maxwell Montes',65.2,3.3],['Maat Mons',.5,-165.5],['Ovda Regio',-2.8,85.6],['South vortex',-88,0]],
 sun:[['Equatorial plasma',4,30],['Northern latitudes',31,-39],['Southern latitudes',-23,106]],
 jupiter:[['Great Red Spot',-21,-46.5],['Equatorial zone',1,25],['Northern belt',16,45],['South pole',-88,32]],
 saturn:[['North hexagon',88,20],['Equatorial jet',1,37],['Southern bands',-40,85]],
 uranus:[['Polar haze',74,55],['Cloud bands',-28,14],['Equator',0,105]],
 neptune:[['Dark vortex',-22,24],['Southern clouds',-30,24],['Northern winds',38,75],['Polar haze',75,32]]
};


// Computed in the same right-handed texture frame as the globe shader.
export function direction([u,v]){
 const a=u*2*Math.PI,b=(v-.5)*Math.PI;
 return [-Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)];
}
export function toUV([x,y,z]){
 return [wrap(Math.atan2(z,-x)/(2*Math.PI)),.5+Math.atan2(y,Math.hypot(x,z))/Math.PI];
}
export function route(from,to){
 const a=direction(from),b=direction(to);
 const dot=a.reduce((sum,x,i)=>sum+x*b[i],0);
 const radians=Math.acos(Math.max(-1,Math.min(1,dot)));
 let tangent=b.map((x,i)=>x-a[i]*dot);
 if(Math.hypot(...tangent)<1e-8){
  // For antipodes choose a stable tangent perpendicular to the start.
  tangent=Math.abs(a[1])<.9?[-a[2],0,a[0]]:[0,a[2],-a[1]];
 }
 const mag=Math.hypot(...tangent);
 return {radians,at(t){
  if(t<=0)return from.slice();
  if(t>=1)return to.slice();
  const theta=t*radians;
  return toUV(a.map((x,i)=>x*Math.cos(theta)+tangent[i]*Math.sin(theta)/mag));
 }};
}
// Match the GPU's linear filter at texel centres. Longitude repeats, latitude clamps.
export function elevation(data,[u,v],id){
 const x=wrap(u)*4096-.5,y=Math.max(0,Math.min(2047,(1-v)*2048-.5));
 const i=Math.floor(x),j=Math.floor(y),t=x-i;
 const row=r=>data[r*4096+((i+4096)%4096)]*(1-t)+data[r*4096+((i+1)%4096)]*t;
 const raw=row(j)+(row(Math.min(2047,j+1))-row(j))*(y-j);
 return raw*terrain[id].step+terrain[id].base;
}
export function terrainScale(id){
 const {radius,step,lift}=terrain[id];return 42*255*step/(radius*lift);
}

export const sights={
 earth:['Trace the ridge separating the plains from the plateau.','Follow the mountains along the Pacific coast.','Look for a fan of green at the edge of the desert.','Trace the arc of islands across the ocean.'],
 mars:['Look into the depression at the summit.','Trace the canyon walls from overhead.','Compare the basin floor with the surrounding rim.','Follow the edge of the pale polar cap.'],
 mercury:['Trace the mountain rim around the basin.','Look for smaller impacts inside the basin.','Lower the Sun to bring out crater rims.','Compare the ridges with the low-lying plains.'],
 venus:['Look for the steep rise above the plateau.','Follow the broad slopes to the volcanic summit.','Compare the highlands with the nearby plains.','Follow the curved clouds around the pole.'],
 sun:['Watch bright plasma move along each loop.','Follow the changing texture beneath the arches.','Look for the glow against the dark sky.'],
 jupiter:['Watch cloud streaks curve around the storm.','Follow the boundaries of the pale zone.','Compare the dark belt with its bright neighbours.','Look for the storms encircling the polar cyclone.'],
 saturn:['Follow the six sides of the polar jet.','Look for subtle stripes beneath the haze.','Follow the thin bands towards the pole.'],
 uranus:['Compare the pole with the equatorial haze.','Watch the faint streaks along the bands.','Follow the changing brightness across the clouds.'],
 neptune:['Look for the bright clouds beside this model storm.','Watch bright clouds drift across the blue.','Look for fine streaks in the cloud deck.','Compare the polar haze with the darker bands.']
};

// Sample height = base + byte * step, in metres relative to the source datum.
// lift is the exaggerated scene height spanned by 255 codes on a radius of 42.
export const terrain={
 earth:{radius:6371000,step:35,base:0,lift:1.18,source:'NOAA ETOPO5',url:'https://www.ngdc.noaa.gov/mgg/global/relief/ETOPO5/TOPO/ETOPO5/ETOPO5.txt',note:'Oceans and low terrain are clamped at sea level.'},
 mars:{radius:3389500,step:125,base:-8500,lift:1.85,source:'NASA MOLA',url:'https://pds-geosciences.wustl.edu/missions/mgs/megdr.html',note:'Zero is the reference level of the MOLA map.'},
 mercury:{radius:2439700,step:40,base:-5440,lift:1.405,source:'USGS MESSENGER',url:'https://astrogeology.usgs.gov/search/map/mercury_messenger_global_dem_665m',note:'A global MESSENGER stereo model supplies the heights. Fine shading in the base image may differ from the simulated sunlight.'},
 venus:{radius:6051800,step:60,base:-3600,lift:1.28,source:'USGS Magellan',url:'https://astrogeology.usgs.gov/search/map/venus_magellan_global_topography_4641m',note:'Radar altimetry supplies the heights. Colour and directional lighting illustrate the terrain beneath the clouds. Gaps are interpolated for display and excluded from readings.'}
};
export function gapAt(mask,[u,v]){
 if(!mask)return false;
 const x=Math.floor(wrap(u)*4096-.5),y=Math.floor((1-v)*2048-.5);
 for(let j=y;j<=y+1;j++)for(let i=x;i<=x+1;i++){
  const k=Math.max(0,Math.min(2047,j))*4096+(i+4096)%4096;
  if(mask[k>>3]&(128>>(k&7)))return true;
 }
 return false;
}

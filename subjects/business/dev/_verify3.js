const fs=require('fs');
const dir='C:/Users/jayde/Documents/GitHub/fresh/subjects/business/videos/';
for(const f of ['1.4.1-different-types-of-business-organisation.html','1.2.1-types-of-economic-sector.html','1.1.1-nature-of-business-activity.html','1.3.3-why-businesses-grow.html','2.1.2-employment-contracts-and-legal-controls.html','1.5.2-role-of-stakeholder-groups.html']){
  const h=fs.readFileSync(dir+f,'utf8');
  const ind=h.indexOf('.scene{padding:14px');
  const prefix=h.slice(ind-3,ind);
  console.log(f,'| pre:',JSON.stringify(prefix),'| hasIdAh:',h.includes('id="ah"'),'| usesFlowlineClass:',/class="[^"]*flowline/.test(h));
}

const fs=require('fs');const s=fs.readFileSync('C:/Users/jayde/Documents/GitHub/fresh/subjects/business/voice-samples.html','utf8');
console.log('grid',s.includes('id="grid"'));
console.log('gridUs',s.includes('id="gridUs"'));
console.log('heart',s.includes('af_heart'));
console.log('renderUK',s.includes("render(UK, 'grid')"));
console.log('renderCompare',s.includes("render(COMPARE, 'gridUs')"));

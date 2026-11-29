/* Convert float32 WAVs to standard 16-bit PCM WAV that browsers play reliably. */
const fs=require('fs'), path=require('path');
const dir='C:/Users/jayde/Documents/GitHub/fresh/subjects/business/assets/videos/audio/_voice_samples/';
function conv(f){
 const b=fs.readFileSync(dir+f);
 if(b.readUInt16LE(34)!==32) { console.log(f+' already 16-bit'); return; }
 const data=b.slice(44); const out=Buffer.alloc(data.length/2);
 for(let i=0,j=0;i<data.length;i+=4,j+=2){
   let v=data.readFloatLE(i); v=Math.max(-1,Math.min(1,v));
   out.writeInt16LE(Math.round(v*32767),j);
 }
 const h=Buffer.alloc(44);
 h.write('RIFF',0);h.writeUInt32LE(36+out.length,4);h.write('WAVE',8);
 h.write('fmt ',12);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);
 h.writeUInt16LE(1,22);h.writeUInt32LE(24000,24);h.writeUInt32LE(48000,28);
 h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(out.length,40);
 fs.writeFileSync(dir+f,Buffer.concat([h,out]));
 console.log(f+' -> 16-bit '+(out.length/48000).toFixed(1)+'s');
}
fs.readdirSync(dir).filter(f=>f.endsWith('.wav')).forEach(conv);

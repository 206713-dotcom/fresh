const fs=require('fs');
const d='C:/Users/jayde/Documents/GitHub/fresh/subjects/business/assets/videos/audio/_voice_samples/';
for(const f of fs.readdirSync(d).filter(x=>x.endsWith('.wav'))){
 const b=fs.readFileSync(d+f);
 let info={f,size:b.length,riff:b.toString('ascii',0,4),wave:b.toString('ascii',8,12),fmt:b.toString('ascii',12,16),audioFmt:b.readUInt16LE(20),ch:b.readUInt16LE(22),rate:b.readUInt32LE(24),byteRate:b.readUInt32LE(28),blockAlign:b.readUInt16LE(32),bits:b.readUInt16LE(34),dataId:b.toString('ascii',36,40),dataSize:b.readUInt32LE(40)};
 console.log(JSON.stringify(info));
}

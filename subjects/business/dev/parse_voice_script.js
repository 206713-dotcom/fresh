/* Parse the supplied FULL VOICEOVER SCRIPT into a render manifest.
   Captions/data files are NOT touched. */
const fs=require('fs');
const root='C:/Users/jayde/Documents/GitHub/fresh/';
const src=fs.readFileSync(root+'subjects/business/dev/FULL_SCRIPT.md','utf8');
const lines=src.split(/\r?\n/);
const vidRe=/^## (VID_U\d_\d{2,4}) \| ([\d.]+) \| (.*)$/;
const scRe=/^Scene (\d+) \((\d+)-(\d+)s\): (.*)$/;
const videos=[]; let cur=null;
for(const ln of lines){
  let m=ln.match(vidRe);
  if(m){ cur={video_id:m[1],unit_number:parseInt(m[1].charAt(5),10),chapter_code:m[2],video_title:m[3],scenes:[]}; videos.push(cur); continue; }
  m=ln.match(scRe);
  if(m && cur){ const text=m[4].trim();
    cur.scenes.push({scene_number:+m[1],start_sec:+m[2],end_sec:+m[3],voiceover_script:text,word_count:text.split(/\s+/).length}); }
}
const out={schema_version:1,syllabus:'Cambridge 0264',video_count:videos.length,videos};
fs.writeFileSync(root+'subjects/business/dev/voice_source.json',JSON.stringify(out,null,2));
console.log('videos='+videos.length+' scenes='+videos.reduce((n,v)=>n+v.scenes.length,0));

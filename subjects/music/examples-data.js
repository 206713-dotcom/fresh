// The music of Score Room's worked examples, written for this site. The format is at the top of examples.js.
// EX_DATA[chapter][card number] = [boxes]. Cards count from 0 in lessons.js. Run node subjects/music/test/examples.js after changing it.
const EX_DATA=(()=>{
const P=(m,i='piano',c='treble',name='',v)=>({m,i,c,name,v});
const LH=m=>P(m,'piano','bass');
const x=(n,s)=>s.trim().split(' ').map(t=>t+':'+n).join(' ');            // the same length on every note
const rep=(s,n)=>Array(n).fill(s).join(' ');
const as=(v,n,o={})=>({...v,n,...o});

// ------------------------------------------------------------------ melody
const LINE=[
 {n:'By step',cap:'Conjunct: every note moves to the next letter name, up or down.',bpm:96,parts:[P('C5:q D5:q E5:q D5:q | C5:q B4:q C5:h','flute')]},
 {n:'In leaps',cap:'Disjunct: the tune jumps by 5ths, 6ths and even wider. Only the last move is a step.',bpm:96,parts:[P('C5:q A5:q D5:q B5:q | G4:q F5:q E5:h','flute')]},
 {n:'Scalic',cap:'The tune runs straight up the scale of C major and back down.',bpm:112,parts:[P(x('e','C4 D4 E4 F4 G4 A4 B4 C5')+' | '+x('e','D5 C5 B4 A4 G4 F4 E4 D4')+' | C4:w','flute')]},
 {n:'Arpeggio',cap:'Only C, E and G are used, one after another, across two octaves: the chord of C major spread out.',bpm:112,parts:[P('C4:e E4:e G4:e C5:e E5:e G5:e C6:q | G5:e E5:e C5:e G4:e E4:e G4:e C4:q','flute')]}
];
const PHRASES=[
 {n:'Question and answer',cap:'Both phrases start alike. The question stops on chord V and waits; the answer comes home to chord I.',key:1,bpm:104,parts:[P('G4:q,b:Question B4:q D5:q B4:q | C5:q B4:q A4:h,/b | G4:q,b:Answer B4:q D5:q E5:q | D5:e C5:e A4:q G4:h,/b','violin'),LH('G2+D3+B3:w,u:I | C3+E3+G3:h,u:IV D3+F#3+A3:h,u:V | G2+D3+B3:w,u:I | D3+F#3+C4:h,u:V7 G2+D3+B3:h,u:I')]},
 {n:'Countermelody',cap:'The flute has the main tune. The clarinet plays a second tune that moves while the flute holds its long notes.',key:-1,bpm:88,parts:[P('A4:h C5:h | D5:h C5:h | Bb4:h G4:h | F4:w','flute','treble','Flute: main tune'),P('r:e F4:e E4:e F4:e A4:q G4:e F4:e | D4:e F4:e Bb4:q A4:e G4:e F4:q | D4:e E4:e F4:e G4:e E4:e D4:e C4:q | F4:q C4:q A3:h','clarinet','treble','Clarinet: countermelody',.9)]},
 {n:'Fanfare',cap:'Trumpet, dotted rhythms, and only the notes of one major chord: C, E and G.',bpm:100,parts:[P('G4:e.,ac G4:s C5:q,ac C5:e. C5:s E5:q,ac | G5:h,ac E5:e. C5:s G4:q | C5:e. E5:s G5:q C5:h,ac','trumpet')]},
 {n:'Riff',cap:'One short guitar pattern, played again and again. (Guitar music is written an octave higher than it sounds.)',key:1,bpm:120,sound:-12,parts:[P('E4:e,b:Riff E4:e G4:e E4:e A4:e E4:e Bb4:e A4:e,/b | E4:e,b:Again E4:e G4:e E4:e A4:e E4:e Bb4:e A4:e,/b','guitar')],order:[0,1,0,1]}
];
const deg=(notes,tail)=>notes.split(' ').map((n,i)=>n+':q,u:'+(i+1)+(i===3?' |':'')).join(' ')+(tail||'');
const SCALES=[
 {n:'Major',cap:'T T S T T T S. The 3rd (E) is a major 3rd above the tonic, and B is a semitone below the top C.',bpm:120,parts:[P(deg('C4 D4 E4 F4 G4 A4 B4 C5'))]},
 {n:'Natural minor',cap:'The 3rd, 6th and 7th are flat. B♭ is a whole tone below C, so there is no leading note.',key:-3,bpm:120,parts:[P(deg('C4 D4 Eb4 F4 G4 Ab4 Bb4 C5'))]},
 {n:'Harmonic minor',cap:'The 7th is raised to B♮. Listen for the wide step from A♭ to B♮.',key:-3,bpm:120,parts:[P(deg('C4 D4 Eb4 F4 G4 Ab4 B4 C5'))]},
 {n:'Melodic minor',cap:'Going up, the 6th and 7th are raised (A♮, B♮). Coming down they are flat again.',key:-3,bpm:132,parts:[P('C4:q D4:q Eb4:q F4:q | G4:q A4:q B4:q C5:q | Bb4:q Ab4:q G4:q F4:q | Eb4:q D4:q C4:h')]},
 {n:'Chromatic',cap:'Every semitone from C to C: twelve different notes, all the same small step apart.',bpm:112,parts:[P(x('e','C4 C#4 D4 D#4 E4 F4 F#4 G4')+' | '+x('e','G#4 A4 A#4 B4')+' C5:h')]}
];
const mode=(n,cap,notes,home,tell)=>{const u=notes.split(' '),d=u.slice(1,-1).reverse();return {n,cap,tell,bpm:104,parts:[P(x('e',notes)+' | '+x('e',d.join(' '))+' '+u[0]+':q','violin'),P(home+':w | '+home+':w','cello','bass','',.6)]};};
const MODES=[
 mode('Dorian','D to D on the white notes. It sounds minor, but the 6th (B) is raised.','D4 E4 F4 G4 A4 B4 C5 D5','D3','Minor 3rd, but a raised 6th.'),
 mode('Phrygian','E to E. Minor, and the 2nd note (F) is only a semitone above home.','E4 F4 G4 A4 B4 C5 D5 E5','E3','Minor, with a 2nd only a semitone above home.'),
 mode('Lydian','F to F. Major, with a raised 4th (B♮).','F4 G4 A4 B4 C5 D5 E5 F5','F3','Major, with a raised 4th.'),
 mode('Mixolydian','G to G. Major, with a flattened 7th (F♮), so there is no leading note.','G4 A4 B4 C5 D5 E5 F5 G5','G2','Major, with a flattened 7th.'),
 mode('Aeolian','A to A. The same notes as the natural minor.','A4 B4 C5 D5 E5 F5 G5 A5','A2','Minor 3rd, 6th and 7th: the natural minor.'),
 {n:'Pentatonic',cap:'Five notes, C D E G A, and no semitones at all.',tell:'Only five different notes, with no semitones.',bpm:104,parts:[P(x('e','C4 D4 E4 G4 A4 C5 D5 E5')+' | '+x('e','D5 C5 A4 G4 E4 D4')+' C4:q','violin'),P('C3:w | C3:w','cello','bass','',.6)]}
];
const RAGA={v:[{n:'Rāga Khamāj',cap:'With Sa as C. The way up leaves out D and uses B♮. The way down uses all seven notes, with B♭. The low C and G are the drone.',time:null,bpm:96,parts:[P('C4:q,b:Up E4:q F4:q G4:q | A4:q B4:q C5:h,/b | C5:q,b:Down Bb4:q A4:q G4:q | F4:q E4:q D4:q C4:q,/b','sitar'),P('C3+G3:w | C3+G3:w | C3+G3:w | C3+G3:w','sitar','bass','Drone',.5)]}]};
const MAQAM={v:[{n:'Maqām rāst',cap:'On C. The backwards flat is a half-flat: E and B are each played a quarter-tone low, between the piano’s notes.',time:null,bpm:80,parts:[P('C4:q D4:q Ed4:q F4:q | G4:q A4:q Bd4:q C5:q','violin')]}]};
const third=(n,t,cap)=>({n,cap,time:null,fixed:true,bpm:72,parts:[P('C4:h '+t+':h | C4+'+t+':w','violin')]});
const THIRDS={ask:'How high was the second note?',v:[
 third('E♭','Eb4','A minor 3rd above C: three semitones.'),
 third('E half-flat','Ed4','Between the two: three and a half semitones, or seven quarter-tones. No piano key plays it.'),
 third('E','E4','A major 3rd above C: four semitones.')],q:['E♭','E half-flat','E']};

// ------------------------------------------------------------------ rhythm
const METRE=[
 {n:'Duple',cap:'2/4. Two beats in a bar, like a march: ONE two, ONE two.',time:'2/4',key:1,bpm:108,parts:[P('G4:e. A4:s B4:e D5:e | C5:e B4:e A4:q | B4:e. C5:s D5:e B4:e | G4:q r:q'),LH('G2:q,ac G3+B3+D4:q | D3:q,ac F#3+A3+C4:q | G2:q,ac G3+B3+D4:q | G2:q,ac G3+B3+D4:q')]},
 {n:'Triple',cap:'3/4. Three beats in a bar, like a waltz: ONE two three.',time:'3/4',key:1,bpm:132,parts:[P('B4:h D5:q | C5:h A4:q | F#4:q A4:q C5:q | B4:h.'),LH('G2:q,ac B3+D4:q B3+D4:q | A2:q,ac C4+E4:q C4+E4:q | D3:q,ac F#3+C4:q F#3+C4:q | G2:q,ac B3+D4:q B3+D4:q')]},
 {n:'Quadruple',cap:'4/4. Four beats in a bar, with the strongest on 1.',key:1,bpm:116,parts:[P('G4:q B4:q D5:h | E5:q D5:q C5:h | A4:q C5:q B4:q A4:q | G4:w'),LH('G2:q,ac G3+B3+D4:q D3:q G3+B3+D4:q | C3:q,ac E3+G3+C4:q G2:q E3+G3+C4:q | D3:q,ac F#3+A3+C4:q A2:q F#3+A3+C4:q | G2:q,ac G3+B3+D4:q G2:h')]},
 {n:'5/4',cap:'Irregular: five beats, felt here as 3 + 2. The low notes mark the start of each group.',tell:'Five beats in a bar, felt as 3 + 2.',time:'5/4',key:1,bpm:138,parts:[P('D5:q. C5:e B4:q A4:q B4:q | G4:q. A4:e B4:q A4:h | G4:h.,~ G4:h'),LH('G2:q,ac B3+D4:q B3+D4:q D3:q,ac A3+C4:q | E3:q,ac G3+B3:q G3+B3:q D3:q,ac F#3+C4:q | G2:q,ac B3+D4:q B3+D4:q G2:h,ac')]},
 {n:'7/8',cap:'Irregular: seven quavers, felt here as 2 + 2 + 3. The last group is longer, so the beat seems to limp.',tell:'Seven quavers in a bar, felt as 2 + 2 + 3.',time:'7/8',group:[1,1,1.5],key:1,bpm:126,parts:[P('D5:e B4:e D5:e B4:e E5:e D5:e B4:e | D5:e B4:e D5:e B4:e A4:e B4:e A4:e | G4:q B4:q G4:q.'),LH('G2:q,ac D3:q,ac G2:q.,ac | G2:q,ac D3:q,ac D3:q.,ac | G2:q,ac D3:q,ac G2:q.,ac')],order:[0,1,0,1,2]}
];
const SIX='C5:e D5:e E5:e G5:e E5:e C5:e | F5:e D5:e B4:e G4:e B4:e D5:e | C5:e E5:e G5:e F5:e D5:e B4:e | C5:h.';
const SIMPLE=[
 {n:'2/4',cap:'Simple duple: two crotchet beats, each splitting into two quavers.',time:'2/4',bpm:88,parts:[P('C5:e D5:e E5:e G5:e | F5:e D5:e B4:e D5:e | C5:e E5:e D5:e B4:e | C5:h'),LH('C3+E3+G3:q,ac C3+E3+G3:q | B2+D3+G3:q,ac B2+D3+G3:q | C3+E3+G3:q,ac G2+D3+F3:q | C3+E3+G3:h')]},
 {n:'6/8',cap:'Compound duple: two dotted-crotchet beats, each splitting into three quavers. Count ONE two three FOUR five six.',time:'6/8',bpm:126,parts:[P(SIX),LH('C3+E3+G3:q.,ac C3+E3+G3:q. | B2+D3+G3:q.,ac B2+D3+G3:q. | C3+E3+G3:q.,ac G2+D3+F3:q. | C3+E3+G3:h.')]},
 {n:'3/4',cap:'Simple triple: exactly the same tune as the 6/8 example, but the left hand now groups the six quavers as 2 + 2 + 2.',tell:'Three crotchet beats in a bar, each splitting into two quavers.',time:'3/4',bpm:126,parts:[P(SIX),LH('C3+E3+G3:q,ac C3+E3+G3:q C3+E3+G3:q | B2+D3+G3:q,ac B2+D3+G3:q B2+D3+G3:q | C3+E3+G3:q,ac C3+E3+G3:q G2+D3+F3:q | C3+E3+G3:h.')]}
];
const AGAINST=[
 {n:'Syncopation',cap:'The left hand keeps the beat. The accented tune notes land between the beats.',bpm:112,parts:[P('C5:e E5:q,ac G5:q,ac A5:q,ac G5:e | E5:e D5:q,ac C5:q,ac A4:q,ac C5:e | C5:w'),LH('C3:q G3:q C3:q G3:q | A2:q E3:q A2:q E3:q | C3+G3:w')]},
 {n:'Anacrusis',cap:'The tune starts with an upbeat, before the first strong beat. The last bar is one beat shorter to make up for it.',time:'3/4',pick:1,key:1,bpm:120,parts:[P('D4:q,o:upbeat | G4:h B4:q | D5:h B4:q | A4:q C5:q A4:q | G4:h','violin'),LH('r:q | G2:q,ac B3+D4:q B3+D4:q | G2:q,ac B3+D4:q B3+D4:q | D3:q,ac F#3+C4:q F#3+C4:q | G2+D3+B3:h')]},
 {n:'Hemiola',cap:'Two bars of ordinary 3/4, then two bars that sound like three groups of two beats (1, 2, 3), then the final chord.',tell:'Triple time, then three longer groups of two beats just before the end.',time:'3/4',bpm:138,parts:[P('G5:h E5:q | F5:h D5:q | E5:h,ac,b:1,/b F5:q,ac,~,b:2 | F5:q,/b D5:h,ac,b:3,/b | C5:h.'),LH('C3:q,ac E3+G3:q E3+G3:q | D3:q,ac F3+A3:q F3+A3:q | C3+G3:h,ac F3+A3:q,ac,~ | F3+A3:q G2+B3:h,ac | C3+G3:h.')]},
 {n:'Cross-rhythm',cap:'Three even notes in the right hand against two in the left, on every beat.',tell:'Three even notes against two, on every beat.',time:'2/4',bpm:66,parts:[P('G5:e3 E5:e3 C5:e3 G5:e3 E5:e3 C5:e3 | A5:e3 F5:e3 C5:e3 G5:e3 D5:e3 B4:e3 | C5:h'),LH('C3:e G3:e C3:e G3:e | F2:e C3:e G2:e D3:e | C3:h')]},
 {n:'Polyrhythm',cap:'Three patterns at once, each keeping its own rhythm: a syncopated pattern on top, the steady beat, and a low 3 + 3 + 2.',tell:'Three drum patterns at once, each with its own rhythm.',bpm:108,group:[1,1,1,1],parts:[P('y:e r:e y:e y:e r:e y:e r:e y:e | y:e r:e y:e y:e r:e y:e r:e y:e','clave','drum','High',.8),P('x:q x:q x:q x:q | x:q x:q x:q x:q','woodblock','drum','Beat',.7),P('o:q. o:q. o:q | o:q. o:q. o:q','woodblock','drum','Low',1.4)],order:[0,1,0,1]}
];
const BEAT=n=>P(Array(n).fill('o:q o:q o:q o:q').join(' | '),'woodblock','drum','Beat',.5);
const HABANERA={n:'Habanera',cap:'2/4. The left hand plays long–short–short–short: dotted quaver, semiquaver, quaver, quaver.',time:'2/4',key:-1,bpm:63,parts:[P('F5:q E5:e D5:e | C#5:q. E5:e | G5:q F5:e E5:e | D5:h','violin'),LH('D3:e. A3:s D4:e A3:e | A2:e. E3:s A3:e E3:e | A2:e. E3:s A3:e E3:e | D3:e. A3:s D3:q')]};
const MARCADO={n:'Marcado',cap:'All four beats are struck firmly and evenly under the tune.',key:-1,bpm:116,parts:[P('D5:q. E5:e F5:q E5:q | D5:e C#5:e D5:e E5:e C#5:h | D5:w','violin'),LH(rep('D3+F3+A3:q,ac,st',4)+' | '+rep('A2+E3+G3+C#4:q,ac,st',4)+' | '+rep('D3+F3+A3:q,ac,st',4))]};
const CLAVE32={n:'3-2 clave',cap:'Three strokes in the first bar (1, the “and” of 2, and 4), then two in the second (2 and 3).',bpm:104,parts:[P('x:q. x:q. x:q | r:q x:q x:h','clave','drum','Claves',1.2),BEAT(2)],order:[0,1,0,1]};
const CLAVE23={n:'2-3 clave',cap:'The same pattern starting from the other bar: two strokes (2 and 3), then three.',bpm:104,parts:[P('r:q x:q x:h | x:q. x:q. x:q','clave','drum','Claves',1.2),BEAT(2)],order:[0,1,0,1]};
const TALA={v:[{n:'Tīntāl',cap:'Sixteen beats in four groups of four. Claps mark beats 1, 5 and 13; a wave marks beat 9 (khālī), where the sound gets lighter.',time:null,bpm:116,parts:[P('y:q,ac,@mf,o:sam,u:1 x:q,u:2 x:q,u:3 x:q,u:4 | y:q,o:clap,u:5 x:q,u:6 x:q,u:7 x:q,u:8 | x:q,@pp,o:khālī,u:9 x:q,u:10 x:q,u:11 x:q,u:12 | y:q,@mf,o:clap,u:13 x:q,u:14 x:q,u:15 x:q,u:16','woodblock','drum')],order:[0,1,2,3,0]}]};
const IQA={v:[{n:'Maqsūm',cap:'One cycle of eight quavers: dum tak (rest) tak dum (rest) tak (rest). Low dum below the line, high tak above it.',bpm:104,rep:[[0,0]],parts:[P('o:e,u:dum y:e,u:tak r:e y:e,u:tak o:e,u:dum r:e y:e,u:tak r:e','woodblock','drum')],order:[0,0,0]}]};
const TUNE='C5:q E5:e D5:e C5:q G4:q | A4:q C5:e B4:e A4:q B4:q | C5:h G4:h | C5:w';
const speed=(n,bpm,cap)=>({n,cap,bpm,fixed:true,parts:[P(TUNE.split(' | ').slice(0,2).join(' | ')+' | C5:w')]});
const SPEEDS=[speed('Largo',44,'Very slow and broad: 44 beats a minute here.'),speed('Andante',80,'A walking pace: 80 beats a minute here.'),speed('Allegro',138,'Fast and lively: 138 beats a minute here.'),speed('Presto',184,'Very fast: 184 beats a minute here.')];
const CHANGES=[
 {n:'Steady',cap:'The beat stays the same all the way through.',bpm:112,parts:[P(TUNE)]},
 {n:'Accelerando',cap:'Gradually getting faster. The beats come closer and closer together.',bpm:80,bpmTo:190,parts:[P(TUNE)]},
 {n:'Rallentando',cap:'Gradually getting slower, as at the end of many pieces.',bpm:132,bpmTo:52,parts:[P(TUNE)]}
];

// ------------------------------------------------------------------ harmony
const TONALITY=[
 {n:'Major',cap:'C major. The E♮ in the tonic chord makes it sound bright.',bpm:112,parts:[P('C5:q E5:q G5:h | F5:q D5:q B4:h | C5:q E5:q D5:q B4:q | C5:w'),LH('C3+E3+G3:w,u:I | G2+D3+F3:w,u:V7 | C3+E3+G3:h,u:I G2+D3+F3:h,u:V7 | C3+E3+G3:w,u:I')]},
 {n:'Tonic minor',cap:'C minor: the same tonic, but the 3rd is now E♭. B is raised to B♮ as the leading note.',key:-3,minor:true,bpm:112,parts:[P('C5:q Eb5:q G5:h | F5:q D5:q B4:h | C5:q Eb5:q D5:q B4:q | C5:w'),LH('C3+Eb3+G3:w,u:i | G2+D3+F3:w,u:V7 | C3+Eb3+G3:h,u:i G2+D3+F3:h,u:V7 | C3+Eb3+G3:w,u:i')]},
 {n:'Relative minor',cap:'A minor: the same key signature as C major, but home is a minor 3rd lower. G♯ is the leading note.',minor:true,bpm:112,parts:[P('A4:q C5:q E5:h | D5:q B4:q G#4:h | A4:q C5:q B4:q G#4:q | A4:w'),LH('A2+E3+C4:w,u:i | E3+G#3+D4:w,u:V7 | A2+E3+C4:h,u:i E3+G#3+D4:h,u:V7 | A2+E3+C4:w,u:i')]}
];
const MODUL=[
 {n:'Stays in the tonic',cap:'C major all the way: G7 to C at the end, and no accidentals.',tell:'It ends on the chord it started on.',bpm:112,parts:[P('E5:q D5:q C5:q E5:q | F5:q D5:q A4:h | D5:q B4:q F5:q D5:q | C5:w'),LH('C3+E3+G3:w,u:C | D3+F3+A3:w,u:Dm | G2+D3+B3+F3:w,u:G7 | C3+E3+G3:w,u:C')]},
 {n:'To the dominant',cap:'F♯ appears, and D7 to G is a perfect cadence in G major, a 5th above C.',tell:'A perfect cadence in the key a 5th higher. It feels lifted.',bpm:112,parts:[P('E5:q D5:q C5:q E5:q | A4:q C5:q E5:h | D5:q F#5:q A5:q F#5:q | G5:w'),LH('C3+E3+G3:w,u:C | A2+E3+C4:w,u:Am | D3+F#3+C4:w,u:D7 | G2+D3+B3:w,u:G')]},
 {n:'To the subdominant',cap:'B♭ appears, and C7 to F is a perfect cadence in F major, a 4th above C.',tell:'A perfect cadence in the key a 4th higher: the old tonic has become the dominant.',bpm:112,parts:[P('E5:q D5:q C5:q E5:q | F5:q A5:q D5:h | G5:q Bb5:q G5:q E5:q | F5:w'),LH('C3+E3+G3:w,u:C | D3+F3+A3:w,u:Dm | C3+E3+Bb3:w,u:C7 | F2+C3+A3:w,u:F')]},
 {n:'To the relative minor',cap:'G♯ appears, and E7 to Am is a perfect cadence in A minor.',tell:'It starts major and ends on a minor chord a minor 3rd lower.',bpm:112,parts:[P('E5:q D5:q C5:q E5:q | F5:q D5:q A4:h | G#4:q B4:q D5:q B4:q | A4:w'),LH('C3+E3+G3:w,u:C | D3+F3+A3:w,u:Dm | E3+G#3+D4:w,u:E7 | A2+E3+C4:w,u:Am')]}
];
const PRIMARY=[
 {n:'Primary chords',cap:'I, IV, V and back to I in C major. All three are major chords.',bpm:80,parts:[P('E4+G4+C5:h F4+A4+C5:h | D4+G4+B4:h E4+G4+C5:h'),LH('C3:h,u:I F3:h,u:IV | G3:h,u:V C3:h,u:I')]},
 {n:'Secondary chords',cap:'After chord I come vi, ii and iii. Each of the three is minor, so the music darkens.',bpm:80,parts:[P('E4+G4+C5:h E4+A4+C5:h | D4+F4+A4:h E4+G4+B4:h'),LH('C3:h,u:I A2:h,u:vi | D3:h,u:ii E3:h,u:iii')]}
];
const triad=(n,a,b,cap)=>({n,cap,bpm:104,parts:[P('C4:q '+a+':q '+b+':q r:q | C4+'+a+'+'+b+':w')]});
const TRIADS=[triad('Major triad','E4','G4','Four semitones, then three. Bright and settled.'),triad('Minor triad','Eb4','G4','Three semitones, then four. Darker, but still settled.'),triad('Diminished triad','Eb4','Gb4','Three semitones, then three. Tense, because the outer notes are a diminished 5th apart.')];
const SEVENTHS=[
 {n:'V then I',cap:'G major to C major, with no 7th. Clear and plain.',tell:'A plain major chord, then the tonic.',bpm:66,parts:[P('G4+B4+D5:w | G4+C5+E5:w'),LH('G2+G3:w,u:V | C3+G3:w,u:I')]},
 {n:'Dominant seventh',cap:'Add F, a 7th above G. It falls a step to E while B rises to C, so the pull home is stronger.',tell:'A major chord with a 7th added, pulling to a major tonic.',bpm:66,parts:[P('B4+D5+F5:w | C5+E5:w'),LH('G2+G3:w,u:V7 | C3+G3:w,u:I')]},
 {n:'Diminished seventh',cap:'B–D–F–A♭: nothing but minor 3rds. It is tense and could lead several ways; here it leads to C minor.',tell:'Nothing but minor 3rds: tense, then a minor chord.',key:-3,minor:true,bpm:66,parts:[P('D5+F5+Ab5:w | C5+Eb5+G5:w'),LH('B2:w | C3+G3:w,u:i')]}
];
const CADENCES=[
 {n:'Perfect',cap:'V to I. The bass drops from G to C and the phrase sounds finished.',tell:'V to I: finished, like a full stop.',bpm:72,parts:[P('E4+G4+C5:h F4+A4+C5:h | D4+G4+B4:h,b:Cadence E4+G4+C5:h,/b'),LH('C3:h,u:I F3:h,u:IV | G3:h,u:V C3:h,u:I')]},
 {n:'Imperfect',cap:'It stops on V. The leading note, B, is left hanging at the top.',tell:'It stops on V, so it sounds unfinished.',bpm:72,parts:[P('E4+G4+C5:h E4+A4+C5:h | D4+F4+A4:h,b:Cadence D4+G4+B4:h,/b'),LH('C3:h,u:I A2:h,u:vi | D3:h,u:ii G2:h,u:V')]},
 {n:'Interrupted',cap:'V goes up a step to vi, a minor chord, when you expect I.',tell:'V to vi: a minor chord arrives where you expected home.',bpm:72,parts:[P('E4+G4+C5:h F4+A4+C5:h | D4+G4+B4:h,b:Cadence C4+E4+C5:h,/b'),LH('C3:h,u:I F3:h,u:IV | G3:h,u:V A3:h,u:vi')]}
];
const CONS=[
 {n:'Consonant',cap:'3rds, then a major triad. The notes blend and nothing needs to move.',bpm:72,parts:[P('C4+E4:h D4+F4:h | E4+G4:h C4+E4+G4:h')]},
 {n:'Dissonant',cap:'A 2nd, a semitone, a tritone, then a cluster. Each one clashes.',bpm:72,parts:[P('C4+D4:h E4+F4:h | B3+F4:h C4+D4+E4+F#4:h')]}
];
const DIAT=[
 {n:'Diatonic',cap:'Every note belongs to C major: there are no accidentals.',bpm:76,parts:[P('E4+G4+C5:h E4+A4+C5:h | D4+F4+A4:h D4+G4+B4:h | E4+G4+C5:w'),LH('C3:h,u:I A2:h,u:vi | D3:h,u:ii G2:h,u:V | C3:w,u:I')]},
 {n:'Chromatic',cap:'G♯ and A♭ come from outside C major. Listen to the middle of the chords slide up and down by semitones.',tell:'Notes from outside the key slide by semitones inside the chords.',bpm:76,parts:[P('E4+G4+C5:h E4+G#4+C5:h | F4+A4+C5:h F4+Ab4+C5:h | E4+G4+C5:w'),LH('C3:h C3:h | F3:h F3:h | C3:w')]}
];
const HELD=[
 {n:'Suspension',cap:'C is prepared over F major, held while the chord changes to G so that it clashes, then falls a step to B.',tell:'A note was held over a change of chord, clashed, then fell a step.',bpm:56,parts:[P('C5:h,o:prepared,~ C5:q,o:held B4:q,o:resolved | C5:w','violin'),LH('F3+A3:h G3+D4:h | C3+G3+E4:w')]},
 {n:'Tonic pedal',cap:'The cello holds C, the tonic, under every chord. The music feels anchored.',tell:'The tonic was held in the bass throughout, so it felt settled.',bpm:72,parts:[P('E4+G4+C5:h F4+A4+C5:h | F4+G4+B4:h E4+G4+C5:h'),P('C3:w,~ | C3:w','cello','bass')]},
 {n:'Dominant pedal',cap:'The cello holds G, the dominant. The music waits, and only settles when the bass moves to C.',tell:'The dominant was held in the bass, then moved to the tonic at the end.',bpm:72,parts:[P('E4+G4+C5:h D4+F4+B4:h | C4+F4+A4:h D4+F4+B4:h | E4+G4+C5:w'),P('G2:w,~ | G2:w | C3:w','cello','bass')]}
];

// ------------------------------------------------------------------ texture and devices
const OT='G4:q A4:e B4:e D5:q B4:q | C5:q A4:e F#4:e G4:h';
const ONE=[
 {n:'Solo',cap:'One player, one line, nothing else: monophonic.',key:1,bpm:92,parts:[P(OT,'flute')]},
 {n:'Unison',cap:'Two instruments play exactly the same notes. It is still one melodic line.',key:1,bpm:92,parts:[P(OT,'flute','treble','Flute',.8),P(OT,'violin','treble','Violin',.8)]},
 {n:'Doubled in octaves',cap:'The cello plays the same tune an octave below the violin. Still one melodic line.',key:1,bpm:92,parts:[P(OT,'violin','treble','Violin',.8),P(OT.replace(/(\d)(?=:)/g,d=>d-1),'cello','bass','Cello')]}
];
const CHORDS=[
 {n:'Chordal',cap:'All the parts change note together, like a hymn: homophonic.',tell:'Every part moved in the same rhythm, in chords.',bpm:84,parts:[P('E4+C5:q F4+D5:q G4+E5:h | F4+D5:q D4+B4:q E4+C5:h'),LH('C3+G3:q B2+G3:q C3+G3:h | G2+G3:q G2+G3:q C3+G3:h')]},
 {n:'Melody and accompaniment',cap:'One clear tune on top, with an Alberti bass underneath. Also homophonic.',tell:'A clear tune on top with broken chords supporting it.',bpm:92,parts:[P('C5:h. D5:e E5:e | F5:q D5:q B4:h | C5:w'),LH('C3:e G3:e E3:e G3:e C3:e G3:e E3:e G3:e | B2:e G3:e D3:e G3:e B2:e G3:e D3:e G3:e | C3:e G3:e E3:e G3:e C3:h')]},
 {n:'Parallel 3rds',cap:'Two lines move in the same direction, always a 3rd apart.',tell:'Two lines moving the same way, a 3rd apart.',bpm:92,parts:[P('C5+E5:q D5+F5:q E5+G5:h | D5+F5:q C5+E5:q B4+D5:h | C5+E5:w')]},
 {n:'Cluster chords',cap:'Notes right next to each other, all at once.',tell:'Several neighbouring notes at once, very dissonant.',bpm:76,parts:[P('C4+D4+E4+F4:h r:h | C4+D4+E4+F#4+G4:h r:h | D4+E4+F#4+G4+A4:w')]},
 {n:'Drone',cap:'The cello holds the tonic and the 5th while the tune moves above.',tell:'The tonic and 5th were held under the whole tune.',key:1,bpm:88,parts:[P('G4:q A4:e B4:e D5:q B4:q | A4:e G4:e E4:q G4:h','flute'),P('G2+D3:w | G2+D3:w','cello','bass','',.8)]}
];
const PLAIN='G4:q A4:q B4:h | D5:q B4:q A4:h | G4:w',FLOWER='G5:e E5:e A5:e B5:e B5:e A5:s B5:s D6:e B5:e | D6:e E6:e B5:e D6:e A5:e G5:s A5:s B5:e A5:e | G5:w';
const HETERO={n:'Heterophonic',cap:'Both play the same tune at the same time. The violin keeps it plain while the flute decorates it, an octave higher.',tell:'The same tune in two versions at once, one of them decorated.',key:1,bpm:76,parts:[P(FLOWER,'flute','treble','Flute: decorated'),P(PLAIN,'violin','treble','Violin: plain',.9)]};
const LINES=[
 {n:'Polyphonic',cap:'Two independent tunes. When one holds a long note, the other keeps moving.',tell:'Two different tunes at once, each with its own rhythm.',bpm:84,parts:[P('E5:q. D5:e C5:q D5:q | E5:q F5:q D5:h | C5:w','violin'),P('C3:e D3:e E3:e F3:e A3:e G3:e F3:e G3:e | C4:e B3:e A3:e G3:e B3:e G3:e F3:e D3:e | C3:w','cello','bass')]},
 {n:'Canon',cap:'Strict imitation: the clarinet copies the flute note for note, one bar later and an octave lower, until they finish together.',tell:'The second part copied the first note for note, one bar behind.',bpm:108,parts:[P('C5:q E5:q D5:q B4:q | E5:q G5:q F5:q D5:q | C5:q C5:q G4:h | E5:q C5:q B4:h | C5:w','flute','treble','Flute'),P('R | C4:q E4:q D4:q B3:q | E4:q G4:q F4:q D4:q | C4:q C4:q G3:h | C4:w','clarinet','treble','Clarinet')]},
 HETERO,
 {n:'Antiphonal',cap:'Two groups take turns, one answering the other, and join only for the last chord.',tell:'Two groups took turns to answer each other.',key:1,bpm:104,parts:[P('B4+D5:q B4+D5:q C5+E5:h | R | A4+C5:q A4+C5:q B4+D5:h | R | B4+D5:w','violin','treble','Group 1'),P('R | B3+D4:q B3+D4:q C4+E4:h | R | A3+C4:q A3+C4:q B3+D4:h | G3+D4:w','clarinet','treble','Group 2')]}
];
const DEVICES=[
 {n:'Repetition',cap:'The idea comes back exactly, at the same pitch.',time:'2/4',bpm:92,parts:[P('C5:e,b:Idea E5:e D5:e G4:e,/b | C5:e,b:Repeated E5:e D5:e G4:e,/b | C5:e,b:Repeated E5:e D5:e G4:e,/b | C5:h')]},
 {n:'Ascending sequence',cap:'The same part repeats the idea straight away, a step higher each time.',time:'2/4',bpm:92,parts:[P('C5:e,b:Idea E5:e D5:e G4:e,/b | D5:e,b:Step_up F5:e E5:e A4:e,/b | E5:e,b:Step_up G5:e F5:e B4:e,/b | C5:h')]},
 {n:'Descending sequence',cap:'The same part repeats the idea straight away, a step lower each time.',time:'2/4',bpm:92,parts:[P('E5:e,b:Idea G5:e F5:e B4:e,/b | D5:e,b:Step_down F5:e E5:e A4:e,/b | C5:e,b:Step_down E5:e D5:e G4:e,/b | C5:h')]},
 {n:'Imitation',cap:'Another part copies the idea: the clarinet repeats what the flute has just played.',time:'2/4',bpm:84,parts:[P('C5:e,b:Idea E5:e D5:e G4:e,/b | C5:q B4:q | C5:h','flute','treble','Flute'),P('R | C4:e,b:Copied E4:e D4:e G3:e,/b | C4:h','clarinet','treble','Clarinet')]},
 {n:'Ostinato',cap:'The left-hand pattern never changes while the tune above does.',time:'2/4',bpm:92,parts:[P('R | E5:q. D5:e | C5:q B4:q | A4:h'),LH('A2:e,b:Ostinato E3:e A3:e E3:e,/b | A2:e E3:e A3:e E3:e | A2:e E3:e A3:e E3:e | A2:e E3:e A3:e E3:e')]},
 {n:'Alberti bass',cap:'Broken chords played low–high–middle–high under a tune.',time:'2/4',bpm:88,parts:[P('E5:q. D5:e | C5:q D5:q | C5:h'),LH('C3:e,u:low G3:e,u:high E3:e,u:mid G3:e,u:high | C3:e G3:e B2:e G3:e | C3:h')]}
];

// ------------------------------------------------------------------ expression
const DYNAMICS=[
 {n:'Crescendo',cap:'The hairpin opens: p to f, growing on every note.',key:1,bpm:100,parts:[P('G4:e,@p,< A4:e B4:e C5:e D5:e C5:e B4:e A4:e | B4:e C5:e D5:e E5:e F#5:q G5:q,@f','violin')]},
 {n:'Diminuendo',cap:'The hairpin closes: f to p, fading on every note.',key:1,bpm:100,parts:[P('G5:e,@f,> F#5:e E5:e D5:e C5:e B4:e A4:e B4:e | C5:e B4:e A4:e F#4:e A4:q G4:q,@p','violin')]},
 {n:'Terraced',cap:'f, then the same bar suddenly p like an echo, then f again. Nothing grows or fades in between.',tell:'A sudden drop to quiet and a sudden return, with nothing gradual.',key:1,bpm:100,parts:[P('D5:e,@f D5:e E5:e D5:e C5:e B4:e A4:q | D5:e,@p D5:e E5:e D5:e C5:e B4:e A4:q | B4:e,@f C5:e A4:q G4:h','violin')]},
 {n:'Six levels',cap:'The same chord at each level, from very quiet to very loud.',time:'3/4',key:1,bpm:76,parts:[P(['pp','p','mp'].map(d=>'G4+B4+D5:q,@'+d).join(' ')+' | '+['mf','f','ff'].map(d=>'G4+B4+D5:q,@'+d).join(' '))]}
];
const ARTIC=[
 {n:'Legato',cap:'Slurs: smooth and connected, with no gap between the notes.',key:1,bpm:92,parts:[P('G4:e,( A4:e B4:e C5:e,) D5:q,( B4:q,) | C5:e,( B4:e A4:e F#4:e,) G4:h','violin')]},
 {n:'Staccato',cap:'A dot under or over each note: short, with a gap after it.',key:1,bpm:92,parts:[P('G4:e,st A4:e,st B4:e,st C5:e,st D5:q,st B4:q,st | C5:e,st B4:e,st A4:e,st F#4:e,st G4:q,st r:q','violin')]},
 {n:'Accents',cap:'The marked notes stand out from the notes around them.',key:1,bpm:92,parts:[P('G4:e,@mp A4:e B4:e,ac C5:e D5:q,ac B4:q | C5:e B4:e,ac A4:e F#4:e G4:h,ac','violin')]},
 {n:'Sforzando',cap:'sfz: one sudden, strong note in quiet music.',key:1,bpm:92,parts:[P('G4:e,@p A4:e B4:e C5:e D5:q,@sfz B4:q | C5:e B4:e A4:e F#4:e G4:h','violin')]},
 {n:'Tie or slur?',cap:'The tie joins two Ds into one long note. The slur covers different notes, played smoothly.',key:1,bpm:92,parts:[P('D5:h,~,o:tie D5:q B4:q | A4:q,( B4:q,o:slur C5:q D5:q,) | G4:w','violin')]}
];
const ORNAMENTS=[
 {n:'Trill',cap:'D and the note above, E, alternate quickly before the final C.',bpm:72,parts:[P('E5:q F5:q D5:h,tr | C5:w','flute')]},
 {n:'Mordent',cap:'A single quick flick to the note above and back.',bpm:72,parts:[P('E5:q,mor D5:q E5:q,mor D5:q | C5:w','flute')]},
 {n:'Turn',cap:'The note above, the note, the note below, the note: A G F G on the first note here.',bpm:72,parts:[P('G5:h,turn F5:q D5:q | C5:w','flute')]},
 {n:'Appoggiatura',cap:'The small note leans on the beat and takes half the time of the main note, then steps down onto it.',bpm:72,parts:[P('F5:q E5:q D5:h,ap=E5 | C5:w','flute')]},
 {n:'Acciaccatura',cap:'The small note with a line through it is crushed in as fast as possible.',bpm:72,parts:[P('E5:q,gr=F5 D5:q,gr=E5 E5:q,gr=F5 D5:q,gr=E5 | C5:w','flute')]}
];

// ------------------------------------------------------------------ instruments, techniques, words
const FORCES=[
 {n:'Concertino',cap:'Only the soloists: two violins and a cello. A light, clear sound.',tell:'Just three solo players.',key:2,bpm:92,parts:[P('D5:e F#5:e A5:e F#5:e G5:e E5:e C#5:e E5:e | D5:w','violin','treble','Solo violin 1',.8),P('A4:e D5:e F#5:e D5:e E5:e C#5:e A4:e C#5:e | A4:w','violin','treble','Solo violin 2',.7),P('D3:q D3:q A2:q A2:q | D3:w','cello','bass','Solo cello',.8)]},
 {n:'Ripieno',cap:'The full string group with harpsichord joins in: louder and thicker.',tell:'The full group, with chords filled in by the harpsichord.',key:2,bpm:92,parts:[P('D5+F#5:q,@f D5+F#5:e D5+A5:e C#5+E5:q C#5+E5:q | D5+F#5:w','violin','treble','Violins'),P('A4:q,@f A4:q A4:q A4:q | A4:w','viola','alto','Violas'),P('D3:e,@f F#3:e A3:e F#3:e A2:e C#3:e E3:e C#3:e | D3:w','cello','bass','Cellos'),P('D4+F#4+A4:q,@f D4+F#4+A4:q C#4+E4+A4:q C#4+E4+A4:q | D4+F#4+A4:w','harpsichord','treble','Harpsichord')]},
 {n:'Continuo',cap:'The cello plays the bass line and the harpsichord fills in a chord above each note.',tell:'A bass line with harpsichord chords and no tune on top.',key:2,bpm:76,parts:[P('F#4+A4+D5:q E4+A4+C#5:q D4+F#4+B4:q C#4+E4+A4:q | D4+G4+B4:q C#4+E4+A4:q D4+F#4+A4:h','harpsichord','treble','Harpsichord'),P('D3:q C#3:q B2:q A2:q | G2:q A2:q D3:h','cello','bass','Cello')]}
];
const IT='C5:q E5:q G5:q E5:q | F5:q D5:q C5:h';
const INSTR=[['Violin','violin','Bowed strings: bright and singing.'],['Cello','cello','Bowed strings, two octaves lower here: warm and rich.'],['Flute','flute','Air blown across a hole: pure and a little breathy.'],['Clarinet','clarinet','A single reed: smooth and round.'],['Trumpet','trumpet','Brass: bright, with a clear edge to each note.']].map(([n,i,cap])=>({n,cap,bpm:96,parts:[i==='cello'?P(IT.replace(/(\d)(?=:)/g,d=>d-2),i,'bass'):P(IT,i)]}));
const KT='C4+E4+G4:e,@p,< C5:e G4:e C5:e D4+F4+A4:e D5:e A4:e D5:e | E4+G4+C5:e E5:e C5:e E5:e G4+C5+E5:h,@f';
const KEYS=[
 {n:'Piano',cap:'Hammers strike the strings, so the player can grow from soft to loud by touch.',bpm:96,parts:[P(KT)]},
 {n:'Harpsichord',cap:'Quills pluck the strings. Every note is about as loud as the last, however hard the key is pressed.',bpm:96,parts:[P(KT.replace(',@p,<','').replace(',@f',''),'harpsichord')]}
];
const voice=(n,c,lo,hi,cap)=>({n,cap,time:null,fixed:true,bpm:60,parts:[P(lo+':h,o:lowest '+hi+':h,o:highest','piano',c)]});
const VOICES=[
 voice('Soprano','treble','C4','A5','A rough range, C4 to A5, played on the piano.'),
 voice('Alto','treble','F3','D5','A rough range, F3 to D5, played on the piano.'),
 voice('Tenor','bass','C3','A4','A rough range, C3 to A4, played on the piano.'),
 voice('Bass','bass','E2','E4','A rough range, E2 to E4, played on the piano.'),
 {n:'All four: SATB',cap:'One note for each voice in every chord, from soprano at the top to bass at the bottom.',bpm:66,parts:[P('C5:h B4:h | C5:w','piano','treble','Soprano'),P('G4:h G4:h | G4:w','piano','treble','Alto'),P('E4:h D4:h | E4:w','piano','bass','Tenor'),P('C3:h G2:h | C3:w','piano','bass','Bass')]}
];
const TECH=[
 {n:'Tremolo',cap:'Three strokes through the stem: the bow repeats the note as fast as it can.',tell:'One note repeated very fast, so it shimmers.',bpm:72,parts:[P('E5:h,trem F5:h,trem | E5:w,trem','violin')]},
 {n:'Double stopping',cap:'One violinist bows two strings at once.',tell:'Two notes at once on one violin.',key:1,bpm:76,parts:[P('D4+B4:q D4+C5:q D4+B4:q D4+A4:q | G3+G4:w','violin')]},
 {n:'Glissando',cap:'A slide through all the white notes between the two written ones, on the piano.',tell:'A slide through every note in between.',bpm:66,parts:[P('C4:h,gliss C6:h | C6:h,gliss C4:h')]},
 {n:'Roll',cap:'On a drum: strokes so fast that they join into one long sound.',bpm:66,parts:[P('x:w,trem | x:w,trem','woodblock','drum')]}
];
const WORDS=[
 {n:'Syllabic',cap:'One note for each syllable, so the words are easy to follow. Played on the flute.',key:1,bpm:92,parts:[P('D5:q,u:Morn- B4:q,u:ing C5:q,u:light D5:q,u:is | E5:q,u:on D5:q,u:the B4:h,u:hill','flute')]},
 {n:'Melismatic',cap:'Eight notes on the first syllable of “Morning”, and three on “light”.',key:1,bpm:92,parts:[P('D5:e,u:Morn-,( E5:e D5:e C5:e B4:e C5:e D5:e E5:e,) | D5:q,u:ing B4:e,u:light,( A4:e G4:h,)','flute')]},
 {n:'Word-painting',cap:'The tune climbs to its highest note on “high”, then drops through “fall down low”.',key:1,bpm:92,parts:[P('G4:q,u:Climb B4:q,u:up G5:h,u:high | F#5:q,u:then D5:q,u:fall B4:q,u:down G4:q,u:low','flute')]}
];

// ------------------------------------------------------------------ form
const FA=['C5:q,b:A E5:e D5:e C5:q G4:q | A4:q B4:q C5:h,/b','C3+E3+G3:w | F3:q G3:q C3+G3:h'];
const FB=['E5:q,b:B D5:e C5:e B4:q G#4:q | A4:q B4:q A4:h,/b','A2+E3:h E3+G#3:h | D3+F3:q E3+G#3:q A2+E3:h'];
const FC=['F5:q,b:C A5:e G5:e F5:q C5:q | D5:q E5:q F5:h,/b','F2+C3:w | Bb2:q C3:q F2+C3:h'];
const form=(...s)=>[P(s.map(z=>z[0]).join(' | ')),LH(s.map(z=>z[1]).join(' | '))];
const FORMS=[
 {n:'Binary: AABB',cap:'A moves from C to a cadence in G (F♯), and is repeated. B starts from there and brings the music home, and is repeated.',tell:'Two sections, each played twice.',bpm:138,rep:[[0,1],[2,3]],order:[0,1,0,1,2,3,2,3],parts:[P('C5:q,b:A E5:e D5:e C5:q E5:q | D5:q F#5:q G5:h,/b | G5:q,b:B F5:e E5:e D5:q B4:q | E5:q D5:q C5:h,/b'),LH('C3+E3+G3:w | D3+C4:h G2+D3+B3:h | G2+D3+F3:w | C3+G3:q G2+F3:q C3+G3:h')]},
 {n:'Ternary: ABA',cap:'A in C major, a contrasting B in A minor, then A again.',tell:'The opening came back once, after one contrasting section.',bpm:138,parts:form(FA,FB,FA)},
 {n:'Rondo: ABACA',cap:'A keeps coming back in C major. Between its returns come two different episodes: B in A minor and C in F major.',tell:'The opening came back twice, with a different episode each time.',bpm:138,parts:form(FA,FB,FA,FC,FA)}
];
const RITORNELLO=[
 {n:'Ritornello and episode',cap:'All the violins play the ritornello in G. The soloist’s episode moves to a new key, and the ritornello returns there, in D.',hide:true,key:1,bpm:104,parts:[
  P('G4:e,@f,b:Ritornello B4:e D5:e D5:e E5:e D5:e C5:e B4:e | A4:e B4:e C5:e A4:e B4:q G4:q,/b | R | R | D5:e,b:Ritornello_in_D F#5:e A5:e A5:e B5:e A5:e G5:e F#5:e | E5:e F#5:e G5:e E5:e F#5:q D5:q,/b','violin','treble','Violins'),
  P('R | R | D5:s,b:Episode B4:s G4:s B4:s D5:s G5:s D5:s B4:s E5:s B4:s G4:s B4:s E5:s G5:s E5:s B4:s | C#5:s A4:s E4:s A4:s C#5:s E5:s G5:s E5:s F#5:e D5:e D5:q,/b | R | R','violin','treble','Solo violin',.9),
  P('G2+B3+D4:q G3+B3:q C3+G3:q G2+D3:q | D3+F#3+C4:q D3+A3:q G2+D3+B3:h | G2+D3+B3:h E3+G3+B3:h | A2+E3+C#4:h D3+F#3+A3:h | D3+A3:q D3+F#3:q G2+D3+B3:q D3+A3:q | A2+E3+C#4:h D3+F#3+A3:h','harpsichord','bass','Continuo',.9)]},
 {n:'Cadenza',cap:'The orchestra stops on a paused chord, the soloist shows off alone, then a trill signals the way back to the tonic.',bpm:80,parts:[
  P('G5:w | G4:s,b:Cadenza C5:s E5:s G5:s C6:e G5:e E5:e F5:e D5:s E5:s F5:s D5:s | D5:w,tr,/b | C5:w','violin','treble','Solo violin'),
  P('G2+E3+C4:w,fer,u:Ic | R | G2+F3+B3:w,u:V7 | C3+G3+E4:w,u:I','piano','bass','Orchestra (on piano)')]}
];
const S1=['C5:q,@f,b:First_subject E5:q G5:q. E5:e | F5:e E5:e D5:e E5:e C5:h,/b','C3+E3+G3:w,@f | G2+F3:h C3+G3:h'];
const SONATA=[
 {n:'Exposition',cap:'The second subject arrives in G major, the dominant. The F♯ in the transition is the clue that the key is changing.',tell:'The quiet second theme came in the dominant, a 5th above home.',bpm:120,parts:[P(S1[0]+' | A4:e,b:Transition B4:e C5:e A4:e D5:e E5:e F#5:e D5:e,/b | G5:h,@p,b:Second_subject F#5:q E5:q | D5:q C5:q B4:h,/b'),LH(S1[1]+' | A2+E3:h D3+C4:h | G2+D3+B3:h,@p D3+F#3+A3:h | D3+F#3+C4:h G2+D3+B3:h')]},
 {n:'Recapitulation',cap:'The transition keeps F♮ and does not modulate, so the second subject arrives in C major, the tonic.',tell:'The quiet second theme stayed in the home key.',bpm:120,parts:[P(S1[0]+' | A4:e,b:Transition B4:e C5:e A4:e D5:e E5:e F5:e D5:e,/b | C5:h,@p,b:Second_subject B4:q A4:q | G4:q F4:q E4:h,/b'),LH(S1[1]+' | A2+E3:h G2+F3:h | C3+E3+G3:h,@p G2+D3+B3:h | G2+D3+B3:h C3+E3+G3:h')]}
];
const VARS=[
 {n:'Theme',cap:'The tune in its simplest form: C major, 4/4.',bpm:96,parts:[P('G4:q C5:q E5:q C5:q | D5:q B4:q C5:h'),LH('C3+E3+G3:w | G2+D3+F3:h C3+E3+G3:h')]},
 {n:'Decorated',cap:'The notes of the theme are still there, with quavers filling the gaps between them.',tell:'The same tune with extra quavers filled in.',bpm:96,parts:[P('G4:e B4:e C5:e D5:e E5:e D5:e C5:e E5:e | D5:e E5:e D5:e B4:e C5:h'),LH('C3+E3+G3:w | G2+D3+F3:h C3+E3+G3:h')]},
 {n:'In the minor',cap:'The same rhythm and shape, but E is now E♭: the tonality has changed to C minor.',tell:'The same shape and rhythm in the minor.',key:-3,bpm:96,parts:[P('G4:q C5:q Eb5:q C5:q | D5:q B4:q C5:h'),LH('C3+Eb3+G3:w | G2+D3+F3:h C3+Eb3+G3:h')]},
 {n:'New metre',cap:'The tune now swings along in 6/8, with a new bass, note then chord.',tell:'The tune moved into a lilting 6/8.',time:'6/8',bpm:120,parts:[P('G4:q A4:e C5:q D5:e | E5:q D5:e C5:q. | D5:q C5:e B4:q D5:e | C5:h.'),LH('C3:q E3+G3:e C3:q E3+G3:e | C3:q E3+G3:e C3:q E3+G3:e | G2:q D3+F3:e G2:q D3+F3:e | C3:h.')]}
];
const MINUET=[
 {n:'Minuet',cap:'A stately dance in 3/4, loud and full. It is played before the trio and again after it.',time:'3/4',bpm:116,parts:[P('G5:q,@f E5:q C5:q | F5:q D5:q B4:q | C5:q E5:q D5:q | C5:h.'),LH('C3:q,@f E3+G3:q E3+G3:q | G2:q D3+F3:q D3+F3:q | C3:q E3+G3:q G2+F3:q | C3+G3:h.')]},
 {n:'Trio',cap:'The contrast: softer, smoother, for just two wind instruments, and in a new key, F major.',time:'3/4',key:-1,bpm:116,parts:[P('A5:h,@p G5:q | F5:h. | Bb5:q A5:q G5:q | F5:h.','flute','treble','Flute'),P('F4:e,@p C5:e A4:e C5:e E4:e C5:e | F4:e C5:e A4:e C5:e A4:e C5:e | D4:e Bb4:e F4:e C5:e E4:e C5:e | F4:h.','clarinet','treble','Clarinet')]}
];
const V1='G4:e,b:Verse_1 A4:e B4:q D5:q B4:q | C5:q A4:q G4:h,/b',VB='G2+D3+B3:w | D3+F#3+C4:h G2+D3+B3:h';
const CALL={n:'Call and response',cap:'The leader sings a line alone and the group answers in chords.',tell:'One leader, answered each time by a group.',bpm:108,parts:[P('E5:q,b:Call G5:q E5:e D5:e C5:q,/b | R | D5:q,b:Call F5:q D5:e C5:e B4:q,/b | R','trumpet','treble','Leader'),P('R | G4+C5+E5:q,b:Response G4+B4+D5:q E4+G4+C5:h,/b | R | F4+B4+D5:q,b:Response D4+G4+B4:q E4+G4+C5:h,/b','piano','treble','Group')]};
const SONGS=[
 {n:'Strophic',cap:'The second verse has new words but exactly the same music.',tell:'The second verse had the same music as the first.',key:1,bpm:104,parts:[P(V1+' | '+V1.replace('Verse_1','Verse_2'),'violin'),LH(VB+' | '+VB)]},
 {n:'Through-composed',cap:'The second verse gets completely new music to follow the words.',tell:'The second verse had new music.',key:1,bpm:104,parts:[P(V1+' | E5:q.,b:Verse_2 D5:e C5:e B4:e A4:q | F#4:q A4:q G4:h,/b','violin'),LH(VB+' | C3+E3+G3:w | D3+F#3+C4:h G2+D3+B3:h')]},
 CALL
];
const HINDU=[
 {n:'Ālāp',cap:'Free and slow over the drone. There is no pulse and no tabla.',tell:'No pulse and no drum: slow, free exploring.',time:null,bpm:46,parts:[P('G4:h. F4:e G4:e | A4:q. G4:e E4:h','sitar','treble','Sitar'),P('C3:w | C3:w','sitar','bass','Drone',.5)]},
 {n:'Jōr',cap:'A steady pulse has begun, but there is still no tabla.',tell:'A steady pulse, but no drum yet.',bpm:100,parts:[P('G4:e A4:e G4:e F4:e E4:e F4:e G4:q | A4:e Bb4:e A4:e G4:e F4:e G4:e E4:q','sitar','treble','Sitar'),P('C3:q C3:q C3:q C3:q | C3:q C3:q C3:q C3:q','sitar','bass','Drone',.5)],order:[0,1,0]},
 {n:'Gat',cap:'A fixed tune, with the tabla marking the tāla. (A woodblock stands in for the tabla here.)',tell:'The drum joined in, marking the tāla under a fixed tune.',bpm:120,parts:[P('E4:q F4:e G4:e A4:q G4:q | F4:e E4:e D4:q E4:e F4:e G4:q','sitar','treble','Sitar'),P('y:q,ac x:q x:q x:q | y:q x:q x:q x:q','woodblock','drum','Tabla',.7),P('C3:w | C3:w','sitar','bass','Drone',.5)],order:[0,1,0,1]},
 {n:'Jhālā',cap:'The fast climax: after each tune note the plectrum strikes the high drone string three times.',tell:'Very fast, with rapid strokes on the high drone string between the tune notes.',bpm:132,parts:[P(['G4 A4 G4 E4','F4 G4 E4 C4'].map(b=>b.split(' ').map(n=>n+':s C5:s C5:s C5:s').join(' ')).join(' | '),'sitar','treble','Sitar'),P('y:q,ac x:q x:q x:q | y:q x:q x:q x:q','woodblock','drum','Tabla',.7)],order:[0,1,0,1]}
];
const GT='E4:e G4:e A4:e B4:e D5:q r:q | r:h B4:e A4:e G4:q',gtr=(n,o)=>({n,key:1,bpm:104,parts:[P(GT,'guitar')],...o});
const TECHNO=[
 gtr('Dry',{cap:'No effect: just the guitar.'}),
 gtr('Delay',{echo:.75,cap:'Each note comes back as separate echoes, quieter every time.',tell:'You could hear separate echoes after each note.'}),
 gtr('Chorus',{chorus:true,cap:'Two extra copies, slightly late and slightly out of tune, make the sound thicker.',tell:'Slightly detuned copies thickened the sound.'}),
 {n:'Loop',cap:'The one written bar goes round and round without a break.',tell:'The same bar went round and round.',key:1,bpm:116,rep:[[0,0]],order:[0,0,0,0],parts:[P('E4:e G4:e A4:e B4:e D5:e B4:e A4:e G4:e','guitar')]}
];

// ------------------------------------------------------------------ notation
const names=(s)=>s.split(' ').map(n=>n+':q,u:'+n[0]).join(' ');
const CLEFS=[
 {n:'Middle C',cap:'The same note, C4, written in each clef.',time:null,fixed:true,bpm:60,parts:[P('C4:w','piano','treble','Treble clef'),P('C4:w','piano','alto','Alto clef'),P('C4:w','piano','bass','Bass clef')]},
 {n:'Treble lines',cap:'E G B D F, from the bottom line up.',time:null,fixed:true,bpm:96,parts:[P(names('E4 G4 B4 D5')+' | F5:w,u:F')]},
 {n:'Treble spaces',cap:'F A C E, from the bottom space up.',time:null,fixed:true,bpm:96,parts:[P(names('F4 A4 C5 E5'))]},
 {n:'Bass lines',cap:'G B D F A, from the bottom line up.',time:null,fixed:true,bpm:96,parts:[LH(names('G2 B2 D3 F3')+' | A3:w,u:A')]},
 {n:'Bass spaces',cap:'A C E G, from the bottom space up.',time:null,fixed:true,bpm:96,parts:[LH(names('A2 C3 E3 G3'))]}
];
const ks=(n,key,scale,cap)=>({n,key,cap,fixed:true,bpm:120,parts:[P(scale.split(' ').map((t,i)=>t+':q'+(i===3?' |':'')).join(' '))]});
const KEYSIGS=[
 ks('G: 1♯',1,'G4 A4 B4 C5 D5 E5 F#5 G5','F♯. The relative minor is E minor.'),
 ks('D: 2♯',2,'D4 E4 F#4 G4 A4 B4 C#5 D5','F♯ and C♯. The relative minor is B minor.'),
 ks('A: 3♯',3,'A4 B4 C#5 D5 E5 F#5 G#5 A5','F♯, C♯ and G♯. The relative minor is F♯ minor.'),
 ks('E: 4♯',4,'E4 F#4 G#4 A4 B4 C#5 D#5 E5','F♯, C♯, G♯ and D♯. The relative minor is C♯ minor.'),
 ks('F: 1♭',-1,'F4 G4 A4 Bb4 C5 D5 E5 F5','B♭. The relative minor is D minor.'),
 ks('B♭: 2♭',-2,'Bb4 C5 D5 Eb5 F5 G5 A5 Bb5','B♭ and E♭. The relative minor is G minor.'),
 ks('E♭: 3♭',-3,'Eb4 F4 G4 Ab4 Bb4 C5 D5 Eb5','B♭, E♭ and A♭. The relative minor is C minor.'),
 ks('A♭: 4♭',-4,'Ab4 Bb4 C5 Db5 Eb5 F5 G5 Ab5','B♭, E♭, A♭ and D♭. The relative minor is F minor.')
];
const val=(n,cap,m)=>({n,cap,time:'2/4',bpm:76,parts:[P(m),P('o:q o:q | o:q o:q','woodblock','drum','Beat',.5)]});
const VALUES=[
 val('Even quavers','Two equal quavers in each beat.','E5:e D5:e E5:e F5:e | E5:e D5:e C5:q'),
 val('Dotted rhythm','Dotted quaver and semiquaver: long–short, long–short.','E5:e. D5:s E5:e. F5:s | E5:e. D5:s C5:q'),
 val('Triplets','Three equal notes in each beat, marked with a 3.','E5:e3 D5:e3 C5:e3 E5:e3 F5:e3 G5:e3 | E5:e3 D5:e3 B4:e3 C5:q'),
 val('Tied over the barline','The E is held across the barline, so nothing new sounds on the first beat of bar 2.','E5:e D5:e E5:q,~ | E5:e D5:e C5:q')
];
const SIGNS=[
 {n:'First and second time',cap:'Play bars 1 and 2, go back at the repeat sign, then skip bar 2 and play the “2.” bar instead.',bpm:116,rep:[[0,1]],volta:{1:'1.',2:'2.'},order:[0,1,0,2],parts:[P('C5:q E5:q G5:q E5:q | F5:q E5:q D5:h | F5:q D5:q C5:h')]},
 {n:'D.C. al Fine',cap:'At D.C. go back to the beginning and play until Fine.',bpm:132,order:[0,1,2,3,0,1],parts:[P('C5:q E5:q G5:q E5:q | F5:q D5:q C5:h,o:Fine | A4:q C5:q E5:h | D5:q B4:q G4:h,o:D.C._al_Fine')]},
 {n:'Pause',cap:'The dome and dot hold the note longer than its value.',bpm:104,parts:[P('C5:q E5:q G5:q E5:q | F5:q D5:q C5:h,fer')]},
 {n:'8va',cap:'The notes under the bracket sound an octave higher than written, which saves ledger lines.',bpm:112,sound:12,fixed:true,parts:[P('C5:q,b:8va E5:q G5:q E5:q | F5:q D5:q C5:h,/b')]}
];
const INT=[['Minor 2nd','Db4',1],['Major 2nd','D4',2],['Minor 3rd','Eb4',3],['Major 3rd','E4',4],['Perfect 4th','F4',5],['Perfect 5th','G4',7],['Minor 6th','Ab4',8],['Major 6th','A4',9],['Minor 7th','Bb4',10],['Major 7th','B4',11],['Octave','C5',12]].map(([n,t,s])=>({n,cap:s+' semitone'+(s>1?'s':'')+': one note after the other, then together.',time:null,bpm:80,parts:[P('C4:q '+t+':q C4+'+t+':h')]}));
const TRANSP=[
 {n:'Concert pitch',cap:'What everyone hears, in C major.',fixed:true,bpm:104,parts:[P('C5:q D5:q E5:q G5:q | F5:q D5:q C5:h','trumpet')]},
 {n:'Trumpet in B♭',cap:'What the player reads: a major 2nd higher, in D major. It sounds the same as the concert pitch line.',key:2,sound:-2,fixed:true,bpm:104,parts:[P('D5:q E5:q F#5:q A5:q | G5:q E5:q D5:h','trumpet')]},
 {n:'Clarinet in A',cap:'What the player reads: a minor 3rd higher, in E♭ major. It sounds at the same pitch again.',key:-3,sound:-3,fixed:true,bpm:104,parts:[P('Eb5:q F5:q G5:q Bb5:q | Ab5:q F5:q Eb5:h','clarinet')]}
];

// ------------------------------------------------------------------ Areas of study
const MOTOR={n:'Motor rhythm and sequence',cap:'The semiquaver figure never stops, and it is repeated at a new pitch over each chord: a sequence.',tell:'Non-stop semiquaver figures, repeated at new pitches over a steady bass.',key:-1,bpm:92,parts:[
 P('F5:s E5:s F5:s D5:s F5:e A5:e D5:s C5:s D5:s Bb4:s D5:e G5:e | E5:s D5:s E5:s C5:s E5:e G5:e C5:s Bb4:s C5:s A4:s C5:e F5:e | C#5:s B4:s C#5:s A4:s C#5:e E5:e D5:h','harpsichord'),
 P(rep('D3:e',4)+' '+rep('G2:e',4)+' | '+rep('C3:e',4)+' '+rep('F2:e',4)+' | '+rep('A2:e',4)+' D3:h','harpsichord','bass')]};
const BAROQUE=[MOTOR,
 {n:'Terraced dynamics',cap:'The same bar loud, then suddenly soft like an echo, then loud again.',tell:'A loud bar, a sudden soft echo, then loud again.',key:2,bpm:100,parts:[P('F#5:q,@f F#5:e G5:e A5:q D5:q | F#5:q,@pp F#5:e G5:e A5:q D5:q | E5:e,@f F#5:e G5:e E5:e D5:h','violin','treble','Violins'),P('D3+F#3+A3:h,@f D3+F#3+A3:h | D3+F#3+A3:h,@pp D3+F#3+A3:h | A2+E3+G3:h,@f D3+F#3+A3:h','harpsichord','bass','Continuo')]},
 {n:'Imitative writing',cap:'The cello enters a bar later with the violin’s idea, while the violin carries on.',tell:'The low part copied the idea a bar later.',key:-2,bpm:92,parts:[P('G4:e,b:Idea A4:e Bb4:e G4:e D5:q D4:q,/b | Bb4:e C5:e D5:e Bb4:e A4:q F#4:q | G4:w','violin','treble','Violin'),P('R | G3:e,b:Copied A3:e Bb3:e G3:e D4:q D3:q,/b | G3:w','cello','bass','Cello')]}
];
const ORN=P('C3+E3+G3:w | D3+F3+A3:h G2+D3+F3:h | C3+E3+G3:w','harpsichord','bass','Continuo');
const PRACTICE=[
 {n:'As written',cap:'The plain line on the page.',bpm:56,parts:[P('G5:h E5:h | F5:h D5:h | C5:w','violin','treble','Violin'),ORN]},
 {n:'As played',cap:'A Baroque player might add a mordent, an appoggiatura, a turn, and a trill at the cadence. The harmony has not changed.',bpm:56,parts:[P('G5:q,mor F5:e G5:e E5:q,ap=F5 D5:e E5:e | F5:q,turn E5:e F5:e D5:h,tr | C5:w','violin','treble','Violin'),ORN]}
];
const SPRING=[
 {n:'Birds',cap:'High solo violins with quick repeated notes and trills, answering each other.',key:1,bpm:92,parts:[P('G5:e,st G5:e,st G5:e,st G5:e,st B5:h,tr | D6:e,st D6:e,st D6:e,st D6:e,st B5:h,tr | G5:w','violin','treble','Solo violin 1',.8),P('r:h G5:e,st G5:e,st A5:e,st A5:e,st | B5:h,tr G5:h,tr | D5:w','violin','treble','Solo violin 2',.7)]},
 {n:'Flowing brook',cap:'Soft semiquavers winding up and down by step, the two violins a 3rd apart.',tell:'Soft, smooth semiquavers moving by step.',key:1,bpm:72,parts:[
  P(rep('B4:s C5:s D5:s C5:s',2).replace('B4:s','B4:s,@p')+' '+rep('A4:s B4:s C5:s B4:s',2)+' | B4:w','violin','treble','Violins 1'),P(rep('G4:s A4:s B4:s A4:s',2).replace('G4:s','G4:s,@p')+' '+rep('F#4:s G4:s A4:s G4:s',2)+' | G4:w','violin','treble','Violins 2'),P('G2:h,@p D3:h | G2:w','cello','bass','Cellos')]},
 {n:'Storm',cap:'E minor: loud low tremolo like thunder, and rushing scales from the soloist like lightning.',tell:'Minor key, low tremolo and rushing scales.',key:1,bpm:76,parts:[P('r:h '+x('t','E4 F#4 G4 A4 B4 C5 D#5 E5')+' E5:q | r:h '+x('t','B4 C#5 D#5 E5 F#5 G5 A5 B5')+' B5:q | E5:w','violin','treble','Solo violin'),P('E3:w,@f,trem | B2:w,trem | E3:w,trem','cello','bass','Low strings',1.1)]}
];
const HANDEL=[
 {n:'Stately opening',cap:'Slow, with sharp dotted rhythms, in the manner of a French overture.',tell:'Slow and grand, with dotted rhythms.',key:2,bpm:56,parts:[P('D5:e. E5:s F#5:e. D5:s A5:q. G5:e | F#5:e. E5:s D5:e. C#5:s D5:h','violin','treble','Violins'),P('D3+F#3+A3:q D3+A3:q D3+F#3+A3:q A2+E3+C#4:q | D3+F#3+A3:q A2+E3+C#4:q D3+F#3+A3:h','harpsichord','bass','Continuo')]},
 {n:'Fugal entries',cap:'One idea enters three times: violin 1, then violin 2 in the dominant, then the cello.',tell:'The same idea entered one part at a time.',key:2,bpm:96,parts:[P('A4:e,b:Subject D5:e F#5:e E5:s D5:s C#5:q A4:q,/b | E5:h E5:e D5:e B4:q | D5:h E5:q C#5:q | D5:w','violin','treble','Violin 1',.85),P('R | E4:e,b:Answer A4:e C#5:e B4:s A4:s G#4:q E4:q,/b | F#4:q A4:q A4:h | A4:w','violin','treble','Violin 2',.85),P('R | R | A2:e,b:Subject D3:e F#3:e E3:s D3:s C#3:q A2:q,/b | D3:w','cello','bass','Cello')]},
 {n:'Slow air',cap:'A long, sustained melody in B minor over held chords.',tell:'One long, slow melody over held chords.',key:2,bpm:50,parts:[P('D5:h. C#5:e B4:e | A#4:q B4:e C#5:e F#4:h | B4:w','violin','treble','Violin'),P('B2+F#3+D4:w | F#2+E3+A#3:w | B2+F#3+D4:w','harpsichord','bass','Continuo',.7)]},
 {n:'Minuet',cap:'A dance in 3/4 with clear, regular phrases.',tell:'Triple time and a regular dance phrase.',time:'3/4',key:2,bpm:120,parts:[P('A5:q F#5:q D5:q | G5:h E5:q | F#5:q E5:e D5:e E5:q | D5:h.','violin','treble','Violins'),P('D3:q F#3+A3:q F#3+A3:q | A2:q E3+G3:q E3+G3:q | D3:q F#3+A3:q A2+E3+G3:q | D3:h.','harpsichord','bass','Continuo')]}
];
const AL='G3:e D4:e B3:e D4:e',AD='F#3:e D4:e C4:e D4:e';
const PERIODS=[
 as(MOTOR,'Baroque',{cap:'Harpsichord, a steady bass and one figure spun out without a break. No clear stops until the cadence.',tell:'Harpsichord, a motor rhythm and a steady bass.'}),
 {n:'Classical',cap:'Two balanced phrases over an Alberti bass. The first pauses on V, the second comes home to I.',tell:'Short, balanced phrases with clear cadences over an Alberti bass.',key:1,bpm:104,parts:[P('D5:q.,b:Question B4:e G4:q B4:q | A4:q C5:q A4:h,/b | D5:q.,b:Answer B4:e G4:q B4:q | A4:q F#4:q G4:h,/b'),LH(AL+' '+AL+' | '+AD+' '+AD+' | '+AL+' '+AL+' | '+AD+' G3:h')]},
 {n:'Romantic',cap:'One long phrase that swells and fades, wide left-hand arpeggios, and notes from outside the key (B♭, A♭). The end slows down.',tell:'A long, swelling melody with chromatic harmony and a flexible tempo.',bpm:76,bpmTo:50,parts:[P('E5:h.,@p,< G5:q | A5:h Ab5:h,@f,> | G5:q. E5:e F5:q D5:q | C5:w,@p'),LH('C3:e,@p G3:e C4:e E4:e Bb2:e G3:e C4:e E4:e | A2:e F3:e C4:e F4:e Ab2:e F3:e C4:e F4:e | G2:e E3:e C4:e E4:e G2:e F3:e Ab3:e B3:e | C3:e G3:e C4:e E4:e C4:h')]}
];
const PERBOX={ask:'Which period does it sound like?',v:PERIODS,q:['Baroque','Classical','Romantic']};
const MZ='Eb5:q G5:e F5:e Eb5:q Bb4:q';
const MOZART=[
 {n:'Conversation',cap:'The piano plays a phrase, the clarinet answers with the same one, then the flute adds a new ending.',hide:true,tell:'The players took turns with the same phrase.',key:-3,bpm:104,parts:[P('R | R | Ab5:e G5:e F5:e D5:e Bb4:h | G5:w','flute','treble','Flute'),P('R | '+MZ+' | Bb4:w | Eb5:w','clarinet','treble','Clarinet'),P(MZ+' | Eb4+G4+Bb4:w | D4+F4+Bb4:w | Eb4+G4+Bb4:w','piano','treble','Piano')]},
 {n:'Winds hold, piano decorates',cap:'The winds sustain the harmony while the piano runs in semiquavers around it.',tell:'Long wind notes under fast piano runs.',key:-3,bpm:88,parts:[P('G5:w | F5:w | Eb5:w','flute','treble','Flute',.8),P('Bb4:w | Bb4:w | G4:w','clarinet','treble','Clarinet',.8),P(rep('Eb5:s D5:s Eb5:s G5:s Bb5:s G5:s Eb5:s Bb4:s',2)+' | '+rep('D5:s F5:s Ab5:s F5:s D5:s Bb4:s D5:s F5:s',2)+' | Eb5:w','piano','treble','Piano',.9)]},
 {n:'All together',cap:'Everyone plays in the same rhythm at the cadence: homophonic.',tell:'Everyone moved in the same rhythm.',key:-3,bpm:88,parts:[P('G5:q G5:q Ab5:q F5:q | Eb5:w','flute','treble','Flute'),P('Bb4:q Bb4:q C5:q D5:q | G4:w','clarinet','treble','Clarinet'),P('Eb3+G3+Bb3:q,u:I Eb3+G3+Bb3:q Ab2+Eb3+C4:q,u:IV Bb2+F3+Ab3:q,u:V7 | Eb3+G3+Bb3:w,u:I','piano','bass','Piano')]}
];
const RUN='E5:s G5:s F#5:s G5:s E5:s F#5:s G5:s B5:s A5:s B5:s G5:s F#5:s';
const RIVER=[
 {n:'Springs',cap:'Soft running semiquavers: a flute alone, then a clarinet joins it.',tell:'Soft, running semiquavers on flute and clarinet.',time:'6/8',key:1,bpm:126,parts:[P(RUN.replace('E5:s','E5:s,@p')+' | G5:s B5:s A5:s B5:s G5:s A5:s B5:s D6:s C6:s D6:s B5:s A5:s | E5:h.','flute','treble','Flute'),P('R | '+RUN.replace(/(\d)(?=:)/g,d=>d-1)+' | E4:h.','clarinet','treble','Clarinet',.8)]},
 {n:'River',cap:'A broad tune in E minor for the violins, over a rocking 6/8 bass.',tell:'A broad minor tune rocking along in 6/8.',time:'6/8',key:1,bpm:138,parts:[P('G4:q B4:e E5:q. | D#5:q E5:e F#5:q. | G5:q F#5:e E5:q C5:e | B4:h. | A4:q C5:e B4:q D#5:e | E5:h.','violin','treble','Violins'),P('E3:q B3:e E3:q B3:e | B2:q A3:e B2:q A3:e | E3:q B3:e C3:q G3:e | B2:q F#3:e B2:q F#3:e | A2:q E3:e B2:q A3:e | E3:h.','cello','bass','Cellos')]},
 {n:'Hunt',cap:'Two brass parts in 6/8, using mostly the notes of one major chord: hunting-horn calls.',tell:'Brass calls in 6/8, built on one major chord.',time:'6/8',bpm:176,parts:[P('C5:q,ac C5:e D5:q. | E5:q,ac C5:e E5:q. | G5:q E5:e D5:q D5:e | C5:h.','trumpet','treble','Horns 1 (on trumpet)',.8),P('E4:q,ac E4:e G4:q. | C5:q,ac E4:e C5:q. | E5:q C5:e G4:q G4:e | E4:h.','trumpet','treble','Horns 2 (on trumpet)',.7)]},
 {n:'Village dance',cap:'A polka in 2/4: bass note, chord, bass note, chord, with a skipping tune.',tell:'A lively polka in 2/4.',time:'2/4',key:1,bpm:112,parts:[P('D5:s D5:s D5:e B4:e D5:e | E5:s E5:s E5:e C5:e E5:e | D5:e C5:e A4:e F#4:e | G4:q r:q','violin','treble','Violins'),LH('G2:e B3+D4:e D3:e B3+D4:e | C3:e G3+C4:e G2:e G3+C4:e | D3:e A3+C4:e A2:e F#3+C4:e | G2:e B3+D4:e G2:q')]},
 {n:'Grand ending',cap:'E major, very loud, in long notes with full chords: the river passes the old castle.',tell:'Major, very loud, with long brass notes and full chords.',key:4,bpm:72,parts:[P('E5:h,@ff F#5:q G#5:q | A5:h F#5:h | G#5:w','trumpet','treble','Brass',.8),LH('E3+G#3+B3:w,@ff | A2+E3+C#4:h B2+F#3+D#4:h | E3+G#3+B3:w')]}
];
const TRANSF=[
 {n:'First time',cap:'E minor, violin, quite soft, in 6/8.',tell:'The original: minor, on the violin.',time:'6/8',key:1,bpm:126,parts:[P('G4:q,@mp B4:e E5:q. | D#5:q F#5:e E5:q.','violin','treble','Violin'),P('E3:h. | B2:q. E3:q.','cello','bass','Cello')]},
 {n:'In the major',cap:'The rhythm, metre and shape stay. G is now G♯, so the mode has changed from minor to major.',tell:'The same shape and rhythm, but in the major.',time:'6/8',key:4,bpm:126,parts:[P('G#4:q,@mp B4:e E5:q. | D#5:q F#5:e E5:q.','violin','treble','Violin'),P('E3:h. | B2:q. E3:q.','cello','bass','Cello')]},
 {n:'Brass, slow and loud',cap:'Major again, but now with every note twice as long (augmentation), played ff by brass over full chords.',tell:'Longer notes, very loud, on brass with full chords.',time:'3/4',key:4,bpm:100,parts:[P('G#4:h,@ff B4:q | E5:h. | D#5:h F#5:q | E5:h.','trumpet','treble','Trumpet'),LH('E3+G#3+B3:h.,@ff | E3+G#3+B3:h. | B2+F#3+A3:h. | E3+G#3+B3:h.')]}
];
const CHOIR=[
 {n:'Unison',cap:'Everyone has the same tune. Flute and clarinet stand in for the voices.',tell:'Everyone had the same tune.',bpm:92,parts:[P('C5:q D5:q E5:q C5:q | D5:q G4:q C5:h','flute','treble','High voices',.8),P('C5:q D5:q E5:q C5:q | D5:q G4:q C5:h','clarinet','treble','Low voices',.8)]},
 {n:'SATB chords',cap:'Four parts moving together, so every word is clear.',tell:'Four parts moved together in chords.',bpm:84,parts:[P('G4+C5:q A4+C5:q G4+B4:q G4+C5:q | F4+D5:q G4+B4:q G4+C5:h','piano','treble','Soprano and alto'),P('C3+E4:q F3+C4:q G3+D4:q C3+E4:q | D3+A3:q G2+D4:q C3+E4:h','piano','bass','Tenor and bass')]},
 {n:'Layered entries',cap:'The voices join one at a time from the bass up, and the texture grows from one part to four.',hide:true,tell:'The parts entered one at a time and the chord built up.',bpm:120,parts:[P('R | R | R | C5:w','flute','treble','Soprano',.8),P('R | R | G4:w,~ | G4:w','clarinet','treble','Alto',.8),P('R | E3:w,~ | E3:w,~ | E3:w','cello','bass','Tenor',.8),P('C3:w,~ | C3:w,~ | C3:w,~ | C3:w','cello','bass','Bass',.8)]}
];
const TRES={n:'3 + 3 + 2',cap:'Eight quavers grouped 3 + 3 + 2. The accents fall on quavers 1, 4 and 7, as in Piazzolla’s nuevo tango.',tell:'Uneven accents: 3 + 3 + 2.',key:-1,bpm:126,group:[1.5,1.5,1],parts:[P('D5:e,ac F5:e A5:e G5:e,ac F5:e E5:e F5:e,ac G5:e | A5:e,ac G5:e F5:e E5:e,ac D5:e C#5:e D5:e,ac E5:e | D5:w','violin'),LH('D3+A3:q.,ac A2+E3+G3:q.,ac D3+A3:q,ac | D3+A3:q.,ac A2+E3+G3:q.,ac D3+A3:q,ac | D3+A3:w')]};
const TUMBAO='r:q. G2:e,~ G2:q F2:q,~ | F2:q. C3:e,~ C3:q G2:q,~ | G2:q. D3:e,~ D3:q C3:q,~ | C3:w';
const MONTUNO='E4+E5:e,ac G4:e C5:e E4+E5:q,ac G4:e C5:e E4+E5:e,ac | F4+F5:e,ac A4:e C5:e F4+F5:q,ac A4:e C5:e F4+F5:e,ac | F4+F5:e,ac G4:e B4:e F4+F5:q,ac G4:e B4:e F4+F5:e,ac | E4+E5:e,ac G4:e C5:e E4+E5:q,ac G4:e C5:q';
const CLV='x:q. x:q. x:q | r:q x:q x:h | x:q. x:q. x:q | r:q x:q x:h';
const SALSA=[
 {n:'Tumbao bass',cap:'The bass never plays on beat 1. It enters on the “and” of 2 and on 4, ahead of the new chord.',bpm:112,parts:[P(TUMBAO,'piano','bass','Bass',1.3),BEAT(4)]},
 {n:'Piano montuno',cap:'A repeated, syncopated pattern of octaves and broken chords. Only the notes change with the chord.',bpm:112,parts:[P(MONTUNO,'piano','treble','Piano'),BEAT(4)]},
 {n:'All together',cap:'Clave, montuno and tumbao at once. Each has its own rhythm and they lock together: a polyrhythm.',bpm:112,parts:[P(CLV,'clave','drum','3-2 clave'),P(MONTUNO,'piano','treble','Piano',.8),P(TUMBAO,'piano','bass','Bass',1.3)]},
 as(CALL,'Call and response',{cap:'The lead singer’s line is answered by the coro each time.'})
];
const EDM=[
 {n:'Breakdown',cap:'The beat drops out and only soft held chords are left.',tell:'No beat: just soft chords.',bpm:126,parts:[P('A3+C4+E4:w,@p | F3+A3+C4:w | C4+E4+G4:w | G3+B3+D4:w','piano','treble','Synth'),P('R | R | R | R','woodblock','drum','Drums')]},
 {n:'Build up',cap:'Drum hits go from crotchets to quavers to semiquavers while the synth rises and everything gets louder.',tell:'The drum hits got faster while the pitch and volume rose.',bpm:126,parts:[P('A4:h,@p,< B4:h | C5:h D5:h | E5:w,@ff','violin','treble','Synth riser',.8),P('x:q,@p,< x:q x:q x:q | '+rep('x:e',8)+' | '+rep('x:s',15)+' x:s,@ff','woodblock','drum','Drums')]},
 {n:'Drop',cap:'The full beat is back: a kick on every beat (four on the floor), off-beat hi-hats and loud synth chords.',tell:'A kick on every beat with loud chords on top.',bpm:126,parts:[P('A3+C4+E4:e.,@f,ac A3+C4+E4:e. A3+C4+E4:e A3+C4+E4:e. A3+C4+E4:e. A3+C4+E4:e | F3+A3+C4:e.,ac F3+A3+C4:e. F3+A3+C4:e G3+B3+D4:e. G3+B3+D4:e. G3+B3+D4:e','piano','treble','Synth'),P(rep('r:e y:e',4)+' | '+rep('r:e y:e',4),'clave','drum','Hi-hat',.45),P('o:q,@f o:q o:q o:q | o:q o:q o:q o:q','woodblock','drum','Kick',1.4)],order:[0,1,0,1]}
];
const EDMBOX={ask:'Which part of the track is it?',v:EDM,q:['Breakdown','Build up','Drop']};
const SIZHU=[
 {n:'Plain tune',cap:'One player, no decoration. Every note is from the pentatonic scale G A B D E.',tell:'One line with nothing added.',key:1,bpm:76,parts:[P(PLAIN,'violin')]},
 as(HETERO,'Heterophony',{cap:'The violin (for an erhu) keeps the tune plain while the flute (for a dizi) “adds flowers” to the same tune.'}),
 {n:'Tune with chords',cap:'For comparison: Western-style chords under the tune. A sizhu ensemble does not do this.',tell:'Chords supported the tune, which is not what a sizhu ensemble does.',key:1,bpm:76,parts:[P(PLAIN,'violin'),LH('G2+D3+B3:h,u:I E3+G3+B3:h,u:vi | G2+D3+B3:h,u:I D3+F#3+A3:h,u:V | G2+D3+B3:w,u:I')]}
];
const CH='D4+Eb4+Ab4:e',LO='D3+A3:e';
const hits=on=>[0,1,2,3].map(b=>[0,1,2,3].map(i=>CH+(on.includes(b*4+i)?',ac':'')+(b*4+i===0?',@mp':'')).join(' ')).join(' | ');
const low=on=>[0,1,2,3].map(b=>[0,1,2,3].map(i=>on.includes(b*4+i)?LO:'r:e').join(' ')).join(' | ');
const RITE=[
 {n:'Regular accents',cap:'A dissonant chord repeated in quavers with an accent on every bar line. You can guess the next one.',tell:'The accents came evenly, once a bar.',time:'2/4',bpm:112,parts:[P(hits([0,4,8,12])),P(low([0,4,8,12]),'piano','bass')]},
 {n:'Irregular accents',cap:'The same chord and speed, but the accents fall in unexpected places, as in The Rite of Spring. (These are not Stravinsky’s notes.)',tell:'The accents came at uneven distances, so you could not predict them.',time:'2/4',bpm:112,parts:[P(hits([1,3,8,11,13])),P(low([1,3,8,11,13]),'piano','bass')]}
];
const LEIT=[
 {n:'Heroic',cap:'The motif in C major on a trumpet, loud, with firm chords.',tell:'Major, loud, on the trumpet.',bpm:112,parts:[P('C5:q,@f E5:e. D5:s A5:h | G5:w','trumpet'),LH('C3+E3+G3:h,@f,u:I F3+A3+C4:h,u:IV | C3+E3+G3:w,u:I')]},
 {n:'Sad',cap:'The same rhythm and shape in C minor, slow and soft on a violin.',tell:'Minor, slow and soft, on the violin.',key:-3,minor:true,bpm:54,parts:[P('C5:q,@p Eb5:e. D5:s Ab5:h | G5:w','violin'),LH('C3+Eb3+G3:h,@p,u:i F3+Ab3+C4:h,u:iv | C3+Eb3+G3:w,u:i')]},
 {n:'In danger',cap:'Down to a low cello, under a trembling high note that clashes with it and creeps up a semitone.',tell:'Low cello, with a dissonant tremolo above.',key:-3,bpm:84,parts:[P('G4:w,@p,trem,< | Ab4:w,trem,!','violin','treble','Violins',.7),P('C3:q,@f Eb3:e. D3:s Ab3:h | G3:w','cello','bass','Cello',1.1)]}
];
const LB='D3:e A3:e D3:e A3:e D3:e A3:e D3:e A3:e | Bb2:e F3:e Bb2:e F3:e C3:e G3:e C3:e G3:e',LC='F4+A4+D5:w | F4+Bb4+D5:h E4+G4+C5:h',LM='A5:q. G5:e F5:h | D5:q F5:q E5:h';
const lay=(n,k,cap)=>({n,cap,key:-1,bpm:116,order:[0,1,0,1],parts:[P(LM,'flute','treble','Tune'),P(LC,'piano','treble','Chords',.7),P(LB,'piano','bass','Bass')].slice(3-k)});
const LAYERS=[lay('One layer',1,'Exploring: just the looped bass.'),lay('Two layers',2,'An enemy is near: chords are added over the same loop.'),lay('Three layers',3,'The fight: a tune joins on top. The loop underneath has not changed.')];

return {
 melody:{0:[{v:LINE,ask:'How does the tune move?',q:['In leaps','Scalic','Arpeggio']}],1:[{v:PHRASES}],2:[{v:SCALES,ask:'Which scale did you hear?',q:SCALES.map(v=>v.n)}],3:[{v:MODES,ask:'Which one did you hear?',q:['Dorian','Phrygian','Lydian','Mixolydian','Pentatonic']}],4:[RAGA,MAQAM,THIRDS]},
 rhythm:{0:[{v:METRE,ask:'Which metre did you hear?',q:['Duple','Triple','5/4','7/8']}],1:[{v:SIMPLE,ask:'Which time signature fits?',q:['2/4','6/8','3/4']}],2:[{v:AGAINST,q:['Syncopation','Hemiola','Cross-rhythm','Polyrhythm']}],3:[{v:[HABANERA,MARCADO,CLAVE32,CLAVE23],ask:'Which rhythm did you hear?',q:['Habanera','Marcado','3-2 clave','2-3 clave']}],4:[TALA,IQA],5:[{v:SPEEDS,ask:'Which tempo fits best?',q:SPEEDS.map(v=>v.n)},{v:CHANGES,ask:'What happened to the tempo?',q:CHANGES.map(v=>v.n)}]},
 harmony:{0:[{v:TONALITY,ask:'Major or minor?',q:['Major','Tonic minor']}],1:[{v:MODUL,ask:'Where did the music go?',q:MODUL.map(v=>v.n)}],2:[{v:PRIMARY},{v:TRIADS,ask:'What kind of triad was it?',q:TRIADS.map(v=>v.n)}],3:[{v:SEVENTHS,ask:'Which chord came first?',q:['V then I','Dominant seventh','Diminished seventh']}],4:[{v:CADENCES,ask:'Which cadence ended the phrase?',q:CADENCES.map(v=>v.n)}],5:[{v:CONS,ask:'Consonant or dissonant?',q:['Consonant','Dissonant']},{v:DIAT,ask:'Diatonic or chromatic?',q:['Diatonic','Chromatic']}],6:[{v:HELD,q:HELD.map(v=>v.n)}]},
 texture:{0:[{v:ONE}],1:[{v:CHORDS,ask:'Which texture did you hear?',q:CHORDS.map(v=>v.n)}],2:[{v:LINES,ask:'Which texture did you hear?',q:LINES.map(v=>v.n)}],3:[{v:DEVICES,ask:'Which device did you hear?',q:DEVICES.map(v=>v.n)}]},
 expression:{0:[{v:DYNAMICS,ask:'What happened to the dynamics?',q:['Crescendo','Diminuendo','Terraced']}],1:[{v:ARTIC,ask:'How were the notes played?',q:['Legato','Staccato','Accents']}],2:[{v:ORNAMENTS,ask:'Which ornament did you hear?',q:ORNAMENTS.map(v=>v.n)}]},
 sound:{0:[{v:FORCES,ask:'Who was playing?',q:FORCES.map(v=>v.n)}],1:[{v:INSTR,ask:'Which instrument did you hear?',q:INSTR.map(v=>v.n)}],2:[{v:KEYS,ask:'Piano or harpsichord?',q:['Piano','Harpsichord']}],3:[{v:VOICES}],9:[{v:TECH,ask:'Which technique did you hear?',q:['Tremolo','Double stopping','Glissando']}],10:[{v:WORDS,ask:'Imagine a singer. Which kind of word-setting was it?',q:['Syllabic','Melismatic']}]},
 form:{0:[{v:FORMS,ask:'Which form did you hear?',q:FORMS.map(v=>v.n)}],1:[{v:RITORNELLO}],2:[{v:SONATA,ask:'Where did the quiet second subject arrive: a new key (exposition) or the home key (recapitulation)?',q:['Exposition','Recapitulation']}],3:[{v:VARS,ask:'Which version did you hear?',q:VARS.map(v=>v.n)},{v:MINUET}],4:[{v:SONGS,q:SONGS.map(v=>v.n)}],5:[EDMBOX],6:[{v:HINDU,ask:'Which section is it?',q:HINDU.map(v=>v.n)}],7:[{v:TECHNO,ask:'What was done to the guitar?',q:['Dry','Delay','Chorus']}]},
 staff:{0:[{v:CLEFS}],1:[{v:KEYSIGS}],2:[{v:VALUES,ask:'Which rhythm did you hear?',q:VALUES.map(v=>v.n)}],3:[{v:SIMPLE,ask:'Which time signature fits?',q:['2/4','6/8','3/4']}],4:[{v:SIGNS}],5:[{v:INT,ask:'Which interval did you hear?',q:['Minor 3rd','Major 3rd','Perfect 4th','Perfect 5th','Major 6th','Octave']}],6:[{v:TRANSP}]},
 baroque:{0:[{v:BAROQUE,ask:'Which Baroque feature stood out?',q:BAROQUE.map(v=>v.n)}],1:[{v:PRACTICE}],2:[{note:'Written for this page to show the idea. They are not Vivaldi’s notes.',v:SPRING,ask:'Which picture did the music paint?',q:SPRING.map(v=>v.n)}],3:[{note:'Written for this page to show each kind of movement. They are not Handel’s notes.',v:HANDEL,ask:'Which kind of movement was it?',q:HANDEL.map(v=>v.n)}]},
 classical:{0:[PERBOX],1:[{note:'Written for this page, with flute and clarinet standing in for the winds. It is not Mozart’s music.',v:MOZART,ask:'What were the players doing?',q:MOZART.map(v=>v.n)}],2:[{v:SONATA,ask:'Where did the quiet second subject arrive: a new key (exposition) or the home key (recapitulation)?',q:['Exposition','Recapitulation']}]},
 romantic:{0:[{...PERBOX,v:[PERIODS[2],PERIODS[0],PERIODS[1]]}],1:[{note:'Written for this page to show how each scene is painted. They are not Smetana’s notes.',v:RIVER,ask:'Which scene would this music suit?',q:RIVER.map(v=>v.n)}],2:[{v:TRANSF,ask:'Which version of the theme was it?',q:TRANSF.map(v=>v.n)}]},
 words:{1:[{v:CHOIR,ask:'How were the voices used?',q:CHOIR.map(v=>v.n)}],2:[{v:WORDS,ask:'Imagine a singer. Which kind of word-setting was it?',q:['Syllabic','Melismatic']}],3:[{v:SONGS,q:SONGS.map(v=>v.n)}]},
 dance:{1:[{v:[HABANERA,MARCADO,TRES],ask:'Which rhythm did you hear?',q:['Habanera','Marcado','3 + 3 + 2']}],2:[{v:SALSA}],3:[EDMBOX]},
 ensemble:{1:[{v:SIZHU,q:SIZHU.map(v=>v.n)}],2:[{v:HINDU,ask:'Which section is it?',q:HINDU.map(v=>v.n)}],3:[MAQAM,IQA]},
 screen:{1:[{v:RITE,ask:'Regular or irregular accents?',q:['Regular accents','Irregular accents']}],2:[{v:LEIT,ask:'How has the leitmotif changed?',q:LEIT.map(v=>v.n)}],3:[{v:LAYERS,ask:'How many layers did you hear?',q:LAYERS.map(v=>v.n)}]}
};
})();

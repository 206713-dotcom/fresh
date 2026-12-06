// Score Room guides: what each area of study sounds like, listening maps for the focus works,
// the periods timeline, world traditions you can play, and a glossary you can hear.
const AREAS={
 baroque:{n:1,color:'#c98a1c',years:'c. 1600–1750',short:'Baroque',focus:'Vivaldi, Spring (I) · Handel, Concerto Grosso Op. 6 No. 5',
  look:[
   ['Melody','Long lines that spin out from one short idea, built with sequences and decorated with trills, mordents and turns.'],
   ['Harmony','Major and minor keys, with cadences marking each section. Modulation to closely related keys. A basso continuo fills in the chords.'],
   ['Rhythm and tempo','A steady, driving pulse of running quavers and semiquavers (motor rhythm). One tempo through a movement. Dotted rhythms in slow, stately openings.'],
   ['Texture','Polyphonic, with imitation and fugue, alternating with chordal passages. The continuo plays almost all the time.'],
   ['Instruments','String orchestra with continuo (harpsichord or organ with cello, bass or bassoon). Solo violin, oboe, recorder, natural trumpet. No clarinet yet.'],
   ['Structure','Ritornello form, binary form, ground bass, fugue, the dance suite, the solo concerto and the concerto grosso.'],
   ['Dynamics','Terraced: sudden switches between loud and soft, often as echoes, rather than gradual crescendos.']
  ],
  map:{title:'Vivaldi · Spring, movement I (Allegro, E major)',note:'A solo violin concerto in ritornello form. The orchestra’s ritornello keeps returning between solo episodes that paint the sonnet Vivaldi printed with the music.',steps:[
   ['Ritornello','Full strings and continuo, forte, then a soft echo of each phrase: spring has arrived.'],
   ['Episode · birdsong','Solo violin with two violins from the orchestra: high trills and repeated notes, no bass.'],
   ['Ritornello','A short return of the opening idea.'],
   ['Episode · the streams','Soft, flowing quavers in the violins as the brooks murmur.'],
   ['Ritornello','The idea returns again.'],
   ['Episode · the storm','Loud tremolo repeated notes, rushing scales and arpeggios from the soloist. The music turns to the minor.'],
   ['Ritornello','Now in the minor, after the storm.'],
   ['Episode · birds return','Trills come back as the sky clears.'],
   ['Ritornello','Back in E major to finish, with its echoes.']
  ]},
  map2:{title:'Handel · Concerto Grosso in D, Op. 6 No. 5',note:'Six movements for strings and continuo. The concertino is two solo violins and a solo cello; the ripieno is the rest of the strings.',steps:[
   ['I · Larghetto e staccato','Stately dotted rhythms and detached notes, in the style of a French overture.'],
   ['II · Allegro','Fast and imitative: the subject enters in one part after another, like a fugue.'],
   ['III · Presto','A quick, light movement.'],
   ['IV · Largo','Slow and expressive: a singing melody over a steady accompaniment.'],
   ['V · Allegro','Energetic again, with contrasts between concertino and ripieno.'],
   ['VI · Menuet','A graceful dance in triple metre with repeated phrases.']
  ]},
  people:[['Claudio Monteverdi','1567–1643','early opera'],['Henry Purcell','1659–1695','Dido and Aeneas'],['Arcangelo Corelli','1653–1713','concerti grossi'],['Antonio Vivaldi','1678–1741','The Four Seasons'],['J. S. Bach','1685–1750','Brandenburg Concertos'],['G. F. Handel','1685–1759','Messiah, Op. 6 concertos']],
  answer:'The harpsichord plays a continuo part throughout, filling in the harmony above the cello’s bass line, and the sudden drop to piano for the echo shows terraced dynamics.',
  rec:['era-b','Bach, Italian Concerto BWV 971, I. Martha Goldstein, harpsichord (CC BY-SA 2.0)']},
 classical:{n:2,color:'#2f86c9',years:'c. 1750–1820',short:'Classical',focus:'Mozart, Quintet for Piano and Winds in E♭, K. 452 (I)',
  look:[
   ['Melody','Short, balanced phrases that work in pairs, a question then an answer, often four bars each. Clear and singable.'],
   ['Harmony','Simple and diatonic, built on chords I, IV and V, with clear perfect and imperfect cadences. Modulation to the dominant or relative minor.'],
   ['Rhythm and tempo','Regular, with more variety than Baroque. Tempo stays steady; contrasts come from changing note values.'],
   ['Texture','Mostly homophonic: a melody with an accompaniment such as an Alberti bass. Some counterpoint in development sections.'],
   ['Instruments','The piano replaces the harpsichord and the clarinet arrives. Standard orchestra: strings, pairs of woodwind, horns, trumpets, timpani. The string quartet.'],
   ['Structure','Sonata form, rondo, minuet and trio, theme and variations. Genres: symphony, concerto, sonata, string quartet.'],
   ['Dynamics','Gradual crescendos and diminuendos, sforzandos and a wider range of contrast.']
  ],
  map:{title:'Mozart · Quintet in E♭, K. 452, movement I',note:'Piano, oboe, clarinet, horn and bassoon. A slow introduction, then a fast movement in sonata form. Listen for how a phrase is passed between the piano and each wind instrument.',steps:[
   ['Largo introduction','Slow, with full chords. Short wind solos over the piano establish E♭ major.'],
   ['Exposition · first subject','Allegro moderato. The main theme in the tonic, E♭ major, shared between piano and winds.'],
   ['Transition','The music moves away from the home key.'],
   ['Exposition · second subject','A contrasting theme in the dominant, B♭ major.'],
   ['Codetta','Cadences close the exposition in B♭.'],
   ['Development','Fragments of the themes move through different keys.'],
   ['Recapitulation','The first subject returns, and the second subject now stays in E♭.'],
   ['Coda','Repeated cadences finish firmly in E♭.']
  ]},
  people:[['C. W. Gluck','1714–1787','reform opera'],['Joseph Haydn','1732–1809','string quartets, symphonies'],['W. A. Mozart','1756–1791','K. 452, operas, concertos'],['Ludwig van Beethoven','1770–1827','bridges into the Romantic period']],
  answer:'The melody is in balanced four-bar phrases over an Alberti bass in the piano, and the phrase ends on an imperfect cadence before the answering phrase closes with a perfect cadence.',
  rec:['era-c','Mozart, Eine kleine Nachtmusik, I. Advent Chamber Orchestra (CC BY-SA 2.0)']},
 romantic:{n:3,color:'#c0405e',years:'c. 1820–1900',short:'Romantic',focus:'Smetana, Vltava from Má vlast',
  look:[
   ['Melody','Long, lyrical and expressive, with a wide range and chromatic notes. Themes return transformed.'],
   ['Harmony','Chromatic, with rich chords (sevenths, ninths, diminished sevenths), dissonance for expression and modulation to distant keys.'],
   ['Rhythm and tempo','Flexible: rubato, accelerando and rallentando, and frequent changes of tempo and metre.'],
   ['Texture','Rich and thick, mostly melody with a full accompaniment, often with many layers at once.'],
   ['Instruments','A huge orchestra: more brass (valve horns and trumpets, trombones, tuba), harp, piccolo, cor anglais, bass clarinet and more percussion. The piano gains power and a sustaining pedal.'],
   ['Structure','Programme music: the symphonic poem and concert overture. Song cycles, character pieces and opera. Older forms are stretched.'],
   ['Dynamics','Extreme, from ppp to fff, with long crescendos and many expressive markings.']
  ],
  map:{title:'Smetana · Vltava (The Moldau)',note:'A symphonic poem: one movement that follows the river from its two springs to Prague. The river theme returns between scenes, like a refrain.',steps:[
   ['The two springs','Two flutes, then clarinets, in rippling semiquavers, with pizzicato and harp.'],
   ['The river theme','A broad melody in the violins in E minor over the flowing accompaniment.'],
   ['Forest hunt','Horn calls over the running strings.'],
   ['Peasant wedding','A polka in 2/4 with a strong, bouncy rhythm.'],
   ['Moonlight, the nymphs','Quiet, high sustained strings with flutes and harp: a calm, shimmering texture.'],
   ['River theme returns','The opening melody again.'],
   ['St John’s Rapids','Loud, agitated brass and percussion, clashing chords and fast strings.'],
   ['The river broadens','The theme returns in E major, loud and triumphant.'],
   ['Vyšehrad','A chorale-like theme in the brass as the river passes the old castle; two loud chords end the piece.']
  ]},
  people:[['Franz Schubert','1797–1828','Lieder'],['Hector Berlioz','1803–1869','Symphonie fantastique'],['Felix Mendelssohn','1809–1847','A Midsummer Night’s Dream'],['Frédéric Chopin','1810–1849','piano music'],['Richard Wagner','1813–1883','leitmotif in opera'],['Bedřich Smetana','1824–1884','Má vlast'],['P. I. Tchaikovsky','1840–1893','ballets, symphonies'],['Antonín Dvořák','1841–1904','New World Symphony']],
  answer:'The river theme returns in the major key, played loudly by the full orchestra with brass, so the music sounds triumphant compared with its first appearance in the minor.',
  rec:['era-r','Smetana, Vltava. Musopen Symphony Orchestra (CC0)']},
 words:{n:4,color:'#7a5bd0',years:'Any period, today included',short:'Music and words',focus:'Larsen · Dove · Pasek & Paul',
  look:[
   ['Voices','Soprano, alto, tenor and bass (SATB); mezzo-soprano and baritone between them. Solo, duet, choir, a cappella (unaccompanied).'],
   ['Word-setting','Syllabic (one note per syllable) or melismatic (many notes on one syllable). Word-painting makes the music do what the words say.'],
   ['Delivery','Recitative (speech-like), aria, rap, belting, falsetto, vibrato, spoken word.'],
   ['Texture','Unison, melody with accompaniment, homophonic chordal singing, overlapping polyphonic entries, call and response, descant.'],
   ['Accompaniment','Piano, orchestra or band, or none. Listen for what it adds: harmony, rhythm, a countermelody or atmosphere.'],
   ['Structure','Strophic (same music each verse), through-composed (new music throughout), verse–chorus with bridge, ABA (da capo aria).'],
   ['Studio','Double-tracking, backing vocals, layered harmonies and reverb in recorded pop and musical theatre.']
  ],
  map:{title:'Listening to any song in four passes',note:'The Cambridge starting points are Libby Larsen’s Chanting to Paradise, Jonathan Dove’s The Passing of the Year and Pasek & Paul’s A Million Dreams. Use these passes on each.',steps:[
   ['Who sings?','Voice type, solo or group, and what accompanies them.'],
   ['How are the words set?','Syllabic or melismatic. Mark one melisma.'],
   ['What is the shape?','Strophic, through-composed or verse–chorus. Note where the music repeats.'],
   ['Which word stands out?','Find a word the composer highlights and name the change: pitch, dynamics, texture or harmony.']
  ]},
  people:[['Henry Purcell','1659–1695','Dido’s Lament'],['Franz Schubert','1797–1828','Erlkönig'],['Libby Larsen','b. 1950','Chanting to Paradise'],['Jonathan Dove','b. 1959','The Passing of the Year'],['Pasek & Paul','b. 1985','A Million Dreams']],
  answer:'The word “high” is sung to a melisma that rises to the top of the soprano range, so the melody paints the meaning of the word.'},
 dance:{n:5,color:'#e0692c',years:'20th and 21st centuries',short:'Music for dance',focus:'Libertango · El Cantante · Viking Arena',
  look:[
   ['Tango','Bandoneon, violins, piano and double bass. Marcado (strongly marked beats), the habanera rhythm, sudden contrasts and expressive rubato.'],
   ['Salsa','Built on the two-bar clave. Congas, bongos, timbales, cowbell, a syncopated bass (tumbao), a repeating piano montuno, brass and call-and-response coro.'],
   ['EDM','A steady four-to-the-floor kick at about 120–150 bpm, synth riffs, loops and samples, built in layers with breakdowns, build-ups and drops.'],
   ['Rhythm','Syncopation, ostinato, cross-rhythm and a strong, danceable pulse. Name the metre and where the accents fall.'],
   ['Technology','Drum machine, sampler, sequencer, filter sweep, delay, reverb, chorus, multitracking and overdubbing.'],
   ['Structure','Repeated sections that dancers can predict: intro, verse, coro or chorus, mambo (brass) section, breakdown, drop.'],
   ['Dynamics and texture','Layers added and taken away. A thin breakdown, a thick drop.']
  ],
  map:{title:'How an EDM track builds',note:'F-777’s Viking Arena is a Cambridge starting point. Listen for the layers coming and going.',steps:[
   ['Intro','A beat and one or two layers, easy to mix from the previous track.'],
   ['Breakdown','The kick drops out and the texture thins.'],
   ['Build-up','Faster drum hits, rising pitch, a filter opening, louder: tension.'],
   ['Drop','Kick and bass return with the main riff: the release.'],
   ['Second breakdown and drop','The cycle repeats, often bigger.'],
   ['Outro','Layers leave until only the beat remains.']
  ]},
  people:[['Astor Piazzolla','1921–1992','Libertango, nuevo tango'],['Héctor Lavoe','1946–1993','El Cantante'],['F-777','b. 1989','Viking Arena']],
  answer:'The clave pattern repeats throughout in a 3–2 order, and the syncopated bass and piano montuno lock with it to drive the salsa dance rhythm.'},
 ensemble:{n:6,color:'#219a7f',years:'Traditions across the world',short:'Small ensemble',focus:'San Liu · Rāga khamāj · Wasla en sabā',
  look:[
   ['Chinese sizhu','Silk (strings) and bamboo (winds): erhu, pipa, yangqin, dizi, xiao. Pentatonic melodies shared in heterophony, each player ornamenting the same tune.'],
   ['Hindustani music','Rāga (melodic framework), tāla (rhythmic cycle), the tanpura drone, sitar or sarod for melody and tabla for rhythm. Ālāp, jor, jhālā, gat.'],
   ['Arab takht','Oud, qānūn, nāy, violin and riqq. Maqām (modes with notes between Western semitones) and īqāʿ (rhythmic cycles of dum and tak). Taqsīm is an improvised solo.'],
   ['Western chamber music','One player per part: the string quartet, the piano trio, the wind quintet, Mozart’s piano and wind quintet.'],
   ['Texture','Heterophony, drone with melody, melody with accompaniment, imitation between parts.'],
   ['Roles','Ask who carries the melody, who keeps the rhythm and who holds the drone or bass.'],
   ['Improvisation','Much of this music is made up in performance within strict rules: a rāga, a maqām or an ornamented tune.']
  ],
  map:{title:'How a Hindustani instrumental performance unfolds',note:'Ravi Shankar’s Rāga khamāj is the Cambridge starting point. The order and length can vary from one performance to the next.',steps:[
   ['Ālāp','Slow and free, with no pulse. The soloist introduces the notes and phrases of the rāga over the tanpura drone.'],
   ['Jor','A pulse appears, but still no tabla and no fixed tāla.'],
   ['Jhālā','Faster and more exciting, with rapid strokes on the drone strings.'],
   ['Gat','A fixed composition. The tabla enters and marks the tāla, and soloist and drummer trade improvisations.']
  ]},
  people:[['Ravi Shankar','1920–2012','sitar, Rāga khamāj'],['Abing (Hua Yanjun)','1893–1950','Èrquán Yìngyuè for erhu'],['Al-Kindī Ensemble','founded 1983','Wasla en sabā']],
  answer:'The tanpura holds a drone on the tonic and fifth while the sitar improvises in the rāga, and the tabla joins later to mark the tāla.'},
 screen:{n:7,color:'#3d62d6',years:'1900s to today',short:'Stage and screen',focus:'Rite of Spring · Star Wars · Gran Saga',
  look:[
   ['Leitmotif','A short idea tied to a character, place or object. It comes back changed: new harmony, tempo or instruments.'],
   ['Diegetic or not','Diegetic music is heard in the story world. Non-diegetic underscore is heard only by the audience.'],
   ['Matching the picture','Mickey-mousing follows movement exactly; a stinger is a sudden chord for a shock; an ostinato builds tension.'],
   ['Orchestration','Brass fanfares for heroes, low strings for threat, high sustained strings for wonder, solo woodwind for intimacy.'],
   ['Ballet','Music shapes movement: accents, pulse and changes of density. Stravinsky’s Rite of Spring uses irregular accents and dissonance.'],
   ['Video games','Loops for exploring, horizontal resequencing (switching sections) and vertical layering (adding layers) to follow the player.'],
   ['Your answer','Feature, evidence, effect: name the sound, say where it is, explain what it does for the scene.']
  ],
  map:{title:'Analysing a film or game cue',note:'John Williams’s Star Wars and Yoko Shimomura’s Gran Saga soundtrack are Cambridge starting points.',steps:[
   ['Watch without sound','What is happening and what mood should it have?'],
   ['Listen without picture','Name instruments, tempo, dynamics, texture and harmony.'],
   ['Put them together','Which musical feature matches which moment?'],
   ['Track a theme','Note every return of the main motif and how it changes.']
  ]},
  people:[['Igor Stravinsky','1882–1971','The Rite of Spring'],['Bernard Herrmann','1911–1975','Psycho'],['John Williams','b. 1932','Star Wars'],['Yoko Shimomura','b. 1967','Gran Saga']],
  answer:'A low string ostinato repeats under the scene while the brass gets gradually louder, which builds tension before the reveal.'}
};
const AREA_ORDER=['baroque','classical','romantic','words','dance','ensemble','screen'];

function areaExtras(l){
 const a=AREAS[l.id];
 if(!a)return '';
 const map=m=>'<section class="sr-map"><h2>'+m.title+'</h2><p class="muted">'+m.note+'</p><ol>'+m.steps.map(([h,t])=>'<li><strong>'+h+'</strong><span>'+t+'</span></li>').join('')+'</ol></section>';
 return '<section class="sr-look"><h2>What it sounds like</h2><dl>'+a.look.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl></section>'+
  (a.rec?'<section class="sr-hear"><div><h2>Hear the style</h2><p class="muted small">'+a.rec[1]+'</p></div><audio controls preload="none" src="'+SR.MEDIA+a.rec[0]+'.mp3"></audio></section>':'')+
  map(a.map)+(a.map2?map(a.map2):'')+
  '<section class="sr-people"><h2>Names to know</h2><ul>'+a.people.map(([n,d,w])=>'<li><strong>'+n+'</strong><span>'+d+'</span><em>'+w+'</em></li>').join('')+'</ul></section>'+
  '<section class="sr-answer"><h2>Write it like this</h2><p>'+a.answer+'</p><p class="small muted">Feature, where you hear it, and what it does. One clear point earns more than three adjectives.</p></section>';
}

// ------------------------------------------------------------------ periods timeline
const ERAS=[
 {id:'medieval',name:'Medieval',from:600,to:1400,color:'#8a7b62',people:'Hildegard of Bingen, Pérotin, Machaut',sound:'Plainchant (monophonic, unaccompanied Latin chant in free rhythm), early polyphony (organum), modes rather than keys, drones, troubadour songs.',inst:'Voices, recorder, shawm, lute, vielle, harp, drum.'},
 {id:'renaissance',name:'Renaissance',from:1400,to:1600,color:'#6f8a4c',people:'Josquin, Palestrina, Byrd, Tallis',sound:'Flowing polyphony for unaccompanied choir, imitation between voices, smooth stepwise lines, modal harmony moving towards major and minor. Madrigals use word-painting.',inst:'Voices a cappella, viols, lute, recorders, sackbut, cornett.'},
 {id:'baroque',name:'Baroque',from:1600,to:1750,color:AREAS.baroque.color,people:'Monteverdi, Purcell, Vivaldi, Bach, Handel',sound:'Basso continuo, terraced dynamics, ornamented melody, motor rhythms, contrapuntal textures, ritornello and fugue.',inst:'Strings, harpsichord, organ, oboe, recorder, natural trumpet.',area:'baroque'},
 {id:'classical',name:'Classical',from:1750,to:1820,color:AREAS.classical.color,people:'Haydn, Mozart, early Beethoven',sound:'Balanced phrases, clear cadences, melody and accompaniment, Alberti bass, sonata form, gradual dynamics.',inst:'Piano, clarinet joins, the standard orchestra and string quartet.',area:'classical'},
 {id:'romantic',name:'Romantic',from:1820,to:1900,color:AREAS.romantic.color,people:'Schubert, Chopin, Wagner, Smetana, Tchaikovsky',sound:'Lyrical melody, chromatic harmony, rubato, extreme dynamics, programme music and nationalism.',inst:'A large orchestra with more brass and percussion, harp, the concert piano.',area:'romantic'},
 {id:'modern',name:'20th century to now',from:1900,to:2026,color:'#3d62d6',people:'Debussy, Stravinsky, Reich, John Williams, film and game composers',sound:'Many styles at once: impressionism, atonality, irregular metres, minimalism (repetition and phasing), jazz and pop, electronic music, film and game scores.',inst:'Anything: the full orchestra, extended techniques, synthesisers, samplers and computers.',area:'screen'}
];
function timelinePage(){
 const min=600,max=2026,span=max-min;
 const band=ERAS.map(e=>'<button type="button" class="sr-era" data-era="'+e.id+'" style="--c:'+e.color+';flex:'+Math.max(9,(e.to-e.from)/span*100)+'"><strong>'+e.name+'</strong><span>'+e.from+'–'+(e.to===2026?'now':e.to)+'</span></button>').join('');
 return '<article class="inner sr-page"><a href="#home" class="small">Score Room home</a><h1>Periods of Western music</h1><p class="lede">Six periods in order, from plainchant to film scores. Pick one to see what it sounds like and who wrote it. Baroque, Classical and Romantic are Areas of study 1 to 3.</p>'+
 '<div class="sr-eras" role="group" aria-label="Periods">'+band+'</div><div id="era-detail" aria-live="polite"></div>'+
 '<section class="sr-compare"><h2>Spot the period in three questions</h2><ol><li><strong>Is there a harpsichord or organ filling in chords throughout?</strong> Probably Baroque.</li><li><strong>Are the phrases short, balanced and clearly answered, with a light, clear texture?</strong> Probably Classical.</li><li><strong>Is the orchestra big, the harmony chromatic and the tempo flexible?</strong> Probably Romantic.</li></ol><p class="small muted">Then check with one more clue each: instruments, texture and dynamics.</p></section></article>';
}
function setupTimeline(){
 const show=id=>{
  const e=ERAS.find(x=>x.id===id);
  document.querySelectorAll('.sr-era').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.era===id)));
  const a=e.area&&AREAS[e.area];
  document.querySelector('#era-detail').innerHTML='<section class="sr-era-card" style="--c:'+e.color+'"><h2>'+e.name+' <span>'+e.from+'–'+(e.to===2026?'today':e.to)+'</span></h2><dl><div><dt>What you hear</dt><dd>'+e.sound+'</dd></div><div><dt>Instruments</dt><dd>'+e.inst+'</dd></div><div><dt>Composers</dt><dd>'+e.people+'</dd></div></dl>'+
   (a&&a.rec?'<div class="sr-hear"><p class="muted small">'+a.rec[1]+'</p><audio controls preload="none" src="'+SR.MEDIA+a.rec[0]+'.mp3"></audio></div>':'')+
   (e.area?'<a class="button" href="#'+e.area+'">Open Area '+AREAS[e.area].n+': '+AREAS[e.area].short+'</a>':'')+'</section>';
 };
 document.querySelector('.sr-eras').addEventListener('click',ev=>{const b=ev.target.closest('[data-era]');if(b)show(b.dataset.era);});
 show('baroque');
}

// ------------------------------------------------------------------ world traditions
const REC={sitar:['sitar','Sitar · Imdad Khan, Rāga Sohini (1904, public domain)'],erhu:['erhu','Erhu · Abing, Èrquán Yìngyuè, played by Zhang Peijian (CC BY-SA 4.0)'],oud:['oud','Oud · Houssem Bettaibi (CC BY-SA 3.0)'],bandoneon:['bandoneon','Bandoneón · Poniol60 (CC BY-SA 3.0)']};
const WORLD=[
 {id:'india',name:'Hindustani classical music',where:'North India and Pakistan',area:'ensemble',color:'#c9682c',
  facts:[['Rāga','A melodic framework: a set of notes, how they rise (aroha) and fall (avaroha), and typical phrases. Each rāga has a mood and often a time of day.'],['Tāla','A repeating rhythmic cycle. Tīntāl has 16 beats in four groups of four. The first beat, sam, is the strongest.'],['Instruments','Sitar or sarod (plucked melody), bansuri (flute), tanpura (drone), tabla (pair of drums).'],['Shape','Ālāp, jor, jhālā, then the gat with tabla.']],
  rec:['sitar'],demos:[['yaman','Rāga Yaman over a drone','Recorded sitar notes: C D E F♯ G A B C, the sharpened fourth gives Yaman its colour.'],['teental','Tīntāl, 16 beats','Claps on beats 1, 5 and 13, a wave on 9 (khālī, the empty section).']]},
 {id:'china',name:'Chinese silk and bamboo (sizhu)',where:'Jiangnan region, around Shanghai',area:'ensemble',color:'#c33b3b',
  facts:[['Instruments','Erhu (two-string fiddle), pipa (pear-shaped lute), yangqin (hammered dulcimer), dizi (bamboo flute with a buzzing membrane), xiao (end-blown flute), sheng (mouth organ).'],['Scale','Mostly pentatonic: five notes, such as C D E G A.'],['Texture','Heterophony: everyone plays the same tune at the same time, each with their own ornaments.'],['Setting','Played in teahouses and clubs by amateur groups, often starting slowly and speeding up.']],
  rec:['erhu'],demos:[['pentatonic','The pentatonic scale','C D E G A: no semitones, so nothing clashes.'],['hetero','Heterophony','Violin and flute play the same tune; the flute adds its own ornaments.']]},
 {id:'arab',name:'Arab classical music (takht)',where:'Egypt, the Levant and beyond',area:'ensemble',color:'#1f8a83',
  facts:[['Maqām','A mode with its own notes and phrases. Some notes sit between Western semitones, such as the neutral third of maqām Rāst.'],['Īqāʿ','A rhythmic cycle of low dum and high tak strokes. Maqsūm is 8 beats: dum tak – tak dum – tak –.'],['Instruments','Oud (fretless lute), qānūn (plucked zither), nāy (reed flute), violin, riqq (tambourine).'],['Taqsīm','A solo improvisation exploring the maqām, often without a regular beat.']],
  rec:['oud'],demos:[['rast','Maqām Rāst','Guitar notes retuned: E and B are lowered by a quarter tone. Compare it with C major.'],['maqsum','Īqāʿ Maqsūm','Dum (low) and tak (high) on a frame-drum-like sound.']]},
 {id:'latin',name:'Tango and salsa',where:'Río de la Plata; Cuba, Puerto Rico and New York',area:'dance',color:'#e0692c',
  facts:[['Tango','Bandoneón, violins, piano and double bass. Marcado accents on every beat, the habanera rhythm, sharp staccato against long legato lines.'],['Salsa','Clave, congas, bongos, timbales, cowbell, tumbao bass, piano montuno, brass and a call-and-response coro.'],['Clave','A two-bar rhythm that everything fits around. 3–2 or 2–3, depending on which bar comes first.'],['Piazzolla','Nuevo tango mixed tango with jazz and classical techniques, as in Libertango.']],
  rec:['bandoneon'],demos:[['clave32','Son clave 3–2','Three strokes in the first bar, two in the second.'],['habanera','The habanera rhythm','Dotted quaver, semiquaver, quaver, quaver in 2/4.']]}
];
function worldPage(){
 return '<article class="inner sr-page"><a href="#home" class="small">Score Room home</a><h1>World traditions</h1><p class="lede">The non-Western music in Areas 5 and 6: what to listen for, real recordings, and the scales and rhythm cycles to play yourself.</p>'+
 '<nav class="sr-tabs" aria-label="Traditions">'+WORLD.map(w=>'<a data-jump href="#world-'+w.id+'" style="--c:'+w.color+'">'+w.name.split(' (')[0]+'</a>').join('')+'</nav>'+
 WORLD.map(w=>'<section class="sr-world" id="world-'+w.id+'" style="--c:'+w.color+'"><header><h2>'+w.name+'</h2><p>'+w.where+' · <a href="#'+w.area+'">Area '+AREAS[w.area].n+'</a></p></header><dl>'+w.facts.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'+
  '<div class="sr-demos">'+w.demos.map(([k,t,d])=>'<div class="sr-demo"><button type="button" data-world="'+k+'">▶ '+t+'</button><p class="small muted">'+d+'</p></div>').join('')+'</div>'+
  w.rec.map(r=>'<figure class="sr-hear"><figcaption class="small muted">'+REC[r][1]+'</figcaption><audio controls preload="none" src="'+SR.MEDIA+REC[r][0]+'.mp3"></audio></figure>').join('')+
  (w.id==='india'?'<div class="sr-cycle" id="tala" aria-hidden="true">'+Array.from({length:16},(_,i)=>'<span class="'+([0,4,12].includes(i)?'clap':i===8?'wave':'')+'">'+(i+1)+'</span>').join('')+'</div>':'')+
  '</section>').join('')+'<p class="small muted">Recordings come from Wikimedia Commons; the full credits are on the Sources page.</p></article>';
}
function worldDemo(k,btn){
 const ev=[],seq=(notes,step,inst,extra={})=>notes.forEach((m,i)=>m!=null&&ev.push({t:i*step,midi:m,dur:step*1.6,inst,...extra}));
 if(k==='yaman'){
  for(let i=0;i<14;i++)ev.push({t:i*.7,midi:i%4===0?43:48,dur:1.4,inst:'sitar',vol:.32});
  seq([60,62,64,66,67,69,71,72,71,69,67,66,64,62,60],.62,'sitar',{vol:.62});
 }else if(k==='teental'){
  const cells=[...document.querySelectorAll('#tala span')];
  for(let b=0;b<32;b++){const i=b%16;ev.push({t:b*.42,midi:76,dur:.1,inst:'woodblock',vol:[0,4,12].includes(i)?.9:i===8?.25:.45,cents:i===0?-700:i===8?-1200:0,on:()=>{cells.forEach((c,j)=>c.classList.toggle('now',j===i));}});}
  SR.play(ev,{onEnd:()=>cells.forEach(c=>c.classList.remove('now'))});return;
 }else if(k==='pentatonic'){seq([60,62,64,67,69,72,69,67,64,62,60],.42,'flute');}
 else if(k==='hetero'){
  const tune=[64,67,69,72,69,67,64,62,60,62,64,null];
  seq(tune,.5,'violin',{vol:.5});
  [[0,64],[.5,67],[.75,69],[1,69],[1.5,72],[1.75,74],[2,72],[2.5,67],[3,64],[3.25,62],[3.5,62],[4,60],[4.5,62],[4.75,64],[5,64]].forEach(([t,m])=>ev.push({t:t+.02,midi:m+12,dur:.34,inst:'flute',vol:.42}));
 }else if(k==='rast'){
  const notes=[60,62,64,65,67,69,71,72],cents=[0,0,-50,0,0,0,-50,0];
  notes.forEach((m,i)=>ev.push({t:i*.55,midi:m,dur:.9,inst:'guitar',cents:cents[i]}));
  notes.forEach((m,i)=>ev.push({t:5+i*.4,midi:m,dur:.6,inst:'guitar',vol:.45}));
 }else if(k==='maqsum'){
  const pat=['D','T',null,'T','D',null,'T',null];
  for(let r=0;r<4;r++)pat.forEach((s,i)=>s&&ev.push({t:(r*8+i)*.26,midi:76,dur:.1,inst:'woodblock',vol:s==='D'?.9:.5,cents:s==='D'?-1200:0}));
 }else if(k==='clave32'||k==='habanera'){
  const hits=k==='clave32'?[0,3,6,10,12]:[0,3,4,6];
  const len=k==='clave32'?16:8;
  for(let r=0;r<4;r++)hits.forEach(h=>ev.push({t:(r*len+h)*.17,midi:76,dur:.1,inst:k==='clave32'?'clave':'woodblock',vol:.8}));
  if(k==='habanera')for(let r=0;r<4;r++)[0,4].forEach(h=>ev.push({t:(r*8+h)*.17,midi:[43,50],dur:.3,inst:'piano',vol:.4}));
 }
 SR.play(ev);
}


// ------------------------------------------------------------------ glossary
const GLOSS=[
 ['Melody','Conjunct','Moving by step, smoothly.'],['Melody','Disjunct','Moving by leap, with wide intervals.'],['Melody','Sequence','A phrase repeated straight away at a higher or lower pitch.','sequence'],['Melody','Motif','A short musical idea that is developed.'],['Melody','Ornament','Decoration added to a note: trill, mordent, turn, acciaccatura, appoggiatura.','trill'],['Melody','Range','The distance from the lowest to the highest note.'],['Melody','Chromatic','Moving by semitones, using notes outside the key.','chromatic'],['Melody','Pentatonic','A five-note scale, such as C D E G A.','pentatonic'],['Melody','Countermelody','A second melody played against the main one.'],['Melody','Inversion','A melody turned upside down: up becomes down.'],['Melody','Imitation','One part copies another a little later.','imitation'],['Melody','Phrase','A musical sentence, often ending with a cadence.'],
 ['Harmony','Tonic','Chord I, the home chord of the key.'],['Harmony','Dominant','Chord V, built on the fifth note of the scale.'],['Harmony','Perfect cadence','V–I: sounds finished.','perfect'],['Harmony','Imperfect cadence','Ends on V: sounds unfinished, like a comma.','imperfect'],['Harmony','Plagal cadence','IV–I: the “Amen” cadence.','plagal'],['Harmony','Interrupted cadence','V–vi: a surprise ending on the minor chord.','interrupted'],['Harmony','Modulation','Changing key during a piece.'],['Harmony','Pedal','A note held or repeated in the bass while the harmony changes above.','pedal'],['Harmony','Drone','Notes (often tonic and fifth) held throughout.','drone'],['Harmony','Dissonance','Notes that clash and want to resolve.'],['Harmony','Consonance','Notes that sound stable together.'],['Harmony','Tierce de Picardie','A minor-key piece ending on a major chord.'],['Harmony','Diatonic','Using only the notes of the key.'],['Harmony','Relative minor','The minor key sharing a major key’s key signature, a minor third lower.'],['Harmony','Atonal','No key at all.'],['Harmony','Suspension','A note held over from one chord, clashing, then falling to resolve.'],
 ['Rhythm and metre','Simple time','Beats divide into two: 2/4, 3/4, 4/4.'],['Rhythm and metre','Compound time','Beats divide into three: 6/8, 9/8, 12/8.'],['Rhythm and metre','Syncopation','Accents on weak beats or off the beat.','syncopation'],['Rhythm and metre','Dotted rhythm','A long note followed by a short one, as in a dotted quaver and semiquaver.','dotted'],['Rhythm and metre','Ostinato','A short pattern repeated many times.','ostinato'],['Rhythm and metre','Anacrusis','An upbeat before the first full bar.'],['Rhythm and metre','Hemiola','Two bars of 3/4 felt as three bars of 2/4.'],['Rhythm and metre','Triplet','Three notes in the time of two.'],['Rhythm and metre','Polyrhythm','Different rhythms played together.'],['Rhythm and metre','Irregular metre','Uneven beats, such as 5/4 or 7/8.'],['Rhythm and metre','Rubato','Pushing and pulling the tempo for expression.'],['Rhythm and metre','Swing','Uneven quavers, long–short, in jazz.'],
 ['Tempo and dynamics','Largo','Very slow and broad.'],['Tempo and dynamics','Adagio','Slow.'],['Tempo and dynamics','Andante','At a walking pace.'],['Tempo and dynamics','Moderato','At a moderate speed.'],['Tempo and dynamics','Allegro','Fast and lively.'],['Tempo and dynamics','Presto','Very fast.'],['Tempo and dynamics','Accelerando','Gradually getting faster.','accel'],['Tempo and dynamics','Rallentando','Gradually getting slower.'],['Tempo and dynamics','Crescendo','Gradually getting louder.','cresc'],['Tempo and dynamics','Diminuendo','Gradually getting quieter.'],['Tempo and dynamics','Sforzando','A sudden strong accent.'],['Tempo and dynamics','Terraced dynamics','Sudden changes between loud and soft, as in Baroque music.'],
 ['Texture','Monophonic','A single melody line, with nothing else.','mono'],['Texture','Homophonic','A melody with chords that move with it.','homo'],['Texture','Polyphonic','Several independent melodies at once (contrapuntal).','poly'],['Texture','Heterophonic','Several versions of the same melody at the same time.','hetero'],['Texture','Unison','Everyone plays or sings the same notes.'],['Texture','Canon','Strict imitation: a round.','imitation'],['Texture','Antiphonal','Two groups answering each other.'],['Texture','Call and response','A leader sings or plays and a group answers.'],['Texture','Alberti bass','A broken-chord accompaniment: low, high, middle, high.','alberti'],
 ['Timbre and technique','Pizzicato','Plucking a bowed string.'],['Timbre and technique','Arco','Playing with the bow.'],['Timbre and technique','Tremolo','Rapid repetition of one note, or fast alternation of two.','tremolo'],['Timbre and technique','Vibrato','A small, fast wobble in pitch to warm the sound.'],['Timbre and technique','Glissando','A slide between two notes.'],['Timbre and technique','Con sordino','With a mute.'],['Timbre and technique','Double stopping','Playing two strings at once.'],['Timbre and technique','Staccato','Short and detached.','staccato'],['Timbre and technique','Legato','Smooth and connected.','legato'],['Timbre and technique','Falsetto','A light, high male voice above the normal range.'],['Timbre and technique','A cappella','Singing without instruments.'],['Timbre and technique','Melisma','Many notes sung to one syllable.'],
 ['Structure','Binary','AB: two sections, often both repeated.'],['Structure','Ternary','ABA: the first section returns.'],['Structure','Rondo','ABACA: a main theme alternating with episodes.'],['Structure','Theme and variations','A theme followed by changed versions of it.'],['Structure','Ritornello','A returning orchestral passage between solo episodes.'],['Structure','Sonata form','Exposition, development, recapitulation.'],['Structure','Ground bass','A repeated bass line with changing music above.'],['Structure','Strophic','The same music for every verse.'],['Structure','Through-composed','New music throughout, following the words.'],['Structure','Verse–chorus','Alternating verses and a repeated chorus, often with a bridge.'],['Structure','Minuet and trio','A dance in 3/4: minuet, contrasting trio, minuet again.'],['Structure','Coda','An ending section.'],
 ['Technology','Sampling','Reusing a recorded sound in a new piece.'],['Technology','Loop','A section repeated over and over.'],['Technology','Reverb','Echoes that make a space sound larger.'],['Technology','Delay','A distinct, timed echo.'],['Technology','Multitracking','Recording parts separately and mixing them.'],['Technology','Double-tracking','Recording the same part twice and layering it.'],['Technology','Panning','Placing a sound left or right in stereo.'],['Technology','Filter sweep','Gradually opening or closing a filter, often in a build-up.']
];
function glossaryPage(){
 const groups=[...new Set(GLOSS.map(g=>g[0]))];
 return '<article class="inner sr-page"><a href="#home" class="small">Score Room home</a><h1>Glossary</h1><p class="lede">'+GLOSS.length+' terms the exam expects you to use, grouped by element. Press ▶ to hear an example made for that term.</p>'+
 '<div class="row"><input type="search" id="gloss-search" placeholder="Find a term, e.g. ostinato" aria-label="Find a term"><span class="small muted" id="gloss-count" aria-live="polite"></span></div>'+
 '<nav class="sr-tabs" aria-label="Elements">'+groups.map(g=>'<a href="#gl-'+g.replace(/\W+/g,'-')+'" data-jump>'+g+'</a>').join('')+'</nav>'+
 groups.map(g=>'<section class="sr-gloss" id="gl-'+g.replace(/\W+/g,'-')+'"><h2>'+g+'</h2><dl>'+GLOSS.filter(x=>x[0]===g).map(([,t,d,h])=>'<div data-term="'+(t+' '+d).toLowerCase()+'"><dt>'+t+(h?' <button type="button" class="sr-mini" data-hear="'+h+'" aria-label="Hear '+t+'">▶</button>':'')+'</dt><dd>'+d+'</dd></div>').join('')+'</dl></section>').join('')+'</article>';
}
// Examples for terms, made from recorded notes. Also used by the ear gym.
function hearTerm(k){
 const ev=[],add=(t,midi,dur=.45,inst='piano',vol=.55,extra={})=>ev.push({t,midi,dur,inst,vol,...extra});
 const line=(notes,step,inst='piano',t0=0,dur)=>notes.forEach((m,i)=>m!=null&&add(t0+i*step,m,dur||step*1.1,inst));
 switch(k){
  case 'sequence':line([60,62,64,60,62,64,65,62,64,65,67,64],.3);break;
  case 'trill':line([67],.6);for(let i=0;i<14;i++)add(.6+i*.08,i%2?69:67,.1);line([67],.6,'piano',1.75,1);break;
  case 'chromatic':line([60,61,62,63,64,65,66,67,68,69,70,71,72],.2);break;
  case 'pentatonic':line([60,62,64,67,69,72,69,67,64,62,60],.3,'flute');break;
  case 'imitation':line([60,64,67,65,64,62,60,null],.35,'piano');line([67,71,74,72,71,69,67],.35,'violin',1.4);break;
  case 'perfect':add(0,[48,64,67,72],1);add(1.1,[43,62,67,71],1);add(2.2,[48,64,67,72],1.6);break;
  case 'imperfect':add(0,[48,64,67,72],1);add(1.1,[41,65,69,72],1);add(2.2,[43,62,67,71],1.6);break;
  case 'plagal':add(0,[48,64,67,72],1);add(1.1,[41,65,69,72],1);add(2.2,[48,64,67,72],1.6);break;
  case 'interrupted':add(0,[48,64,67,72],1);add(1.1,[43,62,67,71],1);add(2.2,[45,64,69,72],1.6);break;
  case 'pedal':[[60,64,67],[60,65,69],[59,62,67],[60,64,67]].forEach((c,i)=>{add(i*.9,c,.9);add(i*.9,36,.9,'piano',.4);add(i*.9+.45,36,.45,'piano',.35);});break;
  case 'drone':add(0,[48,55],4.2,'cello',.4);line([67,69,67,64,62,64,67,69,72,69,67],.36,'flute');break;
  case 'syncopation':for(let b=0;b<8;b++)add(b*.4,76,.08,'woodblock',.5);[0,.6,1.2,1.6,2.2,2.8].forEach(t=>add(t,[60,64,67],.25));break;
  case 'dotted':[0,.45,.6,1.05,1.2,1.65,1.8].forEach((t,i)=>add(t,[60,64,67,65,64,62,60][i],.3));break;
  case 'ostinato':for(let r=0;r<4;r++)line([48,55,52,55],.25,'piano',r*1);line([72,71,72,74,76,null,74,72],.5,'flute',.5);break;
  case 'accel':{let t=0,s=.5;for(let i=0;i<16;i++){add(t,i%4?64:60,.2);t+=s;s*=.9;}}break;
  case 'cresc':for(let i=0;i<12;i++)add(i*.3,[60,64,67][i%3],.3,'piano',.08+i*.05);break;
  case 'mono':line([62,64,65,67,69,67,65,64,62],.36,'flute');break;
  case 'homo':[[60,64,67,72],[62,65,69,74],[64,67,72,76],[60,65,69,77],[62,67,71,79],[60,64,67,72]].forEach((c,i)=>add(i*.55,c,.6));break;
  case 'poly':line([72,71,69,67,65,67,69,71,72],.4,'flute');line([48,50,52,53,55,57,55,53,52,50,48],.33,'cello');break;
  case 'hetero':line([64,67,69,72,69,67,64,62],.45,'violin');[[0,76],[.45,79],[.67,81],[.9,81],[1.35,84],[1.57,86],[1.8,84],[2.25,79],[2.7,76],[2.92,74],[3.15,74]].forEach(([t,m])=>add(t,m,.3,'flute',.4));break;
  case 'alberti':for(let r=0;r<2;r++)[[48,55,52,55],[48,57,53,57],[47,55,50,55],[48,55,52,55]].forEach((p,i)=>line(p,.18,'piano',r*2.88+i*.72));line([72,74,76,77,79,null,77,76,74,72],.58,'piano',0);break;
  case 'tremolo':for(let i=0;i<24;i++)add(i*.08,64,.1,'violin',.4);break;
  case 'staccato':line([60,62,64,65,67],.3,'piano',0,.09);break;
  case 'legato':line([60,62,64,65,67],.3,'violin',0,.42);break;
 }
 SR.play(ev);
}
function setupGlossary(){
 const input=document.querySelector('#gloss-search'),count=document.querySelector('#gloss-count');
 const filter=()=>{
  const q=input.value.trim().toLowerCase();let n=0;
  document.querySelectorAll('[data-term]').forEach(d=>{const ok=!q||d.dataset.term.includes(q);d.hidden=!ok;n+=ok;});
  document.querySelectorAll('.sr-gloss').forEach(s=>s.hidden=!s.querySelector('[data-term]:not([hidden])'));
  count.textContent=q?n+' found':'';
 };
 input.addEventListener('input',filter);
}
// One listener for the whole site: example buttons and in-page jumps (which must not change the route).
document.querySelector('main').addEventListener('click',e=>{
 const h=e.target.closest('[data-hear]');if(h)hearTerm(h.dataset.hear);
 const w=e.target.closest('[data-world]');if(w)worldDemo(w.dataset.world,w);
 const j=e.target.closest('[data-jump]');if(j){e.preventDefault();document.querySelector(j.getAttribute('href'))?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
});

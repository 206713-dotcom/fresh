// Extracts and questions for Listening practice (listening.js). Original questions in the style of Paper 1.
// area: 1–7. context: what the paper tells you before you listen. piece/about/credit: shown after marking.
// Audio: yt (YouTube id) or rec (a file in the media repo), played from start to end (seconds), up to `plays` times.
// Question types: mc {opts, a}, short {accept: groups of words, one mark per group found; ms: mark scheme},
// desc {keys: one group of words per mark-scheme point; ms; model}. score: printed music shown with the question.
const LP_EXTRACTS=[
 {area:1,context:'A Baroque concerto grosso for strings and continuo',piece:'Corelli · Concerto Grosso in G minor, Op. 6 No. 8 ‘Christmas Concerto’, opening (Vivace – Grave)',
  about:'Wider listening for Area 1. A short, loud Vivace leads straight into a slow Grave built from chains of suspensions over the continuo.',
  yt:'e68h3Qwm2OA',start:15,end:89,plays:4,credit:'hr-Sinfonieorchester (Frankfurt Radio Symphony), on YouTube',
  questions:[
   {t:'mc',q:'Which kind of ensemble is playing?',opts:['String quartet','Strings with basso continuo','Symphony orchestra with brass','Wind quintet'],a:1,m:1,why:'A Baroque concerto grosso uses strings, divided into concertino and ripieno, over a continuo.'},
   {t:'short',q:'Name a keyboard instrument that could be playing the continuo.',accept:[['harpsichord','organ']],ms:['Harpsichord or organ (1)'],m:1},
   {t:'mc',q:'How does the tempo change after the short opening section?',opts:['It becomes much faster','It becomes much slower','It stays the same','It gradually accelerates'],a:1,m:1,why:'The brisk Vivace gives way to a slow Grave.'},
   {t:'short',q:'In the slow section, notes are held over into the next chord, where they clash before resolving. Name this device and say how the clash resolves.',accept:[['suspension'],['down','step','fall','resolv']],ms:['Suspension(s) (1)','The held note falls by step to a consonant note (1)'],m:2},
   {t:'mc',q:'Which word best describes the texture of the slow section?',opts:['Monophonic','Homophonic, in sustained chords','Heterophonic','Unison'],a:1,m:1},
   {t:'mc',q:'Who composed this music?',opts:['Corelli','Mozart','Smetana','Piazzolla'],a:0,m:1},
   {t:'short',q:'Give two features of this extract that are typical of Baroque music.',accept:[['continuo','harpsichord','organ','figured bass'],['suspension'],['terraced','sudden change'],['concerto grosso','concertino','ripieno'],['strings only','string orchestra','strings'],['sequence'],['ornament','trill']],ms:['Basso continuo / harpsichord or organ chords','Suspensions','Terraced dynamics','Concerto grosso forces (concertino and ripieno)','A string-based ensemble','Sequences','Ornaments such as trills at cadences','Any two (1 each)'],m:2}
  ]},
 {area:2,context:'A Classical chamber work for three players',piece:'Haydn · Piano Trio No. 39 in G, Hob. XV:25 ‘Gypsy’, movement 3 (Rondo all’Ongarese: Presto)',
  about:'Wider listening for Area 2. A fast rondo in a Hungarian Roma (“all’Ongarese”) style. The piano leads, the violin often doubles the melody and the cello supports the bass.',
  yt:'kYQQcRrD65c',start:0,end:60,plays:3,credit:'Trio Wanderer (harmonia mundi), on YouTube',
  questions:[
   {t:'mc',q:'Which ensemble is playing?',opts:['Piano trio','String quartet','Wind quintet','Concerto grosso'],a:0,m:1,why:'Piano, violin and cello.'},
   {t:'mc',q:'Which tempo marking fits this extract?',opts:['Adagio','Andante','Presto','Largo'],a:2,m:1},
   {t:'mc',q:'What is the metre?',opts:['Duple','Triple','Irregular (5/4)','Compound triple (9/8)'],a:0,m:1},
   {t:'short',q:'The printed music shows the key signature and the notes of the opening tonic chord. Name the key.',score:{clef:'treble',key:1,notes:[67,71,74,79]},accept:[['g major','g maj']],ms:['G major (1)'],m:1},
   {t:'mc',q:'The opening theme keeps returning between contrasting sections. Name the structure.',opts:['Binary','Rondo','Strophic','Ritornello'],a:1,m:1},
   {t:'short',q:'Describe the texture at the start. Give two details.',accept:[['homophon','melody and accompaniment','melody with accompaniment','accompanied'],['piano'],['doubl','octave','violin plays the tune','violin plays the melody']],ms:['Melody and accompaniment / homophonic (1)','The piano carries the melody (1)','The violin doubles the melody (or the cello doubles the bass) (1)','Any two'],m:2},
   {t:'mc',q:'In which period was this music written?',opts:['Baroque','Classical','Romantic','Twentieth century'],a:1,m:1},
   {t:'mc',q:'This movement imitates the style of which music?',opts:['Hungarian Roma dance music','Chinese silk and bamboo music','Argentine tango','Arab takht music'],a:0,m:1,why:'“All’Ongarese” means in the Hungarian style.'}
  ]},
 {area:3,context:'A Romantic concert overture for orchestra',piece:'Mendelssohn · A Midsummer Night’s Dream overture, Op. 21, opening',
  about:'Wider listening for Area 3. Four sustained wind chords open a door into fairyland, then divided violins scurry very quietly and very fast in E minor.',
  yt:'43GQAj8Mg00',start:0,end:60,plays:3,credit:'London Symphony Orchestra, Claudio Abbado (Deutsche Grammophon), on YouTube',
  questions:[
   {t:'mc',q:'Which instruments play the sustained chords at the very start?',opts:['Woodwind (with horns)','Strings','Brass and percussion','Piano'],a:0,m:1},
   {t:'mc',q:'What is the dynamic when the fast string music begins?',opts:['ff','mf','pp','sfz'],a:2,m:1},
   {t:'short',q:'Describe the articulation of the fast string notes.',accept:[['staccato','short','detached','spiccato']],ms:['Staccato / short and detached (1)'],m:1},
   {t:'mc',q:'The opening chords are major. What happens to the tonality when the fast music starts?',opts:['It stays major','It changes to minor','It becomes atonal','It modulates to the dominant major'],a:1,m:1},
   {t:'short',q:'This overture depicts the fairies of Shakespeare’s play. Give the term for instrumental music that depicts a story or scene, and one feature of the extract that suggests fairies.',accept:[['programme','program'],['quiet','pp','pianissimo','staccato','fast','high','light','delicate','scurry']],ms:['Programme music (1)','Very quiet, very fast, high, light staccato strings (1)'],m:2},
   {t:'mc',q:'Which word describes the texture of the opening chords?',opts:['Homophonic (chordal)','Polyphonic','Monophonic','Heterophonic'],a:0,m:1},
   {t:'mc',q:'Which tempo marking fits the fast music?',opts:['Adagio','Allegro','Largo','Andante'],a:1,m:1},
   {t:'mc',q:'Who composed this music?',opts:['Mendelssohn','Handel','Haydn','John Williams'],a:0,m:1}
  ]},
 {area:4,context:'A song from a film musical',piece:'Pasek and Paul · A Million Dreams, from The Greatest Showman',
  about:'Starting point for Area 4. A solo voice over piano grows into a full band and orchestral arrangement as the young P. T. Barnum sings about his dreams.',
  yt:'pSQk-4fddDI',start:0,end:75,plays:3,credit:'The Greatest Showman Cast (Atlantic Records), on YouTube',
  questions:[
   {t:'mc',q:'Which instrument accompanies the voice at the start?',opts:['Piano','Harpsichord','Bandoneón','Sitar'],a:0,m:1},
   {t:'mc',q:'Who sings at the start?',opts:['A solo voice','An SATB choir','A rapper','An a cappella group'],a:0,m:1},
   {t:'short',q:'Is the word-setting mostly syllabic or melismatic?',accept:[['syllabic']],ms:['Syllabic (1)'],m:1},
   {t:'mc',q:'What kind of song is this?',opts:['A song from a musical','An art song','A Baroque cantata','A silk and bamboo piece'],a:0,m:1},
   {t:'short',q:'Describe two ways the accompaniment changes as the song continues.',accept:[['more instruments','strings','drums','orchestra','band','fuller','thicker','layer'],['louder','crescendo','dynamic','build']],ms:['More instruments join / the texture thickens (1)','It gets louder / builds (1)'],m:2},
   {t:'mc',q:'Which section of a song contains its title words and returns several times?',opts:['Chorus','Bridge','Intro','Outro'],a:0,m:1},
   {t:'mc',q:'Which structure is this song most likely to use?',opts:['Verse–chorus','Strophic hymn','Rondo','Ritornello'],a:0,m:1}
  ]},
 {area:5,context:'Tango: nuevo tango',piece:'Astor Piazzolla · Libertango',
  about:'Starting point for Area 5. A driving ostinato grouped 3+3+2 runs under a melody of long notes: tango rhythm with jazz and classical influences.',
  yt:'8UNtQpMMSEM',start:0,end:70,plays:4,credit:'Astor Piazzolla, 1974 recording (Astor Piazzolla Oficial), on YouTube',
  questions:[
   {t:'mc',q:'Which instrument, characteristic of tango, is heard in this extract?',opts:['Bandoneón','Sitar','Harpsichord','Erhu'],a:0,m:1},
   {t:'short',q:'Describe the accompaniment rhythm. Give two details.',accept:[['ostinato','repeated','riff','loop'],['3+3+2','3 3 2','332','syncopat','accent','off the beat','off-beat']],ms:['A repeated pattern / ostinato (1)','Syncopated, grouped 3+3+2 (1)'],m:2},
   {t:'mc',q:'What is the metre?',opts:['Quadruple','Triple','Irregular (5/4)','Compound duple (6/8)'],a:0,m:1},
   {t:'mc',q:'Which style is this?',opts:['Nuevo tango','Salsa','EDM','A Baroque concerto'],a:0,m:1},
   {t:'short',q:'Name the device used by the repeated accompaniment pattern.',accept:[['ostinato','riff']],ms:['Ostinato (or riff) (1)'],m:1},
   {t:'mc',q:'How does the main melody mostly move?',opts:['In long, sustained notes','In constant semiquavers','In rap','In long melismas on one syllable'],a:0,m:1},
   {t:'short',q:'Give two features of tango heard in this extract.',accept:[['bandone'],['syncopat','3+3+2','accent'],['staccato'],['minor'],['ostinato'],['piano','double bass','violin','guitar']],ms:['Bandoneón','Syncopated / accented rhythm','Staccato articulation','Minor key','Ostinato','Instruments of the tango band such as piano, bass, violin','Any two (1 each)'],m:2}
  ]},
 {area:6,context:'Hindustani classical music',piece:'Ravi Shankar · Rāga Khamāj',
  about:'Starting point for Area 6. Sitar improvisation within a rāga, over the tanpura drone.',
  yt:'jZtlczq3yEs',start:0,end:75,plays:3,credit:'Ravi Shankar with Alla Rakha, 1967 (Warner Classics), on YouTube',
  questions:[
   {t:'desc',q:'Describe the features of this music. Refer to the instruments, melody, rhythm and structure.',m:8,
    ms:['Sitar plays the melody','A drone (tanpura) is held throughout','The melody is based on a rāga','It is improvised','It slides and bends between notes (mīnd)','Ornamented, decorated melody','Sympathetic strings ring and resonate','Describes the rhythm accurately: a free, unmetred ālāp, or a tāla played by the tabla','Names the section accurately: ālāp, jōr, gat or jhālā','Changes during the extract, e.g. the range widens or the music speeds up','Context: Hindustani (North Indian) classical music'],
    keys:[['sitar'],['drone','tanpura'],['raga'],['improvis'],['bend','slide','glissando','mind','portamento'],['ornament','decorat'],['sympathetic','resonan','ring'],['free','no pulse','unmetred','unmeasured','no beat','tala','tabla','rhythmic cycle'],['alap','jor','gat','jhala'],['range','faster','speed','builds','gradually'],['hindustani','north india','indian']],
    model:'A sitar plays an improvised melody based on a rāga, with a tanpura drone underneath. The melody slides and bends between notes and is decorated with ornaments, and the sympathetic strings ring on after each note. The rhythm (ālāp: free, with no regular pulse and no tabla; or gat: with tabla in a tāla). The music gradually explores a wider range.'}
  ]},
 {area:7,context:'Film music: an orchestral main title',piece:'John Williams · Star Wars, Main Title',
  about:'Starting point for Area 7. A brass fanfare theme in B♭ major, with triplet pick-ups and a rising perfect 5th, becomes the hero’s leitmotif.',
  yt:'e9lapdvLSGw',start:0,end:50,plays:3,credit:'John Williams, London Symphony Orchestra, 1977 soundtrack, on YouTube',
  questions:[
   {t:'mc',q:'Which family plays the main melody?',opts:['Brass','Woodwind','Strings','Percussion'],a:0,m:1},
   {t:'mc',q:'What is the dynamic at the start?',opts:['ff','pp','mp','p'],a:0,m:1},
   {t:'short',q:'The printed notes are the first two main notes of the theme. Name the interval.',score:{clef:'treble',notes:[70,77],flats:true},accept:[['perfect 5','perfect fifth','p5']],ms:['Perfect 5th (1)'],m:1},
   {t:'short',q:'Name the rhythmic grouping of the short notes that lead into the main notes.',accept:[['triplet']],ms:['Triplets (1)'],m:1},
   {t:'mc',q:'This theme returns whenever the hero appears. What is a theme like this called?',opts:['Leitmotif','Ritornello','Riff','Tāla'],a:0,m:1},
   {t:'mc',q:'What is the tonality?',opts:['Major','Minor','Atonal','Pentatonic'],a:0,m:1},
   {t:'short',q:'Give two ways the music creates a heroic, exciting mood.',accept:[['brass','trumpet'],['loud','ff','forte','fortissimo'],['fanfare'],['major'],['fast','march'],['leap','fifth'],['dotted','triplet'],['timpani','percussion','cymbal'],['full orchestra','tutti']],ms:['Brass / trumpets lead','Loud (ff)','Fanfare-like theme','Major key','March-like, quick tempo','Bold leaps such as the rising 5th','Triplets and dotted rhythms','Timpani and cymbals / full orchestra','Any two (1 each)'],m:2},
   {t:'mc',q:'Who composed this music?',opts:['John Williams','Stravinsky','Corelli','Smetana'],a:0,m:1}
  ]},
 {area:7,context:'Ballet music: the opening of a ballet',piece:'Stravinsky · The Rite of Spring, Introduction',
  about:'Starting point for Area 7. A solo bassoon, very high in its range, opens the ballet. Other woodwind lines gradually pile up into a dense, dissonant polyphony.',
  yt:'oVjftpDZTf8',start:0,end:75,plays:4,credit:'Columbia Symphony Orchestra, conducted by Stravinsky, on YouTube',
  questions:[
   {t:'mc',q:'Which instrument plays the solo at the very start?',opts:['Bassoon','Oboe','Trumpet','Violin'],a:0,m:1},
   {t:'short',q:'Describe the register of the opening solo for this instrument.',accept:[['high','top']],ms:['Very high (1)'],m:1},
   {t:'mc',q:'What is the texture at the very start?',opts:['Monophonic','Homophonic','Heterophonic','Antiphonal'],a:0,m:1},
   {t:'short',q:'Describe two ways the texture changes as the extract continues.',accept:[['more instruments','other instruments','woodwind','join','layer','thicker','dense','fuller'],['polyphon','contrapunt','overlap','independent','different lines','different melodies']],ms:['More instruments (mainly woodwind) join, so it gets thicker (1)','Independent lines overlap: polyphonic (1)'],m:2},
   {t:'mc',q:'How would you describe the tempo at the start?',opts:['Free, with pauses and rubato','A strict march','A steady dance at 128 BPM','Swung'],a:0,m:1},
   {t:'mc',q:'How does the harmony sound as the lines pile up?',opts:['Dissonant','Consonant and diatonic','Only perfect cadences','There is no harmony at all'],a:0,m:1},
   {t:'mc',q:'What was this music written for?',opts:['A ballet','A film','A video game','An opera'],a:0,m:1},
   {t:'mc',q:'Who composed this music?',opts:['Stravinsky','Vivaldi','Haydn','Pasek and Paul'],a:0,m:1}
  ]},
 {area:5,context:'Salsa',piece:'Héctor Lavoe · El Cantante',
  about:'Starting point for Area 5. New York salsa: a brass section, Latin percussion locked to the clave, piano montuno and a lead singer answered by the coro.',
  yt:'1yfDOF3p_rs',start:0,end:75,plays:3,credit:'Héctor Lavoe, Comedia (1978, remastered), on YouTube',
  questions:[
   {t:'mc',q:'Which instruments form the brass section?',opts:['Trumpets and trombones','Horns and tubas','Bandoneóns','Saxophones only'],a:0,m:1},
   {t:'short',q:'Name two Latin percussion instruments you can hear.',accept:[['conga'],['bongo'],['timbale'],['clave'],['cowbell','bell'],['maraca'],['guiro']],ms:['Any two of congas, bongos, timbales, claves, cowbell, maracas, güiro (1 each)'],m:2},
   {t:'mc',q:'Which two-bar rhythmic pattern organises every part of salsa?',opts:['Clave','Habanera','Tīntāl','Maqsūm'],a:0,m:1},
   {t:'mc',q:'What is the metre?',opts:['Quadruple','Triple','Compound triple','Irregular'],a:0,m:1},
   {t:'short',q:'Describe two features of the rhythm.',accept:[['syncopat','off the beat','off-beat','anticipat'],['clave'],['polyrhythm','layers','interlock'],['fast','dance']],ms:['Syncopated (1)','Fits the clave (1)','Several percussion patterns layered: polyrhythm (1)','Fast dance tempo (1)','Any two'],m:2},
   {t:'mc',q:'In salsa, how does the coro usually answer the lead singer?',opts:['Call and response','Antiphonal choirs of SATB','Rap','Melisma'],a:0,m:1}
  ]},
 {area:6,context:'Chinese silk and bamboo (Jiangnan sizhu)',piece:'San Liu (Three Six), Shanghai Chinese Orchestra',
  about:'Starting point for Area 6. A shared pentatonic melody decorated differently by each instrument at the same time.',
  yt:'j7-N-VFDm8A',start:0,end:70,plays:3,credit:'Shanghai Chinese Orchestra (China Record Corporation), on YouTube',
  questions:[
   {t:'short',q:'Name two instruments you can hear.',accept:[['erhu'],['dizi','flute'],['pipa','lute'],['yangqin','dulcimer'],['sheng'],['xiao'],['zheng'],['sanxian']],ms:['Any two of erhu, dizi, pipa, yangqin, sheng, xiao, zheng, sanxian (1 each)'],m:2},
   {t:'mc',q:'What is the texture?',opts:['Heterophonic','Homophonic','Monophonic','Antiphonal'],a:0,m:1,why:'Each instrument decorates the same melody differently at the same time.'},
   {t:'mc',q:'Which scale is the melody mostly built on?',opts:['Pentatonic','Chromatic','Harmonic minor','Maqām with quarter-tones'],a:0,m:1},
   {t:'mc',q:'What does “silk and bamboo” refer to?',opts:['Strings and wind instruments','Drums and bells','Voices and strings','Keyboards and brass'],a:0,m:1},
   {t:'short',q:'Comment on the context in which this music is usually performed.',accept:[['teahouse','tea house','club','amateur','social','gathering','informal','friends']],ms:['Informally, by amateur clubs in teahouses and at social gatherings, for enjoyment (1)'],m:1}
  ]},
 // Shorter extracts from openly licensed recordings in the media repo, for area practice.
 {area:1,context:'Baroque keyboard music in the style of a concerto',piece:'J. S. Bach · Italian Concerto in F, BWV 971, movement 1',
  about:'Bach imitates a concerto on one harpsichord: full passages stand for the tutti and lighter ones for the soloist.',
  rec:'era-b',start:0,end:48,plays:3,credit:'Martha Goldstein (CC BY-SA 2.0), via Wikimedia Commons',
  questions:[
   {t:'short',q:'Name the instrument.',accept:[['harpsichord']],ms:['Harpsichord (1)'],m:1},
   {t:'mc',q:'Why can this instrument not play a gradual crescendo?',opts:['Its strings are plucked, so touch cannot change the loudness','It has no strings','It can only play one note at a time','Crescendo had not been invented'],a:0,m:1},
   {t:'mc',q:'Which word describes the rhythm?',opts:['A constant, driving pulse','Free, with no pulse','Swung','Rubato throughout'],a:0,m:1},
   {t:'short',q:'Explain how one player suggests the contrast of a concerto. Give two details.',accept:[['full','thick','chords','tutti','loud'],['thin','light','solo','quiet','single line']],ms:['Fuller, thicker, louder passages suggest the tutti (1)','Thinner, lighter passages suggest the soloist (1)'],m:2},
   {t:'mc',q:'In which period was this written?',opts:['Baroque','Classical','Romantic','Twentieth century'],a:0,m:1}
  ]},
 {area:2,context:'A Classical serenade for strings',piece:'Mozart · Eine kleine Nachtmusik, K. 525, movement 1',
  about:'A string serenade whose opening rises up a broken chord in unison, then answers with balanced, lighter phrases.',
  rec:'era-c',start:0,end:48,plays:3,credit:'Advent Chamber Orchestra (CC BY-SA 2.0), via Wikimedia Commons',
  questions:[
   {t:'mc',q:'Which family plays?',opts:['Strings','Brass','Woodwind','Keyboard'],a:0,m:1},
   {t:'mc',q:'How does the opening melody move?',opts:['Up a broken chord','Down a chromatic scale','By step in a narrow range','It stays on one note'],a:0,m:1},
   {t:'mc',q:'What is the texture of the very first bars?',opts:['Unison / octaves','Heterophonic','Polyphonic','Antiphonal'],a:0,m:1},
   {t:'mc',q:'What is the tonality?',opts:['Major','Minor','Modal','Atonal'],a:0,m:1},
   {t:'short',q:'Give two features that show this is Classical music.',accept:[['balanced','phrase','question','answer'],['cadence'],['melody and accompaniment','homophon'],['major'],['diatonic','simple harmony'],['crescendo','diminuendo','dynamic contrast']],ms:['Balanced phrases (question and answer)','Clear cadences','Melody and accompaniment','Major key, diatonic harmony','Graded dynamics','Any two (1 each)'],m:2}
  ]},
 {area:3,context:'A Romantic symphonic poem',piece:'Smetana · Vltava from Má vlast (focus work)',
  about:'The focus work for Area 3 (the exam uses related works, not this one). Two springs become the broad river theme.',
  rec:'era-r',start:0,end:52,plays:3,credit:'Musopen Symphony Orchestra (CC0), via Wikimedia Commons',
  questions:[
   {t:'mc',q:'Which family plays the flowing opening figures?',opts:['Woodwind (flutes, then clarinets)','Brass','Percussion','Voices'],a:0,m:1},
   {t:'short',q:'Name the plucked technique heard in the strings under the flowing figures.',accept:[['pizzicato']],ms:['Pizzicato (1)'],m:1},
   {t:'mc',q:'Which term describes music that depicts a scene, here a river?',opts:['Programme music','Absolute music','Ritornello','Strophic song'],a:0,m:1},
   {t:'short',q:'Describe how the orchestration makes the river grow. Give two details.',accept:[['more instruments','join','thicker','fuller','layer'],['louder','crescendo'],['lower','range','register'],['strings','violins']],ms:['More instruments join / thicker texture (1)','Gets louder (1)','The range widens / lower instruments join (1)','The strings take over the broad melody (1)','Any two'],m:2},
   {t:'mc',q:'Which trend of Romantic music does this piece show?',opts:['Expressing national identity','Basso continuo','Terraced dynamics','Sonata form for chamber groups'],a:0,m:1}
  ]}
];
// The full paper: eight extracts, at least one from each area, one descriptive, 70 marks.
const LP_PAPER=[0,1,2,3,4,5,6,7];

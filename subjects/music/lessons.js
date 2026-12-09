const sources = {
 cam:['Cambridge Music 0410 syllabus, 2026–2028','https://www.cambridgeinternational.org/Images/694052-2026-2028-syllabus.pdf'],
 update:['Cambridge syllabus update','https://www.cambridgeinternational.org/Images/734068-2026-2028-syllabus-update.pdf'],
 papers:['Cambridge specimen paper, insert, audio and mark scheme','https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-music-0410/past-papers/#specimen-exams'],
 specimen:['Official Paper 1 specimen question paper','https://www.cambridgeinternational.org/Images/696472-2026-specimen-paper-1.pdf'],
 theory:['University of Nebraska · Open Music Theory','https://pressbooks.nebraska.edu/openmusictheory/part/fundamentals/'],
 orchestra:['Philharmonia · Instrument demonstrations','https://philharmonia.co.uk/resources/instruments/'],
 spring:['W. W. Norton · Spring interactive listening guide','https://ilg.wwnorton.com/v2/enjmusic5ess/vivaldiseasonsspring_ee4/interact'],
 handel:['Handel score · IMSLP','https://imslp.org/wiki/Concerto_Grosso_in_D_major%2C_HWV_323_%28Handel%2C_George_Frideric%29'],
 handelAudio:['Handel recording · Pentatone','https://www.pentatonemusic.com/product/handel-concerti-grossi-op-6-part-1/'],
 mozart:['Hong Kong Philharmonic · Mozart programme notes','https://www.hkphil.org/f/concert/25260/2425w14b-FujitaWinds-web.pdf'],
 mozartAudio:['Vancouver Symphony Orchestra · Mozart performance','https://www.youtube.com/watch?v=3aBh1VIJIfo'],
 river:['CUNY · Vltava listening guide','https://pressbooks.cuny.edu/understandingmusicbmcc/chapter/11-music-of-bedrich-smetana/'],
 riverAudio:['Czech Philharmonic · Vltava performance','https://www.youtube.com/watch?v=fiOGCwZGgXY'],
 tango:['Smithsonian Folkways · Tango teaching guide','https://folkways.si.edu/dance-traditions-argentina/chacarera-tango/music/tools-for-teaching/smithsonian'],
 china:['The Metropolitan Museum of Art · Music and Art of China','https://www.metmuseum.org/pt/essays/music-and-art-of-china'],
 maqam:['MaqamWorld · Hear īqāʿ Maqṣūm','https://maqamworld.com/en/iqaa/maqsum.php']
};
const lessons = [];
function chapter(id, group, title, intro, cards, practice, refs, widget='') {
 lessons.push({id,group,title,intro,cards,practice,refs,widget});
}
// Theory chapters follow the order of the syllabus subject content (0410, 2026–2028): Melody, Scales and modes,
// Rhythm and metre, Tempo, Tonality, Harmony, Texture, Musical devices, Dynamics, Articulation and ornaments,
// Instruments, Techniques and word-setting, Structure, Music technology, Notation.
// A card body is a list of paragraphs; every syllabus term is defined where it first appears.
chapter('melody','Theory essentials','Melody, scales & modes','Describe how a tune moves, how it is shaped into phrases and which scale or mode it is built from.',[
 ['Melodic movement',[
  'Ascending means the melody moves up in pitch. Descending means it moves down.',
  'By step (conjunct) means each note moves to the next note of the scale. In leaps (disjunct) means the melody jumps over notes. Name the size of a big leap if you can, e.g. “a leap of an octave”.',
  'Scalic means the melody runs up or down a scale, note after note.',
  'Broken chord means the notes of one chord are played one after another instead of together. An arpeggio is a broken chord played in order, up or down, often across more than one octave.',
  'Range is the distance from the lowest to the highest note of a melody. Describe it as narrow or wide, or give the interval, e.g. “a range of a tenth”.'
 ]],
 ['Phrases, hooks and themes',[
  'A phrase is a musical sentence, usually ending with a cadence. Classical phrases are often four bars long and come in balanced pairs: a question phrase answered by an answer phrase.',
  'A countermelody is a second, less important tune heard at the same time as the main melody.',
  'A fanfare is a short, bold melody for brass (often trumpets), built from the notes of a major chord with dotted rhythms, used to announce or celebrate.',
  'A hook is a short, catchy phrase in a pop song, usually in the chorus, that makes the song memorable. A riff is a short repeated pattern in pop, rock or jazz (see Texture & devices).',
  'A leitmotif is a short recurring musical idea linked to a character, object, place or emotion. It returns, often changed, as the story develops, e.g. the character themes in John Williams’ Star Wars.',
  'Improvisation is music made up on the spot during a performance, usually within agreed rules such as a chord pattern, a rāga or a maqām. It is central to jazz, salsa solos, Hindustani music and the Arabic taqsīm.'
 ]],
 ['Major, minor and chromatic scales',[
  'A major scale follows the pattern tone–tone–semitone–tone–tone–tone–semitone (T T S T T T S). It usually sounds bright.',
  'A natural minor scale follows T S T T S T T. The harmonic minor raises the 7th note to make a leading note, leaving a wide step (an augmented 2nd) between notes 6 and 7. The melodic minor raises the 6th and 7th going up and uses the natural minor coming down.',
  'The scale degrees are named tonic (1), supertonic (2), mediant (3), subdominant (4), dominant (5), submediant (6) and leading note (7).',
  'A chromatic scale moves up or down entirely in semitones, using all twelve notes. Chromatic passages sound colourful or tense.'
 ]],
 ['Modes and pentatonic scales',[
  'Modal music is built on a mode rather than a major or minor scale. On the white notes, Dorian runs D–D, Phrygian E–E, Lydian F–F, Mixolydian G–G and Aeolian A–A. Modes often have no leading note, so they can sound ancient or folk-like.',
  'A pentatonic scale has five notes, e.g. C–D–E–G–A. It has no semitones, so it sounds open and gentle. It is found in Chinese music (including silk and bamboo ensembles), folk music, blues and pop.'
 ]],
 ['Rāga, maqām and quarter-tones',[
  'A rāga is the melodic framework of Hindustani (North Indian) classical music. It sets which notes are used going up and coming down, its characteristic phrases and its most important notes. Each rāga has its own mood (rasa) and is linked to a time of day or season. Performers improvise within it.',
  'A maqām (plural maqāmāt) is a melodic mode of Arab music. It sets the notes, their characteristic phrases and the way the melody moves, and often contains quarter-tones. Examples are maqām rāst, bayātī and sabā.',
  'A quarter-tone is an interval half the size of a semitone. It cannot be played on a piano, but it is natural on the oud, nāy, violin and voice, and on the qānūn using its levers.'
 ]]
],[
 ['A melody moves C–D–E–F–G–A. How does it move?',['By step, ascending','In leaps, descending','Broken chord'],0,'Each note moves to the next note of the scale and the pitch rises.'],
 ['Which five notes form a pentatonic scale on C?',['C D E F G','C D E G A','C E G B♭ D'],1,'C–D–E–G–A leaves out F and B, so there are no semitones.'],
 ['What is a leitmotif?',['A repeated bass pattern','A recurring idea linked to a character or object','A solo display passage'],1,'Leitmotifs identify characters or ideas and change as the story develops.']
],['theory','cam'],'scales');

chapter('rhythm','Theory essentials','Rhythm, metre & tempo','Feel how beats group into bars, spot the rhythms that pull against the beat, and name the speed.',[
 ['Duple, triple, quadruple and irregular metre',[
  'Metre is how the beats are grouped into bars. Duple metre has two beats in a bar (march-like), triple metre three (waltz or minuet), and quadruple metre four (most pop music).',
  'Irregular metre has an uneven number of beats grouped unequally, e.g. 5/4 felt 3+2 or 7/8 felt 2+2+3. Frequent changes of metre are a feature of Stravinsky’s The Rite of Spring.'
 ]],
 ['Simple and compound time',[
  'In simple time each beat divides into two: 2/4, 3/4 and 4/4 have crotchet beats, 2/2 and 3/2 minim beats.',
  'In compound time each beat divides into three, so the beat is a dotted note. 6/8 is compound duple (two dotted-crotchet beats), 9/8 compound triple and 12/8 compound quadruple. Compound time has a lilting, “ONE-two-three FOUR-five-six” feel.'
 ]],
 ['Rhythms against the beat',[
  'Syncopation places accents off the beat or on weak beats, so the rhythm pulls against the pulse.',
  'An anacrusis is an upbeat: one or more notes before the first strong beat of the first full bar.',
  'Hemiola makes two bars of triple time sound like three bars of duple time (3+3 heard as 2+2+2). It is common at Baroque cadences, e.g. in minuets.',
  'Cross-rhythm is two conflicting rhythms heard at the same time, e.g. three even notes against two.',
  'Polyrhythm is several different rhythms layered at once, each part keeping its own pattern. It is typical of African, Latin American and electronic dance music.'
 ]],
 ['Latin American dance rhythms',[
  'The habanera rhythm is a dotted quaver, a semiquaver and two quavers in 2/4 (long–short–short–short). It came from Cuba and is heard in tango.',
  'Marcado (“marked”) is the tango accompaniment style in which all four beats of the bar are strongly marked, usually by the bass, piano and bandoneóns playing together.',
  'Clave is the two-bar rhythmic pattern that holds salsa together, played on two wooden sticks called claves. Forward clave (3-2) has three strokes in the first bar and two in the second. Reverse clave (2-3) starts with the two-stroke bar. Every other part in salsa fits around it.'
 ]],
 ['Rhythmic cycles: tāla and īqā’',[
  'A tāla is a repeating rhythmic cycle in Hindustani music, with a fixed number of beats (mātrās) grouped into sections. Tīntāl has 16 beats grouped 4+4+4+4. The first beat, sam, is the strongest point, where improvisations land. Khālī (“empty”) is the contrasting section. The tabla plays the tāla.',
  'An īqā’ (plural īqā’āt) is a rhythmic mode of Arab music: a repeating cycle of low dum strokes (centre of the drum) and high tak strokes (edge). It is played on the riqq or darbuka. Maqsūm, an 8-beat īqā’, is one of the most common.'
 ]],
 ['Tempo',[
  'Common Italian tempo markings, from slowest to fastest: largo (very slow and broad), larghetto (rather slow), adagio (slow), andante (at a walking pace), moderato (moderate), allegretto (fairly fast), allegro (fast and lively), vivace (lively), presto (very fast).',
  'Changes in tempo: accelerando means gradually getting faster. Rallentando (or ritardando) means gradually getting slower. A tempo means return to the original speed. Rubato means flexible tempo: the performer pushes ahead and holds back for expression, as in Romantic piano music such as Chopin.',
  'BPM (beats per minute) measures tempo exactly, e.g. ♩ = 120 means 120 crotchet beats per minute. Most EDM is around 120–130 BPM.'
 ]]
],[
 ['How is 6/8 usually felt?',['Six crotchet beats','Three crotchet beats','Two dotted-crotchet beats'],2,'6/8 is compound duple: six quavers grouped 3+3.'],
 ['In salsa, which pattern has three strokes in its first bar and two in its second?',['Reverse clave','Forward clave','Habanera'],1,'Forward clave is 3-2. Reverse clave is 2-3.'],
 ['What does rubato mean?',['Gradually slower','Flexible timing for expression','Back to the original speed'],1,'Rubato pushes and pulls the tempo while the overall pulse is kept.']
],['theory','cam'],'rhythm');

chapter('harmony','Theory essentials','Tonality & harmony','Decide the key, follow it when it changes, and name the chords and cadences.',[
 ['Major and minor tonality',[
  'Tonality is the key system: music is in a major or minor key with a home note, the tonic. Major keys usually sound bright and minor keys darker, but listen for the tonic chord at cadences to be sure.',
  'The tonic major and tonic minor share the same tonic, e.g. C major and C minor.',
  'The relative major and relative minor share the same key signature. The relative minor starts a minor 3rd below the major tonic, e.g. C major and A minor, or E♭ major and C minor.'
 ]],
 ['Modulation to related keys',[
  'Modulation is a change of key during a piece. The related keys are the dominant (a 5th above the tonic), the subdominant (a 4th above), and the relative major or relative minor.',
  'From C major: dominant G major, subdominant F major, relative minor A minor. From A minor: relative major C major, dominant E minor, subdominant D minor.',
  'Clues on a score: a new accidental that keeps appearing (F♯ in C major points to G major) and a cadence in the new key. In sonata form the second subject is in the dominant, or the relative major if the movement is in a minor key.'
 ]],
 ['Primary and secondary chords',[
  'A triad is a chord of three notes: a root with a 3rd and a 5th above it. Chords are numbered by the scale degree of their root.',
  'Primary chords are I (tonic), IV (subdominant) and V (dominant). In C major they are C–E–G, F–A–C and G–B–D. Together they contain every note of the scale.',
  'Secondary chords are ii, iii and vi (minor in a major key) and vii° (diminished). In C major: D minor, E minor, A minor and B diminished.'
 ]],
 ['Dominant seventh and diminished seventh',[
  'A dominant seventh (V7) is the dominant chord with a 7th added above its root, e.g. G–B–D–F in C major. It sounds unfinished and pulls strongly to the tonic.',
  'A diminished seventh is built entirely from minor 3rds, e.g. B–D–F–A♭. It sounds tense, dramatic and unstable, and is used for suspense in Romantic and film music.'
 ]],
 ['Cadences',[
  'A cadence is the pair of chords at the end of a phrase. Find the key first, then name the last two chords.',
  'A perfect cadence is V–I (or V7–I). It sounds finished, like a full stop.',
  'An imperfect cadence ends on V, e.g. I–V, ii–V or IV–V. It sounds unfinished, like a comma.',
  'An interrupted cadence is V–vi in a major key (V–VI in a minor key). The ear expects I, so it sounds like a surprise.'
 ]],
 ['Consonant, dissonant, diatonic and chromatic harmony',[
  'Consonant harmony sounds stable and at rest (built from 3rds, 6ths and perfect intervals). Dissonant harmony clashes and creates tension that wants to resolve (2nds, 7ths, the tritone, cluster chords).',
  'Diatonic harmony uses only the notes of the key. Chromatic harmony adds notes from outside the key for colour and tension. It is typical of Romantic and film music.'
 ]],
 ['Suspensions and pedals',[
  'A suspension holds a note over from one chord into the next, where it clashes, then resolves down by step. It has three stages: preparation, suspension (the dissonance) and resolution, e.g. a 4–3 suspension.',
  'A pedal is a long held or repeated note, usually in the bass, while the harmonies above it change. A tonic pedal sounds settled and often appears at the start or end. A dominant pedal builds tension and expectation, e.g. before a recapitulation or the final cadence.'
 ]]
],[
 ['In C major a phrase ends G7–C. Which cadence?',['Interrupted','Perfect','Imperfect'],1,'G7 is V7 and C is I. The dominant resolves to the tonic.'],
 ['In C major a phrase ends G–Am. Which cadence?',['Perfect','Imperfect','Interrupted'],2,'V–vi replaces the expected tonic chord.'],
 ['What is the relative minor of E♭ major?',['E♭ minor','G minor','C minor'],2,'C lies a minor 3rd below E♭. Both keys have three flats.']
],['cam','theory'],'cadences');

chapter('texture','Theory essentials','Texture & musical devices','Say how many layers there are and what each one is doing, then spot the patterns that repeat.',[
 ['One line',[
  'Monophonic texture is a single melodic line with no accompaniment.',
  'Unison means several performers play or sing exactly the same notes at the same pitch. Doubled in octaves means the same line is played at different octaves at once. Both are still one melodic line.',
  'Solo means one performer. Tutti (“all”) means everyone plays together. In a Baroque concerto the tutti is the full ensemble.'
 ]],
 ['Melody and chords',[
  'Homophonic texture has all the parts moving together in the same rhythm, in chords (chordal or hymn-like). Melody and accompaniment is a clear tune on top with supporting chords below, e.g. an Alberti bass under a Classical melody. Cambridge treats both as homophonic texture.',
  'Parallel motion means two or more parts move in the same direction keeping the same interval, e.g. in parallel 3rds.',
  'Cluster chords are chords made of notes right next to each other (seconds), so they sound very dissonant. They appear in twentieth-century and film music.',
  'A drone is a long held note, or two notes (often the tonic and 5th), sounding throughout the music. The tanpura plays a drone in Hindustani music.'
 ]],
 ['Several lines',[
  'Polyphonic (contrapuntal) texture has two or more independent melodies at the same time.',
  'Imitative texture is polyphony in which one part copies a melody that another part has just played. A canon or round is strict imitation all the way through.',
  'Heterophonic texture has two or more performers playing the same melody at the same time, each adding its own variations and ornaments. It is typical of silk and bamboo ensembles and the Arab takht.',
  'Antiphonal texture has two groups that alternate, answering each other, e.g. two choirs, or concertino and ripieno in a concerto grosso.'
 ]],
 ['Musical devices',[
  'Repetition is an idea repeated exactly, at the same pitch.',
  'An ascending sequence repeats an idea straight away in the same part at a higher pitch. A descending sequence repeats it at a lower pitch. Sequences are typical of Baroque music.',
  'Imitation is when another part copies an idea shortly after it is first heard.',
  'An ostinato is a short pattern (melodic or rhythmic) repeated many times in a row, e.g. in film music. A riff is the pop, rock and jazz word for an ostinato.',
  'Alberti bass is a broken-chord accompaniment played low–high–middle–high, typical of Classical keyboard music such as Mozart.'
 ]]
],[
 ['The same tune is played at the same time with different ornaments. What is the texture?',['Heterophonic','Homophonic','Antiphonal'],0,'Heterophony is simultaneous variation of one melody.'],
 ['A motif is repeated a step higher twice in the same part. Name the device.',['Ascending sequence','Imitation','Drone'],0,'A sequence repeats the pattern at a new pitch in the same part.'],
 ['Which order describes Alberti bass?',['Low–middle–high–middle','High–middle–low–middle','Low–high–middle–high'],2,'This is the typical broken-chord pattern.']
],['theory','cam']);

chapter('expression','Theory essentials','Dynamics, articulation & ornaments','Name how loud the music is, how each note is attacked and the decorations added to it.',[
 ['Dynamics',[
  'From quietest to loudest: pp pianissimo (very quiet), p piano (quiet), mp mezzo piano (moderately quiet), mf mezzo forte (moderately loud), f forte (loud), ff fortissimo (very loud).',
  'Crescendo (cresc. or <) means gradually getting louder. Diminuendo (dim. or >) means gradually getting quieter.',
  'Terraced dynamics are sudden changes between loud and soft, in blocks, without gradual crescendos. They are typical of Baroque music, where the harpsichord and organ cannot change dynamic gradually and tutti sections alternate with soloists.'
 ]],
 ['Articulation',[
  'Legato means smooth and connected. Staccato (a dot over or under the note) means short and detached.',
  'An accent (>) means play the note with extra emphasis. Sforzando (sfz) means a sudden, strong accent on one note or chord.',
  'A slur is a curved line over notes of different pitch: play them smoothly, in one bow or one breath. A tie looks similar but joins two notes of the same pitch into one longer note.'
 ]],
 ['Ornaments',[
  'A trill (tr) is a rapid alternation between the written note and the note above. Baroque trills often begin on the upper note, especially at cadences.',
  'A mordent is a quick single flick: main note, the note above (or below), main note.',
  'A turn (∽) circles the note: the note above, the main note, the note below, the main note.',
  'An appoggiatura is a “leaning” note: an ornamental note on the beat, usually a dissonance, that takes time from the main note before resolving by step onto it.',
  'An acciaccatura is a “crushed” note: a small note with a line through its stem, played as quickly as possible just before the main note.',
  'In Baroque performance practice performers added ornaments of their own, especially in slow movements and on repeated sections.'
 ]]
],[
 ['Which dynamic is moderately loud?',['mp','mf','ff'],1,'mf is mezzo forte. mp is moderately quiet.'],
 ['Which ornament is crushed in as quickly as possible before the main note?',['Appoggiatura','Acciaccatura','Turn'],1,'An acciaccatura is crushed in. An appoggiatura leans on the beat.'],
 ['What are terraced dynamics?',['Sudden changes between loud and soft','A gradual crescendo','Very quiet playing throughout'],0,'Terraced dynamics move in blocks, typical of Baroque music.']
],['theory','cam']);

chapter('sound','Theory essentials','Instruments, voices & techniques','Identify the instruments and voices of every tradition in the syllabus, how they are played and how words are set.',[
 ['Baroque concerto forces',[
  'In a concerto grosso the concertino is the small group of soloists (in Handel’s Op. 6, two violins and a cello) and the ripieno is the full string group.',
  'Basso continuo is the bass line and harmony that accompany Baroque music throughout. A bass instrument (cello, double bass or bassoon) plays the bass line, and a chordal instrument (harpsichord, organ or lute) improvises chords, often from a figured bass.'
 ]],
 ['The orchestra',[
  'Strings, from highest to lowest: violin, viola, cello, double bass, plus the harp.',
  'Woodwind: piccolo and flute (blown across a hole), oboe and cor anglais (double reed), clarinet (single reed), bassoon and contrabassoon (double reed).',
  'Brass: trumpet, horn (French horn), trombone (slide) and tuba.',
  'Percussion: pitched instruments such as timpani, xylophone and glockenspiel, and unpitched instruments such as snare drum, bass drum, cymbals and triangle.',
  'The Romantic orchestra was much bigger than the Classical one, adding more brass (trombones, tuba), piccolo, cor anglais, harp and percussion.'
 ]],
 ['Keyboards and chamber ensembles',[
  'The piano’s strings are struck by hammers, so the player controls loud and soft by touch. The harpsichord’s strings are plucked by quills, so it cannot change dynamic by touch. It is the usual continuo instrument. The organ makes sound with air through pipes, can hold notes for as long as a key is pressed, and has pedals for the feet.',
  'Chamber music is for a small ensemble with one player per part. A string quartet is two violins, viola and cello. A piano trio is piano, violin and cello. Mozart’s Quintet K. 452 is for piano, oboe, clarinet, horn and bassoon.'
 ]],
 ['Voices',[
  'From highest to lowest: soprano (high female or boy’s voice), alto (low female voice), tenor (high male voice) and bass (low male voice). A choir of all four is SATB. Singing without accompaniment is a cappella.'
 ]],
 ['Pop and rock instruments',[
  'Lead and backing vocals, electric guitar (lead and rhythm), acoustic guitar, bass guitar, drum kit (bass drum, snare, hi-hat, toms, cymbals), and keyboards or synthesizer. Effects such as distortion change the guitar’s tone.'
 ]],
 ['Tango and salsa instruments',[
  'The orquesta típica is the tango orchestra: several bandoneóns (a square button accordion that gives tango its sound), violins, piano and double bass. Piazzolla’s nuevo tango also used electric guitar and other instruments.',
  'A salsa band has a lead singer (sonero) answered by a coro (backing singers), piano playing a repeated montuno pattern, bass guitar or double bass, a brass section of trumpets and trombones, and Latin percussion: congas, bongos with cowbell, timbales, claves, maracas and güiro.'
 ]],
 ['Hindustani instruments',[
  'Sitar: a long-necked plucked lute with movable frets and sympathetic strings that ring on their own, played with a wire plectrum. The player bends notes by pulling the string sideways (mīnd).',
  'Sarod: a fretless plucked lute with a metal fingerboard, allowing smooth slides.',
  'Tabla: a pair of hand drums, the higher dāyān and the lower bāyān. It plays the tāla.',
  'Tanpura: a long-necked plucked lute that plays only the drone.',
  'Also bansurī (bamboo flute), sarangi (bowed) and harmonium (accompanying singers).'
 ]],
 ['Silk and bamboo instruments',[
  'Silk and bamboo (sizhu) ensembles come from the Jiangnan region around Shanghai. “Silk” means string instruments (their strings were once silk) and “bamboo” means wind instruments.',
  'Silk: erhu (two-string bowed fiddle), pipa (pear-shaped plucked lute), yangqin (hammered dulcimer), sanxian (three-string plucked lute) and zheng (plucked zither). Bamboo: dizi (side-blown flute with a buzzing membrane), xiao (end-blown flute) and sheng (mouth organ). Small percussion such as the ban (clapper) keeps time.'
 ]],
 ['Takht instruments',[
  'The takht is a small ensemble of Arab classical music: oud (fretless short-necked lute), qānūn (plucked zither with levers for quarter-tones), nāy (end-blown reed flute), violin, and riqq (small tambourine that plays the īqā’), often with a singer. The parts play in heterophony and take turns improvising a taqsīm.'
 ]],
 ['Instrumental and vocal techniques',[
  'Pizzicato means pluck the strings. Arco means play with the bow again.',
  'Glissando is a slide across a range of notes, e.g. on the harp, piano, trombone or strings. Portamento is an expressive slide from one note to the next, used by singers and string players. Pitch-bending raises or lowers a note slightly by bending it, e.g. on electric guitar, sitar or erhu.',
  'Tremolo is a rapid repetition of one note (strings move the bow very fast) or a rapid alternation between two notes. It creates a shimmering or tense effect.',
  'Double stopping means playing two strings at once on a string instrument. A roll is a rapid series of strokes on a drum or cymbal that makes a sustained sound, e.g. a timpani roll.'
 ]],
 ['Word-setting',[
  'Syllabic word-setting gives one note to each syllable. A melisma is a group of many notes sung to one syllable (melismatic word-setting).',
  'Rap is rhythmic spoken lyrics delivered over a beat, from hip-hop.',
  'Word-painting is when the music imitates the meaning of the words, e.g. a rising melody on “heaven” or a dissonance on “pain”.'
 ]]
],[
 ['In a concerto grosso, which group are the soloists?',['Ripieno','Concertino','Continuo'],1,'The concertino is the small solo group. The ripieno is the full group.'],
 ['Which instrument plays the drone in Hindustani music?',['Tabla','Tanpura','Sarod'],1,'The tanpura plays only the drone.'],
 ['Many notes are sung to one syllable. What is this?',['Syllabic','Melisma','Rap'],1,'A melisma sets one syllable to a group of notes.']
],['orchestra','theory','cam']);

chapter('form','Theory essentials','Structure & music technology','Map the sections of a piece with letters and terms, and name the studio techniques behind recorded music.',[
 ['Binary, ternary and rondo',[
  'Binary form is AB: two sections, each usually repeated (AABB). A usually moves from the tonic to the dominant and B returns home.',
  'Ternary form is ABA: a contrasting middle section B, then A returns.',
  'Rondo form is ABACA: the main theme (A) keeps returning, with contrasting episodes (B, C) between its returns.'
 ]],
 ['Ritornello, introduction and cadenza',[
  'Ritornello form is the usual structure of a Baroque concerto movement. The ritornello is a tutti theme that keeps returning, often shortened and in different keys. An episode is a passage between ritornellos, usually for the soloists, often with new material and modulating.',
  'An introduction is an opening section before the main music begins, often slow, e.g. the Largo before the Allegro moderato in Mozart’s K. 452.',
  'A cadenza is a passage for the soloist alone, showing off virtuoso skill in free time, usually near the end of a concerto movement while the orchestra waits.'
 ]],
 ['Sonata form',[
  'Exposition: the first subject in the tonic, a transition that modulates, the second subject in the dominant (or relative major), and a codetta (a short closing section). The exposition is often repeated.',
  'Development: ideas from the exposition are broken up, sequenced and passed around, moving through several keys and building tension.',
  'Recapitulation: the first subject and second subject return, both now in the tonic. The transition is changed so that it does not modulate.',
  'Coda: a closing section that ends the movement.'
 ]],
 ['Minuet and trio, and theme and variations',[
  'Minuet and trio: a minuet (a stately dance in triple time, in binary form), then a contrasting trio, then the minuet again. Overall the shape is ternary (ABA).',
  'Theme and variations: a theme is heard, then repeated several times with changes each time to its melody, rhythm, harmony, key, texture, tempo or instruments (A A1 A2 A3…).'
 ]],
 ['Song structures',[
  'Strophic: the same music for every verse (AAA), as in hymns and folk songs. Through-composed: new music throughout, following the words, as in many art songs.',
  'Popular songs use intro, verse (same music, new words each time), chorus (the repeated refrain with the hook), bridge or middle eight (a contrasting section, often eight bars, usually heard once) and outro.',
  'Call and response is a phrase from a leader answered by a group, as in the salsa coro, gospel and work songs.'
 ]],
 ['EDM structure',[
  'A build up gradually raises the tension: more layers, a rising synth or filter sweep and a drum roll that gets faster.',
  'The drop is the climax, where the full beat and bass line suddenly return at full strength.',
  'A breakdown strips the music back, removing the beat and most layers, before the next build up.'
 ]],
 ['Hindustani performance structure',[
  'Ālāp: a slow, free opening with no pulse and no tabla, exploring the rāga over the drone.',
  'Jōr: a steady pulse begins and the music gets faster, still without tabla.',
  'Gat: a fixed composition with the tabla, in tāla, with improvised passages that return to sam.',
  'Jhālā: the fast, exciting climax, with rapid strokes on the drone strings.'
 ]],
 ['Music technology and production',[
  'A sample is a short recorded sound or extract reused in a new piece. A loop is a section of music repeated continuously.',
  'Chorus is an effect that adds slightly delayed, detuned copies of a sound to make it thicker and shimmering. Reverb adds the reflections of a room or hall, making a sound seem distant or spacious. Delay repeats a sound as distinct echoes after a set time.',
  'Multi-tracking records each part on a separate track so they can be balanced and mixed later. Overdubbing records a new part on top of something already recorded. Double-tracking records the same part twice and plays both together to make it fuller, often used for vocals.',
  'A drum machine is an electronic instrument that plays programmed drum patterns, the basis of EDM beats.'
 ]]
],[
 ['Which letter plan is a rondo?',['AB','ABACA','AABB'],1,'The main theme returns between contrasting episodes.'],
 ['In which section of sonata form are ideas broken up and taken through several keys?',['Exposition','Development','Coda'],1,'The development builds tension by fragmenting and modulating.'],
 ['Which effect repeats a sound as distinct echoes?',['Delay','Reverb','Chorus'],0,'Delay gives separate echoes. Reverb blends into a sense of space.']
],['theory','cam']);

chapter('staff','Theory essentials','Notation','Read staff notation in three clefs, key and time signatures, rhythms, signs, intervals and transposing parts.',[
 ['Staff notation and clefs',[
  'The staff (stave) has five lines and four spaces. Moving from a line to the next space is one letter step. Ledger lines extend the staff above or below.',
  'Treble clef (G clef) curls around G4 on line 2. Its lines read E–G–B–D–F and its spaces F–A–C–E.',
  'Bass clef (F clef) marks F3 on line 4 between its dots. Its lines read G–B–D–F–A and its spaces A–C–E–G.',
  'Alto clef (C clef) marks middle C on the middle line. The viola reads alto clef.',
  'Middle C (C4) is on the first ledger line below the treble staff, the first ledger line above the bass staff and the middle line of the alto staff.',
  'A sharp (♯) raises a note by a semitone, a flat (♭) lowers it, and a natural (♮) cancels a sharp or flat. An accidental lasts until the end of the bar.'
 ]],
 ['Key signatures up to four sharps or flats',[
  'Sharps are added in the order F C G D. Major keys: no sharps or flats C (relative minor A), 1♯ G (E minor), 2♯ D (B minor), 3♯ A (F♯ minor), 4♯ E (C♯ minor).',
  'Flats are added in the order B E A D. Major keys: 1♭ F (D minor), 2♭ B♭ (G minor), 3♭ E♭ (C minor), 4♭ A♭ (F minor).',
  'To tell major from relative minor, look at the last note or chord and for the minor key’s raised leading note, e.g. G♯ in A minor.'
 ]],
 ['Note values, rests, dots and triplets',[
  'Semibreve 4 beats, minim 2, crotchet 1, quaver ½, semiquaver ¼ (in crotchet beats). Each has a matching rest of the same length.',
  'A dot adds half the note’s value: a dotted minim is 3 beats, a dotted crotchet 1½. A dotted rhythm pairs a dotted note with a short note, e.g. dotted quaver + semiquaver.',
  'A tie joins two notes of the same pitch into one sound. A triplet fits three equal notes into the time of two, shown with a 3.'
 ]],
 ['Simple and compound time signatures',[
  'The top number gives the number of beats (or subdivisions) in a bar and the bottom number their value. 2/4, 3/4, 4/4 (also written C) and 2/2 (also written ¢) are simple time. 6/8, 9/8 and 12/8 are compound time, with two, three and four dotted-crotchet beats.'
 ]],
 ['Common signs and symbols',[
  'A pause (fermata, 𝄐) holds a note longer than its value. Repeat marks (𝄆 𝄇) mean play the section again. First- and second-time bars give different endings to a repeat.',
  'D.C. (da capo) means go back to the beginning. D.S. (dal segno) means go back to the sign 𝄋. Fine marks the end. 𝄌 points to the coda. 8va means play an octave higher.',
  'Articulation signs (staccato dots, accents, slurs) and ornament signs (tr, mordent, turn, acciaccatura) are in Dynamics, articulation & ornaments.'
 ]],
 ['Major, minor and perfect intervals',[
  'Count the letters from the lower note to the upper note, counting both, to get the number. Then count semitones for the quality.',
  'Perfect: unison 0, 4th 5, 5th 7, octave 12 semitones. Major: 2nd 2, 3rd 4, 6th 9, 7th 11. Each minor interval is one semitone smaller than the major one: minor 2nd 1, minor 3rd 3, minor 6th 8, minor 7th 10.'
 ]],
 ['Transposing instruments',[
  'A transposing instrument sounds at a different pitch from the written note. To find concert pitch, move every note down by the interval:',
  'Trumpet in B♭ and clarinet in B♭: down a major 2nd (written C sounds B♭). Clarinet in A: down a minor 3rd (written C sounds A). Horn in F: down a perfect 5th (written C sounds F). Horn in E♭: down a major 6th (written C sounds E♭).',
  'Transpose the key signature too: a B♭ clarinet part written in D major sounds in C major.'
 ]]
],[
 ['Which pitch sits on the middle line in alto clef?',['A3','C4','E4'],1,'The alto clef centres on middle C.'],
 ['What does written E4 on a B♭ trumpet sound as?',['D4','F♯4','E♭4'],0,'Transpose down a major 2nd.'],
 ['What is the interval from D up to F?',['Major 3rd','Perfect 4th','Minor 3rd'],2,'Three letters (D–E–F) and three semitones make a minor 3rd.']
],['theory','cam'],'staff');
Object.assign(sources,{
 india:['Smithsonian · Hindustani performance notes','https://archive.asia.si.edu/podcasts/related/sridhar/progNotes.asp'],
 hetero:['Oxford University Press · Chinese heterophony','https://academic.oup.com/edited-volume/52498/chapter-abstract/421531033'],
 shanghai:['Shanghai cultural heritage · Jiangnan Sizhu','https://english.shanghai.gov.cn/en-CultureHeritage/20240723/40afe6eae26642b88b82a0bba55c756f.html'],
 arab:['MaqamWorld · Instruments of the takht','https://m.maqamworld.com/en/instr.php'],
 larsen:['Libby Larsen · Chanting to Paradise and recording','https://libbylarsen.com/works/chanting-to-paradise/'],
 dove:['IRCAM · The Passing of the Year','https://ressources.ircam.fr/en/work/the-passing-of-the-year'],
 rite:['W. W. Norton · The Rite of Spring listening guide','https://ilg.wwnorton.com/v2/enjmusic5ess/stravinskyriteofspring/interact'],
 effects:['Ableton · Audio effects demonstrations','https://www.ableton.com/en/live/learn-live/instruments-and-effects/'],
 games:['Berklee · Interactive scoring','https://online.berklee.edu/takenote/scoring-for-games-top-techniques-for-composing-music-for-interactive-media/']
});
chapter('baroque','Areas of study','Baroque music','Area 1 · Hear recurring themes, contrasting forces and continuo.',[
 ['Baroque style, roughly 1600–1750',[
  'Cambridge focuses on Baroque instrumental music, especially the solo concerto and the concerto grosso.',
  'Listen for a strong rhythmic drive, sequences, ornamentation, imitative writing, terraced dynamics and basso continuo. Continuo supports the ensemble with a bass line and chordal harmony, usually a cello or bassoon with harpsichord or organ.',
  'A solo concerto contrasts one soloist with the ensemble. In a concerto grosso a small concertino contrasts with the larger ripieno. Fast movements are usually in ritornello form.'
 ]],
 ['Baroque performance practice',[
  'Performers today often use period instruments: gut strings, a lighter bow, little or no vibrato and a harpsichord for continuo. Pitch is often a little lower than modern pitch.',
  'Players add their own ornaments, especially trills at cadences and decoration on repeated or slow passages. The continuo player improvises chords from a figured bass.',
  'Dynamics are mostly terraced (sudden changes between loud and soft), and the director often plays in the group instead of conducting.'
 ]],
 ['Focus work · Vivaldi: Spring from The Four Seasons, movement 1 (Allegro)',[
  'A solo concerto for violin and strings in E major, in ritornello form. It is programme music: each episode paints a line of the sonnet printed with the score.',
  'Identify the opening string ritornello and its softer echoes (terraced dynamics). Listen for the birds (trills and repeated high notes on solo violins), the murmuring brooks (soft flowing quavers), and thunder and lightning (tremolo repeated notes and rapid scales by the soloist, in a minor key). Fragments of the ritornello return in different keys between episodes.'
 ]],
 ['Focus work · Handel: Concerto Grosso in D major, Op. 6 No. 5 (HWV 323)',[
  'Movements 1 (Larghetto e staccato), 2 (Allegro), 4 (Largo) and 6 (Menuet). On the score mark the concertino (two solo violins and cello), the ripieno strings and the continuo.',
  'Movement 1: a stately opening with dotted rhythms and detached (staccato) articulation, like a French overture. Movement 2: a fast fugal movement with imitative entries. Movement 4: a slower movement with a long melodic line over its accompaniment. Movement 6: a minuet in triple metre with repeated dance phrases and binary sections.'
 ]],
 ['Wider listening',[
  'Corelli: Concerto Grosso in G minor, Op. 6 No. 8 ‘Christmas Concerto’. JS Bach: Orchestral Suite No. 3 in D, BWV 1068. Elisabeth Jacquet de la Guerre: Suite in A minor, No. 4 from Pièces de clavecin. Telemann: Trio Sonata in F, TWV 42:F1.',
  'For unfamiliar music, track where the forces or the texture change and support each point with an audible detail. Exam extracts are related to the focus works in structure, genre or style, but are never the focus works themselves.'
 ]]
],[
 ['A small group of solo strings contrasts with the larger ensemble. What is the small group?',['Ripieno','Concertino','Continuo'],1,'The concertino is the solo group. The ripieno supplies the larger body of players.'],
 ['What is the recurring orchestral passage in Spring?',['Ritornello','Cadenza','Trio'],0,'It returns, sometimes in shortened form, between contrasting episodes.'],
 ['Which evidence best identifies imitation?',['A louder ending','A sustained bass note','Another part enters with the same idea'],2,'Imitation passes recognisable musical material between parts.']
],['cam','spring','handel','handelAudio']);

chapter('classical','Areas of study','Classical music','Area 2 · Follow chamber textures and sonata form.',[
 ['Classical style, roughly 1750–1820',[
  'Cambridge focuses on Classical instrumental music, especially chamber music for three to six players.',
  'Listen for balanced, often four-bar phrases, clear perfect and imperfect cadences, melody and accompaniment (often an Alberti bass), mostly diatonic harmony, contrasting themes and graded dynamics (crescendo and diminuendo). The piano replaces the harpsichord, and basso continuo disappears.',
  'Chamber music has one player per part. During the Classical period sonata form became the most important way for composers to structure their music.'
 ]],
 ['Focus work · Mozart: Quintet for piano and winds in E♭ major, K. 452, movement 1 (Largo – Allegro moderato)',[
  'Five players: piano, oboe, clarinet, horn and bassoon.',
  'It opens with a slow introduction (Largo) before the faster main section (Allegro moderato) in sonata form. Track how a phrase is passed between the piano and the individual winds, and how the texture changes from chordal support to conversational exchanges and solos.'
 ]],
 ['Sonata form in the Mozart',[
  'Exposition: the first subject in the tonic (E♭ major), a transition that modulates, the second subject in the dominant (B♭ major), then a codetta.',
  'Development: motives are fragmented and sequenced through different keys.',
  'Recapitulation: the main material returns, with the second subject now in the tonic. A coda ends the movement.'
 ]],
 ['Wider listening',[
  'Haydn: Piano Trio No. 39 in G, Hob. XV:25 ‘Gypsy’. Mozart: String Quartet No. 17 in B♭, K. 458 ‘The Hunt’. Mozart: 9 Variations on a Minuet by Duport, K. 573 (theme and variations). Haydn: Symphony No. 95 in C minor, Hob. I:95. Beethoven: Piano Concerto No. 1 in C, Op. 15 (with a cadenza).',
  'Identify the ensemble from its timbre before making a claim about period or form.'
 ]]
],[
 ['Which instrument is in Mozart’s K. 452?',['Violin','Clarinet','Flute'],1,'The quintet uses piano, oboe, clarinet, horn and bassoon.'],
 ['Where are themes often fragmented and moved through several keys?',['Development','Codetta','Introduction'],0,'The development works with earlier material and often moves through changing keys.'],
 ['What is usually different about the second subject in a major-key recapitulation?',['It always becomes minor','It is omitted','It returns in the tonic'],2,'This resolves the tonal contrast set up in the exposition.']
],['cam','mozart','mozartAudio']);

chapter('romantic','Areas of study','Romantic music','Area 3 · Hear how a single-movement orchestral work tells a story.',[
 ['Romantic style, broadly the nineteenth century',[
  'Cambridge focuses on Romantic instrumental music, especially single-movement works for orchestra.',
  'Three trends to know: the expansion of the orchestra (more brass including trombones and tuba, piccolo, cor anglais, harp and more percussion), the increasing importance of programme music, and the desire of some composers to express their national identity through music.',
  'Listen for rich orchestral colour, long lyrical melodies, chromatic harmony, extreme dynamic contrasts and rubato.',
  'Programme music depicts a story, scene or idea from outside the music. A symphonic poem (tone poem) is a single-movement orchestral piece of programme music.'
 ]],
 ['Focus work · Smetana: Vltava from Má vlast',[
  'A symphonic poem from a cycle of six about Bohemia (now the Czech Republic). It expresses national identity by depicting the country’s great river and using folk-like dance rhythms.',
  'Two springs: rippling flutes, then clarinets, with pizzicato and harp. The river: a broad melody in E minor on violins and oboes. Forest hunt: horn calls. Village wedding: a polka in duple time. Moonlight and nymphs: soft high muted strings with harp and flutes. St John’s Rapids: loud brass, cymbals and chromatic scales. Vyšehrad: the river theme returns in E major, then a grand hymn-like theme.'
 ]],
 ['Listen for a transformation',[
  'Compare the first river theme with its later return. Name something that stays recognisable and something that changes, such as mode, orchestration or dynamics.'
 ]],
 ['Wider listening',[
  'Mendelssohn: A Midsummer Night’s Dream overture, Op. 21. Emilie Mayer: Faust overture, Op. 46. Borodin: String Quartet No. 2 in D. Clara Schumann: Piano Concerto in A minor, Op. 7. Chopin: Étude in E, Op. 10 No. 3.'
 ]]
],[
 ['Why is Vltava programme music?',['It depicts the course of a river','It is always in minor','It is for solo piano'],0,'Its musical scenes depict an extra-musical journey along the river.'],
 ['Which best supports hearing the hunt?',['A piano trill','Horn calls','Unaccompanied SATB singing'],1,'The horn timbre and call-like figures suggest hunting signals.'],
 ['What happens to the river theme after the rapids?',['It becomes spoken','It is replaced by a drum solo','It returns in major'],2,'The familiar tune is transformed from its earlier minor form.']
],['cam','river','riverAudio']);

chapter('words','Areas of study','Music and words','Area 4 · Explain how singers and composers make the text heard.',[
 ['Focus areas',[
  'Art song for solo voice, music for choirs, and popular song and songs from musicals, from the early twentieth century to the present day.',
  'Explore how composers set words to music: the musical features that enhance the meaning of the text, and the common structures and techniques of modern song writing.'
 ]],
 ['Types of song',[
  'An art song is a composed setting of a poem for solo voice, usually with expressive piano accompaniment.',
  'Choral music may be in unison, in SATB harmony, with layered or imitative entries, or a cappella (without accompaniment).',
  'A song from a musical can move the story on, reveal what a character wants or change the mood.'
 ]],
 ['Word-setting',[
  'Syllabic means one note per syllable. Melismatic means several notes on one syllable.',
  'Word-painting illustrates the meaning of a word with sound, e.g. a rising scale on “climb”.',
  'Rap uses rhythmically spoken words. Call and response is an exchange between a leader and a group.'
 ]],
 ['Song structures',[
  'Strophic songs reuse the same music for every verse. Through-composed settings keep introducing new music as the text unfolds.',
  'In pop and musical theatre listen for intro, verse, chorus, bridge or middle eight, and outro. Look for the hook, riffs and production such as reverb and double-tracking on the voice.'
 ]],
 ['Starting points',[
  'Libby Larsen: Chanting to Paradise. Jonathan Dove: The Passing of the Year. Benj Pasek and Justin Paul: A Million Dreams from The Greatest Showman.',
  'In any song, pick a word or line and describe the actual change in pitch, dynamics or texture that highlights it.'
 ]]
],[
 ['Five notes are sung on one syllable. What is this?',['Syllabic','Melismatic','Strophic'],1,'A melisma extends one syllable over several pitches.'],
 ['New lyrics use the same tune in each stanza. Which form?',['Strophic','Through-composed','Ritornello'],0,'The music repeats for successive stanzas.'],
 ['A vocal line falls sharply on “down.” What does this illustrate?',['Double-tracking','Modulation','Word-painting'],2,'The direction of the melody depicts the word’s meaning.']
],['cam','larsen','dove']);

chapter('dance','Areas of study','Music for dance','Area 5 · Compare tango, salsa and EDM through rhythm and timbre.',[
 ['Focus areas and context',[
  'Tango, salsa and EDM (electronic dance music).',
  'The influence of African and western music created the distinctive Latin American sound of tango and salsa. Know the instruments, the main musical features and the context in which the music is made. For EDM, focus on how music technology creates the music and the techniques commonly found in it.'
 ]],
 ['Tango',[
  'Tango developed around the Río de la Plata, especially in Buenos Aires and Montevideo, in the late nineteenth century.',
  'The orquesta típica includes bandoneóns, violins, piano and double bass. The bandoneón is a free-reed button accordion played with bellows.',
  'Marcado marks all four beats firmly. The habanera rhythm is dotted quaver–semiquaver–quaver–quaver in 2/4. Listen for accented, staccato phrasing, sudden contrasts and expressive rubato.',
  'Piazzolla’s nuevo tango (new tango) added jazz and classical influences, dissonance and syncopated 3+3+2 rhythms.'
 ]],
 ['Salsa',[
  'Salsa draws on Cuban son and developed in New York among Puerto Rican and Cuban musicians in the 1960s–70s.',
  'Listen for the two-bar clave (forward 3-2 or reverse 2-3), congas, bongos, timbales, cowbell, bass, piano montuno patterns, a brass section, a lead singer and call-and-response with the coro, and improvised solos. In 3-2 son clave the three-stroke bar comes first (beats 1, the “and” of 2, and 4), then the two-stroke bar (beats 2 and 3).'
 ]],
 ['EDM form and production',[
  'Most EDM is in 4/4 at about 120–130 BPM with a “four-on-the-floor” bass drum on every beat.',
  'A breakdown reduces layers. A build up increases tension (accelerating drum subdivisions, a rising filter sweep), and the drop brings back the full beat and bass.',
  'A sample is reused recorded sound. A loop repeats a passage. A drum machine creates and sequences beats. Delay repeats the sound as echoes, reverb simulates reflections in a space, and chorus thickens a sound with slightly varied copies. Overdubbing adds a recording over existing tracks, double-tracking records another take of the same part, and multi-tracking records parts on separate tracks for mixing.'
 ]],
 ['Starting points',[
  'Piazzolla: Libertango. Héctor Lavoe: El Cantante. F-777: Viking Arena.',
  'For each, name an audible rhythm or production feature and explain how it shapes the dance pulse.'
 ]]
],[
 ['Which instrument strongly suggests tango?',['Tabla','Bandoneon','Bassoon'],1,'The bandoneon became characteristic of tango ensembles.'],
 ['The two-stroke bar precedes the three-stroke bar. Which clave direction?',['2–3','3–2','3–3'],0,'The numbers describe the stroke counts in playback order.'],
 ['Which effect creates distinct timed echoes?',['Chorus','Double-tracking','Delay'],2,'Delay repeats a copy after a time interval.']
],['cam','tango','effects'],'dance');

chapter('ensemble','Areas of study','Music for small ensemble','Area 6 · Recognise three traditions from the roles of their instruments.',[
 ['Focus areas and context',[
  'Silk and bamboo ensembles, Hindustani classical music and Arab takht ensembles.',
  'Learn to identify the main instruments in each ensemble, describe the features specific to each style, and comment on the social and performance contexts of the music.'
 ]],
 ['Chinese silk and bamboo ensembles',[
  'Jiangnan sizhu comes from the lower Yangtze region around Shanghai. “Silk” means string instruments and “bamboo” means wind instruments.',
  'Listen for dizi (side-blown bamboo flute), xiao (end-blown flute), sheng (mouth organ), erhu (bowed two-string fiddle), pipa (plucked lute), yangqin (hammered dulcimer) and light percussion. Melodies are usually pentatonic and the texture is heterophonic: players ornament a shared melody differently at the same time. Pieces often begin slowly and get faster.',
  'Context: it is played by amateur clubs in teahouses and at social gatherings, informally, for enjoyment rather than for an audience.'
 ]],
 ['Hindustani classical music',[
  'Rāga governs the melody: its notes, characteristic phrases, mood and time of day. Tāla is the recurring rhythmic cycle, e.g. tīntāl (16 beats).',
  'Listen for sitar or sarod (or voice, bansurī) as the melody, tanpura as the drone and tabla marking the tāla. Melodies use slides and pitch-bending (mīnd) and much improvisation.',
  'A typical instrumental performance has ālāp (free, no pulse, no tabla), jōr (pulse, still no tabla), gat (a fixed composition with tabla in tāla) and jhālā (the fast climax, with rapid strokes on the drone strings). The order and length can vary.',
  'Context: it is passed on orally from teacher (guru) to student, and performed seated, often at concerts and festivals lasting late into the night.'
 ]],
 ['Arab takht ensembles',[
  'A traditional takht includes oud (fretless plucked lute), qānūn (plucked zither), nāy (end-blown reed flute), violin and riqq (tambourine), often with a singer.',
  'Maqām guides pitch and melodic development, often with quarter-tones. An īqā’ (plural īqā’āt) is a rhythmic cycle of low dum and high tak strokes. The texture is heterophonic. A taqsīm is an unmetred solo improvisation exploring the maqām. A wasla is a suite of pieces in the same maqām.',
  'Context: the takht developed in Egypt and the Levant to accompany singers in salons and concerts, with close interaction between performers and audience.'
 ]],
 ['Starting points',[
  'San Liu, performed by the Chinese National Orchestra. Rāga khamāj, performed by Ravi Shankar. Wasla en sabā, performed by the Al-Kindī Ensemble.',
  'Write down which sound carries the melody, which marks the rhythm or provides a drone, and whether there are simultaneous variants of the tune.'
 ]]
],[
 ['Which instrument commonly supplies the Hindustani drone?',['Tabla','Tanpura','Riqq'],1,'The tanpura provides a repeating resonant pitch foundation.'],
 ['What is the function of an īqāʿ?',['Rhythmic cycle','Bowed instrument','Pitch register'],0,'An īqāʿ is a rhythmic pattern or cycle.'],
 ['What texture can result from different ornaments on one shared tune played together?',['Monophony','Chordal homophony','Heterophony'],2,'Simultaneous variants of the same tune create heterophony.']
],['cam','china','hetero','shanghai','india','maqam','arab']);

chapter('screen','Areas of study','Music for stage and screen','Area 7 · Link musical decisions to what the audience sees or does.',[
 ['Focus areas and context',[
  'Ballet music, film music and video game music, from the early twentieth century to the present day.',
  'Understand how orchestral music accompanying visual action is a vital part of ballet, film and video games, and how musical features are chosen and combined to create atmosphere, increase tension and excitement, and enhance specific moments of action.'
 ]],
 ['Ballet',[
  'The music supports movement and mood: changes in pulse, accents, instrumentation and density give the choreographer something to dance to.',
  'Stravinsky’s The Rite of Spring (1913) opens with a very high solo bassoon. The Augurs of Spring uses a repeated dissonant chord with irregular accents. Listen for changing metres, ostinatos, polyrhythm, cluster-like dissonance and a huge orchestra used percussively.'
 ]],
 ['Film',[
  'A leitmotif is a recurring musical idea linked to a character, place, object or concept. It can return with different harmony, tempo or orchestration.',
  'John Williams’ Star Wars: a brass fanfare main title, leitmotifs for characters, a late-Romantic style orchestra.',
  'Diegetic music belongs to the story world, such as music a character hears from a radio. Non-diegetic music (underscore) is heard only by the audience.'
 ]],
 ['Video games',[
  'Game music changes with gameplay. Horizontal resequencing switches between segments. Vertical layering adds or removes simultaneous layers. Repeating loops support exploration.',
  'Yoko Shimomura’s Gran Saga soundtrack is the starting point. Use a soundtrack album to study orchestration and themes, and gameplay footage to hear how the music responds to the player.'
 ]],
 ['Turn sound into an exam answer',[
  'Use feature + evidence + effect, e.g. “A low string ostinato repeats while the brass enters more loudly, increasing tension before the reveal.” Give separate points instead of adding several adjectives to one feature.'
 ]]
],[
 ['The same melody appears every time a character arrives. What is it?',['Leitmotif','Cadenza','Clave'],0,'A leitmotif connects recurring music to a character or idea.'],
 ['When combat begins, percussion joins a track that keeps playing. What is this?',['Horizontal resequencing','Vertical layering','A ritornello'],1,'The music changes by adding a simultaneous layer.'],
 ['Which answer provides audible evidence?',['It is epic','It is from a film','A low ostinato repeats and the brass gets louder'],2,'Specific observations make your description checkable and support an explanation.']
],['cam','games','rite']);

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
chapter('staff','Theory essentials','Staff notation & clefs','Read notes in treble, bass and alto clefs, then work out written intervals.',[
 ['Read from a landmark','The staff has five lines and four spaces. Count from bottom to top. Every move from a line to the next space, or vice versa, is one letter step. Ledger lines extend the staff. Middle C is C4. In treble it sits on the first ledger line below. In bass it sits on the first ledger line above. In alto it sits on the middle line.'],
 ['Treble, bass and alto','Treble marks G4 on line 2. Its lines read E4–G4–B4–D5–F5. Bass marks F3 on line 4. Its lines read G2–B2–D3–F3–A3. Alto marks C4 on line 3. Its lines read F3–A3–C4–E4–G4. A sharp raises a note by a semitone, a flat lowers it and a natural cancels an alteration. An accidental generally applies to the same pitch and octave for the remainder of the bar.'],
 ['Name an interval','Count both letters to get the number. Then count semitones for the quality. Unison, fourth, fifth and octave have perfect forms (0, 5, 7, 12). Major second, third, sixth and seventh have 2, 4, 9 and 11 semitones. The corresponding minor intervals are each one semitone smaller. C–E♭ is a minor third. C–D♯ spans three semitones too, but the letters make it an augmented second.']
],[
 ['Which pitch sits on the middle line in alto clef?',['A3','C4','E4'],1,'The centre of the alto clef marks middle C.'],
 ['What is the ascending interval from D to F?',['Major third','Perfect fourth','Minor third'],2,'D–E–F spans three letters and D to F is three semitones.'],
 ['Where is middle C in bass clef?',['First ledger line above','First ledger line below','Middle line'],0,'In bass clef the top staff line is A3, the next space is B3 and the ledger line above is C4.']
],['theory','cam'],'staff');

chapter('rhythm','Theory essentials','Rhythm, metre & tempo','Decode note lengths, feel how beats group and describe what changes.',[
 ['Duration and notation','A semibreve equals two minims, four crotchets, eight quavers or sixteen semiquavers. Rests represent silence of corresponding duration. A dot adds half the original value. A tie joins durations of the same pitch. A slur groups notes for smooth phrasing. A common triplet fits three equal notes into the time normally taken by two of that value. A pause sign (fermata) asks the player to hold a note or rest beyond its written duration.'],
 ['Simple and compound','Simple beats divide into two. In 2/4 there are two crotchet beats, in 3/4 three, and in 4/4 four. Compound beats divide into three. In 6/8 feel two dotted crotchets (ONE-two-three FOUR-five-six). In 9/8 feel three and in 12/8 four. Irregular metres can combine unequal groups, such as 5/8 grouped 2+3.'],
 ['Rhythmic clues','An anacrusis is a pickup. Syncopation shifts emphasis to a normally weak part of the beat or bar. Hemiola can make six subdivisions feel like two groups of three changing to three groups of two. Cross-rhythm places a conflicting grouping against the prevailing beat, such as three evenly spaced beats against two. Polyrhythm layers different rhythmic patterns at the same time.'],
 ['Tempo words','Adagio suggests slow, andante a walking pace and allegro fast or lively. Accelerando means speeding up, rallentando slowing down, and rubato expressive flexibility of timing. BPM counts beats per minute. Specify the beat value if the score gives one.']
],[
 ['How many quavers equal one dotted crotchet?',['2','3','4'],1,'A crotchet is two quavers. The dot adds one.'],
 ['How is 6/8 usually felt?',['Six crotchet beats','Three crotchet beats','Two dotted crotchet beats'],2,'The six quavers group into 3+3.'],
 ['A phrase starts before the first full bar. What is this?',['Anacrusis','Hemiola','Rallentando'],0,'An anacrusis is the pickup into the first full bar.']
],['theory','cam'],'rhythm');

chapter('keys','Theory essentials','Scales, keys & transposition','Recognise major and minor, read key signatures and convert written notes to concert pitch.',[
 ['Build the scale','Major uses tone–tone–semitone–tone–tone–tone–semitone (T T S T T T S). Natural minor uses T S T T S T T. Harmonic minor raises scale degree 7. In classical melodic minor, 6 and 7 are raised on the way up and typically return to natural minor on the way down. Hear C major and C natural minor below. Their thirds are E and E♭.'],
 ['Key signatures up to four accidentals','Sharps arrive in order F C G D. Major keys with 0–4 sharps are C, G, D, A, E. Flats arrive B E A D. Major keys with 1–4 flats are F, B♭, E♭, A♭. Relative minor starts a minor third below the major tonic and shares its signature. Check phrase endings, the tonal centre and any raised minor leading note before naming a key. Tonic (parallel) major/minor share a tonic, as in C major and C minor.'],
 ['Modulation and other pitch systems','Modulation establishes a new tonal centre. From C major, G major is the dominant, F major the subdominant and A minor the relative minor. Chromatic scales move in semitones. Pentatonic scales have five pitch classes, for example C–D–E–G–A. A mode has a characteristic interval pattern, such as D Dorian on the white keys. Rāga and maqām also involve characteristic melodic behaviour. Some maqām traditions use intervals approximated by quarter-tone notation.'],
 ['Written to sounding pitch','Written C sounds B♭ a major second lower on B♭ trumpet and clarinet, A a minor third lower on A clarinet, F a perfect fifth lower on F horn, and E♭ a major sixth lower on E♭ horn. Move every note down by the stated interval, preserving correct letter spelling. For example, written D major becomes concert C major for B♭ clarinet.']
],[
 ['What is the relative minor of E♭ major?',['E♭ minor','G minor','C minor'],2,'C lies a minor third below E♭. Both key signatures have three flats.'],
 ['What does written E4 on a B♭ trumpet sound as?',['D4','F♯4','E♭4'],0,'Transpose down a major second.'],
 ['What is raised in A harmonic minor?',['F to F♯','G to G♯','C to C♯'],1,'G is scale degree 7, which is raised to create the leading note.']
],['theory','cam'],'scales');

chapter('harmony','Theory essentials','Chords & cadences','Identify chord functions and hear how phrases end.',[
 ['Triads and sevenths','A triad stacks a third and fifth above its root. In C major the primary chords are I (C–E–G), IV (F–A–C) and V (G–B–D). The secondary triads are ii, iii, vi and vii°. A dominant seventh in C is G–B–D–F. A fully diminished seventh can be built from three minor thirds, as in B–D–F–A♭.'],
 ['Cadences in Cambridge terminology','Perfect ends V–I. Imperfect ends on V, for example I–V or ii–V. Interrupted commonly ends V–vi in major or V–VI in minor, replacing the expected tonic. Plagal (IV–I) is useful background. Cambridge’s listening terminology list names perfect, imperfect and interrupted. Determine the key before labelling the final chords.'],
 ['Tension, release and held notes','Consonance is relative stability and dissonance creates tension in context. Diatonic harmony draws on the key’s scale material, while chromatic harmony uses pitches outside it. A suspension holds a note from an earlier harmony into a new harmony, creating dissonance before resolving, usually down by step. A pedal is a held or repeated pitch beneath changing harmony, often tonic or dominant.']
],[
 ['In C major a phrase ends G7–C. Which cadence?',['Interrupted','Perfect','Imperfect'],1,'G7 is V7 and C is I. The dominant resolves to the tonic.'],
 ['In C major a phrase ends G–Am. Which cadence?',['Perfect','Imperfect','Interrupted'],2,'It moves V–vi, redirecting the expected resolution away from I.'],
 ['A phrase in D major ends Em–A. Which cadence?',['Imperfect','Perfect','Interrupted'],0,'Em is ii and A is V. Ending on V gives an imperfect cadence.']
],['cam','theory'],'cadences');

chapter('sound','Theory essentials','Instruments, voices & texture','Identify how sounds are made and what each part is doing.',[
 ['Orchestra and keyboards','Strings include violin, viola, cello and double bass. Woodwinds include flute (air across an edge), clarinet (single reed), oboe and bassoon (double reeds). Brass includes trumpet, horn, trombone and tuba. Timpani are pitched drums, while cymbals typically function as unpitched percussion. Piano strings are struck by hammers, harpsichord strings are plucked, and a pipe organ sounds through pipes. Compare real recordings in the Philharmonia instrument guide.'],
 ['Ensembles, pop and voices','A string quartet usually has two violins, viola and cello. A standard piano trio uses piano, violin and cello. Pop and rock bands commonly combine vocals, guitar, bass, drum kit and sometimes keyboards. SATB stands for soprano, alto, tenor and bass, from highest to lowest in conventional choral scoring.'],
 ['Describe the layers','Monophonic means one melodic line, including unison singing. Doubling a tune at the octave still presents one melodic line. Homophonic texture includes melody with chordal accompaniment. Polyphony has multiple independent lines. Heterophony features simultaneous variants of the same melody. Imitation is a recognisable idea taken up by another part, parallel motion keeps parts moving in the same direction at the same interval, and antiphonal writing alternates separated groups. Solo is one performer, tutti the full ensemble. A cluster has closely spaced pitches and a drone holds or repeats one or more pitches under the music.'],
 ['Playing techniques and expression','Pizzicato means plucked strings and arco means bowed. Double stopping sounds two strings together. Glissando and portamento slide between pitches (portamento is an expressive connection). Pitch-bending alters a sounding pitch. Tremolo involves rapid reiteration or alternation, and a percussion roll uses rapid strokes. Legato is smooth, staccato detached, and an accent or sforzando gives emphasis. A trill rapidly alternates adjacent notes, a mordent briefly touches a neighbour and returns, and a turn circles above and below the main note. An appoggiatura leans on the beat before resolving. An acciaccatura is a very short grace note in common modern practice.'],
 ['Dynamics','From quietest to loudest: pp, p, mp, mf, f, ff. Crescendo means becoming louder and diminuendo becoming softer. Terraced dynamics change abruptly between levels, as with a loud phrase echoed softly.']
],[
 ['The same tune is played simultaneously with different ornaments. What is the texture?',['Heterophonic','Homophonic','Antiphonal'],0,'Heterophony is simultaneous variation of one melody.'],
 ['What does arco ask a violinist to do?',['Pluck the strings','Use the bow','Play two strings at once'],1,'Arco means bowed and is often used after a pizzicato passage.'],
 ['Which instrument normally uses a double reed?',['Flute','Clarinet','Oboe'],2,'The oboe and bassoon use double reeds. A clarinet uses one reed.']
],['orchestra','theory','cam']);

chapter('form','Theory essentials','Melody, devices & form','Follow how a musical idea moves, repeats and changes.',[
 ['Describe a melody precisely','Ascending and descending describe direction. Stepwise motion moves to an adjacent scale degree. Leaps skip degrees. An arpeggio is a chord played as separate notes. Range is the span from lowest to highest pitch. A phrase is a musical unit. A countermelody is a secondary tune alongside the main one. A fanfare uses signal-like gestures, a hook is a memorable feature and improvisation creates music in performance.'],
 ['Track what repeats','Repetition restates an idea at the same pitch level. A sequence restates a pattern higher or lower. Imitation passes the idea to another part. An ostinato persists as a recurring pattern. A riff is a repeated recognisable figure. Alberti bass typically cycles low–high–middle–high notes of a chord.'],
 ['Map sections','Binary is AB, ternary ABA, and a rondo repeatedly returns to A between contrasting episodes (e.g. ABACA). A minuet and trio pairs a minuet with a contrasting trio and usually returns to the minuet. Theme and variations changes a recognisable theme in successive versions. An introduction prepares the main section, a coda extends the ending, and a cadenza is a solo display passage.'],
 ['Connect form to the genre','Ritornello form uses a recurring passage with contrasting episodes. Sonata form generally presents material in an exposition, explores it in a development and brings it back in the recapitulation with the main tonal conflict resolved. A transition links subjects, a codetta is a short closing section and a coda closes the larger movement. In songs, a verse usually changes words, a chorus often returns with the same lyrics and a bridge adds contrast.']
],[
 ['A motive is repeated a step higher twice. Name the device.',['Ascending sequence','Imitation','Drone'],0,'A sequence transposes the pattern. The successive pitches rise.'],
 ['Which map is a rondo?',['AB','ABACA','AABB'],1,'The recurring A section alternates with contrasting episodes.'],
 ['Which order describes Alberti bass?',['Low–middle–high–middle','High–middle–low–middle','Low–high–middle–high'],2,'This is the typical pattern of the broken-chord accompaniment.']
],['theory','cam']);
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
 ['Baroque style, roughly 1600–1750','Look for ornamentation, sequences, a strong rhythmic drive, imitative writing and basso continuo. Continuo supports the ensemble with a bass line and chordal harmony, often played by a bass instrument with harpsichord or organ. A solo concerto contrasts a principal soloist and ensemble. In a concerto grosso, a small concertino contrasts with the larger ripieno.'],
 ['Vivaldi · Spring, movement I','The first movement of Spring from The Four Seasons is an Allegro in E major. Identify the opening string ritornello and its softer echoes. Listen for bird calls (trills and repeated notes in the violins), the brook (soft flowing string figures) and thunder and lightning (forceful repeated notes and rapid solo figures). Follow the Norton listening map and note where fragments of the ritornello return.'],
 ['Handel · Concerto Grosso in D, Op. 6 No. 5, HWV 323','Use movements I (Larghetto e staccato), II (Allegro), IV (Largo) and VI (Menuet). On the score mark the two solo violins and cello of the concertino, the larger string parts and the continuo. In I, compare dotted rhythms and detached articulations with II’s faster imitative entries. In IV, trace the slower melody and its accompaniment. In VI, tap the triple metre and mark the repeated dance phrases from the score.'],
 ['Transfer to unfamiliar music','Try Corelli’s Christmas Concerto or a movement from Bach’s Orchestral Suite No. 3. Track where the forces or texture change and support your description with an audible detail.']
],[
 ['A small group of solo strings contrasts with the larger ensemble. What is the small group?',['Ripieno','Concertino','Continuo'],1,'The concertino is the solo group. The ripieno supplies the larger body of players.'],
 ['What is the recurring orchestral passage in Spring?',['Ritornello','Cadenza','Trio'],0,'It returns, sometimes in shortened form, between contrasting episodes.'],
 ['Which evidence best identifies imitation?',['A louder ending','A sustained bass note','Another part enters with the same idea'],2,'Imitation passes recognisable musical material between parts.']
],['cam','spring','handel','handelAudio']);

chapter('classical','Areas of study','Classical music','Area 2 · Follow chamber textures and sonata form.',[
 ['Classical style, roughly 1750–1820','Listen for balanced phrases, clear cadences, melody with accompaniment and contrasting themes. Some passages use Alberti bass or imitative exchanges. Chamber music is typically one player per part. Cambridge focuses on groups of three to six players.'],
 ['Mozart · Quintet for piano and winds in E♭, K. 452','Study the first movement, Largo–Allegro moderato. The five parts are piano, oboe, clarinet, horn and bassoon. Start by hearing the slow introduction and then the faster main section. Track how a phrase moves between the piano and individual winds and how the background changes from chordal support to conversational exchanges.'],
 ['Sonata form and key changes','In a major-key exposition, the first subject usually begins in the tonic. A transition typically leads to the dominant for the second subject (E♭ to B♭ in the Mozart). The codetta closes the exposition. The development may fragment and sequence motives through different keys. The recapitulation brings back the main material, with the second subject generally now in the tonic.'],
 ['Wider listening','Compare Haydn’s Piano Trio No. 39 in G with Mozart’s String Quartet K. 458. Identify the ensemble from timbre before making a claim about period or form.']
],[
 ['Which instrument is in Mozart’s K. 452?',['Violin','Clarinet','Flute'],1,'The quintet uses piano, oboe, clarinet, horn and bassoon.'],
 ['Where are themes often fragmented and moved through several keys?',['Development','Codetta','Introduction'],0,'The development works with earlier material and often moves through changing keys.'],
 ['What is usually different about the second subject in a major-key recapitulation?',['It always becomes minor','It is omitted','It returns in the tonic'],2,'This resolves the tonal contrast set up in the exposition.']
],['cam','mozart','mozartAudio']);

chapter('romantic','Areas of study','Romantic music','Area 3 · Hear how a single-movement orchestral work tells a story.',[
 ['Romantic style, broadly the nineteenth century','Useful clues include expanded orchestral colour, broad melodies, chromatic harmony and strong dynamic contrasts. Programme music depicts an extra-musical idea, scene or story. A symphonic poem is typically a single-movement orchestral programme piece. Some composers expressed a sense of national identity through subject matter or musical references.'],
 ['Smetana · Vltava from Má vlast','Hear the two springs in the rippling flute and clarinet figures before the broad river melody emerges. Follow the forest hunt (horn calls), village wedding (polka-style rhythms), moonlit scene (softer textures and sustained high strings) and St John’s Rapids (agitated, loud orchestration). The river tune eventually returns in a bright major-key form.'],
 ['Listen for a transformation','Compare the first river theme with its later return. Name something that stays recognisable and something that changes, such as mode, orchestration or dynamics. Then compare how Mendelssohn’s A Midsummer Night’s Dream overture uses orchestral colour to suggest a different world.']
],[
 ['Why is Vltava programme music?',['It depicts the course of a river','It is always in minor','It is for solo piano'],0,'Its musical scenes depict an extra-musical journey along the river.'],
 ['Which best supports hearing the hunt?',['A piano trill','Horn calls','Unaccompanied SATB singing'],1,'The horn timbre and call-like figures suggest hunting signals.'],
 ['What happens to the river theme after the rapids?',['It becomes spoken','It is replaced by a drum solo','It returns in major'],2,'The familiar tune is transformed from its earlier minor form.']
],['cam','river','riverAudio']);

chapter('words','Areas of study','Music and words','Area 4 · Explain how singers and composers make the text heard.',[
 ['Types of song','An art song is a composed setting of text for solo voice, often with expressive accompaniment. Choral music may use unison, SATB harmony, layered entries or a cappella singing (without instrumental accompaniment). A musical number can advance a story, reveal a character’s desire or change the mood.'],
 ['Word-setting','Syllabic means one note per syllable. Melismatic means several notes on one syllable. Word-painting illustrates meaning with sound, such as a rising scale on “climb”. Rap uses rhythmically delivered words. Call and response is an answering exchange between performers or groups.'],
 ['Follow the form','Strophic songs reuse the same music for successive stanzas. Through-composed settings keep introducing new music as the text unfolds. In pop and musical theatre, listen for intro, verse, chorus, bridge or middle eight, and outro.'],
 ['Cambridge listening starting points','Compare Libby Larsen’s Chanting to Paradise, Jonathan Dove’s The Passing of the Year and Pasek & Paul’s A Million Dreams. In any one song, pick a word or line and describe the actual change in pitch, dynamics or texture that highlights it.']
],[
 ['Five notes are sung on one syllable. What is this?',['Syllabic','Melismatic','Strophic'],1,'A melisma extends one syllable over several pitches.'],
 ['New lyrics use the same tune in each stanza. Which form?',['Strophic','Through-composed','Ritornello'],0,'The music repeats for successive stanzas.'],
 ['A vocal line falls sharply on “down.” What does this illustrate?',['Double-tracking','Modulation','Word-painting'],2,'The direction of the melody depicts the word’s meaning.']
],['cam','larsen','dove']);

chapter('dance','Areas of study','Music for dance','Area 5 · Compare tango, salsa and EDM through rhythm and timbre.',[
 ['Tango','Tango developed around the Río de la Plata, especially Buenos Aires and Montevideo. A traditional orquesta típica often includes bandoneons, violins, piano and double bass. The bandoneon is a free-reed instrument played with bellows. Marcado marks the beat firmly. The habanera rhythm can be counted in 2/4 as dotted quaver–semiquaver–quaver–quaver. Listen for accented phrasing and sudden contrasts.'],
 ['Salsa','Salsa draws heavily on Cuban traditions and developed across communities including Puerto Rican and Cuban musicians in New York. Listen for a two-bar clave organising pattern, congas, bongos, timbales, cowbell, bass, piano patterns and often brass and call-and-response vocals. In 3–2 son clave the three-stroke bar comes first (1, the “and” of 2, 4), then the two-stroke bar (2, 3). In 2–3 order the bars reverse.'],
 ['EDM form and production','A breakdown reduces layers. A build-up increases tension (e.g. accelerating drum subdivisions or a rising filter sweep), and a drop brings in a prominent beat or bass entry. A sample is reused recorded sound. A loop repeats a passage. A drum machine creates or sequences beats. Delay repeats the sound as echoes, reverb simulates lingering reflections and chorus thickens sound with slightly varied copies. Overdubbing adds a recording over existing tracks, double-tracking records another take of the same part, and multitracking records parts on separate tracks for mixing.'],
 ['Cambridge listening starting points','Try Piazzolla’s Libertango, Héctor Lavoe’s El Cantante and F-777’s Viking Arena. For each, name an audible rhythm or production feature and explain how it shapes the dance pulse.']
],[
 ['Which instrument strongly suggests tango?',['Tabla','Bandoneon','Bassoon'],1,'The bandoneon became characteristic of tango ensembles.'],
 ['The two-stroke bar precedes the three-stroke bar. Which clave direction?',['2–3','3–2','3–3'],0,'The numbers describe the stroke counts in playback order.'],
 ['Which effect creates distinct timed echoes?',['Chorus','Double-tracking','Delay'],2,'Delay repeats a copy after a time interval.']
],['cam','tango','effects'],'dance');

chapter('ensemble','Areas of study','Music for small ensemble','Area 6 · Recognise three traditions from the roles of their instruments.',[
 ['Chinese silk-and-bamboo ensembles','Jiangnan sizhu is associated with the lower Yangtze region, including Shanghai. The name points to strings and bamboo winds. Listen for dizi (transverse bamboo flute), xiao (end-blown flute), erhu (bowed two-string instrument), pipa (plucked lute), yangqin (hammered dulcimer) and sometimes light percussion. In heterophony, performers ornament a shared melody differently at the same time. This music has been played at social gatherings and in amateur clubs.'],
 ['Hindustani classical music','Rāga governs melodic movement, including characteristic notes and phrases. Tāla is a recurring rhythmic cycle. Listen for sitar or sarod as melody instruments, tanpura as a sustaining drone and tabla marking the rhythmic cycle. In a common instrumental format, ālāp introduces the rāga freely, jor introduces pulse without a fixed tāla, and jhālā often intensifies with rapid strokes. A gat is a fixed instrumental composition with tāla and usually tabla. The order and extent can vary by performance.'],
 ['Arab takht ensembles','A traditional takht may include oud (plucked lute), qānūn (plucked zither), nāy (end-blown flute), violin and riqq (frame drum with jingles). Maqām guides pitch and melodic development. An īqāʿ (plural īqāʿāt) is a rhythmic cycle, often described by low dum and higher tak strokes. A solo taqsīm is an improvised exploration of maqām and may be unmetered.'],
 ['Cambridge listening starting points','Try San Liu (Chinese National Orchestra), Rāga khamāj (Ravi Shankar) and Wasla en sabā (Al-Kindī Ensemble). Write down which sound carries melody, which marks rhythm or provides a drone, and whether there are simultaneous variants of the tune.']
],[
 ['Which instrument commonly supplies the Hindustani drone?',['Tabla','Tanpura','Riqq'],1,'The tanpura provides a repeating resonant pitch foundation.'],
 ['What is the function of an īqāʿ?',['Rhythmic cycle','Bowed instrument','Pitch register'],0,'An īqāʿ is a rhythmic pattern or cycle.'],
 ['What texture can result from different ornaments on one shared tune played together?',['Monophony','Chordal homophony','Heterophony'],2,'Simultaneous variants of the same tune create heterophony.']
],['cam','china','hetero','shanghai','india','maqam','arab']);

chapter('screen','Areas of study','Music for stage and screen','Area 7 · Link musical decisions to what the audience sees or does.',[
 ['Ballet','Music supports movement and mood. Listen for changes in pulse, accents, instrumentation and density that a choreographer can interpret. In Stravinsky’s The Rite of Spring, listen to the high opening bassoon and the irregularly accented repeated chords in the Augurs of Spring.'],
 ['Film','A leitmotif is a recurring musical idea associated with a character, place, object or concept. It can return with different harmony, tempo or orchestration. John Williams’s Star Wars is a Cambridge starting point. Listen for the brass fanfare quality and compare it with quieter scoring. Diegetic music belongs to the story world, such as music a character hears from a radio. Non-diegetic music is usually heard by the audience as underscore.'],
 ['Video games','A soundtrack can change with gameplay. Horizontal resequencing switches between segments. Vertical layering adds or removes simultaneous layers. Repeating loops can sustain exploration. Try Cambridge’s starting point, Yoko Shimomura’s Gran Saga soundtrack. A soundtrack album lets you study orchestration and themes. Use gameplay footage to judge whether music responds to player actions.'],
 ['Turn sound into an exam answer','Use feature + evidence + effect. For example, “A low string ostinato repeats while the brass enters more loudly, increasing tension before the reveal.” Give distinct points instead of adding several adjectives to one feature.']
],[
 ['The same melody appears every time a character arrives. What is it?',['Leitmotif','Cadenza','Clave'],0,'A leitmotif connects recurring music to a character or idea.'],
 ['When combat begins, percussion joins a track that keeps playing. What is this?',['Horizontal resequencing','Vertical layering','A ritornello'],1,'The music changes by adding a simultaneous layer.'],
 ['Which answer provides audible evidence?',['It is epic','It is from a film','A low ostinato repeats and the brass gets louder'],2,'Specific observations make your description checkable and support an explanation.']
],['cam','games','rite']);

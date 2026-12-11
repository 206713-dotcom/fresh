const listeningLinks={
 orchestra:['Philharmonia instrument demonstrations','https://philharmonia.co.uk/resources/instruments/'],
 harpsi:['Smithsonian harpsichord demonstration','https://www.si.edu/object/yt_2unB-S9JXV8'],
 band:['Fundación Juan March bandoneón performance','https://www.youtube.com/watch?v=Bw3RxEajsJ8'],
 china:['Grinnell College · sizhu recordings and instruments','https://omeka-s.grinnell.edu/s/MusicalInstruments/page/sizhu'],
 india:['Smithsonian Folkways · North Indian recordings','https://folkways.si.edu/north-india-instrumental-music-sitar-flute-sarangi/world/music/album/smithsonian'],
 indiaModels:['Grinnell College · Hindustani instruments','https://omeka-s.grinnell.edu/s/MusicalInstruments/page/raga'],
 arab:['MaqamWorld · takht instrument recordings','https://www.maqamworld.com/en/instr.php'],
 spring:['W. W. Norton · Vivaldi’s Spring','https://ilg.wwnorton.com/v2/enjmusic5ess/vivaldiseasonsspring_ee4/interact'],
 mozart:['Vancouver Symphony · Mozart K.452','https://www.youtube.com/watch?v=3aBh1VIJIfo'],
 river:['Czech Philharmonic · Smetana’s Vltava','https://www.youtube.com/watch?v=fiOGCwZGgXY']
};
const instruments={
 harpsichord:['Harpsichord','Keyboards','Wing-shaped case · keys · strings','Pressing a key lifts a jack whose plectrum plucks a string. The short, bright attack helps you hear its role in Baroque continuo.','harpsi','keyboard'],
 piano:['Piano','Keyboards','Keys · case · strings','A key drives a felt-covered hammer against strings. Touch can change the note’s dynamic.','orchestra','piano'],
 organ:['Pipe organ','Keyboards','Manual · pipes','Air from a wind supply sounds pipes. Compare its sustained tone with a plucked harpsichord.','orchestra','organ'],
 violin:['Violin','Strings','Scroll · fingerboard · bridge · f-holes','Four strings usually tuned G–D–A–E from low to high. Bowing sustains a note. Pizzicato gives a short plucked attack.','orchestra','bowed'],
 viola:['Viola','Strings','Scroll · wider body · fingerboard','Typically larger and lower than a violin. The lowest string is C, and alto clef is common.','orchestra','viola'],
 cello:['Cello','Strings','Endpin · bridge · fingerboard','The endpin supports the body on the floor. The cello often plays the bass line in Baroque chamber music.','orchestra','cello'],
 bass:['Double bass','Strings','Tall body · endpin · fingerboard','The lowest standard orchestral string instrument. Its usual written part sounds an octave lower.','orchestra','double-bass'],
 flute:['Flute','Woodwind','Mouth hole · keywork · tube','Air blows across an embouchure hole. Listen for a clear, airy upper register.','orchestra','flute'],
 oboe:['Oboe','Woodwind','Double reed · joints · bell','Two reed blades vibrate together. The penetrating tone can make the melody stand out above strings.','orchestra','oboe'],
 clarinet:['Clarinet','Woodwind','Single reed · keywork · bell','A single reed vibrates against a mouthpiece. The clarinet can contrast a dark lower register with a brighter higher register.','orchestra','clarinet'],
 bassoon:['Bassoon','Woodwind','Bent bocal · double reed · long body','A curved bocal carries air from the double reed into a long folded bore. Low and high registers can sound very different.','orchestra','bassoon'],
 sax:['Alto saxophone','Woodwind','Bent neck · keywork · upturned bell','A single reed produces sound, even though the body is usually made of brass.','orchestra','sax'],
 trumpet:['Trumpet','Brass','Mouthpiece · valves · flared bell','Vibrating lips generate the sound. Valves route the air through different lengths of tubing.','orchestra','trumpet'],
 horn:['Horn','Brass','Coiled tubing · valves · bell','The long coil ends in a wide bell. Listen for horn calls and sustained harmonic support.','orchestra','horn'],
 trombone:['Trombone','Brass','Slide · mouthpiece · bell','A sliding tube changes the effective length. It can connect pitches with a smooth glissando.','orchestra','trombone'],
 tuba:['Tuba','Brass','Wide bell · valves · looped tubing','A wide bore and long tube support a low brass register.','orchestra','tuba'],
 triangle:['Triangle','Percussion','Open corner · metal bar · beater','Strike the suspended metal bar for a bright ring. It is generally treated as unpitched.','orchestra','triangle'],
 timpani:['Timpani','Percussion','Head · bowl · pedal','These pitched drums can be tuned by changing head tension. Listen for rolls and low punctuation.','orchestra','drums'],
 cymbals:['Cymbals','Percussion','Metal plate · central bell','A struck cymbal produces a broad wash of frequencies. Two orchestral crash cymbals may be clashed together.','orchestra','cymbals'],
 guitar:['Classical guitar','Strings','Sound hole · frets · six strings','Pluck the strings with the fingers. The fretted fingerboard helps define pitches.','orchestra','guitar'],
 bandoneon:['Bandoneón','Tango','Button boards · folding bellows','The bellows move air through free reeds. Both ends use buttons. The bandoneón is characteristic of Río de la Plata tango.','band','bellows'],
 dizi:['Dizi','Chinese sizhu','Bamboo tube · blowing hole · membrane hole','A transverse flute. A thin membrane over a separate hole adds its distinctive buzzing colour.','china','bamboo'],
 erhu:['Erhu','Chinese sizhu','Two strings · long neck · small resonator','The bow hair passes between its two strings. It often ornaments a melody shared with other sizhu players.','china','erhu'],
 pipa:['Pipa','Chinese sizhu','Pear-shaped body · frets · strings','A four-string plucked lute. Fast repeated plucks can produce tremolo.','china','pipa'],
 yangqin:['Yangqin','Chinese sizhu','Trapezoid soundboard · bridges · beaters','A hammered dulcimer. Light beaters strike courses of strings stretched across the soundboard.','china','zither'],
 sitar:['Sitar','Hindustani','Gourd · raised frets · long neck','Plucked strings carry the melody, while sympathetic strings resonate. Strings can be pulled across a fret to bend pitch.','indiaModels','sitar'],
 sarod:['Sarod','Hindustani','Fretless fingerboard · skin-covered resonator','A plucked lute with a smooth metal fingerboard and sympathetic strings. Listen for sliding pitches in real recordings.','indiaModels','sarod'],
 tanpura:['Tanpura','Hindustani','Gourd · long neck · strings','Repeated plucks sustain a resonant drone that supports the melody and tonal centre.','india','tanpura'],
 tabla:['Tabla','Hindustani','Two drums · dark tuning spots','The smaller dayan and larger bayan produce contrasting timbres. The player articulates the tāla with characteristic strokes.','indiaModels','tabla'],
 oud:['Oud','Arab takht','Rounded bowl · short fretless neck','A plucked lute, typically with paired strings. The fretless neck allows flexible pitch inflection.','arab','oud'],
 qanun:['Qānūn','Arab takht','Trapezoid · courses of strings · levers','A plucked zither played flat, with small levers on many instruments for pitch adjustments.','arab','qanun'],
 nay:['Nāy','Arab takht','End-blown tube · finger holes','Air is blown against the edge of the open end. Listen for the breathy sound in the MaqamWorld examples.','arab','nay'],
 riqq:['Riqq','Arab takht','Frame · drumhead · jingles','A frame drum with paired jingles. Listen for the contrast between low dum strokes and brighter tak strokes.','arab','riqq']
};
const rooms=[
 ['b','Baroque continuo','Baroque music · Area 1','Mute the harpsichord, then mute the cello. Notice the different rhythmic and bass functions.',['violin','cello','harpsichord'],'spring'],
 ['c','Classical piano trio','Classical music · Area 2','Solo the piano. Its low–high–middle–high pattern demonstrates Alberti bass. Compare the recurring accompaniment with the violin phrase.',['violin','cello','piano'],'mozart'],
 ['r','Romantic orchestral colours','Romantic music · Area 3','Compare the sustained strings with the woodwind lines, horn, and late brass and timpani entries. Solo a family by selecting its instruments.',['violin','viola','cello','flute','oboe','clarinet','horn','trumpet','timpani'],'river'],
 ['z','Jiangnan silk and bamboo','Music for small ensemble · Area 6','The three parts trace a related contour with different rhythmic detail. Hear a real sizhu group to compare ornamentation and heterophony.',['dizi','erhu','pipa'],'china'],
 ['i','Hindustani roles','Music for small ensemble · Area 6','Separate melody, drone and pulse. This model uses an invented tune and regular drum pulses. Compare it with a real performance to hear rāga development and tāla.',['sitar','tanpura','tabla'],'india'],
 ['a','Arab takht roles','Music for small ensemble · Area 6','Compare the plucked and blown melodic lines and the percussion layer. Listen to the real examples for maqām intonation and īqāʿ patterns.',['oud','nay','riqq'],'arab'],
 ['t','Tango ensemble colours','Music for dance · Area 5','Solo the bandoneón approximation, then restore the violin and bass. Compare its role with a real bandoneón recording.',['bandoneon','violin','bass'],'band']
];
Object.assign(listeningLinks,{
 bachRecording:['Bach · Italian Concerto · Martha Goldstein (CC BY-SA 2.0)','https://commons.wikimedia.org/wiki/File:Johann_Sebastian_Bach_-_Italian_Concerto_-_F_Major_-_1st_movement.ogg'],
 classicalRecording:['Mozart · Eine kleine Nachtmusik · Advent Chamber Orchestra (CC BY-SA 2.0)','https://commons.wikimedia.org/wiki/File:Mozart_-_Eine_kleine_Nachtmusik_-_1._Allegro.ogg'],
 romanticRecording:['Smetana · Vltava · Musopen Symphony Orchestra (CC0)','https://commons.wikimedia.org/wiki/File:Smetana,_M%C3%A1_vlast_-_Vltava_-_The_Moldau.ogg'],
 bandRecording:['Poniol60 · Bandoneón (CC BY-SA 3.0)','https://commons.wikimedia.org/wiki/File:Bandone%C3%B3n.ogg'],
 sitarRecording:['Imdad Khan · Rāga Sohini, 1904 (public domain)','https://commons.wikimedia.org/wiki/File:Sohini_Qawwali.ogg'],
 oudRecording:['Houssem Bettaibi · Oud (CC BY-SA 3.0)','https://commons.wikimedia.org/wiki/File:OUD.ogg'],
 erhuRecording:['Zhang Peijian · Èrquán Yìngyuè (CC BY-SA 4.0)','https://commons.wikimedia.org/wiki/File:%E4%BA%8C%E6%B3%89%E6%98%A0%E6%9C%88.ogg'],
 iowa:['Lawrence Fritts · University of Iowa Musical Instrument Samples','https://theremin.music.uiowa.edu/MIS.html']
});
const galleryRecordings={
 harpsichord:'bachRecording',bandoneon:'bandRecording',sitar:'sitarRecording',oud:'oudRecording',erhu:'erhuRecording',
 ...Object.fromEntries('violin viola cello bass flute oboe clarinet bassoon sax horn trumpet trombone tuba guitar triangle cymbals piano'.split(' ').map(id=>[id,'iowa']))
};
Object.assign(listeningLinks,{
 xiao:['Grinnell College · Xiao','https://omeka-s.grinnell.edu/s/MusicalInstruments/item/1250'],
 sheng:['Grinnell College · Sheng','https://omeka-s.grinnell.edu/s/MusicalInstruments/item/1248'],
 bansuri:['Grinnell College · Bansuri','https://omeka-s.grinnell.edu/s/MusicalInstruments/item/2108'],
 shehnai:['Grinnell College · Shehnai','https://omeka-s.grinnell.edu/s/MusicalInstruments/item/1245']
});
Object.assign(instruments,{
 xiao:['Xiao','Chinese sizhu','Bamboo tube · end-blown mouthpiece','This vertical bamboo flute sometimes appears as an auxiliary instrument in Jiangnan silk-and-bamboo ensembles.','xiao','xiao'],
 sheng:['Sheng','Chinese sizhu','Bamboo pipes · wind chamber · mouthpiece','A mouth organ with free reeds. The small sheng described by Grinnell is characteristic of central Chinese sizhu ensembles.','sheng','sheng'],
 bansuri:['Bansuri','Hindustani','Bamboo tube · side-blown embouchure','This transverse flute is used as a solo melody instrument in Hindustani performance. Pannalal Ghosh helped establish its modern concert role.','bansuri','bansuri'],
 shehnai:['Shehnai','Hindustani','Double reed · conical body · flared bell','The shehnai is a double-reed instrument heard in ceremonies and on the Hindustani concert stage.','shehnai','shehnai']
});
const instrumentScans={
 violin:['263c94d303f9409e8e82f6d2fa394875','Stradivari violin, 1737 · Fraunhofer CT and photogrammetry via Gianpaolo Coro','https://sketchfab.com/3d-models/antonio-stradivari-violin-from-1737-263c94d303f9409e8e82f6d2fa394875'],
 harpsichord:['fb9a6bd7e2a54f7aae962488bad68d73','Harpsichord · LSU Museum of Art','https://sketchfab.com/3d-models/harpsichord-fb9a6bd7e2a54f7aae962488bad68d73'],
 viola:['8536f538e18e4097a3012321a07e00c1','Viola model · Moshe Caine','https://sketchfab.com/3d-models/viola-8536f538e18e4097a3012321a07e00c1'],
 cello:['8545b3bfe7f94800a46774095a3e22b2','Cello and bow model · Deanora','https://sketchfab.com/3d-models/cello-8545b3bfe7f94800a46774095a3e22b2'],
 sitar:['db6c1cccdd5b4127b34d819dcdc0f63b','Sitar and surbahar · Musical Instruments Museum, Brussels / Geoffrey Marchal','https://sketchfab.com/3d-models/sitar-and-surbahar-db6c1cccdd5b4127b34d819dcdc0f63b']
};
const galleryReferenceOnly=new Set(['xiao','sheng','bansuri','shehnai']);

const constructionReferences={
 violin:['Stradivari violin · Metropolitan Museum of Art','https://www.metmuseum.org/art/collection/search/503045'],
 cello:['The Marylebon Stradivarius · Smithsonian','https://www.si.edu/object/stradivarius-violoncello-marylebon%3Anmah_739717'],
  sitar:['Sitar construction · Grinnell College','https://omeka-s.grinnell.edu/s/MusicalInstruments/item/631'],
 sheng:listeningLinks.sheng,bansuri:listeningLinks.bansuri,shehnai:listeningLinks.shehnai
};

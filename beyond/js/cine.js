/* Fresh Beyond: 3D films. One moving picture from beginning to end: a camera flies through sets built in code (js/cine-kit.js, on
   three.js), nothing is a video file, and every picture is worked out from the time alone, so any moment can be opened at once.
   While it plays or stands still the student can drag to look round; at some places the film stops and hands over a slider.
   The script of a film is beyond/cine/<lecture>.js:
     Cine.add(id, { title, sub, make(K) → {scenes: [...] } })   a scene: { say, set, draw(f), over: [...], play: {...} } or { k: 'q', … } as in FORMAT.md §7
     draw(f)    puts the set in the state of this moment: f.t seconds, f.d length, f.u 0..1, f.at(k) the second at which sentence k
                starts, f.p(k, dur) 0..1 from sentence k on, f.cam(from, to, fov), f.val the slider's value (or null)
     over       what is written on the picture: { at: k, to: k, html | tex, pos: 'tl' … or w: point or f => point, cls }
     play       { label, min, max, value, fmt(v), hint }   the film stops after the narration until the student goes on
   Scenes with the same set flow into each other; a new set is reached by flying through the old picture.
   Words, timing and recordings work as for the other films (js/vl-core.js, js/narration.js, FORMAT.md §3).                       */
(function () {
  'use strict';
  const Core = window.BVLCore, V = 'n14', REC = ['aa-1-2', 'ai-1-1', 'ai-1-2', 'ai-1-3', 'ai-1-4', 'ai-2-1', 'ai-2-2', 'ai-3-1', 'ai-3-2', 'ai-3-3', 'al-1-1', 'al-1-2', 'al-1-3', 'al-2-1', 'al-2-2', 'al-2-3', 'al-3-2', 'al-4-1', 'al-4-2', 'as-2-1', 'as-2-2', 'as-3-1', 'bi-2-1', 'br-1-1', 'br-1-2', 'br-1-3', 'br-1-4', 'br-2-1', 'br-2-2', 'br-2-3', 'br-3-1', 'br-3-3', 'cl-2-1', 'cm-2-2', 'cr-2-1', 'cs-2-1', 'ds-2-2', 'ea-1-1', 'ea-1-2', 'ea-1-3', 'ea-2-1', 'ea-2-2', 'ea-2-3', 'ea-2-4', 'ea-3-1', 'ea-3-2', 'ec-2-1', 'el-2-1', 'em-2-4', 'fi-2-2', 'fl-3-1', 'fo-1-1', 'fo-1-2', 'fo-3-2', 'gc-3-1', 'ge-3-1', 'gm-1-1', 'gm-1-2', 'gm-1-3', 'gm-1-4', 'gm-2-1', 'gm-2-2', 'gm-2-3', 'gm-2-4', 'gm-3-1', 'hp-1-1', 'hp-1-2', 'hp-3-1', 'ht-1-1', 'ht-1-2', 'ht-1-3', 'ht-1-4', 'ht-2-1', 'ht-2-2', 'ht-2-3', 'ht-2-4', 'ht-3-1', 'li-3-1', 'lw-1-2', 'mc-2-1', 'ml-2-1', 'ne-1-1', 'ne-1-2', 'ne-2-1', 'nt-1-2', 'oc-1-2', 'oi-3-1', 'ow-3-1', 'pa-1-1', 'pa-1-2', 'pa-1-3', 'pa-1-4', 'pa-2-1', 'pa-2-2', 'pa-2-3', 'pa-2-4', 'pa-3-1', 'pc-1-2', 'pc-2-2', 'pc-3-2', 'ph-3-1', 'pn-2-1', 'po-1-1', 'qm-1-1', 'qm-2-1', 'qm-2-2', 'ra-1-1', 'sa-2-1', 'se-3-1', 'st-1-1', 'st-1-2', 'st-1-3', 'st-2-1', 'st-2-2', 'st-2-3', 'st-2-4', 'st-3-1', 'st-3-2', 'tc-2-2', 'th-1-2', 'to-1-2'],   // the films that have a recording
    LIST = {
      'aa-1-1': "Seventeen flying carpets", 'aa-1-2': "Eight shuffles and nothing happened", 'aa-2-1': "The llama on the endless stairs", 'aa-3-1': "Two beavers and the number six", 'aa-3-2': "The hen who scratched a song", 'ai-1-1': "Nobody can define a lemon", 'ai-1-2': "One straight cut", 'ai-1-3': "The catapult that taught itself", 'ai-1-4': "The ride that learned by heart", 'ai-2-1': "One snip", 'ai-2-2': "Flying over a cat", 'ai-2-3': "The mouse that built a mountain", 'ai-3-1': "The train that lays its own track", 'ai-3-2': "Words are places", 'ai-3-3': "The owl with no meaning", 'ai-3-4': "A thousand kites", 'al-1-1': "The longest bookshelf", 'al-1-2': "The penguin problem", 'al-1-3': "Every way to pack a suitcase", 'al-2-1': "Pour water in a maze", 'al-2-2': "Nine treasures and one sleeping dragon", 'al-2-3': "The travelling salesman", 'al-3-1': "The octopus that counts to 255", 'al-3-2': "The letter that weighs 181 others", 'al-3-3': "The sunflower that turned round", 'al-4-1': "The army that carries a secret", 'al-4-2': "The secret you make in public", 'al-4-3': "The window anyone can scramble", 'as-1-1': "The rainbow with holes in it", 'as-1-2': "The guinea pig and nobody", 'as-2-1': "A very slow fire", 'as-2-2': "The heavier, the smaller", 'as-3-1': "Everything runs away", 'as-3-2': "The channel with nothing on", 'as-4-1': "The seal and the four hundred volcanoes", 'as-4-2': "The star that came through the ground", 'bi-1-1': "You can’t unfry an egg", 'bi-2-1': "The machine that reads you", 'br-1-1': "The tree that is two hundred years tall", 'br-1-2': "The train that reads in threes", 'br-1-3': "A planet with a pulse", 'br-1-4': "The hall of 3,280 people", 'br-2-1': "The ant as big as a bus", 'br-2-2': "A flock with no leader", 'br-2-3': "The pond where nothing moves", 'br-3-1': "The mole in the cellar", 'br-3-2': "The cup that’s already gone", 'br-3-3': "The duck that isn’t yellow", 'br-3-4': "The same rabbit, twice", 'br-3-5': "The peacock who knew everything", 'cl-1-1': "The bear on the roof", 'cl-1-2': "The grandmother who never comes alone", 'cl-2-1': "Why the wind blows", 'cl-2-2': "Ninety-nine dry cats", 'cl-3-1': "The bags nobody collects", 'cm-1-1': "A sheep and her ghosts", 'cm-1-2': "The lake that isn’t there", 'cm-1-3': "The piano that blew up", 'cm-2-1': "The hedgehog always wins", 'cm-2-2': "Falling and missing", 'cm-2-3': "The lemur’s cheapest jump", 'cm-3-1': "The koala who took it all", 'cm-3-2': "The spin that never lasts", 'cr-1-1': "The masked ball", 'cr-1-2': "You can still see the zebra", 'cr-2-1': "A lock that anyone can close", 'cr-2-2': "The bank that’s only a front", 'cr-3-1': "The crocodile in the yellow vest", 'cs-1-1': "The frog on the last step", 'cs-2-1': "A machine that obeys", 'ds-1-1': "The slow spider wins", 'ds-2-2': "Trees and heaps", 'ea-1-1': "Three circles in the dark", 'ea-1-2': "One step from Brazil to Africa", 'ea-1-3': "The island and the fire", 'ea-2-1': "The wind that warms itself", 'ea-2-2': "The calm in the middle", 'ea-2-3': "Two hills of water", 'ea-2-4': "A wave as fast as a plane", 'ea-3-1': "The whole valley is shining", 'ea-3-2': "The day the equator froze", 'ea-3-3': "The tap and the plughole", 'ea-4-1': "The dead man who kept time", 'ea-4-2': "The dinosaurs came at bedtime", 'ec-1-1': "The goat and the fence", 'ec-2-1': "The square that does the sums", 'el-1-1': "The mountain in the wire", 'el-2-1': "The gate", 'em-1-1': "The parcel nobody has to open", 'em-2-4': "How light was found", 'fi-1-1': "The loan that never ends", 'fi-2-2': "Do not put all your eggs", 'fl-1-1': "One jug of water", 'fl-3-1': "Why planes really fly", 'fo-1-1': "The castle made of waves", 'fo-1-2': "Arrows that draw anything", 'fo-2-1': "The frog in the piano", 'fo-2-2': "The thief in the shaky photo", 'fo-3-1': "The aardvark who dug up last summer", 'fo-3-2': "The bear that swallowed a key", 'gc-1-1': "The party that can’t be odd", 'gc-3-1': "Six handshakes", 'ge-1-1': "Two black dogs and a yellow puppy", 'ge-1-2': "Two dragons swap tails", 'ge-2-1': "A hundred moths on one tree", 'ge-2-2': "The storm that took the colours", 'ge-3-1': "Species and trees", 'gm-1-1': "The machine that beats two clever players", 'gm-1-2': "The winner who never won", 'gm-1-3': "The troll who starts at the end", 'gm-1-4': "The best corner doesn’t exist", 'gm-2-1': "More than one whole cake", 'gm-2-2': "One vote, five winners", 'gm-2-3': "Five fish too many", 'gm-2-4': "The road that made it worse", 'gm-3-1': "The cent that buried a car", 'gm-3-2': "The price that nobody set", 'gm-3-3': "The second-longest neck", 'gm-3-4': "The table that leans", 'hp-1-1': "The pump", 'hp-1-2': "The tennis court in your chest", 'hp-2-1': "Everything goes out of the window", 'hp-2-2': "One teaspoon", 'hp-3-1': "The hat shop", 'hp-3-2': "One in ninety one", 'hp-4-1': "The house that runs", 'hp-4-2': "What the whale knows", 'hp-5-1': "The balloon in your blood", 'hp-5-2': "One purple sheep", 'ht-1-1': "The ditch in the cloud", 'ht-1-2': "The hill that got longer", 'ht-1-3': "Nearly all of it is air", 'ht-1-4': "A hundred hands under a car", 'ht-2-1': "Dominoes that can add", 'ht-2-2': "The water that falls upwards", 'ht-2-3': "Silence from more sound", 'ht-2-4': "It has no idea that you exist", 'ht-3-1': "This house is heated by winter", 'ht-3-2': "The shower that answers late", 'ht-3-3': "The jam that drives backwards", 'ht-3-4': "Why the line is so long", 'li-1-1': "Two of these are called…", 'li-3-1': "A family tree of the world", 'lw-1-1': "No vehicles in the park", 'lw-1-2': "A deal is a deal", 'mc-1-1': "The till on the hill", 'mc-1-2': "Ten tractors, one farmer", 'mc-2-1': "What money is", 'mc-2-2': "The shoe factory with nobody in it", 'mc-3-1': "The tortoise that outgrew its rock", 'ml-1-1': "The beam on the springs", 'ml-1-2': "The bed that only knew Tuesday", 'ml-2-1': "Rolling downhill", 'ml-2-2': "Forty-one stupid trees", 'ml-3-1': "Sixteen lobsters and one nose", 'ne-1-1': "Stronger than lightning", 'ne-1-2': "The spark", 'ne-2-1': "The gap", 'ne-2-2': "The man who left no tracks", 'ne-3-1': "The flamingo in your eye", 'ne-3-2': "The badger who catches guesses", 'ne-4-1': "The bed that runs aground", 'ne-4-2': "Ninety-six dachshunds", 'ne-5-1': "The forest that waits for surprises", 'ne-5-2': "The river with no gaps", 'nt-1-1': "The last block of ice", 'nt-1-2': "The clock that keeps only the leftovers", 'oc-1-1': "The molecule that snaps straight", 'oc-1-2': "The reflection that smells different", 'oi-1-1': "Eight queens who can’t stand each other", 'oi-3-1': "Maps full of points", 'ow-1-1': "The elephant, the mouse and the rope", 'ow-1-2': "The swan and the ferry", 'ow-2-1': "The race that everybody wins", 'ow-3-1': "Light plus light makes darkness", 'ow-3-2': "The spy who can’t see who’s winning", 'pa-1-1': "The full hotel", 'pa-1-2': "The missing scarf", 'pa-1-3': "The race that can't end", 'pa-1-4': "The coast with no length", 'pa-2-1': "The sentence nobody can say", 'pa-2-2': "The sum nobody can finish", 'pa-2-3': "Never a fifth colour", 'pa-2-4': "Seven bridges", 'pa-3-1': "The same balloon", 'pa-3-2': "The stairs that only go up", 'pa-3-3': "The popular squirrel", 'pa-3-4': "Better at everything, and still worse", 'pc-1-1': "The sloth and the monkeys", 'pc-1-2': "Bread out of air", 'pc-2-1': "The cheetah who breathes out acid", 'pc-2-2': "Two men and one dead frog", 'pc-3-1': "The cricket who plays the temperature", 'pc-3-2': "The road over the pass", 'pc-4-1': "The yak with a hole in her bag", 'ph-1-1': "The penguin and the wet street", 'ph-1-2': "The barber who can’t exist", 'ph-2-1': "The only real barn", 'ph-2-2': "The goose who cried fox", 'ph-3-1': "Minds and selves", 'ph-3-2': "Five for one", 'ph-4-1': "The marble in his head", 'ph-4-2': "Whose now?", 'pn-1-1': "Lighter than its own parts", 'pn-1-2': "The banana that fires at you", 'pn-2-1': "Chain reactions and small suns", 'pn-3-1': "The string that holds up a bus", 'pn-3-2': "Two strawberries, one melon", 'pn-3-3': "The dog full of antimatter", 'pn-4-1': "The magpie and the dead stars", 'pn-4-2': "The otter with nobody to hold", 'po-1-1': "From votes to seats", 'po-1-2': "The vote that never counted", 'po-2-1': "One old man", 'po-2-2': "The meerkat who fought a lion", 'po-3-1': "The war of the hundred apple trees", 'po-3-2': "Ten moose and one fire", 'po-4-1': "The tortoise with a hundred books", 'po-4-2': "A hundred and one lemmings", 'qm-1-1': "The answer that expires", 'qm-1-2': "Half a coin", 'qm-2-1': "The shapes of atoms", 'qm-2-2': "Turn it twice", 'qm-3-1': "The floor nobody can touch", 'qm-3-2': "Sixteen guinea pigs and a gorilla", 'qm-4-1': "The fly in the dark cathedral", 'qm-4-2': "The lizard who couldn’t copy", 'ra-1-1': "The gap you can never see", 'ra-1-2': "The kangaroo who never arrives", 'ra-2-1': "Bamboo on every fraction", 'ra-2-2': "One scarf for two", 'ra-3-1': "How big is a camel’s shadow?", 'ra-3-2': "The turtle who’s still dry", 'ra-4-1': "The marmot who can get off anywhere", 'ra-4-2': "Eight ants and one snail", 'sa-1-1': "The pelican and the pot", 'sa-1-2': "A hundred lamps", 'sa-2-1': "Could it be chance?", 'sa-2-2': "The fox in the chicken suit", 'sa-3-1': "The coach who shouts", 'sa-3-2': "A hundred lights", 'sa-4-1': "The shadow that lies", 'sa-4-2': "The town with two waters", 'se-1-1': "The church that hung from the ceiling", 'se-1-2': "The net made of glass", 'se-2-1': "The hippo and the lazy plank", 'se-2-2': "Fourteen hippos on a stick", 'se-3-1': "The sharp corner", 'se-3-2': "The beaver who built a plane", 'se-4-1': "The ducks who fell into step", 'se-4-2': "The walrus and the chair", 'st-1-1': "The football and the peppercorn", 'st-1-2': "The planet that leans", 'st-1-3': "A merry-go-round of moons", 'st-2-1': "A star on the anvil", 'st-2-2': "The night of the balloons", 'st-2-3': "The shark and the stars", 'st-2-4': "Black holes", 'st-3-1': "The moth and the lighthouse", 'st-3-2': "The planet in three quilts", 'st-3-3': "The table for the whole galaxy", 'st-4-1': "The tree in the dark", 'st-4-2': "The hiss", 'tc-1-1': "The ghost who can’t count", 'tc-1-2': "The rat at the bottom of the pile", 'tc-2-1': "The flamingo and the endless row", 'tc-2-2': "The question no program answers", 'tc-3-1': "The raccoon and the million-dollar door", 'tc-3-2': "The fox who tells you nothing", 'tc-4-1': "A thousand pigeons for a picture of nothing", 'tc-4-2': "The elephant who forgets everything", 'th-1-1': "The walrus who made fire", 'th-1-2': "The match that un-burns", 'th-2-1': "The loneliest house on the island", 'th-2-2': "Half the puffins have nothing", 'th-3-1': "The yak who couldn’t make tea", 'th-3-2': "The sleepwalking pig", 'th-4-1': "The lift to absolute zero", 'th-4-2': "Never sit on the nail", 'th-5-1': "The chameleons who can’t decide", 'to-1-1': "Twelve holes in the Moon", 'to-1-2': "The paper with one side", 'to-2-1': "The snake with three ends", 'to-2-2': "The picture that needs both nails", 'to-3-1': "The chameleon who proved it", 'to-3-2': "The doughnut in the rat’s head", 'to-4-1': "The village inside itself"
    };
  const MEDIA = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) ? '' : 'https://junyi-chai.github.io/fresh-media/beyond/';
  const STILL = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, LETTERS = 'ABCD';
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const inl = s => window.GC ? GC.inline(String(s == null ? '' : s)) : esc(s), tex = (s, d) => window.GC ? GC.tex(s, d) : esc(s);
  const mmss = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const LIB = {}, scripts = {};
  const need = src => scripts[src] || (scripts[src] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete scripts[src]; s.remove(); no(new Error('missing ' + src)); }; document.head.appendChild(s); }));
  const add = (id, f) => { LIB[id] = f; };

  /* ---------- the picture ---------- */
  const VERT = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }';
  function screen(canvas, film) {
    const T3 = window.THREE, R = new T3.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
    R.autoClear = false; R.setPixelRatio(1); if (!R.capabilities.isWebGL2) { R.dispose(); throw new Error('no WebGL 2'); }
    const K = CineKit.kit(T3, R), made = film.make(K), cam = new T3.PerspectiveCamera(45, 1.6, .05, 2000);
    const quad = new T3.Mesh(new T3.PlaneGeometry(2, 2)), qs = new T3.Scene(); quad.frustumCulled = false; qs.add(quad);
    const sm = (frag, un) => new T3.ShaderMaterial({ uniforms: un, vertexShader: VERT, fragmentShader: frag, depthTest: false, depthWrite: false });
    const P = {
      copy: sm('uniform sampler2D a; varying vec2 v; void main(){ gl_FragColor=texture2D(a,v); }', { a: { value: null } }),
      bright: sm('uniform sampler2D a,b; uniform float k; varying vec2 v; void main(){ vec3 c=mix(texture2D(a,v).rgb,texture2D(b,v).rgb,k); float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.5,1.,l),1.); }', { a: { value: null }, b: { value: null }, k: { value: 0 } }),
      blur: sm('uniform sampler2D a; uniform vec2 d; varying vec2 v; void main(){ vec3 c=texture2D(a,v).rgb*.2270; c+=(texture2D(a,v+d*1.385).rgb+texture2D(a,v-d*1.385).rgb)*.3162; c+=(texture2D(a,v+d*3.231).rgb+texture2D(a,v-d*3.231).rgb)*.0703; gl_FragColor=vec4(c,1.); }', { a: { value: null }, d: { value: new T3.Vector2() } }),
      out: sm(`uniform sampler2D a,b,g,g2; uniform float k,glow,t,dim,soft,asp; varying vec2 v;
        float h(vec2 p){ return fract(sin(dot(p,vec2(12.99,78.23)))*43758.55); }
        vec3 pull(sampler2D s, vec2 p, float z, float r){ vec2 c=(p-.5)*z; vec3 o=vec3(0.); for(int i=0;i<6;i++){ float q=1.-r*float(i)/6.; o+=texture2D(s,.5+c*q).rgb; } return o/6.; }
        void main(){ vec3 c;
          if(k<=0.) c=texture2D(b,v).rgb; else { float e=k*k*(3.-2.*k); vec3 A=pull(a,v,1.-.45*k*k,.22*k), B=pull(b,v,1.28-.28*e,.14*(1.-e)); float m=length((v-.5)*vec2(asp,1.)); float w=smoothstep(m*.55,m*.55+.45,k*1.06); c=mix(A,B,w); }
          c+=(texture2D(g,v).rgb*.6+texture2D(g2,v).rgb*.7)*glow;
          vec2 q=v-.5; c*=1.-.42*dot(q,q)*1.7; c*=dim; c+=(h(v*917.+fract(t))-.5)*.012; gl_FragColor=vec4(c,1.); }`,
        { a: { value: null }, b: { value: null }, g: { value: null }, g2: { value: null }, k: { value: 0 }, glow: { value: .55 }, t: { value: 0 }, dim: { value: 1 }, soft: { value: 0 }, asp: { value: 1.6 } }),
    };
    const opt = { depthBuffer: false, stencilBuffer: false }, ms = () => { const r = new T3.WebGLMultisampleRenderTarget(4, 4, { stencilBuffer: false }); r.samples = 4; return r; };
    const A = ms(), B = ms(), HO = new T3.WebGLRenderTarget(4, 4, opt), g1 = new T3.WebGLRenderTarget(4, 4, opt), g1b = new T3.WebGLRenderTarget(4, 4, opt), g2 = new T3.WebGLRenderTarget(4, 4, opt), g2b = new T3.WebGLRenderTarget(4, 4, opt);
    let W = 0, H = 0, q = 1, cw = 1, ch = 1;
    function size(w, h) {
      cw = w; ch = h; const d = Math.min(window.devicePixelRatio || 1, 2), s = Math.min(1, 1920 / (w * d)) * d * q, nw = Math.max(16, Math.round(w * s)), nh = Math.max(16, Math.round(h * s)); if (nw === W && nh === H) return; W = nw; H = nh;
      R.setSize(W, H, false); A.setSize(W, H); B.setSize(W, H); const hs = film.debugHole || .72; HO.setSize(Math.round(W * hs), Math.round(H * hs)); g1.setSize(W >> 2, H >> 2); g1b.setSize(W >> 2, H >> 2); g2.setSize(W >> 4, H >> 4); g2b.setSize(W >> 4, H >> 4);
      K._res.value.set(W, H); K._pxr.value = Math.max(.7, W / 1180); cam.aspect = W / H; K.aspect = W / H;
    }
    const pass = (m, to) => { quad.material = m; R.setRenderTarget(to); R.render(qs, flat); }, flat = new T3.Camera();
    const look = { yaw: 0, pitch: 0, zoom: 1 }, tmp = new T3.Vector3(), sph = new T3.Spherical();
    // the state of one scene at one moment: what it shows and where its camera stands
    function state(S, t, T, val) {
      const X = K.sets[S.set]; if (!X) throw new Error('no set ' + S.set); X.clear(); K._clock.value = T;
      const f = { t, T, d: S.d, u: cl(t / S.d), val: val == null ? null : val, K, X, aspect: K.aspect, phone: K.aspect < 1.1, at: k => Core.uAt(S, k) * S.d, p: (k, dur, soft) => { const z = cl((t - Core.uAt(S, k) * S.d) / (dur || 1.2)); return soft === 0 ? z : ease(z); }, c: { p: new T3.Vector3(0, 0, 6), l: new T3.Vector3(), f: 45, roll: 0 }, cam(p, l, fov, roll) { this.c.p.set(...p); this.c.l.set(...(l || [0, 0, 0])); this.c.f = fov || 45; this.c.roll = roll || 0; } };
      if (X.sky) X.sky.a = 1; if (X.hole) { X.hole.U.disc.value = 0; X.hole.U.stars.value = 1; X.hole.U.bend.value = 1; }
      f.post = { glow: .55, dim: 1 }; S.draw(f); X.ready(); S._post = f.post; return f.c;
    }
    const endCam = new Map();
    function camera(c) {
      tmp.copy(c.p).sub(c.l); if (look.yaw || look.pitch || look.zoom !== 1) { sph.setFromVector3(tmp); sph.theta -= look.yaw; sph.phi = cl(sph.phi - look.pitch, .05, Math.PI - .05); sph.radius *= look.zoom; tmp.setFromSpherical(sph); }
      cam.position.copy(c.l).add(tmp); cam.up.set(Math.sin(c.roll), Math.cos(c.roll), 0); cam.lookAt(c.l);
      const wide = 1.5, half = Math.tan(c.f * Math.PI / 360) * Math.max(1, Math.pow(wide / K.aspect, .82)); cam.fov = Math.atan(half) * 360 / Math.PI; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    function shoot(S, t, T, val, prev, to) {
      let from = null; if (prev && prev.set === S.set && t < (S.flow || 1.6)) { from = endCam.get(prev); if (!from) { from = state(prev, prev.d, T, null); endCam.set(prev, from); } }
      let c = state(S, t, T, val); if (from) { const k = ease(t / (S.flow || 1.6)); c = { p: from.p.clone().lerp(c.p, k), l: from.l.clone().lerp(c.l, k), f: lerp(from.f, c.f, k), roll: lerp(from.roll, c.roll, k) }; }
      camera(c); const X = K.sets[S.set]; if (X.sky) X.sky.position.copy(cam.position);
      if (X.hole) { const U = X.hole.U; U.cam.value.copy(cam.position); U.rot.value.setFromMatrix4(cam.matrixWorld); const h = Math.tan(cam.fov * Math.PI / 360); U.tanF.value.set(h * cam.aspect, h); U.far.value = 20; R.setRenderTarget(HO); R.render(X.hole.scene, flat); P.copy.uniforms.a.value = HO.texture; R.setRenderTarget(to); R.clear(); pass(P.copy, to); R.clearDepth(); R.render(X.scene, cam); }
      else { R.setRenderTarget(to); R.setClearColor(X.scene.background || 0x000000, 1); R.clear(); R.render(X.scene, cam); }
      return S._post;
    }
    function render(list, i, t, T, val) {
      const S = list[i], prev = list[i - 1], cut = prev && prev.set !== S.set && !STILL, TR = 1, k = cut ? cl(t / TR) : 1; let pa = null;
      if (cut && k < 1) pa = shoot(prev, prev.d, T, null, null, A);
      const pb = shoot(S, t, T, val, prev, B), po = { glow: pa ? lerp(pa.glow, pb.glow, k) : pb.glow, dim: pa ? lerp(pa.dim, pb.dim, k) : pb.dim };
      P.bright.uniforms.a.value = A.texture; P.bright.uniforms.b.value = B.texture; P.bright.uniforms.k.value = pa ? k : 1; pass(P.bright, g1);
      const bl = (src, dst, w, h, n) => { for (let j = 0; j < n; j++) { P.blur.uniforms.a.value = src.texture; P.blur.uniforms.d.value.set((1 + j) / w, 0); pass(P.blur, dst); P.blur.uniforms.a.value = dst.texture; P.blur.uniforms.d.value.set(0, (1 + j) / h); pass(P.blur, src); } };
      bl(g1, g1b, W >> 2, H >> 2, 2); P.copy.uniforms.a.value = g1.texture; pass(P.copy, g2); bl(g2, g2b, W >> 4, H >> 4, 2);
      const u = P.out.uniforms; u.a.value = A.texture; u.b.value = B.texture; u.g.value = g1.texture; u.g2.value = g2.texture; u.k.value = pa ? Math.max(k, .0001) : 0; u.glow.value = po.glow; u.dim.value = po.dim; u.t.value = T; u.asp.value = W / H; pass(P.out, null);
      return pa ? k : 1;
    }
    const pv = new T3.Vector3();
    return {
      K, scenes: made.scenes, size, render, look, quality(v) { if (v != null) { q = v; const w = cw, h = ch; W = 0; size(w, h); } return q; },
      project(w) { pv.copy(w).project(cam); return [(pv.x + 1) * 50, (1 - pv.y) * 50, pv.z < 1]; }, forget: () => endCam.clear(),
      end() { try { Object.values(K.sets).forEach(X => X.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); })); [A, B, HO, g1, g1b, g2, g2b].forEach(r => r.dispose()); R.dispose(); R.forceContextLoss(); } catch (e) { } },
    };
  }

  /* ---------- the score: a few soft notes made in the browser, under the voice ---------- */
  function score() {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; let c, out, lp, os = [], root = -1; const CH = [[55, 82.41, 110, 164.81], [49, 73.42, 98, 146.83], [43.65, 65.41, 87.31, 130.81], [58.27, 87.31, 116.54, 174.61]];
    const start = () => { if (c) return; c = new AC(); out = c.createGain(); out.gain.value = 0; lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420; lp.connect(out); out.connect(c.destination); os = CH[0].flatMap((f, i) => [-1, 1].map(d => { const o = c.createOscillator(), g = c.createGain(), p = c.createStereoPanner ? c.createStereoPanner() : null; o.type = i < 2 ? 'sine' : 'triangle'; o.frequency.value = f; o.detune.value = d * 6; g.gain.value = [.5, .26, .2, .1][i]; o.connect(g); if (p) { p.pan.value = d * .6; g.connect(p); p.connect(lp); } else g.connect(lp); o.start(); return [o, i]; })); };
    return {
      play(on) { try { if (on) { start(); if (c.state === 'suspended') c.resume(); } if (c) out.gain.setTargetAtTime(on ? .075 : 0, c.currentTime, on ? 1.2 : .25); } catch (e) { } },
      to(m) { if (!c || m === root) return; root = m; const ch = CH[m % CH.length]; os.forEach(([o, i]) => o.frequency.setTargetAtTime(ch[i], c.currentTime, .9)); lp.frequency.setTargetAtTime(340 + 160 * (m % 3), c.currentTime, 2); },
      pass() { if (!c) return; const n = c.sampleRate * 1.6 | 0, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1); const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime; s.buffer = b; f.type = 'bandpass'; f.Q.value = .8; f.frequency.setValueAtTime(160, t); f.frequency.exponentialRampToValueAtTime(900, t + .6); f.frequency.exponentialRampToValueAtTime(120, t + 1.5); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.35, t + .55); g.gain.linearRampToValueAtTime(0, t + 1.5); s.connect(f); f.connect(g); g.connect(out); s.start(); },
      end() { try { if (c) c.close(); } catch (e) { } },
    };
  }

  /* ---------- the player ---------- */
  const NEED = () => Promise.all([need('../practical/vendor/three.min.js'), need(`js/cine-kit.js?v=${V}`)]);
  // the words of a film without its picture, for the recording's signature: the same text the page reads
  const raw = (f, scenes) => ({ title: f.title, bare: true, wps: 3, chapters: [{ t: f.title, s: scenes.map(s => s.k === 'q' ? s : Object.assign({}, s, { k: 'cine', n: s.say })) }] });
  async function mount(root, id) {
    let gone = false, P = null; root.className = 'film-host cine-host'; root.innerHTML = '<div class="film film-wait" aria-busy="true"></div>'; const stop = () => { gone = true; if (P) P.stop(); };
    (async () => {
      try { await NEED(); await need(`cine/${id}.js?v=${V}`); if (gone) return; P = player(root, id, LIB[id]); await P.rec(); } catch (e) { if (!gone) { root.innerHTML = `<div class="film"><p class="cine-no">This film is drawn in 3D as it plays, and this device could not start it. A newer browser usually can.</p></div>`; if (window.CINE_DEBUG) console.error(e); } }
    })();
    return stop;
  }
  let active = null;
  function player(root, id, film) {
    root.innerHTML = `<div class="film cine"><div class="film-head"><span class="film-tag">3D film</span><h3>${inl(film.title)}</h3></div><div class="vl-player"><div class="film-stage cine-stage" tabindex="0" role="group" aria-roledescription="video" aria-label="3D film: ${esc(film.title)}. Space plays or pauses; the arrow keys skip 10 seconds; drag to look round."><canvas aria-hidden="true"></canvas><div class="cine-ov" aria-hidden="true"></div>
      <div class="cine-open"><p>3D film${film.mins ? ' · ' + film.mins + ' min' : ''}</p><h2>${inl(film.title)}</h2><span>${inl(film.sub || '')}</span></div>
      <button type="button" class="film-big" aria-label="Play the film"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></button>
      <div class="cine-play" hidden><label><span></span><output></output></label><input type="range" min="0" max="1000" step="1"><button type="button" class="btn small cine-go">Carry on ▶</button></div>
      <div class="vl-try" hidden><p><b>Your turn.</b> Take as long as you need.</p><button type="button" class="btn small vl-go">Show me ▶</button></div>
      <p class="cine-hint" hidden>Drag to look round</p></div>
      <div class="vl-cap" aria-live="off"><span></span></div>
      <div class="vl-bar"><div class="vl-track"><i class="vl-fill"></i></div><input type="range" min="0" max="1" step="0.1" value="0" aria-label="Position in the film"></div>
      <div class="film-ctl"><button type="button" class="film-pp" aria-label="Play">▶</button><button type="button" class="chip vl-sk" data-sk="-1" aria-label="Previous scene">⏮</button><button type="button" class="chip vl-sk" data-sk="1" aria-label="Next scene">⏭</button><span class="film-time"></span><span class="vl-sp"></span><button type="button" class="chip film-rate" aria-label="Playback speed">1×</button><button type="button" class="chip vl-cc" title="Captions">CC</button><button type="button" class="chip vl-voice">Voice</button><button type="button" class="chip cine-mus">Music</button><button type="button" class="chip vl-fs" aria-label="Full screen">⛶</button></div>
      <details class="film-script"><summary>Read the script</summary><ol></ol></details></div></div>`;
    const $ = q => root.querySelector(q), c = $('canvas'), ov = $('.cine-ov'), stage = $('.cine-stage'), big = $('.film-big'), pp = $('.film-pp'), bar = $('.vl-bar input'), fill = $('.vl-fill'), time = $('.film-time'), rateB = $('.film-rate'), voiceB = $('.vl-voice'), ccB = $('.vl-cc'), musB = $('.cine-mus'), tryEl = $('.vl-try'), playEl = $('.cine-play'), playIn = $('.cine-play input'), capEl = $('.vl-cap'), capTx = capEl.firstChild, open = $('.cine-open'), hint = $('.cine-hint');
    const G = screen(c, film), v = Core.prepare(raw(film, G.scenes)), S = v.scenes, KEY = 'bx.cine.pos.' + id, picks = {}, Vx = window.BeyondVoice, sc = score();
    S.forEach((s, i) => { if (!s.set && S[i - 1]) s.set = S[i - 1].set; if (!s.draw && S[i - 1]) s.draw = S[i - 1].draw; });
    $('.film-script ol').innerHTML = S.map(s => `<li>${esc(s.n)}</li>`).join('');
    let T = 0, playing = false, begun = false, dead = false, raf = 0, last = 0, lastDraw = 0, rate = 1, at = -1, els = [], stopped = -1, handed = -1, val = null, capNow = null, au = null, kickAt = 0, narr = store.get('bx.vl.voice', true), cc = store.get('bx.vl.cc', true), mus = store.get('bx.cine.music', true), speaking = false, spoken = -1, token = 0, spokeAt = 0, saveAt = 0, slow = 0, frames = 0, wake = 0;
    const tog = (b, on) => b.setAttribute('aria-pressed', on); tog(ccB, cc); tog(voiceB, narr); tog(musB, mus); capEl.hidden = !cc;
    const sceneAt = t => { let i = S.length - 1; while (i > 0 && S[i].t0 > t) i--; return i; };
    const kick = () => { if (!au || !playing) return; au.playbackRate = rate; if (au.readyState > 0 && Math.abs(au.currentTime - T) > .3) { try { au.currentTime = T; } catch (e) { } } const p = au.play(); if (p && p.catch) p.catch(e => { if (e && e.name === 'NotAllowedError' && playing) { set(false); big.hidden = false; } }); };
    const hush = () => { token++; speaking = false; spoken = -1; if (Vx) Vx.stop(); if (au) au.pause(); };
    async function rec() {
      if (REC.includes(id)) try { const r = await fetch(`audio/cine/${id}.json?v=${V}`, { cache: 'no-cache' }); if (r.ok) { const j = await r.json(), h = Core.sig(v); if (j.sig === h && j.d.length === S.length) { Core.timeWith(v, j); G.forget(); au = new Audio(); au.preload = 'metadata'; au.setAttribute('playsinline', ''); au.src = `${MEDIA}audio/cine/${id}.mp3?h=${h}`; au.muted = !narr; au.addEventListener('error', () => { const was = playing; au = null; if (was) { set(false); set(true); } }); } } } catch (e) { }
      bar.max = v.dur.toFixed(2); at = -1; draw();
    }
    /* what is written on the picture */
    const POS = { tl: 'left:5%;top:7%', tr: 'right:5%;top:7%;text-align:right', bl: 'left:5%;bottom:8%', br: 'right:5%;bottom:8%;text-align:right', c: 'left:50%;top:50%;transform:translate(-50%,-50%);text-align:center', t: 'left:50%;top:8%;transform:translateX(-50%);text-align:center', b: 'left:50%;bottom:9%;transform:translateX(-50%);text-align:center' };
    function enter(i) {
      at = i; const s = S[i]; let h = '', list = s.over || [];
      if (s.k === 'q') { const pick = picks[s.qi]; list = s.phase ? (s.over2 || []) : (s.over || []);
        h = `<div class="cine-q${s.phase ? ' is-ans' : ''}"><p class="cine-k">${s.phase ? 'The answer, and why' : 'Your turn'}</p><p class="cine-qq">${inl(s.q)}</p>${s.o ? `<ol>${s.o.map((o, j) => `<li><button type="button" data-opt="${j}" class="${pick === j ? 'is-pick ' : ''}${s.phase && j === s.c ? 'is-right' : ''}${s.phase && pick === j && j !== s.c ? 'is-wrong' : ''}"${s.phase ? ' tabindex="-1"' : ''}><b>${LETTERS[j]}</b><span>${inl(o)}</span></button></li>`).join('')}</ol>` : ''}${s.phase && !s.o ? `<p class="cine-a">${inl(s.a)}</p>` : ''}</div>`; }
      ov.innerHTML = h + list.map((o, j) => `<div class="cine-t ${o.cls || ''}${o.w ? ' is-pt' : ''}" data-j="${j}" style="${o.w ? '' : POS[o.pos || 'tl']}">${o.tex ? tex(o.tex, true) : o.fn ? '' : inl(o.html)}</div>`).join('');
      els = [...ov.querySelectorAll('.cine-t')].map(el => [el, list[+el.dataset.j], -1, '']);
      ov.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); if (s.phase) return; picks[s.qi] = +b.dataset.opt; ov.querySelectorAll('[data-opt]').forEach(x => x.classList.toggle('is-pick', x === b)); if (!playing && stopped === i) setTimeout(() => { if (!playing && !dead) go(); }, 350); }));
      if (sc && playing) { sc.to(s.mood == null ? i % 4 : s.mood); if (S[i - 1] && S[i - 1].set !== s.set) sc.pass(); }
    }
    function capOf(s) {
      if (s._cap) return s._cap; const out = [];
      (s.sen || []).forEach((sen, j) => { const r = (s.ss || [])[j]; if (!r) return; const w = sen.split(' '), parts = []; if (w.length <= 14) parts.push(sen); else { let cur = []; w.forEach((x, q) => { cur.push(x); const left = w.length - q - 1; if ((cur.length >= 7 && /[,;:]$/.test(x) && left > 3) || (cur.length >= 12 && left > 3)) { parts.push(cur.join(' ')); cur = []; } }); if (cur.length) parts.push(cur.join(' ')); } const tot = parts.reduce((a, x) => a + x.length + 6, 0) || 1; let a = r[0]; parts.forEach(p => { const d = (p.length + 6) / tot * (r[1] - r[0]); out.push([a, a + d + .35, p]); a += d; }); });
      return (s._cap = out);
    }
    function draw() {
      if (dead || !c.clientWidth) return; G.size(c.clientWidth, c.clientHeight); const i = sceneAt(T), s = S[i]; if (i !== at) enter(i); const t = cl(T - s.t0, 0, s.d), still = !begun && T === 0;
      const ps = still && Array.isArray(film.poster) ? film.poster : null, tt = ps ? ps[1] : still ? (film.poster || 0) : t; let k = 1; try { k = G.render(S, ps ? ps[0] : i, tt, T + (still ? 8 : 0), handed === i ? val : null); } catch (e) { if (window.CINE_DEBUG) { CINE_DEBUG.push(String(e.stack || e)); } }
      els.forEach(r => {
        const o = r[1], a0 = Core.uAt(s, o.at || 0) * s.d, a1 = o.to != null ? Core.uAt(s, o.to > (o.at || 0) ? o.to : Math.floor(o.at || 0) + 1) * s.d : Infinity; let a = still ? 0 : cl((t - a0) / .5) * cl(1 - (t - a1) / .4); if (o.last !== 1) a *= cl((s.d - t) / .3 + (i === S.length - 1 ? 1 : 0)); if (handed === i) a = o.at < 90 ? 1 : a;
        if (o.w) { const w = typeof o.w === 'function' ? o.w({ t, u: t / s.d, K: G.K, val: handed === i ? val : null }) : o.w; if (!w) a = 0; else { const q = G.project(w.isVector3 ? w : G.K.V(...w)); if (!q[2]) a = 0; if (!r[4]) r[4] = r[0].offsetWidth; const hw = r[4] / c.clientWidth * 50 + 2; r[0].style.left = cl(q[0], Math.min(hw, 50), Math.max(100 - hw, 50)).toFixed(2) + '%'; r[0].style.top = q[1].toFixed(2) + '%'; } }
        if (o.fn) { const x = o.fn({ t, u: t / s.d, d: s.d, val: handed === i ? val : null, at: q => Core.uAt(s, q) * s.d, p: (q, d) => ease((t - Core.uAt(s, q) * s.d) / (d || 1.2)) }); if (x !== r[3]) { r[3] = x; r[0].innerHTML = x; } }
        a = +a.toFixed(2); if (a !== r[2]) { r[2] = a; r[0].style.opacity = a; r[0].style.setProperty('--in', a); }
      });
      let txt = ''; if (cc && !still) for (const q of capOf(s)) if (t >= q[0] - .05 && t < q[1]) txt = q[2]; if (txt !== capNow) { capNow = txt; capTx.textContent = txt; capEl.classList.toggle('on', !!txt); }
      bar.value = T; fill.style.width = (T / v.dur * 100) + '%'; time.textContent = `${mmss(T)} / ${mmss(v.dur)}`;
    }
    // stop for "your turn" after the question, or to hand over the slider
    function pauseAt(i) {
      const s = S[i]; if (stopped === i || T - s.t0 < Math.min(s.say + .35, s.d - .06)) return false;
      if (s.pause) { stopped = i; set(false); tryEl.hidden = false; draw(); return true; }
      if (s.play) { stopped = handed = i; const p = s.play; val = p.value; set(false); playEl.hidden = false; $('.cine-play label span').textContent = p.label; playIn.setAttribute('aria-label', p.label); playIn.value = Math.round((p.value - p.min) / (p.max - p.min) * 1000); $('.cine-play output').innerHTML = p.fmt(val); hum(); return true; }
      return false;
    }
    // while the student holds the slider or looks round, the picture keeps moving
    function hum() { cancelAnimationFrame(wake); const f = n => { if (dead || playing) return; if (handed < 0 && Math.abs(vel[0]) + Math.abs(vel[1]) < .0003 && !drag) { draw(); return; } wake = requestAnimationFrame(f); if (n - lastDraw < 31) return; lastDraw = n; if (handed >= 0) drift += .033; if (!drag) { G.look.yaw += vel[0]; G.look.pitch = cl(G.look.pitch + vel[1], -1.2, 1.2); vel[0] *= .92; vel[1] *= .92; } draw(); }; wake = requestAnimationFrame(f); }
    let drift = 0;
    function tick(now) {
      if (dead || !playing) return; raf = requestAnimationFrame(tick); if (now - lastDraw < 1000 / 60 - 4) return; const dt = Math.min(.1, (now - last) / 1000); last = lastDraw = now; const was = sceneAt(T);
      // a slow device gets fewer pixels, not fewer pictures
      if (++frames > 20) { slow = lerp(slow, dt, .06); if (frames > 70 && slow > .036 && G.quality() > .42) { G.quality(G.quality() * .8); frames = 0; slow = .02; } }
      if (!drag && now - looked > 2200) { G.look.yaw *= .95; G.look.pitch *= .95; G.look.zoom = lerp(G.look.zoom, 1, .05); if (Math.abs(G.look.yaw) < .001) G.look.yaw = 0; if (Math.abs(G.look.pitch) < .001) G.look.pitch = 0; if (Math.abs(G.look.zoom - 1) < .002) G.look.zoom = 1; }
      if (au && narr) { if (au.paused && !au.ended) { if (now - kickAt > 700) { kickAt = now; kick(); } } else if (!au.seeking) { const a = au.currentTime; T = Math.abs(a - T) > .25 ? a : Math.min(v.dur, lerp(T + dt * rate, a, .08)); } }   // smooth between the steps of the recording's clock
      else {
        const i = sceneAt(T), s = S[i], end = s.t0 + s.d;
        if (narr && Vx && Vx.supported && spoken !== i) { spoken = i; speaking = true; spokeAt = now; const my = ++token, done = () => { if (my === token) speaking = false; }; try { Vx.speak(Core.speak(s.n), rate * 1.12).then(done, done); } catch (e) { speaking = false; } }
        if (speaking && now - spokeAt > (s.d * 2 / rate + 6) * 1000) speaking = false;
        if (speaking && T + dt * rate >= end - .05) T = end - .05; else T += dt * rate;
      }
      { const e = S[was], z = e.t0 + e.d; if ((e.pause || e.play) && stopped !== was && T >= z && T < z + .5) T = z - .02; }   // a slow frame does not jump over the place where the film stops
      if (pauseAt(sceneAt(T))) return;
      if (T >= v.dur - .03) { T = v.dur - .01; set(false); store.set(KEY, 0); draw(); big.hidden = false; big.setAttribute('aria-label', 'Watch again'); return; }
      if (now - saveAt > 3000) { saveAt = now; store.set(KEY, T); } draw();
    }
    function set(on) {
      playing = on; pp.textContent = on ? '❚❚' : '▶'; pp.setAttribute('aria-label', on ? 'Pause' : 'Play'); root.classList.toggle('is-playing', on); if (sc) sc.play(on && mus);
      if (on) { if (!begun) { begun = true; open.classList.add('is-off'); hint.hidden = false; setTimeout(() => { hint.hidden = true; }, 9000); } if (active && active !== me) active(); active = me; tryEl.hidden = playEl.hidden = big.hidden = true; handed = -1; val = null; if (T >= v.dur - .1) T = 0; at = -1; last = lastDraw = performance.now(); kickAt = last; frames = 0; cancelAnimationFrame(raf); cancelAnimationFrame(wake); if (au && narr) kick(); raf = requestAnimationFrame(tick); }
      else { hush(); cancelAnimationFrame(raf); store.set(KEY, T); }
    }
    const me = () => { if (playing) set(false); };
    const go = () => { const i = sceneAt(T); if (stopped === i) T = Math.max(T, S[i].t0 + S[i].d - .05); set(true); }, toggle = () => playing ? set(false) : go();
    const seek = t => { if (!begun) { begun = true; open.classList.add('is-off'); } big.hidden = true; T = cl(t, 0, v.dur - .02); stopped = handed = -1; val = null; tryEl.hidden = playEl.hidden = true; hush(); if (au && playing) { kickAt = performance.now(); kick(); } store.set(KEY, T); draw(); };
    big.addEventListener('click', go); pp.addEventListener('click', toggle); $('.vl-go').addEventListener('click', go); $('.cine-go').addEventListener('click', go);
    playIn.addEventListener('input', () => { const p = S[sceneAt(T)].play; if (!p) return; val = lerp(p.min, p.max, playIn.value / 1000); $('.cine-play output').innerHTML = p.fmt(val); draw(); });
    bar.addEventListener('input', () => seek(+bar.value));
    root.querySelectorAll('.vl-sk').forEach(b => b.addEventListener('click', () => { const i = sceneAt(T), j = cl(i + +b.dataset.sk, 0, S.length - 1); seek(+b.dataset.sk < 0 && T - S[i].t0 > 2 ? S[i].t0 : S[j].t0); }));
    rateB.addEventListener('click', () => { rate = { 1: 1.25, 1.25: 1.5, 1.5: .75, .75: 1 }[rate] || 1; rateB.textContent = rate + '×'; if (au) au.playbackRate = rate; });
    voiceB.addEventListener('click', () => { narr = !narr; store.set('bx.vl.voice', narr); tog(voiceB, narr); if (au) { au.muted = !narr; if (playing) { if (narr) kick(); else au.pause(); } } if (!narr) { token++; speaking = false; if (Vx) Vx.stop(); } else spoken = -1; });
    musB.addEventListener('click', () => { mus = !mus; store.set('bx.cine.music', mus); tog(musB, mus); if (sc) sc.play(playing && mus); });
    ccB.addEventListener('click', () => { cc = !cc; store.set('bx.vl.cc', cc); tog(ccB, cc); capEl.hidden = !cc; capNow = null; draw(); });
    $('.vl-fs').addEventListener('click', () => { const el = $('.vl-player'); if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().then(() => { try { window.screen.orientation.lock('landscape').catch(() => { }); } catch (e) { } }, () => { }); else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen(); else root.classList.toggle('cine-full'); });
    /* drag to look round; a tap plays or pauses */
    let drag = null, moved = 0, looked = 0; const vel = [0, 0];
    stage.addEventListener('pointerdown', e => { if (e.target.closest('button,input,label')) return; drag = [e.clientX, e.clientY]; moved = 0; vel[0] = vel[1] = 0; });
    window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
    function onMove(e) { if (!drag) return; const dx = e.clientX - drag[0], dy = e.clientY - drag[1]; moved += Math.abs(dx) + Math.abs(dy); if (moved < 6 || !begun) return; drag = [e.clientX, e.clientY]; const k = 3.2 / Math.max(320, stage.clientWidth), touch = e.pointerType === 'touch'; vel[0] = dx * k; vel[1] = touch ? 0 : dy * k; G.look.yaw += vel[0]; if (!touch) G.look.pitch = cl(G.look.pitch + vel[1], -1.2, 1.2); looked = performance.now(); hint.hidden = true; if (!playing && handed < 0) draw(); }
    function onUp(e) { if (!drag) return; drag = null; if (moved < 6) { if (e.type === 'pointerup' && handed < 0 && e.target && stage.contains(e.target)) toggle(); } else if (!playing && handed < 0) hum(); }
    const onKey = e => { const tg = e.target || {}; if (e.ctrlKey || e.metaKey || e.altKey || !root.contains(tg)) return; if (tg !== stage && /^(input|textarea|select|button|a|summary)$/i.test(tg.tagName || '')) return; if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); } else if (e.key === 'ArrowRight') seek(T + 10); else if (e.key === 'ArrowLeft') seek(T - 10); };
    document.addEventListener('keydown', onKey); const onVis = () => { if (document.hidden && playing) set(false); }; document.addEventListener('visibilitychange', onVis);
    const ro = window.ResizeObserver ? new ResizeObserver(() => { if (!playing) draw(); }) : null; if (ro) ro.observe(stage);
    c.addEventListener('webglcontextlost', e => { e.preventDefault(); if (playing) set(false); });
    const kept = store.get(KEY, 0); bar.max = v.dur.toFixed(2); draw(); if (kept > 8 && kept < v.dur - 8) { hint.hidden = true; }
    return { rec, seek, play: () => set(true), hand: (i, x) => { stopped = handed = i; T = S[i].t0 + S[i].say + .4; val = x; at = -1; draw(); }, v, G, kept, stop: () => { dead = true; if (playing) set(false); hush(); if (sc) sc.end(); if (au) { au.removeAttribute('src'); try { au.load(); } catch (e) { } au = null; } cancelAnimationFrame(wake); document.removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp); if (ro) ro.disconnect(); if (active === me) active = null; G.end(); } };
  }
  const page = {}; window.Cine = { add, has: id => !!LIST[id], list: LIST, mount(root, id) { let stop = null, gone = false; mount(root, id).then(s => { stop = s; if (gone) s(); }); return () => { gone = true; if (stop) stop(); }; }, _player: player, _need: NEED, _load: id => need(`cine/${id}.js?v=${V}`), LIB, raw };
})();

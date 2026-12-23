/* Fresh · Build with AI: the finished builds. Each is a whole web page in one file, as a string, written the way the quest's prompt asks:
   settings first (const NAME = value; // what it does, from A to B), no libraries, no pictures from the internet, works with a finger,
   a mouse and keys. BUILDS.<quest>(c) takes the words the student picked (c), so "Fresh's copy" is the thing they asked for.
   Every one is opened and played by tests/build-with-ai.browser.mjs. Never write `</script` inside one except to close it. */
(function (root) {
  'use strict';
  const page = (title, css, body, js) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>
${css.trim()}
</style>
</head>
<body>
${body.trim()}
<script>
${js.trim()}
</script>
</body>
</html>
`;
  const J = JSON.stringify, B = {};

  /* ---- quest 1: a page that cheers somebody up ---- */
  const LOOK1 = { 'a sunset': ['#2b1b4d', '#ff7a59', '#ffd27a', '🌅'], 'outer space': ['#0b1030', '#3b2a7a', '#9be7ff', '🪐'], 'a sweet shop': ['#ff8fb8', '#ffd0e0', '#7a1f4a', '🍭'], 'a jungle': ['#0f3d2e', '#3f8f5a', '#ffe38a', '🌴'] };
  const SAY1 = {
    'compliment': ['You make boring lessons funny.', 'You are the person people save a seat for.', 'Your ideas are better than you think.', 'You explain things so they finally make sense.', 'You would survive a zombie film.', 'You notice when somebody is left out.', 'You have excellent taste in websites.', 'Things go better when you turn up.'],
    'terrible joke': ['Why did the scarecrow win a prize? He was outstanding in his field.', 'What do you call a fish with no eyes? A fsh.', 'I would tell you a joke about paper, but it is tearable.', 'Why was the maths book sad? Too many problems.', 'What is brown and sticky? A stick.', 'Why can’t a bicycle stand up? It is two-tyred.', 'What do you call a sleeping dinosaur? A dino-snore.', 'Why did the biscuit go to the doctor? It felt crumby.'],
    'tiny challenge': ['Drink a whole glass of water. Go!', 'Name eight animals in ten seconds.', 'Stand on one leg until the next message.', 'Text somebody “thank you”. Say what for.', 'Draw a cat with your eyes shut.', 'Tidy five things. Any five.', 'Say the alphabet backwards from J.', 'Hum a song until somebody guesses it.'],
    'reason to take a break': ['Your eyes have earned a view further than this screen.', 'Snacks do not eat themselves.', 'Brains file things away while you rest.', 'Your legs would like to be useful.', 'The sky is doing something. Go and check.', 'Ten minutes off now beats an hour of staring.', 'A cat would have stopped an hour ago.', 'You can come back to this. It is not going anywhere.'],
  };
  B.page = (c) => { c = { who: 'friends', what: 'compliment', ...c }; const [a, b, t, e] = LOOK1[c.style] || LOOK1['a sunset'], dark = c.style === 'a sweet shop'; return page(`A ${c.what} for my ${c.who}`, `
* { box-sizing: border-box; }
body { margin: 0; min-height: 100vh; display: grid; place-items: center; overflow: hidden; text-align: center;
  font-family: system-ui, sans-serif; color: ${dark ? '#5a1538' : 'white'}; background: linear-gradient(${a}, ${b}); }
main { width: min(90vw, 640px); padding: 20px; }
.picture { font-size: 72px; animation: float 4s ease-in-out infinite; }
#message { min-height: 4.2em; margin: 16px 0 24px; font-size: clamp(26px, 6vw, 44px); font-weight: 800; line-height: 1.2; }
#message.pop { animation: pop .45s cubic-bezier(.2, 1.8, .4, 1); }
button { padding: 18px 36px; border: 0; border-radius: 99px; font: 800 22px system-ui, sans-serif; cursor: pointer;
  color: ${a === '#ff8fb8' ? 'white' : a}; background: ${t}; box-shadow: 0 8px 0 rgba(0, 0, 0, .25); }
button:active { transform: translateY(6px); box-shadow: 0 2px 0 rgba(0, 0, 0, .25); }
.bit { position: fixed; font-size: 30px; pointer-events: none; animation: fly 1.2s ease-out forwards; }
@keyframes float { 50% { transform: translateY(-14px) rotate(4deg); } }
@keyframes pop { from { transform: scale(.7); opacity: 0; } }
@keyframes fly { to { transform: translate(var(--x), var(--y)) rotate(200deg); opacity: 0; } }`, `
<main>
  <div class="picture" id="picture"></div>
  <div id="message" aria-live="polite"></div>
  <button id="again"></button>
</main>`, `
// ---- settings: change these ----
const TITLE = ${J(`Hello, ${c.who === 'mum or dad' ? 'you two' : c.who}!`)}; // the first words
const BUTTON = ${J(`Give me a ${c.what}`)}; // what the button says
const PICTURE = "${e}"; // the emoji at the top
const CONFETTI = 14; // how many bits fly out, from 0 to 60

const MESSAGES = [
${(SAY1[c.what] || SAY1.compliment).map((s) => '  ' + J(s)).join(',\n')}
];

const message = document.getElementById("message");
const button = document.getElementById("again");
document.getElementById("picture").textContent = PICTURE;
message.textContent = TITLE;
button.textContent = BUTTON;

let last = -1;
button.addEventListener("click", () => {
  // pick a message, but never the same one twice in a row
  let n;
  do { n = Math.floor(Math.random() * MESSAGES.length); } while (n === last);
  last = n;
  message.textContent = MESSAGES[n];
  message.classList.remove("pop");
  void message.offsetWidth;
  message.classList.add("pop");
  confetti();
});

function confetti() {
  const box = button.getBoundingClientRect();
  for (let i = 0; i < CONFETTI; i++) {
    const bit = document.createElement("span");
    bit.className = "bit";
    bit.textContent = i % 2 ? PICTURE : "✨";
    bit.style.left = box.left + box.width / 2 + "px";
    bit.style.top = box.top + "px";
    bit.style.setProperty("--x", (Math.random() - 0.5) * 500 + "px");
    bit.style.setProperty("--y", -100 - Math.random() * 300 + "px");
    document.body.append(bit);
    setTimeout(() => bit.remove(), 1200);
  }
}`); };

  /* ---- quests 2 and 3: catch the good things, dodge the bad ---- */
  const HERO = { 'a frog': '🐸', 'a cat': '🐱', 'a robot': '🤖', 'a panda': '🐼' }, GOOD = { 'falling stars': '⭐', 'pizza slices': '🍕', 'doughnuts': '🍩', 'gems': '💎' }, BAD = { 'bombs': '💣', 'homework': '📚', 'ghosts': '👻', 'cactuses': '🌵' };
  const SKY2 = { 'in space': ['#0b1030', '#3b2a7a'], 'under the sea': ['#0a4a6b', '#1fa3a8'], 'at sunset': ['#4a2560', '#ff9a62'], 'in the clouds': ['#4a90d9', '#cfeaff'] };
  B.catch = (c, twist = '') => { const [a, b] = SKY2[c.where] || SKY2['in space'], gold = twist === 'a golden one worth 10', fast = twist === 'a speed-up every 10 points', grow = twist === 'a way to grow with each catch', magnet = twist === 'a magnet that pulls things in'; return page('Catch!', `
body { margin: 0; overflow: hidden; background: ${a}; touch-action: none; user-select: none; -webkit-user-select: none; }
canvas { display: block; width: 100vw; height: 100vh; }`, `
<canvas id="game"></canvas>`, `
// ---- settings: change these ----
const FALL_SPEED = 220; // how fast things fall, from 80 to 700
const DROP_EVERY = 0.7; // seconds between things, from 0.2 to 2
const LIVES = 3; // how many misses you can take, from 1 to 9
const PLAYER_SIZE = 64; // how big you are, from 30 to 160
const BAD_CHANCE = 0.3; // how many are bad, from 0 to 0.9
const TOP_COLOUR = "${a}"; // the top of the sky
const BOTTOM_COLOUR = "${b}"; // the bottom of the sky
${gold ? 'const GOLD_CHANCE = 0.12; // how many are golden, from 0 to 1\n' : ''}${fast ? 'const SPEED_UP = 45; // extra speed every 10 points, from 0 to 200\n' : ''}${grow ? 'const GROW_BY = 3; // how much bigger each catch makes you, from 0 to 15\n' : ''}${magnet ? 'const MAGNET = 5; // seconds a magnet lasts, from 1 to 20\n' : ''}
const PLAYER = "${HERO[c.hero] || '🐸'}", GOOD = "${GOOD[c.good] || '⭐'}", BAD = "${BAD[c.bad] || '💣'}";

const canvas = document.getElementById("game");
const pen = canvas.getContext("2d");
let W, H;
function resize() {
  const sharp = Math.min(window.devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  canvas.width = W * sharp; canvas.height = H * sharp;
  pen.setTransform(sharp, 0, 0, sharp, 0, 0);
}
addEventListener("resize", resize);
resize();

let playing = false, score = 0, best = 0, lives = LIVES, wait = 0;
let x = W / 2, things = [], sparks = [];${grow ? '\nlet size = PLAYER_SIZE;' : ''}${magnet ? '\nlet pull = 0; // seconds of magnet left' : ''}
const keys = {};

function start() {
  playing = true; score = 0; lives = LIVES; things = []; wait = 0;${grow ? ' size = PLAYER_SIZE;' : ''}${magnet ? ' pull = 0;' : ''}
}

// the player follows a finger or the mouse, or the arrow keys
addEventListener("pointermove", (e) => { x = e.clientX; });
addEventListener("pointerdown", (e) => { x = e.clientX; if (!playing) start(); });
addEventListener("keydown", (e) => {
  keys[e.key] = true;
  if (!playing && (e.key === " " || e.key === "Enter")) start();
  if (e.key === " " || e.key.startsWith("Arrow")) e.preventDefault();
});
addEventListener("keyup", (e) => { keys[e.key] = false; });

function drop() {
  const bad = Math.random() < BAD_CHANCE;
  let kind = bad ? "bad" : "good";${gold ? '\n  if (!bad && Math.random() < GOLD_CHANCE) kind = "gold";' : ''}${magnet ? '\n  if (!bad && Math.random() < 0.1) kind = "magnet";' : ''}
  things.push({ x: 30 + Math.random() * (W - 60), y: -30, kind, turn: Math.random() * 6 });
}

function burst(px, py, colour) {
  for (let i = 0; i < 12; i++) {
    const a = Math.random() * 6.28, s = 60 + Math.random() * 200;
    sparks.push({ x: px, y: py, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.6, colour });
  }
}

function update(dt) {
  const size_ = ${grow ? 'size' : 'PLAYER_SIZE'};
  if (keys.ArrowLeft) x -= 620 * dt;
  if (keys.ArrowRight) x += 620 * dt;
  x = Math.max(size_ / 2, Math.min(W - size_ / 2, x));

  wait -= dt;
  if (wait <= 0) { drop(); wait = DROP_EVERY; }
${magnet ? '  pull = Math.max(0, pull - dt);\n' : ''}
  const speed = FALL_SPEED${fast ? ' + Math.floor(score / 10) * SPEED_UP' : ''};
  const floor = H - size_ * 0.7 - 20;
  for (const t of things) {
    t.y += speed * dt;
    t.turn += dt * 2;${magnet ? '\n    if (pull > 0 && t.kind !== "bad") t.x += (x - t.x) * 4 * dt;' : ''}
    const near = Math.hypot(t.x - x, t.y - floor) < size_ * 0.45 + 20;
    if (near) {
      t.gone = true;
      if (t.kind === "bad") { lives -= 1; burst(t.x, t.y, "#ff5a5a"); }
      else {
        score += ${gold ? 't.kind === "gold" ? 10 : 1' : '1'};
        burst(t.x, t.y, "#ffe27a");${grow ? '\n        size = Math.min(PLAYER_SIZE * 2.5, size + GROW_BY);' : ''}${magnet ? '\n        if (t.kind === "magnet") pull = MAGNET;' : ''}
      }
    } else if (t.y > H + 40) {
      t.gone = true;
      if (t.kind === "good") lives -= 1;
    }
  }
  things = things.filter((t) => !t.gone);
  if (lives <= 0) { playing = false; best = Math.max(best, score); }
}

function emoji(text, px, py, size, turn) {
  pen.save();
  pen.translate(px, py);
  pen.rotate(turn || 0);
  pen.fillStyle = "white"; pen.font = size + "px system-ui, sans-serif";
  pen.textAlign = "center"; pen.textBaseline = "middle";
  pen.fillText(text, 0, 0);
  pen.restore();
}
function words(text, px, py, size, align) {
  pen.font = "800 " + size + "px system-ui, sans-serif";
  pen.textAlign = align || "center"; pen.textBaseline = "middle";
  pen.fillStyle = "white";
  pen.fillText(text, px, py);
}

function draw(dt) {
  const sky = pen.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, TOP_COLOUR); sky.addColorStop(1, BOTTOM_COLOUR);
  pen.fillStyle = sky; pen.fillRect(0, 0, W, H);
  pen.fillStyle = "rgba(255,255,255,.35)";
  for (let i = 0; i < 40; i++) pen.fillRect((i * 97) % W, (i * 61 + performance.now() * (0.004 + (i % 3) * 0.006)) % H, 3, 3);

  for (const t of things) {${gold ? '\n    if (t.kind === "gold") { pen.fillStyle = "rgba(255,215,80,.45)"; pen.beginPath(); pen.arc(t.x, t.y, 32, 0, 7); pen.fill(); }' : ''}
    emoji(t.kind === "bad" ? BAD : ${magnet ? 't.kind === "magnet" ? "🧲" : ' : ''}GOOD, t.x, t.y, ${gold ? 't.kind === "gold" ? 52 : 42' : '42'}, Math.sin(t.turn) * 0.3);
  }
  for (const s of sparks) {
    s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt;
    pen.globalAlpha = Math.max(0, s.life / 0.6); pen.fillStyle = s.colour;
    pen.fillRect(s.x - 4, s.y - 4, 8, 8);
  }
  pen.globalAlpha = 1;
  sparks = sparks.filter((s) => s.life > 0);

  const big = ${grow ? 'size' : 'PLAYER_SIZE'};${magnet ? '\n  if (pull > 0) { pen.strokeStyle = "rgba(255,120,120,.7)"; pen.lineWidth = 5; pen.beginPath(); pen.arc(x, H - big * 0.7 - 20, big * 0.9, 0, 7); pen.stroke(); }' : ''}
  emoji(PLAYER, x, H - big * 0.7 - 20, big);
  words(String(score), 24, 40, 40, "left");
  pen.font = "26px system-ui, sans-serif"; pen.textAlign = "right"; pen.fillStyle = "white";
  pen.fillText("❤️".repeat(Math.max(0, lives)), W - 20, 40);

  if (!playing) {
    pen.fillStyle = "rgba(0,0,0,.45)"; pen.fillRect(0, 0, W, H);
    words(best || score ? "You caught " + score : "Catch " + GOOD + "  dodge " + BAD, W / 2, H * 0.4, Math.min(44, W / 11));
    words(best ? "Best: " + best + ". Tap to play again" : "Tap to play", W / 2, H * 0.4 + 54, 22);
  }
}

let before = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - before) / 1000);
  before = now;
  if (playing) update(dt);
  draw(dt);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`); };

  /* ---- quest 4: a game with three mistakes in it. fix = how many of them are mended ---- */
  const BUGS = [
    { bad: '  if (keys.ArrowLeft || hold < 0) ship += SHIP_SPEED * dt;\n  if (keys.ArrowRight || hold > 0) ship -= SHIP_SPEED * dt;', good: '  if (keys.ArrowLeft || hold < 0) ship -= SHIP_SPEED * dt;\n  if (keys.ArrowRight || hold > 0) ship += SHIP_SPEED * dt;' },
    { bad: '    if (rock.y > H + 40) { rock.gone = true; score = score; }', good: '    if (rock.y > H + 40) { rock.gone = true; score = score + 1; }' },
    { bad: '  if (!playing) startAgain();', good: '  if (!playing) start();' },
  ];
  B.BUGS = BUGS;
  B.broken = (fix = []) => page('Rock dodge', `
body { margin: 0; overflow: hidden; background: #0b1030; touch-action: none; user-select: none; -webkit-user-select: none; }
canvas { display: block; width: 100vw; height: 100vh; }`, `
<canvas id="game"></canvas>`, `
// ---- settings: change these ----
const SHIP_SPEED = 420; // how fast the ship moves, from 100 to 900
const ROCK_SPEED = 260; // how fast rocks fall, from 80 to 700
const ROCK_EVERY = 0.55; // seconds between rocks, from 0.2 to 2

const canvas = document.getElementById("game");
const pen = canvas.getContext("2d");
let W, H;
function resize() {
  const sharp = Math.min(window.devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  canvas.width = W * sharp; canvas.height = H * sharp;
  pen.setTransform(sharp, 0, 0, sharp, 0, 0);
}
addEventListener("resize", resize);
resize();

let playing = true, score = 0, ship = W / 2, rocks = [], wait = 1, hold = 0;
const keys = {};

function start() {
  playing = true; score = 0; rocks = []; wait = 1; ship = W / 2;
}
function press() {
${fix.includes(2) ? BUGS[2].good : BUGS[2].bad}
}

addEventListener("keydown", (e) => {
  keys[e.key] = true;
  if (e.key === " " || e.key === "Enter") press();
  if (e.key === " " || e.key.startsWith("Arrow")) e.preventDefault();
});
addEventListener("keyup", (e) => { keys[e.key] = false; });
// hold the left or right half of the screen to steer
addEventListener("pointerdown", (e) => { press(); hold = e.clientX < W / 2 ? -1 : 1; });
addEventListener("pointerup", () => { hold = 0; });

function update(dt) {
${fix.includes(0) ? BUGS[0].good : BUGS[0].bad}
  ship = Math.max(30, Math.min(W - 30, ship));

  wait -= dt;
  if (wait <= 0) {
    rocks.push({ x: Math.random() * W, y: -40, size: 34 + Math.random() * 34, turn: 0 });
    wait = ROCK_EVERY;
  }
  for (const rock of rocks) {
    rock.y += ROCK_SPEED * dt;
    rock.turn += dt;
${fix.includes(1) ? BUGS[1].good : BUGS[1].bad}
    if (Math.hypot(rock.x - ship, rock.y - (H - 80)) < rock.size * 0.45 + 18) playing = false;
  }
  rocks = rocks.filter((rock) => !rock.gone);
}

function emoji(text, x, y, size, turn) {
  pen.save(); pen.translate(x, y); pen.rotate(turn || 0);
  pen.fillStyle = "white"; pen.font = size + "px system-ui, sans-serif"; pen.textAlign = "center"; pen.textBaseline = "middle";
  pen.fillText(text, 0, 0); pen.restore();
}
function draw() {
  pen.fillStyle = "#0b1030"; pen.fillRect(0, 0, W, H);
  pen.fillStyle = "rgba(255,255,255,.6)";
  for (let i = 0; i < 60; i++) pen.fillRect((i * 97) % W, (i * 61 + performance.now() * (0.02 + (i % 3) * 0.02)) % H, 2, 2);
  for (const rock of rocks) emoji("🪨", rock.x, rock.y, rock.size, rock.turn);
  emoji("🚀", ship, H - 80, 54, -0.785);
  pen.fillStyle = "white"; pen.textAlign = "left"; pen.textBaseline = "middle";
  pen.font = "800 40px system-ui, sans-serif"; pen.fillText(String(score), 24, 40);
  if (!playing) {
    pen.fillStyle = "rgba(0,0,0,.5)"; pen.fillRect(0, 0, W, H);
    pen.fillStyle = "white"; pen.textAlign = "center";
    pen.font = "800 " + Math.min(44, W / 9) + "px system-ui, sans-serif"; pen.fillText("Crash!", W / 2, H * 0.4);
    pen.font = "800 22px system-ui, sans-serif"; pen.fillText("Tap to play again", W / 2, H * 0.4 + 50);
  }
}

let before = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - before) / 1000);
  before = now;
  if (playing) update(dt);
  draw();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`);

  /* ---- quest 5: the same game, flat or full of feeling ---- */
  B.pop = (on = []) => { const f = (s) => on.includes(s); return page('Pop', `
body { margin: 0; overflow: hidden; background: #241a3a; touch-action: none; user-select: none; -webkit-user-select: none; }
canvas { display: block; width: 100vw; height: 100vh; }`, `
<canvas id="game"></canvas>`, `
// ---- settings: change these ----
const SQUASH = ${f('squash')}; // bubbles wobble and swell before they go
const BITS = ${f('bits')}; // coloured bits fly out of a pop
const SHAKE = ${f('shake')}; // the screen jumps a little on each pop
const SOUND = ${f('sound')}; // each pop plays a note, higher as you go
const NUMBERS = ${f('numbers')}; // the points float up from the pop
const BUBBLE_EVERY = 0.55; // seconds between bubbles, from 0.15 to 2
const RISE_SPEED = 110; // how fast bubbles rise, from 40 to 400

const COLOURS = ["#ff7d92", "#ffd35c", "#7de3a0", "#8fe0ff", "#b18cff"];
const canvas = document.getElementById("game");
const pen = canvas.getContext("2d");
let W, H;
function resize() {
  const sharp = Math.min(window.devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  canvas.width = W * sharp; canvas.height = H * sharp;
  pen.setTransform(sharp, 0, 0, sharp, 0, 0);
}
addEventListener("resize", resize);
resize();

let bubbles = [], bits = [], numbers = [], score = 0, streak = 0, wait = 0, shake = 0, sound = null;
for (let i = 0; i < 5; i++) bubbles.push({ x: 60 + Math.random() * (W - 120), y: H * (0.3 + Math.random() * 0.6), r: 34 + Math.random() * 22, colour: COLOURS[i], age: i });

function note() {
  if (!SOUND) return;
  sound = sound || new (window.AudioContext || window.webkitAudioContext)();
  const steps = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
  const pitch = 330 * Math.pow(2, steps[Math.min(streak, steps.length - 1)] / 12);
  const o = sound.createOscillator(), v = sound.createGain();
  o.type = "triangle"; o.frequency.value = pitch;
  v.gain.setValueAtTime(0.25, sound.currentTime);
  v.gain.exponentialRampToValueAtTime(0.001, sound.currentTime + 0.3);
  o.connect(v); v.connect(sound.destination); o.start(); o.stop(sound.currentTime + 0.3);
}

addEventListener("pointerdown", (e) => {
  const hit = bubbles.filter((b) => !b.popped).reverse().find((b) => Math.hypot(b.x - e.clientX, b.y - e.clientY) < b.r + 12);
  if (!hit) { streak = 0; return; }
  hit.popped = 0.001;
  score += 1 + Math.min(streak, 9);
  note();
  if (NUMBERS) numbers.push({ x: hit.x, y: hit.y, text: "+" + (1 + Math.min(streak, 9)), life: 0.9 });
  if (SHAKE) shake = 9;
  if (BITS) for (let i = 0; i < 18; i++) {
    const a = Math.random() * 6.28, s = 90 + Math.random() * 330;
    bits.push({ x: hit.x, y: hit.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, size: 4 + Math.random() * 8, life: 0.7, colour: hit.colour });
  }
  streak += 1;
});

function frame(dt) {
  wait -= dt;
  if (wait <= 0) {
    wait = BUBBLE_EVERY;
    bubbles.push({ x: 60 + Math.random() * (W - 120), y: H + 60, r: 30 + Math.random() * 28, colour: COLOURS[Math.floor(Math.random() * 5)], age: Math.random() * 6 });
  }
  pen.fillStyle = "#241a3a"; pen.fillRect(0, 0, W, H);
  pen.save();
  if (shake > 0.3) { pen.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake); shake *= Math.pow(0.001, dt); }

  for (const b of bubbles) {
    b.age += dt;
    let wide = 1, tall = 1;
    if (b.popped) {
      b.popped += dt;
      const t = b.popped / (SQUASH ? 0.16 : 0.01);
      if (t >= 1) { b.gone = true; continue; }
      wide = tall = 1 + t * 0.45; pen.globalAlpha = 1 - t * 0.6;
    } else {
      b.y -= RISE_SPEED * dt;
      if (SQUASH) { b.x += Math.sin(b.age * 2) * 22 * dt; wide = 1 + Math.sin(b.age * 5) * 0.05; tall = 2 - wide; }
      if (b.y < -80) b.gone = true;
    }
    pen.fillStyle = b.colour;
    pen.beginPath(); pen.ellipse(b.x, b.y, b.r * wide, b.r * tall, 0, 0, 7); pen.fill();
    if (SQUASH) { pen.fillStyle = "rgba(255,255,255,.55)"; pen.beginPath(); pen.ellipse(b.x - b.r * 0.35, b.y - b.r * 0.38, b.r * 0.2, b.r * 0.13, -0.7, 0, 7); pen.fill(); }
    pen.globalAlpha = 1;
  }
  bubbles = bubbles.filter((b) => !b.gone);

  for (const p of bits) {
    p.life -= dt; p.vy += 500 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    pen.globalAlpha = Math.max(0, p.life / 0.7); pen.fillStyle = p.colour; pen.fillRect(p.x, p.y, p.size, p.size);
  }
  bits = bits.filter((p) => p.life > 0);
  pen.textAlign = "center"; pen.font = "800 32px system-ui, sans-serif"; pen.fillStyle = "white";
  for (const n of numbers) { n.life -= dt; n.y -= 70 * dt; pen.globalAlpha = Math.max(0, n.life / 0.9); pen.fillText(n.text, n.x, n.y); }
  numbers = numbers.filter((n) => n.life > 0);
  pen.globalAlpha = 1;
  pen.restore();
  pen.textAlign = "left"; pen.fillStyle = "white"; pen.font = "800 40px system-ui, sans-serif"; pen.fillText(String(score), 24, 54);
  if (!score) { pen.textAlign = "center"; pen.font = "800 24px system-ui, sans-serif"; pen.fillText("Tap the bubbles", W / 2, 54); }
}

let before = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - before) / 1000);
  before = now;
  frame(dt);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`); };

  B.flat = () => page('Pop', `
body { margin: 0; overflow: hidden; background: #241a3a; touch-action: none; user-select: none; -webkit-user-select: none; }
canvas { display: block; width: 100vw; height: 100vh; }`, `
<canvas id="game"></canvas>`, `
// ---- settings: change these ----
const BUBBLE_EVERY = 0.55; // seconds between bubbles, from 0.15 to 2
const RISE_SPEED = 110; // how fast bubbles rise, from 40 to 400

const COLOURS = ["#ff7d92", "#ffd35c", "#7de3a0", "#8fe0ff", "#b18cff"];
const canvas = document.getElementById("game");
const pen = canvas.getContext("2d");
let W, H;
function resize() {
  const sharp = Math.min(window.devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  canvas.width = W * sharp; canvas.height = H * sharp;
  pen.setTransform(sharp, 0, 0, sharp, 0, 0);
}
addEventListener("resize", resize);
resize();

let bubbles = [], score = 0, wait = 0;

addEventListener("pointerdown", (e) => {
  const hit = bubbles.find((b) => Math.hypot(b.x - e.clientX, b.y - e.clientY) < b.r + 12);
  if (hit) { hit.gone = true; score += 1; }
});

let before = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - before) / 1000);
  before = now;
  wait -= dt;
  if (wait <= 0) {
    wait = BUBBLE_EVERY;
    bubbles.push({ x: 60 + Math.random() * (W - 120), y: H + 60, r: 30 + Math.random() * 28, colour: COLOURS[Math.floor(Math.random() * 5)] });
  }
  pen.fillStyle = "#241a3a"; pen.fillRect(0, 0, W, H);
  for (const b of bubbles) {
    b.y -= RISE_SPEED * dt;
    if (b.y < -80) b.gone = true;
    pen.fillStyle = b.colour;
    pen.beginPath(); pen.arc(b.x, b.y, b.r, 0, 7); pen.fill();
  }
  bubbles = bubbles.filter((b) => !b.gone);
  pen.fillStyle = "white"; pen.font = "800 40px system-ui, sans-serif"; pen.fillText(String(score), 24, 54);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`);

  /* ---- quest 6: a running game in four slices ---- */
  const RUN = { 'a fox': '🦊', 'a dinosaur': '🦖', 'a robot': '🤖', 'a unicorn': '🦄' }, LAND = {
    'a snowy forest': ['#2a4a78', '#bcd9f2', '#f4f8fb', '#b9cbd8', '🌲', '⛄'], 'a desert': ['#e0784a', '#ffdf9e', '#eac07c', '#c78c4c', '🌵', '🪨'], 'a city at night': ['#10132e', '#5a3f7a', '#3a3f58', '#23263a', '🏢', '🚧'], 'a candy land': ['#ff8fb8', '#ffe6f0', '#ff9fc0', '#a5633f', '🍭', '🧁'] };
  B.run = (c, slice = 4) => { const [s1, s2, g1, g2, tree, rock] = LAND[c.land] || LAND['a snowy forest'], A = slice > 1, C = slice > 2, D = slice > 3; return page('Run!', `
body { margin: 0; overflow: hidden; background: ${s1}; touch-action: none; user-select: none; -webkit-user-select: none; }
canvas { display: block; width: 100vw; height: 100vh; }`, `
<canvas id="game"></canvas>`, `
// ---- settings: change these ----
const JUMP = 820; // how hard you jump, from 400 to 1400
const GRAVITY = 2300; // how hard you fall, from 800 to 5000
const JUMPS = 2; // jumps before you must land, from 1 to 5
const RUN_SPEED = 330; // how fast the ground moves, from 120 to 900
${A ? 'const ROCK_GAP = 1.5; // seconds between things to jump, from 0.7 to 4\n' : ''}${C ? 'const COIN_GAP = 0.9; // seconds between coins, from 0.3 to 4\nconst SPEED_UP = 6; // extra speed each second, from 0 to 40\n' : ''}
const PLAYER = "${RUN[c.hero] || '🦊'}";
const SKY = ["${s1}", "${s2}"], GROUND = ["${g1}", "${g2}"];

const canvas = document.getElementById("game");
const pen = canvas.getContext("2d");
let W, H, floor;
function resize() {
  const sharp = Math.min(window.devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight; floor = H * 0.76;
  canvas.width = W * sharp; canvas.height = H * sharp;
  pen.setTransform(sharp, 0, 0, sharp, 0, 0);
}
addEventListener("resize", resize);
resize();

const hero = { y: 0, vy: 0, jumps: 0, turn: 0 }; // y is how high above the ground
let far = 0, speed = RUN_SPEED, playing = true;
${A ? 'let rocks = [], nextRock = 1.6;\n' : ''}${C ? 'let coins = [], nextCoin = 1, score = 0, best = 0;\n' : ''}${D ? 'let dust = [];\n' : ''}
function jump() {
${A ? '  if (!playing) { start(); return; }\n' : ''}  if (hero.jumps >= JUMPS) return;
  hero.vy = JUMP;
  hero.jumps += 1;${D ? '\n  puff(8);' : ''}
}
addEventListener("pointerdown", jump);
addEventListener("keydown", (e) => {
  if (e.key === " " || e.key === "ArrowUp") { e.preventDefault(); if (!e.repeat) jump(); }
});
${A ? `
function start() {
  playing = true; speed = RUN_SPEED; rocks = []; nextRock = 1.6; hero.y = hero.vy = 0; hero.turn = 0;${C ? ' coins = []; score = 0;' : ''}
}
` : ''}${D ? `
function puff(n) {
  for (let i = 0; i < n; i++) dust.push({ x: heroX(), y: floor - hero.y, vx: -80 - Math.random() * 160, vy: -Math.random() * 120, life: 0.5 });
}
` : ''}
const heroX = () => Math.min(180, W * 0.24);

function update(dt) {
  far += speed * dt;${C ? '\n  speed += SPEED_UP * dt;' : ''}
  const flying = hero.y > 0;
  hero.vy -= GRAVITY * dt;
  hero.y = Math.max(0, hero.y + hero.vy * dt);
  if (hero.y === 0) { hero.vy = 0; hero.jumps = 0; hero.turn = 0;${D ? ' if (flying) puff(10);' : ''} }
  else if (hero.jumps > 1) hero.turn -= dt * 9; // a flip on the second jump
${A ? `
  nextRock -= dt;
  if (nextRock <= 0) { rocks.push({ x: W + 60 }); nextRock = ROCK_GAP * (0.7 + Math.random() * 0.7); }
  for (const r of rocks) {
    r.x -= speed * dt;
    if (Math.abs(r.x - heroX()) < 38 && hero.y < 38) { playing = false;${C ? ' best = Math.max(best, Math.floor(score));' : ''} }
  }
  rocks = rocks.filter((r) => r.x > -80);
` : ''}${C ? `
  score += dt * 2;
  nextCoin -= dt;
  if (nextCoin <= 0) { coins.push({ x: W + 40, y: 40 + Math.random() * 150 }); nextCoin = COIN_GAP; }
  for (const c of coins) {
    c.x -= speed * dt;
    if (Math.hypot(c.x - heroX(), c.y - hero.y - 30) < 48) { c.got = true; score += 5; }
  }
  coins = coins.filter((c) => !c.got && c.x > -40);
` : ''}}

function emoji(text, x, y, size, turn, flip) {
  pen.save(); pen.translate(x, y); if (flip) pen.scale(-1, 1); pen.rotate(turn || 0);
  pen.fillStyle = "white"; pen.font = size + "px system-ui, sans-serif"; pen.textAlign = "center"; pen.textBaseline = "middle";
  pen.fillText(text, 0, 0); pen.restore();
}

function draw(dt) {
  const sky = pen.createLinearGradient(0, 0, 0, floor);
  sky.addColorStop(0, SKY[0]); sky.addColorStop(1, SKY[1]);
  pen.fillStyle = sky; pen.fillRect(0, 0, W, H);
${D ? `  // a sun, then hills and trees that slide by slower the further away they are
  pen.fillStyle = "rgba(255,255,255,.75)"; pen.beginPath(); pen.arc(W * 0.78, H * 0.2, 38, 0, 7); pen.fill();
  for (const [depth, high, shade] of [[0.12, 150, 0.16], [0.25, 90, 0.3]]) {
    pen.fillStyle = "rgba(20,30,60," + shade + ")"; pen.beginPath(); pen.moveTo(0, floor);
    for (let x = 0; x <= W + 20; x += 20) { const p = (x + far * depth) / 150; pen.lineTo(x, floor - high - Math.sin(p) * high * 0.4 - Math.sin(p * 2.3) * high * 0.2); }
    pen.lineTo(W, floor); pen.fill();
  }
  for (let i = 0; i < W / 170 + 2; i++) {
    const x = ((i * 190 - far * 0.5) % (W + 380) + W + 380) % (W + 380) - 190;
    emoji("${tree}", x, floor - 34, 84);
  }
` : ''}  pen.fillStyle = GROUND[1]; pen.fillRect(0, floor, W, H - floor);
  pen.fillStyle = GROUND[0]; pen.fillRect(0, floor, W, 22);
  pen.fillStyle = "rgba(0,0,0,.14)";
  for (let i = 0; i < W / 90 + 2; i++) pen.fillRect(((i * 90 - far) % (W + 90) + W + 90) % (W + 90) - 90, floor + 34 + (i % 3) * 22, 40, 8);
${A ? `
  for (const r of rocks) emoji("${rock}", r.x, floor - 22, 52);
` : ''}${C ? `  for (const c of coins) emoji("🪙", c.x, floor - c.y, 34, Math.sin(far / 60) * 0.3);
` : ''}${D ? `  for (const d of dust) { d.life -= dt; d.x += d.vx * dt; d.y += d.vy * dt; pen.fillStyle = "rgba(255,255,255," + Math.max(0, d.life) + ")"; pen.beginPath(); pen.arc(d.x, d.y, 7, 0, 7); pen.fill(); }
  dust = dust.filter((d) => d.life > 0);
  pen.fillStyle = "rgba(0,0,0,.2)"; pen.beginPath(); pen.ellipse(heroX(), floor + 8, Math.max(8, 26 - hero.y / 9), 5, 0, 0, 7); pen.fill();
` : ''}  const step = hero.y === 0 && playing ? Math.abs(Math.sin(far / 26)) * 7 : 0;
  emoji(PLAYER, heroX(), floor - 28 - hero.y - step, 62, hero.turn, true);

  pen.fillStyle = "white"; pen.textBaseline = "middle"; pen.font = "800 40px system-ui, sans-serif";
${C ? '  pen.textAlign = "left"; pen.fillText(String(Math.floor(score)), 24, 42);\n' : ''}${A ? `  if (!playing) {
    pen.fillStyle = "rgba(0,0,0,.45)"; pen.fillRect(0, 0, W, H); pen.fillStyle = "white"; pen.textAlign = "center";
    pen.fillText(${C ? '"You got " + Math.floor(score)' : '"Ouch!"'}, W / 2, H * 0.36);
    pen.font = "800 22px system-ui, sans-serif"; pen.fillText(${C ? '"Best: " + best + ". Tap to run again"' : '"Tap to run again"'}, W / 2, H * 0.36 + 50);
  }` : '  if (far < 900) { pen.textAlign = "center"; pen.font = "800 24px system-ui, sans-serif"; pen.fillText("Tap or press space to jump", W / 2, 42); }'}
}

let before = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - before) / 1000);
  before = now;
  if (playing) update(dt);
  draw(dt);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`); };

  /* ---- quest 7: a site for a real group of people ---- */
  const CLUB = {
    'our bake sale': { name: 'The Friday Bake Sale', line: 'Homemade, two minutes from class, gone by the end of lunch.', e: '🧁', pick: 'Build your box', unit: 'RM', items: [['🧁', 'Cupcake', 4], ['🍪', 'Cookie', 3], ['🍩', 'Doughnut', 5], ['🍌', 'Banana bread', 4]], qs: [['Can I pay by card?', 'Cash is easiest. Small notes, please.'], ['Is anything nut-free?', 'Ask at the table before you buy. We bake in home kitchens.'], ['Can I order ahead?', 'Not yet. Come early for the doughnuts.']] },
    'our football team': { name: 'Tigers FC', line: 'Tuesday training, Saturday matches, everyone gets a game.', e: '⚽', pick: 'Pack your bag', unit: 'items', items: [['👟', 'Boots', 1], ['🧦', 'Shin pads', 1], ['💧', 'Water bottle', 1], ['🧴', 'Sun cream', 1]], qs: [['Do I need to be good?', 'No. You need to turn up.'], ['What if it rains?', 'We play unless there is lightning.'], ['How do I join?', 'Come to training and find a captain.']] },
    'a school band': { name: 'Loud Lunch', line: 'Six people, one drum kit, a lot of cables.', e: '🎸', pick: 'Pick our set list', unit: 'min', items: [['🔥', 'Fast one', 3], ['🌙', 'Slow one', 5], ['🕺', 'Dance one', 4], ['🎤', 'Sing-along', 4]], qs: [['Where do you play?', 'The hall, at lunch. Follow the noise.'], ['Can I join?', 'We always need somebody who owns a keyboard.'], ['Can you play my song?', 'Tell us at rehearsal and we will try.']] },
    'a book club': { name: 'One More Chapter', line: 'One book a month, biscuits every week.', e: '📚', pick: 'Vote for the next book', unit: 'votes', items: [['🐉', 'Something with dragons', 1], ['🔍', 'A murder mystery', 1], ['🚀', 'Something in space', 1], ['😂', 'Something funny', 1]], qs: [['What if I have not finished?', 'Come anyway. We will try not to spoil it.'], ['Do I have to talk?', 'No. Eating biscuits counts.'], ['Where do the books come from?', 'The library keeps a few copies aside for us.']] },
  }, STYLE7 = { 'warm and friendly': ['#fff4e4', '#3a2418', '#e4572e', '#ffd9a8', 'Georgia, serif', 22], 'bold and loud': ['#1b1035', '#ffffff', '#ffe14a', '#4a2a8a', 'Impact, system-ui, sans-serif', 4], 'clean and calm': ['#f4f8f6', '#17332b', '#1f7a5c', '#d8ebe2', 'system-ui, sans-serif', 14] };
  B.site = (c) => { const k = CLUB[c.club] || CLUB['our bake sale'], [bg, ink, hot, soft, face, r] = STYLE7[c.style] || STYLE7['warm and friendly'], dark = bg === '#1b1035'; return page(k.name, `
:root { --bg: ${bg}; --ink: ${ink}; --hot: ${hot}; --soft: ${soft}; --round: ${r}px; }
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--bg); color: var(--ink); font: 18px/1.5 system-ui, sans-serif; }
section, header { max-width: 900px; margin: auto; padding: 48px 22px; }
h1, h2 { margin: 0 0 12px; font-family: ${face}; line-height: 1.02; }
h1 { font-size: clamp(46px, 11vw, 96px); } h2 { font-size: clamp(30px, 6vw, 46px); }
.big { font-size: 78px; line-height: 1; } header p { max-width: 24em; font-size: 22px; }
a.go { display: inline-block; margin-top: 10px; padding: 14px 26px; border-radius: 99px; background: var(--hot); color: ${dark ? '#1b1035' : 'white'}; font-weight: 800; text-decoration: none; }
.band { background: var(--soft); }
.clock { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; text-align: center; }
.clock div { padding: 16px 4px; border-radius: var(--round); background: var(--bg); } .clock b { display: block; font-size: clamp(28px, 7vw, 52px); font-variant-numeric: tabular-nums; }
.items { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; }
.items button { padding: 18px; border: 3px solid transparent; border-radius: var(--round); background: var(--soft); color: inherit; font: inherit; text-align: left; cursor: pointer; }
.items button.on { border-color: var(--hot); } .items span { display: block; font-size: 42px; } .items b { display: block; }
.total { position: sticky; bottom: 12px; margin-top: 16px; padding: 14px 20px; border-radius: var(--round); background: var(--ink); color: var(--bg); font-weight: 800; }
details { padding: 14px 0; border-bottom: 2px solid var(--soft); } summary { font-weight: 800; cursor: pointer; }
footer { padding: 30px 22px 60px; text-align: center; opacity: .75; }`, `
<header>
  <div class="big">${k.e}</div>
  <h1 id="name"></h1>
  <p id="line"></p>
  <a class="go" href="#pick">${k.pick}</a>
</header>
<div class="band"><section>
  <h2>Next one in</h2>
  <div class="clock"><div><b id="d">0</b>days</div><div><b id="h">0</b>hours</div><div><b id="m">0</b>minutes</div><div><b id="s">0</b>seconds</div></div>
</section></div>
<section id="pick">
  <h2>${k.pick}</h2>
  <div class="items" id="items"></div>
  <div class="total" id="total" aria-live="polite"></div>
</section>
<section>
  <h2>Good questions</h2>
${k.qs.map(([q, a]) => `  <details><summary>${q}</summary>${a}</details>`).join('\n')}
</section>
<footer>Made by us, with some help from an AI.</footer>`, `
// ---- settings: change these ----
const NAME = ${J(k.name)}; // the big title
const LINE = ${J(k.line)}; // one sentence under it
const DAY = 5; // the day it happens: 0 is Sunday, 5 is Friday, from 0 to 6
const HOUR = 12; // the hour it starts, from 0 to 23
const ACCENT = "${hot}"; // the colour of the buttons

const ITEMS = [
${k.items.map((i) => '  ' + J(i)).join(',\n')}
];
const UNIT = "${k.unit}";

document.getElementById("name").textContent = NAME;
document.getElementById("line").textContent = LINE;
document.documentElement.style.setProperty("--hot", ACCENT);

// count down to the next one
function next() {
  const now = new Date(), day = new Date(now);
  day.setHours(HOUR, 0, 0, 0);
  day.setDate(day.getDate() + ((DAY - day.getDay() + 7) % 7));
  if (day <= now) day.setDate(day.getDate() + 7);
  return day - now;
}
function tick() {
  const s = Math.floor(next() / 1000);
  document.getElementById("d").textContent = Math.floor(s / 86400);
  document.getElementById("h").textContent = Math.floor(s / 3600) % 24;
  document.getElementById("m").textContent = Math.floor(s / 60) % 60;
  document.getElementById("s").textContent = s % 60;
}
tick();
setInterval(tick, 1000);

// tap to choose
const chosen = new Set();
ITEMS.forEach(([picture, name, amount], i) => {
  const b = document.createElement("button");
  b.innerHTML = "<span>" + picture + "</span><b>" + name + "</b>" + (UNIT === "RM" ? "RM" + amount : UNIT === "min" ? amount + " min" : "Tap to choose");
  b.onclick = () => { chosen.has(i) ? chosen.delete(i) : chosen.add(i); b.classList.toggle("on", chosen.has(i)); total(); };
  document.getElementById("items").append(b);
});
function total() {
  let sum = 0;
  for (const i of chosen) sum += ITEMS[i][2];
  document.getElementById("total").textContent = !chosen.size ? "Nothing chosen yet" : UNIT === "RM" ? "That comes to RM" + sum : UNIT === "min" ? "That is " + sum + " minutes of music" : sum + " of " + ITEMS.length + " chosen";
}
total();`); };

  /* ---- free build: something small to start from ---- */
  B.free = () => page('My build', `
body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #203e32; color: #f6efd8; font-family: system-ui, sans-serif; text-align: center; }
h1 { font-size: clamp(40px, 10vw, 90px); margin: 0; }`, `
<h1 id="hello"></h1>`, `
// ---- settings: change these ----
const WORDS = "Your idea goes here"; // the words on the page
const COLOUR = "#203e32"; // the colour behind them

document.getElementById("hello").textContent = WORDS;
document.body.style.background = COLOUR;`);

  root.BUILDS = B;
})(typeof window === 'undefined' ? globalThis : window);

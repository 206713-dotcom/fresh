/* The opening film: a printing press and a front page, about four seconds, once a visit. Its styles are here with it, so a page
   that does not play it does not load them. Turned off under Your course. */
const preferenceKey = 'fresh.history.opening-disabled';
const duration = 4250;
const seenKey = 'fresh.history.opening-seen';   // this visit only
const toggle = document.getElementById('history-opening-enabled');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

try {
  toggle.checked = localStorage.getItem(preferenceKey) !== '1';
} catch {
  // Keep the default when browser storage is unavailable.
}

toggle.addEventListener('change', () => {
  try {
    localStorage.setItem(preferenceKey, toggle.checked ? '0' : '1');
  } catch {
    // The current control still works if preferences cannot be saved.
  }
});

// a topic link from the Fresh Planner (?from=planner) opens the topic itself
let seen = false;
try {
  seen = sessionStorage.getItem(seenKey) === '1';
  sessionStorage.setItem(seenKey, '1');
} catch {
  // Without session storage it plays each time, as before.
}

if (!seen && toggle.checked && !reducedMotion.matches && !/[?&]from=planner\b/.test(location.search) &&
    typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
  playOpening();
}

function playOpening() {
  const intro = document.createElement('dialog');
  intro.className = 'history-opening';
  intro.setAttribute('aria-label', 'History opening animation');
  intro.style.setProperty('--history-opening-time', duration + 'ms');
  intro.innerHTML = `<style>.history-gallery .history-opening {
  position: fixed;
  inset: 0;
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  border: 0;
  background: #211c18;
  color: #fff5df;
  overflow: hidden;
}
.history-gallery .history-opening[open] {
  display: grid;
  place-items: center;
  animation: history-film-dissolve var(--history-opening-time) ease-in-out both;
}
.history-opening::backdrop { background: transparent; }
.history-film-stage {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  pointer-events: none;
  background:
    radial-gradient(ellipse at 35% 15%, #b197694d, transparent 49%),
    radial-gradient(ellipse at 50% 43%, #514a3d 0%, #302c23 52%, #171a17 88%);
}
.history-film-stage::after {
  content: "";
  position: absolute;
  inset: 0;
  background: #f3eadb;
  animation: history-film-parchment var(--history-opening-time) ease-in-out both;
}
.history-film-camera {
  width: min(1150px, 96vw, 168vh);
  transform-origin: 49.45% 66%;
  will-change: transform;
  animation: history-film-camera var(--history-opening-time) cubic-bezier(.50, .09, .73, .34) both;
}
.history-film-press {
  display: block;
  width: 100%;
  height: auto;
}
.history-film-wheel {
  transform-box: fill-box;
  transform-origin: center;
  animation: history-film-wheel 1.55s linear infinite;
}
.history-film-wheel-small {
  animation-direction: reverse;
  animation-duration: .83s;
}
.history-film-news {
  animation: history-film-paper var(--history-opening-time) linear both;
}
.history-film-headline {
  fill: #2d251b;
  font: 700 40px Georgia, serif;
  letter-spacing: -1.4px;
}
.history-film-code {
  fill: #48351f;
  font: 700 24px Georgia, serif;
  letter-spacing: 4px;
}
@media (max-width: 600px) and (orientation: portrait) {
  .history-film-camera { width: 109vw; }
}
.history-gallery .history-film-skip {
  position: absolute;
  z-index: 1;
  top: max(1rem, env(safe-area-inset-top));
  right: max(1rem, env(safe-area-inset-right));
  min-height: 44px;
  padding: .5rem 1rem;
  border: 1px solid #d4a976;
  border-radius: 999px;
  background: #261913;
  color: #fff2d8;
  font: inherit;
  cursor: pointer;
}
.history-film-skip:focus-visible { outline: 2px solid #ffe2a7; outline-offset: 3px; }
/* One easing curve keeps the camera moving through the paper reveal. */
@keyframes history-film-camera {
  from { transform: translateY(-1.35%) scale(.94); }
  to { transform: translateY(-10%) scale(5.8); }
}
@keyframes history-film-parchment {
  0%, 72% { opacity: 0; }
  88%, 100% { opacity: 1; }
}
@keyframes history-film-paper {
  from {
    transform: translateY(-150px);
    animation-timing-function: cubic-bezier(.42, .12, .63, 1);
  }
  46%, 100% { transform: translateY(0); }
}
@keyframes history-film-wheel { to { transform: rotate(360deg); } }
@keyframes history-film-dissolve {
  0%, 78% { opacity: 1; }
  100% { opacity: 0; }
}</style>
    <div class="history-film-stage" aria-hidden="true">
      <div class="history-film-camera">
        <svg class="history-film-press" viewBox="0 0 900 520">
          <defs>
            <linearGradient id="history-film-iron" x2=".93" y2="1">
              <stop stop-color="#665b4f"/><stop offset=".23" stop-color="#3e3932"/>
              <stop offset=".56" stop-color="#242724"/><stop offset="1" stop-color="#111613"/>
            </linearGradient>
            <linearGradient id="history-film-steel" x2="0" y2="1">
              <stop stop-color="#1b1e1b"/><stop offset=".21" stop-color="#595a52"/>
              <stop offset=".43" stop-color="#aaa292"/><stop offset=".53" stop-color="#79746a"/>
              <stop offset=".78" stop-color="#3b403b"/><stop offset="1" stop-color="#131815"/>
            </linearGradient>
            <linearGradient id="history-film-brass" x2="1" y2="1">
              <stop stop-color="#594939"/><stop offset=".36" stop-color="#b5a081"/>
              <stop offset=".62" stop-color="#78684e"/><stop offset="1" stop-color="#362b20"/>
            </linearGradient>
            <linearGradient id="history-film-paper-stock" x2=".17" y2="1">
              <stop stop-color="#c6ad85"/><stop offset=".12" stop-color="#eee0c3"/>
              <stop offset=".58" stop-color="#f2e6ce"/><stop offset="1" stop-color="#ddc7a3"/>
            </linearGradient>
            <radialGradient id="history-film-floor-shadow">
              <stop stop-color="#0f1010" stop-opacity=".88"/>
              <stop offset="1" stop-color="#0f1010" stop-opacity="0"/>
            </radialGradient>
            <pattern id="history-film-grain" width="11" height="13" patternUnits="userSpaceOnUse">
              <path d="M1 3h2m4 8h2m-5-4h1m4-6h1" stroke="#483722" stroke-opacity=".16" stroke-width=".55"/>
              <path d="M2 11h2m3-7h2" stroke="#ffefd5" stroke-opacity=".33" stroke-width=".6"/>
            </pattern>
            <pattern id="history-film-machined" width="5" height="6" patternUnits="userSpaceOnUse">
              <path d="M1 0v4m2 0v2" stroke="#c3b9a5" stroke-opacity=".12" stroke-width=".5"/>
            </pattern>
            <clipPath id="history-film-feed"><path d="M208 276h472v153H208z"/></clipPath>
            <g id="history-film-bolt">
              <path d="m-4-2 3.5-2 3.5 2v4l-3.5 2-3.5-2Z" fill="url(#history-film-brass)" stroke="#22241d"/>
              <path d="m-1.7 1 3-2" stroke="#332a22" stroke-linecap="round"/>
            </g>
          </defs>

          <ellipse cx="455" cy="454" rx="421" ry="56" fill="url(#history-film-floor-shadow)"/>
          <path d="M135 419h617l71 26H84Z" fill="#272520" stroke="#625342"/>
          <path d="M135 419h617l71 26H84Z" fill="url(#history-film-grain)"/>
          <path d="M84 445h739v19H84z" fill="#29231d" stroke="#5b4b3c"/>
          <path d="M151 417V130l42-41h532l44 35v293H151Z" fill="url(#history-film-iron)" stroke="#211f1a" stroke-width="2"/>
          <path d="m725 89 44 35v293l-36 14V138l-34-33Z" fill="#1a1d19"/>
          <path d="M142 425V123l22-22h560l18 23v301h-48V149H191v276Z" fill="url(#history-film-iron)" stroke="#8e7d67" stroke-width="1.5"/>
          <path d="M142 425V123l22-22h560l18 23v301h-48V149H191v276Z" fill="url(#history-film-grain)"/>
          <path d="M153 409V129l16-16h549l11 15v283M165 133h551" fill="none" stroke="#b2a48c" stroke-opacity=".38"/>
          <path d="M190 150h506v177H190z" fill="#141916" stroke="#605647"/>
          <path d="m190 150 14 15h477l15-15v18H190Z" fill="#0d1110"/>
          <path d="M210 193h466v27H210z" fill="url(#history-film-steel)" stroke="#544d42"/>
          <path d="M214 225h454v46H214z" fill="url(#history-film-steel)" stroke="#1b1c17"/>
          <path d="M214 225h454v46H214z" fill="url(#history-film-machined)"/>
          <path d="M222 239h438m-438 6h438" stroke="#d2c7b0" stroke-opacity=".25"/>
          <path d="M219 270h447v14H219z" fill="#101412"/>
          <path d="m238 287 409 0 61 126H180Z" fill="url(#history-film-iron)" stroke="#695b4b"/>
          <path d="m253 290-45 112m70-112-37 112m365-112 36 112m-11-112 44 112" stroke="#b1a18a" stroke-opacity=".4" stroke-width="2"/>
          <path d="M180 413h528l-10 10H190Z" fill="#181b17" stroke="#766756"/>

          <g fill="none" stroke="url(#history-film-brass)">
            <circle cx="749" cy="236" r="64" fill="#201f1a" stroke-width="9"/>
            <circle cx="749" cy="236" r="59" stroke-width="2"/>
            <g class="history-film-wheel">
              <circle cx="749" cy="236" r="49" stroke-width="3"/>
              <path d="M749 187v98m-49-49h98m-83-34 68 68m0-68-68 68" stroke-width="7"/>
              <circle cx="749" cy="236" r="13" fill="#40382b" stroke-width="3"/>
              <path d="M780 194l8-7" stroke="#bbab8e" stroke-width="8" stroke-linecap="round"/>
            </g>
            <g class="history-film-wheel history-film-wheel-small">
              <circle cx="155" cy="233" r="32" fill="#272720" stroke-width="7" stroke-dasharray="4 3"/>
              <path d="M155 208v50m-25-25h50m-43-18 36 36m0-36-36 36" stroke-width="4"/>
              <circle cx="155" cy="233" r="10" fill="#3a342a" stroke-width="3"/>
            </g>
          </g>
          <use href="#history-film-bolt" x="159" y="132"/><use href="#history-film-bolt" x="722" y="132"/>
          <use href="#history-film-bolt" x="171" y="393"/><use href="#history-film-bolt" x="711" y="393"/>

          <g clip-path="url(#history-film-feed)">
            <g class="history-film-news">
              <path d="M254 275h379l24 135q-183 19-427 8Z" fill="#14130f" opacity=".65" transform="translate(3 7)"/>
              <path d="M254 274h379l24 133q-178 18-427 6Z" fill="url(#history-film-paper-stock)" stroke="#af9670"/>
              <path d="M254 274h379l24 133q-178 18-427 6Z" fill="url(#history-film-grain)"/>
              <path d="M268 299h350m-357 87h367" stroke="#745739" stroke-width="1.1"/>
              <text class="history-film-headline" x="445" y="344" text-anchor="middle">History</text>
              <text class="history-film-code" x="445" y="374" text-anchor="middle">1848 to 1989</text>
              <path d="m628 409 26-17 3 15Z" fill="#c3a779" stroke="#af9670" stroke-width=".65"/>
            </g>
          </g>
          <path d="M212 267h459v9H212z" fill="url(#history-film-steel)" stroke="#30291e" stroke-width="1"/>
          <path d="M218 269h447" stroke="#d0bea4" stroke-opacity=".48" stroke-width=".75"/>
        </svg>
      </div>
    </div>
    <button class="history-film-skip" type="button" autofocus>Skip intro</button>
  `;
  document.body.append(intro);
  intro.showModal();

  const skip = () => {
    if (intro.open) intro.close();
  };
  const timer = setTimeout(skip, duration + 100);
  intro.addEventListener('click', skip);
  intro.addEventListener('animationend', (event) => {
    if (event.target === intro && event.animationName === 'history-film-dissolve') skip();
  });
  window.addEventListener('hashchange', skip);
  reducedMotion.addEventListener('change', skip);
  intro.addEventListener('close', () => {
    clearTimeout(timer);
    window.removeEventListener('hashchange', skip);
    reducedMotion.removeEventListener('change', skip);
    intro.remove();
  }, { once: true });
}

const preferenceKey = 'fresh.history.opening-disabled';
const duration = 4250;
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

if (toggle.checked && !reducedMotion.matches &&
    typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
  playOpening();
}

function playOpening() {
  const intro = document.createElement('dialog');
  intro.className = 'history-opening';
  intro.setAttribute('aria-label', 'History opening animation');
  intro.style.setProperty('--history-opening-time', duration + 'ms');
  intro.innerHTML = `
    <div class="history-film-stage" aria-hidden="true">
      <svg class="history-film-press" viewBox="0 0 900 520">
        <defs>
          <linearGradient id="history-film-metal" x2="0" y2="1" gradientUnits="objectBoundingBox">
            <stop stop-color="#625a52"/>
            <stop offset=".48" stop-color="#242525"/>
            <stop offset="1" stop-color="#101414"/>
          </linearGradient>
          <linearGradient id="history-film-cylinder">
            <stop stop-color="#151a19"/>
            <stop offset=".47" stop-color="#9b8d7b"/>
            <stop offset=".72" stop-color="#4c4941"/>
            <stop offset="1" stop-color="#141817"/>
          </linearGradient>
          <pattern id="history-film-screen" width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M0 8 8 0" stroke="#ded0b8" stroke-opacity=".19"/>
          </pattern>
        </defs>
        <path d="M42 451h816M116 467h668M180 483h540" stroke="#7c6a55" stroke-width="2"/>
        <path d="M127 430V110h72V76h502v34h72v320h-55V159H182v271Z" fill="url(#history-film-metal)" stroke="#ae9673" stroke-width="2"/>
        <path d="M144 125h23v286m566 0V125h23M216 101h468M222 119h456" fill="none" stroke="#bba079" stroke-opacity=".62" stroke-width="2"/>
        <path d="M200 160h500v207H200z" fill="#161a19" stroke="#aa9477" stroke-width="2"/>
        <path d="M214 174h472v172H214z" fill="url(#history-film-screen)"/>
        <path d="M210 246h480v53H210zM215 320h470v23H215z" fill="url(#history-film-cylinder)" stroke="#bba384"/>
        <path class="history-film-roller-shine" d="M225 258h450M230 265h440M222 328h456" fill="none" stroke="#efe1c1" stroke-opacity=".64" stroke-width="3"/>
        <path d="M230 377h440l90 49H140Z" fill="#4d473e" stroke="#9f8566" stroke-width="2"/>
        <path d="M162 428h576l-31 16H193Z" fill="#1a1c1b" stroke="#6c6559"/>
        <g class="history-film-wheel" fill="none" stroke="#a78b66" stroke-width="5">
          <circle cx="764" cy="228" r="52"/>
          <circle cx="764" cy="228" r="35" stroke-width="2"/>
          <path d="M764 181v94m-47-47h94m-80-33 66 66m-66 0 66-66"/>
          <circle cx="764" cy="228" r="9" fill="#282923"/>
        </g>
        <g class="history-film-wheel history-film-wheel-small" fill="none" stroke="#8b775a" stroke-width="4">
          <circle cx="139" cy="198" r="39"/>
          <path d="M139 161v74m-37-37h74m-63-26 52 52m-52 0 52-52"/>
          <circle cx="139" cy="198" r="8" fill="#282923"/>
        </g>
      </svg>
      <div class="history-film-news">
        <div class="history-film-edition"><span>The dispatch</span><time datetime="1918-11-11">11 November 1918</time></div>
        <p class="history-film-headline">Armistice<br>signed</p>
        <p class="history-film-deck">Fighting ends on the Western Front</p>
        <div class="history-film-columns"></div>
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

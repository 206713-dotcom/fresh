// Quilio: the "Explore games" button, bottom-right above GIS Points (where Fresh Game's button used to be on Quilio).
// It opens games/ (Quilio's chemistry games). Its own shadow root, so no page styles reach it; only transforms,
// opacity and a small gradient move, and nothing else loads until it is pressed.
(() => {
  if (window.top !== window || window.__quilioGames) return;
  window.__quilioGames = true;
  const href = new URL('games/', document.currentScript.src.replace(/js\/games-btn\.js.*$/, '')).href;
  function make() {
    const b = document.createElement('div');
    b.style.cssText = 'position:fixed;right:max(.85rem,env(safe-area-inset-right));bottom:calc(max(.85rem,env(safe-area-inset-bottom)) + 3.3rem);z-index:89';
    const s = b.attachShadow({ mode: 'open' });
    s.innerHTML = `<style>
      a{position:relative;display:flex;align-items:center;gap:.55rem;padding:.62rem 1rem .62rem .7rem;border-radius:999px;text-decoration:none;
        font:600 .86rem/1 Jost,system-ui,sans-serif;letter-spacing:.01em;color:#fff;isolation:isolate;
        background:linear-gradient(100deg,#2b8cff,#8a5cff 45%,#ff5fb0 75%,#2b8cff);background-size:250% 100%;
        box-shadow:0 8px 24px rgba(91,92,255,.45),inset 0 1px 0 rgba(255,255,255,.35);
        animation:flow 6s linear infinite;transition:transform .2s cubic-bezier(.3,.7,.4,1),opacity .22s}
      a:hover{transform:translateY(-3px) scale(1.03)} a:active{transform:scale(.97)}
      a:focus-visible{outline:3px solid #9fd8ff;outline-offset:3px}
      /* a sheen that sweeps across now and then */
      a::after{content:"";position:absolute;inset:0;border-radius:inherit;z-index:-1;overflow:hidden;
        background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.45) 45%,transparent 60%) -150% 0/60% 100% no-repeat;animation:sheen 4.5s ease-in-out infinite}
      .ic{width:1.7rem;height:1.7rem;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.95);flex:none}
      .ic svg{width:1.05rem;height:1.05rem}
      .sp{position:absolute;width:6px;height:6px;border-radius:50%;background:#fff;opacity:0;pointer-events:none;animation:twinkle 3s ease-in-out infinite}
      .sp:nth-of-type(1){top:-3px;right:14px}.sp:nth-of-type(2){bottom:-2px;left:42%;animation-delay:1s}.sp:nth-of-type(3){top:30%;right:-3px;animation-delay:2s}
      @keyframes flow{to{background-position:-250% 0}}
      @keyframes sheen{0%,60%{background-position:-150% 0}100%{background-position:250% 0}}
      @keyframes twinkle{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:1;transform:scale(1)}}
      :host(.tuck) a{transform:translateY(calc(100% + 40px));opacity:0;pointer-events:none}
      @media (pointer:coarse){a{min-height:44px}}
      @media (prefers-reduced-motion:reduce){a,a::after,.sp{animation:none}}
    </style><a href="${href}" aria-label="Explore games: Quilio chemistry games"><span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#2b8cff"/><stop offset="1" stop-color="#ff5fb0"/></linearGradient></defs><path fill="url(#g)" d="M7 7h10a5 5 0 0 1 4.9 6l-.6 3.2a2.6 2.6 0 0 1-4.5 1.2L15 15.5H9l-1.8 1.9a2.6 2.6 0 0 1-4.5-1.2L2.1 13A5 5 0 0 1 7 7Zm0 3v1.2H5.8v1.6H7V14h1.6v-1.2h1.2v-1.6H8.6V10H7Zm9.6 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm-2.2-1.6a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"/></svg></span>Explore games<i class="sp"></i><i class="sp"></i><i class="sp"></i></a>`;
    // step aside while the student scrolls down on phones, as GIS Points does
    new MutationObserver(() => b.classList.toggle('tuck', document.documentElement.classList.contains('fresh-tuck')))
      .observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    document.body.append(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', make, { once: true }); else make();
})();

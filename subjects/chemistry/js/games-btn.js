// Quilio: the Games button. It sits in the start screen's top row, right after Explore, and opens games/.
// Explore is added by explore.js, so the button waits for it and goes straight after it.
(() => {
  if (window.__quilioGames) return;
  window.__quilioGames = true;
  const href = new URL('games/', document.currentScript.src.replace(/js\/games-btn\.js.*$/, '')).href;
  // plain, like For teachers / Tracker / Olympiad beside it (the .tool.on-sky look), but kept on phones too
  const css = `
.qg-btn{display:inline-flex;align-items:center;gap:.4rem;padding:7px 14px;border-radius:999px;text-decoration:none;white-space:nowrap;
  color:#06203c;background:rgba(255,255,255,.5);border:1px solid rgba(255,255,255,.7);font:500 15px/1.2 var(--display,Jost,system-ui,sans-serif);
  -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transition:background .2s}
.qg-btn:hover{background:#fff}
.qg-btn:focus-visible{outline:2px solid #06203c;outline-offset:2px}
.qg-btn svg{width:18px;height:18px;flex:none}
@media (max-width:620px){.qg-btn{font-size:14px;padding:6px 12px;background:rgba(255,255,255,.78);-webkit-backdrop-filter:none;backdrop-filter:none}}`;
  const icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 7h10a5 5 0 0 1 4.9 6l-.6 3.2a2.6 2.6 0 0 1-4.5 1.2L15 15.5H9l-1.8 1.9a2.6 2.6 0 0 1-4.5-1.2L2.1 13A5 5 0 0 1 7 7Zm0 3v1.2H5.8v1.6H7V14h1.6v-1.2h1.2v-1.6H8.6V10H7Zm9.6 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm-2.2-1.6a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"/></svg>';
  function place() {
    const host = document.querySelector('.start-top');
    if (!host) return true;
    const xp = host.querySelector('.xp');
    if (!xp) return false;
    if (host.querySelector('.qg-btn')) return true;
    const st = document.createElement('style'); st.textContent = css; document.head.append(st);
    const a = document.createElement('a');
    a.className = 'qg-btn'; a.href = href; a.setAttribute('aria-label', 'Games: chemistry games');
    a.innerHTML = `${icon}Games`;
    xp.after(a);
    return true;
  }
  function start() {
    if (place()) return;
    const mo = new MutationObserver(() => { if (place()) mo.disconnect(); });
    mo.observe(document.querySelector('.start-top') || document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();

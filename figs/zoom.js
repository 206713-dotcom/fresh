/* Wide drawings on a phone: show the whole picture at once, and open it full screen, turned on its side, when tapped.
   Loaded by place.js on narrow screens only. It covers each site's own lesson drawings, which used to be cut off until swiped.
   Left alone: figs/kit.js figures, drawings a student drags or that a slider redraws, and any whose words are already readable. */
(() => {
  'use strict';
  const READ = 10.5, BTN = 'fresh-zoom', phone = matchMedia('(max-width: 700px)');
  const css = document.createElement('style');
  css.textContent = `.${BTN}{display:flex;width:max-content;margin:6px 0 2px auto;align-items:center;gap:7px;min-height:42px;padding:0 16px;border:1px solid rgba(90,105,120,.4);border-radius:21px;background:#fff;color:#24303c;font:500 14px/1 system-ui,sans-serif;cursor:pointer}
.${BTN}{white-space:nowrap}.${BTN} svg{width:14px!important;height:14px!important;min-width:0!important;margin:0!important;flex:none}
.${BTN}:focus-visible,.fresh-zoom-box button:focus-visible{outline:3px solid #2f6fc4;outline-offset:2px}
.fresh-zoom-box{position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;overflow:hidden;background:var(--fz-bg,#fff)}
.fresh-zoom-box::backdrop{background:#fff}
.fresh-zoom-box>div{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;justify-content:center}
.fresh-zoom-box>div.side{transform:translate(-50%,-50%) rotate(90deg)}
.fresh-zoom-box svg{display:block;width:100%!important;height:100%!important;min-width:0!important;max-width:none!important;max-height:none!important;margin:0!important}
.fresh-zoom-box button{position:absolute;right:10px;top:10px;width:44px;height:44px;border:1px solid rgba(90,105,120,.4);border-radius:50%;background:#fff;color:#24303c;font:400 24px/1 system-ui,sans-serif;cursor:pointer}`;
  document.head.appendChild(css);

  const paper = e => { for (; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (c && !/^(transparent|rgba\(.*, ?0(\.\d+)?\))$/.test(c)) return c; } return '#fff'; };
  const scroller = e => { for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (p.scrollWidth > p.clientWidth + 6 && /auto|scroll/.test(getComputedStyle(p).overflowX)) return p; return null; };

  function open(svg, from) {
    const box = document.createElement('dialog'), turn = document.createElement('div'), shut = document.createElement('button'), pic = svg.cloneNode(true);
    box.className = 'fresh-zoom-box'; box.setAttribute('aria-label', svg.getAttribute('aria-label') || 'The drawing, full screen'); box.style.setProperty('--fz-bg', paper(svg));
    delete pic.dataset.fz; pic.removeAttribute('style'); for (const [a, v] of [['min-width', '0'], ['width', '100%'], ['height', '100%'], ['max-width', 'none']]) pic.style.setProperty(a, v, 'important'); shut.type = 'button'; shut.textContent = '×'; shut.setAttribute('aria-label', 'Close');
    turn.append(pic, shut); box.append(turn); svg.parentNode.append(box);   // beside the drawing, so the site's own styles still reach it
    const v = svg.viewBox.baseVal, r = svg.getBoundingClientRect(), wide = (v && v.width ? v.width / v.height : r.width / r.height) > 1.1;
    const fit = () => { const W = innerWidth, H = innerHeight, side = wide && H > W; turn.className = side ? 'side' : ''; turn.style.width = (side ? H : W) - 16 + 'px'; turn.style.height = (side ? W : H) - 16 + 'px'; };
    fit(); addEventListener('resize', fit); box.showModal();
    box.addEventListener('click', () => box.close());
    box.addEventListener('close', () => { removeEventListener('resize', fit); box.remove(); from.focus({ preventScroll: true }); });
  }

  function look() {
    if (!phone.matches) return;
    for (const svg of document.querySelectorAll('svg:not([data-fz])')) {
      if (svg.dataset.fzNo || !svg.viewBox.baseVal || svg.closest('.fresh-fig, dialog, nav, header, button, a, [data-no-zoom]') || svg.parentElement.closest('svg')) continue;
      const w = svg.getBoundingClientRect().width; if (w < 200) continue;
      const words = [...svg.querySelectorAll('text')].filter(t => t.textContent.trim()); if (words.length < 2) continue;
      const box = svg.closest('figure') || svg.parentElement;
      const own = /enlarge/i.test(box.textContent + (box.nextElementSibling || box).textContent.slice(0, 40));   // the site has its own way to open it
      if (svg.querySelector('[role="slider"]') || box.querySelector('input[type="range"],select')) { svg.dataset.fzNo = 1; continue; }
      const s = scroller(svg), room = s ? s.clientWidth : w, m = svg.getScreenCTM(), k = Math.hypot(m.a, m.b) * Math.min(1, room / w);
      const px = words.map(t => parseFloat(getComputedStyle(t).fontSize) * k).sort((a, c) => a - c);
      if (!s && px[px.length >> 1] >= READ)   // most of the words can be read as they are
        { svg.dataset.fzNo = 1; continue; }
      svg.dataset.fz = 1; for (const [a, v] of [['min-width', '0'], ['width', '100%'], ['max-width', '100%'], ['height', 'auto']]) svg.style.setProperty(a, v, 'important');   // stronger than the site's own rule
      if (own) continue;
      const b = document.createElement('button'); b.type = 'button'; b.className = BTN; b.innerHTML = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8.5 1.5h4v4M5.500 12.500h-4v-4M12.500 1.500l-4.500 4.500M1.500 12.500l4.500-4.500"/></svg>See it bigger';
      b.addEventListener('click', () => open(svg, b)); if (!svg.querySelector('[tabindex]')) { svg.style.cursor = 'zoom-in'; svg.addEventListener('click', () => open(svg, b)); }   // labels a student taps to reveal
      const at = s || svg, hint = at.nextElementSibling; if (hint && /swipe|sideways/i.test(hint.textContent) && hint.textContent.length < 60) hint.replaceWith(b); else at.after(b);
    }
  }
  let wait = 0; const soon = () => { if (!wait) wait = setTimeout(() => { wait = 0; look(); }, 200); };
  new MutationObserver(soon).observe(document.body, { childList: true, subtree: true });
  addEventListener('resize', soon); look();
})();

/* Fresh sky skin helpers for IGCSE Computer Science and Coordinated Science (sky-skin.css).
   1. An "In this lesson" list beside the revision notes, as in Quilio's lectures: it follows your place as you read.
   2. With data-formulae="on" (Coordinated Science), chemical formulae get real subscripts: H2O → H₂O, Al2(SO4)3.
      Only runs of real element symbols with a number in them change; lesson codes such as C3.1 or B12 do not.
      The text itself is unchanged (the digits sit in <sub>), so search and copying still read "H2O". */
(function () {
  'use strict';
  const me = document.currentScript, FORMULAE = !!(me && me.dataset.formulae === 'on');
  const EL = new Set(('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Ti V Cr Mn Fe Co Ni Cu Zn Ge As Se Br Kr Rb Sr Ag Sn Sb I Xe Cs Ba Pt Au Hg Pb Ra U').split(' '));
  const DIATOMIC = new Set(['H2', 'N2', 'O2', 'O3', 'F2', 'Cl2', 'Br2', 'I2', 'P4', 'S8']);
  const RUN = /(?:[A-Z][a-z]?\d*|\((?:[A-Z][a-z]?\d*)+\)\d*)+/g;
  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'SELECT', 'CODE', 'PRE', 'SUB', 'SUP', 'KBD', 'svg', 'SVG']);

  function isFormula(s) {
    if (!/\d/.test(s)) return false;
    const atoms = s.match(/[A-Z][a-z]?/g) || [];
    if (!atoms.every(a => EL.has(a))) return false;
    return atoms.length > 1 || s.includes('(') || DIATOMIC.has(s);
  }
  function formulae(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (!/[A-Z][a-z]?\d/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        for (let p = n.parentNode; p && p !== root.parentNode; p = p.parentNode) if (SKIP.has(p.nodeName) || p.isContentEditable) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const todo = [];
    while (walker.nextNode()) todo.push(walker.currentNode);
    for (const n of todo) {
      const text = n.nodeValue;
      let out = null, last = 0, m;
      RUN.lastIndex = 0;
      while ((m = RUN.exec(text))) {
        const s = m[0], before = text[m.index - 1] || '', after = text[m.index + s.length] || '';
        if (/[A-Za-z]/.test(before) || /[a-z]/.test(after) || (after === '.' && /\d/.test(text[m.index + s.length + 1] || '')) || !isFormula(s)) continue;
        if (DIATOMIC.has(s) && text.trim() === s && /^[BCP]\d$/.test(s)) continue; // a lone "P4" or "C2" is a topic code, not phosphorus
        out = out || document.createDocumentFragment();
        out.append(text.slice(last, m.index));
        for (const part of s.split(/(\d+)/)) {
          if (!part) continue;
          if (/^\d+$/.test(part)) { const sub = document.createElement('sub'); sub.className = 'fm'; sub.textContent = part; out.append(sub); } else out.append(part);
        }
        last = m.index + s.length;
      }
      if (out) { out.append(text.slice(last)); n.replaceWith(out); }
    }
  }

  function title(h) {
    const c = h.cloneNode(true);
    c.querySelectorAll('.note-num, .sup-tag').forEach(x => x.remove());
    return c.textContent.trim();
  }
  function contents(learn) {
    if (learn.querySelector(':scope > .toc')) return;
    const notes = learn.querySelector('.notes');
    if (!notes) return;
    const heads = [...notes.querySelectorAll('.note > h3')];
    const terms = notes.querySelector('.terms'), worked = notes.querySelector('.worked');
    const items = heads.map((h, i) => [h.closest('.note'), `${i + 1}. ${title(h)}`]);
    if (worked) items.push([worked, 'Worked example']);
    if (terms) items.push([terms, 'Key terms']);
    if (items.length < 2) return;
    const aside = document.createElement('aside');
    aside.className = 'toc';
    aside.setAttribute('aria-label', 'In this lesson');
    aside.innerHTML = '<p>In this lesson</p><ol></ol>';
    const ol = aside.querySelector('ol');
    items.forEach(([target, label]) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = label;
      b.addEventListener('click', () => target.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'}));
      const li = document.createElement('li'); li.append(b); ol.append(li);
      target._tocBtn = b;
    });
    learn.append(aside);
    learn.classList.add('has-toc');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => {
        for (const e of es) if (e.isIntersecting && e.target._tocBtn) {
          ol.querySelectorAll('button.on').forEach(x => x.classList.remove('on'));
          e.target._tocBtn.classList.add('on');
        }
      }, {rootMargin: '-25% 0px -65% 0px'});
      items.forEach(([t]) => io.observe(t));
    }
  }

  let queued = false;
  function sweep() {
    queued = false;
    const main = document.getElementById('main') || document.querySelector('main') || document.body;
    document.querySelectorAll('.learn').forEach(contents);
    if (FORMULAE) formulae(main);
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(sweep); } };
  new MutationObserver(queue).observe(document.body, {childList: true, subtree: true});
  queue();
})();

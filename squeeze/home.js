// Fresh homepage: the join box of Fresh Squeeze (#squeeze). Six letters and numbers, never I, L, O, 0 or 1 (as in net.js).
(() => {
  const f = document.querySelector('.sqz-join'); if (!f) return; const i = f.querySelector('input'), e = f.querySelector('.sqz-err'), clean = s => s.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  i.addEventListener('input', () => { const c = clean(i.value); i.value = c.length > 3 ? c.slice(0, 3) + ' ' + c.slice(3) : c; e.textContent = ''; });
  f.addEventListener('submit', x => { x.preventDefault(); const c = clean(i.value); if (/^[A-HJKMNP-Z2-9]{6}$/.test(c)) { location.href = 'squeeze/#' + c; return; } e.textContent = c.length < 6 ? 'A game code has six letters and numbers.' : 'Codes never use I, L, O, 0 or 1. Check it again.'; i.focus(); });
})();

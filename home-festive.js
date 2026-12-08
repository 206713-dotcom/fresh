// Fresh homepage at Christmas (mid-November to Twelfth Night, the same dates as the Shop's Christmas collection):
// a string of lights hangs under the header, the mascot wears a Santa hat
// (home-mascot.js reads the "is-festive" class) and the Shop button says the Christmas collection is in.
// Outside those dates this file does nothing. The lights are drawn once and only their opacity changes
// (home-opening.css); they stop while the opening is off screen and with "reduce motion". Decorative only.
// To look at it out of season, or to hide it: add ?festive=1 or ?festive=0 to the address.
(() => {
  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();
  const asked = new URLSearchParams(location.search).get('festive');
  const festive = asked === '1' || (asked !== '0' && ((month === 10 && day >= 15) || month === 11 || (month === 0 && day <= 6)));
  const opening = document.querySelector('.fresh-home .opening');
  if (!festive || !opening) return;
  document.documentElement.classList.add('is-festive');

  // The lights: one strip, drawn as two layers that twinkle in turn
  const lights = document.createElement('div');
  lights.className = 'festive-lights';
  lights.setAttribute('aria-hidden', 'true');
  lights.innerHTML = '<i></i><i></i>';

  opening.prepend(lights);

  const label = document.querySelector('.home-shop-label small');
  if (label) label.textContent = 'Christmas collection is in';
})();

/* Fresh · Low graphics mode, for slow phones and laptops.
   With it on the page stands still: no entrance, no twinkling, no moving pictures. It is the page a device asking for
   reduced motion already gets, so there is one still version of everything, not two.

   On when the student turns it on (saved in this browser only: fresh:lite is '1' or '0'). Until they choose, it is
   also on for a device that reports very little memory or asks to save data.

   Load it in <head>, after the stylesheets and before the page's own scripts. When the mode is on it
     - adds .is-lite to <html>
     - answers every "(prefers-reduced-motion ...)" question the page's scripts ask as "reduce"
     - applies every "@media (prefers-reduced-motion: reduce)" rule in the page's stylesheets, and drops the
       "no-preference" ones
   A button with data-fresh-lite turns it on and off (the page loads again); a <b> inside it says On or Off. */
(function () {
  'use strict';
  const KEY = 'fresh:lite';
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch { /* storage is blocked: the mode follows the device */ }
  const weak = (navigator.deviceMemory && navigator.deviceMemory <= 2) || !!(navigator.connection && navigator.connection.saveData);
  const on = saved === '1' || (saved !== '0' && weak);

  function set(value) {
    try { localStorage.setItem(KEY, value ? '1' : '0'); } catch { return; }
    location.reload();
  }
  window.FreshLite = { on, set };

  function buttons() {
    document.querySelectorAll('[data-fresh-lite]').forEach((button) => {
      button.hidden = false;
      button.setAttribute('aria-pressed', on);
      const word = button.querySelector('b');
      if (word) word.textContent = on ? 'On' : 'Off';
    });
  }
  document.addEventListener('click', (event) => {
    if (event.target.closest && event.target.closest('[data-fresh-lite]')) set(!on);
  });
  document.addEventListener('DOMContentLoaded', buttons);
  if (!on) return;

  document.documentElement.classList.add('is-lite');

  // the page's scripts: "is motion reduced?" is now always yes
  const ask = window.matchMedia.bind(window);
  const quiet = () => {};
  window.matchMedia = (query) => {
    if (!/prefers-reduced-motion/.test(query)) return ask(query);
    return { matches: !/no-preference/.test(query), media: query, onchange: null, addEventListener: quiet, removeEventListener: quiet, addListener: quiet, removeListener: quiet, dispatchEvent: () => false };
  };

  // the page's stylesheets: the reduced-motion rules apply, whatever the device says
  const done = new WeakSet();
  const FEATURE = /\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)/g;
  function sheets() {
    for (const sheet of document.styleSheets) {
      if (done.has(sheet)) continue;
      let rules;
      try { rules = sheet.cssRules; } catch { continue; }   // a stylesheet from another site cannot be read
      done.add(sheet);
      const still = [];
      for (let i = rules.length - 1; i >= 0; i--) {
        const rule = rules[i];
        if (rule.type !== CSSRule.MEDIA_RULE) continue;
        const when = rule.conditionText || rule.media.mediaText;
        if (!/prefers-reduced-motion/.test(when)) continue;
        if (/no-preference/.test(when)) { sheet.deleteRule(i); continue; }
        const inner = [...rule.cssRules].map((r) => r.cssText).join('\n');
        const rest = when.replace(FEATURE, 'all').trim();
        still.unshift(/^all$/.test(rest) ? inner : `@media ${rest} { ${inner} }`);
      }
      const css = document.createElement('style');
      // straight after its stylesheet, so it wins over that sheet and loses to the ones that follow, as before
      if (still.length && sheet.ownerNode && sheet.ownerNode.parentNode) {
        css.textContent = still.join('\n');
        sheet.ownerNode.after(css);
        done.add(css.sheet);
      }
    }
  }
  sheets();
  document.addEventListener('DOMContentLoaded', sheets);
  window.addEventListener('load', sheets);
})();

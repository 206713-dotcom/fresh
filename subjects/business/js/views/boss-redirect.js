/* Boss Battle now lives in the native learn site: learn/index.html#tool/boss.
 *
 * That arena is the one that draws the student's own Fresh avatar as the player character,
 * so the duplicate canvas implementation in js/views/boss.js was removed. Every existing
 * Boss Battle entry point (the dashboard CTA, the menu item, the overview button and the
 * two ?open=boss-battle links) keeps working and simply lands on the live arena.
 */
(function () {
  "use strict";
  function redirect() {
    var here = location.pathname.replace(/[^/]*$/, "");
    location.replace(here + "learn/index.html#tool/boss");
    return function () {};
  }
  var definition = { title: "Boss Battle", render: redirect };
  window.EC.register("boss-battle", definition);
  window.EC.register("boss", definition);
})();

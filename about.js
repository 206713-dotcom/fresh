// Fresh · About Us & Contacts (contacts.html only).
// Small enhancements; the page works fully without this file:
//   - scroll reveals and a gentle logo tilt, only when the visitor has not asked for reduced motion
//   - "Copy" buttons beside each email address (shown only where the clipboard is available)
//   - an "Ask Freshly" button that opens Freshly, the site helper gis-points.js adds to the page
(() => {
  const root = document.documentElement;
  const calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Set before first paint so revealed sections never flash in and out.
  if (!calm && "IntersectionObserver" in window) root.classList.add("ab-motion");

  function reveals() {
    if (!root.classList.contains("ab-motion")) return;
    const items = [...document.querySelectorAll("[data-reveal]")];
    for (const el of items) {
      const group = [...el.parentElement.children].filter(c => c.hasAttribute("data-reveal"));
      el.style.setProperty("--i", Math.min(group.indexOf(el), 6));
    }
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    for (const el of items) io.observe(el);
    // Jumping to a section (or printing) should never land on hidden cards.
    const showAll = () => { for (const el of items) el.classList.add("is-in"); };
    window.addEventListener("beforeprint", showAll);
    window.addEventListener("hashchange", () => {
      const target = document.getElementById(location.hash.slice(1));
      if (target) for (const el of target.querySelectorAll("[data-reveal]")) el.classList.add("is-in");
    });
  }

  // Older browsers and unfocused pages refuse the async clipboard, so fall back to a hidden textarea.
  function legacyCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
    document.body.append(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    area.remove();
    return ok;
  }
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text); return true; } catch { /* fall through */ }
    }
    return legacyCopy(text);
  }

  function copyButtons() {
    const canCopy = (navigator.clipboard && window.isSecureContext) || (document.queryCommandSupported && document.queryCommandSupported("copy"));
    if (!canCopy) return;
    const status = document.querySelector(".ab-copied");
    let timer = 0;
    for (const button of document.querySelectorAll("[data-copy]")) {
      button.hidden = false;
      button.addEventListener("click", async () => {
        const name = button.closest(".ab-person")?.querySelector("h3")?.textContent || "The";
        try {
          if (!(await copyText(button.dataset.copy))) throw new Error("copy refused");
          for (const b of document.querySelectorAll(".ab-copy.is-done")) { b.classList.remove("is-done"); b.firstChild.textContent = "Copy"; }
          button.classList.add("is-done");
          button.firstChild.textContent = "Copied";
          if (status) status.textContent = `${name}’s email address is copied.`;
          clearTimeout(timer);
          timer = setTimeout(() => {
            button.classList.remove("is-done");
            button.firstChild.textContent = "Copy";
            if (status) status.textContent = "";
          }, 2600);
        } catch {
          if (status) status.textContent = "Copying didn’t work here. Select the address to copy it instead.";
        }
      });
    }
  }

  function askFreshly() {
    const ask = document.querySelector("[data-ask-freshly]");
    if (!ask) return;
    const launcher = () => document.getElementById("freshly-root")?.shadowRoot?.querySelector(".fy-launch");
    let tries = 0;
    const wait = setInterval(() => {
      if (launcher()) { ask.hidden = false; clearInterval(wait); }
      else if (++tries > 60) clearInterval(wait);
    }, 250);
    ask.addEventListener("click", () => {
      const button = launcher();
      if (button && button.getAttribute("aria-expanded") !== "true") button.click();
    });
  }

  function tilt() {
    if (calm || !matchMedia("(pointer: fine)").matches) return;
    const hero = document.querySelector(".ab-hero");
    const tile = document.querySelector("[data-tilt]");
    if (!hero || !tile) return;
    let frame = 0;
    hero.addEventListener("pointermove", event => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        const x = (event.clientX - r.left) / r.width - 0.5;
        const y = (event.clientY - r.top) / r.height - 0.5;
        tile.style.setProperty("--tx", (x * 14).toFixed(2) + "deg");
        tile.style.setProperty("--ty", (y * -12).toFixed(2) + "deg");
      });
    });
    hero.addEventListener("pointerleave", () => {
      cancelAnimationFrame(frame);
      tile.style.setProperty("--tx", "0deg");
      tile.style.setProperty("--ty", "0deg");
    });
  }

  function start() { reveals(); copyButtons(); askFreshly(); tilt(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();

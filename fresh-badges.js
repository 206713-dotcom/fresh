// Fresh badges and certificates, earned from what Fresh already saves in this browser. Nothing new is tracked:
//  - the shared GIS Points wallet (gis-points.js): points earned, points by subject, and its claims, one for each
//    lesson, question, flashcard, mock paper or game a student has finished ("Biology/question:abc");
//  - what was bought in the Shop (fresh-shop.js);
//  - the study days Biology ("bio.practice") and Beyond ("bx.rec") keep, for streaks.
// This file saves only which badges and certificates have been reached (and when) and the name a student types for
// certificates ("fresh:badges:v1"). The name never leaves the browser.
// Badge rewards are paid with FreshPoints.earn under a claim ("Fresh/badge:lessons:2"), so they can never be paid twice.
// window.FreshBadges: list, certificates, stats(), progress(), check(), badgeSVG(), name(), setName().
(() => {
  "use strict";
  if (window.FreshBadges) return;
  const KEY = "fresh:badges:v1";
  const WALLET = "fresh:gis-points:v1";
  const SHOP = "fresh:shop:v1";
  const me = document.currentScript;
  const home = new URL("./", me && me.src ? me.src : location.href);
  const get = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };

  /* ---------- what each claim was for ---------- */
  const KINDS = {
    lessons: ["lecture", "lesson", "topic", "biz-lesson", "econ-lesson"],
    questions: ["question", "practice", "drill", "mcq", "biz-q", "biz-practice", "recall"],
    cards: ["flashcard", "biz-card", "econ-card"],
    exams: ["mock", "paper", "mcqset", "written", "recap", "biz-written", "econ-written", "exam", "essay", "diagram", "practical", "topic-check"],
    olympiad: ["oly"],
    games: ["game", "raid", "activity"],
  };
  const kindOf = new Map(Object.entries(KINDS).flatMap(([kind, prefixes]) => prefixes.map(p => [p, kind])));
  function kindOfClaim(claim) {
    if (typeof claim !== "string") return null;
    const cut = claim.indexOf("/");
    if (cut < 1) return null;
    const subject = claim.slice(0, cut), what = claim.slice(cut + 1);
    if (subject === "Fresh") return null;                 // the Shop and badge rewards are not study
    if (what.startsWith("/")) return "questions";          // a quick practice on a notes page ("/subjects/geography.html#t1")
    const prefix = what.includes(":") ? what.split(":")[0] : what.split("-")[0];
    return kindOf.get(prefix) || null;
  }

  /* ---------- study days, from Biology and Beyond ---------- */
  const dayOf = t => { const d = new Date(t); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  function studyDays() {
    const days = new Set();
    const beyond = get("bx.rec");
    if (beyond && Array.isArray(beyond.days)) for (const d of beyond.days) if (/^\d{4}-\d\d-\d\d$/.test(d)) days.add(d);
    const bio = get("bio.practice");
    if (bio && typeof bio === "object") for (const r of Object.values(bio)) if (r && Number.isFinite(r.at)) days.add(dayOf(r.at));
    return days;
  }
  function streaks(days) {
    const list = [...days].sort();
    let best = 0, run = 0, prev = null;
    for (const d of list) {
      const t = Date.parse(d + "T12:00:00");
      run = prev !== null && Math.round((t - prev) / 864e5) === 1 ? run + 1 : 1;
      best = Math.max(best, run);
      prev = t;
    }
    let current = 0, t = Date.now();
    if (!days.has(dayOf(t))) t -= 864e5;
    while (days.has(dayOf(t))) { current++; t -= 864e5; }
    return {best, current};
  }

  /* ---------- the badges ---------- */
  // Each has three tiers (bronze, silver, gold). reward: bonus GIS Points per tier. unlock: a Shop item a tier gives.
  const TIER_NAMES = ["Bronze", "Silver", "Gold"];
  const REWARD = [10, 25, 75];
  const ICONS = {
    points: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z"/>',
    lessons: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20V18"/>',
    questions: '<path d="M4 4h16v12H9l-5 4z"/><path d="m8.5 10 2.5 2.5 4.5-5"/>',
    cards: '<rect x="6" y="3" width="12" height="17" rx="2"/><path d="M3 7v12a2 2 0 0 0 2 2h10M9 8h6M9 12h4"/>',
    exams: '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h6M9 17h4"/>',
    explorer: '<circle cx="12" cy="12" r="9.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    streak: '<path d="M12 2.5c1 4 5.5 6 5.5 11a5.5 5.5 0 0 1-11 0c0-3 2-4.2 2-7 2 1 3 3 3 5.2 1.2-2 .5-6.2.5-9.2z"/>',
    olympiad: '<path d="M8 2h8l-2 7h-4z"/><circle cx="12" cy="15.5" r="6"/><path d="m12 12.5.9 1.9 2 .2-1.5 1.3.5 2L12 16.8l-1.9 1.1.5-2-1.5-1.3 2-.2z"/>',
    games: '<path d="M6 8h12a4 4 0 0 1 4 4v1.5a3.5 3.5 0 0 1-6.3 2L15 14H9l-.7 1.5A3.5 3.5 0 0 1 2 13.5V12a4 4 0 0 1 4-4z"/><path d="M7 10.5v3M5.5 12h3"/><circle cx="16" cy="11" r=".6"/><circle cx="18" cy="13" r=".6"/>',
    shopper: '<path d="M5 8h14l-1.2 13H6.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    badges: '<path d="M7 3h10v5a5 5 0 0 1-10 0z"/><path d="M7 5H4a3 3 0 0 0 3 4.5M17 5h3a3 3 0 0 1-3 4.5M12 13v4M8.5 21h7M9.5 17h5v4h-5z"/>',
  };
  const LIST = [
    {id: "points", name: "Point Collector", stat: "earned", tiers: [100, 1000, 5000], hue: "#2f8f6a", what: n => `Earn ${n} GIS Points`, unlock: {3: "hat-laurel"}},
    {id: "lessons", name: "Lesson Learner", stat: "lessons", tiers: [3, 25, 100], hue: "#2f7fc1", what: n => `Finish ${n} lessons or lectures`, unlock: {3: "outfit-robe"}},
    {id: "questions", name: "Question Crusher", stat: "questions", tiers: [20, 200, 1000], hue: "#c2457a", what: n => `Get ${n} practice questions right`, unlock: {2: "pet-owl"}},
    {id: "cards", name: "Card Shark", stat: "cards", tiers: [10, 100, 500], hue: "#8a5cc7", what: n => `Recall ${n} flashcards`},
    {id: "exams", name: "Exam Ready", stat: "exams", tiers: [1, 10, 40], hue: "#b8402a", what: n => n === 1 ? "Finish a written answer, mock or paper" : `Finish ${n} written answers, mocks or papers`},
    {id: "explorer", name: "Explorer", stat: "subjects", tiers: [2, 5, 10], hue: "#c27a12", what: n => `Earn points in ${n} subjects`, unlock: {2: "extra-medal"}},
    {id: "streak", name: "On a Roll", stat: "streak", tiers: [3, 7, 30], hue: "#d9531e", what: n => `Study ${n} days in a row in Biology or Beyond`, unlock: {2: "frame-flame"}},
    {id: "olympiad", name: "Olympian", stat: "olympiad", tiers: [1, 10, 50], hue: "#3d4a8f", what: n => n === 1 ? "Solve an Olympiad problem in Mathematics" : `Solve ${n} Olympiad problems in Mathematics`},
    {id: "games", name: "Game On", stat: "games", tiers: [1, 10, 50], hue: "#16897f", what: n => n === 1 ? "Win points in a Fresh game" : `Win points in ${n} Fresh games`},
    {id: "shopper", name: "Style Icon", stat: "bought", tiers: [1, 5, 15], hue: "#d14b7f", what: n => n === 1 ? "Buy your first Shop item" : `Buy ${n} Shop items`},
    {id: "badges", name: "Trophy Hunter", stat: "tiers", tiers: [5, 12, 24], hue: "#a8740c", what: n => `Reach ${n} badge tiers`, unlock: {3: "theme-gold"}},
  ];
  const EXCLUSIVE = new Set(LIST.flatMap(b => Object.values(b.unlock || {})));

  /* ---------- certificates ---------- */
  const CERTS = [
    {id: "starter", title: "Fresh Starter", stat: "earned", need: 100, line: "for earning their first 100 GIS Points on Fresh"},
    {id: "learner", title: "Certificate of Learning", stat: "lessons", need: 25, line: "for finishing 25 lessons and lectures"},
    {id: "practice", title: "Practice Champion", stat: "questions", need: 200, line: "for answering 200 practice questions correctly"},
    {id: "allrounder", title: "All-Rounder Award", stat: "subjects", need: 5, line: "for studying five subjects on Fresh"},
    {id: "dedication", title: "Dedication Award", stat: "streak", need: 7, line: "for studying seven days in a row"},
    {id: "gold", title: "Gold Achiever", stat: "golds", need: 5, line: "for reaching gold in five badges"},
  ];
  const SUBJECT_NEED = 300;   // a subject certificate: 300 GIS Points earned in that subject
  function subjectCerts() {
    const list = (window.FreshPoints && window.FreshPoints.subjects) || [];
    return list.map(({id, name}) => ({id: "subject:" + id, subject: id, title: name, kicker: "Subject Award", stat: "subject", need: SUBJECT_NEED,
      line: `for earning ${SUBJECT_NEED} GIS Points in ${name}`}));
  }

  /* ---------- reading it all ---------- */
  function stats() {
    const wallet = get(WALLET) || {};
    const claims = Array.isArray(wallet.claims) ? wallet.claims : [];
    const s = {earned: Math.max(0, Number(wallet.earned) || 0), balance: Math.max(0, Number(wallet.balance) || 0),
      lessons: 0, questions: 0, cards: 0, exams: 0, olympiad: 0, games: 0, bySubject: {}};
    for (const claim of claims) { const k = kindOfClaim(claim); if (k) s[k]++; }
    const totals = wallet.subjectTotals && typeof wallet.subjectTotals === "object" ? wallet.subjectTotals : {};
    for (const [id, t] of Object.entries(totals)) { const n = Number(t && t.earned) || 0; if (n > 0) s.bySubject[id] = n; }
    s.subjects = Object.keys(s.bySubject).length;
    const shop = get(SHOP);
    s.bought = shop && Array.isArray(shop.owned) ? shop.owned.filter(id => typeof id === "string" && !EXCLUSIVE.has(id)).length : 0;
    const days = studyDays();
    const run = streaks(days);
    s.streak = run.best; s.streakNow = run.current; s.studyDays = days.size;
    // badge tiers come last: they depend on everything above
    let tiers = 0, golds = 0;
    for (const b of LIST) if (b.stat !== "tiers") { const t = tierOf(b, s[b.stat]); tiers += t; if (t === 3) golds++; }
    const hunter = LIST.find(b => b.id === "badges");
    s.tiers = tiers; s.golds = golds + (tierOf(hunter, tiers) === 3 ? 1 : 0);
    s.allTiers = tiers + tierOf(hunter, tiers);
    s.level = Math.floor(Math.sqrt(s.earned / 40)) + 1;
    s.levelFrom = 40 * (s.level - 1) ** 2; s.levelTo = 40 * s.level ** 2;
    return s;
  }
  const tierOf = (badge, value) => badge.tiers.filter(n => value >= n).length;

  // Every badge with its tier and the way to the next one; every certificate with how close it is.
  function progress(s = stats()) {
    const badges = LIST.map(b => {
      const value = s[b.stat] || 0, tier = tierOf(b, value), next = b.tiers[tier];
      return {...b, value, tier, next, pct: next ? Math.min(1, value / next) : 1,
        tierName: tier ? TIER_NAMES[tier - 1] : "Locked", todo: next ? b.what(next) : "Every tier reached"};
    });
    const certs = [...CERTS, ...subjectCerts()].map(c => {
      const value = c.stat === "subject" ? (s.bySubject[c.subject] || 0) : (s[c.stat] || 0);
      return {...c, value, done: value >= c.need, pct: Math.min(1, value / c.need)};
    });
    return {badges, certs};
  }

  /* ---------- saved: what was reached, and when ---------- */
  function saved() {
    const v = get(KEY);
    return {v: 1, seen: v && v.seen && typeof v.seen === "object" ? v.seen : {}, certs: v && v.certs && typeof v.certs === "object" ? v.certs : {},
      name: v && typeof v.name === "string" ? v.name.slice(0, 40) : ""};
  }
  function store(state) { try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch { return false; } }
  const name = () => saved().name;
  function setName(value) { const state = saved(); state.name = String(value || "").replace(/\s+/g, " ").trim().slice(0, 40); return store(state); }
  const reachedOn = id => saved().certs[id] || null;

  // Give an exclusive item: added to what the student owns in the Shop
  function grant(id) {
    const shop = get(SHOP) || {v: 1, owned: [], equipped: {}};
    if (!Array.isArray(shop.owned)) shop.owned = [];
    if (shop.owned.includes(id)) return;
    shop.owned.push(id);
    try { localStorage.setItem(SHOP, JSON.stringify(shop)); } catch {}
    window.dispatchEvent(new Event("fresh:shop-change"));
  }

  // Look for newly reached badge tiers and certificates: save them, pay their rewards, and say so.
  let busy = false;
  async function check({quiet = false} = {}) {
    if (busy) return [];
    busy = true;
    try {
      const {badges, certs} = progress();
      const state = saved();
      const fresh = [];
      const now = Date.now();
      for (const b of badges) for (let t = 1; t <= b.tier; t++) {
        const id = b.id + ":" + t;
        if (state.seen[id]) continue;
        state.seen[id] = now;
        fresh.push({type: "badge", badge: b, tier: t, reward: REWARD[t - 1], unlock: b.unlock && b.unlock[t]});
      }
      for (const c of certs) if (c.done && !state.certs[c.id]) { state.certs[c.id] = now; fresh.push({type: "cert", cert: c}); }
      if (fresh.length) store(state);
      // every tier reached has its item and its bonus (each paid once, whatever happened before)
      for (const b of badges) for (let t = 1; t <= b.tier; t++) {
        if (b.unlock && b.unlock[t]) grant(b.unlock[t]);
        const claim = "badge:" + b.id + ":" + t;
        if (window.FreshPoints && !window.FreshPoints.hasClaim("Fresh", claim)) await window.FreshPoints.earn("Fresh", REWARD[t - 1], `Badge: ${b.name} (${TIER_NAMES[t - 1]})`, claim);
      }
      if (!fresh.length) return [];
      if (!quiet) toast(fresh);
      window.dispatchEvent(new Event("fresh:badges-change"));
      return fresh;
    } finally {
      busy = false;
    }
  }

  /* ---------- the badge picture ---------- */
  const METAL = [["#cfd6d3", "#9aa49f"], ["#e8a868", "#9a5a2a"], ["#f4f7fa", "#9aa6b2"], ["#ffe596", "#d39410"]];
  let uid = 0;
  // A medal: tier 0 is locked (grey), 1–3 bronze, silver, gold.
  function badgeSVG(badge, tier, size = 72) {
    const [hi, lo] = METAL[tier], k = "fb" + (++uid);
    const disc = tier ? badge.hue : "#b9c2be";
    const stars = tier ? Array.from({length: 3}, (_, i) => `<path transform="translate(${38 + (i - 1) * 13} 92) scale(.42)" d="M0-10 2.9-4 9.5-3.1 4.8 1.5 5.9 8 0 4.9-5.9 8-4.8 1.5-9.5-3.1-2.9-4Z" fill="${i < tier ? hi : "#ffffff55"}" stroke="${lo}" stroke-width="2"/>`).join("") : "";
    return `<svg class="fb-medal" viewBox="0 0 76 100" width="${size}" height="${Math.round(size * 100 / 76)}" aria-hidden="true">
      <defs><linearGradient id="${k}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset="1" stop-color="${lo}"/></linearGradient>
      <radialGradient id="${k}d" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
      ${tier ? `<path d="M22 58 14 96l12-7 8 10 6-36z" fill="${disc}" opacity=".85"/><path d="M54 58l8 38-12-7-8 10-6-36z" fill="${disc}" opacity=".7"/>` : ""}
      <circle cx="38" cy="42" r="34" fill="url(#${k}m)"/><circle cx="38" cy="42" r="27.5" fill="${disc}"/>
      <circle cx="38" cy="42" r="27.5" fill="url(#${k}d)"/><circle cx="38" cy="42" r="30.5" fill="none" stroke="#ffffff66" stroke-width="1" stroke-dasharray="2 3"/>
      <g transform="translate(24 28) scale(1.17)" fill="none" stroke="${tier ? "#fff" : "#eef2f0"}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="${tier ? 1 : .8}">${ICONS[badge.id] || ICONS.points}</g>
      ${tier ? stars : `<g transform="translate(51 56)"><circle r="9" fill="#5d6b65"/><path d="M-3.6-.5v-2a3.6 3.6 0 0 1 7.2 0v2M-4.6-.5h9.2v6h-9.2z" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></g>`}
    </svg>`;
  }

  /* ---------- the unlock toast ---------- */
  function ensureStyles() {
    if (document.querySelector("link[data-fresh-badges-css]")) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = new URL("fresh-badges.css?v=1", home).href;
    link.dataset.freshBadgesCss = "";
    document.head.append(link);
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  function toast(fresh) {
    if (!document.body) return;
    ensureStyles();
    const badges = fresh.filter(f => f.type === "badge"), certs = fresh.filter(f => f.type === "cert");
    const bonus = badges.reduce((a, f) => a + f.reward, 0);
    const top = badges[badges.length - 1];
    let title, sub;
    if (badges.length === 1) { title = `${top.badge.name} · ${TIER_NAMES[top.tier - 1]}`; sub = `Badge unlocked · +${bonus} GIS Points`; }
    else if (badges.length) { title = `${badges.length} badges unlocked`; sub = `+${bonus} GIS Points` + (certs.length ? ` · ${certs.length} certificate${certs.length > 1 ? "s" : ""} ready` : ""); }
    else { title = certs.length === 1 ? certs[0].cert.title : `${certs.length} certificates ready`; sub = "New certificate: open it in your Trophies"; }
    const unlocked = badges.find(f => f.unlock);
    if (unlocked) sub += " · new item unlocked";
    const old = document.querySelector(".fb-toast");
    if (old) old.remove();
    const el = document.createElement("a");
    el.className = "fb-toast";
    el.href = new URL("me.html#badges", home).href;
    el.setAttribute("role", "status");
    el.innerHTML = `<span class="fb-toast-medal">${top ? badgeSVG(top.badge, top.tier, 46) : certIcon()}</span>
      <span class="fb-toast-text"><small>${badges.length ? "Achievement unlocked" : "Certificate earned"}</small><b>${esc(title)}</b><span>${esc(sub)}</span></span>
      <span class="fb-toast-burst" aria-hidden="true">${"<i></i>".repeat(10)}</span>`;
    document.body.append(el);
    requestAnimationFrame(() => el.classList.add("is-in"));
    setTimeout(() => { el.classList.remove("is-in"); setTimeout(() => el.remove(), 500); }, 5200);
  }
  const certIcon = () => '<svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true"><rect x="5" y="9" width="38" height="28" rx="3" fill="#fffaf0" stroke="#c9a24a" stroke-width="2"/><path d="M12 17h24M12 22h16" stroke="#203e32" stroke-width="2" stroke-linecap="round"/><circle cx="34" cy="33" r="7" fill="#e0a21a"/><path d="m30 38-2 8 6-3 6 3-2-8" fill="#c27a12"/></svg>';

  window.FreshBadges = {key: KEY, list: LIST, tierNames: TIER_NAMES, rewards: REWARD, exclusive: EXCLUSIVE, certificates: CERTS,
    subjectNeed: SUBJECT_NEED, kindOfClaim, stats, progress, check, badgeSVG, name, setName, reachedOn, toast};
})();

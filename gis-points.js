// Page-view counts for Fresh with GoatCounter (gisfresh.goatcounter.com): no cookies and no personal data.
// Only on the live site.
(() => {
  if (!/^(www\.)?gisfresh\.me$/.test(location.hostname)) return;
  if (document.querySelector('script[data-goatcounter]')) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = 'https://gisfresh.goatcounter.com/count';
  (document.head || document.documentElement).appendChild(s);
})();

// Shop themes (shop.html): a theme the student bought and wears recolours Fresh. Set here, in the page head, so the
// first frame already has it. With the default theme nothing is added at all.
(() => {
  const css = new URL("fresh-themes.css?v=3", document.currentScript.src).href;
  const themes = ["ocean", "sunset", "lavender", "sakura", "aurora", "xmas", "frost", "candy", "gold", "midnight", "matcha", "neon"];
  // Quilio's header stays exactly as it is, and Blueprint has its own shop themes: the Fresh theme leaves both alone
  const own = /\/subjects\/(chemistry|design-and-technology)\//.test(location.pathname);
  // apply() shows the theme the student wears; apply("xmas") shows another one for a moment (trying it on in the Shop)
  function apply(preview) {
    let theme = typeof preview === "string" ? preview : "";
    if (typeof preview !== "string") try {
      const shop = JSON.parse(localStorage.getItem("fresh:shop:v1"));
      const id = shop && shop.equipped && shop.equipped.theme;
      if (typeof id === "string" && Array.isArray(shop.owned) && shop.owned.includes(id)) theme = id.replace(/^theme-/, "");
    } catch {}
    const root = document.documentElement;
    if (own || !themes.includes(theme)) { delete root.dataset.freshTheme; return; }
    root.dataset.freshTheme = theme;
    if (!document.querySelector("link[data-fresh-themes]")) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = css;
      link.dataset.freshThemes = "";
      (document.head || root).append(link);
    }
  }
  window.FreshTheme = {apply};
  apply();
  window.addEventListener("storage", event => { if (event.key === "fresh:shop:v1" || event.key === null) apply(); });
})();

(() => {
  "use strict";
  const key = "fresh:gis-points:v1";
  const changeEvent = "fresh:gis-points-change";
  const script = document.currentScript;
  const home = new URL("./", script.src);
  const points = value => {
    const amount = Number(value);
    return Number.isSafeInteger(amount) && amount > 0 ? amount : 0;
  };
  const format = new Intl.NumberFormat();
  const converted = "Previous balance converted";
  const subjects = [
    ["mathematics", "Mathematics", "mathematics.html", "Solve a maths practice question", "MathQuest", "Vertex Maths"],
    ["english-language", "First Language English", "english-language.html#practice", "Review a written answer"],
    ["english-literature", "Literature in English", "english-literature.html", "Complete a quick practice"],
    ["biology", "Biology", "biology.html", "Complete a revision lesson"],
    ["chemistry", "Chemistry", "chemistry.html", "Mark a lecture done"],
    ["physics", "Physics", "physics.html", "Mark a topic understood"],
    ["coordinated-science", "Coordinated Science", "coordinated-science/", "Answer a Coordinated Science question", "IGCSE Coordinated Science"],
    ["computer-science", "Computer Science", "igcse-cs/", "Answer an IGCSE Computer Science question", "IGCSE Computer Science"],
    ["python", "Python", "python.html", "Clear a PyQuest level", "PyQuest"],
    ["chinese", "Chinese", "mandarin/index.html", "Finish a Chinese lesson or check", "Mandarin", "Xinyu"],
    ["ielts", "IELTS", "ielts/index.html", "Finish an IELTS lesson or practice test"],
    ["design-and-technology", "Design & Technology", "design-and-technology/", "Answer a question or finish a lesson in Blueprint", "RM Revise", "Design and Technology", "Blueprint"],
    ["dt-graphics", "Design and Technology Graphics Product", "dt-graphics/", "Finish a lecture or question in Design and Technology Graphics Product", "DT graphics"],
    ["geography", "Geography", "geography.html", "Complete a quick practice"],
    ["history", "History", "history.html", "Complete a quick practice"],
    ["sociology", "Sociology", "sociology.html", "Mark a lecture done"],
    ["drama", "Drama", "drama/", "Finish a Drama lesson or answer its questions"],
    ["esl", "English as a Second Language", "esl/", "Finish a lesson or answer its questions in English as a Second Language"],
    ["french", "French", "french/", "Finish a lesson or answer its questions in French"],
    ["spanish", "Spanish", "spanish/", "Finish a lesson or answer its questions in Spanish"],
    ["malay", "Malay", "malay/", "Finish a lesson or answer its questions in Malay"],
    ["psychology", "Psychology", "psychology/", "Finish a lesson or answer its questions in Psychology"],
    ["art", "Art & Design", "art/", "Finish a lesson or answer its questions in Art & Design"],
    ["photography", "Photography", "photography/", "Finish a lesson or answer its questions in Photography"],
    ["economics", "Economics", "economics.html#practice", "Answer a practice question"],
    ["business-studies", "Business Studies", "business.html?open=checklist", "Rate a checklist item", "Business"],
    ["sat", "SAT", "sat/", "Answer an SAT practice question", "Digital SAT"],
    ["five-in-a-row", "Five in a Row", "https://junyi-chai.github.io/fresh-extracurricular/five-in-a-row/puzzles/", "Solve a Five in a Row puzzle"],
    ["beyond", "Beyond", "../beyond/", "Answer a question or finish a lecture in Beyond", "Fresh Beyond"],
  ];
  const subjectIds = new Map();
  for (const [id, name, url, activity, ...aliases] of subjects) {
    for (const alias of [id, name, ...aliases]) subjectIds.set(alias, id);
  }
  const walletOnly = document.documentElement?.dataset?.gisPointsMode === "wallet-only";
  // Points earned, by day and subject, for the Dashboard (dashboard.html). Kept with the study time below in
  // fresh:activity:v1 under the homepage's subject ids.
  const activityKey = "fresh:activity:v1";
  const homeIds = {"english-language": "first-language-english", "english-literature": "literature-in-english", "business-studies": "business", "five-in-a-row": "extracurricular", "dt-graphics": "design-and-technology"};
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

  function recordSubject(totals, subject, amount) {
    const id = subjectIds.get(subject);
    if (!id || !Number.isSafeInteger(amount) || !amount) return;
    const total = totals[id] ??= {earned: 0, spent: 0};
    const field = amount > 0 ? "earned" : "spent";
    total[field] = points(total[field]) + Math.abs(amount);
  }

  function migrateSubjects(state) {
    if (state.subjectTotals && typeof state.subjectTotals === "object" && !Array.isArray(state.subjectTotals)) return false;
    state.subjectTotals = {};
    for (const entry of state.recent) {
      if (entry && entry.label !== converted) recordSubject(state.subjectTotals, entry.subject, entry.amount);
    }
    return true;
  }
  function saved(key) {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch { return null; }
  }

  function initialWallet() {
    const state = {balance: 0, earned: 0, claims: [], recent: [], subjectTotals: {}};
    const profiles = saved("pyquest-local-v1:profiles");
    const pythonIds = new Set(["local-learner", ...(Array.isArray(profiles)
      ? profiles.map(profile => profile?.uid).filter(id => typeof id === "string" && id.startsWith("local-"))
      : [])]);
    const python = [...pythonIds].reduce((total, id) =>
      total + points(saved("pyquest-local-v1:game:" + id)?.wallet?.coins), 0);
    const former = [
      ["Business", saved("ecbiz_study_coins") ?? saved("ecbiz_coins")],
      ["MathQuest", saved("mathquest.igcse.v1")?.wallet?.coins],
      ["PyQuest", python],
      ["RM Revise", saved("rmlocal_db")?.users?.[0]?.coins],
    ];
    former.forEach(([subject, value]) => {
      const amount = points(value);
      if (!amount) return;
      state.balance += amount;
      state.recent.push({subject, label: converted, amount});
    });
    return state;
  }

  function readWallet() {
    const state = saved(key);
    if (state && Number.isSafeInteger(state.balance) && state.balance >= 0 &&
        Array.isArray(state.claims) && Array.isArray(state.recent)) return state;
    return initialWallet();
  }

  function transaction(subject, action) {
    const apply = () => {
      const original = localStorage.getItem(key);
      const state = readWallet();
      const writes = new Map();
      const claims = new Set(state.claims);
      const migrated = migrateSubjects(state);
      let changed = original === null || migrated;
      let activity = null;

      const result = action({
        balance: () => state.balance,
        adjust(amount, label, claim) {
          if (!Number.isSafeInteger(amount) || !amount) return false;
          // points earned by studying in a subject are multiplied by the student's Summon mutations (studyBoost)
          if (amount > 0 && subject !== "Fresh") {
            const x = studyBoost();
            if (x > 1) { amount = Math.round(amount * x); label = `${label} (×${+x.toFixed(2)})`; }
          }
          const claimKey = claim ? subject + "/" + claim : null;
          if (claimKey && claims.has(claimKey)) return false;
          const next = state.balance + amount;
          if (next < 0 || !Number.isSafeInteger(next)) return false;
          state.balance = next;
          if (amount > 0) state.earned += amount;
          recordSubject(state.subjectTotals, subject, amount);
          if (claimKey) claims.add(claimKey);
          state.recent = [{subject, label, amount}, ...state.recent].slice(0, 20);
          const id = subjectIds.get(subject);
          if (amount > 0 && id) {
            activity = activity || (() => { const a = saved(activityKey); return a && typeof a === "object" && !Array.isArray(a) ? a : {v: 1}; })();
            const day = ((activity.p = activity.p && typeof activity.p === "object" ? activity.p : {})[today()] ??= {});
            const sid = homeIds[id] || id;
            day[sid] = points(day[sid]) + amount;
          }
          changed = true;
          return true;
        },
        write(storageKey, value) {
          writes.set(storageKey, JSON.stringify(value));
        }
      });

      if (changed) {
        state.claims = [...claims];
        writes.set(key, JSON.stringify(state));
      }
      if (activity) writes.set(activityKey, JSON.stringify(activity));
      const previous = [];
      try {
        for (const [storageKey, value] of writes) {
          const old = localStorage.getItem(storageKey);
          if (old === value) continue;
          localStorage.setItem(storageKey, value);
          previous.push([storageKey, old]);
        }
      } catch {
        for (const [storageKey, old] of previous.reverse()) {
          if (old === null) localStorage.removeItem(storageKey);
          else localStorage.setItem(storageKey, old);
        }
        throw new Error("Your browser couldn't save this change. Check its site storage settings.");
      }
      if (changed) queueMicrotask(() => window.dispatchEvent(new Event(changeEvent)));
      return result;
    };
    return navigator.locks ? navigator.locks.request(key, apply) : Promise.resolve().then(apply);
  }

  function earn(subject, amount, label, claim) {
    return transaction(subject, wallet => wallet.adjust(amount, label, claim)).catch(() => false);
  }

  // was: a subject name this was once claimed under (History's practice was filed under its heading), so it is not paid twice
  function mountReview(example, subject, claim, was) {
    const label = document.createElement("label");
    label.className = "gisp-review";
    const answer = document.createElement("textarea");
    answer.rows = 3;
    answer.maxLength = 4000;
    label.append("Write your response before opening the example", answer);
    example.before(label);
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    const done = document.createElement("button");
    done.type = "button";
    done.className = "gisp-practice";
    const refresh = () => {
      done.disabled = window.FreshPoints.hasClaim(subject, claim) || (!!was && was !== subject && window.FreshPoints.hasClaim(was, claim));
      done.textContent = done.disabled ? "Response reviewed ✓" : "Mark response reviewed · +10 GIS Points";
    };
    done.addEventListener("click", async () => {
      if (answer.value.trim().split(/\s+/).length < 8) {
        status.textContent = "Write at least eight words, then compare your response with the example.";
        answer.focus();
        return;
      }
      done.disabled = true;
      if (was && was !== subject && window.FreshPoints.hasClaim(was, claim)) { refresh(); return; }
      const awarded = await earn(subject, 10, "Written response reviewed", claim);
      refresh();
      status.textContent = awarded ? "You earned 10 GIS Points." : done.disabled ? "Already reviewed." : "Could not save points. Please try again.";
    });
    example.addEventListener("toggle", refresh);
    example.append(done, status);
    refresh();
  }

  window.FreshPoints = {
    key, changeEvent, transaction, earn, mountReview,
    balance: () => readWallet().balance,
    hasClaim: (subject, claim) => readWallet().claims.includes(subject + "/" + claim),
    subjects: subjects.map(([id, name]) => ({id, name}))
  };
  // Some Summon mutations multiply the points earned by studying (questions, lessons, games: every subject's points,
  // not the Shop, boxes, codes or badges): 1, plus the boost of every mutated item the student owns.
  const BOOSTS = {golden: .1, festive: .25, rainbow: .25, crystal: .5, bloodmoon: 1, eternal: 2};
  function studyBoost() {
    try {
      const st = JSON.parse(localStorage.getItem("fresh:summon:v1"));
      return 1 + Object.values(st && st.muts || {}).reduce((a, m) => a + (BOOSTS[m] || 0), 0);
    } catch { return 1; }
  }

  // Summon mutations (summon.js) earn on every Fresh page, but only while the page is on screen and online, and only in
  // one tab: the tab holding "fresh:summon:tab" (refreshed every 2 s, free once 6 s old). Earnings bank in
  // "fresh:summon:v1" and are collected by hand on summon.html; every mutation adds its rate, with no limit.
  const mutations = (() => {
    const KEY = "fresh:summon:v1", TAB = "fresh:summon:tab", me = Math.random().toString(36).slice(2);
    const rates = {shiny: .003, frozen: .006, golden: .01, neon: .015, toxic: .02, festive: .02, rainbow: .025, electric: .03, inferno: .04, crystal: .05, galaxy: .06, shadow: .07, bloodmoon: .09, glitch: .11, celestial: .15, void: .2, eternal: .25};
    const read = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && typeof s === "object" ? s : null; } catch { return null; } };
    const rate = st => Object.values(st && st.muts || {}).reduce((a, m) => a + (rates[m] || 0), 0);
    let last = Date.now(), where = "";
    function tick() {
      const now = Date.now(), dt = Math.min(3, Math.max(0, now - last) / 1000);
      last = now;
      const st = read(), r = rate(st);
      if (!r) { where = ""; return; }
      if (document.hidden) { where = "away"; return; }
      if (!navigator.onLine) { where = "offline"; return; }
      try {
        const lock = JSON.parse(localStorage.getItem(TAB));
        if (lock && lock.id !== me && now - lock.t < 6000) { where = "tab"; return; }
        localStorage.setItem(TAB, JSON.stringify({id: me, t: now}));
        where = "here";
        st.bank = (+st.bank || 0) + r * dt;
        localStorage.setItem(KEY, JSON.stringify(st));
      } catch { where = ""; }
    }
    function letGo() { try { const l = JSON.parse(localStorage.getItem(TAB)); if (l && l.id === me) localStorage.removeItem(TAB); } catch {} }
    if (window.top === window && typeof setInterval === "function") {
      let timer = setInterval(tick, 2000);
      addEventListener("pagehide", letGo);
      document.addEventListener("visibilitychange", () => {
        clearInterval(timer);
        if (document.hidden) letGo(); else { last = Date.now(); tick(); timer = setInterval(tick, 2000); }
      });
    }
    return {rates, rate, boosts: BOOSTS, boost: studyBoost, where: () => where};
  })();
  window.FreshPoints.mutations = mutations;

  // Badges (fresh-badges.js) are checked whenever points change: the file is fetched the first time that happens
  let badgeScript = null, badgeTimer = 0;
  function checkBadges() {
    clearTimeout(badgeTimer);
    badgeTimer = setTimeout(() => {
      if (window.FreshBadges) { window.FreshBadges.check().catch(() => {}); return; }
      if (badgeScript || window.top !== window) return;
      badgeScript = document.createElement("script");
      badgeScript.src = new URL("fresh-badges.js?v=1", home).href;
      badgeScript.addEventListener("load", () => window.FreshBadges && window.FreshBadges.check().catch(() => {}), {once: true});
      (document.head || document.documentElement).append(badgeScript);
    }, 600);
  }
  window.addEventListener(changeEvent, checkBadges);
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) window.dispatchEvent(new Event(changeEvent));
  });

  function mountWalletOnly() {
    const link = document.querySelector("[data-gisp-wallet-link]");
    const balance = document.querySelector("[data-gisp-wallet-balance]");
    if (!link || !balance) return;
    link.href = new URL("points.html", home).href;
    const render = () => {
      balance.textContent = format.format(readWallet().balance);
      link.hidden = false;
    };
    window.addEventListener(changeEvent, render);
    render();
  }

  function mount() {
    let button = document.querySelector("[data-gis-points-trigger]");
    if (!button) {
      button = document.createElement("button");
      button.type = "button";
      button.className = "gisp-button gisp-floating";
      button.innerHTML = '<span class="gisp-star" aria-hidden="true">✦</span><strong data-gisp-count>0</strong><span class="gisp-word">GIS Points</span>';
      document.body.append(button);
    }
    button.setAttribute("aria-haspopup", "dialog");
    const balanceLabel = button.querySelector("[data-gisp-count]");

    const dialog = document.createElement("dialog");
    dialog.className = "gisp-dialog";
    dialog.setAttribute("aria-labelledby", "gisp-title");
    dialog.innerHTML = `
      <header class="gisp-header">
        <h2 id="gisp-title">GIS Points</h2>
        <form method="dialog"><button class="gisp-close" aria-label="Close GIS Points">×</button></form>
      </header>
      <div class="gisp-balance">
        <div><span>Available</span><strong data-gisp-balance>0</strong></div>
        <div><span>Earned on Fresh</span><strong data-gisp-earned>0</strong></div>
      </div>
      <div class="gisp-links">
        <a class="gisp-shop" data-gisp-shop>
          <span class="gisp-avatar" data-gisp-avatar aria-hidden="true"></span>
          <span class="gisp-shop-text"><b>Shop</b><small>Avatar, pets and themes</small></span>
        </a>
        <a class="gisp-shop gisp-trophies" data-gisp-trophies>
          <span class="gisp-cup" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h10v5a5 5 0 0 1-10 0z"/><path d="M7 5H4a3 3 0 0 0 3 4.5M17 5h3a3 3 0 0 1-3 4.5M12 13v4M8.5 21h7M9.5 17h5v4h-5z"/></svg></span>
          <span class="gisp-shop-text"><b>Trophies</b><small>Badges and certificates</small></span>
        </a>
      </div>
      <p>Earn points across Fresh and spend your shared balance in the Shop or in subject shops. <a data-gisp-earn>How to earn GIS Points →</a></p>
      <div class="gisp-views" role="group" aria-label="Points views">
        <button type="button" data-gisp-toggle="subjects" aria-pressed="true" aria-controls="gisp-by-subject">By subject</button>
        <button type="button" data-gisp-toggle="activity" aria-pressed="false" aria-controls="gisp-activity">Recent activity</button>
      </div>
      <section id="gisp-by-subject" data-gisp-view="subjects" aria-label="Points by subject">
        <table class="gisp-subject-table">
          <thead><tr><th scope="col">Subject</th><th scope="col">Earned</th><th scope="col">Spent</th></tr></thead>
          <tbody data-gisp-totals></tbody>
        </table>
        <p class="gisp-earlier" data-gisp-earlier hidden></p>
      </section>
      <section id="gisp-activity" data-gisp-view="activity" aria-labelledby="gisp-activity-title" hidden>
        <h3 id="gisp-activity-title">Recent activity</h3>
        <p data-gisp-empty>Finish a study activity to earn your first points.</p>
        <ol data-gisp-history></ol>
      </section>
      <footer><span>Saved in this browser</span><a data-gisp-subjects>Explore subjects →</a></footer>`;
    document.body.append(dialog);
    dialog.querySelector("[data-gisp-subjects]").href = new URL("#subjects", home);
    dialog.querySelector("[data-gisp-earn]").href = new URL("points.html#ways-to-earn", home);
    dialog.querySelector("[data-gisp-shop]").href = new URL("shop.html", home);
    dialog.querySelector("[data-gisp-trophies]").href = new URL("me.html", home);
    // the avatar in the Shop button: fresh-shop.js is only fetched the first time the panel opens
    let shopScript = null;
    function showAvatar() {
      const host = dialog.querySelector("[data-gisp-avatar]");
      const draw = () => { try { window.FreshShop.avatar(host, null, {motion: "none"}); } catch {} };
      if (window.FreshShop) return draw();
      if (!shopScript) {
        shopScript = document.createElement("script");
        shopScript.src = new URL("fresh-shop.js?v=2", home).href;
        (document.head || document.documentElement).append(shopScript);
      }
      shopScript.addEventListener("load", draw, {once: true});
    }

    const totalsBody = dialog.querySelector("[data-gisp-totals]");
    const totalsCells = subjects.map(([id, name, url, activity]) => {
      const row = totalsBody.insertRow();
      const subject = document.createElement("th");
      subject.scope = "row";
      const link = document.createElement("a");
      const target = id === "five-in-a-row" && ["localhost", "127.0.0.1"].includes(location.hostname)
        ? "/five-in-a-row/puzzles/"
        : id === "five-in-a-row" ? url : "subjects/" + url;
      link.href = new URL(target, home).href;
      link.textContent = name;
      link.addEventListener("click", () => dialog.close());
      const hint = document.createElement("small");
      hint.textContent = activity;
      subject.append(link, hint);
      row.append(subject);
      return {id, earned: row.insertCell(), spent: row.insertCell()};
    });
    const views = dialog.querySelectorAll("[data-gisp-view]");
    const toggles = dialog.querySelectorAll("[data-gisp-toggle]");
    for (const toggle of toggles) {
      toggle.addEventListener("click", () => {
        for (const item of toggles) item.setAttribute("aria-pressed", String(item === toggle));
        for (const view of views) view.hidden = view.dataset.gispView !== toggle.dataset.gispToggle;
      });
    }

    function render() {
      const state = readWallet();
      migrateSubjects(state);
      balanceLabel.textContent = format.format(state.balance);
      button.setAttribute("aria-label", format.format(state.balance) + " GIS Points. Open activity");
      if (!dialog.open) return;
      dialog.querySelector("[data-gisp-balance]").textContent = format.format(state.balance);
      dialog.querySelector("[data-gisp-earned]").textContent = format.format(points(state.earned));
      let attributed = 0;
      for (const {id, earned, spent} of totalsCells) {
        const total = state.subjectTotals[id];
        const earnedPoints = points(total?.earned);
        attributed += earnedPoints;
        earned.textContent = format.format(earnedPoints);
        spent.textContent = format.format(points(total?.spent));
      }
      const earlier = Math.max(0, points(state.earned) - attributed);
      const earlierNote = dialog.querySelector("[data-gisp-earlier]");
      earlierNote.hidden = earlier === 0;
      earlierNote.textContent = format.format(earlier) + " earlier points are included in your total. Fresh kept only recent subject details at the time.";
      dialog.querySelector("[data-gisp-empty]").hidden = state.recent.length > 0;
      const rows = state.recent.map(({subject, label, amount}) => {
        const row = document.createElement("li");
        const description = document.createElement("div");
        const source = document.createElement("small");
        source.textContent = subject;
        description.append(source, document.createTextNode(label));
        const delta = document.createElement("b");
        delta.textContent = (amount > 0 ? "+" : "−") + format.format(Math.abs(amount));
        if (amount < 0) delta.className = "gisp-debit";
        row.append(description, delta);
        return row;
      });
      dialog.querySelector("[data-gisp-history]").replaceChildren(...rows);
    }

    button.addEventListener("click", () => { dialog.showModal(); render(); showAvatar(); });
    for (const link of dialog.querySelectorAll("[data-gisp-subjects], [data-gisp-earn], [data-gisp-shop], [data-gisp-trophies]")) {
      link.addEventListener("click", () => dialog.close());
    }
    window.addEventListener(changeEvent, render);
    render();
    button.hidden = false;

    // the page's subject: its heading when that names a subject, else the subject whose page this is (History's heading is a sentence)
    const pageSubject = () => {
      const h = (document.querySelector("h1")?.textContent || "").trim();
      if (subjectIds.has(h)) return h;
      const file = location.pathname.split("/").pop();
      const own = subjects.find(([, , url]) => url && url.split(/[?#]/)[0] === file);
      return own ? own[1] : h || "Quick revision";
    };
    for (const answer of document.querySelectorAll(".topic[id] .practice details:not([data-gisp-recap])")) {
      const topic = answer.closest(".topic");
      const claim = location.pathname + "#" + topic.id;
      const subject = pageSubject(), was = (document.querySelector("h1")?.textContent || "Quick revision");
      const done = document.createElement("button");
      done.type = "button";
      done.className = "gisp-practice";
      function refresh() {
        done.disabled = window.FreshPoints.hasClaim(subject, claim) || window.FreshPoints.hasClaim(was, claim);
        done.textContent = done.disabled ? "Practice completed ✓" : "Mark practice complete · +5 GIS Points";
      }
      refresh();
      done.addEventListener("click", async () => {
        done.disabled = true;
        if (!window.FreshPoints.hasClaim(was, claim)) await earn(subject, 5, "Quick practice completed", claim);
        refresh();
      });
      window.addEventListener(changeEvent, refresh);
      answer.append(done);
    }
    for (const recap of document.querySelectorAll(".topic[id] [data-gisp-recap]")) {
      const topic = recap.closest(".topic");
      mountReview(recap, pageSubject(), "recap:" + topic.id, document.querySelector("h1")?.textContent);
    }
    void transaction("Fresh", () => {}).catch(() => {});
  }

  /* Freshly, the site helper, lives in freshly/ beside this file. It is not added inside frames. */
  if (!walletOnly && window.top === window && !document.getElementById("freshly-boot")) {
    const helper = document.createElement("script");
    helper.id = "freshly-boot";
    helper.src = new URL("freshly/freshly.js?v=18", home).href;
    (document.head || document.documentElement).append(helper);
  }

  const initialize = walletOnly ? mountWalletOnly : mount;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize, {once: true});
  else initialize();
})();

// Study time for the Dashboard (dashboard.html): on a subject's pages, the seconds a student is really there (the tab
// showing, and a touch, key, scroll or click in the last 90 seconds, or a video, audio or the read-aloud voice playing)
// are added up by day and subject in fresh:activity:v1 (the homepage's subject ids). Saved every 30 seconds and when the
// page is left. In this browser only; nothing is sent. Not inside frames, and not on pages that are not a subject's.
(() => {
  "use strict";
  if (window.top !== window || typeof setInterval !== "function" || typeof addEventListener !== "function") return;
  const path = location.pathname.replace(/^\/fresh(?=\/)/, "");
  const SUBJECTS = [
    [/^\/subjects\/(elements|mathematics|igcse-maths|competition-maths|vertex-maths|mathquest)\b/, "mathematics"],
    [/^\/subjects\/(english-language|english\/|english-reading-lab|english-mistake-notebook|english-competitions)/, "first-language-english"],
    [/^\/(english-study-desk\/|subjects\/english-literature)/, "literature-in-english"],
    [/^\/subjects\/mandarin\//, "chinese"],
    [/^\/subjects\/ielts(-test)?\//, "ielts"],
    [/^\/subjects\/biology\b/, "biology"],
    [/^\/subjects\/chemistry\b/, "chemistry"],
    [/^\/subjects\/(physics|physics-bites)\b/, "physics"],
    [/^\/subjects\/coordinated-science\//, "coordinated-science"],
    [/^\/subjects\/physical-education\b/, "gcse-pe"],
    [/^\/subjects\/(igcse-cs|computer-science)\b/, "computer-science"],
    [/^\/subjects\/(pyquest|python)\b/, "python"],
    [/^\/subjects\/design-and-technology\//, "design-and-technology"],
    [/^\/subjects\/dt-graphics\//, "dt-graphics"],
    [/^\/subjects\/geography\b/, "geography"],
    [/^\/subjects\/history\b/, "history"],
    [/^\/subjects\/sociology\b/, "sociology"],
    [/^\/subjects\/music\//, "music"],
    [/^\/subjects\/drama\//, "drama"],
    [/^\/subjects\/esl\//, "esl"],
    [/^\/subjects\/french\//, "french"],
    [/^\/subjects\/spanish\//, "spanish"],
    [/^\/subjects\/malay\//, "malay"],
    [/^\/subjects\/psychology\//, "psychology"],
    [/^\/subjects\/art\//, "art"],
    [/^\/subjects\/photography\//, "photography"],
    [/^\/subjects\/(economics|economics-games)\b/, "economics"],
    [/^\/subjects\/business\b/, "business"],
    [/^\/subjects\/sat\//, "sat"],
    [/^\/beyond\//, "beyond"],
  ];
  const hit = SUBJECTS.find(([re]) => re.test(path));
  if (!hit) return;
  const sid = hit[1], KEY = "fresh:activity:v1", TICK = 15;
  let last = Date.now(), pending = 0;
  const poke = () => { last = Date.now(); };
  ["pointerdown", "keydown", "scroll", "touchstart", "wheel", "input"].forEach(e => addEventListener(e, poke, {passive: true, capture: true}));
  const playing = () => {
    try { if (window.speechSynthesis && speechSynthesis.speaking) return true; } catch {}
    for (const m of document.querySelectorAll("video, audio")) if (!m.paused && !m.ended) return true;
    return false;
  };
  const day = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  function save() {
    if (!pending) return;
    try {
      let a = JSON.parse(localStorage.getItem(KEY));
      if (!a || typeof a !== "object" || Array.isArray(a)) a = {v: 1};
      a.since = a.since || day();
      const t = a.t = a.t && typeof a.t === "object" ? a.t : {};
      const d = t[day()] = t[day()] && typeof t[day()] === "object" ? t[day()] : {};
      d[sid] = (Number(d[sid]) || 0) + pending;
      localStorage.setItem(KEY, JSON.stringify(a));
      pending = 0;
    } catch { /* storage blocked: the time is not kept */ }
  }
  let n = 0;
  setInterval(() => {
    if (document.visibilityState === "visible" && (Date.now() - last < 90000 || playing())) pending += TICK;
    if (++n % 2 === 0) save();
  }, TICK * 1000);
  addEventListener("pagehide", save);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") save(); });
})();

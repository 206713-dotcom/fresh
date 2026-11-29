/* EcBiz Business learn site: native Chapter Summary posters tool.
   Port of the chapter-sheets block of subjects/business/js/views/misc.js. Plain ES5, no build step,
   no dependencies and no embedded browser. Data comes from LearnData.load('one-page-sheets')
   (gzip first, plain JSON fallback, cached by LearnData). The last-opened sheet is stored under the
   same "chapterSheet" key through LearnData.store. Navigation uses location.hash; the in-place
   sheet and diagram dialogs are built here with the same bright poster stylesheet. */
(function () {
  'use strict';
  window.LearnTools = window.LearnTools || {};

  var LD = window.LearnData;
  var STYLE_ID = 'learn-chapter-sheets-poster';

  /* ---------- bright infographic-poster stylesheet (module-scoped injection) ---------- */
  var POSTER_CSS = [
    /* --- page chrome / toolbar ------------------------------------------------ */
    ".one-page-sheet-root.ec-sheet-root{min-height:100vh;padding:16px 12px 30px;background:#eef1f6;color:#202634}",
    ".ec-toolbar.sheet-chrome{max-width:1080px;margin:0 auto 12px;background:#fff;border:1px solid #d9dfe9;border-radius:12px;padding:10px 12px;box-shadow:0 4px 14px -8px rgba(23,32,49,.24)}",
    ".ec-tool-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}",
    ".ec-brand{display:flex;align-items:baseline;gap:8px;min-width:0}",
    ".ec-brand b{font:800 19px/1 var(--font-serif,Georgia,serif);color:#203e32;letter-spacing:-.02em}",
    ".ec-brand span{font:700 9px/1.2 var(--font-mono,monospace);text-transform:uppercase;letter-spacing:.09em;color:#6b7686}",
    ".ec-brand em{display:block;font:600 8px/1.3 var(--font-mono,monospace);font-style:normal;color:#8b95a5;margin-top:2px}",
    ".ec-tools{display:flex;align-items:center;gap:6px;flex-wrap:wrap}",
    ".ec-btn{display:inline-flex;align-items:center;gap:6px;border:1px solid #d9dfe9;background:#fff;color:#364152;border-radius:8px;padding:6px 10px;font:700 10px/1.2 var(--font-sans,system-ui);cursor:pointer;text-decoration:none;white-space:nowrap}",
    ".ec-btn:hover{border-color:var(--ec-main,#6d28d9);color:var(--ec-main,#6d28d9)}",
    ".ec-btn-main{background:var(--ec-main,#6d28d9);border-color:var(--ec-main,#6d28d9);color:#fff}",
    ".ec-btn-main:hover{background:var(--ec-main-d,#5b21b6);border-color:var(--ec-main-d,#5b21b6);color:#fff}",
    ".ec-search{position:relative;display:flex;align-items:center}",
    ".ec-search svg{position:absolute;left:8px;width:13px;height:13px;color:#8995a7;pointer-events:none}",
    ".ec-search input{border:1px solid #d9dfe9;border-radius:8px;padding:6px 9px 6px 27px;width:190px;max-width:52vw;background:#f8fafc;color:#202634;font:600 10px/1.2 var(--font-sans,system-ui)}",
    ".ec-search input:focus{outline:none;border-color:var(--ec-main,#6d28d9);background:#fff}",
    ".ec-nav{margin-top:10px;border-top:1px solid #e7ebf1;padding-top:9px}",
    ".ec-nav-head{display:flex;justify-content:space-between;gap:8px;font:700 8px/1.2 var(--font-mono,monospace);text-transform:uppercase;letter-spacing:.1em;color:#7b8798;margin-bottom:6px}",
    ".ec-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}",
    ".ec-tab{position:relative;text-align:left;border:1px solid #d9dfe9;background:#fff;border-radius:8px;padding:6px 9px;cursor:pointer;min-width:0;transition:background .12s,border-color .12s}",
    ".ec-tab small{display:block;font:700 8px/1.2 var(--font-mono,monospace);text-transform:uppercase;letter-spacing:.08em;color:#8a95a6}",
    ".ec-tab b{display:block;font:700 10px/1.25 var(--font-sans,system-ui);color:#273244;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;max-width:90%}",
    ".ec-tab i{position:absolute;top:6px;right:8px;font:700 9px/1 var(--font-mono,monospace);font-style:normal;color:#a0aabb}",
    ".ec-tab[aria-pressed=true]{background:var(--ec-main,#6d28d9);border-color:var(--ec-main,#6d28d9);box-shadow:0 3px 10px -5px rgba(70,30,140,.55)}",
    ".ec-tab[aria-pressed=true] small,.ec-tab[aria-pressed=true] b,.ec-tab[aria-pressed=true] i{color:#fff}",
    /* --- the poster sheet ---------------------------------------------------- */
    ".ec-poster{--ec-main:#6d28d9;--ec-main-d:#4c1d95;--ec-main-s:#f3e8ff;--ec-alt:#0d9488;--ec-alt-s:#ccfbf1;--ec-ink:#202634;--ec-muted:#5d6879;--ec-line:#dde3ec;max-width:1080px;margin:0 auto;background:#fffdfa;border:1px solid #d6dde8;border-radius:18px;overflow:hidden;box-shadow:0 18px 42px -16px rgba(31,41,55,.32),0 3px 9px -3px rgba(31,41,55,.12);color:var(--ec-ink)}",
    ".ec-poster *{box-sizing:border-box}",
    "html.dark .ec-poster{color:var(--ec-ink);background:#fffdfa;border-color:#d6dde8}",
    ".ec-poster.chapter-summary-page{zoom:1!important;box-shadow:0 18px 42px -16px rgba(31,41,55,.32),0 3px 9px -3px rgba(31,41,55,.12)!important}",
    ".ec-ribbon{position:relative;display:flex;align-items:center;gap:14px;padding:15px 22px 16px;background:linear-gradient(105deg,var(--ec-main-d),var(--ec-main) 55%,var(--ec-alt));color:#fff;overflow:hidden}",
    ".ec-ribbon:after{content:\"\";position:absolute;right:0;bottom:0;left:0;height:4px;background:linear-gradient(90deg,var(--ec-alt),#fbbf24 38%,#fb7185 70%,var(--ec-main))}",
    ".ec-chip{flex:none;background:#fff;color:var(--ec-main-d);border-radius:9px;padding:6px 9px 7px;font:800 14px/1 var(--font-mono,monospace);box-shadow:0 2px 6px -2px rgba(0,0,0,.28)}",
    ".ec-chip small{display:block;font-size:6.5px;letter-spacing:.14em;color:#7b8798;margin-bottom:3px}",
    ".ec-head{flex:1;min-width:0}",
    ".ec-kicker{font:700 8px/1.2 var(--font-mono,monospace);letter-spacing:.14em;text-transform:uppercase;color:#fff;opacity:.88}",
    ".ec-head h1{margin:3px 0 0;font:800 clamp(18px,2.4vw,27px)/1.08 var(--font-serif,Georgia,serif);letter-spacing:-.02em;text-transform:uppercase;color:#fff}",
    ".ec-strap{padding:11px 22px 7px;font:600 10.5px/1.4 var(--font-sans,system-ui);color:#455166;background:#fffdfa}",
    ".ec-stats{display:flex;gap:8px;padding:0 22px 12px;flex-wrap:wrap;background:#fffdfa}",
    ".ec-stat{min-width:104px;border:1px solid var(--ec-line);border-radius:8px;padding:6px 9px;background:#fff}",
    ".ec-stat b{display:block;font:800 15px/1 var(--font-serif,Georgia,serif);color:var(--ec-main-d)}",
    ".ec-stat b small{font-size:9px;opacity:.65}",
    ".ec-stat span{font:700 7.5px/1.2 var(--font-mono,monospace);text-transform:uppercase;letter-spacing:.09em;color:#778397}",
    ".ec-body{padding:4px 22px 18px;background:#fffdfa}",
    ".ec-legend{display:flex;flex-wrap:wrap;gap:5px 13px;align-items:center;border-top:1px dashed var(--ec-line);border-bottom:1px dashed var(--ec-line);padding:7px 0;margin:2px 0 13px;font:700 7.5px/1 var(--font-mono,monospace);text-transform:uppercase;letter-spacing:.05em;color:#687589}",
    ".ec-legend i{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:4px;vertical-align:-1px}",
    ".ec-legend .ec-legend-end{margin-left:auto}",
    /* --- topic blocks -------------------------------------------------------- */
    ".ec-block{border-bottom:1px solid #e6eaf0;padding:0 0 12px;margin:0 0 12px}",
    ".ec-block:last-child{border-bottom:0;padding-bottom:0;margin-bottom:0}",
    ".ec-block-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;border-left:4px solid var(--ec-main);border-radius:6px;background:var(--ec-main-s);padding:6px 9px;margin-bottom:8px}",
    ".ec-secnum{flex:none;background:var(--ec-main);color:#fff;border-radius:6px;padding:4px 7px;font:800 10px/1 var(--font-mono,monospace);letter-spacing:.04em}",
    ".ec-block-title{margin:0;font:800 14px/1.2 var(--font-serif,Georgia,serif);color:var(--ec-main-d)}",
    ".ec-eyebrow{font:700 8px/1.2 var(--font-mono,monospace);text-transform:uppercase;letter-spacing:.05em;color:#6d597e;border:1px solid #e3d7ee;background:#fff;border-radius:999px;padding:3px 7px}",
    ".ec-count{margin-left:auto;font:700 7.5px/1.2 var(--font-mono,monospace);text-transform:uppercase;letter-spacing:.07em;color:#7c8798;white-space:nowrap}",
    ".ec-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;align-items:start}",
    ".ec-grid.single{grid-template-columns:minmax(0,1fr)}",
    ".ec-panel.wide{grid-column:1/-1}",
    /* --- tone palette: every panel picks one --------------------------------- */
    ".ec-t-sand{--t:#d97706;--ts:#fffbeb;--tl:#fde68a;--ti:#92400e}",
    ".ec-t-green{--t:#059669;--ts:#ecfdf5;--tl:#a7f3d0;--ti:#065f46}",
    ".ec-t-rose{--t:#e11d48;--ts:#fff1f2;--tl:#fecdd3;--ti:#9f1239}",
    ".ec-t-sage{--t:#0d9488;--ts:#f0fdfa;--tl:#99f6e4;--ti:#115e59}",
    ".ec-t-violet{--t:#7c3aed;--ts:#f5f3ff;--tl:#ddd6fe;--ti:#5b21b6}",
    ".ec-t-blue{--t:#2563eb;--ts:#eff6ff;--tl:#bfdbfe;--ti:#1e40af}",
    ".ec-t-pink{--t:#db2777;--ts:#fdf2f8;--tl:#fbcfe8;--ti:#9d174d}",
    ".ec-t-main{--t:var(--ec-main);--ts:var(--ec-main-s);--tl:var(--ec-main);--ti:var(--ec-main-d)}",
    ".ec-t-alt{--t:var(--ec-alt);--ts:var(--ec-alt-s);--tl:var(--ec-alt);--ti:#0f766e}",
    /* --- visual panels ------------------------------------------------------- */
    ".ec-panel{margin:0;border:1px solid var(--ec-line);border-top:3px solid var(--t,#94a3b8);border-radius:8px;background:#fff;overflow:hidden;min-width:0}",
    ".ec-panel-head{display:flex;align-items:center;gap:6px;padding:5px 8px;background:var(--ts,#f8fafc);border-bottom:1px solid var(--tl,#e2e8f0)}",
    ".ec-panel-head svg{width:12px;height:12px;flex:none;color:var(--t,#64748b)}",
    ".ec-panel-title{margin:0;font:800 9.5px/1.25 var(--font-sans,system-ui);color:var(--ti,#334155);min-width:0}",
    ".ec-kind{margin-left:auto;font:700 7px/1 var(--font-mono,monospace);text-transform:uppercase;letter-spacing:.06em;color:var(--t,#64748b);white-space:nowrap}",
    ".ec-diagram{border:0;background:none;color:var(--t,#7c3aed);font:800 7.5px/1 var(--font-mono,monospace);cursor:pointer;text-decoration:underline;white-space:nowrap;padding:0}",
    ".ec-panel-body{padding:7px 8px;font:500 9px/1.45 var(--font-sans,system-ui);color:#354052}",
    ".ec-note{margin-top:6px;padding:5px 7px;border-left:3px solid var(--t,#94a3b8);background:var(--ts,#f8fafc);border-radius:0 5px 5px 0;font:600 8.5px/1.4 var(--font-sans,system-ui);color:#465166}",
    ".ec-chart-chip{display:inline-block;border:1px solid var(--tl);background:var(--ts);color:var(--ti);border-radius:999px;padding:2px 6px;font:700 7px/1.2 var(--font-mono,monospace);text-transform:uppercase;letter-spacing:.05em;margin-bottom:5px}",
    /* formula / flow / cards */
    ".ec-formula{display:flex;flex-wrap:wrap;align-items:stretch;gap:5px}",
    ".ec-token{position:relative;flex:1 1 92px;min-width:82px;border:1px solid var(--tl);border-radius:6px;background:var(--ts);padding:5px 6px;padding-right:12px}",
    ".ec-token>u,.ec-tonetag{position:absolute;top:3px;right:4px;text-decoration:none;font:700 6px/1 var(--font-mono,monospace);text-transform:uppercase;color:var(--t);opacity:.75}",
    ".ec-token b{display:block;font:800 9.5px/1.2 var(--font-sans,system-ui);color:var(--ti);padding-right:24px}",
    ".ec-token span{display:block;font:500 8px/1.3 var(--font-sans,system-ui);color:#5c6879;margin-top:2px}",
    ".ec-token.result{border:2px solid var(--t);background:#fff;box-shadow:0 2px 7px -4px rgba(0,0,0,.3)}",
    ".ec-token.result b{color:var(--t)}",
    ".ec-opwrap{align-self:center;display:flex;flex-direction:column;align-items:center;gap:2px;flex:none}",
    ".ec-opwrap u{text-decoration:none;font:700 5.5px/1 var(--font-mono,monospace);text-transform:uppercase;color:var(--ti);opacity:.75}",
    ".ec-op{align-self:center;width:20px;height:20px;flex:none;border-radius:999px;background:var(--t);color:#fff;display:flex;align-items:center;justify-content:center;font:800 12px/1 var(--font-mono,monospace)}",
    ".ec-flow{display:flex;flex-wrap:wrap;align-items:stretch;gap:5px}",
    ".ec-step{flex:1 1 110px;min-width:96px;border:1px solid var(--tl);border-radius:6px;background:var(--ts);padding:5px 6px;position:relative}",
    ".ec-step b{display:block;font:800 9px/1.2 var(--font-sans,system-ui);color:var(--ti);padding-right:26px}",
    ".ec-step span{display:block;font:500 8px/1.3 var(--font-sans,system-ui);color:#5c6879;margin-top:2px}",
    ".ec-step i{position:absolute;top:-5px;left:-5px;width:16px;height:16px;border-radius:999px;background:var(--t);color:#fff;font:800 8px/16px var(--font-mono,monospace);font-style:normal;text-align:center}",
    ".ec-arrow{align-self:center;color:var(--t);font:800 13px/1 var(--font-mono,monospace)}",
    ".ec-cards{display:grid;gap:5px}",
    ".ec-card{position:relative;border:1px solid var(--tl);border-left:3px solid var(--t);border-radius:6px;background:var(--ts);padding:5px 7px;min-width:0}",
    ".ec-card b{display:block;font:800 9.5px/1.2 var(--font-sans,system-ui);color:var(--ti);padding-right:26px}",
    ".ec-card .ec-meta{display:block;font:800 7px/1.2 var(--font-mono,monospace);text-transform:uppercase;letter-spacing:.04em;color:var(--t);margin-top:2px}",
    ".ec-card p{margin:3px 0 0;font:500 8.5px/1.35 var(--font-sans,system-ui);color:#4d5869}",
    ".ec-card svg{width:11px;height:11px;color:var(--t);vertical-align:-2px;margin-right:3px}",
    /* contrast columns / lists */
    ".ec-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:5px}",
    ".ec-col{border:1px solid var(--tl);border-radius:6px;background:#fff;overflow:hidden;min-width:0}",
    ".ec-col-head{background:var(--t);color:#fff;padding:4px 7px;font:800 9px/1.2 var(--font-sans,system-ui);display:flex;align-items:center;gap:4px}",
    ".ec-col-head svg{width:11px;height:11px;flex:none}",
    ".ec-col-head u{margin-left:auto;text-decoration:none;font:700 6px/1 var(--font-mono,monospace);text-transform:uppercase;opacity:.85;padding-right:24px}",
    ".ec-col-sub{padding:3px 7px;background:var(--ts);font:700 7.5px/1.2 var(--font-mono,monospace);color:var(--ti)}",
    ".ec-list{margin:0;padding:5px 7px 6px 18px;font:500 8.5px/1.4 var(--font-sans,system-ui);color:#3d485a}",
    ".ec-list li{margin:0 0 2px}",
    ".ec-list li::marker{color:var(--t);font-weight:800}",
    ".ec-footnote{margin:0;padding:4px 7px;border-top:1px dashed var(--tl);background:var(--ts);font:700 7.5px/1.35 var(--font-sans,system-ui);color:var(--ti)}",
    /* tables / metrics */
    ".ec-table{width:100%;border-collapse:collapse;font:500 8.5px/1.35 var(--font-sans,system-ui);color:#3d485a}",
    ".ec-table th{text-align:left;background:var(--t);color:#fff;padding:4px 6px;font:800 7.5px/1.2 var(--font-mono,monospace);text-transform:uppercase;letter-spacing:.04em}",
    ".ec-table td{padding:4px 6px;border-bottom:1px solid #e7ebf1;vertical-align:top}",
    ".ec-table tr:nth-child(even) td{background:var(--ts,#f8fafc)}",
    ".ec-table td:first-child{font-weight:800;color:var(--ti)}",
    ".ec-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:5px}",
    ".ec-metric{border:1px solid var(--tl);border-radius:6px;background:var(--ts);padding:5px 7px}",
    ".ec-metric b{display:block;font:800 9px/1.2 var(--font-sans,system-ui);color:var(--ti)}",
    ".ec-formula-box{display:block;margin-top:3px;padding:3px 5px;border-radius:4px;background:#fff;border:1px dashed var(--tl);font:700 8.5px/1.3 var(--font-mono,monospace);color:var(--t)}",
    ".ec-metric em{display:block;margin-top:3px;font:500 8px/1.3 var(--font-sans,system-ui);font-style:normal;color:#5c6879}",
    /* channels / waterfall / externality */
    ".ec-channel{border:1px solid var(--tl);border-radius:6px;background:var(--ts);padding:5px 7px;margin-bottom:4px}",
    ".ec-channel>b{display:block;font:800 8px/1.2 var(--font-mono,monospace);text-transform:uppercase;letter-spacing:.05em;color:var(--ti);margin-bottom:3px}",
    ".ec-pillstep{display:inline-block;border:1px solid var(--tl);border-radius:999px;background:#fff;padding:2px 6px;font:700 8px/1.2 var(--font-sans,system-ui);color:#3d485a}",
    ".ec-waterrow{display:flex;align-items:center;gap:5px;margin-bottom:4px}",
    ".ec-waterrow>span{flex:none;width:96px;font:800 8px/1.2 var(--font-mono,monospace);color:var(--ti)}",
    ".ec-waterbar{position:relative;flex:1;border-left:4px solid var(--t);background:var(--ts);border-radius:0 5px 5px 0;padding:4px 7px;padding-right:28px;font:600 8.5px/1.3 var(--font-sans,system-ui);color:#3d485a}",
    ".ec-ext{display:grid;grid-template-columns:1fr 100px 1fr;gap:5px;align-items:start}",
    ".ec-ext .ec-card{border-left-width:3px}",
    ".ec-ext-mid{border:1px dashed var(--tl);border-radius:6px;background:var(--ts);padding:5px;text-align:center;font:800 8px/1.25 var(--font-sans,system-ui);color:var(--ti)}",
    /* stagecharts / mini diagrams */
    ".ec-stages{display:grid;gap:4px}",
    ".ec-stage{border:1px solid var(--tl);border-radius:6px;background:var(--ts);padding:4px 6px}",
    ".ec-stage.on{border-color:var(--t);box-shadow:inset 3px 0 0 var(--t);background:#fff}",
    ".ec-stagebtn{display:flex;align-items:center;gap:5px;width:100%;border:0;background:none;padding:0;cursor:pointer;text-align:left;font:800 9px/1.2 var(--font-sans,system-ui);color:var(--ti)}",
    ".ec-stagebtn i{flex:none;width:15px;height:15px;border-radius:999px;background:var(--t);color:#fff;font:800 8px/15px var(--font-mono,monospace);font-style:normal;text-align:center}",
    ".ec-stagebtn u{margin-left:auto;text-decoration:none;font:700 7px/1 var(--font-mono,monospace);color:var(--t);text-transform:uppercase}",
    ".ec-stagebtn[aria-pressed=false] u{opacity:.45}",
    ".ec-stagebar{display:block;height:3px;border-radius:2px;background:var(--t);margin:3px 0 0;opacity:.55}",
    ".ec-stagebody{position:relative;padding-top:3px;font:500 8.5px/1.35 var(--font-sans,system-ui);color:#4d5869}",
    ".ec-stagebody em{display:block;margin-top:2px;font:700 7.5px/1.3 var(--font-mono,monospace);font-style:normal;color:var(--t)}",
    ".ec-org{display:grid;justify-items:center;gap:3px}",
    ".ec-org-node{border:2px solid var(--t);border-radius:6px;background:var(--ts);padding:4px 9px;font:800 9px/1.2 var(--font-sans,system-ui);color:var(--ti)}",
    ".ec-org-row{display:flex;justify-content:center;gap:6px;flex-wrap:wrap}",
    ".ec-org-row .ec-org-node{border-width:1px;font-size:8px;padding:3px 6px}",
    ".ec-org-line{width:1px;height:9px;background:var(--t)}",
    ".ec-be{width:100%;height:88px;display:block}",
    ".ec-fallback{margin:0;padding-left:15px;font:500 8.5px/1.4 var(--font-sans,system-ui);color:#3d485a}",
    /* points + takeaway + footer + pager */
    ".ec-points{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 8px;margin-top:8px}",
    ".ec-point{display:flex;align-items:flex-start;gap:6px;border:1px solid #e7ebf1;border-radius:6px;background:#fff;padding:4px 6px;min-width:0}",
    ".ec-point svg{width:12px;height:12px;flex:none;margin-top:1px;color:var(--ec-main)}",
    ".ec-point b{display:block;font:800 9px/1.25 var(--font-sans,system-ui);color:#273244}",
    ".ec-point span{display:block;font:500 8.5px/1.35 var(--font-sans,system-ui);color:#556175;margin-top:1px}",
    ".ec-take{display:flex;align-items:flex-start;gap:7px;margin-top:8px;border:1px solid #fcd34d;border-left:4px solid #f59e0b;border-radius:8px;background:#fffbeb;padding:6px 9px}",
    ".ec-take>i{font:800 12px/1.2 var(--font-sans,system-ui);font-style:normal;color:#b45309}",
    ".ec-take>b{font:800 8px/1.4 var(--font-mono,monospace);text-transform:uppercase;letter-spacing:.06em;color:#b45309;white-space:nowrap}",
    ".ec-take>span{font:600 9px/1.4 var(--font-sans,system-ui);color:#4a3a1c}",
    ".ec-foot{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;border-top:3px solid var(--ec-main);padding:9px 22px 11px;background:var(--ec-main-s);font:700 7.5px/1.3 var(--font-mono,monospace);text-transform:uppercase;letter-spacing:.07em;color:var(--ec-main-d)}",
    ".ec-filter{display:flex;align-items:center;justify-content:space-between;gap:8px;border:1px solid var(--ec-line);border-radius:8px;background:#f8fafc;padding:6px 10px;margin:0 0 10px;font:700 9px/1.3 var(--font-sans,system-ui);color:#5d6879}",
    ".ec-filter button{border:0;background:none;color:var(--ec-main);font:800 9px/1.3 var(--font-sans,system-ui);cursor:pointer;text-decoration:underline}",
    ".ec-empty{max-width:1080px;margin:0 auto;border:2px dashed #cbd5e1;border-radius:14px;background:#fff;padding:30px 18px;text-align:center;color:#42506a;font:700 12px/1.5 var(--font-sans,system-ui)}",
    ".ec-empty button{display:block;margin:10px auto 0;border:1px solid var(--ec-main);background:var(--ec-main);color:#fff;border-radius:8px;padding:6px 12px;font:700 10px/1.2 var(--font-sans,system-ui);cursor:pointer}",
    ".ec-pager.sheet-chrome{max-width:1080px;margin:14px auto 0;border-top:1px solid #d9dfe9;padding-top:12px;display:flex;align-items:center;justify-content:space-between;gap:10px}",
    ".ec-pgbtn{display:flex;align-items:center;gap:8px;border:1px solid #d9dfe9;background:#fff;border-radius:9px;padding:7px 11px;cursor:pointer;text-align:left;color:#273244;font:700 10px/1.25 var(--font-sans,system-ui)}",
    ".ec-pgbtn:hover{border-color:var(--ec-main);color:var(--ec-main)}",
    ".ec-pgbtn small{display:block;font:700 7.5px/1.2 var(--font-mono,monospace);text-transform:uppercase;letter-spacing:.07em;color:#8a95a6}",
    ".ec-practise-btn{margin-left:auto;display:inline-flex;align-items:center;border:1px solid var(--ec-main);background:var(--ec-main);color:#fff;border-radius:8px;padding:7px 12px;cursor:pointer;white-space:nowrap;font:700 10px/1.2 var(--font-sans,system-ui)}",
    ".ec-practise-btn:hover{filter:brightness(.92)}",
    /* overlay chrome (plain light surface, no glass effects) */
    ".ec-overlay{position:fixed;inset:0;z-index:110;display:flex;justify-content:center;align-items:flex-start;overflow-y:auto;padding:10px;background:#e4e9f1}",
    ".ec-overlay-shell{position:relative;width:100%;max-width:1080px;margin:8px auto;background:#fffdfa;border:1px solid #d6dde8;border-radius:16px;box-shadow:0 18px 44px -16px rgba(31,41,55,.34);overflow:hidden}",
    ".ec-overlay-chrome{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:10px;background:#fff;border-bottom:1px solid var(--ec-line,#dde3ec);padding:9px 14px}",
    ".ec-overlay-chrome b{font:800 12px/1.2 var(--font-sans,system-ui);color:#273244}",
    ".ec-overlay-chrome span{font:600 9px/1.2 var(--font-mono,monospace);color:#7b8798}",
    ".ec-close{border:1px solid #d9dfe9;background:#f8fafc;border-radius:8px;width:28px;height:28px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#475569}",
    ".ec-close:hover{border-color:#e11d48;color:#e11d48}",
    ".ec-overlay-error{padding:24px;font:700 12px/1.5 var(--font-sans,system-ui);color:#be123c}",
    /* print: white page, full-colour panels preserved */
    "@media print{@page{size:A4 portrait;margin:8mm}html,body{background:#fff!important}.ec-toolbar.sheet-chrome,.ec-pager.sheet-chrome,.ec-filter{display:none!important}.one-page-sheet-root.ec-sheet-root{padding:0!important;max-width:none!important;min-height:0!important}.ec-poster,.ec-poster *{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}.ec-poster{max-width:none!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;width:100%!important}.ec-poster .ec-ribbon{padding:8px 12px}.ec-poster .ec-body{padding:2px 12px 8px}.ec-poster .ec-block,.ec-poster .ec-panel{break-inside:avoid;page-break-inside:avoid}.ec-poster h1,.ec-poster .ec-block-title{break-after:avoid}.ec-poster .ec-grid{gap:5px}}",
    "@media(max-width:640px){.ec-grid,.ec-points{grid-template-columns:minmax(0,1fr)}.ec-ribbon{padding:12px 14px}.ec-strap,.ec-stats{padding-left:14px;padding-right:14px}.ec-body{padding-left:14px;padding-right:14px}.ec-foot{padding-left:14px;padding-right:14px}.ec-ext{grid-template-columns:1fr}.ec-ext-mid{order:-1}}",
    /* native-only: the enlarged chart shown by the Diagram button */
    ".ec-diagram-large{padding:14px 16px;background:#fffdfa;color:var(--ec-ink,#202634)}",
    ".ec-diagram-large .ec-stages{gap:8px}",
    ".ec-diagram-large .ec-stage{padding:10px 12px}",
    ".ec-diagram-large .ec-stagebtn{font-size:12px}",
    ".ec-diagram-large .ec-stagebody{font-size:11px}",
    ".ec-diagram-large .ec-be{height:260px}",
    ".ec-diagram-large .ec-org-node{font-size:12px;padding:7px 12px}"
  ].join('\n');

  function ensurePosterTheme() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.type = 'text/css';
    style.appendChild(document.createTextNode(POSTER_CSS));
    (document.head || document.documentElement).appendChild(style);
  }

  /* Per-section dominant colour families; the white paper base never changes. */
  var POSTER_THEMES = {
    '1': { main: '#6d28d9', dark: '#4c1d95', soft: '#f3e8ff', alt: '#0d9488', altSoft: '#ccfbf1' },
    '2': { main: '#e75243', dark: '#a62a34', soft: '#fff0ed', alt: '#7c3aed', altSoft: '#ede9fe' },
    '3': { main: '#db2777', dark: '#9d174d', soft: '#fdf2f8', alt: '#0d9488', altSoft: '#ccfbf1' },
    '4': { main: '#d97706', dark: '#92400e', soft: '#fffbeb', alt: '#2563eb', altSoft: '#dbeafe' },
    '5': { main: '#059669', dark: '#065f46', soft: '#ecfdf5', alt: '#2563eb', altSoft: '#dbeafe' },
    '6': { main: '#c026d3', dark: '#86198f', soft: '#fdf4ff', alt: '#ea580c', altSoft: '#ffedd5' }
  };
  function themeStyle(code) {
    var t = POSTER_THEMES[String(code)] || POSTER_THEMES['1'];
    return '--ec-main:' + t.main + ';--ec-main-d:' + t.dark + ';--ec-main-s:' + t.soft +
      ';--ec-alt:' + t.alt + ';--ec-alt-s:' + t.altSoft + ';';
  }

  /* Small monochrome line icons drawn as inline SVG (no image requests). */
  var POSTER_ICON_SHAPES = {
    mountain: '<path d="m2 19 6-10 4 6 2-3 8 7z"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 6a3 3 0 0 1 0 6"/>',
    factory: '<path d="M3 20V9l6 4V9l6 4V4h6v16z"/>',
    spark: '<path d="m12 2 2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
    alert: '<path d="M12 3 2 20h20z"/><path d="M12 9v5"/><circle cx="12" cy="17" r=".8" fill="currentColor"/>',
    cycle: '<path d="M20 7a8 8 0 0 0-14-1L4 8"/><path d="M4 4v4h4"/><path d="M4 17a8 8 0 0 0 14 1l2-2"/><path d="M20 20v-4h-4"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>',
    arrow: '<path d="M3 12h17"/><path d="m14 6 6 6-6 6"/>',
    briefcase: '<rect x="2" y="7" width="20" height="13" rx="2"/><path d="M9 7V5h6v2"/>',
    landmark: '<path d="m2 10 10-6 10 6z"/><path d="M4 10v8M10 10v8M14 10v8M20 10v8"/><path d="M2 20h20"/>',
    scale: '<path d="M12 3v18M5 7h14M3 18h18"/><path d="m3 7 4 8H3zM21 7l-4 8h4z"/>',
    trending: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    zap: '<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
    lightbulb: '<path d="M9 18h6M10 21h4"/><path d="M12 2a6 6 0 0 0-4 10.5V15h8v-2.5A6 6 0 0 0 12 2z"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 10h6M9 14h6M9 18h4"/>',
    unlock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    shield: '<path d="M12 2 4 5v7c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V5z"/>',
    coins: '<circle cx="8" cy="8" r="5"/><path d="M16 10a5 5 0 1 1-6 8"/><path d="M7 6h2M8 6v4"/>',
    chart: '<path d="M3 3v18h18"/><path d="M6 16l4-5 3 3 5-7"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
    megaphone: '<path d="M3 10v4h4l9 5V5L7 10z"/><path d="M19 9a4 4 0 0 1 0 6"/>',
    message: '<path d="M3 5h18v11H8l-5 4z"/>',
    package: '<path d="m12 2 9 5v10l-9 5-9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/>',
    book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4z"/><path d="M20 4h-3a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h3z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    recycle: '<path d="m7 8 3-5 3 5"/><path d="m4 14 3 5 3-5"/><path d="m14 16 3 3 3-5"/><path d="M10 3H8a3 3 0 0 0-3 3v1M7 19H6a3 3 0 0 1-3-3v-2M20 14v2a3 3 0 0 1-3 3h-1"/>',
    tag: '<path d="M3 12V3h9l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
    truck: '<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    handshake: '<path d="m2 12 5-5 3 2 4-2 5 5-5 5-4-3-3 3z"/>',
    leaf: '<path d="M20 4C10 4 4 8 4 15a5 5 0 0 0 5 5c7 0 11-6 11-16z"/><path d="M4 20c3-5 7-8 12-10"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M8 6h2M14 6h2M8 10h2M14 10h2M8 14h2M14 14h2M10 22v-4h4v4"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
  };
  var POSTER_ICON_ALIAS = {
    userCheck: 'check', banknote: 'cash', briefcase: 'briefcase', mountain: 'mountain',
    sparkles: 'spark', recycle: 'recycle', truck: 'truck', handhsake: 'handshake'
  };
  function posterIcon(name, size) {
    var key = POSTER_ICON_ALIAS[name] || name;
    var body = POSTER_ICON_SHAPES[key] || POSTER_ICON_SHAPES.spark;
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + (size || 12) + '" height="' + (size || 12) +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><title>' + esc(name || 'icon') +
      '</title>' + body + '</svg>';
  }
  var POSTER_KIND_ICON = {
    formula: 'target', flow: 'arrow', quad: 'layers', pills: 'spark', contrast: 'scale',
    table: 'clipboard', metrics: 'chart', channels: 'cycle', waterfall: 'trending',
    externality: 'globe', chart: 'chart'
  };

  /* ---------- small helpers (ES5, no framework, no eval) ---------- */
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function mdBold(text) { return esc(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }
  function isArray(v) { return Object.prototype.toString.call(v) === '[object Array]'; }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function actionNode(root, event) {
    var node = event.target;
    while (node && node !== root && node.getAttribute) {
      if (node.getAttribute('data-act')) return node;
      node = node.parentNode;
    }
    return null;
  }
  function refreshLD() { if (!LD || typeof LD.load !== 'function') LD = window.LearnData || LD; return LD; }
  function storeGet(key, d) { try { return LD && LD.store ? LD.store.get(key, d) : d; } catch (e) { return d; } }
  function storeSet(key, v) { try { if (LD && LD.store) LD.store.set(key, v); } catch (e) { } }
  function rawGet(key, d) { try { return LD && LD.raw ? LD.raw.get(key, d) : d; } catch (e) { return d; } }
  function rawSet(key, v) { try { if (LD && LD.raw) LD.raw.set(key, v); } catch (e) { } }
  function param(params, key) {
    if (!params) return '';
    if (typeof params.get === 'function') { try { return params.get(key) || ''; } catch (e) { } }
    if (typeof params === 'string') {
      var parts = String(params).replace(/^#/, '').split(/[?&]/), i;
      for (i = 0; i < parts.length; i++) {
        var kv = parts[i], at = kv.indexOf('=');
        if (at > 0 && decodeURIComponent(kv.slice(0, at)) === key) {
          try { return decodeURIComponent(kv.slice(at + 1)); } catch (e) { return ''; }
        }
      }
      return '';
    }
    if (typeof params === 'object') return params[key] == null ? '' : String(params[key]);
    return '';
  }
  function hashSection() {
    var parts = String(location.hash || '').replace(/^#/, '').split(/[?&]/), i, at, k, v;
    for (i = 0; i < parts.length; i++) {
      at = parts[i].indexOf('=');
      if (at < 0) continue;
      try { k = decodeURIComponent(parts[i].slice(0, at)); v = decodeURIComponent(parts[i].slice(at + 1)); } catch (e) { continue; }
      if (k === 'section') return v;
    }
    return '';
  }
  function writeHashSection(code) {
    var parts = String(location.hash || '').replace(/^#/, '').split(/[?&]/), keep = [], i, k;
    for (i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      k = parts[i].split('=')[0];
      try { k = decodeURIComponent(k); } catch (e) { }
      if (k === 'section') continue;
      keep.push(parts[i]);
    }
    if (!keep.length) keep.push('tool/open=chapter-sheets');
    var hash = '#' + keep.join('&') + '&section=' + encodeURIComponent(code);
    if (location.hash === hash) return;
    try {
      if (window.history && window.history.replaceState) window.history.replaceState(null, '', hash);
      else location.hash = hash;
    } catch (e) { try { location.hash = hash; } catch (e2) { } }
  }
  /* Same hash-first practice navigation the checklist uses, so Practise this topic
     opens Paper 1 cases for this section in the study site. */
  function practiseTopic(code) {
    storeSet('chapterSheet', code);
    try {
      var p = rawGet('biz.pr', {}) || {};
      p.unit = String(code);
      p.q = '';
      rawSet('biz.pr', p);
      storeSet('chapter-sheets-nav', { source: 'chapter-sheets', section: String(code) });
    } catch (e) { }
    location.hash = '#practice';
  }

  /* ---------- in-place overlay plumbing (sheet + diagram) ---------- */
  var activeOverlay = null, scrollLocks = 0, diagramState = null;
  function lockScroll() {
    if (scrollLocks++ > 0) return;
    try { document.body.style.overflow = 'hidden'; } catch (e) { }
  }
  function unlockScroll() {
    scrollLocks = Math.max(0, scrollLocks - 1);
    if (scrollLocks) return;
    try { document.body.style.overflow = ''; } catch (e) { }
  }
  function closeOverlay() {
    if (!activeOverlay) return;
    var o = activeOverlay;
    activeOverlay = null;
    if (o.cleanup) { try { o.cleanup(); } catch (e) { } }
    if (o.node && o.node.parentNode) o.node.parentNode.removeChild(o.node);
    diagramState = null;
    unlockScroll();
  }
  function makeOverlay(title, sub, label) {
    closeOverlay();
    ensurePosterTheme();
    var host = document.body;
    var node = document.createElement('div');
    node.className = 'ec-overlay';
    node.setAttribute('role', 'dialog');
    node.setAttribute('aria-modal', 'true');
    if (label) node.setAttribute('aria-label', label);
    var shell = document.createElement('div');
    shell.className = 'ec-overlay-shell';
    var chrome = document.createElement('div');
    chrome.className = 'ec-overlay-chrome';
    chrome.innerHTML = '<div class="min-w-0"><b>' + esc(title) + '</b><span>' + esc(sub) + '</span></div>' +
      '<button type="button" class="ec-close" data-act="close-overlay" title="Close" aria-label="Close">' +
      posterIcon('x', 18) + '</button>';
    var body = document.createElement('div');
    shell.appendChild(chrome);
    shell.appendChild(body);
    node.appendChild(shell);
    host.appendChild(node);
    function onKey(e) {
      if ((e.key === 'Escape' || e.keyCode === 27) && activeOverlay && activeOverlay.node === node) closeOverlay();
    }
    document.addEventListener('keydown', onKey);
    activeOverlay = { node: node, body: body, cleanup: function () { document.removeEventListener('keydown', onKey); } };
    chrome.querySelector('[data-act="close-overlay"]').addEventListener('click', closeOverlay);
    node.addEventListener('click', function (e) { if (e.target === node) closeOverlay(); });
    lockScroll();
    return body;
  }

  /* ---------- diagram rendering helpers (shared by the poster and its overlay) ---------- */
  var POSTER_TONES = { green: 1, sage: 1, rose: 1, sand: 1, violet: 1, blue: 1, pink: 1 };
  function toneClass(tone, fallback) {
    return 'ec-t-' + (POSTER_TONES[tone] ? tone : (fallback || 'violet'));
  }
  function stageBlocks(stages, key, label, st) {
    if (!isArray(stages) || !stages.length) return '';
    var sel = num(st.stageSel[key]);
    if (sel >= stages.length) sel = 0;
    var out = label ? '<span class="ec-chart-chip">' + h(label) + '</span>' : '';
    out += '<div class="ec-stages">';
    for (var i = 0; i < stages.length; i++) {
      var s = stages[i] || {}, on = i === sel;
      var width = Math.max(28, 100 - i * 11);
      out += '<div class="ec-stage ' + toneClass(s.tone, 'sage') + (on ? ' on' : '') + '">' +
        '<button type="button" class="ec-stagebtn" data-act="stage" data-viz="' + h(key) + '" data-stage="' + i +
          '" aria-pressed="' + (on ? 'true' : 'false') + '"><i>' + (i + 1) + '</i>' + h(s.title || '') +
          '<u>' + (on ? 'selected' : 'view') + '</u></button>' +
        '<span class="ec-stagebar" style="width:' + width + '%"></span>' +
        '<div class="ec-stagebody"><u class="ec-tonetag">' + h(s.tone || 'sage') + '</u>' +
          (s.text ? '<span>' + mdBold(s.text) + '</span>' : "") +
          (s.meta ? '<em>' + mdBold(s.meta) + '</em>' : "") + '</div></div>';
    }
    return out + '</div>';
  }
  function orgChartHtml() {
    return '<div class="ec-org ec-t-sage">' +
      '<div class="ec-org-node">Board of directors</div><div class="ec-org-line"></div>' +
      '<div class="ec-org-node">Managers — chain of command</div><div class="ec-org-line"></div>' +
      '<div class="ec-org-row"><div class="ec-org-node">Team A</div><div class="ec-org-node">Team B</div><div class="ec-org-node">Team C</div></div>' +
      '<div class="ec-footnote" style="margin-top:5px;width:100%">Hierarchy · chain of command · span of control. Tall structures have many levels and narrow spans; flat structures have few levels and wide spans. Delayering removes levels to widen spans and speed up communication.</div>' +
      '</div>';
  }
  function breakEvenHtml() {
    return '<svg class="ec-be" viewBox="0 0 250 88" preserveAspectRatio="none" role="img" aria-label="Break-even chart">' +
      '<path d="M18 78V8M18 78h222" stroke="#94a3b8" stroke-width="1.5" fill="none"/>' +
      '<path d="M18 66 240 20" stroke="#2563eb" stroke-width="2.5" fill="none"/>' +
      '<path d="M18 78 240 38" stroke="#e11d48" stroke-width="2.5" fill="none"/>' +
      '<circle cx="96" cy="56" r="3.5" fill="#d97706"/>' +
      '<text x="100" y="53" font-size="8" fill="#92400e">break-even</text>' +
      '<text x="198" y="16" font-size="7" fill="#1e40af">revenue</text>' +
      '<text x="198" y="43" font-size="7" fill="#9f1239">total cost</text>' +
      '<text x="4" y="12" font-size="7" fill="#64748b">£</text>' +
      '<text x="224" y="86" font-size="7" fill="#64748b">output</text></svg>' +
      '<div class="ec-footnote" style="margin-top:4px">Break-even = fixed costs ÷ contribution per unit. Contribution = price − variable cost. Margin of safety = current output − break-even output.</div>';
  }
  function h(v) { return esc(v); }

  /* ---------- the tool ---------- */
  function renderChapterSheets(host, params, opts) {
    if (!host) return;
    refreshLD();
    ensurePosterTheme();
    opts = opts || {};
    var inOverlay = !!opts.inOverlay;
    var initial = param(params, 'section') || hashSection() || storeGet('chapterSheet', '1') || '1';
    var root = document.createElement('div');
    root.className = 'one-page-sheet-root ec-sheet-root';
    host.innerHTML = '';
    host.appendChild(root);
    var st = { sheets: [], code: String(initial), query: '', stageSel: {} };
    root.innerHTML =
      '<div class="ec-toolbar sheet-chrome">' +
        '<div class="ec-tool-row">' +
          '<div class="ec-brand"><div><b>EcBiz</b> <span>· Chapter summary posters</span>' +
            '<em>Cambridge IGCSE™ Business 0264 · one-page visual revision</em></div></div>' +
          '<div class="ec-tools">' +
            '<a class="ec-btn" href="#business">← Sections</a>' +
            '<div class="ec-search">' + posterIcon('search', 13) +
              '<input type="text" class="ms-sheet-search" placeholder="Search this sheet..." aria-label="Search this summary sheet" />' +
            '</div>' +
            '<button type="button" class="ec-btn ec-btn-main" data-act="print" title="Print this chapter summary or save it as a PDF">🖨️ Print summary</button>' +
          '</div>' +
        '</div>' +
        '<div class="ec-nav">' +
          '<div class="ec-nav-head"><span>Six colour-coded chapter sheets</span>' +
            '<span class="ms-sheet-navcount"></span></div>' +
          '<div class="ms-sheet-tabs ec-tabs"></div>' +
        '</div>' +
      '</div><div class="ms-sheet-body"></div>';
    var search = root.querySelector('.ms-sheet-search');
    var tabs = root.querySelector('.ms-sheet-tabs');
    var body = root.querySelector('.ms-sheet-body');
    var navCount = root.querySelector('.ms-sheet-navcount');

    function activeSheet() {
      for (var i = 0; i < st.sheets.length; i++) if (st.sheets[i].code === st.code) return st.sheets[i];
      return st.sheets[0];
    }
    function visualHtml(v, key) {
      key = key || (v && v.title) || 'visual';
      var kind = v.kind || '', out = '', i, j, t;
      var defaults = {
        formula: 'violet', flow: 'sage', quad: 'main', pills: 'sage', contrast: 'blue',
        table: 'blue', metrics: 'sand', channels: 'sage', waterfall: 'violet',
        externality: 'main', chart: 'main'
      };
      var tone = toneClass(v.tone, defaults[kind] || 'main');
      function wrap(bodyHtml) {
        return '<figure class="ec-panel ' + tone + (v.wide ? ' wide' : '') + '">' +
          '<div class="ec-panel-head">' + posterIcon(POSTER_KIND_ICON[kind] || 'spark', 12) +
            '<figcaption class="ec-panel-title">' + h(v.title || 'Visual') + '</figcaption>' +
            '<span class="ec-kind">' + h(kind || 'note') + '</span>' +
            ((kind === 'chart' || kind === 'chart-interactive')
              ? '<button type="button" data-act="diagram" data-viz="' + h(key) + '" class="ec-diagram">Diagram ↗</button>' : "") +
          '</div><div class="ec-panel-body">' +
            (v.chart ? '<span class="ec-chart-chip">' + h(v.chart) + '</span>' : "") +
            ((kind === 'pills' || kind === 'quad') && v.columns
              ? '<span class="ec-chart-chip">' + h(String(v.columns)) + ' across</span>' : "") +
            bodyHtml + '</div>' +
          (v.note ? '<div class="ec-note">' + mdBold(v.note) + '</div>' : '') +
        '</figure>';
      }
      if (kind === 'formula' && isArray(v.tokens)) {
        var groups = [], pending = null;
        for (i = 0; i < v.tokens.length; i++) {
          t = v.tokens[i];
          if (t.kind === 'operator') pending = t;
          else { groups.push({ op: pending, token: t }); pending = null; }
        }
        if (pending) groups.push({ op: pending, token: null });
        out = '<div class="ec-formula">';
        for (i = 0; i < groups.length; i++) {
          var g = groups[i];
          if (g.op) out += '<span class="ec-opwrap"><span class="ec-op">' + h(g.op.value) + '</span>' +
            '<u>' + h(g.op.kind || "") + '</u></span>';
          if (g.token) {
            var result = g.token.kind === 'result';
            out += '<div class="ec-token ' + (result ? 'result' : '') + '" data-token-kind="' + h(g.token.kind || '') + '">' +
              '<u>' + h(g.token.kind || '') + '</u><b>' + h(g.token.label || '') + '</b>' +
              (g.token.text ? '<span>' + h(g.token.text) + '</span>' : "") + '</div>';
          }
        }
        out += '</div>';
      } else if (kind === 'flow' && isArray(v.steps)) {
        out = '<div class="ec-flow">';
        for (i = 0; i < v.steps.length; i++) {
          t = v.steps[i];
          var stepTone = t.tone || (i % 2 ? 'sand' : 'sage');
          out += '<div class="ec-step ' + toneClass(stepTone, 'sage') + '"><i>' + (i + 1) + '</i>' +
            '<u class="ec-tonetag">' + h(stepTone) + '</u>' +
            (t.icon ? posterIcon(t.icon, 11) : "") +
            '<b>' + h(t.title || t.label || "") + '</b>' +
            (t.text ? '<span>' + mdBold(t.text) + '</span>' : "") + '</div>';
          if (i < v.steps.length - 1) out += '<span class="ec-arrow">→</span>';
        }
        out += '</div>';
      } else if ((kind === 'quad' || kind === 'pills') && isArray(v.items)) {
        var cardTones = ['sand', 'green', 'rose', 'sage'];
        var cols = num(v.columns) || (kind === 'quad' ? 2 : 3);
        out = '<div class="ec-cards" style="grid-template-columns:repeat(' + Math.max(1, Math.min(4, cols)) + ',minmax(0,1fr))">';
        for (i = 0; i < v.items.length; i++) {
          t = v.items[i];
          var cardTone = t.tone || cardTones[i % 4];
          out += '<div class="ec-card ' + toneClass(cardTone, 'sand') + '">' +
            '<u class="ec-tonetag">' + h(cardTone) + '</u>' +
            '<b>' + (t.icon ? posterIcon(t.icon, 11) : "") + h(t.title || t.label || "") + '</b>' +
            (t.meta ? '<span class="ec-meta">' + h(t.meta) + '</span>' : "") +
            (t.text ? '<p>' + mdBold(t.text) + '</p>' : "") +
            (t.formula ? '<p>' + h(t.formula) + '</p>' : "") +
            (t.note ? '<p>' + h(t.note) + '</p>' : "") + '</div>';
        }
        out += '</div>';
      } else if (kind === 'contrast' && isArray(v.columns)) {
        out = '<div class="ec-cols">';
        for (i = 0; i < v.columns.length; i++) {
          t = v.columns[i];
          var colTone = t.tone || 'green';
          out += '<div class="ec-col ' + toneClass(colTone, 'green') + '">' +
            '<div class="ec-col-head">' + (t.icon ? posterIcon(t.icon, 11) : "") + h(t.title || "") +
              '<u>' + h(colTone) + '</u></div>' +
            (t.subtitle ? '<div class="ec-col-sub">' + h(t.subtitle) + '</div>' : "");
          var items = isArray(t.items) ? t.items : [];
          if (items.length) {
            out += '<ul class="ec-list">';
            for (j = 0; j < items.length; j++) out += '<li>' + mdBold(String(items[j])) + '</li>';
            out += '</ul>';
          }
          if (t.footer) out += '<div class="ec-footnote">' + mdBold(t.footer) + '</div>';
          out += '</div>';
        }
        out += '</div>';
      } else if (kind === 'table' && isArray(v.rows)) {
        out = '<table class="ec-table"><thead><tr>';
        var heads = isArray(v.headers) ? v.headers : [];
        for (i = 0; i < heads.length; i++) out += '<th>' + h(heads[i]) + '</th>';
        out += '</tr></thead><tbody>';
        for (i = 0; i < v.rows.length; i++) {
          if (!isArray(v.rows[i])) continue;
          out += '<tr>';
          for (j = 0; j < v.rows[i].length; j++) out += '<td>' + mdBold(String(v.rows[i][j])) + '</td>';
          out += '</tr>';
        }
        out += '</tbody></table>';
      } else if (kind === 'metrics' && isArray(v.items)) {
        out = '<div class="ec-metrics">';
        for (i = 0; i < v.items.length; i++) {
          t = v.items[i];
          out += '<div class="ec-metric"><b>' + h(t.label || '') + '</b>' +
            (t.formula ? '<span class="ec-formula-box">' + h(t.formula) + '</span>' : "") +
            (t.note ? '<em>' + h(t.note) + '</em>' : "") + '</div>';
        }
        out += '</div>';
      } else if (kind === 'channels' && isArray(v.channels)) {
        for (i = 0; i < v.channels.length; i++) {
          t = v.channels[i];
          out += '<div class="ec-channel"><b>' + h(t.label || '') + '</b>';
          var steps = isArray(t.steps) ? t.steps : [];
          for (j = 0; j < steps.length; j++) {
            out += '<span class="ec-pillstep">' + h(String(steps[j])) + '</span>';
            if (j < steps.length - 1) out += '<span class="ec-arrow">→</span>';
          }
          out += '</div>';
        }
      } else if (kind === 'waterfall' && isArray(v.steps)) {
        for (i = 0; i < v.steps.length; i++) {
          t = v.steps[i];
          var waterTone = t.tone || 'sage';
          out += '<div class="ec-waterrow ' + toneClass(waterTone, 'sage') + '">' +
            '<span>' + (t.icon ? posterIcon(t.icon, 10) : "") + h(t.label || '') + '</span>' +
            '<div class="ec-waterbar"><u class="ec-tonetag">' + h(waterTone) + '</u>' +
              mdBold(t.formula || t.text || "") + '</div></div>';
        }
      } else if (kind === 'externality') {
        var costs = isArray(v.costs) ? v.costs : [], benefits = isArray(v.benefits) ? v.benefits : [];
        out = '<div class="ec-ext">' +
          '<div class="ec-card ec-t-rose"><b>⚠ External costs</b><p>' +
            costs.map(function (c) { return '<span class="ec-pillstep">' + h(c) + '</span>'; }).join(' ') + '</p></div>' +
          '<div class="ec-ext-mid">Business activity<br/>effects on outsiders</div>' +
          '<div class="ec-card ec-t-green"><b>✦ External benefits</b><p>' +
            benefits.map(function (b) { return '<span class="ec-pillstep">' + h(b) + '</span>'; }).join(' ') + '</p></div>' +
        '</div>';
      } else if (kind === 'chart') {
        var stages = isArray(v.stages) ? v.stages : [];
        if (stages.length) {
          out = stageBlocks(stages, key, v.chart || 'Stage', st);
        } else if (v.chart === 'orgChart') {
          out = orgChartHtml();
        } else if (v.chart === 'breakEven') {
          out = breakEvenHtml();
        } else {
          out = '<div class="ec-card ec-t-main"><b>' + h(v.title || 'Interactive chart') + '</b></div>';
        }
      } else {
        /* Fallback: preserve every field as compact text for any new kind. */
        var bits = [];
        function push(label, text) {
          if (!text && text !== 0) return;
          bits.push('<li>' + (label ? '<strong>' + mdBold(label) + ':</strong> ' : '') + mdBold(text) + '</li>');
        }
        if (isArray(v.tokens)) v.tokens.forEach(function (x) { push(x.label || x.value, x.text || x.value); });
        if (isArray(v.items)) v.items.forEach(function (x) { push(x.title || x.label, (x.text || x.formula || "") + (x.meta ? " — " + x.meta : "")); });
        if (isArray(v.steps)) v.steps.forEach(function (x) { push(x.title || x.label, x.text || x.formula || ""); });
        if (isArray(v.columns)) v.columns.forEach(function (x) { push(x.title, isArray(x.items) ? x.items.join(' · ') : ""); });
        if (isArray(v.rows)) v.rows.forEach(function (row) { if (isArray(row)) push(row[0], row.slice(1).join(' · ')); });
        if (v.note) push('Note', v.note);
        out = bits.length ? '<ul class="ec-fallback">' + bits.join('') + '</ul>' : "";
      }
      return wrap(out);
    }
    function blockHtml(block) {
      var points = isArray(block.points) ? block.points : [];
      var visuals = isArray(block.visuals) ? block.visuals : [];
      var list = points.map(function (p) {
        return '<div class="ec-point">' + posterIcon(p.icon || 'check', 12) +
          '<div><b>' + h(p.title || '') + '</b>' +
          (p.text ? '<span>' + mdBold(p.text) + '</span>' : '') + '</div></div>';
      }).join("");
      return '<section class="ec-block">' +
        '<div class="ec-block-head">' +
          '<span class="ec-secnum">' + h(block.code || '') + '</span>' +
          '<h2 class="ec-block-title">' + h(block.title || '') + '</h2>' +
          (block.eyebrow ? '<span class="ec-eyebrow">' + h(block.eyebrow) + '</span>' : '') +
          '<span class="ec-count">' + visuals.length + ' panels · ' + points.length + ' key ideas</span>' +
        '</div>' +
        '<div class="ec-grid' + (visuals.length === 1 ? ' single' : '') + '">' +
          visuals.map(function (v, i) { return visualHtml(v, (block.code || st.code) + '-' + i); }).join("") +
        '</div>' +
        (list ? '<div class="ec-points">' + list + '</div>' : '') +
        (block.takeaway ? '<div class="ec-take"><i>★</i><b>Exam takeaway</b>' +
          '<span>' + mdBold(block.takeaway) + '</span></div>' : '') +
      '</section>';
    }
    function draw() {
      if (!st.sheets.length) return;
      var sheet = activeSheet(), q = st.query.replace(/^\s+|\s+$/g, "").toLowerCase();
      var blocks = isArray(sheet.blocks) ? sheet.blocks : [];
      var visualCount = 0, i;
      for (i = 0; i < blocks.length; i++) visualCount += (isArray(blocks[i].visuals) ? blocks[i].visuals.length : 0);
      if (navCount) navCount.textContent = blocks.length + ' sub-topics · ' + visualCount + ' panels';
      root.setAttribute('style', themeStyle(sheet.code));
      tabs.innerHTML = st.sheets.map(function (s) {
        var on = s.code === st.code;
        var n = isArray(s.blocks) ? s.blocks.length : 0;
        return '<button type="button" aria-pressed="' + (on ? "true" : "false") + '" class="ec-tab"' +
          ' data-act="select" data-code="' + h(s.code) + '"><small>Section ' + h(s.code) + '</small>' +
          '<b>' + h(s.title) + '</b><i>' + n + '</i></button>';
      }).join("");
      var filtered = blocks.filter(function (b) {
        if (!q) return true;
        return h(JSON.stringify(b)).toLowerCase().replace(/\*\*/g, "").indexOf(q) >= 0;
      });
      var idx = st.sheets.indexOf(sheet);
      var prev = idx > 0 ? st.sheets[idx - 1] : null;
      var next = idx < st.sheets.length - 1 ? st.sheets[idx + 1] : null;
      if (!filtered.length) {
        body.innerHTML = '<div class="ec-empty">' +
          '<p>No sub-topics matched “' + h(st.query) + '”.</p>' +
          '<button type="button" data-act="clear-search">Clear search filter</button></div>';
        return;
      }
      function stat(value, label) {
        return '<div class="ec-stat"><b>' + value + '</b><span>' + h(label) + '</span></div>';
      }
      body.innerHTML = '<article class="ec-poster chapter-summary-page" style="' + themeStyle(sheet.code) + '">' +
        '<header class="ec-poster-head">' +
          '<div class="ec-ribbon">' +
            '<div class="ec-chip"><small>Chapter</small>' + pad2(num(sheet.code)) + '</div>' +
            '<div class="ec-head"><div class="ec-kicker">Cambridge IGCSE™ Business 0264 · visual revision sheet</div>' +
              '<h1>' + h(sheet.title) + '</h1></div>' +
          '</div>' +
          '<button type="button" class="ec-practise-btn" data-act="practice-topic">Practise this topic</button>' +
          '<div class="ec-strap">' + h(sheet.strap) + '</div>' +
          '<div class="ec-stats">' +
            stat(pad2(num(sheet.code)) + '<small>/06</small>', 'Section') +
            stat(String(visualCount), 'Colour panels') +
            stat(String(blocks.length), 'Topics') +
          '</div>' +
        '</header>' +
        '<div class="ec-body">' +
          '<div class="ec-legend">' +
            '<span><i style="background:#d97706"></i>Concept</span>' +
            '<span><i style="background:#e11d48"></i>Risk / cost</span>' +
            '<span><i style="background:#059669"></i>Advantage</span>' +
            '<span><i style="background:#7c3aed"></i>Formula</span>' +
            '<span><i style="background:#0d9488"></i>Process</span>' +
            '<span class="ec-legend-end">Full chapter coverage · exam-ready</span>' +
          '</div>' +
          (q ? '<div class="ec-filter"><span>' + filtered.length + ' of ' + blocks.length +
            ' sub-topics match “' + h(st.query) + '”</span>' +
            '<button type="button" data-act="clear-search">Clear filter</button></div>' : '') +
          filtered.map(blockHtml).join("") +
        '</div>' +
        '<div class="ec-foot"><span>EcBiz · Section ' + h(sheet.code) +
          ' Chapter Summary · Cambridge IGCSE™ Business 0264</span><span>Study &amp; revise · 0264</span></div>' +
      '</article>' +
      '<div class="ec-pager sheet-chrome">' +
        (prev ? '<button type="button" class="ec-pgbtn" data-act="select" data-code="' + h(prev.code) + '">← <span>' +
          '<small>Previous</small>Section ' + h(prev.code) + ': ' + h(prev.title) + '</span></button>' : '<div></div>') +
        (next ? '<button type="button" class="ec-pgbtn" data-act="select" data-code="' + h(next.code) + '"><span>' +
          '<small>Next</small>Section ' + h(next.code) + ': ' + h(next.title) + '</span> →</button>' : '<div></div>') +
      '</div>';
      if (diagramState && activeOverlay && !inOverlay) refreshDiagram();
    }
    function select(code) {
      st.code = String(code); st.query = ""; search.value = "";
      storeSet('chapterSheet', st.code);
      if (!inOverlay) writeHashSection(st.code);
      draw();
    }
    function findVisual(key) {
      var sheet = activeSheet(), blocks = isArray(sheet.blocks) ? sheet.blocks : [], i, j;
      for (i = 0; i < blocks.length; i++) {
        var visuals = isArray(blocks[i].visuals) ? blocks[i].visuals : [];
        for (j = 0; j < visuals.length; j++) {
          if ((blocks[i].code || st.code) + '-' + j === key) return { v: visuals[j], key: key, sheet: sheet };
        }
      }
      return null;
    }
    function diagramHtml(found) {
      var v = found.v, kind = v.kind || '';
      var inner = '';
      if (isArray(v.stages) && v.stages.length) {
        inner = stageBlocks(v.stages, found.key, v.chart || v.title || 'Stage', st);
      } else if (v.chart === 'orgChart') {
        inner = orgChartHtml();
      } else if (v.chart === 'breakEven') {
        inner = breakEvenHtml();
      } else {
        inner = '<figure class="ec-panel ec-t-main"><div class="ec-panel-head">' +
          posterIcon(POSTER_KIND_ICON[kind] || 'spark', 12) +
          '<figcaption class="ec-panel-title">' + h(v.title || 'Visual') + '</figcaption>' +
          '<span class="ec-kind">' + h(kind || 'chart') + '</span></div>' +
          '<div class="ec-panel-body">' + h(v.note || sheetStrap(found.sheet)) + '</div></figure>';
      }
      return '<div class="ec-diagram-large ec-t-main" style="' + themeStyle(found.sheet.code) + '">' +
        '<h2 style="margin:0 0 10px;font:800 16px/1.2 var(--font-serif,Georgia,serif);color:#273244">' +
          h(v.title || 'Diagram') + '</h2>' + inner +
        (v.note ? '<div class="ec-note">' + mdBold(v.note) + '</div>' : '') + '</div>';
    }
    function sheetStrap(sheet) { return sheet && sheet.strap ? String(sheet.strap) : 'Chapter summary chart'; }
    function refreshDiagram() {
      if (!diagramState || !activeOverlay || activeOverlay.body !== diagramState.body) return;
      diagramState.body.innerHTML = diagramHtml(diagramState.found);
    }
    function openDiagram(key) {
      var found = findVisual(key);
      if (!found) return;
      var sheet = found.sheet;
      var bodyEl = makeOverlay('Diagram · Section ' + sheet.code, h(sheet.title || ''), 'Interactive diagram');
      diagramState = { st: st, found: found, body: bodyEl };
      refreshDiagram();
      bodyEl.addEventListener('click', function (event) {
        var btn = actionNode(bodyEl, event);
        if (!btn) return;
        var act = btn.getAttribute('data-act');
        if (act === 'stage') {
          st.stageSel[btn.getAttribute('data-viz')] = parseInt(btn.getAttribute('data-stage'), 10) || 0;
          refreshDiagram();
          draw();
        }
      });
    }
    search.addEventListener('input', function () { st.query = search.value; draw(); });
    root.addEventListener('click', function (event) {
      var btn = actionNode(root, event);
      if (!btn) return;
      var act = btn.getAttribute('data-act');
      if (act === 'select') select(btn.getAttribute('data-code'));
      else if (act === 'clear-search') { st.query = ""; search.value = ""; draw(); }
      else if (act === 'print') window.print();
      else if (act === 'stage') {
        st.stageSel[btn.getAttribute('data-viz')] = parseInt(btn.getAttribute('data-stage'), 10) || 0;
        draw();
      }
      else if (act === 'diagram') openDiagram(btn.getAttribute('data-viz'));
      else if (act === 'practice-topic') practiseTopic(st.code);
    });
    if (!LD || typeof LD.load !== 'function') {
      body.innerHTML = '<div class="ec-empty">Sheet data is not available in this site.</div>';
      return Promise.resolve();
    }
    /* LearnData.load downloads data/gz/one-page-sheets.json.gz first and falls back
       to the plain JSON — the result is cached for every later open. */
    return LD.load('one-page-sheets').then(function (sheets) {
      if (host.firstChild !== root) return;
      st.sheets = isArray(sheets) ? sheets : [];
      if (!st.sheets.length) { body.innerHTML = '<div class="ec-empty">No chapter sheets available.</div>'; return; }
      var ok = false;
      for (var i = 0; i < st.sheets.length; i++) if (st.sheets[i].code === st.code) ok = true;
      if (!ok) st.code = st.sheets[0].code;
      draw();
      if (!inOverlay) writeHashSection(st.code);
    }, function () {
      if (host.firstChild === root) body.innerHTML = '<div class="ec-empty">The chapter sheets did not load. Check your connection and reload.</div>';
    });
  }
  /* ---------- public module ---------- */
  window.LearnTools['chapter-sheets'] = {
    title: 'Chapter sheets',
    render: function (host, params) { return renderChapterSheets(host, params); },
    /* In-place chapter-summary dialog, equivalent to the old open/close API. */
    open: function (code) {
      refreshLD();
      var inner = makeOverlay('Chapter Summary',
        'One-page visual revision sheet · Section ' + (code || storeGet('chapterSheet', '1') || '1') +
        ' · Cambridge IGCSE Business 0264', 'Chapter summary');
      var chosen = String(code || storeGet('chapterSheet', '1') || '1');
      var result = renderChapterSheets(inner, { section: chosen }, { inOverlay: true });
      if (result && typeof result.catch === 'function') {
        result.catch(function () {
          if (activeOverlay && activeOverlay.body === inner) {
            inner.innerHTML = '<p class="ec-overlay-error">Could not load this chapter summary.</p>';
          }
        });
      }
      var closeBtn = inner.parentNode.querySelector('[data-act="close-overlay"]');
      if (closeBtn) closeBtn.focus();
    },
    close: closeOverlay,
    /* Warm the gzip-backed data cache without rendering. */
    prefetch: function () {
      refreshLD();
      if (!LD || typeof LD.load !== 'function') return Promise.resolve();
      return LD.load('one-page-sheets').catch(function () { });
    }
  };
})();

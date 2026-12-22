/* The drawings on the pages of Blueprint and Graphics.
   Every page heading, card and lesson tile has an empty <span class="art" data-art="key">; this file says which drawing goes
   where, draws it when it comes near the screen, and lays card grids out in full rows on every screen.
   The drawings themselves (art-kit.js and art.js) are fetched the first time one is needed.
   Nothing here changes an address, a question or anything saved. */
(function () {
  'use strict';
  var me = document.currentScript, base = me.src.replace(/dress\.js.*$/, ''), V = (/\?.*/.exec(me.src) || [''])[0];

  /* ---------- which drawing belongs to what ---------- */
  function map(s) { var o = {}; s.trim().split(/\s+/).forEach(function (x) { var p = x.split(':'); p[0].split(',').forEach(function (k) { o[k] = p[1]; }); }); return o; }
  // Blueprint's lesson sheets
  var LESSON = map('des-process-brief:brief des-research:research des-spec:spec des-anthro:figure des-aesthetics:radio des-safety-inclusive:ramp des-sustain:bins des-society:stall des-ideas:ideas des-develop:model des-planning:gantt des-evaluate:loadtest des-sketching:crate des-ortho:ortho des-exploded-cad:exploded des-project:folder ' +
    'sys-marking-out:rule sys-cutting-shaping:hacksaw sys-joining:boltplates sys-finishing:paint sys-classifying-materials:blocks sys-structures:truss sys-forces:beam sys-levers:lever sys-motion:cam sys-drives:gears sys-mechanism-calculations:pulley sys-friction:bearing sys-control-systems:chip sys-components:parts sys-circuits:breadboard ' +
    'mat-properties:anvil mat-testing:testrig mat-timber:log mat-hardwoods:hardwood mat-softwoods:softwood mat-boards:boards mat-ferrous:ferrous mat-nonferrous:nonferrous mat-heat:heat mat-thermo:bottles mat-thermoset:plug mat-composites:weave mat-smart:mug mat-forms:forms mat-sustain:sapling ' +
    'mak-marking:caliper mak-cutting:tenonsaw mak-shaping:plane mak-drill-turn:drill mak-forming:strip mak-moulding:injection mak-casting:casting mak-joints:dovetail mak-components:hinge mak-heat-joining:weld mak-adhesives:clamp mak-finish-wood:sanding mak-finish-metal:dipcoat mak-safety:ppe mak-industry:robot mak-production:line mak-analysis:drawers mak-technology:printer3d');
  // Blueprint's pages, and the pages the two sites share by name
  var PAGE = map('learn:shelf learn/p1:exploded learn/p3:mortise learn/proj:folder exams:paperexam practise:notebook practise/mcq:tick practise/mcq/daily:tick practise/mcq/mistakes:target practise/written:notebook practise/paper:folder practise/paper/1:crate practise/paper/3:dovetail practise/mock:paperexam practise/weak:target practise/challenge:medal practise/mcq/challenge:medal ' +
    'practise/mcq/design,revise/cards/design,learn/design,unit-design:markers practise/mcq/systems,revise/cards/systems,learn/systems,unit-systems:gears practise/mcq/materials,revise/cards/materials,learn/materials,unit-materials:forms practise/mcq/making,revise/cards/making,learn/making,unit-making:drill learn/project,unit-project:folder ' +
    'revise:cards revise/cards:cards revise/notes:book revise/glossary:shelf revise/hooks:string films:film lab:handtools me:medal search:compass ' +
    'lab/sketch:ideas lab/projection:ortho lab/design:brief lab/materials:blocks lab/heat:heat lab/tools:caliper lab/processes:lathe lab/joints:mortise lab/components:fasteners lab/finishes:paint lab/cadcam:cnc lab/safety:ppe lab/mechanisms:chain lab/structures:truss lab/electronics:breadboard lab/success:target lab/exam:paperexam lab/cheats:book lab/quiz:cards lab/written:notebook ' +
    'me/progress:barchart me/syllabus:tick me/challenge:medal me/leaderboard:histogram me/shop:stall me/profile:gridpaper me/admin:folder me/privacy:papers');
  // Graphics: groups of lectures, lectures and pages
  var GROUP = map('paper:papers polymers:pet foams:eps composites:canoe smart:glasses dtech:ortho dcomm:barchart dpres:markers mmeas:rule mcut:knife mjoin:gluebox mprint:offset mfin:foil msafe:ppe panal:magcarton pscale:line pqa:colourbars plife:bins pobs:phones tcomm:laptop tdes:cad tmake:laser hub:packnet paper1:model project:folder fusion:cad ' +
    'practise:tick revise:cards test:paperexam cards:cards glossary:shelf study:book progress:barchart sketch:gridpaper workshop:phonestand dt-graphics:book');
  var LECTURE = map('101:tissue 102:newsprint 103:copier 104:cartridge 105:glossy 106:cardstock 107:ribs 108:whiteboard 109:duplex 110:mount 111:foamboard 201:gears 202:squeezy 203:milk 204:pet 205:pipes 206:acrylicsign 207:pscup 208:ppbox 209:brick 210:spool 211:resin 212:plate 213:plug 214:saucepan 215:canoe 216:fork 217:peanuts 218:tape 219:biobottle 220:bottles ' +
    '301:eps 302:xps 303:foamboard 304:pufoam 305:sponge 306:peroll 307:eva 308:epp 309:melsponge 310:latex 401:canoe 402:bike 403:helmet 404:plywood 405:mdf 406:chipboard 407:hpl 408:acp 409:carton 410:wpc 501:mug 502:glasses 503:nitinol 504:piezo 505:elwire 506:qtc 507:graphene 508:aerogel 509:inkcircuit 510:mycelium 511:seaweed 512:stone ' +
    '601:dims 602:gridpaper 603:compass 604:ortho 605:section 610:crate 611:isocube 612:plan 613:persp1 614:persp2 615:exploded 621:assembly 622:net 623:packnet 631:barchart 632:histogram 633:pie 634:linegraph 635:flow 641:linetypes 642:sphere 643:markers ' +
    '701:caliper 702:rule 703:tolerance 704:cad 711:knife 712:guillotine 713:laser 714:score 715:sanding 716:vacform 721:boltplates 722:gluebox 723:tabs 724:fasteners 731:offset 732:screenprint 733:gravure 734:digital 735:colourbars 741:foil 742:laminate 743:drops 751:handtools 752:drill 753:ppe 801:magcarton 802:carton 803:blocks 811:oneoff 812:batch 813:line 814:scales 821:qcgauge 822:colourbars 823:sampling 831:sapling 832:bins 833:crate 841:phones 842:drawers 901:laptop 902:whiteboard 903:ui 911:cad 912:aichip 921:cnc 922:laser ' +
    '1011:stall 1012:figure 1013:radio 1014:ramp 1015:bins 1021:research 1022:spec 1023:ideas 1024:model 1025:gantt 1026:loadtest 1031:brief 1032:ortho 1033:exploded 1034:net 1035:cad 1036:model 1041:rule 1042:tenonsaw 1043:strip 1044:dovetail 1045:paint 1051:papers 1052:boards 1053:ferrous 1054:nonferrous 1055:bottles 1056:weave 1061:truss 1062:loadtest 1063:beam 1064:ribs 1071:lever 1072:linkage 1073:gears 1074:chain 1075:cam 1081:breadboard 1082:parts 1083:chip 1084:inkcircuit 1085:testrig ' +
    '2011:brief 2012:folder 2021:research 2022:target 2023:spec 2031:ideas 2032:model 2033:cad 2041:gantt 2042:dovetail 2043:ppe 2044:notebook 2051:loadtest 2052:tick 3011:cad 3012:ui 3021:gridpaper 3022:dims 3031:extrude 3032:fillet 3033:pattern 3034:jointarm 3035:params 3041:render 3042:assembly 3043:printer3d 3051:phonestand 3052:laptop');
  // Graphics' Paper 1 (q), project (r) and Fusion (f) groups
  function groupKey(s) { var m = /^([qrf])(\d)(\d)$/.exec(s); if (!m) return GROUP[s]; return QRF[s]; }
  var QRF = map('q11:figure q12:ramp q21:research q22:gantt q31:crate q32:model q41:tenonsaw q42:dovetail q51:boards q52:ferrous q53:weave q61:truss q62:beam q71:lever q72:gears q81:breadboard q82:chip ' +
    'r11:target r12:folder r21:research r22:spec r31:ideas r32:exploded r41:gantt r42:handtools r51:loadtest f11:cad f21:gridpaper f31:extrude f32:jointarm f41:render f42:printer3d f51:phonestand');

  // links out: past papers and videos
  var OUT = [[/watch\?v=/, 'film'], [/hardwoods/, 'hardwood'], [/tempering/, 'heat'], [/moulding/, 'injection'], [/joints/, 'mortise'], [/sketching/, 'crate'], [/paper-1/, 'radio'], [/paper-3/, 'drill'], [/cambridgeinternational/, 'paperexam'], [/papacambridge/, 'papers'], [/pastpapers/, 'folder']];
  function keyFor(href) {
    var h = String(href || ''), i = h.indexOf('#');
    if (/^https?:/.test(h) && i < 0) { for (var x = 0; x < OUT.length; x++) if (OUT[x][0].test(h)) return OUT[x][1]; return ''; }
    if (i < 0) return ''; h = h.slice(i + 1); try { h = decodeURIComponent(h); } catch (e) { }
    var g = /^y20\d\d(?:-(?:l(\d+)|([a-z0-9]+)))?/.exec(h);
    if (g) return g[1] ? LECTURE[g[1]] || 'papers' : g[2] ? groupKey(g[2]) || '' : 'packnet';
    if (/key-notes/.test(href)) return 'book';
    var p = h.replace(/^lesson\//, '').replace(/^exam$|^mocks?$/, 'exams').replace(/^practice/, 'practise').replace(/^workshop/, 'lab').split('/');
    if (LESSON[p[0]]) return LESSON[p[0]];
    if (p[0] === 'practise' && (p[1] === 'mcq' || p[1] === 'cards') && LESSON[p[2]]) return LESSON[p[2]];
    if (p[0] === 'practise' && /^mocks?$/.test(p[1] || '') && p[2]) return { a: 'crate', b: 'radio', c: 'figure', d: 'model' }[p[2].slice(-1)] && /^p1/.test(p[2]) ? { a: 'crate', b: 'radio', c: 'figure', d: 'model' }[p[2].slice(-1)] : { a: 'dovetail', b: 'drill', c: 'forms' }[p[2].slice(-1)] || 'paperexam';
    for (var n = p.length; n; n--) { var k = PAGE[p.slice(0, n).join('/')]; if (k) return k; }
    return '';
  }

  /* ---------- drawing them, one at a time, when they come near the screen ---------- */
  var got = null, made = {}, queue = [], busy = false, io = null;
  function script(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = base + src + V; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function kit() { return got || (got = script('art-kit.js').then(function () { return script('art.js'); }).catch(function () { got = null; })); }
  function size(el) { var r = el.getBoundingClientRect(), q = function (v) { return Math.max(40, Math.round(v / 20) * 20); }; return [q(r.width), q(r.height)]; }
  function put(el, url) { var i = new Image(); i.alt = ''; i.decoding = 'async'; i.draggable = false; i.src = url; el.textContent = ''; el.appendChild(i); el.classList.add('is-in'); }
  function work() {
    var el = queue.shift(); if (!el) { busy = false; return; }
    if (el.isConnected && window.DTArt) {
      var k = el.dataset.art, s = size(el), id = k + s;
      try {
        if (!made[id]) { var svg = window.DTArt.svg(k, { w: s[0], h: s[1], pad: +el.dataset.pad || Math.max(6, Math.round(Math.min(s[0], s[1]) * 0.07)) }); if (svg) made[id] = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); }
        if (made[id]) put(el, made[id]);
      } catch (e) { }
    }
    setTimeout(work, queue.length ? 12 : 0);
  }
  function want(el) { if (!el.isConnected) return; var id = el.dataset.art + size(el); if (made[id]) return put(el, made[id]); queue.push(el); if (busy) return; busy = true; kit().then(function () { requestAnimationFrame(work); }); }
  function watch(el) {
    if (el._w) return; el._w = 1;
    if (!window.IntersectionObserver) return want(el);
    if (!io) io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); want(e.target); } }); }, { rootMargin: '260px 0px' });
    io.observe(el);
  }
  function art(key, cls) { var s = document.createElement('span'); s.className = 'art' + (cls ? ' ' + cls : ''); s.dataset.art = key; s.setAttribute('aria-hidden', 'true'); return s; }

  /* ---------- card grids: every row full, the rows within one card of each other ---------- */
  var GRIDS = [['.reg-tiles', 232, 420], ['.job-grid,.jobs,.wk-quick', 236, 470], ['.tool-grid', 216, 440], ['.rec-grid', 176, 420], ['.unit-strip', 230, 460], ['.wk-grid', 290, 560], ['.wk-map', 168, 300], ['.ex-steps', 270, 640], ['.hooks', 270, 520], ['.me-quick', 230, 760], ['.film-grid', 236, 400]];
  var ro = window.ResizeObserver ? new ResizeObserver(function (es) { es.forEach(function (e) { rows(e.target); }); }) : null;
  function rows(g) {
    var W = g.clientWidth, c = g._g; if (!W || !c) return;
    var kids = [].filter.call(g.children, function (x) { return !x.hidden && x.nodeType === 1; }), n = kids.length; if (!n) return;
    var big = Math.max(1, Math.min(1.45, innerWidth / 1760)), gap = parseFloat(getComputedStyle(g).columnGap) || 12, most = Math.max(1, Math.floor((W + gap) / (c[1] * big + gap))), least = Math.max(1, Math.ceil((W + gap) / (c[2] * big + gap)));
    // as many across as fit, but fewer when that leaves the last row nearly empty
    var r = Math.ceil(n / Math.min(most, n)), lo = Math.floor(n / r), ex = n - lo * r;
    if (lo < least && n > lo && r > 1 && lo < most - 1) { r = Math.max(1, Math.ceil(n / most)); lo = Math.floor(n / r); ex = n - lo * r; }
    var id = [n, r, W > 0 ? most : 0, Math.round(W / 8)].join(); if (g._id === id) return; g._id = id;
    var cols = ex ? lo * (lo + 1) : lo, w = (W - gap * (lo - 1)) / lo;
    g.style.gridTemplateColumns = 'repeat(' + cols + ', minmax(0, 1fr))';
    kids.forEach(function (k, i) { var longRow = i < ex * (lo + 1); k.style.gridColumn = ex ? 'span ' + (longRow ? lo : lo + 1) : ''; });
    // cards wider than they are tall: the drawing goes beside the words
    g.classList.toggle('is-side', most === 1 || w > 430 * big); g.classList.toggle('is-one', most === 1); g.classList.toggle('is-wide', w > 330 * big);
  }

  /* ---------- putting the empty frames in ---------- */
  var CARDS = '.job,.tool-card,a.next-card,a.rec,.unit-tile,.reg-tile';
  function dress(root) {
    var v = root || document.getElementById('view'); if (!v) return;
    var here = keyFor(location.hash);
    v.querySelectorAll('.page-head:not(.bh),.dl-head:not(.bh)').forEach(function (h) {
      h.classList.add('bh');
      var k = h.dataset.art || here; if (k) h.appendChild(art(k, 'bh-art'));
    });
    v.querySelectorAll('.spec-head:not(.bh),.spec-title:not(.bh)').forEach(function (h) {
      if (h.matches('.spec-title') && h.closest('.spec-head')) return;
      h.classList.add('bh'); if (here) h.appendChild(art(here, 'bh-art'));
    });
    v.querySelectorAll(CARDS).forEach(function (a) {
      if (a._d) return; a._d = 1;
      if (a.querySelector(':scope > .art')) return;
      var k = a.dataset.art || keyFor(a.getAttribute('href')); if (k) { a.classList.add('has-art'); a.insertBefore(art(k), a.firstChild); }
    });
    v.querySelectorAll('.mock-cover > .mock-sheet').forEach(function (s) { if (!s.querySelector(':scope > .art') && here) s.appendChild(art(here, 'cover-art')); });
    v.querySelectorAll('.score-big,.qres,.card > .res').forEach(function (s) {
      if (s.querySelector('.art')) return; var m = /(\d+)\s*\/\s*(\d+)/.exec(s.textContent), p = m ? m[1] / m[2] : 0; s.appendChild(art(p >= 0.7 ? 'medal' : 'target'));
    });
    GRIDS.forEach(function (c) { v.querySelectorAll(c[0]).forEach(function (g) { if (g._g) { rows(g); return; } g._g = c; g.classList.add('full'); rows(g); if (ro) ro.observe(g); }); });
    v.querySelectorAll('.art[data-art]').forEach(watch);
  }
  window.DTDress = { dress: dress, key: keyFor, art: art };
  function start() {
    var v = document.getElementById('view'); if (!v) return;
    new MutationObserver(function () { dress(v); }).observe(v, { childList: true, subtree: true }); dress(v);
  }
  if (document.getElementById('view')) start(); else document.addEventListener('DOMContentLoaded', start);
})();

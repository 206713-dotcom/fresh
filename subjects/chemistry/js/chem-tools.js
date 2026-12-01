/* Quilio: exact chemistry, worked out in code (no AI, no page, no other Quilio script needed).
   window.QuilioChem = { balance, findEquation, mrOf, findMr, parseFormula, AR }
   - parseFormula("Ca(OH)2")        -> { Ca: 1, O: 2, H: 2 }   (brackets and hydrates such as CuSO4·5H2O work; null if invalid)
   - mrOf("CaCO3")                  -> { formula, mr: 100, working: "40 + 12 + (3 × 16) = 100" }
   - findMr("What is the Mr of CO2?") -> [mrOf results for every formula after "Mr", "molar mass" ...]
   - findEquation("Fe + O2 -> Fe2O3") -> { text: "4 Fe + 3 O2 → 2 Fe2O3", coefs: [4, 3, 2] }
   - balance("H2 + O2 -> H2O")      -> the same as findEquation;  balance(["H2", "O2"], ["H2O"]) -> [2, 1, 2]
   Relative atomic masses are the ones printed on the Cambridge IGCSE periodic table (the same as js/ptable.js).
   Used by the Quilio Tutor (js/local-tutor.js) and by Freshly, the site-wide helper. */
(function (root) {
  'use strict';

  var AR = {"H":1,"He":4,"Li":7,"Be":9,"B":11,"C":12,"N":14,"O":16,"F":19,"Ne":20,"Na":23,"Mg":24,"Al":27,"Si":28,"P":31,"S":32,"Cl":35.5,"Ar":40,"K":39,"Ca":40,"Sc":45,"Ti":48,"V":51,"Cr":52,"Mn":55,"Fe":56,"Co":59,"Ni":59,"Cu":64,"Zn":65,"Ga":70,"Ge":73,"As":75,"Se":79,"Br":80,"Kr":84,"Rb":85,"Sr":88,"Y":89,"Zr":91,"Nb":93,"Mo":96,"Ru":101,"Rh":103,"Pd":106,"Ag":108,"Cd":112,"In":115,"Sn":119,"Sb":122,"Te":128,"I":127,"Xe":131,"Cs":133,"Ba":137,"La":139,"Ce":140,"Pr":141,"Nd":144,"Sm":150,"Eu":152,"Gd":157,"Tb":159,"Dy":163,"Ho":165,"Er":167,"Tm":169,"Yb":173,"Lu":175,"Hf":178,"Ta":181,"W":184,"Re":186,"Os":190,"Ir":192,"Pt":195,"Au":197,"Hg":201,"Tl":204,"Pb":207,"Bi":209,"Th":232,"Pa":231,"U":238};
  try { Object.freeze(AR); } catch (e) { }

  var STATE_RE = /\((?:s|l|g|aq)\)/g;

  /* "Ca(OH)2" -> {Ca:1,O:2,H:2}; supports brackets and hydrates (CuSO4·5H2O / CuSO4.5H2O). null if invalid. */
  function parseFormula(f) {
    f = String(f).replace(STATE_RE, "").replace(/\s+/g, "");
    if (!f) return null;
    var parts = f.split(/[·•.*]/), total = {};
    for (var p = 0; p < parts.length; p++) {
      var part = parts[p], mult = 1, m = /^(\d+)(.*)$/.exec(part);
      if (m) { if (p === 0) return null; mult = +m[1]; part = m[2]; }
      var one = parseGroup(part);
      if (!one) return null;
      for (var k in one) total[k] = (total[k] || 0) + one[k] * mult;
    }
    return total;
  }
  function parseGroup(s) {
    var stack = [{}], i = 0;
    while (i < s.length) {
      var c = s[i];
      if (c === "(" || c === "[") { stack.push({}); i++; }
      else if (c === ")" || c === "]") {
        if (stack.length < 2) return null;
        i++; var n = ""; while (i < s.length && /\d/.test(s[i])) n += s[i++];
        var top = stack.pop(), mul = n ? +n : 1, into = stack[stack.length - 1];
        for (var k in top) into[k] = (into[k] || 0) + top[k] * mul;
      } else if (/[A-Z]/.test(c)) {
        var el = c; i++;
        if (i < s.length && /[a-z]/.test(s[i])) el += s[i++];
        if (!(el in AR)) return null;
        var d = ""; while (i < s.length && /\d/.test(s[i])) d += s[i++];
        var cur = stack[stack.length - 1]; cur[el] = (cur[el] || 0) + (d ? +d : 1);
      } else return null;
    }
    if (stack.length !== 1) return null;
    for (var x in stack[0]) return stack[0];
    return null;
  }
  function round(x) { return Math.round(x * 1000) / 1000; }
  function mrOf(f) {
    var c = parseFormula(f); if (!c) return null;
    var sum = 0, steps = [];
    for (var el in c) { sum += AR[el] * c[el]; steps.push(c[el] > 1 ? "(" + c[el] + " × " + AR[el] + ")" : String(AR[el])); }
    return { formula: f, mr: round(sum), working: steps.join(" + ") + " = " + round(sum) };
  }

  /* fractions for exact Gaussian elimination */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function fr(n, d) { d = d || 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
  function fsub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
  function fmul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
  function fdiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }

  /* Coefficients for left -> right (arrays of formulas), or null if it can't be balanced uniquely. */
  function balanceSides(left, right) {
    var species = left.concat(right), comps = [], els = {};
    for (var i = 0; i < species.length; i++) {
      var c = parseFormula(species[i]); if (!c) return null;
      comps.push(c); for (var e in c) els[e] = 1;
    }
    var E = Object.keys(els), n = species.length;
    if (n < 2) return null;
    var M = E.map(function (e) { return comps.map(function (c, j) { return fr((c[e] || 0) * (j < left.length ? 1 : -1)); }); });
    var row = 0, piv = [];
    for (var col = 0; col < n && row < M.length; col++) {
      var r = row; while (r < M.length && M[r][col][0] === 0) r++;
      if (r === M.length) continue;
      var tmp = M[r]; M[r] = M[row]; M[row] = tmp;
      var pv = M[row][col];
      M[row] = M[row].map(function (v) { return fdiv(v, pv); });
      for (var k = 0; k < M.length; k++) if (k !== row && M[k][col][0] !== 0) {
        var f = M[k][col];
        M[k] = M[k].map(function (v, j) { return fsub(v, fmul(f, M[row][j])); });
      }
      piv.push(col); row++;
    }
    if (n - piv.length !== 1) return null; /* no unique balance */
    var free = 0; while (piv.indexOf(free) >= 0) free++;
    var sol = []; for (var j = 0; j < n; j++) sol[j] = fr(0);
    sol[free] = fr(1);
    for (var q = 0; q < piv.length; q++) sol[piv[q]] = fr(-M[q][free][0], M[q][free][1]);
    var lcm = 1; sol.forEach(function (s) { lcm = lcm * s[1] / gcd(lcm, s[1]); });
    var ints = sol.map(function (s) { return s[0] * lcm / s[1]; });
    var g = ints.reduce(function (a, b) { return gcd(a, b); });
    ints = ints.map(function (x) { return x / g; });
    if (ints[0] < 0) ints = ints.map(function (x) { return -x; });
    if (ints.some(function (x) { return x <= 0 || x > 999; })) return null;
    return ints;
  }

  var SPECIES = "[A-Z(\\[][A-Za-z0-9()\\[\\]·•.]*(?:\\s*\\((?:s|l|g|aq)\\))?";
  var SIDE = "(?:\\d*\\s*" + SPECIES + "\\s*\\+\\s*)*\\d*\\s*" + SPECIES;
  var EQ_RE = new RegExp("(" + SIDE + ")\\s*(?:->|-->|→|⟶|=>|=)\\s*(" + SIDE + ")");

  /* The first equation written in q ("Fe + O2 -> Fe2O3"), balanced: {text, coefs}, or null. */
  function findEquation(q) {
    var m = EQ_RE.exec(String(q)); if (!m) return null;
    function split(side) {
      return side.split(/\s+\+\s+|\+(?=\s*\d*\s*[A-Z(\[])/).map(function (s) { return s.trim().replace(/^\d+\s*/, ""); }).filter(Boolean);
    }
    var L = split(m[1]), R = split(m[2]);
    if (!L.length || !R.length) return null;
    var co = balanceSides(L, R); if (!co) return null;
    function show(list, off) {
      return list.map(function (s, i) { var c = co[off + i]; return (c === 1 ? "" : c + " ") + s.replace(/\s+/g, " "); }).join(" + ");
    }
    return { text: show(L, 0) + " → " + show(R, L.length), coefs: co };
  }

  /* balance("H2 + O2 -> H2O") -> {text, coefs}; balance(["H2","O2"], ["H2O"]) -> [2, 1, 2] (the Tutor's original form). */
  function balance(left, right) {
    if (Array.isArray(left)) return balanceSides(left, Array.isArray(right) ? right : []);
    return findEquation(left);
  }

  var FORMULA_TOKEN = /^(?:[A-Z][a-z]?\d*|[(\[][A-Za-z0-9]+[)\]]\d*)+(?:[·•.]\d*(?:[A-Z][a-z]?\d*|\([A-Za-z0-9]+\)\d*)+)?$/;
  /* Every formula named after "Mr", "molar mass", "relative formula mass" ... in q, with its Mr worked out (at most 4). */
  function findMr(q) {
    q = String(q);
    var km = /\bM\s*r\b|molar mass|relative (?:formula |molecular )?mass|formula mass|\bmass of one mole/i.exec(q);
    if (!km) return [];
    var seen = {}, out = [];
    q.slice(km.index + km[0].length).replace(STATE_RE, "").split(/[\s,;:?!]+|\band\b/).forEach(function (tok) {
      tok = tok.replace(/^[("'“]+|[)"'”.]+$/g, "");
      if (!tok || tok === "Mr" || tok === "I" || seen[tok] || !FORMULA_TOKEN.test(tok)) return;
      var r = mrOf(tok); if (r) { seen[tok] = 1; out.push(r); }
    });
    return out.slice(0, 4);
  }

  var api = { balance: balance, findEquation: findEquation, mrOf: mrOf, findMr: findMr, parseFormula: parseFormula, AR: AR };
  try { Object.freeze(api); } catch (e) { }
  root.QuilioChem = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

// Krillion: what top percent a dive is in. There are no real players to compare with (nothing leaves the browser), so
// 12,000 made-up divers answer the same seven questions and the score is placed among theirs. The page says so.
//   KrillCurve.of(questions, seed) -> { top(metres) -> percent, line(n) -> n heights from 0 to 1, across 0 to 7,000 m }
// A made-up diver is meant to be like a student: some know more than others, everyone has topics they are better at,
// a few answers come to mind (usually the common ones), and only some hold out for the rarest of them.
(function (root) {
  const N = 12000, METRES = [0, 100, 200, 350, 500, 650, 800, 900, 1000], MAX = 7000, STEP = 50;
  const POPULAR = [0, 40, 27, 15, 8.5, 4.6, 2.4, 1, .05];      // how readily an answer of each rarity comes to mind
  function of(questions, seed) {
    let h = 2166136261; for (const ch of String(seed)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    const rnd = () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const bell = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
    const have = questions.map((q) => { const n = Array(9).fill(0); q.answers.forEach((a) => n[a.tier]++); return n.map((k, t) => POPULAR[t] * Math.pow(k, .3)); });
    const bins = new Float64Array(MAX / STEP + 1);
    for (let i = 0; i < N; i++) {
      const knows = bell(), daring = rnd(); let m = 0;
      for (const w of have) {
        const f = knows * .8 + bell() * .6;                     // how well this diver knows this topic
        if (rnd() > 1 / (1 + Math.exp(-2.1 - 1.2 * f)) || rnd() < .08 * daring) continue;   // blank, or out of time looking for something clever
        const lean = Math.exp(.22 * f), p = w.map((v, t) => v * Math.pow(lean, t)), all = p.reduce((a, b) => a + b);
        const think = 1 + Math.floor(rnd() * 2 * Math.exp(.35 * f)), hold = rnd() < .25 + .65 * daring; let said = 0;
        for (let k = 0; k <= think; k++) { let r = rnd() * all, t = 1; while (t < 8 && (r -= p[t]) > 0) t++; if (!p[t]) continue; if (!said || (hold && t > said)) said = t; if (!hold) break; }
        m += METRES[said];
      }
      bins[m / STEP]++;
    }
    return {
      top(m) { const b = Math.round(m / STEP); let above = 0; for (let i = b + 1; i < bins.length; i++) above += bins[i]; return (above + (bins[b] || 0) / 2) / N * 100; },
      line(n) { const y = Array.from({ length: n }, (_, i) => { const at = i / (n - 1) * MAX; let s = 0; for (let b = 0; b < bins.length; b++) s += bins[b] * Math.exp(-Math.pow((b * STEP - at) / 170, 2) / 2); return s; }), big = Math.max(...y); return y.map((v) => v / big); },
    };
  }
  // "Top 4%", "Top 0.3%": a decimal only where it matters, and never 0 or 100
  const say = (p) => `Top ${p < .1 ? '0.1' : p < 1 ? p.toFixed(1) : Math.min(99, Math.round(p))}%`;
  root.KrillCurve = { of, say, MAX };
  if (typeof module !== 'undefined') module.exports = root.KrillCurve;
})(typeof window !== 'undefined' ? window : globalThis);

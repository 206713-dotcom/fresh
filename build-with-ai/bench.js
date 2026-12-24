/* Fresh · Build with AI: the bench. Takes code out of an AI's reply, runs it safely and finds its settings.
   The code runs in a frame of its own with no way to reach Fresh's pages or saved work (sandbox, no same-origin). */
(function (root) {
  'use strict';
  /* the code in a pasted reply: { code } or { why } when there is none; cut: the reply stopped early */
  function take(text) {
    const s = String(text || '').replace(/\r/g, ''); if (!s.trim()) return { why: 'empty' };
    const open = s.split('```').length % 2 === 0, blocks = [...s.matchAll(/```[^\n]*\n([\s\S]*?)(?:```|$)/g)].map((m) => m[1]);
    let code = blocks.filter((b) => /<[a-z!]/i.test(b)).sort((a, b) => b.length - a.length)[0];
    if (!code) { const a = s.search(/<!doctype html|<html[\s>]/i), z = s.toLowerCase().lastIndexOf('</html>'); if (a >= 0) code = s.slice(a, z > a ? z + 7 : undefined); }
    if (!code && /<(body|head|script|style|canvas|div|h1|button|svg)[\s>]/i.test(s)) code = s;
    if (!code) return { why: /local .+=|game:GetService|script\.Parent/.test(s) ? 'lua' : /[{};]/.test(s) && /function|const |let |=>/.test(s) ? 'part' : 'words' };
    code = code.trim(); const scripts = (code.match(/<script[\s>]/gi) || []).length, ends = (code.match(/<\/script>/gi) || []).length;
    return { code, cut: (open && !/<\/html>/i.test(code)) || scripts > ends || (/<html[\s>]/i.test(code) && !/<\/html>/i.test(code)) };
  }
  const SET = /^([ \t]*(?:const|let|var)[ \t]+)([A-Z][A-Z0-9_]*)([ \t]*=[ \t]*)(-?\d+(?:\.\d+)?|true|false|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')([ \t]*;?[ \t]*(?:\/\/[ \t]*(.*))?)$/gm;
  const TWO = /(-?\d+(?:\.\d+)?)[ \t]*(?:to|-|–|\.\.)[ \t]*(-?\d+(?:\.\d+)?)/;
  /* the settings at the top of the code: [{ name, label, note, kind: number | switch | colour | text, value, min, max, step }] */
  function dials(code) {
    const out = []; for (const m of String(code || '').matchAll(SET)) {
      if (out.length >= 12 || out.some((d) => d.name === m[2])) continue; const raw = m[4], note = (m[6] || '').trim(), d = { name: m[2], label: m[2].toLowerCase().replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase()), note: note.replace(/[,(]?\s*(?:from\s+)?(-?\d+(?:\.\d+)?)\s*(?:to|-|–|\.\.)\s*(-?\d+(?:\.\d+)?)\)?\.?\s*$/, '') };
      if (raw === 'true' || raw === 'false') { d.kind = 'switch'; d.value = raw === 'true'; }
      else if (/^["']#(?:[0-9a-f]{3}|[0-9a-f]{6})["']$/i.test(raw)) { d.kind = 'colour'; d.value = raw.slice(1, -1); if (d.value.length === 4) d.value = '#' + [...d.value.slice(1)].map((c) => c + c).join(''); }
      else if (/^["']/.test(raw)) { d.kind = 'text'; try { d.value = JSON.parse(raw[0] === '"' ? raw : '"' + raw.slice(1, -1).replace(/\\'/g, "'").replace(/"/g, '\\"') + '"'); } catch { continue; } if (d.value.length > 90) continue; }
      else { d.kind = 'number'; d.value = +raw; const r = note.match(TWO), v = d.value; [d.min, d.max] = r && +r[1] < +r[2] ? [+r[1], +r[2]] : v > 0 ? [0, v * 3] : v < 0 ? [v * 3, 0] : [0, 10]; d.min = Math.min(d.min, v); d.max = Math.max(d.max, v); const whole = Number.isInteger(v) && Number.isInteger(d.min) && Number.isInteger(d.max) && d.max - d.min >= 3; d.step = whole ? (d.max - d.min > 400 ? 5 : 1) : +((d.max - d.min) / 100).toPrecision(1); }
      out.push(d);
    } return out;
  }
  function turn(code, name, value) {
    let done = false; return code.replace(SET, (all, a, n, b, raw, z) => { if (n !== name || done) return all; done = true; const v = typeof value === 'string' ? JSON.stringify(value).replace(/</g, '\\u003c') : typeof value === 'number' ? String(+value.toFixed(4)) : String(value); return a + n + b + v + z; });
  }
  /* put in front of the student's code, on its first line, so that line numbers in errors stay right */
  const WATCH = `<script>(function(){var n=0,s=function(k,v,l){if(n++<40)parent.postMessage({bw:1,k:k,v:String(v).slice(0,300),l:l||0},'*')};addEventListener('error',function(e){if(e.message)s('err',e.message.replace(/^Uncaught /,''),e.lineno)});addEventListener('unhandledrejection',function(e){s('err',(e.reason&&e.reason.message)||e.reason)});['localStorage','sessionStorage'].forEach(function(k){try{window[k].length}catch(e){var m={};try{Object.defineProperty(window,k,{value:{getItem:function(a){return a in m?m[a]:null},setItem:function(a,b){m[a]=String(b)},removeItem:function(a){delete m[a]},clear:function(){m={}},key:function(i){return Object.keys(m)[i]||null},get length(){return Object.keys(m).length}}})}catch(x){}}});addEventListener('load',function(){s('ok','')})})()</script>`;
  function wrap(code) { const at = code.match(/<head[^>]*>/i) || code.match(/<html[^>]*>/i) || code.match(/<!doctype[^>]*>/i); if (!at) return '<!doctype html>' + WATCH + code; const i = at.index + at[0].length; return code.slice(0, i) + WATCH + code.slice(i); }
  /* run(holder, code, tell): tell('ok'), tell('err', message, line), tell('stuck') */
  let live = null;
  function stop() { if (live) { clearTimeout(live.t); removeEventListener('message', live.hear); live.f.remove(); live = null; } }
  function run(holder, code, title, tell) {
    stop(); const f = document.createElement('iframe'); f.title = title; f.setAttribute('sandbox', 'allow-scripts allow-modals allow-pointer-lock allow-popups allow-forms'); f.setAttribute('allow', 'autoplay; fullscreen; gamepad'); f.srcdoc = wrap(code);
    const hear = (e) => { if (e.source !== f.contentWindow || !e.data || e.data.bw !== 1) return; clearTimeout(live && live.t); tell(e.data.k === 'ok' ? 'ok' : 'err', String(e.data.v), +e.data.l || 0); };
    live = { f, hear, t: setTimeout(() => tell('stuck'), 7000) }; addEventListener('message', hear); holder.append(f); return f;
  }
  /* what an error means, in plain words */
  function plain(m) {
    let x; if ((x = m.match(/(?:ReferenceError: )?(?:Can't find variable: (\w+)|(\w+) is not defined)/))) return `The code uses “${x[1] || x[2]}”, but nothing with that name exists. Often it is a spelling slip.`;
    if (/is not a function/.test(m)) return 'The code tries to use something as an action, but it is not one.'; if (/(null|undefined)/.test(m) && /(read|set|evaluating|properties)/.test(m)) return 'The code looks for something that is not there yet.';
    if (/SyntaxError|Unexpected|Invalid|missing/.test(m)) return 'The code has a typing mistake, or part of it is missing. Check that you copied all of it.'; return 'Something in the code went wrong.';
  }
  root.BENCH = { take, dials, turn, wrap, run, stop, plain };
})(typeof window === 'undefined' ? globalThis : window);

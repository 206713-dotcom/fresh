/* =====================================================================
   INSPECTOR LOOK: every section of the right-hand panel becomes a card
   with a large, icon-led title (Temperature, pH, Contents …) so it is
   obvious what each block is about.
   ===================================================================== */
(function(){'use strict';
const css=document.createElement('style');css.textContent=`
#insp{gap:10px}
#insp .i-sec{border:1px solid var(--line);border-radius:14px;padding:12px;background:var(--panel);gap:8px}
#insp .i-sec.plain{border:0;padding:0;background:none}
#insp .cs-h,#insp .i-lab.big{display:flex;align-items:center;gap:9px;margin:0 0 2px;font:700 15.5px/1.2 var(--f-ui);letter-spacing:0;text-transform:none;color:var(--ink)}
#insp .cs-i{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:var(--accent-soft);font-size:16px;flex:none;line-height:1}
#insp .cs-see{border-color:color-mix(in srgb,var(--accent) 45%,var(--line));background:linear-gradient(180deg,var(--accent-soft),var(--panel) 70%)}
#insp .cs-see p{margin:0;font-size:13px;line-height:1.45}
#insp .cs-big{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
#insp .cs-big b{font:700 28px/1 var(--f-num);font-variant-numeric:tabular-nums}
#insp .cs-tag{font-size:11.5px;font-weight:700;padding:2px 8px;border-radius:20px;background:var(--line);color:var(--muted)}
#insp .cs-tag.rising{background:#fde3d6;color:#b4471c}#insp .cs-tag.falling{background:#dbe8fb;color:#2756a6}
html.dark #insp .cs-tag.rising{background:#4a2414;color:#ffb28d}html.dark #insp .cs-tag.falling{background:#16284a;color:#9cc0ff}
#insp .cs-k{color:var(--muted);font-size:11px;font-weight:500;margin-left:2px}
#insp .cs-sat{display:flex;flex-direction:column;gap:5px;padding-top:4px;border-top:1px dashed var(--line)}
#insp .cs-bar{height:8px;border-radius:8px;background:var(--line);overflow:hidden}
#insp .cs-bar i{display:block;height:100%;border-radius:8px;background:linear-gradient(90deg,#3aa3c9,#2f6fd0)}
#insp .spk{width:100%;height:46px;display:block;margin-top:2px;background:color-mix(in srgb,var(--line) 30%,transparent);border-radius:8px}
#insp .spk-t{font:600 8.5px var(--f-num);fill:var(--muted)}
#insp .ro{font-size:12.5px;grid-template-columns:auto 1fr}#insp .ro dt{color:var(--muted);white-space:nowrap}#insp .ro dd{margin:0;text-align:right;font-family:var(--f-ui);font-weight:600}
#insp .cs-n{font-size:13px}#insp .crow small.cs-k{display:inline}
#insp .phbig b{font-size:26px}
#insp .i-head h2{font-size:19px}
`;document.head.appendChild(css);
const ICON=[[/^(size|type|capacity|volume|length)/i,'📏'],[/^orientation/i,'🔄'],[/^readings?/i,'📟'],[/^controls?/i,'🎛️'],[/^what it/i,'ℹ️'],
  [/^pour/i,'↪️'],[/^run (out|off)/i,'🚰'],[/^residue/i,'🧻'],[/^workspace/i,'🧰'],[/^how to/i,'📋'],[/^keys/i,'⌨️'],[/^temperature/i,'🌡️'],
  [/^ph/i,'🧪'],[/^(contents|in the bottle)/i,'⚗️'],[/^hazard/i,'⚠️'],[/^(notes|about)/i,'📘'],[/^(add|pour amount|amount)/i,'🥄'],[/^setting|^power|^flame|^air/i,'🔥'],
  [/^experiments?/i,'🧫'],[/^equations?/i,'🧾'],[/^gas/i,'💨'],[/./,'•']];
function dress(){const el=document.getElementById('insp');if(!el)return;
  el.querySelectorAll('.i-lab:not(.big)').forEach(l=>{const t=l.textContent.trim(),ic=(ICON.find(([re])=>re.test(t))||[])[1]||'•';
    l.classList.add('big');l.innerHTML=`<span class="cs-i" aria-hidden="true">${ic}</span>${t.charAt(0).toUpperCase()+t.slice(1).toLowerCase().replace(/\bph\b/,'pH')}`;l.setAttribute('role','heading');l.setAttribute('aria-level','3');});
  el.querySelectorAll('.i-sec').forEach(s=>{if(!s.querySelector('.i-lab,.cs-h'))s.classList.add('plain');});}
const r0=renderInspector;renderInspector=function(){r0.apply(this,arguments);dress();};
new MutationObserver(()=>dress()).observe(document.getElementById('insp'),{childList:true});
})();

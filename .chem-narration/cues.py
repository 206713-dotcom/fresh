# What every lesson's narration must say: read straight from the lesson scripts in a headless browser.
# Writes .chem-narration/cues.json ({lesson: {sig, cues}}); plan.py then records only the lessons whose words changed.
# Run from the repo root with the site served on http://localhost:8766 .
import json, sys
from playwright.sync_api import sync_playwright
exe = sys.argv[1] if len(sys.argv) > 1 else '/usr/bin/google-chrome'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe, args=['--no-sandbox'])
    pg = b.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('http://localhost:8766/subjects/chemistry/index.html#videos'); pg.wait_for_function('window.VL && VL.ready && VL.ready.length > 0', timeout=60000)
    out = pg.evaluate("""(async()=>{const o={};for(const id of VL.ready){const v=await VL.load(id);o[id]={sig:VL._sig(v),cues:VL._cues(v)};}return o;})()""")
    b.close()
if len(out) < 10: sys.exit(f'only {len(out)} lessons found: {errs[:3]}')
json.dump(out, open('.chem-narration/cues.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'lessons,', sum(len(x['cues']) for x in out.values()), 'scenes', errs[:3])

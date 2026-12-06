# Run from the repo root with a local server on port 8823. Renders the Fresh mascot (the Shop avatar in its starting look) in each pose of the homepage fall, as transparent images.
from playwright.sync_api import sync_playwright
POSES = {
 'sit':  '.fa-stage{translate:0 calc(var(--u)*2)} .fa-leg{transform:translate3d(calc(var(--x)*var(--u)),calc(var(--u)*5.6),calc(var(--u)*2.4)) rotateX(-90deg)!important} .fa-shoe{transform:translate3d(calc(var(--x)*var(--u)),calc(var(--u)*5.1),calc(var(--u)*4.4)) rotateX(-90deg)!important} .fa-arm-l,.fa-arm-r{rotate:x -38deg}',
 'hang': '.fa-arm-l{rotate:z 165deg} .fa-arm-r{rotate:z -165deg}',
 'fall1':'.fa-arm-l{rotate:z 125deg} .fa-arm-r{rotate:z -125deg}',
 'fall2':'.fa-arm-l{rotate:z 170deg} .fa-arm-r{rotate:z -170deg}',
 'stand':'',
}
HTML = """<!doctype html><html><head><link rel="stylesheet" href="/fresh-avatar.css?v=2" data-fresh-avatar-css>
<style>html,body{margin:0;background:transparent} #h{--fa-size:300px;margin:0}
#h .fa-stage{transform:rotateX(-16deg)!important} #h .fa-rig{transform:rotateY(-28deg)!important} #h .fa-shadow{display:none}
#h *{animation:none!important;transition:none!important} POSE</style>
<script src="/fresh-shop.js?v=2"></script></head><body><span id="h"></span>
<script>FreshShop.avatar(document.getElementById('h'), FreshShop.start, {motion:'none'});</script></body></html>"""
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 300, 'height': 300}, device_scale_factor=2)
    for name, css in POSES.items():
        css = ' '.join('#h ' + r.strip() + '}' for r in css.split('}') if r.strip())
        pg.route('**/mascot-render.html', lambda r, req=None, c=css: r.fulfill(body=HTML.replace('POSE', c), content_type='text/html'))
        pg.goto('http://localhost:8823/mascot-render.html'); pg.wait_for_timeout(500)
        pg.screenshot(path=f'/tmp/mascot-{name}.png', omit_background=True, clip={'x': 0, 'y': 0, 'width': 300, 'height': 300})
        from PIL import Image
        Image.open(f'/tmp/mascot-{name}.png').save(f'assets/home/mascot/{name}.webp', 'WEBP', quality=88, method=6)
        pg.unroute('**/mascot-render.html')
    b.close()

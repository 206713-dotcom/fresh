# Draws the Fresh homepage mascot (the Shop avatar, fresh-shop.js, in its starting look) in its two poses, sitting on
# the cube and hopping off it, as transparent WebP pictures in assets/home/mascot. home-mascot.js only moves and swaps
# these pictures, which is far lighter than moving the live 3D avatar.
# Each pose is drawn twice: in the starting look (sit.webp, t0.webp) and in a Santa hat for Christmas
# (sit-santa.webp, t0-santa.webp: home-festive.js says when).
# Run from the repo root with a local server on port 8823:  python3 -m http.server 8823  then  python3 scripts/render-mascot.py
from playwright.sync_api import sync_playwright
from PIL import Image

# arms raised out to the sides, clear of the head: shoulders moved out, then turned up
UP = lambda l, r, out=6.2: (f'.fa-arm-l{{--x:-{out}!important;rotate:z {l}deg}} '
                            f'.fa-arm-r{{--x:{out}!important;rotate:z {r}deg}}')
# sitting: legs out in front. Each leg and shoe is placed from its hip (fa-leg-l / fa-leg-r in fresh-shop.js, 5.4 units down)
SIT = ('.fa-stage{translate:0 calc(var(--u)*2)} '
       '.fa-leg{transform:translate3d(0,calc(var(--u)*.2),calc(var(--u)*2.4)) rotateX(-90deg)!important} '
       '.fa-shoe{transform:translate3d(0,calc(var(--u)*-.3),calc(var(--u)*4.4)) rotateX(-90deg)!important} '
       '.fa-arm-l,.fa-arm-r{rotate:x -38deg}')
# name: (yaw, face, extra css)
POSES = {
  'sit': (-28, 'face-smile', SIT),
  't0':  (-28, 'face-surprised', UP(150, -150)),   # in the air, surprised
}
# file name ending: the hat it wears
LOOKS = {'': 'hat-none', '-santa': 'hat-santa'}
HTML = """<!doctype html><html><head><link rel="stylesheet" href="/fresh-avatar.css?v=5" data-fresh-avatar-css>
<style>html,body{margin:0;background:transparent} #h{--fa-size:300px;margin:0}
#h .fa-stage{transform:rotateX(-16deg)!important} #h .fa-rig{transform:rotateY(YAWdeg)!important} #h .fa-shadow{display:none}
#h *{animation:none!important;transition:none!important} POSE</style>
<script src="/fresh-shop.js?v=6"></script></head><body><span id="h"></span>
<script>const h=document.getElementById('h');FreshShop.avatar(h, Object.assign({}, FreshShop.start, {face:'FACE', hat:'HAT'}), {motion:'none'});</script></body></html>"""

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 300, 'height': 300}, device_scale_factor=2)
    for name, (yaw, face, css) in POSES.items():
        css = ' '.join('#h ' + r.strip() + '}' for r in css.split('}') if r.strip())
        for ending, hat in LOOKS.items():
            page = HTML.replace('POSE', css).replace('YAW', str(yaw)).replace('FACE', face).replace('HAT', hat)
            pg.route('**/mascot-render.html', lambda r, req=None, c=page: r.fulfill(body=c, content_type='text/html'))
            pg.goto('http://localhost:8823/mascot-render.html')
            pg.wait_for_timeout(400)
            pg.screenshot(path=f'/tmp/mascot-{name}{ending}.png', omit_background=True, clip={'x': 0, 'y': 0, 'width': 300, 'height': 300})
            pg.unroute('**/mascot-render.html')
            Image.open(f'/tmp/mascot-{name}{ending}.png').save(f'assets/home/mascot/{name}{ending}.webp', 'WEBP', quality=88, method=6)
    b.close()

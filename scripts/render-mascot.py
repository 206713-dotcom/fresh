# Draws the Fresh homepage mascot (the Shop avatar, fresh-shop.js, in its starting look) in every pose of its fall,
# as transparent WebP pictures in assets/home/mascot. home-mascot.js only moves and swaps these pictures, which is
# far lighter than moving the live 3D avatar.
# Run from the repo root with a local server on port 8823:  python3 -m http.server 8823  then  python3 scripts/render-mascot.py
from playwright.sync_api import sync_playwright
from PIL import Image

# arms raised out to the sides, clear of the head: shoulders moved out, then turned up
UP = lambda l, r, stretch=1, out=6.2: (f'.fa-arm-l{{--x:-{out}!important;rotate:z {l}deg;scale:1 {stretch}}} '
                                        f'.fa-arm-r{{--x:{out}!important;rotate:z {r}deg;scale:1 {stretch}}}')
# sitting: legs out in front. Each leg and shoe is placed from its hip (fa-leg-l / fa-leg-r in fresh-shop.js, 5.4 units down)
SIT = ('.fa-stage{translate:0 calc(var(--u)*2)} '
       '.fa-leg{transform:translate3d(0,calc(var(--u)*.2),calc(var(--u)*2.4)) rotateX(-90deg)!important} '
       '.fa-shoe{transform:translate3d(0,calc(var(--u)*-.3),calc(var(--u)*4.4)) rotateX(-90deg)!important} '
       '.fa-arm-l,.fa-arm-r{rotate:x -38deg}')
KICK = lambda s: (f'.fa-leg:nth-of-type(1),.fa-shoe:nth-of-type(2){{--y-off:{s}}}')
# name: (yaw, face, extra css)
POSES = {
  'sit':   (-28, 'face-smile', SIT),
  # turning round while it falls, from the front to its back
  't0':    (-28, 'face-surprised', UP(150, -150)),
  't1':    (16, 'face-surprised', UP(158, -158)),
  't2':    (60, 'face-surprised', UP(166, -166)),
  't3':    (110, 'face-surprised', UP(172, -172)),
  't4':    (160, 'face-surprised', UP(178, -178, 1.5, 7)),
  # hanging from the cube's bottom edge, seen from behind, arms stretched, legs kicking
  'hangA': (160, 'face-surprised', UP(180, -180, 2.05, 7.4) + ' .fa-leg.k1,.fa-shoe.k1{margin-top:calc(var(--u)*-.9)} .fa-leg.k2,.fa-shoe.k2{margin-top:calc(var(--u)*.3)}'),
  'hangB': (160, 'face-surprised', UP(180, -180, 2.05, 7.4) + ' .fa-leg.k2,.fa-shoe.k2{margin-top:calc(var(--u)*-.9)} .fa-leg.k1,.fa-shoe.k1{margin-top:calc(var(--u)*.3)}'),
  # falling and falling, arms flapping
  'fallA': (-20, 'face-surprised', UP(132, -132)),
  'fallB': (-20, 'face-surprised', UP(168, -168)),
  # asleep at the bottom of the page (turned on its side by the page)
  'lie':   (-14, 'face-sleepy', ''),
}
HTML = """<!doctype html><html><head><link rel="stylesheet" href="/fresh-avatar.css?v=2" data-fresh-avatar-css>
<style>html,body{margin:0;background:transparent} #h{--fa-size:300px;margin:0}
#h .fa-stage{transform:rotateX(-16deg)!important} #h .fa-rig{transform:rotateY(YAWdeg)!important} #h .fa-shadow{display:none}
#h *{animation:none!important;transition:none!important} POSE</style>
<script src="/fresh-shop.js?v=2"></script></head><body><span id="h"></span>
<script>const h=document.getElementById('h');FreshShop.avatar(h, Object.assign({}, FreshShop.start, {face:'FACE'}), {motion:'none'});
// tag the left and right leg and shoe so a pose can kick them separately
const legs=[...h.querySelectorAll('.fa-leg')], shoes=[...h.querySelectorAll('.fa-shoe')];
legs[0].classList.add('k1');shoes[0].classList.add('k1');legs[1].classList.add('k2');shoes[1].classList.add('k2');</script></body></html>"""

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 300, 'height': 300}, device_scale_factor=2)
    for name, (yaw, face, css) in POSES.items():
        css = ' '.join('#h ' + r.strip() + '}' for r in css.split('}') if r.strip())
        page = HTML.replace('POSE', css).replace('YAW', str(yaw)).replace('FACE', face)
        pg.route('**/mascot-render.html', lambda r, req=None, c=page: r.fulfill(body=c, content_type='text/html'))
        pg.goto('http://localhost:8823/mascot-render.html')
        pg.wait_for_timeout(400)
        pg.screenshot(path=f'/tmp/mascot-{name}.png', omit_background=True, clip={'x': 0, 'y': 0, 'width': 300, 'height': 300})
        pg.unroute('**/mascot-render.html')
        Image.open(f'/tmp/mascot-{name}.png').save(f'assets/home/mascot/{name}.webp', 'WEBP', quality=88, method=6)
    b.close()

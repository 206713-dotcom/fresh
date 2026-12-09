// Side-view mannequin for the technique check. A pose is a set of segment angles in degrees:
// t = trunk lean from vertical (forward +), h = head and neck from vertical, curve = rounded (+) or arched (−) back,
// ua/fa = upper arm and forearm from hanging straight down (forward +), th/sh/ft = thigh, shin and foot the same way.
// N is the near side (darker), F the far side. The figure faces right and stands on the ground unless it is placed.
const L = { torso: 60, neck: 8, head: 12, ua: 33, fa: 29, th: 46, sh: 43, ft: 15 };
const BASE = { t: 0, h: 0, curve: 0, uaN: 8, faN: 14, uaF: -8, faF: -3, thN: 3, shN: -2, ftN: 90, thF: -3, shF: -5, ftF: 90 };
export const W = 260, H = 300, GROUND = 278;
export const PARTS = [['head', 'Head and neck'], ['trunk', 'Trunk and back'], ['arms', 'Arms and hands'], ['hips', 'Hips'], ['knees', 'Knees'], ['feet', 'Ankles and feet']];

const rad = deg => deg * Math.PI / 180;
const down = (p, a, len) => [p[0] + Math.sin(rad(a)) * len, p[1] + Math.cos(rad(a)) * len];
const up = (p, a, len) => [p[0] + Math.sin(rad(a)) * len, p[1] - Math.cos(rad(a)) * len];
const r1 = n => Math.round(n * 10) / 10;
const pt = p => r1(p[0]) + ' ' + r1(p[1]);

export function joints(pose) {
  const p = { ...BASE, ...pose };
  const hip = [0, 0];
  const sho = up(hip, p.t, L.torso);
  const neck = up(sho, p.h, L.neck);
  const head = up(neck, p.h, L.head);
  const arm = side => { const elbow = down(sho, p['ua' + side], L.ua); return { elbow, hand: down(elbow, p['fa' + side], L.fa) }; };
  const leg = side => {
    const knee = down(hip, p['th' + side], L.th);
    const ankle = down(knee, p['sh' + side], L.sh);
    return { knee, ankle, toe: down(ankle, p['ft' + side], L.ft), heel: down(ankle, p['ft' + side] + 180, 4) };
  };
  const J = { p, hip, sho, neck, head, N: { ...arm('N'), ...leg('N') }, F: { ...arm('F'), ...leg('F') } };
  // Stand on the ground (lowest point touches it) unless the pose gives a place for the hip.
  let dx, dy;
  if (p.place) [dx, dy] = p.place;
  else {
    const points = [J.N.toe, J.N.heel, J.F.toe, J.F.heel, [head[0], head[1] - L.head], ...(p.hands ? [J.N.hand, J.F.hand] : [])];
    dx = p.x ?? 118;
    dy = GROUND - (p.lift || 0) - Math.max(...points.map(q => q[1]));
  }
  const move = q => [q[0] + dx, q[1] + dy];
  for (const key of ['hip', 'sho', 'neck', 'head']) J[key] = move(J[key]);
  for (const side of ['N', 'F']) for (const key of Object.keys(J[side])) J[side][key] = move(J[side][key]);
  return J;
}

const seg = (a, b, width, part, colour) =>
  `<path data-part="${part}" d="M${pt(a)}L${pt(b)}" stroke="${colour}" stroke-width="${width}"/>`;

function limbs(J, side, colour) {
  const s = J[side];
  return seg(J.hip, s.knee, 17, 'hips', colour) + seg(s.knee, s.ankle, 13, 'knees', colour) +
    `<circle data-part="knees" cx="${r1(s.knee[0])}" cy="${r1(s.knee[1])}" r="7" fill="${colour}"/>` +
    seg(s.heel, s.toe, 8, 'feet', colour);
}
function arm(J, side, colour) {
  const s = J[side];
  return seg(J.sho, s.elbow, 12, 'arms', colour) + seg(s.elbow, s.hand, 10, 'arms', colour) +
    `<circle data-part="arms" cx="${r1(s.hand[0])}" cy="${r1(s.hand[1])}" r="5.5" fill="${colour}"/>`;
}
function trunk(J, colour) {
  const { hip, sho, p } = J;
  const u = [(sho[0] - hip[0]) / L.torso, (sho[1] - hip[1]) / L.torso];
  const mid = [(hip[0] + sho[0]) / 2 + u[1] * p.curve, (hip[1] + sho[1]) / 2 - u[0] * p.curve];
  return `<path data-part="trunk" d="M${pt(hip)}Q${pt(mid)} ${pt(sho)}" stroke="${colour}" stroke-width="24"/>` +
    `<circle data-part="hips" cx="${r1(hip[0])}" cy="${r1(hip[1])}" r="11" fill="${colour}"/>`;
}

// Props sit behind (back) or in front of (front) the performer.
function prop(J, item) {
  const at = name => (name === 'hip' ? J.hip : name === 'sho' ? J.sho : name === 'head' ? J.head : J[name[name.length - 1]][name.slice(0, -1)]);
  const o = item.at ? at(item.at) : [0, 0];
  const x = o[0] + (item.dx || 0), y = o[1] + (item.dy || 0);
  const kit = 'stroke="#8a5a3c" stroke-width="4" fill="none"';
  switch (item.type) {
    case 'ball': return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${item.r || 9}" fill="#f3b48a" stroke="#9b432f" stroke-width="2"/>`;
    case 'stick': {
      const end = down([x, y], item.angle, item.len);
      const head = { racket: `<ellipse cx="${r1(end[0])}" cy="${r1(end[1])}" rx="11" ry="15" transform="rotate(${-item.angle} ${r1(end[0])} ${r1(end[1])})" ${kit}/>`,
        blade: `<path d="M${pt(end)}l${r1(Math.sin(rad(item.angle)) * 14)} ${r1(Math.cos(rad(item.angle)) * 14)}" stroke="#8a5a3c" stroke-width="11"/>`,
        hook: `<path d="M${pt(end)}q8 6 14 -2" ${kit}/>`,
        net: `<circle cx="${r1(end[0])}" cy="${r1(end[1])}" r="9" ${kit}/>` }[item.end] || '';
      return `<path d="M${pt([x, y])}L${pt(end)}" stroke="#8a5a3c" stroke-width="${item.width || 5}"/>` + head;
    }
    case 'barbell': return `<path d="M${r1(x - 4)} ${r1(y)}h8" stroke="#555" stroke-width="5"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${item.r || 20}" fill="#3d3d3d" opacity=".85"/>`;
    case 'water': return `<path d="M0 ${item.y}q16 -5 32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0V${H}H0Z" fill="#9cd0e8" opacity="${item.opacity || .55}"/>`;
    case 'bike': {
      // The frame is built around the rider: pedal under the near foot, saddle under the hip, bars at the hands.
      const crank = [J.N.ankle[0], J.N.ankle[1] - 16], seat = [J.hip[0] - 4, J.hip[1] + (item.seat ?? 10)], bars = J.N.hand;
      const hub = [crank[0] - 55, GROUND - 27], front = [bars[0] + 18, GROUND - 27];
      return `<g stroke="#4a4a4a" stroke-width="3" fill="none"><circle cx="${r1(hub[0])}" cy="${r1(hub[1])}" r="27"/><circle cx="${r1(front[0])}" cy="${r1(front[1])}" r="27"/>` +
        `<circle cx="${r1(crank[0])}" cy="${r1(crank[1])}" r="16" stroke-dasharray="3 4"/>` +
        `<path d="M${pt(hub)}L${pt(crank)}L${pt(seat)}L${pt(hub)}M${pt(seat)}L${pt(bars)}L${pt(front)}M${pt(crank)}L${pt(bars)}"/><path d="M${r1(seat[0] - 9)} ${r1(seat[1])}h18" stroke-width="5"/></g>`;
    }
    case 'boat': return `<path d="M${r1(J.hip[0] + (item.dx || 0) - 95)} ${r1(J.hip[1] + (item.dy || 0))}q95 ${item.deep || 34} 190 0z" fill="#c9895f" stroke="#8a5a3c" stroke-width="3"/>`;
    case 'pool': return `<path d="M${item.x} ${GROUND + 5}H${W}V${H}H${item.x}Z" fill="#9cd0e8"/>`;
    case 'board': {
      const a = J.N.heel, b = J.N.toe, len = item.len || 90;
      const mid = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 4];
      return `<path d="M${r1(mid[0] - len / 2)} ${r1(mid[1])}H${r1(mid[0] + len / 2)}q10 0 12 -8" stroke="${item.colour || '#2f6f8f'}" stroke-width="5" fill="none"/>`;
    }
    case 'blade': return `<path d="M${r1(J.N.heel[0] - 4)} ${r1(J.N.heel[1] + 5)}h${r1(J.N.toe[0] - J.N.heel[0] + 8)}" stroke="#7d8a90" stroke-width="3"/>`;
    case 'wall': return `<path d="M${item.x} 0V${H}" stroke="#a7a294" stroke-width="10"/>` +
      (item.holds || []).map(([hx, hy]) => `<circle cx="${hx}" cy="${hy}" r="5" fill="#e07b39"/>`).join('');
    case 'horse': {
      const [hx, hy] = J.hip;
      return `<g fill="#9b6a43"><ellipse cx="${r1(hx + 6)}" cy="${r1(hy + 30)}" rx="62" ry="26"/><path d="M${r1(hx + 52)} ${r1(hy + 18)}l26 -46l14 6l-22 52z"/><path d="M${r1(hx + 76)} ${r1(hy - 30)}l22 8l-4 9l-24 -6z"/></g>` +
        `<path d="M${r1(hx - 34)} ${r1(hy + 50)}v${r1(GROUND - hy - 50)}M${r1(hx - 18)} ${r1(hy + 52)}v${r1(GROUND - hy - 52)}M${r1(hx + 30)} ${r1(hy + 52)}v${r1(GROUND - hy - 52)}M${r1(hx + 46)} ${r1(hy + 50)}v${r1(GROUND - hy - 50)}" stroke="#9b6a43" stroke-width="8"/>`;
    }
    case 'sail': return `<path d="M${r1(x)} ${r1(y)}V${r1(y - 170)}L${r1(x + 70)} ${r1(y - 20)}Z" fill="#f3efe2" stroke="#8a8a8a" stroke-width="2"/><path d="M${r1(x)} ${r1(y - 70)}L${pt(J.N.hand)}" stroke="#555" stroke-width="3"/>`;
    case 'net': return `<path d="M${item.x} ${GROUND}V${item.top}" stroke="#666" stroke-width="3"/><path d="M${item.x} ${item.top}v${item.h || 30}" stroke="#bbb" stroke-width="8" stroke-dasharray="2 3"/>`;
    case 'blocks': return `<path d="M${r1(J.N.toe[0] - 12)} ${GROUND}l10 -14l6 14zM${r1(J.F.toe[0] - 12)} ${GROUND}l10 -14l6 14z" fill="#6d6d6d"/>`;
    case 'bed': return `<path d="M20 ${GROUND}h220" stroke="#333" stroke-width="5"/><path d="M30 ${GROUND}l-8 18M230 ${GROUND}l8 18" stroke="#777" stroke-width="4"/>`;
    case 'table': return `<path d="M${item.x} ${item.y}h90M${item.x + 8} ${item.y}v${GROUND - item.y}M${item.x + 82} ${item.y}v${GROUND - item.y}" stroke="#2c5d8a" stroke-width="5"/>`;
    case 'line': return `<path d="${item.d}" stroke="${item.colour || '#9b432f'}" stroke-width="${item.width || 2}" stroke-dasharray="${item.dash || '5 5'}" fill="none"/>`;
    default: return '';
  }
}

// Returns the inner SVG markup for one pose with its props.
export function figure(pose, props = []) {
  const J = joints(pose);
  const back = props.filter(item => !item.front).map(item => prop(J, item)).join('');
  const front = props.filter(item => item.front).map(item => prop(J, item)).join('');
  const ground = props.some(item => item.noGround) ? '' : `<path d="M0 ${GROUND + 4}H${W}" stroke="#c8d3c4" stroke-width="2"/>`;
  return ground + back + `<g class="tq-body" stroke-linecap="round" fill="none">` +
    arm(J, 'F', '#8fb3a0') + limbs(J, 'F', '#8fb3a0') + trunk(J, '#2c5a47') +
    seg(J.sho, J.neck, 11, 'head', '#2c5a47') +
    `<circle data-part="head" cx="${r1(J.head[0])}" cy="${r1(J.head[1])}" r="${L.head}" fill="#2c5a47"/>` +
    limbs(J, 'N', '#1c4436') + arm(J, 'N', '#1c4436') + `</g>` + front;
}

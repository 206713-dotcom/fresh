import { Check, Heart, Leaf, List, Sun, Users, Wind } from 'lucide-react';

const themes = [
  { x: 160, y: 29, icon: Wind, warm: false },
  { x: 256, y: 76, icon: Heart, warm: true },
  { x: 283, y: 177, icon: Leaf, warm: false },
  { x: 225, y: 273, icon: List, warm: false },
  { x: 95, y: 273, icon: Check, warm: false },
  { x: 37, y: 177, icon: Sun, warm: true },
  { x: 64, y: 76, icon: Users, warm: false },
];

export default function ToolkitBalanceIllustration() {
  return (
    <svg className="toolkit-balance" viewBox="0 0 320 320" role="img" aria-label="A calm seated figure surrounded by tools for wellbeing">
      <defs>
        <linearGradient id="balance-person" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-sage-200)" />
          <stop offset="1" stopColor="var(--color-slate-blue-300)" />
        </linearGradient>
      </defs>
      <circle className="balance-orbit" cx="160" cy="160" r="132" />
      <circle className="balance-halo" cx="160" cy="166" r="96" />
      <path className="balance-orbit balance-inner" d="M52 160 C81 105 112 84 160 84 C208 84 239 105 268 160 C239 215 208 236 160 236 C112 236 81 215 52 160 Z" />
      <g className="balance-person">
        <circle cx="160" cy="126" r="22" fill="url(#balance-person)" />
        <path fill="url(#balance-person)" d="M131 159 C137 143 183 143 189 159 L203 220 L117 220 Z" />
        <path className="balance-limb" d="M135 165 C117 177 108 194 93 205 C81 214 68 213 58 205 M185 165 C203 177 212 194 227 205 C239 214 252 213 262 205 M128 207 C108 222 89 231 65 230 C82 250 117 257 160 232 M192 207 C212 222 231 231 255 230 C238 250 203 257 160 232" />
        <circle className="balance-hand" cx="56" cy="205" r="5" />
        <circle className="balance-hand" cx="264" cy="205" r="5" />
        <path className="balance-smile" d="M149 130 C155 136 165 136 171 130" />
      </g>
      {themes.map(({ x, y, icon: Icon, warm }, index) => (
        <g key={x + ':' + y} className={`balance-node ${warm ? 'balance-node-warm' : ''}`} transform={`translate(${x} ${y})`}>
          <circle r="28" />
          <Icon x={-17} y={-17} width={34} height={34} strokeWidth={1.8} fill={index === 1 ? 'currentColor' : 'none'} />
        </g>
      ))}
      <ellipse className="balance-base" cx="160" cy="292" rx="70" ry="10" />
      <ellipse className="balance-base" cx="160" cy="292" rx="38" ry="5" />
    </svg>
  );
}

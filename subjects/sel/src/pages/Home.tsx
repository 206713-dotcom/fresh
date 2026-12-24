import { useEffect, useRef } from 'react';
import { ArrowRight, BookOpen, Wrench, MapPin, Wind, Leaf, Heart, Users, Star, MessageCircle } from 'lucide-react';
import Disclaimer from '../components/Disclaimer';

interface HomeProps {
  onNavigate: (page: string) => void;
}

const topics = [
  {
    title: 'Anxiety',
    emoji: '🌿',
    desc: 'Understanding generalized anxiety, panic attacks, and social anxiety — with grounding tools you can use right now.',
    page: 'anxiety',
    color: 'bg-sage-50 border-sage-200 hover:border-sage-400',
    tag: 'Most visited',
  },
  {
    title: 'Depression',
    emoji: '🌒',
    desc: 'What depression feels like day-to-day, common myths, and gentle strategies for low-energy days.',
    page: 'topics',
    color: 'bg-slate-blue-50 border-slate-blue-200 hover:border-slate-blue-400',
    tag: null,
  },
  {
    title: 'Burnout',
    emoji: '🕯️',
    desc: 'Recognizing when exhaustion has become chronic and how to begin recovering at your own pace.',
    page: 'topics',
    color: 'bg-warm-50 border-warm-200 hover:border-warm-400',
    tag: null,
  },
  {
    title: 'OCD',
    emoji: '🔄',
    desc: 'Separating fact from pop-culture myth, and understanding what living with OCD actually looks like.',
    page: 'topics',
    color: 'bg-sage-50 border-sage-200 hover:border-sage-400',
    tag: null,
  },
];

const coping = [
  {
    icon: Wind,
    title: 'Box Breathing',
    desc: 'A 4-count breathing cycle that calms the nervous system in under two minutes.',
  },
  {
    icon: Leaf,
    title: '5-4-3-2-1 Grounding',
    desc: 'Anchor yourself to the present moment through your five senses.',
  },
  {
    icon: Heart,
    title: 'Mood Tracker',
    desc: 'A printable daily log to spot patterns in your emotional landscape over time.',
  },
  {
    icon: Users,
    title: 'Supporting Others',
    desc: 'How to show up for a friend or family member without saying the wrong thing.',
  },
];

const mentalHealthStats = [
  { id: 'annual-prevalence', value: '1 in 5', label: 'adults experience mental illness each year' },
  { id: 'early-onset', value: '50%+', label: 'of conditions begin before age 14' },
  { id: 'treatment-gap-stigma', value: '75%', label: 'go untreated due to stigma or access' },
  { id: 'treatment-gap-global', value: '75%', label: 'of people with conditions never receive treatment' },
];

function OpenMindIllustration() {
  return (
    <svg className="open-mind-illustration" viewBox="0 0 440 400" role="img" aria-label="An open mind with butterflies gently emerging">
      <defs>
        <linearGradient id="mind-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-slate-blue-300)" />
          <stop offset=".55" stopColor="var(--color-slate-blue-400)" />
          <stop offset="1" stopColor="var(--color-sage-400)" />
        </linearGradient>
        <linearGradient id="brain-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-warm-200)" />
          <stop offset="1" stopColor="var(--color-slate-blue-200)" />
        </linearGradient>
      </defs>

      <path className="mind-sun-ring" d="M76 151 C94 66 181 22 267 45 C350 67 393 148 369 226" />
      <path
        className="mind-silhouette"
        d="M130 91 C118 108 115 124 117 139 C119 148 116 155 110 162 L95 180 C91 185 94 189 100 190 L110 192 C113 193 114 196 111 199 L107 203 C105 205 106 208 110 209 C107 212 108 215 112 217 L117 219 C121 221 118 227 120 234 C123 245 134 249 148 249 L167 249 C177 249 183 257 185 268 C189 292 177 319 153 337 H360 C350 315 330 302 308 291 C288 281 281 264 283 245 C285 222 296 205 307 187 C325 158 330 124 307 94 C264 113 174 115 130 91 Z"
      />
      <path className="mind-opening" d="M128 91 C168 118 274 117 324 91" />
      <path
        className="mind-brain"
        fill="url(#brain-fill)"
        d="M142 88 C145 71 160 62 176 65 C182 49 204 45 216 57 C229 40 255 44 263 61 C280 53 299 66 299 84 C282 100 159 102 142 88 Z"
      />
      <path className="mind-brain-line" d="M164 83 C164 71 177 68 185 74 M203 88 C197 76 204 65 216 65 M239 87 C234 72 248 65 259 72 M278 86 C284 76 278 68 270 65" />

      <path className="mind-garden-stems" d="M168 100 C155 82 152 69 151 57 M235 96 C248 82 263 76 276 72 M288 98 C306 91 322 93 335 101 M188 91 C185 64 177 43 183 24 M247 88 C267 69 288 46 293 22 M155 97 C137 88 124 79 117 76 M296 104 C319 111 344 121 357 137" />
      {[
        { x: 151, y: 54, scale: .8, color: 'var(--color-warm-200)' },
        { x: 276, y: 70, scale: .7, color: 'var(--color-sage-200)' },
        { x: 335, y: 102, scale: .55, color: 'var(--color-slate-blue-200)' },
        { x: 183, y: 24, scale: .5, color: 'var(--color-slate-blue-200)' },
        { x: 293, y: 22, scale: .55, color: 'var(--color-warm-300)' },
        { x: 117, y: 76, scale: .42, color: 'var(--color-sage-200)' },
        { x: 357, y: 137, scale: .45, color: 'var(--color-warm-200)' },
      ].map(({ x, y, scale, color }) => (
        <g className="mind-garden-flower" key={x} transform={`translate(${x} ${y}) scale(${scale})`} fill={color}>
          <ellipse cy="-12" rx="6" ry="10" />
          <ellipse cy="12" rx="6" ry="10" />
          <ellipse cx="-12" rx="10" ry="6" />
          <ellipse cx="12" rx="10" ry="6" />
          <ellipse cy="-12" rx="6" ry="10" transform="rotate(45)" />
          <ellipse cy="12" rx="6" ry="10" transform="rotate(45)" />
          <ellipse cx="-12" rx="10" ry="6" transform="rotate(45)" />
          <ellipse cx="12" rx="10" ry="6" transform="rotate(45)" />
          <circle r="5" fill="var(--color-warm-400)" />
        </g>
      ))}
      <path className="mind-garden-leaves" d="M159 78 C141 78 138 66 145 64 C155 62 162 71 159 78 Z M252 84 C247 68 258 61 262 67 C266 75 260 82 252 84 Z M309 94 C314 81 325 82 325 89 C324 97 316 99 309 94 Z" />

      <g className="mind-butterfly mind-butterfly-one" transform="translate(221 22) rotate(-8)">
        <path d="M0 10 C-18 -8 -31 2 -19 18 C-9 29 -2 21 0 14 C2 21 9 29 19 18 C31 2 18 -8 0 10 Z" />
        <path d="M0 8 V23" />
      </g>
      <g className="mind-butterfly mind-butterfly-two" transform="translate(319 49) rotate(20) scale(.7)">
        <path d="M0 10 C-18 -8 -31 2 -19 18 C-9 29 -2 21 0 14 C2 21 9 29 19 18 C31 2 18 -8 0 10 Z" />
        <path d="M0 8 V23" />
      </g>
      <g className="mind-butterfly mind-butterfly-three" transform="translate(113 48) rotate(-25) scale(.55)">
        <path d="M0 10 C-18 -8 -31 2 -19 18 C-9 29 -2 21 0 14 C2 21 9 29 19 18 C31 2 18 -8 0 10 Z" />
        <path d="M0 8 V23" />
      </g>
      {[
        { x: 251, y: 38, scale: .38, angle: 16 },
        { x: 350, y: 66, scale: .48, angle: 24 },
        { x: 87, y: 98, scale: .4, angle: -22 },
        { x: 315, y: 142, scale: .33, angle: 12 },
      ].map(({ x, y, scale, angle }, index) => (
        <g className={`mind-butterfly mind-butterfly-extra-${index}`} key={x} transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
          <path d="M0 10 C-18 -8 -31 2 -19 18 C-9 29 -2 21 0 14 C2 21 9 29 19 18 C31 2 18 -8 0 10 Z" />
          <path d="M0 8 V23" />
        </g>
      ))}

      <path className="mind-growth-line" d="M189 79 C180 52 178 36 184 18 M248 76 C264 52 272 32 269 13 M289 83 C316 75 334 63 346 46" />
      <circle className="mind-growth-dot" cx="184" cy="17" r="4" />
      <circle className="mind-growth-dot" cx="269" cy="13" r="4" />
      <circle className="mind-growth-dot" cx="346" cy="46" r="4" />
    </svg>
  );
}

const butterflies = [
  { left: '8%', top: '8rem', drift: 0.12, sway: 18, scale: 0.72 },
  { left: '22%', top: '15rem', drift: 0.38, sway: 25, scale: 0.54 },
  { left: '44%', top: '9rem', drift: 0.64, sway: 20, scale: 0.66 },
  { left: '62%', top: '17rem', drift: 0.88, sway: 32, scale: 0.5 },
  { left: '78%', top: '7rem', drift: 1.04, sway: 22, scale: 0.76 },
  { left: '89%', top: '19rem', drift: 1.22, sway: 28, scale: 0.58 },
  { left: '34%', top: '21rem', drift: 1.42, sway: 35, scale: 0.46 },
];

function ScrollButterflies() {
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const field = fieldRef.current;
    if (!field || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const elements = Array.from(field.querySelectorAll<HTMLElement>('.scroll-butterfly'));
    let frame = 0;

    const update = () => {
      const scroll = window.scrollY;
      elements.forEach((element, index) => {
        const butterfly = butterflies[index];
        const x = Math.sin(scroll * 0.003 + index * 1.7) * butterfly.sway;
        const y = scroll * butterfly.drift;
        const rotation = Math.sin(scroll * 0.004 + index) * 12;
        element.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotation}deg) scale(${butterfly.scale})`;
      });
      frame = 0;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={fieldRef} className="butterfly-field" aria-hidden="true">
      {butterflies.map((butterfly, index) => (
        <span className="scroll-butterfly" key={index} style={{ left: butterfly.left, top: butterfly.top }}>
          <span className="butterfly-wing butterfly-wing-left" />
          <span className="butterfly-body" />
          <span className="butterfly-wing butterfly-wing-right" />
        </span>
      ))}
    </div>
  );
}

export default function Home({ onNavigate }: HomeProps) {
  const handleNav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="home-page">
      <ScrollButterflies />
      {/* Hero */}
      <section className="home-hero relative overflow-hidden">
        <div className="relative max-w-6xl mx-auto px-4 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-white/70 border border-sage-200 rounded-full px-3 py-1 text-xs font-semibold text-sage-700 mb-6 tracking-wide shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-sage-400 animate-pulse inline-block" aria-hidden="true" />
              Free · No sign-up · Always available
            </div>
            <h1 className="text-4xl lg:text-5xl font-display font-bold leading-tight text-slate-blue-900 mb-5">
              You don't have to<br />
              <em className="text-sage-600 not-italic">figure this out alone.</em>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-lg mb-8">
              MindBridge is a compassionate, judgment-free space to learn about mental health, build coping skills,
              and find real support — wherever you are in your journey.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => handleNav('anxiety')}
                className="button-shimmer inline-flex items-center gap-2 bg-slate-blue-600 text-white font-semibold px-5 py-3 rounded-xl hover:bg-slate-blue-700 hover:-translate-y-0.5 transition-all text-sm shadow-lg"
              >
                Start with Anxiety Guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                onClick={() => handleNav('help')}
                className="inline-flex items-center gap-2 border border-sage-200 bg-white/75 text-sage-800 font-semibold px-5 py-3 rounded-xl hover:bg-white hover:-translate-y-0.5 transition-all text-sm shadow-sm"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" /> Talk to a teacher
              </button>
            </div>
          </div>

          {/* Open mind illustration */}
          <div className="hidden lg:flex items-center justify-center" aria-hidden="true">
            <OpenMindIllustration />
          </div>
        </div>

        {/* Stats row */}
        <div className="home-stats relative border-t border-white/70 bg-white/45 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-4 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {mentalHealthStats.map(({ id, value, label }) => (
              <div key={id} className="text-center">
                <div className="text-2xl font-display font-bold text-slate-blue-700">{value}</div>
                <div className="text-xs text-slate-500 mt-0.5 leading-snug">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="max-w-6xl mx-auto px-4 mt-8">
        <Disclaimer />
      </div>

      {/* Topics */}
      <section className="max-w-6xl mx-auto px-4 py-16" aria-labelledby="topics-heading">
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="w-5 h-5 text-sage-500" aria-hidden="true" />
            <span className="text-xs font-semibold text-sage-600 tracking-widest uppercase">Educational Hub</span>
          </div>
          <h2 id="topics-heading" className="text-3xl font-display font-bold text-sage-900">
            Understand what you're experiencing
          </h2>
          <p className="text-slate-600 mt-2 max-w-xl leading-relaxed">
            Plain-language guides written with compassion — not clinical distance. Each one covers symptoms,
            busted myths, and immediate coping tools.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {topics.map(({ title, emoji, desc, page, color, tag }) => (
            <button
              key={title}
              onClick={() => handleNav(page)}
              className={`soft-card group relative text-left border-2 rounded-2xl p-5 ${color} cursor-pointer`}
            >
              {tag && (
                <span className="absolute -top-2.5 left-4 bg-sage-500 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3" fill="currentColor" aria-hidden="true" /> {tag}
                </span>
              )}
              <div className="text-3xl mb-3" aria-hidden="true">{emoji}</div>
              <h3 className="font-display font-semibold text-lg text-sage-900 mb-2">{title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">{desc}</p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-sage-600 group-hover:gap-2 transition-all">
                Read guide <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Coping Toolkit */}
      <section className="bg-gradient-to-br from-slate-blue-50 via-white to-sage-50 border-y border-slate-blue-100 py-16" aria-labelledby="toolkit-heading">
        <div className="max-w-6xl mx-auto px-4">
          <div className="mb-10 grid lg:grid-cols-2 gap-8 items-end">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Wrench className="w-5 h-5 text-slate-blue-500" aria-hidden="true" />
                <span className="text-xs font-semibold text-slate-blue-600 tracking-widest uppercase">Coping Toolkit</span>
              </div>
              <h2 id="toolkit-heading" className="text-3xl font-display font-bold text-slate-blue-900">
                Practical tools for real days
              </h2>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Strategies you can use right now — no appointment required, no sign-up, no pressure.
              Printable worksheets, breathing exercises, and scripts for hard conversations.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {coping.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="soft-card bg-white/90 border border-slate-blue-100 rounded-2xl p-5"
              >
                <div className="w-10 h-10 bg-slate-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-slate-blue-600" aria-hidden="true" />
                </div>
                <h3 className="font-display font-semibold text-slate-blue-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => handleNav('toolkit')}
              className="button-shimmer inline-flex items-center gap-2 bg-slate-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-slate-blue-700 hover:-translate-y-0.5 transition-all shadow-lg"
            >
              Explore the full toolkit <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Help Directory */}
      <section className="max-w-6xl mx-auto px-4 py-16" aria-labelledby="help-heading">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-5 h-5 text-warm-500" aria-hidden="true" />
              <span className="text-xs font-semibold text-warm-600 tracking-widest uppercase">Help Directory</span>
            </div>
            <h2 id="help-heading" className="text-3xl font-display font-bold text-sage-900 mb-4">
              Finding the right support doesn't have to feel overwhelming.
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Start with someone you already know. Our school support guide helps you talk to a trusted teacher
              or contact a child protection officer, with clear next steps and no pressure to explain everything at once.
            </p>
            <button
              onClick={() => handleNav('help')}
              className="inline-flex items-center gap-2 bg-warm-400 text-white font-semibold px-6 py-3 rounded-xl hover:bg-warm-500 transition-colors"
            >
              See school support <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'A teacher', full: 'Choose someone you trust', color: 'bg-sage-50 border-sage-200' },
              { label: 'Ms Emma Dempsey', full: 'Child protection officer', color: 'bg-slate-blue-50 border-slate-blue-200' },
              { label: 'Stephen Blaylock', full: 'Child protection officer', color: 'bg-warm-50 border-warm-200' },
              { label: 'Start small', full: 'You do not need perfect words', color: 'bg-sage-50 border-sage-200' },
            ].map(({ label, full, color }) => (
              <div key={label} className={`border rounded-xl p-4 ${color}`}>
                <div className="font-display font-bold text-sage-800 text-lg">{label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{full}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-sage-900 text-sage-300 py-12 mt-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-sage-500 rounded-full flex items-center justify-center">
                <Heart className="w-3.5 h-3.5 text-white" fill="currentColor" aria-hidden="true" />
              </div>
              <span className="font-display font-semibold text-white">MindBridge</span>
            </div>
            <p className="text-xs text-center text-sage-500 max-w-md">
              MindBridge is an educational resource and peer support hub. It is not a medical service and does not provide diagnosis or treatment.
            </p>
            <div className="text-xs text-sage-600">© 2026 MindBridge</div>
          </div>
          <div className="border-t border-sage-800 pt-6 text-center">
            <p className="text-xs text-sage-600">
              MindBridge is a peer support and educational resource. It does not provide medical advice or diagnosis.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

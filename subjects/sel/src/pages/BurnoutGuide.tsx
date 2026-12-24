import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, XCircle, ChevronDown, ChevronUp } from 'lucide-react';
import Disclaimer from '../components/Disclaimer';
import InteractiveScenario from '../components/InteractiveScenario';

interface Props { onNavigate: (p: string) => void; }

const stages = [
  { phase: 'Honeymoon', desc: 'High energy and enthusiasm. Stress exists but feels manageable. Overcommitment begins quietly.', color: 'bg-sage-100 border-sage-300 text-sage-800' },
  { phase: 'Stress onset', desc: 'Occasional fatigue, irritability, and difficulty concentrating. Coping starts to feel effortful.', color: 'bg-warm-100 border-warm-300 text-warm-800' },
  { phase: 'Chronic stress', desc: 'Persistent exhaustion, cynicism, and detachment. Productivity drops. Physical symptoms emerge.', color: 'bg-orange-100 border-orange-300 text-orange-800' },
  { phase: 'Burnout', desc: 'Complete depletion — emotional, mental, physical. Sense of failure and emptiness. Disengagement.', color: 'bg-rose-100 border-rose-300 text-rose-800' },
  { phase: 'Habitual burnout', desc: 'Burnout becomes embedded in daily life. Associated with depression, anxiety, and physical illness.', color: 'bg-slate-100 border-slate-300 text-slate-700' },
];

const symptoms = [
  { label: 'Exhaustion that sleep doesn\'t fix', category: 'Physical' },
  { label: 'Frequent illness or lowered immunity', category: 'Physical' },
  { label: 'Headaches, muscle tension, digestive issues', category: 'Physical' },
  { label: 'Cynicism or detachment from work or others', category: 'Emotional' },
  { label: 'Feeling like nothing you do matters', category: 'Emotional' },
  { label: 'Reduced sense of accomplishment', category: 'Emotional' },
  { label: 'Difficulty concentrating or making decisions', category: 'Cognitive' },
  { label: 'Forgetfulness, brain fog', category: 'Cognitive' },
  { label: 'Procrastination, missing deadlines', category: 'Behavioral' },
  { label: 'Withdrawing from colleagues, friends, family', category: 'Behavioral' },
  { label: 'Dreading going to work or fulfilling responsibilities', category: 'Behavioral' },
];

const myths = [
  {
    myth: '"Burnout just means you need a vacation."',
    truth: 'A holiday can temporarily relieve burnout symptoms but does not address root causes — chronic overload, lack of autonomy, or values mismatch. Without structural changes, burnout returns quickly after rest.',
  },
  {
    myth: '"Only people in high-pressure careers get burned out."',
    truth: 'Burnout can affect caregivers, parents, students, and anyone in a sustained state of emotional or physical depletion — regardless of the prestige or nature of their role.',
  },
  {
    myth: '"If you loved your work, you wouldn\'t burn out."',
    truth: 'Passion is actually a risk factor for burnout. People who deeply care about their work tend to ignore warning signs longer, take fewer breaks, and struggle more with boundary-setting.',
  },
  {
    myth: '"Burnout means you\'re weak or can\'t handle pressure."',
    truth: 'Burnout is a recognized occupational phenomenon (WHO ICD-11) resulting from chronic unmanaged workplace stress. It reflects systemic and structural factors as much as individual ones.',
  },
];

const recovery = [
  { title: 'Rest without guilt', body: 'Recovery from burnout requires genuine rest — not productive rest, not optimized rest. Allow periods of doing nothing without justifying it. Your nervous system needs recovery time, not more scheduling.' },
  { title: 'Identify and protect your limits', body: 'Burnout often results from a pattern of boundary violations — by yourself or others. Recovery involves identifying where your capacity actually ends and beginning to protect those edges, even imperfectly.' },
  { title: 'Reconnect with what matters', body: 'Burnout erodes your sense of meaning. Gradually reintroduce small activities that are purely for enjoyment or connection — not productivity. Creative hobbies, time in nature, and unstructured social time all help.' },
  { title: 'Address the source', body: 'Where possible, the conditions that created burnout need to change — workload, role clarity, autonomy, or relationship dynamics. Personal recovery strategies are important, but they\'re not enough if the environment remains unchanged.' },
];

function MythCard({ myth, truth }: { myth: string; truth: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-sage-100 rounded-xl overflow-hidden">
      <button className="w-full text-left px-5 py-4 flex items-start justify-between gap-3 bg-white hover:bg-warm-50 transition-colors" onClick={() => setOpen(!open)} aria-expanded={open}>
        <div className="flex items-start gap-3">
          <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm font-medium text-slate-700 italic">{myth}</p>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-warm-400 shrink-0 mt-0.5" /> : <ChevronDown className="w-4 h-4 text-warm-400 shrink-0 mt-0.5" />}
      </button>
      {open && (
        <div className="px-5 py-4 border-t border-warm-100 bg-warm-50 flex items-start gap-3 animate-fade-in">
          <CheckCircle className="w-5 h-5 text-sage-500 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-slate-600 leading-relaxed">{truth}</p>
        </div>
      )}
    </div>
  );
}

export default function BurnoutGuide({ onNavigate }: Props) {
  const categories = [...new Set(symptoms.map(s => s.category))];
  const [active, setActive] = useState<string | null>(null);
  const filtered = active ? symptoms.filter(s => s.category === active) : symptoms;

  return (
    <main className="topic-page topic-theme-burnout max-w-4xl mx-auto px-4 py-10">
      <button onClick={() => { onNavigate('topics'); window.scrollTo({ top: 0 }); }} className="inline-flex items-center gap-1.5 text-sm text-sage-600 hover:text-sage-800 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Topics
      </button>

      <header className="mb-10 animate-fade-in">
        <div className="inline-block bg-warm-100 text-warm-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">Mental Health Topics</div>
        <h1 className="text-4xl lg:text-5xl font-display font-bold text-sage-900 mb-4 leading-tight">
          Understanding <em className="text-warm-500 not-italic">Burnout</em>
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
          Burnout is not a personal failure or a sign that you can't handle life. It's a recognized state of chronic depletion
          caused by sustained stress without adequate recovery. Understanding it is the first step to getting out of it.
        </p>
      </header>

      <div className="space-y-12">
        <Disclaimer />

        <section aria-labelledby="stages-heading">
          <h2 id="stages-heading" className="text-2xl font-display font-bold text-sage-900 mb-4">The 5 stages of burnout</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            Burnout doesn't happen overnight. It progresses through recognizable stages — and the earlier you catch it, the easier recovery becomes.
          </p>
          <div className="space-y-3">
            {stages.map(({ phase, desc, color }, i) => (
              <div key={phase} className={`flex items-start gap-4 border rounded-xl px-5 py-4 ${color}`}>
                <div className="w-7 h-7 rounded-full bg-white/60 flex items-center justify-center font-display font-bold text-sm shrink-0">{i + 1}</div>
                <div>
                  <div className="font-semibold mb-0.5">{phase}</div>
                  <p className="text-sm opacity-80 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="symptoms-heading">
          <h2 id="symptoms-heading" className="text-2xl font-display font-bold text-sage-900 mb-4">Signs of burnout</h2>
          <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Filter by category">
            <button onClick={() => setActive(null)} className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${active === null ? 'bg-warm-500 text-white' : 'bg-warm-100 text-warm-700 hover:bg-warm-200'}`}>All</button>
            {categories.map(cat => (
              <button key={cat} onClick={() => setActive(active === cat ? null : cat)} aria-pressed={active === cat}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${active === cat ? 'bg-warm-500 text-white' : 'bg-warm-100 text-warm-700 hover:bg-warm-200'}`}>{cat}</button>
            ))}
          </div>
          <ul className="grid sm:grid-cols-2 gap-2">
            {filtered.map(({ label, category }) => (
              <li key={label} className="flex items-start gap-2.5 bg-white border border-warm-100 rounded-xl px-4 py-3">
                <CheckCircle className="w-4 h-4 text-warm-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="text-sm text-slate-700">{label}</span>
                  <span className="ml-2 text-xs text-warm-600 bg-warm-50 px-1.5 py-0.5 rounded-full">{category}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="myths-heading">
          <h2 id="myths-heading" className="text-2xl font-display font-bold text-sage-900 mb-2">Common myths about burnout</h2>
          <p className="text-slate-600 mb-6 leading-relaxed">These misconceptions often prevent people from taking burnout seriously until it becomes severe.</p>
          <div className="space-y-3">{myths.map((m, i) => <MythCard key={i} {...m} />)}</div>
        </section>

        <section aria-labelledby="recovery-heading">
          <h2 id="recovery-heading" className="text-2xl font-display font-bold text-sage-900 mb-2">Recovery strategies</h2>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Recovering from burnout is not a quick process. It takes weeks to months of consistent, intentional change.
            These strategies form a foundation.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {recovery.map(({ title, body }) => (
              <div key={title} className="bg-white border border-warm-100 rounded-2xl p-5">
                <h3 className="font-display font-semibold text-warm-800 mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <InteractiveScenario topic="burnout" />

        <section aria-labelledby="seek-heading" className="bg-warm-50 border border-warm-200 rounded-2xl p-6 lg:p-8">
          <h2 id="seek-heading" className="text-2xl font-display font-bold text-sage-900 mb-3">When to reach out for professional support</h2>
          <p className="text-slate-600 leading-relaxed mb-5">Burnout that overlaps with depression or anxiety often requires professional help. Consider reaching out if you:</p>
          <ul className="space-y-2 mb-6">
            {['Can\'t function at work or at home even after rest', 'Feel hopeless, numb, or disconnected most of the time', 'Are experiencing physical symptoms like chest pain or chronic illness', 'Have tried self-help strategies without improvement over several weeks'].map(item => (
              <li key={item} className="flex items-start gap-2.5">
                <ArrowRight className="w-4 h-4 text-warm-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm text-slate-600">{item}</span>
              </li>
            ))}
          </ul>
          <button onClick={() => { onNavigate('help'); window.scrollTo({ top: 0 }); }} className="inline-flex items-center gap-2 bg-warm-400 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-warm-500 transition-colors text-sm">
            Talk to a teacher <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </section>
      </div>
    </main>
  );
}

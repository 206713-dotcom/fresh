import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, XCircle, ChevronDown, ChevronUp } from 'lucide-react';
import Disclaimer from '../components/Disclaimer';
import InteractiveScenario from '../components/InteractiveScenario';

interface Props { onNavigate: (p: string) => void; }

const symptoms = [
  { label: 'Persistent low or empty mood, most of the day', category: 'Emotional' },
  { label: 'Loss of interest or pleasure in activities once enjoyed', category: 'Emotional' },
  { label: 'Feelings of worthlessness or excessive guilt', category: 'Emotional' },
  { label: 'Fatigue or loss of energy nearly every day', category: 'Physical' },
  { label: 'Changes in sleep — insomnia or sleeping too much', category: 'Physical' },
  { label: 'Changes in appetite or weight (up or down)', category: 'Physical' },
  { label: 'Difficulty thinking, concentrating, or making decisions', category: 'Cognitive' },
  { label: 'Moving or speaking more slowly than usual', category: 'Physical' },
  { label: 'Withdrawing from friends, family, or social activities', category: 'Behavioral' },
  { label: 'Neglecting responsibilities or personal care', category: 'Behavioral' },
  { label: 'Feelings of hopelessness about the future', category: 'Emotional' },
];

const myths = [
  {
    myth: '"Depression is just sadness. Everyone feels sad sometimes."',
    truth: 'Clinical depression is a medical condition that changes brain chemistry and function. It\'s not a mood — it\'s a persistent state that impairs daily life, often including physical symptoms like fatigue and sleep disruption.',
  },
  {
    myth: '"You can snap out of it if you just try harder."',
    truth: 'Depression is not a choice or a character flaw. Telling someone to "try harder" is like telling someone with a broken leg to walk it off. It requires real treatment, not willpower.',
  },
  {
    myth: '"Depression only happens to people with difficult lives."',
    truth: 'Depression can affect anyone regardless of external circumstances. People with objectively good lives can still develop depression due to genetics, neurochemistry, trauma history, or stress accumulation.',
  },
  {
    myth: '"Antidepressants will change who you are."',
    truth: 'When prescribed appropriately, antidepressants work to restore function, not alter personality. Many people describe feeling "more like themselves" after treatment, not less.',
  },
];

const coping = [
  {
    title: 'Behavioral Activation',
    body: 'Depression shrinks your world. Behavioral activation works against this by scheduling small, achievable activities — even ones that don\'t feel appealing yet. Engagement often comes after action, not before. Start with a 5-minute walk, making one cup of tea, or texting one person.',
  },
  {
    title: 'Opposite Action',
    body: 'Depression tells you to isolate, stay in bed, and avoid. Opposite action means gently doing the opposite of what the depression urges — not forcefully, but with intention. It directly weakens the emotional cycle that depression feeds on.',
  },
  {
    title: 'Routine as an Anchor',
    body: 'Even a loose daily structure (wake time, meals, a brief outdoor moment) keeps depression from fully collapsing your day. You don\'t need a rigid schedule — just two or three anchor points that provide a sense of continuity.',
  },
  {
    title: 'Track small wins',
    body: 'Depression distorts perception, making every day feel like failure. Keeping a brief log of things you did — no matter how small — counteracts this distortion. Getting dressed, eating something, replying to a message: these count.',
  },
];

function MythCard({ myth, truth }: { myth: string; truth: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-sage-100 rounded-xl overflow-hidden">
      <button className="w-full text-left px-5 py-4 flex items-start justify-between gap-3 bg-white hover:bg-sage-50 transition-colors" onClick={() => setOpen(!open)} aria-expanded={open}>
        <div className="flex items-start gap-3">
          <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm font-medium text-slate-700 italic">{myth}</p>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-sage-400 shrink-0 mt-0.5" /> : <ChevronDown className="w-4 h-4 text-sage-400 shrink-0 mt-0.5" />}
      </button>
      {open && (
        <div className="px-5 py-4 border-t border-sage-100 bg-sage-50 flex items-start gap-3 animate-fade-in">
          <CheckCircle className="w-5 h-5 text-sage-500 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-slate-600 leading-relaxed">{truth}</p>
        </div>
      )}
    </div>
  );
}

export default function DepressionGuide({ onNavigate }: Props) {
  const categories = [...new Set(symptoms.map(s => s.category))];
  const [active, setActive] = useState<string | null>(null);
  const filtered = active ? symptoms.filter(s => s.category === active) : symptoms;

  return (
    <main className="topic-page topic-theme-depression max-w-4xl mx-auto px-4 py-10">
      <button onClick={() => { onNavigate('topics'); window.scrollTo({ top: 0 }); }} className="inline-flex items-center gap-1.5 text-sm text-sage-600 hover:text-sage-800 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Topics
      </button>

      <header className="mb-10 animate-fade-in">
        <div className="inline-block bg-slate-blue-100 text-slate-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">Mental Health Topics</div>
        <h1 className="text-4xl lg:text-5xl font-display font-bold text-sage-900 mb-4 leading-tight">
          Understanding <em className="text-slate-blue-500 not-italic">Depression</em>
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
          Depression is one of the most common — and most misunderstood — mental health conditions in the world.
          It goes far beyond sadness, affecting energy, thinking, sleep, and daily function. This guide explains what it actually looks and feels like.
        </p>
      </header>

      <div className="space-y-12">
        <Disclaimer />

        <section aria-labelledby="what-heading">
          <h2 id="what-heading" className="text-2xl font-display font-bold text-sage-900 mb-4">What depression feels like day-to-day</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Depression is often described as numbness more than sadness — a fog that makes everything feel distant, effortful, and meaningless.
            It shows up across physical, emotional, cognitive, and behavioral dimensions simultaneously.
          </p>
          <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Filter by category">
            <button onClick={() => setActive(null)} className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${active === null ? 'bg-slate-blue-500 text-white' : 'bg-slate-blue-100 text-slate-blue-700 hover:bg-slate-blue-200'}`}>All</button>
            {categories.map(cat => (
              <button key={cat} onClick={() => setActive(active === cat ? null : cat)} aria-pressed={active === cat}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${active === cat ? 'bg-slate-blue-500 text-white' : 'bg-slate-blue-100 text-slate-blue-700 hover:bg-slate-blue-200'}`}>{cat}</button>
            ))}
          </div>
          <ul className="grid sm:grid-cols-2 gap-2">
            {filtered.map(({ label, category }) => (
              <li key={label} className="flex items-start gap-2.5 bg-white border border-slate-blue-100 rounded-xl px-4 py-3">
                <CheckCircle className="w-4 h-4 text-slate-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="text-sm text-slate-700">{label}</span>
                  <span className="ml-2 text-xs text-slate-blue-500 bg-slate-blue-50 px-1.5 py-0.5 rounded-full">{category}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 bg-slate-blue-50 border border-slate-blue-100 rounded-xl px-5 py-4">
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>Depression looks different in different people.</strong> Some cry frequently; others feel nothing at all.
              Some sleep constantly; others can't sleep at all. There is no single "right" presentation.
            </p>
          </div>
        </section>

        <section aria-labelledby="myths-heading">
          <h2 id="myths-heading" className="text-2xl font-display font-bold text-sage-900 mb-2">Common myths — and what's true</h2>
          <p className="text-slate-600 mb-6 leading-relaxed">Misconceptions about depression cause real harm by delaying help and increasing shame. Tap each to read the truth.</p>
          <div className="space-y-3">{myths.map((m, i) => <MythCard key={i} {...m} />)}</div>
        </section>

        <section aria-labelledby="coping-heading">
          <h2 id="coping-heading" className="text-2xl font-display font-bold text-sage-900 mb-2">Coping strategies for depression</h2>
          <p className="text-slate-600 mb-6 leading-relaxed">
            These strategies are drawn from evidence-based treatments like CBT and Behavioral Activation therapy.
            They won't replace professional care, but can provide meaningful relief — especially on low days.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {coping.map(({ title, body }) => (
              <div key={title} className="bg-white border border-slate-blue-100 rounded-2xl p-5">
                <h3 className="font-display font-semibold text-slate-blue-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <InteractiveScenario topic="depression" />

        <section aria-labelledby="seek-heading" className="bg-warm-50 border border-warm-200 rounded-2xl p-6 lg:p-8">
          <h2 id="seek-heading" className="text-2xl font-display font-bold text-sage-900 mb-3">When to reach out for professional support</h2>
          <p className="text-slate-600 leading-relaxed mb-5">Consider speaking to a doctor or therapist if depression:</p>
          <ul className="space-y-2 mb-6">
            {['Has lasted more than two weeks', 'Is significantly affecting work, relationships, or self-care', 'Includes feelings of hopelessness or worthlessness', 'Involves thoughts of death or self-harm'].map(item => (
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

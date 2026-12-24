import { useState } from 'react';
import { ArrowLeft, Wind, Eye, Hand, Ear, Coffee, Smile, CheckCircle, XCircle, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import Disclaimer from '../components/Disclaimer';
import InteractiveScenario from '../components/InteractiveScenario';

interface AnxietyGuideProps {
  onNavigate: (page: string) => void;
}

const myths = [
  {
    myth: '"Anxiety just means you\'re nervous or overthinking. Everyone gets anxious."',
    truth: 'Clinical anxiety is a persistent, often physical condition that significantly impairs daily life — not ordinary worry. The difference is duration, intensity, and the way it interferes with functioning.',
  },
  {
    myth: '"You should just push through it and stay busy."',
    truth: 'Avoidance and distraction can temporarily reduce discomfort, but evidence shows that gradual, supported exposure — not suppression — leads to lasting relief. Pushing through without support can reinforce fear.',
  },
  {
    myth: '"Anxiety medication will change your personality or make you dependent."',
    truth: 'When prescribed appropriately, anxiety medications help restore balance without altering identity. Dependency concerns are medication-specific; most modern options are non-habit-forming.',
  },
  {
    myth: '"If I talk about my anxiety, I\'ll make it worse."',
    truth: 'Research consistently shows that naming and discussing anxiety reduces its power. Suppression tends to amplify distress over time.',
  },
];

const symptoms = [
  { label: 'Racing or unwanted thoughts', category: 'Cognitive' },
  { label: 'Excessive worry about everyday situations', category: 'Cognitive' },
  { label: 'Difficulty concentrating', category: 'Cognitive' },
  { label: 'Rapid heartbeat or palpitations', category: 'Physical' },
  { label: 'Muscle tension or headaches', category: 'Physical' },
  { label: 'Shortness of breath', category: 'Physical' },
  { label: 'Sweating or trembling', category: 'Physical' },
  { label: 'Avoiding situations that trigger worry', category: 'Behavioral' },
  { label: 'Reassurance-seeking behavior', category: 'Behavioral' },
  { label: 'Irritability or restlessness', category: 'Emotional' },
  { label: 'A sense of dread or impending doom', category: 'Emotional' },
];

const grounding54321 = [
  { sense: '5 Things you can SEE', icon: Eye, color: 'bg-sage-100 text-sage-700', examples: 'A lamp, your hands, a shadow on the wall, a tree outside, the texture of a rug.' },
  { sense: '4 Things you can TOUCH', icon: Hand, color: 'bg-slate-blue-100 text-slate-blue-700', examples: 'Feel your feet on the floor. Press your fingertips together. Hold a cool glass of water.' },
  { sense: '3 Things you can HEAR', icon: Ear, color: 'bg-warm-100 text-warm-700', examples: 'Traffic outside, your own breath, a fan, birds, the hum of a fridge.' },
  { sense: '2 Things you can SMELL', icon: Coffee, color: 'bg-sage-100 text-sage-700', examples: 'Coffee, fresh air from a window, lotion on your skin, a candle.' },
  { sense: '1 Thing you can TASTE', icon: Smile, color: 'bg-slate-blue-100 text-slate-blue-700', examples: 'A sip of water, the faint taste in your mouth, a piece of gum.' },
];

const boxBreathingSteps = [
  { step: 'Inhale', count: 4, color: 'bg-sage-500', desc: 'Breathe in slowly through your nose for 4 counts.' },
  { step: 'Hold', count: 4, color: 'bg-sage-400', desc: 'Hold your breath — lungs full — for 4 counts.' },
  { step: 'Exhale', count: 4, color: 'bg-slate-blue-500', desc: 'Breathe out slowly through your mouth for 4 counts.' },
  { step: 'Hold', count: 4, color: 'bg-slate-blue-400', desc: 'Hold empty — lungs clear — for 4 counts.' },
];

function MythCard({ myth, truth }: { myth: string; truth: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-sage-100 rounded-xl overflow-hidden">
      <button
        className="w-full text-left px-5 py-4 flex items-start justify-between gap-3 bg-white hover:bg-sage-50 transition-colors"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <div className="flex items-start gap-3">
          <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm font-medium text-slate-700 italic">{myth}</p>
        </div>
        {open ? (
          <ChevronUp className="w-4 h-4 text-sage-400 shrink-0 mt-0.5" aria-hidden="true" />
        ) : (
          <ChevronDown className="w-4 h-4 text-sage-400 shrink-0 mt-0.5" aria-hidden="true" />
        )}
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

function BoxBreathingExercise() {
  const [step, setStep] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const [count, setCount] = useState(4);

  const start = () => {
    setRunning(true);
    setStep(0);
    setCount(4);
    runStep(0, 4);
  };

  const runStep = (s: number, c: number) => {
    if (c > 1) {
      setTimeout(() => {
        setCount(c - 1);
        runStep(s, c - 1);
      }, 1000);
    } else {
      const next = (s + 1) % 4;
      setTimeout(() => {
        setStep(next);
        setCount(4);
        runStep(next, 4);
      }, 1000);
    }
  };

  const stop = () => {
    setRunning(false);
    setStep(null);
    setCount(4);
  };

  return (
    <div className="bg-white border border-sage-100 rounded-2xl p-6 text-center">
      <h3 className="font-display font-semibold text-sage-900 text-lg mb-1">Box Breathing</h3>
      <p className="text-sm text-slate-500 mb-6">4 counts each phase · used by Navy SEALs and therapists alike</p>

      <div className="grid grid-cols-4 gap-2 mb-6">
        {boxBreathingSteps.map((b, i) => (
          <div
            key={i}
            className={`rounded-xl p-3 transition-all duration-500 ${
              step === i ? `${b.color} text-white shadow-lg scale-105` : 'bg-sage-50 text-slate-500'
            }`}
          >
            <div className="text-xs font-semibold uppercase tracking-wide">{b.step}</div>
            <div className="text-2xl font-display font-bold mt-1">
              {step === i ? count : b.count}
            </div>
          </div>
        ))}
      </div>

      {step !== null && (
        <p className="text-sm text-slate-600 mb-4 animate-fade-in min-h-[2.5rem]">
          {boxBreathingSteps[step].desc}
        </p>
      )}

      {!running ? (
        <button
          onClick={start}
          className="bg-sage-500 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-sage-600 transition-colors text-sm"
        >
          Start guided breathing
        </button>
      ) : (
        <button
          onClick={stop}
          className="border border-sage-300 text-sage-600 font-semibold px-6 py-2.5 rounded-xl hover:bg-sage-50 transition-colors text-sm"
        >
          Stop
        </button>
      )}
    </div>
  );
}

export default function AnxietyGuide({ onNavigate }: AnxietyGuideProps) {
  const categories = [...new Set(symptoms.map((s) => s.category))];
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = activeCategory
    ? symptoms.filter((s) => s.category === activeCategory)
    : symptoms;

  return (
    <main className="topic-page topic-theme-anxiety max-w-4xl mx-auto px-4 py-10">
      {/* Back */}
      <button
        onClick={() => { onNavigate('home'); window.scrollTo({ top: 0 }); }}
        className="inline-flex items-center gap-1.5 text-sm text-sage-600 hover:text-sage-800 mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to Home
      </button>

      {/* Header */}
      <header className="mb-10 animate-fade-in">
        <div className="inline-block bg-sage-100 text-sage-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
          Mental Health Topics
        </div>
        <h1 className="text-4xl lg:text-5xl font-display font-bold text-sage-900 mb-4 leading-tight">
          Understanding <em className="text-sage-500 not-italic">Anxiety</em>
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
          Anxiety is one of the most common mental health experiences in the world — and one of the most misunderstood.
          This guide walks through what anxiety actually feels like, separates fact from fiction, and gives you tools
          you can try right now.
        </p>
      </header>

      <div className="space-y-12">
        <Disclaimer />

        {/* What is anxiety */}
        <section aria-labelledby="what-heading">
          <h2 id="what-heading" className="text-2xl font-display font-bold text-sage-900 mb-4">
            What does anxiety actually feel like?
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Anxiety isn't just worry. It's a full-body experience that can affect your thoughts, your physical sensations,
            your behavior, and your emotional state — often all at once. Here's what people commonly notice:
          </p>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Filter symptoms by category">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                activeCategory === null
                  ? 'bg-sage-500 text-white'
                  : 'bg-sage-100 text-sage-700 hover:bg-sage-200'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                  activeCategory === cat
                    ? 'bg-sage-500 text-white'
                    : 'bg-sage-100 text-sage-700 hover:bg-sage-200'
                }`}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          <ul className="grid sm:grid-cols-2 gap-2" aria-label="Common anxiety symptoms">
            {filtered.map(({ label, category }) => (
              <li
                key={label}
                className="flex items-start gap-2.5 bg-white border border-sage-100 rounded-xl px-4 py-3"
              >
                <CheckCircle className="w-4 h-4 text-sage-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="text-sm text-slate-700">{label}</span>
                  <span className="ml-2 text-xs text-sage-500 bg-sage-50 px-1.5 py-0.5 rounded-full">{category}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 bg-slate-blue-50 border border-slate-blue-100 rounded-xl px-5 py-4">
            <p className="text-sm text-slate--blue-800 text-slate-700 leading-relaxed">
              <strong>Not all anxiety looks the same.</strong> Some people experience anxious episodes that feel like
              a heart attack (panic attacks). Others feel a low, constant hum of dread. Others mainly notice avoidance.
              All of these experiences are valid.
            </p>
          </div>
        </section>

        {/* Myths */}
        <section aria-labelledby="myths-heading">
          <h2 id="myths-heading" className="text-2xl font-display font-bold text-sage-900 mb-2">
            Common myths — and what's actually true
          </h2>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Misconceptions about anxiety contribute to stigma and delay in seeking help. Tap each myth to reveal the truth.
          </p>
          <div className="space-y-3">
            {myths.map((m, i) => (
              <MythCard key={i} myth={m.myth} truth={m.truth} />
            ))}
          </div>
        </section>

        {/* Coping techniques */}
        <section aria-labelledby="coping-heading">
          <h2 id="coping-heading" className="text-2xl font-display font-bold text-sage-900 mb-2">
            Immediate coping techniques
          </h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            These evidence-based techniques won't cure anxiety, but they can help ground you in moments of acute distress
            and build a foundation over time.
          </p>

          {/* 5-4-3-2-1 Grounding */}
          <div className="mb-8">
            <h3 className="text-xl font-display font-semibold text-sage-800 mb-2">
              5-4-3-2-1 Grounding
            </h3>
            <p className="text-sm text-slate-600 mb-5 leading-relaxed">
              When anxiety pulls you into worried thoughts about the future, this technique uses your five senses to
              anchor you firmly in the present moment. It works best when done slowly and deliberately.
            </p>
            <div className="space-y-3">
              {grounding54321.map(({ sense, icon: Icon, color, examples }) => (
                <div
                  key={sense}
                  className="flex items-start gap-4 bg-white border border-sage-100 rounded-xl p-4"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800 text-sm mb-1">{sense}</div>
                    <div className="text-sm text-slate-500 leading-relaxed italic">{examples}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Box breathing */}
          <BoxBreathingExercise />
        </section>

        <InteractiveScenario topic="anxiety" />

        {/* When to seek help */}
        <section aria-labelledby="help-heading" className="bg-warm-50 border border-warm-200 rounded-2xl p-6 lg:p-8">
          <h2 id="help-heading" className="text-2xl font-display font-bold text-sage-900 mb-3">
            When to reach out for professional support
          </h2>
          <p className="text-slate-600 leading-relaxed mb-5">
            Self-help tools are valuable, but they work best alongside professional support. Consider reaching out to
            a therapist or counselor if anxiety:
          </p>
          <ul className="space-y-2 mb-6">
            {[
              'Interferes with work, relationships, or daily activities consistently',
              'Has persisted for more than six months despite self-help efforts',
              'Involves frequent panic attacks or physical symptoms that worry you',
              'Is accompanied by depression, substance use, or thoughts of self-harm',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <ArrowRight className="w-4 h-4 text-warm-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm text-slate-600">{item}</span>
              </li>
            ))}
          </ul>
          <button
            onClick={() => { onNavigate('help'); window.scrollTo({ top: 0 }); }}
            className="inline-flex items-center gap-2 bg-warm-400 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-warm-500 transition-colors text-sm"
          >
            Talk to a teacher <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </section>

      </div>
    </main>
  );
}

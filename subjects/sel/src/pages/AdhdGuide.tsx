import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, XCircle, ChevronDown, ChevronUp, Zap } from 'lucide-react';
import Disclaimer from '../components/Disclaimer';
import InteractiveScenario from '../components/InteractiveScenario';

interface Props { onNavigate: (p: string) => void; }

const presentations = [
  {
    type: 'Inattentive (formerly ADD)',
    desc: 'Difficulty sustaining attention, following through on tasks, and organizing. Often daydreamy rather than hyperactive. Underdiagnosed — especially in women and girls.',
    signs: ['Loses track of tasks mid-way through', 'Misses details, makes careless errors', 'Easily distracted by external stimuli', 'Forgets appointments, loses items frequently', 'Avoids tasks requiring sustained mental effort'],
    color: 'bg-slate-blue-50 border-slate-blue-200',
  },
  {
    type: 'Hyperactive-Impulsive',
    desc: 'Excessive physical activity, impulsive decision-making, difficulty waiting. More externally visible and more commonly recognized in childhood.',
    signs: ['Fidgets, taps, or squirms constantly', 'Talks excessively or interrupts others', 'Difficulty waiting for turns', 'Acts before thinking through consequences', 'Restlessness — hard to sit quietly'],
    color: 'bg-warm-50 border-warm-200',
  },
  {
    type: 'Combined presentation',
    desc: 'Shows significant symptoms of both inattention and hyperactivity-impulsivity. The most common presentation in diagnosed adults.',
    signs: ['Experiences both attention and impulse challenges', 'Symptoms may shift in prominence over time', 'Often masked in adulthood through compensatory strategies', 'Higher rates of emotional dysregulation', 'More likely to have co-occurring anxiety or depression'],
    color: 'bg-sage-50 border-sage-200',
  },
];

const myths = [
  {
    myth: '"ADHD is just an excuse for laziness."',
    truth: 'ADHD involves genuine differences in dopamine regulation and executive function — brain-based, not character-based. People with ADHD often work far harder than neurotypical peers just to produce the same output.',
  },
  {
    myth: '"ADHD is a children\'s disorder. Adults grow out of it."',
    truth: 'Approximately 60% of children with ADHD continue to meet diagnostic criteria in adulthood. Many adults are diagnosed for the first time when childhood structures (school, parental support) no longer compensate for their difficulties.',
  },
  {
    myth: '"If someone can focus on things they enjoy, they don\'t have ADHD."',
    truth: 'Hyperfocus — the ability to intensely concentrate on highly stimulating or interesting tasks — is a hallmark feature of ADHD, not evidence against it. The regulation problem is consistency and voluntariness of attention.',
  },
  {
    myth: '"ADHD medication will turn you into a zombie or make you dependent."',
    truth: 'Stimulant medications (methylphenidate, amphetamines) work by increasing dopamine availability and are highly effective. When appropriately prescribed, they increase function — not sedate. Physical dependence differs from addiction; misuse risk is real but manageable.',
  },
  {
    myth: '"Girls don\'t get ADHD."',
    truth: 'ADHD is diagnosed far less often in girls and women — not because they don\'t have it, but because inattentive presentation (more common in females) is less visible and girls more often mask symptoms. Late diagnosis in women is extremely common.',
  },
];

const strategies = [
  { title: 'External structure over willpower', body: 'ADHD is an executive function disorder — relying on internal motivation is exhausting and unreliable. External scaffolding works better: timers, alarms, written schedules, accountability partners, and body doubling (working alongside someone else).' },
  { title: 'Time-blocking and visible clocks', body: 'ADHD often involves "time blindness" — difficulty sensing how much time has passed. Analog clocks, visual timers (like Time Timer), and time-blocked calendars make time concrete and countable rather than abstract.' },
  { title: 'Reduce friction for important tasks', body: 'Lower the activation energy for tasks you avoid by preparing everything in advance. Lay out gym clothes the night before. Keep your work materials visible. Make the default behavior the easy behavior.' },
  { title: 'Body doubling', body: 'Many people with ADHD focus significantly better when another person is present — even silently. This can be a friend working nearby, a virtual co-working session, or a "study with me" video. The effect is real and consistent.' },
  { title: 'Hyperfocus strategically', body: 'Hyperfocus is a double-edged ability. Channel it deliberately toward important tasks when possible, and set external boundaries (timers, reminders) to prevent it from derailing other responsibilities.' },
  { title: 'Self-compassion over self-criticism', body: 'Decades of underperformance relative to perceived potential creates deep shame in many ADHD adults. Recognizing the neurological basis of your struggles — without using it as an excuse — allows you to pursue strategies rather than blame.' },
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

export default function AdhdGuide({ onNavigate }: Props) {
  const [openPresentation, setOpenPresentation] = useState<string | null>(null);

  return (
    <main className="topic-page topic-theme-adhd max-w-4xl mx-auto px-4 py-10">
      <button onClick={() => { onNavigate('topics'); window.scrollTo({ top: 0 }); }} className="inline-flex items-center gap-1.5 text-sm text-sage-600 hover:text-sage-800 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Topics
      </button>

      <header className="mb-10 animate-fade-in">
        <div className="inline-block bg-warm-100 text-warm-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
          Mental Health Topics · New
        </div>
        <h1 className="text-4xl lg:text-5xl font-display font-bold text-sage-900 mb-4 leading-tight">
          Understanding <em className="text-warm-500 not-italic">ADHD</em>
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
          Attention Deficit Hyperactivity Disorder is not a focus problem — it's a regulation problem.
          The ADHD brain has difficulty regulating attention, impulse, and emotion consistently. This guide explains
          what ADHD actually is, how it's misunderstood, and what genuinely helps.
        </p>
      </header>

      <div className="space-y-12">
        <Disclaimer />

        <section aria-labelledby="what-heading">
          <h2 id="what-heading" className="text-2xl font-display font-bold text-sage-900 mb-3">What is ADHD, really?</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ADHD is a neurodevelopmental condition involving differences in dopamine and norepinephrine regulation — the brain chemicals responsible for motivation, focus, and impulse control.
            It's not about intelligence or character. Many people with ADHD are highly creative, perceptive, and capable — but struggle significantly with consistency and self-regulation.
          </p>
          <div className="grid sm:grid-cols-3 gap-3">
            {[
              { label: '~5–10%', desc: 'of children worldwide have ADHD' },
              { label: '~4–5%', desc: 'of adults meet diagnostic criteria' },
              { label: '60%+', desc: 'of childhood cases persist into adulthood' },
            ].map(({ label, desc }) => (
              <div key={label} className="bg-warm-50 border border-warm-200 rounded-xl px-4 py-4 text-center">
                <div className="text-2xl font-display font-bold text-warm-600">{label}</div>
                <div className="text-xs text-slate-500 mt-1">{desc}</div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="presentations-heading">
          <h2 id="presentations-heading" className="text-2xl font-display font-bold text-sage-900 mb-4">The three presentations of ADHD</h2>
          <div className="space-y-3">
            {presentations.map(({ type, desc, signs, color }) => (
              <div key={type} className={`border rounded-2xl overflow-hidden ${color}`}>
                <button
                  onClick={() => setOpenPresentation(openPresentation === type ? null : type)}
                  className="w-full text-left px-5 py-4 flex items-start justify-between gap-3 hover:opacity-80 transition-opacity"
                  aria-expanded={openPresentation === type}
                >
                  <div className="flex items-start gap-3">
                    <Zap className="w-5 h-5 shrink-0 mt-0.5 opacity-60" aria-hidden="true" />
                    <div>
                      <div className="font-display font-semibold text-slate-900">{type}</div>
                      <p className="text-sm opacity-70 mt-0.5">{desc}</p>
                    </div>
                  </div>
                  {openPresentation === type ? <ChevronUp className="w-4 h-4 shrink-0 mt-1 opacity-50" /> : <ChevronDown className="w-4 h-4 shrink-0 mt-1 opacity-50" />}
                </button>
                {openPresentation === type && (
                  <div className="px-5 pb-4 border-t border-current/10 animate-fade-in">
                    <ul className="mt-3 space-y-1.5">
                      {signs.map(s => (
                        <li key={s} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle className="w-4 h-4 shrink-0 mt-0.5 opacity-50" aria-hidden="true" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="myths-heading">
          <h2 id="myths-heading" className="text-2xl font-display font-bold text-sage-900 mb-2">Common myths about ADHD</h2>
          <p className="text-slate-600 mb-6 leading-relaxed">ADHD is one of the most stigmatized and most misunderstood conditions. These myths cause real harm.</p>
          <div className="space-y-3">{myths.map((m, i) => <MythCard key={i} {...m} />)}</div>
        </section>

        <section aria-labelledby="strategies-heading">
          <h2 id="strategies-heading" className="text-2xl font-display font-bold text-sage-900 mb-2">Evidence-based management strategies</h2>
          <p className="text-slate-600 mb-6 leading-relaxed">
            These strategies work with the ADHD brain — not against it. They're drawn from CBT for ADHD, coaching approaches, and behavioral research.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {strategies.map(({ title, body }) => (
              <div key={title} className="bg-white border border-warm-100 rounded-2xl p-5">
                <h3 className="font-display font-semibold text-warm-800 mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="treatment-heading">
          <h2 id="treatment-heading" className="text-2xl font-display font-bold text-sage-900 mb-4">Treatment approaches</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { name: 'Medication', desc: 'Stimulants (methylphenidate, amphetamines) are highly effective for most people. Non-stimulant options also exist. Medication is not mandatory but significantly improves outcomes for many.' },
              { name: 'CBT for ADHD', desc: 'Adapted cognitive behavioral therapy targeting executive function — planning, follow-through, time management, and emotional regulation. Different from standard CBT.' },
              { name: 'ADHD coaching', desc: 'Goal-oriented support focused on practical systems and accountability. Not therapy, but highly complementary to it. Particularly helpful for adults managing work and relationships.' },
            ].map(({ name, desc }) => (
              <div key={name} className="bg-warm-50 border border-warm-200 rounded-2xl p-5">
                <div className="font-display font-bold text-warm-800 mb-2">{name}</div>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <InteractiveScenario topic="adhd" />

        <section aria-labelledby="seek-heading" className="bg-warm-50 border border-warm-200 rounded-2xl p-6 lg:p-8">
          <h2 id="seek-heading" className="text-2xl font-display font-bold text-sage-900 mb-3">Getting assessed and finding support</h2>
          <p className="text-slate-600 leading-relaxed mb-5">
            ADHD diagnosis requires a comprehensive evaluation by a psychiatrist, psychologist, or trained clinician.
            A proper assessment includes clinical interviews, rating scales, and history — not just a quick questionnaire.
          </p>
          <ul className="space-y-2 mb-6">
            {['Ask your GP for a referral to a psychiatrist or neuropsychologist', 'Bring a record of your symptoms and how they affect daily life', 'Consider online ADHD assessments as a starting point — not a diagnosis', 'Look for therapists who specialize in adult ADHD if you want CBT support'].map(item => (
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

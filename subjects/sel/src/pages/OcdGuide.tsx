import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, XCircle, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';
import Disclaimer from '../components/Disclaimer';
import InteractiveScenario from '../components/InteractiveScenario';

interface Props { onNavigate: (p: string) => void; }

const cycle = [
  { label: 'Intrusive thought or image', desc: 'An unwanted, distressing thought, image, or urge enters the mind. This is involuntary — the brain generates it, not the person.', color: 'bg-rose-100 border-rose-300 text-rose-800' },
  { label: 'Anxiety / distress', desc: 'The intrusive thought triggers intense anxiety, disgust, or dread. The person may believe the thought means something terrible about them.', color: 'bg-orange-100 border-orange-300 text-orange-800' },
  { label: 'Compulsion', desc: 'To relieve the distress, the person performs a ritual — mental or physical. This could be checking, counting, reassurance-seeking, or avoidance.', color: 'bg-warm-100 border-warm-300 text-warm-800' },
  { label: 'Temporary relief', desc: 'Anxiety briefly reduces — but the compulsion reinforces the belief that the ritual was necessary, making the cycle stronger over time.', color: 'bg-sage-100 border-sage-300 text-sage-800' },
];

const themes = [
  { theme: 'Contamination', examples: 'Fear of germs, disease, or "dirty" things; compulsive handwashing or cleaning.' },
  { theme: 'Harm OCD', examples: 'Intrusive thoughts about accidentally or intentionally hurting oneself or others. The thoughts are distressing and ego-dystonic (feel totally unlike the person).' },
  { theme: 'Checking', examples: 'Repeated checking of locks, appliances, or safety; fear of having caused harm through inaction.' },
  { theme: 'Symmetry / order', examples: 'Intense discomfort if objects aren\'t arranged "just right"; counting, arranging, repeating rituals.' },
  { theme: 'Intrusive thoughts (Pure O)', examples: 'Distressing mental images or taboo thoughts without visible compulsions. Compulsions are mental (reviewing, neutralizing).' },
  { theme: 'Religious / moral', examples: 'Intense fear of sin, blasphemy, or moral failing; excessive confession or prayer rituals.' },
  { theme: 'Relationship OCD', examples: 'Obsessive doubts about a partner\'s suitability or one\'s own feelings; constant reassurance-seeking.' },
];

const myths = [
  {
    myth: '"OCD means being really neat and organized."',
    truth: 'OCD is a serious mental health condition characterized by intrusive obsessions and compulsions that cause significant distress — not a quirky preference for tidiness. Symmetry themes are one subtype among many.',
  },
  {
    myth: '"If you have intrusive thoughts, you must be a bad person."',
    truth: 'Intrusive thoughts are a universal human experience. OCD sufferers are typically the most disturbed by their intrusive thoughts — precisely because they are so contrary to their values. The thought is not the person.',
  },
  {
    myth: '"Just resist the compulsion and you\'ll get better."',
    truth: 'Resisting compulsions without proper support can increase anxiety dangerously. ERP (Exposure and Response Prevention) therapy teaches people to tolerate uncertainty gradually — it requires professional guidance.',
  },
  {
    myth: '"OCD is rare."',
    truth: 'OCD affects approximately 2–3% of the population worldwide — about as common as diabetes. It is highly underdiagnosed because of shame and misrepresentation in media.',
  },
];

const erp = [
  { step: '1. Identify the trigger', body: 'Name the specific thought, situation, or object that triggers obsessive anxiety — without judging yourself for having it.' },
  { step: '2. Resist the compulsion', body: 'Deliberately choose not to perform the ritual — sitting with the discomfort rather than neutralizing it. This is done gradually, starting with lower-anxiety triggers.' },
  { step: '3. Tolerate the uncertainty', body: 'OCD demands certainty that can\'t exist. ERP teaches the brain that uncertainty is bearable — that you can tolerate not knowing, and survive it.' },
  { step: '4. Notice anxiety decreasing', body: 'Without the compulsion, anxiety naturally reduces on its own over time. This breaks the cycle and weakens the association between trigger and ritual.' },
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

export default function OcdGuide({ onNavigate }: Props) {
  return (
    <main className="topic-page topic-theme-ocd max-w-4xl mx-auto px-4 py-10">
      <button onClick={() => { onNavigate('topics'); window.scrollTo({ top: 0 }); }} className="inline-flex items-center gap-1.5 text-sm text-sage-600 hover:text-sage-800 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Topics
      </button>

      <header className="mb-10 animate-fade-in">
        <div className="inline-block bg-sage-100 text-sage-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">Mental Health Topics</div>
        <h1 className="text-4xl lg:text-5xl font-display font-bold text-sage-900 mb-4 leading-tight">
          Understanding <em className="text-sage-500 not-italic">OCD</em>
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
          Obsessive-Compulsive Disorder is one of the most misrepresented mental health conditions in popular culture.
          Real OCD is a cycle of intrusive obsessions and compulsive rituals that causes genuine suffering — not a preference for organization.
        </p>
      </header>

      <div className="space-y-12">
        <Disclaimer />

        <section aria-labelledby="cycle-heading">
          <h2 id="cycle-heading" className="text-2xl font-display font-bold text-sage-900 mb-4">
            <RefreshCw className="w-6 h-6 inline mr-2 text-sage-500" aria-hidden="true" />
            The OCD cycle
          </h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            OCD is driven by a self-reinforcing loop. Understanding this cycle is central to understanding why OCD is so persistent — and why compulsions make it worse over time, not better.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {cycle.map(({ label, desc, color }, i) => (
              <div key={label} className={`border rounded-2xl px-5 py-4 ${color}`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-6 h-6 rounded-full bg-white/60 flex items-center justify-center font-bold text-xs">{i + 1}</span>
                  <span className="font-display font-semibold">{label}</span>
                </div>
                <p className="text-sm opacity-80 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="themes-heading">
          <h2 id="themes-heading" className="text-2xl font-display font-bold text-sage-900 mb-4">OCD themes and subtypes</h2>
          <p className="text-slate-600 leading-relaxed mb-5">
            OCD isn't one condition — it has many "themes." The underlying mechanism (obsession → anxiety → compulsion) is the same, but the content varies widely.
          </p>
          <div className="space-y-2">
            {themes.map(({ theme, examples }) => (
              <div key={theme} className="bg-white border border-sage-100 rounded-xl px-5 py-4">
                <div className="font-semibold text-sage-900 mb-1 text-sm">{theme}</div>
                <p className="text-sm text-slate-600 leading-relaxed">{examples}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="myths-heading">
          <h2 id="myths-heading" className="text-2xl font-display font-bold text-sage-900 mb-2">Myths about OCD</h2>
          <p className="text-slate-600 mb-6 leading-relaxed">Misconceptions about OCD cause shame, delay diagnosis, and prevent people from getting effective help.</p>
          <div className="space-y-3">{myths.map((m, i) => <MythCard key={i} {...m} />)}</div>
        </section>

        <section aria-labelledby="erp-heading">
          <h2 id="erp-heading" className="text-2xl font-display font-bold text-sage-900 mb-2">The gold standard treatment: ERP</h2>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Exposure and Response Prevention (ERP) is the most evidence-supported treatment for OCD. It involves gradually facing feared situations without performing compulsions.
            <strong className="text-sage-800"> ERP should be done with a trained therapist</strong> — but understanding how it works helps reduce the mystery.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {erp.map(({ step, body }) => (
              <div key={step} className="bg-white border border-sage-100 rounded-2xl p-5">
                <div className="text-xs font-semibold text-sage-500 uppercase tracking-wide mb-1">{step}</div>
                <p className="text-sm text-slate-600 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 bg-sage-50 border border-sage-200 rounded-xl px-5 py-4">
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>Medication can also help.</strong> SSRIs (like fluoxetine or sertraline) are effective for OCD and are often prescribed alongside ERP. Together, they produce the best outcomes.
            </p>
          </div>
        </section>

        <InteractiveScenario topic="ocd" />

        <section aria-labelledby="seek-heading" className="bg-warm-50 border border-warm-200 rounded-2xl p-6 lg:p-8">
          <h2 id="seek-heading" className="text-2xl font-display font-bold text-sage-900 mb-3">Getting specialist support</h2>
          <p className="text-slate-600 leading-relaxed mb-5">
            OCD responds very well to specialist treatment. When looking for a therapist, specifically seek someone trained in ERP for OCD — not all therapists have this training. Look for:
          </p>
          <ul className="space-y-2 mb-6">
            {['A therapist who explicitly lists OCD and ERP as a specialty', 'The IOCDF (International OCD Foundation) therapist directory at iocdf.org', 'Telehealth ERP programs if local specialists are unavailable', 'NOCD — an OCD-specific telehealth platform with specialist therapists'].map(item => (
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

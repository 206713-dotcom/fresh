import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, XCircle, ChevronDown, ChevronUp } from 'lucide-react';
import Disclaimer from '../components/Disclaimer';
import InteractiveScenario from '../components/InteractiveScenario';

interface Props { onNavigate: (p: string) => void; }

const symptoms = [
  { label: 'Flashbacks — reliving the event as if it\'s happening now', category: 'Re-experiencing' },
  { label: 'Intrusive memories or images of the event', category: 'Re-experiencing' },
  { label: 'Nightmares related to the trauma', category: 'Re-experiencing' },
  { label: 'Intense distress when reminded of the trauma', category: 'Re-experiencing' },
  { label: 'Avoiding people, places, or situations connected to the trauma', category: 'Avoidance' },
  { label: 'Emotional numbing or feeling cut off from others', category: 'Avoidance' },
  { label: 'Hypervigilance — constantly scanning for danger', category: 'Arousal' },
  { label: 'Being easily startled or jumpy', category: 'Arousal' },
  { label: 'Difficulty sleeping or concentrating', category: 'Arousal' },
  { label: 'Irritability or angry outbursts', category: 'Arousal' },
  { label: 'Negative beliefs about oneself or the world ("I am broken")', category: 'Cognition' },
  { label: 'Persistent feelings of shame, guilt, or blame', category: 'Cognition' },
  { label: 'Loss of interest in previously enjoyed activities', category: 'Cognition' },
];

const myths = [
  {
    myth: '"PTSD only happens to combat veterans."',
    truth: 'PTSD can follow any traumatic experience — assault, accident, natural disaster, childhood abuse, medical trauma, sudden loss, or witnessing violence. It is not exclusive to military experience.',
  },
  {
    myth: '"If you have PTSD, you\'re weak or mentally fragile."',
    truth: 'PTSD reflects how the brain processes overwhelming events — it\'s a neurobiological response, not a character flaw. Many people with PTSD are among the most resilient individuals who have survived extraordinarily difficult experiences.',
  },
  {
    myth: '"Time heals all trauma."',
    truth: 'While some people recover without intervention, PTSD symptoms often persist or worsen without treatment. Effective evidence-based therapies (EMDR, CPT, Prolonged Exposure) produce significant improvement.',
  },
  {
    myth: '"Talking about trauma makes it worse."',
    truth: 'Avoidance of trauma memories maintains PTSD. Trauma-focused therapies involve carefully supported engagement with traumatic memories — and are the most effective treatments available.',
  },
];

const grounding = [
  {
    title: '5-4-3-2-1 sensory grounding',
    body: 'When a flashback or intrusive memory pulls you out of the present: name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste. This technique anchors your nervous system to the present moment.',
  },
  {
    title: 'Cold water technique',
    body: 'Splashing cold water on your face or holding ice cubes activates the dive reflex, rapidly slowing heart rate and calming the nervous system. Useful during acute distress or dissociation.',
  },
  {
    title: 'Safe place visualization',
    body: 'When not in acute distress, practice building a detailed mental "safe place" — a real or imagined location that feels calm and protected. With repetition, you can access this image during difficult moments to regulate your nervous system.',
  },
  {
    title: 'Titrated exposure with support',
    body: 'Gently approaching trauma-related content (a location, a memory) in small, manageable doses — always with a sense of choice and control — can gradually reduce the intensity of trauma triggers. This is best done with a therapist.',
  },
];

const treatments = [
  { name: 'EMDR', desc: 'Eye Movement Desensitization and Reprocessing. Uses bilateral stimulation while processing traumatic memories. Highly effective for PTSD — often produces results faster than talk therapy alone.' },
  { name: 'CPT', desc: 'Cognitive Processing Therapy. Helps identify and challenge unhelpful beliefs formed as a result of trauma (e.g., "I should have done more", "The world is completely dangerous").' },
  { name: 'Prolonged Exposure', desc: 'Involves gradual, supported engagement with feared memories and situations. Reduces avoidance and weakens the emotional charge of trauma memories over time.' },
  { name: 'Somatic therapy', desc: 'Addresses trauma stored in the body through movement, breath, and awareness practices. Often used alongside talk therapy for complex or developmental trauma.' },
];

function MythCard({ myth, truth }: { myth: string; truth: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-sage-100 rounded-xl overflow-hidden">
      <button className="w-full text-left px-5 py-4 flex items-start justify-between gap-3 bg-white hover:bg-slate-blue-50 transition-colors" onClick={() => setOpen(!open)} aria-expanded={open}>
        <div className="flex items-start gap-3">
          <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm font-medium text-slate-700 italic">{myth}</p>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-slate-blue-400 shrink-0 mt-0.5" /> : <ChevronDown className="w-4 h-4 text-slate-blue-400 shrink-0 mt-0.5" />}
      </button>
      {open && (
        <div className="px-5 py-4 border-t border-slate-blue-100 bg-slate-blue-50 flex items-start gap-3 animate-fade-in">
          <CheckCircle className="w-5 h-5 text-sage-500 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-slate-600 leading-relaxed">{truth}</p>
        </div>
      )}
    </div>
  );
}

export default function PtsdGuide({ onNavigate }: Props) {
  const categories = [...new Set(symptoms.map(s => s.category))];
  const [active, setActive] = useState<string | null>(null);
  const filtered = active ? symptoms.filter(s => s.category === active) : symptoms;

  return (
    <main className="topic-page topic-theme-ptsd max-w-4xl mx-auto px-4 py-10">
      <button onClick={() => { onNavigate('topics'); window.scrollTo({ top: 0 }); }} className="inline-flex items-center gap-1.5 text-sm text-sage-600 hover:text-sage-800 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Topics
      </button>

      <header className="mb-10 animate-fade-in">
        <div className="inline-block bg-slate-blue-100 text-slate-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">Mental Health Topics</div>
        <h1 className="text-4xl lg:text-5xl font-display font-bold text-sage-900 mb-4 leading-tight">
          Understanding <em className="text-slate-blue-500 not-italic">Trauma & PTSD</em>
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
          Trauma responses are the brain and nervous system's way of protecting you from overwhelming threat.
          PTSD is not a sign of weakness — it's a sign that your survival system worked, and hasn't yet learned that the danger has passed.
        </p>
      </header>

      <div className="space-y-12">
        <Disclaimer />

        <section aria-labelledby="types-heading">
          <h2 id="types-heading" className="text-2xl font-display font-bold text-sage-900 mb-4">Types of trauma and PTSD</h2>
          <div className="grid sm:grid-cols-3 gap-3">
            {[
              { type: 'Acute PTSD', desc: 'Follows a single traumatic event — an accident, assault, or natural disaster. Symptoms typically appear within weeks.' },
              { type: 'Complex PTSD (C-PTSD)', desc: 'Results from prolonged or repeated trauma (childhood abuse, domestic violence, captivity). Includes additional symptoms around identity, relationships, and emotional regulation.' },
              { type: 'Secondary trauma', desc: 'Develops in people who witness or work closely with others who have experienced trauma — first responders, therapists, caregivers.' },
            ].map(({ type, desc }) => (
              <div key={type} className="bg-white border border-slate-blue-100 rounded-2xl p-5">
                <h3 className="font-display font-semibold text-slate-blue-900 mb-2 text-sm">{type}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="symptoms-heading">
          <h2 id="symptoms-heading" className="text-2xl font-display font-bold text-sage-900 mb-4">Symptoms of PTSD</h2>
          <p className="text-slate-600 leading-relaxed mb-5">PTSD symptoms fall into four clusters. People don't need all of them to receive a diagnosis — patterns vary widely.</p>
          <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Filter by cluster">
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
        </section>

        <section aria-labelledby="myths-heading">
          <h2 id="myths-heading" className="text-2xl font-display font-bold text-sage-900 mb-2">Common myths about trauma & PTSD</h2>
          <p className="text-slate-600 mb-6 leading-relaxed">These myths create shame that keeps people from seeking effective treatment.</p>
          <div className="space-y-3">{myths.map((m, i) => <MythCard key={i} {...m} />)}</div>
        </section>

        <section aria-labelledby="grounding-heading">
          <h2 id="grounding-heading" className="text-2xl font-display font-bold text-sage-900 mb-2">Grounding and stabilization techniques</h2>
          <p className="text-slate-600 mb-6 leading-relaxed">
            These techniques help manage acute distress, flashbacks, or dissociation. They are stabilization tools — not a replacement for trauma-focused therapy, but an important foundation for safety.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {grounding.map(({ title, body }) => (
              <div key={title} className="bg-white border border-slate-blue-100 rounded-2xl p-5">
                <h3 className="font-display font-semibold text-slate-blue-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="treatment-heading">
          <h2 id="treatment-heading" className="text-2xl font-display font-bold text-sage-900 mb-4">Evidence-based treatments for PTSD</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {treatments.map(({ name, desc }) => (
              <div key={name} className="bg-slate-blue-50 border border-slate-blue-100 rounded-2xl p-5">
                <div className="font-display font-bold text-slate-blue-800 mb-2">{name}</div>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <InteractiveScenario topic="ptsd" />

        <section aria-labelledby="seek-heading" className="bg-warm-50 border border-warm-200 rounded-2xl p-6 lg:p-8">
          <h2 id="seek-heading" className="text-2xl font-display font-bold text-sage-900 mb-3">Finding trauma-informed support</h2>
          <p className="text-slate-600 leading-relaxed mb-5">
            Not all therapists are trauma-trained. When seeking support for PTSD or trauma, it's important to find someone with specific experience. Ask potential therapists:
          </p>
          <ul className="space-y-2 mb-6">
            {['"What is your training in trauma-focused therapy?"', '"Do you practice EMDR, CPT, or Prolonged Exposure?"', '"How do you approach working with dissociation or flashbacks?"', '"Are you familiar with complex or developmental trauma?"'].map(item => (
              <li key={item} className="flex items-start gap-2.5">
                <ArrowRight className="w-4 h-4 text-warm-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm text-slate-600 italic">{item}</span>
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

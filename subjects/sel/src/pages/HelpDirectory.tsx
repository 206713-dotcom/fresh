import { useState } from 'react';
import { ArrowLeft, Globe, ChevronDown, ChevronUp, Heart, Shield, Users, Zap, Mail, GraduationCap } from 'lucide-react';
import Disclaimer from '../components/Disclaimer';
import HolographicWellbeing from '../components/HolographicWellbeing';

interface HelpProps {
  onNavigate: (page: string) => void;
}

const modalities = [
  {
    id: 'cbt',
    name: 'Cognitive Behavioral Therapy (CBT)',
    tagline: 'Change thought patterns → change feelings',
    desc: 'CBT is one of the most well-researched therapy approaches. It focuses on identifying and challenging unhelpful thought patterns (cognitive distortions) and gradually changing the behaviors that reinforce them. Highly effective for anxiety, depression, and OCD.',
    good: ['Anxiety & GAD', 'Depression', 'OCD', 'Phobias', 'Eating disorders'],
    format: 'Structured, time-limited (often 12–20 sessions). Goal-oriented with homework.',
    icon: '🧠',
  },
  {
    id: 'dbt',
    name: 'Dialectical Behavior Therapy (DBT)',
    tagline: 'Acceptance + change, in balance',
    desc: 'DBT was developed for borderline personality disorder but is now used widely for emotional dysregulation, self-harm, and trauma. It blends acceptance and change strategies, teaching four core skills: mindfulness, distress tolerance, emotional regulation, and interpersonal effectiveness.',
    good: ['Borderline PD', 'Self-harm', 'Trauma', 'Emotional dysregulation', 'Eating disorders'],
    format: 'Group skills training + individual therapy. Often longer-term.',
    icon: '⚖️',
  },
  {
    id: 'act',
    name: 'Acceptance & Commitment Therapy (ACT)',
    tagline: 'Accept what you can\'t control, act on what you can',
    desc: 'ACT focuses on psychological flexibility — learning to accept difficult thoughts and feelings rather than fighting them, then committing to values-based action. Particularly powerful for chronic pain, anxiety, and depression that hasn\'t responded to CBT.',
    good: ['Chronic pain', 'Anxiety', 'Depression', 'Stress', 'Work-related burnout'],
    format: 'Often shorter-term. Can be delivered individually or in groups.',
    icon: '🌱',
  },
  {
    id: 'emdr',
    name: 'EMDR',
    tagline: 'Reprocess traumatic memories',
    desc: 'Eye Movement Desensitization and Reprocessing uses bilateral stimulation (eye movements, tapping, or tones) while processing distressing memories. Strong evidence base for PTSD and trauma; increasingly used for anxiety and phobias.',
    good: ['PTSD', 'Single-incident trauma', 'Complex trauma', 'Anxiety', 'Phobias'],
    format: 'Structured phases. Results can appear quickly, but complex trauma takes longer.',
    icon: '🌊',
  },
  {
    id: 'psychodynamic',
    name: 'Psychodynamic Therapy',
    tagline: 'Explore the roots of patterns',
    desc: 'Draws on psychoanalytic insights to explore how past experiences, relationships, and unconscious patterns shape current behavior and feelings. Less structured than CBT — more exploratory. Good for people who want deeper self-understanding.',
    good: ['Long-standing patterns', 'Relationship difficulties', 'Identity questions', 'Grief'],
    format: 'Often longer-term and open-ended. Weekly or twice-weekly sessions.',
    icon: '🪞',
  },
  {
    id: 'somatic',
    name: 'Somatic Therapy',
    tagline: 'Healing stored in the body',
    desc: 'Somatic approaches recognize that trauma and stress are stored physically. Techniques include body awareness, breathwork, and movement to release patterns held in the nervous system. Often used alongside talk therapy for trauma.',
    good: ['Complex trauma', 'PTSD', 'Anxiety with physical symptoms', 'Chronic stress'],
    format: 'Variable. Can complement other modalities.',
    icon: '🤲',
  },
];

const formats = [
  { icon: Users, label: 'Individual therapy', desc: 'One-on-one sessions with a licensed therapist. Most common format — tailored entirely to you.' },
  { icon: Heart, label: 'Couples / relationship', desc: 'Two partners working with one therapist to improve communication and resolve relational patterns.' },
  { icon: Globe, label: 'Online / teletherapy', desc: 'Video or text-based sessions. More accessible, often more affordable, works across locations.' },
  { icon: Users, label: 'Group therapy', desc: 'Structured groups led by a therapist. Powerful for reducing isolation and learning from shared experiences.' },
  { icon: Shield, label: 'Intensive outpatient', desc: 'More frequent sessions (e.g. 3× per week) without hospitalization. For more acute needs.' },
  { icon: Zap, label: 'Crisis stabilization', desc: 'Short-term intensive support during a mental health crisis. Can include partial hospitalization.' },
];

const talkSteps = [
  {
    n: '1',
    title: 'Choose a trusted adult',
    body: 'This could be a teacher, tutor, counsellor, coach, or one of the child protection officers below. Pick the person who feels easiest to approach.',
  },
  {
    n: '2',
    title: 'Use one simple opening line',
    body: 'Try: “Could I talk to you privately? Something has been difficult lately and I think I need some support.” You do not need to share every detail at once.',
  },
  {
    n: '3',
    title: 'Say what would help right now',
    body: 'You can ask them to listen, help you plan what to do next, contact home with you, or connect you with the right person at school.',
  },
  {
    n: '4',
    title: 'Try another safe adult if needed',
    body: 'If the first conversation does not feel helpful, that does not mean you have failed. Tell another trusted adult and keep asking until someone listens and supports you.',
  },
];


function ModalityCard({ m }: { m: typeof modalities[0] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-sage-100 rounded-2xl overflow-hidden bg-white">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-5 py-5 flex items-start gap-4 hover:bg-sage-50 transition-colors"
        aria-expanded={open}
      >
        <span className="text-3xl shrink-0 mt-0.5" aria-hidden="true">{m.icon}</span>
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-sage-900 text-base leading-snug">{m.name}</h3>
          <p className="text-xs text-sage-600 mt-0.5 italic">{m.tagline}</p>
        </div>
        {open
          ? <ChevronUp className="w-5 h-5 text-sage-400 shrink-0 mt-1" aria-hidden="true" />
          : <ChevronDown className="w-5 h-5 text-sage-400 shrink-0 mt-1" aria-hidden="true" />}
      </button>
      {open && (
        <div className="px-5 pb-5 border-t border-sage-50 animate-fade-in">
          <p className="text-sm text-slate-600 leading-relaxed mt-4 mb-4">{m.desc}</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <div className="text-xs font-semibold text-sage-600 uppercase tracking-wide mb-2">Best for</div>
              <ul className="space-y-1">
                {m.good.map((g) => (
                  <li key={g} className="flex items-center gap-2 text-sm text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-sage-400 shrink-0" aria-hidden="true" /> {g}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold text-sage-600 uppercase tracking-wide mb-2">Format</div>
              <p className="text-sm text-slate-600 leading-relaxed">{m.format}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function HelpDirectory({ onNavigate }: HelpProps) {
  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <button
        onClick={() => { onNavigate('home'); window.scrollTo({ top: 0 }); }}
        className="inline-flex items-center gap-1.5 text-sm text-sage-600 hover:text-sage-800 mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to Home
      </button>

      <header className="mb-10 animate-fade-in grid md:grid-cols-[1fr_auto] items-center gap-6 rounded-3xl border border-slate-blue-100 bg-white/75 p-6 sm:p-8 overflow-hidden shadow-sm">
        <div>
          <div className="inline-block bg-warm-100 text-warm-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
            Help Directory
          </div>
          <h1 className="text-4xl font-display font-bold text-sage-900 mb-3">
            Finding support doesn't have to be overwhelming.
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
            Start with a trusted teacher or contact one of our school child protection officers. You do not have to handle a difficult situation alone.
          </p>
        </div>
        <HolographicWellbeing variant="heart" label="Support is connection" />
      </header>

      <div className="mb-10">
        <Disclaimer />
      </div>

      <section aria-labelledby="school-support-heading" className="mb-14 rounded-3xl bg-gradient-to-br from-slate-blue-600 to-sage-500 text-white p-6 sm:p-8 shadow-xl overflow-hidden relative">
        <div className="absolute -right-8 -top-12 w-40 h-40 rounded-full bg-white/10 float-softly" aria-hidden="true" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 text-slate-blue-50 text-xs font-semibold uppercase tracking-widest mb-3">
            <GraduationCap className="w-4 h-4" aria-hidden="true" /> School support
          </div>
          <h2 id="school-support-heading" className="text-2xl font-display font-bold text-white mb-2">Talk to a teacher or child protection officer</h2>
          <p className="text-slate-blue-50 leading-relaxed mb-6 max-w-2xl">
            You can speak to any teacher you trust. For safeguarding or child protection concerns, you can also contact:
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { name: 'Ms Emma Dempsey', email: 'dempsey.e@gardenschool.edu.my' },
              { name: 'Stephen Blaylock', email: 'blaylock.s@gardenschool.edu.my' },
            ].map(({ name, email }) => (
              <div key={email} className="bg-white/95 text-slate-blue-900 rounded-2xl p-5 border border-white/60 soft-card">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-blue-100 flex items-center justify-center shrink-0">
                    <Shield className="w-5 h-5 text-slate-blue-600" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold">{name}</h3>
                    <p className="text-xs text-slate-500 mb-3">Child Protection Officer</p>
                    <button
                      onClick={() => { window.location.href = `mailto:${email}`; }}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-slate-blue-700 hover:text-slate-blue-900 break-all text-left"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" /> {email}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to talk to a trusted adult */}
      <section aria-labelledby="find-heading" className="mb-14">
        <h2 id="find-heading" className="text-2xl font-display font-bold text-sage-900 mb-2">
          How to start the conversation
        </h2>
        <p className="text-slate-600 mb-7 leading-relaxed">
          Asking for help can feel daunting. You do not need the perfect words — start with one small step.
        </p>
        <div className="space-y-4">
          {talkSteps.map(({ n, title, body }) => (
            <div key={n} className="soft-card flex items-start gap-5 bg-white border border-sage-100 rounded-2xl px-5 py-5">
              <div className="w-9 h-9 rounded-full bg-sage-100 text-sage-700 flex items-center justify-center font-display font-bold text-sm shrink-0">
                {n}
              </div>
              <div>
                <h3 className="font-semibold text-sage-900 mb-1 text-sm">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Therapy formats */}
      <section aria-labelledby="formats-heading" className="mb-14">
        <h2 id="formats-heading" className="text-2xl font-display font-bold text-sage-900 mb-2">
          Therapy formats explained
        </h2>
        <p className="text-slate-600 mb-7 leading-relaxed">
          Therapy isn't one-size-fits-all. Different formats work better for different needs, schedules, and budgets.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {formats.map(({ icon: Icon, label, desc }) => (
            <div key={label} className="flex items-start gap-4 bg-white border border-sage-100 rounded-xl px-4 py-4">
              <div className="w-9 h-9 bg-slate-blue-100 rounded-xl flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-slate-blue-600" aria-hidden="true" />
              </div>
              <div>
                <div className="font-semibold text-slate-800 text-sm mb-0.5">{label}</div>
                <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Therapy modalities */}
      <section aria-labelledby="modalities-heading" className="mb-14">
        <h2 id="modalities-heading" className="text-2xl font-display font-bold text-sage-900 mb-2">
          Therapy approaches (modalities)
        </h2>
        <p className="text-slate-600 mb-7 leading-relaxed">
          Different therapy approaches work differently — not because one is better, but because different people and
          different challenges call for different tools. Expand each to learn more.
        </p>
        <div className="space-y-3">
          {modalities.map((m) => (
            <ModalityCard key={m.id} m={m} />
          ))}
        </div>
      </section>

    </main>
  );
}

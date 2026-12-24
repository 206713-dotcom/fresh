import { useState } from 'react';
import { ArrowLeft, ArrowRight, ClipboardCheck, Search } from 'lucide-react';
import Disclaimer from '../components/Disclaimer';
import HolographicWellbeing from '../components/HolographicWellbeing';

interface TopicsProps {
  onNavigate: (page: string) => void;
}

const topics = [
  {
    id: 'anxiety',
    emoji: '🌿',
    title: 'Anxiety',
    subtitle: 'Generalized Anxiety Disorder, Panic Attacks, Social Anxiety',
    desc: 'Anxiety is a full-body experience — not just worry. Learn how it shows up day-to-day, what\'s a myth, and grounding techniques you can use right now.',
    tags: ['GAD', 'Panic Attacks', 'Social Anxiety', 'Phobias'],
    color: 'border-sage-200 bg-sage-50 hover:border-sage-400',
    badge: 'Most visited',
    page: 'anxiety',
  },
  {
    id: 'depression',
    emoji: '🌒',
    title: 'Depression',
    subtitle: 'Major Depression, Persistent Depressive Disorder, Seasonal',
    desc: 'Depression is more than sadness. It can feel like numbness, fog, or simply losing interest in everything. This guide covers what it\'s like to live with it — and what actually helps.',
    tags: ['MDD', 'PDD', 'SAD', 'Postpartum'],
    color: 'border-slate-blue-200 bg-slate-blue-50 hover:border-slate-blue-400',
    badge: null,
    page: 'depression',
  },
  {
    id: 'burnout',
    emoji: '🕯️',
    title: 'Burnout',
    subtitle: 'Work Burnout, Caregiver Fatigue, Emotional Exhaustion',
    desc: 'Burnout isn\'t laziness — it\'s a recognized state of chronic exhaustion that affects body and mind. Learn the difference between stress and burnout, and how recovery begins.',
    tags: ['Work stress', 'Caregiver fatigue', 'Chronic exhaustion'],
    color: 'border-warm-200 bg-warm-50 hover:border-warm-400',
    badge: null,
    page: 'burnout',
  },
  {
    id: 'ocd',
    emoji: '🔄',
    title: 'OCD',
    subtitle: 'Obsessive-Compulsive Disorder — beyond stereotypes',
    desc: 'OCD is widely misrepresented in pop culture. Real OCD involves intrusive thoughts and compulsive cycles that are distressing, not quirky. This guide cuts through the myths.',
    tags: ['Intrusive thoughts', 'Compulsions', 'ERP therapy'],
    color: 'border-sage-200 bg-sage-50 hover:border-sage-400',
    badge: null,
    page: 'ocd',
  },
  {
    id: 'ptsd',
    emoji: '🌊',
    title: 'Trauma & PTSD',
    subtitle: 'Post-Traumatic Stress, Complex PTSD, Acute Stress',
    desc: 'Trauma responses are the nervous system\'s way of protecting you. PTSD and C-PTSD are not signs of weakness — they\'re signs your brain is working hard to keep you safe.',
    tags: ['PTSD', 'C-PTSD', 'Flashbacks', 'Hypervigilance'],
    color: 'border-slate-blue-200 bg-slate-blue-50 hover:border-slate-blue-400',
    badge: null,
    page: 'ptsd',
  },
  {
    id: 'adhd',
    emoji: '⚡',
    title: 'ADHD',
    subtitle: 'Attention Deficit Hyperactivity Disorder in adults & teens',
    desc: 'ADHD is not a focus problem — it\'s a regulation problem. Learn how it manifests differently in different people, why it\'s underdiagnosed in adults, and practical management strategies.',
    tags: ['Inattentive', 'Hyperactive', 'Executive function'],
    color: 'border-warm-200 bg-warm-50 hover:border-warm-400',
    badge: 'New',
    page: 'adhd',
  },
];

export default function Topics({ onNavigate }: TopicsProps) {
  const [query, setQuery] = useState('');

  const filtered = topics.filter(
    (t) =>
      t.title.toLowerCase().includes(query.toLowerCase()) ||
      t.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase())) ||
      t.desc.toLowerCase().includes(query.toLowerCase())
  );

  const handleNav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0 });
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <button
        onClick={() => handleNav('home')}
        className="inline-flex items-center gap-1.5 text-sm text-sage-600 hover:text-sage-800 mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to Home
      </button>

      <header className="mb-10 animate-fade-in grid md:grid-cols-[1fr_auto] items-center gap-6 rounded-3xl border border-sage-100 bg-white/75 p-6 sm:p-8 overflow-hidden shadow-sm">
        <div>
          <div className="inline-block bg-sage-100 text-sage-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
            Educational Hub
          </div>
          <h1 className="text-4xl font-display font-bold text-sage-900 mb-3">Mental Health Topics</h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
            Plain-language guides written with empathy — not clinical distance. Each covers real-life symptoms,
            debunked myths, and evidence-based coping techniques.
          </p>
        </div>
        <HolographicWellbeing variant="brain" label="Understanding your mind" />
      </header>

      <div className="mb-8">
        <Disclaimer />
      </div>

      <section className="mb-10 rounded-2xl border border-slate-blue-200 bg-slate-blue-50 p-5 sm:p-6" aria-labelledby="check-in-callout-title">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white p-2.5 text-slate-blue-600">
              <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="check-in-callout-title" className="font-display font-bold text-xl text-sage-900 mb-1">
                Not sure where to start?
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
                The private 18-question wellbeing check-in builds a non-diagnostic learning map across all six topics.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleNav('check-in')}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-blue-600 hover:bg-slate-blue-700 text-white font-bold px-5 py-2.5 text-sm shrink-0 transition-colors"
          >
            Start check-in <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Search */}
      <div className="relative mb-8 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-400" aria-hidden="true" />
        <input
          type="search"
          placeholder="Search topics or tags…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-sage-200 bg-white text-slate-700 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-sage-400"
          aria-label="Search mental health topics"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-slate-500 text-sm py-12 text-center">No topics matched "{query}".</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((t) => (
            <button
              key={t.id}
              onClick={() => handleNav(t.page)}
              className={`group relative text-left border-2 rounded-2xl p-6 transition-all duration-200 cursor-pointer ${t.color}`}
            >
              {t.badge && (
                <span className="absolute -top-2.5 left-4 bg-sage-500 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full">
                  {t.badge}
                </span>
              )}
              <div className="text-3xl mb-3" aria-hidden="true">{t.emoji}</div>
              <h2 className="font-display font-bold text-xl text-sage-900 mb-0.5">{t.title}</h2>
              <p className="text-xs text-sage-600 mb-3">{t.subtitle}</p>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">{t.desc}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {t.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-white/70 border border-sage-200 text-sage-700 px-2 py-0.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-sage-600 group-hover:gap-2 transition-all">
                Read guide <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      )}
    </main>
  );
}

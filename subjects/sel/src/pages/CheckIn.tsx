import { ArrowLeft, ClipboardCheck, Lock } from 'lucide-react';
import Disclaimer from '../components/Disclaimer';
import WellbeingCheckIn from '../components/WellbeingCheckIn';

interface CheckInProps {
  onNavigate: (page: string) => void;
}

export default function CheckIn({ onNavigate }: CheckInProps) {
  const handleNavigate = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <button
        type="button"
        onClick={() => handleNavigate('topics')}
        className="inline-flex items-center gap-1.5 text-sm text-sage-600 hover:text-sage-800 mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to Mental Health Topics
      </button>

      <header className="mb-8 animate-fade-in">
        <div className="inline-flex items-center gap-2 bg-sage-100 text-sage-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
          <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" /> Guided reflection
        </div>
        <h1 className="text-4xl lg:text-5xl font-display font-bold text-sage-900 mb-4">
          Your wellbeing pattern check-in
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed max-w-3xl">
          Explore how frequently different experiences have been affecting daily life. Your answers create a detailed
          learning map across six areas, with clear next steps and links to relevant educational guides.
        </p>
      </header>

      <div className="grid sm:grid-cols-3 gap-3 mb-8">
        <div className="rounded-xl bg-white border border-sage-100 p-4">
          <strong className="block text-sage-900 mb-1">18 questions</strong>
          <span className="text-sm text-slate-500">Three reflections in each area</span>
        </div>
        <div className="rounded-xl bg-white border border-sage-100 p-4">
          <strong className="block text-sage-900 mb-1">Six learning areas</strong>
          <span className="text-sm text-slate-500">Displayed together in your final map</span>
        </div>
        <div className="rounded-xl bg-white border border-sage-100 p-4">
          <strong className="flex items-center gap-1.5 text-sage-900 mb-1">
            <Lock className="w-4 h-4" aria-hidden="true" /> Private in this tab
          </strong>
          <span className="text-sm text-slate-500">No account or submission required</span>
        </div>
      </div>

      <Disclaimer />

      <WellbeingCheckIn onNavigate={handleNavigate} />
    </main>
  );
}

import { useEffect, useState } from 'react';
import { ArrowRight, Heart, Sparkles, X } from 'lucide-react';

interface WellbeingBuddyProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const pageMessages: Record<string, { message: string; action: string; destination: string }> = {
  home: {
    message: 'Hi, I’m your MindBridge buddy. We can take this one small step at a time.',
    action: 'Try a calming tool',
    destination: 'toolkit',
  },
  toolkit: {
    message: 'There is nothing to complete here. Choose one tool that feels manageable and skip the rest.',
    action: 'Start with breathing',
    destination: 'toolkit',
  },
  help: {
    message: 'You do not need perfect words to ask for help. A trusted teacher can help you begin.',
    action: 'See school support',
    destination: 'help',
  },
  'check-in': {
    message: 'Be honest and gentle with yourself. This check-in is for reflection, not judgment.',
    action: 'Continue check-in',
    destination: 'check-in',
  },
  topics: {
    message: 'Learning what you are experiencing can make it feel less confusing. Go at your own pace.',
    action: 'Explore the guides',
    destination: 'topics',
  },
};

const guideMessage = {
  message: 'Pause whenever you need to. Understanding yourself is not a race.',
  action: 'Open the toolkit',
  destination: 'toolkit',
};

export default function WellbeingBuddy({ currentPage, onNavigate }: WellbeingBuddyProps) {
  const [open, setOpen] = useState(false);
  const [introPhase, setIntroPhase] = useState<'welcome' | 'shrinking' | 'hidden'>(() => {
    if (typeof window === 'undefined') return 'hidden';
    return window.sessionStorage.getItem('mindbridge-buddy-welcomed') ? 'hidden' : 'welcome';
  });
  const content = pageMessages[currentPage] ?? guideMessage;

  useEffect(() => {
    if (introPhase === 'hidden') return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = introPhase === 'shrinking'
      ? window.setTimeout(() => {
          window.sessionStorage.setItem('mindbridge-buddy-welcomed', 'true');
          setIntroPhase('hidden');
        }, 1000)
      : undefined;

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [introPhase]);

  const handleAction = () => {
    onNavigate(content.destination);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {introPhase !== 'hidden' && (
        <div className="buddy-intro" role="dialog" aria-modal="true" aria-label="Welcome to MindBridge">
          <div className={`buddy-intro-panel ${introPhase === 'shrinking' ? 'buddy-intro-shrinking' : ''}`}>
            <div className="buddy-intro-content">
              <div className="buddy-intro-face" aria-hidden="true">
                <span className="buddy-intro-eye" />
                <span className="buddy-intro-eye" />
                <span className="buddy-intro-smile" />
              </div>
              <div className="buddy-intro-copy">
                <span className="buddy-intro-kicker">
                  <Heart className="w-4 h-4" fill="currentColor" aria-hidden="true" /> A friendly space
                </span>
                <h1>Hi, welcome to MindBridge.</h1>
                <p>
                  I’m Mind Buddy. I’ll be nearby if you need a calming tool, a gentle reminder, or help finding support.
                </p>
                <button onClick={() => setIntroPhase('shrinking')} className="buddy-intro-skip">
                  Let’s begin <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {introPhase === 'hidden' && (
      <aside className={`wellbeing-buddy ${open ? 'buddy-open' : ''}`} aria-label="MindBridge wellbeing buddy">
      {open && (
        <div className="buddy-message animate-fade-in" role="status">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="flex items-center gap-2 text-sage-700">
              <Heart className="w-4 h-4" fill="currentColor" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-wider">MindBridge buddy</span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-slate-400 hover:text-slate-700 transition-colors"
              aria-label="Close wellbeing buddy"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mb-3">{content.message}</p>
          <button
            onClick={handleAction}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-blue-600 hover:text-slate-blue-800 transition-colors"
          >
            {content.action} <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className={`buddy-orb ${open ? 'buddy-orb-active' : ''}`}
        aria-expanded={open}
        aria-label={open ? 'Close MindBridge buddy' : 'Open MindBridge buddy'}
      >
        <span className="buddy-face" aria-hidden="true">
          <span className="buddy-eye" />
          <span className="buddy-eye" />
          <span className="buddy-smile" />
          <span className="buddy-cheek buddy-cheek-left" />
          <span className="buddy-cheek buddy-cheek-right" />
        </span>
        <Sparkles className="buddy-spark w-5 h-5" aria-hidden="true" />
      </button>
      </aside>
      )}
    </>
  );
}

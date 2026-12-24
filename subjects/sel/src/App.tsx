import { useState } from 'react';
import Nav from './components/Nav';
import Home from './pages/Home';
import AnxietyGuide from './pages/AnxietyGuide';
import DepressionGuide from './pages/DepressionGuide';
import BurnoutGuide from './pages/BurnoutGuide';
import OcdGuide from './pages/OcdGuide';
import PtsdGuide from './pages/PtsdGuide';
import AdhdGuide from './pages/AdhdGuide';
import Topics from './pages/Topics';
import Toolkit from './pages/Toolkit';
import HelpDirectory from './pages/HelpDirectory';
import CheckIn from './pages/CheckIn';
import WellbeingBuddy from './components/WellbeingBuddy';
import ScrollAnimations from './components/ScrollAnimations';

// Stub pages for topic sub-pages not yet fully built
import { ArrowLeft } from 'lucide-react';

function StubPage({ title, onNavigate }: { title: string; onNavigate: (p: string) => void }) {
  return (
    <main className="max-w-3xl mx-auto px-4 py-20 text-center">
      <button
        onClick={() => { onNavigate('topics'); window.scrollTo({ top: 0 }); }}
        className="inline-flex items-center gap-1.5 text-sm text-sage-600 hover:text-sage-800 mb-10 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to Topics
      </button>
      <div className="text-5xl mb-6" aria-hidden="true">🌿</div>
      <h1 className="text-3xl font-display font-bold text-sage-900 mb-3">{title}</h1>
      <p className="text-slate-600 leading-relaxed">
        This guide is in progress. In the meantime, please explore the{' '}
        <button
          onClick={() => { onNavigate('toolkit'); window.scrollTo({ top: 0 }); }}
          className="underline text-sage-600 hover:text-sage-800"
        >
          Coping Toolkit
        </button>{' '}
        or{' '}
        <button
          onClick={() => { onNavigate('help'); window.scrollTo({ top: 0 }); }}
          className="underline text-sage-600 hover:text-sage-800"
        >
          Find Help
        </button>.
      </p>
    </main>
  );
}

export default function App() {
  const [page, setPage] = useState('home');

  const navigate = (p: string) => setPage(p);

  const renderPage = () => {
    switch (page) {
      case 'home':       return <Home onNavigate={navigate} />;
      case 'anxiety':    return <AnxietyGuide onNavigate={navigate} />;
      case 'topics':     return <Topics onNavigate={navigate} />;
      case 'toolkit':    return <Toolkit onNavigate={navigate} />;
      case 'help':       return <HelpDirectory onNavigate={navigate} />;
      case 'check-in':   return <CheckIn onNavigate={navigate} />;
      case 'depression': return <DepressionGuide onNavigate={navigate} />;
      case 'burnout':    return <BurnoutGuide onNavigate={navigate} />;
      case 'ocd':        return <OcdGuide onNavigate={navigate} />;
      case 'ptsd':       return <PtsdGuide onNavigate={navigate} />;
      case 'adhd':       return <AdhdGuide onNavigate={navigate} />;
      default:           return <Home onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Nav currentPage={page} onNavigate={navigate} />
      <div key={page} className="page-transition">
        <ScrollAnimations>{renderPage()}</ScrollAnimations>
      </div>
      <WellbeingBuddy currentPage={page} onNavigate={navigate} />
    </div>
  );
}

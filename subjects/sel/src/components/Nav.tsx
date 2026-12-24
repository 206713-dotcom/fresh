import { useState } from 'react';
import { Menu, X, Heart } from 'lucide-react';

interface NavProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const links = [
  { label: 'Home', page: 'home' },
  { label: 'Mental Health Topics', page: 'topics' },
  { label: 'Coping Toolkit', page: 'toolkit' },
  { label: 'Wellbeing Check-in', page: 'check-in' },
  { label: 'Find Help', page: 'help' },
];

export default function Nav({ currentPage, onNavigate }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (page: string) => {
    onNavigate(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="bg-white/85 backdrop-blur-xl border-b border-sage-100 z-40 sticky top-0 shadow-sm" role="navigation" aria-label="Main navigation">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-2 group"
          aria-label="MindBridge — Go to home"
        >
          <div className="w-8 h-8 bg-sage-500 rounded-full flex items-center justify-center group-hover:bg-sage-600 transition-colors">
            <Heart className="w-4 h-4 text-white" fill="currentColor" aria-hidden="true" />
          </div>
          <span className="font-display font-semibold text-xl text-sage-800 tracking-tight">
            Mind<span className="text-sage-500">Bridge</span>
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1" role="list">
          {links.map(({ label, page }) => (
            <button
              key={page}
              onClick={() => handleNav(page)}
              role="listitem"
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                currentPage === page
                  ? 'bg-sage-100 text-sage-800 shadow-sm'
                  : 'text-slate-600 hover:text-sage-700 hover:bg-sage-50'
              }`}
              aria-current={currentPage === page ? 'page' : undefined}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg text-sage-700 hover:bg-sage-100 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-sage-100 bg-white/95 backdrop-blur-xl px-4 py-3 flex flex-col gap-1 animate-fade-in">
          {links.map(({ label, page }) => (
            <button
              key={page}
              onClick={() => handleNav(page)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                currentPage === page
                  ? 'bg-sage-100 text-sage-700'
                  : 'text-slate-600 hover:text-sage-700 hover:bg-sage-50'
              }`}
              aria-current={currentPage === page ? 'page' : undefined}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

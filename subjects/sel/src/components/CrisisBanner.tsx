import { useState } from 'react';
import { PhoneCall, MessageSquare, X, AlertCircle } from 'lucide-react';

export default function CrisisBanner() {
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      className="crisis-banner sticky top-0 z-50 bg-sage-900 text-white border-b-4 border-sage-400"
      role="banner"
      aria-label="Crisis support resources"
    >
      <div className="max-w-6xl mx-auto px-4 py-2">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <AlertCircle className="w-4 h-4 text-sage-300 shrink-0" aria-hidden="true" />
            <span className="text-sm font-semibold text-sage-100 tracking-wide">
              Crisis Support Available 24/7
            </span>
            <span className="hidden sm:inline text-sage-300 text-sm mx-1">—</span>
            <a
              href="tel:988"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-bold text-white hover:text-sage-300 transition-colors underline underline-offset-2"
              aria-label="Call or text 988 Suicide and Crisis Lifeline"
            >
              <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" /> 988
            </a>
            <span className="hidden sm:inline text-sage-400 mx-1">·</span>
            <a
              href="sms:741741?body=HELLO"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-bold text-white hover:text-sage-300 transition-colors underline underline-offset-2"
              aria-label="Text HOME to 741741 Crisis Text Line"
            >
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" /> Text HOME to 741741
            </a>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-xs text-sage-300 hover:text-white transition-colors underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-300 rounded"
              aria-expanded={expanded}
              aria-controls="crisis-details"
            >
              {expanded ? 'Less' : 'More resources'}
            </button>
            <button
              onClick={() => setDismissed(true)}
              className="p-1 rounded hover:bg-sage-800 transition-colors"
              aria-label="Dismiss crisis banner"
            >
              <X className="w-4 h-4 text-sage-400" aria-hidden="true" />
            </button>
          </div>
        </div>

        {expanded && (
          <div
            id="crisis-details"
            className="pt-3 pb-2 border-t border-sage-700 mt-2 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 animate-fade-in"
          >
            {[
              { label: '988 Lifeline (US)', sub: 'Call or text 988', href: 'tel:988', icon: PhoneCall },
              { label: 'Crisis Text Line', sub: 'Text HOME to 741741', href: 'sms:741741?body=HOME', icon: MessageSquare },
              { label: 'International Assoc.', sub: 'findahelpline.com', href: 'https://findahelpline.com', icon: PhoneCall },
              { label: 'Emergency Services', sub: 'Call 911 (US) or local emergency', href: 'tel:911', icon: PhoneCall },
            ].map(({ label, sub, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-2 bg-sage-800 rounded-lg px-3 py-2 hover:bg-sage-700 transition-colors group"
              >
                <Icon className="w-4 h-4 text-sage-300 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-white group-hover:text-sage-200">{label}</div>
                  <div className="text-xs text-sage-400">{sub}</div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

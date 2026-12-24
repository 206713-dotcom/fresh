import { ShieldAlert } from 'lucide-react';

export default function Disclaimer() {
  return (
    <aside
      className="bg-warm-100 border border-warm-300 rounded-xl px-5 py-4 flex gap-3 items-start"
      role="note"
      aria-label="Medical disclaimer"
    >
      <ShieldAlert className="w-5 h-5 text-warm-600 shrink-0 mt-0.5" aria-hidden="true" />
      <p className="text-sm text-warm-700 leading-relaxed">
        <strong className="font-semibold">Important:</strong> MindBridge provides general mental health education and peer
        support resources. This content is not a substitute for professional medical advice, diagnosis, or treatment.
        If you need immediate help, please contact a qualified healthcare provider or go to your nearest emergency room.
      </p>
    </aside>
  );
}

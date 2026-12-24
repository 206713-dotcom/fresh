import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Wind, Leaf, Users, Sun, Moon, Cloud, Zap, Heart, ChevronDown, ChevronUp, Check, Sparkles } from 'lucide-react';
import Disclaimer from '../components/Disclaimer';
import ToolkitBalanceIllustration from '../components/ToolkitBalanceIllustration';

interface ToolkitProps {
  onNavigate: (page: string) => void;
}

// ─── Mood Tracker ─────────────────────────────────────────────────────────────
const moodEmojis = [
  { label: 'Thriving', emoji: '😊', value: 5, color: 'bg-sage-100 border-sage-400 text-sage-700' },
  { label: 'Okay', emoji: '🙂', value: 4, color: 'bg-slate-blue-100 border-slate-blue-400 text-slate-blue-700' },
  { label: 'Neutral', emoji: '😐', value: 3, color: 'bg-warm-100 border-warm-300 text-warm-700' },
  { label: 'Struggling', emoji: '😔', value: 2, color: 'bg-orange-100 border-orange-300 text-orange-700' },
  { label: 'Really hard', emoji: '😞', value: 1, color: 'bg-rose-100 border-rose-300 text-rose-700' },
];

function MoodTracker() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const [selected, setSelected] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="soft-card bg-white border border-sage-100 rounded-2xl p-6">
      <div className="flex items-start justify-between mb-1">
        <h3 className="font-display font-semibold text-sage-900 text-lg">Daily Mood Check-In</h3>
        <span className="text-xs text-slate-400">{today}</span>
      </div>
      <p className="text-sm text-slate-500 mb-5">How are you feeling right now? There's no wrong answer.</p>

      <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Select your mood">
        {moodEmojis.map(({ label, emoji, value, color }) => (
          <button
            key={value}
            onClick={() => setSelected(value)}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 text-sm font-medium transition-all ${
              selected === value ? color : 'border-sage-100 bg-sage-50 text-slate-600 hover:border-sage-300'
            }`}
            aria-pressed={selected === value}
          >
            <span aria-hidden="true">{emoji}</span> {label}
          </button>
        ))}
      </div>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Optional: anything you want to note about today? (stays on your device only)"
        rows={3}
        className="w-full border border-sage-200 rounded-xl px-4 py-3 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sage-400 resize-none mb-4"
        aria-label="Optional mood note"
      />

      <div className="flex items-center gap-3">
        <button
          onClick={save}
          disabled={selected === null}
          className="flex items-center gap-2 bg-sage-500 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-sage-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-sm"
        >
          {saved ? <><Check className="w-4 h-4" aria-hidden="true" /> Saved!</> : 'Log today\'s mood'}
        </button>
        <p className="text-xs text-slate-400">Nothing is stored on our servers.</p>
      </div>
    </div>
  );
}

// ─── Thought Challenger ───────────────────────────────────────────────────────
const challengeSteps = [
  { q: 'What\'s the automatic thought?', hint: 'e.g. "I always mess everything up."', key: 'thought' },
  { q: 'What emotion does it bring up?', hint: 'e.g. Shame, dread, anger — and how intense (1–10)?', key: 'emotion' },
  { q: 'What evidence supports this thought?', hint: 'Be specific and honest.', key: 'for' },
  { q: 'What evidence contradicts it?', hint: 'Look for exceptions, counterexamples, partial truths.', key: 'against' },
  { q: 'What\'s a more balanced thought?', hint: 'Not forced positivity — just more accurate.', key: 'balanced' },
];

function ThoughtChallenger() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const current = challengeSteps[step];

  const next = () => {
    if (step < challengeSteps.length - 1) setStep(step + 1);
    else setDone(true);
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setDone(false);
  };

  if (done) {
    return (
      <div className="soft-card bg-white border border-sage-100 rounded-2xl p-6">
        <h3 className="font-display font-semibold text-sage-900 text-lg mb-4">Thought Challenge Complete</h3>
        <div className="space-y-4 mb-6">
          {challengeSteps.map(({ q, key }) => (
            <div key={key} className="bg-sage-50 rounded-xl px-4 py-3">
              <div className="text-xs font-semibold text-sage-600 mb-1">{q}</div>
              <p className="text-sm text-slate-700">{answers[key] || <em className="text-slate-400">skipped</em>}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-3">
          <button
            onClick={reset}
            className="border border-sage-300 text-sage-600 font-semibold px-5 py-2.5 rounded-xl hover:bg-sage-50 transition-colors text-sm"
          >
            Start over
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="soft-card bg-white border border-sage-100 rounded-2xl p-6">
      <h3 className="font-display font-semibold text-sage-900 text-lg mb-1">Thought-Challenging Worksheet</h3>
      <p className="text-sm text-slate-500 mb-5">Based on Cognitive Behavioral Therapy (CBT). Step {step + 1} of {challengeSteps.length}.</p>

      <div className="w-full bg-sage-100 rounded-full h-1.5 mb-6">
        <div
          className="bg-sage-500 h-1.5 rounded-full transition-all duration-300"
          style={{ width: `${((step + 1) / challengeSteps.length) * 100}%` }}
          role="progressbar"
          aria-valuenow={step + 1}
          aria-valuemin={1}
          aria-valuemax={challengeSteps.length}
        />
      </div>

      <label className="block mb-1 font-semibold text-sage-900 text-sm">{current.q}</label>
      <p className="text-xs text-slate-400 italic mb-3">{current.hint}</p>
      <textarea
        key={current.key}
        value={answers[current.key] || ''}
        onChange={(e) => setAnswers({ ...answers, [current.key]: e.target.value })}
        rows={3}
        className="w-full border border-sage-200 rounded-xl px-4 py-3 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sage-400 resize-none mb-4"
        placeholder="Type your answer…"
        aria-label={current.q}
      />
      <button
        onClick={next}
        className="bg-sage-500 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-sage-600 transition-colors text-sm"
      >
        {step < challengeSteps.length - 1 ? 'Next step' : 'Finish'}
      </button>
    </div>
  );
}

// ─── Box Breathing ─────────────────────────────────────────────────────────────
const phases = [
  { label: 'Inhale', color: 'bg-sage-500', textColor: 'text-white', dur: 4 },
  { label: 'Hold', color: 'bg-sage-300', textColor: 'text-sage-900', dur: 4 },
  { label: 'Exhale', color: 'bg-slate-blue-500', textColor: 'text-white', dur: 4 },
  { label: 'Hold', color: 'bg-slate-blue-300', textColor: 'text-slate-900', dur: 4 },
];

function BoxBreathing() {
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [count, setCount] = useState(4);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stateRef = useRef({ phaseIdx: 0, count: 4 });

  const stop = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setRunning(false);
    setPhaseIdx(0);
    setCount(4);
    stateRef.current = { phaseIdx: 0, count: 4 };
  };

  const start = () => {
    setRunning(true);
    stateRef.current = { phaseIdx: 0, count: 4 };
    setPhaseIdx(0);
    setCount(4);
    timerRef.current = setInterval(() => {
      const s = stateRef.current;
      if (s.count > 1) {
        s.count -= 1;
        setCount(s.count);
      } else {
        const next = (s.phaseIdx + 1) % 4;
        s.phaseIdx = next;
        s.count = 4;
        setPhaseIdx(next);
        setCount(4);
      }
    }, 1000);
  };

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  const phase = phases[phaseIdx];

  return (
    <div className="soft-card bg-white border border-sage-100 rounded-2xl p-6 text-center">
      <h3 className="font-display font-semibold text-sage-900 text-lg mb-1">Box Breathing</h3>
      <p className="text-sm text-slate-500 mb-6">4 counts per phase · repeat 4–6 cycles for best effect</p>

      <div
        className={`w-32 h-32 rounded-full mx-auto flex flex-col items-center justify-center mb-6 transition-all duration-700 ${running ? phase.color : 'bg-sage-100'}`}
        aria-live="polite"
        aria-label={running ? `${phase.label} — ${count}` : 'Ready'}
      >
        <span className={`text-3xl font-display font-bold ${running ? phase.textColor : 'text-sage-400'}`}>
          {running ? count : '4'}
        </span>
        <span className={`text-xs font-semibold uppercase tracking-wider mt-1 ${running ? phase.textColor : 'text-sage-400'}`}>
          {running ? phase.label : 'Ready'}
        </span>
      </div>

      <div className="flex justify-center gap-2 mb-6">
        {phases.map((p, i) => (
          <div
            key={i}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              running && phaseIdx === i ? `${p.color} ${p.textColor} scale-110` : 'bg-sage-50 text-sage-500'
            }`}
          >
            {p.label}
          </div>
        ))}
      </div>

      {!running ? (
        <button onClick={start} className="bg-sage-500 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-sage-600 transition-colors text-sm">
          Start breathing
        </button>
      ) : (
        <button onClick={stop} className="border border-sage-300 text-sage-600 font-semibold px-6 py-2.5 rounded-xl hover:bg-sage-50 transition-colors text-sm">
          Stop
        </button>
      )}
    </div>
  );
}

// ─── Grounding 5-4-3-2-1 ──────────────────────────────────────────────────────
const groundSteps = [
  { n: 5, label: 'things you can SEE', prompts: ['A piece of furniture', 'Light coming through a window', 'Your own hands', 'Something blue or green', 'A texture on the wall'] },
  { n: 4, label: 'things you can TOUCH', prompts: ['Press your feet into the floor', 'Feel the fabric of your clothes', 'Touch something cool', 'Squeeze your hands together'] },
  { n: 3, label: 'things you can HEAR', prompts: ['Traffic or wind outside', 'Your own breathing', 'A distant sound'] },
  { n: 2, label: 'things you can SMELL', prompts: ['Something nearby', 'The air in the room'] },
  { n: 1, label: 'thing you can TASTE', prompts: ['Take a sip of water, or notice the taste in your mouth'] },
];

function Grounding() {
  const [step, setStep] = useState(0);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [complete, setComplete] = useState(false);

  const current = groundSteps[step];
  const allChecked = current.prompts.every((_, i) => checked[`${step}-${i}`]);

  const next = () => {
    if (step < groundSteps.length - 1) setStep(step + 1);
    else setComplete(true);
  };

  const reset = () => { setStep(0); setChecked({}); setComplete(false); };

  if (complete) {
    return (
      <div className="soft-card bg-white border border-sage-100 rounded-2xl p-6 text-center">
        <div className="text-4xl mb-3" aria-hidden="true">🌿</div>
        <h3 className="font-display font-semibold text-sage-900 text-lg mb-2">Grounding complete</h3>
        <p className="text-sm text-slate-600 mb-5">Take a slow breath. You're here, you're present, you're okay.</p>
        <button onClick={reset} className="border border-sage-300 text-sage-600 font-semibold px-5 py-2.5 rounded-xl hover:bg-sage-50 transition-colors text-sm">
          Start again
        </button>
      </div>
    );
  }

  return (
    <div className="soft-card bg-white border border-sage-100 rounded-2xl p-6">
      <h3 className="font-display font-semibold text-sage-900 text-lg mb-1">5-4-3-2-1 Grounding</h3>
      <p className="text-sm text-slate-500 mb-5">Check off each one as you notice it. Step {step + 1} of 5.</p>

      <div className="w-full bg-sage-100 rounded-full h-1.5 mb-6">
        <div
          className="bg-sage-500 h-1.5 rounded-full transition-all"
          style={{ width: `${((step) / groundSteps.length) * 100}%` }}
          role="progressbar"
          aria-valuenow={step + 1}
          aria-valuemin={1}
          aria-valuemax={5}
        />
      </div>

      <div className="text-3xl font-display font-bold text-sage-800 mb-0.5">{current.n}</div>
      <div className="text-sm font-semibold text-sage-600 mb-4">{current.label}</div>

      <ul className="space-y-2 mb-5">
        {current.prompts.map((p, i) => {
          const key = `${step}-${i}`;
          return (
            <li key={key}>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={!!checked[key]}
                  onChange={(e) => setChecked({ ...checked, [key]: e.target.checked })}
                  className="w-4 h-4 rounded accent-sage-500"
                  aria-label={p}
                />
                <span className={`text-sm transition-colors ${checked[key] ? 'line-through text-slate-400' : 'text-slate-700'}`}>{p}</span>
              </label>
            </li>
          );
        })}
      </ul>

      <button
        onClick={next}
        disabled={!allChecked}
        className="bg-sage-500 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-sage-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-sm"
      >
        {step < groundSteps.length - 1 ? `Next: ${groundSteps[step + 1].n} things` : 'Finish'}
      </button>
    </div>
  );
}

// ─── Supporting Others ────────────────────────────────────────────────────────
const dosAndDonts = [
  { do: 'Ask open questions: "How are you really doing?"', dont: 'Start with advice or solutions right away' },
  { do: 'Listen without judgment or minimizing', dont: 'Say "just be positive" or "it could be worse"' },
  { do: 'Check in regularly, even briefly', dont: 'Disappear after an initial conversation' },
  { do: 'Ask what kind of support they need', dont: 'Assume you know what they need' },
  { do: 'Share resources or offer to help find them', dont: 'Diagnose or label their experience for them' },
  { do: 'Take care of your own mental health too', dont: 'Take full responsibility for their recovery' },
];

function SupportingOthers() {
  const [open, setOpen] = useState(false);
  return (
    <div className="soft-card bg-white border border-sage-100 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-6 py-5 flex items-center justify-between hover:bg-sage-50 transition-colors"
        aria-expanded={open}
      >
        <div>
          <h3 className="font-display font-semibold text-sage-900 text-lg">Supporting a loved one</h3>
          <p className="text-sm text-slate-500 mt-0.5">What to say — and what not to say — when someone is struggling</p>
        </div>
        {open ? <ChevronUp className="w-5 h-5 text-sage-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-sage-400 shrink-0" />}
      </button>
      {open && (
        <div className="px-6 pb-6 animate-fade-in">
          <div className="grid sm:grid-cols-2 gap-3">
            {dosAndDonts.map(({ do: doItem, dont }, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-start gap-2 bg-sage-50 rounded-xl p-3">
                  <Check className="w-4 h-4 text-sage-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm text-slate-700">{doItem}</span>
                </div>
                <div className="flex items-start gap-2 bg-rose-50 rounded-xl p-3">
                  <span className="text-rose-400 font-bold shrink-0 text-sm" aria-hidden="true">✕</span>
                  <span className="text-sm text-slate-600">{dont}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 bg-slate-blue-50 border border-slate-blue-100 rounded-xl px-4 py-3">
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>Remember:</strong> You cannot fix someone else's mental health — and that's okay.
              Your presence, consistency, and non-judgment are more powerful than any perfect words.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Habit Log ────────────────────────────────────────────────────────────────
const habits = [
  { id: 'sleep', label: '7–9 hrs sleep', icon: Moon },
  { id: 'move', label: 'Moved my body', icon: Zap },
  { id: 'outside', label: 'Time outside', icon: Sun },
  { id: 'water', label: 'Drank enough water', icon: Cloud },
  { id: 'connect', label: 'Connected with someone', icon: Heart },
  { id: 'screen', label: 'Screen break (30+ min)', icon: Leaf },
];

function HabitLog() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const [log, setLog] = useState<Record<string, boolean>>({});
  const todayIdx = new Date().getDay(); // 0=Sun
  const adjustedToday = todayIdx === 0 ? 6 : todayIdx - 1;

  const toggle = (habitId: string, dayIdx: number) => {
    const key = `${habitId}-${dayIdx}`;
    setLog((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="soft-card bg-white border border-sage-100 rounded-2xl p-6 overflow-x-auto">
      <h3 className="font-display font-semibold text-sage-900 text-lg mb-1">Weekly Habit Log</h3>
      <p className="text-sm text-slate-500 mb-5">Small actions compound. Track what you manage each day — no pressure.</p>
      <table className="w-full min-w-[420px] text-sm" aria-label="Weekly habit tracker">
        <thead>
          <tr>
            <th className="text-left text-xs text-slate-400 font-medium pb-2 pr-4 w-40">Habit</th>
            {days.map((d, i) => (
              <th
                key={i}
                className={`text-center text-xs font-semibold pb-2 w-10 ${
                  i === adjustedToday ? 'text-sage-600' : 'text-slate-400'
                }`}
              >
                {d}
                {i === adjustedToday && <span className="block w-1 h-1 bg-sage-500 rounded-full mx-auto mt-0.5" aria-label="today" />}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {habits.map(({ id, label, icon: Icon }) => (
            <tr key={id} className="border-t border-sage-50">
              <td className="py-2 pr-4">
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-sage-400 shrink-0" aria-hidden="true" />
                  <span className="text-slate-700">{label}</span>
                </div>
              </td>
              {days.map((_, i) => {
                const key = `${id}-${i}`;
                const checked = !!log[key];
                return (
                  <td key={i} className="py-2 text-center">
                    <button
                      onClick={() => toggle(id, i)}
                      aria-label={`${label} on ${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}: ${checked ? 'done' : 'not done'}`}
                      aria-pressed={checked}
                      className={`w-8 h-8 rounded-lg border-2 transition-all text-xs font-bold mx-auto flex items-center justify-center ${
                        checked
                          ? 'bg-sage-500 border-sage-500 text-white'
                          : 'border-sage-200 text-transparent hover:border-sage-300'
                      }`}
                    >
                      {checked ? '✓' : '·'}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Low-motivation day guide ─────────────────────────────────────────────────
const lowMotSteps = [
  { title: 'Start with 2 minutes', body: 'Don\'t aim for productivity. Set a timer for 2 minutes and do one thing — wash a cup, step outside, drink water. Two minutes is enough.' },
  { title: 'Lower the bar on purpose', body: 'If your goal was "work out for an hour," make it "put on workout clothes." Progress isn\'t proportional to effort on hard days.' },
  { title: 'Name what you\'re feeling', body: 'Saying "I\'m having a low-energy day" out loud or writing it down reduces the guilt spiral and helps your brain stop fighting itself.' },
  { title: 'Protect one anchor habit', body: 'Pick one small routine (drinking tea, going outside briefly, a 5-minute stretch) and protect it even on the worst days. Anchors keep you from drifting completely.' },
  { title: 'Rest without guilt', body: 'If your body is telling you to rest, that\'s information — not failure. Resting when depleted is productive. Recovery is a non-negotiable part of the process.' },
];

function LowMotivation() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="soft-card bg-white border border-sage-100 rounded-2xl p-6">
      <h3 className="font-display font-semibold text-sage-900 text-lg mb-1">Surviving a low-motivation day</h3>
      <p className="text-sm text-slate-500 mb-5">Practical steps that don't require energy you don't have.</p>
      <div className="space-y-2">
        {lowMotSteps.map(({ title, body }, i) => (
          <div key={i} className="border border-sage-100 rounded-xl overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full text-left px-4 py-3 flex items-center justify-between hover:bg-sage-50 transition-colors"
              aria-expanded={open === i}
            >
              <span className="text-sm font-semibold text-slate-800">{i + 1}. {title}</span>
              {open === i
                ? <ChevronUp className="w-4 h-4 text-sage-400 shrink-0" aria-hidden="true" />
                : <ChevronDown className="w-4 h-4 text-sage-400 shrink-0" aria-hidden="true" />}
            </button>
            {open === i && (
              <div className="px-4 pb-3 text-sm text-slate-600 leading-relaxed animate-fade-in border-t border-sage-50 pt-2">
                {body}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const sections = [
  { id: 'mood', label: 'Mood Check-In', icon: Sun, component: MoodTracker, prompt: 'Name what is here', summary: 'Pause and notice how today actually feels.', surface: 'toolkit-stage-warm' },
  { id: 'breathe', label: 'Box Breathing', icon: Wind, component: BoxBreathing, prompt: 'Slow the moment down', summary: 'Follow a steady visual rhythm for as long as you need.', surface: 'toolkit-stage-blue' },
  { id: 'ground', label: '5-4-3-2-1', icon: Leaf, component: Grounding, prompt: 'Come back to your senses', summary: 'Reconnect with the room around you, one sense at a time.', surface: 'toolkit-stage-sage' },
  { id: 'thought', label: 'Thought Challenger', icon: Cloud, component: ThoughtChallenger, prompt: 'Make room for another view', summary: 'Untangle a difficult thought without forcing positivity.', surface: 'toolkit-stage-lilac' },
  { id: 'habit', label: 'Habit Log', icon: Zap, component: HabitLog, prompt: 'Notice the small wins', summary: 'Give ordinary acts of care the credit they deserve.', surface: 'toolkit-stage-sun' },
  { id: 'support', label: 'Supporting Others', icon: Users, component: SupportingOthers, prompt: 'Show up with care', summary: 'Find useful words for being beside someone who is struggling.', surface: 'toolkit-stage-blue' },
  { id: 'lowmot', label: 'Low-Motivation Day', icon: Moon, component: LowMotivation, prompt: 'Make today a little lighter', summary: 'Choose a next step that matches the energy you have.', surface: 'toolkit-stage-lilac' },
];

export default function Toolkit({ onNavigate }: ToolkitProps) {
  const [active, setActive] = useState('mood');
  const [explored, setExplored] = useState<Set<string>>(() => new Set(['mood']));
  const activeIndex = sections.findIndex((section) => section.id === active);

  const scrollTo = (id: string) => {
    setActive(id);
    setExplored((current) => new Set(current).add(id));
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const id = visible.target.id;
        setActive(id);
        setExplored((current) => {
          if (current.has(id)) return current;
          return new Set(current).add(id);
        });
      },
      { threshold: [0.3, 0.55], rootMargin: '-15% 0px -35% 0px' },
    );
    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <button
        onClick={() => { onNavigate('home'); window.scrollTo({ top: 0 }); }}
        className="inline-flex items-center gap-1.5 text-sm text-sage-600 hover:text-sage-800 mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to Home
      </button>

      <header className="relative overflow-hidden mb-8 animate-fade-in rounded-3xl bg-gradient-to-br from-slate-blue-600 via-slate-blue-500 to-sage-500 px-6 py-10 sm:px-10 text-white shadow-xl">
        <div className="absolute -right-10 -top-12 w-48 h-48 rounded-full bg-white/10 float-softly" aria-hidden="true" />
        <div className="absolute right-20 -bottom-16 w-40 h-40 rounded-full bg-sage-200/20 float-softly [animation-delay:1.2s]" aria-hidden="true" />
        <div className="relative grid md:grid-cols-[1fr_auto] items-center gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> Coping Toolkit
            </div>
            <h1 className="text-4xl font-display font-bold text-white mb-3">A softer place to reset</h1>
            <p className="text-lg text-slate-blue-50 leading-relaxed max-w-2xl">
              Pick one small tool for this moment. There is nothing to finish, no score to reach, and nothing leaves your device.
            </p>
          </div>
          <ToolkitBalanceIllustration />
        </div>
      </header>

      <div className="mb-8">
        <Disclaimer />
      </div>

      <section className="toolkit-journey mb-8" aria-labelledby="toolkit-journey-title">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 text-slate-blue-600 mb-1">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span className="text-xs font-extrabold uppercase tracking-widest">Your small wins</span>
            </div>
            <h2 id="toolkit-journey-title" className="font-display font-bold text-xl text-sage-900">
              {explored.size === sections.length ? 'You explored the whole toolkit.' : `${explored.size} of ${sections.length} tools explored`}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Exploring counts. You never have to finish an exercise for it to be worthwhile.
            </p>
          </div>
          <div className="flex items-center gap-2" aria-label={`${explored.size} of ${sections.length} tools explored`}>
            {sections.map(({ id, label }) => (
              <span
                key={id}
                title={label}
                className={`toolkit-progress-dot ${explored.has(id) ? 'toolkit-progress-dot-complete' : ''}`}
              >
                {explored.has(id) && <Check className="w-3 h-3" aria-hidden="true" />}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Nav tabs */}
      <div className="mb-3 flex items-center justify-between text-xs font-semibold text-slate-500">
        <span>Choose what feels useful</span>
        <span>Viewing tool {activeIndex + 1}</span>
      </div>
      <div className="w-full h-1.5 bg-slate-blue-100 rounded-full mb-4 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-slate-blue-500 to-sage-400 rounded-full transition-all duration-500" style={{ width: `${(explored.size / sections.length) * 100}%` }} />
      </div>
      <nav aria-label="Toolkit sections" className="flex gap-2 mb-10 sticky top-16 bg-white/85 backdrop-blur-xl p-3 -mx-2 z-30 rounded-2xl border border-slate-blue-100 shadow-sm overflow-x-auto">
        {sections.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            className={`shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition-all border ${
              active === id
                ? 'bg-slate-blue-600 text-white border-slate-blue-600 shadow-md -translate-y-0.5'
                : 'border-slate-blue-100 text-slate-blue-700 hover:border-slate-blue-300 hover:bg-slate-blue-50 bg-white'
            }`}
            aria-current={active === id ? 'true' : undefined}
          >
            {explored.has(id) ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Icon className="w-3.5 h-3.5" aria-hidden="true" />} {label}
          </button>
        ))}
      </nav>

      <div className="space-y-12">
        {sections.map(({ id, label, icon: Icon, component: Tool, prompt, summary, surface }, index) => (
          <section
            id={id}
            key={id}
            className={`toolkit-stage ${surface} scroll-mt-36`}
            aria-labelledby={`${id}-h`}
          >
            <div className="toolkit-stage-orb" aria-hidden="true" />
            <header className="toolkit-stage-header">
              <div className="toolkit-stage-icon">
                <Icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-slate-blue-600">
                    Tool {String(index + 1).padStart(2, '0')}
                  </span>
                  {explored.has(id) && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/75 px-2 py-0.5 text-xs font-bold text-sage-700">
                      <Check className="w-3 h-3" aria-hidden="true" /> Explored
                    </span>
                  )}
                </div>
                <h2 id={`${id}-h`} className="font-display text-2xl sm:text-3xl font-bold text-sage-900">{prompt}</h2>
                <p className="text-sm sm:text-base text-slate-600 mt-1">{summary}</p>
              </div>
            </header>
            <div className="toolkit-tool" aria-label={label}>
              <Tool />
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ClipboardCheck, Lock, RotateCcw } from 'lucide-react';

type AreaId = 'anxiety' | 'depression' | 'burnout' | 'ocd' | 'ptsd' | 'adhd';
type AnswerMap = Record<string, number>;

type Area = {
  id: AreaId;
  title: string;
  note: string;
  questions: { id: string; text: string }[];
};

const areas: Area[] = [
  {
    id: 'anxiety',
    title: 'Worry & tension',
    note: 'Patterns sometimes associated with anxiety',
    questions: [
      { id: 'anx-1', text: 'How often has worry felt difficult to set aside, even when you wanted to focus on something else?' },
      { id: 'anx-2', text: 'How often have ordinary situations left you feeling physically tense, restless, or on edge?' },
      { id: 'anx-3', text: 'How often have worries made school, work, sleep, or time with other people harder?' },
    ],
  },
  {
    id: 'depression',
    title: 'Mood & interest',
    note: 'Patterns sometimes associated with depression',
    questions: [
      { id: 'dep-1', text: 'How often have you felt low, empty, or emotionally numb?' },
      { id: 'dep-2', text: 'How often have activities you usually value felt less interesting or enjoyable?' },
      { id: 'dep-3', text: 'How often have low energy or difficulty concentrating affected everyday tasks?' },
    ],
  },
  {
    id: 'burnout',
    title: 'Overload & exhaustion',
    note: 'Patterns sometimes associated with burnout',
    questions: [
      { id: 'bur-1', text: 'How often have you felt exhausted by ongoing school, work, caring, or family demands?' },
      { id: 'bur-2', text: 'How often have you felt detached, cynical, or less connected to responsibilities you usually care about?' },
      { id: 'bur-3', text: 'How often has rest felt insufficient because the same pressures quickly return?' },
    ],
  },
  {
    id: 'ocd',
    title: 'Unwanted thoughts & rituals',
    note: 'Patterns sometimes associated with OCD',
    questions: [
      { id: 'ocd-1', text: 'How often have unwanted thoughts or doubts returned even though you did not want them?' },
      { id: 'ocd-2', text: 'How often have you felt driven to repeat an action or mental routine to reduce uncertainty?' },
      { id: 'ocd-3', text: 'How often have these thoughts or routines taken time from school, work, sleep, or relationships?' },
    ],
  },
  {
    id: 'ptsd',
    title: 'Stress after difficult experiences',
    note: 'Patterns that can occur after trauma or severe stress',
    questions: [
      { id: 'pts-1', text: 'How often have ordinary reminders of a difficult experience made you feel suddenly on edge or unsettled?' },
      { id: 'pts-2', text: 'How often have you avoided places, conversations, or activities because they felt connected to a difficult experience?' },
      { id: 'pts-3', text: 'How often have feeling watchful, easily startled, or unable to settle affected daily life or sleep?' },
    ],
  },
  {
    id: 'adhd',
    title: 'Attention & organization',
    note: 'Longstanding patterns sometimes associated with ADHD',
    questions: [
      { id: 'adh-1', text: 'How often do you lose track of tasks, time, or belongings even when you are making an effort?' },
      { id: 'adh-2', text: 'How often is starting or finishing a multi-step task difficult without outside structure?' },
      { id: 'adh-3', text: 'How often do distractibility, restlessness, or acting quickly affect more than one part of daily life?' },
    ],
  },
];

const options = [
  { value: 0, label: 'Never or rarely' },
  { value: 1, label: 'Some days' },
  { value: 2, label: 'About half the days' },
  { value: 3, label: 'Most or nearly every day' },
];

const progressWidths = [
  'w-0',
  'w-[11%]',
  'w-[22%]',
  'w-1/3',
  'w-[44%]',
  'w-[56%]',
  'w-2/3',
  'w-[78%]',
  'w-[89%]',
  'w-full',
];

function bandFor(score: number) {
  if (score >= 7) return { label: 'A stronger pattern to discuss', color: 'bg-warm-400', text: 'Your answers suggest this area is affecting daily life often enough to be worth discussing with a qualified professional or trusted adult.' };
  if (score >= 4) return { label: 'Some patterns worth noticing', color: 'bg-slate-blue-400', text: 'You noticed several experiences in this area. Tracking when they happen and what they affect may help you decide whether to seek support.' };
  return { label: 'Few patterns in this check-in', color: 'bg-sage-300', text: 'Your answers showed fewer frequent patterns here. This does not rule anything in or out, especially if a particular experience is distressing.' };
}

export default function WellbeingCheckIn({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [finished, setFinished] = useState(false);
  const area = areas[step];
  const answeredInArea = area.questions.filter((question) => answers[question.id] !== undefined).length;
  const totalAnswered = Object.keys(answers).length;

  const results = useMemo(() => areas.map((item) => ({
    ...item,
    score: item.questions.reduce((sum, question) => sum + (answers[question.id] ?? 0), 0),
  })).sort((a, b) => b.score - a.score), [answers]);

  const reset = () => {
    setStarted(false);
    setStep(0);
    setAnswers({});
    setFinished(false);
  };

  if (!started) {
    return (
      <section className="mt-14 rounded-3xl bg-sage-900 text-white p-6 sm:p-9" aria-labelledby="check-in-title">
        <div className="flex items-center gap-2 text-sage-300 text-xs font-bold uppercase tracking-widest mb-3">
          <ClipboardCheck className="w-4 h-4" aria-hidden="true" /> Private guided reflection
        </div>
        <h2 id="check-in-title" className="text-3xl font-display font-bold mb-3">Explore patterns in your wellbeing</h2>
        <p className="text-sage-100 leading-relaxed max-w-3xl mb-5">
          Answer 18 questions across six areas. At the end, you’ll receive a personal learning map showing which
          topics may be useful to explore. This is educational and cannot tell you whether you have a condition.
        </p>
        <div className="grid sm:grid-cols-3 gap-3 mb-6 text-sm">
          <div className="rounded-xl bg-white/10 p-4"><strong className="block text-white mb-1">About 5 minutes</strong><span className="text-sage-200">Six short sections</span></div>
          <div className="rounded-xl bg-white/10 p-4"><strong className="block text-white mb-1">No diagnosis</strong><span className="text-sage-200">Patterns, not medical conclusions</span></div>
          <div className="rounded-xl bg-white/10 p-4"><strong className="flex items-center gap-1.5 text-white mb-1"><Lock className="w-3.5 h-3.5" /> Stays in this tab</strong><span className="text-sage-200">Answers are not submitted</span></div>
        </div>
        <p className="rounded-xl border border-warm-300/40 bg-warm-400/10 px-4 py-3 text-sm text-warm-100 leading-relaxed mb-6">
          Important: this check-in is not a validated screening test and is not medical advice. Similar experiences
          can have many causes. If something is distressing or disrupting daily life, speak with a qualified
          healthcare professional, school counselor, or trusted adult regardless of the result.
        </p>
        <button type="button" onClick={() => setStarted(true)} className="inline-flex items-center gap-2 rounded-xl bg-white text-sage-900 font-bold px-5 py-3 text-sm hover:bg-sage-50 transition-colors">
          Begin the check-in <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </section>
    );
  }

  if (finished) {
    return (
      <section className="mt-14 rounded-3xl border border-sage-200 bg-white p-6 sm:p-9" aria-labelledby="results-title" aria-live="polite">
        <p className="text-xs font-bold uppercase tracking-widest text-sage-600 mb-2">Your private learning map</p>
        <h2 id="results-title" className="text-3xl font-display font-bold text-sage-900 mb-3">Patterns to explore, not a diagnosis</h2>
        <p className="text-slate-600 leading-relaxed max-w-3xl mb-7">
          These bars summarize frequency in this check-in only. They cannot confirm or exclude any condition.
          Duration, context, physical health, development, and impact all matter in a professional assessment.
        </p>
        <div className="space-y-4">
          {results.map((result) => {
            const band = bandFor(result.score);
            return (
              <article key={result.id} className="rounded-2xl border border-sage-100 p-5">
                <div className="flex flex-wrap justify-between gap-2 mb-2">
                  <div><h3 className="font-display font-bold text-sage-900">{result.title}</h3><p className="text-xs text-slate-500">{result.note}</p></div>
                  <span className="text-xs font-bold text-sage-700 bg-sage-50 rounded-full px-3 py-1 h-fit">{band.label}</span>
                </div>
                <div className="h-2.5 rounded-full bg-sage-50 overflow-hidden mb-3" aria-label={`${result.title}: ${result.score} of 9 frequency points`}>
                  <div className={`h-full rounded-full ${band.color} ${progressWidths[result.score]}`} />
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-3">{band.text}</p>
                <button type="button" onClick={() => { onNavigate(result.id); window.scrollTo({ top: 0 }); }} className="inline-flex items-center gap-1.5 text-sm font-bold text-sage-700 hover:text-sage-900">
                  Explore the {result.id === 'ocd' || result.id === 'adhd' || result.id === 'ptsd' ? result.id.toUpperCase() : result.id} guide
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
        <div className="mt-7 rounded-2xl bg-warm-50 border border-warm-200 p-5">
          <h3 className="font-display font-bold text-sage-900 mb-2">What to do with this result</h3>
          <ul className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>• Look at patterns over time rather than treating one answer as proof.</li>
            <li>• Consider what is affecting school, work, sleep, relationships, or everyday routines.</li>
            <li>• Share specific examples with a qualified professional or trusted adult if you want support.</li>
            <li>• Seek professional help whenever symptoms concern you, even if a bar appears low.</li>
          </ul>
        </div>
        <button type="button" onClick={reset} className="mt-6 inline-flex items-center gap-2 rounded-xl border border-sage-300 text-sage-800 font-bold px-5 py-2.5 text-sm hover:bg-sage-50 transition-colors">
          <RotateCcw className="w-4 h-4" aria-hidden="true" /> Clear answers and restart
        </button>
      </section>
    );
  }

  return (
    <section className="mt-14 rounded-3xl border border-sage-200 bg-sage-50 p-5 sm:p-8" aria-labelledby="question-title">
      <div className="flex flex-wrap justify-between gap-3 mb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-sage-600">Section {step + 1} of {areas.length}</p>
          <h2 id="question-title" className="text-2xl font-display font-bold text-sage-900">{area.title}</h2>
          <p className="text-sm text-slate-500">{area.note}</p>
        </div>
        <span className="text-xs font-bold text-sage-700">{totalAnswered} of 18 answered</span>
      </div>
      <div className="flex gap-2 mb-7" aria-label={`Section ${step + 1} of ${areas.length}`}>
        {areas.map((item, index) => <div key={item.id} className={`h-1.5 flex-1 rounded-full ${index <= step ? 'bg-sage-500' : 'bg-sage-200'}`} />)}
      </div>
      <p className="text-sm text-slate-600 mb-5">Choose the answer that best reflects recent weeks, or a longstanding pattern where the question says so.</p>
      <div className="space-y-5">
        {area.questions.map((question, questionIndex) => (
          <fieldset key={question.id} className="rounded-2xl bg-white border border-sage-100 p-5">
            <legend className="font-semibold text-slate-800 px-1 mb-3">{questionIndex + 1}. {question.text}</legend>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {options.map((option) => {
                const selected = answers[question.id] === option.value;
                return (
                  <button key={option.value} type="button" onClick={() => setAnswers((current) => ({ ...current, [question.id]: option.value }))} aria-pressed={selected}
                    className={`rounded-xl border px-3 py-3 text-sm text-left transition-colors ${selected ? 'bg-sage-600 border-sage-600 text-white' : 'bg-white border-sage-200 text-slate-600 hover:bg-sage-50 hover:border-sage-400'}`}>
                    <span className="flex items-center justify-between gap-2">{option.label}{selected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 mt-7">
        <button type="button" onClick={() => setStep((current) => current - 1)} disabled={step === 0} className="inline-flex items-center gap-1.5 text-sm font-bold text-sage-700 disabled:opacity-40">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Previous
        </button>
        <button type="button" disabled={answeredInArea < area.questions.length} onClick={() => step === areas.length - 1 ? setFinished(true) : setStep((current) => current + 1)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-sage-600 hover:bg-sage-700 text-white font-bold px-5 py-2.5 text-sm disabled:opacity-40 disabled:cursor-not-allowed">
          {step === areas.length - 1 ? 'Build my learning map' : 'Next section'} <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, GitBranch, RotateCcw, Sparkles } from 'lucide-react';

type Choice = { label: string; outcome: string };
type Moment = { time: string; situation: string; choices: [Choice, Choice] };
type Story = {
  name: string;
  age: number;
  life: string;
  personality: string;
  background: string;
  condition: string;
  moments: Moment[];
  learning: { symptoms: string; reaction: string; myth: string; notMean: string; everyday: string; support: string };
};

type RippleTheme = 'connection' | 'structure' | 'breathing-room' | 'persistence';

const rippleDetails: Record<RippleTheme, { label: string; effect: string; ending: string }> = {
  connection: {
    label: 'Connection',
    effect: 'Someone else now has a chance to understand and respond.',
    ending: 'By the end of the day, support is more visible. The condition has not disappeared, but the character is carrying less of it alone.',
  },
  structure: {
    label: 'Structure',
    effect: 'The next part of the day may feel more predictable and easier to begin.',
    ending: 'Small plans create a clearer path through the day. Structure supports the character without suggesting that organization alone can treat a condition.',
  },
  'breathing-room': {
    label: 'Breathing room',
    effect: 'A pause protects some energy for whatever comes next.',
    ending: 'The day contains more room for rest and boundaries. This does not solve everything, but it may reduce the pressure building around everyday tasks.',
  },
  persistence: {
    label: 'Persistence',
    effect: 'The character keeps moving while managing feelings that may still be difficult.',
    ending: 'The character reaches the end of the day through persistence. Their effort matters, and needing more support would not make that effort less real.',
  },
};

function getRippleTheme(label: string): RippleTheme {
  const normalized = label.toLowerCase();
  if (/(talk|tell|ask|share|trusted|support|teacher|manager|counselor|group)/.test(normalized)) return 'connection';
  if (/(plan|list|check|calendar|steps|roles|deadline|routine|details)/.test(normalized)) return 'structure';
  if (/(rest|pause|time|break|space|short|another day|postpone|cannot cover|step out)/.test(normalized)) return 'breathing-room';
  return 'persistence';
}

const stories: Record<string, Story> = {
  anxiety: {
    name: 'Alex', age: 16, life: 'a secondary school student', personality: 'Thoughtful and fond of drawing and science',
    background: 'Alex enjoys school but has been worrying about speaking in class for months.',
    condition: 'Anxiety can make everyday uncertainty feel threatening. It may affect thoughts, the body, and daily choices.',
    moments: [
      { time: 'Morning · Waking up and getting ready', situation: 'Alex wakes up thinking about a class presentation. While getting ready, they notice a racing heart and keep imagining mistakes.', choices: [
        { label: 'Talk to a trusted adult before school', outcome: 'Alex tells their parent what is on their mind. The worry does not vanish, but they feel less alone. Anxiety can cause physical feelings even when there is no immediate danger.' },
        { label: 'Keep the worry to themself', outcome: 'Alex leaves for school still carrying the worry. Many people with anxiety find it hard to share their fears; that does not mean they are overreacting.' },
      ] },
      { time: 'Late morning · At school', situation: 'Before the presentation, Alex worries that classmates will judge them.', choices: [
        { label: 'Ask the teacher for a moment to prepare', outcome: 'The teacher offers a short pause. Having a small accommodation can help Alex participate without pretending they feel fine.' },
        { label: 'Try presenting without asking for help', outcome: 'Alex gets through part of it while feeling tense. Effort and anxiety can exist at the same time; speaking up is not the only measure of progress.' },
      ] },
      { time: 'Afternoon · Friends and an unexpected change', situation: 'A friend suggests a last-minute group project meeting. Alex likes their friends but starts worrying about getting everything wrong.', choices: [
        { label: 'Ask what the group needs and suggest a plan', outcome: 'A clear plan helps Alex know where to begin. Uncertainty can amplify anxious thoughts, and structure may make a task feel manageable.' },
        { label: 'Say they need a little time to decide', outcome: 'Alex takes a pause before replying. Taking time is a reasonable response; it does not make them a bad friend.' },
      ] },
      { time: 'Evening · Home and bedtime', situation: 'Back home, Alex replays the day while trying to finish homework and settle down for sleep.', choices: [
        { label: 'Write down tomorrow’s tasks and rest', outcome: 'Alex puts the list aside at bedtime. Writing things down may help separate a plan from repeated worry.' },
        { label: 'Tell someone the day felt difficult', outcome: 'Alex talks to a trusted adult. Sharing worries can open the door to support if anxiety keeps affecting sleep or school.' },
      ] },
    ],
    learning: { symptoms: 'Repeated worry, a racing heart, and difficulty settling down.', reaction: 'Alex’s mind treats uncertain situations as possible threats, even when the situations are ordinary.', myth: 'Anxiety is not simply “thinking too much” or a failure to try hard enough.', notMean: 'It does not necessarily mean Alex cannot present, make friends, or succeed at school.', everyday: 'It can make school tasks, plans with friends, and sleep more tiring.', support: 'A trusted adult, teacher, counselor, or healthcare professional can help Alex find useful strategies; therapy can help too.' },
  },
  depression: {
    name: 'Maya', age: 17, life: 'a student preparing for exams', personality: 'Creative and usually enthusiastic about music',
    background: 'Recently Maya has had less energy and has stopped enjoying the activities she used to look forward to.',
    condition: 'Depression can affect mood, motivation, energy, concentration, and enjoyment. It is more than an occasional sad day.',
    moments: [
      { time: 'Morning · Waking up and getting ready', situation: 'Maya wakes up feeling tired after a full night in bed. Getting dressed for school takes more effort than usual.', choices: [
        { label: 'Choose one small first step', outcome: 'Maya starts by getting dressed. A small step can make a difficult morning more manageable; it is not a cure for depression.' },
        { label: 'Tell a parent how hard mornings have been', outcome: 'Maya shares what has been happening. Fatigue can be part of depression, and asking for support is reasonable.' },
      ] },
      { time: 'Midday · School and an assignment', situation: 'In class, Maya struggles to focus on an assignment she would usually find interesting.', choices: [
        { label: 'Ask the teacher to help break it into steps', outcome: 'The teacher helps Maya start with one section. Concentration problems are real; they are not proof of laziness.' },
        { label: 'Work on a small part and check in later', outcome: 'Maya finishes a few lines. On a low-energy day, a little progress still counts.' },
      ] },
      { time: 'Afternoon · Friends and a changed plan', situation: 'A friend invites Maya to a music club, but the meeting time has changed. Maya feels disconnected and unsure whether to go.', choices: [
        { label: 'Tell the friend they might come for a short while', outcome: 'Maya gives herself a flexible option. Depression can reduce interest even in things someone cares about.' },
        { label: 'Decline and suggest another day', outcome: 'Maya rests and keeps the connection open. Needing rest is not the same as not caring about friends.' },
      ] },
      { time: 'Evening · Home and sleep', situation: 'At home, Maya notices that low energy and loss of interest have been affecting several weeks of her life.', choices: [
        { label: 'Ask a trusted adult about getting support', outcome: 'Maya starts a conversation about seeing a healthcare professional. Persistent changes in mood and energy deserve care.' },
        { label: 'Write down what has changed to share later', outcome: 'Maya notes patterns in sleep, energy, and interest. This may make it easier to explain what has been happening when she talks to someone.' },
      ] },
    ],
    learning: { symptoms: 'Low energy, loss of interest, and trouble concentrating.', reaction: 'Depression can make ordinary tasks feel much heavier, even when Maya wants to do them.', myth: 'Depression is not laziness or just a bad mood someone can switch off.', notMean: 'It does not mean Maya does not care about music, friends, or her future.', everyday: 'It can affect routines, schoolwork, friendships, and sleep.', support: 'A healthcare professional can assess persistent symptoms. Therapy, practical support, and sometimes medication can help.' },
  },
  burnout: {
    name: 'Sam', age: 18, life: 'a student with a part-time café job', personality: 'Reliable and interested in photography',
    background: 'Sam has been balancing exams, work shifts, and family responsibilities without much time to recover.',
    condition: 'Burnout is a response to prolonged stress and overload. It can bring exhaustion, detachment, and a reduced sense of effectiveness.',
    moments: [
      { time: 'Morning · Waking up and getting ready', situation: 'Sam wakes up exhausted and dreads a day of classes followed by a work shift.', choices: [
        { label: 'Look at what can be postponed', outcome: 'Sam notices that one non-urgent task can wait. Reducing overload can matter more than trying to push through every demand.' },
        { label: 'Tell a family member they need help today', outcome: 'Sam asks for help with a chore. Burnout is not a personal failure; the amount on someone’s plate matters.' },
      ] },
      { time: 'Midday · School and a task', situation: 'During a group assignment, Sam finds it hard to focus and feels unusually detached from a subject they once enjoyed.', choices: [
        { label: 'Agree on a smaller, clear contribution', outcome: 'Sam takes on one realistic section. A smaller workload can protect energy without abandoning the group.' },
        { label: 'Let the teacher know they are overloaded', outcome: 'The teacher discusses possible adjustments. Support and boundaries are often part of recovering from chronic stress.' },
      ] },
      { time: 'Afternoon · Friends and a schedule change', situation: 'A coworker asks Sam to cover an unexpected shift. Sam also planned to see friends after school.', choices: [
        { label: 'Say they cannot cover the extra shift', outcome: 'Sam keeps their existing plans and rest time. Boundaries can feel awkward but are not selfish.' },
        { label: 'Ask the manager about another solution', outcome: 'Sam explains their availability. Problem-solving with others is more sustainable than carrying every request alone.' },
      ] },
      { time: 'Evening · Home and sleep', situation: 'Sam gets home and realizes their exhaustion has lasted for weeks, including days off.', choices: [
        { label: 'Plan a genuine break and talk to someone', outcome: 'Sam makes space to rest and asks a trusted adult for help reviewing commitments. Recovery may require changes, not just one evening off.' },
        { label: 'Make an appointment to discuss the fatigue', outcome: 'Sam plans to speak with a healthcare professional. Ongoing exhaustion can have several causes worth checking.' },
      ] },
    ],
    learning: { symptoms: 'Exhaustion, detachment, and difficulty focusing after prolonged overload.', reaction: 'Sam has had too many demands and too little recovery time.', myth: 'Burnout is not laziness or a sign that someone simply needs to be more productive.', notMean: 'It does not mean Sam dislikes school, work, or their friends.', everyday: 'It can make routine tasks harder and leave little energy for interests or relationships.', support: 'Rest, changes to workload, boundaries, and support from trusted people can help. A clinician can check persistent fatigue.' },
  },
  ocd: {
    name: 'Jordan', age: 16, life: 'a secondary school student', personality: 'Curious and keen on robotics and football',
    background: 'Jordan has been caught in a cycle of unwanted doubts and repeated checking that takes time from the day.',
    condition: 'OCD involves unwanted, distressing thoughts or doubts (obsessions) and actions or mental rituals done to reduce uncertainty (compulsions).',
    moments: [
      { time: 'Morning · Getting ready', situation: 'Before leaving, Jordan doubts whether their school bag is packed, even after checking. The urge to check again makes them late.', choices: [
        { label: 'Notice the urge and follow an agreed support plan', outcome: 'Jordan uses a strategy they have practised with support. OCD can make certainty feel impossible; treatment helps people respond differently to the doubt.' },
        { label: 'Tell a trusted adult this keeps happening', outcome: 'Jordan explains how much time the checking is taking. Talking about it can be the first step toward an assessment and support.' },
      ] },
      { time: 'Midday · School assignment', situation: 'While completing an assignment, Jordan feels a strong urge to reread one section repeatedly before moving on.', choices: [
        { label: 'Ask the teacher about a manageable deadline', outcome: 'The teacher helps Jordan plan the work. OCD can interrupt concentration even when the person understands the task.' },
        { label: 'Set the work aside briefly and use their support plan', outcome: 'Jordan pauses and returns to the task. A planned response can be more helpful than searching for perfect certainty.' },
      ] },
      { time: 'Afternoon · Friends and an unexpected change', situation: 'A friend changes where the group will meet. Jordan finds the uncertainty uncomfortable and worries about making a mistake.', choices: [
        { label: 'Ask for the practical details once', outcome: 'Jordan gets the meeting details and rejoins the conversation. Asking for useful information differs from repeating reassurance until it feels “just right.”' },
        { label: 'Share that unexpected changes can be hard', outcome: 'Jordan’s friend listens without judging. Supportive friends do not need to solve the thoughts to be helpful.' },
      ] },
      { time: 'Evening · Home and bedtime', situation: 'Jordan notices that repeated doubts have taken time away from football and sleep.', choices: [
        { label: 'Ask about professional help for OCD', outcome: 'Jordan and a trusted adult look into support. Exposure and response prevention (ERP), a type of therapy, can help with OCD.' },
        { label: 'Write down questions for a counselor', outcome: 'Jordan prepares to describe the pattern without having to share every detail at once. OCD is treatable and help is available.' },
      ] },
    ],
    learning: { symptoms: 'Unwanted doubts, repeated checking, and time lost to rituals.', reaction: 'Checking may briefly ease Jordan’s uncertainty, but the doubt can return and keep the cycle going.', myth: 'OCD is not simply liking things neat or being very organized.', notMean: 'Unwanted thoughts do not reflect Jordan’s character or intentions.', everyday: 'OCD can delay routines and disrupt schoolwork, friendships, and sleep.', support: 'A trained professional can offer evidence-based treatment, especially ERP; loved ones can learn supportive ways to respond.' },
  },
  ptsd: {
    name: 'Riley', age: 17, life: 'a student in a new school', personality: 'Kind and interested in art and basketball',
    background: 'After a difficult past experience, Riley has noticed that certain ordinary reminders make school days feel harder. The past event is not described here.',
    condition: 'PTSD can develop after trauma. It may involve feeling on edge, avoiding reminders, changes in mood, or unwanted memories. Experiences vary widely.',
    moments: [
      { time: 'Morning · Getting ready for school', situation: 'Riley wakes up tired and feels on edge about the day ahead. They are not sure why mornings feel so demanding.', choices: [
        { label: 'Use a familiar, calming morning routine', outcome: 'Riley gives themself a predictable start. A sense of safety and routine can be useful when someone feels on edge.' },
        { label: 'Tell a trusted adult mornings have been difficult', outcome: 'Riley shares what they are comfortable sharing. No one has to describe a past event in detail to ask for help.' },
      ] },
      { time: 'Midday · School assignment', situation: 'A classroom activity unexpectedly reminds Riley of the past. Riley finds it harder to concentrate. No details of the reminder are needed.', choices: [
        { label: 'Ask the teacher to step out for a moment', outcome: 'Riley takes a brief break and returns when ready. A reminder can bring up stress without meaning the person is in danger now.' },
        { label: 'Use an agreed school support plan', outcome: 'Riley follows a plan made with a school counselor. Small adjustments can make learning more accessible.' },
      ] },
      { time: 'Afternoon · Friends and a changed plan', situation: 'Friends change their after-school plans at the last minute. Riley feels unsettled by the surprise, even though the friends mean well.', choices: [
        { label: 'Ask for a little notice next time', outcome: 'Riley explains what would help. Wanting predictability does not mean Riley is being difficult.' },
        { label: 'Choose to meet another day', outcome: 'Riley takes the space they need and stays connected. Supportive friendships allow room for boundaries.' },
      ] },
      { time: 'Evening · Home and sleep', situation: 'At home, Riley notices that being on edge has made it difficult to unwind before bed.', choices: [
        { label: 'Spend time on a gentle activity and check in', outcome: 'Riley draws and talks to someone they trust. Comforting routines can support rest, though they do not replace treatment.' },
        { label: 'Ask about trauma-informed professional support', outcome: 'Riley begins looking for a trained professional. Effective therapies can help people feel safer and more supported over time.' },
      ] },
    ],
    learning: { symptoms: 'Feeling on edge, trouble concentrating, and discomfort around reminders or surprises.', reaction: 'Riley’s stress response may react to reminders of a past experience, even in an otherwise ordinary day.', myth: 'PTSD is not a sign of weakness, and people do not need to “just get over it.”', notMean: 'It does not mean Riley is dangerous or must talk about their past before they are ready.', everyday: 'It can affect school, plans with friends, energy, and sleep.', support: 'Trauma-informed therapy and a trusted support network can help. Riley can choose what to share and when.' },
  },
  adhd: {
    name: 'Casey', age: 16, life: 'a secondary school student', personality: 'Inventive and keen on coding and skateboarding',
    background: 'Casey enjoys solving problems but often struggles with starting tasks, remembering details, and managing time.',
    condition: 'ADHD can affect attention, planning, impulse control, and activity levels. It is a neurodevelopmental condition, not a lack of effort.',
    moments: [
      { time: 'Morning · Waking up and getting ready', situation: 'Casey loses track of time while getting ready and almost leaves an assignment at home.', choices: [
        { label: 'Use a visible checklist by the door', outcome: 'Casey checks the list and finds the assignment. External reminders can help when working memory is stretched.' },
        { label: 'Ask someone to help build a morning routine', outcome: 'Casey and a parent make a simple plan. Supportive systems are tools, not shortcuts or signs of failure.' },
      ] },
      { time: 'Midday · Schoolwork', situation: 'Casey understands a project but has trouble deciding where to start. Noise in class keeps drawing their attention away.', choices: [
        { label: 'Break the project into short steps', outcome: 'Casey begins with one small part. Starting can be especially difficult with ADHD even when someone cares about the work.' },
        { label: 'Ask the teacher for a quieter space', outcome: 'The teacher suggests another place to work. Adjusting the environment can help Casey use their strengths.' },
      ] },
      { time: 'Afternoon · Friends and a surprise task', situation: 'A friend asks Casey to join a new group task. Casey is excited but worries about forgetting their part.', choices: [
        { label: 'Put the task and deadline in a calendar', outcome: 'Casey saves the details while they are fresh. A reminder reduces the need to hold every step in mind.' },
        { label: 'Ask the group to write down roles', outcome: 'Everyone can see what comes next. Clear expectations help the whole group, not just Casey.' },
      ] },
      { time: 'Evening · Home and bedtime', situation: 'Casey returns home with homework still to do and finds it easy to get pulled into other activities before bed.', choices: [
        { label: 'Use a short work period and a planned break', outcome: 'Casey works in a manageable block, then takes a break. Structure can support attention without demanding perfect focus.' },
        { label: 'Ask for help planning tomorrow', outcome: 'Casey and a trusted adult plan the next day. ADHD support can include coaching, accommodations, therapy, and sometimes medication.' },
      ] },
    ],
    learning: { symptoms: 'Time-management difficulty, distractibility, trouble starting tasks, and forgetfulness.', reaction: 'ADHD can make planning and holding steps in mind harder even when Casey is motivated.', myth: 'ADHD is not just being hyperactive or not trying hard enough.', notMean: 'It does not mean Casey is unintelligent or cannot do well at school.', everyday: 'It can affect getting ready, assignments, group work, and bedtime routines.', support: 'Practical systems, school accommodations, and guidance from a healthcare professional can help; treatment options vary.' },
  },
};

export default function InteractiveScenario({ topic }: { topic: string }) {
  const story = stories[topic];
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState<Record<number, number>>({});
  const [showReview, setShowReview] = useState(false);
  if (!story) return null;

  const moment = story.moments[step];
  const selected = selections[step];
  const complete = step === story.moments.length;
  const selectedThemes = Object.entries(selections)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([momentIndex, choiceIndex]) => getRippleTheme(story.moments[Number(momentIndex)].choices[choiceIndex].label));
  const dominantTheme = selectedThemes.reduce<RippleTheme>(
    (leading, theme, _, all) =>
      all.filter((item) => item === theme).length > all.filter((item) => item === leading).length ? theme : leading,
    selectedThemes[0] ?? 'persistence',
  );
  const restart = () => {
    setStep(0);
    setSelections({});
    setShowReview(false);
  };

  const goToMoment = (index: number) => {
    setStep(index);
    setShowReview(false);
  };

  return (
    <section aria-labelledby={`${topic}-scenario-title`} className="rounded-3xl border border-sage-200 bg-sage-50 p-5 sm:p-8 lg:p-10">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sage-700 mb-3">
        <GitBranch className="w-4 h-4" aria-hidden="true" /> Interactive branching story · A day in their life
      </div>
      <h2 id={`${topic}-scenario-title`} className="text-2xl sm:text-3xl font-display font-bold text-sage-900 mb-3">Meet {story.name}</h2>
      <p className="text-slate-700 leading-relaxed max-w-2xl mb-2">
        {story.name} is {story.age} and {story.life}. They are {story.personality.toLowerCase()}. {story.background}
      </p>
      <p className="text-sm text-slate-600 leading-relaxed max-w-2xl mb-5">{story.condition}</p>
      <p className="text-xs text-sage-800 bg-white/70 border border-sage-200 rounded-xl px-4 py-3 mb-7 leading-relaxed">
        This fictional, third-person story is for learning, not diagnosis. There are no right answers and no scores. You can pause or leave at any time; everyone’s experience is different.
      </p>

      <div className="flex items-center gap-2 mb-6" aria-label={complete ? 'Scenario complete' : `Moment ${step + 1} of ${story.moments.length}`}>
        {story.moments.map((item, index) => (
          <div key={item.time} className={`h-1.5 flex-1 rounded-full ${index <= step ? 'bg-sage-500' : 'bg-sage-200'}`} />
        ))}
      </div>

      {selectedThemes.length > 0 && !complete && (
        <div className="flex flex-wrap items-center gap-2 mb-4" aria-label="Choices influencing this path">
          <span className="text-xs font-bold text-sage-800">Ripple trail:</span>
          {selectedThemes.map((theme, index) => (
            <span key={`${theme}-${index}`} className="rounded-full border border-sage-200 bg-white px-2.5 py-1 text-xs text-sage-700">
              {rippleDetails[theme].label}
            </span>
          ))}
        </div>
      )}

      {complete ? (
        <div className="bg-white rounded-2xl border border-sage-200 p-5 sm:p-7" aria-live="polite">
          <p className="text-xs font-bold uppercase tracking-widest text-sage-600 mb-2">Learning mode · Day complete</p>
          <h3 className="text-2xl font-display font-bold text-sage-900 mb-3">Your path’s outcome</h3>
          <div className="rounded-2xl bg-slate-blue-50 border border-slate-blue-100 p-5 mb-7">
            <div className="flex items-center gap-2 text-slate-blue-800 font-bold text-sm mb-2">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              Strongest ripple: {rippleDetails[dominantTheme].label}
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{rippleDetails[dominantTheme].ending}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
              {(Object.keys(rippleDetails) as RippleTheme[]).map((theme) => (
                <div key={theme} className="rounded-lg bg-white px-3 py-2 text-center">
                  <strong className="block text-lg text-sage-800">{selectedThemes.filter((item) => item === theme).length}</strong>
                  <span className="text-xs text-slate-500">{rippleDetails[theme].label}</span>
                </div>
              ))}
            </div>
          </div>
          <h3 className="text-2xl font-display font-bold text-sage-900 mb-5">What was happening?</h3>
          <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-5 text-sm leading-relaxed">
            {([
              ['Symptoms shown', story.learning.symptoms], ['Why they might react this way', story.learning.reaction],
              ['A common misconception', story.learning.myth], ['What it does not necessarily mean', story.learning.notMean],
              ['Everyday life', story.learning.everyday], ['How support can help', story.learning.support],
            ] as const).map(([label, text]) => (
              <div key={label}><dt className="font-bold text-sage-800 mb-1">{label}</dt><dd className="text-slate-600">{text}</dd></div>
            ))}
          </dl>
          <div className="mt-7 rounded-xl border border-sage-100 bg-sage-50 p-4">
            <h4 className="font-display font-semibold text-sage-900 mb-1">One story, not every story</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {story.name} is fictional, and these choices are not a test. People with the same condition can have
              different symptoms, strengths, needs, and responses. A qualified professional considers the whole
              picture when offering support.
            </p>
          </div>

          {showReview && (
            <div className="mt-7" aria-label="Your scenario choices">
              <h4 className="font-display font-semibold text-sage-900 mb-3">Your path through the day</h4>
              <ol className="space-y-3">
                {story.moments.map((item, index) => {
                  const choice = item.choices[selections[index]];
                  return (
                    <li key={item.time} className="rounded-xl border border-sage-100 p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-sage-600 mb-1">{item.time}</p>
                      <p className="text-sm font-semibold text-slate-800 mb-1">{choice.label}</p>
                      <p className="text-sm text-slate-600 leading-relaxed">{choice.outcome}</p>
                      <button
                        type="button"
                        onClick={() => goToMoment(index)}
                        className="mt-2 text-xs font-bold text-sage-700 hover:text-sage-900 transition-colors"
                      >
                        Revisit this moment
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}

          <div className="flex flex-wrap gap-3 mt-8">
            <button
              type="button"
              onClick={() => setShowReview((visible) => !visible)}
              aria-expanded={showReview}
              className="inline-flex items-center gap-2 rounded-xl bg-sage-600 hover:bg-sage-700 text-white font-semibold px-5 py-2.5 text-sm transition-colors"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              {showReview ? 'Hide my path' : 'Review my path'}
            </button>
            <button
              type="button"
              onClick={() => goToMoment(story.moments.length - 1)}
              className="inline-flex items-center gap-2 rounded-xl border border-sage-300 text-sage-800 hover:bg-sage-50 font-semibold px-5 py-2.5 text-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Previous moment
            </button>
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center gap-2 rounded-xl text-sage-700 hover:text-sage-900 font-semibold px-3 py-2.5 text-sm transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" /> Start again
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-sage-200 p-5 sm:p-7" key={`${topic}-${step}`}>
          <p className="text-xs font-bold uppercase tracking-widest text-sage-600 mb-2">Moment {step + 1} of {story.moments.length} · {moment.time}</p>
          {step > 0 && selectedThemes[step - 1] && (
            <div className="rounded-xl border-l-4 border-slate-blue-300 bg-slate-blue-50 px-4 py-3 mb-4">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-blue-700 mb-1">Earlier choice, new context</p>
              <p className="text-sm text-slate-600 leading-relaxed">
                {rippleDetails[selectedThemes[step - 1]].effect} That changes what {story.name} carries into this moment,
                even though it does not remove the condition.
              </p>
            </div>
          )}
          <h3 className="text-xl font-display font-semibold text-sage-900 mb-5 leading-snug">{moment.situation}</h3>
          <p className="text-sm font-semibold text-slate-700 mb-3">What could {story.name} do next?</p>
          <div className="grid gap-2.5">
            {moment.choices.map((choice, index) => (
              <button key={choice.label} type="button" onClick={() => setSelections(prev => ({ ...prev, [step]: index }))} aria-pressed={selected === index}
                className={`w-full text-left rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${selected === index ? 'border-sage-600 bg-sage-100 text-sage-900' : 'border-sage-200 bg-white text-slate-700 hover:border-sage-400 hover:bg-sage-50'}`}>
                {choice.label}
              </button>
            ))}
          </div>
          {selected !== undefined && (
            <div className="mt-6 rounded-xl bg-slate-blue-50 border border-slate-blue-100 p-4" aria-live="polite">
              <h4 className="font-display font-semibold text-slate-blue-900 mb-1">What was happening?</h4>
              <p className="text-sm text-slate-700 leading-relaxed">{moment.choices[selected].outcome}</p>
              <div className="mt-3 pt-3 border-t border-slate-blue-100">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-blue-700 mb-1">
                  Ripple effect · {rippleDetails[getRippleTheme(moment.choices[selected].label)].label}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {rippleDetails[getRippleTheme(moment.choices[selected].label)].effect}
                </p>
              </div>
            </div>
          )}
          <div className="flex items-center justify-between gap-3 mt-7">
            <button type="button" onClick={() => setStep(step - 1)} disabled={step === 0} className="inline-flex items-center gap-1.5 text-sm font-semibold text-sage-700 hover:text-sage-900 disabled:opacity-40 disabled:cursor-not-allowed"><ArrowLeft className="w-4 h-4" aria-hidden="true" /> Previous</button>
            <button type="button" onClick={() => setStep(step + 1)} disabled={selected === undefined} className="inline-flex items-center gap-1.5 rounded-xl bg-sage-600 hover:bg-sage-700 text-white font-semibold px-5 py-2.5 text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
              {step === story.moments.length - 1 ? 'See what we learned' : 'Next moment'} <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

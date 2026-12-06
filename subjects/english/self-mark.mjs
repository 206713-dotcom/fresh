import { countWords } from './practice.mjs?v=section-bank';

function checksFor(task) {
  const description = [task.id, task.title, task.group].join(' ').toLowerCase();
  if (/summary/.test(description)) return [
    'Each point directly answers the focus of the question.',
    'I grouped related points in continuous prose and used my own wording.',
    'I removed repetition and examples that do not add a new point.'
  ];
  if (/writer.s effects|short-language/.test(description) || task.id === 'language') return [
    'I quoted precise words or short phrases from the requested section.',
    'I explained what each choice means in this context.',
    'I showed what the language makes the reader picture, feel or infer.'
  ];
  if (task.paper === 'p2' && (task.title.includes('Directed writing') || task.id.includes('directed'))) return [
    'I addressed the role, audience and purpose in the task.',
    'I selected and developed ideas from the source material.',
    'I evaluated the ideas and organised them into a clear position.'
  ];
  if (task.paper === 'p2' && task.marks === 40) return [
    'My writing matches the chosen title and form.',
    'My structure develops an atmosphere, perspective or consequential event.',
    'I checked punctuation, sentence control and word choice.'
  ];
  return task.criteria.map(([criterion, , guidance]) => criterion + ' · ' + guidance);
}

export function mountSelfMark(host, editor, read, write) {
  const checks = host.querySelector('fieldset');
  const status = host.querySelector('output');
  let task;
  let key;
  let expected;
  function update() {
    const words = countWords(editor.value);
    const checked = checks.querySelectorAll('input:checked').length;
    const constraint = task.target?.[0] === 0
      ? ' · ' + words + '/' + task.target[1] + ' words (' + (words > task.target[1] ? 'over limit' : 'within limit') + ')'
      : task.target ? ' · ' + words + ' words, target ' + task.target.join('–') : '';
    status.textContent = checked + ' of ' + expected.length + ' checks completed' + constraint;
  }
  checks.addEventListener('change', () => {
    write(key, JSON.stringify([...checks.querySelectorAll('input')].map(input => input.checked)), null);
    update();
  });
  editor.addEventListener('input', update);
  return (currentTask, attempt) => {
    task = currentTask;
    key = 'self-mark:' + task.id + (attempt ? ':' + attempt.endsAt : '');
    expected = checksFor(task);
    let stored = [];
    try { stored = JSON.parse(read(key)) || []; } catch {}
    checks.replaceChildren(...expected.map((text, index) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = stored[index] === true;
      label.append(input, ' ' + text);
      return label;
    }));
    update();
  };
}

import { read, write, downloadBackup } from './progress.mjs';

(() => {
  const categories = {
    Games: [
      'Association Football', 'Badminton', 'Baseball, Rounders or Softball', 'Basketball',
      'Cricket', 'Golf', 'Handball', 'Hockey', 'Lacrosse', 'Netball',
      'Rugby League or Rugby Union', 'Squash', 'Table Tennis', 'Tennis', 'Volleyball'
    ],
    'Gymnastic Activities': ['Artistic Gymnastics (Floor and Vault) or Rhythmic Gymnastics',
      'Individual Figure Skating', 'Trampolining'],
    'Dance Activities': ['Dance'],
    'Athletic Activities': ['Cross-Country Running', 'Cycling', 'Rowing and Sculling',
      'Track and Field Athletics', 'Weight Training for Fitness'],
    'Outdoor and Adventurous Activities': ['Canoeing', 'Hill Walking or Orienteering', 'Horse Riding',
      'Mountain Biking', 'Rock Climbing', 'Sailing', 'Skiing or Snowboarding', 'Windsurfing'],
    Swimming: ['Competitive Swimming', 'Life Saving or Personal Survival', 'Water Polo'],
    'Combat Activities': ['Judo or Taekwondo']
  };
  const categoryByActivity = new Map(Object.entries(categories).flatMap(([category, activities]) =>
    activities.map(activity => [activity, category])));
  const form = document.querySelector('#coursework-plan');
  const slots = document.querySelector('#activity-slots');
  const activityStatus = document.querySelector('#activity-status');
  const evidenceStatus = document.querySelector('#evidence-status');
  const storageNote = document.querySelector('#plan-storage');
  const key = 'coursework-plan:v1';
  const saved = read(key, {});
  const trials = read('coursework-trials', {});
  const examplesByActivity = {
    Badminton: 'Record ten clears under the same feed conditions, and check recovery position in a rally.',
    'Association Football': 'Look at first touch, pass selection and support after passing in a small-sided game.',
    'Competitive Swimming': 'Record times over the same distance and note the quality of the start, turn and finish.',
    'Track and Field Athletics': 'Use the same distance, surface and timing method. Record a technique cue alongside the result.',
    'Table Tennis': 'Record consistency of a controlled placement drill and observe when the player uses it in a point.',
    Basketball: 'Compare passing and spacing in a game as well as accuracy in a controlled drill.',
    Dance: 'Record the same phrase and compare transitions, timing and control.'
  };
  const year = document.querySelector('#coursework-year');
  const syllabus = document.querySelector('#coursework-syllabus');
  const docs = Object.fromEntries([2025, 2026, 2027, 2028].map(value => [value,
    'https://www.cambridgeinternational.org/Images/' + (value < 2027 ? '664604-2025-2026' : '721298-2027-2028') + '-syllabus.pdf']));
  year.value = Object.hasOwn(docs, saved.year) ? saved.year : '2027';

  function field(slot, index, name, title, type = 'text') {
    const label = document.createElement('label');
    label.textContent = title;
    const input = document.createElement('input');
    input.type = type;
    input.name = name + '-' + index;
    input.maxLength = 240;
    if (type === 'checkbox') input.checked = saved[input.name] === true;
    else input.value = typeof saved[input.name] === 'string' ? saved[input.name] : '';
    label.append(input);
    slot.append(label);
    return input;
  }

  const activities = Array.from({ length: 4 }, (_, index) => {
    const slot = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = 'Activity ' + (index + 1);
    const chooseLabel = document.createElement('label');
    chooseLabel.textContent = 'Approved activity';
    const choose = document.createElement('select');
    choose.name = 'activity-' + index;
    choose.add(new Option('Choose an activity', ''));
    Object.entries(categories).forEach(([category, names]) => {
      const group = document.createElement('optgroup');
      group.label = category;
      names.forEach((activity) => group.append(new Option(activity)));
      choose.append(group);
    });
    choose.value = categoryByActivity.has(saved[choose.name]) ? saved[choose.name] : '';

    const goalLabel = document.createElement('label');
    goalLabel.textContent = 'Skill and practice target';
    const goal = document.createElement('input');
    goal.type = 'text';
    goal.name = 'goal-' + index;
    goal.maxLength = 240;
    goal.placeholder = 'e.g. 7 of 10 clears reach the back court';
    goal.value = typeof saved[goal.name] === 'string' ? saved[goal.name] : '';

    chooseLabel.append(choose);
    goalLabel.append(goal);
    slot.append(legend, chooseLabel, goalLabel);
    field(slot, index, 'baseline', 'Baseline (score, time or repetitions)');
    field(slot, index, 'practice', 'Next practice date', 'date');
    field(slot, index, 'assessment', 'Assessment date', 'date');
    field(slot, index, 'venue', 'Venue and equipment');
    field(slot, index, 'feedback', 'Teacher feedback or next step');
    field(slot, index, 'approved-activity', 'Activity approved by teacher', 'checkbox');
    field(slot, index, 'evidence-location', 'Evidence status or school storage location');
    const backup = field(slot, index, 'backup', 'Backup activity to confirm with your teacher');
    backup.setAttribute('list', 'pe-approved-activities');
    const examples = {
      Games: 'Practise a specific technique and demonstrate when you use it in a game.',
      'Gymnastic Activities': 'Check the required routine, linked movements and safe supervision.',
      'Dance Activities': 'Ask how timing, transitions and performance quality will be assessed.',
      'Athletic Activities': 'Record the event, technique and a comparable measure of performance.',
      'Outdoor and Adventurous Activities': 'Confirm the environment, equipment and the skills your teacher can assess.',
      Swimming: 'Confirm the event, stroke or performance sequence and assessment conditions.',
      'Combat Activities': 'Agree which techniques to demonstrate under your teacher’s supervision.'
    };
    const guidance = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = 'Activity checklist';
    const details = document.createElement('p');
    const reference = document.createElement('a');
    reference.textContent = 'Open exam-year Cambridge criteria';
    function describe() {
      const category = categoryByActivity.get(choose.value);
      details.textContent = category ? choose.value + ' · ' + category +
        '. ' + (examplesByActivity[choose.value] || examples[category]) + ' Confirm the activity-specific criteria and recording requirements with your teacher.' :
        'Choose an activity to see its category and prepare the evidence.';
      reference.href = docs[year.value];
    }
    choose.addEventListener('change', describe);
    year.addEventListener('change', describe);
    describe();
    guidance.append(summary, details, reference);
    slot.append(guidance);
    const repeated = document.createElement('details');
    const repeatedLabel = document.createElement('summary');
    repeatedLabel.textContent = 'Track repeat measurements';
    const fields = document.createElement('div');
    fields.className = 'pe-controls pe-benchmark-fields';
    const date = field(fields, index, 'trial-date', 'Measurement date', 'date');
    const result = field(fields, index, 'trial-result', 'Result and unit');
    const conditions = field(fields, index, 'trial-conditions', 'Conditions and what changed');
    // Trial entry controls are committed separately from the main plan.
    for (const input of [date, result, conditions]) input.removeAttribute('name');
    const add = document.createElement('button');
    add.type = 'button';
    add.className = 'pe-button pe-secondary';
    add.textContent = 'Save measurement';
    const list = document.createElement('ol');
    const message = document.createElement('p');
    message.setAttribute('role', 'status');
    function activityTrials() {
      return trials[index + ':' + choose.value] || [];
    }
    function showTrials() {
      list.replaceChildren();
      for (const record of activityTrials()) {
        const item = document.createElement('li');
        item.textContent = record.date + ' · ' + record.result + ' · ' + record.conditions;
        list.append(item);
      }
    }
    add.addEventListener('click', () => {
      if (!choose.value || !date.value || !result.value.trim() || !conditions.value.trim()) {
        message.textContent = 'Choose an activity and enter the date, result and conditions.';
        return;
      }
      const records = activityTrials();
      records.push({ date: date.value, result: result.value.trim(), conditions: conditions.value.trim() });
      trials[index + ':' + choose.value] = records;
      message.textContent = write('coursework-trials', trials) ? 'Measurement saved.' : 'Measurement is available for this visit.';
      result.value = conditions.value = '';
      showTrials();
    });
    choose.addEventListener('change', () => { result.value = conditions.value = ''; message.textContent = ''; showTrials(); });
    fields.append(add);
    repeated.append(repeatedLabel, fields, message, list);
    slot.append(repeated);
    showTrials();
    slots.append(slot);
    return choose;
  });

  const approvedList = document.createElement('datalist');
  approvedList.id = 'pe-approved-activities';
  for (const activity of categoryByActivity.keys()) approvedList.append(new Option(activity));
  slots.after(approvedList);

  const checks = Array.from(form.querySelectorAll('.pe-evidence input[type="checkbox"]'));
  checks.forEach((box) => { box.checked = saved[box.name] === true; });

  function updateAdvice() {
    syllabus.href = docs[year.value];
    syllabus.textContent = 'Cambridge ' + year.value + ' syllabus and activity list';
    const approved = form.querySelectorAll('[name^="approved-activity-"]:checked').length;
    const chosen = activities.map((select) => select.value).filter(Boolean);
    const distinct = new Set(chosen);
    const represented = new Set(chosen.map((activity) => categoryByActivity.get(activity)));
    if (distinct.size !== chosen.length) {
      activityStatus.textContent = 'Choose four different approved activities. An activity appears more than once.';
    } else if (chosen.length < 4) {
      activityStatus.textContent = chosen.length + ' of 4 activities selected across ' + represented.size +
        ' ' + (represented.size === 1 ? 'category' : 'categories') + '. Aim for at least two categories.';
    } else if (represented.size < 2) {
      activityStatus.textContent = 'All four activities are in one category. Choose at least one activity from another category.';
    } else {
      activityStatus.textContent = 'Four activities across ' + represented.size +
        ' categories. Ask your teacher to confirm your choices and assessment arrangements.';
    }
    const warning = [];
    for (let index = 0; index < activities.length; index++) {
      const backup = form.elements.namedItem('backup-' + index).value.trim();
      if (!backup) continue;
      const replacement = activities.map((activity, slot) => slot === index ? backup : activity.value).filter(Boolean);
      if (!categoryByActivity.has(backup)) warning.push('Check that backup ' + (index + 1) + ' matches an approved activity.');
      else if (new Set(replacement).size < replacement.length) warning.push('Backup ' + (index + 1) + ' would duplicate another activity.');
      else if (replacement.length === 4 && new Set(replacement.map(activity => categoryByActivity.get(activity))).size < 2)
        warning.push('Backup ' + (index + 1) + ' would leave all activities in one category.');
    }
    if (warning.length) activityStatus.textContent += ' ' + warning.join(' ');
    const ready = checks.filter((box) => box.checked).length;
    evidenceStatus.textContent = ready + ' of ' + checks.length + ' evidence preparations complete. ' + approved + ' of 4 activities approved by your teacher.';
  }

  form.addEventListener('submit', (event) => event.preventDefault());
  function values() {
    return Object.fromEntries(Array.from(form.elements).filter(field => field.name)
      .map(field => [field.name, field.type === 'checkbox' ? field.checked : field.value]));
  }
  form.addEventListener('input', () => {
    storageNote.textContent = write(key, values()) ? 'Your plan is saved in this browser.' : 'Your plan is available for this visit. Export it before leaving.';
    updateAdvice();
  });
  document.querySelector('#plan-print').addEventListener('click', () => {
    const snapshot = values();
    const report = document.createElement('section');
    report.className = 'pe-check-in';
    const title = document.createElement('h1');
    title.textContent = 'Fresh PE teacher check-in · ' + year.value;
    const list = document.createElement('ol');
    activities.forEach((select, index) => {
      const item = document.createElement('li');
      const heading = document.createElement('h2');
      heading.textContent = select.value || 'Activity ' + (index + 1) + ' · To choose';
      item.append(heading);
      const lines = [
        ['Baseline', snapshot['baseline-' + index]], ['Target', snapshot['goal-' + index]],
        ['Assessment date', snapshot['assessment-' + index]], ['Venue and equipment', snapshot['venue-' + index]],
        ['Teacher decision', snapshot['approved-activity-' + index] ? 'Approved' : 'Awaiting approval'],
        ['Evidence', snapshot['evidence-location-' + index]], ['Next step', snapshot['feedback-' + index]],
        ['Latest measurement', (trials[index + ':' + select.value] || []).at(-1)?.result]
      ];
      for (const [label, value] of lines) {
        if (!value) continue;
        const p = document.createElement('p');
        p.textContent = label + ' · ' + value;
        item.append(p);
      }
      list.append(item);
    });
    report.append(title, list);
    document.querySelector('main').append(report);
    document.body.classList.add('pe-print-check-in');
    try { window.print(); }
    finally { document.body.classList.remove('pe-print-check-in'); report.remove(); }
  });
  document.querySelector('#plan-export').addEventListener('click', () => downloadBackup('fresh-pe-coursework.json', { version: 1, plan: values() }));
  const file = document.querySelector('#plan-file');
  document.querySelector('#plan-import').addEventListener('click', () => file.click());
  file.addEventListener('change', async () => {
    const selected = file.files[0];
    file.value = '';
    if (!selected) return;
    try {
      if (selected.size > 50000) throw new Error();
      const { version, plan } = JSON.parse(await selected.text());
      const current = values();
      if (version !== 1 || !plan || !Object.hasOwn(docs, plan.year) ||
          Object.entries(plan).some(([name, value]) => !Object.hasOwn(current, name) || typeof value !== typeof current[name])) throw new Error();
      if (!window.confirm('Replace the coursework plan on this device with this backup?')) return;
      if (write(key, plan)) location.reload();
      else storageNote.textContent = 'Browser storage is unavailable. Keep the backup file.';
    } catch {
      storageNote.textContent = 'Choose a valid Fresh PE coursework backup.';
    }
  });
  updateAdvice();
  form.hidden = false;
})();

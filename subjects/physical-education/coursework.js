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
  const key = 'fresh:pe:coursework-plan:v1';
  const saved = loadPlan();

  function loadPlan() {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '{}');
      return value && typeof value === 'object' ? value : {};
    } catch {
      storageNote.textContent = 'Your plan is available for this visit.';
      return {};
    }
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
    slots.append(slot);
    return choose;
  });

  const checks = Array.from(form.querySelectorAll('input[type="checkbox"]'));
  checks.forEach((box) => { box.checked = saved[box.name] === true; });

  function updateAdvice() {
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
    const ready = checks.filter((box) => box.checked).length;
    evidenceStatus.textContent = ready + ' of ' + checks.length + ' evidence preparations complete.';
  }

  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('input', () => {
    const values = Object.fromEntries(Array.from(form.elements)
      .filter((field) => field.name)
      .map((field) => [field.name, field.type === 'checkbox' ? field.checked : field.value]));
    try {
      localStorage.setItem(key, JSON.stringify(values));
    } catch {
      storageNote.textContent = 'Your plan is available for this visit.';
    }
    updateAdvice();
  });

  updateAdvice();
  form.hidden = false;
})();

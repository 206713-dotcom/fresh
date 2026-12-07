(() => {
  const lessons = Array.from(document.querySelectorAll('.pe-lesson'));
  const lessonLinks = Array.from(document.querySelectorAll('.pe-syllabus nav a'));
  const progress = document.querySelector('#revision-progress');
  const progressCount = document.querySelector('#progress-count');
  const storageNote = document.querySelector('#storage-note');
  const storagePrefix = 'fresh:pe:reviewed:';
  const legacyLessonIds = {
    '#topic-1': '#lesson-1',
    '#topic-2': '#lesson-4',
    '#topic-3': '#lesson-6',
    '#skill-acquisition': '#lesson-7',
    '#social-influences': '#lesson-10'
  };

  function loadCompletion(box, unit) {
    try {
      return (localStorage.getItem(storagePrefix + box.value) ??
        localStorage.getItem(storagePrefix + unit)) === 'true';
    } catch {
      storageNote.textContent = 'Progress is available for this visit.';
      return false;
    }
  }

  const boxes = lessons.map((lesson) => {
    const box = lesson.querySelector('input');
    box.checked = loadCompletion(box, lesson.dataset.unit);
    box.closest('label').hidden = false;
    box.addEventListener('change', () => {
      try {
        localStorage.setItem(storagePrefix + box.value, String(box.checked));
      } catch {
        storageNote.textContent = 'Progress is available for this visit.';
      }
      updateProgress();
    });
    return box;
  });

  function updateProgress() {
    try {
      localStorage.setItem('fresh:pe:lesson-progress', JSON.stringify(Object.fromEntries(boxes.map(box => [box.value, box.checked]))));
    } catch {
      // Completion remains visible for this visit.
    }
    const completed = boxes.filter((box) => box.checked).length;
    progress.value = completed;
    progressCount.textContent = completed + ' of ' + lessons.length + ' lessons completed';
    lessonLinks.forEach((link, index) => {
      link.classList.toggle('pe-complete', boxes[index].checked);
    });
  }

  function showLesson(focus) {
    const target = legacyLessonIds[location.hash] ?? location.hash;
    const active = lessons.find((lesson) => '#' + lesson.id === target) ?? lessons[0];
    try {
      localStorage.setItem('fresh:pe:resume', JSON.stringify('learn.html#' + active.id));
    } catch {
      // Navigation works without storage.
    }
    lessons.forEach((lesson) => { lesson.hidden = lesson !== active; });
    lessonLinks.forEach((link) => {
      if (link.hash === '#' + active.id) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
    if (focus && target.startsWith('#lesson-')) {
      active.focus({ preventScroll: true });
      active.scrollIntoView({ block: 'start' });
    }
  }

  document.querySelector('.pe-progress').hidden = false;
  updateProgress();
  showLesson(Boolean(location.hash));
  window.addEventListener('hashchange', () => showLesson(true));
})();

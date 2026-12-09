(() => {
  const lessons = Array.from(document.querySelectorAll('.pe-lesson'));
  const lessonLinks = Array.from(document.querySelectorAll('.pe-syllabus nav a'));
  const progress = document.querySelector('#revision-progress');
  const progressCount = document.querySelector('#progress-count');
  const storageNote = document.querySelector('#storage-note');
  const storagePrefix = 'fresh:pe:reviewed:';
  const legacyLessonIds = {
    '#topic-1': '#lesson-1-1',
    '#topic-2': '#lesson-2-2',
    '#topic-3': '#lesson-2-6',
    '#skill-acquisition': '#lesson-3-1',
    '#social-influences': '#lesson-4-4'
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

  // A lesson hash opens that lesson as its own notes page; no lesson hash shows the lesson cards.
  // Old links (#lesson-1 … #lesson-12) open the lesson that replaced them (data-was).
  function showLesson(focus) {
    const replaced = lessons.find((lesson) => '#' + lesson.dataset.was === location.hash);
    const target = legacyLessonIds[location.hash] ?? (replaced ? '#' + replaced.id : location.hash);
    const active = lessons.find((lesson) => '#' + lesson.id === target);
    document.body.classList.toggle('pe-reading', Boolean(active));
    lessons.forEach((lesson) => { lesson.hidden = lesson !== active; });
    lessonLinks.forEach((link) => {
      if (active && link.hash === '#' + active.id) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
    if (!active) return;
    try {
      localStorage.setItem('fresh:pe:resume', JSON.stringify('learn.html#' + active.id));
    } catch {
      // Navigation works without storage.
    }
    if (focus) {
      window.scrollTo(0, 0);
      active.focus({ preventScroll: true });
    }
  }

  lessons.forEach((lesson) => {
    const back = document.createElement('a');
    back.className = 'pe-back';
    back.href = '#lessons';
    back.textContent = '← All lessons';
    lesson.prepend(back);
  });
  progress.max = lessons.length;
  document.querySelector('.pe-progress').hidden = false;
  updateProgress();
  showLesson(Boolean(location.hash));
  window.addEventListener('hashchange', () => showLesson(true));
})();

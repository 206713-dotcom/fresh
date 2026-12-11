(() => {
  const main = document.getElementById('main');
  const panels = [...main.querySelectorAll(':scope > section')];
  const links = document.querySelectorAll('.studio-header-nav a');
  const technique = document.getElementById('technique-quiz');
  const techniqueLink = document.querySelector('.quiz-paths a[href="#technique-quiz"]');
  const root = document.documentElement;

  function showView(navigate = false) {
    const target = document.getElementById(location.hash.slice(1));
    const requested = panels.find(panel => panel.contains(target));
    const active = root.hasAttribute('data-paper-active')
      ? document.getElementById('paper-mocks')
      : root.hasAttribute('data-exam-active')
      ? document.getElementById('practice')
      : requested ?? document.getElementById('reading-room');
    for (const panel of panels) panel.hidden = panel !== active;

    const showTechnique = active.id === 'quizzes' && technique.contains(target);
    technique.hidden = !showTechnique;
    if (showTechnique) techniqueLink.setAttribute('aria-current', 'page');
    else techniqueLink.removeAttribute('aria-current');
    for (const link of links) {
      const current = link.hash === '#' + active.id || (active.id === 'mcq-bank' && link.hash === '#quizzes');
      if (current) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }

    if (target && target !== active && active.contains(target)) {
      target.scrollIntoView();
      if (navigate && showTechnique && target === technique) {
        technique.querySelector('h3').focus({preventScroll:true});
      }
    } else if (navigate) {
      window.scrollTo(0, 0);
      if (target === active) {
        const heading = document.getElementById(active.getAttribute('aria-labelledby'));
        if (heading) {
          heading.tabIndex = -1;
          heading.focus({preventScroll:true});
        }
      }
    }
  }

  showView();
  window.addEventListener('hashchange', () => showView(true));
  new MutationObserver(() => showView()).observe(root, {attributes:true, attributeFilter:['data-exam-active','data-paper-active']});
})();

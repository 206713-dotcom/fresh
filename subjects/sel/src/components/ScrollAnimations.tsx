import { useEffect, useRef, type ReactNode } from 'react';

export default function ScrollAnimations({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !('IntersectionObserver' in window)) return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const tracked = new Set<HTMLElement>();
    let observer: IntersectionObserver | null = null;
    let mutations: MutationObserver | null = null;

    const reveal = (element: HTMLElement) => {
      element.dataset.scrollReveal = 'visible';
    };

    const scan = () => {
      const candidates = root.querySelectorAll<HTMLElement>(
        'main section, main footer, main [class~="grid"] > :not([aria-hidden="true"])',
      );

      candidates.forEach((element) => {
        if (tracked.has(element) || element.closest('header, [aria-hidden="true"]')) return;
        const bounds = element.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;
        tracked.add(element);

        // Keep existing onscreen content visible, but watch it for later reversals.
        element.dataset.scrollReveal = bounds.top < window.innerHeight ? 'visible' : 'pending';
        const siblings = Array.from(element.parentElement?.children ?? []);
        const stagger = element.parentElement?.classList.contains('grid')
          ? siblings.indexOf(element) % 4
          : 0;
        element.dataset.scrollStagger = String(stagger);
        observer?.observe(element);
      });
    };

    const focusReveal = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return;
      let element: HTMLElement | null = event.target;
      while (element && element !== root) {
        if (element.dataset.scrollReveal && element.dataset.scrollReveal !== 'visible') reveal(element);
        element = element.parentElement;
      }
    };

    const configure = () => {
      observer?.disconnect();
      mutations?.disconnect();
      tracked.forEach((element) => {
        delete element.dataset.scrollReveal;
        delete element.dataset.scrollStagger;
      });
      tracked.clear();
      if (motionPreference.matches) return;

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const element = entry.target as HTMLElement;
            if (entry.isIntersecting) {
              reveal(element);
            } else if (
              entry.boundingClientRect.bottom <= (entry.rootBounds?.top ?? window.innerHeight * 0.18) &&
              !element.contains(document.activeElement)
            ) {
              element.dataset.scrollReveal = 'above';
            } else if (
              entry.boundingClientRect.top >= (entry.rootBounds?.bottom ?? window.innerHeight * 0.76) &&
              !element.contains(document.activeElement)
            ) {
              element.dataset.scrollReveal = 'pending';
            }
          });
        },
        // Inset both edges so entrances and exits remain visible in either direction.
        {
          threshold: 0,
          rootMargin: `-${Math.round(window.innerHeight * 0.18)}px 0px -${Math.round(window.innerHeight * 0.24)}px 0px`,
        },
      );
      scan();
      mutations = new MutationObserver(scan);
      mutations.observe(root, { childList: true, subtree: true });
    };

    configure();
    root.addEventListener('focusin', focusReveal);
    motionPreference.addEventListener('change', configure);
    return () => {
      observer?.disconnect();
      mutations?.disconnect();
      root.removeEventListener('focusin', focusReveal);
      motionPreference.removeEventListener('change', configure);
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}

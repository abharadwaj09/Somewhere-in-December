'use strict';

(() => {
  if (!('IntersectionObserver' in window)) return;
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const elements = document.querySelectorAll(
    '.directory-heading, .region-header, .destination-item, .destination-guide, .intro-top, .map-section > h2'
  );
  let observer;

  function respectMotionPreference() {
    observer?.disconnect();
    if (motionPreference.matches) return;
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (entry.boundingClientRect.top > 100) entry.target.classList.add('is-revealed');
      }
    }, {threshold:.14});
    for (const element of elements) {
      if (!element.classList.contains('is-revealed')) observer.observe(element);
    }
  }

  respectMotionPreference();
  motionPreference.addEventListener('change',respectMotionPreference);
})();

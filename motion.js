'use strict';

(() => {
  if (!('IntersectionObserver' in window) || typeof matchMedia !== 'function') return;

  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 740px)');
  const root = document.documentElement;
  const stageSelector = '.hero, .story-image, .night-hero';
  const stages = new Map();
  const visible = new Set();
  let frame = null;
  let watchStages;
  let watchReveals;

  for (const [index, stage] of [...document.querySelectorAll(stageSelector)].entries()) {
    const image = stage.querySelector(':scope > img');
    if (!image) continue;
    const windowLayer = document.createElement('div');
    windowLayer.className = 'film-window';
    image.before(windowLayer);
    windowLayer.append(image);
    const isHero = stage.matches('.hero');
    stages.set(stage, {windowLayer, isHero, direction: index % 2 === 0 ? -1 : 1});
  }

  const progress = document.createElement('span');
  progress.className = 'reading-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.querySelector('.top')?.append(progress);

  const revealGroups = [
    '.intro-top > *, .chapter-portals > *, .story-grid > *',
    '.chapters > h2, .place-stories-head > h2, .itinerary-section h2, .map-section h2, .footer h2',
    '.story-image-text > *, .night-hero .shell > *',
    '.night-walk > *, .cafes > *, .itinerary-section .dates, .map-layout'
  ];
  for (const selector of revealGroups) {
    for (const element of document.querySelectorAll(selector)) {
      element.classList.add('film-reveal');
    }
  }

  const clamp = value => Math.max(0, Math.min(1, value));
  const ease = t => t * t * (3 - 2 * t);
  const percent = value => value.toFixed(2) + '%';

  function draw() {
    frame = null;
    const height = innerHeight;
    const total = root.scrollHeight - height;
    const position = scrollY;
    const pace = compact.matches ? .58 : 1;
    // Measure only nearby photos and finish all layout reads before changing styles.
    const measurements = Array.from(visible, stage => [stages.get(stage), stage.getBoundingClientRect()]);
    progress.style.setProperty('--read', total > 0 ? clamp(position / total) : 0);
    for (const [{windowLayer, isHero, direction}, {top, height: stageHeight}] of measurements) {
      const travel = clamp((height - top) / (height + stageHeight));
      const entry = isHero ? 1 : ease(clamp((height - top) / (height * .72)));
      const shift = isHero ? clamp(-top / stageHeight) : travel;
      const turn = (1 - entry) * direction * pace;

      windowLayer.style.setProperty('--frame-top', percent((1 - entry) * 11 * pace));
      windowLayer.style.setProperty('--frame-side', percent((1 - entry) * 22 * pace));
      windowLayer.style.setProperty('--frame-radius', (1 - entry) * 34 * pace + 'px');
      windowLayer.style.setProperty('--film-y', percent(isHero ? shift * 8 * pace : (shift - .5) * 14 * pace));
      windowLayer.style.setProperty('--film-scale', isHero ? 1.04 + shift * .23 * pace : 1.15 + (1 - entry) * .24 * pace);
      windowLayer.style.setProperty('--film-turn', turn * 11 + 'deg');
      windowLayer.style.setProperty('--film-flare', Math.sin(entry * Math.PI) * .42);
    }
  }

  function schedule() {
    if (frame === null) frame = requestAnimationFrame(draw);
  }

  function start() {
    root.classList.add('motion-on');
    watchStages = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (isIntersecting) visible.add(target);
        else visible.delete(target);
      }
      schedule();
    }, {rootMargin: '100px 0px'});
    stages.forEach((_, stage) => watchStages.observe(stage));

    watchReveals = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        watchReveals.unobserve(target);
        if (target.getBoundingClientRect().top > 110) target.classList.add('is-revealed');
      }
    }, {threshold: .14});
    document.querySelectorAll('.film-reveal:not(.is-revealed)').forEach(el => watchReveals.observe(el));

    addEventListener('scroll', schedule, {passive: true});
    addEventListener('resize', schedule, {passive: true});
    schedule();
  }

  function stop() {
    root.classList.remove('motion-on', 'film-intro');
    watchStages?.disconnect();
    watchReveals?.disconnect();
    visible.clear();
    removeEventListener('scroll', schedule);
    removeEventListener('resize', schedule);
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
  }

  if (!preference.matches) {
    start();
    if (!location.hash && scrollY < 80) root.classList.add('film-intro');
  }
  preference.addEventListener('change', () => preference.matches ? stop() : start());
})();

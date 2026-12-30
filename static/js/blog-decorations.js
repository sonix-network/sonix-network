(() => {
  const column = document.querySelector('.long-post .blog-article');
  if (!column || !('IntersectionObserver' in window)) return;

  const wide = matchMedia('(min-width: 960px)');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const random = (min, max) => min + Math.random() * (max - min);
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('in-view', entry.isIntersecting);
    }
  }, { rootMargin: '60px 0px' });

  // Scatter accents down the margins. Only the visible ones run animations.
  function decorate() {
    const season = column.closest('.blog').dataset.season;
    observer.disconnect();
    column.querySelectorAll('.post-margin').forEach(el => el.remove());
    if (!motion.matches) return;
    if (!wide.matches) {
      column.querySelectorAll('#post-content h2').forEach(h => observer.observe(h));
      return;
    }

    const height = column.offsetHeight;
    for (const side of ['left', 'right']) {
      const margin = document.createElement('div');
      margin.className = 'post-margin';
      margin.setAttribute('aria-hidden', 'true');
      margin.style[side === 'left' ? 'right' : 'left'] = '100%';

      function accent(kind, y, size, duration) {
        const el = document.createElement('span');
        el.className = 'post-' + kind;
        el.style.top = (100 * y / height) + '%';
        el.style.setProperty('--x', random(18, 82) + '%');
        el.style.setProperty('--size', size + 'px');
        el.style.animationDuration = duration + 's';
        el.style.animationDelay = -random(0, duration) + 's';
        margin.append(el);
        observer.observe(el);
      }

      for (let y = random(160, 450); y < height; y += random(630, 930)) {
        if (season === 'new-year') {
          accent('burst', y, random(115, 225), random(6, 9));
          accent('comet', y + 330, random(50, 95), random(8, 12));
          for (let i = 0; i < 5; i++) {
            accent('spark', y + random(-160, 540), random(10, 25), random(4, 8));
          }
        } else if (season === 'christmas') {
          for (let i = 0; i < 7; i++) {
            accent('flake', y + 105 * i + random(-140, -55), random(14, 54), random(10, 17));
          }
        } else {
          accent('swirl', y, random(76, 158), random(22, 35));
          accent('swirl', y + random(230, 510), random(30, 59), random(14, 21));
        }
      }
      column.append(margin);
    }
  }

  wide.addEventListener('change', decorate);
  motion.addEventListener('change', decorate);
  document.addEventListener('sonix:theme', decorate);
  decorate();
})();

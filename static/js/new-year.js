export function decorateNewYear() {
  const decorations = [];
  function decoration(parent, className) {
    const element = document.createElement('span');
    element.className = className;
    element.setAttribute('aria-hidden', 'true');
    parent.appendChild(element);
    decorations.push(element);
    return element;
  }

  const logo = document.querySelector('#navbar .navbar-brand img')?.closest('.navbar-brand');
  if (logo) {
    decoration(logo, 'new-year-reflection');
    // Glint centers, sizes and delays on the 254 × 62 navigation link.
    const glints = [
      [24, 20, 20, .15], [96, 6, 16, .4], [179, 50, 20, .95],
      [234, 20, 24, 1.25], [66, 47, 24, 3], [147, 20, 19, 4.8]
    ];
    for (const [x, y, size, delay] of glints) {
      const star = decoration(logo, 'new-year-glint');
      star.style.left = x + 'px';
      star.style.top = y + 'px';
      star.style.width = size + 'px';
      star.style.animationDelay = (delay - 7) + 's';
    }
  }

  const sections = document.querySelectorAll(
    '.home-carousel, .network-snapshot, .clients-section, .section-see-more, #heading-breadcrumbs'
  );

  // Scatter a few independently composited highlights at the edges of the sky.
  sections.forEach(section => {
    const sky = section.querySelector('.new-year-fireworks') || section;
    for (let i = 0; i < 6; i++) {
      const star = decoration(sky, 'new-year-twinkle');
      const side = i % 2 ? 'right' : 'left';
      star.style[side] = `calc(2px + ${Math.random()} * var(--star-gutter, 12%))`;
      const y = 6 + Math.floor(i / 2) * 28 + Math.random() * 19;
      star.style.top = `min(${y}%, ${y * 5}px)`;
      star.style.width = (7 + Math.random() * 8) + 'px';
      star.style.animationDelay = -(i + Math.random()) * 0.8 + 's';
    }
  });

  let observer;
  if ('IntersectionObserver' in window) {
    // Exclude the portion of the page covered by the sticky navigation.
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle('new-year-offscreen', !entry.isIntersecting);
      }
    }, { rootMargin: '-62px 0px 0px' });
    sections.forEach(section => observer.observe(section));
    document.querySelectorAll('.bar.background-pentagon').forEach(divider => observer.observe(divider));
  }

  return () => {
    observer?.disconnect();
    decorations.forEach(element => element.remove());
    document.querySelectorAll('.new-year-offscreen').forEach(el => el.classList.remove('new-year-offscreen'));
  };
}

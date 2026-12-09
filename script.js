document.getElementById('year').textContent = new Date().getFullYear();

(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('.hero');
  if (hero && !reduceMotion.matches) {
    requestAnimationFrame(() => hero.classList.add('hero-entered'));
  }
  if (reduceMotion.matches || !('IntersectionObserver' in window)) return;

  const targets = document.querySelectorAll('.intro-band .section-kicker, .intro-band h2, .intro-band p, .intro-band .focus-tags, .section-heading, .work-category, .work-card, .publication-list, .experience-grid, .closing');
  targets.forEach(element => {
    if (element.getBoundingClientRect().top > window.innerHeight * 0.85) element.classList.add('home-reveal');
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('home-revealed');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  document.querySelectorAll('.home-reveal').forEach(element => observer.observe(element));
})();

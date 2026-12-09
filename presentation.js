(() => {
  const body = document.body;
  const slides = [
    document.querySelector('.detail-hero'),
    ...document.querySelectorAll('.detail-body.presentation-slide'),
    document.querySelector('.detail-gallery'),
    document.querySelector('.detail-footer'),
  ].filter(Boolean);
  if (!slides.length) return;
  body.classList.add('presentation-mode');
  const detailHero = document.querySelector('.detail-hero');
  if (detailHero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    requestAnimationFrame(() => detailHero.classList.add('detail-entered'));
  }

  const labels = slides.map((slide, index) => slide.dataset.slideLabel || ['项目概览', '研究背景', '方法', '实验结果', '案例展示', '论文与代码'][index] || '项目');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const revealTargets = slides.flatMap(slide => [...slide.querySelectorAll('.detail-kicker, h1, .detail-subtitle, .detail-summary, .detail-actions, .detail-byline, .section-kicker, h2, .detail-section > div > p, .detail-figure, .insight-note, .method-steps li, .metric-card, .metric-caveat, .detail-gallery > p')]);
  if (!reduceMotion.matches && 'IntersectionObserver' in window) {
    // Mark only offscreen elements so the first screen is never hidden on load.
    revealTargets.forEach(element => {
      if (element.getBoundingClientRect().top > window.innerHeight * 0.85) element.classList.add('will-reveal');
    });
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    document.querySelectorAll('.will-reveal').forEach(element => revealObserver.observe(element));
  }
  const nav = document.createElement('nav');
  nav.className = 'presentation-nav';
  nav.setAttribute('aria-label', '项目演示进度');
  nav.innerHTML = `<div class="presentation-progress"><span class="presentation-progress-fill"></span></div><div class="presentation-controls"><button type="button" class="slide-prev" aria-label="上一页">↑</button><span class="slide-count" aria-live="polite"></span><button type="button" class="slide-next" aria-label="下一页">↓</button></div>`;
  body.append(nav);
  const fill = nav.querySelector('.presentation-progress-fill');
  const count = nav.querySelector('.slide-count');
  let active = 0;

  function goTo(index) {
    const next = Math.max(0, Math.min(slides.length - 1, index));
    slides[next].scrollIntoView({ behavior: reduceMotion.matches ? 'instant' : 'smooth', block: 'start' });
  }
  nav.querySelector('.slide-prev').addEventListener('click', () => goTo(active - 1));
  nav.querySelector('.slide-next').addEventListener('click', () => goTo(active + 1));
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (['ArrowDown', 'PageDown', ' '].includes(event.key) && !event.target.closest('a,button,input,textarea,select,[contenteditable]') && slides[active].getBoundingClientRect().bottom <= window.innerHeight + 25) {
      event.preventDefault(); goTo(active + 1);
    } else if (['ArrowUp', 'PageUp'].includes(event.key) && !event.target.closest('a,button,input,textarea,select,[contenteditable]') && slides[active].getBoundingClientRect().top >= -25) {
      event.preventDefault(); goTo(active - 1);
    }
  });

  function updateProgress() {
    const anchor = window.innerHeight * 0.35;
    active = slides.reduce((current, slide, index) => slide.getBoundingClientRect().top <= anchor ? index : current, 0);
    count.textContent = `${String(active + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')} · ${labels[active] || '项目'}`;
    fill.style.transform = `scaleX(${(active + 1) / slides.length})`;
    nav.querySelector('.slide-prev').disabled = active === 0;
    nav.querySelector('.slide-next').disabled = active === slides.length - 1;
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();
})();

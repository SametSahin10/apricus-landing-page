const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktop = window.matchMedia('(min-width: 769px)');
const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]')).map(element => ({
  element,
  anchor: element.closest('section')!,
  speed: Number(element.dataset.parallax) || 0,
}));
let frame = 0;

function paintDepth() {
  frame = 0;
  if (reducedMotion.matches || !desktop.matches) return;
  // Read all geometry before writes; only visible sections need an update.
  const positions = new Map<Element, DOMRect>();
  layers.forEach(({ anchor }) => {
    if (!positions.has(anchor)) positions.set(anchor, anchor.getBoundingClientRect());
  });
  layers.forEach(({ element, anchor, speed }) => {
    const rect = positions.get(anchor)!;
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    const distance = anchor.classList.contains('hero')
      ? -rect.top
      : window.innerHeight / 2 - (rect.top + rect.height / 2);
    const offset = Math.max(-48, Math.min(48, distance * speed));
    element.style.setProperty('--parallax-y', `${offset.toFixed(2)}px`);
  });
}
function requestPaint() {
  if (!frame && !reducedMotion.matches && desktop.matches) frame = requestAnimationFrame(paintDepth);
}
function syncMotion() {
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
  layers.forEach(({ element }) => element.style.removeProperty('--parallax-y'));
  requestPaint();
}
window.addEventListener('scroll', requestPaint, { passive: true });
window.addEventListener('resize', requestPaint, { passive: true });
reducedMotion.addEventListener('change', syncMotion);
desktop.addEventListener('change', syncMotion);
requestPaint();

// Content stays visible without JavaScript or IntersectionObserver support.
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll<HTMLElement>('.section-header, .showcase-header, .testimonials-container, .cta-inner, .contact-header').forEach(element => {
    element.dataset.reveal = '';
    revealObserver.observe(element);
  });
  document.documentElement.classList.add('motion-ready');

  // Keep the current section highlighted in both navigation layouts.
  const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
  const visible = new Set<string>();
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) visible.add(entry.target.id);
      else visible.delete(entry.target.id);
    });
    const current = sections.find(section => visible.has(section.id))?.id;
    document.querySelectorAll<HTMLAnchorElement>('.nav-links a, .mobile-link').forEach(link => {
      if (link.hash === `#${current}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-20% 0px -45% 0px' });
  sections.forEach(section => navObserver.observe(section));
}

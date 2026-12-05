// Cards marked data-ri slide up as they enter the view (the design's .ri). CSS lives in global.css.
// v3.21 (Serhii: no empty space on screen while scrolling): a card starts as soon as its top is on
// screen (was: once 20% of it was inside the upper 82%), and the one-after-another delay (--ri)
// counts only the cards that come in together, top to bottom (was: the card's index in its list,
// so the 9th case waited ~1s). Cards already on screen when the page opens at the top wait for the
// hero's intro to reach its last step (2.3s, global.css).
const cards = [...document.querySelectorAll<HTMLElement>('[data-ri]')];
if (cards.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const INTRO = 2300;
  const start = performance.now();
  const atTop = scrollY < 40;
  const io = new IntersectionObserver(
    (entries) => {
      const batch = entries
        .filter((e) => e.isIntersecting)
        .sort(
          (a, b) =>
            a.boundingClientRect.top - b.boundingClientRect.top ||
            a.boundingClientRect.left - b.boundingClientRect.left,
        );
      const wait = atTop ? Math.max(0, INTRO - (performance.now() - start)) : 0;
      batch.forEach(({ target }, i) => {
        const el = target as HTMLElement;
        io.unobserve(el);
        el.style.setProperty('--ri', String(i));
        setTimeout(() => el.classList.add('ri-in'), wait);
      });
    },
    { rootMargin: '0px 0px -4% 0px' },
  );
  for (const el of cards) {
    el.classList.add('ri');
    io.observe(el);
  }
}

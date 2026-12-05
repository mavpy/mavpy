// Cards marked data-ri slide up as they enter the view (the design's .ri). CSS lives in global.css.
// v3.21 (Serhii: no empty space on screen while scrolling): a card starts as soon as its top is on
// screen (was: once 20% of it was inside the upper 82%), and the one-after-another delay (--ri)
// counts only the cards that come in together, top to bottom (was: the card's index in its list,
// so the 9th case waited ~1s). Cards already on screen when the page opens at the top wait for the
// hero's intro to reach its last step (`mavpy:intro`, Hero.astro).
const cards = [...document.querySelectorAll<HTMLElement>('[data-ri]')];
if (cards.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const root = document.documentElement;
  let held =
    !!document.getElementById('top') &&
    scrollY < 40 &&
    !root.hasAttribute('data-intro-done');
  const later: HTMLElement[] = [];
  // Released when the intro gets there, or as soon as the reader scrolls on without waiting.
  const release = () => {
    if (!held) return;
    held = false;
    later.forEach((el) => el.classList.add('ri-in'));
  };
  addEventListener('mavpy:intro', release, { once: true });
  addEventListener('scroll', () => scrollY >= 40 && release(), {
    passive: true,
  });
  const io = new IntersectionObserver(
    (entries) => {
      const batch = entries
        .filter((e) => e.isIntersecting)
        .sort(
          (a, b) =>
            a.boundingClientRect.top - b.boundingClientRect.top ||
            a.boundingClientRect.left - b.boundingClientRect.left,
        );
      batch.forEach(({ target }, i) => {
        const el = target as HTMLElement;
        io.unobserve(el);
        el.style.setProperty('--ri', String(i));
        if (held) later.push(el);
        else el.classList.add('ri-in');
      });
    },
    { rootMargin: '0px 0px -4% 0px' },
  );
  for (const el of cards) {
    el.classList.add('ri');
    io.observe(el);
  }
}

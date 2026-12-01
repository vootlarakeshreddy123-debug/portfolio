import { gsap, ScrollTrigger } from './gsap';

/**
 * Attribute driven reveals. Each runs once.
 *
 *   data-reveal="lines"  headings: masked, line by line (requires <SplitText>)
 *   data-reveal="words"  short statements: masked, word by word (requires <SplitText>)
 *   data-reveal="fade"   paragraphs and small blocks
 *   data-reveal="group"  direct children appear in sequence
 *   data-reveal="image"  clip reveal with a settling image
 *   data-reveal="scrub"  words darken in step with scrolling (requires <SplitText>)
 *   data-reveal="rule"   horizontal line draws itself
 *   data-draw="y"        vertical line grows in step with scrolling
 *   data-drift           large type slides sideways in step with scrolling
 */
export function scrollReveals(root: HTMLElement) {
  const q = gsap.utils.selector(root);
  const once = (trigger: Element, start = 'top 86%') => ({ trigger, start, once: true });

  q('[data-reveal="lines"], [data-reveal="words"]').forEach((el: Element) => {
    const words = Array.from(el.querySelectorAll<HTMLElement>('.word__inner'));
    const byLine = el.getAttribute('data-reveal') === 'lines';
    gsap.set(words, { yPercent: 110 });
    ScrollTrigger.create({
      ...once(el),
      onEnter: () => {
        // Line positions are read when the text enters view, after fonts and resizes have settled.
        const tops = [...new Set(words.map((w) => w.parentElement!.offsetTop))];
        words.forEach((word, index) => {
          const step = byLine ? tops.indexOf(word.parentElement!.offsetTop) * 0.11 : index * 0.035;
          gsap.to(word, { yPercent: 0, duration: 0.95, ease: 'power4.out', delay: step, overwrite: true });
        });
      },
    });
  });

  q('[data-reveal="fade"]').forEach((el: Element) => {
    gsap.from(el, { autoAlpha: 0, y: 24, duration: 0.8, ease: 'power3.out', scrollTrigger: once(el, 'top 90%') });
  });

  q('[data-reveal="group"]').forEach((el: Element) => {
    gsap.from(Array.from(el.children), {
      autoAlpha: 0,
      y: 22,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.07,
      scrollTrigger: once(el, 'top 88%'),
    });
  });

  q('[data-reveal="image"]').forEach((el: Element) => {
    const img = el.querySelector('img, .pipeline');
    const tl = gsap.timeline({ scrollTrigger: once(el, 'top 82%') });
    tl.fromTo(
      el,
      { clipPath: 'inset(0% 0% 100% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'power3.inOut', clearProps: 'clipPath' },
    );
    if (img) tl.from(img, { scale: 1.12, duration: 1.4, ease: 'power3.out', clearProps: 'transform' }, 0);
  });

  q('[data-reveal="scrub"]').forEach((el: Element) => {
    gsap.fromTo(
      el.querySelectorAll('.word__inner'),
      { opacity: 0.14 },
      { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 52%', scrub: true } },
    );
  });

  q('[data-reveal="rule"]').forEach((el: Element) => {
    gsap.from(el, { scaleX: 0, duration: 1.1, ease: 'power3.inOut', scrollTrigger: once(el, 'top 92%') });
  });

  q('[data-draw="y"]').forEach((el: Element) => {
    gsap.from(el, { scaleY: 0, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top 75%', end: 'bottom 60%', scrub: true } });
  });

  q('[data-drift]').forEach((el: Element) => {
    const reverse = el.getAttribute('data-drift') === 'reverse';
    gsap.fromTo(
      el,
      { xPercent: reverse ? -28 : 0 },
      { xPercent: reverse ? 0 : -28, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.4 } },
    );
  });

  q('[data-parallax="inner"]').forEach((el: Element) => {
    gsap.fromTo(
      el,
      { yPercent: -5 },
      { yPercent: 5, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  });
}

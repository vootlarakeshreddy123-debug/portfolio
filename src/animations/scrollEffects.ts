import { gsap } from './gsap';

/**
 * Section specific motion, so that each part of the page moves in its own way.
 *
 *   data-reveal="flip"    cards swing down from their top edge
 *   data-reveal="pop"     small items scale into place
 *   data-reveal="side"    block slides in from the side
 *   data-reveal="slide"   entry turns in from the left in depth
 *   data-reveal="wipe"    rows are uncovered from left to right
 *   data-reveal="fields"  form rows tip forward into place
 *   data-rise             large card comes forward as it is scrolled into view
 *   data-stack            layered diagram opens up while scrolling
 *
 * "flip" and "pop" items also move on hover through the CSS `translate` property, which GSAP
 * overrides inline while it animates them, so every inline style is cleared afterwards.
 */
export function scrollEffects(root: HTMLElement) {
  const q = gsap.utils.selector(root);
  const once = (trigger: Element, start = 'top 86%') => ({ trigger, start, once: true });
  const children = (el: Element) => Array.from(el.children);

  q('[data-reveal="flip"]').forEach((el: Element) => {
    gsap.from(children(el), {
      autoAlpha: 0, rotationX: -55, y: 30, transformPerspective: 900, transformOrigin: '50% 0%',
      duration: 1, ease: 'power3.out', stagger: 0.14, clearProps: 'all', scrollTrigger: once(el),
    });
  });

  q('[data-reveal="pop"]').forEach((el: Element) => {
    gsap.from(children(el), {
      autoAlpha: 0, scale: 0.6, y: 16, duration: 0.55, ease: 'back.out(1.7)', stagger: 0.05,
      clearProps: 'all', scrollTrigger: once(el, 'top 92%'),
    });
  });

  q('[data-reveal="side"]').forEach((el: Element) => {
    gsap.from(el, { autoAlpha: 0, x: -48, duration: 0.8, ease: 'power3.out', scrollTrigger: once(el, 'top 90%') });
  });

  q('[data-reveal="slide"]').forEach((el: Element) => {
    gsap.from(el, {
      autoAlpha: 0, x: -70, rotationY: 14, transformPerspective: 1100, transformOrigin: '0% 50%',
      duration: 0.95, ease: 'power3.out', scrollTrigger: once(el, 'top 88%'),
    });
  });

  q('[data-reveal="wipe"]').forEach((el: Element) => {
    gsap.fromTo(
      children(el),
      { clipPath: 'inset(0% 100% 0% 0%)', x: -20 },
      {
        clipPath: 'inset(0% 0% 0% 0%)', x: 0, duration: 0.8, ease: 'power3.inOut', stagger: 0.08,
        clearProps: 'clipPath,transform', scrollTrigger: once(el, 'top 85%'),
      },
    );
  });

  q('[data-reveal="fields"]').forEach((el: Element) => {
    gsap.from(children(el), {
      autoAlpha: 0, rotationX: 40, y: 26, transformPerspective: 800, duration: 0.8, ease: 'power3.out',
      stagger: 0.09, clearProps: 'transform', scrollTrigger: once(el, 'top 85%'),
    });
  });

  q('[data-rise]').forEach((el: Element) => {
    gsap.fromTo(
      el,
      { y: 90, scale: 0.92, rotationX: 14, transformPerspective: 1400, transformOrigin: '50% 100%' },
      { y: 0, scale: 1, rotationX: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 35%', scrub: 0.4 } },
    );
  });

  q('[data-stack]').forEach((el: Element) => {
    gsap.fromTo(
      el,
      { '--spread': 0.12 },
      { '--spread': 1, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top 85%', end: 'center 45%', scrub: 0.4 } },
    );
  });

  // The tinted sections widen to the full screen as they arrive.
  q('.section--alt').forEach((el: Element) => {
    gsap.fromTo(
      el,
      { clipPath: 'inset(0% 4% 0% 4%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 30%', scrub: true } },
    );
  });

  // The footer sits outside <main>, so it is looked up from the document.
  const footerName = document.querySelector('.footer__name');
  if (footerName) {
    gsap.from(footerName.querySelectorAll('.char'), {
      yPercent: 110, rotation: 8, ease: 'none', stagger: 0.08,
      scrollTrigger: { trigger: footerName, start: 'top bottom', end: 'bottom bottom', scrub: 0.3 },
    });
  }
}

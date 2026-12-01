import { gsap } from './gsap';

/**
 * Opening sequence: oval, greeting, name, portrait, surname, copy, signature.
 * Tweens end on the stylesheet's own values, so the finished page needs no inline state.
 * Must run inside a gsap context so that it is reverted on unmount.
 */
export function heroIntro(root: HTMLElement, delay = 0) {
  const q = gsap.utils.selector(root);
  const tl = gsap.timeline({ delay, defaults: { ease: 'power4.out' } });

  tl.from(q('[data-hero="oval"]'), { autoAlpha: 0, scale: 0.86, duration: 1.4, ease: 'power3.out' }, 0)
    .from(q('[data-hero="kicker"]'), { autoAlpha: 0, y: 16, duration: 0.7, stagger: 0.12 }, 0.1)
    .from(q('[data-hero="rule"]'), { scaleX: 0, duration: 0.8 }, 0.2)
    .from(
      q('[data-hero="greeting"] .char'),
      { autoAlpha: 0, yPercent: 60, rotationX: -80, transformPerspective: 600, duration: 0.7, stagger: 0.03 },
      0.15,
    )
    .from(q('[data-hero="name"] .glyph'), { yPercent: 112, duration: 1.15, stagger: 0.065 }, 0.25)
    .fromTo(
      q('[data-hero="portrait"]'),
      { clipPath: 'inset(100% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.35, ease: 'power3.inOut', clearProps: 'clipPath' },
      0.55,
    )
    .from(q('[data-hero="portrait"] img'), { scale: 1.08, transformOrigin: '50% 100%', duration: 1.8 }, 0.65)
    .from(q('[data-hero="surname"] .glyph'), { autoAlpha: 0, x: -140, duration: 0.9, stagger: 0.06 }, 0.95)
    .from(q('[data-hero="copy"] .word__inner'), { yPercent: 110, duration: 0.8, stagger: 0.028 }, 1.05)
    .from(q('[data-hero="copy"] > *:not(:first-child)'), { autoAlpha: 0, y: 22, duration: 0.8, stagger: 0.14 }, 1.35)
    .from(q('[data-hero="dots"] span'), { autoAlpha: 0, scale: 0, duration: 0.4, stagger: { each: 0.018, from: 'start' } }, 1.3)
    .from(q('[data-hero="features"] > li'), { autoAlpha: 0, y: 18, duration: 0.7, stagger: 0.1 }, 1.5)
    // The signature is uncovered from left to right, as if being written.
    .fromTo(
      q('[data-hero="signature"]'),
      { clipPath: 'inset(-20% 100% -20% -10%)' },
      { clipPath: 'inset(-20% -10% -20% -10%)', duration: 1.2, ease: 'power1.inOut', clearProps: 'clipPath' },
      1.65,
    )
    .from(q('[data-hero="foot"]'), { autoAlpha: 0, duration: 0.6 }, 1.9);

  return tl;
}

/** Gentle depth on scroll: the name drifts up slightly faster than the portrait. */
export function heroParallax(root: HTMLElement) {
  const q = gsap.utils.selector(root);
  const scrub = () => ({ trigger: root, start: 'top top', end: 'bottom top', scrub: true });
  gsap.to(q('[data-parallax="name"]'), { yPercent: -14, ease: 'none', scrollTrigger: scrub() });
  gsap.to(q('[data-parallax="portrait"]'), { yPercent: 4, ease: 'none', scrollTrigger: scrub() });
  // The text recedes as the page moves on, which separates it from the layers behind.
  gsap.to(q('.hero__copy, .hero__features'), { y: -60, opacity: 0.25, ease: 'none', scrollTrigger: scrub() });
}

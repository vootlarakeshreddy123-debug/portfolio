import { scrollToY } from '../hooks/scrollController';
import { gsap } from './gsap';

/**
 * Pins the "More projects" row and moves it sideways while the page scrolls.
 * Must run inside a gsap context; the returned function removes what the context cannot.
 */
export function horizontalProjects(root: HTMLElement) {
  const strip = root.querySelector<HTMLElement>('[data-horizontal]');
  const viewport = strip?.querySelector<HTMLElement>('.strip__viewport');
  const track = strip?.querySelector<HTMLElement>('.strip__track');
  const bar = strip?.querySelector<HTMLElement>('.strip__bar i');
  if (!strip || !viewport || !track || !bar) return undefined;

  strip.classList.add('is-horizontal');
  const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
  const navHeight = () =>
    parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h-scrolled')) || 66;

  const timeline = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: strip,
      start: () => `top top+=${navHeight()}`,
      end: () => `+=${distance()}`,
      pin: true,
      scrub: 0.5,
      invalidateOnRefresh: true,
      // Measured before the triggers further down the page, which the pin pushes along.
      refreshPriority: 1,
    },
  });
  timeline.to(track, { x: () => -distance() }, 0).fromTo(bar, { scaleX: 0 }, { scaleX: 1 }, 0);

  // Tabbing to a card that is off to the side scrolls the page until it is in view.
  const onFocus = (event: FocusEvent) => {
    const target = event.target as HTMLElement;
    const card = target.closest<HTMLElement>('.project');
    const trigger = timeline.scrollTrigger;
    if (!card || !trigger || !target.matches(':focus-visible')) return;
    viewport.scrollLeft = 0;
    const offset = Math.min(distance(), Math.max(0, card.offsetLeft - (viewport.clientWidth - card.offsetWidth) / 2));
    scrollToY(trigger.start + offset);
  };
  strip.addEventListener('focusin', onFocus);

  return () => {
    strip.removeEventListener('focusin', onFocus);
    strip.classList.remove('is-horizontal');
  };
}

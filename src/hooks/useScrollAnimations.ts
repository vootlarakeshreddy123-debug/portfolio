import { useLayoutEffect, type RefObject } from 'react';
import { gsap, MOTION_OK, ScrollTrigger } from '../animations/gsap';
import { heroIntro, heroParallax } from '../animations/heroTimeline';
import { horizontalProjects } from '../animations/horizontal';
import { INTRO_DONE, INTRO_HANDOVER, shouldPlayIntro } from '../animations/intro';
import { scrollEffects } from '../animations/scrollEffects';
import { scrollReveals } from '../animations/scrollReveals';

/**
 * Single owner of every GSAP animation. matchMedia reverts all tweens and triggers on
 * unmount (including the StrictMode double mount) and when the motion preference changes.
 */
export function useScrollAnimations(rootRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let active = true;

    const mm = gsap.matchMedia();
    // First, because pinning changes where everything below it sits.
    mm.add(`${MOTION_OK} and (min-width: 1024px) and (min-height: 700px)`, () => horizontalProjects(root));
    mm.add(MOTION_OK, () => {
      const hero = root.querySelector<HTMLElement>('#home');
      // Skip the intro when the page opens further down, for example from an anchor link.
      scrollReveals(root);
      scrollEffects(root);
      if (!hero || window.scrollY >= window.innerHeight * 0.5) return undefined;
      const timeline = heroIntro(hero, shouldPlayIntro() ? INTRO_HANDOVER : 0);
      // If the opening title is dismissed early, the first page starts straight away.
      const startNow = () => {
        if (timeline.time() === 0) timeline.delay(0);
      };
      window.addEventListener(INTRO_DONE, startNow, { once: true });
      return () => window.removeEventListener(INTRO_DONE, startNow);
    });
    mm.add(`${MOTION_OK} and (min-width: 901px)`, () => {
      const hero = root.querySelector<HTMLElement>('#home');
      if (hero) heroParallax(hero);
    });

    // Web fonts change text height, so trigger positions are measured again once they load.
    document.fonts?.ready.then(() => active && ScrollTrigger.refresh());

    return () => {
      active = false;
      mm.revert();
    };
  }, [rootRef]);
}

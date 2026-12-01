import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, MOTION_OK, ScrollTrigger } from '../animations/gsap';
import { navItems } from '../data/profile';
import { jumpTo, jumpToSection, restoreScroll, scrollToSection, setLenis } from './scrollController';

/** Lenis driven by the GSAP ticker (one animation frame loop), plus in-page link handling. */
export function useSmoothScroll() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const lenis = new Lenis({ lerp: 0.11 });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(lenis);

      return () => {
        setLenis(null);
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });

    // Scroll positions are kept in each history entry, so Back and Forward return to the exact spot.
    window.history.scrollRestoration = 'manual';
    const remember = () => window.history.replaceState({ ...window.history.state, y: window.scrollY }, '');
    let saveTimer = 0;
    const onScroll = () => {
      window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(remember, 180);
    };

    const labelFor = (id: string) => navItems.find((item) => item.id === id)?.label ?? '';

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const id = link?.getAttribute('href')?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!id || !target) return;
      event.preventDefault();
      window.clearTimeout(saveTimer);
      remember();
      if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`);
      // Wait one frame so that a closing mobile menu has released the scroll lock.
      requestAnimationFrame(() => {
        scrollToSection(target, labelFor(id));
        target.focus({ preventScroll: true });
      });
    };
    const onPopState = (event: PopStateEvent) => {
      window.clearTimeout(saveTimer);
      const id = window.location.hash.slice(1) || 'home';
      const saved = (event.state as { y?: number } | null)?.y;
      const target = document.getElementById(id);
      if (typeof saved === 'number') restoreScroll(saved, labelFor(id));
      else if (target) scrollToSection(target, labelFor(id));
    };

    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onPopState);
    window.addEventListener('scroll', onScroll, { passive: true });

    // After a reload return to the saved position; otherwise honour a hash in the address.
    const saved = (window.history.state as { y?: number } | null)?.y;
    const initial = document.getElementById(window.location.hash.slice(1));
    const frame = requestAnimationFrame(() => {
      if (typeof saved === 'number') jumpTo(saved);
      else if (initial) jumpToSection(initial);
    });

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(saveTimer);
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('scroll', onScroll);
      mm.revert();
    };
  }, []);
}

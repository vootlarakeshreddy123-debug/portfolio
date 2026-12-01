import { useEffect, type RefObject } from 'react';

const QUERY = '(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 1024px)';

/**
 * Writes the pointer position (-1 to 1, eased) to --mx and --my on the first page. The
 * stylesheet moves each layer by its own amount. No React state, so nothing re-renders.
 */
export function useHeroDepth(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const media = window.matchMedia(QUERY);
    let frame = 0;
    let x = 0, y = 0, tx = 0, ty = 0;

    const step = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty('--mx', x.toFixed(4));
      el.style.setProperty('--my', y.toFixed(4));
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(step) : 0;
    };
    const aim = (nx: number, ny: number) => {
      tx = nx;
      ty = ny;
      if (!frame) frame = requestAnimationFrame(step);
    };
    const onMove = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      if (!media.matches || box.bottom < 0) return;
      aim((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    const reset = () => aim(0, 0);
    const onChange = () => {
      if (media.matches) return;
      cancelAnimationFrame(frame);
      frame = 0;
      el.style.removeProperty('--mx');
      el.style.removeProperty('--my');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', reset);
    media.addEventListener('change', onChange);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', reset);
      media.removeEventListener('change', onChange);
    };
  }, [ref]);
}

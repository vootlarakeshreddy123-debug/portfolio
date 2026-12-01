import { useEffect } from 'react';

const QUERY = '(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)';

/**
 * Pointer effects for the whole page through one listener:
 *   [data-tilt]  receives --rx, --ry (rotation) and --gx, --gy (pointer position)
 *   .button      leans slightly towards the pointer
 */
export function useInteractions() {
  useEffect(() => {
    const media = window.matchMedia(QUERY);
    let card: HTMLElement | null = null;
    let button: HTMLElement | null = null;
    let last: PointerEvent | null = null;
    let frame = 0;

    const clearCard = () => {
      if (!card) return;
      ['--rx', '--ry', '--gx', '--gy'].forEach((name) => card!.style.removeProperty(name));
      card.classList.remove('is-tilting');
      card = null;
    };
    const clearButton = () => {
      button?.style.removeProperty('translate');
      button = null;
    };

    const apply = () => {
      frame = 0;
      if (!last) return;
      const target = last.target as Element;

      const nextCard = target.closest<HTMLElement>('[data-tilt]');
      if (nextCard !== card) clearCard();
      card = nextCard;
      if (card) {
        // Project cards turn their picture, so the pointer is measured against the picture.
        const box = (card.querySelector('.project__media') ?? card).getBoundingClientRect();
        const clamp = (v: number) => Math.min(1, Math.max(0, v));
        const px = clamp((last.clientX - box.left) / box.width);
        const py = clamp((last.clientY - box.top) / box.height);
        const strength = card.dataset.tilt === 'soft' ? 2.5 : 7;
        card.classList.add('is-tilting');
        card.style.setProperty('--rx', `${((0.5 - py) * strength).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${((px - 0.5) * strength).toFixed(2)}deg`);
        card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      }

      const nextButton = target.closest<HTMLElement>('.button');
      if (nextButton !== button) clearButton();
      button = nextButton;
      if (button) {
        const box = button.getBoundingClientRect();
        const dx = (last.clientX - box.left - box.width / 2) * 0.12;
        const dy = (last.clientY - box.top - box.height / 2) * 0.2;
        button.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      }
    };

    const onMove = (event: PointerEvent) => {
      if (!media.matches) return;
      last = event;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = null;
      clearCard();
      clearButton();
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', reset);
    window.addEventListener('scroll', reset, { passive: true });
    media.addEventListener('change', reset);
    return () => {
      reset();
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', reset);
      window.removeEventListener('scroll', reset);
      media.removeEventListener('change', reset);
    };
  }, []);
}

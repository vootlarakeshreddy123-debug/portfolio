import type Lenis from 'lenis';

/** Shared handle so that components can pause scrolling without owning the Lenis instance. */
let instance: Lenis | null = null;
let locks = 0;

export function setLenis(next: Lenis | null) {
  instance = next;
  if (locks > 0) instance?.stop();
}

export function lockScroll() {
  locks += 1;
  instance?.stop();
  document.documentElement.classList.add('is-locked');
  return () => {
    locks -= 1;
    if (locks === 0) {
      instance?.start();
      document.documentElement.classList.remove('is-locked');
    }
  };
}

const navOffset = () =>
  parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h-scrolled')) || 66;

const sectionTop = (target: HTMLElement) =>
  target.id === 'home' ? 0 : target.getBoundingClientRect().top + window.scrollY - navOffset();

function move(top: number, immediate: boolean) {
  if (instance) instance.scrollTo(top, immediate ? { immediate: true, force: true } : { duration: 1.1, force: true });
  else window.scrollTo({ top }); // reduced motion: jump without animation
}

export function scrollToY(top: number) {
  move(top, false);
}

let cancelCurtain: (() => void) | null = null;

/** Covers the page, jumps while it is hidden, then uncovers it. */
function travel(label: string, destination: () => number) {
  cancelCurtain?.();
  const curtain = document.createElement('div');
  curtain.className = 'curtain';
  curtain.setAttribute('aria-hidden', 'true');
  curtain.appendChild(document.createElement('span')).textContent = label;
  document.body.appendChild(curtain);

  let cancelled = false;
  cancelCurtain = () => {
    cancelled = true;
    curtain.remove();
    cancelCurtain = null;
  };
  const easing = 'cubic-bezier(.76,0,.24,1)';
  const cover = curtain.animate(
    [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)' }],
    { duration: 340, easing, fill: 'forwards' },
  );
  cover.onfinish = () => {
    if (cancelled) return;
    move(destination(), true);
    const leave = curtain.animate(
      [{ clipPath: 'inset(0 0 0% 0)' }, { clipPath: 'inset(0 0 100% 0)' }],
      { duration: 460, delay: 90, easing, fill: 'forwards' },
    );
    leave.onfinish = () => cancelCurtain?.();
  };
}

/** Nearby places scroll smoothly. Distant ones use the curtain, so nothing blurs past or jumps. */
function go(destination: () => number, label: string) {
  const smooth = instance !== null;
  if (smooth && Math.abs(destination() - window.scrollY) > window.innerHeight * 1.6) travel(label, destination);
  else {
    cancelCurtain?.();
    move(destination(), false);
  }
}

export function scrollToSection(target: HTMLElement, label = '') {
  go(() => sectionTop(target), label);
}

export function restoreScroll(top: number, label = '') {
  go(() => top, label);
}

export function jumpTo(top: number) {
  move(top, true);
}

export function jumpToSection(target: HTMLElement) {
  move(sectionTop(target), true);
}

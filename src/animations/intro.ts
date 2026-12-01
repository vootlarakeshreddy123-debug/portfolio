import { MOTION_OK } from './gsap';

const KEY = 'intro-seen';
export const INTRO_DONE = 'intro:done';
/** Seconds after load at which the opening curtain starts to lift and the first page may begin. */
export const INTRO_HANDOVER = 1.2;

let decision: boolean | undefined;

/** The opening plays once per browser session, at the top of the page, when motion is welcome. */
export function shouldPlayIntro() {
  if (decision === undefined) {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(KEY) === '1';
    } catch {
      /* storage can be unavailable; the opening then simply plays again */
    }
    const saved = (window.history.state as { y?: number } | null)?.y ?? 0;
    const deep = !['', '#home'].includes(window.location.hash) || saved > 100;
    decision = !seen && !deep && window.matchMedia(MOTION_OK).matches;
  }
  return decision;
}

export function markIntroSeen() {
  window.dispatchEvent(new Event(INTRO_DONE));
  try {
    window.sessionStorage.setItem(KEY, '1');
  } catch {
    /* see above */
  }
}

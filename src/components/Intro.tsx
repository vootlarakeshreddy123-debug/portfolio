import { useEffect, useState, type AnimationEvent } from 'react';
import { markIntroSeen, shouldPlayIntro } from '../animations/intro';

/**
 * Short opening title. It runs on CSS alone, so it always clears itself, and any key,
 * click, wheel or touch dismisses it at once.
 */
export function Intro() {
  const [visible, setVisible] = useState(shouldPlayIntro);

  useEffect(() => {
    if (!visible) return;
    const done = () => {
      markIntroSeen();
      setVisible(false);
    };
    const events = ['keydown', 'pointerdown', 'wheel', 'touchstart'] as const;
    events.forEach((name) => window.addEventListener(name, done, { passive: true }));
    const fallback = window.setTimeout(done, 2600);
    return () => {
      window.clearTimeout(fallback);
      events.forEach((name) => window.removeEventListener(name, done));
    };
  }, [visible]);

  if (!visible) return null;

  const onEnd = (event: AnimationEvent) => {
    if (event.animationName !== 'intro-leave') return;
    markIntroSeen();
    setVisible(false);
  };

  return (
    <div className="intro" aria-hidden="true" onAnimationEnd={onEnd}>
      <p>
        {Array.from('Rakesh Reddy').map((c, i) => (
          <span key={i} style={{ animationDelay: `${0.05 + i * 0.045}s` }}>{c}</span>
        ))}
      </p>
      <i />
    </div>
  );
}

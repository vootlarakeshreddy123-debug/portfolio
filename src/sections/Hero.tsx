import { lazy, Suspense, useRef } from 'react';
import { LuCodeXml, LuGraduationCap, LuTarget } from 'react-icons/lu';
import { Arrow } from '../components/Arrow';
import { Lettering } from '../components/Lettering';
import { SplitText } from '../components/SplitText';
import { useHeroDepth } from '../hooks/useHeroDepth';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { lettering } from '../data/lettering';
import { heroHighlights, profile } from '../data/profile';
import portrait from '../assets/images/portrait.webp';
import portraitSmall from '../assets/images/portrait-640.webp';

// Loaded only on screens that show it.
const HeroObject = lazy(() => import('../components/HeroObject'));

const icons = [LuGraduationCap, LuCodeXml, LuTarget];

/** First page. Layer order, back to front: oval, name, portrait, signature. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const showObject = useMediaQuery('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
  useHeroDepth(ref);

  return (
    <section ref={ref} id="home" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero__canvas">
        <ul className="hero__meta" data-hero="kicker">
          <li>CSE, AI and ML</li>
          <li>{profile.location}</li>
        </ul>
        <span className="hero__rule" data-hero="rule" aria-hidden="true" />

        <h1 id="hero-title" className="hero__title">
          <span className="sr-only">{profile.name}</span>
          <span className="hero__greeting" aria-hidden="true" data-hero="greeting">
            <SplitText text={`Hello, I’m ${profile.firstName}`} chars />
          </span>
          <span className="hero__name" aria-hidden="true" data-parallax="name">
            <span className="hero__depth">
              <span data-hero="name">
                <Lettering {...lettering.first} stretch />
              </span>
            </span>
          </span>
        </h1>

        <div className="hero__art">
          <div className="hero__oval" aria-hidden="true">
            <div className="hero__oval-fill" data-hero="oval" />
          </div>
          <div className="hero__dots" data-hero="dots" aria-hidden="true">
            {Array.from({ length: 25 }, (_, i) => <span key={i} />)}
          </div>
          {showObject && (
            <Suspense fallback={null}>
              <HeroObject />
            </Suspense>
          )}
          <div className="hero__stage">
            <div className="hero__parallax" data-parallax="portrait">
              <div className="hero__portrait" data-hero="portrait">
                <img
                  src={portrait}
                  srcSet={`${portraitSmall} 640w, ${portrait} 1000w`}
                  sizes="(max-width: 900px) 92vw, 42vw"
                  width={1000}
                  height={1276}
                  alt={`Portrait of ${profile.name}`}
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
          <div className="hero__signature" aria-hidden="true">
            <div data-hero="signature">
              <Lettering {...lettering.signature} />
            </div>
          </div>
        </div>

        <div className="hero__surname" data-hero="surname" aria-hidden="true">
          <Lettering {...lettering.last} stretch />
        </div>

        <div className="hero__copy" data-hero="copy">
          <p className="hero__tagline">
            <SplitText text={profile.tagline} />
          </p>
          <p className="hero__summary">{profile.summary}</p>
          <div className="hero__actions">
            <a className="button" href="#projects">
              Explore my work <Arrow direction="out" />
            </a>
            <a className="link" href={profile.resumeUrl} download={profile.resumeFileName}>
              Download resume <Arrow direction="down" />
            </a>
          </div>
        </div>

        <ul className="hero__features" data-hero="features">
          {heroHighlights.map((item, i) => {
            const Icon = icons[i];
            return (
              <li key={item.title}>
                <span className="hero__icon"><Icon aria-hidden="true" focusable="false" /></span>
                <div>
                  <p className="hero__feature-title">{item.title}</p>
                  {item.lines.map((line) => <p key={line}>{line}</p>)}
                </div>
              </li>
            );
          })}
        </ul>

        <a className="hero__scroll" href="#about" data-hero="foot">
          <span>Scroll to explore</span>
          <i aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

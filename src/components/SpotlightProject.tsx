import { SiGithub } from 'react-icons/si';
import type { Project } from '../types';
import { Arrow } from './Arrow';
import { AuctionStack } from './AuctionStack';
import { ExternalLink } from './ExternalLink';
import { SplitText } from './SplitText';

/** The lead project: a dark full-width card with a layered 3D diagram. */
export function SpotlightProject({ project, number }: { project: Project; number: number }) {
  const { spotlight } = project;
  if (!spotlight) return null;

  return (
    <div className="spotlight-wrap" data-rise>
      <article className="spotlight" aria-labelledby={`project-${project.id}`} data-tilt="soft">
        <div className="spotlight__body">
          <p className="spotlight__meta" data-reveal="fade">
            <span className="spotlight__badge">{spotlight.badge}</span>
            {String(number).padStart(2, '0')} / {project.kind}
          </p>
          <h3 id={`project-${project.id}`} className="spotlight__name" data-reveal="lines">
            <SplitText text={project.name} />
          </h3>
          <p className="spotlight__description" data-reveal="fade">{project.description}</p>
          <ul className="spotlight__features" aria-label="Key features" data-reveal="group">
            {spotlight.features.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <ul className="spotlight__tech" aria-label="Technologies" data-reveal="pop">
            {project.technologies.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <p className="spotlight__links">
            <ExternalLink href={project.repoUrl} className="button button--light">
              <SiGithub aria-hidden="true" /> View on GitHub <Arrow direction="out" />
            </ExternalLink>
            {project.liveUrl && (
              <ExternalLink href={project.liveUrl} className="link">
                Live demo <Arrow direction="out" />
              </ExternalLink>
            )}
          </p>
        </div>
        <AuctionStack />
      </article>
    </div>
  );
}

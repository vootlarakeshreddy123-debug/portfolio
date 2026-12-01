import type { Project } from '../types';
import { Arrow } from './Arrow';
import { ExternalLink } from './ExternalLink';
import { SplitText } from './SplitText';

interface Props {
  project: Project;
  /** Position in the full project list, starting at 1. */
  number: number;
  /** Full-width layout with the detail list. */
  feature?: boolean;
}

export function ProjectItem({ project, number, feature = false }: Props) {
  const { image, pipeline } = project;

  return (
    <article
      className={`project${feature ? ' project--feature' : ''}`}
      aria-labelledby={`project-${project.id}`}
      data-tilt
    >
      <ExternalLink
        href={project.repoUrl}
        className="project__media"
        label={`Open the ${project.name} repository on GitHub`}
      >
        <div className="project__frame" data-reveal="image">
          {image ? (
            <span className="project__zoom">
              <img
                src={image.large}
                srcSet={`${image.small} 800w, ${image.large} 1600w`}
                sizes={feature ? '(max-width: 900px) 92vw, 62vw' : '(max-width: 900px) 92vw, 46vw'}
                width={image.width}
                height={image.height}
                alt={image.alt}
                loading="lazy"
                decoding="async"
              />
            </span>
          ) : (
            <ol className="pipeline" aria-label="Agent steps">
              {pipeline?.map((step, i) => (
                <li key={step}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {step}
                </li>
              ))}
            </ol>
          )}
        </div>
        <span className="project__tag" aria-hidden="true">
          Open repository <Arrow direction="out" />
        </span>
      </ExternalLink>

      <div className="project__body">
        <p className="project__kind" data-reveal="fade">
          {String(number).padStart(2, '0')} / {project.kind}
        </p>
        <h3 id={`project-${project.id}`} className="project__name" data-reveal="lines">
          <SplitText text={project.name} />
        </h3>
        <p className="project__description" data-reveal="fade">{project.description}</p>
        {feature && (
          <ul className="project__details" data-reveal="group">
            {project.details.map((d) => <li key={d}>{d}</li>)}
          </ul>
        )}
        <ul className="project__tech" aria-label="Technologies" data-reveal="fade">
          {project.technologies.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <p className="project__links" data-reveal="fade">
          <ExternalLink href={project.repoUrl} className="link">
            View code <Arrow direction="out" />
          </ExternalLink>
          {project.liveUrl && (
            <ExternalLink href={project.liveUrl} className="link">
              Live demo <Arrow direction="out" />
            </ExternalLink>
          )}
        </p>
      </div>
    </article>
  );
}

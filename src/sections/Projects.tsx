import { ProjectItem } from '../components/ProjectItem';
import { SectionHeading } from '../components/SectionHeading';
import { SpotlightProject } from '../components/SpotlightProject';
import { projects } from '../data/projects';

export function Projects() {
  const numbered = projects.map((project, i) => ({ project, number: i + 1 }));
  const rest = numbered.filter(({ project }) => !project.spotlight);
  const features = rest.slice(0, 2);
  const more = rest.slice(2);

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading
          id="projects-title"
          number="03"
          title="Projects"
          intro="Applications I have built. Each links to its repository on GitHub."
        />
        {numbered
          .filter(({ project }) => project.spotlight)
          .map(({ project, number }) => <SpotlightProject key={project.id} project={project} number={number} />)}
        <div className="projects__list">
          {features.map(({ project, number }) => (
            <ProjectItem key={project.id} project={project} number={number} feature />
          ))}
        </div>
      </div>

      {/* On large screens this row is pinned and travels sideways as the page scrolls. */}
      <div className="strip" data-horizontal>
        <div className="container">
          <h3 className="strip__title">More projects</h3>
          <div className="strip__viewport">
            <div className="strip__track">
              {more.map(({ project, number }) => <ProjectItem key={project.id} project={project} number={number} />)}
            </div>
          </div>
          <div className="strip__bar" aria-hidden="true"><i /></div>
        </div>
      </div>
    </section>
  );
}

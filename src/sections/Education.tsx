import { Arrow } from '../components/Arrow';
import { ExternalLink } from '../components/ExternalLink';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

export function Education() {
  return (
    <section id="education" className="section section--alt education" aria-labelledby="education-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading id="education-title" number="04" title="Education & Experience" intro="My degree, college involvement and project experience." />

        <div className="timeline-wrap">
          <span className="timeline__line" data-draw="y" aria-hidden="true" />
        <ol className="timeline">
          <li data-reveal="slide">
            <p className="timeline__when">{profile.period}</p>
            <div>
              <h3>{profile.college}</h3>
              <p className="timeline__sub">{profile.degree}</p>
              <p>Undergraduate programme in progress, Hyderabad.</p>
            </div>
          </li>
          <li data-reveal="slide">
            <p className="timeline__when">College</p>
            <div>
              <h3>Student organizer</h3>
              <p className="timeline__sub">{profile.college}</p>
              <p>Led a team that organized and coordinated group activities, handling event challenges through teamwork and clear communication.</p>
            </div>
          </li>
          <li data-reveal="slide">
            <p className="timeline__when">Ongoing</p>
            <div>
              <h3>Independent project work</h3>
              <p className="timeline__sub">Repositories on GitHub</p>
              <p>Web applications and AI assisted tools, including an IPL auction platform, prescription reading, resume analysis and browser automation.</p>
              <ExternalLink href={profile.github} className="link">See the repositories <Arrow direction="out" /></ExternalLink>
            </div>
          </li>
        </ol>
        </div>

        <div className="resume" data-reveal="fade">
          <p>My résumé has the short version.</p>
          <div>
            <a className="button" href={profile.resumeUrl} download={profile.resumeFileName}>
              Download resume <Arrow direction="down" />
            </a>
            <ExternalLink href={profile.resumeUrl} className="link">Open PDF <Arrow direction="out" /></ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}

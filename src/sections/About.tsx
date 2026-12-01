import { SectionHeading } from '../components/SectionHeading';
import { SplitText } from '../components/SplitText';
import { interests, principles, profile } from '../data/profile';
import photo from '../assets/images/rakesh-office.webp';

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading id="about-title" number="01" title="About Me" />

        <div className="about__grid">
          <figure className="about__figure">
            <div className="about__photo" data-reveal="image">
              <div className="about__photo-inner" data-parallax="inner">
                <img src={photo} width={1053} height={1316} loading="lazy" decoding="async" alt={`${profile.name} in a navy blazer in an office`} />
              </div>
            </div>
          </figure>

          <div className="about__text">
            <p className="about__lead" data-reveal="scrub">
              <SplitText
                text={`I am a B.Tech student at ${profile.college} in Hyderabad, studying Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning.`}
              />
            </p>
            <p data-reveal="fade">
              I work on web applications and AI assisted tools, and I am strengthening my foundations in Python, data
              structures and machine learning. I am looking for an internship where I can apply these skills and keep learning.
            </p>

            <dl className="facts" data-reveal="group">
              <div><dt>Degree</dt><dd>{profile.degree}</dd></div>
              <div><dt>College</dt><dd>{profile.college}</dd></div>
              <div><dt>Period</dt><dd>{profile.period}</dd></div>
              <div><dt>Location</dt><dd>{profile.location}</dd></div>
              <div><dt>Interests</dt><dd>{interests.join(', ')}</dd></div>
            </dl>
          </div>
        </div>

        <h3 className="sr-only">How I approach development</h3>
        <ol className="principles" data-reveal="flip">
          {principles.map((p) => (
            <li key={p.title}>
              <h4>{p.title}</h4>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

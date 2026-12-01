import { SectionHeading } from '../components/SectionHeading';
import { skillGroups } from '../data/skills';

export function Skills() {
  return (
    <section id="skills" className="section section--alt skills" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading id="skills-title" number="02" title="Expertise" intro="Tools I study with and build with." />
        <div>
          {skillGroups.map((group) => (
            <div className="skills__group" key={group.title}>
              <span className="rule" data-reveal="rule" aria-hidden="true" />
              <div className="skills__head" data-reveal="side">
                <h3>{group.title}</h3>
                <p>{group.note}</p>
              </div>
              <ul className="skills__list" data-reveal="pop">
                {group.skills.map(({ name, icon: Icon }) => (
                  <li key={name} className={Icon ? undefined : 'skills__plain'}>
                    {Icon && <Icon aria-hidden="true" focusable="false" />}
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

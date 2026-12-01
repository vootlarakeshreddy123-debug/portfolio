import { useEffect } from 'react';
import { SiGithub } from 'react-icons/si';
import { ScrollTrigger } from '../animations/gsap';
import { Arrow } from '../components/Arrow';
import { ExternalLink } from '../components/ExternalLink';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';
import { useGithubRepos } from '../hooks/useGithubRepos';

export function GitHub() {
  const { repos, live } = useGithubRepos();

  // The list can change height after loading, which moves every trigger below it.
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [repos]);

  return (
    <section id="github" className="section github" aria-labelledby="github-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading
          id="github-title"
          title="GitHub"
          intro={live ? 'Repository list loaded from GitHub, most recently updated first.' : 'My main public repositories.'}
        />
        <ul className="repos" data-reveal="wipe">
          {repos.map((repo) => (
            <li key={repo.url}>
              <ExternalLink href={repo.url}>
                <span className="repos__name">{repo.name}</span>
                <span className="repos__summary">{repo.summary}</span>
                <span className="repos__meta">
                  {[repo.language, repo.updated && `Updated ${repo.updated}`].filter(Boolean).join(' · ')}
                </span>
                <Arrow direction="out" />
              </ExternalLink>
            </li>
          ))}
        </ul>
        <ExternalLink href={profile.github} className="button button--ghost">
          <SiGithub aria-hidden="true" /> @{profile.githubUser}
        </ExternalLink>
      </div>
    </section>
  );
}

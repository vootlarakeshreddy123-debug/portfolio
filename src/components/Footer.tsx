import { navItems, profile } from '../data/profile';
import { Arrow } from './Arrow';
import { ExternalLink } from './ExternalLink';
import { SplitText } from './SplitText';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__name" aria-hidden="true">
          <SplitText text="Rakesh Reddy" chars />
        </p>
        <div className="footer__row">
          <nav aria-label="Footer">
            <ul>
              {navItems.map((item) => (
                <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>
              ))}
            </ul>
          </nav>
          <ul>
            <li><ExternalLink href={profile.github}>GitHub</ExternalLink></li>
            <li><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink></li>
            <li><ExternalLink href={profile.facebook}>Facebook</ExternalLink></li>
            <li><a href={`mailto:${profile.email}`}>Email</a></li>
          </ul>
        </div>
        <div className="footer__row footer__legal">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <a href="#home">Back to top <Arrow direction="out" /></a>
        </div>
      </div>
    </footer>
  );
}

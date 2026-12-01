import { navItems } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';

const ids = navItems.map((item) => item.id);

/** Side scroll indicator on wide screens: one tick per section. The native scrollbar is untouched. */
export function SectionRail() {
  const active = useActiveSection(ids);
  return (
    <nav className={`rail${active === 'home' ? '' : ' rail--visible'}`} aria-label="Section position">
      <ul>
        {navItems.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined}>
              <span>{item.label}</span>
              <i aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

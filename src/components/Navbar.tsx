import { useEffect, useRef, useState } from 'react';
import { navItems, profile } from '../data/profile';
import { lockScroll } from '../hooks/scrollController';
import { useActiveSection } from '../hooks/useActiveSection';
import { Arrow } from './Arrow';

const sectionIds = navItems.map((item) => item.id);

export function Navbar() {
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const unlock = lockScroll();
    // Keep keyboard focus inside the header while the menu covers the page.
    const behind = Array.from(document.querySelectorAll<HTMLElement>('main, footer, .skip-link'));
    behind.forEach((el) => (el.inert = true));
    const desktop = window.matchMedia('(min-width: 901px)');
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onWide = () => desktop.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onWide);
    return () => {
      unlock();
      behind.forEach((el) => (el.inert = false));
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onWide);
    };
  }, [open]);

  const links = navItems.map((item) => (
    <li key={item.id}>
      <a
        href={`#${item.id}`}
        aria-current={active === item.id ? 'location' : undefined}
        onClick={() => setOpen(false)}
      >
        {item.label}
      </a>
    </li>
  ));

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}${open ? ' nav--open' : ''}`}>
      <div className="nav__bar container">
        <a className="nav__brand" href="#home" onClick={() => setOpen(false)}>
          {/* Number of the section in view, matching the section headings. */}
          <span className="nav__index" aria-hidden="true">
            <span key={active}>{String(sectionIds.indexOf(active)).padStart(2, '0')}</span>
          </span>
          {profile.name}
        </a>
        <nav className="nav__desktop" aria-label="Primary">
          <ul>{links}</ul>
        </nav>
        <a className="nav__resume" href={profile.resumeUrl} download={profile.resumeFileName}>
          Resume <Arrow direction="down" />
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <nav id="mobile-menu" className="nav__mobile" aria-label="Mobile" hidden={!open}>
        <ul className="container">
          {links}
          <li>
            <a href={profile.resumeUrl} download={profile.resumeFileName}>Download resume</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

import { useState, type FormEvent } from 'react';
import { FaLinkedinIn } from 'react-icons/fa6';
import { SiGithub } from 'react-icons/si';
import { Arrow } from '../components/Arrow';
import { ExternalLink } from '../components/ExternalLink';
import { SectionHeading } from '../components/SectionHeading';
import { SplitText } from '../components/SplitText';
import { profile } from '../data/profile';
import { buildMailto } from '../utils/mailto';

export function Contact() {
  const [status, setStatus] = useState('');
  const [length, setLength] = useState(0);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (key: string) => String(data.get(key) ?? '').trim();
    const [name, email, message] = [field('name'), field('email'), field('message')];
    if (!name || !email || !message) {
      setStatus('Please fill in your name, email address and a message.');
      return;
    }
    window.location.href = buildMailto(profile.email, `Portfolio enquiry from ${name}`, `${message}\n\nFrom: ${name} (${email})`);
    setStatus(
      `Your email app should open with a draft. Nothing is sent until you press send there. If nothing opens, write to ${profile.email}.`,
    );
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus('Email address copied.');
    } catch {
      setStatus(`Copy did not work. The address is ${profile.email}.`);
    }
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="container">
        <SectionHeading id="contact-title" number="05" title="Get In Touch" />
        <p className="contact__title" data-reveal="scrub">
          <SplitText text="Let’s build something together." />
        </p>

        <div className="contact__grid">
          <div data-reveal="group">
            <div className="contact__item">
              <h3>Email</h3>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <button type="button" className="link" onClick={copyEmail}>Copy address</button>
            </div>
            <div className="contact__item">
              <h3>Phone</h3>
              <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
            </div>
            <div className="contact__item">
              <h3>Location</h3>
              <p>{profile.location}</p>
            </div>
            <ul className="contact__social">
              <li><ExternalLink href={profile.github}><SiGithub aria-hidden="true" /> GitHub</ExternalLink></li>
              <li><ExternalLink href={profile.linkedin}><FaLinkedinIn aria-hidden="true" /> LinkedIn</ExternalLink></li>
            </ul>
          </div>

          <form className="form" onSubmit={onSubmit} data-reveal="fields">
            <label className="field">
              <input name="name" type="text" autoComplete="name" placeholder=" " required maxLength={80} />
              <span>Your name</span>
              <i aria-hidden="true" />
            </label>
            <label className="field">
              <input name="email" type="email" autoComplete="email" placeholder=" " required maxLength={120} />
              <span>Your email</span>
              <i aria-hidden="true" />
            </label>
            <label className="field">
              <textarea name="message" rows={5} placeholder=" " required maxLength={1500} onChange={(e) => setLength(e.target.value.length)} />
              <span>Message</span>
              <i aria-hidden="true" />
            </label>
            <p className="form__count" aria-hidden="true">{length} / 1500</p>
            <button type="submit" className="button">Open in email app <Arrow /></button>
            <p className="form__hint">This form prepares an email on your device. This website does not store or send it.</p>
          </form>
        </div>
        <p className="contact__status" role="status">{status}</p>
      </div>
    </section>
  );
}

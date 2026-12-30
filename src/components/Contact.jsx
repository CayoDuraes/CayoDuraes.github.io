import { contact, education, profile } from '../content/content.js';
import { ArrowUpRight, Github, Linkedin, Mail, Grad, Globe, Pin } from './icons.jsx';

export default function Contact() {
  return (
    <section id="contato" className="section section--alt">
      <div className="container contact">
        <div className="contact__cta">
          <span className="eyebrow">{contact.eyebrow}</span>
          <h2 className="h2">{contact.title}</h2>
          <p className="muted">{contact.subtitle}</p>
          <a href={`mailto:${profile.email}`} className="btn btn--primary">
            Mandar um e-mail <ArrowUpRight />
          </a>
        </div>

        <div className="contact__edu">
          <span className="stat__icon"><Grad width="22" height="22" /></span>
          {education.items.map((e) => (
            <div key={e.title} className="edu">
              <strong>{e.title}</strong>
              <span className="muted">{e.meta}</span>
            </div>
          ))}
          <p className="edu__lang"><Globe /> {education.languages}</p>
        </div>

        <div className="contact__links">
          <span className="eyebrow">Me encontre</span>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            <a href={`mailto:${profile.email}`} aria-label="E-mail"><Mail /></a>
          </div>
          <a className="contact__line" href={`mailto:${profile.email}`}><Mail /> {profile.email}</a>
          <span className="contact__line"><Pin /> {profile.location} · aberto a remoto</span>
        </div>
      </div>
    </section>
  );
}

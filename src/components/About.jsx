import { about } from '../content/content.js';
import { iconMap, Arrow } from './icons.jsx';

export default function About() {
  return (
    <section id="sobre" className="section section--alt">
      <div className="container about">
        <div className="about__text">
          <span className="pill">Sobre mim</span>
          <h2 className="h2">{about.title}</h2>
          {about.paragraphs.map((p, i) => (
            <p key={i} className="muted">{p}</p>
          ))}
          <a href="#experiencia" className="btn btn--ghost btn--sm">
            Ver minha trajetória <Arrow />
          </a>
        </div>
        <div className="about__stats">
          {about.stats.map((s) => {
            const Icon = iconMap[s.icon];
            return (
              <div key={s.label} className="stat">
                <span className="stat__icon"><Icon /></span>
                <div>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

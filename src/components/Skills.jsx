import { skills } from '../content/content.js';
import { iconMap } from './icons.jsx';

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/';

/** Ícone da tecnologia: logo do Devicon ou, se não houver, um ícone próprio. */
function SkillIcon({ skill }) {
  if (skill.devicon) {
    return (
      <img
        src={`${DEVICON}${skill.devicon}.svg`}
        alt=""
        width="26"
        height="26"
        loading="lazy"
        className={skill.invert ? 'is-invert' : undefined}
      />
    );
  }
  const Icon = iconMap[skill.icon];
  return <Icon />;
}

export default function Skills() {
  return (
    <section id="competencias" className="section">
      <div className="container">
        <div className="section__head">
          <span className="eyebrow">Minhas competências</span>
          <h2 className="h2">Tecnologias que eu domino</h2>
        </div>
        <ul className="skills">
          {skills.map((s) => (
            <li key={s.name} className="skill">
              <span className="skill__icon"><SkillIcon skill={s} /></span>
              <span className="skill__name">{s.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

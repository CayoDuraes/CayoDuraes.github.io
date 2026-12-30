import { hero, profile } from '../content/content.js';
import { Arrow, ArrowUpRight } from './icons.jsx';

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/';

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__text">
          <span className="hero__eyebrow">{hero.eyebrow}</span>
          <h1 className="hero__title">
            {hero.hello} <span className="accent">{profile.firstName}</span>
            <span className="hero__subtitle-line">{hero.title}</span>
          </h1>
          <p className="hero__lead">{hero.subtitle}</p>
          <div className="hero__ctas">
            <a href="#projetos" className="btn btn--primary">
              Ver projetos <Arrow />
            </a>
            <a href="#contato" className="btn btn--ghost">
              Falar comigo <ArrowUpRight />
            </a>
          </div>
          <p className="hero__techlabel">Tecnologias que eu uso</p>
          <ul className="hero__tech">
            {hero.tech.map((t) => (
              <li key={t.name} title={t.name}>
                <img src={`${DEVICON}${t.icon}.svg`} alt={t.name} width="34" height="34" loading="lazy" />
              </li>
            ))}
          </ul>
        </div>

        {/*
          Tudo do lado direito fica dentro de .hero__figure e é posicionado em %,
          então foto, bola, card e seta crescem e encolhem juntos com a tela.
        */}
        <div className="hero__visual">
          <div className="hero__figure">
            <div className="hero__dots" aria-hidden="true" />
            <div className="hero__orb" aria-hidden="true" />
            <img src={hero.photo} alt={hero.photoAlt} />
            {/* Setinha em espiral apontando para a foto. */}
            <svg className="hero__doodle" viewBox="0 0 120 110" fill="none" aria-hidden="true">
              <path
                d="M8 100 C 30 96, 46 78, 40 60 C 34 42, 12 50, 22 66 C 32 82, 62 70, 70 46 C 76 28, 84 18, 104 10"
                stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"
              />
              <path d="M92 6 L 106 9 L 99 22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="codecard" aria-hidden="true">
              <div className="codecard__bar">
                <span>&lt;/&gt; dev.ts</span>
                <i />
              </div>
              <pre>
                <span className="k">const</span> <span className="v">cayo</span> = {'{\n'}
                {hero.code.map(([k, v]) => (
                  <span key={k}>
                    {'  '}
                    <span className="p">{k}</span>: <span className="s">{v}</span>,{'\n'}
                  </span>
                ))}
                {'};'}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

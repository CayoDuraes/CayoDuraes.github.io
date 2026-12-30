import { useEffect, useRef } from 'react';
import { experience } from '../content/content.js';

/** Um emprego: data e local no topo do card, depois cargo e conquistas. */
function Job({ job, index }) {
  return (
    <li className={`job${job.current ? ' job--current' : ''}`} style={{ order: index }}>
      <div className="job__meta">
        <span className="job__period">{job.period}</span>
        <span className="muted">{job.location}</span>
      </div>
      <h3>{job.role} <span className="job__company">· {job.company}</span></h3>
      <ul>
        {job.bullets.map((b, j) => <li key={j}>{b}</li>)}
      </ul>
    </li>
  );
}

/**
 * Linha do tempo em cascata: o emprego atual fica à direita, o seguinte à
 * esquerda (um pouco mais abaixo), e assim por diante, sem buracos.
 * Cada card desliza para dentro quando chega na tela.
 * No celular as duas colunas viram uma só, na ordem original (via `order`).
 */
export default function Experience() {
  const list = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.35 },
    );
    list.current.querySelectorAll('.job').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const right = experience.map((job, i) => ({ job, i })).filter(({ i }) => i % 2 === 0);
  const left = experience.map((job, i) => ({ job, i })).filter(({ i }) => i % 2 === 1);

  return (
    <section id="experiencia" className="section">
      <div className="container">
        <div className="section__head">
          <span className="eyebrow">Experiência</span>
          <h2 className="h2">Minha trajetória</h2>
        </div>
        <div className="timeline" ref={list}>
          <ol className="timeline__col timeline__col--left">
            {left.map(({ job, i }) => <Job key={job.period} job={job} index={i} />)}
          </ol>
          <ol className="timeline__col timeline__col--right">
            {right.map(({ job, i }) => <Job key={job.period} job={job} index={i} />)}
          </ol>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { projects } from '../content/content.js';
import { Arrow, ArrowUpRight, Result } from './icons.jsx';

/** Miniatura do card: imagem de /public/work ou capa gerada (thumb). */
function Media({ project }) {
  if (project.image) return <img src={project.image} alt={project.title} loading="lazy" />;
  return (
    <div className="project__thumb">
      <span>{project.thumb.kicker}</span>
      <strong>{project.thumb.big}</strong>
      <em>{project.thumb.small}</em>
    </div>
  );
}

/** Janela com os detalhes do projeto (abre pelo "Ver projeto"). */
function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="modal" onClick={onClose}>
      <div
        className="modal__box"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal__close" onClick={onClose} aria-label="Fechar">×</button>
        <div className="modal__media"><Media project={project} /></div>
        <div className="modal__body">
          <span className="project__badge">{project.badge}</span>
          <h3>{project.title}</h3>
          <p className="project__tagline">{project.tagline}</p>
          <p className="muted">{project.description}</p>
          <p className="project__result"><Result /> {project.result}</p>
          <ul className="chips chips--sm">
            {project.tech.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}

/**
 * Carrossel no estilo do modelo: 3 cards por vez (1 no celular),
 * rolagem com encaixe e bolinhas de paginação.
 */
export default function Projects() {
  const track = useRef(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [open, setOpen] = useState(null);

  // Calcula quantas "páginas" cabem e qual está visível.
  useEffect(() => {
    const el = track.current;
    const update = () => {
      setPages(Math.max(1, Math.round(el.scrollWidth / el.clientWidth)));
      setPage(Math.round(el.scrollLeft / el.clientWidth));
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const goTo = (i) => track.current.scrollTo({ left: i * track.current.clientWidth, behavior: 'smooth' });

  return (
    <section id="projetos" className="section section--alt">
      <div className="container">
        <div className="section__head">
          <span className="eyebrow">Projetos em destaque</span>
          <h2 className="h2">Alguns dos meus trabalhos</h2>
          <span className="section__rule" aria-hidden="true" />
        </div>

        <div className="carousel">
          <button
            className="carousel__arrow carousel__arrow--prev"
            onClick={() => goTo(Math.max(0, page - 1))}
            disabled={page === 0}
            aria-label="Projetos anteriores"
          >
            <Arrow />
          </button>
        <div className="projects" ref={track}>
          {projects.map((p, i) => (
            <article key={p.title} className="project">
              <div className="project__media">
                <span className="project__n">{String(i + 1).padStart(2, '0')}</span>
                <Media project={p} />
              </div>
              <div className="project__body">
                <h3>{p.title}</h3>
                <p className="muted">{p.tagline}</p>
                <button className="project__link" onClick={() => setOpen(p)}>
                  Ver projeto <ArrowUpRight />
                </button>
              </div>
            </article>
          ))}
        </div>
          <button
            className="carousel__arrow carousel__arrow--next"
            onClick={() => goTo(Math.min(pages - 1, page + 1))}
            disabled={page >= pages - 1}
            aria-label="Próximos projetos"
          >
            <Arrow />
          </button>
        </div>

        {pages > 1 && (
          <div className="dots" role="tablist" aria-label="Páginas de projetos">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === page}
                aria-label={`Página ${i + 1}`}
                className={i === page ? 'is-active' : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        )}
      </div>

      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

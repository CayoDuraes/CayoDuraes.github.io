import { useEffect, useState } from 'react';
import { nav, profile } from '../content/content.js';

export default function Header() {
  const [active, setActive] = useState('#inicio');
  const [open, setOpen] = useState(false);

  // Marca no menu a seção que está na tela.
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    nav.forEach((n) => {
      const el = document.querySelector(n.href);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#inicio" className="brand" aria-label="Início">
          <span>{profile.name}</span>
        </a>
        <nav className={'nav' + (open ? ' nav--open' : '')}>
          {nav.map((n) => (
            <a key={n.href} href={n.href} className={active === n.href ? 'is-active' : ''} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
        <button className="nav-toggle" aria-label="Abrir menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}

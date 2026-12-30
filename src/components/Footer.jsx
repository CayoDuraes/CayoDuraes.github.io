import { profile } from '../content/content.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© {new Date().getFullYear()} {profile.name}. Todos os direitos reservados.</span>
        <span>Feito com React + Vite</span>
      </div>
    </footer>
  );
}

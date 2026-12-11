
import "../../styles/components/footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">

        <a href="/" className="site-footer__brand">
          DJ ENGZE
        </a>

        <nav className="site-footer__legal" aria-label="Informations légales">
          <a href="/mentions-legales">Mentions légales</a>
          <a href="/politique-confidentialite">
            Politique de confidentialité
          </a>
        </nav>

        <p className="site-footer__copyright">
          © {new Date().getFullYear()} DJ ENGZE
        </p>

        <p className="site-footer__credit">
           Concept, design & development by <span>Noodle Tech</span>
        </p>

      </div>
    </footer>
  );
}

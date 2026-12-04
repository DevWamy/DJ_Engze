import { useState } from "react";
import "../../styles/components/header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a
        className="site-logo"
        href="/"
        aria-label="DJ ENGZE - Accueil"
        onClick={closeMenu}
      >
        <img src="/images/LOGO_ENGZE.png" alt="DJ ENGZE" />
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav
        id="main-navigation"
        className={`main-navigation ${menuOpen ? "is-open" : ""}`}
        aria-label="Navigation principale"
      >
        <a href="/" onClick={closeMenu}>Accueil</a>
        <a href="/mariages" onClick={closeMenu}>Mariages</a>
        <a href="/evenements" onClick={closeMenu}>Événements</a>
        <a href="/son-lumiere" onClick={closeMenu}>Son & Lumière</a>
        <a href="/location" onClick={closeMenu}>Location</a>
        <a href="/contact" onClick={closeMenu}>Contact</a>
      </nav>
    </header>
  );
}

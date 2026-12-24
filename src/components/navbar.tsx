import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { FaBars, FaTimes } from "react-icons/fa";
import navLogo from "../assets/logos/webdesignlogo2-removebg-preview.png";
import { BRAND_SLOGAN } from "../data/locomotiveCatalog";

export default function Navbar() {
  const navRef = useRef<HTMLElement | null>(null);
  const [navIsOpen, setNavIsOpen] = useState(false);

  const toggleNavbar = () => setNavIsOpen((prev) => !prev);
  const closeNavbar = () => setNavIsOpen(false);

  return (
    <header className="head">
      <nav ref={navRef} className={`navbar ${navIsOpen ? "open" : ""}`} aria-label="Primary">
        <Link to="/" onClick={closeNavbar} className="head__logo-box">
          <img src={navLogo} alt="Heavy Locomotive" className="head__logo" />
          <span className="head__brand-meta">
            <span className="head__brand-name">Heavy Locomotive</span>
            <span className="head__slogan">{BRAND_SLOGAN}</span>
          </span>
        </Link>

        <ul className="navbar__list">
          <li>
            <HashLink smooth to="/#about-section" className="navbar__link" onClick={closeNavbar}>
              About
            </HashLink>
          </li>
          <li>
            <Link to="/services" className="navbar__link" onClick={closeNavbar}>
              Services
            </Link>
          </li>
          <li>
            <HashLink smooth to="/#fleet-section" className="navbar__link" onClick={closeNavbar}>
              Fleet
            </HashLink>
          </li>
          <li>
            <Link to="/careers" className="navbar__link" onClick={closeNavbar}>
              Careers
            </Link>
          </li>
          <li>
            <HashLink smooth to="/#footer-section" className="navbar__link" onClick={closeNavbar}>
              Contact
            </HashLink>
          </li>
        </ul>
      </nav>

      <button
        type="button"
        className="nav-btn"
        onClick={toggleNavbar}
        aria-expanded={navIsOpen}
        aria-label={navIsOpen ? "Close navigation menu" : "Open navigation menu"}
      >
        {navIsOpen ? <FaTimes /> : <FaBars />}
      </button>
    </header>
  );
}
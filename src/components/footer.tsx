import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa6";
import footerLogo from "../assets/logos/webdesignprojectlogo-removebg-preview.png";
import { BRAND_SLOGAN } from "../data/locomotiveCatalog";

const SOCIAL_CHANNELS = [
  { label: "Facebook", icon: FaFacebookF, note: "Dispatch updates" },
  { label: "Instagram", icon: FaInstagram, note: "Fleet gallery" },
  { label: "YouTube", icon: FaYoutube, note: "Walkarounds" },
  { label: "TikTok", icon: FaTiktok, note: "Yard shorts" },
] as const;

export default function Footer() {
  const [query, setQuery] = useState("");
  const [socialNotice, setSocialNotice] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim().toLowerCase();
    if (trimmed.includes("career") || trimmed.includes("job") || trimmed.includes("driver")) {
      navigate("/careers");
    } else if (trimmed.includes("service") || trimmed.includes("repair")) {
      navigate("/services");
    } else {
      navigate("/fleet/cement-mixers/order");
    }
  };

  return (
    <footer id="footer-section" className="footer-section">
      <div className="container">
        <div className="footer-section__grid">
          <div className="footer-section__brand">
            <img
              src={footerLogo}
              alt="Heavy Locomotive emblem"
              className="footer-section__logo"
            />
            <p className="footer-section__slogan">{BRAND_SLOGAN}</p>
            <p>
              Commercial acquisitions, heavy-bay diagnostics, and terminal-to-terminal
              haulage built for continuous uptime.
            </p>
          </div>

          <div>
            <h3 className="footer-section__heading">Search Fleet &amp; Services</h3>
            <form className="footer-section__form" onSubmit={handleSearch}>
              <label htmlFor="footer-search" className="sr-only">
                Search fleet, services, or careers
              </label>
              <input
                id="footer-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search mixers, repairs, careers..."
              />
              <button type="submit" className="btn btn--success">
                Search
              </button>
            </form>
          </div>

          <div>
            <h3 className="footer-section__heading">Contact Information</h3>
            <ul className="footer-section__contacts">
              <li>
                Mobile: <a href="tel:09168728729">09168728729</a>
              </li>
              <li>
                WhatsApp:{" "}
                <a href="https://wa.me/2348185817626" target="_blank" rel="noreferrer">
                  +2348185817626
                </a>
              </li>
              <li>Dispatch Desk: Mon–Sat, 06:00–22:00</li>
            </ul>

            <div className="footer-section__socials" aria-label="Social media channels">
              {SOCIAL_CHANNELS.map(({ label, icon: Icon, note }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  title={`${label} — ${note}`}
                  onClick={() => setSocialNotice(`${label}: ${note} (official handle pending)`)}
                >
                  <Icon />
                </button>
              ))}
            </div>
            {socialNotice && (
              <p className="footer-section__notice" role="status">
                {socialNotice}
              </p>
            )}
          </div>
        </div>

        <div className="footer-section__bottom">
          <p>&copy; {new Date().getFullYear()} Heavy Locomotive. All rights reserved.</p>
          <p>Fleet Operations &amp; Equipment Division</p>
        </div>
      </div>
    </footer>
  );
}
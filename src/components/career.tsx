import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import careerBg from "../assets/img/mikolaj-felinski-r1poXNhANx4-unsplash.webp";
import { CAREER_ITEMS } from "../data/locomotiveCatalog";
import { useReveal } from "../hooks/useReveal";

export default function Career() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const bgStyle = { "--career-img": `url("${careerBg}")` } as CSSProperties;

  return (
    <section id="career-section" className="career-section" style={bgStyle}>
      <div className="container">
        <div className="career-section__header">
          <h2 className="heading-section">Career Opportunities</h2>
          <Link to="/careers" className="btn">
            All Roles
          </Link>
        </div>

        <div
          ref={ref}
          className="dossier-grid"
          data-reveal={visible ? "visible" : "hidden"}
        >
          {CAREER_ITEMS.map((item) => (
            <article className="dossier-card" key={item.slug}>
              <div className="dossier-card__media">
                <img src={item.photo} alt={item.alt} loading="lazy" />
              </div>
              <div className="dossier-card__body">
                <span className="dossier-card__tag">{item.department}</span>
                <h3>{item.role}</h3>
                <p className="dossier-card__meta">
                  {item.location} · {item.shift}
                </p>
                <p>{item.summary}</p>
                <Link to={`/careers/${item.slug}`} className="btn btn--yellow">
                  View Role
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
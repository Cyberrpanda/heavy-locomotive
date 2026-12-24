import { useState, type CSSProperties, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import careerBannerImg from "../assets/img/mikolaj-felinski-r1poXNhANx4-unsplash.webp";
import { CAREER_ITEMS } from "../data/locomotiveCatalog";

export default function CareerDetailPage() {
  const { slug } = useParams();
  const [applied, setApplied] = useState(false);
  const role = CAREER_ITEMS.find((c) => c.slug === slug);
  const bannerStyle = {
    "--page-hero-img": `url("${careerBannerImg}")`,
  } as CSSProperties;

  const handleApply = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setApplied(true);
  };

  return (
    <section className="detail-page">
      <div className="page-hero page-hero--career" style={bannerStyle}>
        <div className="container page-hero__inner">
          <Link to={role ? "/careers" : "/"} className="btn">
            {role ? "← All Career Roles" : "← Back Home"}
          </Link>
          <span className="page-hero__eyebrow">
            {role ? role.department : "Crew & Terminal Openings"}
          </span>
          <h1 className="heading-section">
            {role ? role.role : "Careers at Heavy Locomotive"}
          </h1>
          <p className="lead-copy">
            {role
              ? `${role.location} · ${role.shift}`
              : "Linehaul operators, diesel technicians, dispatch analysts, and yard mentors."}
          </p>
        </div>
      </div>

      <div className="container detail-page__body">
        {role ? (
          <div className="signup-section__content">
            <div className="career-brief">
              <div className="career-brief__media">
                <img src={role.photo} alt={role.alt} />
              </div>
              <span className="dossier-card__tag">{role.department}</span>
              <h2>Role Overview</h2>
              <p className="lead-copy">{role.summary}</p>
              <ul className="detail-page__list">
                {role.requirements.map((req) => (
                  <li key={req}>{req}</li>
                ))}
              </ul>
            </div>

            <form className="form" onSubmit={handleApply}>
              <h3>Apply for {role.role}</h3>
              <div className="form__group">
                <label htmlFor="applicant-name" className="form__label">
                  Full Name
                </label>
                <input id="applicant-name" type="text" className="form__control" required />
              </div>
              <div className="form__group">
                <label htmlFor="applicant-email" className="form__label">
                  Email
                </label>
                <input id="applicant-email" type="email" className="form__control" required />
              </div>
              <div className="form__group">
                <label htmlFor="applicant-notes" className="form__label">
                  Experience Summary
                </label>
                <input id="applicant-notes" type="text" className="form__control" required />
              </div>
              <button type="submit" className="btn btn--success">
                {applied ? "Application Submitted" : "Submit Application"}
              </button>
            </form>
          </div>
        ) : (
          <div className="dossier-grid">
            {CAREER_ITEMS.map((item) => (
              <article className="dossier-card" key={item.slug}>
                <div className="dossier-card__media">
                  <img src={item.photo} alt={item.alt} loading="lazy" />
                </div>
                <div className="dossier-card__body">
                  <span className="dossier-card__tag">{item.department}</span>
                  <h2>{item.role}</h2>
                  <p className="dossier-card__meta">
                    {item.location} · {item.shift}
                  </p>
                  <p>{item.summary}</p>
                  <Link to={`/careers/${item.slug}`} className="btn btn--yellow">
                    Apply Now
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
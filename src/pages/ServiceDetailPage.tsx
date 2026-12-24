import type { CSSProperties } from "react";
import { Link, useParams } from "react-router-dom";
import serviceBannerImg from "../assets/img/transport-logistics-concept.jpg";
import serviceSideImg from "../assets/img/blank-cargo-truck-road.jpg";
import { SERVICE_ITEMS } from "../data/locomotiveCatalog";

const SERVICE_MEDIA_BY_SLUG: Record<string, { src: string; alt: string }> = {
  purchase: {
    src: serviceSideImg,
    alt: "Commercial cargo truck on highway prepared for acquisition handoff",
  },
  repair: {
    src: serviceBannerImg,
    alt: "Logistics fleet operations and heavy maintenance coordination",
  },
  delivery: {
    src: serviceSideImg,
    alt: "Linehaul unit staged for scheduled corridor freight delivery",
  },
};

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const active = SERVICE_ITEMS.find((s) => s.slug === slug);
  const bannerStyle = {
    "--page-hero-img": `url("${serviceBannerImg}")`,
  } as CSSProperties;

  return (
    <section className="detail-page">
      <div className="page-hero" style={bannerStyle}>
        <div className="container page-hero__inner">
          <Link to={active ? "/services" : "/"} className="btn">
            {active ? "← All Services" : "← Back Home"}
          </Link>
          <span className="page-hero__eyebrow">
            {active ? active.code : "Operations Capabilities"}
          </span>
          <h1 className="heading-section">
            {active ? active.title : "Commercial Fleet Services"}
          </h1>
          <p className="lead-copy">
            {active
              ? active.summary
              : "Acquisition audits, 24/7 bay & roadside diagnostics, and corridor freight execution."}
          </p>
        </div>
      </div>

      <div className="container detail-page__body">
        {active ? (
          <div className="detail-split">
            <div className="detail-split__media">
              <img
                src={(SERVICE_MEDIA_BY_SLUG[active.slug] ?? {
                  src: serviceSideImg,
                  alt: active.title,
                }).src}
                alt={(SERVICE_MEDIA_BY_SLUG[active.slug] ?? {
                  src: serviceSideImg,
                  alt: active.title,
                }).alt}
              />
            </div>

            <div className="detail-split__panel">
              <div className="service-card__top">
                <span className="service-card__code">{active.code}</span>
                <div className="service-card__icon-wrap">
                  <img src={active.icon} alt="" aria-hidden="true" />
                </div>
              </div>
              <h2>Deliverables &amp; SLA</h2>
              <ul className="detail-page__list">
                {active.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p className="detail-page__sla">Target SLA: {active.sla}</p>
              <div className="detail-page__actions">
                <Link to="/signup" className="btn btn--yellow">
                  Request Service Account
                </Link>
                <Link to="/fleet/cement-mixers/order" className="btn">
                  Configure Fleet Order
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="service-grid">
            {SERVICE_ITEMS.map((item) => {
              const media = SERVICE_MEDIA_BY_SLUG[item.slug] ?? {
                src: serviceSideImg,
                alt: item.title,
              };
              return (
                <article className="service-card service-card--rich" key={item.slug}>
                  <div className="service-card__cover">
                    <img src={media.src} alt={media.alt} loading="lazy" />
                  </div>
                  <div className="service-card__top">
                    <span className="service-card__code">{item.code}</span>
                    <div className="service-card__icon-wrap">
                      <img src={item.icon} alt="" aria-hidden="true" />
                    </div>
                  </div>
                  <h2 className="service-card__title">{item.title}</h2>
                  <p>{item.summary}</p>
                  <div className="service-card__footer">
                    <span>{item.sla}</span>
                    <Link to={`/services/${item.slug}`} className="btn btn--yellow">
                      Open Spec
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
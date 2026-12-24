import { Link } from "react-router-dom";
import { SERVICE_ITEMS } from "../data/locomotiveCatalog";
import { useReveal } from "../hooks/useReveal";

export default function Card() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className="service-grid"
      data-reveal={visible ? "visible" : "hidden"}
    >
      {SERVICE_ITEMS.map((item) => (
        <article className="service-card" key={item.slug}>
          <div>
            <div className="service-card__top">
              <span className="service-card__code">{item.code}</span>
              <div className="service-card__icon-wrap">
                <img src={item.icon} alt="" aria-hidden="true" />
              </div>
            </div>
            <h3 className="service-card__title">{item.title}</h3>
            <p className="service-card__copy">{item.summary}</p>
            <ul className="service-card__list">
              {item.deliverables.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="service-card__footer">
            <span>{item.sla}</span>
            <Link to={`/services/${item.slug}`} className="btn btn--yellow">
              Explore
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
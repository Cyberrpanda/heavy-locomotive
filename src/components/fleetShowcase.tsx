import { Link } from "react-router-dom";
import { FLEET_UNITS } from "../data/locomotiveCatalog";
import { useReveal } from "../hooks/useReveal";

export default function FleetShowcase() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="fleet-section" className="fleet-section">
      <div className="container">
        <h2 className="heading-section text-center">Fleet &amp; Equipment Ordering</h2>
        <p className="text-center">
          Select any unit below to configure lease or purchase terms and reserve dispatch.
        </p>

        <div
          ref={ref}
          className="fleet-grid"
          data-reveal={visible ? "visible" : "hidden"}
        >
          {FLEET_UNITS.map((unit) => (
            <article className="fleet-card" key={unit.slug}>
              <div className="fleet-card__media">
                <img src={unit.photo} alt={unit.name} loading="lazy" />
              </div>
              <div className="fleet-card__body">
                <div className="fleet-card__meta">
                  <span>{unit.category}</span>
                  <span>{unit.rateLabel}</span>
                </div>
                <div className="fleet-card__title-row">
                  <img src={unit.icon} alt="" aria-hidden="true" className="fleet-card__badge" />
                  <h3>{unit.name}</h3>
                </div>
                <p>{unit.spec}</p>
                <p className="fleet-card__payload">Capacity: {unit.payload}</p>
                <Link to={`/fleet/${unit.slug}/order`} className="btn btn--yellow">
                  Order Unit
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
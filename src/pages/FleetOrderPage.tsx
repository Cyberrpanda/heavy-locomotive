import { useEffect, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { FLEET_UNITS } from "../data/locomotiveCatalog.ts";
import { useLocation } from "react-router-dom";

export default function FleetOrderPage() {
  const { slug } = useParams();
  const initialUnit = FLEET_UNITS.find((u) => u.slug === slug) ?? FLEET_UNITS[0];

  const [selectedSlug, setSelectedSlug] = useState(initialUnit.slug);
  const [termType, setTermType] = useState<"lease" | "purchase">("lease");
  const [quantity, setQuantity] = useState(1);
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (slug && FLEET_UNITS.some((u) => u.slug === slug)) {
      setSelectedSlug(slug);
      setSubmitted(false);
    }
  }, [slug]);

  const unit = FLEET_UNITS.find((u) => u.slug === selectedSlug) ?? FLEET_UNITS[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="detail-page">
      <div className="container">
        <Link to="/#fleet-section" className="btn">
          ← Back to Fleet
        </Link>

        <div className="signup-section__content">
          <div>
            <img src={unit.photo} alt={unit.name} className="regdis" />
            <h1 className="heading-section">{unit.name}</h1>
            <p className="lead-copy">{unit.spec}</p>
            <p>
              <strong>{unit.rateLabel}</strong> · Capacity: {unit.payload}
            </p>
          </div>

          <form className="form" onSubmit={handleSubmit}>
            <h2>Configure Fleet Order</h2>

            <div className="form__group">
              <label htmlFor="unit-select" className="form__label">Equipment Unit</label>
              <select
                id="unit-select"
                className="form__control"
                value={selectedSlug}
                onChange={(e) => setSelectedSlug(e.target.value)}
              >
                {FLEET_UNITS.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name} ({item.rateLabel})
                  </option>
                ))}
              </select>
            </div>

            <div className="form__group">
              <label htmlFor="term-type" className="form__label">Acquisition Mode</label>
              <select
                id="term-type"
                className="form__control"
                value={termType}
                onChange={(e) => setTermType(e.target.value as "lease" | "purchase")}
              >
                <option value="lease">Contract Lease</option>
                <option value="purchase">Direct Purchase</option>
              </select>
            </div>

            <div className="form__group">
              <label htmlFor="unit-qty" className="form__label">Quantity</label>
              <input
                id="unit-qty"
                type="number"
                min={1}
                max={50}
                className="form__control"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              />
            </div>

            <div className="form__group">
              <label htmlFor="company-name" className="form__label">Company / Fleet Name</label>
              <input
                id="company-name"
                type="text"
                className="form__control"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
              />
            </div>

            <div className="form__group">
              <label htmlFor="order-email" className="form__label">Dispatch Email</label>
              <input
                id="order-email"
                type="email"
                className="form__control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn--success">
              {submitted
                ? `Reserved ${quantity} × ${unit.name} (${termType})`
                : `Submit ${termType === "lease" ? "Lease" : "Purchase"} Order`}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
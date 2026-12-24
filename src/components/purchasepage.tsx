import purchasepic from "../assets/img/purchasepage.jpg";

export default function PurchaseP() {
  return (
    <section className="purchasep">
      <div className="container purchase-field">
        <figure className="purchase-field__bio">
          <img
            src={purchasepic}
            alt="Commercial fleet buyer inspecting heavy tractor hitch hardware"
            loading="lazy"
          />
        </figure>
        <div className="purchase-field__text">
          <h2 className="heading-section">Fleet Acquisition &amp; Financing</h2>
          <p className="lead-copy">
            Source inspected tractors, chassis units, and trailers with
            documented service histories and flexible terminal handoff options.
          </p>
        </div>
      </div>
    </section>
  );
}
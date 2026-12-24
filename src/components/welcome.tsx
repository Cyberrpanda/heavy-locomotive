import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import heroDesktop from "../assets/img/diane-picchiottino-s6D7dw6w5h8-unsplash.webp";
import heroTablet from "../assets/img/768(2).webp";
import heroMobile from "../assets/img/480(2).webp";

export default function Welcome() {
  const heroStyle = {
    "--hero-img": `url("${heroDesktop}")`,
    "--hero-img-md": `url("${heroTablet}")`,
    "--hero-img-sm": `url("${heroMobile}")`,
  } as CSSProperties;

  return (
    <section className="welcome" style={heroStyle}>
      <div className="welcome__inner">
        <h1 className="welcome__text">Welcome to Heavy Locomotive</h1>
        <p className="welcome__sub">
          Your direct access to commercial trucking, maintenance, and freight facilities.
        </p>
        <Link to="/signup" className="btn btn--yellow btn--animated">
          Truck with Us
        </Link>
      </div>
    </section>
  );
}
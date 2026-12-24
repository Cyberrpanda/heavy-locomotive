import type { CSSProperties } from "react";
import aboutBg from "../assets/img/group-trucks-parked-row.webp";

export default function About() {
  const sectionStyle = {
    "--about-img": `url("${aboutBg}")`,
  } as CSSProperties;

  return (
    <section id="about-section" className="about-section" style={sectionStyle}>
      <div className="container about-section__content">
        <h2 className="heading-section">About Heavy Locomotive</h2>
        <p className="lead-copy">
          Heavy Locomotive supports commercial haulers, contractors, and regional
          distributors with dependable tractor acquisitions, bay and roadside
          maintenance, and scheduled corridor freight execution.
        </p>
        <p className="lead-copy">
          Built around practical uptime rather than guesswork, our terminals pair
          experienced mechanics and dispatchers with transparent fleet readiness
          across every lane.
        </p>
      </div>
    </section>
  );
}
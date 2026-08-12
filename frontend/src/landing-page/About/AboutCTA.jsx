import React from "react";
import { Link } from "react-router-dom";

const AboutCTA = () => {
  return (
    <section className="about-cta">

      <div className="cta-glow"></div>

      <div className="about-container">

        <div className="about-cta-content">

          <div className="section-label">
            EXPLORE VERODHA
          </div>

          <h2>
            Experience the
            <span> project.</span>
          </h2>

          <p>
            Explore the interface and see what I've been building.
          </p>

          <Link
            to="/"
            className="about-primary-btn"
          >
            Explore Verodha →
          </Link>

        </div>

      </div>

    </section>
  );
};

export default AboutCTA;
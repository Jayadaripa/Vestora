import React from "react";
import { Link } from "react-router-dom";

const AboutHero = () => {
  return (
    <section className="about-hero">

      <div className="about-grid"></div>

      <div className="about-glow"></div>

      <div className="about-hero-content">

        <div className="about-badge">
          <span></span>
          ABOUT VERODHA
        </div>

        <h1>
          Building a better way to
          <span> invest.</span>
        </h1>

        <p className="about-hero-description">
          Verodha is a modern trading platform concept designed to make
          investing simpler, smarter and more accessible.
        </p>

        <p className="about-hero-small">
          Built as a frontend project with a focus on clean design,
          intuitive interactions and a realistic financial product experience.
        </p>

        <div className="about-hero-buttons">

          <Link
            to="/"
            className="about-primary-btn"
          >
            Explore Verodha
          </Link>

          <a
            href="#story"
            className="about-secondary-btn"
          >
            Our Story ↓
          </a>

        </div>

      </div>

    </section>
  );
};

export default AboutHero;
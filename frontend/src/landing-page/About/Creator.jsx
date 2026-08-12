import React from "react";
import profile from "../../assets/profile.jpg";

const Creator = () => {
  return (
    <section className="creator-section">

      <div className="about-container">

        <div className="creator-grid">

          {/* ================= IMAGE ================= */}

          <div className="creator-image-wrapper">

            <div className="creator-glow"></div>

            <div className="creator-image-card">

              <img
                src={profile}
                alt="Jaya Daripa"
              />

              <div className="creator-image-overlay"></div>

              <div className="creator-name">

                <span>
                  BUILT BY
                </span>

                <h3>
                  Jaya Daripa
                </h3>

              </div>

            </div>

          </div>


          {/* ================= CONTENT ================= */}

          <div className="creator-content">

            <div className="section-label">
              MEET THE CREATOR
            </div>

            <h2>
              Jaya
              <span> Daripa.</span>
            </h2>

            <p className="creator-intro">
              I'm a Computer Science student and aspiring software
              engineer interested in building modern, practical and
              user-focused digital products.
            </p>

            <p>
              I built Verodha as a way to go beyond small frontend
              exercises and challenge myself to create something
              that feels like a complete product.
            </p>

            <p>
              While working on Verodha, I wanted to understand how
              different parts of a frontend application come together —
              from responsive interfaces and reusable React components
              to routing, interactions and overall product design.
            </p>

            <p>
              The project also gave me an opportunity to explore
              financial technology and understand how a trading
              platform can present complex information in a simple
              and approachable way.
            </p>


            {/* Social links */}

            <div className="creator-links">

              <a
                href="YOUR_LINKEDIN_URL"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>

              <a
                href="YOUR_GITHUB_URL"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

            </div>


            {/* Technologies

            <div className="tech-list">

              <span>React</span>
              <span>JavaScript</span>
              <span>Tailwind CSS</span>
              <span>React Router</span>
              <span>Git & GitHub</span>

            </div> */}

          </div>

        </div>

      </div>

    </section>
  );
};

export default Creator;
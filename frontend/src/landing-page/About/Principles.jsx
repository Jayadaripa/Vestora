import React from "react";

const Principles = () => {
  return (
    <section className="principles-section">

      <div className="about-container">

        <div className="section-heading centered">

          <div className="section-label">
            WHAT WE BELIEVE
          </div>

          <h2>
            Simple ideas.
            <span> Better experiences.</span>
          </h2>

          <p>
            The design and development of Verodha revolve around
            a few simple principles.
          </p>

        </div>


        <div className="principles-grid">

          {/* Card 1 */}

          <div className="principle-card">

            <div className="principle-number">
              01
            </div>

            <div className="principle-icon">
              ◇
            </div>

            <h3>
              Simplicity
            </h3>

            <p>
              Make complex information easier to understand
              through thoughtful design and clear interfaces.
            </p>

          </div>


          {/* Card 2 */}

          <div className="principle-card">

            <div className="principle-number">
              02
            </div>

            <div className="principle-icon">
              ↗
            </div>

            <h3>
              Innovation
            </h3>

            <p>
              Use modern technologies to create experiences
              that feel fast, useful and engaging.
            </p>

          </div>


          {/* Card 3 */}

          <div className="principle-card">

            <div className="principle-number">
              03
            </div>

            <div className="principle-icon">
              ◉
            </div>

            <h3>
              User First
            </h3>

            <p>
              Every interaction should have a purpose and make
              the overall experience easier for the user.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Principles;
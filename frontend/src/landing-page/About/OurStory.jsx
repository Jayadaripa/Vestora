import React from "react";

const OurStory = () => {
  return (
    <section
      id="story"
      className="about-story"
    >

      <div className="about-container">

        <div className="section-label">
          OUR STORY
        </div>

        <div className="story-grid">

          <div>

            <h2>
              Designed around the
              <span> investor.</span>
            </h2>

          </div>

          <div>

            <p>
              Verodha started with a simple idea:
              <strong>
                {" "}trading platforms should feel powerful
                without feeling complicated.
              </strong>
            </p>

            <p>
              The project focuses on bringing market information,
              trading tools and a clean user interface together
              into one cohesive experience.
            </p>

            <p>
              From the landing page to the trading experience,
              every section was designed to feel like part of a
              real-world financial product.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
};

export default OurStory;
import React from "react";

const reasons = [
  {
    number: "01",
    title: "Transparent by design",
    text:
      "We keep pricing easy to understand so you know what you're paying for.",
  },

  {
    number: "02",
    title: "Built around investors",
    text:
      "Whether you're investing for years or actively trading, Verodha gives you the tools you need.",
  },

  {
    number: "03",
    title: "Power without complexity",
    text:
      "Advanced tools should help you make decisions, not make the platform harder to use.",
  },

  {
    number: "04",
    title: "Everything in one place",
    text:
      "Stocks, mutual funds, IPOs and trading tools come together in one platform.",
  },
];

const WhyVerodha = () => {
  return (
    <section className="why-verodha-section">

      <div className="pricing-section-heading center">

        <span>WHY VERODHA?</span>

        <h2>
          Pricing that puts
          <br />
          <strong>you first.</strong>
        </h2>

      </div>

      <div className="why-verodha-grid">

        {reasons.map((reason) => (
          <div
            className="why-verodha-card"
            key={reason.number}
          >

            <span className="reason-number">
              {reason.number}
            </span>

            <h3>{reason.title}</h3>

            <p>{reason.text}</p>

          </div>
        ))}

      </div>

      <div className="pricing-final-message">

        <span>THE VERODHA APPROACH</span>

        <h3>
          Simple pricing.
          <br />
          Powerful investing.
        </h3>

        <p>
          No unnecessary complexity. Just the tools,
          products and information you need to take
          control of your investments.
        </p>

      </div>

    </section>
  );
};

export default WhyVerodha;
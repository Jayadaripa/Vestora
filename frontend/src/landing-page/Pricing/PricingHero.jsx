import React from "react";

const PricingHero = () => {
  const scrollToPlans = () => {
    document
      .getElementById("pricing-plans")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToCalculator = () => {
    document
      .getElementById("brokerage-calculator")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="pricing-hero">

      <div className="pricing-hero-badge">
        <span className="live-dot"></span>
        SIMPLE & TRANSPARENT PRICING
      </div>

      <h1>
        Trade more.
        <br />
        <span>Pay less.</span>
      </h1>

      <p>
        Simple pricing for stocks, mutual funds, IPOs and
        trading — without confusing plans or hidden charges.
      </p>

      <div className="pricing-hero-actions">

        <button
          className="pricing-primary-btn"
          onClick={scrollToPlans}
        >
          View Pricing
        </button>

        <button
          className="pricing-secondary-btn"
          onClick={scrollToCalculator}
        >
          Calculate Charges
        </button>

      </div>

      <div className="pricing-quick-stats">

        <div className="quick-stat">
          <strong>₹0</strong>
          <span>Account Opening</span>
        </div>

        <div className="quick-stat">
          <strong>₹0</strong>
          <span>Equity Delivery</span>
        </div>

        <div className="quick-stat">
          <strong>₹20</strong>
          <span>Intraday / F&O</span>
        </div>

      </div>

    </section>
  );
};

export default PricingHero;
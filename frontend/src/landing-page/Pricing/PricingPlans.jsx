import React from "react";

const plans = [
  {
    name: "Investor",
    description:
      "For people building their portfolio for the long term.",
    price: "₹0",
    priceText: "platform fee",
    popular: false,

    features: [
      "₹0 equity delivery brokerage",
      "Mutual funds",
      "IPO applications",
      "Portfolio tracking",
      "Watchlists",
    ],
  },

  {
    name: "Active",
    description:
      "For investors who want deeper market insights.",
    price: "₹0",
    priceText: "platform fee",
    popular: true,

    features: [
      "Everything in Investor",
      "Advanced charts",
      "Market insights",
      "Price alerts",
      "Portfolio analytics",
      "Trading tools",
    ],
  },

  {
    name: "Trader",
    description:
      "For active traders who need powerful tools.",
    price: "₹20",
    priceText: "max per executed order",
    popular: false,

    features: [
      "Everything in Active",
      "Intraday trading",
      "Futures & options",
      "Advanced indicators",
      "Risk management",
      "Trading analytics",
    ],
  },
];

const PricingPlans = () => {
  return (
    <section
      className="pricing-plans-section"
      id="pricing-plans"
    >

      <div className="pricing-section-heading center">

        <span>PRICING PLANS</span>

        <h2>
          Choose your
          <br />
          <strong>way to invest.</strong>
        </h2>

        <p>
          Start simple and use more advanced tools as
          your investing needs grow.
        </p>

      </div>

      <div className="pricing-plans-grid">

        {plans.map((plan) => (
          <div
            className={`pricing-plan-card ${
              plan.popular ? "featured" : ""
            }`}
            key={plan.name}
          >

            {plan.popular && (
              <div className="popular-label">
                MOST POPULAR
              </div>
            )}

            <h3>{plan.name}</h3>

            <p className="plan-description">
              {plan.description}
            </p>

            <div className="plan-price">
              {plan.price}
            </div>

            <span className="plan-price-text">
              {plan.priceText}
            </span>

            <button
              className={
                plan.popular
                  ? "pricing-primary-btn full"
                  : "pricing-secondary-btn full"
              }
            >
              Get Started
            </button>

            <div className="plan-line"></div>

            <h4>What's included</h4>

            <ul>
              {plan.features.map((feature, index) => (
                <li key={index}>
                  <span>✓</span>
                  {feature}
                </li>
              ))}
            </ul>

          </div>
        ))}

      </div>

    </section>
  );
};

export default PricingPlans;
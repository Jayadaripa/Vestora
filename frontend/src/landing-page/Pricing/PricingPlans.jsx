import React from "react";
import { useNavigate } from "react-router-dom";

const plans = [
  {
    name: "Investor",
    description: "For long-term investors building their portfolio.",
    price: "₹0",
    priceText: "plan fee",
    badge: null,

    features: [
      "₹0 equity delivery brokerage*",
      "Mutual funds",
      "IPO applications",
      "Portfolio tracking",
      "Watchlists",
    ],
  },

  {
    name: "Active",
    description: "For investors who want deeper market insights.",
    price: "₹0",
    priceText: "plan fee",
    badge: "FEATURED PLAN",

    features: [
      "Everything in Investor",
      "Advanced charts",
      "Market insights",
      "Price alerts",
      "Portfolio analytics",
      "Advanced trading tools",
    ],
  },

  {
    name: "Trader",
    description: "For active traders who need advanced tools.",
    price: "₹20",
    priceText: "max per executed order*",
    badge: null,

    features: [
      "Everything in Active",
      "Intraday trading",
      "Futures & options trading",
      "Advanced indicators",
      "Risk management tools",
      "Trading analytics",
    ],
  },
];

const PricingPlans = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/signup");
  };

  return (
    <section
      className="pricing-plans-section"
      id="pricing-plans"
    >
      {/* Section Heading */}
      <div className="pricing-section-heading center">
        <span>PRICING PLANS</span>

        <h2>
          Choose your
          <br />
          <strong>way to invest.</strong>
        </h2>

        <p>
          Start simple and access more powerful tools as
          your investing needs grow.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="pricing-plans-grid">
        {plans.map((plan) => (
          <div
            className={`pricing-plan-card ${
              plan.badge ? "featured" : ""
            }`}
            key={plan.name}
          >
            {/* Featured Badge */}
            {plan.badge && (
              <div className="popular-label">
                {plan.badge}
              </div>
            )}

            {/* Plan Name */}
            <h3>{plan.name}</h3>

            {/* Description */}
            <p className="plan-description">
              {plan.description}
            </p>

            {/* Price */}
            <div className="plan-price">
              {plan.price}
            </div>

            <span className="plan-price-text">
              {plan.priceText}
            </span>

            {/* CTA */}
            <button
              className={
                plan.badge
                  ? "pricing-primary-btn full"
                  : "pricing-secondary-btn full"
              }
              onClick={handleGetStarted}
            >
              Get Started
            </button>

            {/* Divider */}
            <div className="plan-line"></div>

            {/* Features Heading */}
            <h4>What's included</h4>

            {/* Features */}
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

      {/* Pricing Disclaimer */}
      <div className="pricing-disclaimer">
        *Demo pricing for the Verodha project. Statutory,
        exchange and other applicable charges may apply.
      </div>
    </section>
  );
};

export default PricingPlans;
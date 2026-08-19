import React, { useState } from "react";

const products = {
  stocks: {
    title: "Stocks",
    icon: "↗",
    subtitle: "Invest in companies you believe in.",
    description:
      "Buy and sell stocks across major Indian exchanges with a simple pricing structure.",
    charge: "₹0",
    chargeLabel: "Equity delivery brokerage",
    features: [
      "₹0 brokerage on delivery trades",
      "NSE & BSE stocks",
      "Real-time market tracking",
      "Advanced charts",
      "Portfolio tracking",
    ],
  },

  mutualFunds: {
    title: "Mutual Funds",
    icon: "◉",
    subtitle: "Build long-term wealth.",
    description:
      "Discover mutual funds and track your investments from one simple dashboard.",
    charge: "₹0",
    chargeLabel: "Platform brokerage",
    features: [
      "No brokerage",
      "Explore mutual funds",
      "Portfolio tracking",
      "Investment insights",
      "Long-term investment tools",
    ],
  },

  ipo: {
    title: "IPOs",
    icon: "▣",
    subtitle: "Discover new opportunities.",
    description:
      "Explore upcoming IPOs and manage your applications directly through Verodha.",
    charge: "₹0",
    chargeLabel: "IPO application fee",
    features: [
      "Explore upcoming IPOs",
      "IPO details and timelines",
      "Application tracking",
      "Allotment status",
      "Simple application flow",
    ],
  },

  fno: {
    title: "F&O",
    icon: "⌁",
    subtitle: "For active traders.",
    description:
      "Trade futures and options with powerful tools designed for active market participants.",
    charge: "₹20",
    chargeLabel: "Maximum brokerage / order",
    features: [
      "Futures trading",
      "Options trading",
      "Advanced charts",
      "Trading indicators",
      "Risk management tools",
    ],
  },
};

const ProductPricing = () => {
  const [activeProduct, setActiveProduct] = useState("stocks");

  const product = products[activeProduct];

  return (
    <section className="product-pricing-section">

      <div className="pricing-section-heading">

        <span>EXPLORE PRICING</span>

        <h2>
          Choose what
          <br />
          <strong>works for you.</strong>
        </h2>

        <p>
          Select a product to understand exactly what you
          get and what you pay.
        </p>

      </div>

      <div className="product-tabs">

        {Object.entries(products).map(([key, item]) => (
          <button
            key={key}
            className={`product-tab ${
              activeProduct === key ? "active" : ""
            }`}
            onClick={() => setActiveProduct(key)}
          >

            <span className="product-tab-icon">
              {item.icon}
            </span>

            <span>{item.title}</span>

          </button>
        ))}

      </div>

      <div className="product-pricing-card">

        <div className="product-main-info">

          <div className="large-product-icon">
            {product.icon}
          </div>

          <div>
            <h3>{product.title}</h3>

            <h4>{product.subtitle}</h4>

            <p>{product.description}</p>
          </div>

        </div>

        <div className="product-pricing-content">

          <div className="product-feature-list">

            {product.features.map((feature, index) => (
              <div
                className="product-feature"
                key={index}
              >
                <span>✓</span>
                {feature}
              </div>
            ))}

          </div>

          <div className="product-charge">

            <span>{product.chargeLabel}</span>

            <strong>{product.charge}</strong>

            <small>
              Simple and transparent
            </small>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ProductPricing;
import React from "react";

const comparisonData = [
  {
    feature: "Account opening",
    investor: "₹0",
    active: "₹0",
    trader: "₹0",
  },
  {
    feature: "Equity delivery",
    investor: "₹0",
    active: "₹0",
    trader: "₹0",
  },
  {
    feature: "Mutual funds",
    investor: true,
    active: true,
    trader: true,
  },
  {
    feature: "IPO applications",
    investor: true,
    active: true,
    trader: true,
  },
  {
    feature: "Advanced charts",
    investor: false,
    active: true,
    trader: true,
  },
  {
    feature: "Price alerts",
    investor: false,
    active: true,
    trader: true,
  },
  {
    feature: "F&O tools",
    investor: false,
    active: false,
    trader: true,
  },
  {
    feature: "Risk management",
    investor: false,
    active: true,
    trader: true,
  },
];

const renderValue = (value) => {
  if (value === true) {
    return <span className="comparison-check">✓</span>;
  }

  if (value === false) {
    return <span className="comparison-dash">—</span>;
  }

  return value;
};

const PricingComparison = () => {
  return (
    <section className="comparison-section">

      <div className="pricing-section-heading center">

        <span>COMPARE</span>

        <h2>
          Everything side
          <br />
          <strong>by side.</strong>
        </h2>

        <p>
          Pick the plan that matches the way you invest.
        </p>

      </div>

      <div className="comparison-wrapper">

        <table className="comparison-table">

          <thead>
            <tr>
              <th>Features</th>
              <th>Investor</th>
              <th>Active</th>
              <th>Trader</th>
            </tr>
          </thead>

          <tbody>

            {comparisonData.map((row, index) => (
              <tr key={index}>

                <td>{row.feature}</td>

                <td>{renderValue(row.investor)}</td>

                <td className="highlight-column">
                  {renderValue(row.active)}
                </td>

                <td>{renderValue(row.trader)}</td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </section>
  );
};

export default PricingComparison;
import React from "react";

const tools = [
  {
    icon: "₹",
    title: "Brokerage Calculator",
    description:
      "Estimate your brokerage and transaction charges before trading.",
    action: "Calculate charges",
  },

  {
    icon: "%",
    title: "Margin Calculator",
    description:
      "Understand the approximate margin required for your trades.",
    action: "Calculate margin",
  },

  {
    icon: "↗",
    title: "Returns Calculator",
    description:
      "Explore how your investments could grow over time.",
    action: "Calculate returns",
  },

  {
    icon: "◷",
    title: "SIP Calculator",
    description:
      "Estimate potential long-term SIP investment growth.",
    action: "Calculate SIP",
  },
];

const VerodhaTools = () => {
  return (
    <section className="verodha-tools-section">

      <div className="pricing-section-heading center">

        <span>VERODHA TOOLS</span>

        <h2>
          Tools to make
          <br />
          <strong>better decisions.</strong>
        </h2>

        <p>
          Useful calculators and insights to help you understand
          your investments.
        </p>

      </div>

      <div className="verodha-tools-grid">

        {tools.map((tool) => (
          <div
            className="verodha-tool-card"
            key={tool.title}
          >

            <div className="tool-icon">
              {tool.icon}
            </div>

            <h3>{tool.title}</h3>

            <p>{tool.description}</p>

            {/* <button> */}
              {/* {tool.action}
              <span>→</span>
            </button> */}

          </div>
        ))}

      </div>

    </section>
  );
};

export default VerodhaTools;
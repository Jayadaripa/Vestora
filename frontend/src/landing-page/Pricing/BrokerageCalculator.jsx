import React, { useState } from "react";

const BrokerageCalculator = () => {
  const [amount, setAmount] = useState(100000);
  const [type, setType] = useState("delivery");

  const brokerage =
    type === "delivery"
      ? 0
      : Math.min(amount * 0.0003, 20);

  const estimatedCharges = amount * 0.001;

  const total = brokerage + estimatedCharges;

  return (
    <section
      className="brokerage-section"
      id="brokerage-calculator"
    >

      <div className="brokerage-content">

        <div className="pricing-section-heading">

          <span>BROKERAGE CALCULATOR</span>

          <h2>
            Know your charges
            <br />
            <strong>before you trade.</strong>
          </h2>

          <p>
            Estimate your trading costs before placing an
            order. Understand the charges instead of
            discovering them later.
          </p>

          <div className="calculator-benefit">
            <span>✓</span>
            Transparent calculations
          </div>

          <div className="calculator-benefit">
            <span>✓</span>
            Easy to understand
          </div>

          <div className="calculator-benefit">
            <span>✓</span>
            No surprises
          </div>

        </div>

        <div className="calculator-card">

          <div className="calculator-card-header">

            <div>
              <span>ESTIMATED TOTAL</span>
              <h3>₹{total.toFixed(2)}</h3>
            </div>

            <span className="calculator-live">
              LIVE
            </span>

          </div>

          <label>Trade value</label>

          <div className="calculator-input">

            <span>₹</span>

            <input
              type="number"
              value={amount}
              onChange={(e) =>
                setAmount(Number(e.target.value))
              }
            />

          </div>

          <label>Product</label>

          <div className="calculator-options">

            <button
              className={
                type === "delivery" ? "active" : ""
              }
              onClick={() => setType("delivery")}
            >
              Equity Delivery
            </button>

            <button
              className={
                type === "intraday" ? "active" : ""
              }
              onClick={() => setType("intraday")}
            >
              Intraday
            </button>

          </div>

          <div className="calculator-row">
            <span>Brokerage</span>
            <strong>₹{brokerage.toFixed(2)}</strong>
          </div>

          <div className="calculator-row">
            <span>Estimated charges</span>
            <strong>
              ₹{estimatedCharges.toFixed(2)}
            </strong>
          </div>

          <div className="calculator-row total">
            <span>Total</span>
            <strong>₹{total.toFixed(2)}</strong>
          </div>

        </div>

      </div>

    </section>
  );
};

export default BrokerageCalculator;
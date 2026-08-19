import React from "react";

const charges = [
  {
    title: "Brokerage",
    text:
      "The brokerage amount charged for executing eligible trades.",
  },
  {
    title: "STT",
    text:
      "A statutory transaction tax applicable to certain securities transactions.",
  },
  {
    title: "Exchange charges",
    text:
      "Charges levied by the relevant stock exchange on transactions.",
  },
  {
    title: "GST",
    text:
      "Applicable GST on eligible brokerage and service charges.",
  },
  {
    title: "Stamp duty",
    text:
      "Government levy applicable to certain securities transactions.",
  },
  {
    title: "SEBI charges",
    text:
      "Regulatory charges applicable to securities transactions.",
  },
];

const ChargeGuide = () => {
  return (
    <section className="charge-guide-section">

      <div className="pricing-section-heading center">

        <span>CHARGE GUIDE</span>

        <h2>
          Understand what
          <br />
          <strong>you pay.</strong>
        </h2>

        <p>
          Trading charges can look complicated. We break them
          down into simple terms.
        </p>

      </div>

      <div className="charge-guide-grid">

        {charges.map((charge, index) => (
          <div
            className="charge-guide-card"
            key={index}
          >

            <div className="charge-number">
              0{index + 1}
            </div>

            <h3>{charge.title}</h3>

            <p>{charge.text}</p>

          </div>
        ))}

      </div>

    </section>
  );
};

export default ChargeGuide;
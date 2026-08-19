import React, { useState } from "react";

const faqs = [
  {
    question: "Is there an account opening charge?",
    answer:
      "Verodha's demo pricing model is designed around a simple ₹0 account opening experience.",
  },

  {
    question: "Is equity delivery brokerage free?",
    answer:
      "Yes. In this project pricing model, equity delivery brokerage is ₹0.",
  },

  {
    question: "What products can I invest in?",
    answer:
      "Verodha supports stocks, mutual funds, IPOs and F&O within the platform experience.",
  },

  {
    question: "Can I check charges before placing an order?",
    answer:
      "Yes. The Brokerage Calculator allows users to estimate charges before trading.",
  },

  {
    question: "Are there other charges besides brokerage?",
    answer:
      "Depending on the transaction, statutory and exchange-related charges may apply. The Charge Guide explains the major categories.",
  },

  {
    question: "Which plan should I choose?",
    answer:
      "Investor is suitable for simple long-term investing, Active adds more analytical tools, and Trader is designed around active trading features.",
  },
];

const PricingFAQ = () => {
  const [open, setOpen] = useState(null);

  return (
    <section className="pricing-faq-section">

      <div className="pricing-section-heading">

        <span>FAQ</span>

        <h2>
          Pricing,
          <br />
          <strong>explained.</strong>
        </h2>

      </div>

      <div className="faq-container">

        {faqs.map((faq, index) => {

          const isOpen = open === index;

          return (
            <div
              className={`faq-item ${
                isOpen ? "open" : ""
              }`}
              key={index}
            >

              <button
                onClick={() =>
                  setOpen(isOpen ? null : index)
                }
              >

                <span>{faq.question}</span>

                <span className="faq-icon">
                  {isOpen ? "−" : "+"}
                </span>

              </button>

              {isOpen && (
                <div className="faq-answer">
                  {faq.answer}
                </div>
              )}

            </div>
          );

        })}

      </div>

    </section>
  );
};

export default PricingFAQ;
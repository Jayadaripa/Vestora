import React, { useState } from "react";
import { faqs } from "../data/supportData";

const FAQSection = ({ search }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const filteredFAQs = faqs.filter((faq) => {
    if (!search.trim()) return true;

    const query = search.toLowerCase();

    return (
      faq.question.toLowerCase().includes(query) ||
      faq.category.toLowerCase().includes(query) ||
      faq.keywords.some((keyword) =>
        keyword.toLowerCase().includes(query)
      )
    );
  });

  return (
    <section className="px-6 py-16">
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-[#00d09c] text-sm font-medium mb-2">
            FAQ
          </p>

          <h2 className="text-3xl font-bold mb-3">
            Frequently Asked Questions
          </h2>

          <p className="text-[#697386]">
            Find quick answers to common questions about Vestora.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-3">

          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className="rounded-xl bg-[#101620] border border-white/5 overflow-hidden"
                >

                  {/* Question */}
                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/[0.02] transition"
                  >

                    <div>
                      <h3 className="font-medium text-white">
                        {faq.question}
                      </h3>

                      <span className="text-xs text-[#00d09c] mt-2 inline-block">
                        {faq.category}
                      </span>
                    </div>

                    <span
                      className={`text-2xl text-[#00d09c] transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>

                  </button>

                  {/* Answer */}
                  {isOpen && (
                    <div className="px-6 pb-6 pt-4 border-t border-white/5">
                      <p className="text-sm text-[#8c95a5] leading-7">
                        {faq.answer}
                      </p>
                    </div>
                  )}

                </div>
              );
            })
          ) : (
            <div className="text-center py-12 rounded-xl bg-[#101620] border border-white/5">

              <div className="text-4xl mb-4">
                🔍
              </div>

              <h3 className="font-semibold text-lg mb-2">
                No results found
              </h3>

              <p className="text-sm text-[#697386]">
                Try a different search or ask Vestora AI.
              </p>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};

export default FAQSection;
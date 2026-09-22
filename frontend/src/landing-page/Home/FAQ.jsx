import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import Support from "../Support/Support";
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const [search, setSearch] = useState("");

  const faqs = [
    {
      category: "Getting Started",
      question: "How do I open an account with Verodha?",
      answer:
        "Opening an account is completely online. Click on 'Open Account', enter your basic details, complete your PAN and Aadhaar verification, and submit the required documents. The entire process usually takes only a few minutes.",
    },
    {
      category: "Getting Started",
      question: "What documents are required to activate my account?",
      answer:
        "You will typically need your PAN card, Aadhaar-linked mobile number, bank account details, and basic personal information. Additional documents may be required depending on the products you choose.",
    },
    {
      category: "Security",
      question: "Is Verodha safe and secure?",
      answer:
        "Verodha is designed with security as a priority. User accounts are protected using secure authentication, encrypted communication, and industry-standard security practices.",
    },
    {
      category: "Trading",
      question: "How long does account activation take?",
      answer:
        "Most accounts can be activated quickly once all required information and documents have been successfully verified. You can track your application status from your account dashboard.",
    },
    {
      category: "Trading",
      question: "What are the charges for F&O trading?",
      answer:
        "Trading charges depend on the segment and order type. You can view the complete and transparent brokerage structure on our pricing section before placing your first order.",
    },
    {
      category: "Trading",
      question: "Can I trade stocks, mutual funds and IPOs?",
      answer:
        "Yes. Verodha brings multiple investment products together in one platform, including stocks, mutual funds, IPOs, and derivatives.",
    },
    {
      category: "Platform",
      question: "Does Verodha provide real-time market data?",
      answer:
        "Yes. The platform provides real-time market information, watchlists, charts, portfolio tracking, and other tools designed to help you monitor the markets.",
    },
    {
      category: "Platform",
      question: "Can I access Verodha from my mobile?",
      answer:
        "Yes. The platform is designed to work across desktop, tablet, and mobile screen sizes so you can monitor your investments wherever you are.",
    },
  ];

  const filteredFAQs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section
      id="faq"
      className="relative w-full overflow-hidden bg-[#0d111b] px-6 py-24 md:px-12 lg:px-20"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 rounded-full bg-[#00d09c]/5 blur-[120px]" />

      <div className="relative mx-auto max-w-[1000px]">

        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-[#00d09c]/20 bg-[#00d09c]/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-[#00d09c]">
            COMMON QUESTIONS
          </span>

          <h2 className="mt-5 text-4xl font-bold tracking-tight text-white md:text-5xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#8993a5] md:text-lg">
            Everything you need to know about investing, trading, accounts,
            pricing, and the Verodha platform.
          </p>

        </div>

        {/* Search */}
        <div className="mx-auto mt-10 max-w-2xl">

          <div className="relative">

            <svg
              className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#667085]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-4.35-4.35m2.35-5.65a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"
              />
            </svg>

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setOpenIndex(-1);
              }}
              placeholder="Search your question..."
              className="w-full rounded-xl border border-white/10 bg-[#111722] py-4 pl-12 pr-5 text-sm text-white outline-none transition placeholder:text-[#667085] focus:border-[#00d09c]/50 focus:ring-2 focus:ring-[#00d09c]/10"
            />

          </div>

        </div>

        {/* FAQ List */}
        <div className="mt-10 space-y-3">

          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className={`
                    overflow-hidden rounded-xl border transition-all duration-300
                    ${isOpen
                      ? "border-[#00d09c]/40 bg-[#101b20] shadow-[0_10px_35px_rgba(0,208,156,0.06)]"
                      : "border-white/8 bg-[#111722] hover:border-white/15"
                    }
                  `}
                >

                  {/* Question */}
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                  >

                    <div className="flex items-center gap-4">

                      {/* Number */}
                      <span
                        className={`
                          hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold sm:flex
                          ${isOpen
                            ? "bg-[#00d09c]/15 text-[#00d09c]"
                            : "bg-white/5 text-[#667085]"
                          }
                        `}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div>
                        <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#00d09c]/70">
                          {faq.category}
                        </span>

                        <h3
                          className={`
                            text-sm font-semibold transition-colors md:text-base
                            ${isOpen
                              ? "text-white"
                              : "text-[#d7dce4]"
                            }
                          `}
                        >
                          {faq.question}
                        </h3>
                      </div>

                    </div>

                    {/* Plus / Minus */}
                    <span
                      className={`
                        flex h-8 w-8 shrink-0 items-center justify-center rounded-full
                        transition-all duration-300
                        ${isOpen
                          ? "rotate-180 bg-[#00d09c] text-[#06100d]"
                          : "bg-white/5 text-[#8c95a5]"
                        }
                      `}
                    >
                      {isOpen ? "−" : "+"}
                    </span>

                  </button>

                  {/* Answer */}
                  <div
                    className={`
                      grid transition-all duration-300 ease-in-out
                      ${isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                      }
                    `}
                  >
                    <div className="overflow-hidden">

                      <div className="border-t border-white/5 px-6 pb-6 pt-5 sm:pl-[76px]">

                        <p className="max-w-3xl text-sm leading-7 text-[#8993a5]">
                          {faq.answer}
                        </p>

                      </div>

                    </div>
                  </div>

                </div>
              );
            })
          ) : (
            <div className="rounded-xl border border-white/10 bg-[#111722] px-6 py-12 text-center">

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-xl">
                ?
              </div>

              <h3 className="mt-4 font-semibold text-white">
                No questions found
              </h3>

              <p className="mt-2 text-sm text-[#8993a5]">
                Try searching with different keywords.
              </p>

            </div>
          )}

        </div>

        {/* Bottom CTA */}
        <div className="mt-14 rounded-2xl border border-[#00d09c]/15 bg-gradient-to-r from-[#0e1d1c] to-[#101722] px-6 py-8 text-center md:px-10">

          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#00d09c]/10 text-[#00d09c]">
            ?
          </div>

          <h3 className="mt-4 text-xl font-bold text-white">
            Still have questions?
          </h3>

          <p className="mt-2 text-sm text-[#8993a5]">
            Our support team is here to help you get started.
          </p>

          <button
            // onClick={() => navigate('/Support/components/ContactSupport')}
            className="mt-5 rounded-lg bg-[#00d09c] px-6 py-3 text-sm font-bold text-[#06100d] transition hover:bg-[#00e6ad] hover:shadow-[0_0_25px_rgba(0,208,156,0.2)]"
          >
            Contact Support
          </button>

        </div>

      </div>
    </section>
  );
};

export default FAQ;
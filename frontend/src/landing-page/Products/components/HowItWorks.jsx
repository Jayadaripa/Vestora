import React from "react";

const steps = [
  {
    number: "01",
    title: "Explore",
    description:
      "Browse market concepts, products and tools available on the Verodha platform.",
  },
  {
    number: "02",
    title: "Practice",
    description:
      "Use paper trading and interactive tools to explore market workflows.",
  },
  {
    number: "03",
    title: "Understand",
    description:
      "Review portfolio information and learn from insights and educational content.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y border-[#1E2B38] bg-[#080E14] px-6 py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-sm font-semibold tracking-[0.16em] text-[#24C7AE]">
            HOW VERODHA WORKS
          </p>

          <h2 className="mt-5 text-4xl font-bold md:text-5xl">
            Simple steps.
            <span className="text-[#24C7AE]"> Better understanding.</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-[#1E2B38] bg-[#0D1620] p-7"
            >
              <span className="text-5xl font-bold text-[#24C7AE]/30">
                {step.number}
              </span>

              <h3 className="mt-8 text-xl font-semibold">
                {step.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#94A3B8]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
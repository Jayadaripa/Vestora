import React from "react";

const stats = [
  {
    value: "₹0",
    label: "REAL MONEY REQUIRED TO PRACTICE",
  },
  {
    value: "AI",
    label: "PORTFOLIO INSIGHTS",
  },
  {
    value: "Learn",
    label: "AT YOUR OWN PACE",
  },
];

export default function ProductStats() {
  return (
    <section className="px-6 pb-28">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-[#1E2B38] bg-[#0D1620] md:grid-cols-3">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`px-8 py-8 text-center ${
              index !== stats.length - 1
                ? "border-b border-[#1E2B38] md:border-b-0 md:border-r"
                : ""
            }`}
          >
            <h3 className="text-3xl font-bold text-[#24C7AE]">
              {stat.value}
            </h3>

            <p className="mt-3 text-xs font-semibold tracking-[0.12em] text-[#64748B]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
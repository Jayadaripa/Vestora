import React from "react";

const Features = () => {
  const features = [
    {
      icon: "◉",
      title: "Zero Brokerage",
      description:
        "Completely free equity delivery trades, direct mutual funds, and IPOs. No hidden fees.",
    },
    {
      icon: "▥",
      title: "Advanced Charts",
      description:
        "Interactive, TradingView-powered charting engine loaded with over 100+ native technical indicators.",
    },
    {
      icon: "ϟ",
      title: "Lightning Fast",
      description:
        "Engineered for speed. Execute complex bracket and basket orders in milliseconds.",
    },
    {
      icon: "♢",
      title: "Secure Platform",
      description:
        "Rest easy knowing your capital is guarded by bank-grade encryption and mandatory biometrics.",
    },
    {
      icon: "↖",
      title: "Smart Orders",
      description:
        "Take control with Good Till Triggered (GTT) orders, cover orders, and automated trailing stops.",
    },
    {
      icon: "⌁",
      title: "Research & Analytics",
      description:
        "In-depth corporate analysis tools, comprehensive peer trackers, and fundamental scorecards.",
    },
  ];

  return (
    <section
      id="products"
      className="w-full bg-[#101522] text-white"
    >
      <div className="max-w-[1440px] mx-auto px-20 py-24">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">

          {/* Label */}
          <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#00d09c]/30 bg-[#00d09c]/10 text-[#00d09c] text-[10px] font-bold tracking-wide uppercase">
            The Verodha Edge
          </span>

          {/* Heading */}
          <h2 className="mt-5 text-4xl md:text-5xl font-bold tracking-tight">
            Why Choose Verodha
          </h2>

          {/* Description */}
          <p className="mt-4 text-base leading-6 text-[#8993a5]">
            We pioneered discount brokerage in India. Today, we're building
            tech that powers the future of retail trading.
          </p>

        </div>


        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

          {features.map((feature, index) => (
            <div
              key={index}
              className="
                group
                min-h-[180px]
                p-6
                rounded-xl
                border border-white/10
                bg-[#111827]
                hover:border-[#00d09c]/40
                hover:bg-[#131d2b]
                transition-all
                duration-300
                hover:-translate-y-1
              "
            >

              {/* Icon */}
              <div
                className="
                  w-9 h-9
                  flex items-center justify-center
                  rounded-lg
                  bg-[#00d09c]/10
                  border border-[#00d09c]/10
                  text-[#00d09c]
                  text-lg
                  font-bold
                  group-hover:bg-[#00d09c]/15
                  transition
                "
              >
                {feature.icon}
              </div>


              {/* Title */}
              <h3 className="mt-5 text-base font-semibold text-white">
                {feature.title}
              </h3>


              {/* Description */}
              <p className="mt-2 text-sm leading-5 text-[#7f899b]">
                {feature.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Features;

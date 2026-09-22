import React from "react";

const Pricing = () => {
  const plans = [
    {
      name: "Free Starter",
      description: "for beginners exploring the market",
      price: "₹0",
      period: "/month",
      features: [
        "₹1L virtual capital",
        "Basic charts & watchlist",
        "Up to 5 stock holdings",
        "Contextual glossary (hover-to-learn)",
        "Community leaderboard access",
      ],
      button: "Get Started",
      popular: false,
    },

    {
      name: "Pro Trader",
      description: "For active retail day traders",
      price: "₹299",
      period: "/month",
      features: [
        "₹10L virtual capital, resettable anytime",
        "Advanced charts & 100+ indicators",
        "AI Portfolio Insight (real-time risk & reasoning analysis)",
        "Unlimited watchlists & GTT",
        "Strategy backtesting against historical data",
        "Priority dedicated support",
        "Instant API key access",
      ],
      button: "Upgrade to Pro",
      popular: true,
    },

    {
      name: "Campus",
      description: "for colleges & finance bootcamps",
      price: "Custom",
      period: "",
      features: [
        "Everything in Pro,for every student",
        "Custom challenges/competitions for cohorts",
        "Bulk account provisioning",
        "Instructor dashboard to track student progress",
        "Dedicated onboarding session",
      ],
      button: "Contact Sales",
      popular: false,
    },
  ];

  return (
    <section
      id="pricing"
      className="w-full bg-[#080b11] py-24 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-[1200px] mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center rounded-full border border-[#00d09c]/20 bg-[#00d09c]/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#00d09c]">
            TRANSPARENT TARIFFS
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold tracking-tight text-white">
            Simple, Transparent Pricing
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-[#8c95a5] text-base md:text-lg">
            Choose a plan that fits your trading style. No hidden charges,
            no complicated pricing.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">

          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`
                group relative flex flex-col rounded-2xl border p-7
                transition-all duration-300
                ${
                  plan.popular
                    ? `
                      border-[#00d09c]
                      bg-[#0d2927]
                      shadow-[0_0_40px_rgba(0,208,156,0.08)]
                      md:-translate-y-2
                    `
                    : `
                      border-white/10
                      bg-[#101620]
                      hover:border-[#00d09c]/40
                      hover:-translate-y-1
                      hover:shadow-[0_15px_40px_rgba(0,0,0,0.25)]
                    `
                }
              `}
            >

              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 right-6">
                  <span className="rounded-full bg-[#00d09c] px-4 py-1 text-[11px] font-bold uppercase tracking-wide text-[#06100d]">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div>
                <h3 className="text-xl font-bold text-white">
                  {plan.name}
                </h3>

                <p className="mt-2 text-sm text-[#727c8e]">
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mt-8 flex items-baseline">
                <span className="text-4xl md:text-5xl font-bold tracking-tight text-white">
                  {plan.price}
                </span>

                {plan.period && (
                  <span className="ml-2 text-sm text-[#727c8e]">
                    {plan.period}
                  </span>
                )}
              </div>

              {/* Divider */}
              <div className="my-7 h-px bg-white/5" />

              {/* Features */}
              <div className="flex-1 space-y-4">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-3"
                  >
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00d09c]/10">
                      <svg
                        className="h-3 w-3 text-[#00d09c]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="3"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>

                    <span className="text-sm leading-5 text-[#b1b8c5]">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* Button */}
              <button
                className={`
                  mt-8 w-full rounded-lg px-5 py-3.5
                  text-sm font-bold
                  transition-all duration-300
                  ${
                    plan.popular
                      ? `
                        bg-[#00d09c]
                        text-[#06100d]
                        hover:bg-[#00e6ad]
                        hover:shadow-[0_0_25px_rgba(0,208,156,0.25)]
                      `
                      : `
                        border border-white/10
                        bg-[#080b11]
                        text-white
                        hover:border-[#00d09c]
                        hover:text-[#00d09c]
                      `
                  }
                `}
              >
                {plan.button}
              </button>

            </div>
          ))}

        </div>

        {/* Bottom Note */}
        <div className="mt-10 text-center">
          <p className="text-sm text-[#626c7d]">
            All plans include secure account access and real-time market data.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Pricing;
import React from "react";
import { ArrowRight } from "lucide-react";

export default function ProductHero() {
  const scrollToFeatures = () => {
    document
      .getElementById("product-features")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#080b11] px-6 pb-24 pt-28 text-center text-white md:px-12 lg:px-20">
      <div className="relative mx-auto max-w-[1440px]">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#00d09c]/40 bg-[#00d09c]/5 px-4 py-2">
          <span className="h-2 w-2 rounded-full bg-[#00d09c]" />

          <span className="text-xs font-semibold tracking-[0.18em] text-[#00d09c]">
            VERODHA PLATFORM
          </span>
        </div>

        {/* Heading */}
        <h1 className="mt-8 text-5xl font-bold leading-[1.08] tracking-tight md:text-7xl">
          Learn. Practice.
          <br />
          <span className="text-[#00d09c]">Trade smarter.</span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#8c95a5] md:text-lg">
          Explore markets, understand your portfolio and practice trading
          with tools designed to help you build confidence before making
          real investment decisions.
        </p>

        {/* Buttons */}
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          
          {/* Primary Button */}
          <button
            onClick={scrollToFeatures}
            className="flex items-center gap-2 rounded-lg bg-[#00d09c] px-7 py-3.5 text-sm font-semibold text-[#06100d] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#00e6ad]"
          >
            Explore Products
            <ArrowRight size={17} />
          </button>

          {/* Secondary Button */}
          <button
            onClick={() =>
              document
                .getElementById("how-it-works")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="rounded-lg border border-white/15 bg-[#0c1119] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00d09c] hover:text-[#00d09c]"
          >
            See How It Works
          </button>

        </div>
      </div>
    </section>
  );
}
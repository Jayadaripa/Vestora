import React from "react";
import { Link } from "react-router-dom";

const AboutCTA = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#080b11] text-white">

      {/* Subtle Green Glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-[#00d09c]/5 blur-3xl pointer-events-none"></div>


      {/* CTA Container */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-20 py-24 lg:py-28">

        <div className="max-w-3xl mx-auto text-center">


          {/* Section Label */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full border border-[#00d09c]/40 bg-[#00d09c]/5">

            <span className="w-2 h-2 rounded-full bg-[#00d09c]"></span>

            <span className="text-xs font-semibold tracking-wider text-[#00d09c] uppercase">
              Explore Verodha
            </span>

          </div>


          {/* Heading */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white">

            Experience the
            <span className="text-[#00d09c]"> project.</span>

          </h2>


          {/* Description */}
          <p className="mt-5 max-w-xl mx-auto text-base sm:text-lg leading-8 text-[#8c95a5]">

            Explore the interface and see what I've been building.

          </p>


          {/* CTA Button */}
          <div className="mt-8">

            <Link
              to="/"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg border border-[#00d09c] bg-[#00d09c] text-[#080b11] font-semibold hover:bg-transparent hover:text-[#00d09c] transition-all duration-200"
            >
              Explore Verodha
              <span className="ml-2">→</span>
            </Link>

          </div>


          {/* Small Supporting Text */}
          <p className="mt-6 text-xs text-gray-500">
            A frontend project focused on modern fintech experiences.
          </p>

        </div>

      </div>

    </section>
  );
};

export default AboutCTA;
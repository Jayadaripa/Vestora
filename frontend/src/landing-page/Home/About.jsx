import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="w-full bg-[#080b11] text-white py-24"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div>
            {/* Small Label */}
            <span className="inline-block px-3 py-1 rounded-full bg-[#00d09c]/10 border border-[#00d09c]/20 text-[#00d09c] text-xs font-semibold tracking-wide mb-5">
              OUR STORY
            </span>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Trusted by Millions
            </h2>

            {/* Paragraph */}
            <p className="text-[#8c95a5] text-base leading-7 max-w-xl mb-5">
              Founded in 2020, Verodha disrupted the Indian financial
              landscape by introducing discount brokerage models. Today,
              we are India's largest retail stockbroker serving over
              1 Crore active clients.
            </p>

            <p className="text-[#8c95a5] text-base leading-7 max-w-xl">
              We are SEBI registered, award-winning, and completely
              self-funded. Our focus remains solely on creating highly
              reliable trading technology without selling proprietary
              products or user data.
            </p>
          </div>


          {/* Right Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Card 1 */}
            <div className="bg-[#101620] border border-white/5 rounded-xl p-6 hover:border-[#00d09c]/30 transition-all duration-300">
              <h3 className="text-3xl font-bold text-[#00d09c] mb-2">
                1 Cr+
              </h3>

              <p className="text-sm text-[#8c95a5]">
                Active Retail Clients
              </p>
            </div>


            {/* Card 2 */}
            <div className="bg-[#101620] border border-white/5 rounded-xl p-6 hover:border-[#00d09c]/30 transition-all duration-300">
              <h3 className="text-3xl font-bold text-[#00d09c] mb-2">
                ₹0
              </h3>

              <p className="text-sm text-[#8c95a5]">
                Delivery Brokerage
              </p>
            </div>


            {/* Card 3 */}
            <div className="bg-[#101620] border border-white/5 rounded-xl p-6 hover:border-[#00d09c]/30 transition-all duration-300">
              <h3 className="text-3xl font-bold text-[#00d09c] mb-2">
                15%
              </h3>

              <p className="text-sm text-[#8c95a5]">
                Daily Exchange Volume
              </p>
            </div>


            {/* Card 4 */}
            <div className="bg-[#101620] border border-white/5 rounded-xl p-6 hover:border-[#00d09c]/30 transition-all duration-300">
              <h3 className="text-3xl font-bold text-[#00d09c] mb-2">
                2k+
              </h3>

              <p className="text-sm text-[#8c95a5]">
                Team Members Globally
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
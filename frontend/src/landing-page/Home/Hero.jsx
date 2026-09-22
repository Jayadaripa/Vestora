import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="w-full bg-[#080b11] text-white">

      {/* Hero Container */}
      <div className="max-w-[1440px] mx-auto px-20 py-20">

        {/* Market Ticker */}
        <div className="w-fit flex items-center gap-5 px-4 py-2 mb-10 rounded-lg border border-white/10 bg-[#0d131d] text-xs">

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00d09c]"></span>
            <span className="text-gray-400">LIVE</span>
          </div>

          <div className="text-gray-300">
            NIFTY 50
            <span className="ml-2 text-white">22,456.80</span>
            <span className="ml-2 text-[#00d09c]">(+0.82%)</span>
          </div>

          <div className="h-4 w-px bg-white/10"></div>

          <div className="text-gray-300">
            SENSEX
            <span className="ml-2 text-white">73,892.45</span>
            <span className="ml-2 text-[#00d09c]">(+0.75%)</span>
          </div>

          <div className="h-4 w-px bg-white/10"></div>

          <div className="text-gray-300">
            RELIANCE
            <span className="ml-2 text-[#00d09c]">+1.24%</span>
          </div>

        </div>


        {/* Main Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <div>

            {/* Small Label */}
            <div className="inline-flex items-center px-3 py-1 mb-6 rounded-full border border-[#00d09c]/40 bg-[#00d09c]/5">
              <span className="text-xs font-semibold tracking-wider text-[#00d09c] uppercase">
                The Verodha Platform
              </span>
            </div>


            {/* Heading */}
            <h1 className="text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
              Invest in
              <br />
              Everything
            </h1>


            {/* Description */}
            <p className="mt-7 max-w-xl text-lg leading-8 text-[#8c95a5]">
              Stocks, mutual funds, IPOs, and more — all on one platform.
              Zero brokerage on equity delivery trades.
            </p>


            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 mt-9">

              <Link
                to="/signup"
                className="px-7 py-3.5 rounded-lg border border-white/15 bg-[#0c1119] text-white font-semibold hover:border-[#00d09c] hover:text-[#00d09c] transition-all duration-200">
                Start Trading
              </Link>

              <button className="px-7 py-3.5 rounded-lg border border-white/15 bg-[#0c1119] text-white font-semibold hover:border-[#00d09c] hover:text-[#00d09c] transition-all duration-200">
                Watch Demo
              </button>

            </div>


            {/* Stats */}
            <div className="grid grid-cols-3 max-w-[600px] mt-10 rounded-xl border border-white/10 bg-[#0d131d] overflow-hidden">

              <div className="px-6 py-5 border-r border-white/10">
                <p className="text-2xl font-bold text-[#00d09c]">
                  1 Cr+
                </p>
                <p className="mt-1 text-xs uppercase tracking-wide text-gray-500">
                  Active Users
                </p>
              </div>

              <div className="px-6 py-5 border-r border-white/10">
                <p className="text-2xl font-bold text-[#00d09c]">
                  ₹4.5L Cr+
                </p>
                <p className="mt-1 text-xs uppercase tracking-wide text-gray-500">
                  Daily Turnover
                </p>
              </div>

              <div className="px-6 py-5">
                <p className="text-2xl font-bold text-[#00d09c]">
                  #1 Broker
                </p>
                <p className="mt-1 text-xs uppercase tracking-wide text-gray-500">
                  India Ranking
                </p>
              </div>

            </div>

          </div>


          {/* RIGHT SIDE - TRADING CARD */}
          <div className="flex justify-center lg:justify-end">

            <div className="w-full max-w-[520px] rounded-2xl border border-white/10 bg-[#0d131d] p-5 shadow-2xl">

              {/* Card Header */}
              <div className="flex items-start justify-between mb-5">

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-full bg-[#00d09c]/10 flex items-center justify-center">
                    <span className="w-3 h-3 rounded-full bg-[#00d09c]"></span>
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      NIFTY 50
                    </p>
                    <p className="text-xs text-gray-500">
                      NSE INDEX
                    </p>
                  </div>

                </div>

                <div className="text-right">
                  <p className="text-lg font-bold text-[#00d09c]">
                    22,410.50
                  </p>
                  <p className="text-xs text-[#00d09c]">
                    +140.25 (0.63%)
                  </p>
                </div>

              </div>


              {/* Chart */}
              <div className="h-64 rounded-xl border border-white/5 bg-[#080d15] p-4">

                <svg
                  viewBox="0 0 500 220"
                  className="w-full h-full"
                  preserveAspectRatio="none"
                >

                  {/* Grid */}
                  <line
                    x1="0"
                    y1="40"
                    x2="500"
                    y2="40"
                    stroke="rgba(255,255,255,0.05)"
                  />

                  <line
                    x1="0"
                    y1="90"
                    x2="500"
                    y2="90"
                    stroke="rgba(255,255,255,0.05)"
                  />

                  <line
                    x1="0"
                    y1="140"
                    x2="500"
                    y2="140"
                    stroke="rgba(255,255,255,0.05)"
                  />

                  <line
                    x1="0"
                    y1="190"
                    x2="500"
                    y2="190"
                    stroke="rgba(255,255,255,0.05)"
                  />

                  {/* Chart Line */}
                  <polyline
                    points="
                      0,175
                      70,105
                      135,130
                      205,45
                      280,90
                      350,120
                      425,55
                      500,25
                    "
                    fill="none"
                    stroke="#00d09c"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Glow */}
                  <polyline
                    points="
                      0,175
                      70,105
                      135,130
                      205,45
                      280,90
                      350,120
                      425,55
                      500,25
                    "
                    fill="none"
                    stroke="#00d09c"
                    strokeWidth="10"
                    opacity="0.08"
                    strokeLinecap="round"
                  />

                </svg>

              </div>


              {/* Portfolio Cards */}
              <div className="grid grid-cols-2 gap-3 mt-4">

                <div className="rounded-lg bg-[#080d15] border border-white/5 p-4">
                  <p className="text-xs text-gray-500 uppercase">
                    Your Holdings
                  </p>

                  <p className="mt-2 text-lg font-bold">
                    ₹8,45,200
                  </p>

                  <p className="text-xs text-[#00d09c]">
                    +12.4% Overall Profit
                  </p>
                </div>


                <div className="rounded-lg bg-[#080d15] border border-white/5 p-4">
                  <p className="text-xs text-gray-500 uppercase">
                    Today's Realized
                  </p>

                  <p className="mt-2 text-lg font-bold">
                    +₹14,250
                  </p>

                  <p className="text-xs text-[#00d09c]">
                    +1.85% Today's Gain
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
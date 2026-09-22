import React from "react";
import {
  History,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

export default function BacktestingPreview() {
  return (
    <section className="bg-[#080E14] px-6 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <div className="inline-flex items-center gap-2 text-[#24C7AE]">
            <History size={17} />

            <span className="text-xs font-semibold tracking-[0.16em]">
              STRATEGY BACKTESTING
            </span>
          </div>

          <h2 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">
            Test ideas against
            <br />

            <span className="text-[#24C7AE]">
              historical scenarios.
            </span>
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-[#94A3B8]">
            Explore how a strategy could have performed across previous
            market periods and use the results as part of your learning
            process.
          </p>

          <button className="mt-8 flex items-center gap-2 text-sm font-semibold text-[#24C7AE]">
            Explore Backtesting
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="rounded-2xl border border-[#1E2B38] bg-[#0D1620] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#64748B]">
                STRATEGY RESULT
              </p>

              <h3 className="mt-1 font-semibold">
                Moving Average Strategy
              </h3>
            </div>

            <TrendingUp className="text-[#24C7AE]" size={21} />
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            <div className="rounded-lg border border-[#1E2B38] bg-[#080E14] p-4">
              <p className="text-xs text-[#64748B]">
                Return
              </p>

              <p className="mt-2 font-bold text-[#24C7AE]">
                +18.4%
              </p>
            </div>

            <div className="rounded-lg border border-[#1E2B38] bg-[#080E14] p-4">
              <p className="text-xs text-[#64748B]">
                Trades
              </p>

              <p className="mt-2 font-bold">
                42
              </p>
            </div>

            <div className="rounded-lg border border-[#1E2B38] bg-[#080E14] p-4">
              <p className="text-xs text-[#64748B]">
                Period
              </p>

              <p className="mt-2 font-bold">
                1 Year
              </p>
            </div>
          </div>

          <div className="mt-7 h-40">
            <svg viewBox="0 0 500 180" className="h-full w-full">
              <polyline
                points="0,150 60,135 110,145 170,100 230,120 290,70 360,90 420,40 500,25"
                fill="none"
                stroke="#24C7AE"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
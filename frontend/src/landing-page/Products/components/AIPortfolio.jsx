import React from "react";
import {
  Brain,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

export default function AIPortfolio() {
  return (
    <section className="bg-[#080B11] px-6 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#24C7AE]/30 bg-[#24C7AE]/5 px-4 py-2">
            <Brain size={15} className="text-[#24C7AE]" />

            <span className="text-xs font-semibold tracking-wider text-[#24C7AE]">
              AI PORTFOLIO INSIGHTS
            </span>
          </div>

          <h2 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">
            Understand what your
            <br />
            <span className="text-[#24C7AE]">
              portfolio is telling you.
            </span>
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-[#94A3B8]">
            Verodha can present portfolio information in a simpler format,
            helping users notice concentration, diversification and overall
            allocation.
          </p>

          <button className="mt-8 flex items-center gap-2 text-sm font-semibold text-[#24C7AE]">
            Explore AI Insights
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="rounded-2xl border border-[#1E2B38] bg-[#0D1620] p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#24C7AE]/10">
                <Brain className="text-[#24C7AE]" size={21} />
              </div>

              <div>
                <p className="text-xs text-[#64748B]">
                  AI PORTFOLIO INSIGHT
                </p>

                <h3 className="mt-1 font-semibold">
                  Portfolio Summary
                </h3>
              </div>
            </div>

            <span className="rounded-full bg-[#24C7AE]/10 px-3 py-1 text-xs font-semibold text-[#24C7AE]">
              DEMO
            </span>
          </div>

          <div className="mt-7 space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-[#1E2B38] bg-[#080E14] p-4">
              <div className="flex items-center gap-3">
                <TrendingUp size={18} className="text-[#24C7AE]" />

                <span className="text-sm">
                  Sector Concentration
                </span>
              </div>

              <span className="font-semibold text-[#F59E0B]">
                62% IT
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[#1E2B38] bg-[#080E14] p-4">
              <div className="flex items-center gap-3">
                <ShieldCheck size={18} className="text-[#24C7AE]" />

                <span className="text-sm">
                  Portfolio Risk
                </span>
              </div>

              <span className="font-semibold text-[#24C7AE]">
                Moderate
              </span>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-[#24C7AE]/20 bg-[#24C7AE]/5 p-4">
            <p className="text-sm leading-7 text-[#94A3B8]">
              Your portfolio currently has higher exposure to one sector.
              Exploring additional sectors may help create a more balanced
              allocation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
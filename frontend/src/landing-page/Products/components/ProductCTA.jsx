import React from "react";
import {
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function ProductCTA() {
  return (
    <section className="bg-[#080E14] px-6 py-28">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-[#1E2B38] bg-[#0D1620]">
        <div className="relative px-8 py-20 text-center">
          <div className="absolute left-1/2 top-1/2 h-[350px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#24C7AE]/10 blur-[150px]" />

          <div className="relative">
            <div className="flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#24C7AE]/20 bg-[#24C7AE]/10">
                <Sparkles
                  size={22}
                  className="text-[#24C7AE]"
                />
              </div>
            </div>

            <h2 className="mt-7 text-4xl font-bold md:text-5xl">
              Ready to explore
              <br />

              <span className="text-[#24C7AE]">
                the market?
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-7 text-[#94A3B8]">
              Start exploring Verodha's tools, practice your strategies
              and build a better understanding of investing.
            </p>

            <button className="mx-auto mt-9 flex items-center gap-2 rounded-lg bg-[#24C7AE] px-7 py-4 text-sm font-semibold text-[#07100F] transition hover:bg-[#35D8BE]">
              Get Started
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
import React from "react";
import { TrendingUp } from "lucide-react";

export default function ProductPreview() {
  return (
    <section className="px-6 pb-20">
      <div className="mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-2xl border border-[#1E2B38] bg-[#0D1620]">
          <div className="flex items-center justify-between border-b border-[#1E2B38] px-6 py-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#24C7AE]" />
              <span className="text-xs font-semibold tracking-wider text-[#94A3B8]">
                VERODHA DASHBOARD
              </span>
            </div>

            <span className="rounded-md bg-[#24C7AE]/10 px-3 py-1 text-xs font-semibold text-[#24C7AE]">
              DEMO
            </span>
          </div>

          <div className="grid gap-5 p-6 md:grid-cols-[1.4fr_1fr]">
            <div className="rounded-xl border border-[#1E2B38] bg-[#080E14] p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#64748B]">
                    Portfolio Value
                  </p>

                  <h2 className="mt-2 text-3xl font-bold">
                    ₹2,48,420
                  </h2>
                </div>

                <div className="flex items-center gap-1 text-sm font-semibold text-[#24C7AE]">
                  <TrendingUp size={16} />
                  +4.8%
                </div>
              </div>

              <div className="mt-8 h-40">
                <svg viewBox="0 0 600 200" className="h-full w-full">
                  <polyline
                    points="0,170 70,120 130,145 200,70 270,115 340,90 410,130 480,50 600,20"
                    fill="none"
                    stroke="#24C7AE"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-[#1E2B38] bg-[#080E14] p-5">
                <p className="text-xs text-[#64748B]">Today's Return</p>

                <p className="mt-2 text-2xl font-bold text-[#24C7AE]">
                  +₹2,480
                </p>

                <p className="mt-1 text-xs text-[#64748B]">
                  +1.02% today
                </p>
              </div>

              <div className="rounded-xl border border-[#1E2B38] bg-[#080E14] p-5">
                <p className="text-xs text-[#64748B]">Total Holdings</p>

                <p className="mt-2 text-2xl font-bold">
                  12
                </p>

                <p className="mt-1 text-xs text-[#64748B]">
                  Across 5 sectors
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
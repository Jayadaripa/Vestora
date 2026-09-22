import React from "react";
import {
  LineChart,
  ArrowUpRight,
  Wallet,
  PlayCircle,
} from "lucide-react";

export default function PaperTradingDemo() {
  return (
    <section className="border-y border-[#1E2B38] bg-[#0A1119] px-6 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="order-2 rounded-2xl border border-[#1E2B38] bg-[#0D1620] p-6 lg:order-1">
          <div className="flex items-center justify-between border-b border-[#1E2B38] pb-5">
            <div>
              <p className="text-xs text-[#64748B]">
                PAPER TRADING
              </p>

              <h3 className="mt-1 font-semibold">
                Virtual Trading Account
              </h3>
            </div>

            <PlayCircle className="text-[#24C7AE]" size={22} />
          </div>

          <div className="mt-6 rounded-xl border border-[#1E2B38] bg-[#080E14] p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#94A3B8]">
                Available Balance
              </span>

              <Wallet size={18} className="text-[#24C7AE]" />
            </div>

            <h2 className="mt-3 text-3xl font-bold">
              ₹10,00,000
            </h2>

            <p className="mt-2 text-xs text-[#64748B]">
              Virtual balance for practice
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <button className="rounded-xl border border-[#24C7AE]/40 bg-[#24C7AE]/10 py-4 text-sm font-semibold text-[#24C7AE]">
              Buy
            </button>

            <button className="rounded-xl border border-[#1E2B38] bg-[#080E14] py-4 text-sm font-semibold text-[#F3F5F7]">
              Sell
            </button>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="inline-flex items-center gap-2 text-[#24C7AE]">
            <LineChart size={17} />

            <span className="text-xs font-semibold tracking-[0.16em]">
              PAPER TRADING
            </span>
          </div>

          <h2 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">
            Practice first.
            <br />

            <span className="text-[#24C7AE]">
              Trade with confidence later.
            </span>
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-[#94A3B8]">
            Explore trading workflows using virtual money. Test ideas,
            understand orders and become familiar with the platform.
          </p>

          <button className="mt-8 flex items-center gap-2 text-sm font-semibold text-[#24C7AE]">
            Try Paper Trading
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
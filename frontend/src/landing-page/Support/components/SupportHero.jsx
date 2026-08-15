import React from "react";

const SupportHero = ({ search, setSearch }) => {
  return (
    <section className="pt-24 pb-16 px-6">
      <div className="max-w-5xl mx-auto text-center">

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00d09c]/20 bg-[#00d09c]/5 text-[#00d09c] text-sm mb-6">
          <span className="w-2 h-2 rounded-full bg-[#00d09c]" />
          Vestora Support Center
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-5">
          How can we{" "}
          <span className="text-[#00d09c]">help?</span>
        </h1>

        <p className="text-[#8c95a5] text-lg max-w-2xl mx-auto mb-10">
          Find answers about your account, trading, portfolio,
          AI features and everything else on Vestora.
        </p>

        <div className="max-w-2xl mx-auto relative">

          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-xl">
            🔍
          </span>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for help..."
            className="w-full h-16 pl-14 pr-6 rounded-2xl bg-[#101620] border border-white/10 text-white placeholder:text-[#596273] outline-none focus:border-[#00d09c] transition"
          />

        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-6 text-sm text-[#697386]">
          <span>Popular:</span>

          <button
            onClick={() => setSearch("paper trading")}
            className="hover:text-[#00d09c]"
          >
            Paper trading
          </button>

          <button
            onClick={() => setSearch("password")}
            className="hover:text-[#00d09c]"
          >
            Password
          </button>

          <button
            onClick={() => setSearch("AI Portfolio")}
            className="hover:text-[#00d09c]"
          >
            AI Portfolio
          </button>
        </div>

      </div>
    </section>
  );
};

export default SupportHero;
import React, { useState } from "react";

const CTA = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) return;

    alert(`Welcome to Verodha!`);
    setEmail("");
  };

  return (
    <section
      id="cta"
      className="relative overflow-hidden bg-[#080b11] px-6 py-24 md:px-12 lg:px-20"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00d09c]/8 blur-[140px]" />

      {/* Decorative grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative mx-auto max-w-[1000px] text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#00d09c]/20 bg-[#00d09c]/10 px-4 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#00d09c]" />

          <span className="text-xs font-semibold uppercase tracking-widest text-[#00d09c]">
            Start Investing
          </span>
        </div>

        {/* Heading */}
        <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
          Ready to start your
          <span className="block text-[#00d09c]">
            investment journey?
          </span>
        </h2>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#8c95a5] md:text-lg">
          Join investors building their financial future with a modern,
          transparent and powerful trading platform.
        </p>

        {/* Email Form */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 flex max-w-xl flex-col gap-3 rounded-2xl border border-white/10 bg-[#101620]/80 p-2 backdrop-blur-md sm:flex-row"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="min-w-0 flex-1 rounded-xl bg-transparent px-5 py-3 text-sm text-white outline-none placeholder:text-[#626c7d]"
          />

          <button
            type="submit"
            className="rounded-xl bg-[#00d09c] px-7 py-3 font-bold text-[#06100d] transition-all duration-300 hover:bg-[#00e6ad] hover:shadow-[0_0_30px_rgba(0,208,156,0.25)]"
          >
            Get Started
          </button>
        </form>

        {/* Trust indicators */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-xs text-[#697385]">

          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#00d09c]/10 text-[#00d09c]">
              ✓
            </span>
            Secure platform
          </div>

          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#00d09c]/10 text-[#00d09c]">
              ✓
            </span>
            Transparent pricing
          </div>

          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#00d09c]/10 text-[#00d09c]">
              ✓
            </span>
            Powerful trading tools
          </div>

        </div>

        {/* Contact row */}
        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-[#687386]">

          <a
            href="tel:+918047181888"
            className="transition hover:text-[#00d09c]"
          >
            +91 80 4718 1888
          </a>

          <span className="hidden text-white/10 sm:block">|</span>

          <a
            href="mailto:support@verodha.demo"
            className="transition hover:text-[#00d09c]"
          >
            support@verodha.demo
          </a>

          <span className="hidden text-white/10 sm:block">|</span>

          <span>Bengaluru, India</span>

        </div>

      </div>
    </section>
  );
};

export default CTA;
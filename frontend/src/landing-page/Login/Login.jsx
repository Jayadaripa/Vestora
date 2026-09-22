import React from "react";
import LoginForm from "./components/LoginForm";
import MarketPreview from "./components/MarketPreview";

export default function Login() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Main Container */}
      <div className="mx-auto flex min-h-screen max-w-7xl items-center px-6 py-10 lg:px-12">

        <div className="grid w-full items-center gap-16 lg:grid-cols-2">

          {/* ================= LEFT SIDE ================= */}
          <div className="hidden lg:block">

            {/* Welcome Badge */}
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#0B0F14] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#00D09C]" />

              <span className="text-xs font-semibold tracking-[0.2em] text-[#00D09C]">
                WELCOME BACK
              </span>
            </div>

            {/* Heading */}
            <h1 className="mt-8 text-5xl font-bold leading-[1.08] tracking-tight xl:text-6xl">
              Your market.
              <br />

              <span className="text-[#00D09C]">
                Your decisions.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#A1A9B8]">
              Track markets, practice trading, analyze your portfolio,
              and continue your investing journey with Verodha.
            </p>

            {/* Market Preview */}
            <div className="mt-12">
              <MarketPreview />
            </div>

            {/* Bottom Features */}
            <div className="mt-10 flex gap-8 text-sm text-[#A1A9B8]">

              <div className="flex items-center gap-2">
                <span className="text-[#00D09C]">✓</span>
                Real-time markets
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[#00D09C]">✓</span>
                Portfolio tracking
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[#00D09C]">✓</span>
                Secure account
              </div>

            </div>
          </div>


          {/* ================= RIGHT SIDE ================= */}
          <div className="flex justify-center lg:justify-end">

            {/* Login Card */}
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0B0F14] p-7 shadow-2xl sm:p-9">

              {/* Logo / Brand */}
              <div className="mb-8">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#00D09C]">
                    <span className="text-lg font-black text-black">
                      V
                    </span>
                  </div>

                  <span className="text-2xl font-bold tracking-tight">
                    Verodha
                  </span>
                </div>

                <p className="mt-3 text-sm text-[#A1A9B8]">
                  Welcome back. Login to continue.
                </p>
              </div>

              {/* Login Form */}
              <LoginForm />

              {/* Divider */}
              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />

                <span className="text-xs text-[#A1A9B8]">
                  SECURE LOGIN
                </span>

                <div className="h-px flex-1 bg-white/10" />
              </div>

              {/* Security Message */}
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/40 p-4">

                <div className="mt-0.5 text-[#00D09C]">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>

                <p className="text-xs leading-5 text-[#A1A9B8]">
                  Your account information is protected with secure
                  authentication.
                </p>

              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
import React from "react";
import {
  Play,
  ArrowRight,
  GraduationCap,
} from "lucide-react";

const videos = [
  {
    title: "Understanding Stocks",
    duration: "5 min",
    description:
      "Learn the basics of stocks and understand how ownership in companies works.",
  },
  {
    title: "Portfolio Diversification",
    duration: "7 min",
    description:
      "Explore how spreading investments across different sectors can affect portfolio balance.",
  },
  {
    title: "How Paper Trading Works",
    duration: "4 min",
    description:
      "Understand how virtual trading can help you practice before exploring real market workflows.",
  },
];

export default function LearnVideos() {
  return (
    <section id="learn-videos" className="bg-[#0A1119] px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#24C7AE]/30 bg-[#24C7AE]/5 px-4 py-2">
            <GraduationCap
              size={15}
              className="text-[#24C7AE]"
            />

            <span className="text-xs font-semibold tracking-[0.16em] text-[#24C7AE]">
              VERODHA LEARN
            </span>
          </div>

          <h2 className="mt-6 text-4xl font-bold md:text-5xl">
            Learn before you
            <span className="text-[#24C7AE]"> trade.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-[#94A3B8]">
            Short lessons designed to help you understand investing,
            portfolios and market concepts.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {videos.map((video) => (
            <div
              key={video.title}
              className="group overflow-hidden rounded-2xl border border-[#1E2B38] bg-[#0D1620] transition hover:border-[#24C7AE]/40"
            >
              <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-[#10241F] via-[#0D1B20] to-[#080E14]">
                <div className="absolute inset-0 bg-[#24C7AE]/5 opacity-0 transition group-hover:opacity-100" />

                <button className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#24C7AE] text-[#07100F] transition group-hover:scale-110">
                  <Play size={22} fill="currentColor" />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#24C7AE]">
                    {video.duration}
                  </span>

                  <span className="text-xs text-[#64748B]">
                    VERODHA LEARN
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold">
                  {video.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#94A3B8]">
                  {video.description}
                </p>

                <button className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#24C7AE]">
                  Watch Lesson
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
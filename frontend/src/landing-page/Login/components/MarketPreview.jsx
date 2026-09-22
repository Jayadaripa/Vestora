import { TrendingUp, ArrowUpRight, Activity } from "lucide-react";

/* Mock data. Keep this shape so the real API response can drop in later. */
const stocks = [
  {
    name: "NIFTY 50",
    value: "24,985.60",
    change: "+1.24%",
    spark: [18, 20, 19, 22, 21, 24, 23, 27],
  },
  {
    name: "BANK NIFTY",
    value: "55,420.35",
    change: "+0.86%",
    spark: [20, 19, 21, 20, 23, 22, 25, 26],
  },
  {
    name: "SENSEX",
    value: "81,580.10",
    change: "+1.08%",
    spark: [15, 17, 16, 19, 18, 21, 22, 24],
  },
];

/* Turns a list of numbers into an SVG path for a small sparkline */
function sparkPath(points, w = 96, h = 32, pad = 3) {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const step = w / (points.length - 1);

  return points
    .map((p, i) => {
      const x = i * step;
      const y = h - pad - ((p - min) / (max - min || 1)) * (h - pad * 2);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

const CHART_LINE = `M0 105
  C35 95, 45 100, 70 85
  C95 70, 110 90, 135 72
  C160 54, 175 66, 200 55
  C225 43, 240 60, 265 42
  C290 25, 310 45, 335 30
  C360 15, 380 32, 400 20
  C430 5, 450 20, 500 5`;

/* Component styles (kept in this file so it works on its own).
   Palette: #0D1620 box, #1E2B38 borders, #24C7AE accent */
const styles = `
  /* Soft glow under the performance line */
  .mp-line {
    filter: drop-shadow(0 0 6px rgba(36, 199, 174, 0.35));
  }

  /* The one animated moment: the chart draws left to right on load */
  .mp-chart {
    animation: mp-reveal 1.4s cubic-bezier(0.2, 0.7, 0.2, 1) 0.25s both;
  }

  /* Marker at the end of the line appears once the line has finished drawing */
  .mp-dot {
    position: absolute;
    right: 0;
    top: 3.8%;
    height: 10px;
    width: 10px;
    transform: translate(50%, -50%);
    animation: mp-pop 0.4s ease-out 1.55s both;
  }

  @keyframes mp-reveal {
    from { clip-path: inset(0 100% 0 0); }
    to { clip-path: inset(0 0 0 0); }
  }

  @keyframes mp-pop {
    from { opacity: 0; transform: translate(50%, -50%) scale(0.4); }
    to { opacity: 1; transform: translate(50%, -50%) scale(1); }
  }

  @media (prefers-reduced-motion: reduce) {
    .mp-chart,
    .mp-dot {
      animation: none;
    }
  }
`;

export default function MarketPreview() {
  return (
    <div className="relative flex h-full min-h-[560px] flex-col justify-between overflow-hidden rounded-3xl border border-[#1E2B38] bg-[#0D1620] p-8 text-white">
      <style>{styles}</style>

      {/* Background glow (same style as the Product CTA box) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[350px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#24C7AE]/10 blur-[150px]"
      />

      {/* Content */}
      <div className="relative z-10">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#64748B]">
              Market overview
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              Stay ahead of the{" "}
              <span className="text-[#24C7AE]">market.</span>
            </h2>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#24C7AE]/20 bg-[#24C7AE]/10">
            <Activity size={19} className="text-[#24C7AE]" />
          </div>
        </div>

        {/* Market cards */}
        <div className="space-y-3">
          {stocks.map((stock) => (
            <div
              key={stock.name}
              className="flex items-center gap-4 rounded-2xl border border-[#1E2B38] bg-[#080E14]/70 px-5 py-4 transition-colors hover:border-[#2A3F52]"
            >
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-[#94A3B8]">
                  {stock.name}
                </p>

                <p className="mt-1.5 text-xl font-semibold tabular-nums tracking-tight">
                  {stock.value}
                </p>
              </div>

              <svg
                viewBox="0 0 96 32"
                className="hidden h-8 w-24 shrink-0 sm:block"
                aria-hidden="true"
              >
                <path
                  d={sparkPath(stock.spark)}
                  fill="none"
                  stroke="#24C7AE"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.85"
                />
              </svg>

              <div className="flex shrink-0 items-center gap-1 rounded-lg bg-[#24C7AE]/10 px-2.5 py-1.5 text-xs font-semibold tabular-nums text-[#24C7AE]">
                <ArrowUpRight size={14} />
                {stock.change}
              </div>
            </div>
          ))}
        </div>

        {/* Portfolio chart */}
        <div className="mt-5 rounded-2xl border border-[#1E2B38] bg-[#080E14]/70 p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-[#94A3B8]">Portfolio performance</p>

              <p className="mt-1 text-2xl font-semibold tabular-nums">
                +18.42%
              </p>
            </div>

            <TrendingUp size={22} className="text-[#24C7AE]" />
          </div>

          <div
            role="img"
            aria-label="Portfolio performance chart showing an upward trend"
            className="relative h-28 w-full"
          >
            {/* Gridlines */}
            <div className="absolute left-0 right-0 top-0 border-t border-[#1E2B38]" />
            <div className="absolute left-0 right-0 top-1/2 border-t border-[#1E2B38]" />
            <div className="absolute bottom-0 left-0 right-0 border-t border-[#1E2B38]" />

            <svg
              viewBox="0 0 500 130"
              className="mp-chart absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="mpChartFill"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#24C7AE" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#24C7AE" stopOpacity="0" />
                </linearGradient>
              </defs>

              <path d={`${CHART_LINE} L500 130 L0 130 Z`} fill="url(#mpChartFill)" />

              <path
                className="mp-line"
                d={CHART_LINE}
                fill="none"
                stroke="#24C7AE"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            {/* End-of-line marker */}
            <span className="mp-dot" aria-hidden="true">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#24C7AE]/60 motion-reduce:animate-none" />
              <span className="absolute inset-0 rounded-full bg-[#24C7AE]" />
            </span>
          </div>
        </div>
      </div>

      {/* Bottom quote */}
      <div className="relative z-10 mt-8 border-t border-[#1E2B38] pt-5">
        <p className="text-sm leading-6 text-[#94A3B8]">
          “Investing shouldn't feel complicated. Verodha keeps everything
          simple, transparent, and in your control.”
        </p>

        <div className="mt-3 flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#24C7AE]/60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#24C7AE]" />
          </span>
          <span className="text-xs text-[#64748B]">Markets are open</span>
        </div>
      </div>
    </div>
  );
}

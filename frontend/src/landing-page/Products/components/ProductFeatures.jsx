import React, { useState } from "react";
import {
  Brain,
  BookOpen,
  Trophy,
  BarChart3,
  ArrowRight,
  LineChart,
  X,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Portfolio Insights",
    description:
      "Understand portfolio concentration, diversification and overall risk with clear insights.",
    details:
      "Get a simple overview of how your portfolio is distributed across sectors and assets. Verodha can highlight concentration, diversification and areas that deserve your attention.",
    points: [
      "Portfolio diversification overview",
      "Sector concentration insights",
      "Risk and allocation summary",
      "Simple AI-generated explanations",
    ],
  },

  {
    icon: LineChart,
    title: "Paper Trading",
    description:
      "Practice buying and selling with virtual money while exploring market workflows.",
    details:
      "Practice the basics of buying and selling without using real money. Paper Trading gives you a simulated environment to understand orders, positions and portfolio changes.",
    points: [
      "Virtual starting balance",
      "Practice buy and sell orders",
      "Track simulated positions",
      "Review virtual performance",
    ],
  },

  {
    icon: BookOpen,
    title: "Learn While You Trade",
    description:
      "Explore investing concepts and market terms directly while using the platform.",
    details:
      "Build your market knowledge while exploring the platform. Beginner-friendly lessons explain stocks, mutual funds, diversification and other important concepts.",
    points: [
      "Beginner-friendly lessons",
      "Market terminology",
      "Investing fundamentals",
      "Short educational videos",
    ],
  },

  {
    icon: BarChart3,
    title: "Portfolio Tracking",
    description:
      "Track holdings, performance and allocation from one simple dashboard.",
    details:
      "Keep your investments organized in one place. The portfolio dashboard gives you a simple view of holdings, allocation and overall performance.",
    points: [
      "Holdings overview",
      "Portfolio allocation",
      "Performance tracking",
      "Simple portfolio dashboard",
    ],
  },

  {
    icon: Trophy,
    title: "Trading Challenges",
    description:
      "Participate in learning challenges and track your progress over time.",
    details:
      "Turn learning into a structured experience through educational challenges. Complete activities, build your knowledge and track your progress.",
    points: [
      "Beginner learning challenges",
      "Progress tracking",
      "Learning milestones",
      "Achievement badges",
    ],
  },

  {
    icon: LineChart,
    title: "Market Exploration",
    description:
      "Explore stocks, sectors and market movements through a clean interface.",
    details:
      "Explore market information through a simple interface. Browse stocks, compare sectors and understand how different parts of the market are moving.",
    points: [
      "Stock exploration",
      "Sector overview",
      "Market movement tracking",
      "Search and discovery",
    ],
  },
];

export default function ProductFeatures() {
  const [selectedFeature, setSelectedFeature] = useState(null);

  return (
    <>
      {/* ================================
          PRODUCT FEATURES SECTION
      ================================= */}

      <section
        id="product-features"
        className="border-y border-white/5 bg-[#080b11] px-6 py-28 text-white"
      >
        <div className="mx-auto max-w-6xl">

          {/* Section Header */}
          <div className="mx-auto max-w-2xl text-center">

            <p className="text-sm font-semibold tracking-[0.16em] text-[#00d09c]">
              EXPLORE VERODHA
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Everything to understand
              <br />
              <span className="text-[#00d09c]">
                the market better.
              </span>
            </h2>

            <p className="mt-5 leading-7 text-[#8c95a5]">
              Tools designed around learning, practicing and understanding
              your investment journey.
            </p>

          </div>

          {/* ================================
              FEATURE CARDS
          ================================= */}

          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-white/10 bg-[#101620] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#00d09c]/40"
                >

                  {/* Icon */}
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00d09c]/10 bg-[#00d09c]/10 text-[#00d09c]">
                    <Icon size={21} />
                  </div>

                  {/* Title */}
                  <h3 className="mt-6 text-lg font-semibold text-white">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-sm leading-7 text-[#8c95a5]">
                    {feature.description}
                  </p>

                  {/* Explore Button */}
                  <button
                    onClick={() => setSelectedFeature(feature)}
                    className="mt-6 flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#00d09c] transition-all duration-300 hover:text-[#00e6ad]"
                  >
                    Explore

                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>

                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* ================================
          FEATURE DETAILS MODAL
      ================================= */}

      {selectedFeature && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-6 backdrop-blur-sm"
          onClick={() => setSelectedFeature(null)}
        >

          {/* Modal */}
          <div
            className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-[#101620] p-7 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >

            {/* Close Button */}
            <button
              onClick={() => setSelectedFeature(null)}
              className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-white/5 text-[#8c95a5] transition-all duration-300 hover:bg-white/10 hover:text-white"
              aria-label="Close"
            >
              <X size={18} />
            </button>

            {/* Feature Icon */}
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00d09c]/10 bg-[#00d09c]/10 text-[#00d09c]">
              <selectedFeature.icon size={23} />
            </div>

            {/* Feature Title */}
            <h3 className="mt-6 pr-10 text-2xl font-bold text-white">
              {selectedFeature.title}
            </h3>

            {/* Feature Details */}
            <p className="mt-4 leading-7 text-[#8c95a5]">
              {selectedFeature.details}
            </p>

            {/* Feature Points */}
            <div className="mt-6 space-y-3">

              {selectedFeature.points.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-3"
                >

                  {/* Check */}
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00d09c]/10 text-xs text-[#00d09c]">
                    ✓
                  </div>

                  <span className="text-sm text-[#b1b8c5]">
                    {point}
                  </span>

                </div>
              ))}

            </div>

            {/* Close */}
            <button
              onClick={() => setSelectedFeature(null)}
              className="mt-7 w-full cursor-pointer rounded-lg bg-[#00d09c] px-5 py-3 text-sm font-semibold text-[#06100d] transition-all duration-300 hover:bg-[#00e6ad] hover:-translate-y-0.5"
            >
              Got it
            </button>

          </div>
        </div>
      )}
    </>
  );
}
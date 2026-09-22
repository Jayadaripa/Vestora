import React from "react";

import ProductHero from "./components/ProductHero";
import ProductPreview from "./components/ProductPreview";
import ProductStats from "./components/ProductStats";
import ProductFeatures from "./components/ProductFeatures";
import AIPortfolio from "./components/AIPortfolio";
import PaperTradingDemo from "./components/PaperTradingDemo";
import BacktestingPreview from "./components/BacktestingPreview";
import LearnVideos from "./components/LearnVideos";
import HowItWorks from "./components/HowItWorks";
import ProductCTA from "./components/ProductCTA";
import Footer from "../Footer";
import Navbar from "../Navbar";

export default function Products() {
  return (
    <main className="min-h-screen bg-[#080E14] text-[#F3F5F7]">
      <Navbar/>
      <ProductHero />
      <ProductPreview />
      <ProductStats />
      <ProductFeatures />
      <AIPortfolio />
      <PaperTradingDemo />
      <BacktestingPreview />
      {/* <LearnVideos /> */}
      <HowItWorks />
      <ProductCTA />
      <Footer/>
    </main>
  );
}
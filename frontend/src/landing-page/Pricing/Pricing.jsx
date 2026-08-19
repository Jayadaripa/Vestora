import React from "react";
import PricingHero from "./PricingHero";
import ProductPricing from "./ProductPricing";
import PricingPlans from "./PricingPlans";
import PricingComparison from "./PricingComparison";
import BrokerageCalculator from "./BrokerageCalculator";
import ChargeGuide from "./ChargeGuide";
import VerodhaTools from "./VerodhaTools";
import WhyVerodha from "./WhyVerodha";
import PricingFAQ from "./PricingFAQ";
import "./pricing.css";
import Navbar from "../Navbar";
import Footer from "../Footer";


const Pricing = () => {
  return (
    <main className="pricing-page">

      <Navbar/>

      <PricingHero />

      <ProductPricing />

      <PricingPlans />

      <PricingComparison />

      <BrokerageCalculator />

      <ChargeGuide />

      <VerodhaTools />

      <WhyVerodha />

      <PricingFAQ />

      <Footer/>

    </main>
  );
};

export default Pricing;
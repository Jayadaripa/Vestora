import React, { useState } from "react";

import Navbar from "../Navbar";
import Footer from "../Footer";

import SupportHero from "./components/SupportHero";
import HelpCategories from "./components/HelpCategories";
import FAQSection from "./components/FAQSection";
import ContactSupport from "./components/ContactSupport";
import SystemStatus from "./components/SystemStatus";
import Resources from "./components/Resources";
import AIAssistant from "./components/AIAssistant";

const Support = () => {
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-[#080b11] text-white">

      {/* Navbar */}
      <Navbar />

      <main>

        {/* Hero + Search */}
        <SupportHero
          search={search}
          setSearch={setSearch}
        />

        {/* Help Categories */}
        <HelpCategories
          setSearch={setSearch}
        />

        {/* FAQ */}
        <FAQSection
          search={search}
        />

        {/* Contact / Support Ticket */}
        <ContactSupport />

        {/* System Status */}
        <SystemStatus />

        {/* Helpful Resources */}
        <Resources />

        {/* Demo / Safety Notice */}
        <section className="px-6 py-10">

          <div className="max-w-4xl mx-auto">

            <div className="p-5 rounded-xl border border-white/5 bg-[#101620] text-center">

              <p className="text-xs md:text-sm text-[#697386] leading-6">
                <span className="text-[#00d09c] font-medium">
                  Important:
                </span>{" "}
                Vestora is a simulated trading platform designed
                for educational and demonstration purposes. It does
                not execute real trades or provide financial advice.
              </p>

            </div>

          </div>

        </section>

      </main>

      {/* Footer */}
      <Footer />

      {/* Floating AI Assistant */}
      <AIAssistant />

    </div>
  );
};

export default Support;
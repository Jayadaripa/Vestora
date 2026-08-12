import React from "react";

import AboutHero from "./AboutHero";
import OurStory from "./OurStory";
import Principles from "./Principles";
import Creator from "./Creator";
import WhyVerodha from "./WhyVerodha";
import AboutCTA from "./AboutCTA";

import "./About.css";
import Navbar from "../Navbar";
import Footer from "../Footer";

const About = () => {
  return (
    <main className="about-page">
        <Navbar/>

      <AboutHero />

      <OurStory />

      <Principles />

      <Creator />

      <WhyVerodha />

      <AboutCTA />
      <Footer/>

    </main>
  );
};

export default About;
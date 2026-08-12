import React from 'react'
import Features from './Features'
import Hero from './Hero'
import About from './About'
import Testimonials from './Testimonials'
import Pricing from './Pricing'
import FAQ from './FAQ'
import CTA from '../CTA'
import Navbar from '../Navbar'
import Footer from '../Footer'

const Homepage = () => {
  return (
   <>
   <Navbar/>
    <Hero/>
    <Features/>
    <About/>
    <Testimonials/>
    <Pricing/>
    <FAQ/>
    <CTA/>
    <Footer/>
    
   </>
  )
}

export default Homepage

import React from "react";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import Hero from "../components/landing/Hero";
import Services from "../components/landing/Services";
import About from "../components/landing/About";
import FeaturedVendors from "../components/landing/FeaturedVendors";
import Testimonials from "../components/landing/Testimonials";
import FAQ from "../components/landing/FAQ";
import Contact from "../components/landing/Contact";

const LandingPage = () => {
  return (
    <>
      <Navbar />

      <Hero />

      <Services />

      <About />

      <FeaturedVendors />

      <Testimonials />

      <FAQ />

      <Contact />

      <Footer />
    </>
  );
};

export default LandingPage;
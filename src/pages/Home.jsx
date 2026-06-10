import React from "react";
import Navbar from "../components/Navbar/Navbar";
import HeroBanner from "../components/HeroBanner/HeroBanner";
import JobSearchBanner from "../components/Jobcom/JobSearchBanner";
import JobHeroSection from "../components/Jobcom/JobHeroSection";
import Footer from "../components/Footer/Footer";
function Home() {
  return (
    <>
        <Navbar />
        <HeroBanner />
        <JobSearchBanner />
        <JobHeroSection />
        <Footer />
        
    
    </>
  );
}

export default Home;
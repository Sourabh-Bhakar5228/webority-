import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhoWeAre from "@/components/WhoWeAre";
import WhatWeOffer from "@/components/WhatWeOffer";
import BrightCommunities from "@/components/BrightCommunities";
import WhatnxtPrep from "@/components/WhatnxtPrep";
import UniversityExplorer from "@/components/UniversityExplorer";
import CommunitiesSection from "@/components/CommunitiesSection";
import Testimonial from "@/components/Testimonial";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhoWeAre />
      <WhatWeOffer />
      <BrightCommunities />
      <WhatnxtPrep />
      <UniversityExplorer />
      <CommunitiesSection />
      <Testimonial />
      <Footer />
    </>
  );
}

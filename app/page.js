"use client"
import HeroSection from "./homesection/HeroSection";
import USPComponent from "./homesection/UspComponent";
import Home3page from "./homesection/Home3page";
import TestimonialComponent from "./homesection/TestimonialComponent";



function Home() {
  return (
    <div>
      <HeroSection />
      <USPComponent />
      <Home3page />
      <TestimonialComponent />
    </div>
  );
}
export default Home;
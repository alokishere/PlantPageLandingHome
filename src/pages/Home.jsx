import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/sections/Hero";
import OurTrendy from "../components/sections/OurTrendy";

const Home = () => {
  return (
    <div
      className="h-[280vh] w-screen bg-cover bg-bottom bg-no-repeat"
      style={{ backgroundImage: "url('/assets/BG-images.png')" }}
    >
      <Navbar />
      <Hero />
      <OurTrendy/>
    </div>
  );
};

export default Home;

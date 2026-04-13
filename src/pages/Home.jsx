import React, { Suspense } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/sections/Hero";
import OurTrendy from "../components/sections/OurTrendy";

const TopSelling = React.lazy(
  () => import("../components/sections/TopSelling"),
);
const CustomerReview = React.lazy(
  () => import("../components/sections/CustomerReview"),
);
const OurBestO2 = React.lazy(() => import("../components/sections/OurBestO2"));
const Footer = React.lazy(() => import("../components/Footer"));

const Home = () => {
  return (
    <div
      className="h-[250vh] w-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/assets/BG-images.png')" }}
    >
      <Navbar />
      <Hero />
      <OurTrendy />

      <Suspense
        fallback={
          <div className="h-40 flex items-center justify-center text-white">
            Loading...
          </div>
        }
      >
        <TopSelling />
        <CustomerReview />
        <OurBestO2 />
        <Footer />
      </Suspense>
    </div>
  );
};

export default Home;

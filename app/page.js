"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import FiveHouses from "./components/FiveHouses";
import FeaturedCampaign from "./components/FeaturedCampaign";
import BrandStory from "./components/BrandStory";
import Footer from "./components/Footer";

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("ALL");

  return (
    <div className="hack-page-shell">
      <Navbar />
      <Hero />
      <Products activeFilter={activeFilter} onFilterChange={setActiveFilter} />
      <FiveHouses onSelectHouse={(houseKey) => setActiveFilter(houseKey)} />
      <FeaturedCampaign />
      <BrandStory />
      <Footer />
    </div>
  );
}

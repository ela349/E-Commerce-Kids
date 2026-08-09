import React from "react";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <section className="mt-0">

      <div className="border border-gray-400 flex flex-col sm:flex-row">

        {/* Left - Hero Content */}
        <div className="w-full sm:w-[45%] flex items-center justify-center px-6 py-12 sm:py-0">
          <div className="text-center">

            <p className="text-sm sm:text-base font-medium mb-3">
              OUR BEST SELLERS
            </p>

            <h1 className="prata-regular text-1xl sm:text-3xl md:text-4xl font-medium mb-6">
              LATEST ARRIVAL
            </h1>

            <button className="text-sm border-b border-black pb-1 hover:opacity-60 transition">
              SHOP NOW
            </button>

          </div>
        </div>

        {/* Right - Bigger Hero Image */}
        <div className="w-full sm:w-[55%]">
          <img
            src={assets.hero_img}
            alt="Latest Arrival"
            className="w-full h-full object-cover"
          />
        </div>

      </div>

    </section>
  );
};

export default Hero;

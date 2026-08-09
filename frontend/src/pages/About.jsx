import React from "react";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <div >

      {/* ================= HEADER ================= */}
       
      <div className="text-center mb-4">

        <h1 className="text-3xl font-medium tracking-wide border-t pt-10">
          ABOUT US
        </h1>
        
        <p className="text-sm text-gray-500 mt-3">
          Discover who we are and what we stand for.
        </p>
       
      </div>

      {/* ================= ABOUT SECTION ================= */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}

        <div >

          <p className="text-sm tracking-widest text-gray-500 mb-4">
            OUR STORY
          </p>

          <h2 className="text-2xl font-medium mb-6">
            About Us
          </h2>

          <p className="text-gray-600 text-sm leading-7 mb-5">
            We believe that fashion should be stylish, comfortable,
            and accessible to everyone. Our collection is carefully
            selected to bring you quality clothing that fits naturally
            into your everyday lifestyle.
          </p>

          <p className="text-gray-600 text-sm leading-7">
            From everyday essentials to timeless pieces, we focus on
            offering products that combine modern style with quality
            and comfort. Every item is selected with our customers
            in mind.
          </p>

        </div>


        {/* RIGHT IMAGE */}

        <div className="overflow-hidden">

          <img
            src={assets.about_img}
            alt="About us"
            className="w-full h-[450px] object-cover"
          />

        </div>

      </div>


      {/* ================= OUR MISSION ================= */}

      <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* IMAGE / VISUAL */}

        <div className="bg-gray-100 min-h-[300px] flex items-center justify-center order-2 md:order-1">

          <div className="text-center px-10">

            <p className="text-4xl font-light mb-3">
              STYLE
            </p>

            <p className="text-sm tracking-[0.3em] text-gray-500">
              QUALITY • COMFORT • CONFIDENCE
            </p>

          </div>

        </div>


        {/* MISSION */}

        <div className="order-1 md:order-2">

          <p className="text-sm tracking-widest text-gray-500 mb-4">
            WHAT DRIVES US
          </p>

          <h2 className="text-2xl font-medium mb-6">
            Our Mission
          </h2>

          <p className="text-gray-600 text-sm leading-7 mb-5">
            Our mission is to make shopping simple, enjoyable, and
            reliable by bringing together thoughtfully selected
            fashion pieces in one place.
          </p>

          <p className="text-gray-600 text-sm leading-7">
            We are committed to providing a seamless shopping
            experience, dependable customer service, and products
            that our customers can feel confident wearing.
          </p>

        </div>

      </div>


      {/* ================= WHY CHOOSE US ================= */}

      <div className="mt-24 mb-16">

        <div className="text-center mb-10">

          <h2 className="text-2xl font-medium">
            <b> Why Choose Us</b>
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Designed around what matters to you.
          </p>

        </div>


        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

          {/* QUALITY */}

          <div className="border border-gray-200 p-8 text-center">

            <h3 className="font-medium mb-3">
              <b>Quality</b>
            </h3>

            <p className="text-sm text-gray-500 leading-6">
              We carefully select products with quality,
              comfort, and everyday wear in mind.
            </p>

          </div>


          {/* CUSTOMER FIRST */}

          <div className="border border-gray-200 p-8 text-center">

            <h3 className="font-medium mb-3">
              <b>Customer First </b>
            </h3>

            <p className="text-sm text-gray-500 leading-6">
              Your satisfaction matters to us. We aim to
              make every shopping experience smooth.
            </p>

          </div>


          {/* EASY SHOPPING */}

          <div className="border border-gray-200 p-8 text-center">

            <h3 className="font-medium mb-3">
              <b>Easy Shopping</b>
            </h3>

            <p className="text-sm text-gray-500 leading-6">
              Explore our collection and find your favorites
              with a simple and convenient experience.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default About;
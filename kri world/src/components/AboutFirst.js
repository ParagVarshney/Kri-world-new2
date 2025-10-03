// AboutUs.jsx
import React from "react";

const AboutFirst = () => {
  return (
    <section className="bg-[#f7efe7] py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-center text-gray-900 mb-12">
          About Us
        </h1>

        {/* Content */}
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-8">
          {/* Left Image */}
          <div className="w-full md:w-1/4 flex justify-center md:justify-start">
            <img
              src="https://kriworld.com/assets/img/fresh-images/img-5.png"
              alt="Working woman"
              className="w-64 md:w-full object-cover rounded-lg"
            />
          </div>

          {/* Text */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
              We Offer Business Solutions That Ensure Your Success
            </h2>
            <p className="text-gray-700 text-lg md:text-2xl">
              Welcome to Kriworld, your dedicated partner in navigating the dynamic world
              of digital marketing. Founded with a vision to empower businesses globally,
              we specialize in delivering innovative and results-driven digital marketing
              solutions tailored to meet your unique needs.
            </p>
          </div>

          {/* Right Image */}
          <div className="w-full md:w-1/4 flex justify-center md:justify-end">
            <img
              src="https://kriworld.com/assets/img/fresh-images/img-6.png"
              alt="Working woman"
              className="w-48  md:w-full object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutFirst;

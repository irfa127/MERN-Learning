import React from "react";

const CareSection = () => {
  return (
    <section className="w-full bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Image */}
        <div>
          <img
            src="/care-image.jpg" // 👉 replace with your image path
            alt="Care"
            className="rounded-2xl shadow-md w-full"
          />
        </div>

        {/* Right Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
            Compassionate Care at Your Fingertips
          </h2>

          <p className="text-gray-600 mb-6 leading-relaxed">
            Founded on the principles of dignity and health, ElderConnect bridges
            the gap between seniors and professional healthcare services. We
            believe every elder deserves personalized attention and a vibrant
            community.
          </p>

          <button className="px-6 py-3 border border-green-500 text-green-600 rounded-md hover:bg-green-50 transition">
            Learn More About Us
          </button>
        </div>

      </div>
    </section>
  );
};

export default CareSection;
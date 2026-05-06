import React from "react";

const Header = () => {
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-green-500 text-2xl">❤</span>
          <h1 className="text-xl font-semibold text-green-600">
            ElderConnect
          </h1>
        </div>

        {/* Nav Links */}
        <nav>
          <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
            <li className="cursor-pointer hover:text-green-600">Home</li>
            <li className="cursor-pointer hover:text-green-600">About</li>
            <li className="cursor-pointer hover:text-green-600">Services</li>
            <li className="cursor-pointer hover:text-green-600">Care Tips</li>
            <li className="cursor-pointer hover:text-green-600">Contact</li>
          </ul>
        </nav>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 border border-green-500 text-green-600 rounded-md hover:bg-green-50 transition">
            Login
          </button>
          <button className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition">
            Sign Up
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;
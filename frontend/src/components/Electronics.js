import React from "react";
import Navbar from "../components/Navbar";

const Electronics = () => {
  return (
    <div>
      <Navbar />

      <div className="text-center p-8">
        <h1 className="text-4xl mb-4">📱 Electronics Section</h1>
        <p className="text-lg text-gray-600 mb-8">Latest gadgets and electronic devices</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8 max-w-6xl mx-auto">
          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Smartphones</h3>
            <p className="text-gray-600">Latest smartphones and mobile devices</p>
          </div>

          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Laptops & Computers</h3>
            <p className="text-gray-600">Powerful laptops and desktop computers</p>
          </div>

          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Audio Devices</h3>
            <p className="text-gray-600">Headphones, speakers and audio equipment</p>
          </div>

          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Accessories</h3>
            <p className="text-gray-600">Cables, chargers and other accessories</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Electronics;

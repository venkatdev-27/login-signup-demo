import React from "react";
import Navbar from "../components/Navbar";

const Clothes = () => {
  return (
    <div>
      <Navbar />

      <div className="text-center p-8">
        <h1 className="text-4xl mb-4">👕 Clothes Section</h1>
        <p className="text-lg text-gray-600 mb-8">Discover the latest fashion trends and clothing items</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8 max-w-6xl mx-auto">
          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">T-Shirts</h3>
            <p className="text-gray-600">Casual and comfortable t-shirts for everyday wear</p>
          </div>

          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Jeans</h3>
            <p className="text-gray-600">Classic denim jeans in various styles and fits</p>
          </div>

          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Dresses</h3>
            <p className="text-gray-600">Elegant dresses for special occasions</p>
          </div>

          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Jackets</h3>
            <p className="text-gray-600">Stylish jackets for all seasons</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Clothes;

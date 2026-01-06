import React from "react";
import Navbar from "../components/Navbar";

const Grocery = () => {
  return (
    <div>
      <Navbar />

      <div className="text-center p-8">
        <h1 className="text-4xl mb-4">🛒 Grocery Section</h1>
        <p className="text-lg text-gray-600 mb-8">Fresh groceries and daily essentials for your home</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8 max-w-6xl mx-auto">
          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Fruits & Vegetables</h3>
            <p className="text-gray-600">Fresh seasonal fruits and vegetables</p>
          </div>

          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Dairy Products</h3>
            <p className="text-gray-600">Milk, cheese, yogurt and other dairy items</p>
          </div>

          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Beverages</h3>
            <p className="text-gray-600">Refreshing drinks and beverages</p>
          </div>

          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Snacks</h3>
            <p className="text-gray-600">Delicious snacks and munchies</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Grocery;

import React from "react";
import Navbar from "../components/Navbar";

const Bakery = () => {
  return (
    <div>
      <Navbar />

      <div className="text-center p-8">
        <h1 className="text-4xl mb-4">🍞 Bakery Section</h1>
        <p className="text-lg text-gray-600 mb-8">Freshly baked goods and delicious pastries</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8 max-w-6xl mx-auto">
          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Bread & Rolls</h3>
            <p className="text-gray-600">Freshly baked bread and various types of rolls</p>
          </div>

          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Cakes & Pastries</h3>
            <p className="text-gray-600">Delicious cakes, pastries and desserts</p>
          </div>

          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Cookies & Biscuits</h3>
            <p className="text-gray-600">Homemade cookies and crispy biscuits</p>
          </div>

          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Pies & Tarts</h3>
            <p className="text-gray-600">Sweet and savory pies and tarts</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bakery;

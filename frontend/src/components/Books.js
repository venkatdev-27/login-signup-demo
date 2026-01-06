import React from "react";
import Navbar from "../components/Navbar";

const Books = () => {
  return (
    <div>
      <Navbar />

      <div className="text-center p-8">
        <h1 className="text-4xl mb-4">📚 Books Section</h1>
        <p className="text-lg text-gray-600 mb-8">Explore knowledge and imagination through books</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8 max-w-6xl mx-auto">
          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Fiction</h3>
            <p className="text-gray-600">Novels, stories and fictional works</p>
          </div>

          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Non-Fiction</h3>
            <p className="text-gray-600">Biographies, memoirs and factual books</p>
          </div>

          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Academic</h3>
            <p className="text-gray-600">Textbooks and educational materials</p>
          </div>

          <div className="border border-gray-300 rounded-lg p-4 text-center">
            <h3 className="text-xl font-semibold mb-2">Children's Books</h3>
            <p className="text-gray-600">Books for young readers and kids</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Books;

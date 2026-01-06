import React from "react";
import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";

const Home = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  return (
    <div>
      <Navbar />

      <div className="text-center mt-12">
        <h1 className="text-4xl mb-4">Welcome to Home Page 🎉</h1>
        <p className="text-lg text-gray-700 mb-6">
          Welcome to our online store!
        </p>

        {!isAuthenticated ? (
          <p>Please log in to view your profile.</p>
        ) : (
          <div className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto mt-8">
            <h2 className="text-2xl mb-4 text-gray-800">User Profile</h2>

            <div className="text-left">
              <p className="mb-2">
                <strong>Name:</strong> {user?.name}
              </p>
              <p className="mb-2">
                <strong>Email:</strong> {user?.email}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;

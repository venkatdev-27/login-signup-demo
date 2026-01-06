import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      await axios.post("http://localhost:5000/api/auth/signup", form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-400 to-blue-600">
      <form
        className="w-96 bg-white p-8 rounded-lg shadow-xl"
        onSubmit={handleSubmit}
      >
        <h2 className="text-center mb-5 text-gray-800 text-xl font-bold">
          Signup
        </h2>

        <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Name</label>
        <input id="name" type="text" name="name" placeholder="Enter your full name" value={form.name} onChange={handleChange} required className="w-full p-3 mb-4 border-2 border-gray-400 rounded focus:border-gray-600 transition duration-200"/>

        <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">Email</label>
        <input id="email" type="email" name="email" placeholder="Enter your email address" value={form.email} onChange={handleChange} required className="w-full p-3 mb-4 border-2 border-gray-400 rounded focus:border-gray-600 transition duration-200"/>

        <label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">Password</label>
        <input id="password" type="password" name="password" placeholder="Enter your password" value={form.password} onChange={handleChange} required className="w-full p-3 mb-4 border-2 border-gray-400 rounded focus:border-gray-600 transition duration-200" />

        <label htmlFor="confirmPassword" className="block text-gray-700 text-sm font-bold mb-2">Confirm Password</label>
        <input id="confirmPassword" type="password" name="confirmPassword" placeholder="Confirm your password" value={form.confirmPassword} onChange={handleChange} required className="w-full p-3 mb-4 border-2 border-gray-400 rounded focus:border-gray-600 transition duration-200" />

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        <button  type="submit"  disabled={loading} className="w-full p-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-200" >
          {loading ? "Signing up..." : "Signup"}
        </button>

        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/" className="text-blue-600 font-bold hover:text-blue-800 transition duration-200">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;

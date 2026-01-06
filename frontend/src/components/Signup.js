import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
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

    if (!form.name || !form.email || !form.password) {
      setError("All fields are required");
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
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-500 to-purple-600">
      <form
        className="w-96 bg-white p-8 rounded-lg shadow-xl"
        onSubmit={handleSubmit}
      >
        <h2 className="text-center mb-5 text-gray-800 text-xl font-bold">
          Signup
        </h2>

        <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Name</label>
        <input id="name" type="text" name="name" value={form.name} onChange={handleChange} required className="w-full p-3 mb-4 border rounded"/>

        <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">Email</label>
        <input id="email" type="email" name="email" value={form.email} onChange={handleChange} required className="w-full p-3 mb-4 border rounded"/>

        <label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">Password</label>
        <input id="password" type="password" name="password" value={form.password} onChange={handleChange} required className="w-full p-3 mb-4 border rounded" />

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        <button  type="submit"  disabled={loading} className="w-full p-3 bg-blue-500 text-white rounded" >
          {loading ? "Signing up..." : "Signup"}
        </button>

        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/" className="text-blue-500 font-bold">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;

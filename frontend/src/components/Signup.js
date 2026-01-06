import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";   // ✅ IMPORT API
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
      await API.post("/auth/signup", {
        name: form.name,
        email: form.email,
        password: form.password,
      });

      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-400 to-blue-600">
      <form className="w-96 bg-white p-8 rounded-lg shadow-xl" onSubmit={handleSubmit}>
        <h2 className="text-center mb-5 text-xl font-bold">Signup</h2>

        <input name="name" placeholder="Name" onChange={handleChange} className="w-full p-3 mb-3 border" />
        <input name="email" placeholder="Email" onChange={handleChange} className="w-full p-3 mb-3 border" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full p-3 mb-3 border" />
        <input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} className="w-full p-3 mb-3 border" />

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button disabled={loading} className="w-full p-3 bg-blue-600 text-white">
          {loading ? "Signing up..." : "Signup"}
        </button>

        <p className="text-center mt-4">
          Already have an account? <Link to="/" className="text-blue-600">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;

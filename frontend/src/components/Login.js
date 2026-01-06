import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setUser } from "../index"; 
import "../App.css";


function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);

  
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/home");
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      localStorage.setItem("token", res.data.token);

      dispatch(setUser(res.data.user));
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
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
          Login
        </h2>

        <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">Email</label>
        <input id="email" type="email" name="email" value={form.email} onChange={handleChange} required className="w-full p-3 mb-4 border rounded" />

        <label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">Password</label>
        <input id="password" type="password" name="password" value={form.password} onChange={handleChange} required className="w-full p-3 mb-4 border rounded"/>

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        <button  type="submit" disabled={loading}  className="w-full p-3 bg-blue-500 text-white rounded"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center mt-4 text-sm">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-500 font-bold">
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;

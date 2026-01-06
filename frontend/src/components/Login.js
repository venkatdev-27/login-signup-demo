import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import API from "../api";   // ✅ IMPORT API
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
    if (isAuthenticated) navigate("/home");
  }, [isAuthenticated, navigate]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
      dispatch(setUser(res.data.user));

      navigate("/home");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-400 to-blue-600">
      <form className="w-96 bg-white p-8 rounded-lg shadow-xl" onSubmit={handleSubmit}>
        <h2 className="text-center mb-5 text-xl font-bold">Login</h2>

        <input name="email" placeholder="Email" onChange={handleChange} className="w-full p-3 mb-3 border" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full p-3 mb-3 border" />

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button disabled={loading} className="w-full p-3 bg-blue-600 text-white">
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center mt-4">
          Don’t have an account? <Link to="/signup" className="text-blue-600">Signup</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;

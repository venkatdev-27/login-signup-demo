import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Home from "./components/Home";
import Clothes from "./components/Clothes";
import Grocery from "./components/Grocery";
import Bakery from "./components/Bakery";
import Electronics from "./components/Electronics";
import Books from "./components/Books";

import "./App.css";

// Action Types



const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  return isAuthenticated ? children : <Navigate to="/" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/clothes" element={<ProtectedRoute><Clothes /></ProtectedRoute>} />
        <Route path="/grocery" element={<ProtectedRoute><Grocery /></ProtectedRoute>} />
        <Route path="/bakery" element={<ProtectedRoute><Bakery /></ProtectedRoute>} />
        <Route path="/electronics" element={<ProtectedRoute><Electronics /></ProtectedRoute>} />
        <Route path="/books" element={<ProtectedRoute><Books /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

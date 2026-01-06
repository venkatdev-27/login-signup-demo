import axios from "axios";

const API = axios.create({
  baseURL: "https://login-signup-demo.onrender.com/api",
});

export default API;

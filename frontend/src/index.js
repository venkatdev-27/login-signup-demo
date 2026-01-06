import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import { Provider, useDispatch } from "react-redux";
import { legacy_createStore as createStore, combineReducers } from "redux";
import axios from "axios";

import App from "./App";
import "./index.css";

const authInitialState = {
  user: null,
  isAuthenticated: false,
};

const SET_USER = "SET_USER";
const LOGOUT = "LOGOUT";

const authReducer = (state = authInitialState, action) => {
  switch (action.type) {
    case SET_USER:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
      };

    case LOGOUT:
      return authInitialState;

    default:
      return state;
  }
};

const rootReducer = combineReducers({
  auth: authReducer,
});

const store = createStore(rootReducer);

export const setUser = (user) => ({
  type: SET_USER,
  payload: user,
});

export const logout = () => ({
  type: LOGOUT,
});


const AutoLogin = ({ children }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios
      .get("http://localhost:5000/api/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        dispatch(setUser(res.data));
      })
      .catch(() => {
        localStorage.removeItem("token");
      });
  }, [dispatch]);

  return children;
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <AutoLogin>
        <App />
      </AutoLogin>
    </Provider>
  </React.StrictMode>
);

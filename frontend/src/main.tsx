import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import App from "./App";
import "./styles.css";

const storedTheme = window.localStorage.getItem("wifi-theme");
const initialTheme = storedTheme === "dark" ? "dark" : "light";
const Router = import.meta.env.VITE_DEMO_MODE === "true" ? HashRouter : BrowserRouter;

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Router>
      <App initialMode={initialTheme} />
    </Router>
  </React.StrictMode>
);

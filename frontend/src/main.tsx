import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles.css";

const storedTheme = window.localStorage.getItem("wifi-theme");
const initialTheme = storedTheme === "dark" ? "dark" : "light";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App initialMode={initialTheme} />
    </BrowserRouter>
  </React.StrictMode>
);

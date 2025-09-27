import React from "react";
import ReactDOM from "react-dom/client";

// ✅ Main App component
import App from "./App.jsx";

// ✅ Routing support
import { BrowserRouter } from "react-router-dom";

// ✅ Toast notifications
import { Toaster } from "react-hot-toast";

// ✅ Global styles
import "./index.css";

// ✅ Mount root
const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <BrowserRouter>
      <Toaster position="top-right" />
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

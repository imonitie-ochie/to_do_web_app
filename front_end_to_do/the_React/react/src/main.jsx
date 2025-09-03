// src/main.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { UserProvider } from "./context/UserContext.jsx"; // <-- exact case & path
import {BrowserRouter } from "react-router-dom"

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
  // <BrowserRouter >
    <UserProvider>
      <App />
    </UserProvider>
    </BrowserRouter >
  </React.StrictMode>
);

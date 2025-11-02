import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import router from "./router";
import "./index.css";
import backgroundImage from "./assets/photo_2025-11-01_21-04-14.jpg";

// Set background image
document.body.style.backgroundImage = `url(${backgroundImage})`;

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
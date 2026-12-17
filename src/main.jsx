import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AdminDataProvider } from "./context/AdminDataContext";
import { LanguageProvider } from "./context/LanguageContext";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AdminDataProvider>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </AdminDataProvider>
    </BrowserRouter>
  </React.StrictMode>
);
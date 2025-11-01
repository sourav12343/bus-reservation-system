import React from "react";
import ReactDOM from "react-dom/client";
import WorldBankApp from "./WorldBankApp";
import "./bank-styles.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <WorldBankApp />
  </React.StrictMode>
);

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import { FunFactsProvider } from "./context/FunFactsContext";
import "./styles/global.css";
import "./styles/bookshelf.css";
import "./styles/pages.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ThemeProvider>
        <FunFactsProvider>
          <App />
        </FunFactsProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);

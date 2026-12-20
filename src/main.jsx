import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "./styles/tokens.css";
import "./styles/components.css";
import "./styles/layout.css";
import App from "./App.jsx";
import RoleProvider from "./RoleProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <RoleProvider>
        <App />
      </RoleProvider>
    </HashRouter>
  </StrictMode>
);
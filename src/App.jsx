import { Route, Routes } from "react-router-dom";
import { Button } from "./components/ui.jsx";
import DesignSystem from "./pages/DesignSystem.jsx";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch { /* ignore */ }
}

export default function App() {
  return (
    <>
      <div style={{ display: "flex", justifyContent: "flex-end", padding: "var(--sp-3) var(--sp-4)" }}>
        <Button variant="secondary" size="sm" onClick={toggleTheme}>Toggle theme</Button>
      </div>
      <Routes>
        <Route path="*" element={<DesignSystem />} />
      </Routes>
    </>
  );
}
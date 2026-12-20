import { NavLink, Outlet } from "react-router-dom";
import { Button } from "./ui.jsx";
import { useRole } from "../role-context.js";
import { MODULES, ROLES } from "../config.js";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch { /* ignore */ }
}

export default function Shell() {
  const { roleId, setRoleId, modules } = useRole();
  const visible = MODULES.filter((m) => modules.includes(m.id));

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="sidebar__brand">Hub</div>

        <label className="sidebar__role">
          Viewing as
          <select className="input" value={roleId} onChange={(e) => setRoleId(e.target.value)}>
            {Object.entries(ROLES).map(([id, r]) => (
              <option key={id} value={id}>{r.label}</option>
            ))}
          </select>
        </label>

        <nav className="nav" aria-label="Main">
          <NavLink to="/" end className="nav__link">Home</NavLink>
          {visible.map((m) => (
            <NavLink key={m.id} to={m.path} className="nav__link">{m.label}</NavLink>
          ))}
          <div className="nav__divider" />
          <NavLink to="/design-system" className="nav__link">Design system</NavLink>
        </nav>

        <Button variant="secondary" size="sm" onClick={toggleTheme}>Theme</Button>
      </aside>

      <main className="shell__main">
        <Outlet />
      </main>
    </div>
  );
}
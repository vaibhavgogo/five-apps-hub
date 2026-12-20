import { useMemo, useState } from "react";
import { RoleContext } from "./role-context.js";
import { ROLES } from "./config.js";

function initialRole() {
  try {
    const saved = localStorage.getItem("role");
    if (saved && ROLES[saved]) return saved;
  } catch { /* ignore */ }
  return "admin";
}

export default function RoleProvider({ children }) {
  const [roleId, setRole] = useState(initialRole);

  const value = useMemo(
    () => ({
      roleId,
      modules: ROLES[roleId].modules,
      setRoleId: (id) => {
        setRole(id);
        try { localStorage.setItem("role", id); } catch { /* ignore */ }
      },
    }),
    [roleId]
  );

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
}
export const MODULES = [
  { id: "projects", label: "Projects", path: "/projects" },
  { id: "clients", label: "Clients", path: "/clients" },
  { id: "finance", label: "Finance", path: "/finance" },
  { id: "hiring", label: "Hiring", path: "/hiring" },
  { id: "sales", label: "Sales", path: "/sales" },
];

const ALL = MODULES.map((m) => m.id);

// Navigation is built from this. Add a role here and it appears in the switcher.
export const ROLES = {
  admin: { label: "Admin · all five", modules: ALL },
  editor: { label: "Editor · Projects + Clients", modules: ["projects", "clients"] },
  finance: { label: "Finance lead · Finance + Clients", modules: ["finance", "clients"] },
};
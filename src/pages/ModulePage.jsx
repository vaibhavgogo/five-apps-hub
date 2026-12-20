import { Card, Table, TableRow } from "../components/ui.jsx";
import NoAccess from "../components/NoAccess.jsx";
import { useRole } from "../role-context.js";
import { MODULES } from "../config.js";
import { ALL_ITEMS, byDue, clientById, fmtDate, isOverdue } from "../data.js";

export default function ModulePage({ moduleId }) {
  const { modules } = useRole();
  const mod = MODULES.find((m) => m.id === moduleId);
  if (!modules.includes(moduleId)) return <NoAccess name={mod.label} />;

  const rows = ALL_ITEMS.filter((i) => i.module === moduleId).sort(byDue);

  return (
    <div className="page">
      <header>
        <h1>{mod.label}</h1>
        <p className="page__sub">{rows.length} items across all clients</p>
      </header>
      <Card>
        <Table columns={["Item", "Status", "Waiting on", "Due"]}>
          {rows.map((i) => (
            <TableRow
              key={i.id}
              title={i.title}
              meta={[clientById(i.clientId).name, i.extra].filter(Boolean).join(" · ")}
              status={i.status}
              statusTone={i.tone}
              waitingOn={i.waitingOn}
              due={fmtDate(i.due)}
              overdue={isOverdue(i)}
            />
          ))}
        </Table>
      </Card>
    </div>
  );
}
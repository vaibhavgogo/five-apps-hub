import { useState } from "react";
import { Alert, Card, EmptyState, Table, TableRow, Tabs } from "../components/ui.jsx";
import { useRole } from "../role-context.js";
import { MODULES } from "../config.js";
import { ALL_ITEMS, CLIENTS, MESSAGES, TODAY, clientById, daysUntil, fmtDate, isOverdue } from "../data.js";

const SOON_DAYS = 3; // "needs attention" = overdue, or due within the next 3 days
const moduleLabel = (id) => MODULES.find((m) => m.id === id).label;

function buildAttention(modules) {
  const list = ALL_ITEMS
    .filter((i) => modules.includes(i.module) && i.waitingOn && daysUntil(i.due) <= SOON_DAYS)
    .map((i) => ({
      key: i.id,
      to: `/clients/${i.clientId}`,
      title: i.title,
      module: moduleLabel(i.module),
      meta: clientById(i.clientId).name,
      status: i.status,
      tone: i.tone,
      waitingOn: i.waitingOn,
      due: i.due,
      overdue: isOverdue(i),
    }));

  // Clients: a client message we haven't replied to is waiting on us.
  if (modules.includes("clients")) {
    for (const c of CLIENTS) {
      const thread = MESSAGES.filter((m) => m.clientId === c.id);
      const last = thread[thread.length - 1];
      if (last && last.from === "client") {
        list.push({
          key: `msg-${last.id}`,
          to: `/clients/${c.id}`,
          title: `Reply to ${c.contact}`,
          module: "Clients",
          meta: c.name,
          status: "Unanswered",
          tone: "warning",
          waitingOn: "us",
          due: last.at.slice(0, 10),
          overdue: false,
        });
      }
    }
  }

  return list.sort((a, b) => Number(b.overdue) - Number(a.overdue) || a.due.localeCompare(b.due));
}

export default function Home() {
  const { modules } = useRole();
  const [tab, setTab] = useState("all");

  const all = buildAttention(modules);
  const onUs = all.filter((i) => i.waitingOn === "us");
  const onClient = all.filter((i) => i.waitingOn === "client");
  const overdue = all.filter((i) => i.overdue);
  const shown = tab === "us" ? onUs : tab === "client" ? onClient : all;

  return (
    <div className="page">
      <header>
        <h1>Needs your attention today</h1>
        <p className="page__sub">
          {fmtDate(TODAY)} · {all.length} items across {modules.length} parts of the app
        </p>
      </header>

      {overdue.length > 0 && (
        <Alert tone="danger" title={`${overdue.length} overdue`}>
          These are past their due date. They are listed first.
        </Alert>
      )}

      <Card>
        <Tabs
          value={tab}
          onChange={setTab}
          tabs={[
            { id: "all", label: "All", count: all.length },
            { id: "us", label: "Waiting on us", count: onUs.length },
            { id: "client", label: "Waiting on client", count: onClient.length },
          ]}
        />
        {shown.length === 0 ? (
          <EmptyState title="You're all caught up">Nothing needs your attention here today.</EmptyState>
        ) : (
          <Table columns={["Item", "Status", "Waiting on", "Due"]}>
            {shown.map((i) => (
              <TableRow
                key={i.key}
                to={i.to}
                title={i.title}
                module={i.module}
                meta={i.meta}
                status={i.status}
                statusTone={i.tone}
                waitingOn={i.waitingOn}
                due={fmtDate(i.due)}
                overdue={i.overdue}
              />
            ))}
          </Table>
        )}
      </Card>
    </div>
  );
}
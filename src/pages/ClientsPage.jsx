import { Link } from "react-router-dom";
import { Card, StatusTag } from "../components/ui.jsx";
import NoAccess from "../components/NoAccess.jsx";
import { useRole } from "../role-context.js";
import { ALL_ITEMS, CLIENTS } from "../data.js";

export default function ClientsPage() {
  const { modules } = useRole();
  if (!modules.includes("clients")) return <NoAccess name="Clients" />;

  // Counts only include modules this role can see.
  const visibleItems = ALL_ITEMS.filter((i) => modules.includes(i.module));

  return (
    <div className="page">
      <header>
        <h1>Clients</h1>
        <p className="page__sub">Open a client to get ready for a call.</p>
      </header>
      <div className="client-grid">
        {CLIENTS.map((c) => {
          const onClient = visibleItems.filter((i) => i.clientId === c.id && i.waitingOn === "client").length;
          const onUs = visibleItems.filter((i) => i.clientId === c.id && i.waitingOn === "us").length;
          return (
            <Card
              key={c.id}
              title={c.name}
              action={<Link className="btn btn--secondary btn--sm" to={`/clients/${c.id}`}>Call page</Link>}
            >
              <p className="row__meta">{c.contact} · next call {c.callAt}</p>
              <div className="client-card__stats">
                <StatusTag tone="warning">{onClient} waiting on client</StatusTag>
                <StatusTag tone="info">{onUs} waiting on us</StatusTag>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
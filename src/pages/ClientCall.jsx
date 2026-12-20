import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Card, EmptyState, StatusTag, Table, TableRow, Tabs } from "../components/ui.jsx";
import NoAccess from "../components/NoAccess.jsx";
import { useRole } from "../role-context.js";
import { MODULES } from "../config.js";
import { ALL_ITEMS, MESSAGES, byDue, clientById, fmtDate, fmtDateTime, isOverdue } from "../data.js";

const moduleLabel = (id) => MODULES.find((m) => m.id === id).label;

function ItemList({ items, empty }) {
  if (items.length === 0) return <p className="row__meta">{empty}</p>;
  return (
    <ul className="call-list">
      {items.map((i) => {
        const late = isOverdue(i);
        return (
          <li key={i.id} className="call-list__item">
            <div>
              <div className="row__title">{i.title}</div>
              <div className="row__meta">{moduleLabel(i.module)} · {i.status}</div>
            </div>
            <span className={late ? "row__due--overdue" : "row__meta"}>
              {late ? "Overdue · " : "Due "}{fmtDate(i.due)}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export default function ClientCall() {
  const { clientId } = useParams();
  const { modules } = useRole();
  const [tab, setTab] = useState("messages");

  if (!modules.includes("clients")) return <NoAccess name="Clients" />;

  const client = clientById(clientId);
  if (!client) {
    return (
      <div className="page">
        <EmptyState
          title="Client not found"
          action={<Link className="btn btn--secondary btn--md" to="/clients">Back to Clients</Link>}
        >
          We couldn't find that client.
        </EmptyState>
      </div>
    );
  }

  const items = ALL_ITEMS.filter((i) => i.clientId === client.id && modules.includes(i.module)).sort(byDue);
  const waitingClient = items.filter((i) => i.waitingOn === "client");
  const waitingUs = items.filter((i) => i.waitingOn === "us");

  const thread = MESSAGES.filter((m) => m.clientId === client.id);
  const lastMessage = thread[thread.length - 1];
  const lastFromClient = [...thread].reverse().find((m) => m.from === "client");
  const weRepliedSince = lastFromClient && lastMessage !== lastFromClient;

  const tabs = [
    { id: "messages", label: "Messages", count: thread.length },
    ...MODULES.filter((m) => m.id !== "clients" && modules.includes(m.id)).map((m) => ({
      id: m.id,
      label: m.label,
      count: items.filter((i) => i.module === m.id).length,
    })),
  ];
  const active = tabs.some((t) => t.id === tab) ? tab : "messages";
  const firstName = client.contact.split(" ")[0];

  return (
    <div className="page">
      <header className="call-head">
        <div>
          <Link className="row__meta" to="/clients">← Clients</Link>
          <h1>{client.name}</h1>
          <p className="page__sub">{client.contact} · call {client.callAt}</p>
        </div>
      </header>

      {/* 1. The last thing the client said: always first, no scrolling */}
      <Card
        tone="info"
        title={lastFromClient ? `Last thing ${firstName} said` : "No messages from the client yet"}
        action={
          lastFromClient &&
          (weRepliedSince ? (
            <StatusTag tone="success">We replied since</StatusTag>
          ) : (
            <StatusTag tone="warning">Not answered yet</StatusTag>
          ))
        }
      >
        {lastFromClient ? (
          <>
            <blockquote className="call-quote">{lastFromClient.text}</blockquote>
            <p className="row__meta">{lastFromClient.author} · {fmtDateTime(lastFromClient.at)}</p>
          </>
        ) : (
          <p className="row__meta">Nothing to catch up on.</p>
        )}
      </Card>

      {/* 2. Who is waiting on whom */}
      <div className="call-cols">
        <Card tone="warning" title={`Waiting on client (${waitingClient.length})`}>
          <ItemList items={waitingClient} empty="Nothing is waiting on the client." />
        </Card>
        <Card tone="info" title={`Waiting on us (${waitingUs.length})`}>
          <ItemList items={waitingUs} empty="Nothing is waiting on us." />
        </Card>
      </div>

      {/* 3. Detail from every part of the app */}
      <Card>
        <Tabs value={active} onChange={setTab} tabs={tabs} />
        {active === "messages" ? (
          <ul className="thread">
            {thread.map((m) => (
              <li key={m.id} className={`thread__msg thread__msg--${m.from}`}>
                <div className="row__meta">{m.author} · {fmtDateTime(m.at)}</div>
                <div>{m.text}</div>
              </li>
            ))}
          </ul>
        ) : (
          (() => {
            const rows = items.filter((i) => i.module === active);
            return rows.length === 0 ? (
              <EmptyState title={`No ${moduleLabel(active)} items`}>Nothing for {client.name} here.</EmptyState>
            ) : (
              <Table columns={["Item", "Status", "Waiting on", "Due"]}>
                {rows.map((i) => (
                  <TableRow
                    key={i.id}
                    title={i.title}
                    meta={i.extra}
                    status={i.status}
                    statusTone={i.tone}
                    waitingOn={i.waitingOn}
                    due={fmtDate(i.due)}
                    overdue={isOverdue(i)}
                  />
                ))}
              </Table>
            );
          })()
        )}
      </Card>
    </div>
  );
}
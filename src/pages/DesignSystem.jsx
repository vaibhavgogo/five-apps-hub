import { useState } from "react";
import { Alert, Button, Card, EmptyState, Input, StatusTag, Table, TableRow, Tabs } from "../components/ui.jsx";

const COLOURS = [
  "bg", "surface", "surface-2", "border", "text", "text-2", "text-3",
  "accent", "accent-soft", "success", "success-soft", "warning", "warning-soft", "danger", "danger-soft",
];
const TYPE = [
  ["2xl", "40px", "Page title"],
  ["xl", "28px", "Section title"],
  ["lg", "20px", "Card heading"],
  ["md", "16px", "Large body"],
  ["sm", "14px", "Body (default)"],
  ["xs", "12px", "Labels and metadata"],
];
const SPACING = [["sp-1", 4], ["sp-2", 8], ["sp-3", 12], ["sp-4", 16], ["sp-5", 24], ["sp-6", 32], ["sp-7", 48]];

export default function DesignSystem() {
  const [tab, setTab] = useState("one");

  return (
    <div className="ds">
      <header className="ds__section">
        <h1>Design system</h1>
        <p className="ds__intro">
          Every screen in this app is built only from the tokens and components on this page.
          Change a token and the whole product changes with it.
        </p>
      </header>

      <section className="ds__section">
        <h2>Colour</h2>
        <p className="ds__intro">Semantic names, so light and dark themes swap values and nothing else.</p>
        <div className="ds__grid">
          {COLOURS.map((c) => (
            <div className="swatch" key={c}>
              <div className="swatch__chip" style={{ background: `var(--${c})` }} />
              <div className="swatch__name">--{c}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="ds__section">
        <h2>Type scale</h2>
        <div className="ds__stack">
          {TYPE.map(([name, size, use]) => (
            <div key={name} className="ds__row">
              <span className="ds__label" style={{ width: 110 }}>{name} · {size}</span>
              <span style={{ fontSize: `var(--fs-${name})`, fontWeight: name === "sm" || name === "xs" ? 400 : 600 }}>{use}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="ds__section">
        <h2>Spacing</h2>
        <p className="ds__intro">A 4px base. Use these steps for every gap and padding.</p>
        <div className="ds__stack">
          {SPACING.map(([name, px]) => (
            <div key={name} className="space-row">
              <span>--{name}</span>
              <span>{px}px</span>
              <div className="space-bar" style={{ width: px * 3 }} />
            </div>
          ))}
        </div>
      </section>

      <section className="ds__section">
        <h2>Components</h2>

        <div className="ds__demo">
          <span className="ds__label">Button</span>
          <div className="ds__row">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button disabled>Disabled</Button>
            <Button size="sm">Small</Button>
          </div>
        </div>

        <div className="ds__demo">
          <span className="ds__label">Input</span>
          <div className="ds__row" style={{ alignItems: "flex-start" }}>
            <Input label="Client name" placeholder="Aurora Studio" hint="As it appears on invoices." />
            <Input label="Email" defaultValue="not-an-email" error="Enter a valid email address." />
          </div>
        </div>

        <div className="ds__demo">
          <span className="ds__label">Status tag</span>
          <div className="ds__row">
            <StatusTag>Draft</StatusTag>
            <StatusTag tone="info">In progress</StatusTag>
            <StatusTag tone="success">Paid</StatusTag>
            <StatusTag tone="warning">Waiting on client</StatusTag>
            <StatusTag tone="danger">Overdue</StatusTag>
          </div>
        </div>

        <div className="ds__demo">
          <span className="ds__label">Table row</span>
          <Table columns={["Item", "Status", "Waiting on", "Due"]}>
            <TableRow title="Final cut v2" module="Projects" meta="Aurora Studio" status="In review" statusTone="info" waitingOn="client" due="Dec 22" />
            <TableRow title="Invoice #1042" module="Finance" meta="Aurora Studio" status="Overdue" statusTone="danger" waitingOn="client" due="Dec 12" overdue />
            <TableRow title="Send revised quote" module="Sales" meta="Aurora Studio" status="To do" waitingOn="us" due="Dec 23" />
          </Table>
        </div>

        <div className="ds__demo">
          <span className="ds__label">Card</span>
          <div className="ds__grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            <Card title="Default card" action={<Button size="sm" variant="ghost">View</Button>}>Content sits here.</Card>
            <Card title="Waiting on client" tone="warning">Accent edge marks what needs attention.</Card>
          </div>
        </div>

        <div className="ds__demo">
          <span className="ds__label">Tabs</span>
          <Tabs
            value={tab}
            onChange={setTab}
            tabs={[
              { id: "one", label: "Projects", count: 4 },
              { id: "two", label: "Finance", count: 2 },
              { id: "three", label: "Sales" },
            ]}
          />
          <p>Selected tab: <strong>{tab}</strong></p>
        </div>

        <div className="ds__demo">
          <span className="ds__label">Empty state</span>
          <EmptyState title="You're all caught up" action={<Button variant="secondary">View all work</Button>}>
            Nothing needs your attention today.
          </EmptyState>
        </div>

        <div className="ds__demo">
          <span className="ds__label">Alert</span>
          <Alert tone="info" title="Heads up">The client call is in 10 minutes.</Alert>
          <Alert tone="success" title="Invoice paid">Aurora Studio paid invoice #1038.</Alert>
          <Alert tone="warning" title="Waiting on client">Three items need their reply.</Alert>
          <Alert tone="danger" title="Overdue">Invoice #1042 is 9 days late.</Alert>
        </div>
      </section>
    </div>
  );
}
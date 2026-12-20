import { useId } from "react";
import { Link } from "react-router-dom";
export function Button({ variant = "primary", size = "md", ...props }) {
  return <button type="button" className={`btn btn--${variant} btn--${size}`} {...props} />;
}

export function Input({ label, hint, error, id, ...props }) {
  const auto = useId();
  const inputId = id || auto;
  const noteId = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;
  return (
    <div className="field">
      <label className="field__label" htmlFor={inputId}>{label}</label>
      <input
        id={inputId}
        className={`input${error ? " input--error" : ""}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={noteId}
        {...props}
      />
      {error && <p id={noteId} className="field__error">{error}</p>}
      {!error && hint && <p id={noteId} className="field__hint">{hint}</p>}
    </div>
  );
}

// tone: neutral | info | success | warning | danger
export function StatusTag({ tone = "neutral", children }) {
  return <span className={`tag${tone === "neutral" ? "" : ` tag--${tone}`}`}>{children}</span>;
}

// "Waiting on" is a core idea in this product, so it gets its own tag.
export function WaitingTag({ on }) {
  if (on === "client") return <StatusTag tone="warning">Waiting on client</StatusTag>;
  if (on === "us") return <StatusTag tone="info">Waiting on us</StatusTag>;
  return <span className="row__meta">-</span>;
}

export function Card({ title, action, tone, children }) {
  return (
    <section className={`card${tone ? ` card--${tone}` : ""}`}>
      {(title || action) && (
        <header className="card__head">
          {title && <h3 className="card__title">{title}</h3>}
          {action}
        </header>
      )}
      <div className="card__body">{children}</div>
    </section>
  );
}

export function Tabs({ tabs, value, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          className="tab"
          aria-selected={value === t.id}
          onClick={() => onChange(t.id)}
        >
          {t.label}
          {t.count != null && <span className="tab__count">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}

export function Table({ columns, children }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>{columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

// One row of work: what it is, where it lives, its state, who we wait on, when it is due.
export function TableRow({ title, meta, module, status, statusTone, waitingOn, due, overdue, to }) {
  return (
    <tr>
      <td>
        <div className="row__title">
          {to ? <Link className="row__link" to={to}>{title}</Link> : title}
        </div>
        <div className="row__meta">{[module, meta].filter(Boolean).join(" · ")}</div>
      </td>
      <td><StatusTag tone={statusTone}>{status}</StatusTag></td>
      <td><WaitingTag on={waitingOn} /></td>
      <td className={overdue ? "row__due--overdue" : ""}>{due}</td>
    </tr>
  );
}

export function EmptyState({ title, children, action }) {
  return (
    <div className="empty">
      <h3 className="empty__title">{title}</h3>
      <p>{children}</p>
      {action && <div className="empty__action">{action}</div>}
    </div>
  );
}

// tone: info | success | warning | danger
export function Alert({ tone = "info", title, children }) {
  const urgent = tone === "danger" || tone === "warning";
  return (
    <div className={`alert alert--${tone}`} role={urgent ? "alert" : "status"}>
      <div>
        {title && <div className="alert__title">{title}</div>}
        <div>{children}</div>
      </div>
    </div>
  );
}
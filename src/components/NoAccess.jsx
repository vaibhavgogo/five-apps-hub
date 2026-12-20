import { Link } from "react-router-dom";
import { EmptyState } from "./ui.jsx";

export default function NoAccess({ name }) {
  return (
    <div className="page">
      <EmptyState
        title={`You don't have access to ${name}`}
        action={<Link className="btn btn--secondary btn--md" to="/">Back to Home</Link>}
      >
        Your role doesn't include this part of the app. Ask an admin if you need it.
      </EmptyState>
    </div>
  );
}
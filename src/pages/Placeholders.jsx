import { useParams } from "react-router-dom";
import { EmptyState } from "../components/ui.jsx";
import { clientById } from "../data.js";

export function Home() {
  return (
    <div className="page">
      <h1>Home</h1>
      <EmptyState title="Built next">The "needs my attention today" list goes here.</EmptyState>
    </div>
  );
}

export function ClientCall() {
  const { clientId } = useParams();
  const client = clientById(clientId);
  return (
    <div className="page">
      <h1>{client ? client.name : "Unknown client"}</h1>
      <EmptyState title="Built next">The before-the-call page goes here.</EmptyState>
    </div>
  );
}
import { useState } from "react";
import { Link } from "react-router-dom";
import { agentById, formatWhen, type PassStatus } from "../data";
import { useFloor } from "../store";
import { StatusPill } from "../ui";

const filters: { id: "all" | PassStatus; label: string }[] = [
  { id: "all", label: "All" },
  { id: "moving", label: "Moving" },
  { id: "review", label: "In review" },
  { id: "accepted", label: "Accepted" },
  { id: "returned", label: "Returned" },
];

export function Passes() {
  const { passes, briefs } = useFloor();
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const rows = passes.filter((pass) => filter === "all" || pass.status === filter);

  return (
    <>
      <div className="page-title">
        <div>
          <p className="kicker">Passes</p>
          <h1>The record of what moved.</h1>
          <p>A pass is one handoff: from a seat, to a seat, with a note that replaces the chat.</p>
        </div>
      </div>
      <div className="filters">
        {filters.map((item) => (
          <button key={item.id} className={`chip${filter === item.id ? " on" : ""}`} onClick={() => setFilter(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="stack">
        {rows.length === 0 && <div className="empty">No passes in this lane.</div>}
        {rows.map((pass) => {
          const brief = briefs.find((item) => item.id === pass.briefId);
          return (
            <article key={pass.id} className="pass">
              <div className="row-between">
                <h3>{pass.title}</h3>
                <StatusPill status={pass.status} />
              </div>
              <p>
                {agentById(pass.fromId)?.name} → {agentById(pass.toId)?.name} · {formatWhen(pass.created)}
                {brief && <> · <Link to={`/briefs/${brief.id}`}>{brief.title}</Link></>}
              </p>
              <p>{pass.note}</p>
            </article>
          );
        })}
      </div>
    </>
  );
}

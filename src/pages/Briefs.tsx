import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { type BriefStatus } from "../data";
import { useFloor } from "../store";
import { StatusPill } from "../ui";

const filters: { id: "all" | BriefStatus; label: string }[] = [
  { id: "all", label: "All" },
  { id: "open", label: "Open" },
  { id: "review", label: "In review" },
  { id: "shipped", label: "Shipped" },
  { id: "parked", label: "Parked" },
];

export function Briefs() {
  const { briefs, seasons } = useFloor();
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [q, setQ] = useState("");
  const rows = useMemo(
    () =>
      briefs.filter((brief) => {
        const statusOk = filter === "all" || brief.status === filter;
        const textOk = brief.title.toLowerCase().includes(q.trim().toLowerCase());
        return statusOk && textOk;
      }),
    [briefs, filter, q],
  );

  return (
    <>
      <div className="page-title">
        <div>
          <p className="kicker">Briefs</p>
          <h1>Work with a named outcome.</h1>
          <p>Every pass, seat, and verdict hangs off a brief. Open one when the outcome can be judged.</p>
        </div>
        <Link to="/briefs/new" className="btn primary">New brief</Link>
      </div>
      <div className="filters">
        {filters.map((item) => (
          <button key={item.id} className={`chip${filter === item.id ? " on" : ""}`} onClick={() => setFilter(item.id)}>
            {item.label}
          </button>
        ))}
        <input style={{ maxWidth: 240 }} placeholder="Search titles" value={q} onChange={(event) => setQ(event.target.value)} />
      </div>
      {rows.length === 0 ? (
        <div className="empty">No brief matches. Clear the filter or open a new one.</div>
      ) : (
        <table className="table">
          <thead>
            <tr><th>Title</th><th>Season</th><th>Seats</th><th>Status</th></tr>
          </thead>
          <tbody>
            {rows.map((brief) => (
              <tr key={brief.id}>
                <td>
                  <Link className="title" to={`/briefs/${brief.id}`}>{brief.title}</Link>
                  <div className="faint">{brief.intent.slice(0, 88)}{brief.intent.length > 88 ? "…" : ""}</div>
                </td>
                <td className="muted">{seasons.find((season) => season.id === brief.seasonId)?.name ?? "Loose"}</td>
                <td className="muted">{brief.seats.length}</td>
                <td><StatusPill status={brief.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

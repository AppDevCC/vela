import { Link } from "react-router-dom";
import { agentById, formatWhen } from "../data";
import { useFloor } from "../store";
import { StatusPill } from "../ui";

export function Floor() {
  const { briefs, passes, seasons, keeper } = useFloor();
  const review = passes.filter((pass) => pass.status === "review" || pass.status === "moving");
  const open = briefs.filter((brief) => brief.status === "open" || brief.status === "review");

  return (
    <>
      <div className="page-title">
        <div>
          <p className="kicker">{keeper ? `${keeper}’s floor` : "Overview"}</p>
          <h1>What needs a keeper.</h1>
          <p>Passes in motion, briefs still open, and the seasons they belong to.</p>
        </div>
        <Link to="/briefs/new" className="btn primary">Open a brief</Link>
      </div>
      <div className="stat-grid">
        <article className="tile stat"><b>{open.length}</b><span>Briefs in play</span></article>
        <article className="tile stat"><b>{review.length}</b><span>Passes waiting</span></article>
        <article className="tile stat"><b>{seasons.filter((season) => season.status === "live").length}</b><span>Live seasons</span></article>
        <article className="tile stat"><b>{passes.filter((pass) => pass.status === "accepted").length}</b><span>Accepted passes</span></article>
      </div>

      <section className="section">
        <div className="section-head">
          <h2>Waiting on a verdict</h2>
          <Link to="/passes" className="btn ghost small">All passes</Link>
        </div>
        <div className="stack">
          {review.length === 0 && <div className="empty">Nothing is moving. Open a brief and send the first pass.</div>}
          {review.map((pass) => {
            const brief = briefs.find((item) => item.id === pass.briefId);
            const from = agentById(pass.fromId);
            const to = agentById(pass.toId);
            return (
              <Link key={pass.id} to={`/briefs/${pass.briefId}`} className="pass">
                <div className="row-between">
                  <h3>{pass.title}</h3>
                  <StatusPill status={pass.status} />
                </div>
                <p>
                  {from?.name} → {to?.name} · {brief?.title} · {formatWhen(pass.created)}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Open briefs</h2>
          <Link to="/briefs" className="btn ghost small">Brief index</Link>
        </div>
        <table className="table">
          <thead>
            <tr><th>Brief</th><th>Season</th><th>Status</th><th>Updated</th></tr>
          </thead>
          <tbody>
            {open.map((brief) => (
              <tr key={brief.id}>
                <td><Link className="title" to={`/briefs/${brief.id}`}>{brief.title}</Link></td>
                <td className="muted">{seasons.find((season) => season.id === brief.seasonId)?.name ?? "—"}</td>
                <td><StatusPill status={brief.status} /></td>
                <td className="muted">{formatWhen(brief.updated)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}

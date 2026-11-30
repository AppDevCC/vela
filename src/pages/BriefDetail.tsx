import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { agentById, formatWhen, kindLabel } from "../data";
import { useFloor } from "../store";
import { StatusPill } from "../ui";

export function BriefDetail() {
  const { id } = useParams();
  const floor = useFloor();
  const brief = floor.briefs.find((item) => item.id === id);
  const passes = floor.passes.filter((pass) => pass.briefId === id);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  if (!brief) {
    return (
      <div className="empty">
        This brief is not on the floor. <Link to="/briefs">Return to the index.</Link>
      </div>
    );
  }

  const season = floor.seasons.find((item) => item.id === brief.seasonId);
  const seats = brief.seats.map((seatId) => agentById(seatId)).filter((agent) => agent != null);

  return (
    <>
      <div className="page-title">
        <div>
          <p className="kicker">{season?.name ?? "Loose brief"}</p>
          <h1>{brief.title}</h1>
          <p>{brief.intent}</p>
        </div>
        <StatusPill status={brief.status} />
      </div>
      <div className="detail">
        <div className="stack">
          {passes.length === 0 && <div className="empty">No passes yet.</div>}
          {passes.map((pass) => {
            const from = agentById(pass.fromId);
            const to = agentById(pass.toId);
            return (
              <article key={pass.id} className="pass">
                <div className="row-between">
                  <h3>{pass.title}</h3>
                  <StatusPill status={pass.status} />
                </div>
                <p>{from?.name} → {to?.name} · {formatWhen(pass.created)}</p>
                <p>{pass.note}</p>
                {(pass.status === "review" || pass.status === "moving") && (
                  <div className="drawer-actions">
                    <button className="btn small primary" onClick={() => floor.setPassStatus(pass.id, "accepted")}>Accept</button>
                    <button className="btn small ghost" onClick={() => floor.setPassStatus(pass.id, "returned")}>Return</button>
                  </div>
                )}
              </article>
            );
          })}
          <form
            className="sheet"
            onSubmit={(event) => {
              event.preventDefault();
              if (!title.trim() || !note.trim()) {
                setError("Name the pass and write what the next seat is allowed to know.");
                return;
              }
              const from = seats[Math.max(0, seats.length - 2)] ?? seats[0];
              const to = seats[seats.length - 1] ?? seats[0];
              if (!from || !to) return;
              floor.addPass({
                briefId: brief.id,
                title: title.trim(),
                note: note.trim(),
                fromId: from.id,
                toId: to.id,
                status: "review",
              });
              if (brief.status === "open" || brief.status === "parked") floor.setBriefStatus(brief.id, "review");
              setTitle("");
              setNote("");
              setError("");
            }}
          >
            <p className="kicker">Send a pass</p>
            <h3>Hand the artifact forward</h3>
            <label>
              Pass title
              <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Revision after the return" />
            </label>
            <label>
              Sealed note
              <textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="The only context the next seat should have." />
            </label>
            {error && <p className="help">{error}</p>}
            <button className="btn primary" type="submit">Send pass</button>
          </form>
        </div>
        <aside className="stack">
          <article className="sheet">
            <p className="kicker">Seats</p>
            {seats.map((agent, index) => (
              <div key={agent.id} className="who" style={{ marginTop: 12 }}>
                <span className={`avatar ${agent.kind}`}>{agent.name.slice(0, 1)}</span>
                <div>
                  <b>{index + 1}. {agent.name}</b>
                  <div className="faint">{kindLabel[agent.kind]} · {agent.keeper}</div>
                </div>
              </div>
            ))}
          </article>
          <article className="sheet sunken">
            <p className="kicker">Brief status</p>
            <div className="drawer-actions">
              <button className="btn small ghost" onClick={() => floor.setBriefStatus(brief.id, "parked")}>Park</button>
              <button className="btn small ghost" onClick={() => floor.setBriefStatus(brief.id, "review")}>Mark in review</button>
              <button className="btn small primary" onClick={() => floor.setBriefStatus(brief.id, "shipped")}>Ship</button>
            </div>
            <p className="muted">Stages on this brief: {brief.stages.join(", ") || "none named"}.</p>
          </article>
        </aside>
      </div>
    </>
  );
}

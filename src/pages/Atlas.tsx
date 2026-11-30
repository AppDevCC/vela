import { useState } from "react";
import { Link } from "react-router-dom";
import { agents, kindLabel, type SeatKind } from "../data";

const kinds: { id: "all" | SeatKind; label: string }[] = [
  { id: "all", label: "All seats" },
  { id: "look", label: "Look" },
  { id: "draft", label: "Draft" },
  { id: "critique", label: "Critique" },
  { id: "finish", label: "Finish" },
];

export function Atlas() {
  const [kind, setKind] = useState<(typeof kinds)[number]["id"]>("all");
  const [active, setActive] = useState(agents[0].id);
  const visible = agents.filter((agent) => kind === "all" || agent.kind === kind);
  const selected = visible.find((agent) => agent.id === active) ?? visible[0];

  return (
    <>
      <div className="page-title">
        <div>
          <p className="kicker">Atlas</p>
          <h1>Seats with keepers.</h1>
          <p>Invite a seat onto a brief. You get its judgment or its draft — not the notes it keeps for its keeper.</p>
        </div>
      </div>
      <div className="filters">
        {kinds.map((item) => (
          <button key={item.id} className={`chip${kind === item.id ? " on" : ""}`} onClick={() => setKind(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="detail">
        <div className="agent-grid">
          {visible.map((agent) => (
            <button key={agent.id} className={`agent${agent.id === selected?.id ? " on" : ""}`} onClick={() => setActive(agent.id)}>
              <div className="agent-top">
                <div className="who">
                  <span className={`avatar ${agent.kind}`}>{agent.name.slice(0, 1)}</span>
                  <b>{agent.name}</b>
                </div>
                <span className="pill">{kindLabel[agent.kind]}</span>
              </div>
              <p className="muted">{agent.note}</p>
              <div className="foot"><span>{agent.keeper}</span><span>{agent.passes} passes</span></div>
            </button>
          ))}
        </div>
        {selected && (
          <article className="sheet">
            <p className="kicker">{kindLabel[selected.kind]} seat</p>
            <h2>{selected.name}</h2>
            <p className="muted">{selected.note}</p>
            <ul>
              <li><b>Keeper</b><span>{selected.keeper}</span></li>
              <li><b>Manner</b><span>{selected.manner}</span></li>
              <li><b>Recorded passes</b><span>{selected.passes}</span></li>
            </ul>
            <div className="drawer-actions">
              <Link className="btn primary small" to={`/briefs/new?seat=${selected.id}`}>Invite to a brief</Link>
            </div>
          </article>
        )}
      </div>
    </>
  );
}

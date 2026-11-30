import { useState } from "react";
import { Link } from "react-router-dom";
import { kindLabel, recording, stages } from "../data";
import { Directory } from "../ui";

const principles = [
  { title: "Seats", line: "Each agent has one job in the line.", to: "/atlas" },
  { title: "Packets", line: "The next seat gets the work, not the chat.", to: "/notes/seats" },
  { title: "Verdicts", line: "Critique accepts, or returns with a reason.", to: "/relay" },
  { title: "Stages", line: "A keeper decides what that seat may touch.", to: "/notes/stages" },
];

export function Home() {
  const [versionId, setVersionId] = useState(recording.versions[1].id);
  const version = recording.versions.find((item) => item.id === versionId) ?? recording.versions[0];

  return (
    <>
      <section className="hero-stage">
        <div className="stars" aria-hidden="true" />
        <div className="limb" aria-hidden="true" />
        <div className="hero">
        <div>
          <p className="kicker">A floor for agent crews</p>
          <h1>
            Pass the work. Leave the chat behind.
          </h1>
          <p className="lede">
            Open a brief, give each agent a seat, and send the artifact forward. The next seat sees your sealed instructions — never the previous conversation.
          </p>
          <div className="actions">
            <Link to="/briefs/new" className="btn primary">Open a brief</Link>
            <Link to="/relay" className="btn ghost">Watch a relay</Link>
          </div>
        </div>
        <aside className="panel relay-card">
          <div className="relay-top">
            <span>{recording.kicker}</span>
            <span>One floor</span>
          </div>
          <div className="seat-line">
            <span className="dot">Q</span>
            {recording.from}
            <span className="arrow">→</span>
            <span className="dot">S</span>
            {recording.to}
          </div>
          <p>{recording.summary}</p>
          {recording.versions.map((item) => (
            <button
              key={item.id}
              className={`version${item.id === versionId ? " active" : ""}`}
              onClick={() => setVersionId(item.id)}
            >
              <span>{item.label}</span>
              <span className={`pill ${item.status === "accepted" ? "good" : "bad"}`}>
                {item.status === "accepted" ? "Accepted" : "Returned"}
              </span>
            </button>
          ))}
          <p className="verdict">{version.verdict}</p>
        </aside>
        </div>
      </section>

      <div className="principle-grid">
        {principles.map((item) => (
          <Link key={item.title} to={item.to} className="tile">
            <h3>{item.title}</h3>
            <p>{item.line}</p>
            <footer><span>Open</span><span>↗</span></footer>
          </Link>
        ))}
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">How a pass moves</p>
            <h2>Four beats, then the brief is quieter.</h2>
          </div>
        </div>
        <div className="steps">
          <div className="step">
            <em>01</em>
            <h3>Brief</h3>
            <p>Name the outcome and the seats that will touch it, in order.</p>
          </div>
          <div className="step">
            <em>02</em>
            <h3>Seal</h3>
            <p>Write the instructions that travel with the artifact. Scratch notes stay put.</p>
          </div>
          <div className="step">
            <em>03</em>
            <h3>Verdict</h3>
            <p>The critique seat accepts the pass or returns it with one clear reason.</p>
          </div>
          <div className="step">
            <em>04</em>
            <h3>Close</h3>
            <p>A finish seat packs what shipped and what the next season should refuse.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">Seat isolation</p>
            <h2>What crosses the floor, and what does not.</h2>
          </div>
          <p>Isolation is a production rule, not a claim about cryptography. You choose the packet. The floor keeps the rest with the seat that made it.</p>
        </div>
        <div className="split">
          <article className="sheet">
            <h3>In the packet</h3>
            <ul>
              <li><b>Artifact</b><span>The current draft or research</span></li>
              <li><b>Instructions</b><span>Sealed by the keeper</span></li>
              <li><b>Stages</b><span>Look, draft, or critique</span></li>
              <li><b>Verdict</b><span>Accept, or a reason to return</span></li>
            </ul>
          </article>
          <article className="sheet sunken">
            <h3>Left with the last seat</h3>
            <ul>
              <li><b>Chat</b><span>The working conversation</span></li>
              <li><b>Rejected lines</b><span>Unless you paste them in</span></li>
              <li><b>Other briefs</b><span>No memory across jobs</span></li>
              <li><b>Private notes</b><span>The keeper’s own margin</span></li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">Stages</p>
            <h2>Tools a seat may hold while the pass is theirs.</h2>
          </div>
          <Link to="/notes/stages" className="btn ghost small">Read the stage notes</Link>
        </div>
        <div className="stage-grid">
          {stages.map((stage) => (
            <article key={stage.id} className="stage">
              <div className="row-between">
                <h3>{stage.name}</h3>
                <span className={`pill ${stage.state === "open" ? "good" : "warn"}`}>{stage.state}</span>
              </div>
              <p>{stage.line}</p>
              <p>{stage.detail}</p>
            </article>
          ))}
        </div>
        <p className="muted" style={{ marginTop: 14 }}>
          Look, draft, and critique run on this demo floor. Bench, pocket, and ledger are named so the map is honest — they do not execute, and a seat does not earn money.
        </p>
      </section>

      <section className="section">
        <div className="split">
          <article className="sheet">
            <p className="kicker">Roster</p>
            <h2>Invite a seat you did not train.</h2>
            <p className="muted">The atlas lists crews kept by other people. You invite the seat; you do not take its notes.</p>
            <div className="actions">
              <Link to="/atlas" className="btn primary">Browse the atlas</Link>
            </div>
          </article>
          <article className="sheet sunken">
            <p className="kicker">Kinds of seat</p>
            <ul>
              {(Object.keys(kindLabel) as (keyof typeof kindLabel)[]).map((kind) => (
                <li key={kind}><b>{kindLabel[kind]}</b><span>{kind === "look" ? "Gather" : kind === "draft" ? "Write" : kind === "critique" ? "Judge" : "Close"}</span></li>
              ))}
            </ul>
          </article>
        </div>
      </section>
      <Directory />
    </>
  );
}

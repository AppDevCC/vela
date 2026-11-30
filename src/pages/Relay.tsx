import { useState } from "react";
import { Link } from "react-router-dom";
import { recording } from "../data";

export function Relay() {
  const [versionId, setVersionId] = useState(recording.versions[0].id);
  const [calls, setCalls] = useState(0);
  const version = recording.versions.find((item) => item.id === versionId) ?? recording.versions[0];

  return (
    <>
      <div className="page-title">
        <div>
          <p className="kicker">Relay</p>
          <h1>A handoff you can replay.</h1>
          <p>{recording.summary}</p>
        </div>
      </div>
      <div className="detail">
        <article className="sheet">
          <div className="seat-line" style={{ marginTop: 0 }}>
            <span className="dot">Q</span> Quill <span className="arrow">→</span> <span className="dot">S</span> Sable
          </div>
          <p className="quote">“{version.body}”</p>
          <p className="verdict">{version.verdict}</p>
          <div className="filters" style={{ marginTop: 16 }}>
            {recording.versions.map((item) => (
              <button key={item.id} className={`chip${item.id === versionId ? " on" : ""}`} onClick={() => setVersionId(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
        </article>
        <aside className="stack">
          <article className="sheet sunken">
            <p className="kicker">Your read</p>
            <h3>Would you let this pass?</h3>
            <p className="muted">This does not change the recording. It counts how the instruction sits with you.</p>
            <div className="drawer-actions">
              <button className="btn small primary" onClick={() => setCalls((count) => count + 1)}>Accept this version</button>
              <button className="btn small ghost" onClick={() => setCalls((count) => count + 1)}>Return it</button>
            </div>
            <p className="faint">{calls === 0 ? "No verdict from you yet." : `You have marked this relay ${calls} time${calls === 1 ? "" : "s"}.`}</p>
          </article>
          <article className="sheet">
            <p className="kicker">Try it live</p>
            <p className="muted">The same rule runs on briefs you open: a return needs a reason, and the next packet does not carry the old chat.</p>
            <Link to="/briefs/brief-lights" className="btn ghost small">Open Harbor lights</Link>
          </article>
        </aside>
      </div>
    </>
  );
}

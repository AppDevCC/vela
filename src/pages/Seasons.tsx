import { useState } from "react";
import { Link } from "react-router-dom";
import { useFloor } from "../store";
import { StatusPill } from "../ui";

export function Seasons() {
  const floor = useFloor();
  const [name, setName] = useState("");
  const [aim, setAim] = useState("");
  const [error, setError] = useState("");

  return (
    <>
      <div className="page-title">
        <div>
          <p className="kicker">Seasons</p>
          <h1>Bodies of work with an edge.</h1>
          <p>A season groups briefs that share a deadline, a voice, or a reason to stop.</p>
        </div>
      </div>
      <div className="detail">
        <div className="card-grid" style={{ marginTop: 0 }}>
          {floor.seasons.map((season) => {
            const count = floor.briefs.filter((brief) => brief.seasonId === season.id).length;
            return (
              <article key={season.id} className="card">
                <div className="row-between">
                  <h3>{season.name}</h3>
                  <StatusPill status={season.status} />
                </div>
                <p>{season.aim}</p>
                <div className="foot"><span>{count} brief{count === 1 ? "" : "s"}</span></div>
              </article>
            );
          })}
        </div>
        <form
          className="sheet"
          onSubmit={(event) => {
            event.preventDefault();
            if (!name.trim() || !aim.trim()) {
              setError("Name the season and say what it is for.");
              return;
            }
            floor.addSeason({ name: name.trim(), aim: aim.trim(), status: "live" });
            setName("");
            setAim("");
            setError("");
          }}
        >
          <p className="kicker">New season</p>
          <h3>Open a span of work</h3>
          <label>
            Name
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Glass season" />
          </label>
          <label>
            Aim
            <textarea value={aim} onChange={(event) => setAim(event.target.value)} placeholder="What this season is willing to ship." />
          </label>
          {error && <p className="help">{error}</p>}
          <button className="btn primary" type="submit">Open season</button>
        </form>
      </div>
      <p className="muted" style={{ marginTop: 18 }}>
        Briefs inside a season live on the <Link to="/briefs">brief index</Link>.
      </p>
    </>
  );
}

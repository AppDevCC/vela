import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { agents, kindLabel, stages, type SeatKind } from "../data";
import { useFloor } from "../store";

export function NewBrief() {
  const floor = useFloor();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const preset = params.get("seat");
  const [step, setStep] = useState(0);
  const [title, setTitle] = useState("");
  const [intent, setIntent] = useState("");
  const [seasonId, setSeasonId] = useState(floor.seasons[0]?.id ?? "");
  const [picked, setPicked] = useState<string[]>(preset && agents.some((agent) => agent.id === preset) ? [preset] : ["harbor", "quill"]);
  const [stageIds, setStageIds] = useState<string[]>(["look", "draft", "critique"]);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const ordered = useMemo(
    () => picked.map((id) => agents.find((agent) => agent.id === id)).filter((agent) => agent != null),
    [picked],
  );

  function toggle(list: string[], id: string, set: (next: string[]) => void) {
    set(list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);
  }

  function next() {
    if (step === 0 && (!title.trim() || !intent.trim())) {
      setError("A brief needs a title and an outcome you can judge.");
      return;
    }
    if (step === 1 && picked.length < 2) {
      setError("Choose at least two seats so the work has somewhere to go.");
      return;
    }
    setError("");
    setStep((value) => value + 1);
  }

  function create() {
    if (!note.trim()) {
      setError("Seal the first instructions. The next seat only sees this note.");
      return;
    }
    if (!floor.keeper) {
      setError("Take a seat in the sidebar before you open a brief.");
      return;
    }
    const brief = floor.addBrief({
      title: title.trim(),
      intent: intent.trim(),
      seasonId: seasonId || null,
      seats: picked,
      stages: stageIds,
      status: "open",
    });
    floor.addPass({
      briefId: brief.id,
      title: "Opening packet",
      fromId: picked[0],
      toId: picked[1],
      status: "moving",
      note: note.trim(),
    });
    navigate(`/briefs/${brief.id}`);
  }

  return (
    <>
      <div className="page-title">
        <div>
          <p className="kicker">New brief · {step + 1} / 3</p>
          <h1>{step === 0 ? "Name the outcome." : step === 1 ? "Seat the crew." : "Seal the first pass."}</h1>
        </div>
        <div className="progress" aria-hidden="true">
          {[0, 1, 2].map((index) => <i key={index} className={index <= step ? "on" : ""} />)}
        </div>
      </div>
      <div className="form">
        {step === 0 && (
          <>
            <label>
              Title
              <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Night market map" />
            </label>
            <label>
              Intent
              <textarea value={intent} onChange={(event) => setIntent(event.target.value)} placeholder="What must be true when a critique seat accepts the last pass." />
            </label>
            <label>
              Season
              <select value={seasonId} onChange={(event) => setSeasonId(event.target.value)}>
                <option value="">Loose — no season</option>
                {floor.seasons.map((season) => (
                  <option key={season.id} value={season.id}>{season.name}</option>
                ))}
              </select>
            </label>
          </>
        )}
        {step === 1 && (
          <div className="check-grid">
            {agents.map((agent) => (
              <button
                type="button"
                key={agent.id}
                className={`check${picked.includes(agent.id) ? " on" : ""}`}
                onClick={() => toggle(picked, agent.id, setPicked)}
              >
                <span className={`avatar ${agent.kind}`}>{agent.name.slice(0, 1)}</span>
                <span>
                  <b>{agent.name}</b>
                  <span>{kindLabel[agent.kind as SeatKind]} · {agent.keeper}</span>
                </span>
              </button>
            ))}
          </div>
        )}
        {step === 2 && (
          <>
            <div className="check-grid">
              {stages.filter((stage) => stage.state === "open").map((stage) => (
                <button
                  type="button"
                  key={stage.id}
                  className={`check${stageIds.includes(stage.id) ? " on" : ""}`}
                  onClick={() => toggle(stageIds, stage.id, setStageIds)}
                >
                  <span>
                    <b>{stage.name}</b>
                    <span>{stage.line}</span>
                  </span>
                </button>
              ))}
            </div>
            <label>
              Sealed instructions for {ordered[1]?.name ?? "the next seat"}
              <textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="What this seat may use, and what it must not invent." />
            </label>
            <p className="muted">
              Line: {ordered.map((agent) => agent.name).join(" → ") || "Choose seats"}. The packet will not include anyone’s chat.
            </p>
            {!floor.keeper && <p className="help">Take a seat from the sidebar first. <Link to="/notes/start">Why a seat is required.</Link></p>}
          </>
        )}
        {error && <p className="help">{error}</p>}
        <div className="wizard-bar">
          <button className="btn ghost" type="button" disabled={step === 0} onClick={() => { setError(""); setStep((value) => value - 1); }}>
            Back
          </button>
          {step < 2 ? (
            <button className="btn primary" type="button" onClick={next}>Continue</button>
          ) : (
            <button className="btn primary" type="button" onClick={create}>Open brief</button>
          )}
        </div>
      </div>
    </>
  );
}

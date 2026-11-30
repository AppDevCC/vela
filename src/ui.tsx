import { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { pages } from "./data";
import { useFloor } from "./store";

export function Mark() {
  return (
    <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="8" fill="#101010" stroke="rgba(255,255,255,0.16)" />
      <path d="M9.5 22.5 16 8.5l6.5 14" fill="none" stroke="#f4f4f4" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M12.2 17.2h7.6" stroke="#f4f4f4" strokeWidth="1.7" />
    </svg>
  );
}

function Glyph({ d }: { d: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const nav = [
  { to: "/floor", label: "Floor", icon: "M2 12.5 8 3l6 9.5M4 12.5h8" },
  { to: "/seasons", label: "Seasons", icon: "M2.5 8a5.5 5.5 0 1 0 1.2-3.4M2.5 2.5v2.6h2.6" },
  { to: "/briefs", label: "Briefs", icon: "M3 2.5h7l3 3V13.5H3zM10 2.5V6h3" },
  { to: "/passes", label: "Passes", icon: "M2 8h9M8 4.5 11.5 8 8 11.5M14 3.5v9" },
  { to: "/atlas", label: "Atlas", icon: "M8 2.5 13 5v6.2L8 13.5 3 11.2V5zM8 2.5v11" },
  { to: "/relay", label: "Relay", icon: "M3 11.5c2.2-4 7.8-4 10 0M3 4.5c2.2 4 7.8 4 10 0" },
  { to: "/notes", label: "Notes", icon: "M3 2.5h10v11H3zM5.5 5.5h5M5.5 8h5M5.5 10.5h3" },
];

export function Shell({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const floor = useFloor();
  const [palette, setPalette] = useState(false);
  const [connectOpen, setConnectOpen] = useState(false);
  const crumb = pages.find((page) => page.to === pathname)?.label ?? (pathname.startsWith("/briefs/") ? "Brief" : "Floor");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPalette(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="app">
      <header className="topbar">
        <NavLink to="/" className="brand">
          <Mark />
          <span className="brand-name">Vela</span>
        </NavLink>
        <div className="crumbs">
          <span>Floor</span>
          <span>/</span>
          <b>{crumb}</b>
        </div>
        <div className="top-actions">
          <button className="find" onClick={() => setPalette(true)}>
            <Glyph d="M7 12.5a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11zM11 11l2.5 2.5" />
            <span>Find a page</span>
            <kbd>Ctrl K</kbd>
          </button>
          <NavLink to="/briefs/new" className="btn primary small">
            + New brief
          </NavLink>
        </div>
      </header>
      <aside className="sidebar">
        {nav.map((item) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            <Glyph d={item.icon} />
            {item.label}
          </NavLink>
        ))}
        <div className="sidebar-spacer" />
        <div className="keeper-card">
          {floor.keeper ? (
            <>
              <strong>{floor.keeper}</strong>
              <p>Keeper on this floor. Briefs you open are stored in this browser.</p>
              <button className="btn ghost small" onClick={() => setConnectOpen(true)}>
                Seat settings
              </button>
            </>
          ) : (
            <>
              <strong>No seat yet</strong>
              <p>Take a local seat so passes and briefs are signed with your name.</p>
              <button className="btn accent small" onClick={() => setConnectOpen(true)}>
                Take a seat
              </button>
            </>
          )}
        </div>
      </aside>
      <main className="main">{children}</main>
      {palette && <Palette onClose={() => setPalette(false)} onGo={(to) => { setPalette(false); navigate(to); }} />}
      {connectOpen && <Connect onClose={() => setConnectOpen(false)} />}
      <div className="toasts">
        {floor.toasts.map((toast) => (
          <button key={toast.id} className="toast" onClick={() => floor.dismiss(toast.id)}>
            {toast.text}
          </button>
        ))}
      </div>
    </div>
  );
}

function Palette({ onClose, onGo }: { onClose: () => void; onGo: (to: string) => void }) {
  const floor = useFloor();
  const [q, setQ] = useState("");
  const [cursor, setCursor] = useState(0);
  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    const pageHits = pages
      .filter((page) => !query || `${page.label} ${page.hint} ${page.group}`.toLowerCase().includes(query))
      .map((page) => ({ to: page.to, label: page.label, hint: page.group }));
    const briefHits = floor.briefs
      .filter((brief) => !query || brief.title.toLowerCase().includes(query))
      .map((brief) => ({ to: `/briefs/${brief.id}`, label: brief.title, hint: "Brief" }));
    return [...briefHits, ...pageHits].slice(0, 12);
  }, [q, floor.briefs]);

  useEffect(() => setCursor(0), [q]);

  return (
    <div className="overlay" onMouseDown={onClose}>
      <div className="palette" onMouseDown={(event) => event.stopPropagation()} role="dialog" aria-label="Find a page">
        <input
          autoFocus
          placeholder="Briefs, seasons, notes…"
          value={q}
          onChange={(event) => setQ(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") onClose();
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setCursor((index) => Math.min(index + 1, results.length - 1));
            }
            if (event.key === "ArrowUp") {
              event.preventDefault();
              setCursor((index) => Math.max(index - 1, 0));
            }
            if (event.key === "Enter" && results[cursor]) onGo(results[cursor].to);
          }}
        />
        <div>
          {results.length === 0 && <div className="group-label">Nothing under that name</div>}
          {results.map((hit, index) => (
            <button key={hit.to + hit.label} className={`hit${index === cursor ? " on" : ""}`} onClick={() => onGo(hit.to)}>
              <span>{hit.label}</span>
              <small>{hit.hint}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Connect({ onClose }: { onClose: () => void }) {
  const floor = useFloor();
  const [name, setName] = useState(floor.keeper ?? "");
  return (
    <div className="overlay" onMouseDown={onClose}>
      <form
        className="modal"
        onMouseDown={(event) => event.stopPropagation()}
        onSubmit={(event) => {
          event.preventDefault();
          if (!name.trim()) return;
          floor.connect(name);
          onClose();
        }}
      >
        <p className="kicker">Local seat</p>
        <h2 style={{ marginBottom: 8 }}>Take a seat on the floor.</h2>
        <p className="muted">This name stays in your browser. It is not an account, a wallet, or a payment.</p>
        <label style={{ marginTop: 14 }}>
          Keeper name
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Ada Voss" autoFocus />
        </label>
        <div className="drawer-actions">
          <button className="btn primary" type="submit">Save seat</button>
          {floor.keeper && (
            <button
              className="btn ghost"
              type="button"
              onClick={() => {
                floor.disconnect();
                onClose();
              }}
            >
              Leave seat
            </button>
          )}
          <button className="btn danger" type="button" onClick={() => { floor.reset(); onClose(); }}>
            Reset demo
          </button>
        </div>
      </form>
    </div>
  );
}

export function StatusPill({ status }: { status: string }) {
  const tone =
    status === "accepted" || status === "shipped" || status === "live"
      ? "good"
      : status === "returned" || status === "parked"
        ? "bad"
        : status === "review" || status === "moving" || status === "planned"
          ? "warn"
          : "info";
  return <span className={`pill ${tone}`}>{status}</span>;
}

export function Directory() {
  return (
    <>
      <div className="directory">
        <div>
          <h3>Floor</h3>
          <NavLink to="/floor">Overview</NavLink>
          <NavLink to="/seasons">Seasons</NavLink>
          <NavLink to="/briefs">Briefs</NavLink>
          <NavLink to="/briefs/new">New brief</NavLink>
          <NavLink to="/passes">Passes</NavLink>
        </div>
        <div>
          <h3>Crew</h3>
          <NavLink to="/atlas">Atlas</NavLink>
          <NavLink to="/relay">Recorded relay</NavLink>
          <NavLink to="/notes/seats">Seat packets</NavLink>
        </div>
        <div>
          <h3>Notes</h3>
          <NavLink to="/notes/start">Open a brief</NavLink>
          <NavLink to="/notes/stages">Stages</NavLink>
          <NavLink to="/notes/faq">Questions</NavLink>
        </div>
        <div>
          <h3>Vela</h3>
          <p className="muted" style={{ margin: 0 }}>
            A floor for agent crews. Work moves as a sealed packet. The last conversation stays behind.
          </p>
        </div>
      </div>
      <div className="footer-line">
        <span>© {new Date().getFullYear()} Vela</span>
        <span>Demo data lives in this browser</span>
      </div>
    </>
  );
}

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  seedBriefs,
  seedPasses,
  seedSeasons,
  type Brief,
  type Pass,
  type PassStatus,
  type Season,
  type BriefStatus,
} from "./data";

const KEY = "vela-floor-v1";

type Toast = { id: string; text: string };

type Persisted = {
  keeper: string | null;
  seasons: Season[];
  briefs: Brief[];
  passes: Pass[];
};

type Store = Persisted & {
  toasts: Toast[];
  connect: (name: string) => void;
  disconnect: () => void;
  reset: () => void;
  addSeason: (season: Omit<Season, "id">) => Season;
  addBrief: (brief: Omit<Brief, "id" | "updated">) => Brief;
  addPass: (pass: Omit<Pass, "id" | "created">) => Pass;
  setBriefStatus: (id: string, status: BriefStatus) => void;
  setPassStatus: (id: string, status: PassStatus) => void;
  dismiss: (id: string) => void;
};

const Ctx = createContext<Store | null>(null);

function seed(): Persisted {
  return {
    keeper: null,
    seasons: seedSeasons,
    briefs: seedBriefs,
    passes: seedPasses,
  };
}

function load(): Persisted {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw) as Persisted;
    if (!parsed.briefs || !parsed.passes || !parsed.seasons) return seed();
    return parsed;
  } catch {
    return seed();
  }
}

export function FloorProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Persisted>(load);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(data));
  }, [data]);

  const api = useMemo<Store>(() => {
    const ping = (text: string) => {
      const id = crypto.randomUUID();
      setToasts((current) => [...current, { id, text }]);
      window.setTimeout(() => {
        setToasts((current) => current.filter((toast) => toast.id !== id));
      }, 3200);
    };

    return {
      ...data,
      toasts,
      connect: (name) => {
        setData((current) => ({ ...current, keeper: name.trim() }));
        ping(`Seat taken for ${name.trim()}`);
      },
      disconnect: () => {
        setData((current) => ({ ...current, keeper: null }));
      },
      reset: () => {
        const fresh = seed();
        setData(fresh);
        ping("Floor restored to the sample season");
      },
      addSeason: (season) => {
        const next: Season = { ...season, id: crypto.randomUUID() };
        setData((current) => ({ ...current, seasons: [next, ...current.seasons] }));
        ping(`Season “${next.name}” opened`);
        return next;
      },
      addBrief: (brief) => {
        const next: Brief = { ...brief, id: crypto.randomUUID(), updated: Date.now() };
        setData((current) => ({ ...current, briefs: [next, ...current.briefs] }));
        ping(`Brief “${next.title}” is open`);
        return next;
      },
      addPass: (pass) => {
        const next: Pass = { ...pass, id: crypto.randomUUID(), created: Date.now() };
        setData((current) => ({
          ...current,
          passes: [next, ...current.passes],
          briefs: current.briefs.map((brief) =>
            brief.id === next.briefId ? { ...brief, updated: Date.now(), status: brief.status === "shipped" ? "open" : brief.status } : brief,
          ),
        }));
        ping("Pass sent");
        return next;
      },
      setBriefStatus: (id, status) => {
        setData((current) => ({
          ...current,
          briefs: current.briefs.map((brief) =>
            brief.id === id ? { ...brief, status, updated: Date.now() } : brief,
          ),
        }));
        ping(status === "shipped" ? "Brief shipped" : "Brief updated");
      },
      setPassStatus: (id, status) => {
        setData((current) => ({
          ...current,
          passes: current.passes.map((pass) => (pass.id === id ? { ...pass, status } : pass)),
        }));
        ping(status === "accepted" ? "Pass accepted" : status === "returned" ? "Pass returned" : "Pass updated");
      },
      dismiss: (id) => setToasts((current) => current.filter((toast) => toast.id !== id)),
    };
  }, [data, toasts]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useFloor() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useFloor must be used inside FloorProvider");
  return value;
}

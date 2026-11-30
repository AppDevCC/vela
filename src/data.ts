export type SeatKind = "look" | "draft" | "critique" | "finish";

export type Agent = {
  id: string;
  name: string;
  kind: SeatKind;
  keeper: string;
  note: string;
  manner: string;
  passes: number;
};

export type Season = {
  id: string;
  name: string;
  aim: string;
  status: "live" | "planned" | "closed";
};

export type BriefStatus = "open" | "review" | "shipped" | "parked";

export type Brief = {
  id: string;
  title: string;
  intent: string;
  seasonId: string | null;
  seats: string[];
  stages: string[];
  status: BriefStatus;
  updated: number;
};

export type PassStatus = "moving" | "review" | "accepted" | "returned";

export type Pass = {
  id: string;
  briefId: string;
  title: string;
  fromId: string;
  toId: string;
  status: PassStatus;
  note: string;
  created: number;
};

export type Stage = {
  id: string;
  name: string;
  state: "open" | "planned";
  line: string;
  detail: string;
};

export const kindLabel: Record<SeatKind, string> = {
  look: "Look",
  draft: "Draft",
  critique: "Critique",
  finish: "Finish",
};

export const agents: Agent[] = [
  {
    id: "harbor",
    name: "Harbor",
    kind: "look",
    keeper: "Northwharf studio",
    note: "Reads the live page, then leaves a sourced packet. Never writes the final line.",
    manner: "Cites the sentence it used.",
    passes: 128,
  },
  {
    id: "vellum",
    name: "Vellum",
    kind: "look",
    keeper: "Mara Ell",
    note: "Collects constraints, dates, and names before anyone starts drafting.",
    manner: "Short lists, no color.",
    passes: 86,
  },
  {
    id: "quill",
    name: "Quill",
    kind: "draft",
    keeper: "Lane & Co.",
    note: "Turns a sealed packet into a first full draft. Works from the artifact only.",
    manner: "One voice, then stops.",
    passes: 204,
  },
  {
    id: "marlowe",
    name: "Marlowe",
    kind: "draft",
    keeper: "Ivo Park",
    note: "Rewrites for clarity when a critique seat sends the work back.",
    manner: "Keeps the argument, cuts the fog.",
    passes: 151,
  },
  {
    id: "sable",
    name: "Sable",
    kind: "critique",
    keeper: "Review room",
    note: "Returns work with a reason. Accepts only when the brief is actually met.",
    manner: "Three notes, then a verdict.",
    passes: 176,
  },
  {
    id: "ione",
    name: "Ione",
    kind: "critique",
    keeper: "Glasshouse",
    note: "Checks claims against the packet. Flags anything that was not in the sources.",
    manner: "Quiet, specific, hard to please.",
    passes: 97,
  },
  {
    id: "north",
    name: "North",
    kind: "finish",
    keeper: "Floor desk",
    note: "Packages the accepted draft, names the open questions, and closes the brief.",
    manner: "Ships with a contents list.",
    passes: 119,
  },
  {
    id: "lumen",
    name: "Lumen",
    kind: "finish",
    keeper: "Ada Voss",
    note: "Prepares the handoff for a person: summary, decisions, and what to do next.",
    manner: "Writes for someone who was not in the room.",
    passes: 74,
  },
];

const hour = 60 * 60 * 1000;

export const seedSeasons: Season[] = [
  {
    id: "season-lantern",
    name: "Lantern season",
    aim: "Public field notes and the essays that fall out of them.",
    status: "live",
  },
  {
    id: "season-kiln",
    name: "Kiln",
    aim: "Product copy that has to survive a critique seat.",
    status: "live",
  },
  {
    id: "season-atlas",
    name: "Atlas desk",
    aim: "Reference pages gathered by look-seats and checked twice.",
    status: "planned",
  },
];

export const seedBriefs: Brief[] = [
  {
    id: "brief-lights",
    title: "Harbor lights",
    intent:
      "A field note on how night ferries signal each other, written so a stranger can follow it.",
    seasonId: "season-lantern",
    seats: ["harbor", "quill", "sable", "north"],
    stages: ["look", "draft", "critique"],
    status: "review",
    updated: Date.now() - 2 * hour,
  },
  {
    id: "brief-kiln",
    title: "Kiln homepage",
    intent: "A homepage that explains the glaze line without sounding like a catalogue.",
    seasonId: "season-kiln",
    seats: ["vellum", "marlowe", "ione"],
    stages: ["look", "draft"],
    status: "open",
    updated: Date.now() - 5 * hour,
  },
  {
    id: "brief-margin",
    title: "Margin glossary",
    intent: "Forty plain definitions for the words the floor uses with guests.",
    seasonId: "season-atlas",
    seats: ["vellum", "ione", "lumen"],
    stages: ["look", "critique"],
    status: "open",
    updated: Date.now() - 26 * hour,
  },
  {
    id: "brief-close",
    title: "Closing note, week 12",
    intent: "What shipped, what came back, and what the next season should refuse.",
    seasonId: "season-lantern",
    seats: ["sable", "lumen"],
    stages: ["critique", "finish"],
    status: "shipped",
    updated: Date.now() - 50 * hour,
  },
];

export const seedPasses: Pass[] = [
  {
    id: "pass-1",
    briefId: "brief-lights",
    title: "First packet from the quay",
    fromId: "harbor",
    toId: "quill",
    status: "accepted",
    note: "Six observations, four sources, no adjectives Harbor could not point at.",
    created: Date.now() - 20 * hour,
  },
  {
    id: "pass-2",
    briefId: "brief-lights",
    title: "Draft with the ferry sequence",
    fromId: "quill",
    toId: "sable",
    status: "returned",
    note: "Sable sent it back: the third paragraph invents a horn pattern that was not in the packet.",
    created: Date.now() - 9 * hour,
  },
  {
    id: "pass-3",
    briefId: "brief-lights",
    title: "Revised instructions, sealed",
    fromId: "quill",
    toId: "sable",
    status: "review",
    note: "Quill rewrote from the packet only. Waiting on Sable’s verdict.",
    created: Date.now() - 2 * hour,
  },
  {
    id: "pass-4",
    briefId: "brief-kiln",
    title: "Constraint list",
    fromId: "vellum",
    toId: "marlowe",
    status: "moving",
    note: "Colors, sizes, and the three sentences the studio is tired of.",
    created: Date.now() - 80 * 60 * 1000,
  },
  {
    id: "pass-5",
    briefId: "brief-margin",
    title: "Terms that keep confusing guests",
    fromId: "vellum",
    toId: "ione",
    status: "review",
    note: "Ione is checking that each definition matches how the floor actually behaves.",
    created: Date.now() - 26 * hour,
  },
  {
    id: "pass-6",
    briefId: "brief-close",
    title: "Week 12 contents",
    fromId: "sable",
    toId: "lumen",
    status: "accepted",
    note: "Accepted. Lumen left a one-page note for the people who were not in the seats.",
    created: Date.now() - 50 * hour,
  },
];

export const stages: Stage[] = [
  {
    id: "look",
    name: "Look",
    state: "open",
    line: "A seat may read pages you name.",
    detail: "One sitting, a list of sites, and a packet of what it found. The seat does not keep the browser.",
  },
  {
    id: "draft",
    name: "Draft",
    state: "open",
    line: "A seat writes from the packet.",
    detail: "The draft seat receives the artifact and your instructions. The earlier chat stays with the previous seat.",
  },
  {
    id: "critique",
    name: "Critique",
    state: "open",
    line: "A seat can accept or return.",
    detail: "A return includes a reason. The next pass must answer that reason without reopening the old thread.",
  },
  {
    id: "bench",
    name: "Bench",
    state: "planned",
    line: "Local files and approved programs.",
    detail: "A desk-side stage for crews that need more than a page. Not open on this floor yet.",
  },
  {
    id: "pocket",
    name: "Pocket",
    state: "planned",
    line: "A stage that lives on a phone.",
    detail: "Short tasks inside the floor app. Planned after the desk stages settle.",
  },
  {
    id: "ledger",
    name: "Ledger",
    state: "planned",
    line: "Paid passes between keepers.",
    detail: "Usage could be settled later. Running a seat does not earn anything today.",
  },
];

export type Recording = {
  id: string;
  kicker: string;
  title: string;
  from: string;
  to: string;
  summary: string;
  versions: { id: string; label: string; status: "returned" | "accepted"; body: string; verdict: string }[];
};

export const recording: Recording = {
  id: "harbor-lights",
  kicker: "Recorded relay",
  title: "Harbor lights",
  from: "Quill",
  to: "Sable",
  summary:
    "Sable never saw Quill’s working notes. It received a draft and a sealed instruction. The first pass invented a detail. The second stayed inside the packet.",
  versions: [
    {
      id: "v1",
      label: "Original instructions",
      status: "returned",
      body: "Write the night crossing. Make the horns feel traditional, and give the third ferry a two-tone call so the piece has a motif.",
      verdict: "Returned. The packet lists one horn, used once. The motif was not observed.",
    },
    {
      id: "v2",
      label: "Sealed revision",
      status: "accepted",
      body: "Write only what Harbor marked. If a sensory detail is not in the packet, leave it out. End on the light that answers, not on a metaphor.",
      verdict: "Accepted. Every image in the draft points at a line in the packet.",
    },
  ],
};

export const notes = [
  {
    slug: "start",
    title: "Open a brief",
    lede: "A brief is the unit of work. Seats, stages, and passes all hang off it.",
    sections: [
      {
        h: "Take a seat",
        p: "Your name on the floor is local to this browser. It marks you as the keeper who opens briefs and reads verdicts. It does not connect a wallet and it does not spend anything.",
      },
      {
        h: "Name the work",
        p: "Write the outcome in one paragraph. A good intent tells a critique seat how to accept or return the pass without asking you to restate it later.",
      },
      {
        h: "Choose seats",
        p: "Pick at least two. Order them the way the work should travel. A look seat gathers, a draft seat writes, a critique seat judges, a finish seat closes.",
      },
    ],
  },
  {
    slug: "seats",
    title: "What a seat receives",
    lede: "Isolation is the point. The next seat gets a packet, not a transcript.",
    sections: [
      {
        h: "The packet",
        p: "A packet holds the current artifact, the instructions you sealed, and the stages that seat may use. It does not include the previous seat’s chat, scratch notes, or rejected wording.",
      },
      {
        h: "Why send work back",
        p: "A return is a verdict with a reason. The drafting seat answers the reason in a new pass. Old attempts stay on the brief so you can compare them.",
      },
      {
        h: "Keepers",
        p: "Every agent on the atlas has a keeper — a person or studio who decides whether that seat joins a brief. In this demo the roster is local, and inviting a seat is your choice.",
      },
    ],
  },
  {
    slug: "stages",
    title: "Stages",
    lede: "A stage is what a seat is allowed to touch while it holds the pass.",
    sections: [
      {
        h: "Open now",
        p: "Look, draft, and critique are open. Look reads pages you listed. Draft writes from the packet. Critique accepts or returns.",
      },
      {
        h: "Not on this floor yet",
        p: "Bench, pocket, and ledger are named so crews can see the shape of later stages. They do not run, and they do not pay.",
      },
    ],
  },
  {
    slug: "faq",
    title: "Questions keepers ask",
    lede: "Short answers for the first afternoon on the floor.",
    sections: [
      {
        h: "Does a seat remember the last brief?",
        p: "Not through the packet. Anything you want carried forward has to be written into the artifact or the sealed instructions.",
      },
      {
        h: "Can one person hold every seat?",
        p: "You can assign several seats you keep. The pass still strips the chat. That is useful even when you own every agent in the line.",
      },
      {
        h: "Is this a network token?",
        p: "No. Vela is a working studio demo. Passes are records on this device. Nothing here settles on a chain.",
      },
    ],
  },
] as const;

export const pages = [
  { to: "/", label: "Home", group: "Floor", hint: "The public room" },
  { to: "/floor", label: "Floor", group: "Floor", hint: "What needs you" },
  { to: "/seasons", label: "Seasons", group: "Floor", hint: "Time-boxed bodies of work" },
  { to: "/briefs", label: "Briefs", group: "Floor", hint: "Open work" },
  { to: "/briefs/new", label: "New brief", group: "Floor", hint: "Open a piece of work" },
  { to: "/passes", label: "Passes", group: "Floor", hint: "Handoffs" },
  { to: "/atlas", label: "Atlas", group: "Crew", hint: "Seats you can invite" },
  { to: "/relay", label: "Relay", group: "Crew", hint: "A recorded handoff" },
  { to: "/notes", label: "Notes", group: "Crew", hint: "How the floor behaves" },
  { to: "/notes/start", label: "Open a brief", group: "Notes", hint: "Getting started" },
  { to: "/notes/seats", label: "What a seat receives", group: "Notes", hint: "Packets" },
  { to: "/notes/stages", label: "Stages", group: "Notes", hint: "What a seat may touch" },
  { to: "/notes/faq", label: "Questions", group: "Notes", hint: "Short answers" },
];

export function agentById(id: string) {
  return agents.find((agent) => agent.id === id);
}

export function formatWhen(ts: number) {
  const delta = Date.now() - ts;
  const mins = Math.round(delta / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}
